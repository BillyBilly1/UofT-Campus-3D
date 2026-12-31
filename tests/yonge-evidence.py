"""Verify a completed local photo survey. Run after tools/yonge-pairs.py."""
import csv
import json
from pathlib import Path
from collections import Counter
from urllib.parse import unquote
import re

base = Path("qa/yonge2")


def records(name):
    return json.loads((base / name).read_text())


def table(name):
    with open("docs/yonge-" + name + ".csv") as handle:
        return list(csv.DictReader(handle))


page = (base / "index.html").read_text()
items, _ = json.JSONDecoder().raw_decode(page.split("const rows=", 1)[1])
keys = {item[1] for item in items}
assert len(keys) == len(items)
assert {r[0] for r in items} >= {"地址","地址段","门面","横街","屋顶","光影","标尺","审查甲","审查乙"}
for item in items:
    for asset in item[4:6]:
        if not asset:
            continue
        path = base / asset
        with path.open("rb") as stream:
            assert stream.read(2) == b"\xff\xd8", path
            stream.seek(-2, 2)
            assert stream.read() == b"\xff\xd9", path
for doc in ("returns", "review-a", "review-b"):
    for ref in re.findall(r"\]\(([^)]+)\)", Path("docs/yonge-" + doc + ".md").read_text()):
        if not ref.startswith(("http:", "https:", "#")):
            assert (Path("docs") / unquote(ref.split("#")[0])).exists(), ref
frames = table("frames")
by_source = {(q["inventory"], q["csv_line"]): q["frame"] for q in frames}
assert len(by_source) == len(set(by_source.values())) == 568
assert set(by_source.values()).issubset(keys)
trade = table("trade")
assert len(trade) == len({(q["address"],q["primary_sign"]) for q in trade})
assert all((q["inventory"], q["csv_line"]) in by_source for q in trade)
assert {q["municipal_id"] for q in table("ranges")} == {r[1][1:] for r in items if r[0] == "地址段"}
assert {q["number"] for q in table("114")} == {r[1][1:] for r in items if r[0] == "地址"}
info, _ = json.JSONDecoder().raw_decode(page.split("const sources=", 1)[1])
point_ids = {**{"Y"+q["number"]:q["municipal_id"] for q in table("114")},
             **{"P"+q["municipal_id"]:q["municipal_id"] for q in table("ranges")}}
assert set(info) == set(by_source.values()) | set(point_ids)
for key, (description, links, name) in info.items():
    assert description and Path("docs", name).is_file(), (key,name)
    if key in point_ids:
        assert links == [["地块地图","../../docs/yonge-map.html#p"+point_ids[key]]]
    else:
        assert all(url.startswith(("http://","https://")) for _,url in links)
assert all("尚待复查" not in row[3] for row in items if row[0]=="相似复核")
assert len([row for row in items if row[0]=="相似复核"]) == 24
separate, _ = json.JSONDecoder().raw_decode(page.split("const separate=", 1)[1])
with (base / "separate.csv").open() as f:
    compare = list(csv.DictReader(f))
assert len(compare) == len(separate) == 503
for q in compare:
    key, gap = separate[q["frame"]]
    assert key == q["compare"] and key in separate
    assert gap == round(float(q["northing_gap_m"])) >= 40
    assert q["address"] != q["other_address"]
walk = records("trip/trip.json")
legs = walk["frames"]
assert walk["report"]["high"] and 7000 < walk["distance"] < 7400
assert walk["start"]["stop"] == legs[-1]["id"] == 473 and legs[-1]["done"]
assert any(f["id"] == 523 and f["done"] for f in legs)
assert all(f["error"] < 0.55 for f in legs if f["done"])
assert {f["period"] for f in legs} >= {"Day","Sunset","Night"}
flight = records("flight/flight.json")
assert {r["dir"] for r in flight if r["done"]} == {-1,1}
assert max(f["max"] for f in flight) <= 88.0001
map_checks = records("map/map.json")
assert all(r["valid"] for r in map_checks[:2])
assert [r["zone"] for r in map_checks[-2:]] == ["Chinatown", "Campus"]
print("Album",len(items),dict(Counter(r[0] for r in items)))
print("Linked inventory",len(frames),"labels",len(trade),"walk",round(walk["distance"],2),"m")
# A named street unit may change hands or move a bay. Verify its links
# against the frame index from this run, including multi-tenant addresses.
fronts = records("fronts/fronts.json")
for f in frames:
    if f["inventory"] == "north-units" and f["frame"].startswith("F"):
        shot = fronts[int(f["frame"][1:])-1]
        assert shot["name"] == f["subject"], (shot,f)
        if f["address"].endswith(" Yonge"):
            assert str(shot["id"]) == f["address"].split(" ")[0], (shot,f)
assert {q["primary_sign"] for q in trade if q["address"]=="925 Yonge"} == {"THE AUTOMATED GROUP","PEARL ALTERATION"}
assert [q["address"] for q in trade if q["primary_sign"]=="SILVER4U"] == ["913 Yonge"]
map_path = Path('docs/yonge-map.html')
if map_path.is_file():
    source = map_path.read_text().split('const [rings,ways,points,cameras,streets]=', 1)[1]
    (rings,ways,points,cameras,roads),_ = json.JSONDecoder().raw_decode(source)
    assert [len(x) for x in (rings,ways,points,cameras,roads)] == [1257,915,662,126,64]
    by_key = {i[1]:i[4] for i in items}
    assert {p[0] for p in points if p[11] == 1} == {q['municipal_id'] for q in table('114')}
    assert {p[0] for p in points if p[11] == 2} == {q['municipal_id'] for q in table('ranges')}
    assert {i[0] for i in ways if i[7] == 0} == {q['osm_way'] for q in table('phase1-ways')}
    assert all(by_key[k]==path for point in points for k,path in point[12])
    assert all(by_key[q[0]]==q[2] for q in cameras)
    assert all(p[12] for p in points if p[11])
    print("Map link checks passed",len(points),"points",len(ways),"building ways")
