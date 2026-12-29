"""DraBornRun ses atölyesi: örnek dosya kullanmadan, tamamı hesaplanan çalgılar. Her şey dairesel karışır; kuyruklar döngünün başına sarar."""
import numpy as np
from functools import lru_cache
from scipy.signal import lfilter, butter, sosfilt
SR = 44100
rng = np.random.default_rng(7)
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def T(n): return np.arange(n) / SR
def filt(x, kind, fc, order=2): return sosfilt(butter(order, np.clip(np.array(fc) / (SR / 2), 1e-4, 0.98), kind, output='sos'), x)
def lp(x, fc, o=2): return filt(x, 'low', fc, o)
def hp(x, fc, o=2): return filt(x, 'high', fc, o)
def bp(x, a, b, o=2): return filt(x, 'band', (a, b), o)
def adsr(n, a, d, s, r, dur):
    t = T(n); e = np.minimum(t / max(a, 1e-4), 1.0); k = np.maximum(t - a, 0); e *= s + (1 - s) * np.exp(-k / max(d, 1e-4)); rel = np.maximum(t - dur, 0); return e * np.exp(-rel / max(r, 1e-4) * 3.2)
def saw(ph): return 2 * (ph % 1) - 1
def blep_saw(f, n, ph0=0.0, vib=None):
    dt = (np.full(n, f) if vib is None else f * vib) / SR; ph = (ph0 + np.cumsum(dt)) % 1; y = 2 * ph - 1; m = ph < dt; t = np.where(m, ph / dt, 0); y -= np.where(m, t + t - t * t - 1, 0); m = ph > 1 - dt; t = np.where(m, (ph - 1) / dt, 0); y -= np.where(m, t * t + t + t + 1, 0); return y
def pulse(f, n, duty=0.5, vib=None): return (blep_saw(f, n, 0, vib) - blep_saw(f, n, duty, vib)) * 0.7
def noise(n): return rng.uniform(-1, 1, n)
def tailn(dur, tail): return int((dur + tail) * SR)
def vibr(n, rate, depth, delay=0.15): t = T(n); return 1 + depth * np.sin(2 * np.pi * rate * t) * np.clip((t - delay) * 5, 0, 1)
C = lru_cache(maxsize=4000)

# --- 8 bit
@C
def nes_lead(m, dur, duty=0.25): n = tailn(dur, 0.03); y = pulse(hz(m), n, duty, vibr(n, 5.6, 0.006, 0.18)); e = np.round(adsr(n, 0.002, 0.22, 0.55, 0.02, dur) * 15) / 15; return y * e * 0.42
@C
def nes_arp(m, dur): n = tailn(dur, 0.01); return pulse(hz(m), n, 0.125) * np.round(adsr(n, 0.001, 0.07, 0.25, 0.01, dur) * 15) / 15 * 0.36
@C
def nes_tri(m, dur): n = tailn(dur, 0.01); ph = (hz(m) * T(n)) % 1; y = np.round((4 * np.abs(ph - 0.5) - 1) * 7.5) / 7.5; return y * (T(n) < dur * 0.92) * 0.55
def lfsr(n, period, short=False):
    k = int(n / period) + 2; r = np.random.default_rng(3).integers(0, 2, 93 if short else k) * 2.0 - 1; r = np.resize(r, k); return np.repeat(r, int(period) if period >= 1 else 1)[:n] if period >= 1 else r[:n]
@C
def nes_kick(): n = int(.16 * SR); t = T(n); y = np.sign(np.sin(2 * np.pi * (50 * t + 26 * (1 - np.exp(-t * 34)) * 1.0))) * .3 + np.sin(2 * np.pi * (45 * t + 7 * (1 - np.exp(-t * 34)))) * .7; return y * np.exp(-t * 20) * .9
@C
def nes_snare(): n = int(.16 * SR); return lfsr(n, 5) * np.round(np.exp(-T(n) * 22) * 15) / 15 * .4
@C
def nes_hat(): n = int(.05 * SR); return lfsr(n, 2) * np.round(np.exp(-T(n) * 70) * 15) / 15 * .16

# --- 16 bit
def crush(y, sr=16000): k = SR / sr; i = (np.floor(np.arange(len(y)) / k) * k).astype(int); return lp(np.round(y[i] * 512) / 512, 7600)
@C
def snes_strings(m, dur): n = tailn(dur, .35); f = hz(m); y = sum(blep_saw(f * d, n, p, vibr(n, 5, .004)) for d, p in ((1, 0), (1.006, .3), (.995, .7))) / 3; return crush(lp(y, 2600) * adsr(n, .06, .5, .75, .3, dur)) * .5
@C
def snes_brass(m, dur): n = tailn(dur, .15); f = hz(m); y = blep_saw(f, n, 0, vibr(n, 5.5, .005, .2)) + .5 * pulse(f * 1.002, n, .5); e = adsr(n, .025, .18, .7, .1, dur); a = lp(y, 900); b = lp(y, 3800); k = np.exp(-T(n) * 5); return crush((a * (1 - k * .8) + b * (.35 + k * .65)) * e) * .4
@C
def snes_bass(m, dur): n = tailn(dur, .05); f = hz(m); t = T(n); y = np.sin(2 * np.pi * f * t + 2.6 * np.exp(-t * 9) * np.sin(2 * np.pi * f * t)) + .25 * np.sin(4 * np.pi * f * t) * np.exp(-t * 14); return crush(y * adsr(n, .002, .35, .5, .04, dur), 12000) * .62
@C
def snes_harp(m, dur): n = tailn(.7, .2); f = hz(m); t = T(n); y = np.sin(2 * np.pi * f * t + 1.6 * np.exp(-t * 7) * np.sin(4 * np.pi * f * t)) * np.exp(-t * 5); return crush(y) * .42
@C
def snes_lead(m, dur): n = tailn(dur, .18); f = hz(m); v = vibr(n, 5.6, .007, .16); ph = np.cumsum(f * v) / SR; y = np.sin(2 * np.pi * ph + 1.1 * np.sin(2 * np.pi * ph) + .5 * np.sin(6 * np.pi * ph)); return crush(y * adsr(n, .02, .3, .8, .12, dur)) * .46

# --- Orkestra
@C
def strings(m, dur, soft=1.0):
    n = tailn(dur, .9); f = hz(m); r = np.random.default_rng(m); y = np.zeros(n)
    for i in range(6): y += blep_saw(f * 2 ** (r.normal(0, 5.5) / 1200), n, r.random(), vibr(n, 4.6 + r.random() * 1.6, .0035, r.random() * .3))
    return lp(hp(y / 6, max(60, f * .6)), min(3400 * soft + f, 9000)) * adsr(n, .11, .8, .86, .7, dur) * .5
@C
def spicc(m, dur): n = int(.42 * SR); f = hz(m); r = np.random.default_rng(m); y = sum(blep_saw(f * 2 ** (r.normal(0, 7) / 1200), n, r.random()) for _ in range(4)) / 4 + noise(n) * .08 * np.exp(-T(n) * 60); return lp(y, 3600 + f) * np.exp(-T(n) * 11) * np.minimum(T(n) * 250, 1) * .62
@C
def brass(m, dur, power=1.0):
    n = tailn(dur, .4); f = hz(m); r = np.random.default_rng(m + 5); y = sum(blep_saw(f * 2 ** (r.normal(0, 4) / 1200), n, r.random(), 1 - .012 * np.exp(-T(n) * 26)) for _ in range(4)) / 4; e = adsr(n, .045, .5, .78, .3, dur); a = lp(y, 500 + f); b = lp(y, 1500 + f * 2.5); c = lp(y, 5200); k = np.clip(e * power, 0, 1.3); return np.tanh((a * (1 - k * .5) + b * k * .7 + c * k * k * .5) * e * 1.3) * .46
@C
def horn(m, dur): n = tailn(dur, .5); f = hz(m); y = sum(blep_saw(f * d, n, p, vibr(n, 4.4, .003, .4)) for d, p in ((1, 0), (1.003, .4), (.9975, .8))) / 3; return lp(y, 760 + f * .9, 3) * adsr(n, .07, .6, .85, .35, dur) * .74
@C
def choir(m, dur, vowel=0):
    n = tailn(dur, .8); f = hz(m); r = np.random.default_rng(m + 9); y = np.zeros(n)
    for i in range(6): y += blep_saw(f * 2 ** (r.normal(0, 9) / 1200), n, r.random(), vibr(n, 4.8 + r.random(), .006, .1 + r.random() * .3))
    y = y / 6 + noise(n) * .03; F = ((700, 1150, 2700), (420, 850, 2500), (480, 1700, 2600))[vowel]; z = sum(bp(y, q * .86, q * 1.16, 1) * g for q, g in zip(F, (1.0, .62, .28))) + lp(y, 380) * .4; return z * adsr(n, .12, .8, .9, .6, dur) * .95
@C
def flute(m, dur): n = tailn(dur, .16); f = hz(m); v = vibr(n, 5.2, .006, .22); ph = 2 * np.pi * np.cumsum(f * v) / SR; y = np.sin(ph) + .28 * np.sin(2 * ph) + .1 * np.sin(3 * ph) + bp(noise(n), f * .9, min(f * 2.4, 16000)) * .12; return y * adsr(n, .05, .5, .88, .12, dur) * .4
@C
def timp(m): n = int(1.3 * SR); t = T(n); f = hz(m); y = np.sin(2 * np.pi * (f * t + .9 * (1 - np.exp(-t * 30)))) * np.exp(-t * 3.4) + .5 * np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t * 6) + lp(noise(n), 700) * np.exp(-t * 45) * .8; return y * .72
@C
def taiko(big=1): n = int(1.1 * SR); t = T(n); f = 52 if big else 84; y = np.sin(2 * np.pi * (f * t + 1.7 * (1 - np.exp(-t * 22)))) * np.exp(-t * 5.2) + lp(noise(n), 1800) * np.exp(-t * 34) * .7 + bp(noise(n), 180, 420) * np.exp(-t * 14) * .6; return np.tanh(y * 1.6) * .72
@C
def cymb(dur=2.2, swell=0):
    n = int(dur * SR); t = T(n); y = hp(noise(n), 5200) * .7 + bp(noise(n), 2600, 8000) * .35; e = np.exp(-t * 2.3) if not swell else (t / dur) ** 2.6; return y * e * .36
@C
def celesta(m, dur=0): n = int(1.5 * SR); t = T(n); f = hz(m); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 3.4) + .34 * np.sin(2 * np.pi * f * 4.02 * t) * np.exp(-t * 9) + .12 * np.sin(2 * np.pi * f * 9.7 * t) * np.exp(-t * 24)) * .42

# --- Synthwave
@C
def supersaw(m, dur, cut=4200): n = tailn(dur, .25); f = hz(m); r = np.random.default_rng(m); y = sum(blep_saw(f * 2 ** (c / 1200), n, r.random()) for c in (-14, -8, -3, 0, 4, 9, 15)) / 4; return lp(y, cut) * adsr(n, .012, .5, .75, .2, dur) * .42
@C
def syn_bass(m, dur): n = tailn(dur, .04); f = hz(m); y = blep_saw(f, n) + blep_saw(f * 1.006, n, .5) + .6 * np.sin(2 * np.pi * f * T(n)); k = np.exp(-T(n) * 13); return np.tanh((lp(y, 420) * (1 - k * .4) + lp(y, 2600) * k * .85) * adsr(n, .002, .22, .6, .03, dur)) * .6
@C
def pluck(m, dur): n = int(.55 * SR); f = hz(m); y = pulse(f, n, .4) + blep_saw(f * 1.004, n, .2) * .6; t = T(n); return (lp(y, 900) * np.exp(-t * 6) + lp(y, 5200) * np.exp(-t * 19)) * .34
@C
def syn_lead(m, dur): n = tailn(dur, .2); f = hz(m); v = vibr(n, 5.4, .008, .2); y = blep_saw(f, n, 0, v) + blep_saw(f * 1.005, n, .4, v) + .5 * pulse(f, n, .3, v); return lp(y, 4600) * adsr(n, .012, .5, .8, .16, dur) * .25
@C
def kick808(): n = int(.42 * SR); t = T(n); return np.tanh((np.sin(2 * np.pi * (46 * t + 2.7 * (1 - np.exp(-t * 38)))) * np.exp(-t * 8) + hp(noise(n), 2500) * np.exp(-t * 260) * .5) * 1.7) * .9
@C
def gsnare(): n = int(.42 * SR); t = T(n); y = bp(noise(n), 380, 7800) * (np.exp(-t * 26) + .38 * (t < .2)) + np.sin(2 * np.pi * 185 * t) * np.exp(-t * 22) * .8; return np.tanh(y * 1.4) * .52
@C
def hat(o=0): n = int((.26 if o else .06) * SR); t = T(n); return hp(noise(n), 7600) * np.exp(-t * (15 if o else 75)) * .26
@C
def clap(): n = int(.3 * SR); t = T(n); e = sum(np.where(t > d, np.exp(-(t - d) * 90), 0) for d in (0, .011, .023)) + np.where(t > .03, np.exp(-(t - .03) * 17), 0) * .6; return bp(noise(n), 900, 5200) * e * .42

# --- Oyuncak / akustik
def ks(m, secs, bright=.5, damp=.996, pick=.13):
    f = hz(m); n = int(secs * SR); P = SR / f - .5; N = int(P); fr = P - N; e = np.zeros(n); b = np.random.default_rng(m).uniform(-1, 1, N); b = lp(b, 1800 + 9000 * bright, 1); k = max(1, int(N * pick)); b = b - np.roll(b, k); e[:N] = b
    a = np.zeros(N + 3); a[0] = 1; g = damp; a[N] -= g * .5 * (1 - fr); a[N + 1] -= g * (.5 * (1 - fr) + .5 * fr); a[N + 2] -= g * .5 * fr; return lfilter([1.0], a, e)
@C
def uke(m, dur=0): y = ks(m, 1.1, .45, .994); return (y + bp(y, 300, 900) * .5) * np.exp(-T(len(y)) * 2.2) * .42
@C
def pizz(m, dur=0): n = int(.5 * SR); f = hz(m); t = T(n); y = ks(m, .5, .2, .97) * .6 + np.sin(2 * np.pi * f * t) * np.exp(-t * 15) * .6 + np.sin(4 * np.pi * f * t) * np.exp(-t * 24) * .2; return y * .55
@C
def marimba(m, dur=0): n = int(.9 * SR); f = hz(m); t = T(n); return (np.sin(2 * np.pi * f * t) * np.exp(-t * (4 + f / 300)) + .32 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 19) + .1 * np.sin(2 * np.pi * f * 9.6 * t) * np.exp(-t * 48) + lp(noise(n), 2600) * np.exp(-t * 170) * .18) * .52
@C
def glock(m, dur=0): n = int(1.3 * SR); f = hz(m); t = T(n); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 4) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9) + .22 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 17)) * .3
@C
def whistle(m, dur): n = tailn(dur, .1); f = hz(m); v = vibr(n, 6, .009, .14) * (1 - .03 * np.exp(-T(n) * 40)); ph = 2 * np.pi * np.cumsum(f * v) / SR; return (np.sin(ph) + .06 * np.sin(2 * ph) + bp(noise(n), f * .95, min(f * 1.06, 18000), 1) * .22) * adsr(n, .03, .4, .85, .07, dur) * .34
@C
def ubass(m, dur=0): y = ks(m, .9, .18, .992, .3); t = T(len(y)); return np.tanh((lp(y, 900) * 1.2 + np.sin(2 * np.pi * hz(m) * t) * np.exp(-t * 4.5) * .7) * np.exp(-t * 1.6)) * .62
@C
def shaker(a=1): n = int(.09 * SR); t = T(n); return hp(noise(n), 5200) * np.sin(np.pi * np.minimum(t / .09, 1)) ** 2 * .16 * a
@C
def woodb(hi=1): n = int(.12 * SR); t = T(n); f = 980 if hi else 660; return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.51 * t)) * np.exp(-t * 55) * .34
@C
def softkick(): n = int(.3 * SR); t = T(n); return (np.sin(2 * np.pi * (52 * t + 1.1 * (1 - np.exp(-t * 34)))) * np.exp(-t * 12) + lp(noise(n), 900) * np.exp(-t * 90) * .35) * .78
@C
def brush(): n = int(.22 * SR); t = T(n); return bp(noise(n), 1400, 9000) * np.exp(-t * 19) * np.minimum(t * 300, 1) * .3
@C
def snare(): n = int(.26 * SR); t = T(n); return (bp(noise(n), 900, 9800) * np.exp(-t * 20) * .75 + np.sin(2 * np.pi * (188 * t + .3 * (1 - np.exp(-t * 60)))) * np.exp(-t * 26) * .7) * .56

# --- Boss
@C
def gtr(m, dur, mute=0):
    n = tailn(dur, .06); y = np.zeros(n)
    for iv, g in ((0, 1), (7, .85), (12, .55)): k = ks(m + iv, n / SR + .01, .8, .9995 if not mute else .985)[:n]; y[:len(k)] += k * g; y += blep_saw(hz(m + iv) * 1.001, n, iv * .13) * .16 * g
    y *= adsr(n, .002, .1 if mute else 2.5, .1 if mute else .8, .04, dur); y = hp(y, 90); y = np.tanh(y * 9) * .7 + np.tanh(lp(y, 900) * 14) * .3; return bp(y, 85, 4600, 2) * .46
@C
def mkick(): n = int(.24 * SR); t = T(n); return np.tanh((np.sin(2 * np.pi * (54 * t + 2.1 * (1 - np.exp(-t * 55)))) * np.exp(-t * 15) + bp(noise(n), 2200, 6500) * np.exp(-t * 170) * .7) * 1.8) * .82
@C
def msnare(): n = int(.36 * SR); t = T(n); return np.tanh((bp(noise(n), 700, 9500) * (np.exp(-t * 17) + .2 * np.exp(-t * 6)) + np.sin(2 * np.pi * (205 * t + .5 * (1 - np.exp(-t * 60)))) * np.exp(-t * 20) * .9) * 1.5) * .6
@C
def hitstab(m): y = np.zeros(int(1.6 * SR)); parts = [brass(m, .35, 1.3), brass(m + 7, .35, 1.2), brass(m + 12, .35, 1.3), strings(m + 12, .3), taiko(1), cymb(1.5)]; [np.add(y[:len(p)], p[:len(y)], y[:len(p)]) for p in parts]; return np.tanh(y * .9) * .6
@C
def riser(dur):
    n = int(dur * SR); t = T(n); k = t / dur; y = saw(np.cumsum(90 * 2 ** (k * 3.2)) / SR) * .22 + noise(n) * .5; bands = [lp(y, f) for f in (300, 900, 2700, 8000)]; pos = k * 3; z = np.zeros(n)
    for i, b in enumerate(bands): z += b * np.clip(1 - np.abs(pos - i), 0, 1)
    return z * k ** 1.5 * .7

# --- Miks
class Mix:
    def __init__(s, secs): s.n = int(round(secs * SR)); s.d = {}
    def bus(s, b): return s.d.setdefault(b, np.zeros((2, s.n)))
    def add(s, b, at, y, g=1.0, pan=0.0):
        a = s.bus(b); i = int(round(at * SR)) % s.n; l, r = np.cos((pan + 1) * np.pi / 4) * g * 1.2, np.sin((pan + 1) * np.pi / 4) * g * 1.2; j = 0; L = len(y)
        while j < L: k = min(L - j, s.n - i); a[0, i:i + k] += y[j:j + k] * l; a[1, i:i + k] += y[j:j + k] * r; j += k; i = 0
def rfft_conv(x, ir): n = x.shape[1]; h = np.zeros((2, n)); L = min(n, ir.shape[1]); h[:, :L] = ir[:, :L]; return np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(h), n)
@lru_cache(maxsize=16)
def ir(secs, dark=5200, pre=.018):
    n = int((secs * 1.3 + pre) * SR); r = np.random.default_rng(11); t = T(n); y = np.stack([r.normal(0, 1, n), r.normal(0, 1, n)]) * np.exp(-t * 6.9 / secs) * (t > pre); y = np.stack([hp(lp(c, dark, 1), 170, 1) for c in y]); return y / np.sqrt((y ** 2).sum(1, keepdims=True)) * .9
def echo(x, secs, fb=.4, n=5, fc=3200):
    y = np.zeros_like(x); d = int(secs * SR); g = 1.0; z = x
    for i in range(1, n + 1): g *= fb; z = np.stack([lp(c, fc, 1) for c in z]); k = np.roll(z, d * i, 1); y += (k if i % 2 else k[::-1]) * g
    return y
def duck(n, times, depth=.6, rel=.24):
    g = np.ones(n); L = int(rel * SR); c = 1 - depth * (1 - np.arange(L) / L) ** 1.6
    for t in times: i = int(t * SR) % n; k = min(L, n - i); g[i:i + k] = np.minimum(g[i:i + k], c[:k])
    return g
def master(x, lufs=-15.5, drive=1.0):
    x = np.stack([np.concatenate([hp(np.concatenate([c[-8000:], c]), 28)[8000:]]) for c in x]); x = x + .55 * np.stack([hp(np.concatenate([c[-4000:], c]), 2300, 1)[4000:] for c in x]); rms = np.sqrt((x ** 2).mean()); x = x / rms * 10 ** (lufs / 20) * drive; e = np.abs(x).max(0); w = 512; m = len(e) // w; p = np.pad(e, (0, w - len(e) % w)).reshape(-1, w).max(1); p = np.maximum(p, np.maximum(np.roll(p, 1), np.roll(p, -1))); lim = .84; g = np.minimum(1, lim / np.maximum(p, 1e-6)); g = np.minimum(g, np.minimum(np.roll(g, 1), np.roll(g, -1))); ker = np.hanning(9); ker /= ker.sum(); g = np.convolve(np.concatenate([g[-8:], g, g[:8]]), ker, 'same')[8:-8]; G = np.interp(np.arange(len(e)), np.arange(len(g)) * w + w / 2, g); return np.tanh(x * G * 1.02) * .97
