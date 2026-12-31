import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {yongeRoad} from '../src/world/campus/streets/yonge/road.js';
import {backStreets} from '../src/world/campus/buildings/yonge-returns/road.js';
import {ponds} from '../src/world/campus/buildings/yonge-returns/pond.js';
import {yongeSurface,yongeBlocked} from '../src/simulation/campus/yonge.js';
prepare('Campus');
beginDistrict();
yongeRoad();
backStreets();
ponds('Devonian');
group('end');
const L=1661.413,R=1773.2,B=-871.49,T=-850.4,d=.061;
const W=Math.ceil((R-L)/d),H=Math.ceil((T-B)/d),size=W*H;
const anchor=new Uint8Array(size),top=new Float32Array(size),legacy=new Uint8Array(size),stone=new Uint8Array(size);
const edge=(p,q,x,y)=>(q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x);
for(let j=0;j<scene.groups.length-1;j++){
  const [name,start]=scene.groups[j];
  const old=/Yonge St \/ (lane network|pavements|curb returns|dividers)/.test(name);
  const square=name.includes('Devonian Square');
  for(let i=start;i<scene.groups[j+1][1];i+=3){
    const a=scene.v.at(i).p;
    if(a.x<L-130||a.x>R+130||a.y<B-130||a.y>T+130||a.z>.4)continue;
    const b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
    const lo=Math.max(0,Math.ceil((Math.min(a.x,b.x,c.x)-L)/d));
    const hi=Math.min(W-1,Math.floor((Math.max(a.x,b.x,c.x)-L)/d));
    const bot=Math.max(0,Math.ceil((Math.min(a.y,b.y,c.y)-B)/d));
    const end=Math.min(H-1,Math.floor((Math.max(a.y,b.y,c.y)-B)/d));
    const area=edge(a,b,c.x,c.y);
    if(hi<lo||end<bot||area<1e-8||Math.max(b.z,c.z)>.4)continue;
    for(let v=bot;v<=end;v++)for(let u=lo;u<=hi;u++){
      const x=L+d*u,y=B+d*v;
      const p=edge(b,c,x,y),q=edge(c,a,x,y),r=edge(a,b,x,y);
      if(p<0||q<0||r<0)continue;
      const k=u+v*W;
      const z=(a.z*p+b.z*q+c.z*r)/area;
      // The raised Sheffield stand feet at Bond must have both a
      // solid collider and an intact plaza floor under the pedestal.
      if(square&&Math.abs(z-.368)<1e-6&&Math.abs(x-1767.8)<.46){
        anchor[k]=1;
        continue;
      }
      if(z>top[k])top[k]=z;
      if(old)legacy[k]=1;
      if(square&&z<=.31201)stone[k]=1;
    }
  }
}
// Verify the mesh after Float32 packing, separately from the runtime
// floor calculation. Narrow inlaid granite bands stand 22 mm proud.
let anchors=0,probes=0,overlap=0,bad=0,maxDelta=0;
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const x=L+d*i,y=B+d*j,k=i+j*W;
  const ramp=x>=1669.4&&x<1673.85&&y> -870.42&&y< -850.62;
  const aisle=x<1669.4&&y> -870.42&&y< -856.635;
  const plaza=x>=1673.85&&x<1772.9&&y> -867.85&&y< -855.65;
  if(!(ramp||aisle||plaza))continue;
  if(anchor[k]){
    anchors++;
    assert.ok(yongeBlocked(x,y)&&stone[k],'unprotected stand '+[x,y]);
  }
  if(legacy[k]&&stone[k])overlap++;
  const delta=Math.abs(yongeSurface(x,y)-top[k]);
  if(delta>.0221)bad++;
  maxDelta=Math.max(maxDelta,delta);probes++;
}
console.log('Gould and Devonian', {probes,overlap,bad,maxDelta,anchors});
assert.ok(probes>340000);
assert.ok(anchors>80);
assert.equal(overlap,0);
assert.equal(bad,0);
for(const y of [-867.5,-864,-861])for(const s of [1,-1]){
  let last;
  for(let k=0;k<1500;k++){
    const x=s>0?1661.3+k*.011:1677.789-k*.011;
    const z=yongeSurface(x,y);
    if(last!=null)assert.ok(Math.abs(z-last)<.0003,'step '+[x,y,z,last]);
    last=z;
  }
}
const posts=scene.obstacles.filter(b=>b.right-b.left>.229&&b.right-b.left<.25&&b.left>1639&&b.left<1772&&b.top> -868.5&&b.top< -852);
for(const [x,y] of [[1642.4934,-856.1564],[1665.9058,-855.8031],[1695.3527,-865.422],[1698.3203,-855.5594],[1719.0531,-855.487],[1739.8497,-855.1531],[1764.2191,-854.9978]])
  assert.equal(posts.filter(b=>x>b.left&&x<b.right&&y>b.bottom&&y<b.top).length,1);
assert.equal(posts.length,7);
for(const p of [[1690,-866.5],[1720.13,-866.7],[1726.1937,-865.4419],[1743.9719,-864.8888],[1761.7344,-864.9761],[1710,-884]])
  assert.ok(yongeBlocked(...p),'fixture '+p);
for(const y of [-864,-861])for(let i=0;i<=1100;i++){
  const x=1660+.1*i;
  if(y===-864&&x>1682)continue;
  assert.ok(!yongeBlocked(x,y),'blocked '+[x,y]);
  assert.ok(!posts.some(b=>x>b.left-.24&&x<b.right+.24&&y>b.bottom-.24&&y<b.top+.24));
}
