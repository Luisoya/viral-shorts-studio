// Esqueleto común de los rigs. Figura mirando a +x, suelo en y = 0, unidades = px a escala 1.
//
// Convención de ángulos (grados, ABSOLUTOS en el mundo, rotación SVG):
//  · Extremidades y cuello: 0 = segmento apuntando hacia abajo; NEGATIVO = hacia delante (+x),
//    POSITIVO = hacia atrás. Brazo arriba = ±180; brazo horizontal delante = −90.
//  · Tronco: 0 = vertical hacia arriba; POSITIVO = inclinado hacia delante.
//  · Pies: 0 = planta horizontal apuntando delante; positivo = punta hacia abajo.
// Las piernas se resuelven con IK de 2 huesos a partir de la posición del tobillo, así un pie
// apoyado se queda clavado mientras el cuerpo avanza (sin deslizamiento).

export const DIM = {
  hipY: 8, // cadera bajo el origen de la pelvis
  torso: 130,
  shoulderY: 116,
  neck: 20,
  head: 27,
  upperArm: 70,
  forearm: 64,
  hand: 10,
  thigh: 92,
  shin: 88,
  ankleH: 10,
};

export type Pose = {
  rootX: number;
  rootY: number;
  torso: number;
  neck: number;
  uaN: number; faN: number; hN: number;
  uaF: number; faF: number; hF: number;
  ankNx: number; ankNy: number; ftN: number;
  ankFx: number; ankFy: number; ftF: number;
  imp: number; // ángulo absoluto del implemento (raqueta, cesta…)
};

export const POSE_KEYS = [
  "rootX", "rootY", "torso", "neck", "uaN", "faN", "hN", "uaF", "faF", "hF",
  "ankNx", "ankNy", "ftN", "ankFx", "ankFy", "ftF", "imp",
] as const satisfies readonly (keyof Pose)[];

export const STAND: Pose = {
  rootX: 0, rootY: -192, torso: 2, neck: 4,
  uaN: 8, faN: -8, hN: -8, uaF: 6, faF: -10, hF: -10,
  ankNx: 12, ankNy: -DIM.ankleH, ftN: 0, ankFx: -12, ankFy: -DIM.ankleH, ftF: 0,
  imp: -8,
};

type V = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
// dirección de un segmento "hacia abajo" rotado θ (rotación SVG)
export const downDir = (deg: number): V => [-Math.sin(rad(deg)), Math.cos(rad(deg))];
export const upDir = (deg: number): V => [Math.sin(rad(deg)), -Math.cos(rad(deg))];
// ángulo SVG de un segmento que debería apuntar en la dirección (dx, dy)
export const angleOf = (dx: number, dy: number) => (Math.atan2(-dx, dy) * 180) / Math.PI;

/** IK de 2 huesos: rodilla hacia delante. Devuelve ángulos absolutos de muslo y espinilla. */
export function legIK(hip: V, ankle: V, l1 = DIM.thigh, l2 = DIM.shin) {
  let dx = ankle[0] - hip[0];
  let dy = ankle[1] - hip[1];
  let d = Math.hypot(dx, dy);
  const max = l1 + l2 - 0.5;
  if (d > max) {
    dx *= max / d;
    dy *= max / d;
    d = max;
  }
  const th = Math.atan2(dy, dx);
  const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const k1: V = [hip[0] + l1 * Math.cos(th - al), hip[1] + l1 * Math.sin(th - al)];
  const k2: V = [hip[0] + l1 * Math.cos(th + al), hip[1] + l1 * Math.sin(th + al)];
  const knee = k1[0] > k2[0] ? k1 : k2; // rodilla delante
  const end: V = [hip[0] + dx, hip[1] + dy];
  return {
    thigh: angleOf(knee[0] - hip[0], knee[1] - hip[1]),
    shin: angleOf(end[0] - knee[0], end[1] - knee[1]),
    knee,
    ankle: end,
  };
}

const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k];

export type Implement = "none" | "ball" | "racketTennis" | "racketBadminton" | "cesta";

/** Punta del implemento en coordenadas de mano (eje +y = prolongación del antebrazo). */
export const implementTip = (impl: Implement): number => {
  switch (impl) {
    case "racketTennis": return 124;
    case "racketBadminton": return 146;
    case "cesta": return 152;
    default: return 0;
  }
};

/** Cinemática directa: posiciones de mundo de las articulaciones (misma matemática que el SVG). */
export function fk(p: Pose, impl: Implement = "none") {
  const pelvis: V = [p.rootX, p.rootY];
  const neckBase = add(pelvis, upDir(p.torso), DIM.torso);
  const shoulder = add(pelvis, upDir(p.torso), DIM.shoulderY);
  const head = add(add(neckBase, upDir(p.neck), DIM.neck), upDir(p.neck), DIM.head);
  const elbowN = add(shoulder, downDir(p.uaN), DIM.upperArm);
  const wristN = add(elbowN, downDir(p.faN), DIM.forearm);
  const handN = add(wristN, downDir(p.hN), DIM.hand);
  const elbowF = add(shoulder, downDir(p.uaF), DIM.upperArm);
  const wristF = add(elbowF, downDir(p.faF), DIM.forearm);
  const handF = add(wristF, downDir(p.hF), DIM.hand);
  const ball = add(wristN, downDir(p.hN), DIM.hand + 8);
  const tip = impl === "ball" || impl === "none" ? ball : add(wristN, downDir(p.imp), implementTip(impl));
  return { pelvis, shoulder, head, elbowN, wristN, handN, elbowF, wristF, handF, tip, ball };
}
