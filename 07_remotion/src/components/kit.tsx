import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {theme} from '../system/theme';

const C = theme.color;

// ---------- utilidades ----------
export const useEnter = (delay = 0, animate = true) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!animate) return {scale: 1, opacity: 1};
  const s = spring({frame: frame - delay, fps, config: theme.spring.text});
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {scale: 0.85 + 0.15 * s, opacity};
};

const Center: React.FC<{y: number; children: React.ReactNode; style?: React.CSSProperties}> = ({y, children, style}) => (
  <div style={{position: 'absolute', left: theme.safe.x0, width: theme.safe.x1 - theme.safe.x0, top: y, transform: 'translateY(-50%)', textAlign: 'center', ...style}}>
    {children}
  </div>
);

// ---------- texto ----------
export const Headline: React.FC<{lines: readonly string[]; y: number; size?: number; color?: string; delay?: number; animate?: boolean; accentLine?: number}> = ({
  lines, y, size = 72, color = C.text, delay = 0, animate = true, accentLine,
}) => {
  const {scale, opacity} = useEnter(delay, animate);
  return (
    <Center y={y}>
      <div style={{transform: `scale(${scale})`, opacity, fontFamily: theme.font.head, fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: '-0.01em', textTransform: 'uppercase', textShadow: theme.shadow}}>
        {lines.map((l, i) => (
          <div key={i} style={{color: i === accentLine ? C.accent : color}}>{l}</div>
        ))}
      </div>
    </Center>
  );
};

export const BigNumber: React.FC<{text: string; y: number; size?: number; color?: string; delay?: number; animate?: boolean; pulse?: number}> = ({
  text, y, size = 140, color = C.accent, delay = 0, animate = true, pulse = 1,
}) => {
  const {scale, opacity} = useEnter(delay, animate);
  return (
    <Center y={y}>
      <div style={{transform: `scale(${scale * pulse})`, opacity, fontFamily: theme.font.head, fontWeight: 900, fontSize: size, lineHeight: 1, color, fontVariantNumeric: 'tabular-nums', textShadow: theme.shadow}}>
        {text}
      </div>
    </Center>
  );
};

export const Note: React.FC<{text: string; y: number; delay?: number; size?: number; color?: string; animate?: boolean}> = ({text, y, delay = 0, size = 38, color = C.muted, animate = true}) => {
  const {opacity} = useEnter(delay, animate);
  return (
    <Center y={y}>
      <div style={{opacity, fontFamily: theme.font.mono, fontWeight: 700, fontSize: size, color}}>{text}</div>
    </Center>
  );
};

// ---------- consola de cinta ----------
export const TreadmillConsole: React.FC<{value: string; y?: number; plusFlash?: number; beltFrame: number; tag?: string; glow?: number}> = ({
  value, y = 960, plusFlash = 0, beltFrame, tag, glow = 1,
}) => {
  const W = 760;
  const left = (theme.w - W) / 2;
  const top = y - 230;
  const stripe = 48;
  const offset = (beltFrame * 9) % stripe;
  return (
    <div style={{position: 'absolute', left, top, width: W}}>
      {/* carcasa */}
      <div style={{height: 380, borderRadius: 40, background: 'linear-gradient(180deg,#1C2129 0%,#11151B 100%)', border: '3px solid #2A313B', boxShadow: '0 24px 60px rgba(0,0,0,0.55)', position: 'relative'}}>
        {/* visor */}
        <div style={{position: 'absolute', left: 60, right: 60, top: 40, height: 210, borderRadius: 20, background: '#070809', border: '3px solid #22272F', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
          {/* segmentos apagados de fondo */}
          <div style={{position: 'absolute', fontFamily: theme.font.led, fontSize: 150, color: '#1E0A0A', letterSpacing: 6}}>88.8</div>
          <div style={{position: 'relative', fontFamily: theme.font.led, fontSize: 150, color: C.accent, letterSpacing: 6, textShadow: `0 0 ${18 * glow}px ${C.accent}, 0 0 ${42 * glow}px rgba(255,59,59,0.45)`}}>
            {value.replace(',', '.')}
          </div>
          <div style={{position: 'absolute', right: 22, bottom: 16, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 30, color: C.accent, opacity: 0.85}}>km/h</div>
          {tag ? <div style={{position: 'absolute', left: 22, top: 14, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 26, color: C.muted}}>{tag}</div> : null}
        </div>
        {/* botones */}
        {[['−', 230, 0], ['+', 530, plusFlash]].map(([label, cx, flash]) => (
          <div key={label as string} style={{position: 'absolute', left: (cx as number) - 45, top: 280, width: 90, height: 70, borderRadius: 18, background: (flash as number) > 0 ? '#3A1A1A' : '#252B34', border: `3px solid ${(flash as number) > 0 ? C.accent : '#39414D'}`, color: (flash as number) > 0 ? C.accent : C.muted, fontFamily: theme.font.head, fontWeight: 900, fontSize: 56, lineHeight: '64px', textAlign: 'center', transform: `scale(${1 - 0.08 * (flash as number)})`}}>
            {label}
          </div>
        ))}
      </div>
      {/* cinta en movimiento */}
      <div style={{marginTop: 26, marginLeft: -20, width: W + 40, height: 70, borderRadius: 14, background: '#14181E', border: '3px solid #2A313B', overflow: 'hidden', position: 'relative'}}>
        <div style={{position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(90deg, #262C35 0 6px, transparent 6px ${stripe}px)`, backgroundPositionX: -offset}} />
      </div>
    </div>
  );
};

// ---------- barra de distancia (0 → 42,195 km) ----------
export const DistanceBar: React.FC<{fraction: number; y: number; pulseEmpty?: number; labelEnd: string; marker?: string}> = ({fraction, y, pulseEmpty = 0, labelEnd, marker}) => {
  const W = 840;
  const H = 44;
  const left = (theme.w - W) / 2;
  const fillW = Math.max(2, W * fraction);
  return (
    <div style={{position: 'absolute', left, top: y - H / 2, width: W, height: H}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `3px solid ${pulseEmpty > 0 ? `rgba(245,247,250,${0.25 + 0.5 * pulseEmpty})` : C.slot}`, background: '#101318'}} />
      <div style={{position: 'absolute', left: 0, top: 0, height: H, width: fillW, borderRadius: 12, background: C.accent, boxShadow: `0 0 20px rgba(255,59,59,0.5)`}} />
      <div style={{position: 'absolute', left: 0, top: H + 14, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 28, color: C.muted}}>0</div>
      <div style={{position: 'absolute', right: 0, top: H + 14, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 28, color: C.muted}}>{labelEnd}</div>
      {marker ? (
        <div style={{position: 'absolute', left: Math.min(Math.max(fillW, 60), W - 60), top: -54, transform: 'translateX(-50%)', fontFamily: theme.font.mono, fontWeight: 700, fontSize: 30, color: C.text}}>
          {marker}▾
        </div>
      ) : null}
    </div>
  );
};

// ---------- pista (vuelta) ----------
export const TrackLap: React.FC<{progress: number; y: number}> = ({progress, y}) => {
  const W = 640, H = 340, r = H / 2, L = W - H; // estadio: dos rectas + dos semicírculos
  const per = 2 * L + 2 * Math.PI * r;
  const point = (p: number) => {
    let d = ((p % 1) + 1) % 1 * per;
    // salida: mitad de la recta inferior, sentido antihorario
    const x0 = W / 2, yb = H;
    if (d < L / 2) return [x0 + d, yb];
    d -= L / 2;
    if (d < Math.PI * r) { const a = Math.PI / 2 - d / r; return [W - r + r * Math.cos(a), r + r * Math.sin(a)]; }
    d -= Math.PI * r;
    if (d < L) return [W - r - d, 0];
    d -= L;
    if (d < Math.PI * r) { const a = -Math.PI / 2 - d / r; return [r + r * Math.cos(a), r + r * Math.sin(a)]; }
    d -= Math.PI * r;
    return [r + d, yb];
  };
  const trail = Array.from({length: 24}, (_, i) => point(progress - i * 0.012));
  const [px, py] = point(progress);
  return (
    <svg width={W + 60} height={H + 60} style={{position: 'absolute', left: (theme.w - W - 60) / 2, top: y - (H + 60) / 2}} viewBox={`-30 -30 ${W + 60} ${H + 60}`}>
      <rect x={0} y={0} width={W} height={H} rx={r} fill="none" stroke={C.slot} strokeWidth={34} />
      <rect x={0} y={0} width={W} height={H} rx={r} fill="none" stroke="#0B0D10" strokeWidth={3} />
      <line x1={W / 2} y1={H - 22} x2={W / 2} y2={H + 22} stroke={C.text} strokeWidth={5} />
      {progress > 0.01 && trail.map(([x, yy], i) => (
        <circle key={i} cx={x} cy={yy} r={14 - i * 0.5} fill={C.accent} opacity={(1 - i / 24) * 0.6} />
      ))}
      <circle cx={px} cy={py} r={18} fill={C.accent} style={{filter: 'drop-shadow(0 0 12px #FF3B3B)'}} />
    </svg>
  );
};

// ---------- muro 2:00:00 que se rompe ----------
export const WallBreak: React.FC<{label: string; y: number; breakAt: number; frame: number}> = ({label, y, breakAt, frame}) => {
  const W = 760, H = 220, n = 6;
  const left = (theme.w - W) / 2;
  const t = Math.max(0, frame - breakAt);
  const broken = frame >= breakAt;
  const dirs = [[-1.2, -1.6, -30], [-0.6, -2.2, 18], [-0.1, -1.2, -12], [0.4, -2.0, 25], [0.9, -1.4, -20], [1.4, -1.9, 35]];
  return (
    <div style={{position: 'absolute', left, top: y - H / 2, width: W, height: H}}>
      {Array.from({length: n}, (_, i) => {
        const [vx, vy, rot] = dirs[i];
        const dx = broken ? vx * t * 26 : 0;
        const dy = broken ? vy * t * 22 + 1.6 * t * t : 0;
        const r = broken ? rot * Math.min(1, t / 10) * 2 : 0;
        const op = broken ? interpolate(t, [0, 20], [1, 0], {extrapolateRight: 'clamp'}) : 1;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - ((i + 1) / n) * 100}% 0 ${(i / n) * 100}%)`, transform: `translate(${dx}px, ${dy}px) rotate(${r}deg)`, opacity: op}}>
            <div style={{width: W, height: H, borderRadius: 24, border: `4px solid ${C.slot}`, background: '#14181E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: theme.font.head, fontWeight: 900, fontSize: 150, color: C.slot, fontVariantNumeric: 'tabular-nums'}}>
              {label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- mosaico de 422 tramos ----------
export const Mosaic: React.FC<{count: number; total: number; y0: number; y1: number}> = ({count, total, y0, y1}) => {
  const cols = 14;
  const rows = Math.ceil(total / cols);
  const W = 800;
  const cw = W / cols, ch = (y1 - y0) / rows;
  return (
    <div style={{position: 'absolute', left: (theme.w - W) / 2, top: y0, width: W, height: y1 - y0}}>
      {Array.from({length: total}, (_, i) => {
        const on = i < count;
        return (
          <div key={i} style={{position: 'absolute', left: (i % cols) * cw + 3, top: Math.floor(i / cols) * ch + 3, width: cw - 6, height: ch - 6, borderRadius: 4, background: on ? C.accent : '#161A20', opacity: on ? 0.9 : 1}} />
        );
      })}
    </div>
  );
};

// ---------- escalera ----------
export const Ladder: React.FC<{labels: readonly string[]; frame: number; y0: number}> = ({labels, frame, y0}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {labels.map((l, i) => {
        const idx = labels.length - 1 - i; // 42 KM arriba, 100 M abajo
        const delay = i * 3;
        const s = spring({frame: frame - delay, fps, config: theme.spring.text});
        const q = spring({frame: frame - delay - 6, fps, config: {damping: 10, stiffness: 200}});
        const w = 360 + i * 70;
        return (
          <div key={l} style={{position: 'absolute', left: (theme.w - w) / 2, top: y0 + idx * 112, width: w, height: 88, borderRadius: 16, background: '#151A21', border: `3px solid ${C.slot}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', boxSizing: 'border-box', opacity: s, transform: `translateY(${(1 - s) * 40}px)`}}>
            <span style={{fontFamily: theme.font.head, fontWeight: 900, fontSize: 48, color: C.text}}>{l}</span>
            <span style={{fontFamily: theme.font.head, fontWeight: 900, fontSize: 56, color: C.accent, transform: `scale(${q})`, display: 'inline-block'}}>?</span>
          </div>
        );
      })}
    </>
  );
};

// ---------- sacudida ----------
export const Shake: React.FC<{from: number; to: number; amp?: number; children: React.ReactNode}> = ({from, to, amp = 10, children}) => {
  const frame = useCurrentFrame();
  let dx = 0, dy = 0;
  if (frame >= from && frame < to) {
    const k = 1 - (frame - from) / (to - from);
    dx = Math.sin(frame * 12.9898) * amp * k;
    dy = Math.cos(frame * 78.233) * amp * k;
  }
  return <div style={{position: 'absolute', inset: 0, transform: `translate(${dx}px, ${dy}px)`}}>{children}</div>;
};

export const ease = {
  out: Easing.out(Easing.cubic),
  inOut: Easing.inOut(Easing.cubic),
};

// ---------- cronómetro + calle de 100 m (hook B) ----------
export const Stopwatch: React.FC<{value: string; unit: string; y: number; progress: number; flash?: number; laneLabels: [string, string]}> = ({
  value, unit, y, progress, flash = 0, laneLabels,
}) => {
  const W = 640, Hp = 260;
  const laneW = 840;
  return (
    <>
      <div style={{position: 'absolute', left: (theme.w - W) / 2, top: y - Hp / 2 - 120, width: W, height: Hp, borderRadius: 36, background: 'linear-gradient(180deg,#1C2129 0%,#11151B 100%)', border: `3px solid ${flash > 0 ? C.accent : '#2A313B'}`, boxShadow: '0 24px 60px rgba(0,0,0,0.55)'}}>
        <div style={{position: 'absolute', left: W / 2 - 40, top: -34, width: 80, height: 34, borderRadius: '12px 12px 0 0', background: flash > 0 ? C.accent : '#2A313B'}} />
        <div style={{position: 'absolute', left: 40, right: 40, top: 30, bottom: 30, borderRadius: 18, background: '#070809', border: '3px solid #22272F', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', fontFamily: theme.font.led, fontSize: 140, color: '#1E0A0A', letterSpacing: 6}}>88.8</div>
          <div style={{position: 'relative', fontFamily: theme.font.led, fontSize: 140, color: C.accent, letterSpacing: 6, textShadow: `0 0 ${18 + 10 * flash}px ${C.accent}, 0 0 42px rgba(255,59,59,0.45)`}}>{value.replace(',', '.')}</div>
          <div style={{position: 'absolute', right: 20, bottom: 12, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 34, color: C.accent}}>{unit}</div>
        </div>
      </div>
      {/* calle de 100 m */}
      <div style={{position: 'absolute', left: (theme.w - laneW) / 2, top: y + 150, width: laneW, height: 90, borderRadius: 10, background: '#1A1F26', borderTop: `3px solid ${C.slot}`, borderBottom: `3px solid ${C.slot}`}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, background: C.text}} />
        <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 12, backgroundImage: `repeating-linear-gradient(0deg, ${C.text} 0 12px, #0B0D10 12px 24px)`}} />
        <div style={{position: 'absolute', left: 6 + progress * (laneW - 50), top: 45 - 18, width: 36, height: 36, borderRadius: 18, background: C.accent, boxShadow: '0 0 14px #FF3B3B'}} />
        <div style={{position: 'absolute', left: 0, top: 104, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 30, color: C.muted}}>{laneLabels[0]}</div>
        <div style={{position: 'absolute', right: 0, top: 104, fontFamily: theme.font.mono, fontWeight: 700, fontSize: 30, color: C.muted}}>{laneLabels[1]}</div>
      </div>
    </>
  );
};
