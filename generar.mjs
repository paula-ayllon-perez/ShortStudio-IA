// Uso:  node --env-file=.env generar.mjs "datos curiosos sobre los pulpos"
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { execSync } from "node:child_process";
import { EdgeTTS } from "node-edge-tts";
import { parseFile } from "music-metadata";

const prompt = process.argv.slice(2).join(" ").trim();
if (!prompt) {
  console.error('Uso: node --env-file=.env generar.mjs "tu prompt"');
  process.exit(1);
}

const { ANTHROPIC_API_KEY } = process.env;
if (!ANTHROPIC_API_KEY) {
  console.error(
    "Falta ANTHROPIC_API_KEY. Revisa tu archivo .env (mira .env.example).",
  );
  process.exit(1);
}

const VOZ = "es-ES-ElviraNeural"; // otras: es-ES-AlvaroNeural, es-MX-DaliaNeural
const VOZ_RATE = "+3%";
const VOZ_PITCH = "+5%";
const PAUSA_FINAL = 0.5; // segundos extra al final de cada escena
const COLORES = [
  "#8FE8F0",
  "#BEE8FF",
  "#FFD3A8",
  "#FFC2D4",
  "#D3C7FF",
  "#C7F5C4",
];
const VISUALES = new Set([
  "octopus-hearts",
  "hearts",
  "blood-copper",
  "neurons",
  "camouflage",
  "jar",
  "alien",
  "mascot",
]);

// ---------- 1) Prompt -> guion (Claude) ----------
async function pedirGuion(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-5-5",
      max_tokens: 1500,
      system:
        "Eres guionista y locutor de vídeos verticales cortos, en español de España. " +
        "Con la idea del usuario, escribe un guion en español de 5 a 7 escenas " +
        "(unos 30-45 segundos en total), con tono curioso, cálido y divertido. " +
        "La primera escena debe enganchar; escribe frases orales, con pausas naturales, " +
        "preguntas y exclamaciones moderadas para que la voz tenga intención, sin inventar datos. " +
        "Cada escena debe aportar una sorpresa y dejar curiosidad por la siguiente, sin repetir ganchos. " +
        "Para cada escena elige una ilustración de esta lista: octopus-hearts, hearts, " +
        "blood-copper, neurons, camouflage, jar, alien, mascot. Usa mascot si ninguna encaja. " +
        "Responde SOLO con JSON, sin texto extra ni backticks, con este formato: " +
        '{"scenes":[{"text":"frase hablada, máximo 18 palabras","visual":"una categoría de la lista"}]}',
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok)
    throw new Error(`Error de Claude (${res.status}): ${await res.text()}`);
  const data = await res.json();
  const text = data.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("");
  return JSON.parse(text.replace(/```json|```/g, "").trim()).scenes;
}

// ---------- 2) Texto -> voz (Edge TTS, gratis) ----------
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// Un intento. Además de la promesa normal, escuchamos los errores "sueltos"
// que lanza la conexión (como el 429) para que no tumben todo el programa.
function crearAudioUnaVez(texto, archivo) {
  return new Promise((resolve, reject) => {
    const alFallar = (err) => reject(err);
    process.once("uncaughtException", alFallar);
    process.once("unhandledRejection", alFallar);
    const tts = new EdgeTTS({
      voice: VOZ,
      lang: "es-ES",
      rate: VOZ_RATE,
      pitch: VOZ_PITCH,
    });
    tts
      .ttsPromise(texto, archivo)
      .then(resolve, reject)
      .finally(() => {
        process.off("uncaughtException", alFallar);
        process.off("unhandledRejection", alFallar);
      });
  });
}

// Si el servicio dice "demasiadas peticiones", esperamos y reintentamos.
async function crearAudio(texto, archivo) {
  const esperas = [4000, 10000, 20000, 40000]; // ms antes de cada reintento
  for (let intento = 0; ; intento++) {
    try {
      await crearAudioUnaVez(texto, archivo);
      break;
    } catch (err) {
      if (intento >= esperas.length) {
        throw new Error(
          "La voz falló varias veces seguidas (" +
            err.message +
            "). " +
            "Espera unos minutos y vuelve a probar.",
        );
      }
      const seg = esperas[intento] / 1000;
      console.log(`   La voz falló (${err.message}). Reintento en ${seg} s...`);
      await esperar(esperas[intento]);
    }
  }
  const meta = await parseFile(archivo);
  return meta.format.duration; // segundos
}

// ---------- Programa principal ----------
await fs.mkdir("public/audio", { recursive: true });
await fs.mkdir("out", { recursive: true });

console.log("1/4 Escribiendo el guion con Claude...");
const guion = await pedirGuion(prompt);

const scenes = [];
for (let i = 0; i < guion.length; i++) {
  const { text } = guion[i];
  const requestedVisual = guion[i].visual;
  const visual = VISUALES.has(requestedVisual) ? requestedVisual : "mascot";
  if (visual !== requestedVisual) {
    console.warn(
      `   Ilustración no reconocida "${requestedVisual}", usaré mascot.`,
    );
  }
  const n = i + 1;
  console.log(`2/4 Escena ${n}/${guion.length}: creando voz...`);

  const audioFile = `audio/scene-${n}.mp3`;
  const segundos = await crearAudio(text, path.join("public", audioFile));

  scenes.push({
    text,
    visual,
    seconds: Math.round((segundos + PAUSA_FINAL) * 10) / 10,
    bg: COLORES[i % COLORES.length],
    audio: audioFile,
  });

  await esperar(2000); // pausa para no saturar el servicio de voz
}

console.log("3/4 Guardando props.json...");
await fs.writeFile("props.json", JSON.stringify({ scenes }, null, 2));

console.log(
  "4/4 Montando el vídeo con Remotion (puede tardar unos minutos)...",
);
const outputFile = path.join("out", "video.mp4");
const stagedOutput = path.join("out", `video-${randomUUID()}.mp4`);
execSync(`npx remotion render Story "${stagedOutput}" --props=./props.json`, {
  stdio: "inherit",
});

try {
  await fs.rename(stagedOutput, outputFile);
  console.log("\n¡Listo! Tu vídeo está en out/video.mp4");
} catch (error) {
  if (!["EPERM", "EACCES", "EBUSY"].includes(error.code)) throw error;
  console.error(
    "\nEl render terminó, pero Windows no permite reemplazar out/video.mp4. " +
      "Cierra el reproductor que lo tenga abierto; el nuevo vídeo se conserva en:",
  );
  console.log(stagedOutput);
}
