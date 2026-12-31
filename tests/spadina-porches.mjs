// Functional door samples, independent of the cutaway and screen position.
// Sweep both sides of the stair and across the centre handrail at 620.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {porchFrames} from '../src/simulation/campus/crescent-houses.js';
import {baysByWall,leafPull} from '../src/world/campus/spadina-link/plan.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
const {pass,height}=load('Campus');
function sweep(at,dist,start,end){
  let prev=null;
  const levels=new Set();
  for(let i=0;i<=190;i++){
    const p=at(start+(end-start)*i/190);
    assert(pass(...p),'blocked '+dist+' '+p);
    const z=height(...p);
    assert(Number.isFinite(z)&& (prev===null||Math.abs(z-prev)<.181),'step '+dist+' '+p+' '+prev+' '+z);
    prev=z; levels.add(+z.toFixed(2));
  }
  return levels;
}
for(const f of porchFrames)for(const offset of [-.249,0,.249]){
  const at=d=>[f.x+f.b*d+f.a*offset,f.y-f.a*d+f.b*offset];
  const levels=sweep(at,f.kind,2.76,.312);
  assert(!pass(...at(.147)),f.kind+' past door');
  assert(levels.has(f.kind[0]==='8'?.55:.93),f.kind+' missing landing');
}
for(const y of [100.69,101.729]){
  const levels=sweep(x=>[x,y],'620',126,118.863);
  assert(levels.has(.94)&&levels.has(.31)&&levels.has(.62),'620 risers');
  assert(!pass(118.608,y));
}
for(const d of [.286,.675,1.123,1.619])assert(!pass(118.55+d,101.164),'620 rail');
const checks=[];
for(const [wall,shops] of baysByWall){
  const [id,i]=wall.split('/').map(Number),r=sites[id][1];
  const [x,y]=r[i],[a,b]=r[(i+1)%r.length];
  const len=Math.hypot(a-x,b-y),ux=(a-x)/len,uy=(b-y)/len;
  for(const q of shops)if(['365','388','398','407'].includes(q.no)){
    const doors=q.cells.filter(c=>c.depth);
    assert.equal(doors.length,q.no==='365'?2:1);
    for(const cell of doors){
      assert.equal(cell.key,q.no==='365'?'d':'D');
      // Approach the real pulls on both independent YSM doors and
      // both leaves of each of the other three paired doors.
      for(let j=0;j<(cell.key==='D'?2:1);j++){
        // On a single leaf the handle is close enough to the jamb
        // that the shoulder touches the return first on a direct approach.
        const side=cell.key==='d'?.117:0;
        const u=leafPull(cell.a,cell.b,cell.key,j)-side;
        const at=d=>[x+u*ux+(d-cell.depth)*uy,y+u*uy-(d-cell.depth)*ux];
        const contact=.163+Math.sqrt(.257**2-side**2);
        assert(pass(...at(contact+.002)),q.no+' stopped before hardware');
        assert(!pass(...at(contact-.002)),q.no+' ignored handle');
        checks.push(q.no);
      }
    }
  }
}
assert.equal(checks.length,8);
console.log('4 townhouses, 2 stair paths at 620, 8 glazed door leaves',checks.join(', '));

// CampusOne west court and the two stepped service wings on the far
// side of the Campus raster. Distinguish a reachable gate from a hole.
for(const y of [-439.6,-440,-441,-442,-443.27]){
  assert(pass(204.81,y),'blocked west court '+y);
  assert(!pass(205.74,y),'west wall '+y);
}
for(const y of [-444,-447,-449,-450,-452,-454]){
  assert(pass(212.76,y),'blocked courtyard '+y);
  assert(!pass(213.52,y),'inset return '+y);
}
for(const p of [[214,-456],[232,-449],[225,-450],[218,-444],[236,-441],[243,-463],[213,-470]])
  assert(!pass(...p),'missing CampusOne footprint '+p);
for(const o of [-.26,0,.26]){
  sweep(x=>[x,-446.65+o],'service lane',164,199.94);
  sweep(y=>[199.94+o,y],'court turn',-446.65,-438.54);
  sweep(x=>[x,-438.54+o],'service gate',199.94,204.99);
  for(let x=168;x<199;x+=.11)assert(Math.abs(height(x,-446.65+o)-.153)<.01);
  sweep(x=>[x,-320.29+o],'486 recess',128.89,126.316);
  assert(!pass(126.121,-320.29+o),'486 door');
}
