"""Compare two completed --benchmark-stops logs. Keep moved stops in the CSV."""
from pathlib import Path
from statistics import mean
import csv
import json
import sys

base = Path(sys.argv[1] if len(sys.argv) > 1 else 'qa/campus-detail/benchmark')
phases = ['walk', 'turn']


def load(tag):
    lines = (base / (tag + '-high.log')).read_text().splitlines()
    if not any(line.startswith('Offline checks passed') for line in lines):
        raise ValueError(f'Incomplete capture for {tag}')
    rows = [json.loads(line) for line in lines if line.startswith('{"label":')]
    lookup = {row['stop']: row for row in rows}
    if not rows or len(rows) != len(lookup):
        raise ValueError(f'Empty or duplicate stops for {tag}')
    return lookup


runs = {tag: load(tag) for tag in ['before', 'after']}
if runs['before'].keys() != runs['after'].keys():
    raise ValueError('The two routes use different stops')
reference = next(iter(runs['before'].values()))
settings = {key: reference[key] for key in ['zone', 'quality', 'backend', 'width', 'height']}
print(settings)
matched = []
records = []
for stop, old in runs['before'].items():
    new = runs['after'][stop]
    for capture in [old, new]:
        if any(capture[k] != v for k, v in settings.items()):
            raise ValueError(f'Mixed quality, backend or resolution at {stop}')
    # Small walk differences arise because the controller advances at
    # a slightly different time on the first and last rendered frames.
    same = old['initial'] == new['initial'] and abs(old['distance'] - new['distance']) <= .52
    if same:
        matched.append(stop)
    else:
        print('Excluded', stop, old['initial'], new['initial'], old['distance'], new['distance'])
    for phase in phases:
        for tag, capture in zip(runs, [old, new]):
            action = capture[phase]
            records.append([capture['label'], phase, tag, capture['initial'], action['location'],
                            action['fps'], action['p99'], action['max'], action['low1'],
                            action['over40'], '是' if same else '否'])

if not matched:
    raise ValueError('No common starting poses and walk distances')
for tag, run in runs.items():
    checks = [run[k][phase] for k in matched for phase in phases]
    print(tag, 'matched', len(matched), 'stops', len(checks), 'actions',
          'fps', round(mean(a['fps'] for a in checks), 2),
          'min fps', min(a['fps'] for a in checks),
          'avg p99', round(mean(a['p99'] for a in checks), 2),
          'worst p99', max(a['p99'] for a in checks),
          'max', max(a['max'] for a in checks),
          'over40', sum(a['over40'] for a in checks))
with (base / 'compare.csv').open('w', encoding='utf-8-sig', newline='') as f:
    out = csv.writer(f)
    out.writerow(['观察点','动作','版本','起点','终点','FPS','P99 毫秒','最慢帧毫秒',
                  '1% low FPS','超过 40 毫秒的帧数','计入均值'])
    out.writerows(records)
