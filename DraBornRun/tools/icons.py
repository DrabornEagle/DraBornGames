# Uygulama simgesi ve kapak: python3 tools/icons.py (tools/bake.mjs + tools/bake.py sonrasında)
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import os
os.makedirs('public', exist_ok=True); S = 1024
def bg(s):
    im = Image.new('RGB', (s, s), (8, 36, 51)); ims = ['blok', 'neon', 'kil', 'ay']; w = s // 4 + 6; m = Image.new('RGB', (s, s))
    layer = Image.new('RGBA', (s * 2, s * 2))
    for i, n in enumerate(ims):
        a = Image.open(f'src/art/lv-{n}.webp').convert('RGB'); a = ImageEnhance.Color(a).enhance(1.35); h = int(s * 1.3); a = a.resize((int(h * 1.6), h), Image.LANCZOS); x = (a.width - w) // 2; strip = a.crop((x, 0, x + w, h)).convert('RGBA'); layer.paste(strip, (s // 2 + i * (w + s // 90) - s // 40, s // 3))
    layer = layer.rotate(9, resample=Image.BICUBIC, center=(s, s)).crop((s // 2, s // 2, s // 2 + s, s // 2 + s)); im.paste(layer, (0, 0), layer)
    g = Image.new('L', (1, s)); [g.putpixel((0, y), int(max(0, (y / s - .42)) / .58 * 200)) for y in range(s)]; im.paste(Image.new('RGB', (s, s), (8, 36, 51)), (0, 0), g.resize((s, s))); return im
def hero(s, k):
    H = Image.open('.dev/bake/hero.png').convert('RGBA').crop((0, 0, 512, 640)); b = H.getbbox(); H = H.crop(b); r = s * k / H.width; H = H.resize((int(H.width * r), int(H.height * r)), Image.LANCZOS); a = H.split()[3]; p = max(3, s // 90); pad = Image.new('RGBA', (H.width + p * 4, H.height + p * 4)); pad.paste(H, (p * 2, p * 2)); a = pad.split()[3].filter(ImageFilter.GaussianBlur(p * .8)).point(lambda v: max(0, min(255, int((v - 18) * 9)))); o = Image.new('RGBA', pad.size, (255, 255, 255, 0)); o.putalpha(a); o.alpha_composite(pad); return o
def compose(s, k, y):
    im = bg(s).convert('RGBA'); h = hero(s, k); x = (s - h.width) // 2; sh = Image.new('RGBA', im.size); m = Image.new('RGBA', h.size, (6, 40, 66, 170)); m.putalpha(h.split()[3].point(lambda v: int(v * .65))); sh.paste(m, (x, int(s * y) + s // 40), m); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(s // 45))); im.alpha_composite(h, (x, int(s * y))) if y >= 0 else im.paste(h, (x, int(s * y)), h); return im.convert('RGB')
full = compose(S, .92, .05)
for n in (192, 512): full.resize((n, n), Image.LANCZOS).save(f'public/icon-{n}.png', optimize=True)
A = 'android/app/src/main/res/'
for d, n in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    os.makedirs(A + 'mipmap-' + d, exist_ok=True); full.resize((int(48 * n),) * 2, Image.LANCZOS).save(A + f'mipmap-{d}/ic_launcher.png'); z = int(108 * n); bg(S).resize((z, z), Image.LANCZOS).save(A + f'mipmap-{d}/ic_bg.png'); f = Image.new('RGBA', (S, S)); h = hero(S, .56); f.paste(h, ((S - h.width) // 2, int(S * .2)), h); f.resize((z, z), Image.LANCZOS).save(A + f'mipmap-{d}/ic_fg.png')
if os.path.exists('.dev/kapak.png'): Image.open('.dev/kapak.png').convert('RGB').resize((1200, 630), Image.LANCZOS).save('public/kapak.jpg', quality=86)
