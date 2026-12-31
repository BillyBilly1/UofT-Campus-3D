"""Read individual 2025 City Massing pieces in the Campus frame.
Usage: python3 tools/downtown/east/measure.py original_file.shp [x0 y0 x1 y1]
The optional limits select the plot, not the municipal records cached for review.
"""
import sys, json, math
from pathlib import Path
import shapefile
from shapely.geometry import box,Polygon
from PIL import Image,ImageDraw,ImageFont
root=Path('qa/downtown/east/refs')
root.mkdir(exist_ok=True,parents=True)
arm=complex(444.1188778580719,128.71377430210822)
arm=arm/abs(arm)
R=6378137.
def gps(x,y):
    p=complex(x,y)*arm
    return p.real/80660.77906857332-79.4031284576122,p.imag/111105.63493802775+43.6609264355332
def grid(lon,lat):
    p=complex((lon+79.4031284576122)*80660.77906857332,(lat-43.6609264355332)*111105.63493802775)*arm.conjugate()
    return [round(p.real,3),round(p.imag,3)]
def merc(x,y):
    lon,lat=gps(x,y)
    return R*math.radians(lon),R*math.asinh(math.tan(math.radians(lat)))
def read(path):
    data=root/'massing.json'
    if data.exists():return json.loads(data.read_text())
    rdr=shapefile.Reader(path)
    assert rdr.numRecords==428184
    print(rdr.fields)
    area=box(910,-1600,1710,-310)
    corners=[merc(x,y) for x,y in list(area.exterior.coords)]
    bounds=Polygon(corners).bounds
    rows={}
    for r in rdr.iterShapeRecords(bbox=bounds):
        ps=[grid(math.degrees(x/R),math.degrees(math.atan(math.sinh(y/R)))) for x,y in r.shape.points]
        idx=list(r.shape.parts)+[len(ps)]
        rings=[ps[a:b] for a,b in zip(idx,idx[1:])]
        if not any(area.intersects(Polygon(ps)) for ps in rings):continue
        rows[str(r.record.oid)]=[r.record.AVG_HEIGHT,rings,r.record.as_dict()]
    data.write_text(json.dumps(rows,separators=(',',':'),default=str))
    return rows
if __name__=='__main__':
    rows=read(sys.argv[1]); print(len(rows))
    a,b,c,d=map(int,sys.argv[2:] or [1110,-1450,1460,-1120])
    clip=box(a,b,c,d)
    scale=1450/max(c-a,d-b)
    def xy(x,y):return(round((x-a)*scale),round((d-y)*scale))
    im=Image.new('RGB',xy(c,b),'white'); draw=ImageDraw.Draw(im); font=ImageFont.truetype('/System/Library/Fonts/Monaco.ttf',11)
    for x in range(a,c,10):
        draw.line((xy(x,b),xy(x,d)),fill='#eeeeee')
        if x%20==0:draw.text(xy(x,d),str(x),'#b57200',font)
    for y in range(b,d,10):
        draw.line((xy(a,y),xy(c,y)),fill='#eeeeee')
        if y%20==0:draw.text(xy(a,y),str(y),'#b57200',font)
    for oid,(h,rings,attr) in rows.items():
        for ps in rings:
            poly=Polygon(ps)
            if not clip.intersects(poly):continue
            print(oid,round(h,2),round(poly.area),tuple(round(n,1) for n in poly.bounds),len(ps))
            draw.polygon([xy(*p) for p in ps],outline='#234975',fill=('#c9e5ee' if poly.area>200 else '#f2deb8'),width=2)
            pos=xy(*poly.representative_point().coords[0])
            draw.text(pos,oid+'\n'+str(round(h,1)),'#242343',font,anchor='mm',align='center')
    im.save(root/f'mass{a}_{b}.png')
