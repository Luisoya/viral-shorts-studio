// video_007 · "36 metros antes de que reacciones" · 990 frames exactos a 30 fps.
import React from "react";
import { AbsoluteFill, Freeze, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { C } from "./system/theme";
import { bySport } from "./data/video007";
import { SafeZoneProbe } from "./components/ui";
import { RevealScene } from "./scenes/stage";
import {
  AllScene,
  CommentScene,
  HookScene,
  LineupScene,
  MoveScene,
  MysteryScene,
  QuestionScene,
  RatioScene,
  ReactionScene,
  SourcesScene,
} from "./scenes/scenes";

/** Último tramo: fundido al primer fotograma del hook (bucle perfecto: f989 == f0). */
const LoopBridge: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [0, 13], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <Freeze frame={0}>
        <HookScene />
      </Freeze>
    </AbsoluteFill>
  );
};

export const Video007: React.FC<{ probe?: boolean; audio?: boolean }> = ({ probe = false, audio = true }) => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <Sequence name="E1 Hook" from={0} durationInFrames={60}><HookScene /></Sequence>
    <Sequence name="E2 Tu reacción" from={60} durationInFrames={60}><ReactionScene /></Sequence>
    <Sequence name="E3 5 deportes" from={120} durationInFrames={60}><LineupScene /></Sequence>
    <Sequence name="E4 Pregunta" from={180} durationInFrames={60}><QuestionScene /></Sequence>
    <Sequence name="E5 #5 Críquet" from={240} durationInFrames={75}><RevealScene r={bySport("cricket")} /></Sequence>
    <Sequence name="E6 #4 Béisbol" from={315} durationInFrames={75}><RevealScene r={bySport("baseball")} /></Sequence>
    <Sequence name="E7 #3 Tenis" from={390} durationInFrames={75}><RevealScene r={bySport("tennis")} /></Sequence>
    <Sequence name="E8 #2 Pelota vasca" from={465} durationInFrames={75}><RevealScene r={bySport("pelota")} /></Sequence>
    <Sequence name="E9 Suspense" from={540} durationInFrames={60}><MysteryScene /></Sequence>
    <Sequence name="E10 #1 Bádminton" from={600} durationInFrames={90}><RevealScene r={bySport("badminton")} shake /></Sequence>
    <Sequence name="E11 Todos" from={690} durationInFrames={60}><AllScene /></Sequence>
    <Sequence name="E12 Ratio" from={750} durationInFrames={60}><RatioScene /></Sequence>
    <Sequence name="E13 Aquí te mueves" from={810} durationInFrames={60}><MoveScene /></Sequence>
    <Sequence name="E14 Comenta" from={870} durationInFrames={60}><CommentScene /></Sequence>
    <Sequence name="E15 Fuentes" from={930} durationInFrames={60}><SourcesScene /></Sequence>
    <Sequence name="Bucle" from={976} durationInFrames={14}><LoopBridge /></Sequence>
    {audio ? <Audio src={staticFile("audio/video_007_mix.wav")} /> : null}
    {probe ? <SafeZoneProbe /> : null}
  </AbsoluteFill>
);
