"""Measure the individual slabs/cores of 168 John. OGL Toronto 3D Massing.
The ground layer includes load-bearing walls, the covered driveway and six
open piers. The individual stepped plates retain their terrace and balconies.
Only 2D ring vertices are exported. Heights are audited independently.
"""
import json
from pathlib import Path
import math

data=Path('qa/downtown/survey/city-Multipatch_50H_SOUTH_2.jsonl')
with data.open('rb') as f:
    f.seek(12778068)
    feature,meta,F=json.loads(f.readline())
assert feature==205 and meta["buildingid"]=="2912" and len(F)==730

p=complex(547.99,-1440.533)
u=complex(31.363,.637);u/=abs(u)
def plate(id,n):
    ring,=F[id]
    assert len(ring)==n and len({z for x,y,z in ring})==1
    pts=[(complex(x,y)-p)/u for x,y,_ in ring]
    assert sum((a.conjugate()*b).imag for a,b in zip(pts,pts[1:]+pts[:1]))<0
    return [[round(a.real,3),round(a.imag,3)] for a in pts]

out=Path("src/world/campus/downtown/west/manor-survey.js")
def emit(f,name,pts):
    f.write("export const "+name+"=[\n")
    for i in range(0,len(pts),6):
        f.write("  "+','.join(json.dumps(p,separators=(',',':'))for p in pts[i:i+6])+",\n")
    f.write("];\n")
with out.open("w") as f:
    f.write("// MP 2912 · 50H SOUTH 2. Counterclockwise floor-plate outlines.\n"
            "// Open Government Licence – Toronto. See tools/downtown/west/john.py.\n")
    for name,id,n in [
        ("ground168",548,28),("queen168",616,18),("mid168",634,16),
        ("residence168",635,62),("elevator168",704,4),("duct168",714,8),
        ("stair168",720,4),("drive168",729,6)]:
        pts=plate(id,n)
        emit(f,name,[pts[0],*pts[:0:-1]])
    emit(f,"piers168",[plate(i,n)[::-1] for i,n in [(554,4),(560,4),(578,16),(584,4),(590,4),(596,4)]])

