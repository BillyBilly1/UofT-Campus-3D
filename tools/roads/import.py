"""Offline survey import, not a runtime dependency. Python 3 + Shapely 2, numpy, pyogrio.
Read the licensed Toronto GeoPackages in the original datum. Write only cut rings,
survey provenance and curb changes. Keep the original survey immutable.
"""
import json, math, sys, hashlib, subprocess
from frontages import assemble
import pedestrian, college_west
from pathlib import Path
import numpy as np
import shapely as geo
from shapely.geometry import Polygon, LineString, Point, box
from shapely.geometry.polygon import orient
import pyogrio
root=Path(__file__).resolve().parents[2]
raw=Path(sys.argv[1]) if len(sys.argv)>1 else root/'qa/downtown/raw/topography'
survey=root/'assets/Campus/survey'
def project(xy):
    x,y=((xy-[-79.4031284576122,43.6609264355332])*[80660.77906857332,111105.63493802775]).T
    d=complex(444.1188778580719,128.71377430210822)
    a,b=d.real/abs(d),d.imag/abs(d)
    return np.column_stack((x*a+y*b,y*a-x*b))
def layers(name):
    _,_,wkb,(ids,tags)=pyogrio.raw.read(str(raw/(name+'.gpkg')),bbox=(-79.431,43.635,-79.359,43.691),columns=['SUBTYPE_DESC','OBJECTID'])
    parts=geo.transform(geo.from_wkb(wkb),project)
    return [(g if g.is_valid else geo.make_valid(g),int(i),str(t))for g,i,t in zip(parts,ids,tags)]

def city_axes():
    import csv
    # Keep the city evidence independent of the hand modelled road list.
    # Include the old perimeter skirt, all streets in the extended map
    # and a collar so that boundary gaps cannot fall out of the inventory.
    frame=box(-1350,-1856,2048,2304)
    kinds={'Local','Collector','Major Arterial','Minor Arterial','Laneway','Access Road',
        'Trail','Walkway','Other','Busway','Collector Ramp','Other Ramp','Minor Arterial Ramp','Major Arterial Ramp'}
    out=[]
    with (raw.parent/'centreline-version-2-4326.csv').open(encoding='utf-8-sig') as src:
        for row in csv.DictReader(src):
            kind=row['FEATURE_CODE_DESC']
            if kind not in kinds:continue
            for piece,points in enumerate(json.loads(row['geometry'] or '{}').get('coordinates',[])):
                if not any(-79.431<x<-79.359 and 43.635<y<43.691 for x,y,*_ in points):continue
                path=LineString(project(np.array(points)[:,:2])).intersection(frame)
                for component,p in enumerate(geo.get_parts(path)):
                    if p.length<.25:continue
                    out.append(dict(id='tcl-'+row['CENTRELINE_ID']+f'-{piece}-{component}',status=row['CENTRELINE_STATUS'],name=row['LINEAR_NAME_FULL'] or kind,
                        kind=kind,points=np.round(np.array(p.coords),3).tolist()))
    (survey/'road-axes.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
    print('City reference ways including boundary controls',len(out))
if __name__=='__main__':city_axes()

def parts(g):
    if g.geom_type=='Polygon':
        if g.area>.0001:yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms:yield from parts(p)

def clean(g):
    return geo.set_precision(geo.union_all(list(parts(geo.make_valid(g)))),.0001)
def union(gs):
    return geo.union_all([clean(g)for g in gs],grid_size=.0001)
def coords(r):
    return [[round(x,4),round(y,4)]for x,y in list(r.coords)[:-1]]
def rings(g):
    a=orient(g,1.)
    return [coords(a.exterior)]+[coords(r)for r in a.interiors]
def digest(f):return hashlib.sha256((survey/(f+'.json')).read_bytes()).hexdigest()
def read(f):return json.loads((survey/(f+'.json')).read_text())

def ends(regions):
    # A stroked line ends in six equal 30 degree chords. Fit the diameter,
    # verify the spacing, orientation and all five intermediate points.
    for i,p in enumerate(regions):
        for j,loop in enumerate(p):
            a=np.array(loop+loop[:6])
            for k in range(len(loop)):
                q=a[k:k+7]
                if len(q)<7:continue
                c=(q[0]+q[-1])/2
                r=np.linalg.norm(q[-1]-c)
                if not .55<r<12:continue
                side=(q[-1]-c)/r
                d=np.array([side[1],-side[0]])
                expected=c+r*np.array([d*math.sin(t)-side*math.cos(t)for t in np.linspace(0,math.pi,7)])
                if np.max(np.abs(expected-q))>.022:continue
                yield i,j,k,c,r,d,side

def recut():
    source=read('surfaces')
    roads=layers('edge-of-road')
    import richmond
    richmond.build(sys.modules[__name__],roads)
    # Independent of scene material IDs and hand-authored profiles. Merge
    # neighbouring records before insetting so junctions stay testable.
    frame=box(-1350,-1856,2048,2304)
    envelope=geo.union_all([g.intersection(frame) for g,i,t in roads if g.intersects(frame)],grid_size=.01)
    # A two-metre inset erased entire service lanes. Inset the lane
    # network separately. Keep traceable IDs on the unmerged boundaries.
    selected=[(g.intersection(frame),i,t) for g,i,t in roads if frame.intersects(g)]
    alleys=union(g for g,i,t in selected if t=='Lane Edge')
    interior=union([geo.buffer(envelope,-1.35,quad_segs=3),geo.buffer(alleys,-.42,quad_segs=3)])
    protected=[rings(q) for q in parts(clean(geo.simplify(interior,.035))) if q.area>.22]
    trace=[[i,t,[rings(q) for q in parts(clean(g))]]for g,i,t in selected]
    (survey/'road-boundaries.json').write_text(json.dumps(dict(
       attribution='Contains information licensed under the Open Government Licence – Toronto. Edge of Road.',
       extent=list(frame.bounds),features=trace),separators=(',',':'))+'\n')
    (survey/'road-interior.json').write_text(json.dumps(dict(
       attribution='Contains information licensed under the Open Government Licence – Toronto. Edge of Road.',
       inset=1.35,laneInset=.42,polygons=protected),separators=(',',':'))+'\n')
    patches=[];masks=[];walks=[];caps=[];seams=[]
    # Constrain the city survey to gaps in the authored streets. Intersect
    # each project line with actual road polygons, including island holes.
    def extend(name,ids,region,connections,walkWidth,walkBounds=None):
        selected=[(g,i)for g,i,t in roads if i in ids]
        assert set(i for g,i in selected)==set(ids),name
        surface=union([g.intersection(region)for g,i in selected]+[Polygon(q) for q in connections])
        if name=='Queen’s Park Crescent E':
            # Fit both surveyed normals. Do not cut a step where the old
            # transport polygons switch width north of the tangent.
            surface=clean(surface.intersection(Polygon([(1046.63,-68.95),(1059.51,-68.73),
                (1058.35,-57),(1057.35,-46),(1057.16,-44),(1048.16,-44),(1048.04,-46),(1047.12,-57)])))
        walk=clean(surface.buffer(walkWidth,join_style=2,mitre_limit=1.32).difference(surface).intersection(walkBounds or region))
        masks.append(surface);walks.append(walk)
        seams.append(dict(name=name,ids=ids,area=round(surface.area,2)))
    extend('Wellesley W → Bay',[18726,7645],box(1206,1.4,1338,14.42),
           [[(1204,1.64),(1206.55,1.69),(1224,1.75),(1231,13.71),(1206.32,13.91),(1204,13.87)],
            [(1324,3.2),(1338,3.2),(1338,14.42),(1324,14.42)]],2.1,box(1206,-1,1336,16.44))
    extend('Queen’s Park Crescent E',[8895],box(1045,-69,1060,-46),
           [[(1046.62,-68.95),(1059.52,-68.73),(1057.16,-44),(1048.16,-44)]],2.17,box(1043,-68.86,1062,-46))
    extend('St Mary → Bay',[18807,7784],box(1274,362.65,1329.83,371.85),
           [[(1273,364.69),(1275,364.72),(1286,363.94),(1286,370.63),(1274.97,371.96),(1273,371.95)],
            [(1316,363.96),(1329.83,363.1),(1329.83,371.85),(1316,370.44)]],1.93,box(1275,360.7,1328.42,374))
    extend('St Joseph → Bay',[7659],box(1329,153.21,1334.05,162.62),[],1.85,box(1329,152.61,1333,162.74))
    extend('Robert / Russell',[22887,23449,23153,23505,23448,23139],
        union([box(-5.94,-369,5.23,-124),box(-5.94,-196.38,69.8,-179.76)]),
        [[(-4.25,-121),(4.25,-121),(3.28,-143),(-3.18,-143)],
         [(-3.26,-361),(3.91,-361),(5.12,-371.66),(-5.23,-371.66)],
         [(60,-191.18),(70,-191.51),(70,-183.81),(60,-184.01)]],2.07,
         union([box(-8.2,-370.91,7.49,-121),box(-7,-198.5,67.4,-177.68)]))
    extend('Sussex → Robert',[23426,23464],box(-4.21,383.73,23.14,391.12),[[(16,383.76),(23.14,383.77),(23.14,392.55),(16,391.12)]],2.04,box(-4.21,380.93,23.14,393.3))
    bloor,garage,stable,major,main,service,glasgow=assemble(sys.modules[__name__],roads,masks,walks,seams)
    # The dedicated College survey is the authoritative carriageway.
    # Spadina's reservation, portal, TTC platforms and bike lanes own their
    # own finishes. Stop the much older UTSG paths at their exact footprint.
    college=read('college')['paving']
    deck=union(Polygon(r['rings'][0],r['rings'][1:]) for r in college if r['surface']==0)
    # The College renderer already cuts its old asphalt at this service
    # throat. Reserving that same uncut polygon here removed both owners.
    deck=clean(deck.difference(service.intersection(box(540,-457,548,-439))))
    # Both service ramps, the institutional walk, and the full skewed
    # Sussex arm have their own mesh and walking profile. Use exactly
    # those boundaries for retiring the older, wider campus surfaces.
    spadina=json.loads(subprocess.check_output(['node','--input-type=module','-e',
      "import {sussexFootprints} from './src/simulation/campus/sussex.js';"
      "import {mewsFootprints} from './src/simulation/campus/sussex-mews.js';"
      "import {bedfordFootprints} from './src/world/campus/streets/bedford-courts.js';"
      "import {martelFootprints} from './src/world/campus/streets/martel-walk.js';"
      "console.log(JSON.stringify([...sussexFootprints(),...mewsFootprints(),...bedfordFootprints(),...martelFootprints()]));"],cwd=root))
    # The University Station court already has its own continuous asphalt.
    reserved=union([deck,bloor,garage,stable,major,
                    box(928.84,616.35,946.44,640.01),box(192.17,-312.18,212.77,-295.74),box(131.81,382.66,161.68,479.48),
                    Polygon([(131.81,479.48),(161.68,479.48),(161.42,491.35),(130.83,491.35)]),
                    box(144.33,215.896,161.68,382.66),
                    # Road and four corner surfaces in harbord-junction.js
                    box(126.7,194.19,164.09,215.896),
                    # The Spadina frontage and the two Harbord corner
                    # ramps replace old sidewalk and asphalt fragments.
                    Polygon([(158.461,111.86),(162.04,111.86),(161.77,128.02),
                        (162.09,190.63),(162.40,193.28),(162.57,193.49),
                        (161.8078,194.19),(158.461,194.19)]),
                    Polygon([(164.09,195.526),(164.47,195.80),(164.50,195.82),
                        (166.81,196.67),(164.09,196.6935)]),
                    box(164.09,215.24,196.32,215.896),
                    *[Polygon(q) for q in spadina]])
    westBed,westArea=college_west.prepare(sys.modules[__name__],roads,masks,seams)
    through=union(masks)
    sidewalk=clean(union(walks).difference(through))
    old=union(Polygon(q[0],q[1:]) for q in source[12]['polygons'])
    # The transverse alignment of Bay is surveyed separately, and owns the
    # intersection centre. The underpass, real circles and islands keep their
    # own surfaces. No buffers are applied to those paths.
    from bay_upper import reserve as bay_reserve
    bayDomain=bay_reserve(sys.modules[__name__])
    crescent=json.loads(subprocess.check_output(['node','--input-type=module','-e',
      "import {crescentLandings} from './src/simulation/campus/bridge.js';"
      "console.log(JSON.stringify(crescentLandings()));"],cwd=root))
    # The south taper used to penetrate the adjacent footway and
    # bury the east white line. Retain the real lower Wellesley deck.
    special=[*(Polygon(p) for p in crescent),westBed,bayDomain,
             Polygon([(644.94+10.077*.26/52.374,-410.817),(659,-410.785),
                      (659,-390.545),(644.94-9.933*.26/52.374,-390.807)])]
    # One partially occluded arc does not have all seven original samples.
    caps.append(dict(polygon=44,ring=0,index=11,x=644.54,y=-400.54,action='join'))
    # D53 packet exposure survey. Under 20% of the old cap still visible.
    # Later roads/forecourts own the finish at these locations, so remove
    # the legacy cap without inserting a new raised sidewalk above them.
    covered=set([(246.08, -146.19), (664.19, 629.92), (460.06, 645.935), (318.205, 644.93), (220.11, 644.24), (136.385, 507.705), (138.175, 388.1), (140.21, 205.915), (750.83, 184.1), (937.27, -331.75), (969.0, -165.01), (868.8, -104.07), (1127.87, 84.35), (478.67, 284.02), (493.72, 333.615), (515.85, 466.71), (344.57, 489.82), (209.81, 437.76), (662.1, 316.42), (1130.84, 65.65), (772.71, 202.5), (352.82, -239.4), (506.4, -30.78), (511.76, 286.37), (709.63, 160.31), (137.29, 158.0), (138.13, 422.56), (137.435, 491.67), (1214.165, 458.46), (1254.12, 458.42)])
    offcuts=[];trims=[];shoulders=[];retired=[]
    for i,j,k,c,r,d,s in ends(source[12]['polygons']):
        x,y=c
        p=lambda u,v:c+u*d+v*s
        row=dict(polygon=i,ring=j,index=k,x=round(x,3),y=round(y,3),r=round(r,3))
        caps.append(row)
        # Ends hidden under newer full-width surveys must not tunnel back
        # through them. Clip the old crown to its own last normal section.
        join=through.distance(Point(*c))<.6 or 1339<x<1345 and 154<y<162
        row['action']='join' if join else 'return'
        collar=2.45 if r>=3 else .15
        span=r+collar
        mouth=clean(Polygon([p(u,v)for u,v in [(-.03,-span),(span+.1,-span),(span+.1,span),(-.03,span)]]))
        # Tangent curb returns and a flat face, scaled to the access width.
        # This cut also retires the old concentric sidewalk and curb lines.
        t=min(.92,.33*r); w=.65*t
        front=clean(Polygon([p(u,v) for u,v in [(-.09,-r),(.09,-r),(w,-r+.10*t),(t,-r+.53*t),
                        (t,r-.53*t),(w,r-.10*t),(.09,r),(-.09,r)]]))
        edge=clean(Polygon([p(u,v)for u,v in [(-.01,-r-.02),(-.01,r+.02),(.53*r,r+.02),
                       (1.02*r,.53*r),(1.02*r,-.53*r),(.53*r,-r-.02)]]))
        loss=clean(old.intersection(edge).difference(front if not join else Polygon()))
        offcuts.append(loss)
        if (row['x'],row['y']) in covered:
            row['action']='underlay'
            retired.append(loss)
        elif join:
            trims.append(mouth)
        else:
            # Only the original asphalt becomes the turnaround apron. Keep
            # adjacent stair landings, planting and entrances in their layer.

            # Square the outer edge too. Keep a walkable apron and a
            # squared, short return where it meets the turf.
            apron=clean(Polygon([p(u,v)for u,v in [(-.03,-span),(.7*collar,-span),(t+collar,-span+.4),
                   (t+collar,span-.4),(.7*collar,span),(-.03,span)]]))
            shoulders.append(apron.intersection(mouth))
            trims.append(mouth)
    outdated=union([box(1147,77.2,1238,83.1),box(1294.8,127.1,1299.92,152.31)])
    road=clean(old.difference(union(offcuts)).difference(outdated).union(through).difference(union(special)).difference(reserved))
    # Do not close the tiny slots separating private yards from this network.
    assert road.difference(old).difference(through).area < .25
    # Charles West is a hand-authored arterial. Retire only its legacy
    # roadbed, never the building thresholds alongside it.
    road=clean(road.difference(box(1206.57,448.39,1290,459.79)))
    # The north shipping court and south post office loading doors
    # are two distinct lots. Preserve the planted strip between them.
    court,bays=json.loads(subprocess.check_output(['node','--input-type=module','-e',
      "import {shippingCourt,loadingBays,loadingLip} from './src/simulation/campus/station-service.js';"
      "console.log(JSON.stringify([shippingCourt,loadingBays.map(([a,b,y])=>"
      "[[a,y],[b,y],[b,loadingLip(b)],[a,loadingLip(a)]])]));"],cwd=root))
    apronNorth=Polygon(court)
    assert not apronNorth.intersects(deck)
    road=clean(road.union(apronNorth))
    service=union([apronNorth]+[Polygon(b)for b in bays])
    trim=union(trims+special)
    # Restrict the shoulder to the existing transport reserve. Never
    # cross a stair, a private courtyard or the wall of the neighbouring lot.
    reserve=union([old]+[Polygon(q[0],q[1:])for i in (5,13)for q in source[i]['polygons']])
    apron=clean(union(shoulders).intersection(reserve))
    newWalk=clean(union([sidewalk,apron]).difference(road).difference(union(special)))
    bank=clean(trim.intersection(reserve).difference(road).difference(newWalk).difference(union(special)))
    # Preserve existing return walks where they have a different elevation.
    # Reassign the residual shoulder of a former through cap to verge paving.
    restore=clean(union(offcuts).difference(road).difference(newWalk).difference(union(special)))
    # Match the neighbouring lot outside the squared end. In particular
    # never reproduce the lost semicircle as a contrasting strip of pavers.
    existing=union(Polygon(q[0],q[1:]) for q in source[5]['polygons'])
    yard=union(p for p in parts(restore) if existing.distance(p)<.015)
    bank=union([bank,restore]).difference(yard)
    college_west.tie(sys.modules[__name__],westBed,westArea,road)
    newWalk=clean(newWalk.difference(westArea))
    bank=clean(bank.difference(westArea))
    yard=clean(yard.difference(westArea))
    # Split the long triangles at grade transitions, before triangulation.
    contours=[box(531.86,-227.04,535.55,-220.82),box(540,-456,548,-442),box(1310,-456,1356,-413),box(1250,-424.401,1285,-409.401),
              box(161,292,165.4,302),box(161,483,165.4,493),box(-10,-136,8,-121),box(-10,-373,8,-358),box(51,-199,73,-178),
              box(685,-460,701,-413),box(1044,-70,1061,-46),box(1320,0,1340,16),
              box(1315,362,1332,373),box(1323,150,1334,163)]
    contours.extend([box(-7,121,6,136),box(-8,184,6,197.93),box(16,383,23.14,393),box(60,378,70,398),
      box(62,441,69,449.771),box(1210.111,79.75,1215.1,82.877),box(1226,692,1233.95,701),box(1240.19,692,1248,701),
      box(1314,692,1326,701),box(1334,691,1343,700),box(1497,690.74,1509,699)])
    contours.extend([box(1145,74,1153,82.01),box(1245,74,1252.19,82.01),
      box(1294,81.82,1302,87),box(1294,146,1302,152.31),box(1445,540.75,1462,566.1),
      box(1346,253,1358,273),box(1394,239,1409,258),box(596,-460,688,-443),
      box(382,-457,404,-437),box(60,-373,71,-363),box(2,-329,13,-317),box(2,-147,13,-136),
      box(-10,216.83,8,222),box(-26,196,-5.61,217),box(-283,-369,-170,-359),box(-89,-371,-73,-359),box(79,-397,89,-390),
      box(-86,269.1,-76,277),box(-86,-293,-76,-285),box(-98,0,-93,16),
      box(62,149,69,159),box(60,50,69,60),box(60,-60,69,-50),box(62,256,68,263)])
    contours.extend([box(-606,749.36,-588,762.02),box(-709,769.35,-689,781.10),
                     box(-606,536,-588,548.36),box(-709,514,-689,528.89)])
    # Remove legacy turf in the exact Horizon road reserve, even at the
    # transition from the walkable terrain to the lower perimeter skirt.
    horizon=union(LineString([a,b]).buffer(w,cap_style=2) for a,b,w in [
        ((96,-381.28),(-187.3,-378.23),10.11),((644.94,-400.74),(947.15,-399.343),10.11),
        ((398.35,-441),(399.961,-602.031),4.21),((494,-450),(497.803,-602.648),5.89),
        ((592.8,-450),(594.902,-602.83),4.15)])
    newWalk=clean(newWalk.difference(reserved))
    # A replaced survey strip must be partitioned completely. Its old
    # curb and pavement are clipped with the road, so restoring only
    # the original road footprint leaves a trough down to the underlay.
    # St Basil has a grass verge at St Joseph, a paved institutional
    # apron at the west garage and a walk on the east side of the neck.
    margin=clean(outdated.difference(union([road,reserved,newWalk,*special])))
    walkSide=union([box(1147,77.2,1186.15,83.1),box(1214,77.2,1238,83.1),
                    box(1298,126,1300,153),box(1294.78,149.30,1300,152.31)])
    newWalk=union([newWalk,margin.intersection(walkSide)])
    bank=union([bank,margin.difference(walkSide)])
    assert margin.difference(union([newWalk,bank])).area<.0001
    assert margin.intersection(road).area<.0005
    bank=clean(bank.difference(reserved))
    yard=clean(yard.difference(reserved))
    # Galbraith service road shares a skew western end with the
    # original College survey. The entrance runs down to the southern
    # lip between the two existing arcade plinths.
    galbraith=Polygon([(525.34,-230.395),(529.82,-230.395),(529.82,-228.3973),(525.34,-228.3917)])
    # One source for the two driveway mouths, the ramp, the guide
    # samples and the underlying turf and sidewalk cutouts.
    driveway=json.loads(subprocess.check_output(['node','--input-type=module','-e',
      "import {hildaFootprint,hildaWalk,hildaSpur} from './src/simulation/campus/devonshire-drive.js';"
      "console.log(JSON.stringify([hildaFootprint,hildaWalk,hildaSpur]));"],cwd=root))
    hilda=union(Polygon(q) for q in driveway)
    clear=union([service,westArea,hilda,galbraith,road.intersection(box(531.85,-227.01,535.56,-220.99)),box(286.5,-102.417,293,-95.98),through,sidewalk,newWalk,trim.intersection(reserve),union(special),union(retired),reserved,outdated])
    road,pedestrianCut,footEdges,footEnds=pedestrian.recut(sys.modules[__name__],source,clear,road,newWalk,patches)
    import college_yards
    courts=college_yards.assemble(sys.modules[__name__],road,newWalk)
    import rear_landings
    rear=rear_landings.write(sys.modules[__name__],road,newWalk,bank,yard)
    if rear is not None:courts=union([courts,rear])
    cells=list(parts(road))
    for clip in contours:
        cells=[p for q in cells for region in ([q.intersection(clip),q.difference(clip)] if q.intersects(clip) else [q])for p in parts(region)]
    for l,layer in enumerate(source[:14]):
        if l==0 or l in pedestrian.WALKS or l==5:continue
        if l==12:
            patches.append([12,-1,[rings(p)for p in cells]])
            continue
        target=union([clear,horizon,glasgow,courts]) if layer['surface']==7 else clear
        geo.prepare(target)
        for i,poly in enumerate(layer['polygons']):
            initial=Polygon(poly[0],poly[1:])
            if not target.intersects(initial):continue
            shape=clean(initial)
            result=clean(shape.difference(target))
            if shape.symmetric_difference(result).area>.0002:
                patches.append([l,i,[rings(p)for p in parts(result)]])
    # Cut curbs and old centre stripes as lines, including those whose
    # endpoints both lie outside the removed part.
    def lines(name,area):
        out=[]
        geo.prepare(area)
        for i,(x,y,u,v) in enumerate(read(name)):
            q=LineString([(x,y),(u,v)])
            if not area.intersects(q):continue
            out.append([i,[np.round(np.array(seg.coords),4).flatten().tolist() for seg in geo.get_parts(q.difference(area)) if seg.length>.006]])
        return out
    curbs=lines('curbs',union([union([clear,box(531.85,-226.95,535.6,-221.08)]).buffer(.012),pedestrianCut]))
    stripeCut=union([service,trim,reserved]+offcuts+special)
    marks=lines('lines',stripeCut)
    # Keep cross-street mouths open even where the sidewalk runs beside
    # the old cap. This also removes transverse survey curb fragments.
    edge=road.boundary.intersection(union([newWalk.buffer(.01),sidewalk.buffer(.01)]))
    edge=edge.difference(union(special).buffer(.025))
    edges=[np.round(q,4).tolist() for q in footEdges]
    for part in geo.get_parts(edge):
        if part.length<.05:continue
        for a,b in zip(list(part.coords),list(part.coords)[1:]):
            if math.dist(a,b)>.04:edges.append(np.round([*a,*b],3).tolist())
    # Temporary southern limit when running the stand-alone campus survey.
    # The downtown project owns these halves when its street pack is built.
    standalone={31642:box(596.95,-493.1,686,-456),56259:box(686,-493.1,701,-456),
        43549:box(540,-493.1,549,-456),55805:box(1325,-493.1,1348,-456),55806:box(1260,-493.1,1280,-424.401)}
    outside=clean(union(g.intersection(standalone[i]) for g,i,t in roads if i in standalone).difference(road))
    result=dict(south=[rings(p) for p in parts(outside)],licence='Contains information licensed under the Open Government Licence – Toronto. © OpenStreetMap contributors, ODbL.',
       hashes={f:digest(f) for f in ['surfaces','curbs','lines','college','steps']},walkEnds=footEnds,caps=caps,seams=seams,patches=patches,
       yard=[rings(p)for p in parts(yard)],bank=[rings(p)for p in parts(bank.difference(newWalk))],walk=[rings(p)for p in parts(newWalk)],curbs=curbs,edges=edges,lines=marks,
       changed=[rings(p)for p in parts(union([clear,horizon,glasgow,pedestrianCut,courts]))])
    (survey/'road-recuts.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n')
    print('Caps',len(caps),'joins',sum(c['action']=='join'for c in caps),'road Δ',road.area-old.area,'walk',newWalk.area,'curbs',len(curbs),len(edges))
if __name__=='__main__':recut()
