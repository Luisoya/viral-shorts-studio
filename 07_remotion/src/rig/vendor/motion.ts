// Copiado de github.com/JDhruv14/line-art-animation (lib/motion.ts), licencia MIT. Solo funciones puras.
// motion.ts — the small physics that make things feel alive without looking procedural.

export const clamp = (x: number, a: number, b: number): number => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (e0: number, e1: number, x: number): number => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
export const ease = (t: number): number => smooth(0, 1, t);
export const minJerk = (s: number): number => s * s * s * (10 - 15 * s + 6 * s * s);

/** Seeded random for static drawing, so a scene looks the same on every load. */
export function seeded(seed = 11): (a?: number, b?: number) => number {
  let s = seed;
  return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + ((s - 1) / 2147483646) * (b - a); };
}

/** Layered sines: organic drift for idle motion that doesn't read as a loop. */
export const wobble = (t: number, k = 1): number => Math.sin(t * 1.3 * k) * 0.6 + Math.sin(t * 2.7 * k + 1.7) * 0.3 + Math.sin(t * 5.1 * k + 4.1) * 0.1;


