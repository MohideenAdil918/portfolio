#!/usr/bin/env python3
"""Compare our re-recorded hover series against the original's."""
import json, math

def E(x):
    if x <= 0: return 0.0
    if x >= 1: return 1.0
    return 1 - math.pow(2, -10 * x)

def P3(x):
    x = min(max(x, 0.0), 1.0)
    return 1 - (1 - x) ** 3

def load(path):
    raw = json.load(open(path))
    return json.loads(raw) if isinstance(raw, str) else raw

def rmse(pts, fn):
    return (sum((fn(t) - f) ** 2 for t, f in pts) / len(pts)) ** 0.5 * 100

# original: saved as normalized rows [phase, dt, scale, labelY, hoverY, hOp]
orig_rows = load('/home/z/my-project/scripts/research/orig-series.json')
orig_in = [(dt, sc / 1.2) for ph, dt, sc, *_ in orig_rows if ph == "IN " and dt <= 400]
orig_out = [(dt, sc / 1.2) for ph, dt, sc, *_ in orig_rows if ph == "OUT" and dt <= 400]

# ours: raw recording dict
s = load('/home/z/my-project/scripts/research/ours-rec2.json')
tE, tL, rec = s['tEnter'], s['tLeave'], s['rec']
ours_in, ours_out = [], []
for t, sc, ly, hy, ho in rec:
    if t < tE + 5: continue
    if t < tL and t - tE <= 400: ours_in.append((t - tE, sc / 1.2))
    elif t >= tL and t - tL <= 400: ours_out.append((t - tL, sc / 1.2))

print(f'{"":14}{"IN @0.3s":>10}{"IN @0.6s":>10}{"OUT @0.5s":>11}{"OUT @0.6s":>11}')
for label, inn, out in [("ORIGINAL", orig_in, orig_out), ("OURS(new)", ours_in, ours_out)]:
    print(f'{label:14}'
          f'{rmse(inn, lambda t: P3(E(t/300))):>9.2f}%'
          f'{rmse(inn, lambda t: P3(E(t/600))):>9.2f}%'
          f'{rmse(out, lambda t: P3(1-E(t/500))):>10.2f}%'
          f'{rmse(out, lambda t: P3(1-E(t/600))):>10.2f}%')

print()
print('side-by-side scale at matched elapsed times:')
o_map = {round(t / 20) * 20: f for t, f in orig_in}
print(f'{"t(ms)":>8}{"orig":>8}{"ours":>8}   (IN phase)')
for t, f in ours_in:
    k = round(t / 20) * 20
    if k in o_map and k % 60 == 0:
        print(f'{t:>8.0f}{o_map[k] * 1.2:>8.4f}{f * 1.2:>8.4f}')
