# ShortsIA

Generador de vídeos verticales tipo Shorts con escenas ilustradas, textos animados y narración en español. El proyecto usa Claude para crear el guion, Edge TTS para la voz y Remotion para montar y renderizar el vídeo.

## Requisitos

- Node.js `20.19+`, `22.13+` o `24+`.
- npm.
- Una clave de API de Anthropic para generar guiones.
- Conexión a Internet para generar el guion y la narración.

## Instalación

Desde PowerShell, en la carpeta del proyecto:

```powershell
npm install
Copy-Item .env.example .env
```

Abre `.env` y añade tu clave:

```dotenv
ANTHROPIC_API_KEY=tu_clave_de_anthropic
```

No compartas ni subas `.env` a Git. No hace falta una clave de Pixabay.

## Ver la composición

```powershell
npm run dev
```

Se abrirá Remotion Studio en el navegador. La vista previa muestra la composición de ejemplo definida en `src\Root.tsx`.

## Generar un Short

Pasa el tema o la idea del vídeo entre comillas:

```powershell
node --env-file=.env generar.mjs "Datos curiosos sobre los pulpos"
```

El proceso genera un guion por escenas, crea la narración en español y renderiza el vídeo. Los archivos generados son:

- `props.json`: textos, escenas y tiempos del vídeo.
- `public\audio\`: archivos de narración.
- `out\video.mp4`: vídeo final.

Si Windows no permite reemplazar `out\video.mp4` porque está abierto en un reproductor o en otra aplicación, cierra esa aplicación y vuelve a intentarlo. El generador también puede guardar el nuevo render con un nombre alternativo dentro de `out\`.

## Renderizar de nuevo

Si ya existen `props.json` y los audios, puedes renderizar sin volver a generar el guion:

```powershell
npx remotion render Story out\video-final.mp4 --props=.\props.json
```

## Comprobaciones

```powershell
npm run lint
npm run build
```

`lint` ejecuta ESLint y TypeScript. `build` crea el bundle web de Remotion Studio; para exportar un MP4, usa el comando de renderizado anterior o genera un Short.

## Estructura del proyecto

- `src\Story.tsx`: composición, ilustraciones y animaciones.
- `src\Root.tsx`: registro de la composición y valores de ejemplo.
- `generar.mjs`: generación del guion, voz, props y render.
- `public\audio\`, `props.json` y `out\`: archivos generados localmente y excluidos de Git.
