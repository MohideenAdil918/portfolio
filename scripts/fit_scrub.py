#!/usr/bin/env python3
"""Fit scrub duration models to the measured hover time-series of both sites."""
import json
import math

def E(x):  # expo.out
    if x <= 0: return 0.0
    if x >= 1: return 1.0
    return 1 - math.pow(2, -10 * x)

def P3(x):  # power3.out
    x = min(max(x, 0.0), 1.0)
    return 1 - (1 - x) ** 3

def P2(x):
    x = min(max(x, 0.0), 1.0)
    return 1 - (1 - x) ** 2

def P4(x):
    x = min(max(x, 0.0), 1.0)
    return 1 - (1 - x) ** 4

def Lin(x):
    return min(max(x, 0.0), 1.0)

MODELS = {
    "M1 P3(E(t/D))  [scrub expo.out, power3 segments]": lambda t, D: P3(E(t / D)),
    "M2 E(t/D)      [single expo.out]":                lambda t, D: E(t / D),
    "M3 P2(E(t/D))  [scrub expo.out, power2 segments]": lambda t, D: P2(E(t / D)),
    "M4 P4(E(t/D))  [scrub expo.out, power4 segments]": lambda t, D: P4(E(t / D)),
    "M5 P3(Lin)     [linear scrub]":                   lambda t, D: P3(Lin(t / D)),
}

def load(path):
    raw = json.load(open(path))
    if isinstance(raw, str):
        raw = json.loads(raw)
    return raw

def split_series(rows):
    inn = [(dt, sc / 1.2) for ph, dt, sc, *_ in rows if ph == "IN " and dt <= 400]
    out = [(dt, sc / 1.2) for ph, dt, sc, *_ in rows if ph == "OUT" and dt <= 400]
    return inn, out

def fit_in(points):
    """IN: f(t) rises 0->1. Grid-search D per model, return best."""
    best = None
    for name, fn in MODELS.items():
        D = 50.0
        while D <= 1200:
            err = sum((fn(t, D) - f) ** 2 for t, f in points)
            if best is None or err < best[0]:
                best = (err, name, D)
            D += 5
    return best

def fit_out(points):
    """OUT: f(t) falls 1->0. Model: f = 1 - Pn(1 - E(t/D)) style.
    timeline time goes S -> 0 with eased scrub; segment progress = T/S;
    f = Pn(T/S) where T/S = 1 - E(t/D) (for expo scrub)."""
    variants = {
        "O1 1-P3(1-E(t/D)) [expo scrub, power3 segs]": lambda t, D: P3(1 - E(t / D)),
        "O2 1-E(1-t/D)     [pure expo.out decay]":    lambda t, D: E(1 - t / D) if t <= D else 0.0,
        "O3 1-P3(1-Lin)    [linear scrub]":           lambda t, D: P3(1 - Lin(t / D)),
    }
    best = None
    for name, fn in variants.items():
        D = 50.0
        while D <= 1200:
            err = sum((fn(t, D) - f) ** 2 for t, f in points)
            if best is None or err < best[0]:
                best = (err, name, D)
            D += 5
    return best

for site, path in [("ORIGINAL", "orig-series.json"), ("OURS", "ours-series.json")]:
    rows = load(path)
    inn, out = split_series(rows)
    print(f"===== {site} =====")
    bi = fit_in(inn)
    err, name, D = bi
    print(f"  IN : best {name}  D={D:.0f}ms  rmse={math.sqrt(err/len(inn))*100:.2f}%")
    bo = fit_out(out)
    err, name, D = bo
    print(f"  OUT: best {name}  D={D:.0f}ms  rmse={math.sqrt(err/len(out))*100:.2f}%")
    # also show M1 fit quality for IN with the bundle's 600ms for comparison
    for D_test, label in [(600, "bundle 0.6s"), (450, "0.45s"), (400, "0.4s"), (300, "0.3s")]:
        err = sum((P3(E(t / D_test)) - f) ** 2 for t, f in inn)
        print(f"    IN fixed D={D_test}: rmse={math.sqrt(err/len(inn))*100:.2f}%")
    for D_test in [500, 450, 400, 350]:
        err = sum((P3(1 - E(t / D_test)) - f) ** 2 for t, f in out)
        print(f"    OUT fixed D={D_test}: rmse={math.sqrt(err/len(out))*100:.2f}%")
    print()
