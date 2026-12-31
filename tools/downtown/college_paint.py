"""Crosswalk reconstruction, College W from McCaul through Bay.

The measured crossing ways are the axes, not a repeated 2.5 m template.
The counts and the interrupted zebra bands follow the 2025 orthophoto
in the Campus frame. Where an approach goes through the special work
cut its paint to the outline of the actual rail seal.
"""
from terrain import *
from shapely.geometry import LineString
import json,subprocess
# way, clear width between edges, [south start, north end, tread count].
# The blind patches behind vehicles and trees use the observed pitch on
# that approach. The spacings and faded edges are estimates.
runs=[
 (680717331,3.11,[(-408.56,-403.59,5),(-397.14,-393.01,4)]),
 (680717330,3.07,[(-408.43,-403.58,5),(-396.96,-392.52,4)]),
 (680230329,4.38,[(-407.26,-390.89,15)]),
 (940600810,3.33,[(-406.43,-390.75,14)]),
 (680230327,4.47,[(-406.92,-390.63,15)]),
 (1231392666,3.15,[(-404.81,-399.47,5),(-393.68,-388.46,5)]),
 (1231392825,3.17,[(-404.79,-399.4,5),(-393.66,-388.49,5)]),
 (695649254,3.12,[(-408.33,-404.31,4),(-396.25,-392.05,4)]),
 (695649256,3.10,[(-408.68,-404.28,4),(-397.25,-393.18,4)])]
def collect(lines):
    reg=surveydata('osm-roads')
    control=spine.resolve()/'college-profile.js'
    argv=['node','--input-type=module','-e',
          'import {sections} from '+json.dumps(control.as_uri())+';console.log(JSON.stringify(sections))']
    stations=json.loads(subprocess.check_output(argv))
    road=Polygon([(x,l+.029) for x,l,t,z in stations]+[(x,t-.029) for x,l,t,z in stations[::-1]])
    lips=geo.union_all([line.offset_curve(d*.7475,join_style='mitre').buffer(.130,join_style='mitre')
                         for line in lines for d in [-1,1]])
    out=[]
    census=[]
    for key,w,intervals in runs:
        tags,way=reg['w'+str(key)]
        assert tags['highway'] in ['footway','path','cycleway']
        # Endpoints lead to the sidewalk. Follow the axis between the
        # apron tangent points, no dog-leg at the middle of the tracks.
        pairs=sorted(way,key=lambda p:p[1])
        levels=[p[1] for p in pairs]
        def x(y):
            return float(np.interp(y,levels,[q[0] for q in pairs]))
        for a,b,count in intervals:
            def slab(l,u,r,t):
                return Polygon([(x(u)+l,u),(x(u)+r,u),(x(t)+r,t),(x(t)+l,t)])
            width=.51 if key in [680230329,940600810,680230327] else .476
            pitch=(b-a-width)/(count-1)
            shapes=[slab(-w/2-.097,a,-w/2,b),slab(w/2,a,w/2+.097,b)]
            for i in range(count):
                y=a+i*pitch
                shapes.append(slab(-w/2,y,w/2,y+width))
            footprint=geo.union_all(shapes).intersection(road)
            paint=footprint.difference(lips)
            for p in flat(geo.set_precision(paint,.0005)):
                if p.area<.0003:continue
                poly=orient(p,1)
                out.append([key,[[[round(x,4),round(y,4)] for x,y in path.coords[:-1]]
                                 for path in [poly.exterior,*poly.interiors]]])
            assert paint.intersection(lips).area<1e-6
            census.append(['w'+str(key),round(x((b+a)/2),3),a,b,w,count,round(pitch,3),
                           round(footprint.area-paint.area,3),round(paint.area,3)])
    # Three cycle chevrons on the eastbound McCaul link go directly
    # through both branches of the turnout. Clip their individual strokes.
    marks=[]
    def bike(x,d):
        return (x,float(np.interp(x,[r[0] for r in stations],[r[1] for r in stations]))+d)
    for x in [687.89,691.75,695.61]:
        for d in [-.19,.26]:
            marks.append(LineString([bike(x+d-.81,.386),bike(x+d,.96),bike(x+d-.81,1.534)]).buffer(.056,join_style='mitre',cap_style='flat'))
        for k in [.092,1.811]:
            marks.append(LineString([bike(x-.56,k),bike(x+.673,k)]).buffer(.046,cap_style='flat'))
    strokes=[]
    for p in flat(geo.set_precision(geo.union_all(marks).difference(lips),.0005)):
        if p.area<.00005:continue
        q=orient(p,1)
        strokes.append([[[round(x,4),round(y,4)] for x,y in path.coords[:-1]] for path in [q.exterior,*q.interiors]])
    write_source(spine/'college-cycle-link.js','mcCaulLink',strokes,True)
    write_source(spine/'college-zebras.js','collegeZebras',out,True)
    table(qa/'college-paint.csv','crossing,x_mid,from_y,to_y,width,bands,pitch,rail_exclusion_m2,paint_m2',census)
    print('College zebra',len(runs),'ways,',sum(row[5] for row in census),'treads,',len(out),'parts')
if __name__=='__main__':
    from college import paths
    collect(paths())
