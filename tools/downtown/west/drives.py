"""Compare the two local surface revisions against municipal parking rings.
Use allowlisted west QA directories. Aerial backgrounds stay in research.
Run from the repository root with qa/downtown/py/bin/python.
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw
from shapely import Polygon, box
from measure import Site, survey, work, plot

real = json.loads((survey/'topo-physical-area-of-parking-lots.json').read_text())
zones = [Polygon(i['p'][0],i['p'][1:])for i in real
         if i['t']['OBJECTID'] in (12086,44469)]
base = work/'notes'/'road5'
old = base/'park-survey.js'
new = Path('src/world/campus/downtown/west/park-survey.js')


def load(path):
    raw = json.loads(path.read_text().split('ground=',1)[1].split(';',1)[0])
    return {k:[Polygon(p[0],p[1:]) for p in points] for k,points in raw}


def outlines(draw,polygons,frame,scale,colour,w):
    x,y,r,t = frame.bounds
    for geom in polygons:
        if geom.intersects(frame):
            for loop in [geom.exterior,*geom.interiors]:
                points = [((a-x)*scale,(t-b)*scale) for a,b in loop.coords]
                draw.line(points,fill=colour,width=w,joint='curve')


def compare(name,frame):
    scale=17
    site=Site(complex(0,0),1,0)
    site.ortho('park-2025',name,*frame.bounds,scale,0)
    image=Image.open(plot/(name+'.jpg'))
    sheets=Image.new('RGB',(image.width*2+4,image.height),(28,31,35))
    for i,path in enumerate([old,new]):
        geom=load(path)
        layer=image.copy()
        draw=ImageDraw.Draw(layer,'RGBA')
        outlines(draw,zones,frame,scale,(247,223,36,220),5)
        outlines(draw,geom['dark'],frame,scale,(4,233,231,250),2)
        outlines(draw,geom['pavers'],frame,scale,(251,114,56,250),2)
        draw.text((6,7), 'R5' if i==0 else 'R6',fill='white',
                  stroke_width=2,stroke_fill='black')
        sheets.paste(layer,(i*(image.width+4),0))
    sheets.save(base/(name+'.jpg'),quality=94)


if __name__=='__main__':
    compare('west-terminal',box(538,-1249,578,-1229))
    compare('west-unload',box(529,-1278,563,-1253))
    compare('east-access',box(651,-1277,680,-1219))
