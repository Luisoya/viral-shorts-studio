// Salto de altura (Fosbury): carrera (gait run) → batida → giro de espaldas al listón (espejo)
// → rotación del cuerpo entero sobre la pelvis, arco de espalda sobre el listón, patada de piernas
// → caída de espaldas en la colchoneta. Poses clave en un timeline GSAP PAUSADO (seek por frame).
// Coordenadas de la trayectoria en METROS (x hacia delante, y altura de la pelvis).
import gsap from "gsap";
import { DIM, STAND, type Pose } from "./skeleton";
import { gait } from "./vendor/gait";

export const HJ_FLIGHT = 27; // ≈ 0,9 s de vuelo real
const FPS = 30;
export const U_PER_M = 210; // el monigote (~400 u) mide ~1,9 m

const RUN = gait({ kind: "run", thigh: DIM.thigh, shin: DIM.shin, stride: 190, lift: 80, heelKick: 30, toe: 22, ground: 0, ankleY: -DIM.ankleH, period: 0.46, duty: 0.3 });

export type HJ = { pose: Pose; rot: number; mirror: boolean; xm: number; ym: number }; // pose con raíz en (0,0)

type K = {
  xm: number; ym: number; rot: number;
  torso: number; neck: number; uaN: number; faN: number; uaF: number; faF: number;
  aNx: number; aNy: number; aFx: number; aFy: number;
};
// xm relativo a la batida; ym = altura de la pelvis respecto al listón (dy) se calcula con `bar`
const KEYS: { f: number; k: (bar: number) => K; ease?: string }[] = [
  { f: 0, k: () => ({ xm: 0, ym: 1.02, rot: 0, torso: -8, neck: 0, uaN: -150, faN: -165, uaF: -140, faF: -160, aNx: -20, aNy: 186, aFx: 60, aFy: 95 }) },
  { f: 5, k: (b) => ({ xm: 0.35, ym: b * 0.62 + 0.4, rot: 25, torso: -5, neck: -5, uaN: -40, faN: -30, uaF: -30, faF: -20, aNx: -10, aNy: 175, aFx: 25, aFy: 150 }), ease: "power2.out" },
  { f: 10, k: (b) => ({ xm: 0.75, ym: b * 0.9 + 0.15, rot: 65, torso: -18, neck: -20, uaN: 10, faN: 10, uaF: 15, faF: 15, aNx: -30, aNy: 160, aFx: -10, aFy: 165 }), ease: "power1.out" },
  // cima: pelvis justo encima del listón, espalda arqueada
  { f: 14, k: (b) => ({ xm: 1.05, ym: b + 0.1, rot: 95, torso: -35, neck: -35, uaN: 20, faN: 20, uaF: 25, faF: 25, aNx: -70, aNy: 140, aFx: -55, aFy: 145 }), ease: "sine.out" },
  // patada: piernas arriba para no tirar el listón
  { f: 19, k: (b) => ({ xm: 1.35, ym: b - 0.05, rot: 125, torso: -10, neck: 10, uaN: -40, faN: -50, uaF: -35, faF: -45, aNx: 150, aNy: 40, aFx: 140, aFy: 55 }), ease: "power2.inOut" },
  { f: HJ_FLIGHT, k: () => ({ xm: 1.7, ym: 1.0, rot: 112, torso: 0, neck: 5, uaN: -70, faN: -80, uaF: -60, faF: -70, aNx: 110, aNy: 70, aFx: 100, aFy: 85 }), ease: "power2.in" },
  // de espaldas en la colchoneta
  { f: HJ_FLIGHT + 8, k: () => ({ xm: 1.82, ym: 0.78, rot: 98, torso: 4, neck: 4, uaN: -85, faN: -95, uaF: -75, faF: -85, aNx: 80, aNy: 115, aFx: 70, aFy: 125 }), ease: "power2.out" },
  { f: HJ_FLIGHT + 60, k: () => ({ xm: 1.84, ym: 0.77, rot: 96, torso: 2, neck: 2, uaN: -95, faN: -105, uaF: -85, faF: -95, aNx: 75, aNy: 120, aFx: 66, aFy: 128 }), ease: "sine.inOut" },
];

const cache = new Map<number, { tl: gsap.core.Timeline; s: K }>();
function keyed(t: number, bar: number): K {
  let c = cache.get(bar);
  if (!c) {
    const full = KEYS.map((k) => ({ f: k.f, v: k.k(bar), ease: k.ease }));
    const s: K = { ...full[0].v };
    const tl = gsap.timeline({ paused: true });
    for (let i = 0; i < full.length - 1; i++) {
      tl.fromTo(s, { ...full[i].v }, { ...full[i + 1].v, duration: (full[i + 1].f - full[i].f) / FPS, ease: full[i + 1].ease ?? "power1.inOut", immediateRender: false }, full[i].f / FPS);
    }
    c = { tl, s };
    cache.set(bar, c);
  }
  c.tl.seek(Math.max(0, Math.min(t, KEYS[KEYS.length - 1].f)) / FPS, true);
  return { ...c.s };
}

const toPose = (k: K): Pose => ({
  ...STAND,
  rootX: 0, rootY: 0,
  torso: k.torso, neck: k.neck,
  uaN: k.uaN, faN: k.faN, hN: k.faN, uaF: k.uaF, faF: k.faF, hF: k.faF,
  ankNx: k.aNx, ankNy: k.aNy, ftN: 0, ankFx: k.aFx, ankFy: k.aFy, ftF: 0,
});

function runHJ(t: number): HJ {
  const phase = 0.3 + t / FPS / RUN.period;
  const p = RUN.pose(phase, 1);
  const dx = (RUN.speed * t) / FPS / U_PER_M; // metros respecto a la batida
  const [a, b] = p.feet;
  const th = (k: typeof a) => (Math.atan2(-(k.knee[0] - p.hip[0]), k.knee[1] - p.hip[1]) * 180) / Math.PI;
  const tA = th(a);
  const tB = th(b);
  const hipY = p.hip[1]; // negativo (u)
  const pose: Pose = {
    ...STAND,
    rootX: 0, rootY: 0, torso: -4, neck: 0,
    ankNx: a.ankle[0] - p.hip[0], ankNy: a.ankle[1] - hipY + DIM.hipY, ftN: a.pitch,
    ankFx: b.ankle[0] - p.hip[0], ankFy: b.ankle[1] - hipY + DIM.hipY, ftF: b.pitch,
    uaN: -tB, faN: -tB - 70, hN: -tB - 70, uaF: -tA, faF: -tA - 70, hF: -tA - 70,
  };
  return { pose, rot: 0, mirror: false, xm: dx, ym: (-(hipY - DIM.hipY)) / U_PER_M };
}

/** t en frames reales desde la batida; bar = altura del listón en metros. */
export function highJump(t: number, bar: number): HJ {
  if (t < -3) return runHJ(t);
  const k = keyed(Math.max(0, t), bar);
  const out: HJ = { pose: toPose(k), rot: k.rot, mirror: t >= 3, xm: k.xm, ym: k.ym };
  if (t < 0) {
    const r = runHJ(t);
    const w = (t + 3) / 3;
    const P = {} as Pose;
    for (const key of Object.keys(out.pose) as (keyof Pose)[]) P[key] = r.pose[key] + (out.pose[key] - r.pose[key]) * w;
    return { pose: P, rot: 0, mirror: false, xm: r.xm + (out.xm - r.xm) * w, ym: r.ym + (out.ym - r.ym) * w };
  }
  return out;
}
