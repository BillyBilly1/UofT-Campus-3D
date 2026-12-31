// Yonge sidewalk, west side. Probe the actual centre-to-facade margin
// along each uninterrupted bank of glass. The two cross-passages have
// independent entrances and are not part of any of these spans.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {yongeBlocked} from '../src/simulation/campus/yonge.js';
const banks=[
 [[1572.15,-1225],[1573.06,-1240.96],[1573.28,-1256.13],[1573.69,-1290.32],[1573.813,-1296.61]],
 [[1574.072,-1308.31],[1574.12,-1310.56],[1574.84,-1360.89],[1575.6,-1403.01]]
];
// The linked district has a recessed parkade between the two stone jambs.
// Check both the bare frontage ring and the installed portal collision.
const portal=new URL('../src/world/campus/downtown/east/tower-steps.js',import.meta.url);
let shuter,solid;
if(fs.existsSync(portal)){
  shuter=await import(portal);
  const {controller}=await import('../tools/roads/footing.js');
  const {blocked}=await import('../src/simulation/campus/scene.js');
  const {sim}=await controller(process.cwd(),p=>fs.readFileSync(p,'utf8'));
  solid=(x,y)=>blocked(x,y,sim.sim.boxes,.19);
}
let checked=0,openings=0;
for(const bank of banks) for (let i=1;i<bank.length;i++){
  const [a,b]=bank[i-1],[c,d]=bank[i];
  const length=Math.hypot(c-a,d-b),nx=(b-d)/length,ny=(c-a)/length;
  for(let t=.04;t<length-.04;t+=.08){
    const x=a+(c-a)*t/length,y=b+(d-b)*t/length;
    if(shuter&&bank===banks[0]&&i===2){
      const u=length-t;
      // The raw plan returns 16 m into the garage. The rounded player
      // footprint also touches a corner just inside its 1.69 m jamb.
      const jamb=Math.hypot(.22,Math.max(0,Math.min(u-1.69,t-1.692)))<.24;
      assert.equal(yongeBlocked(x+.22*nx,y+.22*ny),jamb,'Shuter jamb '+[x,y]);
      assert.equal(solid(x+.22*nx,y+.22*ny),u<2.044||t<2.049,'Shuter reveal '+[x,y]);
      assert(!solid(x+.46*nx,y+.46*ny),'Shuter sidewalk '+[x,y]);
      if(!jamb)openings++;
    }else assert(yongeBlocked(x+.22*nx,y+.22*ny),'Walk crosses Eaton glass at '+[x,y]);
    assert(!yongeBlocked(x+.31*nx,y+.31*ny),'Eaton sidewalk obstructed at '+[x,y]);
    checked++;
  }
}
assert(yongeBlocked(1574.547,-1343.356),'M521 pane');
assert(!yongeBlocked(1575.89,-1343.85),'M521 sidewalk');
if(shuter){
  assert(openings>140,'Missing Shuter driveway');
  for(const [u,reach] of [[3.74,12.205],[7.24,12.205],[8.8,6.063],[11,10.253]]){
    const at=d=>solid(...shuter.parkadePoint(u,d));
    assert(!at(0)&&!at(reach-.15)&&at(reach+.15),'Shuter aisle and barrier '+u);
  }
  assert(solid(1574.547,-1343.356)&&!solid(1575.89,-1343.85),'M521 installed');
}
console.log('Eaton sidewalk',checked,'stations,',openings,'driveway samples');
