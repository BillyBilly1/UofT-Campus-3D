"""Check the City's point-to-land chains, including separate points at one address.
Run at repository root. --live also compares against Toronto's current OAR.
A changed ID, link or location stops the check for review. Never updates tenants.
"""

from pathlib import Path
from collections import Counter
import csv
import json
import subprocess
import sys
import urllib.parse


def read(filename):
    with Path("docs/yonge-" + filename + ".csv").open() as stream:
        return list(csv.DictReader(stream))


def validate(index, row):
    key = row["municipal_id"]
    seen, names = [], []
    while key:
        assert key not in seen, ("cycle", seen)
        point = index[key]
        seen.append(key)
        names.append(point["ADDRESS_FULL"])
        key = point["ADDRESS_POINT_ID_LINK"]
    assert point["ADDRESS_CLASS"] == "L", names
    assert row["address"] == names[0] and row["land_id"] == seen[-1] and row["land_address"] == names[-1], (
        names
    )
    first = index[seen[0]]
    assert first["MAINT_STAGE"] == row["municipal_stage"]
    assert first["ADDRESS_CLASS"] == row["municipal_class"]
    # The project's Campus coordinate rotation (metres). OAR centreline
    # sides are defined along digitisation, independent of compass direction.
    arm = complex(444.1188778580719, 128.71377430210822)
    p = complex(
        (float(first["longitude"]) + 79.4031284576122) * 80660.77906857332,
        (float(first["latitude"]) - 43.6609264355332) * 111105.63493802775,
    )
    p *= arm.conjugate() / abs(arm)
    assert abs(p - complex(float(row["x"]), float(row["y"]))) < 0.008, names
    return seen, names


def compare(index):
    keys = sorted(map(int, index))
    for start in range(0, len(keys), 48):
        batch = keys[start : start + 48]
        query = urllib.parse.urlencode(
            {
                "resource_id": "0b3756af-9caf-4f0f-ac28-9c6617adede4",
                "limit": 60,
                "filters": json.dumps({"ADDRESS_POINT_ID": batch}),
            }
        )
        res = subprocess.check_output(
            [
                "curl",
                "-fsSL",
                "--retry",
                "3",
                "--compressed",
                "--max-time",
                "45",
                "https://ckan0.cf.opendata.inter.prod-toronto.ca/api/3/action/datastore_search?" + query,
            ]
        )
        records = json.loads(res)["result"]["records"]
        assert sorted(r["ADDRESS_POINT_ID"] for r in records) == batch
        for r in records:
            prev = index[str(r["ADDRESS_POINT_ID"])]
            r["longitude"], r["latitude"] = json.loads(r["geometry"])["coordinates"]
            for field, value in prev.items():
                assert value == ("" if r[field] is None else str(r[field])), (prev, field, r[field])
        print("Live municipal records checked", start + len(records), flush=True)


data = read("oar")
index = {r["ADDRESS_POINT_ID"]: r for r in data}
coverage = read("coverage")
orig = read("114")
cases = {r["municipal_id"]: r for r in orig}
assert len(data) == len(index)
assert len(orig) == len(cases) == 114
assert Counter(q["class"] for q in orig) == {"SE": 67, "S": 26, "L": 21}
all_points, cases_checked, linked = set(), set(), set()
for row in coverage:
    ids, names = validate(index, row)
    all_points.update(ids)
    k = ids[0]
    if k not in cases:
        continue
    q = cases[k]
    assert q["point_chain"].split(" > ") == ids
    assert q["address_chain"].split(" > ") == names
    assert q["stage"] == row["municipal_stage"] and q["class"] == row["municipal_class"]
    assert q["number"] + " Yonge St" == names[0]
    assert all(row[field] == q[field] for field in ["side", "x", "y"])
    assert q["assessment"] and q["nearest_osm_way"] and q["nearest_mass_id"]
    assert "114:" in row["source_row"]
    cases_checked.add(k)
    linked.update(ids)
assert cases_checked == cases.keys()
assert all_points == index.keys()
assert not any("待逐址" in r["link_status"] for r in coverage)
sections = read("ranges")
by_range = {r["municipal_id"]:r for r in coverage if r["link_status"] == "仅有地址段"}
assert len(by_range) == len(sections) == 68
assert set(by_range).isdisjoint(cases)
assert {r["municipal_id"] for r in sections} == set(by_range)
for row in sections:
    source = by_range[row["municipal_id"]]
    assert all(row[key] == source[key] for key in ["address", "land_id", "land_address", "municipal_stage"])
    assert row["assessment"] and row["assessment_type"] and row["reference"]
# Match the actual game index, including its reserved-address tie break.
# The old Bay parcel has a centre beyond the Queen crossing but faces it.
query = {}
for row in coverage:
    number = row["address"].split()[0]
    if float(row["y"]) < -1443.39 and number != "176":
        continue
    if number not in query or (
        query[number]["municipal_stage"] == "RESERVED" and row["municipal_stage"] == "REGULAR"
    ):
        query[number] = row
positions = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import{civicByName}from'./src/ui/yonge-civic.js';console.log(JSON.stringify(Object.fromEntries(civicByName)));",
]))
assert positions == {n: float(q["y"]) for n, q in query.items()}
print("Range-only records", len(by_range), "unique searchable locations", len(query))
print(
    "Civic points",
    len(coverage),
    "including links",
    len(all_points),
    "reviewed",
    len(cases_checked),
    "including links",
    len(linked),
)
if "--live" in sys.argv:
    compare(index)
