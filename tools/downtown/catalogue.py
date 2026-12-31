"""Discover relevant public geometry by Toronto's actual dataset identifiers."""
from geodesy import *
from concurrent.futures import ThreadPoolExecutor
import subprocess,sys
cat=raw/'catalogue'
cat.mkdir(exist_ok=True)
url='https://ckan0.cf.opendata.inter.prod-toronto.ca/api/3/action/package_show?id='
def get(k):
    f=cat/(k+'.json')
    if not f.exists():subprocess.run(['curl','-sSLf','--max-time','45','--retry','2',url+k,'-o',str(f)],check=True)
    p=load(f)['result']
    print(k,p.get('license_title'), [(r['format'],r['name'],r.get('size')) for r in p['resources'] if '4326' in r['name'] or r['format'] in ('WEB','URL','API') or len(p['resources'])<5][:4],flush=True)
names=load(raw/'datasets.json')['result']
study=[k for k in names if k.startswith(('topographic-mapping-','street-furniture-')) or k in ('web-map-services','bikeways','cycling-network','fire-hydrants','water-hydrants','bicycle-post-and-ring-locations','bicycle-parking-racks','parking-lot-facilities','cafeto-curb-lane-parklet-cafe-locations','apartment-building-registration','building-permits-signs','building-permits-active-permits','building-permits-cleared-permits','road-restrictions')]
if __name__=='__main__':
    with ThreadPoolExecutor(3) as e:list(e.map(get,study))
