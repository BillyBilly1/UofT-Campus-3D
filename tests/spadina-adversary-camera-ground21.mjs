// Camera coordinates in the model may lie beyond the playable area.
// For each photo report local walkable ground and potential obstacle.
// A successful point check alone makes no claim about a route to it.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades21';
const {pass,height}=load('Campus'), get=f=>JSON.parse(fs.readFileSync(dir+'/'+f+'.json'));
const plan=get('views').Campus;
for(const t of [...get('extra'),...get('more'),...(fs.existsSync(dir+'/capture/clarify/jobs.json')?get('capture/clarify/jobs'):[])])plan[t.id]=t.view;
const eyes={};
for(const [k,[x,y,z]]of Object.entries(plan)){
 const h=height(x,y),dz=z-h,standing=pass(x,y);
 eyes[k]={standing,ground:+h.toFixed(4),rise:+dz.toFixed(4),player:standing&&dz>=1.42&&dz<1.82};
}
fs.writeFileSync(dir+'/camera-ground.json',JSON.stringify(eyes));
console.log('all',Object.keys(eyes).length,'player',Object.values(eyes).filter(t=>t.player).length);
