// Datos de video_007: se validan con zod al cargar (si el JSON no valida, el render falla
// antes de pintar nada) y todo lo derivado (metros, orden, ratio) se calcula aquí.
import { z } from "zod";
import raw from "../../specs/video_007.json";

const Sport = z.enum(["cricket", "baseball", "tennis", "pelota", "badminton"]);
export type Sport = z.infer<typeof Sport>;

const Spec = z.object({
  id: z.literal("video_007"),
  title: z.string(),
  series: z.string(),
  format: z.object({
    width: z.literal(1080),
    height: z.literal(1920),
    fps: z.literal(30),
    durationInFrames: z.literal(990),
  }),
  reaction: z.object({
    seconds: z.number().positive(),
    label: z.string(),
    context: z.string(),
    source: z.string(),
  }),
  slowMotionFactor: z.number().int().positive(),
  ruler: z.object({
    maxMeters: z.number().positive(),
    pxPerMeter: z.number().positive(),
    x0: z.number(),
    tickEvery: z.number().positive(),
  }),
  records: z
    .array(
      z.object({
        sport: Sport,
        label: z.string().min(1),
        speedKmh: z.number().positive(),
        speedShown: z.string().regex(/^\d+ KM\/H$/),
        athlete: z.string().min(1),
        year: z.number().int().min(1900).max(2026),
        tag: z.string().nullable(),
        source: z.string().min(1),
      }),
    )
    .length(5),
  ratio: z.object({ numerator: Sport, denominator: Sport, label: z.string() }),
  sourcesLine: z.array(z.string()).min(1),
});

const spec = Spec.parse(raw);

// Regla fija: 0-40 m entre x=120 y x=960 → 21 px/m. Se comprueba, no se ajusta.
if (spec.ruler.x0 + spec.ruler.maxMeters * spec.ruler.pxPerMeter !== 960) {
  throw new Error("La regla debe ir de x=120 a x=960 con 21 px/m");
}

export const metersIn = (kmh: number, seconds: number) => (kmh / 3.6) * seconds;

export const records = spec.records
  .map((r) => {
    const meters = metersIn(r.speedKmh, spec.reaction.seconds);
    return { ...r, meters, metersShown: Math.round(meters), ms: r.speedKmh / 3.6 };
  })
  // ranking por velocidad: de menor a mayor (orden de revelación #5 → #1)
  .sort((a, b) => a.speedKmh - b.speedKmh)
  .map((r, i, arr) => ({ ...r, rank: arr.length - i }));

export type RecordRow = (typeof records)[number];

export const bySport = (s: Sport) => {
  const r = records.find((x) => x.sport === s);
  if (!r) throw new Error(`Falta el deporte ${s}`);
  return r;
};

const num = bySport(spec.ratio.numerator);
const den = bySport(spec.ratio.denominator);
export const ratio = num.speedKmh / den.speedKmh;
// "3,5" con coma decimal
export const ratioShown = ratio.toFixed(1).replace(".", ",");

export const SPEC = spec;
export const PX_PER_M = spec.ruler.pxPerMeter;
export const RULER_X0 = spec.ruler.x0;
export const meterToX = (m: number) => RULER_X0 + m * PX_PER_M;
export const REACTION_S = spec.reaction.seconds;
export const SLOWMO = spec.slowMotionFactor;
// 0,23 s reales a 30 fps = 6,9 frames → 7 en tiempo real, 28 en cámara lenta ×4
export const REAL_FLIGHT_FRAMES = Math.round(REACTION_S * spec.format.fps);
export const SLOW_FLIGHT_FRAMES = Math.round(REACTION_S * spec.format.fps * SLOWMO);

// Comprobación cruzada con los números del brief (si un dato cambia, esto avisa)
const expected: Record<Sport, number> = { cricket: 10, baseball: 11, tennis: 17, pelota: 20, badminton: 36 };
for (const r of records) {
  if (r.metersShown !== expected[r.sport]) {
    throw new Error(`Distancia de ${r.sport} = ${r.metersShown} m, el brief dice ${expected[r.sport]} m`);
  }
}
if (ratioShown !== "3,5") throw new Error(`Ratio ${ratioShown} ≠ 3,5`);
if (SLOW_FLIGHT_FRAMES !== 28 || REAL_FLIGHT_FRAMES !== 7) throw new Error("Frames de vuelo inesperados");
