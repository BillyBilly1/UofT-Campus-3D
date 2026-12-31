// Recreate the paths from the public road into a court. A shot taken
// inside a court cannot by itself establish access from the outside.
import fs from 'node:fs';
import { join } from 'node:path';
import { linkEntries } from '../src/world/campus/spadina-link/plan.js';
import { load } from './access-audit.mjs';
import { sweep, bodyRadius } from '../src/simulation/barriers.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/facades11';
const { pass, sim, height } = load('Campus');
const boxes = sim.sim.boxes;
const round = (v) => +v.toFixed(4);
const points = [
  ['a141686', [[164,-446.65],[199.9,-446.65],[199.9,-439.8],[201.5,-439.8],[201.5,-438.539],[205.515,-438.539]]],
  ['a358053', [[132,766.8],[79.29,766.8],[79.29,770.55],[76.8,770.55],[76.8,771.34],[72.87,771.34]]],
  ['a139579', [[132.72,-320.29],[125.96,-320.29]]],
  ['a141690', [[214.809,-401.72],[214.809,-410.006]]],
];
if (/facades(?:1[23456789]|2[0-9])$/.test(dir)) {
  // 21 Nassau's door is 1.074 m from the eastern lobby jamb.
  points.push(['alink140535',[[90.206,-630.3],[90.206,-643.27]]]);
  for (const door of linkEntries.filter(t=>t.id===140196)) {
    const a=door.yaw*Math.PI/180, dx=Math.cos(a), dy=Math.sin(a);
    // Keep the entrance plane at the individual wall face. The stair
    // nosing in front of it is a real obstruction, not an air wall.
    const at=t=>[door.x+dx*t,door.y+dy*t];
    points.push(['alink140196-'+door.no,[at(-8),at(.73)],'alink140196']);
  }
  // The two-storey podium of 139591 is in front of upper parcel 139599.
  for(const [n,a,b] of [[658,0,7.112],[660,7.112,13.986],[662,13.986,20.773]]) {
    const s=(a+.441)*.75+(b-.451)*.25;
    const y=246.02+s, x=125.87+s*.01/27.11-.928;
    points.push(['a139591-'+n,[[131.91,y],[x,y]],'a139599']);
  }
}
if (/facades(?:1[3456789]|2[0-9])$/.test(dir)) {
  // The section origins move north 1.23 m in world Y. The subsequent
  // spring-door recess is along the perpendicular to the surveyed edge.
  for (const [key,x,y,w,v,s,d] of [
    ['hNcontextw76',-85.44,1.55,10.34,.14,(3.191+4.992)/2,.528],
    ['hNcontextw76-8090',-85.44,1.55,10.34,.14,Math.hypot(10.34,.14)+(-1.519+.047-.129)/2,1.422],
    ['hNcontextw67',-75.1,1.69,11.23,.15,(4.972+.041+7.029-.038)/2,.609],
  ]) {
    const len=Math.hypot(w,v),a=w/len,b=v/len;
    const at=t=>[x+152.17+s*a-t*b,y-961.01+1.23+s*b+t*a];
    points.push([key,[at(-7),at(d)],key.split('-')[0]]);
  }
}
if(/facades(?:1[456789]|2[0-9])$/.test(dir)){
  for(const [key,p] of Object.entries(JSON.parse(fs.readFileSync(dir+'/south14.json')))){
    const [x,y]=p.campus,[nx,ny]=p.normal;
    points.push([key,[[x+nx*6.12,y+ny*6.12],[x,y]]]);
  }
  for(const [key,p] of Object.entries(JSON.parse(fs.readFileSync(dir+'/south-portals.json')))){
    const [a,b]=p.local,x=a+152.17,y=b-961.01,[nx,ny]=p.normal;
    points.push([key,[[x+nx*3.153,y+ny*3.153],[x,y]]]);
  }
  for(const [i,p] of linkEntries.filter(t=>t.id===141141&&t.no==='433').entries()){
    const a=p.yaw*Math.PI/180,nx=-Math.cos(a),ny=-Math.sin(a),d=[.946,.102,.104][i]+.705;
    points.push(['alink141141s0u3-'+i,[[p.x+nx*5,p.y+ny*5],[p.x-d*nx,p.y-d*ny]],'alink141141s0u3']);
  }
}
if(/facades(?:1[56789]|2[0-9])$/.test(dir)){
 for(const {key,no,x,y,nx,ny} of JSON.parse(fs.readFileSync(dir+'/shop-doors.json')))
  points.push([key+'-'+no,[[x+nx*5.3,y+ny*5.3],[x,y]],key]);
}
const routes = points.map(([key, path,owner]) => {
  const [x,y] = path.at(-1);
  const [u,v] = path.at(-2);
  const len=Math.hypot(u-x,v-y), dx=(u-x)/len,dy=(v-y)/len;
  const runs = [-.28,-.14,0,.14,.28].map(side => {
    const line = path.map(([a,b]) => [a-dy*side,b+dx*side]);
    const endpoint = line.at(-1);
    line[line.length-1] = [endpoint[0]+dx*.46,endpoint[1]+dy*.46];
    const samples=[];
    let reject=null, last=null, maxChange=0, distance=0;
    for(let j=1;j<line.length;j++){
      const [a,b]=line[j-1], [c,e]=line[j];
      const len=Math.hypot(c-a,e-b), n=Math.ceil(len/.025);
      for(let i=j===1?0:1;i<=n;i++){
        const p={x:round(a+(c-a)*i/n),y:round(b+(e-b)*i/n)};
        const z=round(height(p.x,p.y));
        const step=last ? Math.abs(z-last.z) : 0;
        const issue=!pass(p.x,p.y)?'blocked':last&&sweep(last,p,boxes)?'swept':!Number.isFinite(z)||step>.27?'grade':null;
        const hit=[p.x,p.y,z,issue];
        if(issue&&!reject) reject=hit;
        samples.push(hit);
        last={...p,z};
        maxChange=Math.max(maxChange,step);
      }
      distance+=len;
    }
    let stop=null;
    for(let i=360;i>=-100;i--){
      if(!pass(endpoint[0]+dx*i*.005,endpoint[1]+dy*i*.005)){stop=round(.005*i); break}
    }
    return {side,distance:round(distance),maxChange:round(maxChange),free:!reject,first:reject,stop,samples};
  });
  console.log(key,runs.map(({samples,...v})=>v));
  return { key, owner, path, runs };
});
fs.writeFileSync(join(dir,'courts.json'),JSON.stringify({ bodyRadius,spacing:.025,contactStep:.005,fields:['x','y','level','issue'],routes })+'\n');
