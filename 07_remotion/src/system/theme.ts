export const theme = {
  w: 1080,
  h: 1920,
  fps: 30,
  color: {
    bg: '#0B0D10',
    panel: '#151A21',
    slot: '#3A414C',
    text: '#F5F7FA',
    muted: '#8A93A0',
    accent: '#FF3B3B', // acento provisional de Humano vs. Límite (rojo LED)
    accentDim: '#5A1414',
    ecg: '#22E28A',
  },
  font: {
    head: '"Inter Tight", sans-serif',
    mono: '"JetBrains Mono", monospace',
    led: '"DSEG7 Classic", monospace',
  },
  // área útil (zonas seguras de Shorts/TikTok/Reels)
  safe: {x0: 120, x1: 960, y0: 260, y1: 1480},
  spring: {text: {damping: 14, stiffness: 160}, bar: {damping: 18, stiffness: 120}},
  shadow: '0 4px 16px rgba(0,0,0,0.6)',
} as const;
