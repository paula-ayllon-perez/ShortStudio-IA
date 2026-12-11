import React from "react";
import { loadFont } from "@remotion/google-fonts/LilitaOne";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export type Scene = {
  text: string;
  seconds: number;
  bg: string;
  visual?: string;
  audio?: string;
};

export type StoryProps = { scenes: Scene[] };

export const FPS = 30;

const SillyMascot: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <svg
      viewBox="0 0 280 300"
      style={{
        width: 250,
        height: 268,
        overflow: "visible",
        rotate: interpolate(
          frame % 90,
          [0, 45, 90],
          ["-5deg", "5deg", "-5deg"],
          {
            extrapolateRight: "clamp",
          },
        ),
        filter: "drop-shadow(0 10px 0 rgba(20, 36, 58, 0.18))",
      }}
    >
      <path
        d="M75 186 C42 190 36 229 15 219 C-2 211 15 181 43 171 M204 180 C235 172 245 207 264 192 C279 180 260 155 235 151 M105 234 C91 260 70 282 51 270 C38 261 54 239 70 227 M176 233 C186 261 206 277 224 264 C238 254 220 234 205 220"
        fill="none"
        stroke="#14243A"
        strokeWidth="17"
        strokeLinecap="round"
      />
      <path
        d="M140 31 C154 4 185 15 176 39 C202 28 218 51 197 68"
        fill="none"
        stroke="#14243A"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M140 43 C203 41 231 88 224 146 C218 202 189 238 140 238 C88 238 57 202 55 146 C52 91 78 46 140 43Z"
        fill="#FFD84D"
        stroke="#14243A"
        strokeWidth="15"
        strokeLinejoin="round"
      />
      <ellipse cx="113" cy="127" rx="19" ry="25" fill="white" />
      <ellipse cx="171" cy="124" rx="19" ry="25" fill="white" />
      <ellipse cx="119" cy="133" rx="8" ry="12" fill="#14243A" />
      <ellipse cx="166" cy="131" rx="8" ry="12" fill="#14243A" />
      <path
        d="M127 166 C136 178 151 178 159 165"
        fill="none"
        stroke="#14243A"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <ellipse cx="87" cy="157" rx="12" ry="7" fill="#FF7A72" opacity="0.8" />
      <path
        d="M205 69 L214 49 L223 69 L244 72 L228 86 L232 106 L214 96 L197 107 L201 86 L185 72Z"
        fill="#FF7A72"
        stroke="#14243A"
        strokeWidth="7"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const BUBBLES = [
  { x: 70, radius: 25, phase: 0 },
  { x: 200, radius: 48, phase: 56 },
  { x: 380, radius: 28, phase: 105 },
  { x: 540, radius: 62, phase: 32 },
  { x: 720, radius: 34, phase: 135 },
  { x: 930, radius: 52, phase: 78 },
  { x: 1030, radius: 24, phase: 22 },
  { x: 125, radius: 38, phase: 115 },
  { x: 850, radius: 27, phase: 5 },
  { x: 590, radius: 31, phase: 92 },
];

const CartoonBackdrop: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 1080 1920"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "100%" }}
      >
        <path
          d="M0 1570 C180 1510 270 1640 445 1580 C640 1510 775 1640 1080 1540 L1080 1920 L0 1920Z"
          fill="#FFFFFF"
          fillOpacity="0.24"
        />
        <path
          d="M0 1710 C220 1635 340 1775 540 1705 C760 1625 895 1770 1080 1690 L1080 1920 L0 1920Z"
          fill="#26B8C7"
          fillOpacity="0.2"
        />
        {BUBBLES.map(({ x, radius, phase }, index) => {
          const progress = (frame + phase) % 180;
          const y = 2050 - (progress / 180) * 2180;
          const sway = Math.sin((frame + phase) / 12) * 12;

          return (
            <g
              key={index}
              opacity={interpolate(
                progress,
                [0, 24, 150, 180],
                [0, 0.7, 0.7, 0],
                { extrapolateRight: "clamp" },
              )}
            >
              <circle
                cx={x + sway}
                cy={y}
                r={radius}
                fill="#FFFFFF"
                fillOpacity="0.24"
                stroke="#FFFFFF"
                strokeOpacity="0.86"
                strokeWidth="6"
              />
              <ellipse
                cx={x + sway - radius * 0.32}
                cy={y - radius * 0.36}
                rx={radius * 0.16}
                ry={radius * 0.1}
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const CartoonSceneArt: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const hint = (scene.visual ?? scene.text).toLowerCase();
  const kind = /octopus|pulpo/.test(hint)
    ? "octopus"
    : /blood|sangre|gota/.test(hint)
      ? "blood"
      : /copper|cobre|moneda/.test(hint)
        ? "copper"
        : /coraz|heart/.test(hint)
          ? "hearts"
          : /neuron|cerebro/.test(hint)
            ? "brain"
            : /camuf|camouflage|roca|algas|textura/.test(hint)
              ? "camouflage"
              : /frasco|tarro|agujero|escap|jar/.test(hint)
                ? "jar"
                : /alien/.test(hint)
                  ? "alien"
                  : "mascot";
  const bob = interpolate(frame % 72, [0, 36, 72], [0, -12, 0], {
    extrapolateRight: "clamp",
  });
  const pulse = interpolate(frame % 48, [0, 20, 48], [1, 1.1, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <svg
      viewBox="0 0 360 300"
      style={{
        position: "absolute",
        top: 260,
        left: "50%",
        width: 360,
        height: 300,
        translate: `-50% ${bob}px`,
        overflow: "visible",
        filter: "drop-shadow(0 10px 0 rgba(20,36,58,0.12))",
      }}
    >
      {kind === "hearts" ? (
        <>
          {[-20, 80, 180].map((x, index) => (
            <g
              key={index}
              transform={`translate(${x} 60) scale(0.55)`}
              style={{
                scale: index === 1 ? pulse : 1,
                transformOrigin: "180px 150px",
              }}
            >
              <path
                d="M180 252 C150 225 48 168 48 101 C48 50 112 31 180 95 C248 31 312 50 312 101 C312 168 210 225 180 252Z"
                fill={index === 1 ? "#FF5C78" : "#FF8A9B"}
                stroke="#14243A"
                strokeWidth="12"
                strokeLinejoin="round"
              />
              <ellipse
                cx="145"
                cy="111"
                rx="14"
                ry="8"
                fill="#FFFFFF"
                opacity="0.8"
              />
            </g>
          ))}
        </>
      ) : null}

      {kind === "blood" ? (
        <>
          <path
            d="M157 36 C133 80 78 132 78 183 C78 239 122 270 180 270 C238 270 282 239 282 183 C282 132 227 80 203 36 C192 16 168 16 157 36Z"
            fill="#36A9FF"
            stroke="#14243A"
            strokeWidth="13"
          />
          <ellipse cx="143" cy="175" rx="12" ry="19" fill="#FFFFFF" />
          <ellipse cx="205" cy="175" rx="12" ry="19" fill="#FFFFFF" />
          <circle cx="147" cy="181" r="6" fill="#14243A" />
          <circle cx="209" cy="181" r="6" fill="#14243A" />
          <path
            d="M156 215 Q180 238 204 215"
            fill="none"
            stroke="#14243A"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle
            cx="264"
            cy="78"
            r="54"
            fill="#C8753D"
            stroke="#14243A"
            strokeWidth="11"
          />
          <circle
            cx="264"
            cy="78"
            r="39"
            fill="none"
            stroke="#F6C28B"
            strokeWidth="7"
          />
          <text
            x="264"
            y="91"
            textAnchor="middle"
            fill="#14243A"
            fontFamily={fontFamily}
            fontSize="34"
          >
            Cu
          </text>
        </>
      ) : null}

      {kind === "copper" ? (
        <>
          <circle
            cx="180"
            cy="150"
            r="108"
            fill="#C8753D"
            stroke="#14243A"
            strokeWidth="13"
          />
          <circle
            cx="180"
            cy="150"
            r="84"
            fill="none"
            stroke="#F6C28B"
            strokeWidth="8"
          />
          <text
            x="180"
            y="167"
            textAnchor="middle"
            fill="#14243A"
            fontFamily={fontFamily}
            fontSize="62"
          >
            Cu
          </text>
          <path
            d="M90 73 L78 48 M269 230 L286 250"
            stroke="#FFD84D"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {kind === "brain" ? (
        <>
          <path
            d="M180 57 C149 31 111 54 111 83 C72 80 57 120 78 145 C49 174 72 218 109 217 C119 251 158 260 180 235 C207 263 246 246 250 217 C291 216 306 173 280 146 C301 111 276 78 246 82 C237 49 201 37 180 57Z"
            fill="#FFB5C9"
            stroke="#14243A"
            strokeWidth="12"
          />
          <path
            d="M180 65 C158 95 199 105 177 132 C155 158 203 171 180 229 M111 93 C143 95 145 121 124 137 M246 93 C215 98 215 123 237 140 M99 180 C136 165 147 190 135 215 M262 178 C227 166 216 192 230 215"
            fill="none"
            stroke="#A94F79"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {[
            { x: 120, y: 112 },
            { x: 230, y: 116 },
            { x: 143, y: 197 },
            { x: 220, y: 197 },
          ].map((dot) => (
            <circle
              key={`${dot.x}-${dot.y}`}
              cx={dot.x}
              cy={dot.y}
              r="10"
              fill="#FFD84D"
              stroke="#14243A"
              strokeWidth="5"
            />
          ))}
          <path
            d="M57 54 L66 34 L76 54 L97 60 L80 73 L83 94 L66 82 L49 94 L53 73 L36 60Z"
            fill="#FFD84D"
            stroke="#14243A"
            strokeWidth="5"
          />
        </>
      ) : null}

      {kind === "camouflage" ? (
        <>
          <path
            d="M88 188 C67 142 91 89 143 84 C184 80 204 110 211 137 C232 116 262 121 275 145 C293 179 269 216 237 215 L119 215 C96 215 76 231 61 249"
            fill="#74C96B"
            stroke="#14243A"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M70 213 C35 213 35 261 73 260 C108 259 108 220 79 223"
            fill="none"
            stroke="#14243A"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle
            cx="178"
            cy="116"
            r="26"
            fill="#FFFFFF"
            stroke="#14243A"
            strokeWidth="9"
          />
          <circle cx="185" cy="118" r="9" fill="#14243A" />
          <path
            d="M235 163 Q267 171 291 157"
            fill="none"
            stroke="#14243A"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="116" cy="163" r="11" fill="#FFD84D" />
          <circle cx="145" cy="190" r="8" fill="#FF8A9B" />
          <circle cx="220" cy="192" r="10" fill="#FFD84D" />
          <path
            d="M91 240 L82 260 M220 214 L225 238"
            stroke="#14243A"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {kind === "jar" ? (
        <>
          <path
            d="M126 81 L234 81 L250 108 L240 256 Q180 278 120 256 L110 108Z"
            fill="#A8EDFF"
            fillOpacity="0.72"
            stroke="#14243A"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <path
            d="M116 85 L244 85 L238 61 L122 61Z"
            fill="#FFD84D"
            stroke="#14243A"
            strokeWidth="11"
            strokeLinejoin="round"
          />
          <path
            d="M138 197 C112 177 102 146 84 150 C62 154 78 183 99 190 C120 197 122 222 103 231 C87 239 68 224 62 211 M180 222 C164 243 145 242 137 229"
            fill="none"
            stroke="#FF7A72"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <circle cx="169" cy="142" r="11" fill="#14243A" />
          <circle cx="203" cy="142" r="11" fill="#14243A" />
          <path
            d="M175 164 Q188 177 201 164"
            fill="none"
            stroke="#14243A"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M273 80 L281 61 L291 80 L311 86 L295 98 L299 119 L281 107 L263 119 L267 98 L251 86Z"
            fill="#FF8A9B"
            stroke="#14243A"
            strokeWidth="5"
          />
        </>
      ) : null}

      {kind === "alien" ? (
        <>
          <path
            d="M180 48 C112 48 75 102 82 176 C88 239 125 270 180 270 C235 270 272 239 278 176 C285 102 248 48 180 48Z"
            fill="#A5E67C"
            stroke="#14243A"
            strokeWidth="13"
          />
          <ellipse cx="139" cy="153" rx="26" ry="39" fill="#14243A" />
          <ellipse cx="221" cy="153" rx="26" ry="39" fill="#14243A" />
          <ellipse cx="132" cy="140" rx="8" ry="12" fill="#FFFFFF" />
          <ellipse cx="214" cy="140" rx="8" ry="12" fill="#FFFFFF" />
          <path
            d="M157 215 Q180 231 203 215"
            fill="none"
            stroke="#14243A"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M142 54 Q124 20 105 37 M218 54 Q236 20 255 37"
            fill="none"
            stroke="#14243A"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle
            cx="103"
            cy="36"
            r="10"
            fill="#FF7A72"
            stroke="#14243A"
            strokeWidth="5"
          />
          <circle
            cx="257"
            cy="36"
            r="10"
            fill="#FF7A72"
            stroke="#14243A"
            strokeWidth="5"
          />
        </>
      ) : null}

      {kind === "octopus" ? (
        <>
          <path
            d="M87 201 C57 233 34 251 22 230 C12 211 42 195 62 180 M131 220 C119 259 97 275 81 259 C66 244 92 224 101 205 M188 220 C199 259 222 275 238 259 C253 244 227 224 218 205 M232 201 C262 233 285 251 297 230 C307 211 277 195 257 180"
            fill="none"
            stroke="#14243A"
            strokeWidth="20"
            strokeLinecap="round"
          />
          <path
            d="M87 201 C57 233 34 251 22 230 C12 211 42 195 62 180 M131 220 C119 259 97 275 81 259 C66 244 92 224 101 205 M188 220 C199 259 222 275 238 259 C253 244 227 224 218 205 M232 201 C262 233 285 251 297 230 C307 211 277 195 257 180"
            fill="none"
            stroke="#FF7A72"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <ellipse
            cx="160"
            cy="148"
            rx="105"
            ry="94"
            fill="#FF7A72"
            stroke="#14243A"
            strokeWidth="13"
          />
          <ellipse cx="128" cy="140" rx="17" ry="23" fill="#FFFFFF" />
          <ellipse cx="192" cy="140" rx="17" ry="23" fill="#FFFFFF" />
          <circle cx="133" cy="146" r="8" fill="#14243A" />
          <circle cx="197" cy="146" r="8" fill="#14243A" />
          <path
            d="M143 178 Q160 194 177 178"
            fill="none"
            stroke="#14243A"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M105 64 C124 42 140 74 157 53 C171 34 188 52 201 66"
            fill="none"
            stroke="#14243A"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M85 62 L91 48 L98 62 L113 66 L101 75 L104 90 L91 82 L78 90 L81 75 L69 66Z M243 73 L249 59 L256 73 L271 77 L259 86 L262 101 L249 93 L236 101 L239 86 L227 77Z"
            fill="#FFD84D"
            stroke="#14243A"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </>
      ) : null}

      {kind === "mascot" ? (
        <>
          <circle
            cx="180"
            cy="150"
            r="104"
            fill="#FFD84D"
            stroke="#14243A"
            strokeWidth="13"
          />
          <ellipse cx="145" cy="141" rx="14" ry="20" fill="#FFFFFF" />
          <ellipse cx="215" cy="141" rx="14" ry="20" fill="#FFFFFF" />
          <circle cx="149" cy="147" r="7" fill="#14243A" />
          <circle cx="219" cy="147" r="7" fill="#14243A" />
          <path
            d="M151 191 Q180 215 209 191"
            fill="none"
            stroke="#14243A"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M87 74 L95 54 L104 74 L126 80 L109 94 L113 116 L95 103 L77 116 L81 94 L64 80Z"
            fill="#FF7A72"
            stroke="#14243A"
            strokeWidth="6"
          />
        </>
      ) : null}

      {scene.visual === "octopus-hearts" && kind === "octopus" ? (
        <>
          {[
            { x: 78, y: 25 },
            { x: 158, y: 8 },
            { x: 238, y: 25 },
          ].map(({ x, y }) => (
            <path
              key={x}
              d="M18 34 C12 28 0 20 0 11 C0 2 11 -2 18 7 C25 -2 36 2 36 11 C36 20 24 28 18 34Z"
              transform={`translate(${x} ${y})`}
              fill="#FF5C78"
              stroke="#14243A"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          ))}
        </>
      ) : null}
    </svg>
  );
};

const SceneView: React.FC<{
  scene: Scene;
  index: number;
  total: number;
}> = ({ scene, index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sourceWords = scene.text.trim().split(/\s+/);
  const words: string[] = [];
  for (let wordIndex = 0; wordIndex < sourceWords.length; wordIndex++) {
    const word = sourceWords[wordIndex];
    const plainWord = word.replace(/^[¿¡]/, "").toLowerCase();
    if (
      ["y", "e", "o", "u"].includes(plainWord) &&
      wordIndex < sourceWords.length - 1
    ) {
      words.push(`${word} ${sourceWords[wordIndex + 1]}`);
      wordIndex++;
    } else {
      words.push(word);
    }
  }
  const framesPerWord = Math.max(
    1,
    Math.floor((scene.seconds * fps) / words.length),
  );
  const revealFramesPerWord = Math.max(
    1,
    Math.floor((scene.seconds * fps * 0.45) / words.length),
  );
  const highlightedWord = Math.min(
    words.length - 1,
    Math.floor(frame / framesPerWord),
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.bg,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 76px",
        overflow: "hidden",
      }}
    >
      <CartoonBackdrop />
      <CartoonSceneArt scene={scene} />

      {scene.audio ? <Audio src={staticFile(scene.audio)} /> : null}

      <div
        style={{
          position: "absolute",
          top: 92,
          left: 80,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 27px",
          color: "#14243A",
          backgroundColor: "#FFD84D",
          border: "5px solid #14243A",
          borderRadius: 999,
          boxShadow: "0 8px 0 #14243A",
          fontFamily,
          fontSize: 32,
          letterSpacing: 1,
        }}
      >
        <span>DATO INCREÍBLE</span>
        <span style={{ fontSize: 24 }}>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 900,
          marginTop: 150,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 12,
            top: -190,
            zIndex: 1,
          }}
        >
          <SillyMascot />
        </div>

        <div
          style={{
            opacity: interpolate(frame, [0, 12], [0, 1], {
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0, 16], [0.92, 1], {
              extrapolateRight: "clamp",
            }),
            padding: "76px 62px",
            color: "#14243A",
            backgroundColor: "#FFF8E7",
            border: "8px solid #14243A",
            borderRadius: 54,
            boxShadow: "0 18px 0 #14243A, 0 30px 45px rgba(0,0,0,0.28)",
            textAlign: "center",
            fontFamily,
            fontSize: scene.text.length > 105 ? 58 : 70,
            lineHeight: 1.13,
            overflowWrap: "break-word",
            wordBreak: "normal",
          }}
        >
          {words.map((word, wordIndex) => {
            const wordStart = wordIndex * revealFramesPerWord;

            return (
              <React.Fragment key={`${word}-${wordIndex}`}>
                <span
                  style={{
                    display: "inline-block",
                    marginRight: "0.18em",
                    opacity: interpolate(
                      frame,
                      [wordStart, wordStart + 5],
                      [0, 1],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      },
                    ),
                    translate: `0 ${interpolate(
                      frame,
                      [wordStart, wordStart + 6],
                      [18, 0],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      },
                    )}px`,
                    scale: interpolate(
                      frame,
                      [wordStart, wordStart + 3, wordStart + 8],
                      [0.72, 1.16, 1],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      },
                    ),
                    color:
                      wordIndex === highlightedWord ? "#E85D55" : "#14243A",
                    textShadow:
                      wordIndex === highlightedWord
                        ? "0 2px 0 rgba(232,93,85,0.15)"
                        : "none",
                  }}
                >
                  {word}
                </span>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 102,
          display: "flex",
          gap: 14,
        }}
      >
        {[0, 1, 2].map((dot) => (
          <div
            key={dot}
            style={{
              width: dot === index % 3 ? 42 : 16,
              height: 16,
              borderRadius: 999,
              backgroundColor: dot === index % 3 ? "#FFD84D" : "#FFF8E7",
              border: "3px solid #14243A",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Story: React.FC<StoryProps> = ({ scenes }) => {
  const { fps } = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill>
      {scenes.map((scene, i) => {
        const duration = Math.round(scene.seconds * fps);
        const from = start;
        start += duration;
        return (
          <Sequence key={i} from={from} durationInFrames={duration}>
            <SceneView scene={scene} index={i} total={scenes.length} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
