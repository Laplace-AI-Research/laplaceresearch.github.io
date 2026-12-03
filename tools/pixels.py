"""Pixel art for the homepage: sprites, tiled panels, hero blocks and footer stripes.

Everything is drawn on a square grid from small ASCII sprites and the Laplace
ramp (navy, blue, sky, pale, peach, amber, orange), so the files stay tiny and
deterministic. Writes SVGs to assets/pixels/.

Usage: python3 tools/pixels.py
"""
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "assets" / "pixels"

PAL = {
    "N": "#02338a", "B": "#1f5fd1", "S": "#7fb0f5", "P": "#d6e6fc",
    "O": "#eb6834", "A": "#f6a447", "C": "#fde3cf", "Y": "#ffd27a",
    "K": "#14161c", "W": "#ffffff", "G": "#e9e7df",
}

SPRITES = {
    "ball": [
        "......KKKK......",
        "....KKSSSSKK....",
        "...KSSWWSSSSK...",
        "..KSSWPSSSSSSK..",
        "..KSWPSSSSSBSK..",
        ".KSSPSSSSSBBSSK.",
        ".KSSSSSSSBBSSSK.",
        ".KSSSSSSBBSSSSK.",
        ".KSSSSSBBSSSSSK.",
        "..KSSSBBSSSSSK..",
        "..KSSSSSSSSSBK..",
        "...KBSSSSSSBK...",
        "....KKBBBBKK....",
        "...KOOOOOOOOK...",
        "..KOAAAAAAAAOK..",
        "..KKKKKKKKKKKK..",
    ],
    "seal": [
        ".KKKKKKKKKK.....",
        ".KWWWWWWWWKK....",
        ".KWPPPPPPWKWK...",
        ".KWWWWWWWWKKKK..",
        ".KWPPPPPPPPWWK..",
        ".KWWWWWWWWWWWK..",
        ".KWPPPPPPPPWWK..",
        ".KWWWWWWWWWWWK..",
        ".KWPPPPPWWOOOK..",
        ".KWWWWWWWOAAAOK.",
        ".KWPPPWWOAAWAAOK",
        ".KWWWWWWOAWAAAOK",
        ".KWWWWWWOAAAAAOK",
        ".KKKKKKKKOAAAOK.",
        ".........OKOKO..",
        "........OO...OO.",
    ],
    "forged": [
        ".KKKKKKKKKK.....",
        ".KWWWWWWWWKK....",
        ".KWPPPPPPWKWK...",
        ".KWWWWWWWWKKKK..",
        ".KWPPPPPPPPWWK..",
        ".KWWWWWWWWWWWK..",
        ".KWPPPPPPPPWWK..",
        ".KWWWWWWWWWWWK..",
        ".KWPPPPOWWWWOK..",
        ".KWWWWWWOWWOWK..",
        ".KWPPPWWWOOWWK..",
        ".KWWWWWWWOOWWK..",
        ".KWWWWWWOWWOWK..",
        ".KWWWWWOWWWWOK..",
        ".KKKKKKKKKKKKK..",
        "................",
    ],
    "compass": [
        ".....KKKKKK.....",
        "...KKWWWWWWKK...",
        "..KWWWWKWWWWWK..",
        ".KWWWWWWWWWOOWK.",
        ".KWWWWWWWWOOOWK.",
        "KWWWWWWWWOOOWWWK",
        "KWWWWWWWOOOWWWWK",
        "KKWWWWWWKOWWWWKK",
        "KWWWWWBBKWWWWWWK",
        "KWWWWBBBWWWWWWWK",
        "KWWWBBBWWWWWWWWK",
        ".KWBBBWWWWWWWWK.",
        ".KWBBWWWWWWWWWK.",
        "..KWWWWWKWWWWK..",
        "...KKWWWWWWKK...",
        ".....KKKKKK.....",
    ],
    "card": [
        "..KKKKKKKKKKKK..",
        "..KNNNNNNNNNNK..",
        "..KNAAAAAAAANK..",
        "..KNANNNNNNANK..",
        "..KNANNYYNNANK..",
        "..KNANNYYNNANK..",
        "..KNANYYYYNANK..",
        "..KNAYYYYYYANK..",
        "..KNANYYYYNANK..",
        "..KNANNYYNNANK..",
        "..KNANNYYNNANK..",
        "..KNANNNNNNANK..",
        "..KNAAAAAAAANK..",
        "..KNNNNNNNNNNK..",
        "..KKKKKKKKKKKK..",
        "................",
    ],
}


def rect(x, y, w, h, fill):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>'


def sprite(name, x0, y0, s):
    out = []
    for j, row in enumerate(SPRITES[name]):
        for i, ch in enumerate(row):
            if ch != ".":
                out.append(rect(x0 + i * s, y0 + j * s, s, s, PAL[ch]))
    return out


def write(name, w, h, body):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
           f'shape-rendering="crispEdges">' + "".join(body) + "</svg>\n")
    (OUT / name).write_text(svg)


def tiles(w, h, cell, base, tints, seed, density=0.35):
    rnd = random.Random(seed)
    out = [rect(0, 0, w, h, base)]
    for y in range(0, h, cell):
        for x in range(0, w, cell):
            if rnd.random() < density:
                out.append(rect(x, y, cell, cell, rnd.choice(tints)))
    return out


def card(x, y, w, h):
    return [rect(x - 2, y - 2, w + 4, h + 4, PAL["K"]), rect(x, y, w, h, PAL["W"])]


def reliability(x0, y0, cols, s):
    """Pixel reliability diagram: columns climbing the diagonal."""
    out = []
    for i in range(cols):
        hgt = i + 1 + (1 if i in (2, 5) else 0) - (1 if i == 7 else 0)
        for j in range(hgt):
            out.append(rect(x0 + i * s, y0 - (j + 1) * s, s - 2, s - 2, PAL["B"] if j < hgt - 1 else PAL["O"]))
    for i in range(cols):
        out.append(rect(x0 + i * s, y0 - (i + 1) * s - s // 2, s // 3, s // 3, PAL["K"]))
    return out


PANELS = {
    "oracle": dict(base=PAL["P"], tints=[PAL["S"], "#b5d1fa", PAL["B"], "#eef4fe"], sprite="ball"),
    "signet": dict(base=PAL["C"], tints=[PAL["A"], "#fbcfae", PAL["O"], "#fff1e6"], sprite="seal"),
    "conviction": dict(base="#c9d6f0", tints=[PAL["N"], PAL["B"], "#9db5e6", "#e3eaf8"], sprite="compass"),
    "tarot": dict(base="#fff0c9", tints=[PAL["Y"], PAL["A"], "#ffe4a3", PAL["O"]], sprite="card"),
    "forged": dict(base="#fbe3d6", tints=[PAL["O"], "#f6b59a", "#fff1e6", PAL["A"]], sprite="forged"),
}


def panel(name, seed):
    p = PANELS[name]
    W, H, cell = 640, 400, 40
    body = tiles(W, H, cell, p["base"], p["tints"], seed)
    body += card(200, 80, 240, 240)
    body += sprite(p["sprite"], 224, 104, 12)
    if name == "oracle":
        body += card(470, 230, 130, 130)
        body += reliability(482, 348, 8, 14)
    if name == "signet":
        body += card(40, 260, 120, 60)
        body += [rect(56, 280, 20, 20, "#2f9e5a"), rect(86, 284, 60, 12, PAL["P"])]
    if name == "conviction":
        body += card(480, 40, 120, 120)
        for i, v in enumerate([3, 5, 2, 6, 4]):
            body += [rect(492 + i * 22, 148 - v * 16, 16, v * 16, PAL["N"] if i % 2 else PAL["O"])]
    if name == "tarot":
        body += card(40, 60, 110, 150)
        body += sprite("card", 39, 70, 7)
    write(f"panel-{name}.svg", W, H, body)


def thumb(name, seed):
    p = PANELS[name]
    W, H, cell = 480, 300, 30
    body = tiles(W, H, cell, p["base"], p["tints"], seed, 0.3)
    body += card(150, 60, 180, 180)
    body += sprite(p["sprite"], 166, 76, 9)
    write(f"thumb-{name}.svg", W, H, body)


def hero_blocks():
    """Two clusters of ramp-coloured blocks for the hero's edges."""
    s = 48
    left = [(0, 4, "S"), (0, 5, "B"), (1, 5, "N"), (0, 6, "N"), (1, 6, "B"), (2, 6, "S"), (1, 3, "P")]
    right = [(3, 3, "A"), (3, 4, "O"), (2, 4, "A"), (3, 5, "O"), (2, 5, "O"), (1, 5, "Y"),
             (3, 6, "N"), (2, 6, "B"), (1, 6, "O"), (0, 6, "A"), (2, 1, "C")]
    write("hero-left.svg", 4 * s, 7 * s, [rect(x * s, y * s, s, s, PAL[c]) for x, y, c in left])
    body = [rect(x * s, y * s, s, s, PAL[c]) for x, y, c in right]
    body += sprite("ball", 3 * s + 4, 3 * s - 40, 2.5)
    write("hero-right.svg", 4 * s, 7 * s, body)


def inside(px, py, poly):
    c = False
    for i in range(len(poly)):
        x1, y1 = poly[i]
        x2, y2 = poly[i - 1]
        if (y1 > py) != (y2 > py) and px < (x2 - x1) * (py - y1) / (y2 - y1) + x1:
            c = not c
    return c


MARK = [(1000, 432), (1699, 1567.5), (1044.4, 1375.5), (1267.8, 1170.9), (301, 1567.5)]


def mark_cells(n):
    x0, x1, y0, y1 = 301, 1699, 432, 1567.5
    step = (x1 - x0) / n
    rows = int((y1 - y0) / step + 0.999)
    return [(i, j) for j in range(rows) for i in range(n)
            if inside(x0 + (i + 0.5) * step, y0 + (j + 0.5) * step, MARK)], rows


def pixel_mark():
    cells, rows = mark_cells(24)
    s = 10
    write("mark.svg", 24 * s, rows * s, [rect(i * s, j * s, s, s, PAL["K"]) for i, j in cells])


def footer():
    W, band = 1440, 72
    colours = [PAL["A"], PAL["O"], PAL["B"], PAL["N"]]
    body = [rect(0, 200 + k * band, W, band, c) for k, c in enumerate(colours)]
    cells, rows = mark_cells(20)
    s = 12
    x0, y0 = (W - 20 * s) // 2, 200 - rows * s + 4 * s
    body += [rect(x0 + i * s, y0 + j * s, s, s, PAL["K"]) for i, j in cells]
    body += sprite("ball", 180, 200 - 48, 3)
    H = 200 + 4 * band
    write("footer.svg", W, H, body)


def cover(name, panel_key, seed, extra=None):
    """Wide 3:2 cover for article heroes, model banners and research cards."""
    p = PANELS[panel_key]
    W, H, cell = 1600, 1067, 50
    body = tiles(W, H, cell, p["base"], p["tints"], seed, 0.32)
    body += card(1050, 383, 300, 300)
    body += sprite(p["sprite"], 1078, 411, 15)
    if extra == "reliability":
        body += card(1250, 600, 180, 180)
        body += reliability(1264, 766, 8, 20)
    if extra == "bars":
        body += card(820, 300, 170, 150)
        for i, v in enumerate([3, 5, 2, 6, 4]):
            body += [rect(838 + i * 28, 436 - v * 20, 20, v * 20, PAL["N"] if i % 2 else PAL["O"])]
    write(f"cover-{name}.svg", W, H, body)


def covers():
    cover("oracle", "oracle", 31, "reliability")
    cover("signet", "signet", 32)
    cover("forged", "forged", 33)
    cover("conviction", "conviction", 34, "bars")
    cover("convictionbench", "conviction", 35, "reliability")
    cover("tarot", "tarot", 36)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for k, name in enumerate(["oracle", "signet", "conviction", "tarot"]):
        panel(name, 11 + k)
    for k, name in enumerate(["oracle", "forged", "signet"]):
        thumb(name, 21 + k)
    hero_blocks(); pixel_mark(); footer(); covers()
