"""Grange Park, OCAD forecourt, Grange Road, service drives.

Run after generating projected 2025 survey JSONs. Each surface is clipped
to the previous ones in reverse priority. The aggregate has no duplicated
coplanar triangles. Campus metres, X east, Y north. Curve widths were
read from the city ortho, not guessed from a regional default.
"""
from pathlib import Path
import json, math, collections
from shapely import union_all, make_valid, set_precision, line_merge, get_parts
from shapely.geometry import box, Polygon, Point, LineString
from shapely.geometry.polygon import orient
from shapely.ops import nearest_points
from shapely.affinity import scale
from shapely.strtree import STRtree

q=Path("qa/downtown/west")
base=Path("qa/downtown/survey")
out=Path("src/world/campus/downtown/west")
read=lambda f:json.loads(f.read_text())
lot=Polygon(read(q/"buffer.json")[0])
open_data=lambda t:read(base/f"osm-{t}.json")
roads=open_data("roads")
land=open_data("land")
points=open_data("points")
osm_roads={int(k[1:]):p for k,(t,p) in roads.items() if k.startswith("w") and k[1:].isdigit() and lot.buffer(2).intersects(LineString(p))}
osm_land={int(k[1:]):Polygon(p[0],p[1:]).buffer(0) for k,(t,p) in land.items() if k.startswith("w") and k[1:].isdigit() and lot.intersects(Polygon(p[0]))}
surfaces=[]
def covered(label,g):
    g=g.intersection(lot)
    if not g.is_empty:surfaces.append((label,g))
def curve(p,n=2):
    p=list(p)
    if len(p)<3:return p
    for _ in range(n):
        l=[p[0]]
        for (x,y),(a,b) in zip(p,p[1:]):
            l.extend([(.75*x+.25*a,.75*y+.25*b),(.25*x+.75*a,.25*y+.75*b)])
        p=l+[p[-1]]
    return list(LineString(p).simplify(.048).coords)
def ring(p):return [[round(x,3),round(y,3)] for x,y in p.coords[:-1]]
def each(g):
    if not g or g.is_empty or g.area<.022:return
    if g.geom_type=='Polygon':
        yield orient(g,1)
    else:
        for p in getattr(g,'geoms',[]):yield from each(p)
def aslist(g):
    return [[ring(p.exterior)]+[ring(h) for h in p.interiors if Polygon(h).area>.012] for p in each(g)]
def merged(gs):return union_all([p for g in gs for p in each(g)],grid_size=.001)
def natural(p,n=2):
    return Polygon(curve(p+[p[0]],n)).buffer(0)
def bits(name,data):
    return 'export const '+name+'='+json.dumps(data,separators=(',',':'),ensure_ascii=False)+';\n'
def polyline(g):
    if g.is_empty or g.length<.062:return
    if g.geom_type in ['LineString','LinearRing']:
        yield [[round(x,3),round(y,3)] for x,y in g.coords]
    else:
        for p in getattr(g,"geoms",[]):yield from polyline(p)
# Forecourt in front of the 23 Grange Road canopy. In the winter
# entrance photo the long, staggered units are neutral grey. The smaller
# reddish setts on Grange Road begin just north of this approach.
covered('path', Polygon([(621.52,-1205.15),(624.07,-1205.14),
  (624.04,-1200.389),(630.42,-1200.316),(630.36,-1193.12),
  (623.466,-1193.21),(623.53,-1199.21),(621.48,-1199.248)]))
# McCaul to the brick-paved terminal. No city curb at the shared mouth.
grange=LineString([(630.19,-1186.737),(694.262,-1186.996),(699.68,-1187.247)])
road=Polygon([(629.891,-1191.904),(689.891,-1192.177),(692.494,-1192.305),(694.361,-1192.927),(695.581,-1194.163),(696.843,-1196.518),(702.219,-1196.709),(702.537,-1176.712),(696.721,-1176.719),(695.891,-1179.337),(694.224,-1181.271),(692.833,-1181.911),(651.337,-1181.733),(647.171,-1181.594),(643.251,-1181.082),(639.783,-1179.679),(637.471,-1177.796),(630.117,-1177.984)])
road=road.intersection(lot)
covered('asphalt',road.intersection(box(633.989,-1197,704,-1176)))
covered('setts',road.intersection(box(620,-1197,633.99,-1176)))
covered('setts',Polygon([(621.1,-1199.87),(630.711,-1199.837),(630.749,-1192.108),(634.072,-1190.083),(633.418,-1177.99),(622.456,-1178.709),(621.904,-1185.847)]))
# University Settlement forecourt and the church yard.
covered('slate',box(637.826,-1198.47,662.634,-1192.006))
covered('garden',merged([osm_land[k] for k in range(1100717075,1100717083)]))
covered('setts',Polygon([(663.281,-1229.822),(663.104,-1192.877),(697.16,-1192.98),(697.076,-1230.64)]))
# Ground limits are from the City's measured parking surfaces. Buffering
# a line through the court produces a fictitious turnaround at the wall.
parking={d['t']['OBJECTID']:Polygon(d['p'][0],d['p'][1:]).buffer(0)
         for d in read(base/'topo-physical-area-of-parking-lots.json')
         if d['t']['OBJECTID'] in (12086,44469)}
galleryAccess=parking[12086]
galleryDrive=galleryAccess.union(Polygon([
    (541.792,-1268.299),(542.27,-1268.915),(545.496,-1268.76),
    (545.528,-1260.606),(542.589,-1260.576),(542.582,-1265.581),
    (541.811,-1266.216)]))
# End of the short unloading spur: pavers against a recessed entry,
# not a four metre asphalt disc on the north side of the tower.
covered('pavers',Polygon([
    (541.274,-1267.615),(541.422,-1261.072),(540.385,-1260.512),
    (542.589,-1260.518),(542.578,-1258.442),(545.666,-1258.467),
    (545.672,-1266.487),(544.779,-1266.906)]))
covered('dark',galleryDrive)
# A separate east apron joins the private garage under FORM. Survey
# 44469 stops at the last car bay. A joint visible on the 2025 ortho
# continues north to the rectangular vent in the pedestrian pavement.
churchParking=parking[44469]
covered('dark',churchParking)
covered('pavers',Polygon([
    (663.787,-1244.163),(670.87,-1243.976),(669.691,-1231.337),
    (669.823,-1227.335),(663.511,-1227.246),(663.598,-1238.914)]))
# 10 Stephanie south courtyard and two planter fronts. Footway along
# McCaul lies on a separate street surface beyond the lot boundary.
covered('pavers',Polygon([
    (673.883,-1289.695),(691.668,-1289.679),(694.595,-1286.999),
    (695.337,-1282.003),(695.31,-1277.021),(673.91,-1277.194)]))
covered('pavers',Polygon([
    (667.178,-1231.974),(695.882,-1231.729),(695.94,-1229.012),
    (692.959,-1228.148),(675.809,-1228.242),(667.187,-1227.96)]))
# West walk and small service entry both end flush on the site boundary.
covered('dark',Polygon([
    (512.175,-1281.381),(523.571,-1281.477),(525.071,-1279.528),
    (512.162,-1279.422)]))
covered('lawn',box(522.226,-1291.88,567.83,-1284.669).difference(
   merged([galleryDrive,LineString(osm_roads[407472912]).buffer(1.01)])))
covered('garden',box(529.337,-1284.228,548.368,-1281.431))
covered('lawn',box(529.73,-1281.492,567.464,-1272.923).difference(
    merged([galleryDrive,LineString(osm_roads[407472912]).buffer(1.117)])))
covered('pavers',box(546.013,-1267.247,552.483,-1263.766))
covered('lawn',merged([osm_land[k] for k in [1041597844,1041597845,1041597847,1041597848]]))
covered('setts',Polygon([(550.172,-1289.699),(553.136,-1285.016),(562.612,-1284.671),(563.936,-1291.757),(549.011,-1291.939)]))
# Curved north garden terraces and the arc of the main walk.
pool=natural([(614.351,-1114.801),(615.578,-1111.734),(618.291,-1110.762),(620.958,-1113.762),(623.12,-1116.346),(625.026,-1119.78),(625.367,-1122.841),(624.798,-1126.237),(622.538,-1124.279),(619.911,-1121.811),(617.445,-1120.923),(615.175,-1118.085)])
covered('light',pool)
splash=natural([(610.381,-1107.891),(617.851,-1106.329),(623.357,-1110.831),(631.281,-1118.847),(633.287,-1126.321),(632.262,-1133.625),(628.412,-1139.417),(623.778,-1136.932),(621.426,-1129.491),(615.074,-1124.19),(610.234,-1120.226)])
covered('light',splash)
sculpture=Point(544.778,-1137.183).buffer(5.359,quad_segs=12)
covered('light',sculpture)
covered('light',Point(556.823,-1101.159).buffer(3.267,quad_segs=12))
covered('stone',natural([(553.474,-1100.316),(555.497,-1095.327),(562.741,-1090.684),
    (566.691,-1090.492),(560.43,-1094.753),(556.197,-1100.309)]))
covered('stone',natural([(577.67,-1087.112),(579.137,-1080.89),(596.896,-1080.443),(600.319,-1084.641),(596.885,-1090.14),(590.127,-1092.311),(582.878,-1090.051)]))
covered('light',box(545.171,-1079.16,555.77,-1071.706))
covered('stone',Polygon([(600.984,-1083.381),(606.213,-1080.157),(606.544,-1072.367),(611.024,-1070.714),(611.074,-1082.317),(603.481,-1086.244)]))
# Studio forecourt, planted crescent, apron for art supply store.
covered('stone',LineString([(617.913,-1080.285),(617.893,-1086.52),(612.836,-1093.919)]).buffer(1.054))
covered('pavers',Polygon([(646.19,-1133.508),(651.882,-1124.781),(689.529,-1122.53),(695.563,-1123.119),(699.502,-1163.922),(679.698,-1163.536),(672.834,-1159.916),(666.603,-1144.138),(665.097,-1138.317),(659.927,-1135.418)]))
covered('stone',box(685.581,-1128,696.783,-1025.129))
covered('stone',box(671.083,-1181.471,698.403,-1163.716))
covered('lawn',natural([(649.574,-1129.727),(653.131,-1134.759),(665.004,-1136.941),(669.212,-1139.843),(678.007,-1147.264),(680.189,-1141.172),(671.394,-1133.468),(659.593,-1130.776)]))
# Public and service entrances. Measurements reference the door centres
# in park.js rather than generalized OSM building centroids.
for p,r in [
    ([(653.465,-1147.354),(652.785,-1149.003),(651.503,-1150.659)],1.076),
    ([(656.311,-1157.699),(657.869,-1154.784),(657.181,-1151.786)],1.097),
    ([(652.621,-1176.493),(651.314,-1177.636),(649.29,-1178.12),(648.41,-1180.776)],1.57),
    ([(649.485,-1175.435),(651.422,-1172.781),(652.523,-1166.831),(657.351,-1164.012)],1.013)]:
    covered('stone',LineString(curve(p)).buffer(r,quad_segs=7))
# Small paved landings for accessible seating. A short tangent projects
# to the path centre so there is no seam of grass between landings.
pads=[]
for k,(t,p)in points.items():
    if (t.get('amenity')=='bench' or t.get('leisure')=='picnic_table')and lot.contains(Point(p)):
        g=min((LineString(osm_roads[j]) for j in [5686863,5686862,5686865,34614293,98679402,681174656,695014488,747481772,698056573,1025735241,438685678,683623213]),key=lambda g:g.distance(Point(p)))
        a=g.interpolate(g.project(Point(p)))
        if a.distance(Point(p))<5.41:
            pads.append(LineString([p,(a.x,a.y)]).buffer(1.223 if not t.get('leisure') else 1.462,quad_segs=4))
        elif p[0]<561 or p[0]>662:
            pads.append(Point(p).buffer(1.254,quad_segs=6))
covered('path',merged(pads))
covered('lawn',Point(605.341,-1186.455).buffer(.761,quad_segs=9))
covered('stone',LineString([(600.851,-1270.767),(603.715,-1270.764),(605.147,-1270.859)]).buffer(.892))
covered('gravel',LineString([(599.753,-1275.816),(605.637,-1276.464),(610.75,-1275.851),(616.931,-1274.487),(622.061,-1278.481)]).buffer(.422))
# Garden Court at St George. The semicircle and narrow side bands are
# visible in the 2025 ortho. Leave the oval wedding lawn open.
covered('stone',merged([
   box(631.651,-1278.817,634.164,-1264.011),
   box(620.523,-1265.771,634.134,-1262.701),
   box(613.932,-1278.926,632.427,-1277.546),
   box(610.963,-1277.612,614.439,-1265.416),
   box(609.859,-1271.933,611.881,-1269.276),
   box(632.393,-1285.558,641.243,-1279.628),
   Point(631.693,-1270.872).buffer(2.127,quad_segs=9),
   box(631.383,-1254.127,641.134,-1247.078),
   box(621.798,-1257.851,631.488,-1256.191),
   LineString([(637.578,-1285.269),(637.568,-1286.445),(639.396,-1289.117)]).buffer(1.184)]))
covered('gravel',box(611.33,-1265.91,616.944,-1253.317))
covered('garden',box(615.192,-1277.61,627.763,-1276.381))
covered('garden',box(638.541,-1255.713,641.065,-1247.342))
# Through walks. Each one is a continuous buffer over an interpolated
# survey polyline, then cut by adjoining decks, pads, curbs and drives.
widths={5686862:5.53,5686863:3.21,5686865:3.154,34614293:2.952,98679402:2.98,407472912:1.948,
407474006:1.714,438685677:2.213,438685678:2.788,681174656:3.03,683623212:2.766,683623213:2.438,
691478329:3.751,691478332:1.447,691478333:2.877,695014486:2.16,695014487:2.707,695014488:2.481,
698056570:2.816,698056571:3.449,698056572:4.638,698056573:3.143,698056577:2.059,747481769:1.681,
747481770:1.62,747481772:1.735,747481773:2.537,859812541:1.577,1025735240:2.781,1025735241:3.951,
1041597852:1.923,1041740595:1.741,1041740601:3.062,1176471189:1.956,1334364703:1.641,1334364704:1.818,1451242405:2.127}
walks={}
for k,w in widths.items():
    p=osm_roads[k]
    if k==5686862:p=[[589.591,-1162.437],*p]
    if k==681174656:
        p=p[:7]+[[596.71,-1188.011],[599.701,-1187.564],[604.731,-1184.057],[609.441,-1181.482],[614.27,-1181.051]]+p[10:]
    if k==1025735241:p=p+[[550.261,-1073.582]]
    if k==698056572:p[1]=[589.021,-1086.072]
    g=LineString(curve(p)).simplify(.043)
    walks[k]=g
    # The shaped west stair and its graded footpath carry the two survey
    # polylines in tower50-yard.js. Omit the old flat path edging here.
    if k in (1334364703,1334364704):continue
    kind='deck' if k in [695014486,695014487,695014488] else 'stone' if k in [5686862,5686865,5686863,1025735241,1025735240,698056573,698056571] else 'gravel' if k in [691478332,859812541] else 'path'
    covered(kind,g.buffer(w/2,quad_segs=5))
covered('clay',natural([(614.357,-1153.411),(621.379,-1149.957),(628.728,-1150.917),(632.639,-1156.718),(629.932,-1164.49),(617.572,-1168.018),(613.721,-1160.201)]))
covered('sand',merged([osm_land[k]for k in [161839431,698056574,683623208]]))
covered('lawn',osm_land[1041597853])
covered('clay',osm_land[691478334])
covered('moss',merged([osm_land[k] for k in [1041740596,1041740597,1041740598,1041740599,1041740603,1041740605,1041597851]]))
covered('lawn',merged([osm_land[k] for k in [850155881,1041597849,1041597850,1558506250,1041740602,1041740604,1041740606,27616833,1041740600]]))
covered('turf',merged([osm_land[5686871],box(510,-1239.452,578.532,-1195.922),box(599,-1292,644,-1239.841),box(510,-1265,519.092,-1238.813)]))
covered('pavers',box(510,-1078.637,696.163,-976.284))
covered('stone',lot)
# The garage entry roof is a real covered ramp (A201.S). The approach
# blends to the district crossing. New top surfaces are in tower50-lot.js.
garage=merged([Polygon(p) for p in read(q/'pits.json')])
approach=box(509.2,-1272.036,518.001,-1267.207).intersection(lot)
groundLot=lot.difference(merged([garage,approach]),grid_size=.001)
mask=groundLot
fills=collections.defaultdict(list)
for label,p in surfaces:
    p=p.buffer(0) if p.geom_type=="GeometryCollection" else p
    mask=mask.buffer(0) if mask.geom_type=="GeometryCollection" else mask
    g=mask.intersection(p,grid_size=.001)
    mask=mask.difference(p,grid_size=.001)
    fills[label].extend(each(g))
fill={k:merged(v).simplify(.037,preserve_topology=True) for k,v in fills.items()}
# Avoid cracks at the surface subdivisions. Keep unsimplified shared
# edges where possible. Co-linear vertices are removed in all neighbours.
fill={k:merged(v).simplify(.00049,preserve_topology=True)for k,v in fills.items()}
assert abs(sum(g.area for g in fill.values())-groundLot.area)<2
foot=merged([v for k,v in fill.items()if k in ('deck','path','stone','light','gravel','setts')])
lip=merged([v for k,v in fill.items()if k in ('lawn','turf','garden','moss')])
paths=foot.boundary.intersection(lip.boundary,grid_size=.002).simplify(.068)
curb=road.exterior.intersection(box(630.6,-1193.437,696.19,-1180.945))
geometry='// Generated by tools/downtown/west/park-survey.py from attributed projected surveys.\n'
geometry+=bits('ground',[[k,aslist(g)] for k,g in fill.items()])
geometry+=bits('edging',list(polyline(line_merge(paths))))
geometry+=bits('curbs',list(polyline(curb)))
geometry+=bits('walks',[[k,widths[k],[[round(x,3),round(y,3)] for x,y in g.coords]]for k,g in walks.items()])
geometry+=bits('dogRun',ring(osm_land[691478334].exterior))
geometry+=bits('splash',ring(splash.exterior))
geometry+=bits('jets',ring(pool.exterior))
geometry+=bits('flowerBeds',[ring(osm_land[k].exterior)for k in range(1100717075,1100717083)])
(out/'park-survey.js').write_text(geometry)
print('surfaces',len(geometry),{k:round(v.area)for k,v in fill.items()})
(out/'grange-road.js').write_text('// Public two-lane transition at the tangent of Grange Road.\n'+bits('street',ring(road.exterior)))

# Pavement furniture and canopy. City tree inventory is tied to parcels
# in this block (many trees share one coordinate). Topographic points
# are used for position and height. Supplement with uniquely located
# OSM observations. Retain species only if geographically identifiable.
parks=Polygon(read(q/'buffer.json')[0])
tree_rows=read(base/'topo-physical-location-of-trees.json')
canopy=[]
rejected=[]
# mask physical footprints; include new undercroft as open space.
m=read(q/'masses.json')
buildings=merged([Polygon(p[0]).buffer(0)for k,v in m.items() if int(k)not in (141368,141369,141370,141408)for p in [v[2]]])
obstructions=merged([buildings,garage,approach,box(647.55,-1128.617,689.163,-1025.927),box(610.446,-1081.798,649.773,-1067.961),
    box(514.01,-1073.631,555.084,-985.07),box(540,-1067.36,652.48,-984.8),
    box(578.858,-1081.614,598.937,-1066.531),box(563.02,-1076.093,579.056,-1066.88),
    box(652.15,-1177.65,658.59,-1167.07),box(650,-1160.391,658.48,-1154.389),box(650.48,-1147.732,657.144,-1144.682),
    box(585.26,-1291.141,591.604,-1163.433),Point(544.741,-1137.143).buffer(2.532)])
def on_site(p):
    return parks.contains(p) and (p.y< -1070 or (p.x<514 and p.y< -1015))
def add_tree(p,h,which,name):
    x,y=p.x,p.y
    if not on_site(p):return
    close=min([math.hypot(x-a,y-b)for a,b,*_ in canopy]+[100])
    if close < (1.65 if which=='topo' else 3.136):return
    if obstructions.distance(p)<.594 or road.distance(p)<.339 or any(w.distance(p)<widths[k]*.391 for k,w in walks.items()):
        rejected.append((which,name,x,y,h))
        return
    if x>661 and -1161<y< -1130:h=min(5.355,h)
    if h<1.5:h=4.722
    canopy.append([round(x,3),round(y,3),round(h,2),which,name])
for d in sorted(tree_rows,key=lambda d:-float(d['t']['DERIVED_HE'] or 0)):
    add_tree(Point(d['p']),float(d['t']['DERIVED_HE'] or 0),'topo',d['fid'])
for k,(t,p)in points.items():
    if t.get('natural')=='tree':
        h=float(t['height'])if str(t.get('height','')).replace('.','').isdigit()else 5.8+int(k[2:])%9*.76
        add_tree(Point(p),h,'osm',k)
# ERA 22–25 and Ontario 2023 LiDAR. A former topographic tree point
# falls through the southeast service enclosure. The return clusters on
# the neighbouring promenade give trunk positions along OSM w1025735242.
# Retain the urban-tree survey where a pulse group is indistinct.
rows=[
    (582.438,-1288.56,5.13),(581.105,-1281.21,5.29),
    (582.87,-1275.72,6.71),(580.732,-1256.014,6.78),
    (581.706,-1248.272,11.31),(580.823,-1238.287,17.77),
    (580.32,-1225.56,17.6),(580.79,-1213.78,15.13),(581.054,-1207.74,12.94),
]
for p in canopy:
    if p[:2]==[576.735,-1286.818]:
        rejected.append(('service-trellis',p[4],*p[:3]))
        p[:]=[*rows[0],'lidar','w1025735242']
for xyz in rows[1:]:
    canopy.append([*xyz,'lidar','w1025735242'])
# The obsolete west tree lies in paving. The 91 local returns in a
# 2.4m square are within .15m of the asphalt, county flight May 2023.
# Two canopy clusters are measured near the north planter, at 6.2/6.0m.
for p in canopy:
    if p[:2]==[665.045,-1242.953]:
        rejected.append(('form-west-asphalt',p[4],*p[:3]))
        p[:]=[688.324,-1227.598,6.22,'lidar','form-north-east']
    elif p[:2]==[680.706,-1226.817]:
        rejected.append(('form-north-west',p[4],*p[:3]))
        p[:]=[681.162,-1227.629,6.46,'lidar','form-north-west']
# Surface fixtures are kept separate from the generic city furniture.
def tangent(p):
    g=min(walks.values(),key=lambda g:g.distance(p))
    d=g.project(p)
    x,y=g.interpolate(max(0,d-1.49)).coords[0]
    a,b=g.interpolate(min(g.length,d+1.49)).coords[0]
    theta=math.atan2(b-y,a-x)
    l=g.interpolate(d)
    if (p.y-l.y)*(a-x)-(p.x-l.x)*(b-y)<0:theta+=math.pi
    return round(theta,4)
seat=[];disposal=[];racks=[];tables=[];lights=[]
for k,(t,u)in points.items():
    p=Point(u)
    if not lot.contains(p) or p.y> -1066:continue
    tag=t.get('amenity')
    if tag=='bench':
        # Preserve the measured trunk where city and OSM observations differ.
        if abs(u[0]-549.853)<.01:u=[550.053,-1120.572]
        if abs(u[0]-619.798)<.01:u=[620.629,-1110.901]
        seat.append([*u,tangent(Point(u)),int(t.get('backrest')!='no')])
    if tag in ('recycling','waste_basket'):disposal.append([*u,tangent(p),int(tag=='recycling')])
    if tag=='bicycle_parking':racks.append([*u,tangent(p),round(float(t.get('capacity',4))/2)])
    if t.get('leisure')=='picnic_table':tables.append([*u,tangent(p)])
for d in read(base/'topo-poles.json'):
    p=Point(d['p'])
    if not on_site(p)or 'Light' not in d['t']['SUBTYPE_DESC']:continue
    # Survey light 129001 (2021) is now 2.66 m inside the glass at 50
    # McCaul. The street crew provides both current McCaul lamp poles.
    if int(d['t']['OBJECTID']) == 129001:
        rejected.append(('former-McCaul-pole',d['fid'],p.x,p.y,0))
        continue
    if min([p.distance(Point(*u))for u in [(544.778,-1137.183),(556.823,-1101.159)]])<2.5 or (560<p.x<625 and -1150<p.y< -1096):
        rejected.append(('old-pole',d['fid'],p.x,p.y,0))
        continue
    lights.append([p.x,p.y,tangent(p)])
print('fixtures',len(canopy),len(rejected),len(seat),len(disposal),len(racks),len(tables),len(lights))
print('rack',racks)
(q/'notes'/'canopy-review.json').write_text(json.dumps([canopy,rejected],indent=1))
s='// Measured tree height in metres, benches and small fixtures. See park-survey.py.\n'
s+=bits('planting',[p[:3] for p in canopy])
s+=bits('benches',seat)+bits('bins',disposal)+bits('racks',racks)+bits('tables',tables)+bits('poles',lights)
(out/'park-fixtures.js').write_text(s)
(out/'park-edges.js').write_text(bits('dogRun',ring(osm_land[691478334].exterior))+bits('flowerBeds',[ring(osm_land[k].exterior)for k in range(1100717075,1100717083)]))
