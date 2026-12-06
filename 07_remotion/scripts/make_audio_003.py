"""Audio provisional del vídeo 003: música de 120 BPM y efectos sintetizados por nosotros (sin licencias).
Sustituir la música por una pista de la YouTube Audio Library antes de publicar en TikTok/Reels si se quiere un tema con más carácter.
Uso: python3 scripts/make_audio_003.py
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
from pathlib import Path

SR = 48000
OUT = Path(__file__).resolve().parent.parent / 'public' / 'video_003'
(OUT / 'sfx').mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(3)


def t(sec):
    return np.arange(int(SR * sec)) / SR


def env(n, a=0.002, d=0.1):
    x = np.arange(n) / SR
    return np.minimum(1, x / a) * np.exp(-x / d)


def lp(x, fc):
    b, a = butter(2, fc / (SR / 2), 'low')
    return lfilter(b, a, x)


def hp(x, fc):
    b, a = butter(2, fc / (SR / 2), 'high')
    return lfilter(b, a, x)


def save(name, x, peak=0.9):
    x = np.asarray(x, dtype=np.float64)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    st = np.stack([x, x], axis=1)
    wavfile.write(OUT / name, SR, (st * 32767).astype(np.int16))


# ---------- efectos ----------
tt = t(0.07)
save('sfx/beep.wav', np.sign(np.sin(2 * np.pi * 2200 * tt)) * 0.5 * env(len(tt), 0.001, 0.05) + np.sin(2 * np.pi * 2200 * tt) * env(len(tt), 0.001, 0.05))
tt = t(0.03)
save('sfx/tick.wav', hp(rng.standard_normal(len(tt)), 2500) * env(len(tt), 0.0005, 0.006), 0.7)
tt = t(0.5)
sweep = np.sin(2 * np.pi * np.cumsum(np.linspace(300, 3000, len(tt))) / SR)
noise = rng.standard_normal(len(tt))
save('sfx/whoosh.wav', lp(noise, 2500) * np.sin(np.pi * np.linspace(0, 1, len(tt))) ** 2 + 0.05 * sweep, 0.7)
tt = t(0.9)
f_inst = 90 * np.exp(-tt * 6) + 42
save('sfx/impact.wav', np.sin(2 * np.pi * np.cumsum(f_inst) / SR) * env(len(tt), 0.001, 0.35) + 0.3 * lp(rng.standard_normal(len(tt)), 900) * env(len(tt), 0.001, 0.05))
tt = t(1.0)
riser = lp(rng.standard_normal(len(tt)), 6000) * np.linspace(0, 1, len(tt)) ** 2
riser += 0.3 * np.sin(2 * np.pi * np.cumsum(np.linspace(200, 1600, len(tt))) / SR) * np.linspace(0, 1, len(tt)) ** 2
save('sfx/riser.wav', riser, 0.7)
tt = t(0.8)
glass = np.zeros(len(tt))
for _ in range(40):
    start = int(rng.uniform(0, 0.35) * SR)
    fr = rng.uniform(2500, 7500)
    n = len(tt) - start
    glass[start:] += np.sin(2 * np.pi * fr * np.arange(n) / SR) * env(n, 0.0005, rng.uniform(0.02, 0.12)) * rng.uniform(0.3, 1)
glass += hp(rng.standard_normal(len(tt)), 3000) * env(len(tt), 0.0005, 0.08)
save('sfx/glass.wav', glass, 0.8)
tt = t(1.4)
save('sfx/ding.wav', sum(np.sin(2 * np.pi * 1320 * k * tt) / k ** 1.5 for k in (1, 2.01, 3.02)) * env(len(tt), 0.002, 0.45), 0.7)
# pluck (Karplus-Strong)
n = int(0.6 * SR)
period = int(SR / 440)
buf = rng.uniform(-1, 1, period)
pl = np.zeros(n)
for i in range(n):
    pl[i] = buf[i % period]
    buf[i % period] = 0.5 * (buf[i % period] + buf[(i + 1) % period]) * 0.996
save('sfx/pluck.wav', pl, 0.6)

# ---------- música: 26 s a 120 BPM (1 pulso = 0,5 s = 15 frames) ----------
DUR = 26.0
N = int(SR * DUR)
mix = np.zeros(N)
beat = 0.5


def place(sig, at):
    i = int(at * SR)
    j = min(N, i + len(sig))
    mix[i:j] += sig[: j - i]


kt = t(0.35)
kick = np.sin(2 * np.pi * np.cumsum(110 * np.exp(-kt * 30) + 45) / SR) * env(len(kt), 0.001, 0.18)
ht = t(0.05)
hat = hp(rng.standard_normal(len(ht)), 7000) * env(len(ht), 0.0005, 0.015)
bass_notes = [55.0, 55.0, 65.41, 49.0]  # La, La, Do, Sol (graves)
arp = [440, 523.25, 659.25, 523.25]
for k in range(int(DUR / beat)):
    tb = k * beat
    sec = tb
    in_drop = 10.0 <= sec < 12.5  # escena 6: solo bombo, tensión
    place(kick, tb)
    if not in_drop:
        place(hat * 0.35, tb + beat / 2)
        bt = t(beat * 0.9)
        f0 = bass_notes[(k // 4) % 4]
        bass = lp(np.sign(np.sin(2 * np.pi * f0 * bt)) * env(len(bt), 0.005, 0.25), 600)
        place(bass * 0.45, tb)
    if sec >= 12.5:  # escena 7 en adelante: la música sube
        for s16 in range(4):
            at = tb + s16 * beat / 4
            st = t(beat / 4 * 0.9)
            place(np.sin(2 * np.pi * arp[(k * 4 + s16) % 4] * st) * env(len(st), 0.002, 0.06) * 0.18, at)
        place(hat * 0.25, tb + beat / 4)
        place(hat * 0.25, tb + 3 * beat / 4)

# cola suave en los 2 últimos segundos para el bucle
fade = np.ones(N)
fade[int(24.5 * SR):] = np.linspace(1, 0.55, N - int(24.5 * SR))
save('music_v003.wav', mix * fade, 0.85)
print('audio generado en', OUT)
