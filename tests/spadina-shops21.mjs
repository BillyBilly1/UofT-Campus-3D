import {east,north} from '../src/simulation/spadina-origin.js';
// Check actual mesh vertices against the corresponding surveyed opening.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {baldwin} from '../src/world/campus/spadina-link/baldwin-row.js';
import {eastFront} from '../src/world/campus/spadina-link/kensington-east.js';
import {kensington,westHome} from '../src/world/campus/spadina-link/kensington-west.js';
import {storefront} from '../src/world/campus/spadina-link/retail.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
import {westShops} from '../src/world/chinatown/spadina-south/market-row-west.js';
import {eastShops} from '../src/world/chinatown/spadina-south/market-row-shops.js';
import {scene} from '../src/engine/geometry/context.js';
import {showroom} from '../src/world/campus/spadina-link/kensington-counters.js';
import {counters,entries} from '../src/world/campus/spadina-link/market-limits.js';
import {lowerKensington} from '../src/world/campus/spadina-link/kensington-south.js';
import {lowerEntry} from '../src/world/campus/spadina-link/coffee-step.js';
import {coffee,cellar,porch36} from '../src/simulation/kensington-well.js';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
import {eastBays} from '../src/world/campus/spadina-link/kensington-east-plan.js';
import {augustaDisplay,augustaReturn} from '../src/world/chinatown/spadina-south/augusta-cases.js';
import {rhythmDisplay} from '../src/world/chinatown/spadina-south/rhythm-display.js';
import {baysByWall} from '../src/world/campus/spadina-link/plan.js';
import {tenant} from '../src/world/campus/spadina-link/tenancies.js';
import {rowLots,rowDoors,mezcalNorth} from '../src/world/chinatown/spadina-south/market-row-site.js';

function span(edge,i){
  const [x,y]=edge[i], [u,v]=edge[(i+1)%edge.length];
  return Math.hypot(x-u,y-v);
}
const issues=[], samples=new Map();
const point=({p,rgb})=>[p.x,p.y,p.z,rgb].join(',');
function integrate(name,draw,labels,targets=[]){
  const start=scene.v.length;
  draw();
  const sign=new Set(), found=new Set();
  for(let i=start;i<scene.v.length;i++){
    const vertex=scene.v.at(i);
    sign.add(point(vertex));
    for(const [label,x,y,z] of targets)
      if(Math.abs(vertex.p.x-x)<.001 && Math.abs(vertex.p.y-y)<.001 && Math.abs(vertex.p.z-z)<.001)found.add(label);
  }
  for(const label of labels)for(const p of samples.get(label))assert(sign.has(p),name+' lost '+label+' fixture at '+p);
  for(const [label] of targets)assert(found.has(label),name+' lost '+label);
  console.log('In place',name,(scene.v.length-start)/3,'triangles');
}
for(const page of ['Campus/materials.txt','Campus/pbr/layers.tsv'])supply(page,readFileSync('assets/'+page));
beginDistrict();
function check(label,draw,lo,hi,extra){
  const start=scene.v.length;
  draw();
  const end=scene.v.length, colours=new Set();
  const min=[1e4,1e4,1e4], max=min.map(v=>-v);
  let flat=0, inverted=0;
  for(let i=start;i<end;i+=3){
    const a=scene.v.at(i),b=scene.v.at(i+1),c=scene.v.at(i+2);
    const n=b.p.sub(a.p).cross(c.p.sub(a.p));
    if(!(n.len()>1e-9))flat++;
    if(n.x*a.n.x+n.y*a.n.y+n.z*a.n.z<0)inverted++;
    for(const vertex of [a,b,c]){
      const {x,y,z}=vertex.p;
      colours.add(vertex.rgb);
      for(const [k,q] of [x,y,z].entries()){min[k]=Math.min(min[k],q);max[k]=Math.max(max[k],q)}
      if(extra)extra(vertex.p);
    }
  }
  if(flat||inverted||end===start||colours.size<5||!min.every((m,k)=>m>=lo[k]-.001&&max[k]<=hi[k]+.001))
    issues.push({label,flat,inverted,min,max,lo,hi,colours:colours.size});
  const points=new Set();
  for(let i=start;i<end;i+=7)points.add(point(scene.v.at(i)));
  samples.set(label,points);
  console.log(label,(end-start)/3,'triangles,',colours.size,'colours');
}
const q=baysByWall.get('140462/0').find(q=>q.no==='458');
const door=q.cells.find(c=>c.depth>0);
check('458 Spadina',()=>assert(tenant(q,3.007,3.658)),[q.start,.087,.162],[q.end,3.658,3.007],
  ({x,y})=>assert(x<=door.a||x>=door.b||y>door.depth+.2,'458 vestibule'));
for(const [id,i,no,idx,kind,z,t] of [
  [140105,17,'170',0,'chef',.446,2.841],[140105,17,'170',1,'chef',.446,2.841],
  [140606,5,'48',0,'naturals',.489,2.698],
  [140606,5,'52',1,'care',.489,2.698],[140609,4,'54',0,'corner',.351,2.831],
  [140620,4,'49',0,'usato',.24,2.937],[140625,0,'55',0,'lostGen',.194,2.601],
]){
  const data=kind==='usato'||kind==='lostGen'?eastBays(id,i,span(sites[id][1],i)):counters(id,i,span(marketLots[id][1],i));
  const e=data.find(e=>e.no===no),l=(idx?e.b:e.l)+.173,r=(idx?e.r:e.a)-.173;
  check(no+' '+kind+' '+idx,()=>showroom(kind,l,r,z,t),[l,.081,z],[r,2.68,t]);
}
const edge=rowLots.find(r=>r[0]===140113)[2];
for(const [no,l,r] of [['143',1.743,span(edge,19)],['145',5.432,span(edge,17)-1.824],['147',1.743,5.432]]){
  check(no+' Augusta',()=>augustaDisplay(no,l,r),[l+.118,.104,.482],[r-.118,1.844,2.811]);
}
// Door chambers and displays are distinct spaces. Neither the support
// below the display sill nor the light over the inner door may cross
// the side wall. Keep a clear passage of 0.944/0.967 m respectively.
for(const [no,sign,lamp] of [['143',1,-.118],['147',-1,.111]]){
  const {u,w,z,d}=rowDoors[no];
  const wall=u+sign*w/2,inside=wall-sign*.172;
  const left=Math.min(wall,inside),right=Math.max(wall,inside);
  const inBay=(x,y,h)=>x>=left-1e-6&&x<=right+1e-6&&y>=d+.315-1e-6&&y<=d+1.269+1e-6&&
    h>=z+.007-1e-6&&h<=z+1.884+1e-6;
  const onLintel=(x,y,h)=>Math.abs(x-u-lamp)<=.197001&&y>=d+1.389-1e-6&&y<=d+1.467+1e-6&&
    h>=z+1.996-1e-6&&h<=z+2.058+1e-6;
  assert(w-.172>=(no==='143'?.944:.967)-1e-9);
  const feet=new Set();
  let mounts=0,lights=0,stock=0;
  check(no+' vestibule',()=>augustaReturn(no),[u-w/2,d+.315,z+.007],[u+w/2,d+1.467,z+2.058],
    ({x,y,z:h})=>{
      if(inBay(x,y,h)){
        if(Math.abs(h-z-.007)<1e-6)feet.add([x,y].join(','));
        if(h>z+.8&&h<z+.944)stock++;
      }else{
        assert(onLintel(x,y,h),no+' fitting enters the passage or the inner door '+[x,y,h]);
        if(Math.abs(y-d-1.467)<1e-6)mounts++;
        if(Math.abs(h-z-1.996)<1e-6)lights++;
      }
    });
  assert.equal(feet.size,8);
  assert(mounts&&lights&&stock);
  // Negative controls at a misplaced side, outside the shell and with a
  // recessed fitting penetrating the inner header by one millimetre.
  for(const x of [wall+sign*.001,inside-sign*.001,u-sign*w/2])assert(!inBay(x,d+.76,z+.529));
  assert(!onLintel(u+lamp,d+1.468,z+2.037));
}
// OAR 30050654 is 11.79 m inside 578. Use it to identify parcel
// 5460370, then verify both door spans against its street-side bounds.
// CHI 578 Dundas Feb 2025 layers 1–2 show access right of the display,
// a separate black door to the left, and a shop window left of 576.
for(const [no,l,r,d,w]of [['578',3.746,5.297,.637,1.222],['576',6.597,8.114,.423,1.174]]){
  const e=rowDoors[no];
  assert.equal(e.id,140142);assert.equal(e.k,3);assert.equal(e.w,w);assert.equal(e.d,d);
  assert(e.u-w/2>l&&e.u+w/2<r,no+' case/door conflict');
  assert(e.u-w/2>.01&&e.u+w/2<8.068,no+' outside shared parcel at 2m');
}
// Keep the adjacent doors fixed. OGL Toronto 2025 ortho shows the
// 2A arch aligned with the gap between the patio tables at u≈5.2 m.
for(const [no,u]of [['574',13.994],['580',4.586],['562',10.702],['562A',6.328],['564',4.712]])assert.equal(rowDoors[no].u,u);
assert.equal(rowDoors['2A'].k,3);
{
  const {x,y,c,s,d,w}=mezcalNorth;
  // Municipal OAR 14209316 in Campus. Do not interpret the 3.94 m
  // normal offset as the depth of a recess.
  const dx=-17.9722-(east+x+s*d),dy=-933.1015-(north+y-c*d);
  assert(Math.abs(dx*c+dy*s)<.001);
  assert(Math.abs(dx*s-dy*c+3.943)<.003);
  assert.equal(d,.281);assert.equal(w,1.226);
}
assert(Math.abs(rowDoors['2A'].u-5.2)<.28);
check('578 Dundas',rhythmDisplay,[1.298,.104,.584],[3.628,2.837,2.969]);
assert.deepEqual(issues,[]);
// Confirm that these fittings are emitted in the right production wall,
// even if the display helpers still work in isolation after a refactor.
integrate('458 Spadina',()=>storefront(140462,q,sites[140462][0]),['458 Spadina']);
for (const [id,i,no,labels] of [[140105,17,'170',['170 chef 0','170 chef 1']],
  [140606,5,'48',['48 naturals 0']],
  [140606,5,'52',['52 care 1']],[140609,4,'54',['54 corner 0']]]){
  const [h,ring]=marketLots[id],e=counters(id,i,span(ring,i)).find(e=>e.no===no);
  integrate(no,()=>(id===140105?baldwin:kensington)(e,h),labels);
}
for(const [id,i,label] of [[140620,4,'49 usato 0'],[140625,0,'55 lostGen 0']]){
  const [h,ring]=sites[id];
  integrate(label,()=>eastFront(id,i,span(ring,i),h),[label]);
}
for(const [id,i,labels,targets] of [
  [140113,17,['145 Augusta','147 Augusta','147 vestibule']],[140113,19,['143 Augusta','143 vestibule']],
  [140157,3,[],[['2A lintel',3.973,-.178,2.986]]],
  [140157,4,[],[['2A north door',1.672577,.281,.158]]],
  [140142,1,[],[['580 cart',1.65,1.122,.463],['580 dryer',3.379,1.532,2.061]]],
  [140142,3,['578 Dundas'],[['576 till',9.569,1.063,1.138],['576 case',8.281,1.842,1.182],
    ['578 black entrance',.164,.145,.155],['578 upper glass',.166,.168,2.357],
    ['578 display',1.298,.104,.584],['578 planter',2.486,-.441,.142],['576 city',5.473,.367,.56]]],
]){
  const [,h,ring]=rowLots.find(row=>row[0]===id);
  integrate(id+'/'+i,()=>(id===140113?westShops:eastShops)(id,i,span(ring,i),h),labels,targets);
}
assert.equal(scene.obstacles.length,0);

// Check from inside both sunken entrances. A perfectly flat wrong-way wall
// still has non-zero area, but disappears when viewed from the flight.
function well(name,draw,{l,r,nose,depth,run,rise,count},end){
  const start=scene.v.length;
  draw();
  // Each descent exposes its vertical riser towards the lower landing.
  // Check both triangles and their area from the true viewer side.
  for(let k=0;k<count;k++){
    const y=nose+k*run,z=.137-rise*(k+1);
    let area=0;
    for(let i=start;i<scene.v.length;i+=3){
      const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
      if([a,b,c].some(p=>Math.abs(p.y-y)>1e-5||p.z<z-1e-5||p.z>z+rise+1e-5||
          p.x<l-1e-5||p.x>r+1e-5))continue;
      area+=b.sub(a).cross(c.sub(a)).y*.5;
    }
    assert(Math.abs(area-(r-l)*rise)<1e-5,name+' wrong facing at riser '+(k+1)+' area '+area);
  }
  let probes=0;
  for(const [x,dir] of [[l,1],[r,-1]]){
    const covers=[];
    for(let i=start;i<scene.v.length;i+=3){
      const [p,q,t]=[0,1,2].map(j=>scene.v.at(i+j).p);
      if([p,q,t].some(v=>Math.abs(v.x-x)>.0001))continue;
      const a=q.sub(p),b=t.sub(p),area=a.y*b.z-a.z*b.y;
      if(area*dir<=1e-8)continue;
      covers.push((y,z)=>{
        const u=((y-p.y)*b.z-(z-p.z)*b.y)/area;
        const v=((z-p.z)*a.y-(y-p.y)*a.z)/area;
        return u>=-1e-7 && v>=-1e-7 && u+v<=1.0000001;
      });
    }
    const length=depth+end-nose,n=Math.ceil(length/.01);
    for(let i=0;i<=n;i++){
      const y=nose+.0002+(length-.0004)*i/n;
      const floor=.137-rise*Math.min(count,1+Math.floor((y-nose)/run));
      for(let z=floor+.006;z<.137;z+=.021){
        assert(covers.some(hit=>hit(y,z)),name+' missing inward wall at '+[x,y,z]);
        probes++;
      }
    }
  }
  console.log(name,probes,'inward wall probes');
}
const [height,lot]=marketLots[140260];
const entry=counters(140260,8,span(lot,8)).find(q=>q.no==='22');
well('20–22 Kensington',()=>lowerKensington(140260,{...entry,stairs:entries[140260][22]},height),cellar,.015);
well('44 Kensington',lowerEntry,coffee,.09);

const [rowHeight,rowLot]=marketLots[140599];
const porch=counters(140599,25,span(rowLot,25)).find(q=>q.no==='36');
well('36 Kensington',()=>westHome({...porch,stairs:entries[140599][36]},rowHeight),porch36,.012);
