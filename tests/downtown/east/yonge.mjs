// Yonge entrance regression after moving the old Queen TTC side glass.
// Simulate horizontal approaches from both directions including the
// outward projection of the opening leaves and the brass handles.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {blocked,grade} from '../../../src/world/campus/downtown/east/plan.js';
import {entryWall,landing} from '../../../src/world/campus/downtown/east/tower-steps.js';
import {linkY} from '../../../src/world/campus/downtown/east/south-plan.js';
const partial='qa/downtown/east/stage/src/world/campus/buildings/yonge-square/';
if(fs.existsSync(partial+'plan.js')){
 const src=fs.readFileSync(partial+'plan.js','utf8');
 for(const [x,y]of [[1574.072,-1308.31],[1574.12,-1310.56],[1574.84,-1360.89],[1575.6,-1403.01],
    [1572.15,-1177],[1570.749,-1191.77],[1570.749,-1211.46],[1573.69,-1290.32]]){
   assert(src.includes('['+x+', '+y+']'),'wall station '+x+','+y);
 }
 const mall=fs.readFileSync(partial+'mall.js','utf8');
 assert(mall.includes('grid(2.71, w - 2.71, 0.035, 3.714, 17.92'));
 assert(!mall.includes('curtain(2.71, w - 2.71, 0.035, 0.08, 17.92'));
}
let shut=0,clear=0,steps=0;
for(let j=0;j<=20240;j++){
 const y=-1310.56+j*.001;
 if(y>-1304.24&&y<-1301.12)continue;
 const x=y<-1307.85||y>-1293.012?1574.12-(y+1310.56)*.43/20.24:1573.847;
 for(const d of [-.037,.019,.104,.162,.239]){
  if(y>-1290.32)continue;
  assert(blocked(x+d,y,.19),'outside shutter '+[x,d,y]);shut++;
 }
}
for(let k=0;k<91;k++){
 const y=linkY+(k-45)*.019;
 for(let x=1567.359;x<1575.463;x+=.038){
   assert(!blocked(x,y,.19),'blocked vestibule '+[x,y]);clear++;
 }
}
for(const y of [-1210.19,-1205.112,-1203.407,-1198.443,-1192.957]){
 for(const dir of [-1,1]){
  let z=dir<0?.19:landing,n=0;
  for(let i=0;i<123;i++){
    const x=entryWall+.139-.0103*(dir<0?i:122-i),g=grade(x,y,z)??.19;
    assert(!blocked(x,y,z));assert(Math.abs(z-g)<.151);
    if(Math.abs(g-z)>.1)n++;
    z=g;steps++;
  }
  assert.equal(n,3);
 }
}
console.log({shut,clear,steps});
