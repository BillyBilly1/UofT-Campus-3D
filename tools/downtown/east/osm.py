"""Isolate OpenStreetMap-derived geometry and identifiers for ODbL reuse."""
import json,pathlib
root=pathlib.Path(__file__).resolve().parents[3]
source=root/'qa/downtown/survey'
dest=root/'src/world/campus/downtown/east/osm-civic.js'
layers={}
def load(layer):
    return layers.setdefault(layer,json.loads((source/f'osm-{layer}.json').read_text())) if layer not in layers else layers[layer]
def closed(obj):
    code='w'+str(obj)
    for k in ['land','buildings','parts','objects','roads']:
        hit=load(k).get(code)
        if hit:
            line=hit[1]
            if isinstance(line[0][0],list): line=line[0]
            return line[:-1] if line[0]==line[-1] else line
    raise KeyError(code)
def write_export(f,name,items):
    f.write(f'export const {name} = {{\n')
    for code,points in items.items():
        f.write('  '+str(code)+': '+json.dumps(points,separators=(',',', '))+',\n')
    f.write('};\n')
with dest.open('w') as out:
    out.write('// © OpenStreetMap contributors. Civic Square subset, ODbL 1.0.\n'
      '// https://www.openstreetmap.org/copyright · https://opendatacommons.org/licenses/odbl/1-0/\n'
      '// Projected into Campus metres. Keys are OSM way or node IDs.\n')
    write_export(out,'sedum',{300881000+i:closed(300881000+i) for i in (620,621,622,623,628,629,630,631,632,633)})
    write_export(out,'lodge',{1373213222:closed(1373213222)})
    write_export(out,"gardens",{i:closed(i) for i in (940432968,940432970,940527190,1583557157,1583557158,1583557159,1583557160,1583557161,1583557162,1583557163,1583557164,1583557167)})
    from shapely.geometry import Polygon
    patch=Polygon(json.load(open(root/'qa/downtown/east/buffer.json'))[0])
    additional={}
    for way in (198501629,198501630,198502996,198502999,198503000,940432984,940432985,940432986,940432987,940470390,940470391,940470392,940470393):
        section=Polygon(closed(way)).buffer(0).intersection(patch)
        if section.geom_type=='MultiPolygon': section=max(section.geoms,key=lambda g:g.area)
        if section.area<1:continue
        additional[way]=[[round(a,3),round(b,3)] for a,b in list(section.exterior.coords)[:-1]]
    write_export(out,'lawns',additional)
    seats={}
    for k,(tags,xy) in load('points').items():
        if tags.get('amenity')!='bench':continue
        x,y=xy
        if 1169<x<1325 and -1429<y< -1163 or 1148<x<1169 and -1380<y< -1251:
            seats[k[1:]]=[x,y,int(tags.get('backrest')!='no'),int(tags.get('armrest')=='yes')]
    write_export(out,'benches',seats)
    def site(x,y):
        return 1169<x<1325 and -1429<y<-1163 or 1148<x<1169 and -1380<y<-1251
    trees={}
    flags={}
    for key,(tags,(x,y)) in load('points').items():
        if site(x,y) and tags.get('natural')=='tree':trees[key[1:]]=[x,y]
        if 1300<x<1331 and -1429<y<-1163 and tags.get('man_made')=='flagpole':
            flags[key[1:]]=[x,y,tags.get('flag:name','')]
    write_export(out,'treePoints',trees)
    write_export(out,'flagPoints',flags)
data=json.loads((source/'topo-physical-location-of-trees.json').read_text())
with (dest.parent/'civic-trees.js').open('w') as out:
    out.write('// City of Toronto · physical location of trees · metres, height derived from LiDAR.\n'
              '// Contains information licensed under the Open Government Licence – Toronto.\n'
              '// https://open.toronto.ca/open-data-licence/\n')
    entries={p['fid']:[*p['p'],round(p['t']['DERIVED_HE'],2)]for p in data if site(*p['p']) and p['t']['DERIVED_HE']}
    write_export(out,'inventory',entries)
