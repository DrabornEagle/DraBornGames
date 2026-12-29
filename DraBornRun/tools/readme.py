# README için hareketli SVG'ler: düğmeler, koşu yolu, kahraman sırası. python tools/readme.py  (fonttools, brotli, pillow gerekir)
import base64, io, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from PIL import Image
K = 'node_modules/@fontsource/kanit/files/kanit-%s-%d-normal.woff2'; F = {w: [TTFont(K % (s, w)) for s in ('latin', 'latin-ext')] for w in (600, 800)}; os.makedirs('docs/img', exist_ok=True)
def text(t, x, y, size, w=800, fill='#fff', anchor='start'):
    d, cx = [], 0
    for ch in t:
        f = next((f for f in F[w] if ord(ch) in f.getBestCmap()), F[w][0]); g = f.getBestCmap().get(ord(ch), 'space'); gs = f.getGlyphSet(); k = size / f['head'].unitsPerEm; p = SVGPathPen(gs, lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')); gs[g].draw(TransformPen(p, (k, 0, 0, -k, cx, 0))); d.append(p.getCommands()); cx += gs[g].width * k
    x -= cx / 2 if anchor == 'middle' else 0; return f'<path transform="translate({x:.1f} {y})" fill="{fill}" d="{"".join(d)}"/>', cx
RM = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'
def drips(w, r): # buzlu üst kenar
    s, x, i = f'M0 {r}Q0 0 {r} 0H{w - r}Q{w} 0 {w} {r}V18', w, 0; H = [10, 16, 8, 13, 19, 9, 14, 7, 17, 11]
    while x > 0: n = max(0, x - 22); s += f'Q{x - 5.5} {8 + H[i % 10]} {x - 11} {8 + H[i % 10]}T{n} 14'; x = n; i += 1
    return s + 'Z'
def button(name, label, sub, c1, c2, side, ink, icon):
    w, h = 340, 104; a, _ = text(label, 92, 50, 28, 800, ink); b, _ = text(sub, 92, 74, 15.5, 600, ink)
    open(f'docs/img/{name}.svg', 'w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{label}. {sub}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient><linearGradient id="s"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="c"><rect width="{w}" height="88" rx="16"/></clipPath></defs><style>.b{{animation:b 3.2s ease-in-out infinite}}.s{{animation:s 3.2s ease-in-out infinite}}.i{{animation:i 1.6s ease-in-out infinite;transform-origin:50px 48px}}@keyframes b{{50%{{transform:translateY(4px)}}}}@keyframes s{{0%,55%{{transform:translateX(-140px)}}90%,to{{transform:translateX(460px)}}}}@keyframes i{{50%{{transform:scale(1.12)}}}}{RM}</style><rect y="14" width="{w}" height="90" rx="16" fill="{side}"/><g class="b"><g clip-path="url(#c)"><rect width="{w}" height="88" fill="url(#g)"/><path d="{drips(w, 16)}" fill="#fff" fill-opacity=".72"/><g class="s"><path d="M0 -10h60l-34 110h-60z" fill="url(#s)"/></g></g><g class="i" fill="{ink}">{icon}</g>{a}{b}</g></svg>''')
button('oyna', 'Tarayıcıda oyna', 'Kurulum yok, hemen koş', '#ffdc5e', '#ffab1f', '#b36100', '#4a2400', '<path d="M36 30q0-5 5-3l26 17q4 4 0 8l-26 17q-5 2-5-3z"/>')
button('indir', 'Android için indir', 'APK, Android 8 ve üstü', '#6ff5dc', '#22c9a8', '#0b7a66', '#04382f', '<path d="M44 26h12v18h12l-18 20-18-20h12zM31 68h38v7H31z"/>')
def emb(im, q=80): b = io.BytesIO(); im.save(b, 'WEBP', quality=q); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
A = Image.open('src/art/heroes.webp').convert('RGBA'); cw, ch = A.width // 6, A.height; cells = [A.crop((i * cw, 0, i * cw + cw, ch)) for i in range(6)]
# koşu yolu: kahraman her karoda başka bir çizim stiline basar
W, H = 1000, 96; T = [('#5fcf4d', '#8a5a34'), ('#ffd23c', '#e0452f'), ('#4ab83c', '#7a4522'), ('#7fd45f', '#e07a3c'), ('#12061f', '#ff2fd0'), ('#f7f2e4', '#d8cfb6'), ('#58d6a8', '#2f8f86'), ('#8a5cff', '#4d2bb0'), ('#dff4ff', '#6fb7e8'), ('#5fcf4d', '#8a5a34')]; g = ''
for i, (t, s) in enumerate(T): x = i * 100; g += f'<rect x="{x + 2}" y="66" width="96" height="26" rx="{[2, 3, 0, 12, 1, 2, 0, 8, 10, 2][i]}" fill="{s}"/><rect x="{x + 2}" y="60" width="96" height="14" rx="{[2, 3, 0, 7, 1, 2, 0, 7, 7, 2][i]}" fill="{t}"' + (' stroke="#1ee8ff" stroke-width="2"' if i == 4 else ' stroke="#2b2b33" stroke-width="2.4"' if i == 5 else '') + '/>' + (''.join(f'<rect x="{x + 12 + j * 23}" y="55" width="13" height="6" rx="2" fill="{t}"/>' for j in range(4)) if i == 1 else '')
run = emb(cells[0].resize((120, 150), Image.LANCZOS), 82); gem = ''.join(f'<path class="g" style="animation-delay:{-i * .4:.1f}s" d="M{i * 100 + 100} 22l8 11-8 13-8-13z" fill="#4be9ff" stroke="#fff" stroke-opacity=".7"/>' for i in range(9))
open('docs/img/yol.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -18 {W} {H + 18}" aria-hidden="true"><style>.r{{animation:r 9s linear infinite}}.j{{animation:j .9s cubic-bezier(.3,0,.7,1) infinite alternate}}.g{{animation:g 1.6s ease-in-out infinite}}@keyframes r{{from{{transform:translateX(-70px)}}to{{transform:translateX(1010px)}}}}@keyframes j{{from{{transform:translateY(0)}}to{{transform:translateY(-14px)}}}}@keyframes g{{50%{{transform:translateY(-5px)}}}}{RM}</style>{g}{gem}<g class="r"><g class="j"><image href="{run}" x="0" y="-6" width="56" height="70"/></g></g></svg>')
# kahramanlar
import re
N = re.findall(r"\w+: \{ name: '([^']+)'[^}]*?abil: '([^']+)'", open('src/ui/data.ts').read()); assert len(N) == 6, N
C = ['#ffb300', '#ff7ac8', '#6fe08a', '#ffd23c', '#ff3d8a', '#8fb7ff']; g = ''
for i, (n, _) in enumerate(N):
    x = 90 + i * 164; a, w_ = text(n, x, 262, 25, 800, '#fff', 'middle'); b, w_ = text(_, x, 285, 15, 600, C[i], 'middle'); g += f'<ellipse cx="{x}" cy="226" rx="52" ry="9" fill="#062842" fill-opacity=".55"/><g class="h" style="animation-delay:{-i * .27:.2f}s"><image href="{emb(cells[i].resize((240, 300), Image.LANCZOS), 80)}" x="{x - 78}" y="34" width="156" height="195"/></g>{a}{b}'
open('docs/img/kahramanlar.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 310" role="img" aria-label="Altı kahraman: Alaz, Lumi, Granit, Volt, Nyx ve Pofu"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="#2fa8f0"/><stop offset="1" stop-color="#0b5f9e"/></linearGradient></defs><style>.h{{animation:h 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}}@keyframes h{{0%,to{{transform:scale(1.03,.97)}}50%{{transform:translateY(-12px) scale(.98,1.03)}}}}{RM}</style><rect width="1000" height="310" rx="22" fill="url(#b)"/>{g}</svg>')
