// Verify every reconstructed window in the local coordinates of its lot.
// Any vertex beyond a fixed reveal, into the door, or behind the far wall
// indicates that a neighbouring display is being occupied.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
import {counters} from '../src/world/campus/spadina-link/market-limits.js';
import {lost,lolaRoom,butterflyStock} from '../src/world/campus/spadina-link/kensington-vintage.js';
import {tacos} from '../src/world/campus/spadina-link/kensington-food.js';
import {shopApron} from '../src/world/campus/spadina-link/kensington-aprons.js';
import {augustaCase} from '../src/world/chinatown/spadina-south/augusta-cases.js';
import {rowDoors,rowLotsById} from '../src/world/chinatown/spadina-south/market-row-site.js';
import {modelNames} from '../src/ui/model-names.js';
scene.currentCity={lights:[]};
const [zh,en]=modelNames('皇后西街东段 · 地表衔接');
assert.match(zh,/皇后西街/);
assert.match(en,/Queen Street West/);
const seen=new Set();
function windowCheck(key,create,belongs) {
  const start=scene.v.length;
  create();
  const end=scene.v.length;
  assert.ok(end>start);
  let minZ=100,high=0;
  for(let i=start;i<end;i+=3) {
    const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
    assert.ok(b.sub(a).cross(c.sub(a)).len()>1e-10,'zero area: '+key);
    for(const {x,y,z}of [a,b,c]){
      assert.ok(belongs(x,y,z),key+' off bay '+[x,y,z]);
      minZ=Math.min(minZ,z);
      high=Math.max(high,z);
    }
  }
  assert.ok(high-minZ>1.3);
  console.log({key,triangles:(end-start)/3,low:minZ,high});
  seen.add(key);
}
const cases=[
  ['38',140219,4,lost,.59,2.776],
  ['40',140219,5,lolaRoom,.742,2.787],
  ['42',140285,1,butterflyStock,.441,2.852],
  ['72',140602,12,tacos,.465,2.827],
  ['80',140602,16,shopApron,.596,2.827],
];
for(const [no,id,i,draw,sill,lintel]of cases) {
  const ring=marketLots[id][1], [x,y]=ring[i], [u,v]=ring[i+1];
  const e=counters(id,i,Math.hypot(x-u,y-v)).find(p=>p.no===no);
  for(const [suffix,p,q]of [['L',e.l,e.a],['R',e.b,e.r]]) {
    const s=Math.min(.173,(q-p)*.31);
    const l=p+s,r=q-s;
    if(r-l<.343||no==='40'&&suffix==='R')continue;
    windowCheck(no+suffix,()=>no==='80'?draw(e):draw(l,r,sill),
      (a,d,z)=>a>=l&&a<=r&&d>.081&&d<=(no==='80'?1.256:2.68)&&z>=Math.fround(sill)&&z<=Math.fround(lintel));
  }
}
for(const no of ['143','147']) {
  const {id,k,u,w,z,d}=rowDoors[no],ring=rowLotsById.get(id)[2];
  const [x,y]=ring[k],[a,b]=ring[k+1],q=no==='147'?5.432:Math.hypot(x-a,y-b);
  windowCheck(no,()=>augustaCase(no,1.743,q),(p,j,h)=>p>1.743 ?
    p<q&&j>.083&&j<1.844&&h>=Math.fround(.482)&&h<=2.811 :
    p>=Math.fround(u-w*.5)&&p<=Math.fround(u+w*.5)&&j>d+.1&&j<d+1.645&&h>=z+.007&&h<2.583);
}
assert.equal(seen.size,9);
