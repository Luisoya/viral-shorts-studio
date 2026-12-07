// video_008 · "8,95 metros: nadie lo supera desde 1991" · 960 frames a 30 fps.
import React from "react";
import { AbsoluteFill, Freeze, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { C, FONT, SAFE } from "./system/theme";
import {
  BEAMON,
  beamonJumpCm,
  beamonYears,
  m2,
  mx,
  overTriple,
  OWENS,
  owensYears,
  POWELL,
  powellOverBeamonCm,
  powellYears,
  S8,
} from "./data/video008";
import { clamp, Headline, outBack, outExpo, Pill, SafeZoneProbe, SeriesTag, shakeOffset, Sub } from "./components/ui";
import { AthleteRig } from "./rig/AthleteRig";
import { FLIGHT_F, jumpPose } from "./rig/longJump";

const RY = 1180; // suelo = regla
const SC = 0.42; // 200 u/m × 0,42 = 84 px/m (misma escala que la regla)
type J = typeof POWELL;

// ── piezas ────────────────────────────────────────────────────────────────────────────
const Pit: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <g opacity={opacity}>
    <rect x={mx(1)} y={RY - 4} width={1080 - mx(1)} height={26} fill="#C9A86A" opacity={0.22} />
    <rect x={mx(0) - 22} y={RY - 4} width={22} height={12} fill={C.text} />
    <line x1={0} x2={1080} y1={RY} y2={RY} stroke={C.text} strokeWidth={3} />
    {Array.from({ length: 11 }, (_, m) => (
      <g key={m}>
        <line x1={mx(m)} x2={mx(m)} y1={RY + 22} y2={RY + 40} stroke={C.muted} strokeWidth={3} />
        <text x={mx(m)} y={RY + 76} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={26} fill={C.muted}>
          {m}
        </text>
      </g>
    ))}
    <text x={mx(10)} y={RY + 110} textAnchor="end" fontFamily={FONT.mono} fontWeight={700} fontSize={22} fill={C.muted}>
      METROS
    </text>
  </g>
);

const Mark: React.FC<{ m: number; label: string; y: number; color?: string; delay?: number; dim?: boolean; sub?: string }> = ({ m, label, y, color = C.accent, delay = 0, dim = false, sub }) => {
  const f = useCurrentFrame() - delay;
  if (f < 0) return null;
  const s = interpolate(f, [0, 8], [1.5, 1], { ...clamp, easing: outBack });
  return (
    <g opacity={dim ? 0.35 : interpolate(f, [0, 2], [0, 1], clamp)}>
      <line x1={mx(m)} x2={mx(m)} y1={y + 26} y2={RY} stroke={color} strokeWidth={4} strokeDasharray="3 8" />
      <circle cx={mx(m)} cy={RY} r={8} fill={color} />
      <g transform={`translate(${mx(m)} ${y}) scale(${s})`}>
        <rect x={-74} y={-30} width={148} height={56} rx={14} fill={color} />
        <text y={12} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={32} fill={C.bg}>
          {label}
        </text>
      </g>
      {sub ? (
        <text x={mx(m)} y={y - 44} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={22} fill={C.muted}>
          {sub}
        </text>
      ) : null}
    </g>
  );
};

const Hero: React.FC<{ text: string; y: number; size?: number; color?: string; pop?: number }> = ({ text, y, size = 230, color = C.text, pop = 1 }) => (
  <div style={{ position: "absolute", left: SAFE.x0, width: SAFE.x1 - SAFE.x0, top: y, textAlign: "center" }}>
    <span data-safe style={{ display: "inline-block", fontFamily: FONT.display, fontWeight: 900, fontSize: size, lineHeight: 1, color, letterSpacing: -size * 0.03, scale: String(pop) }}>
      {text}
    </span>
  </div>
);

const Punch: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ scale: String(interpolate(f, [0, 6], [0.96, 1], { ...clamp, easing: outExpo })) }}>{children}</AbsoluteFill>;
};

const Jumper: React.FC<{ t: number; j: J; sandFrom?: number }> = ({ t, j }) => {
  const p = jumpPose(t, j.meters);
  const land = t - FLIGHT_F;
  return (
    <g>
      {land >= 0 && land < 14
        ? Array.from({ length: 9 }, (_, i) => {
            const a = (-160 + i * 17) * (Math.PI / 180);
            const r = 10 + land * (5 + (i % 3) * 2);
            return <circle key={i} cx={mx(j.meters) + Math.cos(a) * r} cy={RY + Math.sin(a) * r * 0.6} r={4 - land * 0.25} fill="#C9A86A" opacity={1 - land / 14} />;
          })
        : null}
      {/* estela: copias tenues cada 4 frames del vuelo */}
      {t > 0
        ? Array.from({ length: Math.floor(Math.min(t, FLIGHT_F) / 4) }, (_, i) => (
            <g key={i} opacity={0.12 + 0.04 * i}>
              <AthleteRig pose={jumpPose(i * 4, j.meters)} x={mx(0)} y={RY} scale={SC} shadow={false} palette={{ near: C.accent, far: C.accentDim, accent: C.accent }} />
            </g>
          ))
        : null}
      <AthleteRig pose={p} x={mx(0)} y={RY} scale={SC} />
    </g>
  );
};

// ── escenas ───────────────────────────────────────────────────────────────────────────
const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const T0 = 6;
  const t = f - T0;
  const u = interpolate(t, [0, FLIGHT_F], [0, 1], clamp);
  const landed = t >= FLIGHT_F;
  const [sx, sy] = shakeOffset(f, T0 + FLIGHT_F, 7, 12);
  return (
    <AbsoluteFill>
      <SeriesTag />
      <Headline text="8,95 METROS" accent="8,95" y={326} size={132} delay={-20} />
      <Headline text="NADIE LO SUPERA DESDE 1991" y={470} size={66} delay={-20} />
      <Hero text={`${m2(POWELL.meters * u)} M`} y={640} size={170} color={landed ? C.accent : C.text} pop={landed ? interpolate(f - T0 - FLIGHT_F, [0, 4, 12], [1, 1.06, 1], clamp) : 1} />
      <Pill text="TIEMPO REAL" x={SAFE.x0} y={RY + 130} bg={C.text} size={26} pop={false} delay={-20} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: `${sx}px ${sy}px` }}>
        <Pit />
        <Jumper t={t} j={POWELL} />
        {landed ? <Mark m={POWELL.meters} label={`${m2(POWELL.meters)} M`} y={1040} delay={T0 + FLIGHT_F} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

const TripleScene: React.FC<{ showGap?: boolean }> = ({ showGap = false }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [6, 30], [0, overTriple], { ...clamp, easing: outExpo });
  return (
    <Punch>
      <SeriesTag />
      {showGap ? (
        <>
          <Headline text={`${m2(overTriple)} M MÁS ALLÁ`} accent={`${m2(overTriple)} M`} y={322} size={110} />
          <Hero text={`+${m2(g)} M`} y={600} size={190} color={C.accent} />
        </>
      ) : (
        <>
          <Headline text="MÁS LEJOS QUE UN TRIPLE" accent="TRIPLE" y={322} size={92} />
          <Sub text={`LÍNEA DE TRIPLE FIBA: ${m2(S8.anchor.meters)} M`} y={440} size={34} color={C.text} delay={6} />
        </>
      )}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Pit />
        {/* aro y tablero en el 0, arco del triple a 6,75 m */}
        <g opacity={interpolate(f, [0, 6], [0, 1], clamp)}>
          <rect x={mx(0) - 12} y={RY - 300} width={10} height={300} fill={C.muted} />
          <rect x={mx(0) - 10} y={RY - 330} width={14} height={110} fill={C.text} />
          <ellipse cx={mx(0) + 30} cy={RY - 250} rx={28} ry={7} fill="none" stroke={C.accent} strokeWidth={6} />
          <path d={`M ${mx(S8.anchor.meters)} ${RY} q 30 -120 0 -240`} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray={showGap ? "0" : "10 8"} />
        </g>
        <Mark m={S8.anchor.meters} label={`${m2(S8.anchor.meters)} M`} y={showGap ? 1000 : 880} color={C.gold} delay={4} sub="TRIPLE" />
        <Mark m={POWELL.meters} label={`${m2(POWELL.meters)} M`} y={showGap ? 880 : 1000} delay={showGap ? -20 : 14} sub="POWELL" />
        {showGap ? (
          <rect x={mx(S8.anchor.meters)} y={RY - 40} width={(mx(S8.anchor.meters + g) - mx(S8.anchor.meters))} height={24} fill={C.accent} rx={6} />
        ) : null}
        <AthleteRig pose={jumpPose(FLIGHT_F + 40, POWELL.meters)} x={mx(0)} y={RY} scale={SC} />
      </svg>
    </Punch>
  );
};

const TimelineScene: React.FC = () => {
  const f = useCurrentFrame();
  const years = [OWENS.year, BEAMON.year, POWELL.year, S8.currentYear];
  const y0 = 1935;
  const yx = (y: number) => SAFE.x0 + ((y - y0) / (S8.currentYear - y0)) * (SAFE.x1 - SAFE.x0);
  const p = interpolate(f, [4, 30], [0, 1], { ...clamp, easing: outExpo });
  return (
    <Punch>
      <SeriesTag />
      <Headline text="TODO EMPEZÓ EN 1935" accent="1935" y={322} size={104} />
      <Sub text="3 RÉCORDS DEL MUNDO" y={450} size={36} color={C.text} delay={6} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={yx(y0)} x2={yx(y0) + (yx(S8.currentYear) - yx(y0)) * p} y1={900} y2={900} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
        {years.map((y, k) => {
          const d = 6 + k * 6;
          const a = interpolate(f - d, [0, 6], [0, 1], clamp);
          const isNow = y === S8.currentYear;
          return (
            <g key={y} opacity={a}>
              <circle cx={yx(y)} cy={900} r={isNow ? 14 : 18} fill={isNow ? C.muted : C.accent} />
              <text x={yx(y)} y={k % 2 ? 990 : 850} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={38} fill={isNow ? C.muted : C.text}>
                {y}
              </text>
              <text x={yx(y)} y={k % 2 ? 1030 : 810} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={22} fill={C.muted}>
                {isNow ? "HOY" : `${m2(S8.jumps[k].meters)} M`}
              </text>
            </g>
          );
        })}
      </svg>
    </Punch>
  );
};

/** Salto completo en cámara lenta ×2. Batida en el frame local 10. */
const JumpScene: React.FC<{ j: J; prev: J[]; extra?: React.ReactNode; stampText?: string }> = ({ j, prev, stampText }) => {
  const f = useCurrentFrame();
  const T0 = 10;
  const SLOW = 2;
  const t = (f - T0) / SLOW;
  const u = interpolate(t, [0, FLIGHT_F], [0, 1], clamp);
  const landF = T0 + FLIGHT_F * SLOW;
  const landed = f >= landF;
  const [sx, sy] = shakeOffset(f, landF, 8, j.id === "powell" ? 14 : 8);
  return (
    <Punch>
      <SeriesTag />
      <Pill text="CÁMARA LENTA ×2" x={SAFE.x1} y={SAFE.y0} anchor="right" size={26} bg={C.text} color={C.bg} />
      <Headline text={`${j.year} · ${j.athlete}`} accent={`${j.year}`} y={322} size={84} />
      <Sub text={j.place} y={420} size={34} color={C.text} delay={4} />
      {j.tag ? <Pill text={j.tag} x={SAFE.x0} y={476} bg={C.gold} size={26} delay={8} /> : null}
      <Hero text={`${m2(j.meters * u)} M`} y={600} size={190} color={landed ? C.accent : C.text} pop={landed ? interpolate(f - landF, [0, 4, 12], [1, 1.06, 1], clamp) : 1} />
      {landed && stampText ? <Pill text={stampText} x={540} y={830} anchor="center" size={44} delay={landF + 2} /> : null}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: `${sx}px ${sy}px` }}>
        <Pit />
        {prev.map((p, k) => (
          <Mark key={p.id} m={p.meters} label={`${m2(p.meters)} M`} y={1000 - k * 90} color={C.text} dim delay={-20} />
        ))}
        {j.previous && !prev.length ? <Mark m={j.previous} label={`${m2(j.previous)} M`} y={1000} color={C.text} dim delay={-20} /> : null}
        <Jumper t={t} j={j} />
        {landed ? <Mark m={j.meters} label={`${m2(j.meters)} M`} y={1060} delay={landF} /> : null}
      </svg>
    </Punch>
  );
};

const YearsScene: React.FC<{ from: number; to: number; title: string; accent: string; mark: J; note?: string }> = ({ from, to, title, accent, mark, note }) => {
  const f = useCurrentFrame();
  const y = Math.round(interpolate(f, [6, 40], [from, to], { ...clamp, easing: outExpo }));
  return (
    <Punch>
      <SeriesTag />
      <Headline text={title} accent={accent} y={322} size={96} />
      {note ? <Sub text={note} y={440} size={32} delay={6} /> : null}
      <Hero text={`${y}`} y={600} size={230} color={f >= 40 ? C.accent : C.text} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Pit />
        <Mark m={mark.meters} label={`${m2(mark.meters)} M`} y={1060} delay={-20} />
        <AthleteRig pose={jumpPose(FLIGHT_F + 40, mark.meters)} x={mx(0)} y={RY} scale={SC} />
      </svg>
    </Punch>
  );
};

const StepScene: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [4, 18], [0, 1], { ...clamp, easing: outExpo });
  const b = interpolate(f, [14, 34], [0, 1], { ...clamp, easing: outExpo });
  const PX = 12; // px por cm
  return (
    <Punch>
      <SeriesTag />
      <Headline text={`ANTES: NUNCA MÁS DE ${S8.maxStepBeforeBeamonCm} CM`} accent={`${S8.maxStepBeforeBeamonCm} CM`} y={322} size={80} />
      <Sub text={`BEAMON: +${beamonJumpCm} CM DE UN SALTO`} y={430} size={36} color={C.text} delay={14} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <text x={SAFE.x0} y={640} fontFamily={FONT.mono} fontWeight={700} fontSize={30} fill={C.muted}>MEJORA MÁXIMA 1901-1967</text>
        <rect x={SAFE.x0} y={660} width={S8.maxStepBeforeBeamonCm * PX * a} height={100} rx={14} fill={C.text} />
        <text x={SAFE.x0 + S8.maxStepBeforeBeamonCm * PX * a + 16} y={730} fontFamily={FONT.display} fontWeight={900} fontSize={60} fill={C.text} opacity={a}>{`${S8.maxStepBeforeBeamonCm} CM`}</text>
        <text x={SAFE.x0} y={860} fontFamily={FONT.mono} fontWeight={700} fontSize={30} fill={C.muted}>BEAMON, 1968</text>
        <rect x={SAFE.x0} y={880} width={beamonJumpCm * PX * b} height={100} rx={14} fill={C.accent} />
        <text x={SAFE.x0 + beamonJumpCm * PX * b - 20} y={952} textAnchor="end" fontFamily={FONT.display} fontWeight={900} fontSize={60} fill={C.bg} opacity={b}>{`${beamonJumpCm} CM`}</text>
      </svg>
    </Punch>
  );
};

const MysteryScene: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.max(0, Math.sin(f * 0.32));
  return (
    <AbsoluteFill>
      <SeriesTag />
      <Headline text={`${beamonYears} AÑOS DESPUÉS. TOKIO.`} accent={`${beamonYears} AÑOS`} y={322} size={92} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Pit opacity={0.6} />
        <Mark m={BEAMON.meters} label={`${m2(BEAMON.meters)} M`} y={1060} delay={-20} color={C.text} />
        <AthleteRig pose={jumpPose(-6, POWELL.meters)} x={mx(0) - 60} y={RY} scale={SC * 2.4} palette={{ near: "#1D232B", far: "#151A20", accent: "#1D232B" }} shadow={false} />
        <text x={560} y={920} textAnchor="middle" fontFamily={FONT.display} fontWeight={900} fontSize={300} fill={C.accent} transform={`translate(560 820) scale(${pulse}) translate(-560 -820)`}>
          ?
        </text>
      </svg>
    </AbsoluteFill>
  );
};

const FiveCmScene: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 20], [1, 1], clamp);
  const lens = interpolate(f, [6, 20], [0, 1], { ...clamp, easing: outExpo });
  const LX = 540;
  const LY = 820;
  const R = 230;
  const K = 60; // px por cm dentro de la lupa
  return (
    <Punch>
      <SeriesTag />
      <Headline text={`${powellOverBeamonCm} CM. Y SE ACABÓ.`} accent={`${powellOverBeamonCm} CM.`} y={322} size={104} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, scale: String(z) }}>
        <Pit />
        <Mark m={BEAMON.meters} label={`${m2(BEAMON.meters)} M`} y={1100} color={C.text} delay={-20} />
        <Mark m={POWELL.meters} label={`${m2(POWELL.meters)} M`} y={1020} delay={-20} />
        <g opacity={lens}>
          <line x1={mx(8.925)} y1={RY} x2={LX + R * 0.6} y2={LY + R * 0.8} stroke={C.muted} strokeWidth={3} />
          <circle cx={LX} cy={LY} r={R} fill={C.bg2} stroke={C.text} strokeWidth={8} />
          <rect x={LX - R + 10} y={LY + 40} width={2 * R - 20} height={40} fill="#C9A86A" opacity={0.3} />
          <line x1={LX - (powellOverBeamonCm / 2) * K} x2={LX - (powellOverBeamonCm / 2) * K} y1={LY - 120} y2={LY + 60} stroke={C.text} strokeWidth={8} />
          <line x1={LX + (powellOverBeamonCm / 2) * K} x2={LX + (powellOverBeamonCm / 2) * K} y1={LY - 120} y2={LY + 60} stroke={C.accent} strokeWidth={8} />
          <path d={`M ${LX - 140} ${LY - 60} L ${LX + 140} ${LY - 60}`} stroke={C.gold} strokeWidth={6} markerEnd="" />
          <text x={LX} y={LY - 80} textAnchor="middle" fontFamily={FONT.display} fontWeight={900} fontSize={64} fill={C.gold}>{`+${powellOverBeamonCm} CM`}</text>
          <text x={LX - 150} y={LY + 140} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill={C.text}>{m2(BEAMON.meters)}</text>
          <text x={LX + 150} y={LY + 140} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={30} fill={C.accent}>{m2(POWELL.meters)}</text>
        </g>
      </svg>
    </Punch>
  );
};

const LongestScene: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    { k: OWENS, y: owensYears },
    { k: BEAMON, y: beamonYears },
    { k: POWELL, y: powellYears },
  ];
  const PXY = 20;
  return (
    <Punch>
      <SeriesTag />
      <Headline text={`${powellYears} AÑOS. NADIE LO AGUANTÓ MÁS.`} accent={`${powellYears} AÑOS.`} y={322} size={72} />
      <Sub text="AÑOS COMO RÉCORD DEL MUNDO" y={420} size={32} delay={4} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {rows.map((r, i) => {
          const p = interpolate(f - 4 - i * 8, [0, 16], [0, 1], { ...clamp, easing: outExpo });
          const y = 560 + i * 200;
          const now = r.k.id === "powell";
          return (
            <g key={r.k.id}>
              <text x={SAFE.x0} y={y} fontFamily={FONT.mono} fontWeight={700} fontSize={30} fill={C.muted}>{`${r.k.athlete} · ${r.k.year}`}</text>
              <rect x={SAFE.x0} y={y + 18} width={r.y * PXY * p} height={100} rx={14} fill={now ? C.accent : C.text} />
              <text x={SAFE.x0 + r.y * PXY * p - 18} y={y + 90} textAnchor="end" fontFamily={FONT.display} fontWeight={900} fontSize={58} fill={C.bg} opacity={p}>
                {`${r.y}${now ? "+" : ""}`}
              </text>
            </g>
          );
        })}
      </svg>
      <Pill text="cálculo propio" x={SAFE.x0} y={1200} bg={C.bg2} color={C.text} size={28} delay={20} />
    </Punch>
  );
};

const QuestionScene: React.FC = () => {
  const f = useCurrentFrame();
  const blink = 0.5 + 0.5 * Math.sin(f * 0.4);
  return (
    <Punch>
      <SeriesTag />
      <Headline text="¿LLEGARÁ ALGUIEN A 9 METROS?" accent="9 METROS" y={322} size={80} />
      <Sub text="COMENTA SÍ O NO" y={430} size={44} color={C.accent} delay={4} />
      <Hero text={`${Math.round((9 - POWELL.meters) * 100)} CM`} y={620} size={150} color={C.gold} />
      <Sub text="ES LO QUE FALTA" y={800} size={36} color={C.text} align="center" delay={8} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Pit />
        <Mark m={POWELL.meters} label={`${m2(POWELL.meters)} M`} y={1060} delay={-20} />
        <line x1={mx(9)} x2={mx(9)} y1={940} y2={RY} stroke={C.gold} strokeWidth={6} strokeDasharray="10 10" opacity={blink} />
        <text x={mx(9)} y={920} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={34} fill={C.gold}>9,00</text>
        <AthleteRig pose={jumpPose(FLIGHT_F + 40, POWELL.meters)} x={mx(0)} y={RY} scale={SC} />
      </svg>
    </Punch>
  );
};

const SourcesScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [34, 46], [1, 0], clamp) }}>
      <SeriesTag />
      <Sub text="FUENTES" y={360} color={C.accent} size={40} />
      {S8.sourcesLine.map((t, k) => (
        <Headline key={t} text={t} y={440 + k * 96} size={66} delay={2 + k * 3} color={k === 2 ? C.muted : C.text} />
      ))}
      {[...S8.jumps.map((j) => j.source), S8.maxStepSource, S8.anchor.source].map((t, k) => (
        <Sub key={t} text={t} y={800 + k * 56} size={22} delay={8 + k * 2} />
      ))}
    </AbsoluteFill>
  );
};

const LoopBridge: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [0, 13], [0, 1], clamp) }}>
      <Freeze frame={0}>
        <HookScene />
      </Freeze>
    </AbsoluteFill>
  );
};

export const Video008: React.FC<{ probe?: boolean; audio?: boolean }> = ({ probe = false, audio = true }) => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <Sequence name="E1 Hook" from={0} durationInFrames={60}><HookScene /></Sequence>
    <Sequence name="E2 Triple" from={60} durationInFrames={60}><TripleScene /></Sequence>
    <Sequence name="E3 +2,20" from={120} durationInFrames={60}><TripleScene showGap /></Sequence>
    <Sequence name="E4 1935" from={180} durationInFrames={60}><TimelineScene /></Sequence>
    <Sequence name="E5 Owens" from={240} durationInFrames={75}><JumpScene j={OWENS} prev={[]} /></Sequence>
    <Sequence name="E6 25 años" from={315} durationInFrames={60}>
      <YearsScene from={OWENS.year} to={OWENS.brokenIn ?? 0} title={`${owensYears} AÑOS SIN SUPERARSE`} accent={`${owensYears} AÑOS`} mark={OWENS} />
    </Sequence>
    <Sequence name="E7 Beamon" from={375} durationInFrames={75}><JumpScene j={BEAMON} prev={[]} stampText={`+${beamonJumpCm} CM DE GOLPE`} /></Sequence>
    <Sequence name="E8 15 cm" from={450} durationInFrames={60}><StepScene /></Sequence>
    <Sequence name="E9 Suspense" from={510} durationInFrames={60}><MysteryScene /></Sequence>
    <Sequence name="E10 Powell" from={570} durationInFrames={90}><JumpScene j={POWELL} prev={[BEAMON]} stampText={`+${powellOverBeamonCm} CM`} /></Sequence>
    <Sequence name="E11 5 cm" from={660} durationInFrames={60}><FiveCmScene /></Sequence>
    <Sequence name="E12 Desde 1991" from={720} durationInFrames={60}>
      <YearsScene from={POWELL.year} to={S8.currentYear} title="DESDE ENTONCES: NADIE" accent="NADIE" mark={POWELL} />
    </Sequence>
    <Sequence name="E13 35 años" from={780} durationInFrames={60}><LongestScene /></Sequence>
    <Sequence name="E14 Pregunta" from={840} durationInFrames={60}><QuestionScene /></Sequence>
    <Sequence name="E15 Fuentes" from={900} durationInFrames={60}><SourcesScene /></Sequence>
    <Sequence name="Bucle" from={946} durationInFrames={14}><LoopBridge /></Sequence>
    {audio ? <Audio src={staticFile("audio/video_008_mix.wav")} /> : null}
    {probe ? <SafeZoneProbe /> : null}
  </AbsoluteFill>
);
