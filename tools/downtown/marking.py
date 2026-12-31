"""Measure cross-sections across the mapped kerbs, keeping turn pockets distinct."""
from terrain import *
from collections import Counter
from math import atan2
from shapely.ops import nearest_points

def take(g,a,n):
    if g.length<.2:return
    p=g.interpolate(a)
    q=g.interpolate(max(0,a-.62))
    r=g.interpolate(min(g.length,a+.62))
    t=complex(r.x-q.x,r.y-q.y)
    if abs(t)<1.e-4:return
    t/=abs(t)
    v=t*1j
    line=LineString([(p.x-v.real*n,p.y-v.imag*n),(p.x+v.real*n,p.y+v.imag*n)])
    return p,t,line
def lanes(t):
    a=t.get('lanes','')
    if not str(a).isdigit():return
    return int(a)
def main():
    all=surveydata('surfaces')
    active=combine(shape(r) for r in all['asphalt'])
    cells=segments('edge-of-road')
    road=combine(p for p,t in cells if t['SUBTYPE_DESC'] in ('Road Edge','Highway Edge'))
    junctions=combine(p for p,t in cells if t['SUBTYPE_DESC']=='Intersection')
    ramps=surveydata('ramps')
    linesosm=[(LineString(p),t,key) for key,(t,p) in surveydata('osm-roads').items() if len(p)>1 and t.get('highway') in ('residential','unclassified','tertiary','secondary','primary','living_street')]
    idx=geo.STRtree([p for p,t,k in linesosm])
    bike=[(LineString(r['p']),r['t']) for r in surveydata('topo-cycling-network')]
    cycleidx=geo.STRtree([p for p,t in bike])
    for s in (active,road,junctions):geo.prepare(s)
    divider=[];history=[];marks=[];disks=[]
    for r in surveydata('streets'):
        if r['kind'] not in ('Local','Collector','Major Arterial','Minor Arterial','Collector Ramp'):continue
        path=LineString(r['p']); name=r['name']
        if not path.intersects(active):continue
        ref=path.interpolate(.5,normalized=True)
        roads=idx.query(path.buffer(4.28),predicate='intersects')
        grade={}
        if len(roads):
            k=max(roads,key=lambda n:linesosm[n][0].intersection(path.buffer(3.8)).length)
            g,grade,osmkey=linesosm[k]
        else:osmkey=''
        one=r['one'] in ('1','-1') or grade.get('oneway') in ('yes','-1')
        c=cycleidx.query(path.buffer(5),predicate='intersects')
        routes=[t for p,t in (bike[i] for i in c) if t['STREET_NAME']==name]
        classes=sorted(set(t[m].strip() for t in routes for m in ('INFRA_LOWORDER','INFRA_HIGHORDER') if t.get(m)))
        route=2 if 'Cycle Track' in classes else 1 if 'Bike Lane' in classes else 3 if any('Sharrow' in a for a in classes) else 0
        rails=name in ('Queen St W','Dundas St W','McCaul St','Bay St')
        segments0=[]
        for g in lines(path.intersection(road).intersection(active)):
            if g.length<1:continue
            n=max(1,ceil(g.length/2.38));sample=[];start=0
            for j in range(n+1):
                a=g.length*j/n
                section=take(g,a,18)
                if not section:continue
                p,t,l=section
                if not active.covers(p.buffer(.029)) and j not in (0,n):continue
                qs=list(lines(l.intersection(road)))
                if not qs: continue
                w=min(qs,key=lambda x:p.distance(x))
                if w.distance(p)>.3:continue
                left=Point(w.coords[-1]).distance(p)
                right=Point(w.coords[0]).distance(p)
                if min(left,right)<1.28 or left+right>28.5:continue
                sample.append([round(p.x,3),round(p.y,3),round(left,3),round(right,3)])
            if len(sample)<2:continue
            nwidth=float(np.median([s[2]+s[3] for s in sample]))
            # Fill knots where an alley or a short driveway disrupts the
            # edge measurement. Keep genuine long flares and wider lanes.
            for j,s in enumerate(sample):
                if nwidth<=s[2]+s[3]<=nwidth+2.19:continue
                near=sample[max(0,j-3):j+4]
                for d in (2,3):
                    W=float(np.median([a[d] for a in near]))
                    if abs(W-s[d])>1.56:s[d]=round(W,3)
            count=lanes(grade)
            if count is None:count=(4 if nwidth>12.25 else 3 if nwidth>10 and one else 2 if nwidth>5.5 else 1)
            l2=LineString([a[:2] for a in sample])
            length=l2.length
            if length<1.62:continue
            segments0.append(round(nwidth,2))
            divider.append([r['id'],name,count,int(one),route,int(rails),sample])
            for d in np.arange(11.27,length-3.64,29.17):
                p=l2.interpolate(d)
                t=take(l2,d,10)[1]
                if not active.covers(p):continue
                k=round(d/length*(len(sample)-1))
                left,right=sample[k][2:]
                if route:
                    for s,w in [(-1,right),(1,left)]:
                        offset=w-(1.43 if route==3 else .87)
                        q=complex(p.x,p.y)+t*(offset*s*1j)
                        if offset<1 or not active.covers(Point(q.real,q.imag)):continue
                        marks.append([round(q.real,3),round(q.imag,3),round(-s*t.real,5),round(-s*t.imag,5),route])
                offset=max(.48,min(2.21,min(left,right)*.42))
                q=complex(p.x,p.y)+t*(offset*1j)
                if not rails and active.covers(Point(q.real,q.imag).buffer(.42)):
                    disks.append([round(q.real,3),round(q.imag,3)])
        if segments0:history.append([r['id'],name,osmkey,grade.get('lanes',''),int(one),' / '.join(classes),str(segments0)])
    write_source(spine/'lane-plan.js','lanePlan',divider,True)
    write_source(spine/'bicycle-marks.js','bikeMarks',marks,True)
    write_source(spine/'covers.js','covers',disks)
    table(qa/'street-sections.csv','TCL,street,OSM,lanes,oneway,cycling,widths',history)
    print('segments',len(divider),'cycle markings',len(marks),'cast covers',len(disks))
if __name__=='__main__':main()
