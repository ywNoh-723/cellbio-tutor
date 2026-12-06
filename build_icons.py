"""Generate app icons (Pillow): a ring of five chapter-coloured arcs with chords, on deep ink.

  python build_icons.py
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent
INK = (18, 24, 32)
COLS = [(255, 138, 80), (79, 195, 215), (126, 166, 255), (247, 131, 172), (177, 151, 252)]


def draw(size, pad):
    s = 4
    S = size * s
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    c = S / 2
    r = (S - 2 * pad * s) / 2 * 0.78
    w = max(4, int(r * 0.16))
    gap = 9
    seg = 360 / 5
    pts = []
    for i, col in enumerate(COLS):
        a0 = -90 + i * seg + gap / 2
        a1 = a0 + seg - gap
        d.arc([c - r, c - r, c + r, c + r], a0, a1, fill=col, width=w)
        mid = math.radians((a0 + a1) / 2)
        pts.append((c + (r - w * 1.1) * math.cos(mid), c + (r - w * 1.1) * math.sin(mid), col))
    lw = max(3, int(w * 0.32))
    for i, j in [(0, 2), (1, 3), (2, 4), (3, 0)]:
        x0, y0, col = pts[i]
        x1, y1, _ = pts[j]
        steps = 60
        prev = None
        for t in range(steps + 1):
            u = t / steps
            x = (1 - u) ** 2 * x0 + 2 * (1 - u) * u * c + u ** 2 * x1
            y = (1 - u) ** 2 * y0 + 2 * (1 - u) * u * c + u ** 2 * y1
            if prev:
                d.line([prev, (x, y)], fill=col, width=lw)
            prev = (x, y)
    return im.resize((size, size), Image.LANCZOS)


out = ROOT / "icons"
out.mkdir(exist_ok=True)
draw(192, 14).save(out / "icon-192.png")
draw(512, 38).save(out / "icon-512.png")
draw(512, 92).save(out / "icon-maskable-512.png")
draw(180, 14).save(out / "apple-touch-icon.png")
print("icons written")
