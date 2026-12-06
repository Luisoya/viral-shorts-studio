import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {theme} from '../system/theme';
import {loadFonts} from '../system/fonts';
import {BigNumber, DistanceBar, Headline, Ladder, Mosaic, Note, Shake, Stopwatch, TrackLap, TreadmillConsole, WallBreak, ease} from '../components/kit';
import spec from '../../specs/video_003.json';
import {clock, dec1, derive} from './derive';
import {MUSIC, sfx} from './sfx';

loadFonts();

const S = 60; // frames por escena
const d = derive(spec);
const T = spec.copy;
const D = spec.record.distance_m;
const END = `${(D / 1000).toFixed(3).replace('.', ',')} KM`; // "42,195 KM"

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- Escena 1 · Hook (también se reutiliza para cerrar el bucle) ----------
export type Variant = 'A' | 'B' | 'C';
const fill = (txt: string) => txt.replace('{t100}', d.t100Label);
const BEEPS = [0, 4, 8];
const Hook: React.FC<{t: number; variant: Variant}> = ({t, variant}) => {
  const h = spec.hooks[variant];
  const flash = BEEPS.some((b) => t >= b && t < b + 3) ? 1 : 0;
  const lines = h.lines.map(fill);
  if (h.visual === 'stopwatch') {
    const p = interpolate(t, [0, 59], [0, 1], clamp);
    return (
      <AbsoluteFill>
        <Headline lines={lines} y={420} size={80} animate={false} accentLine={1} />
        <Stopwatch value={dec1(d.t100)} unit="s" y={940} progress={p} flash={flash} laneLabels={['0 M', '100 M']} />
        <Note text={T.avg_note} y={1400} animate={false} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Headline lines={lines} y={420} size={80} animate={false} accentLine={variant === 'C' ? 0 : undefined} />
      <TreadmillConsole value={d.avgKmhLabel} y={980} plusFlash={flash} glow={1 + 0.35 * flash} beltFrame={t} />
      <Note text={T.s1_tag} y={1400} animate={false} />
    </AbsoluteFill>
  );
};

// ---------- Escena 2 · 100 m ----------
const Scene02: React.FC<{variant: Variant}> = ({variant}) => {
  const f = useCurrentFrame();
  const pct = `${dec1((100 / D) * 100)} %`; // 0,2 %
  const {fps} = useVideoConfig();
  const pop = spring({frame: f - 10, fps, config: theme.spring.text});
  const R = 140, cx = 330, cy = 1000;
  return (
    <AbsoluteFill>
      {variant === 'B' ? (
        <>
          <BigNumber text={pct} y={520} size={170} />
          <Headline lines={[T.s2B]} y={690} delay={4} />
        </>
      ) : (
        <>
          <BigNumber text={`100 M · ${d.t100Label}`} y={520} size={124} />
          <Headline lines={[T.s2_q]} y={680} delay={4} />
          <Note text={T.avg_note} y={790} delay={6} />
        </>
      )}
      <DistanceBar fraction={100 / D} y={1240} labelEnd={END} />
      {/* lupa ×40 sobre los primeros metros */}
      <svg width={theme.w} height={theme.h} style={{position: 'absolute', inset: 0, opacity: pop}}>
        <line x1={cx - R * 0.55} y1={cy + R * 0.85} x2={theme.safe.x0 + 2} y2={1218} stroke={theme.color.text} strokeWidth={3} opacity={0.6} />
      </svg>
      <div style={{position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: R, border: `5px solid ${theme.color.text}`, background: '#101318', overflow: 'hidden', transform: `scale(${pop})`}}>
        <div style={{position: 'absolute', left: 40, top: R - 22, width: 240, height: 44, background: '#1A1F26'}} />
        <div style={{position: 'absolute', left: 40, top: R - 22, width: 80, height: 44, background: theme.color.accent, boxShadow: '0 0 18px rgba(255,59,59,0.6)'}} />
        <div style={{position: 'absolute', left: 40, top: R + 34, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 28, color: theme.color.text}}>100 M</div>
        <div style={{position: 'absolute', right: 26, top: 26, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 26, color: theme.color.muted}}>×40</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Escena 3 · 1 vuelta de pista ----------
const Scene03 = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, 46], [0, 1], {...clamp, easing: ease.inOut});
  return (
    <AbsoluteFill>
      <Headline lines={[T.s3]} y={480} />
      <BigNumber text={d.t400Label} y={640} size={170} delay={4} />
      <Note text={T.avg_note} y={770} delay={6} />
      <TrackLap progress={p} y={1120} />
    </AbsoluteFill>
  );
};

// ---------- Escenas 4-6 · parciales oficiales ----------
const Split: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const sp = spec.splits[i];
  const prevM = i === 0 ? 100 : spec.splits[i - 1].m;
  const frac = interpolate(f, [0, 14], [prevM / D, sp.m / D], {...clamp, easing: ease.out});
  const last = i === spec.splits.length - 1;
  const pulse = last && f > 14 ? 0.5 + 0.5 * Math.sin(((f - 14) / 15) * Math.PI) : 0;
  const markerKm = sp.m >= 20000 ? `${dec1(sp.m / 1000)} KM` : sp.label;
  return (
    <AbsoluteFill>
      <Headline lines={[sp.label]} y={480} size={last ? 84 : 100} />
      <BigNumber text={clock(sp.s)} y={650} size={170} delay={4} />
      <Headline lines={[last ? T.s6_q : T.keep_going]} y={820} delay={8} color={last ? theme.color.text : theme.color.muted} />
      <DistanceBar fraction={frac} y={1180} labelEnd={END} marker={markerKm} pulseEmpty={pulse} />
    </AbsoluteFill>
  );
};

// ---------- Escena 7 · acelera ----------
const Scene07 = () => {
  const f = useCurrentFrame();
  const v = f < 15 ? d.avgKmh : f < 19 ? (d.avgKmh + d.secondHalfKmh) / 2 : d.secondHalfKmh;
  const flash = [15, 19].some((b) => f >= b && f < b + 3) ? 1 : 0;
  return (
    <AbsoluteFill>
      <Headline lines={[T.s7[0]]} y={440} />
      <Headline lines={[T.s7[1]]} y={580} size={128} color={theme.color.accent} delay={15} />
      <TreadmillConsole value={dec1(v)} y={1080} plusFlash={flash} glow={1 + 0.35 * flash} beltFrame={f * (f > 15 ? 1.4 : 1)} tag={f >= 19 ? T.s8_labels[1] : undefined} />
    </AbsoluteFill>
  );
};

// ---------- Escena 8 · segunda mitad ----------
const Scene08 = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = spring({frame: f - 16, fps, config: {damping: 12, stiffness: 180}});
  return (
    <AbsoluteFill>
      <Note text={T.s8_labels[0]} y={480} size={40} />
      <BigNumber text={d.firstHalfLabel} y={590} size={130} color={theme.color.muted} />
      <Note text={T.s8_labels[1]} y={800} size={40} color={theme.color.text} delay={6} />
      <BigNumber text={d.secondHalfLabel} y={910} size={130} delay={6} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1180, transform: `translateY(${(1 - drop) * -120}px)`, opacity: drop, textAlign: 'center', fontFamily: theme.font.head, fontWeight: 900, fontSize: 170, color: theme.color.accent, textShadow: theme.shadow}}>
        −{d.halvesDiff} S
      </div>
    </AbsoluteFill>
  );
};

// ---------- Escena 9 · 1:59:30 rompe el muro ----------
const BREAK = 30;
const Scene09 = () => {
  const f = useCurrentFrame();
  const total = spec.record.total_s;
  const s = interpolate(f, [0, BREAK], [total - 90, total], {...clamp, easing: ease.out});
  const pulse = f >= BREAK ? 1 + 0.08 * Math.max(0, 1 - Math.abs(f - BREAK - 4) / 4) : 1;
  return (
    <Shake from={BREAK} to={BREAK + 8}>
      <WallBreak label={T.wall} y={800} breakAt={BREAK} frame={f} />
      <BigNumber text={clock(s)} y={1200} size={190} animate={false} pulse={pulse} />
    </Shake>
  );
};

// ---------- Escena 10 · revelación ----------
const Scene10 = () => (
  <AbsoluteFill>
    <Headline lines={T.s10} y={600} size={96} />
    <Note text={`${spec.record.athlete} · ${spec.record.place}`} y={800} size={46} color={theme.color.text} delay={6} />
    <BigNumber text={d.totalLabel} y={1080} size={150} delay={10} />
  </AbsoluteFill>
);

// ---------- Escena 11 · 422 veces ----------
const Scene11 = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [15, 51], [1, d.reps100], {...clamp, easing: ease.inOut}));
  if (f < 15) return <AbsoluteFill><Headline lines={T.s11_setup.map(fill)} y={800} size={104} /></AbsoluteFill>;
  return (
    <AbsoluteFill>
      <BigNumber text={String(n)} y={430} size={210} animate={false} />
      <Headline lines={[T.s11_payoff]} y={600} delay={15} />
      <Mosaic count={n} total={d.reps100} y0={700} y1={1460} />
    </AbsoluteFill>
  );
};

// ---------- Escena 12 · pregunta ----------
const Scene12 = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Headline lines={T.s12} y={420} size={88} />
      <Ladder labels={T.ladder} frame={f} y0={590} />
    </AbsoluteFill>
  );
};

// ---------- Escena 13 · fuente + bucle ----------
const Scene13: React.FC<{variant: Variant}> = ({variant}) => {
  const f = useCurrentFrame();
  const srcOp = interpolate(f, [0, 6, 30, 40], [0, 1, 1, 0], clamp);
  const hookOp = interpolate(f, [40, 55], [0, 1], clamp);
  const hookScale = interpolate(f, [40, 58], [1.1, 1], {...clamp, easing: ease.out});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, right: 140, top: 900, transform: 'translateY(-50%)', opacity: srcOp, textAlign: 'center'}}>
        <div style={{display: 'inline-block', padding: '22px 34px', borderRadius: 48, border: `2px solid ${theme.color.muted}`, background: theme.color.panel, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 30, color: theme.color.text}}>
          {T.source}
        </div>
      </div>
      {f >= 40 ? (
        <AbsoluteFill style={{opacity: hookOp, transform: `scale(${hookScale})`}}>
          <Hook t={f - 59} variant={variant} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const VIDEO003_FRAMES = 13 * S; // 780

export const Video003: React.FC<{variant: Variant}> = ({variant}) => {
  const scenes: React.FC[] = [
    () => <Hook t={useCurrentFrame()} variant={variant} />, () => <Scene02 variant={variant} />, Scene03,
    () => <Split i={0} />, () => <Split i={1} />, () => <Split i={2} />,
    Scene07, Scene08, Scene09, Scene10, Scene11, Scene12, () => <Scene13 variant={variant} />,
  ];
  return (
    <AbsoluteFill style={{backgroundColor: theme.color.bg}}>
      <Audio src={staticFile(`video_003/${MUSIC.file}`)} volume={MUSIC.volume} />
      {sfx.flatMap((e) =>
        e.frames.map((fr) => (
          <Sequence key={`${e.file}-${fr}`} from={fr} durationInFrames={60} layout="none">
            <Audio src={staticFile(`video_003/sfx/${e.file}`)} volume={e.volume ?? 1} />
          </Sequence>
        )),
      )}
      {scenes.map((Scene, i) => (
        <Sequence key={i} from={i * S} durationInFrames={S}>
          <Scene />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
