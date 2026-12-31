"""Compare each City horizontal surface with the physical sections above
and below. A single face normal for an entire multipatch cannot distinguish
a projecting slab from a recessed terrace, or the two skins of a balcony.
All distances are in Campus metres. No enlargement or parcel fill.
"""
from collections import defaultdict
from functools import lru_cache
from pathlib import Path
import sys,json
from multipatch import geo, Polygon, floor_rooms, flat, section, raw_faces, raw3, selected, normal
from shapely.geometry.polygon import orient
from geodesy import rings,shape
project=Path(__file__).absolute().parents[2]
src=project/'src/world/campus/downtown/blocks'
def polygons(g):
    if g.is_empty:return Polygon()
    if not g.is_valid:g=geo.make_valid(g)
    if g.geom_type not in ('Polygon','MultiPolygon'):g=geo.union_all(list(flat(g)))
    return g
def merge(gs):
    return geo.set_precision(polygons(geo.union_all(gs,grid_size=.001)),.001)
def walls_at(faces):
    bands=defaultdict(list)
    vertical=[]
    for j,rings in faces:
        zs=[p[2] for ring in rings for p in ring]
        lo,hi=min(zs),max(zs)
        if hi>lo:vertical.append((lo,hi,rings))
        elif lo>.018 and abs(normal(rings[0])[2])>.000002:
            p=polygons(Polygon([a[:2] for a in rings[0]],[[a[:2] for a in r] for r in rings[1:]]))
            if not p.is_empty:bands[lo].append((j,p))
    @lru_cache(None)
    def trace(z):
        lines=[l for a,b,r in vertical if a<z<b for l in section(r,z)]
        g,e,w=floor_rooms(lines,.001)
        if e>max(1,w*.01):
            for s in (.002,.005):
                alt,d,q=floor_rooms(lines,s)
                if d<e and alt.area>g.area*.91:g,e,w=alt,d,q
        return g,e,w
    return bands,trace

def probe(i,limit=2):
    bands,trace=walls_at(raw_faces(raw3[selected[i]]))
    for z,faces in sorted(bands.items()):
        area=sum(p.area for j,p in faces)
        if area<limit:continue
        decks=merge([p for j,p in faces])
        below,e,w=trace(z-.00027)
        above,d,q=trace(z+.00027)
        down=decks.intersection(above).difference(below)
        up=decks.intersection(below).difference(above)
        other=decks.difference(below.union(above))
        yield z,decks,down,up,other,below,above,e,d
def describe():
    for ind in sys.argv[1:]:
        for z,decks,down,up,g,below,above,e,d in probe(int(ind)):
            print(ind,z,*[round(a.area,2) for a in (decks,down,up,g,below,above)],round(e,2),round(d,2))


def cached_cuts(ind,heights,out):
    bands,trace=walls_at(raw_faces(raw3[selected[ind]]))
    cache=out/(str(ind)+'.json')
    table=[]
    for h in heights:
        z=round(h-.179,3)
        if z not in bands:continue
        a,e,w=trace(z-.00027)
        b,d,q=trace(z+.00027)
        table.append([h,a.wkb_hex,b.wkb_hex,round(e,4),round(d,4)])
    cache.write_text(json.dumps(table,separators=(',',':')))
def packet():
    import subprocess
    program="""import {surveys as S} from './src/world/campus/downtown/blocks/envelopes.js';
    import {plans} from './src/world/campus/downtown/blocks/plans.js';
    const ground=new Map(plans);
    for(const [id,key,w,faces] of S){
      if(!faces.length)continue;
      const fp=faces.filter(q=>q[3]>1.99&&q[3]===q[6]&&q[6]===q[9]);
      console.log(JSON.stringify([id,key,ground.get(id),fp]));
    }"""
    for line in subprocess.check_output(['node','--input-type=module','-e',program],cwd=project).splitlines():
        ind,key,ground,rows=json.loads(line)
        by_h=defaultdict(list)
        for j,a,b,z,c,d,u,e,f,v in rows:
            p=Polygon([(a,b),(c,d),(e,f)])
            if p.area>.0000001:by_h[z].append(p)
        yield ind,key,ground,by_h
def bake_cuts(where):
    import time
    where.mkdir(parents=True,exist_ok=True)
    t=time.monotonic()
    for ind,key,ground,rows in packet():
        heights=[h for h,tbl in sorted(rows.items()) if sum(p.area for p in tbl)>.105]
        cached_cuts(ind,heights,where)
        print(ind,len(heights),round(time.monotonic()-t,1),flush=True)


def pieces(g):
    # The noded survey can leave hairline cuttings where two snapped
    # jambs share the same edge. Keep small architectural returns. Ignore
    # sub-centimetre ribbons and zero-area output, not small building parts.
    g=polygons(geo.set_precision(polygons(g),.001))
    for p in flat(g):
        if p.area<.00042 or p.area/max(p.length,.001)<.0029:continue
        q=p.simplify(.0009,preserve_topology=True)
        yield rings(orient(q))
def soffit_packets(where,output):
    from csv import writer
    from collections import Counter
    statistics=Counter()
    groups={}
    with (where/'register.csv').open('w') as log:
        w=writer(log)
        w.writerow(['mp','z','deck','down','open','atGrade','lowDangle','highDangle','polygonCount','vertices'])
        for ind,key,ground,rows in packet():
            groups[ind]=[]
            supported=merge([shape(p) for p in ground])
            tab=json.loads((where/(str(ind)+'.json')).read_text())
            for h,a,b,e,d in tab:
                lower,upper=[geo.set_precision(geo.from_wkb(v),.001) for v in (a,b)]
                deck=merge(rows[h])
                # At actual suspended floors the survey has two wall sections.
                # Cut away everything already supported at this level, leaving
                # even small openings and the negative space around columns.
                external=polygons(geo.difference(deck,lower,grid_size=.001))
                exposed=polygons(geo.intersection(external,upper,grid_size=.001))
                # Do not close an atrium. The secondary set is restricted
                # to a first explicit horizontal plate with no surveyed
                # thickness, visible from a lower, open plan position.
                residual=polygons(geo.difference(deck,merge([supported,exposed]),grid_size=.001))
                supported=merge([supported,deck])
                pp=list(pieces(exposed))
                tt=list(pieces(residual))
                n=sum(len(q) for p in pp+tt for q in p)
                w.writerow([ind,h,round(deck.area,3),round(exposed.area,3),round(residual.area,3),
                    round(supported.area,3),e,d,len(pp)+len(tt),n])
                if not pp and not tt:continue
                groups[ind].append([h,pp,tt])
                statistics.update(layers=1,layouts=len(pp)+len(tt),vertices=n)
    output.write_text('// Contains information licensed under the Open Government Licence – Toronto.\n'
        '// tools/downtown/undersides.py. A layer stores finish Z, section-supported\n'
        '// projection rings, and the remaining single-surface returns respectively.\n'
        'export const hangingPlates=new Map([\n'+''.join(' ['+str(i)+',JSON.parse("'+
        json.dumps(table,separators=(',',':'))+'")],\n' for i,table in groups.items() if table)+']);\n')
    print(len(groups),dict(statistics),output.stat().st_size)


if __name__=='__main__':
    if sys.argv[1:]==['--write']:
        where=project/'qa/downtown/under-survey'
        bake_cuts(where)
        soffit_packets(where,src/'hanging.js')
    elif sys.argv[1:]:describe()
    else:print('Choose --write to reconstruct all undersides or specify one or more municipal IDs.')

