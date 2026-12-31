"""Local research only. Do not embed or publish municipal orthophotographs.
Each map is an original WGS84 Web Mercator square. Use bounds to compare
the street, kerb and roof against coordinates. No game textures are made.
"""
from geodesy import *
import concurrent.futures, subprocess, sys, time
from PIL import Image
folder=qa/'ortho'
folder.mkdir(exist_ok=True)
url='https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export'
def cell(i,j):
    x,y=180+i*240,-410-j*220
    u,v=merc(x,y)
    w=234
    n=3456
    box=[round(k,4) for k in (u-w,v-w,u+w,v+w)]
    return {'key':f'{i}-{j}','x':x,'y':y,'size':n,'extent':box,'url':url+'?bbox='+','.join(map(str,box))+f'&bboxSR=3857&size={n},{n}&format=jpg&imageSR=3857&f=image'}
def acquire(a):
    f=folder/(a['key']+'.jpg')
    if f.exists():
        try:
            if Image.open(f).size==(a['size'],a['size']):return
        except Exception:pass
    b=f.with_suffix('.part')
    try:
        subprocess.run(['curl','-fsSL','--max-time','120','--retry','2','--retry-delay','4',a['url'],'-o',str(b)],check=True)
        with Image.open(b) as image:
            if image.size!=(a['size'],a['size']):raise ValueError(image.size)
            image.verify()
        b.replace(f)
        print('verified',a['key'],f.stat().st_size,flush=True)
    except Exception as e:print('failed',a['key'],str(e)[:100],flush=True)
if __name__=='__main__':
    cells=[cell(i,j) for j in range(6) for i in range(7)]
    save(folder/'index.json',cells)
    if '--index-only' not in sys.argv:
        with concurrent.futures.ThreadPoolExecutor(2) as pool: list(pool.map(acquire,cells))
