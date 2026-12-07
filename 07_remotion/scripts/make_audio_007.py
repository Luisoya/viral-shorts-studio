"""Audio propio de video_007 (sin música con licencia): todo sintetizado aquí.

Tic de reloj, silbido por proyectil con tono proporcional a la velocidad, "clavado",
6 frames de silencio antes del #1, impacto + subgrave en el #1, y una base rítmica propia.
Normaliza a -14 LUFS (±1) con pico real <= -1 dBTP (se mide con ffmpeg ebur128).

Uso: python3 scripts/make_audio_007.py
"""
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, resample_poly, sosfilt

ROOT = Path(__file__).resolve().parents[1]
SPEC = json.loads((ROOT / "specs/video_007.json").read_text())
OUT = ROOT / "public/audio/video_007_mix.wav"
SR = 48000
FPS = SPEC["format"]["fps"]
N = int(SPEC["format"]["durationInFrames"] / FPS * SR)
rng = np.random.default_rng(7)
mix = np.zeros((N, 2))


def fr(f):
    return int(round(f / FPS * SR))


def add(sig, frame, gain=1.0, pan=0.0):
    i = fr(frame)
    sig = np.asarray(sig) * gain
    j = min(N, i + len(sig))
    if j <= i:
        return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    mix[i:j, 0] += sig[: j - i] * l * 1.414
    mix[i:j, 1] += sig[: j - i] * r * 1.414


def env(n, a=0.002, d=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)


def kick(d=0.32, f0=110, f1=45):
    n = int(d * SR)
    t = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.12)


def tick(f=2600, d=0.03):
    n = int(d * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t)) * env(n, 0.0005, 0.006)


def noise_band(n, lo, hi):
    sos = butter(4, [lo, hi], btype="band", fs=SR, output="sos")
    return sosfilt(sos, rng.standard_normal(n))


def whoosh(dur, kmh, rise=0.25):
    """Silbido: ruido filtrado cuya frecuencia central sube con la velocidad del récord."""
    n = int(dur * SR)
    center = 500 + 4.2 * kmh  # críquet ≈ 1180 Hz · bádminton ≈ 2870 Hz
    a = noise_band(n, center * 0.6, min(center * 1.6, 15000))
    b = noise_band(n, center * 1.2, min(center * 2.6, 20000))
    t = np.arange(n) / n
    shape = np.minimum(1, t / rise) * (1 - t) ** 1.5
    tone = np.sin(2 * np.pi * np.cumsum(center * (0.9 + 0.3 * t)) / SR) * 0.12
    return (0.6 * a + 0.4 * b + tone) * shape


def thunk(d=0.25):
    n = int(d * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * (180 * np.exp(-t * 20) + 90) * t) * env(n, 0.0005, 0.06)
    click = noise_band(n, 1500, 6000) * env(n, 0.0003, 0.008)
    return body + 0.6 * click


def crack(d=0.18):
    n = int(d * SR)
    return noise_band(n, 800, 9000) * env(n, 0.0003, 0.02) + 0.5 * kick(d, 160, 70)[:n]


def impact(d=1.6):
    n = int(d * SR)
    t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * np.cumsum(38 + 40 * np.exp(-t * 6)) / SR) * env(n, 0.002, 0.7)
    boom = noise_band(n, 60, 900) * env(n, 0.001, 0.25)
    return sub * 1.0 + boom * 0.7


def riser(d, f0=60, f1=180):
    n = int(d * SR)
    t = np.arange(n) / n
    f = f0 + (f1 - f0) * t**2
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * t**1.5 + noise_band(n, 200, 2000) * t**3 * 0.3


def pop(f=900):
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f + 400 * np.exp(-t * 60)) * t) * env(n, 0.0008, 0.03)


speed = {r["sport"]: r["speedKmh"] for r in SPEC["records"]}
SILENCE = (594, 600)  # 6 frames de silencio antes del #1

# ── base rítmica propia (120 bpm = cada 15 frames) ──
for f in range(0, 990, 15):
    if SILENCE[0] - 15 < f < SILENCE[1] + 30 or 540 <= f < 600:
        continue
    add(kick(), f, 0.55)
    add(noise_band(int(0.04 * SR), 6000, 14000) * env(int(0.04 * SR), 0.0005, 0.01), f + 7.5, 0.10, 0.3)

# ── E1 hook: silbido real (7 frames) + clavado ──
add(whoosh(7 / FPS + 0.05, speed["badminton"], 0.4), 4, 0.9)
add(thunk(), 11, 1.0)
add(impact(0.8), 11, 0.5)
# ── E2 reacción: luz + tics del reloj ──
for s in (68, 96):
    add(pop(1400), s, 0.6, 0.4)
    for k in range(0, 8, 2):
        add(tick(), s + k, 0.5)
# ── E3 cortes ──
for f in (120, 132, 144, 156, 168):
    add(whoosh(0.18, 120), f - 2, 0.35, 0.2)
add(pop(700), 120, 0.5)
# ── E4 ──
add(crack(), 180, 0.5)
add(riser(0.8, 80, 200), 210, 0.25)

# ── revelaciones ──
REVEALS = [("cricket", 240), ("baseball", 315), ("tennis", 390), ("pelota", 465), ("badminton", 600)]
for sport, S in REVEALS:
    add(pop(600), S, 0.5)
    add(crack(), S + 26, 0.9 if sport != "badminton" else 1.1)
    add(whoosh(28 / FPS, speed[sport]), S + 27, 0.8)
    for k in range(0, 28, 4):  # tic del reloj en cámara lenta
        add(tick(2200 + 300 * (k / 28)), S + 27 + k, 0.45, -0.2)
    add(thunk(), S + 55, 0.9)
    if sport == "badminton":
        add(impact(), S + 55, 1.0)

# ── E9 suspense: grave que sube, y SILENCIO de 6 frames ──
add(riser((SILENCE[0] - 540) / FPS, 40, 110), 540, 0.7)
for f in range(540, SILENCE[0], 10):
    add(tick(1800), f, 0.3)
# ── E11 marcas ──
for k in range(5):
    add(pop(700 + 120 * k), 690 + 4 + k * 6, 0.6)
# ── E12-E15 ──
add(crack(), 750, 0.5)
add(thunk(), 778, 0.5)
add(crack(), 810, 0.5)
add(riser(1.0, 70, 160), 830, 0.25)
add(crack(), 870, 0.5)
for k in range(5):
    add(pop(1000 - 60 * k), 876 + k * 4, 0.4)
add(pop(500), 930, 0.4)
add(whoosh(0.45, 300), 974, 0.4)  # vuelta al hook

# silencio absoluto antes del #1
mix[fr(SILENCE[0]) : fr(SILENCE[1])] = 0
# micro-fundido en los bordes del silencio (sin clics)
ramp = int(0.004 * SR)
mix[fr(SILENCE[0]) - ramp : fr(SILENCE[0])] *= np.linspace(1, 0, ramp)[:, None]


def measure(path):
    out = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
    ).stderr
    tail = out[out.rfind("Summary:") :]
    lufs = float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1))
    tp = float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))
    return lufs, tp


def true_peak_limit(x, ceiling_db=-1.6):
    """Limitador con detección de pico real (sobremuestreo ×4) y ganancia suavizada."""
    c = 10 ** (ceiling_db / 20)
    up = np.abs(resample_poly(x, 4, 1, axis=0)).max(axis=1)
    pk = up.reshape(-1, 4).max(axis=1)[: len(x)]
    g = np.minimum(1, c / np.maximum(pk, 1e-9))
    # mínimo móvil (anticipación 2 ms) + suavizado de liberación
    w = int(0.002 * SR)
    gmin = np.minimum.reduce([np.roll(g, -k) for k in range(w)])
    out = np.empty_like(gmin)
    cur = 1.0
    rel = np.exp(-1 / (0.08 * SR))
    for i, v in enumerate(gmin):
        cur = v if v < cur else v + (cur - v) * rel
        out[i] = cur
    return x * out[:, None]


OUT.parent.mkdir(parents=True, exist_ok=True)
x = mix / np.abs(mix).max() * 0.5
gain_db = 0.0
for it in range(6):
    y = true_peak_limit(x * 10 ** (gain_db / 20))
    wavfile.write(OUT, SR, (y * 32767).astype(np.int16))
    lufs, tp = measure(OUT)
    print(f"iter {it}: {lufs:.2f} LUFS · pico real {tp:.2f} dBTP")
    if abs(lufs + 14) <= 0.3 and tp <= -1.0:
        break
    gain_db += -14 - lufs
print(f"OK → {OUT.relative_to(ROOT)}  ({lufs:.2f} LUFS, {tp:.2f} dBTP)")
