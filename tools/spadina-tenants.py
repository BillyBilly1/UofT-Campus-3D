"""Join the City's public business and DineSafe CSV files to registered street walls.
Run after spadina-registration.py. Use unit numbers where supplied, and keep
parcel evidence separate from confirmation of exterior signs or store position.
"""
from pathlib import Path
from collections import defaultdict
import csv
import json
import re
import sys

root = Path('qa/spadina-adversary/west10')
walls = json.loads((root/'plans.json').read_text())
sources = [
    'https://open.toronto.ca/dataset/dinesafe/',
    'https://open.toronto.ca/dataset/municipal-licensing-and-standards-business-licences-and-permits/'
]
# Never collapse the Avenue into the Road or discard a lettered house number.
def normalize(s):
    return ' '.join(s.upper().strip().split())


scope = {normalize(v[2]) for wall in walls.values() for v in wall['points']}
trades = defaultdict(lambda: defaultdict(dict))


def record(address, name, source, stamp):
    address = normalize(address)
    name = name.strip()
    street, _, unit = address.partition(',')
    if street not in scope or not name or not stamp:
        return
    values = trades[street][source]
    label = name + (' ('+unit.strip()+')' if unit else '')
    values[label] = max(values.get(label, ''), stamp)


def run(food, licences, output):
    with open(food, encoding='utf-8-sig', newline='') as file:
        for r in csv.DictReader(file):
            address = normalize(r['address']).replace(' NONE', '')
            address = re.sub(r' [A-Z]\d[A-Z] \d[A-Z]\d$', '', address)
            record(address, r['estName'], 'food', r['inspectionDate'])
    with open(licences, encoding='utf-8-sig', newline='') as file:
        for r in csv.DictReader(file):
            if r['Cancel Date'] or not re.search('RESTAURANT|EATING|FOOD|CAFE',r['Category']):
                continue
            record(r['Licence Address Line 1'], r['Operating Name'], 'permit', r['Issued'])
    items = {}
    for owner, wall in walls.items():
        findings = []
        for _, _, address, point in wall['points']:
            labels = trades.get(normalize(address))
            if labels:
                findings.append({'address': address, 'point': point, **{
                    category: sorted(labels[category].items()) for category in ('permit','food')
                }})
        if findings:
            items[owner] = findings
    points = {v['point'] for rows in items.values() for v in rows}
    print(len(items), 'owners,', len(points), 'distinct address points')
    (root/output).write_text(json.dumps(dict(source=sources, items=items), ensure_ascii=False, indent=2)+'\n')


if __name__ == '__main__':
    run(*sys.argv[1:])
