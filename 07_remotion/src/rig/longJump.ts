// Salto de longitud: carrera de velocista (gait run de line-art-animation, en px) → batida → vuelo
// (parábola de la cadera + poses clave GSAP pausadas) → caída en la arena con los pies clavados.
// Unidades de mundo del rig: 200 u = 1 m (el rig mide ~400 u). La tabla de batida está en x = 0.
import gsap from "gsap";
import { DIM, POSE_KEYS, STAND, type Pose } from "./skeleton";
import { gait } from "./vendor/gait";

export const U_PER_M = 200;
export const FLIGHT_F = 28; // ≈ 0,93 s de vuelo real
const FPS = 30;

// velocista: ~10 m/s, apoyo corto (duty 0,25), ~4,8 pasos/s
const RUN = gait({ kind: "run", thigh: DIM.thigh, shin: DIM.shin, stride: 210, lift: 90, heelKick: 40, toe: 22, ground: 0, ankleY: -DIM.ankleH, period: 0.42, duty: 0.25 });
const PHASE0 = 0.25; // en t = 0 el pie cercano termina su apoyo: es la batida

function runPose(t: number): Pose {
  const phase = PHASE0 + t / FPS / RUN.period;
  const off = -80 + (RUN.speed * t) / FPS; // cadera en x = −40 al batir
  const p = RUN.pose(phase, 1);
  const [a, b] = p.feet;
  const th = (k: typeof a) => (Math.atan2(-(k.knee[0] - p.hip[0]), k.knee[1] - p.hip[1]) * 180) / Math.PI;
  const tA = th(a);
  const tB = th(b);
  return {
    ...STAND,
    rootX: p.hip[0] + off,
    rootY: p.hip[1] - DIM.hipY,
    torso: 12,
    neck: 6,
    ankNx: a.ankle[0] + off, ankNy: a.ankle[1], ftN: a.pitch,
    ankFx: b.ankle[0] + off, ankFy: b.ankle[1], ftF: b.pitch,
    uaN: -tB * 1.1 + 4, faN: -tB * 1.1 - 75, hN: -tB * 1.1 - 75,
    uaF: -tA * 1.1 + 4, faF: -tA * 1.1 - 75, hF: -tA * 1.1 - 75,
  };
}

type Rel = { torso: number; neck: number; uaN: number; faN: number; hN: number; uaF: number; faF: number; hF: number; aNx: number; aNy: number; aFx: number; aFy: number; ftN: number; ftF: number };
const KEYS: { f: number; r: Rel; ease?: string }[] = [
  // batida: rodilla libre arriba, brazo contrario arriba
  { f: 0, r: { torso: 10, neck: 8, uaN: -150, faN: -165, hN: -165, uaF: 45, faF: 25, hF: 25, aNx: -60, aNy: 185, aFx: 70, aFy: 110, ftN: 20, ftF: 10 } },
  // "colgado": brazos arriba, piernas atrás
  { f: 7, r: { torso: -4, neck: 4, uaN: -175, faN: -175, hN: -175, uaF: 175, faF: 178, hF: 178, aNx: -70, aNy: 165, aFx: -25, aFy: 160, ftN: 25, ftF: 20 }, ease: "power2.out" },
  { f: 12, r: { torso: -2, neck: 4, uaN: -170, faN: -168, hN: -168, uaF: 182, faF: 185, hF: 185, aNx: -55, aNy: 160, aFx: -10, aFy: 155, ftN: 20, ftF: 15 } },
  // piernas delante para la caída
  { f: 20, r: { torso: 32, neck: 12, uaN: -80, faN: -70, hN: -70, uaF: 275, faF: 285, hF: 285, aNx: 125, aNy: 120, aFx: 115, aFy: 130, ftN: -15, ftF: -15 }, ease: "power2.inOut" },
  { f: FLIGHT_F, r: { torso: 42, neck: 15, uaN: -60, faN: -45, hN: -45, uaF: 295, faF: 305, hF: 305, aNx: 130, aNy: 100, aFx: 120, aFy: 100, ftN: -20, ftF: -20 }, ease: "power1.in" },
  // sentado en la arena
  { f: FLIGHT_F + 8, r: { torso: 55, neck: 20, uaN: -30, faN: -20, hN: -20, uaF: 320, faF: 330, hF: 330, aNx: 0, aNy: 0, aFx: 0, aFy: 0, ftN: -10, ftF: -10 }, ease: "power2.out" },
  { f: FLIGHT_F + 40, r: { torso: 48, neck: 10, uaN: -20, faN: -10, hN: -10, uaF: 330, faF: 340, hF: 340, aNx: 0, aNy: 0, aFx: 0, aFy: 0, ftN: -10, ftF: -10 }, ease: "sine.inOut" },
];

let built: { tl: gsap.core.Timeline; s: Rel } | null = null;
function rel(t: number): Rel {
  if (!built) {
    const s: Rel = { ...KEYS[0].r };
    const tl = gsap.timeline({ paused: true });
    for (let i = 0; i < KEYS.length - 1; i++) {
      const a = KEYS[i];
      const b = KEYS[i + 1];
      tl.fromTo(s, { ...a.r }, { ...b.r, duration: (b.f - a.f) / FPS, ease: b.ease ?? "power1.inOut", immediateRender: false }, a.f / FPS);
    }
    built = { tl, s };
  }
  built.tl.seek(Math.max(0, Math.min(t, KEYS[KEYS.length - 1].f)) / FPS, true);
  return { ...built.s };
}

/** Pose del saltador. t en frames reales desde la batida (negativo = carrera). */
export function jumpPose(t: number, meters: number): Pose {
  if (t <= -4) return runPose(t);
  const landHeel = U_PER_M * meters;
  const startX = -40;
  const landX = landHeel - 130;
  const r = rel(Math.max(0, t));
  let rootX: number;
  let rootY: number;
  if (t <= FLIGHT_F) {
    const u = Math.max(0, t) / FLIGHT_F;
    rootX = startX + (landX - startX) * u;
    rootY = -195 + (-110 + 195) * u - 4 * 120 * u * (1 - u);
  } else {
    const e = 1 - Math.exp(-(t - FLIGHT_F) / 4);
    rootX = landX + 35 * e;
    rootY = -110 + 32 * e;
  }
  const landed = t >= FLIGHT_F;
  const p: Pose = {
    ...STAND,
    rootX,
    rootY,
    torso: r.torso, neck: r.neck,
    uaN: r.uaN, faN: r.faN, hN: r.hN, uaF: r.uaF, faF: r.faF, hF: r.hF,
    ankNx: landed ? landHeel + 10 : rootX + r.aNx, ankNy: landed ? -10 : rootY + r.aNy, ftN: r.ftN,
    ankFx: landed ? landHeel - 6 : rootX + r.aFx, ankFy: landed ? -10 : rootY + r.aFy, ftF: r.ftF,
  };
  if (t < 0) {
    // mezcla de 4 frames entre la carrera y la batida (sin saltos de pose)
    const w = (t + 4) / 4;
    const a = runPose(t);
    const out = {} as Pose;
    for (const k of POSE_KEYS) out[k] = a[k] + (p[k] - a[k]) * w;
    return out;
  }
  return p;
}
