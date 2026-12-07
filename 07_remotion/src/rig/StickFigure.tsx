// Monigote de línea ("stick figure") sobre el mismo esqueleto: cabeza redonda, tronco y
// extremidades como trazos negros de punta redonda. Se dibuja desde la cinemática directa (fk)
// y la IK de piernas, así que hereda pivotes y pies clavados del rig del 007.
import React from "react";
import { DIM, fk, legIK, type Pose } from "./skeleton";

export const INK = "#141414";

export const StickFigure: React.FC<{
  pose: Pose; // raíz en (0,0) salvo que se indique
  x: number; // posición en pantalla de la raíz (pelvis)
  y: number;
  scale: number;
  rot?: number;
  mirror?: boolean;
  color?: string;
  width?: number; // grosor del trazo en px de pantalla
  headFill?: string;
}> = ({ pose: p, x, y, scale, rot = 0, mirror = false, color = INK, width = 10, headFill = "#F6F3EC" }) => {
  const j = fk(p);
  const hip: [number, number] = [p.rootX, p.rootY + DIM.hipY];
  const lN = legIK(hip, [p.ankNx, p.ankNy]);
  const lF = legIK(hip, [p.ankFx, p.ankFy]);
  const toe = (a: [number, number], deg: number): [number, number] => [a[0] + 26 * Math.cos((deg * Math.PI) / 180), a[1] + 26 * Math.sin((deg * Math.PI) / 180)];
  const neck = [p.rootX + Math.sin((p.torso * Math.PI) / 180) * DIM.torso, p.rootY - Math.cos((p.torso * Math.PI) / 180) * DIM.torso];
  const sw = width / scale;
  const L = (pts: number[][], k: string, op = 1) => (
    <polyline key={k} points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" opacity={op} />
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${mirror ? -scale : scale} ${scale})`}>
      {L([j.shoulder, j.elbowF, j.wristF], "aF", 0.55)}
      {L([hip, lF.knee, lF.ankle, toe(lF.ankle, p.ftF)], "lF", 0.55)}
      {L([hip, neck], "t")}
      {L([hip, lN.knee, lN.ankle, toe(lN.ankle, p.ftN)], "lN")}
      {L([j.shoulder, j.elbowN, j.wristN], "aN")}
      <circle cx={j.head[0]} cy={j.head[1] + 4} r={DIM.head} fill={headFill} stroke={color} strokeWidth={sw} />
    </g>
  );
};
