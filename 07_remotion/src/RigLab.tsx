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
