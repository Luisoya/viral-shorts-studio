// video_009 · "Saltó por encima de una portería" · PRUEBA DE ESTILO stick-figure · 825 frames a 30 fps.
import React from "react";
import { AbsoluteFill, Freeze, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { z } from "zod";
import raw from "../specs/video_009.json";
import { FONT, SAFE } from "./system/theme";
import { clamp, Headline, outExpo, Pill, SafeZoneProbe, shakeOffset, Sub } from "./components/ui";
import { highJump, HJ_FLIGHT, U_PER_M } from "./rig/highJump";
import { StickFigure } from "./rig/StickFigure";
import { STAND } from "./rig/skeleton";
import { wobble } from "./rig/vendor/motion";

const Spec = z.object({
  id: z.literal("video_009"),
  format: z.object({ fps: z.literal(30), durationInFrames: z.literal(825), width: z.literal(1080), height: z.literal(1920) }),
  currentYear: z.number().int(),
  record: z.object({ athlete: z.string(), country: z.string(), meters: z.number(), year: z.number(), date: z.string(), place: z.string(), source: z.string() }),
  closest: z.object({ athlete: z.string(), country: z.string(), meters: z.number(), year: z.number(), place: z.string(), source: z.string() }),
  goal: z.object({ meters: z.number(), source: z.string() }),
  sourcesLine: z.array(z.string()),
}).passthrough();
const S = Spec.parse(raw);
const REC = S.record;
const CLO = S.closest;
const GOAL = S.goal.meters;
const cm = (m: number) => Math.round(m * 100);
const m2 = (m: number) => m.toFixed(2).replace(".", ",");
const overGoalCm = cm(REC.meters) - cm(GOAL); // 1
const gapCm = cm(REC.meters) - cm(CLO.meters); // 2
const years = S.currentYear - REC.year; // 33
if (overGoalCm !== 1 || gapCm !== 2 || years !== 33) throw new Error("cálculos v009 inesperados");

// estilo stick-figure
const P = { paper: "#F6F3EC", ink: "#141414", red: "#E8412C", grey: "#8A8A8A", mat: "#9DB7E8" };
const G = 1360; // suelo
const PX = 260; // px por metro (vertical y horizontal)
const BX = 600; // poste / listón
const X0 = BX - 1.05 * PX; // batida
const SC = PX / U_PER_M;
const yOf = (m: number) => G - m * PX;

// ── piezas ────────────────────────────────────────────────────────────────────────────
const Ground: React.FC = () => (
  <g>
    <line x1={0} x2={1080} y1={G} y2={G} stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
    {[1, 2].map((m) => (
      <g key={m}>
        <line x1={SAFE.x0} x2={SAFE.x0 + 26} y1={yOf(m)} y2={yOf(m)} stroke={P.grey} strokeWidth={3} />
        <text x={SAFE.x0 + 34} y={yOf(m) + 9} fontFamily={FONT.mono} fontWeight={700} fontSize={26} fill={P.grey}>{`${m} M`}</text>
      </g>
    ))}
  </g>
);

/** Portería vista de lado: poste, larguero (sección) a 2,44 m y red. */
const Goal: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <g opacity={opacity}>
    <path d={`M ${BX} ${yOf(GOAL)} L ${BX + 2.0 * PX} ${G}`} stroke={P.grey} strokeWidth={3} fill="none" />
    {Array.from({ length: 9 }, (_, i) => (
      <line key={i} x1={BX + (i * 2.0 * PX) / 9} y1={yOf(GOAL) + (i * (G - yOf(GOAL))) / 9} x2={BX + (i * 2.0 * PX) / 9} y2={G} stroke={P.grey} strokeWidth={1.5} opacity={0.6} />
    ))}
    {Array.from({ length: 6 }, (_, i) => {
      const y = yOf(GOAL) + ((i + 1) * (G - yOf(GOAL))) / 7;
      const x2 = BX + ((y - yOf(GOAL)) / (G - yOf(GOAL))) * 2.0 * PX;
      return <line key={`h${i}`} x1={BX} y1={y} x2={x2} y2={y} stroke={P.grey} strokeWidth={1.5} opacity={0.6} />;
    })}
    <rect x={BX - 10} y={yOf(GOAL)} width={20} height={GOAL * PX} fill={P.ink} />
    <rect x={BX - 14} y={yOf(GOAL) - 30} width={30} height={30} rx={6} fill={P.ink} />
  </g>
);

/** Listón de salto de altura (sección roja) a `m` metros + saltómetro. */
const Bar: React.FC<{ m: number; upright?: boolean; color?: string }> = ({ m, upright = false, color = P.red }) => (
  <g>
    {upright ? <rect x={BX - 30} y={yOf(m) - 30} width={8} height={m * PX + 30} fill={P.grey} /> : null}
    <rect x={BX - 14} y={yOf(m) - 24} width={30} height={14} rx={4} fill={color} />
  </g>
);

const Mat: React.FC = () => <rect x={BX + 0.35 * PX} y={yOf(0.6)} width={2.2 * PX} height={0.6 * PX} rx={12} fill={P.mat} opacity={0.55} />;

const Jumper: React.FC<{ t: number; bar: number; color?: string }> = ({ t, bar, color }) => {
  const h = highJump(t, bar);
  return <StickFigure pose={h.pose} rot={h.rot} mirror={h.mirror} x={X0 + h.xm * PX} y={G - h.ym * PX} scale={SC} color={color} headFill={P.paper} />;
};

const Standing: React.FC<{ x: number; t: number; raise?: number; color?: string; scale?: number }> = ({ x, t, raise = 0, color, scale = SC }) => {
  const p = { ...STAND, rootX: 0, rootY: 0, ankNx: 12, ankNy: 192, ankFx: -12, ankFy: 192, torso: 2 + wobble(t, 1) * 1.2, uaN: 8 - 150 * raise, faN: -8 - 165 * raise, hN: -8 - 165 * raise };
  return <StickFigure pose={p} x={x} y={G - (192 / U_PER_M) * PX * (scale / SC)} scale={scale} color={color} headFill={P.paper} />;
};

const T: React.FC<{ text: string; y: number; size?: number; accent?: string; delay?: number }> = ({ text, y, size = 96, accent, delay = 0 }) => (
  <Headline text={text} accent={accent} y={y} size={size} delay={delay} color={P.ink} />
);

const Tag: React.FC = () => (
  <div data-safe style={{ position: "absolute", left: SAFE.x0, top: SAFE.y0 + 8, fontFamily: FONT.mono, fontWeight: 800, fontSize: 24, color: P.red, letterSpacing: 2 }}>
    HUMANO VS. LÍMITE
  </div>
);

const Paper: React.FC<{ children: React.ReactNode; punch?: boolean }> = ({ children, punch = true }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: P.paper, scale: punch ? String(interpolate(f, [0, 6], [0.96, 1], { ...clamp, easing: outExpo })) : "1" }}>
      <Tag />
      {children}
    </AbsoluteFill>
  );
};

const Stage: React.FC<{ children: React.ReactNode; shake?: [number, number] }> = ({ children, shake = [0, 0] }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: `${shake[0]}px ${shake[1]}px` }}>
    {children}
  </svg>
);

const Label: React.FC<{ x: number; y: number; text: string; color?: string; size?: number; anchor?: "start" | "middle" | "end" }> = ({ x, y, text, color = P.ink, size = 34, anchor = "start" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT.mono} fontWeight={800} fontSize={size} fill={color}>{text}</text>
);

// ── escenas ───────────────────────────────────────────────────────────────────────────
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = f - 8;
  const land = 8 + HJ_FLIGHT;
  return (
    <Paper punch={false}>
      <T text={`${m2(REC.meters)} METROS`} accent={m2(REC.meters)} y={322} size={128} delay={-20} />
      <T text="POR ENCIMA DE UNA PORTERÍA" y={462} size={62} delay={-20} />
      <Pill text="TIEMPO REAL" x={SAFE.x0} y={G + 40} bg={P.ink} color={P.paper} size={26} pop={false} delay={-20} />
      <Stage shake={shakeOffset(f, land, 6, 8) as [number, number]}>
        <Ground />
        <Goal />
        <Mat />
        <Bar m={REC.meters} />
        <Jumper t={t} bar={REC.meters} />
      </Stage>
    </Paper>
  );
};

const GoalScene: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [4, 22], [0, 1], { ...clamp, easing: outExpo });
  return (
    <Paper>
      <T text={`UNA PORTERÍA: ${m2(GOAL)} M`} accent={`${m2(GOAL)} M`} y={322} size={96} />
      <Sub text="REGLA 1 · IFAB" y={440} size={32} color={P.grey} delay={6} />
      <Stage>
        <Ground />
        <Goal />
        <line x1={BX - 60} x2={BX - 60} y1={G} y2={G - GOAL * PX * a} stroke={P.red} strokeWidth={6} />
        <path d={`M ${BX - 74} ${G - GOAL * PX * a + 18} L ${BX - 60} ${G - GOAL * PX * a} L ${BX - 46} ${G - GOAL * PX * a + 18}`} stroke={P.red} strokeWidth={6} fill="none" />
        {a > 0.95 ? <Label x={BX - 80} y={yOf(GOAL / 2)} text={`${m2(GOAL)} M`} color={P.red} size={44} anchor="end" /> : null}
        <Standing x={BX + 0.9 * PX} t={f / 30} />
      </Stage>
    </Paper>
  );
};

const Lens: React.FC<{ cx: number; cy: number; r: number; a: number; b: number; la: string; lb: string; colorA?: string; colorB?: string; diff: string; open: number }> = ({ cx, cy, r, a, b, la, lb, colorA = P.ink, colorB = P.red, diff, open }) => {
  const K = 130 / Math.max(1, Math.round((b - a) * 100)); // la diferencia ocupa 130 px en la lupa
  const mid = (a + b) / 2;
  const ya = cy + (mid - a) * 100 * K;
  const yb = cy + (mid - b) * 100 * K;
  return (
    <g opacity={open} transform={`translate(${cx} ${cy}) scale(${0.7 + 0.3 * open}) translate(${-cx} ${-cy})`}>
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={P.ink} strokeWidth={8} />
      <line x1={cx - r + 20} x2={cx + r - 20} y1={ya} y2={ya} stroke={colorA} strokeWidth={10} />
      <line x1={cx - r + 20} x2={cx + r - 20} y1={yb} y2={yb} stroke={colorB} strokeWidth={10} />
      <Label x={cx - r + 30} y={ya + 44} text={la} color={colorA} size={30} />
      <Label x={cx - r + 30} y={yb - 18} text={lb} color={colorB} size={30} />
      <Label x={cx + r - 30} y={(ya + yb) / 2 + 14} text={diff} color={colorB} size={44} anchor="end" />
      <line x1={cx + 60} x2={cx + 60} y1={yb + 8} y2={ya - 8} stroke={colorB} strokeWidth={4} />
    </g>
  );
};

const OneCm: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [6, 20], [0, 1], { ...clamp, easing: outExpo });
  return (
    <Paper>
      <T text={`SU LISTÓN: ${overGoalCm} CM MÁS ARRIBA`} accent={`${overGoalCm} CM`} y={322} size={80} />
      <Stage>
        <Ground />
        <Goal />
        <Bar m={REC.meters} />
        <line x1={BX + 20} y1={yOf(REC.meters) - 10} x2={760} y2={760} stroke={P.ink} strokeWidth={3} opacity={open} />
        <Lens cx={760} cy={700} r={190} a={GOAL} b={REC.meters} la={`LARGUERO ${m2(GOAL)}`} lb={`LISTÓN ${m2(REC.meters)}`} diff={`+${overGoalCm} CM`} open={open} />
      </Stage>
    </Paper>
  );
};

const NoHelp: React.FC = () => {
  const f = useCurrentFrame();
  const crouch = interpolate(f, [20, 40], [0, 1], clamp);
  return (
    <Paper>
      <T text="SIN PÉRTIGA. SIN TRAMPOLÍN." y={322} size={84} />
      <Sub text="SOLO SUS PIERNAS" y={440} size={36} color={P.red} delay={10} />
      <Stage>
        <Ground />
        <Goal />
        <Bar m={REC.meters} />
        <Standing x={BX - 0.9 * PX} t={f / 30} raise={crouch * 0.9} />
      </Stage>
    </Paper>
  );
};

const JumpScene: React.FC<{ who: typeof REC | typeof CLO; bar: number; goal: boolean; stamp: string; ghost?: number }> = ({ who, bar, goal, stamp, ghost }) => {
  const f = useCurrentFrame();
  const T0 = 12;
  const t = (f - T0) / 2;
  const land = T0 + HJ_FLIGHT * 2;
  return (
    <Paper>
      <Pill text="CÁMARA LENTA ×2" x={SAFE.x1} y={SAFE.y0} anchor="right" size={26} bg={P.ink} color={P.paper} />
      <T text={who.athlete} y={322} size={92} />
      <Sub text={`${who.country} · ${who.year}`} y={436} size={36} color={P.ink} delay={4} />
      {f >= land ? <Pill text={stamp} x={540} y={500} anchor="center" size={48} bg={P.red} color={P.paper} delay={land} /> : null}
      <Stage shake={shakeOffset(f, land, 6, 6) as [number, number]}>
        <Ground />
        {goal ? <Goal /> : null}
        {ghost ? (
          <g>
            <line x1={BX - 120} x2={BX + 220} y1={yOf(ghost)} y2={yOf(ghost)} stroke={P.red} strokeWidth={4} strokeDasharray="10 10" />
            <Label x={BX + 230} y={yOf(ghost) + 10} text={`RÉCORD ${m2(ghost)}`} color={P.red} size={26} />
          </g>
        ) : null}
        <Mat />
        <Bar m={bar} upright={!goal} color={goal ? P.red : P.ink} />
        <Label x={BX - 44} y={yOf(bar) - 2} text={m2(bar)} size={30} anchor="end" />
        <Jumper t={t} bar={bar} />
      </Stage>
    </Paper>
  );
};

const YearScene: React.FC<{ title: string; accent?: string; from: number; to: number; sub?: string }> = ({ title, accent, from, to, sub }) => {
  const f = useCurrentFrame();
  const y = Math.round(interpolate(f, [6, 40], [from, to], { ...clamp, easing: outExpo }));
  return (
    <Paper>
      <T text={title} accent={accent} y={322} size={84} />
      {sub ? <Sub text={sub} y={440} size={34} color={P.grey} delay={6} /> : null}
      <div style={{ position: "absolute", left: SAFE.x0, width: SAFE.x1 - SAFE.x0, top: 560, textAlign: "center" }}>
        <span data-safe style={{ display: "inline-block", fontFamily: FONT.display, fontWeight: 900, fontSize: 240, lineHeight: 1, color: f >= 40 ? P.red : P.ink }}>{y}</span>
      </div>
      <Stage>
        <Ground />
        <Standing x={BX - 1.1 * PX} t={f / 30} />
      </Stage>
    </Paper>
  );
};

const Nobody: React.FC = () => {
  const f = useCurrentFrame();
  const xs = [220, 400, 760, 900];
  return (
    <Paper>
      <T text={`NADIE MÁS HA PASADO ${m2(GOAL)} M`} accent={`${m2(GOAL)} M`} y={322} size={76} />
      <Sub text="EN TODA LA HISTORIA" y={430} size={34} color={P.grey} delay={6} />
      <Stage>
        <Ground />
        <line x1={0} x2={1080} y1={yOf(GOAL)} y2={yOf(GOAL)} stroke={P.ink} strokeWidth={6} strokeDasharray="14 10" />
        <Label x={SAFE.x1} y={yOf(GOAL) + 40} text={`${m2(GOAL)} M`} anchor="end" size={30} />
        {xs.map((x, i) => {
          const tt = 14 + ((f * 0.5 + i * 7) % 6) - 3;
          const h = highJump(tt, GOAL - 0.55 - i * 0.05);
          return <StickFigure key={i} pose={h.pose} rot={h.rot} mirror={h.mirror} x={x} y={G - h.ym * PX} scale={SC * 0.8} color={P.grey} headFill={P.paper} />;
        })}
        {(() => {
          const h = highJump(14, REC.meters);
          return <StickFigure pose={h.pose} rot={h.rot} mirror={h.mirror} x={580} y={G - (h.ym + 0.08) * PX} scale={SC * 0.8} color={P.red} headFill={P.paper} />;
        })()}
      </Stage>
    </Paper>
  );
};

const Mystery: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.max(0, Math.sin(f * 0.32));
  return (
    <Paper>
      <T text="EL QUE MÁS SE ACERCÓ…" y={322} size={92} />
      <Stage>
        <Ground />
        <Bar m={REC.meters} upright />
        <Standing x={BX - 1.0 * PX} t={f / 30} color="#C9C4B8" />
        <text x={BX - 1.0 * PX} y={yOf(1.1)} textAnchor="middle" fontFamily={FONT.display} fontWeight={900} fontSize={300} fill={P.red} transform={`translate(${BX - PX} ${yOf(1.3)}) scale(${pulse}) translate(${-(BX - PX)} ${-yOf(1.3)})`}>?</text>
      </Stage>
    </Paper>
  );
};

const TwoCm: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [6, 20], [0, 1], { ...clamp, easing: outExpo });
  return (
    <Paper>
      <T text={`${gapCm} CM EN ${years} AÑOS`} accent={`${gapCm} CM`} y={322} size={110} />
      <Stage>
        <Ground />
        <Bar m={REC.meters} upright />
        <Bar m={CLO.meters} color={P.ink} />
        <Lens cx={720} cy={760} r={210} a={CLO.meters} b={REC.meters} la={`${CLO.athlete.split(" ")[1]} ${m2(CLO.meters)}`} lb={`SOTOMAYOR ${m2(REC.meters)}`} diff={`${gapCm} CM`} open={open} />
      </Stage>
    </Paper>
  );
};

const Question: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Paper>
      <T text="¿LO VERÁS BATIDO?" y={322} size={110} />
      <Sub text="COMENTA SÍ O NO" y={460} size={48} color={P.red} delay={4} />
      <Stage>
        <Ground />
        <Goal />
        <Mat />
        <Bar m={REC.meters} />
        <Jumper t={HJ_FLIGHT + 30} bar={REC.meters} />
        <Standing x={BX - 1.1 * PX} t={f / 30} raise={0.2 + 0.2 * Math.max(0, Math.sin(f * 0.25))} />
      </Stage>
    </Paper>
  );
};

const Sources: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: P.paper, opacity: interpolate(f, [34, 46], [1, 0], clamp) }}>
      <Tag />
      <Sub text="FUENTES" y={360} color={P.red} size={40} />
      {S.sourcesLine.map((t, k) => (
        <Headline key={t} text={t} y={440 + k * 96} size={64} delay={2 + k * 3} color={k === 2 ? P.grey : P.ink} />
      ))}
      {[REC.source, CLO.source, S.goal.source].map((t, k) => (
        <Sub key={t} text={t} y={800 + k * 56} size={22} delay={8 + k * 2} color={P.grey} />
      ))}
    </AbsoluteFill>
  );
};

const LoopBridge: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [0, 13], [0, 1], clamp) }}>
      <Freeze frame={0}>
        <Hook />
      </Freeze>
    </AbsoluteFill>
  );
};

export const Video009: React.FC<{ probe?: boolean; audio?: boolean }> = ({ probe = false, audio = true }) => (
  <AbsoluteFill style={{ backgroundColor: P.paper }}>
    <Sequence name="E1 Hook" from={0} durationInFrames={60}><Hook /></Sequence>
    <Sequence name="E2 Portería" from={60} durationInFrames={60}><GoalScene /></Sequence>
    <Sequence name="E3 1 cm" from={120} durationInFrames={60}><OneCm /></Sequence>
    <Sequence name="E4 Sin pértiga" from={180} durationInFrames={60}><NoHelp /></Sequence>
    <Sequence name="E5 Sotomayor" from={240} durationInFrames={75}><JumpScene who={REC} bar={REC.meters} goal stamp={`${m2(REC.meters)} M`} /></Sequence>
    <Sequence name="E6 Salamanca" from={315} durationInFrames={60}><YearScene title={`${REC.place}, ${REC.date}`} accent={REC.place} from={REC.year} to={REC.year} sub="EN ESPAÑA" /></Sequence>
    <Sequence name="E7 Nadie" from={375} durationInFrames={60}><Nobody /></Sequence>
    <Sequence name="E8 33 años" from={435} durationInFrames={60}><YearScene title={`${years} AÑOS SIN SUPERARSE`} accent={`${years} AÑOS`} from={REC.year} to={S.currentYear} /></Sequence>
    <Sequence name="E9 Suspense" from={495} durationInFrames={60}><Mystery /></Sequence>
    <Sequence name="E10 Barshim" from={555} durationInFrames={90}><JumpScene who={CLO} bar={CLO.meters} goal={false} stamp={`${m2(CLO.meters)} M · −${gapCm} CM`} ghost={REC.meters} /></Sequence>
    <Sequence name="E11 2 cm" from={645} durationInFrames={60}><TwoCm /></Sequence>
    <Sequence name="E12 Pregunta" from={705} durationInFrames={60}><Question /></Sequence>
    <Sequence name="E13 Fuentes" from={765} durationInFrames={60}><Sources /></Sequence>
    <Sequence name="Bucle" from={811} durationInFrames={14}><LoopBridge /></Sequence>
    {audio ? <Audio src={staticFile("audio/video_009_mix.wav")} /> : null}
    {probe ? <SafeZoneProbe /> : null}
  </AbsoluteFill>
);
