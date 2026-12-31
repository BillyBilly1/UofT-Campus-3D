"""Fetch the published data files, validate sizes and retain catalogue references."""
from geodesy import *
from catalogue import cat
from concurrent.futures import ThreadPoolExecutor
import subprocess, sys, zipfile
topo=raw/'topography'
topo.mkdir(exist_ok=True)
def chosen():
    for f in sorted(cat.glob('*.json')):
        record=load(f)['result']
        if record.get('license_title')!='open-government-licence-toronto':continue
        k=record['name']
        name=k.replace('topographic-mapping-','').replace('street-furniture-','')
        if k.startswith('topographic-mapping-') or k.startswith('street-furniture-') or k in ['fire-hydrants','cycling-network','bicycle-parking-racks','cafeto-curb-lane-parklet-cafe-locations']:
            options=[r for r in record['resources'] if r['format'].lower()=='gpkg' and '4326' in r['name']]
            if not options:options=[r for r in record['resources'] if r['format'].lower()=='shp' and not 'utm' in r['name'].lower()]
        elif k in ('apartment-building-registration','building-permits-active-permits'):
            options=[r for r in record['resources'] if r['format']=='CSV' and r['url'].lower().endswith('.csv')]
        else:continue
        if not options:continue
        r=options[0]
        ext={'shp':'.zip','gpkg':'.gpkg','csv':'.csv'}[r['format'].lower()]
        yield dict(key=k,name=name,file=name+ext,url=r['url'],bytes=r['size'],date=r.get('last_modified'),licence=record['license_title'])
def fetch(row):
    file=topo/row['file']
    if file.exists() and file.stat().st_size==row['bytes']:return
    tmp=file.with_suffix(file.suffix+'.part')
    try:
        subprocess.run(['curl','-fsSL','--max-time','330','--retry','2','--retry-delay','3',row['url'],'-o',str(tmp)],check=True)
        with tmp.open('rb') as f:
            header=f.read(16)
            if file.suffix=='.gpkg':assert header.startswith(b'SQLite format'),header
            if file.suffix=='.zip':assert header.startswith(b'PK'),header
        if row['bytes']!=tmp.stat().st_size:print('Check version',row['name'],tmp.stat().st_size,row['bytes'],flush=True)
        if tmp.stat().st_size<row['bytes']*.96:raise ValueError('incomplete')
        tmp.replace(file)
        print(row['file'],file.stat().st_size,flush=True)
    except Exception as e:print('failed',row['file'],str(e)[:120],flush=True)
if __name__=='__main__':
    rows=list(chosen())
    save(topo/'inputs.json',rows)
    with ThreadPoolExecutor(3) as e:list(e.map(fetch,rows))
