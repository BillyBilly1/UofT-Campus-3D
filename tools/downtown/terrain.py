"""Cut physical street surfaces at measured road edges and the original model seams.
Source data remain in the Campus projection. Never infer a street from a parcel AABB.
"""
from observations import *
import gardens
from pavement_network import linked_mesh
from street_rises import profiles
from collections import defaultdict
from shapely.geometry.polygon import orient
from shapely.ops import linemerge
import os,re,sys,time
from functools import lru_cache
from math import ceil, floor, hypot
from shapely import set_precision as snap

def sound(p,step=.003):
    if p.is_empty:return Polygon()
    if not p.is_valid:p=geo.make_valid(p)
    if p.geom_type not in ('MultiPolygon','Polygon'): p=geo.union_all(list(flat(p)))
    if p.is_empty:return Polygon()
    return snap(p,step)
def combine(regions,step=.003):
    a=[sound(p,step) for p in regions if not p.is_empty and p.area>step*step]
    if not a:return Polygon()
    return sound(geo.union_all(a,grid_size=step),step)
def tidy(gap,p):
    if p.is_empty:return Polygon()
    q=sound(p)
    # Close short seams introduced by the separate City R-trees only.
    return sound(q.buffer(gap,quad_segs=2,join_style='mitre',mitre_limit=1.3).buffer(-gap,quad_segs=2,join_style='mitre',mitre_limit=1.3))
def linepart(p):
    return geo.union_all(list(lines(p)))
def pieces(p,grid=48,minarea=.0001):
    if p.is_empty:return
    shapes=list(flat(p))
    tree=geo.STRtree(shapes)
    left,bottom,right,top=p.bounds
    for x in range(floor(left/grid),ceil(right/grid)):
        for y in range(floor(bottom/grid),ceil(top/grid)):
            b=box(grid*x,grid*y,grid*(x+1),grid*(y+1))
            for i in tree.query(b):
                for shell in flat(shapes[i].intersection(b)):
                    if shell.area<minarea:continue
                    if not shell.is_valid:continue
                    a=orient(shell,1.)
                    yield a
def linecoords(g,n=3):
    return [[round(x,n),round(y,n)] for x,y in g.coords]
def shorten(q):
    return [[round(x,3),round(y,3)] for x,y in q]
def subsection(line,a,b):
    from shapely.ops import substring
    return substring(line,a,b)

study=Polygon(surveydata('boundary')['ring'])
spine=source/'streets'
spine.mkdir(exist_ok=True)
def write_source(file,k,data,osm=False):
    file.parent.mkdir(exist_ok=True,parents=True)
    with file.open('w') as f:
        f.write('// Contains information licensed under the Open Government Licence – Toronto.\n')
        if osm:f.write('// © OpenStreetMap contributors, ODbL 1.0. See docs/downtown/sources.md.\n')
        f.write('// Campus projection. Survey and manual edits in tools/downtown/.\n')
        f.write('export const '+k+' = [\n')
        for row in data:f.write('  '+dumps(row)+',\n')
        f.write('];\n')
# Isolated integrations use an immutable survey of the two adjoining
# model packages. A live authoring edit must not change the pits after
# transfer boundaries have already been calculated.
builders=qa/os.environ.get('DOWNTOWN_FREEZE','')
def buffer(z):
    f=builders/z/'buffer.json'
    return combine(Polygon(p) for p in load(f))
def bands(q):
    a=q['p']
    if q.get('curb'):
        p=q['curb']
        return tuple(Polygon([(z[0],z[k]) for z in p]+[(z[0],z[k+1]) for z in p[::-1]]) for k in (1,3))
    if q['source']=='branch':
        l=LineString([v[:2] for v in a])
        return tuple(l.buffer(w,cap_style=2,join_style=2) for w in (a[0][2],sum(a[0][2:])))
    def sweep(side,walk):
        widths=q.get('opposite') if walk and side>0 else None
        if widths is not None:assert len(a)==len(widths)
        result=[]
        for i,(x,y,w,t) in enumerate(a):
            d=side*(w+walk*(widths[i] if widths is not None else t))
            result.append((x+d,y) if q['northbound'] else (x,y+d))
        return result
    strip=tuple(Polygon(sweep(-1,w)+sweep(1,w)[::-1]).buffer(0) for w in (0,1))
    if q.get('tip'):
        end=bands(dict(source='tip',p=q['tip'],northbound=False))
        strip=tuple(g.union(t) for g,t in zip(strip,end))
    if q.get('court'):
        court=Polygon(q['court'])
        assert court.is_valid and 224<court.area<227
        strip=tuple(g.union(court) for g in strip)
    return strip
def surface_way(t):
    # Retain level zero under-building passages even below a bridge.
    return (t.get('layer','0') in ['0','0.0'] and t.get('bridge') not in ('yes','boardwalk')
        and t.get('tunnel') not in ('yes','passage') and t.get('indoor')!='yes'
        and t.get('location')!='underground' and t.get('level','0') in ('0','0;1','0.0','ground','G'))
def width(t,fallback):
    try: w=float(str(t.get('width',fallback)).split(' ')[0].replace(',','.'))
    except (ValueError,TypeError):return fallback
    return min(15,max(.45,w))
def segments(k):
    return [(shape(a['p']),a['t']) for a in surveydata('topo-'+k)]
def objects(k):
    return [(Point(a['p']),a['t']) for a in surveydata('topo-'+k)]
@lru_cache(None)
def field():
    # The four perimeter streets themselves and the entire facing rows are
    # retained. Add courtyard ground to the furthest southern roof, even
    # when a long civic parcel is visible obliquely through a gap.
    south=box(405.9,-1560,1482.5,-1430)
    shell=combine([study,study.buffer(24,join_style=2),south])
    # The earlier several-km-wide approach plates conceal street gutters.
    # Restrict this new bed to the actual uncovered public realm.
    extent=Polygon([(303.3,-456),(1583,-456),(1589,-1460),(1472.4,-1460),
        (1472.4,-1576),(415,-1576),(415,-1384),(383,-1353),(383,-1293),
        (313.4,-1293),(313.4,-1059),(314,-1040),(365.44,-1035.9),
        (365.44,-917.25),(320.6,-917.25),(320.6,-706),(301.1,-704.7)])
    # UTSG already resolves the campus entrance thresholds. The connectors
    # here stay clear of the lobby slab under College Street.
    # La Plante enters an existing College Street apron 31 m beyond the
    # old side-street cutoff. Match the municipal curbs at both ends.
    north=Polygon([(1261.475,-424.401),(1275.523,-424.401),(1276.625,-456.051),(1261.872,-456.051)])
    return sound(shell.intersection(extent).union(north))
# The school slab and two publicly accessible passages are carried by
# the Ted Rogers model. At TMU Station only the underground substrate
# is omitted. Dundas stays walkable and paved above both levels.
rogersMask=Polygon([(1355.91,-1007.52),(1457.72,-1007.52),(1457.72,-1082.49),
    (1421.65,-1082.49),(1421.65,-1082.46),(1355.91,-1082.46)])
subway=box(1553.91,-1008.74,1573.20,-988.32)
@lru_cache(None)
def exclusion():
    # The lower concourse of 700 University extends under the upper lobby.
    return combine([buffer('east'),buffer('west'),rogersMask,box(870,-505.68,923.98,-422),
        *[p.buffer(.006,join_style='mitre') for p in gardens.pit421()]])
@lru_cache(None)
def inherited():
    bed=[];walk=[];roads=surveydata('legacy-streets')
    for q in roads:
        a,b=bands(q)
        bed.append(a);walk.append(b)
    # Original Huron kerbs and historic streets taper at the transfer stations.
    # Keep the finished landings on both sides. End caps are flush with the
    # first new slab. Extend the old mask only onto finished private courts.
    walk.extend([box(5,-1006,370.17,-928),box(108,-696,316.5,-428),
        box(280,-1320,314.48,-1003),box(160,-1509,404.1,-1302.5)])
    street=combine(bed)
    return street,combine(walk)
def intact():
    r=surveydata('register-mass')
    # The Ontario Line works and demolition sites are visible on the latest
    # site records. They are retained in the audit, without duplicating roofs.
    retired={141068,141923,141924,*range(142252,142259)}
    return combine(p for i,(p,m) in building2025().items() if str(i) in r and i not in retired and m['h']>1.2)
def geometric():
    road=segments('edge-of-road')
    side=segments('physical-area-of-sidewalks')
    parking=segments('physical-area-of-parking-lots')
    hard=combine(p for p,t in road if t['SUBTYPE_DESC']!='Lane Edge')
    alleys=combine(p for p,t in road if t['SUBTYPE_DESC']=='Lane Edge')
    walks=combine(p for p,t in side)
    lots=combine(p for p,t in parking)
    return hard,alleys,walks,lots
def landuses():
    uses=defaultdict(list)
    for key,(t,r) in surveydata('osm-land').items():
        if not surface_way(t) or not r or len(r[0])<3:continue
        if t.get('parking') in ['underground','multi-storey']:continue
        art=t.get('landuse','')
        if t.get('natural') in ['grassland','scrub','wood','heath'] or art in ['grass','meadow'] or t.get('leisure') in ['park','garden','dog_park']:k='grass'
        elif art=='flowerbed' or t.get('natural')=='shrubbery':k='flower'
        elif t.get('highway') in ('pedestrian','footway'):k='square'
        elif t.get('amenity')=='parking':k='parking'
        elif t.get('leisure') in ('playground','pitch','track'):k='play'
        elif art=='construction':k='work'
        else:continue
        uses[k].append(shape(r))
    return uses

def strip_sections(rows):
    # Fallback centre lines end perpendicular to their surveyed heading.
    # Join two terminal cross sections only at the same measured node.
    # Isolated termini get no disk. Preserve real widening via the City's
    # lane / parking polygons, independently collected above.
    ends=defaultdict(list);plates=[]
    for line,w in rows:
        if line.is_empty or line.length<.013:continue
        plates.append(line.buffer(w/2,cap_style='flat',join_style='mitre',mitre_limit=1.6))
        if line.is_ring:continue
        coords=list(line.coords)
        for p in (coords,coords[::-1]):
            x,y=p[0]
            for u,v in p[1:]:
                d=hypot(x-u,y-v)
                if d>.005:break
            if d<=.005:continue
            dx=(y-v)*w/(2*d);dy=(u-x)*w/(2*d)
            ends[(round(x,3),round(y,3))].extend([(x-dx,y-dy),(x+dx,y+dy)])
    for section in ends.values():
        if len(section)<4:continue
        polygon=geo.MultiPoint(section).convex_hull
        if polygon.area>.0001:plates.append(polygon)
    return plates

def surface_routes():
    # Official kerbs take precedence. When no lane polygon exists use the
    # surveyed path alignment and tagged width, leaving the fallback explicit.
    through=[];paths=[];crosses=[];passages=[];parking=[];T=surveydata('osm-roads')
    for key,(a,points) in T.items():
        if len(points)<2 or not surface_way(a):continue
        l=LineString(points)
        if l.length<.12 or key in {'w27944798','w27944799','w43605455','w367350777','w367350788','w367350775'}:continue
        kind=a.get('highway')
        if kind=='service':
            service=a.get('service','access')
            w=width(a,dict(alley=3.23,driveway=3.35,parking_aisle=4.64).get(service,4.12))
            if service=='parking_aisle':parking.append((l,w))
            else:through.append((l,w))
            if a.get('covered')=='yes' or a.get('tunnel')=='building_passage':passages.append([key,linecoords(l),w])
        elif kind in ('footway','steps','pedestrian','path','cycleway','living_street'):
            foot=a.get('footway')
            if foot=='crossing':
                crosses.append((l,key,a))
                continue
            w=width(a,1.68 if kind in ('footway','steps','path') else 2.78)
            if foot!='sidewalk':paths.append((l,w))
            if a.get('covered')=='yes' or a.get('tunnel')=='building_passage':passages.append([key,linecoords(l),w])
    save(survey/'covered-routes.json',passages)
    return strip_sections(through),strip_sections(paths),crosses,strip_sections(parking)
def centreline_gaps(road,alleys,walks):
    # Some physical outlines date to 2021. Preserve centreline continuity in
    # missing segments but never bridge a low service gate with a wider road.
    links=[];foot=[];gaps=[]
    for r in surveydata('streets'):
        s=r['kind']
        if s in ['Pending','Other']:continue
        l=LineString(r['p'])
        if not l.intersects(field()):continue
        if s=='Laneway':
            for q in lines(l.difference(alleys)):
                if q.length<.86:continue
                links.append((q,2.82))
        elif s in ['Walkway','Trail']:
            # A path through the hospital or PATH must not become asphalt.
            if not l.crosses(road) or l.length<45:foot.append((l,1.72))
        else:
            for q in lines(l.difference(road)):
                if q.length<1.5:continue
                gaps.append([r['id'],r['name'],round(q.length,2),linecoords(q)])
    save(survey/'tcl-off-pavement.json',gaps)
    return strip_sections(links),strip_sections(foot)
def roundabout(x,y,r):
    return Point(x,y).buffer(r,quad_segs=7)
def crossing_lines(crosses,road,active):
    cuts=[];paint=[];seen=set()
    include=active.buffer(.35)
    geo.prepare(include)
    rims=road.boundary
    # Merge the two halves of a crossing before extracting the stop lines.
    split=defaultdict(list)
    for g,key,t in crosses:
        if not active.intersects(g):continue
        mark=t.get('crossing','')
        if t.get('crossing:markings')=='no':mark='unmarked'
        split[mark].append(g)
    for style,items in split.items():
        wires=geo.line_merge(geo.union_all(items))
        for path in lines(wires):
            for g in lines(road.intersection(path)):
                if g.length<2 or g.length>46:continue
                # Ignore broad co-linear ribbons where a side footway was
                # tagged crossing but never changes to the opposite kerb.
                if path.length>g.length*7+30:continue
                a=g.coords[0];b=g.coords[-1]
                v=complex(b[0]-a[0],b[1]-a[1]);L=abs(v)
                if L<2.1:continue
                v/=L
                centre=g.interpolate(.5,normalized=True)
                if not include.covers(centre):continue
                stamp=round(centre.x*1.8),round(centre.y*1.8)
                if stamp in seen:continue
                seen.add(stamp)
                # Keep tactile pads on the footway, never the signal island.
                for (x,y),s in [(a,-1),(b,1)]:
                    p=Point(x,y)
                    if not include.covers(p) or rims.distance(p)>.25:continue
                    if any(hypot(x-u,y-t)<1.28 for u,t,*_ in cuts):continue
                    cuts.append([round(x,3),round(y,3),round(v.real*s,5),round(v.imag*s,5)])
                if style!='unmarked':paint.append([*shorten([a,b]),style])
    return cuts,paint
def inblocks(p):
    for block in surveydata('blocks'):
        if shape(block['p']).covers(p):return block['code']
    return 'perimeter'
def terrain():
    start=time.monotonic()
    street,protect=inherited()
    streets,lanes,walks,parking=geometric()
    streets=tidy(.014,streets)
    geo.prepare(streets)
    region=field()
    reserved=exclusion()
    area=sound(region.difference(protect).difference(reserved))
    # Some of the earlier street meshes extend well beyond the playable
    # side-street rectangle. Mark only the pavement actually laid there.
    returns=[]
    sections=[]
    for section in surveydata('legacy-streets'):
        key=section['source']
        if key in ('link','dundas','south'):kind='market'
        elif key in ('branch','axis'):kind='axis'
        elif key=='arm':kind='arm'
        else:continue
        sections.append(bands(section)[1])
        areaOfReturn=sections[-1].intersection(region).difference(reserved)
        for part in pieces(areaOfReturn,48):
            if part.area>.002:returns.append([kind,rings(part)])
    geo.prepare(area)
    print('physical outlines',round(streets.area),round(lanes.area),round(walks.area),'area',round(area.area),flush=True)
    via,trail,crosses,aisles=surface_routes()
    laneGaps,footGaps=centreline_gaps(streets,lanes,walks)
    # Entries missing from the earlier survey. Bound the driveway by its
    # surveyed yard to avoid paving an entire hedge or adjacent front stair.
    plots=landuses()
    openings=combine(laneGaps+via)
    allways=tidy(.028,combine([lanes,openings]))
    # The historic hall bollards and its central outdoor stair occupy the
    # former taxi approach. Its two drive loops remain around the ends.
    oldSteps=box(1385.24,-1427.34,1416.63,-1400.11)
    # The curved approach to 64 Baldwin and the bays west of the
    # entrance are both part of the school grounds. Orthophoto 2025 and
    # the absence of a City Lane Edge rule out a through lane.
    school=box(410.11,-734.7,455.869,-718.65)
    allways=allways.difference(oldSteps).difference(school)
    plazas=combine(plots['square']).difference(oldSteps)
    trail=combine(trail+footGaps)
    flowers=combine(plots['flower'])
    grass=combine(plots['grass'])
    park=combine([parking,*plots['parking'],*aisles])
    games=combine(plots['play'])
    works=combine([*plots['work'],*[q['poly'] for q in measured26().values() if q['id'] in [2901,3793] and q['inside']]])
    # Narrow gaps between successive government features are cadastral
    # seams. Larger breaks remain visible for tree pits, doors and ramps.
    raised=combine([tidy(.018,walks),box(1352.75,-1433.6,1445.16,-1403.438),
        box(1353.11,-1411,1359.8,-1318.16),box(1438.0,-1411,1446.5,-1320.5),box(1223.67,-792.91,1229.72,-736.31)])

    public=tidy(.017,streets.union(allways))
    # Existing approaches are kept from the first documented intersection
    # to the station where their detailed pavement actually ends.
    road=streets.intersection(area)
    # Old City Hall, Albert Street. Tie the accessible ramp to the same
    # sidewalk across the forecourt, including the last 1.8 m to the doors.
    raised=raised.union(box(1393.93,-1319.81,1402.07,-1315.36)).union(box(1371.02,-1323.43,1376.30,-1315.4))
    # Align the Brown terraces with the adjacent walks, including the
    # short notch for the oblique tactile plate at Stephanie. The east
    # and south alley sides remain on the .139 courtyard surface.
    bev=Polygon([[508.52,-1334.984],[511.31,-1334.957],[511.31,-1303.59],
        [543.821,-1303.49],[543.817,-1299.58],[508.39,-1299.58]])
    bay=box(1349.472,-1112.012,1356.05,-1078.40)
    # The three John Street colonnades terminate just west of the
    # public survey joint. Close the taper up to the continuous brick
    # sill, stopping at the surveyed lip on the Cayley Lane side.
    john=box(580.391,-1371.202,581.582,-1337.147)
    # Reinforce the lip of the east D'Arcy sidewalk before simplification.
    # The survey ends 12 mm shy at the old joint. Both sides now use
    # the road edge rather than a sliver of lower yard or verge material.
    darcy=Polygon([(589.209,-850.435),(648.786,-850.7),
                   (648.786,-850.297),(589.209,-850.237)])
    raised=combine([raised,bev,bay,john,darcy])
    # The south apron at 575 Bay abuts the elevated north side of 525.
    # Its eastern wing ends at the existing Ted Rogers slab.
    plazas=combine([plazas,box(1356,-1082.52,1421.70,-1078.40)])
    # The Marriott drive w554662592 has two outgoing lanes, one incoming,
    # and a dropped service apron. Do not cut all three to the single
    # centreline width. The return ramp is in the separate hotel plan.
    bays=combine([box(1349.811,-1106.355,1356.03,-1097.204),
                  box(1348.23,-1166.45,1356.03,-1158.60),
                  box(1347.47,-1220.55,1356.03,-1213.30),
                  box(506.16,-1272.72,515.41,-1266.40)])
    allways=allways.union(bays)
    co,mark=crossing_lines(crosses,streets,area)
    print('crossings',len(mark),'kerb drops',len(co),flush=True)
    foot=raised.union(plazas).union(trail)
    apron=raised.intersection(allways)
    # A service lane over a depressed crossing keeps its actual width.
    # The approach ramp and flared kerb are inside the concrete apron.
    for cp in flat(apron):
        if cp.area<2 or cp.area>80 or streets.distance(cp)>1.04:continue
        if cp.minimum_clearance<.00002:continue
        from shapely.ops import nearest_points
        pt,a=nearest_points(streets.boundary,cp.centroid)
        ux,uy=a.x-pt.x,a.y-pt.y;v=hypot(ux,uy)
        if v<.1 or v>3.52 or not area.covers(a):continue
        if any(hypot(pt.x-x,pt.y-y)<1.86 for x,y,*_ in co):continue
        co.append([round(pt.x,3),round(pt.y,3),round(ux/v,5),round(uy/v,5),1])
    # Cut only boundaries against the actual road polygon. A synthetic edge
    # at the end of a cell, park or old street must never acquire a kerb.
    openings=combine([allways,protect.buffer(.07),reserved])
    focus=region.difference(openings)
    kerbs=streets.boundary.intersection(focus)
    curblines=[]
    for g in lines(geo.line_merge(kerbs)):
        g=g.simplify(.028)
        if g.length<.28:continue
        # Reorient once so that +normal points towards the sidewalk.
        p=g.interpolate(.43,normalized=True)
        d=g.interpolate(.43*g.length+min(.25,g.length*.12))
        n=complex(d.x-p.x,d.y-p.y)*1j
        if abs(n)<.0001:continue
        n*=.085/abs(n)
        if streets.covers(Point(p.x+n.real,p.y+n.imag)):g=geo.reverse(g)
        curblines.append(linecoords(g))
    print('kerbs',len(curblines),'ramps',len(co),flush=True)
    # Earlier rendered pavements stay at their original level. Backing plates
    # are always lower than public paving. Subsurface entrances are genuine cuts.
    active=area
    fabrics=[]
    def assign(kind,polygon,simplify=.024):
        nonlocal active
        p=sound(polygon.intersection(active))
        if p.is_empty:return
        if simplify and kind!='paving':p=sound(p.simplify(simplify,preserve_topology=True).intersection(active))
        p=combine(f for f in flat(p) if f.area>(.0001 if kind=='paving' else .035))
        active=sound(active.difference(p))
        print(kind,len(list(flat(p))),round(p.area),round(time.monotonic()-start,2),flush=True)
        fabrics.append((kind,p))
    assign('asphalt',road,.012)
    assign('drive',bays,0)
    assign('lane',allways,.025)
    # 361 University. The portal noses project west to 1016.529.
    # Preserve both four-sided tree wells and the plantings outside
    # the flight. Only the approach between them and the risers is stone.
    # The two planes share an edge exactly at the first riser.
    assign('courtSlope',box(1010.04,-1236.636,1016.55,-1215.363),0)
    assign('courtFoot',box(1016.55,-1236.636,1019.70,-1215.363),0)
    # The public stone apron along w1210798274 changes tile bond at
    # the north end of this court. Carry it across the historic parking
    # polygon, stopping on the measured private drive w653478604.
    promenade=Polygon([(1135.94,-1204.54),(1144.462,-1204.52),
        (1144.319,-1219.66),(1144.602,-1237.85),(1136.167,-1237.947)])
    assign('courtBrick',promenade.intersection(box(1135,-1213.59,1145,-1204.52)),0)
    assign('courtStone',promenade,0)
    assign('slab',plazas,.026)
    assign('walk',raised,.022)
    # Keep inherited courtyards exactly at their hand-modelled elevation.
    # Nothing at a public driveway, pavement or lane is removed here.
    plotsH=[r for r in gardens.register() if r[2]>300.9]+gardens.school()+gardens.beverley_parking()
    write_source(spine/'courts.js','courts',plotsH)
    planted=combine(box(*row[:4]) for row in plotsH)
    existing=sound(active.intersection(planted))
    active=sound(active.difference(existing))
    area=sound(area.difference(existing))
    save(survey/'courts-retained.json',[rings(f) for f in flat(existing)])
    print('retained courts',len(plotsH),round(existing.area,3),flush=True)
    # Stop the remaining private surfaces at the street-facing building
    # walls, leaving public undercrofts and roofed drives open.
    assign('path',trail,.022)
    assign('yard',works,.04)
    assign('parking',park,.055)
    assign('bed',flowers,.024)
    assign('court',games,.034)
    assign('lawn',grass,.045)
    assign('verge',streets.buffer(.68,quad_segs=2),.024)
    # Preserving the base under arcades matters: a roof silhouette is not
    # evidence of an opaque ground floor. Door pads cover it selectively.
    assign('paving',active,.032)
    # EOR 43561. The 25 mm lane simplification cuts a single, 15 mm wide
    # triangular remnant at Beverley. Keep its exact edges but give it the
    # lane slope, otherwise the filler rises 58 mm above the east gutter.
    bevel=sound(Polygon([(491.811,-908.832),(491.811,-911.436),(491.796,-907.278)]))
    def finish(k,p):
        # Keep the lane polygon intact. A union would insert an extra
        # vertex in the long edge and change its interpolated crossfall.
        if k=='paving' and abs(p.area-bevel.area)<1e-6 and bevel.equals(p):
            return 'lane'
        return k
    destination=survey/'surfaces.json'
    layers={k:[] for k,g in fabrics}
    for k,g in fabrics:
        for f in flat(g):layers[finish(k,f)].append(rings(f))
    save(destination,layers)
    save(survey/'old-road.json',[rings(f) for f in flat(street)])
    save(survey/'old-reserve.json',[rings(f) for f in flat(protect)])
    save(survey/'active-ground.json',[rings(f) for f in flat(area)])
    save(survey/'curbs.json',curblines)
    save(survey/'crossings.json',mark)
    save(survey/'ramps.json',co)
    write_source(spine/'crossings.js','crossings',mark,True)
    write_source(spine/'curbs.js','curbs',curblines)
    write_source(spine/'ramps.js','ramps',co,True)
    plate=combine([Polygon(surveydata('boundary')['ring']).buffer(28,join_style=2),box(400,-1578,1484,-1426),box(411,-1676,701,-1321),box(721,-1586,1444,-1540)])
    floor=box(285,-1676,1585,-436).intersection(plate)
    # Match the planned city hall basements. The 3D authoring group fills
    # the exact edge of these voids and supplies the return flight of steps.
    wells=[p for zone in ('east','west') for p in load(builders/zone/'pits.json')]
    wells.append(list(rogersMask.exterior.coords))
    wells.append(list(sound(box(870,-505.68,923.98,-422)).exterior.coords))
    wells.extend(list(p.exterior.coords) for p in gardens.pit421())
    pits=combine(Polygon(p) for p in wells).buffer(.025)
    for ring in wells:
        # Compare in the same 3 mm lattice as the assigned surface. On
        # long straight walls mixing the unsnapped and snapped perimeters
        # would otherwise report a spurious strip of less than 1.5 mm.
        uncovered=sound(Polygon(ring)).difference(reserved).area
        if uncovered>.006:raise ValueError(('Pit outside surface mask',uncovered,ring[:2]))
    floor=floor.difference(pits).difference(subway)
    write_source(spine/'backing.js','backing',[rings(a) for a in pieces(floor,72)])
    # Refine the grade only after the common substrate has been cut into
    # draw groups. All corners around a lowered return share one solution.
    cells=[]
    for k,g in fabrics:
        for p in pieces(g,grid=36):
            cells.extend([finish(k,s),rings(s)] for s in flat(sound(p)) if s.area>.000009)
    order={k:i for i,(k,g) in enumerate(fabrics)}
    cells.sort(key=lambda q:(order[q[0]],int(q[1][0][0][0]/192)))
    # One noded network for all street ends, yard returns and lowered
    # aprons. Refit the hand-built boundaries at their surveyed coordinates.
    tie=combine(sections).intersection(region).difference(reserved)
    raw=[Polygon(r) for z in ('east','west') for r in load(builders/z/'buffer.json')]
    raw.append(rogersMask)
    raw.append(box(870,-505.68,923.98,-422))
    raw.extend(box(*r[:4]) for r in plotsH)
    gutter=surveydata('beverley-lane')
    write_source(spine/'gutter.js','gutter',gutter)
    cells,returns=linked_mesh(cells,returns,area,tie,raw,[[p[:2] for p in g] for g in gutter],co)
    write_source(spine/'approaches.js','approaches',profiles,True)
    write_source(spine/'returns.js','returns',returns,True)
    write_source(spine/'decks.js','decks',cells,True)
    print('surface coverage',round(sum(p.area for k,p in fabrics),1),round(area.area,1),'complete',round(time.monotonic()-start,2))
if __name__=='__main__':terrain()
