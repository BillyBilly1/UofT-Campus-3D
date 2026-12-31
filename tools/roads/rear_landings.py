"""Build the shoulder, not the lane. Run from tools/roads/import.py.

The clipping boundary is the final public surface including its returns.
Private paving and rear garden lines are estimates from the City of Toronto
2025 orthophoto. The retained paths through Margaret Fairley Park use the
Toronto Centreline rather than a straight line across the playground.
"""
import json
from shapely.geometry import LineString, Polygon, box
from shapely.ops import polygonize

def write(A, road, new_walk, bank, yard):
    union,clean,parts=A.union,A.clean,A.parts
    # The western mews already has a raised court between these four
    # corners in landscape/house-gardens.js. Keep every cut gate intact.
    occupied=box(-51,-54,-7.78,54)
    window=box(-242,-439,206,502)
    public=union([p.intersection(window) for p in [road,new_walk,bank,yard,occupied]])
    # The city context uses its own projection of the building outlines.
    # Trim at those modelled foundations rather than roof pixels.
    walls=[]
    with (A.survey.parent/'context.txt').open() as source:
        for line in source:
            values=line.split()
            if not values:continue
            n=int(values[2])
            x=list(map(float,values[3::2]))
            if max(x)<-242 or min(x)>-22:continue
            y=list(map(float,values[4::2]))
            if max(y)<-199 or min(y)>502:continue
            if not(min(x)<-177 and max(x)>-242 and max(y)>-31 and min(y)<8 or
                   max(x)>-68 and min(x)<-22):continue
            if len(x)!=n or len(y)!=n:raise ValueError('context footprint '+values[0])
            walls.append(Polygon(zip(x,y)))
    blocked=union([public,union(walls)])
    result=[]
    def split(name,outline,sections,default):
        # All coverings in one parcel are mutually exclusive. Drop only
        # isolated sub-cm² remnants left by Float32 survey quantisation.
        shape=outline if hasattr(outline,"geom_type") else Polygon(outline)
        area=clean(shape.difference(blocked))
        used=[]
        for role,shape in [*sections,(default,area)]:
            cut=clean(area.intersection(shape))
            for piece in parts(cut):
                if piece.area<.0001:continue
                used.append(piece)
                result.append((role,piece))
            area=clean(area.difference(cut))
        actual=union(used)
        if sum(p.area for p in used)-actual.area>.001 or actual.intersection(public).area>.001:
            raise ValueError(name+' overlapping ground ownership')
        print('Rear landings',name,len(used),round(actual.area,3))
    def drives(entries):
        return union(Polygon(p)for p in entries)

    # Louie Laki Lane, EOR 26744. The east and west garage approaches
    # alternate with tree-lined rear yards. Respect the branching lane at
    # the north end and the built fence line west of the Willcocks lots.
    louie=[(-59.24,-35.18),(-53.89,-35.23),(-50.72,-29.91),(-50.72,52.73),
        (-28.18,52.73),(-26.55,68.23),(-30.07,77.38),(-28.35,92.74),
        (-28.41,117.06),(-23.88,127.15),(-25.26,153.46),(-24.08,158.84),
        (-52.93,159.55),(-57.06,153.05),(-56.18,133.37),(-56.39,120.14),
        (-54.83,106.53),(-54.25,90.14),(-59.07,78.06),(-55.7,68.31),
        (-58.2,55.05),(-58.79,36.2),(-58.91,12.73),(-55.67,-.82),
        (-58.83,-8.11)]
    drive=drives([
        [(-41,54),(-28.3,54),(-28.47,58.22),(-33.19,58.29),(-34.7,58.96),(-41,59.17)],
        [(-41,64.2),(-33.97,64.05),(-33.84,69.04),(-41,69.42)],
        [(-55,75.65),(-41,75.36),(-41,79.1),(-54.99,79.23)],
        [(-42,86.84),(-31.88,86.8),(-31.85,91.57),(-41.5,91.67)],
        [(-54.1,95.01),(-41,94.97),(-41,106.83),(-54.15,106.88)],
        [(-42,103.12),(-31.59,103.27),(-31.18,107.35),(-42,107.44)],
        [(-42,119.12),(-34.09,118.96),(-34.19,122.54),(-42,122.7)],
        [(-55.76,142.64),(-41.03,142.4),(-41.03,150.07),(-55.68,150.18)],
        [(-42,146.91),(-34.25,146.84),(-34.33,154.6),(-42,154.66)]])
    split('Louie Laki',louie,[('drive',drive)],'back')

    # Lane north of College east of Major. A small paved parking apron
    # opens west beside the bend. No access is extended through the houses.
    major=[(-57.96,-185.57),(-49.63,-186.22),(-41.33,-184.31),(-33.17,-185.23),
        (-29.54,-180.07),(-28.53,-147.64),(-32.27,-140.77),(-29.47,-126.78),
        (-31.26,-108.25),(-41.06,-104.17),(-51.83,-107.15),(-55.4,-122.75),
        (-53.68,-139.47),(-56.73,-152.14),(-55.31,-163.24)]
    drive=drives([
        [(-52.87,-162.66),(-41.41,-162.37),(-41.38,-156.78),(-52.9,-156.64)],
        [(-41.8,-155.61),(-29.05,-155.24),(-29.32,-149.39),(-41.66,-149.57)],
        [(-51.58,-154.15),(-41.77,-154.11),(-41.68,-148.37),(-51.77,-148.35)],
        [(-41.78,-146.71),(-33.64,-146.74),(-33.52,-136.06),(-41.72,-136.22)],
        [(-52.42,-135.9),(-41.7,-135.77),(-41.89,-131.26),(-52.39,-131.43)],
        [(-41.9,-169.63),(-34.18,-169.71),(-34.32,-166.07),(-41.86,-166.05)]])
    split('Major south',major,[('drive',drive)],'back')

    # EOR 26288 has an offset T on its western side. Its geometry clips
    # both the side entrance and the north-south yard strips.
    sussex=[(-51.68,390.99),(-31.02,390.99),(-30.08,402.74),(-32.37,412.21),
        (-31.16,420.4),(-28.79,434.41),(-31.26,454.86),(-39.61,458.79),
        (-52.19,456.52),(-53.66,439.38),(-60.38,435.18),(-61.79,420.11),
        (-55.11,418.32),(-52.19,407.13)]
    drive=drives([
        [(-46,391.1),(-36,391.2),(-35.92,401.27),(-45.94,401.41)],
        [(-60.03,417.37),(-45.42,417.23),(-45.16,425.8),(-60.16,426.13)],
        [(-51.39,427.8),(-41.04,427.76),(-41.28,432.97),(-51.61,432.95)],
        [(-41.23,428.79),(-32.08,428.54),(-31.65,437.17),(-41.26,437.4)],
        [(-49.31,442.27),(-41.03,442.23),(-41.06,451.36),(-49.11,451.11)]])
    split('Major north',sussex,[('drive',drive)],'back')

    # Katharine Hockin Lane. Continue the same EOR 26288 shoulders as
    # far as the first actual Bloor apron at y=502. Keep the garage aprons
    # separate from the planted strips seen either side of the lane.
    hockin=[(-52.19,456.52),(-39.61,458.79),(-31.26,454.86),
        (-35.31,459.66),(-35.85,465.57),(-35.68,469.46),(-33.02,477.53),
        (-33.44,482.01),(-36.09,485.68),(-31.6,490.54),(-30.72,492.84),
        (-33.76,496.39),(-34.43,502),(-47.63,502),(-48.97,493.46),
        (-49.43,483.25),(-50.7,477.76),(-50.66,473.85),(-46.61,462.72)]
    drives_north=drives([
        [(-41.02,468.9),(-35.24,469.36),(-32.83,477.91),(-32.88,482.88),(-41.03,482.71)],
        [(-41.02,488.32),(-34.52,488.13),(-31.45,490.13),(-30.42,492.93),(-41.06,493.03)]])
    split('Katharine Hockin',hockin,[('drive',drives_north),
        ('bank',box(-50,495,-29,502))],'back')

    # Measured public path centrelines and the planted island inside
    # the short fork. The trail ends join the two existing public walks.
    routes={r['id']:r['points']for r in A.read('road-axes')}
    def centre(code):
        return routes['tcl-'+str(code)+'-0-0']
    middle=centre(30135302)
    main=centre(30135300)+middle[1:]+centre(30135304)[1:]
    fork=centre(30135303)
    paths=[LineString(p).buffer(.98,cap_style=2,join_style=2,mitre_limit=1.4)
           for p in (main,fork)]
    island=Polygon(fork+middle[::-1])
    park=[(-236.51,5.54),(-213.33,5.74),(-185.17,5.17),(-185.17,-21.72),
        (-186.87,-24.33),(-190.19,-27.88),(-193.27,-27.83),(-202.56,-27.14),
        (-221.69,-26.68),(-231.3,-26.57),(-234.4,-24.56),(-236.41,-19.03)]
    playground=Polygon([(-233.91,1.97),(-226.46,2.63),(-222.97,1.44),(-213.88,2.04),
        (-209.17,-3.18),(-207.97,-11.44),(-202.13,-17.71),(-204.7,-24.63),
        (-214.81,-23.44),(-221.16,-24.11),(-229.04,-22.2),(-230.56,-11.86),
        (-232.37,-5.76)])
    split('Margaret Fairley',park,[('path',union(paths)),('park',island),('chips',playground)],'park')
    # The two service courts below College use the City parking survey.
    # Clip against the existing shop thresholds in spadina-west/sussex.js,
    # the downtown survey at y=-439, the west parking apron and the retained tree pit.
    lots={n:p for p,n,_ in A.layers('physical-area-of-parking-lots')
          if n in (12019,11958,12073)}
    frame=box(44,-439,84,-397.7)
    west=union([lots[12019],lots[11958]]).intersection(frame)
    west=west.difference(union([box(41,-439,71.419,-435.902),
        box(51.329,-434.476,52.453,-433.238)]))
    split('College west parking',west,[],'parking')
    east=lots[12073].intersection(box(188,-439,204,-432))
    split('College east parking',east.difference(box(200.622,-440,204,-437.107)),[],'parking')

    # Node shared paving boundaries once so a new apron edge does not
    # introduce T-junctions along its neighbour's long edge in Float32.
    lines=A.geo.union_all([p.boundary for _,p in result],grid_size=.0001)
    rings=[]
    for panel in polygonize(lines):
        if panel.area<.0001:continue
        point=panel.representative_point()
        role=next((k for k,p in result if p.covers(point)),None)
        if role:rings.append([role,A.rings(panel)])
    result=rings
    file=A.root/'src/world/campus/streets/rear-landings.js'
    file.write_text('// Generated by tools/roads/import.py. Contains information licensed under the Open Government Licence – Toronto.\n'
        +'export const rearLandings = '+json.dumps(result,separators=(',',':'))+';\n')

    # Retire other legacy turf only beneath the final triangulated rings.
    return union(Polygon(r[0],r[1:]) for role,r in rings)
