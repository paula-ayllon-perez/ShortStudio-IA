import React from "react";
import { Composition } from "remotion";
import { FPS, Story, StoryProps } from "./Story";

// Este guion lo generará Claude a partir del prompt del usuario.
// Por ahora lo escribimos a mano para probar.
const defaultProps: StoryProps = {
  scenes: [
    {
      text: "¿Sabías que el pulpo tiene tres corazones? ¡Y eso es solo el principio!",
      seconds: 4,
      bg: "#8FE8F0",
      visual: "octopus-hearts",
    },
    {
      text: "Dos bombean sangre a las branquias... ¿y el tercero? ¡Al resto del cuerpo!",
      seconds: 3,
      bg: "#BEE8FF",
      visual: "hearts",
    },
    {
      text: "¡Sangre azul! Usa cobre para llevar oxígeno. Rarísimo, ¿no?",
      seconds: 3,
      bg: "#FFD3A8",
      visual: "blood-copper",
    },
    {
      text: "¿Te ha sorprendido? ¡Síguenos para más datos locos!",
      seconds: 2.5,
      bg: "#FFC2D4",
      visual: "mascot",
    },
  ],
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Story"
      component={Story}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={FPS * 10}
      defaultProps={defaultProps}
      calculateMetadata={({ props }) => ({
        durationInFrames: Math.round(
          props.scenes.reduce((sum, s) => sum + s.seconds, 0) * FPS,
        ),
      })}
    />
  );
};
