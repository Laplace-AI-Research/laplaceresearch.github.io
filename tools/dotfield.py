"""Generate the dot-field illustrations in assets/fields/.

Each field is a set of dots sampled from a forecasting curve family
(reliability curves, forecast paths, posterior contours, a lattice),
written as an SVG of zero-length round-capped strokes. Deterministic.

    python3 tools/dotfield.py
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "assets" / "fields"
NAVY = "#02338a"
BLUE = "#3d6fe0"
LIGHT = "#8fb0ff"
ORANGE = "#eb6834"
GREY = "#9aa1ad"


def svg(name, w, h, layers, bg=None):
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">']
    if bg:
        parts.append(f'<rect width="{w}" height="{h}" fill="{bg}"/>')
    for color, size, opacity, pts in layers:
        if not pts:
            continue
        d = "".join(f"M{x:.1f} {y:.1f}h0" for x, y in pts if -4 <= x <= w + 4 and -4 <= y <= h + 4)
        parts.append(f'<path d="{d}" stroke="{color}" stroke-width="{size}" stroke-linecap="round" opacity="{opacity}" fill="none"/>')
    parts.append("</svg>")
    OUT.joinpath(name).write_text("\n".join(parts) + "\n")
    print(name, OUT.joinpath(name).stat().st_size // 1024, "KB")


def hero():
    """Reliability curves relaxing onto the diagonal, seen as a sweeping sheet."""
    w, h = 1600, 440
    rng = random.Random(7)
    near, far, accent = [], [], []
    n_curves = 34
    for k in range(n_curves):
        t = k / (n_curves - 1)
        amp = 0.5 * (1 - t) ** 1.4
        steps = 110 + int(70 * t)
        phase = rng.random()
        for i in range(steps + 1):
            x = (i + phase) / steps
            if x > 1:
                continue
            observed = x + amp * math.sin(math.pi * x) * (1 - 0.4 * x)
            # perspective: rows further back are compressed and lifted
            depth = 0.35 + 0.65 * t
            px = -60 + x * (w + 120)
            py = h - 20 - (observed * 0.78 + 0.08) * (h - 70) * depth - (1 - depth) * 40 * x
            if rng.random() < 0.35 + 0.65 * x:
                (near if t > 0.45 else far).append((px, py))
            if k == n_curves - 1:
                accent.append((px, py))
    svg("hero.svg", w, h, [(LIGHT, 2.4, 0.8, far), (BLUE, 2.4, 0.85, near), (ORANGE, 2.8, 0.95, accent[::2])])


def oracle():
    """Forecast paths: probabilities that start at 0.5 and resolve towards 0 or 1."""
    w, h = 1200, 400
    rng = random.Random(11)
    blue, light, orange = [], [], []
    for k in range(90):
        p = 0.5
        drift = rng.choice([-1, 1]) * rng.uniform(0.002, 0.006)
        jitter = rng.random()
        for i in range(240):
            x = 380 + (i + 2 * jitter) * (w - 380) / 240
            p = min(0.995, max(0.005, p + drift * (i / 240) * 6 + rng.gauss(0, 0.006)))
            y = 30 + (1 - p) * (h - 60)
            if i % 2:
                continue
            (orange if k % 23 == 0 else blue if k % 3 else light).append((x, y))
    svg("oracle.svg", w, h, [(LIGHT, 1.8, 0.45, light), (BLUE, 1.8, 0.8, blue), (ORANGE, 2.2, 0.95, orange)])


def rings():
    """Posterior contours tightening after an update."""
    w, h = 700, 300
    blue, orange = [], []
    cx, cy = 470, 160
    for r in range(1, 24):
        rx, ry = 18 * r ** 1.15, 7 * r ** 1.15
        n = int(30 + r * 9)
        for i in range(n):
            a = 2 * math.pi * i / n
            pt = (cx + rx * math.cos(a), cy + ry * math.sin(a))
            (orange if r in (3, 4) and i % 2 == 0 else blue).append(pt)
    svg("rings.svg", w, h, [(BLUE, 1.6, 0.55, blue), (ORANGE, 2, 0.9, orange)])


def lattice():
    """A receding floor grid: records checked against where they came from."""
    w, h = 700, 300
    light, orange = [], []
    vx, vy = 560, 30
    for j in range(1, 19):
        z = (j / 18) ** 1.8
        y = vy + (h + 20 - vy) * z
        for i in range(-40, 41):
            light.append((vx + i * 46 * z, y))
    for i in range(-14, 8):
        for s in range(90):
            z = s / 89
            pt = (vx + i * 46 * z, vy + (h + 20 - vy) * z)
            if i == -3:
                orange.append(pt)
            elif s % 3 == 0:
                light.append(pt)
    svg("lattice.svg", w, h, [(BLUE, 1.6, 0.5, light), (ORANGE, 2, 0.9, orange[::2])])


def horizon():
    """Brier surface seen edge-on: a field rising to a line."""
    w, h = 900, 240
    blue, orange = [], []
    for j in range(26):
        z = j / 25
        y = h - 10 - 170 * (1 - (1 - z) ** 2.2)
        n = int(40 + 140 * z)
        for i in range(n + 1):
            x = w * 0.15 + (w * 0.85) * i / n
            yy = y - 30 * z * (i / n)
            blue.append((x, yy))
    for i in range(120):
        orange.append((w * 0.3 + i * w * 0.7 / 120, 70 - 22 * i / 120))
    svg("horizon.svg", w, h, [(LIGHT, 1.4, 0.75, blue), (ORANGE, 1.8, 0.85, orange)])


def footer():
    """Quiet grey sheet behind the footer."""
    w, h = 1600, 180
    pts = []
    for k in range(30):
        t = k / 29
        for i in range(0, 321):
            x = i / 320
            px = x * w
            py = h - 10 - (h - 40) * (0.25 + 0.75 * t) * (math.sin(x * math.pi * 0.5) ** 0.8) - 6 * t
            if (i + k) % 2 == 0:
                pts.append((px, py))
    svg("footer.svg", w, h, [(GREY, 1.4, 0.45, pts)])


# ---------- covers: 1600x900 fields behind article and family headers ----------
CW, CH = 1600, 900


def cover_paths():
    """Oracle: forecast paths that buy evidence and resolve towards 0 or 1."""
    rng = random.Random(21)
    blue, light, orange = [], [], []
    for k in range(80):
        p = 0.5
        drift = rng.choice([-1, 1]) * rng.uniform(0.0015, 0.005)
        for i in range(300):
            x = 640 + i * (CW - 600) / 300
            p = min(0.995, max(0.005, p + drift * (i / 300) * 6 + rng.gauss(0, 0.005)))
            if i % 2:
                continue
            pt = (x, 60 + (1 - p) * (CH - 120))
            (orange if k % 29 == 0 else blue if k % 3 else light).append(pt)
    svg("cover-oracle.svg", CW, CH, [(LIGHT, 2.2, 0.5, light), (BLUE, 2.2, 0.8, blue), (ORANGE, 2.6, 0.95, orange)])


def cover_rings(name, centres, seed):
    """Signet and forged records: posterior contours around each source."""
    rng = random.Random(seed)
    blue, orange = [], []
    for ci, (cx, cy, rings) in enumerate(centres):
        for r in range(1, rings + 1):
            rad = 16 * r ** 1.12
            n = int(24 + r * 10)
            off = rng.random()
            for i in range(n):
                a = 2 * math.pi * (i + off) / n
                pt = (cx + rad * math.cos(a), cy + 0.62 * rad * math.sin(a))
                (orange if ci == 0 and r in (3, 4) and i % 2 == 0 else blue).append(pt)
    svg(name, CW, CH, [(BLUE, 1.9, 0.55, blue), (ORANGE, 2.3, 0.9, orange)])


def cover_bifurcation(name, seed, orange_k):
    """Conviction: belief splitting either side of a truth meridian."""
    rng = random.Random(seed)
    blue, light, orange = [], [], []
    mx = 1080
    for k in range(1, 26):
        c = 9 * k ** 1.5
        for side in (-1, 1):
            for i in range(160):
                y = 40 + i * (CH - 80) / 159
                d = abs(y - CH / 2) + 20
                x = mx + side * (c * 60 / d + 6 * k)
                if rng.random() < 0.85:
                    (orange if k == orange_k else blue if k % 2 else light).append((x, y))
    meridian = [(mx, 40 + i * 8) for i in range(int((CH - 80) / 8))]
    svg(name, CW, CH, [(LIGHT, 1.9, 0.55, light), (BLUE, 1.9, 0.75, blue), (ORANGE, 2.4, 0.9, orange + meridian[::2])])


def cover_radial():
    """Tarot-Draw: a radial calibration lattice of probabilities."""
    blue, light, orange = [], [], []
    cx, cy = 1180, 470
    for r in range(1, 22):
        rad = 22 * r
        n = int(18 + r * 9)
        for i in range(n):
            a = 2 * math.pi * i / n
            (light if r % 2 else blue).append((cx + rad * math.cos(a), cy + rad * math.sin(a)))
    for j in range(24):
        a = 2 * math.pi * j / 24
        for s in range(1, 60):
            pt = (cx + 8 * s * math.cos(a), cy + 8 * s * math.sin(a))
            (orange if j == 3 else blue).append(pt) if s % 2 == 0 else None
    svg("cover-tarot.svg", CW, CH, [(LIGHT, 1.9, 0.55, light), (BLUE, 1.9, 0.7, blue), (ORANGE, 2.4, 0.95, orange)])


def covers():
    cover_paths()
    cover_rings("cover-signet.svg", [(1040, 440, 9), (1260, 360, 13), (1150, 560, 6)], 31)
    cover_rings("cover-forged.svg", [(1180, 450, 22)], 37)
    cover_bifurcation("cover-conviction.svg", 41, 7)
    cover_bifurcation("cover-convictionbench.svg", 43, 11)
    cover_radial()


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    hero(); oracle(); rings(); lattice(); horizon(); footer(); covers()
