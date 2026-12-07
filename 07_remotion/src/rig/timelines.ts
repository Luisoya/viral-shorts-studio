// Poses clave por deporte → timeline GSAP PAUSADO que se coloca con seek(frame / fps).
// Nunca se reproduce solo (sin requestAnimationFrame): Remotion manda.
// Frames en tiempo local de la escena de revelación: f0-5 entrada, f6-26 acción, suelta en f26.
import gsap from "gsap";
import { DIM, POSE_KEYS, STAND, type Implement, type Pose } from "./skeleton";
import { gait } from "./vendor/gait";

export type SportId = "cricket" | "baseball" | "tennis" | "pelota" | "badminton";
export const FPS = 30;
export const RELEASE_F = 26;

type Key = { f: number; p: Partial<Pose>; ease?: string };

export const IMPLEMENT: Record<SportId, Implement> = {
  cricket: "ball",
  baseball: "ball",
  tennis: "racketTennis",
  pelota: "cesta",
  badminton: "racketBadminton",
};

// ── Carrera del bowler: gait({kind:'run'}) de line-art-animation, en px ──────────────────
const RUN = gait({ kind: "run", thigh: DIM.thigh, shin: DIM.shin, stride: 120, lift: 70, heelKick: 24, toe: 22, ground: 0, ankleY: -DIM.ankleH, period: 0.5 });
const RUN_START_X = -230;
export const RUN_END_F = 15;
const goAt = (f: number) => Math.min(1, Math.max(0, (f - 3) / 5)); // arranca en f3, a tope en f8

/** Estado de la carrera integrando fase y avance con dt fijo: el pie apoyado no desliza. */
function runState(frame: number) {
  let phase = 0;
  let x = RUN_START_X;
  const sub = 4;
  const dt = 1 / FPS / sub;
  for (let i = 0; i < frame * sub; i++) {
    const go = goAt(i / sub);
    phase += (dt / RUN.period) * go;
    x += RUN.speed * dt * go;
  }
  const go = goAt(frame);
  const p = RUN.pose(phase, go);
  const off = x - 40; // la cadera del solver está en x = 40
  return { p, x: off, go, phase };
}

export function runPose(frame: number): Pose {
  const { p, x, go } = runState(frame);
  const hipX = p.hip[0] + x;
  const [a, b] = p.feet;
  // brazos opuestos a las piernas: siguen el ángulo del muslo contrario (no un seno libre)
  const thighAngle = (foot: typeof a) => (Math.atan2(-(foot.knee[0] - p.hip[0]), foot.knee[1] - p.hip[1]) * 180) / Math.PI;
  const tA = thighAngle(a);
  const tB = thighAngle(b);
  return {
    ...STAND,
    rootX: hipX,
    rootY: p.hip[1] - DIM.hipY,
    torso: 4 + 10 * go,
    neck: 6,
    ankNx: a.ankle[0] + x, ankNy: a.ankle[1], ftN: a.pitch,
    ankFx: b.ankle[0] + x, ankFy: b.ankle[1], ftF: b.pitch,
    uaN: -tB * 0.9 + 4, faN: -tB * 0.9 - 60 * go, hN: -tB * 0.9 - 60 * go,
    uaF: -tA * 0.9 + 4, faF: -tA * 0.9 - 60 * go, hF: -tA * 0.9 - 60 * go,
    imp: 0,
  };
}

// ── Poses clave ───────────────────────────────────────────────────────────────────────
const KEYS: Record<SportId, () => Key[]> = {
  cricket: () => {
    const g = runPose(RUN_END_F);
    return [
      { f: RUN_END_F, p: g },
      // salto de preparación (bound): brazos arriba, rodillas recogidas
      { f: 18, p: { rootX: g.rootX + 45, rootY: -232, torso: -4, uaN: -150, faN: -165, hN: -170, uaF: -168, faF: -176, hF: -178, ankNx: g.rootX + 20, ankNy: -72, ftN: 30, ankFx: g.rootX + 95, ankFy: -84, ftF: 10 }, ease: "power2.out" },
      // apoyo del pie delantero, brazo de lanzar abajo-atrás
      { f: 20, p: { rootX: 60, rootY: -190, torso: -12, neck: 2, uaN: 30, faN: 30, hN: 30, uaF: -150, faF: -152, hF: -150, ankNx: -5, ankNy: -10, ftN: 0, ankFx: 135, ankFy: -10, ftF: 0 }, ease: "power2.in" },
      { f: 23, p: { rootX: 85, rootY: -186, torso: 5, uaN: 120, faN: 120, hN: 120, uaF: -90, faF: -80, hF: -80, ankNx: 5, ankNy: -18, ftN: 25 }, ease: "power1.in" },
      // SUELTA: brazo justo pasada la vertical
      { f: RELEASE_F, p: { rootX: 105, rootY: -182, torso: 25, neck: 18, uaN: 195, faN: 200, hN: 205, uaF: 10, faF: -40, hF: -40, ankNx: 40, ankNy: -40, ftN: 40 }, ease: "power3.in" },
      { f: 30, p: { rootX: 125, rootY: -181, torso: 40, neck: 25, uaN: 290, faN: 300, hN: 300, uaF: 40, faF: 0, hF: 0, ankNx: 150, ankNy: -70, ftN: 10 }, ease: "power2.out" },
      { f: 36, p: { rootX: 135, rootY: -187, torso: 34, uaN: 330, faN: 335, hN: 335, ankNx: 200, ankNy: -10, ftN: 0 }, ease: "power2.out" },
      { f: 74, p: { rootY: -189, torso: 30 }, ease: "sine.inOut" },
    ];
  },
  baseball: () => [
    { f: 0, p: { ...STAND, rootY: -192, torso: 0, uaN: 15, faN: -125, hN: -125, uaF: -15, faF: -120, hF: -120, ankNx: -25, ankFx: 35 } },
    { f: 6, p: {} },
    // elevación de rodilla
    { f: 11, p: { rootX: -5, rootY: -196, torso: -6, ankFx: 20, ankFy: -125, ftF: 20 }, ease: "power2.out" },
    { f: 15, p: { rootX: -6, rootY: -196 } }, // hold de 4 frames
    // zancada + armado
    { f: 21, p: { rootX: 65, rootY: -172, torso: -8, uaN: 95, faN: 60, hN: 60, uaF: -85, faF: -95, hF: -95, ankFx: 185, ankFy: -10, ftF: 0 }, ease: "power2.in" },
    { f: 24, p: { rootX: 92, rootY: -170, torso: 2, uaN: 105, faN: 140, hN: 140, uaF: -40, faF: -60, hF: -60 }, ease: "power1.inOut" },
    // SUELTA
    { f: RELEASE_F, p: { rootX: 115, rootY: -170, torso: 28, neck: 15, uaN: 200, faN: 225, hN: 230, uaF: 10, faF: -60, hF: -60, ankNx: 15, ankNy: -22, ftN: 30 }, ease: "power3.in" },
    { f: 30, p: { rootX: 130, rootY: -178, torso: 44, neck: 20, uaN: 290, faN: 310, hN: 310, ankNx: 60, ankNy: -80, ftN: 20 }, ease: "power2.out" },
    { f: 35, p: { rootX: 140, rootY: -186, torso: 34, uaN: 330, faN: 345, hN: 345, ankNx: 150, ankNy: -10, ftN: 0 }, ease: "power2.out" },
    { f: 74, p: { rootY: -188, torso: 30 }, ease: "sine.inOut" },
  ],
  tennis: () => [
    { f: 0, p: { ...STAND, rootX: -5, rootY: -192, torso: 0, ankNx: -55, ankFx: 45, uaN: -25, faN: -50, hN: -60, imp: -70, uaF: -30, faF: -60, hF: -60 } },
    { f: 6, p: {} },
    // lanzamiento de bola: brazo libre arriba, raqueta atrás
    { f: 12, p: { rootY: -188, torso: -5, uaF: -172, faF: -176, hF: -178, uaN: 55, faN: 45, hN: 40, imp: 20 }, ease: "power2.out" },
    // posición de trofeo (hold)
    { f: 15, p: { rootX: 0, rootY: -168, torso: -18, uaN: 95, faN: 165, hN: 170, imp: 175, uaF: -170, faF: -175, hF: -176 }, ease: "power2.inOut" },
    { f: 19, p: { rootX: 2, rootY: -165, torso: -19 } },
    // caída de raqueta + impulso
    { f: 22, p: { rootX: 25, rootY: -205, torso: -10, uaN: 175, faN: 20, hN: 15, imp: 10, uaF: -120, faF: -110, hF: -110, ankNx: -30, ankNy: -24, ftN: 35, ankFx: 50, ankFy: -30, ftF: 30 }, ease: "power2.in" },
    // CONTACTO
    { f: RELEASE_F, p: { rootX: 45, rootY: -230, torso: 8, neck: -10, uaN: 195, faN: 198, hN: 200, imp: 202, uaF: 15, faF: -40, hF: -40, ankNx: -10, ankNy: -45, ftN: 40, ankFx: 75, ankFy: -55, ftF: 25 }, ease: "power3.in" },
    { f: 30, p: { rootX: 70, rootY: -200, torso: 35, neck: 10, uaN: 285, faN: 300, hN: 305, imp: 310, ankFx: 95, ankFy: -20 }, ease: "power2.out" },
    { f: 34, p: { rootX: 85, rootY: -187, torso: 32, uaN: 345, faN: 350, hN: 355, imp: 360, ankFx: 110, ankFy: -10, ftF: 0, ankNx: 40, ankNy: -60, ftN: 20 }, ease: "power2.out" },
    { f: 40, p: { rootY: -189, torso: 30, ankNx: -15, ankNy: -40, ftN: 30 }, ease: "power1.out" },
    { f: 74, p: { rootY: -190, torso: 28 }, ease: "sine.inOut" },
  ],
  pelota: () => [
    { f: 0, p: { ...STAND, rootY: -190, torso: 2, ankNx: -30, ankFx: 35, uaN: 25, faN: 5, hN: 0, imp: 40, uaF: -20, faF: -40, hF: -40 } },
    { f: 6, p: {} },
    // armado atrás
    { f: 12, p: { rootX: -25, rootY: -186, torso: -15, ankFx: 40, ankFy: -30, ftF: 20, uaN: 105, faN: 115, hN: 120, imp: 150, uaF: -80, faF: -85, hF: -85 }, ease: "power2.out" },
    { f: 15, p: { rootX: -28, rootY: -186 } },
    // zancada
    { f: 20, p: { rootX: 60, rootY: -170, torso: -8, ankFx: 175, ankFy: -10, ftF: 0, uaN: 80, faN: 70, hN: 75, imp: 100, uaF: -60, faF: -60, hF: -60 }, ease: "power2.in" },
    // latigazo: el brazo pasa, la cesta se queda atrás
    { f: 23, p: { rootX: 85, rootY: -168, torso: 15, uaN: 20, faN: -5, hN: 0, imp: 60, ankNx: -15, ankNy: -14, ftN: 20 }, ease: "power1.in" },
    // SUELTA
    { f: RELEASE_F, p: { rootX: 105, rootY: -170, torso: 32, neck: 12, uaN: -60, faN: -85, hN: -90, imp: -120, uaF: 30, faF: 10, hF: 10, ankNx: 10, ankNy: -20, ftN: 30 }, ease: "power4.in" },
    { f: 30, p: { rootX: 120, rootY: -178, torso: 38, uaN: -115, faN: -135, hN: -140, imp: -165, ankNx: 80, ankNy: -70, ftN: 15 }, ease: "power2.out" },
    { f: 36, p: { rootX: 130, rootY: -186, torso: 30, uaN: -95, faN: -115, hN: -118, imp: -140, ankNx: 190, ankNy: -10, ftN: 0 }, ease: "power2.out" },
    { f: 74, p: { rootY: -188, torso: 26 }, ease: "sine.inOut" },
  ],
  badminton: () => [
    { f: 0, p: { ...STAND, rootY: -180, torso: 12, ankNx: -45, ankFx: 50, uaN: -50, faN: -130, hN: -140, imp: -150, uaF: -40, faF: -70, hF: -70 } },
    { f: 6, p: {} },
    // carga: raqueta atrás, brazo libre apunta al volante
    { f: 10, p: { rootX: -10, rootY: -160, torso: -5, uaN: 100, faN: 150, hN: 155, imp: 160, uaF: -160, faF: -165, hF: -165 }, ease: "power2.out" },
    { f: 13, p: { rootX: -10, rootY: -158 } },
    // salto + caída de raqueta
    { f: 20, p: { rootX: 35, rootY: -285, torso: -22, uaN: 170, faN: 15, hN: 10, imp: 8, uaF: -150, faF: -150, hF: -150, ankNx: -30, ankNy: -120, ftN: 40, ankFx: 75, ankFy: -150, ftF: 10 }, ease: "power2.out" },
    // CONTACTO arriba y delante
    { f: RELEASE_F, p: { rootX: 55, rootY: -295, torso: 18, neck: -5, uaN: 215, faN: 220, hN: 222, imp: 225, uaF: 25, faF: -30, hF: -30, ankNx: 20, ankNy: -150, ftN: 10, ankFx: 30, ankFy: -110, ftF: 30 }, ease: "power4.in" },
    { f: 30, p: { rootX: 75, rootY: -240, torso: 48, neck: 15, uaN: 310, faN: 325, hN: 328, imp: 335, ankNx: 110, ankNy: -90, ftN: 5, ankFx: -10, ankFy: -80, ftF: 20 }, ease: "power2.out" },
    { f: 36, p: { rootX: 90, rootY: -178, torso: 30, uaN: 335, faN: 345, hN: 348, imp: 350, ankNx: 150, ankNy: -10, ftN: 0, ankFx: 25, ankFy: -10, ftF: 0 }, ease: "power2.in" },
    { f: 44, p: { rootY: -188, torso: 22 }, ease: "power1.out" },
    { f: 89, p: { rootY: -189, torso: 20 }, ease: "sine.inOut" },
  ],
};

type Built = { tl: gsap.core.Timeline; state: Pose; first: number; last: number };
const cache = new Map<SportId, Built>();

function build(sport: SportId): Built {
  const keys = KEYS[sport]();
  // completar cada clave con la anterior (poses completas → fromTo explícitos, deterministas)
  const full: { f: number; p: Pose; ease: string }[] = [];
  let prev: Pose = { ...STAND };
  for (const k of keys) {
    prev = { ...prev, ...k.p };
    full.push({ f: k.f, p: { ...prev }, ease: k.ease ?? "power1.inOut" });
  }
  const state: Pose = { ...full[0].p };
  const tl = gsap.timeline({ paused: true });
  for (let i = 0; i < full.length - 1; i++) {
    const a = full[i];
    const b = full[i + 1];
    tl.fromTo(state, { ...a.p }, { ...b.p, duration: (b.f - a.f) / FPS, ease: b.ease, immediateRender: false }, a.f / FPS);
  }
  return { tl, state, first: full[0].f, last: full[full.length - 1].f };
}

/** Pose del deporte en un frame local de la escena (puede ser fraccionario). */
export function poseAt(sport: SportId, frame: number): Pose {
  if (sport === "cricket" && frame <= RUN_END_F) return runPose(Math.max(0, frame));
  let b = cache.get(sport);
  if (!b) {
    b = build(sport);
    cache.set(sport, b);
  }
  const f = Math.min(Math.max(frame, b.first), b.last);
  b.tl.seek(f / FPS, true);
  const out = {} as Pose;
  for (const k of POSE_KEYS) out[k] = b.state[k];
  return out;
}
