"""Cross-survey ownership for the campus, rear lanes and Bloor approaches.
Run by import.py. Inputs are Toronto Edge of Road and Sidewalk polygons,
plus the measured normals currently used to build the authored corridors.
"""
from shapely.geometry import Polygon, box
import json, subprocess, math

def assemble(A, records, masks, walks, seams):
    union, clean, parts, rings = A.union, A.clean, A.parts, A.rings
    item={i:g for g,i,t in records}
    def area(*ids):
        return union(item[i] for i in ids)
    profiles=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import { bloorFootprints,alleyEnds } from './tools/roads/reserves.js';
      import { glasgowApron } from './src/simulation/spadina-college-lane.js';
      import { courtPlan } from './src/world/campus/buildings/bloor/police-doors.js';
      const ramp=[...glasgowApron.map(([a])=>a),...glasgowApron.map(([,b])=>b).reverse()];
      console.log(JSON.stringify({...bloorFootprints(),alleys:alleyEnds(),ramp,courtPlan}))
    """],cwd=A.root))
    bloor=union([Polygon(p) for p in profiles['spine']]+[Polygon(b['ring'])for b in profiles['sides']])
    mouths=union(Polygon(p) for p in profiles['alleys'])
    alleys=[];public=[]
    def add(name,ids,limit=None,except_for=None,stitches=(),street=False):
        base=area(*ids)
        if limit is not None:base=base.intersection(limit)
        if stitches:base=union([base]+[Polygon(p) for p in stitches])
        if except_for is not None:base=base.difference(except_for)
        base=clean(base)
        assert base.area>1,name
        (public if street else alleys).append(base)
        seams.append(dict(name=name,ids=ids,area=round(base.area,2)))
    # Public road mouths which were cut short at an older district boundary.
    # The Harbord crown east of x=-5.61, the College track slab, the Major
    # Street frontages and the Bloor arms remain independent owners.
    major=union([box(-84.82,-285,-77.31,194.9),box(-84.82,220,-77.31,269.1),
                 box(-94,-1.6,-84.82,17),box(-94,-254,-84.82,-237),box(-94,-182,-84.82,-172)])
    junction=box(-5.61,197.93,5.30,216.83)
    add('Harbord / Robert / Major', [23423,23425,23469,23471,23472],
        except_for=union([junction,major,box(5.3,197,14,217)]),
        stitches=[[(2.68,218.9),(-3.86,218.9),(-4.13,216.83),(3.05,216.83)],
                  [(-84.82,220),(-84.82,216),(-77.31,216),(-77.31,220)]],street=True)
    add('Robert St south of Harbord',[23502],box(-5,121,5,192),stitches=[
        [(-4.25,121),(4.25,121),(2.94,135),(-3.53,135)]],street=True)
    add('Brunswick / Ulster / Harbord', [23094,23105,23466,23483,23486,23487,23612],
        box(-270,-368.31,-94,378.49),stitches=[
          [(-188.8,-358),(-181.32,-358),(-181.56,-368.2),(-189.05,-368.18)],
          [(-94.7,4.55),(-94,4.54),(-94,12.85),(-94.7,12.88)]],street=True)
    add('Major St / Sussex Ave / Robert St', [23081,23426,23437,23458,23459,23460,23461,23470,23497,23627],
        union([box(-270,269.1,0,396),box(-89,-363,-76,-285),box(-190,375,-172,493.05),
               box(-89,390,-73,512.96),box(-91,376,-70,401),box(-5,373,4,384)]),
        stitches=[[(-84.6,268.7),(-77.42,268.7),(-77.48,277),(-84.67,277)],
                  [(-84.58,-283.5),(-77.35,-283.5),(-77.52,-293),(-84.73,-293)]],except_for=major,street=True)
    add('Brunswick and Major / Bloor normal',[23458,23460],box(-190,455,-74,513),stitches=[
        [(-184.6,486),(-177.24,486),(-177.32,493.05),(-184.60,493.05)],
        [(-84.94,507),(-77.5,507),(-79.75,512.96),(-86.29,512.96)]],street=True)
    # Borden forms the last row of the campus houses. Include the
    # perpendicular intersection polygons; the imported blocks stop at the
    # start of their returns. Join the asphalt at Lennox on its exact normal.
    lennox=box(-594.70,473.44,-396.70,484.45)
    add('Borden / Ulster / Harbord / Sussex / Lennox',
        [23575,23577,23580,23581,23593,23607,23608,23611,23612,23613,23624,23627,23628,23632,23639],
        box(-382,-193.39,-178,511.15),except_for=lennox,street=True,stitches=[
        [(-284.7,499),(-277.26,499),(-277.39,511.15),(-283.97,511.15)]])
    add('Lippincott St at Lennox / rear of Bathurst',[23595,23638,23632],
        box(-404.1,474.1,-378,506.26),except_for=lennox,street=True,stitches=[
        [(-396.02,493.63),(-389,493.38),(-389.55,506.26),(-396.39,506.26)]])
    add('Alan Powell Lane',[43094])
    add('Robert St at Sussex and Bloor',[23426,23463],box(-14,374,14,478),street=True,
        stitches=[[(-4.09,470),(2.33,470),(1.91,481),(-.19,513.9),(-7.71,513.9),(-5.17,481)]])
    add('Robert Street Field service lane',[43092],box(61.9,392.55,69,445),stitches=[
        [(63.15,437.4),(67.38,437.4),(68.251,449.771),(64.627,449.771)]])
    add('Brunswick north of Sussex',[23458],box(-186,493,-176,519.05),street=True,
        stitches=[[(-184.8,507),(-177.5,507),(-177.32,519.05),(-184.6,519.05)]])
    # Measured mews behind the shopfronts. End on the east/west normals
    # of Bay Street, whose centre line shifts west as it climbs.
    bay=lambda y:1330.34-2.056*(y-631.12-7.13)/(88-7.13)
    # EOR 24941 is a blind lane behind the south-side Cumberland
    # shops. Keep the surveyed closed end. Join its two east tangents
    # to Bellair's asphalt at the far edge of the through sidewalk.
    add('Critchley Lane / west of Bellair',[24941],stitches=[
        [(1232.7816,695.0069),(1233.95,695.0091),
         (1233.95,699.4862),(1232.7677,699.4919)]])
    add('Critchley Lane',[24943],box(1240.19,693,1320.68,700),stitches=[
      [(1317.6,693.5),(bay(693.4)-7.25,693.4),(bay(699.1)-7.25,699.1),(1317.6,699.1)],
      [(1240.19,694.57),(1242,694.55),(1242,699.03),(1240.19,699.02)]])
    add('Mayfair Mews',[24945],box(1337,690.74,1508,700),stitches=[
      [(bay(693.4)+7.25,693.4),(1344,693.4),(1344,698.4),(bay(698.4)+7.25,698.4)],
      [(1501.86,690.74),(1505.42,690.74),(1506.45,694),(1501.32,694)]])
    # The two grids are offset by up to 3 m. Exclude the old EOR from
    # the entire taper, otherwise its union with the new throat leaves
    # a sudden widening. Join both sidewalks on the same two normals.
    footways=A.layers('physical-area-of-sidewalks')
    walk_by_id={i:p for p,i,t in footways}
    transitions=[];returns=[]
    def arm(oid,road_name,side,row,left,right):
        runs=(r['ring'] for r in profiles['sides'] if r['name']==road_name and r['side']==side)
        _,a,b,_=max(runs,key=lambda p:side*p[1][1])
        l,r=a[0]-9,b[0]+9
        section=A.LineString([(l,row),(r,row)])
        def interval(g):
            line=g.intersection(section)
            if line.geom_type!='LineString' or line.is_empty:
                raise ValueError(('unresolved Bloor section',road_name,side,row))
            return line.bounds[0],line.bounds[2]
        x,u=interval(item[oid])
        # The 2.08 m walk is the curb-to-parcel width on the Bloor side.
        transitions.append(box(l,a[1]-side*3.3,r,row))
        for end,d,near,far in [(a,-1,x,interval(walk_by_id[left])[0]),
                              (b, 1,u,interval(walk_by_id[right])[1])]:
            returns.append(Polygon([end,(end[0]+2.08*d,end[1]),(far,row),(near,row)]))
        return [a,b,(u,row),(x,row)]
    add('London St / Markham / Palmerston',[9642,9653,9367,9369,9643,9641],
        union([box(-607,762.02,-587,813),box(-709,781.10,-686,813),box(-688,790,-511,809)]),
        street=True,stitches=[arm(9642,'Markham St',1,762.02,11331,11334),
                              arm(9653,'Palmerston Ave',1,781.10,11328,11331)])
    add('Lennox / Markham / Palmerston',[23918,23917,23683,23920],
        union([box(-608,474,-587,536),box(-707,491,-692,514)]),lennox,
        stitches=[arm(23918,'Markham St',-1,536,11764,11740),
                  arm(23917,'Palmerston Blvd',-1,514,11763,11764)],street=True)
    # EOR 42681 is a T. The longitudinal arm shares a surveyed edge with
    # London (9643). The two parking courts stop at the lane, not vice versa.
    # Preserve the true west end of Eleanor Ross and meet Palmerston
    # at the matching tangent. The east end already crosses Markham's cut.
    west=sorted((x,y)for p in parts(item[42681]) for x,y in p.exterior.coords
                if x< -693 and y<685)
    lo,hi=min(west,key=lambda q:q[1]),max(west,key=lambda q:q[1])
    add('Eleanor Ross / Police War Horse / Ryva Novick',
        [42681,42670],union([box(-696,677,-595,798),box(-550,765,-542,799)]),
        stitches=[[(-696.31,678.0418),lo,hi,(-696.31,683.8702)]])
    add('Lane west of Bathurst south of Lennox',[26237],box(-551,374,-541,473.44))
    # The central Willcocks alleys have sculpted gate throats. Sappers
    # turns behind a later garage group; keep the mapped rear lane and
    # taper to the authored entrance instead of crossing its side wall.
    add('Sussex Mews / Barker Fairley / Porretta', [43112],
        union([box(3,50.99,70,158.36),box(3,155.8,62.93,161)]),mouths,
        [[(62.86,153.7),(67.04,153.7),(66.22,158.36),(62.93,158.36)]])
    add('Sappers Lane / Sussex Mews', [43115],box(3,-145,95,-51.57),mouths,
        [[(86,-51.57),(90.88,-51.36),(94.97,-51.56),(95.702,-51.461),
          (100.908,-51.441),(100.85,-53.87),(100.51,-54.68),(99.55,-54.98),(86,-54.93)]])
    add('Sussex Mews north / rear of Robert', [43095],union([box(2,250,62.66,257),box(62.6,256.127,69,383.77)]))
    add('Louie Laki / Kosower / Grimsby Dairy / Douglas Campbell', [26744,43119,43126],
        box(-79,-371.05,69.3,161.65),major)
    add('Greenberg / Boys of Major / Chapel Hospice / Albert Jackson / Barbara Godard',
        [26743,43111,26793,26724,26290,43117],box(-278,-361,1,392),major)
    add('Lane west of Spadina at College', [43601],box(57,-439,88,-391.35),stitches=[
        [(82.92,-439),(85.04,-439),(85.04,-438.65),(82.92,-438.65)]])
    # Exactly at -456 the downtown survey takes ownership, including the
    # western leg under the Henry entrance. No kerb across the seam.
    add('Lane east of Henry, S College', [31642],box(596.95,-456,688,-443))
    # Each intersection is a separate Topographic Mapping feature. Take
    # the flares as surveyed, then clip to the south normal of the track
    # bed, including its measured curve through Bay Street.
    def college(name,ids,l,r,low,normal):
        add(name,ids,Polygon([(l,low),(r,low)]+list(reversed(normal))),street=True)
    at=lambda a,b,x:a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0])
    m=lambda x:(x,at((659,-408.97),(815,-407.97),x))
    la=lambda x:(x,-404.74)
    ba=lambda x:(x,-407.16)
    college('McCaul at College south',[56259,19923],679,708,-456,[m(679),m(708)])
    college('La Plante Ave at College',[55806,7355],1255,1284,-424.401,[la(1255),la(1284)])
    college('Bay St at College',[55805,7378],1314,1353,-456,[ba(1314),(1327,-409.60),(1353,-409.60)])
    # Match the full width of the existing 3.88 m asphalt rather than
    # pouring across the recessed landings behind the College frontages.
    # Transition from the old terminal normal to the full 43549 lane
    # where the recessed landing ends. Both cutters use these same edges.
    line=area(43549).intersection(box(540,-456,548,-445.25))
    lip=[x for x,y in line.exterior.coords if abs(y+445.25)<.0002]
    assert 4.9<max(lip)-min(lip)<5.1
    add('Lane east of Beverley / College',[43549],box(540,-456,548,-445.25),stitches=[
        [(542.048,-440.9),(545.928,-440.9),(545.938,-441.8111),
         (max(lip),-445.25),(min(lip),-445.25),(542.0582,-441.8553)]])
    add('Bathurst E first and second laneways / Orpheus Choir Lane', [24518,24536,42716],
        stitches=[[(-488.3,685.25),(-488.65,685.25),(-488.65,689.1),(-488.27,689.1)],
                  [(-284.72,686.93),(-283.97,686.91),(-283.97,690.12),(-284.75,690.1)]])
    add('Lippincott / David French / Leah Cohen / William James / Katharine Hockin',
        [43084,43090,43091,26288],union([box(-444.9,484,-427,511),box(-281,396,-2,600)]))
    # At St Basil, stop at the physical outline of the recessed structure
    # at 56 Wellesley. The 62 Wellesley loading court owns the wide shared
    # asphalt apron; do not pour the public lane over its parking or vents.
    stable=Polygon([(1145.73,69.182),(1146.208,81.631),(1150.84,82.164),(1150.84,84),
            (1143,84),(1143,69.18)])
    court=box(1252.19,61.65,1303.188,81.821)
    basil=union([box(1145.5,75.97,1305.6,82.0),box(1295.48,81.8,1299.83,152.31)])
    add('St Basil Lane and St Joseph return', [43140],basil,union([court,stable]),stitches=[
       [(1210.111,82.877),(1215.1,82.877),(1215.1,81.62),(1215.58,81.21),
        (1215.58,80.38),(1209.68,80.38),(1209.68,81.23),(1210.111,81.6)]])
    # The bridge-like detail beyond x=1305.6, at 56 Wellesley, descends
    # below grade. Remove the original crosswise terrain in its own slot.
    # The complete ramp is cut by stationHoles from garageWorld(). Here
    # surrender just the overlapping portion of the legacy area fill.
    garage=Polygon([(1307.53,74.26),(1329.45,74.50),(1329.37,81.54),(1307.46,81.30)])
    # A separate Bay deck and the original Irwin ramp constrain both ends.
    # Match the eastern edge of Bay instead of the municipal centreline.
    east=lambda y:1342.38 + 8.76/math.cos(.0237) - (y-150)*math.tan(.0237)
    cut=Polygon([(east(260.12),260.12),(1356.55,260.58),(1356.56,267.91),(east(268.10),268.10)])
    add('Irwin Ave at Bay', [18796],box(1356.45,238,1407.658,270),
        stitches=[list(cut.exterior.coords),[(1404.4,244.7),(1407.658,243.17),(1407.658,251.12),(1404.4,252.66)]])
    # Separate terminal cross sections at 540.75 and 566.10. Retain
    # the wider municipal carriageway between the two entrance tapers.
    add('Balmuto St', [18820],box(1446.7,548.1,1460,558.35),street=True,stitches=[
        [(1449.64,540.75),(1456.69,540.75),(1458.61,548.1),(1447.18,548.1)],
        [(1447.11,558.35),(1458.67,558.35),(1455.45,566.1),(1448.33,566.1)]])
    main=clean(union(public).difference(bloor))
    service=clean(union(alleys).difference(bloor))
    road=clean(main.union(service))
    masks.append(road)
    # Only the public streets take the surveyed sidewalks. Never generate
    # two uniform concrete strips inside a narrow service lane.
    selection=union([box(-350,-372,6,513.9),box(-410,470,-270,515),box(-712,470,-506,812),
        box(1445,540.75,1461,566.10)])
    outer=clean(main.buffer(3.24,join_style=2,mitre_limit=1.2).intersection(selection))
    outer=outer.difference(union(transitions))
    sidewalk=clean(union(p.intersection(outer) for p,i,t in footways
        if outer.intersects(p)).difference(union([road,major,bloor,junction,lennox,box(23.14,383.77,65,392.55)])))
    # The Robert St data cutoff at x=6 used to slice both returns at
    # Sussex and the northern apron's east half at Harbord. Restore only
    # the surveyed walks. Keep Harbord's separate curb, bike lane, paving
    # and street hardware inside the normal used by harbord-west.js.
    robert_turns=union([
        walk_by_id[11992].intersection(box(5.9,393.10,9.85,394.52)),
        walk_by_id[12394].intersection(box(5.9,380.25,9.85,381.80)),
        walk_by_id[12394].intersection(box(5.3,216.85,9.39,221.58))])
    at=5.3
    end=9.39
    dy=(206.64-207.33)*(end-at)/(64.47-at)
    harbord=Polygon([(at,196.25),(end,196.25+dy),(end,216.94+dy),(at,216.94)])
    sidewalk=clean(union([sidewalk,robert_turns]).difference(harbord))
    walks.append(clean(sidewalk.union(union(returns)).difference(road)))
    # Ground masks are the actual carriageways, not offsets of route dots.
    # Keep this precise footprint local to offline mesh generation.
    core=clean(road.intersection(union([box(-418,-372,120,613),box(-715,370,-272,819),box(1137,690,1508,704),
                            box(540,-457,548,-439),box(676,-457,710,-406),box(1255,-457,1354,-401),
                            box(1330,230,1412,285),box(1446,540.75,1460,566.1),box(1130,70,1306,152.31)])))
    out=A.root/'src/world/campus/streets/surveyed-entries.js'
    plans=dict(lanes=[rings(p)for p in parts(core)],aprons=[rings(p)for p in parts(mouths)])
    plan=profiles['courtPlan']
    island=Polygon(plan['island'])
    courts=[box(*bounds).difference(core).difference(island) for bounds in plan['bounds']]
    if any(p.geom_type!='Polygon' or not p.is_valid for p in courts) or len(courts[0].interiors)!=1:
        raise ValueError('Police War Horse Lane must separate the two parking courts')
    parking=[rings(p) for p in courts]
    out.write_text('// Generated by tools/roads/import.py. Contains information licensed under the Open Government Licence – Toronto.\n'
       +'export const entries = '+json.dumps(plans,separators=(',',':'))+';\n'
       +'export const policeParking = '+json.dumps(parking,separators=(',',':'))+';\n')
    return bloor,garage,union([stable,court]),major,main,service,Polygon(profiles["ramp"])
