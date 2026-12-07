import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, SAFE } from "../system/theme";
import { bySport, meterToX, ratioShown, records, REAL_FLIGHT_FRAMES, SPEC } from "../data/video007";
import { AthleteRig, Shuttle, YOU } from "../rig/AthleteRig";
import { STAND } from "../rig/skeleton";
import { IMPLEMENT, poseAt, RELEASE_F, type SportId } from "../rig/timelines";
import {
  clamp,
  ClockRing,
  Headline,
  Marker,
  outBack,
  outExpo,
  Pill,
  RankChips,
  Ruler,
  SeriesTag,
  shakeOffset,
  SlowMoTag,
  Sub,
} from "../components/ui";
import { breathe, CHIPS_Y, LANE_Y, RULER_Y, YouMini } from "./stage";

const Punch: React.FC<{ children: React.ReactNode; amt?: number; at?: number }> = ({ children, amt = 0.96, at = 0 }) => {
  const f = useCurrentFrame() - at;
  return <AbsoluteFill style={{ scale: String(interpolate(f, [0, 6], [amt, 1], { ...clamp, easing: outExpo })) }}>{children}</AbsoluteFill>;
};

const BADMINTON = bySport("badminton");
const CRICKET = bySport("cricket");

// ── E1 · HOOK (0-59) ─────────────────────────────────────────────────────────────────
export const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const T0 = 4;
  const T1 = T0 + REAL_FLIGHT_FRAMES; // 7 frames reales = 0,23 s
  const u = interpolate(f, [T0, T1], [0, 1], clamp);
  const m = BADMINTON.meters * u;
  const landed = f >= T1;
  const [sx, sy] = shakeOffset(f, T1, 7, 16);
  const pulse = landed ? interpolate(f - T1, [0, 4, 12], [1, 1.08, 1], clamp) : 1;
  return (
    <AbsoluteFill>
      <SeriesTag />
      <AbsoluteFill style={{ scale: String(pulse), transformOrigin: "120px 390px" }}>
        <Headline text="36 METROS" accent="36" y={326} size={132} delay={-20} />
      </AbsoluteFill>
      <Headline text="EN LO QUE TARDAS" y={500} size={78} delay={-20} />
      <Headline text="EN REACCIONAR" y={590} size={78} delay={-20} />
      <Pill text="TÚ" x={SAFE.x0} y={RULER_Y - 330} bg={C.you} size={28} pop={false} delay={-20} />
      <Pill text="TIEMPO REAL" x={SAFE.x0} y={RULER_Y + 90} bg={C.text} size={26} pop={false} delay={-20} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: `${sx}px ${sy}px` }}>
        <ClockRing cx={640} cy={900} r={120} progress={u} />
        <Ruler y={RULER_Y} />
        <YouMini rulerY={RULER_Y} scale={0.72} x={60} />
        {!landed ? (
          <g>
            {u > 0 ? <path d={`M ${meterToX(0)} ${LANE_Y} L ${meterToX(m)} ${LANE_Y - 6} L ${meterToX(m)} ${LANE_Y + 6} Z`} fill={C.accent} opacity={0.8} /> : null}
            <Shuttle x={meterToX(m)} y={LANE_Y} scale={1.3} />
            {u > 0 ? (
              <g transform={`translate(${meterToX(m)} ${LANE_Y - 62})`}>
                <rect x={-52} y={-26} width={104} height={46} rx={12} fill={C.text} />
                <text y={8} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={28} fill={C.bg}>{`${Math.floor(m)} M`}</text>
              </g>
            ) : null}
          </g>
        ) : (
          <g>
            <circle cx={meterToX(BADMINTON.meters)} cy={LANE_Y} r={interpolate(f - T1, [0, 10], [10, 90], clamp)} fill="none" stroke={C.accent} strokeWidth={6} opacity={interpolate(f - T1, [0, 10], [1, 0], clamp)} />
            <Shuttle x={meterToX(BADMINTON.meters)} y={LANE_Y} scale={1.3} angle={8} />
            <Marker r={BADMINTON} rulerY={RULER_Y} labelY={LANE_Y - 70} delay={T1} icon={false} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ── E2 · TU REACCIÓN (60-119) ─────────────────────────────────────────────────────────
export const ReactionScene: React.FC = () => {
  const f = useCurrentFrame();
  const flashes = [8, 36];
  const cyc = flashes.filter((s) => f >= s).length - 1;
  const s0 = cyc >= 0 ? flashes[cyc] : -100;
  const lt = f - s0;
  const on = cyc >= 0 && lt >= 0;
  const progress = on ? Math.min(1, lt / REAL_FLIGHT_FRAMES) : 0;
  const raise = on ? interpolate(lt, [REAL_FLIGHT_FRAMES, REAL_FLIGHT_FRAMES + 10], [0, 0.45], { ...clamp, easing: outExpo }) : 0;
  const reset = cyc === 0 ? interpolate(f, [30, 35], [1, 0], clamp) : 1;
  const r = raise * (cyc === 0 ? reset : 1);
  const light = on && lt < 22 ? 1 : 0;
  const pose = breathe({ ...STAND, uaN: 8 - 160 * r, faN: -8 - 172 * r, hN: -8 - 175 * r, torso: 2 - 4 * r }, f / 30);
  return (
    <Punch>
      <SeriesTag />
      <Headline text="TU REACCIÓN: 0,23 S" accent="0,23 S" y={322} size={104} />
      <Pill text={SPEC.reaction.context} x={SAFE.x0} y={460} bg={C.you} size={28} delay={4} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={0} x2={1080} y1={1330} y2={1330} stroke={C.line} strokeWidth={2} />
        <AthleteRig pose={pose} palette={YOU} x={330} y={1330} scale={1.4} />
        {/* luz-estímulo */}
        {light ? <circle cx={770} cy={820} r={110} fill={C.gold} opacity={0.18} /> : null}
        <circle cx={770} cy={820} r={62} fill={light ? C.gold : C.bg2} stroke={C.line} strokeWidth={4} />
        <ClockRing cx={770} cy={820} r={100} progress={progress} label={false} />
        <text x={770} y={1010} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={64} fill={C.text}>
          {`${(SPEC.reaction.seconds * progress).toFixed(2).replace(".", ",")} S`}
        </text>
      </svg>
    </Punch>
  );
};

// ── E3 · 5 DEPORTES. UN RELOJ. (120-179) ──────────────────────────────────────────────
const ORDER: SportId[] = records.map((r) => r.sport); // #5 → #1
export const LineupScene: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(4, Math.floor(f / 12));
  const lf = f - i * 12;
  const sport = ORDER[i];
  const r = bySport(sport);
  const pose = breathe(poseAt(sport, 0), f / 30, 1.4);
  const s = interpolate(lf, [0, 5], [1.12, 1], { ...clamp, easing: outExpo });
  return (
    <AbsoluteFill>
      <SeriesTag />
      <Headline text="5 DEPORTES. UN RELOJ." accent="UN RELOJ." y={322} size={100} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(540 1250) scale(${s}) translate(-540 -1250)`}>
          <line x1={0} x2={1080} y1={1250} y2={1250} stroke={C.line} strokeWidth={2} />
          <AthleteRig
            pose={pose}
            implement={IMPLEMENT[sport]}
            ballInHand={IMPLEMENT[sport] === "ball" ? sport : null}
            x={500}
            y={1250}
            scale={1.55}
          />
        </g>
        {ORDER.map((sp, k) => (
          <circle key={sp} cx={540 + (k - 2) * 44} cy={1420} r={k === i ? 12 : 8} fill={k <= i ? C.accent : C.line} />
        ))}
      </svg>
      <Pill key={sport} text={r.label} x={540} y={1300} anchor="center" bg={C.text} size={40} />
    </AbsoluteFill>
  );
};

// ── E4 · ¿CUÁNTO RECORRE CADA UNO? (180-239) ──────────────────────────────────────────
export const QuestionScene: React.FC = () => {
  const f = useCurrentFrame();
  const big = f < 26;
  const bigScale = interpolate(f, [0, 8, 20, 26], [0.6, 1, 1, 0.4], { ...clamp, easing: outBack });
  return (
    <Punch>
      <SeriesTag />
      <Headline text="¿CUÁNTO RECORRE CADA UNO?" y={322} size={84} />
      {big ? (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", top: -160, scale: String(bigScale) }}>
          <div
            data-safe
            style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 66, color: C.bg, background: C.text, padding: "18px 34px", borderRadius: 20 }}
          >
            {`CÁMARA LENTA ×${SPEC.slowMotionFactor}`}
          </div>
        </AbsoluteFill>
      ) : (
        <SlowMoTag from={26} />
      )}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Ruler y={RULER_Y} reveal={interpolate(f, [8, 30], [0, 1], { ...clamp, easing: outExpo })} />
        <YouMini rulerY={RULER_Y} />
      </svg>
      <RankChips y={CHIPS_Y} filled={[]} appear={22} />
    </Punch>
  );
};

// ── E9 · EL #1 NO USA PELOTA (540-599) ────────────────────────────────────────────────
export const MysteryScene: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.max(0, Math.sin(f * 0.32));
  const pose = breathe(poseAt("badminton", 0), f / 30, 1.2);
  const zoom = interpolate(f, [0, 60], [1, 1.07]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ scale: String(zoom) }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="vig" cx="50%" cy="45%" r="70%">
              <stop offset="0.5" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.75} />
            </radialGradient>
          </defs>
          <AthleteRig pose={pose} implement="none" palette={{ near: "#1D232B", far: "#151A20", accent: "#1D232B" }} x={480} y={1150} scale={1.4} shadow={false} />
          <text
            x={540}
            y={980}
            textAnchor="middle"
            fontFamily={FONT.display}
            fontWeight={900}
            fontSize={360}
            fill={C.accent}
            transform={`translate(540 860) scale(${pulse}) translate(-540 -860)`}
          >
            ?
          </text>
          <Ruler y={RULER_Y} opacity={0.5} />
          {records
            .filter((x) => x.rank > 1)
            .map((x) => (
              <circle key={x.rank} cx={meterToX(x.meters)} cy={RULER_Y} r={8} fill={C.text} opacity={0.6} />
            ))}
          <rect width={1080} height={1920} fill="url(#vig)" />
        </svg>
      </AbsoluteFill>
      <SeriesTag />
      <SlowMoTag />
      <Headline text="EL #1 NO USA PELOTA" accent="#1" y={322} size={104} />
      <RankChips y={CHIPS_Y} filled={[5, 4, 3, 2]} pulse={1} />
    </AbsoluteFill>
  );
};

// ── E11 · TODOS A LA VEZ (690-749) ────────────────────────────────────────────────────
export const AllScene: React.FC = () => {
  const f = useCurrentFrame();
  const RY = 1060;
  const asc = [...records].sort((a, b) => a.meters - b.meters);
  return (
    <Punch>
      <SeriesTag />
      <Headline text="TODOS A LA VEZ" y={322} size={120} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Ruler y={RY} />
        <YouMini rulerY={RY} scale={0.5} />
        {asc.map((r, k) => (
          <Marker key={r.rank} r={r} rulerY={RY} labelY={k % 2 === 0 ? 760 : 880} delay={4 + k * 6} color={r.rank === 1 ? C.accent : C.text} />
        ))}
        {asc.map((r, k) => (
          <text key={`l${r.rank}`} x={meterToX(r.meters)} y={(k % 2 === 0 ? 760 : 880) - 46} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={20} fill={C.muted} opacity={f >= 4 + k * 6 ? 1 : 0}>
            {r.label}
          </text>
        ))}
      </svg>
      <RankChips y={CHIPS_Y} filled={[1, 2, 3, 4, 5]} />
    </Punch>
  );
};

// ── E12 · 3,5× MÁS QUE EL CRÍQUET (750-809) ───────────────────────────────────────────
export const RatioScene: React.FC = () => {
  const f = useCurrentFrame();
  const cr = interpolate(f, [2, 14], [0, 1], { ...clamp, easing: outExpo });
  const bd = interpolate(f, [8, 26], [0, 1], { ...clamp, easing: outExpo });
  const bar = (y: number, m: number, p: number, color: string, label: string, txt: string) => (
    <g>
      <text x={SAFE.x0} y={y - 18} fontFamily={FONT.mono} fontWeight={700} fontSize={30} fill={C.muted}>
        {label}
      </text>
      <rect x={meterToX(0)} y={y} width={(meterToX(m) - meterToX(0)) * p} height={86} rx={14} fill={color} />
      {p > 0.9 ? (
        <text x={meterToX(m) - 18} y={y + 60} textAnchor="end" fontFamily={FONT.display} fontWeight={900} fontSize={54} fill={C.bg}>
          {txt}
        </text>
      ) : null}
    </g>
  );
  return (
    <Punch>
      <SeriesTag />
      <Headline text={`${ratioShown}× MÁS QUE EL CRÍQUET`} accent={`${ratioShown}×`} y={322} size={92} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {bar(700, CRICKET.meters, cr, C.text, CRICKET.label, `${CRICKET.metersShown} M`)}
        {bar(890, BADMINTON.meters, bd, C.accent, BADMINTON.label, `${BADMINTON.metersShown} M`)}
        {/* la barra del críquet repetida 3,5 veces sobre la de bádminton */}
        {f > 26
          ? Array.from({ length: 3 }, (_, k) => (
              <line
                key={k}
                x1={meterToX(CRICKET.meters * (k + 1))}
                x2={meterToX(CRICKET.meters * (k + 1))}
                y1={880}
                y2={986}
                stroke={C.bg}
                strokeWidth={5}
                strokeDasharray="8 8"
                opacity={interpolate(f, [26 + k * 4, 30 + k * 4], [0, 1], clamp)}
              />
            ))
          : null}
        <Ruler y={1150} opacity={0.6} />
      </svg>
      <Pill text={SPEC.ratio.label} x={SAFE.x0} y={1260} bg={C.bg2} color={C.text} size={28} delay={20} />
    </Punch>
  );
};

// ── E13 · AQUÍ EMPIEZAS A MOVERTE (810-869) ───────────────────────────────────────────
export const MoveScene: React.FC = () => {
  const f = useCurrentFrame();
  const raise = interpolate(f, [10, 40], [0, 1], { ...clamp, easing: outExpo });
  return (
    <Punch>
      <SeriesTag />
      <Headline text="AQUÍ EMPIEZAS A MOVERTE" accent="AQUÍ" y={322} size={92} />
      <Pill text="TÚ" x={SAFE.x0} y={RULER_Y - 380} bg={C.you} size={28} delay={6} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <ClockRing cx={640} cy={760} r={110} progress={1} />
        <Ruler y={RULER_Y} />
        <YouMini rulerY={RULER_Y} scale={0.8} x={60} raise={raise} />
        <line x1={meterToX(0) + 10} x2={meterToX(BADMINTON.meters) - 30} y1={LANE_Y} y2={LANE_Y} stroke={C.accent} strokeWidth={4} strokeDasharray="4 12" opacity={0.7} />
        <Shuttle x={meterToX(BADMINTON.meters)} y={LANE_Y} scale={1.3} angle={8} />
        <Marker r={BADMINTON} rulerY={RULER_Y} labelY={LANE_Y - 70} delay={-20} icon={false} />
      </svg>
    </Punch>
  );
};

// ── E14 · ¿CUÁL TE DARÍA MÁS MIEDO? (870-929) ─────────────────────────────────────────
export const CommentScene: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [...records].sort((a, b) => a.rank - b.rank);
  return (
    <Punch>
      <SeriesTag />
      <Headline text="¿CUÁL TE DARÍA MÁS MIEDO?" y={318} size={84} />
      <Sub text="COMENTA UN NÚMERO" y={420} color={C.accent} size={44} delay={4} />
      {rows.map((r, k) => {
        const d = 6 + k * 4;
        const a = interpolate(f - d, [0, 6], [0, 1], clamp);
        const top = 520 + k * 186;
        return (
          <div
            key={r.rank}
            data-safe
            style={{
              position: "absolute",
              left: SAFE.x0,
              top,
              width: SAFE.x1 - SAFE.x0,
              height: 164,
              borderRadius: 24,
              background: r.rank === 1 ? C.accent : C.bg2,
              opacity: a,
              translate: `0px ${(1 - a) * 40}px`,
              color: r.rank === 1 ? C.bg : C.text,
              fontFamily: FONT.display,
              fontWeight: 900,
            }}
          >
            <div style={{ position: "absolute", left: 28, top: 36, fontSize: 84, lineHeight: 1 }}>#{r.rank}</div>
            <div style={{ position: "absolute", left: 300, top: 60, fontSize: 40, lineHeight: 1 }}>{r.label}</div>
            <div style={{ position: "absolute", right: 28, top: 50, fontSize: 60, lineHeight: 1, fontFamily: FONT.mono, fontWeight: 800 }}>{`${r.metersShown} M`}</div>
            <svg width={160} height={164} style={{ position: "absolute", left: 140, top: 0, overflow: "visible" }}>
              <AthleteRig
                pose={poseAt(r.sport, RELEASE_F)}
                implement={IMPLEMENT[r.sport]}
                palette={r.rank === 1 ? { near: C.bg, far: "#5A1B0B", accent: C.text } : undefined}
                x={70}
                y={156}
                scale={0.34}
                shadow={false}
              />
            </svg>
          </div>
        );
      })}
    </Punch>
  );
};

// ── E15 · FUENTES → bucle (930-989) ───────────────────────────────────────────────────
export const SourcesScene: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [34, 46], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <SeriesTag />
      <Sub text="FUENTES" y={360} color={C.accent} size={40} />
      {SPEC.sourcesLine.map((t, k) => (
        <Headline key={t} text={t} y={440 + k * 96} size={66} delay={2 + k * 3} color={k === 2 ? C.muted : C.text} />
      ))}
      {records
        .slice()
        .sort((a, b) => a.rank - b.rank)
        .map((r, k) => (
          <Sub key={r.sport} text={`${r.label} · ${r.source.replace("Guinness World Records · ", "")}`} y={800 + k * 58} size={22} delay={8 + k * 2} />
        ))}
      {SPEC.reaction.source.split(" · ").map((t, k) => (
        <Sub key={t} text={k === 0 ? `REACCIÓN · ${t}` : t} y={1110 + k * 44} size={22} delay={14 + k * 2} />
      ))}
    </AbsoluteFill>
  );
};
