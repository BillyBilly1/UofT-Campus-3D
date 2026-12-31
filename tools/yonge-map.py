"""Offline evidence map. Supply the Campus-projected osm.json from yonge-survey.py.

Reads authored footprint rings, the municipal point ledger, OSM intersection
results and the local contact sheet. Output is an ordinary file: HTML page.
"""
import csv
import json
from pathlib import Path
import subprocess
import sys

def table(name):
    with open("docs/yonge-" + name + ".csv") as f:
        return list(csv.DictReader(f))

ways, _ = json.loads(Path(sys.argv[1]).read_text())
groups = json.loads(subprocess.check_output(["node","tools/yonge-footprints.mjs"]))
rings = [p for a in groups.values() for p in a]
old = {r["osm_way"] for r in table("phase1-ways")}
buildings = []
for r in table("buildings"):
    key = r["osm_way"]
    buildings.append([key, r["name"], r["building"], float(r["x"]), float(r["y"]),
                      float(r["plan_overlap"]), r["section"], int(key not in old), ways[key][0]])
attrs = {r["municipal_id"]:r for r in table("114")}
ranges = {r["municipal_id"]:r for r in table("ranges")}
album,_ = json.JSONDecoder().raw_decode(Path("qa/yonge2/index.html").read_text().split("const rows=",1)[1])
shots = {r[1]:r[4] for r in album}
frames = {r["inventory"]+":"+r["csv_line"]:r["frame"] for r in table("frames")}
points = []
for r in table("coverage"):
    key = r["municipal_id"]
    case = attrs.get(key) or ranges.get(key, {})
    codes = []
    if key in attrs:
        codes.append("Y"+case["number"])
    if key in ranges:
        codes.append("P"+key)
    for link in r["source_row"].split(" | "):
        if link in frames:
            codes.append(frames[link])
    comment = case.get("assessment","")
    if key == "14171772":
        comment = "与 913 同属 1 Baxter。实拍 53 第 127.15 秒显示珠宝店的玻璃门标 913，未见 911 单独店门。下方为同一物业的邻近视角。"
    points.append([key,r["address"], r["register_names"], float(r["x"]), float(r["y"]),
                   r["land_id"],r["land_address"],r["link_status"],comment,
                   r["municipal_class"],r["municipal_stage"],1 if key in attrs else 2 if key in ranges else 0,
                   [[c,shots[c]] for c in dict.fromkeys(codes)]])
junctions = []
for r in json.loads(Path('qa/yonge2/after/cameras.json').read_text()):
    key = r['key']
    if key.startswith(('S','R')):
        junctions.append([key,r["caption"],shots[key],*r["ground"][:2]])
assert len(buildings)==915 and len(rings)==1257 and len(points)==662 and len(junctions)==126
assert sum(r[7] for r in buildings)==478
assert sum(r[11]==1 for r in points)==114 and sum(r[11]==2 for r in points)==68
assert all(r[12] for r in points if r[11])
assert all((Path('qa/yonge2')/im).exists() for row in points for key,im in row[12])
streets = json.loads(subprocess.check_output(["node","--input-type=module","-e","""
import {axis,intersections,armY} from './src/simulation/campus/yonge-profile.js';
const roads=[["",0,axis.map(([y,x])=>[x,y])]];
for(const j of intersections)for(const a of j.arms){
    const line=[];
    for(let i=0;i<=12;i++){
        const d=a.length*a.s*i/12;
        line.push([+(j.x+d).toFixed(2),+armY(j,a,d).toFixed(2)]);
    }
    roads.push([a.name,a.s,line]);
}
console.log(JSON.stringify(roads));
"""]))
data = json.dumps([rings,buildings,points,junctions,streets], ensure_ascii=False, separators=(',',':')).replace('</','<\\/')
page = Path('tools/yonge-map.html').read_text().replace('__SURVEY__',data)
lookup = [[r['frame'],r['subject'] or r['address']] for r in table("frames")]
page = page.replace('__TITLES__',json.dumps(lookup, ensure_ascii=False).replace('</','<\\/'))
Path('docs/yonge-map.html').write_text(page)
print("Ground sections",len(rings),"OSM",len(buildings),"civic",len(points),
      "with linked frame",sum(bool(r[12]) for r in points),"street/roof cameras",len(junctions))
