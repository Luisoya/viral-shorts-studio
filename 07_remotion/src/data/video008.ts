import { z } from "zod";
import raw from "../../specs/video_008.json";

const Jump = z.object({
  id: z.enum(["owens", "beamon", "powell"]),
  athlete: z.string(),
  meters: z.number().positive().max(10),
  year: z.number().int(),
  brokenIn: z.number().int().nullable(),
  place: z.string(),
  tag: z.string().nullable(),
  previous: z.number().optional(),
  source: z.string(),
});

const Spec = z.object({
  id: z.literal("video_008"),
  title: z.string(),
  series: z.string(),
  format: z.object({ width: z.literal(1080), height: z.literal(1920), fps: z.literal(30), durationInFrames: z.literal(960) }),
  currentYear: z.number().int(),
  ruler: z.object({ maxMeters: z.number(), pxPerMeter: z.number(), x0: z.number() }),
  jumps: z.array(Jump).length(3),
  maxStepBeforeBeamonCm: z.number(),
  maxStepSource: z.string(),
  anchor: z.object({ label: z.string(), meters: z.number(), source: z.string() }),
  sourcesLine: z.array(z.string()),
});

export const S8 = Spec.parse(raw);
if (S8.ruler.x0 + S8.ruler.maxMeters * S8.ruler.pxPerMeter !== 960) throw new Error("Regla 0-10 m debe ir de 120 a 960");

export const jump = (id: "owens" | "beamon" | "powell") => {
  const j = S8.jumps.find((x) => x.id === id);
  if (!j) throw new Error(id);
  return j;
};
export const OWENS = jump("owens");
export const BEAMON = jump("beamon");
export const POWELL = jump("powell");

/** "8,95" con coma decimal */
export const m2 = (m: number) => m.toFixed(2).replace(".", ",");
export const mx = (m: number) => S8.ruler.x0 + m * S8.ruler.pxPerMeter;

// cálculos propios
export const overTriple = POWELL.meters - S8.anchor.meters; // 2,20
export const beamonJumpCm = Math.round(((BEAMON.meters - (BEAMON.previous ?? 0)) * 100)); // 55
export const powellOverBeamonCm = Math.round((POWELL.meters - BEAMON.meters) * 100); // 5
export const owensYears = (OWENS.brokenIn ?? 0) - OWENS.year; // 25
export const beamonYears = (BEAMON.brokenIn ?? 0) - BEAMON.year; // 23
export const powellYears = S8.currentYear - POWELL.year; // 35

const chk: [string, number, number][] = [
  ["overTriple", Math.round(overTriple * 100), 220],
  ["beamonJumpCm", beamonJumpCm, 55],
  ["powellOverBeamonCm", powellOverBeamonCm, 5],
  ["owensYears", owensYears, 25],
  ["beamonYears", beamonYears, 23],
  ["powellYears", powellYears, 35],
];
for (const [k, v, e] of chk) if (v !== e) throw new Error(`${k} = ${v}, esperado ${e}`);
