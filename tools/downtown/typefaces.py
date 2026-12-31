"""Bake just the cuts needed for individual, fixed storefront inscriptions.

Fonts are the same OFL releases as assets/Lettering-OFL.txt, loaded from
the indicated revision into the research directory. No network at runtime.
"""
from geodesy import *
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools.varLib.instancer import instantiateVariableFont
from shapely.geometry.polygon import orient
import shapely as geo
from functools import lru_cache
fontdir=qa/'references/fonts'
revision='ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9'
families={
 'black':('archivoblack/ArchivoBlack-Regular.ttf',None),
 'medium':('arimo/Arimo%5Bwght%5D.ttf',550),
 'bold':('arimo/Arimo%5Bwght%5D.ttf',700),
 'serif':('tinos/Tinos-Regular.ttf',None),
 'roman':('gelasio/Gelasio%5Bwght%5D.ttf',700)}
series={
 'black':['en','wave','BEST','BUY','CANADIAN','TIRE','CANADIAN TIRE','TMU','CF','55','BEST BUY'],
 'medium':['TORONTO METROPOLITAN UNIVERSITY','TED ROGERS SCHOOL OF MANAGEMENT','TORONTO','EATON CENTRE','Toronto Eaton Centre','YONGE STREET','DUNDAS ST W','BAY ST','CF TORONTO EATON CENTRE','ELEVATOR','P','EDWARD ST','PARKING','700 UNIVERSITY AVENUE','centre','20','22','University Eye Clinic','SHERATON','123 QUEEN ST W','THE POLAR BEAR','CANADIANA','175 ELIZABETH ST','686 Bay Street','PETER GILGAN CENTRE FOR RESEARCH AND LEARNING','CENTRE FOR RESEARCH AND LEARNING','PETER GILGAN'],
 'bold':['CANADIAN TIRE',"MARK'S","Mark’s",'TED ROGERS','SCHOOL OF','MANAGEMENT','SCHOOL OF MANAGEMENT','DRIVING INNOVATION','AND SOCIAL CHANGE','BAY','DUNDAS','ENTER','EXIT','65','22','26','18','28','32','value village','SAKU','9Sips','20','491','493','433','435','UNIVERSITY','EYE CLINIC','SHOPPERS','DRUG MART','Sick','Kids','SickKids','95','Walton St.','PARKING','ONLY','STAFF','NOTICE','PRIVATE','RESERVED','FOR','EMPLOYEES'],
 'serif':['T&T','Supermarket','intact','S','95','Walton St.','ХВ'],
 'roman':['PETER GILGAN','CENTRE FOR','RESEARCH','AND LEARNING','SickKids','Sick','Kids']}
class Draw(BasePen):
    def __init__(self,glyphs):
        super().__init__(glyphs)
        self.points=[];self.contours=[]
    def _moveTo(self,a):self.points=[a]
    def _lineTo(self,a):self.points.append(a)
    def _qCurveToOne(self,b,c):
        a=self._getCurrentPoint()
        error=math.hypot(a[0]-2*b[0]+c[0],a[1]-2*b[1]+c[1])
        steps=min(12,max(2,math.ceil(math.sqrt(error/9.2))))
        for k in range(1,steps+1):
            t=k/steps
            self.points.append(tuple((1-t)**2*x+2*t*(1-t)*y+t*t*z for x,y,z in zip(a,b,c)))
    def _closePath(self):
        if len(self.points)>2:self.contours.append(Polygon(self.points).buffer(0))
        self.points=[]
    def _endPath(self):self._closePath()
@lru_cache(None)
def font(style):
    link,weight=families[style]
    file=fontdir/Path(link).name
    if not file.exists():
        from urllib.request import urlopen
        fontdir.mkdir(parents=True,exist_ok=True)
        file.write_bytes(urlopen('https://raw.githubusercontent.com/google/fonts/'+revision+'/ofl/'+link,timeout=45).read())
    t=TTFont(file)
    if weight and 'fvar' in t: t=instantiateVariableFont(t,{'wght':weight})
    return t.getGlyphSet(),t.getBestCmap(),t['hmtx'].metrics
@lru_cache(None)
def shape(style,ch):
    glyphs,cmap,widths=font(style)
    name=cmap[ord(ch)]
    p=Draw(glyphs)
    glyphs[name].draw(p)
    cover=Polygon()
    for q in sorted(p.contours,key=lambda a:a.area,reverse=True):
        cover=cover.symmetric_difference(q)
    def parts(q):
        if q.is_empty:return
        if q.geom_type=='Polygon':yield orient(q);return
        for c in q.geoms:yield from parts(c)
    rings=[]
    for q in parts(cover):
        if q.area<.1:continue
        rings.append([list(r.coords)[:-1] for r in [q.exterior,*q.interiors]])
    return widths[name][0],rings
def write():
    glyphs={};words={}
    for style,texts in series.items():
        glyphs[style]={}
        for t in texts:
            parts=[];x=0;data=[]
            for ch in t:
                advance,rings=shape(style,ch)
                if rings:
                    parts.append([ch,x])
                    glyphs[style][ch]=[[[[round(a,1),round(b,1)] for a,b in r] for r in p] for p in rings]
                    data.extend((x+a,b) for p in rings for r in p for a,b in r)
                x+=advance
            low=np.min(data,axis=0); high=np.max(data,axis=0)
            words[style+'/'+t]=[list(map(float,low)),list(map(float,high)),parts]
    p=source/'architecture/fixed-words.js'
    with p.open('w') as out:
        out.write('// Cut outlines from Arimo, Archivo Black, Gelasio and Tinos.\n// See assets/Lettering-OFL.txt (SIL OFL 1.1) and tools/downtown/typefaces.py.\n')
        for k,data in [('letters',glyphs),('runs',words)]:
            out.write('export const '+k+'=JSON.parse('+json.dumps(json.dumps(data,ensure_ascii=False,separators=(',',':')),ensure_ascii=False)+');\n')
    print(len(words),p.stat().st_size)
if __name__=='__main__':write()
