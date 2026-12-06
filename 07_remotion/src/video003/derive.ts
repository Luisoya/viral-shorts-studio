// Valores derivados del vídeo 003. Ningún número se escribe a mano: todo sale del JSON.
export type Spec003 = {
  record: {athlete: string; place: string; total_s: number; distance_m: number};
  splits: {label: string; m: number; s: number}[];
  second_half_s: number;
};

export const dec1 = (n: number) => n.toFixed(1).replace('.', ',');

// 68 -> "1:08" · 854 -> "14:14" · 3629 -> "1:00:29"
export const clock = (totalSeconds: number) => {
  const t = Math.round(totalSeconds);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
};

export const derive = (spec: Spec003) => {
  const {total_s, distance_m} = spec.record;
  const firstHalf = spec.splits[spec.splits.length - 1].s;
  const avgKmh = distance_m / 1000 / (total_s / 3600);
  const secondHalfKmh = distance_m / 2 / 1000 / (spec.second_half_s / 3600);
  const t100 = (total_s * 100) / distance_m;
  const t400 = (total_s * 400) / distance_m;
  return {
    avgKmh, secondHalfKmh, t100, t400,
    avgKmhLabel: dec1(avgKmh), // "21,2"
    secondHalfKmhLabel: dec1(secondHalfKmh), // "21,4"
    t100Label: `${Math.round(t100)} S`, // "17 S"
    t400Label: clock(t400), // "1:08"
    halvesDiff: firstHalf - spec.second_half_s, // 88
    reps100: Math.round(distance_m / 100), // 422
    firstHalfLabel: clock(firstHalf),
    secondHalfLabel: clock(spec.second_half_s),
    totalLabel: clock(total_s),
  };
};
