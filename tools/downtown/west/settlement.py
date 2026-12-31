"""Inspect the 23 Grange Road pool fold, grade and existing roof layers.

From the repository root run
qa/downtown/py/bin/python tools/downtown/west/settlement.py
Optional --plot remakes the roof and elevation diagrams used for inspection.
Input clips are local research copies. No raster goes into the game.
"""
import sys
import json
import numpy as np
from scipy.optimize import least_squares
from measure import work, settlement, point_set


def fold_error(parameters, a):
    peak, period, height, ridge_z = parameters
    span = np.abs((a[:, 0] - peak + period / 2) % period - period / 2)
    return ridge_z - span * height * 2 / period - a[:, 2]


def layers(site):
    rings = json.loads((work / 'notes' / 'MP37020.json').read_text())[2]
    for j, f in enumerate(rings):
        face = np.array([(*site.axes(x, y), z - site.datum) for x, y, z in f[0]])
        if np.ptp(face[:, 2]) > .01:
            continue
        print(f'F{j} bounds and roof z vs local DTM', np.round(np.r_[
            face[:, :2].min(axis=0), face[:, :2].max(axis=0), face[0, 2]], 3))


def fit(site):
    points = site.select(31.9, 7, 63.06, 25.35, 4.1, 7.21, False)
    solution = least_squares(fold_error, [36.26, 5.65, 1.78, 6.073],
                             args=(points,), loss='soft_l1', f_scale=.037)
    if not solution.success:
        raise RuntimeError(solution.message)
    residual = np.abs(solution.fun)
    print(len(points), 'roof candidates, median absolute fit residual', round(np.median(residual), 5))
    print('left full peak, period, crown-to-valley, peak above DTM', np.round(solution.x, 6))
    u, period, height, z = solution.x
    print('peaks and valleys', np.round(u + np.arange(-1, 10) * period / 2, 4))
    print('game crest, valley prior to copings', z + .211, z - height + .211)
    print('DTM base reference, 1.5 m clip', np.quantile(point_set(37020, 1.5)[:, 3], [0, .5, 1]))
    print('DTM extended, 6 m clip', np.quantile(site.returns[:, 3], [0, .5, 1]))
    # Low class-7 returns are ambiguous. Keep the raw sample separate.
    hole = site.select(48.65, 24.12, 50.32, 26.26, -1.8, -.05, False)
    print('depressed door candidates, x y dz and class')
    print(hole[:, [0, 1, 2, 4]].round(3))


def plots(site):
    site.ortho('park-2025', 'settlement', -9, -28, 72, 36, 17, 3)
    a = site.select(31.9, 7, 63.06, 25.35, 4.1, 7.21, False)
    site.scatter(a, 'pool-fold', 31, 3.8, 64, 7.3, 7, 25, 32, 1, 1.12, axes=(0, 2, 1))
    site.scatter(site.select(31.7, 22.86, 63.1, 26.15, -1, 7.66, False),
                 'pool-north', 31, -1, 64, 7.7, 22.95, 25.85, 38, 1, 1.35, axes=(0, 2, 1))


if __name__ == '__main__':
    layers(settlement)
    settlement.cloud(37020, 6)
    fit(settlement)
    if '--plot' in sys.argv:
        plots(settlement)
