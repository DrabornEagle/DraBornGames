import songs, re
def parse(mel, sc, key):
    out = []; t = 0
    for bi, bar in enumerate(b for b in mel.replace('\n', ' | ').split('|') if b.strip()):
        s = 0
        for tok in bar.split():
            d, l = tok.rsplit('.', 1); l = int(l)
            if d != '-':
                m = re.match(r"(\d)([#b]?)([',]*)([#b]?)([',]*)$", d); assert m, tok; g = int(m[1]) - 1; acc = m[2] + m[4]; oc = m[3] + m[5]; p = key + sc[g] + (acc == '#') - (acc == 'b') + 12 * (oc.count("'") - oc.count(',')); out.append((bi * 16 + s, l, p))
            s += l
        assert s == 16, (bi, bar, s)
        t += 1
    return out, t
if __name__ == '__main__':
    for n, s in {**songs.SONGS, **{'boss_' + k: v for k, v in songs.BOSS.items()}}.items():
        try: ev, b = parse(s['mel'], s['sc'], s['key']); print(n, b, 'ölçü', len(ev), 'nota', min(e[2] for e in ev), max(e[2] for e in ev), 'akor', len(s['ch'].split()), 'rif', sum(int(t.split('.')[1]) for t in s.get('riff', '1.16').split()))
        except AssertionError as e: print('HATA', n, e)
