"""Besteleri düzenle, karıştır, m4a olarak yaz.  python3 render.py out_dir [ad ...]"""
import sys, os, subprocess, zlib, numpy as np
from multiprocessing import Pool
import synth as s, songs
from check import parse
SR = s.SR
def chords(song):
    out = []; key, sc = song['key'], song['sc']
    for i, c in enumerate(song['ch'].split()):
        fl = c[0] == 'b'; c2 = c[1:] if fl else c; d = int(c2[0]) - 1; q = c2[1:]; sh = 1 if q.startswith('#') else 0; q = q.lstrip('#')
        root = sc[d] + sh; tri = [sc[(d + k) % 7] + 12 * ((d + k) // 7) + (0 if k else sh) for k in (0, 2, 4)]
        if fl: root = {7: 10, 3: 3, 6: 8}[d + 1]; tri = [root, root + 4, root + 7]
        iv = {'M': (0, 4, 7), 'm': (0, 3, 7), 's': (0, 5, 7), 'o': (0, 3, 6), '7': (0, 4, 7, 10)}.get(q)
        if iv: tri = [root + k for k in iv]
        out.append((root, [t % 12 for t in tri]))
    return out
class A:
    """Ortak aranjman bağlamı"""
    def __init__(a, song, bars):
        a.s = song; a.st = 60 / song['bpm'] / 4; a.bars = bars; a.key = song['key']; a.m = s.Mix(bars * 16 * a.st); a.ch = chords(song); a.feel = song.get('feel', 'drive'); a.r = np.random.default_rng(zlib.crc32(song['ch'].encode()))
        a.sw = {'swing': .34, 'shuffle': .3}.get(a.feel, 0)
    def t(a, pos): # vuruş içi salınım
        b = pos % 4; w = a.sw; return (pos + (w if b == 2 else w * .5 if b in (1, 3) else 0) * (1 if a.sw else 0)) * a.st
    def n(a, bus, f, pos, g=1, pan=0, hum=.0): a.m.add(bus, a.t(pos) + (a.r.normal(0, hum) if hum else 0), f, g, pan)
    def voic(a, bar, lo): # akoru lo üstüne en yakın kapalı konumda diz
        r, pcs = a.ch[bar]; return sorted(lo + ((a.key + p - lo) % 12) for p in pcs)
    def bass(a, bar, lo): return lo + ((a.key + a.ch[bar][0] - lo) % 12)
    def dr(a, bus, f, pat, bar, g=1.0, pan=0, v=None):
        for i, c in enumerate(pat.replace(' ', '')):
            if c != '.': a.n(bus, f, bar * 16 + i, g * {'x': 1, 'X': 1.2, 'o': .6, '-': .32}[c] * (1 + a.r.normal(0, .04)), pan)
def fit(m, lo, hi):
    while m < lo: m += 12
    while m > hi: m -= 12
    return m
GROOVE = {  # davul, trampet, zil
 'drive': ('x...x...x...x.o.', '....x.......x...', 'x.-.x.-.x.-.x.-.'), 'bounce': ('x..o..x.x..o....', '....x.......x..-', '..x...x...x...x-'), 'machine': ('x..x..x...x.x...', '....x..-....x...', 'x-x-x-xxx-x-x-xx'), 'synth': ('x...x...x...x...', '....x.......x...', '..x...x...x...x.'),
 'dark': ('x.....x...x.....', '........x.......', 'x...-...x...-...'), 'swing': ('x.......x.o.....', '....x.......x...', 'x...x.x.x...x.x.'), 'eerie': ('x.........o.....', '........x.......', '....-.......-...'), 'shuffle': ('x.....x.x.......', '....x.......x.-.', 'x.x.x.x.x.x.x.x.'), 'gallop': ('x.xxx.xxx.xxx.xx', '....X.......X...', 'x.x.x.x.x.x.x.x.'), 'float': ('x.........x.....', '........x.......', '..-...-...-...-.')}
def lift(k, bars): return k >= bars // 2

def chip(a, ev):
    K, S, H = GROOVE[a.feel]; hiM = [fit(p, 62, 86) for _, _, p in ev]
    for (b, l, p) in ev: g = 1; q = a.key and fit(p + 12, 64, 91); f = s.nes_lead(q, l * a.st * .92, .25 if b < 128 else .5); a.n('lead', f, b, .95, -.08); a.n('lead', s.nes_lead(q, l * a.st * .8, .125), b + 3, .22, .35)
    for bar in range(a.bars):
        v = a.voic(bar, 60); seq = (v + [v[0] + 12])
        for i in range(16): a.n('arp', s.nes_arp(seq[i % len(seq)] + (12 if bar >= 8 and i % 8 > 3 else 0), a.st * .9), bar * 16 + i, .5 if i % 4 else .68, .25)
        r = a.bass(bar, 36); pat = {'bounce': 'r.o.r.o.r.o.r5o.', 'gallop': 'r.rrr.rrr.rrr.55', 'swing': 'r...5...r...5.o.', 'machine': 'r.rr..o.r.r.o.5.'}.get(a.feel, 'r.r.o.r.r.r.o.5.')
        for i, c in enumerate(pat):
            if c != '.': a.n('bass', s.nes_tri(r + {'r': 0, 'o': 12, '5': 7}[c], a.st * 1.7), bar * 16 + i, 1)
        fill = bar % 8 == 7; a.dr('dr', s.nes_kick(), K, bar, .8); a.dr('dr', s.nes_snare(), S if not fill else '....x...x.x.xxxx', bar, .85); a.dr('dr', s.nes_hat(), 'x.x-x.x-x.x-x.x-', bar, .8, .15)
    d = a.m.d; return d['lead'] + d['arp'] * .8 + d['bass'] * 1.05 + d['dr'] * .95 + s.echo(d['lead'], a.st * 3, .3, 2, 5000) * .35, -16.5

def snes(a, ev):
    K, S, H = GROOVE[a.feel]; dark = a.feel in ('dark', 'eerie', 'gallop')
    for (b, l, p) in ev:
        q = fit(p + 12, 66, 88); ins = s.snes_lead if b < 128 else s.snes_brass; a.n('lead', ins(q if ins is s.snes_lead else fit(q, 60, 80), l * a.st * .95), b, .95 if ins is s.snes_lead else 1.0, -.05)
        if b >= 128: a.n('lead', s.snes_lead(q, l * a.st * .95), b, .4, .2)
        if b >= 64: a.n('lead', s.snes_strings(fit(q - 12, 55, 74), l * a.st), b, .5, .3)
    for bar in range(a.bars):
        v = a.voic(bar, 55)
        for i, p in enumerate(v): a.n('pad', s.snes_strings(p, 15.5 * a.st), bar * 16, .62, (i - 1) * .5)
        ar = v + [v[0] + 12, v[1] + 12, v[0] + 12]; stp = 1 if a.feel in ('gallop', 'drive') else 2
        for i in range(0, 16, stp): a.n('harp', s.snes_harp(ar[(i // stp) % len(ar)] + 12, .4), bar * 16 + i, .42 if i % 4 else .55, np.sin(i * .8) * .5)
        r = a.bass(bar, 33); pat = {'gallop': 'r.rrr.rrr.rrr.5o', 'dark': 'r.....r...r...2.', 'eerie': 'r.....r.....5...', 'swing': 'r...5...r...5...', 'float': 'r.......5.......'}.get(a.feel, 'r..r..o.r..r..5.')
        for i, c in enumerate(pat):
            if c != '.': a.n('bass', s.snes_bass(r + {'r': 0, 'o': 12, '5': 7, '2': 1}[c], a.st * 1.9), bar * 16 + i, 1)
        fill = bar % 8 == 7; a.dr('dr', s.crush(s.softkick(), 14000), K, bar, 1.1); a.dr('dr', s.crush(s.snare(), 14000), S if not fill else '....x..xx.xxX.XX', bar, .9); a.dr('dr', s.crush(s.hat(), 16000), H, bar, .8, .2)
        if bar % 8 == 0: a.n('dr', s.crush(s.cymb(1.6), 16000), bar * 16, .7, -.3)
    d = a.m.d; wet = d['lead'] * .55 + d['harp'] * .6 + d['pad'] * .35 + d['dr'] * .12; return d['lead'] * .95 + d['pad'] * .75 + d['harp'] * .8 + d['bass'] * .95 + d['dr'] + s.echo(wet, a.st * 3, .42, 5, 3600) * .55, -16

def orch(a, ev):
    eer = a.feel in ('eerie', 'float')
    for (b, l, p) in ev:
        q = fit(p + 12, 67, 91); sec = b // 64; L = l * a.st
        if sec == 0: a.n('w', (s.celesta if eer else s.flute)(q, L), b, .95, .12); a.n('w', s.flute(q, L), b, .35, .2) if eer else None
        if sec == 1: a.n('w', s.flute(q, L), b, .6, .12); a.n('st', s.strings(fit(q - 12, 60, 80), L, 1.1), b, 1.1, -.25)
        if sec >= 2: a.n('st', s.strings(q, L, 1.2), b, 1.0, -.35); a.n('st', s.strings(q - 12, L, 1.2), b, 1.0, -.2); a.n('br', (s.horn if eer else s.brass)(fit(q - 12, 55, 77), L), b, 1.05 if not eer else .8, .15)
        if sec == 3: a.n('w', s.flute(min(q + 12, 96), L), b, .3, .3); a.n('ch', s.choir(fit(q - 12, 60, 79), L), b, .75, 0)
    for bar in range(a.bars):
        sec = bar // 4; v = a.voic(bar, 55); r = a.bass(bar, 36)
        for i, p in enumerate(v): a.n('st', s.strings(p, 15.8 * a.st, .7), bar * 16, (.5, .55, .6, .62)[sec], (i - 1) * .55); a.n('ch', s.choir(p + (12 if sec == 3 else 0), 15.8 * a.st, bar % 2), bar * 16, (.18, .28, .45, .62)[sec], (i - 1) * .4) if eer or sec > 1 else None
        a.n('lo', s.strings(r, 15.8 * a.st, .6), bar * 16, .85, .3); a.n('lo', s.strings(r - 12, 15.8 * a.st, .5), bar * 16, .7, .35)
        ar = v + [v[0] + 12, v[1] + 12, v[2] + 12, v[1] + 12, v[0] + 12, v[2]]
        if eer:
            for i in range(0, 16, 2): a.n('w', s.celesta(ar[(i // 2) % 8] + 12), bar * 16 + i, .32, np.sin(i) * .5)
            if bar % 2 == 0: a.n('dr', s.timp(fit(r, 36, 47)), bar * 16, .5)
            if sec == 3: a.dr('dr', s.taiko(1), 'x.....x...x.....', bar, .45)
        else:
            pat = 'x.xxx.xxx.xxx.xx' if sec > 1 else 'x.x.x.x.x.x.x.x.'
            for i, c in enumerate(pat):
                if c == 'x': a.n('st', s.spicc(v[(i // 2) % len(v)] , .1), bar * 16 + i, .62 if i % 4 == 0 else .4, -.4); a.n('lo', s.spicc(r + 12, .1), bar * 16 + i, .5 if i % 4 == 0 else .3, .4)
            if sec: a.dr('dr', s.taiko(1), 'x.....x.x.....x.' if sec > 1 else 'x.......x.......', bar, .75); a.dr('dr', s.taiko(0), '....x..x....x.xx', bar, .42, -.3)
            if sec > 1:
                for i, p in enumerate(v): a.n('br', s.horn(p, 15 * a.st), bar * 16, .5, .3 + i * .1)
        if bar % 4 == 3: a.n('dr', s.cymb(4 * a.st * 2, 1), bar * 16 + 8, .5); a.dr('dr', s.timp(fit(r, 38, 49)), '........o.o.x.xx', bar, .42)
        if bar % 4 == 0 and bar: a.n('dr', s.cymb(2.6), bar * 16, .62, .2)
    d = a.m.d; dry = d['w'] * .85 + d['st'] * .95 + d.get('br', 0) * .8 + d['lo'] * .8 + d['dr'] * .9 + d['ch'] * .8; wet = d['w'] * .8 + d['st'] * .7 + d.get('br', 0) * .7 + d['lo'] * .25 + d['dr'] * .4 + d['ch']; return dry + s.rfft_conv(wet, s.ir(2.6 if not eer else 3.6)) * .5, -17

def synth_(a, ev):
    ks = []
    for (b, l, p) in ev:
        q = fit(p + 12, 66, 88); L = l * a.st; a.n('lead', s.syn_lead(q, L), b, 1.0 if b >= 64 else .8, 0)
        if b >= 128: a.n('lead', s.syn_lead(q + 12, L), b, .3, .3); a.n('lead', s.supersaw(q - 12, L, 3000), b, .4, -.3)
    for bar in range(a.bars):
        v = a.voic(bar, 57); r = a.bass(bar, 33); hi = bar >= 8
        for i, p in enumerate(v): a.n('pad', s.supersaw(p, 15.6 * a.st, 2600 if hi else 1500), bar * 16, .6, (i - 1) * .7)
        for i in range(16): a.n('bass', s.syn_bass(r + (12 if i % 4 == 2 or i % 8 == 7 else 0), a.st * .85), bar * 16 + i, .95 if i % 4 == 0 else .75)
        ar = [v[0], v[1], v[2], v[0] + 12, v[1] + 12, v[2], v[0] + 12, v[1]]
        for i in range(16): a.n('arp', s.pluck(ar[(i * 3) % 8] + 12, .2), bar * 16 + i, .5 if (i * 3) % 4 else .75, .55 * (-1) ** i)
        for i in (0, 4, 8, 12): a.n('dr', s.kick808(), bar * 16 + i, 1); ks.append(a.t(bar * 16 + i))
        a.dr('dr', s.gsnare(), '....x.......x...' if bar % 4 != 3 else '....x.......x.xx', bar, 1); a.dr('dr', s.hat(1), '..x...x...x...x.', bar, .7, .2); a.dr('dr', s.hat(), 'xxxxxxxxxxxxxxxx' if hi else 'x.x.x.x.x.x.x.x.', bar, .4, -.2)
        if hi: a.dr('dr', s.clap(), '....x.......x...', bar, .7)
        if bar % 8 == 0: a.n('dr', s.cymb(2.4), bar * 16, .7)
    a.n('fx', s.riser(16 * a.st), 7 * 16, .5); a.n('fx', s.riser(16 * a.st), 15 * 16, .35)
    d = a.m.d; g = s.duck(a.m.n, ks, .62, .27); side = (d['pad'] * .85 + d['bass'] * .9 + d['arp'] * .75) * g; wet = d['lead'] * .6 + d['arp'] * .7 * g + d['pad'] * .4 * g + d['dr'] * .1; return side + d['lead'] * .95 + d['dr'] * .95 + d['fx'] * .5 + s.echo(d['lead'] * .5 + d['arp'] * .4, a.st * 3, .45, 4, 4200) * .5 + s.rfft_conv(wet, s.ir(2.0, 6500)) * .34, -15.5

def toy(a, ev):
    for (b, l, p) in ev:
        q = fit(p + 12, 69, 93); L = l * a.st; sec = b // 64
        a.n('lead', s.whistle(q, L * .92), b, .95 if sec % 2 == 0 else .55, .1, .004)
        if sec: a.n('lead', s.glock(min(q + 12, 100)), b, .5, -.3)
        if sec >= 2: a.n('lead', s.marimba(q - 12), b, .7, -.2)
    for bar in range(a.bars):
        v = a.voic(bar, 60); r = a.bass(bar, 36); hi = bar >= 8; fl = a.feel == 'float'
        strum = '..x...x...x...x.' if a.feel != 'float' else 'x.....x...x.....'
        for i, c in enumerate(strum):
            if c == 'x':
                for k, p in enumerate(v + [v[0] + 12]): a.m.add('uke', a.t(bar * 16 + i) + k * .011, s.uke(p), .42, -.35)
        for i, c in enumerate('r.......5.......' if fl else 'r...5...r...5.4.' if a.feel in ('swing', 'shuffle') else 'r..r..5.r..r..5.'):
            if c != '.': a.n('bass', s.ubass(r + {'r': 0, '5': 7, '4': 5}[c]), bar * 16 + i, 1.05)
        ar = [v[0], v[2], v[1] + 12, v[2]] if not hi else [v[0] + 12, v[1] + 12, v[2] + 12, v[1] + 12]
        for i in range(0, 16, 2): a.n('mar', (s.pizz if bar % 8 < 4 else s.marimba)(ar[(i // 2) % 4] + (0 if hi else 12)), bar * 16 + i, .55, .4 * np.sin(i))
        if not fl: a.dr('dr', s.softkick(), 'x.......x.......' if not hi else 'x.....x.x.......', bar, .7); a.dr('dr', s.brush(), '....x.......x...', bar, .8); a.dr('dr', s.woodb(1), '......x...x.....' if hi else '..............x.', bar, .55, .4); a.dr('dr', s.woodb(0), '...x............' if hi else '................'.replace('x', '.'), bar, .5, -.4)
        a.dr('dr', s.shaker(), 'x-o-x-o-x-o-x-o-', bar, .8 if hi else .5, .3)
    d = a.m.d; dry = d['lead'] + d['uke'] * .8 + d['bass'] + d['mar'] * .85 + d['dr']; return dry + s.rfft_conv(d['lead'] * .6 + d['uke'] * .3 + d['mar'] * .5 + d['dr'] * .15, s.ir(1.3 if a.feel != 'float' else 3.0, 6500)) * .42, -16.5

def pop(a, ev):
    K, S, H = GROOVE[a.feel]; ks = []
    for (b, l, p) in ev:
        q = fit(p + 12, 66, 88); L = l * a.st; sec = b // 64
        a.n('lead', s.marimba(q), b, .75); a.n('lead', s.snes_lead(q, L * .9), b, .38 if sec == 0 else .6, .1)
        if sec >= 2: a.n('lead', s.supersaw(q, L * .9, 3800), b, .5, -.15); a.n('lead', s.glock(min(q + 12, 98)), b, .3, .35)
    for bar in range(a.bars):
        v = a.voic(bar, 60); r = a.bass(bar, 33); hi = bar >= 8; dk = a.feel in ('dark', 'eerie')
        if not dk:
            for i, c in enumerate('x..x..x...x..x..' if hi else 'x.....x...x.....'):
                if c == 'x':
                    for k, p in enumerate(v): a.n('key', s.pluck(p, .3), bar * 16 + i, .62, (k - 1) * .4)
        else:
            for k, p in enumerate(v): a.n('key', s.strings(p, 15.6 * a.st, .6), bar * 16, .7, (k - 1) * .5)
        if hi:
            for k, p in enumerate(v): a.n('pad', s.supersaw(p, 15.6 * a.st, 1900), bar * 16, .36, (k - 1) * .7)
        for i, c in enumerate({'dark': 'r.....r...r..r..', 'bounce': 'r..o..r.r..o..5.', 'machine': 'r.rr..o.r.r.o.o.', 'eerie': 'r.....r.........', 'swing': 'r.....5.r.....5.'}.get(a.feel, 'r..r..r.r..r..o.')):
            if c != '.': a.n('bass', s.syn_bass(r + {'r': 0, 'o': 12, '5': 7}[c], a.st * 1.5), bar * 16 + i, .9)
        ar = [v[0] + 12, v[2], v[1] + 12, v[2] + 12]
        for i in range(0, 16, 1 if hi and not dk else 2): a.n('arp', s.uke(ar[i % 4] + (0 if i % 8 < 4 else 0)), bar * 16 + i, .34, .5 * (-1) ** (i // 2))
        a.dr('dr', s.kick808(), K, bar, .82)
        for i, c in enumerate(K):
            if c in 'xX': ks.append(a.t(bar * 16 + i))
        fill = bar % 8 == 7; a.dr('dr', s.snare(), S if not fill else '....x...x.xxxxXX', bar, .72); a.dr('dr', s.clap(), S.replace('-', '.').replace('o', '.'), bar, .75 if hi else .3); a.dr('dr', s.hat(), H, bar, .8, .22); a.dr('dr', s.shaker(), 'x-x-x-x-x-x-x-x-', bar, .5, -.3)
        if a.feel == 'machine': a.dr('dr', s.woodb(0), 'x.....x..x......', bar, .6, -.4); a.dr('dr', s.woodb(1), '...x........x...', bar, .5, .4)
        if bar % 8 == 0: a.n('dr', s.cymb(2.0), bar * 16, .55)
    d = a.m.d; g = s.duck(a.m.n, ks, .4, .2); z = np.zeros((2, a.m.n)); pad = d.get('pad', z); side = (d['key'] * .8 + pad * .8 + d['bass'] * .95 + d['arp'] * .7) * g; return side + d['lead'] + d['dr'] + s.echo(d['lead'] * .5, a.st * 3, .35, 3, 4500) * .4 + s.rfft_conv(d['lead'] * .4 + d['key'] * .4 + d['arp'] * .4 + pad * .4 + d['dr'] * .1, s.ir(1.5, 6500)) * .32, -15.5

def boss(a, ev, song):
    col = song['color']; key = a.key; riff, _ = parse(song['riff'], song['sc'], 0); ks = []; E = 28 + (key - 28) % 12
    for bar in range(24):
        sec = bar // 8; root = a.ch[bar][0]; v = a.voic(bar, 55); base = E + root % 12
        for (p, l, iv) in riff: a.n('gtr', s.gtr(base + iv if base + iv < 52 else base + iv - 12, l * a.st * .95, 1 if l == 1 else 0), bar * 16 + p, .62 if sec != 1 else .5, -.72); a.n('gtr', s.gtr(base + iv if base + iv < 52 else base + iv - 12, l * a.st * .93, 1 if l == 1 else 0), bar * 16 + p, .62 if sec != 1 else .5, .74); a.n('bass', s.syn_bass(fit(base + iv, 28, 45), l * a.st * .9), bar * 16 + p, .95)
        K = {'metal': 'x.xxx.xxx.xxx.xx', 'storm': 'x..xx.x.x..xx.xx', 'horror': 'x.x.xxx.x.x.xxxx', 'mad': 'x...x...x...x...', 'final': 'x.x.x.x.x.x.x.x.'}[col] if sec else 'x.....x.x.....x.'; S = {'mad': '..x...x...x...x.', 'final': '....X.......X...'}.get(col, '....X.......X...') if bar % 8 != 7 else '....X...x.x.XxXX'
        if sec == 2 and col != 'mad': K = 'xxxxxxxxxxxxxxxx' if bar % 2 else 'x.xxx.xxxxxxx.xx'
        a.dr('dr', s.mkick(), K, bar, .8); a.dr('dr', s.msnare(), S, bar, .95); a.dr('dr', s.hat(1), 'x...x...x...x...', bar, .8, .3); a.dr('dr', s.taiko(1), 'x.....x.....x...', bar, .7); a.dr('dr', s.taiko(0), '..x.....x.x...x.' if sec else '................', bar, .4, -.4)
        if bar % 4 == 0: a.n('dr', s.cymb(2.4), bar * 16, .95, -.2)
        if bar % 8 == 7: a.n('dr', s.cymb(8 * a.st, 1), bar * 16 + 8, .6)
        # yaylı motoru
        ar = [v[0], v[1], v[2], v[1]] if col != 'mad' else [v[0], v[0] + 1, v[1], v[2]]
        for i in range(16): a.n('st', s.spicc(ar[i % 4] + 12, .1), bar * 16 + i, .75 if i % 4 == 0 else .5, -.35); a.n('st', s.spicc(ar[(i + 2) % 4] + 24, .1), bar * 16 + i, .3, .4) if sec else None
        for i, p in enumerate(v): a.n('ch', s.choir(p + (12 if sec == 2 else 0), 15 * a.st, (0, 1, 0)[sec]), bar * 16, (.55, .5, .95)[sec], (i - 1) * .5); a.n('br', s.horn(p, 15 * a.st), bar * 16, .5, .2) if sec else None
        if sec == 0 and bar % 2 == 0: a.n('br', s.hitstab(fit(a.key + root, 36, 47)), bar * 16, .75); a.n('br', s.hitstab(fit(a.key + root, 36, 47)), bar * 16 + (6 if col != 'horror' else 7), .5)
        if col == 'horror': a.n('w', s.celesta(fit(v[(bar * 2) % 3] + 24, 74, 92)), bar * 16 + 4, .5, .4); a.n('w', s.celesta(fit(v[(bar + 1) % 3] + 25, 74, 92)), bar * 16 + 10, .35, -.4)
        if col == 'mad':
            for i in range(0, 16, 2): a.n('w', s.pizz(v[i // 2 % 3] + 24), bar * 16 + i + (1 if bar % 2 else 0), .5, .5 * (-1) ** (i // 2))
        if col == 'metal': a.dr('dr', s.woodb(1), 'x..x..x.x..x..x.', bar, .45, .5)
    for (b, l, p) in ev:
        for sec, up in ((1, 24), (2, 24)):
            q = fit(p + up, 60, 79); L = l * a.st; at = sec * 128 + b; a.n('br', s.brass(q, L, 1.25), at, 1.25, .1); a.n('br', s.brass(q - 12, L, 1.2), at, .8, -.15)
            if sec == 2: a.n('st', s.strings(q + 12, L, 1.3), at, 1.3, -.3); a.n('ch', s.choir(q, L, 0), at, 1.1, .1); a.n('lead', s.syn_lead(q + 12, L), at, .55, .25) if col in ('final', 'metal', 'mad') else None
    a.n('fx', s.riser(32 * a.st), 6 * 16, .6); a.n('fx', s.riser(16 * a.st), 15 * 16, .6); a.n('fx', s.riser(16 * a.st), 23 * 16, .5)
    d = a.m.d; z = np.zeros((2, a.m.n)); g = lambda k: d.get(k, z); dry = g('gtr') * .72 + g('bass') * .7 + g('dr') + g('st') * .75 + g('ch') * .85 + g('br') * .9 + g('w') * .8 + g('lead') * .8 + g('fx') * .6; wet = g('st') * .5 + g('ch') + g('br') * .6 + g('w') * .7 + g('dr') * .18 + g('lead') * .4 + g('fx') * .3; return dry + s.rfft_conv(wet, s.ir(2.2, 5600)) * .46, -13.5
FAM = dict(chip=chip, snes=snes, orch=orch, synth=synth_, toy=toy, pop=pop)

def write(x, path, kb, pad=True):
    if pad: P = SR // 2; x = np.concatenate([x[:, -P:], x, x[:, :P]], 1)
    pcm = (np.clip(x, -1, 1).T * 32767).astype('<i2').tobytes(); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', f'{kb}k', '-movflags', '+faststart', path], input=pcm, check=True)
def job(j):
    out, name, fam = j
    if fam == 'boss': song = songs.BOSS[name]; a = A({**song}, 24); ev, _ = parse(song['mel'], song['sc'], song['key']); x, lv = boss(a, ev, song); fn = f'boss-{name}'; secs = 24 * 16 * a.st
    else: song = songs.SONGS[name]; a = A(song, 16); ev, _ = parse(song['mel'], song['sc'], song['key']); x, lv = FAM[fam](a, ev); fn = f'{name}-{fam}'; secs = 16 * 16 * a.st
    if not np.isfinite(x).all(): raise SystemExit('NaN ' + fn)
    x = s.master(x, lv); write(x, f'{out}/{fn}.m4a', 80 if fam not in ('chip',) else 64); sp = np.abs(np.fft.rfft(x.mean(0))) ** 2; fr = np.fft.rfftfreq(x.shape[1], 1 / SR); tot = sp.sum(); B = [sp[(fr >= lo) & (fr < hi)].sum() / tot * 100 for lo, hi in ((20, 120), (120, 400), (400, 1500), (1500, 5000), (5000, 20000))]
    return f'{fn:16s} {secs:6.2f}s rms {20 * np.log10(np.sqrt((x ** 2).mean())):6.1f} tepe {np.abs(x).max():.2f} bant% ' + ' '.join(f'{b:4.0f}' for b in B) + f'  {os.path.getsize(f"{out}/{fn}.m4a") // 1024}KB'
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); J = [(out, n, f) for n, fs in songs.USE.items() for f in fs.split()] + [(out, b, 'boss') for b in songs.BOSS]; w = sys.argv[2:]; J = [j for j in J if not w or f'{j[1]}-{j[2]}' in w or j[1] in w or j[2] in w]
    with Pool(4) as p:
        for r in p.imap_unordered(job, J): print(r, flush=True)
