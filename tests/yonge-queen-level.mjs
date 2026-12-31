import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {yongeRoad} from '../src/world/campus/streets/yonge/road.js';
import {victoria} from '../src/world/campus/buildings/yonge-square/victoria.js';
import {backStreets} from '../src/world/campus/buildings/yonge-returns/road.js';
import {yongeSurface,yongeBlocked} from '../src/simulation/campus/yonge.js';
prepare('Campus');
beginDistrict();
yongeRoad();
victoria();
backStreets();
group('end');
const L=1674.063,R=1703.21,B=-1452.5,T=-1433.31,d=.041;
const W=Math.ceil((R-L)/d),H=Math.ceil((T-B)/d),size=W*H;
const top=new Float32Array(size),owner=new Uint32Array(size);
const edge=(p,q,x,y)=>(q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x);
for(let j=0;j<scene.groups.length-1;j++){
  const [name,start]=scene.groups[j];
  for(let i=start;i<scene.groups[j+1][1];i+=3){
    const a=scene.v.at(i).p;
    if(a.z>.461)continue;
    const b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
    const lo=Math.max(0,Math.ceil((Math.min(a.x,b.x,c.x)-L)/d));
    const hi=Math.min(W-1,Math.floor((Math.max(a.x,b.x,c.x)-L)/d));
    const bot=Math.max(0,Math.ceil((Math.min(a.y,b.y,c.y)-B)/d));
    const end=Math.min(H-1,Math.floor((Math.max(a.y,b.y,c.y)-B)/d));
    const area=edge(a,b,c.x,c.y);
    if(hi<lo||end<bot||area<1e-8||Math.max(b.z,c.z)>.461)continue;
    for(let v=bot;v<=end;v++)for(let u=lo;u<=hi;u++){
      const x=L+d*u,y=B+d*v;
      const p=edge(b,c,x,y),q=edge(c,a,x,y),r=edge(a,b,x,y);
      if(p<0||q<0||r<0)continue;
      const k=u+v*W;
      const z=(a.z*p+b.z*q+c.z*r)/area;
      if(z>top[k]){top[k]=z;owner[k]=j}
    }
  }
}
const groups=new Map();
let count=0,wrong=0,max=0;
for(let k=0;k<size;k++){
  const x=L+(k%W)*d,y=B+Math.floor(k/W)*d;
  if(!top[k]||Math.abs(y+1442.97)<4.96||yongeBlocked(x,y)) continue;
  const floor=yongeSurface(x,y);
  const gap=Math.abs(floor-top[k]);
  count++;
  max=Math.max(max,gap);
  // The old concrete underlay is 10 mm below the walking datum,
  // and up to 19 mm below the adjoining Victoria asphalt.
  if(gap<.0051||(.1799<top[k]&&top[k]<.1801&&gap<.0191))continue;
  wrong++;
  const key=scene.groups[owner[k]][0]+' '+(x<=1691.05?'W':'E')+(y> -1443?'N':'S')+' '+Math.round(gap*100);
  if(!groups.has(key))groups.set(key,[0,x,y,top[k],floor]);
  groups.get(key)[0]++;
}
console.log({count,wrong,max});
for(const [name,vals] of [...groups].sort((a,b)=>b[1][0]-a[1][0]).slice(0,50))console.log(name,...vals);
assert.ok(count>28000);
assert.equal(wrong,0);
// Sample the two grade-bearing finishes of all four complete extensions.
// The downtown variant owns the west side, leaving only Queen East.
let stations=0, exposed=0, gapMax=0;
const regions=new Map();
for(let j=0;j<scene.groups.length-1;j++){
  const [name,start]=scene.groups[j];
  if(!name.startsWith('Yonge St / intersections '))continue;
  let hits=0;
  for(let i=start;i<scene.groups[j+1][1];i+=3){
    const {rgb,p:a}=scene.v.at(i);
    if(rgb!==0x464649&&rgb!==0x98928a)continue;
    const b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
    const x=(a.x+b.x+c.x)/3,y=(a.y+b.y+c.y)/3,z=(a.z+b.z+c.z)/3;
    if(x<1440||x>1733)continue;
    ++hits;
    ++stations;
    const h=yongeSurface(x,y),gap=Math.abs(z-h);
    gapMax=Math.max(gapMax,gap);
    if(gap>.001){
      if(exposed++<8)console.log(name,x,y,z,h);
    }
  }
  regions.set(name,hits);
}
console.log({regions,stations,exposed,gapMax});
assert.ok(stations>=100);
assert.equal(exposed,0);
