import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Sistema visual (visual_system.json): fondo, zona segura y tipografías.
// El acento de la serie Humano no está aún en 04_brand/: se fija aquí y se marca para revisar.
export const C = {
  bg: "#0B0D10",
  bg2: "#13171D",
  line: "#2A3039",
  text: "#F2F4F7",
  muted: "#8C96A3",
  accent: "#FF5A2C", // acento Humano vs. Límite (provisional hasta 04_brand/)
  accentDim: "#7A2B16",
  you: "#59C8FF", // TÚ
  youDim: "#1E4E66",
  athleteA: "#E9EDF2", // tono claro (lado cercano)
  athleteB: "#7C8794", // tono oscuro (lado lejano)
  gold: "#FFD23F",
};

export const SAFE = { x0: 120, x1: 960, y0: 260, y1: 1480 };
export const W = 1080;
export const H = 1920;

export const FONT = {
  display: "Inter Tight",
  mono: "JetBrains Mono",
};

const fonts = [
  ["Inter Tight", "inter-tight-latin-900-normal.woff2", "900"],
  ["Inter Tight", "inter-tight-latin-700-normal.woff2", "700"],
  ["JetBrains Mono", "jetbrains-mono-latin-700-normal.woff2", "700"],
  ["JetBrains Mono", "jetbrains-mono-latin-800-normal.woff2", "800"],
] as const;

export const fontsReady = Promise.all(
  fonts.map(([family, file, weight]) => loadFont({ family, url: staticFile(`fonts/${file}`), weight })),
);
