"""Architectural sections. No upper projection is treated as a ground wall."""
from multipatch import *

def sections(n,levels):
    f=raw_faces(raw3[selected[n]])
    out={}
    for name,z in levels:
        g,e,l=floor_cut(f,z)
        ps=sorted(flat(g),key=lambda p:-p.area)
        p=ps[0]
        assert p.area>140 and p.is_valid and not p.interiors,(name,z,p.area,len(p.interiors))
        row=loop(orient(p.simplify(.006),1).exterior)
        assert abs(Polygon(row).area-p.area)<1.5
        out[name]=row
        if name in ('lower','lobby'):
            posts=[[round(q.centroid.x,3),round(q.centroid.y,3),round(math.sqrt(q.area/math.pi),3)] for q in ps[1:]]
            if posts:out['columns']=posts
    return out

def dump(name,data):
    path=blocks/(name+'-cut.js')
    with path.open('w') as h:
        h.write('// Contains information licensed under the Open Government Licence – Toronto.\n')
        if name=='hydro':h.write('// © OpenStreetMap contributors, ODbL 1.0. See docs/downtown/sources.md.\n')
        h.write('// Metric wall sections. For the source levels see tools/downtown/sections.py.\n')
        for k,v in data.items():h.write('export const '+k+'='+dumps(v)+';\n')
    print(name,[(k,len(v)) for k,v in data.items()])

def hydro():
    out=sections(2487,[('lower',1.48),('shaft',8.12),('top',77.53)])
    assert len(out['columns'])==20
    out['well']=surveydata('osm-roads')['w941031565'][1][:-1]
    out['benches']=[p for q,p in surveydata('osm-points').values() if 908<p[0]<923.5 and -466<p[1]<-431 and q.get('amenity')=='bench']
    out['pits']=[p for q,p in surveydata('osm-points').values() if 891<p[0]<923.5 and -467<p[1]<-421 and q.get('natural')=='tree']
    dump('hydro',out)
def panda():
    out=sections(2559,[('ground',1.48),('frame2',8.12),('frame3',13.42),('club',19),('lobby',23.14),('condo',34.8),('terrace',33.93),('sky',95),('crown',98.22),('plant',102)])
    dump('panda',out)
if __name__=='__main__':hydro();panda()

