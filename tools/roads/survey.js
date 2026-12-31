// Road survey changes are prepared once from Toronto's road edge polygons.
// Reapplying them to reordered polygons could silently cut the wrong parcel.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {ShapeUtils, Vector2} from 'three';
import {westOffset} from '../../src/simulation/campus/grid.js';
const source='assets/Campus/survey/';
export const recuts=JSON.parse(fs.readFileSync(source+'road-recuts.json'));
export function applySurvey(surfaces,base='.'){
  const file=name=>base+'/'+source+name+'.json';
  const recuts=JSON.parse(fs.readFileSync(file('road-recuts')));
  for(const [key,hash] of Object.entries(recuts.hashes)){
    if(createHash('sha256').update(fs.readFileSync(file(key))).digest('hex')!==hash)
      throw Error('Road survey changed: '+key+'. Reconcile and regenerate with tools/roads/import.py.');
  }
  for(const [layer,index,parts] of recuts.patches){
    const p=surfaces[layer].polygons;
    if(index<0)surfaces[layer].polygons=parts;
    else {p[index]=null;p.push(...parts);}
  }
  for(const layer of surfaces)layer.polygons=layer.polygons.filter(Boolean);
  // Standalone city vs the extended map. Never emit two southern halves
  // at the municipal McCaul / Henry seam.
  if (!fs.readFileSync(base+'/src/world/campus/core/district.js','utf8').includes('../downtown/index.js'))
    surfaces[12].polygons.push(...(recuts.south??[]));
  surfaces[13].polygons.push(...recuts.walk);
  surfaces[1].polygons.push(...recuts.bank);
  surfaces[5].polygons.push(...recuts.yard);
}
export function linework(kind,rows){
  if(!['lines','curbs'].includes(kind))return rows;
  const map=new Map(recuts[kind]);
  const out=rows.flatMap((r,i)=>map.get(i)??[r]);
  if(kind==='curbs')out.push(...recuts.edges);
  return out;
}
// The walkability raster is derived from the improved mesh at these pixels.
// Only clear the legacy *height override*, never the solid object mask.
const changes=new WeakMap();
export const amendedGround=paths=>changes.get(paths);
export function refreshGrades(paths,width){
  const changed=new Uint8Array(Math.ceil(paths.length/8));
  changes.set(paths,changed);
  for(const shape of recuts.changed){
    const rings=shape.map(q=>q.map(([x,y])=>new Vector2((x+westOffset)*6,(y+460)*6)));
    const faces=ShapeUtils.triangulateShape(rings[0],rings.slice(1)),pts=rings.flat();
    for(const face of faces){
      const v=face.map(i=>pts[i]);
      const lo=Math.max(0,Math.ceil(Math.min(...v.map(p=>p.y))));
      const hi=Math.min(paths.length/width-1,Math.floor(Math.max(...v.map(p=>p.y))));
      for(let y=lo;y<=hi;y++){
        const x=[];
        for(let i=0;i<3;i++){
          const a=v[i],b=v[(i+1)%3];
          if(a.y===b.y||(a.y-y)*(b.y-y)>0)continue;
          x.push(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y));
        }
        if(x.length<2)continue;
        const a=Math.max(0,Math.ceil(Math.min(...x))),b=Math.min(width,Math.floor(Math.max(...x))+1);
        if(a>=b)continue;
        paths.fill(0,y*width+a,y*width+b);
        for(let i=y*width+a;i<y*width+b;i++)changed[i>>>3]|=1<<(i&7);
      }
    }
  }
}
