import {paired,cellarPoint} from '../src/simulation/kensington-well.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
import {eastBays} from '../src/world/campus/spadina-link/kensington-east-plan.js';
// Inspect each new street door against both the analytical surface and
// the shipped wall mask. Positive distances go out into the public way.
import {strict as assert} from 'node:assert';
import {load} from './access-audit.mjs';
import {kerbDoors,entries} from '../src/world/campus/spadina-link/market-limits.js';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
import {linkFloor,southernStreet,linkRoads} from '../src/simulation/spadina-corridor.js';
import {annexWall} from '../src/simulation/campus/annex.js';
import {sectionAt} from '../src/simulation/spadina.js';

const {pass,height,sim}=load('Campus');
const failures=[];
let checks=0, routes=0;
const origins=[
  [140105,-10.412,-712.114],[140207,5.433,-528.411],[140384,3.821,-527.603],
  [140912,305.523,-739.971],[140913,305.523,-739.971],
  [141269,389.321,-853.123],[141270,389.321,-853.123],
];
const nassau=[140251,140264,140269,140284,140357,140359];
assert.equal(Object.keys(marketLots).length,25);
assert.equal(kerbDoors.length,73);
for(const {id,no,x,y,nx,ny,depth} of kerbDoors){
  const flight=entries[id]?.[no];
  if(flight){
    const [n,rise,run,front]=flight;
    for(let i=0;i<n;i++){
      const d=front+(i-.5)*run,z=.145+(n-i)*rise;
      for(const s of [-.208,0,.208]){
        const u=x+nx*d-ny*s,v=y+ny*d+nx*s;
        if(!pass(u,v)||Math.abs(height(u,v)-z)>.004)
          failures.push({label:'stair',id,no,u,v,z,actual:height(u,v)});
        checks++;
      }
    }
  }
  // Three entrances have a closed steel grille in front of the pull.
  // Check the projected rod face and the actual player radius.
  const grille=id===140219&&no==='38'?.225:id===140219&&no==='40'?.226:id===140285&&no==='42'?.189:0;
  const point=(d,s=0)=>[x+d*nx-s*ny,y+d*ny+s*nx];
  const check=(label,p)=>failures.push({id,no,label,p});
  for(const s of [-.12,0,.12]){
    const clear=grille?grille+.242:.418;
    if(grille){
      if(!pass(...point(clear-depth,s)))check('premature grille stop',point(clear-depth,s));
      if(pass(...point(grille+.238-depth,s)))check('grille leak',point(grille+.238-depth,s));
    }
    for(let d=1;d>=-depth+clear;d-=.017){
      const p=point(d,s);
      if(!southernStreet(...p)||annexWall(...p)){check('outline',p);break}
      if(!pass(...p)){check('collision',p);break}
      if(Math.abs(linkFloor(...p)-height(...p))>.014){check('grade',p);break}
      checks++;
    }
    const closed=point(-depth+.076,s);
    if(pass(...closed))check('open door',closed);
  }
  const [a,b]=point(.807),start=origins.find(r=>r[0]===id)?.slice(1)||
    (nassau.includes(id)?[13.288,-627.461]:id===140346?[5.433,-528.411]:[-3.564,-781.231]);
  if(!sim.land({x:start[0],y:start[1],floor:height(...start),yaw:0,pitch:0})||!sim.plan(a,b))
    check('route',[a,b]);
  else routes++;
}
// Reconstruct street-facing centres independently from the measured wall
// edges, so a moved survey corner cannot leave a stale walk test behind.
const opposite=linkEntries.filter(e=>[140620,140625].includes(e.id)&&e.store.endsWith('Kensington Avenue'));
assert.equal(opposite.length,9);
let lateral=0;
function checkRails(id,no,x,y,nx,ny,steps){
  const [n,rise,run,front]=steps;
  for(let j=0;j<n;j++){
    const out=front+(j-.48)*run,top=.145+(n-j)*rise;
    const u=x+nx*out,v=y+ny*out;
    if(!pass(u,v)||Math.abs(height(u,v)-top)>.004)
      failures.push({label:'centre',id,no,u,v,top,actual:height(u,v)});
    const edges=id===140260?paired(no):null;
    const base=id===140260?cellarPoint(0,0):[x,y];
    const along=(x-base[0])*(-ny)+(y-base[1])*nx;
    if(edges){
      // The two halves form a common stair. Check the seam, both sides
      // of the seam and the two outside rails rather than fictitious centre rails.
      const join=(no==='20'?edges[1]:edges[0])-along;
      for(const delta of [-.332,-.014,0,.014,.332]){
        const a=u-ny*(join+delta),b=v+nx*(join+delta);
        if(!pass(a,b)||Math.abs(height(a,b)-top)>.004)
          failures.push({label:'joined stair',id,no,a,b,top,actual:height(a,b)});
        checks++;
      }
    }
    const rails=edges?[no==='20'?edges[0]+.041-along:edges[1]-.041-along]:[-.603,.603];
    for(const s of rails){
      const a=u-ny*s,b=v+nx*s;
      if(pass(a,b))failures.push({label:'rail',id,no,a,b});
      lateral++;
    }
  }
}
for(const {id,no,x,y,nx,ny} of kerbDoors){
  const flight=entries[id]?.[no];
  if(flight)checkRails(id,no,x,y,nx,ny,flight);
}
for(const e of opposite){
  const {id,no}=e,ring=sites[id][1],i=id===140625?0:4;
  const [a,b]=ring[i],[u,v]=ring[i+1],w=Math.hypot(u-a,v-b),nx=(v-b)/w,ny=(a-u)/w;
  const row=eastBays(id,i,w).find(r=>r.no===no);
  const x=a-row.x*ny,y=b+row.x*nx;
  assert(Math.hypot(e.x-x-.724*nx,e.y-y-.724*ny)<.002);
  for(const s of [-.117,0,.117]){
    for(let t=3.31;t>.42-row.d;t-=.031){
      const p=x+t*nx-ny*s,q=y+t*ny+nx*s;
      if(!pass(p,q)){failures.push({label:'east',id,no,p,q});break}
      checks++;
    }
    if(pass(x+(.072-row.d)*nx-ny*s,y+(.072-row.d)*ny+nx*s))
      failures.push({label:'east open',id,no});
  }
  if(row.stairs)checkRails(id,no,x,y,nx,ny,row.stairs);
  const from=[-3.564,-781.231];
  if(!sim.land({x:from[0],y:from[1],floor:height(...from),yaw:0,pitch:0})||!sim.plan(e.x,e.y))
    failures.push({label:'east route',id,no});
  else routes++;
}
for(let y=-803.133;y>=-830.17;y-=.047){
  for(const x of [45.251,47.03,49.116]){
    if(!pass(x,y))failures.push({label:'St Andrew court',x,y});
    checks++;
  }
}
const road=linkRoads.find(q=>q.name==="D'Arcy St");
for(const d of [-4.79,0,4.74]){
  for(let x=409.26;x<484.16;x+=.047){
    const y=sectionAt(road,x)[0]+d;
    if(!pass(x,y)||Math.abs(height(x,y)-(d?.147:.004))>.017){
      failures.push({label:'D’Arcy join',x,y,d,z:height(x,y)});break;
    }
    checks++;
  }
}
// Continue along each cross street through its old clipping plane.
// The marked closure on D’Arcy is tested separately above.
for(const [i,end,dir] of [[4,-41.08,1],[6,-35.42,1],[7,-44,1],[8,352,-1]]){
  const r=linkRoads[i];
  assert.equal(dir>0?r.start:r.end,end);
  for(let p=.321;p<=17;p+=.063){
    const x=end+dir*p,y=sectionAt(r,x)[0];
    if(!pass(x,y))failures.push({label:'cross street',x,y});
    checks++;
  }
}
assert.equal(linkRoads[9].start,-4.01);
for(let y=-798.3;y<=-792.3;y+=.049){
  const x=sectionAt(linkRoads[2],y)[0]-4.693;
  if(!pass(x,y)||height(x,y)<.102)failures.push({label:'Kensington T',x,y,z:height(x,y)});
  checks++;
}
for(let y=1459.16;y<1528.28;y+=.047){
  const x=326.68;
  if(!pass(x,y))failures.push({label:'Huron east sidewalk',x,y});
  checks++;
}
console.log({parcels:Object.keys(marketLots).length,doors:kerbDoors.length,opposite:opposite.length,lateral,checks,routes,failed:failures.length});
for(const f of failures)console.log(JSON.stringify(f));
assert.equal(failures.length,0);
