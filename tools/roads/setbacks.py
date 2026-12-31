"""Avenue north of Bloor. Rebuild the space between modelled façades and
the arterial from the measured walk, lane and parking inventories. Run after
import.py. Input meshes are regenerated from the authoring modules here.
"""
import json,importlib,math,subprocess
import numpy as np
import shapely as g
from shapely.geometry import box,LineString,Polygon,Point
from shapely.geometry.polygon import orient
A=importlib.import_module('import')
clean,union,parts=A.clean,A.union,A.parts
base=A.root
frame=box(810,703.56,1060,1418)
def read(name):
    return {i:clean(p.intersection(frame)) for p,i,tag in A.layers(name) if frame.intersects(p)}
def load(code):
    return json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=base))
def assemble(data):
    roads=read('edge-of-road')
    walks=read('physical-area-of-sidewalks')
    lots=read('physical-area-of-parking-lots')
    def by_id(table,ids):return union(table[i] for i in ids)
    rows=data['stations']
    axis=Polygon([(x-53,y)for y,x,*_ in rows]+[(x+53,y)for y,x,*_ in rows[::-1]])
    envelope=union([axis,*[Polygon(q) for q in data['reserves']]])
    envelope=clean(envelope.intersection(frame))
    # Recesses and covered doors use the actual modelled ground floor,
    # never a flat roof extrusion. The plaza stops at the 150 Bloor wall.
    blocks=union([box(957,677.53,1008.46,718.38),*[Polygon(q)for q in data['rings']]])
    paths=np.array(data['paths']).reshape((-1,3,2))
    floors=g.polygons(paths)
    groups=[]
    for i in range(0,len(floors),4000):
        groups.append(clean(g.union_all(floors[i:i+4000],grid_size=.0001)))
    authored=union(groups)
    # A sign post or a pebble does not own the footpath under it.
    retained=union(q for q in parts(authored) if q.area>.11)
    bedford=load("import {bedfordFootprints} from './src/world/campus/streets/bedford-courts.js';"+
                  "console.log(JSON.stringify(bedfordFootprints()))") if (
                  base/'src/world/campus/streets/bedford-courts.js').is_file() else []
    used=union([retained,blocks,*[Polygon(q)for q in bedford]])
    free=clean(envelope.difference(used))
    # The rears of the Davenport plots, Pears and the last west alley.
    # Narrow discrepancies at the other junctions belong to the sidewalk.
    ids=[42728,42866,4505,4550,4356]
    parkingIds=[12626,12628,7101,12613,12607,6889,12618,18214,7129,12623,4310,12621]
    lotsArea=by_id(lots,parkingIds)
    municipal=by_id(roads,ids)
    road=clean(union(q for q in parts(municipal.intersection(free)) if q.area>1.5))
    parking=clean(lotsArea.intersection(free).difference(road))
    adjacent=clean(free.difference(union([road,parking])))
    public=clean(union(walks.values()).intersection(adjacent))
    # 2025 aerial checks. A pair of painted parking rows facing one
    # another, with a shared driveway to Pears between the two rows.
    strokes=[]
    for x,u,y,n in [(950.74,956.44,1388.96,9),(964.03,969.76,1389.21,9)]:
        for i in range(n+1):
            v=y+i*2.47
            strokes.append(box(x,v-.047,u,v+.047))
    white=clean(union(strokes).intersection(parking))
    parking=clean(parking.difference(white))
    # Gardens behind west-side houses and beside the two east courts.
    # Keep the public walk and an unbroken entry apron along the walls.
    parcels=union([box(846,782,886,878),box(852,909,886,985),
                  box(850,1007,907.6,1080),box(842,1094,915,1149),
                  box(848,1180,901,1235),box(858,1254,905,1302),
                  box(964,1037,991,1078),box(967,1092,994,1118),
                  box(950,1156,974,1165),box(968,1340,996,1386)])
    forecourt=clean(adjacent.difference(public))
    turf=clean(forecourt.intersection(parcels).difference(
        blocks.buffer(1.37,join_style=2,mitre_limit=1.3)))
    plots=union(q for q in parts(turf) if q.area>.8)
    paving=clean(forecourt.difference(plots))
    # Cut the lot throat 1.6 m before its junction with Pears. The
    # vehicle surface slopes from the parking bays into the lane bed.
    taper=clean(parking.intersection(box(956,1413.2,965,1415)))
    parking=clean(parking.difference(taper))
    output=[]
    for kind,area in [('walk',public),('apron',paving),('plant',plots),
                      ('service',road),('parking',parking),('paint',white),('drive',taper)]:
        for p in parts(area):
            if p.area<.0001:continue
            l,b,r,t=p.bounds
            for j in range(math.floor(b/32),math.ceil(t/32)):
                for k in range(math.floor(l/32),math.ceil(r/32)):
                    cell=box(k*32,j*32,k*32+32,j*32+32)
                    for q in parts(clean(p.intersection(cell))):
                        output.append([kind,A.rings(q)])
        print(kind,round(area.area,4),'m²')
    check=union(Polygon(r[0],r[1:]) for _,r in output)
    missing=free.difference(check).area
    overlap=check.intersection(used).area
    print('survey m²',free.area,'missing',missing,'conflicts',overlap,'regions',len(output))
    assert missing<.1 and overlap<.1
    # Keep the original context ground only beyond the district limit
    # and inside otherwise empty building shells. One clipped surface,
    # with no overlap at the old 46-segment page breaks.
    domain=box(684,703.56,1230,1418)
    built=union([retained,check,*[Polygon(q)for q in bedford]])
    context=clean(domain.difference(envelope).union(blocks.intersection(domain).difference(built)))
    fringe=[]
    for j in range(21,45):
        for i in range(21,39):
            tile=box(i*32,j*32,i*32+32,j*32+32)
            if not context.intersects(tile):continue
            for part in parts(clean(context.intersection(tile))):
                fringe.append(A.rings(part))
    print('context sheets',len(fringe),'conflict',context.intersection(check).area)
    assert context.intersection(check).area<.01
    # Store shared edge intervals only. A kerb has a vertical return,
    # never a second horizontal slab or a wall across the driveway.
    banks=[('service',road),('parking',union([parking,white])),('drive',taper),
           ('plant',plots),('walk',union([public,paving]))]
    sides=[]
    def lines(f):
        if f.geom_type=='LineString':
            p=list(f.coords)
            for a,b in zip(p,p[1:]):
                if math.dist(a,b)>.0002:yield [[round(t,4)for t in u]for u in (a,b)]
        elif hasattr(f,'geoms'):
            for h in f.geoms:yield from lines(h)
    for i,(k,a) in enumerate(banks):
        for m,b in banks[i+1:]:
            if (k,m) in [('service','drive'),('parking','drive')]:continue
            # The upper surface lies on the left, so a riser wound
            # from p to q then upward faces the lower surface.
            for poly in parts(b):
                if not poly.intersects(a):continue
                for p,q in lines(orient(poly,1).boundary.intersection(a.boundary)):
                    sides.append([k,m,p,q])
        for poly in parts(a):
            for p,q in lines(orient(poly,1).boundary.intersection(context.boundary)):
                sides.append(['context',k,p,q])
    # Limit the fringe and riser data to authoring. The runtime only
    # needs the usable ground polygons and the slope at the lot.
    file=base/'src/world/campus/streets/axis/forecourt-edges.js'
    file.write_text('// Generated by tools/roads/setbacks.py. Contains information licensed under the Open Government Licence – Toronto.\n'
        +'export const edges = '+json.dumps(dict(fringe=fringe,sides=sides),separators=(',',':'))+';\n')
    print('shared edges',len(sides),'Pears taper',taper.area)
    data=dict(eor=ids,parking=parkingIds,walk=sorted(walks),district=A.rings(envelope),pieces=output)
    out=base/'src/simulation/campus/axis-setbacks.js'
    out.write_text('// Generated by tools/roads/setbacks.py. Contains information licensed under the Open Government Licence – Toronto.\n'
        +'export const setbacks = '+json.dumps(data,separators=(',',':'))+';\n')
if __name__=='__main__':
    assemble(json.loads(subprocess.check_output(['node','tools/roads/setback-edges.mjs'],cwd=base)))
