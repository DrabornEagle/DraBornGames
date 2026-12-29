"""Kısa parçalar: logo girişi, zafer, düşüş, gece uyarısı ve boss kükremeleri"""
import sys, os, numpy as np, synth as s
from render import write
SR = s.SR; out = sys.argv[1]; r = np.random.default_rng(4)
def fin(m, peak=.85, wet=.4, ir=2.2, keys=None):
    x = sum(m.d.values()); x = x + s.rfft_conv(x, s.ir(ir)) * wet; x /= np.abs(x).max() / 1.25; return np.tanh(x) * peak
def seq(m, bus, f, notes, t0, st, g=1, pan=0):
    t = t0
    for p, l in notes:
        if p: m.add(bus, t, f(p, l * st), g, pan)
        t += l * st
# Logo: 5.5 sn — yükseliş, dev vuruş, ana tema motifi
m = s.Mix(6.5); m.add('fx', 0, s.riser(1.5), .8); m.add('d', 1.5, s.taiko(1), 1.3); m.add('d', 1.5, s.kick808(), 1); m.add('d', 1.5, s.cymb(3), 1); m.add('b', 1.5, s.hitstab(38), 1.1)
for p in (50, 57, 62, 66, 69): m.add('p', 1.5, s.strings(p, 3.4), .7, r.uniform(-.6, .6)); m.add('p', 1.5, s.choir(p + 12, 3.2), .6)
mo = [(69, 2), (74, 4), (76, 2), (78, 6), (81, 10)]; seq(m, 'l', lambda p, d: s.brass(p - 12, d, 1.2), mo, 1.62, .115, 1.2); seq(m, 'l', s.celesta, [(p + 12, l) for p, l in mo], 1.62, .115, .6, .3); seq(m, 'l', lambda p, d: s.syn_lead(p, d), mo, 1.62, .115, .4, -.3); write(fin(m), f'{out}/st-logo.m4a', 96, False)
# Zafer
m = s.Mix(4.6); st = .115; fa = [(74, 2), (74, 1), (74, 1), (78, 2), (81, 4), (78, 2), (86, 14)]; seq(m, 'l', lambda p, d: s.brass(p - 12, d, 1.3), fa, .02, st, 1.3); seq(m, 'l', s.glock, [(p + 12, l) for p, l in fa], .02, st, .6, .3); seq(m, 'l', s.nes_lead, fa, .02, st, .35, -.3)
for t, c in ((.02, (50, 57, 62)), (.02 + 6 * st, (55, 59, 62)), (.02 + 12 * st, (50, 57, 62, 66))): [m.add('p', t, s.strings(p, 6 * st if t < 1 else 2), .8, (i - 1) * .4) for i, p in enumerate(c)]
[m.add('d', .02 + i * st, s.snare(), .5) for i in (0, 2, 3, 4, 6, 8, 10, 11)]; m.add('d', .02 + 12 * st, s.cymb(2.6), 1.1); m.add('d', .02 + 12 * st, s.taiko(1), 1); write(fin(m), f'{out}/st-win.m4a', 96, False)
# Düşüş
m = s.Mix(1.6); seq(m, 'l', s.pizz, [(69, 1), (66, 1), (62, 1), (57, 3)], 0, .11, 1); m.add('l', .33, s.taiko(1), .8); write(fin(m, .7, .25, 1.0), f'{out}/st-die.m4a', 80, False)
# Gece uyarısı: Kanlı Ay doğuyor
m = s.Mix(6.0)
for i, p in enumerate((36, 43, 48, 54)): m.add('p', .1 * i, s.choir(p + 12, 3.6, 1), 1, (i - 1.5) * .3); m.add('p', 0, s.strings(p, 3.8, .6), .8)
seq(m, 'l', s.celesta, [(84, 3), (87, 3), (90, 6), (89, 3), (84, 9)], .4, .14, .8, .2); m.add('d', 0, s.timp(36), 1); m.add('d', 1.2, s.timp(36), 1.1); m.add('d', 2.4, s.taiko(1), 1.3); m.add('fx', 2.4, s.cymb(3), .5); write(fin(m, .8, .7, 3.4), f'{out}/st-night.m4a', 96, False)
# Kükremeler
def roar(name, f0, f1, secs, forms, growl, grit, seed, high=0.0):
    r = np.random.default_rng(seed); n = int(secs * SR); t = np.arange(n) / SR; k = t / secs; env = np.minimum(t * 9, 1) * (1 - k ** 3) * np.exp(-k * .9); wob = np.interp(t, np.linspace(0, secs, 24), 1 + r.normal(0, .07, 24)); f = f0 * (f1 / f0) ** (k ** .7) * wob; ph = np.cumsum(f) / SR; y = sum(s.saw(ph * d + r.random()) for d in (1, 1.007, .5, 1.51)) / 4; y += .6 * s.lp(r.normal(0, 1, n), 2600); am = .55 + .45 * np.sign(np.sin(2 * np.pi * np.cumsum(growl * wob) / SR)) * np.abs(np.sin(2 * np.pi * np.cumsum(growl * wob) / SR)) ** .4; y *= am; mv = .75 + .5 * np.sin(np.pi * k); z = np.zeros(n)
    for i, (fc, g) in enumerate(forms): a = s.bp(y, fc * .7, fc * 1.0); b = s.bp(y, fc * 1.0, fc * 1.5); w = np.clip(np.sin(np.pi * k), 0, 1); z += (a * (1 - w) + b * w) * g
    sub = np.sin(2 * np.pi * np.cumsum(np.maximum(f * .5, 30)) / SR) * .8; z = np.tanh((z * 3 * grit + sub + high * s.bp(r.normal(0, 1, n), 3000, 9000) * am) * env * 1.8); m = s.Mix(secs + 1.2); m.add('a', 0, z, 1, -.15); m.add('a', .012, z, .8, .3); write(fin(m, .92, .35, 1.8), f'{out}/roar-{name}.m4a', 80, False)
roar('moon', 118, 46, 2.0, ((420, 1), (900, .9), (2300, .5)), 31, 1.4, 1, .12); roar('storm', 74, 32, 2.4, ((260, 1.2), (620, .8), (1500, .35)), 19, 1.6, 2, .05); roar('drill', 160, 90, 1.7, ((700, 1), (1800, 1), (3600, .6)), 62, 2.0, 3, .25); roar('scrib', 240, 110, 1.4, ((600, .8), (1400, 1), (3000, .8)), 44, 1.3, 4, .3); roar('eater', 96, 40, 2.6, ((330, 1), (800, 1), (1900, .7)), 26, 1.5, 5, .16)
print('ok')
