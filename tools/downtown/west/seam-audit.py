"""Check two-colour proximity on previous game-camera coordinates.

Run from repo root after staging review samples in qa/downtown/west/notes.
node tools/downtown/west/seam-trace.mjs r5-all all > qa/downtown/west/notes/next.txt
python tools/downtown/west/seam-audit.py r5-all next
The diagnostic cannot identify new or shifted overlaps. Always re-shoot.
"""
from pathlib import Path
from collections import Counter
from itertools import combinations
import re,sys,json
root = Path('qa/downtown/west/notes')
samples = json.loads((root/(sys.argv[1]+'.json')).read_text())

for run in sys.argv[2:]:
    traces = {}
    for line in (root/(run+'.txt')).read_text().splitlines():
        k = int(line.split()[0])
        pairs = [(int(c,16),int(v)) for c,v in re.findall(r'\b([a-f0-9]+):(-?\d+):',line)]
        assert set(c for c,_ in pairs).issubset(samples[k][9:])
        traces[k] = pairs
    states = Counter()
    for k,(frame,n,exact,*_) in enumerate(samples):
        depth = traces.get(k,())
        diff = [abs(y-z) for (c,y),(d,z) in combinations(depth,2) if c != d]
        group = 'both out' if not depth else ('single' if not diff else 'separated' if min(diff)>12 else 'near')
        states[(group,exact)] += 1
    print(run, 'points', len(samples), 'near', sum(states['near',flag] for flag in (0,1)),dict(states))
