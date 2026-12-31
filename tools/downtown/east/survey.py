"""Recreate the local City Hall masonry and office plans after running measure.py.

No service images or third-party geometry are imported. Raw point orders are
retained for the numbered curve stations used by hall-towers.js.
"""
import json
from pathlib import Path
p=Path('qa/downtown/east')
src=Path('src/world/campus/downtown/east')
rows=json.loads((p/'refs/massing.json').read_text())
ids=json.loads((p/'ids.json').read_text())
with (src/'plans-2025.js').open('w') as f:
    f.write("""// City of Toronto · 2025 3D Massing · zero-based SHP row, Campus metres.
// Contains information licensed under the Open Government Licence – Toronto.
// https://open.toronto.ca/dataset/3d-massing/
// https://open.toronto.ca/open-data-licence/
// Exterior rings only. The courtyard and bridging apertures are set out separately.
export const footprints = {
""")
    for oid in ids:
        ring=rows[str(oid)][1][0]
        if ring[0]==ring[-1]:ring=ring[:-1]
        f.write(f'  {oid}: [\n')
        for i in range(0,len(ring),4):
            f.write('    '+', '.join(json.dumps(p,separators=(', ',':')) for p in ring[i:i+4])+',\n')
        f.write('  ],\n')
    f.write('};\n')
