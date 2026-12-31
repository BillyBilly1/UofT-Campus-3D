// Keep original way IDs. A source segment is a coverage unit, not another
// physical road if the municipal and OSM alignments coincide.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {appendProfiles} from './profile.js';
import {campusStreets} from '../streets.js';
import {northRoads,southRoads} from '../../src/simulation/spadina.js';
import {linkRoads} from '../../src/simulation/spadina-corridor.js';
import {east,north} from '../../src/simulation/spadina-origin.js';

export function routes(){
  const rows=[];
  const add=(id,name,points,kind,info)=>rows.push({id,name,points,kind,...info});
  const {features}=JSON.parse(gunzipSync(readFileSync('assets/Campus/walks.json.gz')));
  for(const [id,t,p] of features){
    if(!/^(primary(_link)?|secondary|tertiary|service|residential|unclassified|living_street|cycleway|pedestrian|footway|path|steps|construction)$/.test(t.highway)||p.length<2)continue;
    const {surface,bridge,tunnel,area,access,service,indoor,width}=t;
    add('osm-'+id,t.name||service||t.highway,p,t.highway,{surface,bridge,tunnel,area,access,service,indoor,width});
  }
  const streets=campusStreets();
  const first=streets.findIndex(([s,,p])=>s.endsWith('Bloor Street East')&&p.some(([x])=>x>=1555.91));
  if(first<0)throw Error('No Bloor reference');
  streets.slice(first).forEach(([label,,p],i)=>add('axis-'+i,label.split(' · ').at(-1),p,'axis'));
  for(const [domain,ways] of Object.entries({north:northRoads,link:linkRoads,south:southRoads})){
    for(const [i,r] of ways.entries()){
      const points=r.points.map(([t,c,w])=>{
        let [x,y]=r.north?[c,t]:[t,c];
        return [x+(domain==='south'?east:0),y+(domain==='south'?north:0),w];
      });
      add(domain+'-'+i,r.name,points,domain);
    }
  }
  rows.push(...JSON.parse(readFileSync('assets/Campus/survey/road-axes.json')));
  appendProfiles(add);
  return rows;
}
export function* segments(rows){
  for(const row of rows)for(let i=1;i<row.points.length;i++){
    const [x,y,w]=row.points[i-1],[u,v,r]=row.points[i],length=Math.hypot(u-x,v-y);
    if(length<.001)continue;
    yield {id:row.id+'-'+i,name:row.name,kind:row.kind,source:row,x,y,u,v,length,dx:(u-x)/length,dy:(v-y)/length,w,r};
  }
}
