// <AthleteRig>: 12 partes SVG por capas (cabeza, cuello, tronco, pelvis, brazo/antebrazo/mano ×2,
// muslo/espinilla/pie ×2) + implemento. Cada parte cuelga de un pivote fijo de su padre, así que
// solo se anima rotación (y x/y/escala en la raíz): las piezas no pueden separarse.
// Silueta plana: 2 tonos (lado cercano / lado lejano) + línea de acento. Sin rostro.
import React from "react";
import { C } from "../system/theme";
import { DIM, legIK, type Implement, type Pose } from "./skeleton";

export type RigPalette = { near: string; far: string; accent: string };
export const ATHLETE: RigPalette = { near: C.athleteA, far: C.athleteB, accent: C.accent };
export const YOU: RigPalette = { near: C.you, far: C.youDim, accent: C.text };

const Cap: React.FC<{ len: number; w: number; fill: string; w2?: number }> = ({ len, w, fill, w2 }) => {
  const a = w / 2;
  const b = (w2 ?? w * 0.82) / 2;
  // cápsula cónica: ancha en el pivote, más fina al final
  return (
    <path
      d={`M ${-a} 0 A ${a} ${a} 0 0 1 ${a} 0 L ${b} ${len} A ${b} ${b} 0 0 1 ${-b} ${len} Z`}
      fill={fill}
    />
  );
};

const ImplementShape: React.FC<{ impl: Implement; color: string; accent: string }> = ({ impl, color, accent }) => {
  if (impl === "racketTennis") {
    return (
      <g>
        <rect x={-5} y={-6} width={10} height={70} rx={4} fill={color} />
        <path d="M 0 60 L -12 82 M 0 60 L 12 82" stroke={color} strokeWidth={5} />
        <ellipse cx={0} cy={124} rx={32} ry={46} fill="none" stroke={color} strokeWidth={8} />
        <ellipse cx={0} cy={124} rx={26} ry={40} fill={accent} opacity={0.18} />
        <path d="M -20 108 L 20 108 M -24 124 L 24 124 M -20 140 L 20 140 M 0 80 L 0 168 M -14 84 L -14 164 M 14 84 L 14 164" stroke={color} strokeWidth={1.5} opacity={0.6} />
      </g>
    );
  }
  if (impl === "racketBadminton") {
    return (
      <g>
        <rect x={-5} y={-6} width={10} height={52} rx={4} fill={color} />
        <rect x={-1.8} y={44} width={3.6} height={72} fill={color} />
        <ellipse cx={0} cy={146} rx={24} ry={32} fill="none" stroke={color} strokeWidth={6} />
        <ellipse cx={0} cy={146} rx={20} ry={28} fill={accent} opacity={0.18} />
        <path d="M -14 136 L 14 136 M -18 148 L 18 148 M -14 160 L 14 160 M 0 118 L 0 174 M -10 120 L -10 172 M 10 120 L 10 172" stroke={color} strokeWidth={1.2} opacity={0.6} />
      </g>
    );
  }
  if (impl === "cesta") {
    // xistera: mango corto + cuchara larga y curva (hacia atrás de la mano)
    return (
      <g>
        <path d="M -10 -8 L 10 -8 L 12 40 Q 26 110 2 158 Q -6 170 -18 160 Q 2 112 -12 40 Z" fill={color} />
        <path d="M -4 30 Q 12 100 -4 150" stroke={accent} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M -9 50 L 12 52 M -8 75 L 16 78 M -6 100 L 16 104 M -6 125 L 10 128" stroke={C.bg} strokeWidth={2} opacity={0.5} />
      </g>
    );
  }
  return null;
};

export const BALL_STYLE: Record<string, { fill: string; seam: string; r: number }> = {
  cricket: { fill: "#D8342C", seam: "#F7E7C6", r: 10 },
  baseball: { fill: "#F4F1EA", seam: "#D8342C", r: 10 },
  tennis: { fill: "#D9F23A", seam: "#F4F1EA", r: 9 },
  pelota: { fill: "#EDE6D6", seam: "#7C8794", r: 9 },
};

export const Ball: React.FC<{ sport: string; x: number; y: number; scale?: number }> = ({ sport, x, y, scale = 1 }) => {
  const s = BALL_STYLE[sport] ?? BALL_STYLE.tennis;
  const r = s.r * scale;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={s.fill} />
      <path d={`M ${-r * 0.7} ${-r * 0.7} Q 0 ${-r * 0.1} ${r * 0.7} ${-r * 0.7} M ${-r * 0.7} ${r * 0.7} Q 0 ${r * 0.1} ${r * 0.7} ${r * 0.7}`} stroke={s.seam} strokeWidth={1.6 * scale} fill="none" />
    </g>
  );
};

export const Shuttle: React.FC<{ x: number; y: number; angle?: number; scale?: number }> = ({ x, y, angle = 0, scale = 1 }) => (
  // corcho delante (en +x a ángulo 0), faldón de plumas detrás
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <path d="M -2 -7 L -34 -16 L -34 16 L -2 7 Z" fill="#F4F1EA" />
    <path d="M -10 -9 L -34 -16 M -10 0 L -34 0 M -10 9 L -34 16" stroke="#9AA3AF" strokeWidth={1.4} />
    <circle cx={2} cy={0} r={8} fill="#F4F1EA" />
    <rect x={-4} y={-8} width={5} height={16} fill={C.accent} />
  </g>
);

export const AthleteRig: React.FC<{
  pose: Pose;
  implement?: Implement;
  ballInHand?: string | null; // deporte de la bola en la mano cercana
  palette?: RigPalette;
  x: number; // posición en pantalla del suelo (origen del rig)
  y: number;
  scale?: number;
  shadow?: boolean;
}> = ({ pose: p, implement = "none", ballInHand = null, palette = ATHLETE, x, y, scale = 1, shadow = true }) => {
  const hip: [number, number] = [p.rootX, p.rootY + DIM.hipY];
  const legN = legIK(hip, [p.ankNx, p.ankNy]);
  const legF = legIK(hip, [p.ankFx, p.ankFy]);

  const Arm = ({ ua, fa, h, fill, front }: { ua: number; fa: number; h: number; fill: string; front: boolean }) => (
    <g transform={`translate(0 ${-DIM.shoulderY}) rotate(${ua - p.torso})`}>
      <Cap len={DIM.upperArm} w={26} fill={fill} />
      <g transform={`translate(0 ${DIM.upperArm}) rotate(${fa - ua})`}>
        <Cap len={DIM.forearm} w={22} w2={17} fill={fill} />
        {front && implement !== "none" && implement !== "ball" ? (
          <g transform={`translate(0 ${DIM.forearm}) rotate(${p.imp - fa})`}>
            <ImplementShape impl={implement} color={C.text} accent={palette.accent} />
          </g>
        ) : null}
        <g transform={`translate(0 ${DIM.forearm}) rotate(${h - fa})`}>
          <circle cx={0} cy={DIM.hand} r={12} fill={fill} />
          {front && ballInHand ? <Ball sport={ballInHand} x={0} y={DIM.hand + 8} /> : null}
        </g>
      </g>
    </g>
  );

  const Leg = ({ ik, ft, fill, accent }: { ik: ReturnType<typeof legIK>; ft: number; fill: string; accent: boolean }) => (
    <g transform={`translate(${hip[0]} ${hip[1]}) rotate(${ik.thigh})`}>
      <Cap len={DIM.thigh} w={38} w2={28} fill={fill} />
      <g transform={`translate(0 ${DIM.thigh}) rotate(${ik.shin - ik.thigh})`}>
        <Cap len={DIM.shin} w={28} w2={18} fill={fill} />
        <g transform={`translate(0 ${DIM.shin}) rotate(${ft - ik.shin})`}>
          <path d="M -10 -8 L 18 -6 Q 34 -4 34 6 L 34 10 L -12 10 Q -14 0 -10 -8 Z" fill={fill} />
          {accent ? <rect x={-12} y={8} width={46} height={3} fill={palette.accent} /> : null}
        </g>
      </g>
    </g>
  );

  // sombra en el suelo: se encoge cuando el cuerpo sube
  const lift = Math.max(0, -190 - p.rootY);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {shadow ? (
        <ellipse cx={p.rootX + 10} cy={4} rx={Math.max(30, 80 - lift * 0.35)} ry={9} fill="#000" opacity={Math.max(0.15, 0.45 - lift * 0.003)} />
      ) : null}
      {/* capa trasera: brazo y pierna lejanos */}
      <g transform={`translate(${p.rootX} ${p.rootY}) rotate(${p.torso})`}>
        <Arm ua={p.uaF} fa={p.faF} h={p.hF} fill={palette.far} front={false} />
      </g>
      <Leg ik={legF} ft={p.ftF} fill={palette.far} accent={false} />
      {/* tronco, pelvis, cuello, cabeza */}
      <g transform={`translate(${p.rootX} ${p.rootY})`}>
        <rect x={-27} y={-8} width={54} height={30} rx={13} fill={palette.near} />
        <g transform={`rotate(${p.torso})`}>
          <path d={`M -25 6 L 25 6 Q 34 -60 30 ${-DIM.shoulderY - 4} Q 0 ${-DIM.torso - 8} -32 ${-DIM.shoulderY - 4} Q -36 -60 -25 6 Z`} fill={palette.near} />
          {/* línea de acento (camiseta) */}
          <path d={`M -24 -20 L 28 ${-DIM.shoulderY + 30}`} stroke={palette.accent} strokeWidth={7} strokeLinecap="round" />
          <g transform={`translate(0 ${-DIM.torso + 6}) rotate(${p.neck - p.torso})`}>
            <rect x={-9} y={-DIM.neck - 4} width={18} height={DIM.neck + 10} rx={6} fill={palette.near} />
            <circle cx={0} cy={-DIM.neck - DIM.head + 4} r={DIM.head} fill={palette.near} />
          </g>
        </g>
      </g>
      {/* capa delantera: pierna y brazo cercanos */}
      <Leg ik={legN} ft={p.ftN} fill={palette.near} accent />
      <g transform={`translate(${p.rootX} ${p.rootY}) rotate(${p.torso})`}>
        <Arm ua={p.uaN} fa={p.faN} h={p.hN} fill={palette.near} front />
      </g>
    </g>
  );
};
