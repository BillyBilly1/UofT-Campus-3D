"""Extract OSM colour and roof clues for reviewed Toronto massing fragments.
From the project root, run with a projected osm.json from yonge-survey.py.
Do not extrapolate a colour from a neighbour. Use only the polygon used in
yonge-returns.csv, with a second check of its numeric massing ID at build time.
"""
from pathlib import Path
import csv
import json
import sys

ways, _ = json.loads(Path(sys.argv[1]).read_text())
fields = ['building:colour', 'roof:shape', 'roof:colour', 'roof:levels']
rows = []
for i, r in enumerate(csv.DictReader(open('docs/yonge-returns.csv'))):
    if not r['osm_way']:
        continue
    info = ways[r['osm_way']][1]
    values = [info.get(k, '') for k in fields]
    if any(values):
        rows.append([i, int(r['massing_id']), *values])
out = Path('src/world/campus/buildings/yonge-returns/finish.js')
out.write_text('// © OpenStreetMap contributors, ODbL. Columns after row and ID\n// '+
               ', '.join(fields)+'. See tools/yonge-finish.py.\nexport const clues = [\n'+
               ''.join('  '+json.dumps(row, separators=(',', ':'))+',\n' for row in rows)+'];\n')
print(len(rows), 'sections', dict(zip(fields, [sum(bool(row[i+2]) for row in rows) for i in range(4)])))
