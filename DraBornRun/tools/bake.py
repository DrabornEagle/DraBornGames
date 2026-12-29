# Motor çıktısını oyuna hazırlar: python3 tools/bake.py  → src/art/*.webp, public/icon-*.png
from PIL import Image, ImageFilter, ImageChops, ImageEnhance
import numpy as np, os
B = '.dev/bake/'; A = 'src/art/'; os.makedirs(A, exist_ok=True)
def contour(im, px, col, blur=0.8):
    a = im.split()[3]; g = a.filter(ImageFilter.MaxFilter(px * 2 + 1)).filter(ImageFilter.GaussianBlur(blur)); o = Image.new('RGBA', im.size, col + (0,)); o.putalpha(g); o.alpha_composite(im); return o
def bit(c, n, k, lv=5):
    s = c.resize((n, n), Image.BOX); a = np.asarray(s).astype(float); al = a[..., 3] > 120; rgb = np.clip(a[..., :3] / np.maximum(a[..., 3:4], 1) * 255 * k, 0, 255); q = np.round(rgb / 255 * lv) / lv * 255; out = np.zeros((n, n, 4), np.uint8); out[..., :3] = q; out[..., 3] = al * 255
    p = np.pad(al, 1); nb = p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]; e = nb & ~al; out[e] = (27, 15, 82, 255); return Image.fromarray(out)
S = 256; O = 192; src = Image.open(B + 'logo.png').convert('RGBA'); rows = ['premium', 'brick', 'bit8', 'clay', 'neon', 'hand', 'lowpoly', 'highpoly']; sheet = Image.new('RGBA', (O * 10, O * len(rows)))
for j, r in enumerate(rows):
    for i in range(10):
        c = src.crop((i * S, j * S, i * S + S, j * S + S)); c = c.crop((8, 8, S - 8, S - 8))
        if r == 'bit8': c = bit(c, 32, 1.75).resize((O, O), Image.NEAREST)
        else:
            c = c.resize((O, O), Image.LANCZOS)
            if r == 'neon':
                g = Image.new('RGBA', c.size, (20, 8, 60, 0)); a = c.split()[3]; gl = c.filter(ImageFilter.GaussianBlur(7)); gl.putalpha(a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(5)).point(lambda v: int(v * 0.8))); g.alpha_composite(ImageEnhance.Brightness(gl).enhance(1.5)); g.alpha_composite(ImageEnhance.Brightness(c).enhance(1.25)); c = g
            elif r == 'hand': c = contour(c, 4, (22, 16, 48), 0.6)
            else: c = contour(c, 2, (27, 15, 82))
        sheet.paste(c, (i * O, j * O))
sheet.save(A + 'logo.webp', quality=88, method=6)
def crop(name, n, h, w2, h2, out, px):
    im = Image.open(B + name).convert('RGBA'); w = im.width // n; s = Image.new('RGBA', (w2 * n, h2))
    for i in range(n): s.paste(contour(im.crop((i * w, 0, i * w + w, h)).resize((w2, h2), Image.LANCZOS), px, (27, 15, 82)), (i * w2, 0))
    s.save(A + out, quality=86, method=6)
crop('hero.png', 6, 640, 320, 400, 'heroes.webp', 2); crop('boss.png', 5, 512, 256, 256, 'bosses.webp', 2)
for f in sorted(os.listdir(B)):
    if f.startswith('lv-'):
        im = Image.open(B + f).convert('RGB'); m = np.asarray(im.convert('L')).mean(1); t = 0
        while m[t] < 8: t += 1
        if t: c = t + 2; k = round(im.width * c / im.height); im = im.crop((k, c, im.width - k, im.height - c)) # sinema stilinin siyah bandı kapakta görünmesin
        im.resize((640, 400), Image.LANCZOS).save(A + f[:-3] + 'webp', quality=80, method=6)
