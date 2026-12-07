import React from "react";
import { Composition, Folder } from "remotion";
import { HighJumpLab, JumpLab, RigLab } from "./RigLab";
import { Video007 } from "./Video007";
import { Video008 } from "./Video008";
import { Video009 } from "./Video009";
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
    <Composition id="Video008" component={Video008} durationInFrames={960} fps={30} width={1080} height={1920} defaultProps={{ probe: false, audio: true }} />
    <Composition id="Video009" component={Video009} durationInFrames={825} fps={30} width={1080} height={1920} defaultProps={{ probe: false, audio: true }} />
    <Folder name="RigLab">
      {SPORTS.map((s) => (
        <Composition key={s} id={`Rig-${s}`} component={RigLab} durationInFrames={48} fps={30} width={600} height={600} defaultProps={{ sport: s }} />
      ))}
      <Composition id="Rig-highjump" component={HighJumpLab} durationInFrames={60} fps={30} width={1080} height={1080} />
      <Composition id="Rig-longjump" component={JumpLab} durationInFrames={60} fps={30} width={1080} height={600} />
    </Folder>
  </>
);
