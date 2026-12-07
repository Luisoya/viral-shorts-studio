// Laboratorio de rigs: un deporte por composición, para tiras de frames y stills de suelta.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "./system/theme";
import { AthleteRig, YOU } from "./rig/AthleteRig";
import { IMPLEMENT, poseAt, RELEASE_F, type SportId } from "./rig/timelines";
import { fk, STAND } from "./rig/skeleton";

export const RigLab: React.FC<{ sport: SportId | "you" }> = ({ sport }) => {
  const frame = useCurrentFrame();
  if (sport === "you") {
    return (
      <AbsoluteFill style={{ backgroundColor: C.bg }}>
        <svg width={600} height={600}>
          <line x1={0} x2={600} y1={520} y2={520} stroke={C.line} strokeWidth={2} />
          <AthleteRig pose={{ ...STAND, uaN: 8 - frame * 4, faN: -8 - frame * 4.4 }} palette={YOU} x={300} y={520} />
        </svg>
      </AbsoluteFill>
    );
  }
  const pose = poseAt(sport, frame);
  const f = fk(pose, IMPLEMENT[sport]);
  const ballSport = IMPLEMENT[sport] === "ball" && frame < RELEASE_F ? sport : null;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <svg width={600} height={600}>
        <line x1={0} x2={600} y1={520} y2={520} stroke={C.line} strokeWidth={2} />
        {/* rejilla para ver deslizamientos */}
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={i * 50} x2={i * 50} y1={500} y2={540} stroke={C.line} />
        ))}
        <AthleteRig pose={pose} implement={IMPLEMENT[sport]} ballInHand={ballSport} x={250} y={520} />
        <circle cx={250 + f.tip[0]} cy={520 + f.tip[1]} r={4} fill={C.gold} />
        <text x={20} y={40} fill={C.muted} fontSize={24} fontFamily="monospace">{`${sport} f${frame}`}</text>
      </svg>
    </AbsoluteFill>
  );
};

import { jumpPose } from "./rig/longJump";
export const JumpLab: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame - 10;
  const p = jumpPose(t, 8.95);
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <svg width={1080} height={600}>
        <line x1={0} x2={1080} y1={500} y2={500} stroke={C.line} strokeWidth={2} />
        <AthleteRig pose={p} x={120} y={500} scale={0.42} />
        <text x={20} y={40} fill={C.muted} fontSize={24} fontFamily="monospace">{`t${t}`}</text>
      </svg>
    </AbsoluteFill>
  );
};

import { highJump } from "./rig/highJump";
import { StickFigure } from "./rig/StickFigure";
export const HighJumpLab: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame - 8;
  const h = highJump(t, 2.45);
  const G = 1000, PX = 300, BX = 560, X0 = BX - 1.05 * PX;
  return (
    <AbsoluteFill style={{ backgroundColor: "#F6F3EC" }}>
      <svg width={1080} height={1080}>
        <line x1={0} x2={1080} y1={G} y2={G} stroke="#141414" strokeWidth={3} />
        <line x1={BX - 10} x2={BX + 10} y1={G - 2.45 * PX} y2={G - 2.45 * PX} stroke="#E8412C" strokeWidth={8} />
        <rect x={BX + 60} y={G - 0.6 * PX} width={400} height={0.6 * PX} fill="#3B82F6" opacity={0.3} />
        <StickFigure pose={h.pose} rot={h.rot} mirror={h.mirror} x={X0 + h.xm * PX} y={G - h.ym * PX} scale={PX / 210} />
        <text x={20} y={40} fontSize={28} fontFamily="monospace">{`t${t}`}</text>
      </svg>
    </AbsoluteFill>
  );
};
