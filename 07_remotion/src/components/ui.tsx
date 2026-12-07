import React, { useEffect } from "react";
import { continueRender, delayRender, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, SAFE } from "../system/theme";
import { meterToX, PX_PER_M, records, SPEC, type RecordRow } from "../data/video007";
import { Ball, Shuttle } from "../rig/AthleteRig";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
export const outBack = Easing.bezier(0.34, 1.56, 0.64, 1);

/** Tamaño de letra que cabe en el ancho (estimación conservadora; la sonda de zona segura lo verifica). */
export const fit = (text: string, maxW: number, maxSize: number, k = 0.64) =>
  Math.min(maxSize, Math.floor(maxW / Math.max(1, text.length * k)));

// ── Texto ─────────────────────────────────────────────────────────────────────────────
export const Headline: React.FC<{
  text: string;
  accent?: string; // trozo del texto en color de acento
  y: number;
  size?: number;
  delay?: number;
  color?: string;
  align?: "left" | "center";
}> = ({ text, accent, y, size = 96, delay = 0, color = C.text, align = "left" }) => {
  const f = useCurrentFrame() - delay;
  const fs = fit(text, SAFE.x1 - SAFE.x0, size);
  const parts = accent && text.includes(accent) ? text.split(accent) : [text];
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.x0,
        width: SAFE.x1 - SAFE.x0,
        top: y,
        textAlign: align,
        fontFamily: FONT.display,
        fontWeight: 900,
        fontSize: fs,
        lineHeight: 1,
        letterSpacing: -fs * 0.02,
        color,
        whiteSpace: "nowrap",
        opacity: interpolate(f, [0, 3], [0, 1], clamp),
        translate: `0px ${interpolate(f, [0, 8], [40, 0], { ...clamp, easing: outExpo })}px`,
      }}
    >
      <span data-safe style={{ display: "inline-block" }}>
        {parts.length > 1 ? (
          <>
            {parts[0]}
            <span style={{ color: C.accent }}>{accent}</span>
            {parts[1]}
          </>
        ) : (
          text
        )}
      </span>
    </div>
  );
};

export const Sub: React.FC<{ text: string; y: number; size?: number; delay?: number; color?: string; align?: "left" | "center" }> = ({
  text,
  y,
  size = 34,
  delay = 0,
  color = C.muted,
  align = "left",
}) => {
  const f = useCurrentFrame() - delay;
  const fs = fit(text, SAFE.x1 - SAFE.x0, size, 0.62);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.x0,
        width: SAFE.x1 - SAFE.x0,
        top: y,
        textAlign: align,
        fontFamily: FONT.mono,
        fontWeight: 700,
        fontSize: fs,
        color,
        whiteSpace: "nowrap",
        opacity: interpolate(f, [0, 4], [0, 1], clamp),
        translate: `0px ${interpolate(f, [0, 8], [18, 0], { ...clamp, easing: outExpo })}px`,
      }}
    >
      <span data-safe style={{ display: "inline-block" }}>{text}</span>
    </div>
  );
};

export const Pill: React.FC<{
  text: string;
  x: number;
  y: number;
  color?: string;
  bg?: string;
  size?: number;
  anchor?: "left" | "right" | "center";
  delay?: number;
  pop?: boolean;
}> = ({ text, x, y, color = C.bg, bg = C.accent, size = 28, anchor = "left", delay = 0, pop = true }) => {
  const f = useCurrentFrame() - delay;
  const s = pop ? interpolate(f, [0, 7], [0.6, 1], { ...clamp, easing: outExpo }) : 1;
  const tx = anchor === "left" ? "0%" : anchor === "right" ? "-100%" : "-50%";
  return (
    <div
      data-safe
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: `${tx} 0%`,
        scale: String(s),
        transformOrigin: anchor === "right" ? "right center" : anchor === "center" ? "center" : "left center",
        opacity: interpolate(f, [0, 2], [0, 1], clamp),
        padding: `${size * 0.28}px ${size * 0.5}px`,
        borderRadius: size * 0.3,
        background: bg,
        color,
        fontFamily: FONT.mono,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.1,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

export const SeriesTag: React.FC = () => (
  <div
    data-safe
    style={{
      position: "absolute",
      left: SAFE.x0,
      top: SAFE.y0 + 8,
      fontFamily: FONT.mono,
      fontWeight: 800,
      fontSize: 24,
      color: C.accent,
      letterSpacing: 2,
      display: "flex",
      alignItems: "center",
      gap: 10,
    }}
  >
    <span style={{ width: 14, height: 14, background: C.accent, borderRadius: 3, display: "inline-block" }} />
    {SPEC.series}
  </div>
);

export const SlowMoTag: React.FC<{ from?: number }> = ({ from = 0 }) => (
  <Pill text={`CÁMARA LENTA ×${SPEC.slowMotionFactor}`} x={SAFE.x1} y={SAFE.y0} anchor="right" size={26} bg={C.text} color={C.bg} delay={from} />
);

// ── Regla de metros: escala FIJA 21 px/m entre x=120 y x=960 ──────────────────────────
export const Ruler: React.FC<{ y: number; opacity?: number; reveal?: number }> = ({ y, opacity = 1, reveal = 1 }) => {
  const max = SPEC.ruler.maxMeters;
  const ticks = Array.from({ length: max + 1 }, (_, m) => m);
  return (
    <g opacity={opacity}>
      <line x1={meterToX(0)} x2={meterToX(max * reveal)} y1={y} y2={y} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
      {ticks
        .filter((m) => m <= max * reveal)
        .map((m) => {
          const major = m % SPEC.ruler.tickEvery === 0;
          return (
            <g key={m}>
              <line x1={meterToX(m)} x2={meterToX(m)} y1={y} y2={y + (major ? 22 : 10)} stroke={major ? C.text : C.muted} strokeWidth={major ? 3 : 2} />
              {major ? (
                <text x={meterToX(m)} y={y + 54} fill={C.muted} fontFamily={FONT.mono} fontWeight={700} fontSize={26} textAnchor="middle">
                  {m}
                </text>
              ) : null}
            </g>
          );
        })}
      <text x={meterToX(max) + 2} y={y - 14} fill={C.muted} fontFamily={FONT.mono} fontWeight={700} fontSize={22} textAnchor="end">
        M
      </text>
    </g>
  );
};

export const ProjectileIcon: React.FC<{ sport: string; x: number; y: number; scale?: number; angle?: number }> = ({ sport, x, y, scale = 1.6, angle = 0 }) =>
  sport === "badminton" ? <Shuttle x={x} y={y} scale={scale * 0.8} angle={angle} /> : <Ball sport={sport} x={x} y={y} scale={scale} />;

/** Proyectil volando sobre la regla: estela + desenfoque proporcionales a la velocidad (m/s). */
export const FlyingProjectile: React.FC<{ r: RecordRow; meters: number; y: number; vx: number }> = ({ r, meters, y, vx }) => {
  const x = meterToX(meters);
  const speedK = r.ms / 157; // 1 = bádminton
  const trail = Math.min(x - meterToX(0), (60 + 420 * speedK) * Math.min(1, vx));
  const blur = (2 + 10 * speedK) * Math.min(1, vx);
  const id = `mb-${r.sport}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" stopColor={C.accent} stopOpacity={0} />
          <stop offset="1" stopColor={C.accent} stopOpacity={0.85} />
        </linearGradient>
        <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={`${blur} 0`} />
        </filter>
      </defs>
      {trail > 2 ? <path d={`M ${x - trail} ${y} L ${x} ${y - 7} L ${x} ${y + 7} Z`} fill={`url(#${id}-g)`} /> : null}
      <g filter={vx > 0.05 ? `url(#${id})` : undefined}>
        <ProjectileIcon sport={r.sport} x={x} y={y} />
      </g>
    </g>
  );
};

/** Marca clavada en la regla con su etiqueta "10 M". */
export const Marker: React.FC<{ r: RecordRow; rulerY: number; labelY: number; delay?: number; color?: string; dim?: boolean; icon?: boolean }> = ({
  r,
  rulerY,
  labelY,
  delay = 0,
  color = C.accent,
  dim = false,
  icon = true,
}) => {
  const f = useCurrentFrame() - delay;
  if (f < 0) return null;
  const x = meterToX(r.meters);
  const s = interpolate(f, [0, 8], [1.6, 1], { ...clamp, easing: outBack });
  const label = `${r.metersShown} M`;
  return (
    <g opacity={dim ? 0.3 : interpolate(f, [0, 2], [0, 1], clamp)}>
      <line x1={x} x2={x} y1={labelY + 22} y2={rulerY + 6} stroke={color} strokeWidth={4} strokeDasharray="2 8" strokeLinecap="round" />
      <circle cx={x} cy={rulerY} r={9} fill={color} />
      {icon ? <ProjectileIcon sport={r.sport} x={x} y={rulerY - 30} scale={1.3} /> : null}
      <g transform={`translate(${x} ${labelY}) scale(${s})`}>
        <rect x={-64} y={-30} width={128} height={56} rx={14} fill={color} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={34} fill={C.bg}>
          {label}
        </text>
      </g>
    </g>
  );
};

/** Anillo de reloj de reacción: 0 → 0,23 s. */
export const ClockRing: React.FC<{ cx: number; cy: number; r: number; progress: number; label?: boolean; color?: string }> = ({
  cx,
  cy,
  r,
  progress,
  label = true,
  color = C.you,
}) => {
  const p = Math.max(0, Math.min(1, progress));
  const circ = 2 * Math.PI * r;
  const secs = (SPEC.reaction.seconds * p).toFixed(2).replace(".", ",");
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.line} strokeWidth={r * 0.16} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={r * 0.16}
        strokeDasharray={`${circ * p} ${circ}`}
        transform={`rotate(-90 ${cx} ${cy})`}
        strokeLinecap="round"
      />
      {label ? (
        <text x={cx} y={cy + r * 0.17} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={r * 0.5} fill={C.text}>
          {secs}
        </text>
      ) : null}
      {label ? (
        <text x={cx} y={cy + r * 0.52} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={r * 0.24} fill={C.muted}>
          S
        </text>
      ) : null}
    </g>
  );
};

// ── Chips del ranking (5 huecos) ────────────────────────────────────────────────────────
export const RankChips: React.FC<{ y: number; filled: number[]; justFilled?: number | null; fillFrame?: number; appear?: number; pulse?: number | null }> = ({
  y,
  filled,
  justFilled = null,
  fillFrame = 0,
  appear = -100,
  pulse = null,
}) => {
  const frame = useCurrentFrame();
  const w = 156;
  const gap = (SAFE.x1 - SAFE.x0 - 5 * w) / 4;
  const order = [...records].sort((a, b) => b.rank - a.rank); // #5 … #1
  return (
    <>
      {order.map((r, i) => {
        const isFilled = filled.includes(r.rank) || (justFilled === r.rank && frame >= fillFrame);
        const fi = frame - fillFrame;
        const pop = justFilled === r.rank && frame >= fillFrame ? interpolate(fi, [0, 8], [0.8, 1], { ...clamp, easing: outExpo }) : 1;
        const a = interpolate(frame - appear - i * 3, [0, 6], [0, 1], clamp);
        const pul = 1;
        const glowP = pulse === r.rank ? Math.max(0, Math.sin(frame * 0.42)) : 0;
        return (
          <div
            data-safe
            key={r.rank}
            style={{
              position: "absolute",
              left: SAFE.x0 + i * (w + gap),
              top: y,
              width: w,
              height: 118,
              borderRadius: 18,
              border: `3px ${isFilled ? "solid" : "dashed"} ${isFilled ? (r.rank === 1 ? C.accent : C.text) : glowP > 0 ? C.accent : C.line}`,
              boxShadow: glowP > 0 ? `0 0 ${10 + 30 * glowP}px ${C.accent}` : undefined,
              background: isFilled ? (r.rank === 1 ? C.accent : C.bg2) : "transparent",
              opacity: a,
              scale: String(pop * pul),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT.mono,
              fontWeight: 800,
              color: isFilled && r.rank === 1 ? C.bg : C.text,
            }}
          >
            <div style={{ fontSize: 24, color: isFilled ? (r.rank === 1 ? C.bg : C.muted) : C.muted }}>#{r.rank}</div>
            <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 44, lineHeight: 1.05 }}>{isFilled ? `${r.metersShown} M` : "?"}</div>
          </div>
        );
      })}
    </>
  );
};

/** Sacudida determinista. */
export const shakeOffset = (frame: number, start: number, dur: number, amp: number) => {
  const t = frame - start;
  if (t < 0 || t > dur) return [0, 0];
  const k = amp * (1 - t / dur);
  return [Math.sin(t * 12.9898) * k, Math.cos(t * 78.233) * k];
};

/** Sonda: avisa (console.error) si algún texto marcado con data-safe sale de la zona segura. */
export const SafeZoneProbe: React.FC = () => {
  const frame = useCurrentFrame();
  useEffect(() => {
    const handle = delayRender("safe-zone-probe");
    let done = false;
    document.fonts.ready.then(() => {
      if (done) return;
      done = true;
      const bad: string[] = [];
      document.querySelectorAll<HTMLElement>("[data-safe]").forEach((el) => {
        const b = el.getBoundingClientRect();
        const op = Number(getComputedStyle(el).opacity);
        if (op < 0.05 || b.width === 0) return;
        const tol = 1;
        if (b.left < SAFE.x0 - tol || b.right > SAFE.x1 + tol || b.top < SAFE.y0 - tol || b.bottom > SAFE.y1 + tol) {
          bad.push(`"${(el.textContent ?? "").slice(0, 40)}" [${Math.round(b.left)},${Math.round(b.top)},${Math.round(b.right)},${Math.round(b.bottom)}]`);
        }
      });
      if (bad.length) console.error(`SAFEZONE frame ${frame}: ${bad.join(" | ")}`);
      continueRender(handle);
    });
    return () => {
      if (!done) continueRender(handle);
      done = true;
    };
  }, [frame]);
  return null;
};

export { PX_PER_M };
