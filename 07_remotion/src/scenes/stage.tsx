// Escenario de revelación: deportista animado + proyectil + regla + reloj + ranking.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, SAFE } from "../system/theme";
import { meterToX, records, REACTION_S, SLOW_FLIGHT_FRAMES, SLOWMO, type RecordRow } from "../data/video007";
import { AthleteRig, Ball, Shuttle, YOU } from "../rig/AthleteRig";
import { fk, STAND, type Pose } from "../rig/skeleton";
import { IMPLEMENT, poseAt, RELEASE_F } from "../rig/timelines";
import { wobble } from "../rig/vendor/motion";
import {
  clamp,
  ClockRing,
  FlyingProjectile,
  Headline,
  Marker,
  outExpo,
  Pill,
  RankChips,
  Ruler,
  SeriesTag,
  shakeOffset,
  SlowMoTag,
  Sub,
} from "../components/ui";

export const STAGE = { x: 300, ground: 1100, scale: 1.15 };
// tenis y bádminton suben mucho la raqueta: escala algo menor para no invadir el titular
const SCALE: Record<RecordRow["sport"], number> = { cricket: 1.15, baseball: 1.15, pelota: 1.15, tennis: 0.88, badminton: 0.88 };
let current = STAGE.scale;
export const RULER_Y = 1240;
export const LANE_Y = RULER_Y - 34;
export const CHIPS_Y = 1342;
const FLIGHT_START = RELEASE_F + 1; // f27
const FLIGHT_END = FLIGHT_START + SLOW_FLIGHT_FRAMES - 1; // f54
const STAMP = FLIGHT_END + 1; // f55

/** Tiempo de acción: real hasta la suelta, luego cámara lenta ×4 (el mundo entero va lento). */
export const actionTime = (f: number) => (f <= RELEASE_F ? f : RELEASE_F + (f - RELEASE_F) / SLOWMO);

const toScreen = (p: [number, number]): [number, number] => [STAGE.x + p[0] * current, STAGE.ground + p[1] * current];

/** Respiración idle (capas de senos de motion.ts) sumada a una pose. */
export const breathe = (p: Pose, t: number, amt = 1): Pose => ({
  ...p,
  rootY: p.rootY + wobble(t, 1.2) * 1.6 * amt,
  torso: p.torso + wobble(t + 3, 0.9) * 1.2 * amt,
  uaN: p.uaN + wobble(t + 5, 0.8) * 1.5 * amt,
  uaF: p.uaF + wobble(t + 7, 0.8) * 1.5 * amt,
});

/** Mini "TÚ" en la marca 0 de la regla. */
export const YouMini: React.FC<{ rulerY: number; scale?: number; raise?: number; x?: number }> = ({ rulerY, scale = 0.36, raise = 0, x = 66 }) => {
  const frame = useCurrentFrame();
  const p = breathe({ ...STAND, uaN: 8 - 160 * raise, faN: -8 - 172 * raise, hN: -8 - 175 * raise, rootY: -192 + 4 * raise, torso: 2 - 3 * raise }, frame / 30, 0.8);
  return <AthleteRig pose={p} palette={YOU} x={x} y={rulerY} scale={scale} shadow={false} />;
};

const Smear: React.FC<{ sport: RecordRow["sport"]; f: number }> = ({ sport, f }) => {
  // 1-2 frames de smear en el contacto: estela del implemento entre posiciones previas
  if (f < RELEASE_F - 1 || f > RELEASE_F + 1) return null;
  const impl = IMPLEMENT[sport];
  const at = actionTime(f);
  const pts = Array.from({ length: 6 }, (_, i) => toScreen(fk(poseAt(sport, at - 1 + i / 5), impl).tip));
  const op = f === RELEASE_F ? 0.45 : 0.2;
  return (
    <g opacity={op}>
      {pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]) > 90 ? null : (
        <line key={i} x1={pts[i][0]} y1={pts[i][1]} x2={p[0]} y2={p[1]} stroke={C.text} strokeWidth={2 + i * 3} strokeLinecap="round" />
      ))}
    </g>
  );
};

/** Bola / volante en el escenario (antes y justo después del contacto). */
const StageProjectile: React.FC<{ r: RecordRow; f: number }> = ({ r, f }) => {
  const impl = IMPLEMENT[r.sport];
  const rel = toScreen(fk(poseAt(r.sport, RELEASE_F), impl).tip);
  if (f > RELEASE_F) {
    // sale disparado hacia la derecha (va en cámara lenta, pero sigue siendo el objeto más rápido de la escena)
    const dt = f - RELEASE_F;
    const v = 22 + r.ms * 0.55;
    const dir = r.sport === "tennis" || r.sport === "badminton" ? 0.32 : r.sport === "pelota" ? -0.06 : 0.1;
    const x = rel[0] + v * dt;
    const y = rel[1] + v * dt * dir;
    if (x > 1150) return null;
    const ang = (Math.atan2(dir, 1) * 180) / Math.PI;
    return (
      <g>
        <path d={`M ${x - v * 2.2} ${y - v * 2.2 * dir} L ${x} ${y - 6} L ${x} ${y + 6} Z`} fill={C.accent} opacity={0.7} />
        {r.sport === "badminton" ? <Shuttle x={x} y={y} angle={ang} scale={1.2} /> : <Ball sport={r.sport} x={x} y={y} scale={1.3} />}
        {dt <= 3 ? <circle cx={rel[0]} cy={rel[1]} r={20 + dt * 26} fill="none" stroke={C.text} strokeWidth={6 - dt * 1.5} opacity={1 - dt * 0.25} /> : null}
      </g>
    );
  }
  if (r.sport === "tennis") {
    // bola lanzada por la mano libre (f12) que cae justo en el punto de contacto (f26)
    const TOSS = 12;
    if (f <= TOSS) {
      const h = toScreen(fk(poseAt("tennis", f)).handF);
      return <Ball sport="tennis" x={h[0]} y={h[1] - 6} scale={1.2} />;
    }
    const h0 = toScreen(fk(poseAt("tennis", TOSS)).handF);
    const u = (f - TOSS) / (RELEASE_F - TOSS);
    const peak = Math.min(h0[1], rel[1]) - 70;
    // parábola por 3 puntos (salida, cima en u≈0,55, contacto)
    const y = (1 - u) * (1 - u) * h0[1] + 2 * (1 - u) * u * (2 * peak - (h0[1] + rel[1]) / 2) + u * u * rel[1];
    return <Ball sport="tennis" x={h0[0] + (rel[0] - h0[0]) * u} y={y} scale={1.2} />;
  }
  if (r.sport === "badminton") {
    // el volante cae desde arriba a la derecha hasta el punto de contacto
    const u = Math.max(0, f) / RELEASE_F;
    const x = rel[0] + 240 * (1 - u);
    const y = rel[1] - 430 * (1 - u * (2 - u)) - 10;
    return <Shuttle x={x} y={y} angle={110} scale={1.2} />;
  }
  if (r.sport === "pelota") {
    const tip = toScreen(fk(poseAt("pelota", actionTime(f)), "cesta").tip);
    return <Ball sport="pelota" x={tip[0]} y={tip[1]} scale={1.2} />;
  }
  return null; // críquet y béisbol: la bola va dibujada en la mano del rig
};

export const RevealScene: React.FC<{ r: RecordRow; shake?: boolean }> = ({ r, shake = false }) => {
  const f = useCurrentFrame();
  current = SCALE[r.sport];
  const at = actionTime(f);
  const pose = breathe(poseAt(r.sport, at), f / 30, f < 6 ? 1 : 0.3);
  const impl = IMPLEMENT[r.sport];
  const ballInHand = impl === "ball" && f <= RELEASE_F ? r.sport : null;
  const flightU = interpolate(f, [FLIGHT_START, FLIGHT_END], [0, 1], clamp);
  const meters = r.meters * flightU;
  const flying = f >= FLIGHT_START && f < STAMP;
  const [sx, sy] = shake ? shakeOffset(f, STAMP, 10, 22) : shakeOffset(f, STAMP, 5, 6);
  const filledBefore = records.filter((x) => x.rank > r.rank).map((x) => x.rank);
  const punch = interpolate(f, [0, 6], [0.96, 1], { ...clamp, easing: outExpo });
  const glow = r.rank === 1 && f > STAMP ? 0.5 + 0.5 * Math.sin((f - STAMP) * 0.35) : 0;

  return (
    <AbsoluteFill style={{ scale: String(punch) }}>
      <SeriesTag />
      <SlowMoTag />
      <Headline text={`#${r.rank} ${r.label}`} accent={`#${r.rank}`} y={322} size={124} />
      <Sub text={`${r.speedShown} · ${r.athlete} · ${r.year}`} y={462} delay={3} color={C.text} />
      {r.tag ? <Pill text={r.tag} x={SAFE.x1} y={518} anchor="right" delay={8} bg={C.gold} size={26} /> : null}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: `${sx}px ${sy}px` }}>
        {/* suelo del escenario */}
        <line x1={0} x2={1080} y1={STAGE.ground} y2={STAGE.ground} stroke={C.line} strokeWidth={2} />
        <Smear sport={r.sport} f={f} />
        <AthleteRig pose={pose} implement={impl} ballInHand={ballInHand} x={STAGE.x} y={STAGE.ground} scale={SCALE[r.sport]} />
        <StageProjectile r={r} f={f} />

        {/* reloj de reacción: se llena durante el vuelo */}
        <ClockRing cx={870} cy={668} r={60} progress={flightU} />
        <text x={870} y={760} textAnchor="middle" fill={C.muted} fontFamily="JetBrains Mono" fontWeight={700} fontSize={20}>
          TU REACCIÓN
        </text>

        <Ruler y={RULER_Y} />
        <YouMini rulerY={RULER_Y} />
        {flying ? <FlyingProjectile r={r} meters={meters} y={LANE_Y} vx={1} /> : null}
        {flying ? (
          <g transform={`translate(${meterToX(meters)} ${LANE_Y - 62})`}>
            <rect x={-52} y={-26} width={104} height={46} rx={12} fill={C.text} />
            <text y={8} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={28} fill={C.bg}>
              {`${Math.floor(meters)} M`}
            </text>
          </g>
        ) : null}
        {f >= STAMP ? (
          <g opacity={1}>
            {glow ? <circle cx={meterToX(r.meters)} cy={RULER_Y} r={30 + glow * 20} fill={C.accent} opacity={0.25 * glow} /> : null}
            <Marker r={r} rulerY={RULER_Y} labelY={LANE_Y - 70} delay={STAMP} />
          </g>
        ) : null}
        {/* marcas anteriores, tenues */}
        {records
          .filter((x) => x.rank > r.rank)
          .map((x) => (
            <g key={x.rank} opacity={0.35}>
              <circle cx={meterToX(x.meters)} cy={RULER_Y} r={7} fill={C.text} />
            </g>
          ))}
      </svg>
      <RankChips y={CHIPS_Y} filled={filledBefore} justFilled={r.rank} fillFrame={STAMP} />
    </AbsoluteFill>
  );
};

/** Duración del vuelo en segundos reales (para textos de depuración). */
export const FLIGHT_REAL_S = REACTION_S;
