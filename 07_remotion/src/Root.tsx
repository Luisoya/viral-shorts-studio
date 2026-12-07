import React from "react";
import { Composition, Folder } from "remotion";
import { RigLab } from "./RigLab";
import { Video007 } from "./Video007";
import { SPEC } from "./data/video007";
import "./system/theme";

const SPORTS = ["cricket", "baseball", "tennis", "pelota", "badminton", "you"] as const;

export const Root: React.FC = () => (
  <>
    <Composition
      id="Video007"
      component={Video007}
      durationInFrames={SPEC.format.durationInFrames}
      fps={SPEC.format.fps}
      width={SPEC.format.width}
      height={SPEC.format.height}
      defaultProps={{ probe: false, audio: true }}
    />
    <Folder name="RigLab">
      {SPORTS.map((s) => (
        <Composition key={s} id={`Rig-${s}`} component={RigLab} durationInFrames={48} fps={30} width={600} height={600} defaultProps={{ sport: s }} />
      ))}
    </Folder>
  </>
);
