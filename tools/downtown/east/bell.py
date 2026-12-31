"""Survey plans for 483 Bay Street and nearby Trinity Square.

Run from the repository root after resolve.py and sections.py 2726. City and
OSM projections are independent exports for attribution and survey review.
"""
from pathlib import Path
import json
from shapely.geometry import Polygon, LineString
from shapely import union_all

qa=Path('qa/downtown/east')
src=Path('src/world/campus/downtown/east')
data=qa.parent/'survey'
def read(name):
    return json.loads(name.read_text())
def arr(p):
    return [[round(v,3) for v in xy] for xy in p.exterior.coords[:-1]]
def export(f,name,rings):
    if type(rings)==dict:
        f.write(f'export const {name} = {{\n')
        for k,r in rings.items():f.write('  '+str(k)+': '+json.dumps(r,separators=(',',':'))+',\n')
        f.write('};\n')
        return
    f.write(f'export const {name} = [\n')
    for ring in rings:f.write('  '+json.dumps(ring,separators=(',',':'))+',\n')
    f.write('];\n')
mp=read(qa/'refs/levels-2726.json')
with (src/'bell-survey.js').open('w') as f:
    f.write('// City of Toronto. 2026 3D massing, MP 2726, Campus XY in metres.\n'
      '// Contains information licensed under the Open Government Licence – Toronto.\n'
      '// https://open.toronto.ca/dataset/3d-massing/ · https://open.toronto.ca/open-data-licence/\n')
    export(f,'shell', {a:mp[str(b)][0] for a,b in [
        ('ground',0.0), ('bridge',32.1), ('south',39.9), ('lift',45.8),
        ('north',58.2), ('mechanical',61.6), ('upper',66.6)]})
    export(f,'bearings',mp['0.0'][1:])
    trees={}
    for rec in read(data/'topo-physical-location-of-trees.json'):
        pt=rec['p']
        if type(pt[0])==list:pt=pt[0]
        x,y=pt[:2]
        if 1356<x<1458.6 and -1296.8<y< -1141.65:
            trees[rec['fid']]=[x,y,round(rec['t'].get('DERIVED_HE') or 0,2)]
    export(f,'treeSurvey',trees)
    export(f,'site',read(qa/'buffer.json')[1])
roads=read(data/'osm-roads.json')
land=read(data/'osm-land.json')
things=read(data/'osm-objects.json')
points=read(data/'osm-points.json')
def poly(i):
    k='w'+str(i)
    if k in land:return land[k][1][0]
    return things[k][1]
run={i: roads['w'+str(i)][1] for i in (350230726,350230729,350230730,367351235,367351309,1449893785,1449893786,1449893787,350369104,350369106,350369110)}
with (src/'osm-trinity.js').open('w')as f:
    f.write('// © OpenStreetMap contributors. Trinity Square subset, ODbL 1.0.\n'
      '// https://www.openstreetmap.org/copyright · https://opendatacommons.org/licenses/odbl/1-0/\n'
      '// Projected into Campus metres. Keys are OSM way or node IDs.\n')
    export(f,'links',run)
    export(f,'planting',{i:poly(i) for i in [940782628,851801960,851801961,851801957,851801958,686198238,353964100,686198239,686198240,*range(940252614,940252622)]})
    export(f,'trinityPoints',{k[1:]:r for k,(t,r) in points.items() if k[0]=='n' and 1356<r[0]<1461 and -1296.8<r[1]< -1141.65 and ('name' in t or t.get('amenity')=='bench')})
    # Transfer lengths, in metres, derive from stair counts and entry axes.
    # A wall joins each pair of stair flights rather than blocking the return.
    upper=run[1449893787]
    lower=run[1449893786]
    area=union_all([LineString(line).buffer(w,cap_style='square',join_style='mitre') for line,w in [
        (lower,2.17),(upper,1.87)]])
    export(f,'concourse',arr(area))
    export(f,'stepsVoid',arr(Polygon(run[350230726]).buffer(1.14,join_style='mitre')))
    export(f,'eastVoid',arr(LineString(run[1449893785]).buffer(2.53,cap_style='square')))

    # The underground walls and their soffits are recomputed from the same
    # survey axes and datum as the stair stringers. The wall is cut away only
    # where a flight crosses the boundary, leaving a full-width landing.
    import math
    import shapely
    R0,R1,E,W=mp['32.1'][0]
    n=math.dist(E,W)
    ex,ey=(E[0]-W[0])/n,(E[1]-W[1])/n
    def pt(u,t):return (W[0]+ex*u-ey*t,W[1]+ey*u+ex*t)
    def polygon(local):return Polygon([pt(*p)for p in local])
    bay=polygon([(5.194,14.807),(14.566,14.807),(14.566,27.965),(5.194,27.965)])
    well=polygon([(5.187,14.653),(10.419,14.653),(10.419,18.459),(14.378,18.301),(14.707,28.106),(5.187,28.106)])
    shoulder=polygon([(42.361,31.916),(44.832,31.738),(45.195,36.627),(42.61,36.818)])
    area=union_all([area,bay,shoulder])
    def tunnel(which,w):
        return LineString(run[which]).buffer(w,cap_style='flat')
    large=tunnel(1449893785,1.694)
    internal=tunnel(367351309,1.012)
    region=area.difference(large).difference(internal).buffer(0)
    if region.geom_type=='MultiPolygon':region=max(region.geoms,key=lambda p:p.area)
    export(f,'corridor',arr(region))
    roof=region.difference(well.buffer(.013,join_style="mitre"))
    roofs=[roof] if roof.geom_type=='Polygon' else list(roof.geoms)
    export(f,'pathSoffits',[arr(p)for p in roofs if p.area>.06])
    export(f,'egressVoid',arr(internal))
    x,y=run[1449893785][0]
    u,v=run[1449893785][1]
    m=math.dist((x,y),(u,v))
    q=(x+2.81*(x-u)/m,y+2.81*(y-v)/m)
    apron=LineString([(x,y),q]).buffer(1.696,cap_style='flat')
    export(f,'eastApron',arr(apron))
