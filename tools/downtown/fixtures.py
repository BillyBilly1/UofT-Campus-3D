"""Frontage anchors from the municipal inventories. Omit removed entries and preserve
a relocation log where a rounded point intersects a door, street or other object.
"""
from terrain import *
from math import radians,cos,sin
from shapely.ops import nearest_points
from math import floor,ceil
from collections import defaultdict,Counter
from itertools import product

def near(p,lines,idx):
    j=idx.nearest(p)
    g=lines[j]
    d=g.project(p)
    t=g.interpolate(d)
    a=g.interpolate(max(0,d-1.1))
    b=g.interpolate(min(d+1.1,g.length))
    unit=complex(b.x-a.x,b.y-a.y)
    unit=unit/max(.0001,abs(unit))
    if (p.x-t.x)*-unit.imag+(p.y-t.y)*unit.real<0:unit=-unit
    return j,t,unit
def diameter(species,n):
    try:return float(n)
    except (ValueError,TypeError):return 20
def typ(s):
    for word,i in [('oak',15),('elm',8),('chestnut',5),('norway',0),('crimson',2),('linden',4),('honey locust',7),('plane',6),('willow',12),('spruce',10),('fir',11),('sugar',3),('maple',3),('ash',8),('ginkgo',1),('birch',1),('pear',9),('serviceberry',9),('redbud',14)]:
        if word in s.lower():return i
    return 7
def route_length(obj):
    return obj.length

class Layout:
    def __init__(self):
        tiles=surveydata('surfaces')
        self.mask=combine(shape(a) for k in ('walk','slab','verge','paving','path','lawn','bed','court','parking') for a in tiles[k])
        self.hard=combine(shape(a) for k in ('walk','slab','verge','paving','path') for a in tiles[k])
        self.asphalt=combine(shape(a) for k in ('asphalt','lane') for a in tiles[k])
        self.trees=combine(shape(a) for k in ('bed','lawn','paving','verge') for a in tiles[k])
        self.core=combine(shape(a) for a in surveydata('active-ground'))
        self.crossings=combine([LineString([a,b]).buffer(1.77) for a,b,t in surveydata('crossings')])
        self.moves=combine([Point(x,y).buffer(1.27) for x,y,*_ in surveydata('ramps')])
        self.interior=intact()
        for p in (self.mask,self.hard,self.asphalt,self.core,self.trees,self.crossings,self.moves,self.interior):geo.prepare(p)
        self.open=self.mask.difference(self.interior.buffer(.12,quad_segs=2)).difference(self.moves)
        self.roads=[a for a in surveydata('streets') if a['kind'] in ('Local','Collector','Minor Arterial','Major Arterial','Collector Ramp')]
        self.lines=[LineString(a['p']) for a in self.roads]
        self.index=geo.STRtree(self.lines)
        self.grid=defaultdict(list)
        self.placed=defaultdict(list)
        self.audit=[]
        self.raster=Delivered()
        self.heritage=surveydata('groups')
        self.yard={}
        old=survey/'old-trees.json'
        if old.exists():
            for x,y,*a in load(old):self.note(x,y,1.84)
        for x in [1327.36,1329.11]:
            for y in np.arange(-1315,-1281,1.8):self.note(x,y,.61)
    def note(self,x,y,r):
        self.grid[(floor(x/4),floor(y/4))].append((x,y,r))
    def clear(self,x,y,r):
        for ix in range(floor(x/4)-1,floor(x/4)+2):
            for iy in range(floor(y/4)-1,floor(y/4)+2):
                for u,v,k in self.grid.get((ix,iy),()):
                    if (x-u)**2+(y-v)**2<(r+k)**2:return False
        return True
    def valid(self,x,y,r,mask):
        # Keep the Albert Street accessible route free at the former courts.
        if 1394-r<x<1402+r and -1319.75-r<y<-1315.5+r:return False
        if 1371.08-r<x<1376.24+r and -1323.37-r<y<-1315.46+r:return False
        a=Point(x,y)
        return mask.covers(a) and not self.interior.covers(a) and not self.moves.covers(a) and self.clear(x,y,r)
    def place(self,kind,ref,p,r,tags,limit=0,along=0):
        x,y=p.x,p.y
        if not self.core.covers(p):
            if study.covers(p):self.audit.append([kind,ref,x,y,'原场景或专建区复核','','','',''])
            return
        j,a,u=near(p,self.lines,self.index)
        street=self.roads[j]['name']
        terrain=self.mask if kind in ('tree','post','light','signal','dual','lamp','hydrant') else self.hard
        options=[(x,y)]
        if limit:
            for t in range(1,int(limit/.20)+1):
                for f,g in [(0,1),(0,-1),(1,0),(-1,0),(.7,.7),(-.7,.7),(.7,-.7),(-.7,-.7)]:
                    z=complex(x,y)+u*complex(f,g)*(.2*t)
                    options.append((z.real,z.imag))
        for X,Y in options:
            if not self.valid(X,Y,r,terrain):continue
            # Full floor contact at both ends of a bench, shelter or rack.
            if along and any(not self.valid(X+u.real*t,Y+u.imag*t,r*.53,terrain) for t in [-along,along]):continue
            if kind=='tree' and self.interior.intersects(Point(X,Y).buffer(.45,quad_segs=2)):continue
            station=[round(X,3),round(Y,3),round(u.real,5),round(u.imag,5),*tags]
            self.placed[kind].append(station)
            self.note(X,Y,r)
            if along:
                for s in [-1,1]:self.note(X+s*u.real*along*.8,Y+s*u.imag*along*.8,r*.65)
            movement=math.hypot(X-x,Y-y)
            self.audit.append([kind,ref,x,y,'贴合实测点' if movement<.01 else '避开障碍',station[0],station[1],round(movement,3),street])
            return station
        self.audit.append([kind,ref,x,y,'点位冲突，需复核','','','',street])
    def poles(self):
        names={'Street Light Pole':'light','Traffic Signal Pole':'signal','Street Light and Traffic Signal Pole':'dual','Pedestrian Light Pole':'lamp','Miscellaneous Pole':'post'}
        lights=[a for a in surveydata('signals')]
        signals=geo.STRtree([Point(*v[:2]) for v in lights])
        for p,r in objects('poles'):
            k=names.get(r.get('SUBTYPE_DESC'),'post')
            if int(r['OBJECTID']) in (131889,131890):
                self.audit.append([k,r['OBJECTID'],p.x,p.y,'旧市政厅台阶一体制作','','','','Queen St W'])
                continue
            j,d,u=near(p,self.lines,self.index)
            q=lights[signals.nearest(p)]
            a,b=q[:2];X,Y=a-p.x,b-p.y
            if k in ('signal','dual'):
                road=self.roads[j]['name']
                n=q[3] if abs(Y)>abs(X) else q[4]
                # Keep the sign perpendicular to the incoming approach.
                keys=[q[2],round(X,3),round(Y,3),q[3],q[4]]
            else:keys=[]
            self.place(k,r['OBJECTID'],p,.235,keys,1.8)
    def furniture(self):
        for file,k,r,L in [
            ('transit-shelter','shelter',.96,1.97),('bench','bench',.53,.86),
            ('information-pillar-wayfinding-structure','pillar',.36,.3),
            ('fire-hydrants','hydrant',.26,0),('litter-receptacle','bin',.427,.42),
            ('publication-structure','news',.469,.42),('poster-structure','ad',.33,.54),
            ('poster-board','notice',.23,0),('bicycle-parking-racks','rack',.48,1.22),
            ('bicycle-parking','ring',.245,0)]:
            for p,props in objects(file):
                tag=props.get('ID',props.get('OBJECTID',''))
                if props.get('STATUS','Existing') not in ['Existing','Installed']:
                    if study.covers(p):self.audit.append([k,tag,*p.coords[0],props.get('STATUS'),'','','',''])
                    continue
                u=[props.get('ASSETTYPE',''),props.get('STYLE',''),props.get('FRONTINGSTREET','')]
                self.place(k,tag,p,r,u,1.85 if k not in ['ring','rack'] else .84,L)
    def flora(self):
        rows=surveydata('trees')
        primary=geo.STRtree([Point(*r[:2]) for r in rows])
        extra=objects('physical-location-of-trees')
        aux=geo.STRtree([a for a,t in extra])
        for x,y,ref,species,dbh,env in rows:
            p=Point(x,y)
            if not self.core.covers(p):continue
            j=aux.nearest(p)
            q,t=extra[j]
            raw=diameter(species,dbh)
            height=round(float(t.get('DERIVED_HE',0)),2) if q.distance(p)<1.89 else 0
            if not (1.6<height<32):height=0
            self.place('tree',ref,p,.62,[typ(species),raw,height,env],1.2)
        for p,t in extra:
            if not self.core.covers(p):continue
            if len(primary.query(p,predicate='dwithin',distance=3.17)):continue
            h=float(t.get('DERIVED_HE',0))
            if h<2.2 or h>28.8:continue
            self.place('tree','T'+str(int(t['OBJECTID'])),p,1.24,[7,0,round(h,2),'Survey'],.21)
def run():
    a=Layout()
    a.poles()
    a.furniture()
    a.flora()
    table(qa/'street-inventory.csv','type,source,x,y,check,placed_x,placed_y,shift_m,street',a.audit)
    save(survey/'objects.json',a.placed)
    write_source(spine/'stations.js','stations',[[k,r] for k,rows in sorted(a.placed.items()) if k!='tree' for r in rows])
    write_source(spine/'groves.js','groves',a.placed['tree'])
    print('placed',dict(Counter(k[0] for k in a.audit if k[5]!='')),Counter(q[4] for q in a.audit))
if __name__=='__main__':run()
