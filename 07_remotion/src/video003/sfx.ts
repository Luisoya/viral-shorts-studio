// Efectos del vídeo 003 en frames globales (30 fps). Archivos en public/video_003/sfx/.
const every = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let f = from; f <= to; f += step) out.push(f);
  return out;
};

export const sfx: {file: string; frames: number[]; volume?: number}[] = [
  {file: 'beep.wav', frames: [0, 4, 8, 375, 379], volume: 0.8},
  {file: 'tick.wav', frames: [66, 186, 246, 360, ...every(615, 651, 3)], volume: 0.7},
  {file: 'whoosh.wav', frames: [120, 600], volume: 0.7},
  {file: 'impact.wav', frames: [436], volume: 1},
  {file: 'riser.wav', frames: [480], volume: 0.6},
  {file: 'glass.wav', frames: [510], volume: 0.9},
  {file: 'impact.wav', frames: [510], volume: 0.8},
  {file: 'ding.wav', frames: [546], volume: 0.7},
  {file: 'pluck.wav', frames: every(660, 675, 3), volume: 0.6},
];

export const MUSIC = {file: 'music_v003.wav', volume: 0.32};
