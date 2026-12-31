"""Campus projection. Do not re-project an already translated Chinatown packet."""
from pathlib import Path
import csv, json, math
from shapely import Polygon, LineString, Point, box, make_valid, set_precision
import numpy as np
root = Path(__file__).resolve().parents[2]
qa = root/'qa/downtown'
raw = qa/'raw'
survey = qa/'survey'
docs = root/'docs/downtown'
source = root/'src/world/campus/downtown'
survey.mkdir(parents=True, exist_ok=True)
R = 6378137
rotation = complex(444.1188778580719,128.71377430210822)
rotation /= abs(rotation)
lon0,lat0 = -79.4031284576122,43.6609264355332
east,north = 80660.77906857332,111105.63493802775
def local(lon,lat,digits=3):
    w = complex((float(lon)-lon0)*east,(float(lat)-lat0)*north)*rotation.conjugate()
    return [round(w.real,digits),round(w.imag,digits)]
def world(x,y):
    w = complex(x,y)*rotation
    return [w.real/east+lon0,w.imag/north+lat0]
def planar(x,y):
    return local(math.degrees(x/R),math.degrees(math.atan(math.sinh(y/R))))
def merc(x,y):
    lon,lat=world(x,y)
    return [R*math.radians(lon), R*math.asinh(math.tan(math.radians(lat)))]
def flat(p):
    for g in getattr(p,'geoms',[p]):
        if g.is_empty: continue
        if g.geom_type=='Polygon': yield g
        elif hasattr(g,'geoms'): yield from flat(g)
def lines(p):
    for g in getattr(p,'geoms',[p]):
        if g.is_empty: continue
        if g.geom_type=='LineString': yield g
        elif hasattr(g,'geoms'): yield from lines(g)
def loop(p,n=3):
    return [[round(x,n),round(y,n)] for x,y in list(p.coords)[:-1]]
def rings(p,n=3):
    return [loop(p.exterior,n)]+[loop(h,n) for h in p.interiors]
def shape(r):
    p=Polygon(r[0],r[1:])
    return p if p.is_valid else p.buffer(0)
def dumps(data):
    return json.dumps(data,ensure_ascii=False,separators=(',',':'),allow_nan=False)
def save(file,data):
    file.parent.mkdir(exist_ok=True,parents=True)
    file.write_text(dumps(data)+'\n')
def load(file):
    return json.loads(file.read_text())
def table(file,cols,rows):
    file.parent.mkdir(exist_ok=True,parents=True)
    with file.open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f,lineterminator='\n')
        w.writerow(cols.split(','))
        w.writerows(rows)
# Study padding is used to resolve neighbours along all four outer street walls.
# The actual study polygon comes from street centre lines, never this rectangle.
frame=box(-10,-1625,1770,-245)
lim=frame.bounds
extents=[merc(*p) for p in list(frame.exterior.coords)[:-1]]
bbox=[min(x for x,y in extents),min(y for x,y in extents),max(x for x,y in extents),max(y for x,y in extents)]
