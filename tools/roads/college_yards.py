"""Connect the actual lots and service entrances between the College survey
and the downtown cutline. Input in Toronto 2025 rotated Campus metres.
Parking is a separate layer in the City topography. A cut at an older
survey's endpoint must not erase the court on the opposite side.
"""
import json
import subprocess
import numpy as np
import shapely as g
from shapely.geometry import Polygon,box,LineString

# The four-metre south walk has its own authored survey at and east
# of McCaul. These are its outer vertices at the affected longitudes.
def frontage():
    y=lambda x:-408.97+(x-659)/156
    sections=[(659,-410.785),(661,-410.448),(663,-409.884),(665,-409.296),
      (667,-408.942),(669,-408.857),(671,-408.838),(673,-408.819),(675,-408.801),
      (679,y(679)),(707,y(707)),(752,-408.29),(815,-407.97),(883,-407.58)]
    return Polygon([(659,-394)]+[(x,y-4.04)for x,y in sections]+[(883,-394)])

def assemble(A,road,new_walk,*,layers=None,shell=None):
    frame=box(330,-456,1266,-402)
    def inventory(name):
        return {i:A.clean(p.intersection(frame))for p,i,kind in (layers or A.layers)(name)
                if p.intersects(frame)}
    lots=inventory('physical-area-of-parking-lots')
    walks=inventory('physical-area-of-sidewalks')
    walls=inventory('building-outlines')
    if shell is None:
        shell=json.loads(subprocess.check_output(['node','tools/roads/college-edges.mjs'],cwd=A.root))
    faces=np.array(shell,dtype=float)
    footprints=g.polygons(faces[:,:,:2])
    existing=A.clean(g.union_all(footprints,grid_size=.0001).intersection(frame))
    # A single OSM line crosses service wing T141703. LiDAR, the white
    # roof in both orthophotos and the two real end walls prevent through
    # traffic. Retain separate aprons and both entrances. Aperture edges
    # below are fitted to henry-south.js, not an assumed public right of way.
    rear=box(518.541,-450.758,534.962,-445.477)
    west=Polygon([(501.15,-450.883),(518.541,-450.758),(518.541,-445.477),(503.365,-445.309),(501.15,-444.654)])
    east=Polygon([(534.962,-450.758),(541.102,-450.758),(541.044,-444.44),
                  (539.537,-445.331),(534.962,-445.477)])
    # Respect the existing west stair and raised doors of the research
    # building. Crop the northward La Plante continuation on its sloping
    # side, not on a new parallel axis. The 700 University station is
    # outside all three McCaul and Queen's Park service courts.
    reserved=A.union([existing,A.clean(road.intersection(frame)),frontage(),rear,
        A.clean(new_walk.intersection(frame)),*walls.values(),
        Polygon([(1261.475,-424.401),(1275.523,-424.401),(1276.625,-456.051),(1261.872,-456.051)]),
        box(870,-506,923.98,-422)])
    assigned=[]; layers_out=[]; kerbs=[]
    def add(site,finish,poly,tiles=()):
        # Only split where a surface changes slope or finish. This makes
        # opposing faces interpolate to the same point on a shared seam.
        panel=list(A.parts(poly))
        for mask in tiles:
            panel=[r for p in panel for part in ([p.intersection(mask),p.difference(mask)]
              if p.intersects(mask) else [p])for r in A.parts(part)]
        for q in panel:
            if q.area<.00025:continue
            layers_out.append([site,finish,A.rings(q)])
    def claim(site,poly):
        nonlocal reserved
        p=A.clean(poly.difference(reserved))
        p=A.union(q for q in A.parts(p) if q.area>.024)
        reserved=A.union([reserved,p])
        assigned.append((site,p))
        return p
    lots_to_keep=(12135,12136,12134,3234,12162,17560,12128,12174,12173,12689)
    for i in (*lots_to_keep,-141703,141703):
        p=claim(i,west if i<0 else east if i==141703 else lots[i])
        pieces=[]
        if i in (3234,12134,12162,141703):
            pieces.extend([box(538.9,-461,548.03,-400),box(500,-442,580,-400)])
        if i in (12173,12174,12128,17560):
            pieces.extend([box(590,-416,840,-400),box(590,-420,840,-400)])
        if i==12173:
            pieces.append(box(822,-460,840,-452))
            # The 2025 air photo shows a short row of perpendicular
            # single-sided stalls. Paint pitch inferred from the visible
            # vehicles, keeping both the entrance and east aisle clear.
            lines=[]
            for k in range(11):
                y=-444.8+k*2.57
                x=823.63-(y+444.8)*.011
                line=LineString([(x,y),(x+4.86,y+.053)]).buffer(.042,cap_style=2)
                if p.contains(line.buffer(.075)):lines.append(line)
            stripe=A.union(lines)
            p=A.clean(p.difference(stripe))
            add(i,'stall',stripe,pieces)
        add(i,'parking',p,pieces)
    # McCaul sidewalk polygons are split by the rear entrance. Retain its
    # actual return into the yard, including the curved southern kerb.
    for i,extent in [(12217,box(679,-456,690,-411)),(11966,box(698,-456,714,-411))]:
        p=claim(i,walks[i].intersection(extent))
        # Regular saw cuts are inlays, never coplanar decals on top of a walk.
        joints=A.union([box(679,y-.008,714,y+.008)for y in range(-454,-412,2)])
        add(i,'joint',A.clean(p.intersection(joints)))
        add(i,'foot',A.clean(p.difference(joints)))
        for q in A.parts(p):
            for line in [q.exterior,*q.interiors]:
                xy=list(line.coords)
                for a,b in zip(xy,xy[1:]):
                    if abs(a[1]+456)<.0001 and abs(b[1]+456)<.0001:continue
                    if min(a[1],b[1])>-412.6:continue
                    if LineString([a,b]).length>.02:kerbs.append([i,*np.round([*a,*b],4).tolist()])
    footprint=A.union(p for i,p in assigned)
    total=sum(p.area for i,p in assigned)
    measured=sum(Polygon(p[0],p[1:]).area for _,_,p in layers_out)
    if total-footprint.area>.006 or abs(measured-total)>.02:
        raise ValueError(('College source partition',total,footprint.area,measured))
    print('College service lots',[(i,round(p.area,3))for i,p in assigned],
          'inlaid',round(measured,4),'panels',len(layers_out),'kerbs',len(kerbs))
    asset=A.root/'src/world/campus/streets/college-lot-survey.js'
    result=dict(layers=layers_out,kerbs=kerbs)
    asset.write_text('// Toronto parking, sidewalk and building polygons. Rebuild via tools/roads/import.py.\n'
      '// Contains information licensed under the Open Government Licence – Toronto.\n'
      'export const lots='+json.dumps(result,separators=(',',':'))+';\n')
    # Keep the shoulders and the new curb returns on the same trim as
    # their metres-wide service courts. Clip at their real triangles.
    mouths=existing.intersection(A.union([box(388,-456,408,-439.99),
          box(484,-456,505,-443.49),box(584,-456,601,-448.99)]))
    return A.union([footprint,mouths])
