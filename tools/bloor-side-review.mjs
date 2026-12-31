// Offline review of side returns from Bloor. Reads already emitted packets;
// does not instantiate a renderer, regenerate buildings or modify a ledger.
// node tools/bloor-side-review.mjs [--write] [--release=26] [--step=2]
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { readPacket } from './read-packet.js';
import { load } from '../tests/access-audit.mjs';
import { frontage } from '../src/world/campus/buildings/bloor/cross-front.js';
import { backs } from '../src/world/campus/buildings/bloor/backs.js';
import { beyond } from '../src/world/campus/buildings/bloor/deeper.js';
import { axisAt, curbAt } from '../src/simulation/campus/bloor-road.js';

const arg=(name,defaultValue)=>process.argv.find(x=>x.startsWith('--'+name+'='))?.split('=')[1]??defaultValue;
const step=+arg('step',2),limit=+arg('range',120),release=arg('release','26');
assert(step>=1&&step<=6&&limit>=70&&limit<=180&&/^\d+$/.test(release));
const read=f=>readFileSync(f,'utf8');
const file='docs/bloor-side-visibility.csv',base='qa/bloor/detail/release'+release;
const west=-595.70,east=1655.91,top=10.8,deg=180/Math.PI;
const rows=read('docs/bloor-side-work.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
const rings=new Map([...backs,...beyond].map(([id,h,p])=>[id,{h,p}]));
const {meta,pass,height}=load('Campus');
const world=new Map(JSON.parse(read('docs/world.json')).filter(r=>r.name.startsWith('Bloor / side street return ')).map(r=>[+r.name.split(' ').at(-1),r]));
assert.equal(rows.length,world.size,'Reconcile the side ledger against the active build first');
const fixed=(n,k=2)=>Number(n.toFixed(k));
const oblique=(x,y)=>Math.abs(x)/Math.hypot(x,y)>=Math.cos(42/deg);
const mounts=[];
for(const side of [-1,1])for(let x=west;x<=east;x+=step){
  const curb=curbAt(x),mid=axisAt(x);
  for(const shift of [0,.31,-.31,.63,-.63,.97,-.97,1.28,-1.28,1.59,-1.59]){
    const y=mid+side*(curb+1.95+shift);
    if(!pass(x,y))continue;
    const z=height(x,y,.18)+1.655;
    assert(Number.isFinite(z)&&z>1.28&&z<2.49,'walk surface '+[x,y,z]);
    mounts.push({x,y,z,side});
    break;
  }
}

// Captured frames are scored separately; only actual pose coordinates
// are used. No substitution of a view from mid-block for the pavement.
const pictures=[];
function addFrame(name,pose,route){
  const [x,y,z,yaw,pitch]=pose;
  if(z<1.31||z>2.31||Math.abs(pitch)>28)return;
  const a=yaw/deg,b=pitch/deg;
  pictures.push({x,y,z,route,name,sin:Math.sin(a),cos:Math.cos(a),up:Math.sin(b),forward:Math.cos(b)});
}
for(const suffix of ['', '-returns','-transect','-frames','-close']){
  const folder=base+suffix;
  if(!existsSync(folder+'/views.json'))continue;
  for(const f of JSON.parse(read(folder+'/views.json'))){
    if(f.period||f.rain||!f.pose||!existsSync(folder+'/'+f.key+'.jpg'))continue;
    const [x,y]=f.pose;
    const delta=Math.abs(y-axisAt(x));
    if(delta>14&&!f.key.startsWith('side-')&&suffix!=='-close')continue;
    addFrame(folder+'/'+f.key+'.jpg',f.pose,delta<14?'street':'side');
  }
}
for(const f of JSON.parse(read(base+'-foot/journey.json'))){
  const path=base+'-foot/'+f.key+'.jpg';
  if(existsSync(path))addFrame(path,[f.x,f.y,f.z+1.655,f.id==='foot-north'?155:-25,3],'foot');
}

// Mirrored families from cross-front.js. Match the edge that faces the
// observer, not necessarily the wall selected as the nominal entrance.
// Read the ID tables as plain text: no execution of edited source strings.
const source=read('src/world/campus/buildings/bloor/cross-front.js');
function ids(name){
  const start='const '+name+'=new Set([';
  assert(source.includes(start),'Check '+name+' syntax in cross-front.js');
  return new Set(source.split(start)[1].split(']);')[0].split(',').map(n=>+n));
}
const homes=new Map([...source.split('const homes={')[1].split('};')[0].matchAll(/'?(-?\d+)'?\s*:\s*'([^']+)'/g)].map(r=>[+r[1],r[2]]));
const paired=ids('paired'),separate=ids('separate'),works=ids('works'),towers=ids('towerIds');
function pattern(id,w,h,east){
  if(homes.has(id))return homes.get(id);
  if(paired.has(id))return w>10?(east?'EbbE/saad gables to':'bEEb/ddda hip rk'):east?'Et/da hip bw':'bD/as offset cb';
  if(separate.has(id))return h<7?(east?'Es/ds shed hw':'aD/as shed tb'):w<6.7?(east?'Eb/ad gable cp':'dD/ss offset bn'):east?'Da/da hip rk':'bE/da gable tw';
  return '';
}
function family(o,i){
  if(!o.pending)return '已有局部图证';
  const {id,h,plan}=o,{primary,cy,end}=plan;
  const {len:w,side,setback}=plan.data[i];
  const front=i===primary.i,exposed=side>.68&&setback<17.1||front;
  const home=pattern(id,primary.len,h,plan.east);
  if(towers.has(id)||h>20.4){
    const kind=[170034,177384,177388].includes(id)?'玻璃':[-62003223,359925,358053,357481].includes(id)?'砖柱':'石带';
    const lobby=exposed&&w>5.38?'门厅':'后勤';
    return w<1.46?'窄墙':'公寓·'+kind+'·'+lobby;
  }
  if(front&&home&&w>3.26)return '住宅·'+home.split(' ').slice(0,2).join(' ');
  if(end&&side>.806&&w>3.61&&h>4.99)return '端铺·橱窗架';
  const service=works.has(id)||!home;
  const opens=exposed||side<-.73&&w>3.7||Math.abs(side)<.47&&w>8.57&&(service||Math.abs(cy-630)<62);
  if(!opens||w<2.17)return w>4.7?'盲墙·竖管':'盲墙·窄段';
  const n=Math.max(1,Math.round((h-.55)/3.42));
  const count=Math.min(13,Math.max(1,Math.floor(w/(service?4.88:3.71))));
  return (service?'后勤·卷门':'住宅·侧窗')+'·'+n+'层'+count+'格';
}
function building(row){
  const id=+row[0],{h,p}=rings.get(id),g=world.get(id),plan=frontage(p);
  assert(g&&row[8]===g.id&&row[7]==p.length&&row[3]==h,'Stale or missing '+id);
  assert(Math.abs(plan.primary.len-row[6])<.006&&Math.abs(plan.cx-row[4])<.006);
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
  const left=Math.min(...xs),right=Math.max(...xs),low=Math.min(...ys),high=Math.max(...ys);
  const outer=right<west?'西端外':left>east?'东端外':'段内';
  const o={id,p,h,plan,left,right,low,high,outer,street:row[2],pending:row.at(-1).includes('按轮廓重建'),g};
  o.near=Infinity;
  o.targets=[];
  // Sample the lower storeys in equal-area patches. Keep the full ring for
  // range reporting even when the nearest corner isn't visible.
  const n=Math.ceil((Math.min(h,top)-.6)/2.46),dz=(Math.min(h,top)-.6)/n;
  for(const {i,len} of plan.data){
    const [x,y]=p[i],[a,b]=p[(i+1)%p.length];
    const m=Math.max(1,Math.ceil(len/1.31)),nx=(b-y)/len,ny=(x-a)/len;
    for(let j=0;j<=m;j++){
      const u=x+(a-x)*j/m,v=y+(b-y)*j/m;
      o.near=Math.min(o.near,Math.abs(v-axisAt(u)));
      if(j===m||len<.36||n<1)continue;
      for(let k=0;k<n;k++)o.targets.push({
        x:u+(a-x)/(2*m),y:v+(b-y)/(2*m),z:.6+dz*(k+.5),area:len/m*dz,nx,ny,i
      });
    }
  }
  return o;
}
const lots=rows.map(building);
assert.equal(new Set(lots.map(o=>o.id)).size,rows.length);
console.log(lots.length+' rings, '+mounts.length+' pavement probes, '+pictures.length+' source views');

// Occlusion against emitted static, opaque triangles. Index sizeable
// faces in 2×2×3 m bins; store the two dual edge vectors once for all
// the rays. The same AABB can be visited more than once, no state is
// shared across rays. This is a visibility screen, not a colour render.
const bins=new Map(),pages=[];
const key=(x,y,z)=>x*16384+y*16+z;
let facets=0,rawFaces=0;
const minArea=+arg('area',.055);
assert(minArea>=.025&&minArea<=.5);
const threshold=(2*minArea)**2;
function triangle(p,i,j,k){
  const x=p[i],y=p[i+1],z=p[i+2],a=p[j],b=p[j+1],c=p[j+2],u=p[k],v=p[k+1],w=p[k+2];
  const min=Math.min(z,c,w),max=Math.max(z,c,w);
  if(min>top||max<.6)return;
  const ax=a-x,ay=b-y,az=c-z,bx=u-x,by=v-y,bz=w-z;
  const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
  const den=nx*nx+ny*ny+nz*nz;
  if(den<threshold)return;
  const x0=Math.floor(Math.min(x,a,u)/2),x1=Math.floor(Math.max(x,a,u)/2);
  const y0=Math.floor(Math.min(y,b,v)/2),y1=Math.floor(Math.max(y,b,v)/2);
  const z0=Math.max(0,Math.floor(min/3)),z1=Math.min(3,Math.floor(max/3));
  if(y1<188||y0>410||x1< -408||x0>946)return;
  const slot=(facets&65535)*12;
  if(!slot)pages.push(new Float32Array(12*65536));
  const t=pages.at(-1);
  t[slot]=x;t[slot+1]=y;t[slot+2]=z;
  t[slot+3]=nx;t[slot+4]=ny;t[slot+5]=nz;
  t[slot+6]=(by*nz-bz*ny)/den;t[slot+7]=(bz*nx-bx*nz)/den;t[slot+8]=(bx*ny-by*nx)/den;
  t[slot+9]=(ny*az-nz*ay)/den;t[slot+10]=(nz*ax-nx*az)/den;t[slot+11]=(nx*ay-ny*ax)/den;
  for(let X=x0;X<=x1;X++)for(let Y=y0;Y<=y1;Y++)for(let Z=z0;Z<=z1;Z++){
    const id=key(X,Y,Z),b=bins.get(id);
    if(b)b.push(facets);else bins.set(id,[facets]);
  }
  facets++;
}
function packets(name){
  const raw=readFileSync('data/Campus/'+name+'.js','ascii').split('"')[1];
  const b=readPacket(Buffer.from(raw,'base64'));
  let off=4;
  for(let n=b.readUInt32LE();n;n--){
    const [joint,glass,nv,nt]=new Int32Array(b.buffer,b.byteOffset+off,4);
    off+=16;
    const stride=joint===meta.firstWalker?28:24,base=b.byteOffset+off;
    off+=nv*stride+nt*4;
    if(joint||glass)continue;
    const p=new Float32Array(b.buffer,base,3*nv),idx=new Uint32Array(b.buffer,base+stride*nv,nt);
    rawFaces+=nt/3;
    for(let q=0;q<nt;q+=3)triangle(p,3*idx[q],3*idx[q+1],3*idx[q+2]);
  }
  assert.equal(off,b.length,name);
}
function blocked(x,y,z,dx,dy,dz,end){
  let i=Math.floor(x/2),j=Math.floor(y/2),k=Math.floor(z/3);
  const a=dx<0?-1:1,b=dy<0?-1:1,c=dz<0?-1:1;
  const stepX=Math.abs(2/dx),stepY=Math.abs(2/dy),stepZ=Math.abs(3/dz);
  let tx=dx===0?Infinity:((i+(a>0))*2-x)/dx;
  let ty=dy===0?Infinity:((j+(b>0))*2-y)/dy;
  let tz=dz===0?Infinity:((k+(c>0))*3-z)/dz;
  while(true){
    const bin=bins.get(key(i,j,k));
    if(bin)for(let f=0;f<bin.length;f++){
      const id=bin[f],t=pages[id>>>16],u=(id&65535)*12;
      const nx=t[u+3],ny=t[u+4],nz=t[u+5];
      const det=nx*dx+ny*dy+nz*dz;
      if(Math.abs(det)<1e-8)continue;
      const rx=x-t[u],ry=y-t[u+1],rz=z-t[u+2];
      const s=-(nx*rx+ny*ry+nz*rz)/det;
      if(s<=.0005||s>=end)continue;
      const A=rx+dx*s,B=ry+dy*s,C=rz+dz*s;
      const p=A*t[u+6]+B*t[u+7]+C*t[u+8];
      if(p< -1e-6||p>1.000001)continue;
      const q=A*t[u+9]+B*t[u+10]+C*t[u+11];
      if(q>=-1e-6&&p+q<=1.000001)return true;
    }
    if(Math.min(tx,ty,tz)>=end)return false;
    if(tx<=ty&&tx<=tz){i+=a;tx+=stepX}
    else if(ty<=tz){j+=b;ty+=stepY}
    else{k+=c;tz+=stepZ}
  }
}
const w=meta.width;
const keys=meta.cells.filter(([i,j])=>{
  const x=i*w,y=j*w;
  // Cells contain triangles cut on the grid. Include adjacent cells
  // for faces assigned by centroid. All long-span shared packs follow.
  if(y+2*w<380||y-w>818)return false;
  return lots.some(o=>o.right+limit>=x-w&&o.left-limit<=x+2*w);
}).map(a=>a.join('_'));
const stamp=read('.cache/Campus.stamp');
for(const f of [...meta.packs,...keys])packets(f);
assert.equal(stamp,read('.cache/Campus.stamp'),'A build replaced the geometry while reading');
console.log(meta.packs.length+' shared packs, '+keys.length+' cells, '+facets+' of '+rawFaces+' opaque static triangles, '+stamp.slice(0,12));

// Sanity rays on an existing obstacle grid (synthetic triangles are not
// part of it): all filled triangle interiors should block a normal hit.
for(let id=0;id<facets;id+=1013){
  const t=pages[id>>>16],u=(id&65535)*12,x=t[u],y=t[u+1],z=t[u+2];
  if(z<1||z>10)continue;
  const n=[t[u+3],t[u+4],t[u+5]],m=Math.hypot(...n);
  const [dx,dy,dz]=n.map(q=>q/m*.11);
  assert(blocked(x-dx,y-dy,z-dz,2*dx,2*dy,2*dz,1),'Missing static face '+id);
}

let probes=0,shots=0;
const inReach=(o,q)=>q.x+limit>=o.left&&q.x-limit<=o.right&&q.y+limit>=o.low&&q.y-limit<=o.high;
function measure(o,q,frame){
  if(!inReach(o,q))return null;
  let sum=0,heading=0,low=0,primary=0,hit=0,x=0,y=0,z=0,px=0,py=0;
  const edges=new Float64Array(o.p.length);
  for(const p of o.targets){
    const dx=p.x-q.x,dy=p.y-q.y,dz=p.z-q.z;
    const dot=-(dx*p.nx+dy*p.ny),r2=dx*dx+dy*dy+dz*dz;
    if(r2>limit*limit||dot<=0||dot*dot<.0064*r2)continue;
    let sx=0,sy=0;
    if(frame){
      const f=q.cos*dx+q.sin*dy,depth=q.forward*f+q.up*dz;
      if(depth<1.4)continue;
      sx=(q.cos*dy-q.sin*dx)/depth;
      sy=(q.forward*dz-q.up*f)/depth;
      if(Math.abs(sx)>1.15||Math.abs(sy)>.60)continue;
    }
    frame?shots++:probes++;
    // Stop 0.32 m in front (wall normal) so projecting lintels are not
    // misread as intervening buildings. Cap this allowance on grazing rays.
    const r=Math.sqrt(r2),end=1-Math.min(.32/dot,1.35/r);
    if(blocked(q.x,q.y,q.z,dx,dy,dz,end))continue;
    const omega=p.area*dot/(r*r2);
    sum+=omega;hit++;
    if(p.z<3.22)low+=omega;
    if(p.i===o.plan.primary.i)primary+=omega;
    if(oblique(dx,dy))heading+=omega;
    edges[p.i]+=omega;
    x+=p.x*omega;y+=p.y*omega;z+=p.z*omega;
    px+=sx*omega;py+=sy*omega;
  }
  if(!sum)return null;
  const i=edges.indexOf(Math.max(...edges));
  return {q,sum,hit,low,primary,heading,edges,i,x:x/sum,y:y/sum,z:z/sum,
    u:fixed(50-50*px/sum*1.49*935/1694,0),v:fixed(50-50*py/sum*1.49,0)};
}
for(const o of lots){
  let best=null,distance=Infinity;
  const edges=new Float64Array(o.p.length);
  o.total=o.low=o.primary=o.heading=o.probes=o.seen=o.count=0;
  for(const m of mounts){
    if(!inReach(o,m))continue;
    for(const {i,len} of o.plan.data){
      const [x,y]=o.p[i],[u,v]=o.p[(i+1)%o.p.length];
      const t=Math.max(0,Math.min(1,((m.x-x)*(u-x)+(m.y-y)*(v-y))/(len*len)));
      distance=Math.min(distance,Math.hypot(x+t*(u-x)-m.x,y+t*(v-y)-m.y));
    }
    const a=measure(o,m,false);
    if(!a)continue;
    o.probes++;
    if(a.sum>=.001&&a.hit>=2)o.seen++;
    o.total+=a.sum;o.low+=a.low;o.primary+=a.primary;o.heading+=a.heading;o.count+=a.hit;
    for(let i=0;i<edges.length;i++)edges[i]+=a.edges[i];
    if(!best||a.sum>best.sum)best=a;
  }
  o.eyeDistance=distance;o.best=best;
  o.edge=best?edges.indexOf(Math.max(...edges)):null;
  o.dominance=best?edges[o.edge]/o.total:0;
  o.family=family(o,o.edge??o.plan.primary.i);
  o.frontFamily=family(o,o.plan.primary.i);
  o.pics={};
  if(o.total>0)for(const m of pictures){
    const a=measure(o,m,true);
    if(!a)continue;
    if(!o.pics[m.route]||a.sum>o.pics[m.route].sum)o.pics[m.route]=a;
  }
}
const order=lots.filter(o=>o.pending&&o.best).sort((a,b)=>b.total-a.total);
const cohort=o=>order.filter(a=>a.family===o.family&&a.id!==o.id&&a.seen>=1);
const frame=a=>a?a.q.name+'@'+a.u+'%/'+a.v+'%':'';
const msr=n=>fixed(n*1000,3);
function values(o){
  const a=o.best,g=o.plan.primary,edge=o.edge===null?null:o.plan.data[o.edge];
  const d=o.total||1;
  return [o.id,o.g.id,o.street,o.outer,o.pending?'待核':'已有局部图证',o.h,fixed(o.near),
    isFinite(o.eyeDistance)?fixed(o.eyeDistance):'',g.i,fixed(g.len),o.frontFamily,
    edge?.i??'',edge?fixed(edge.len):'',edge?o.family:'',edge?fixed(o.dominance*100,1):'',
    edge&&o.pending?cohort(o).length:'',o.targets.length,o.count,o.probes,o.seen,
    msr(o.total*step/2),msr(o.heading*step/2),msr(o.low*step/2),msr(o.primary*step/2),
    fixed(100*o.primary/d,1),a?msr(a.sum):0,a?.hit??0,
    ...[a?.q.x,a?.q.y,a?.q.z,a?.x,a?.y,a?.z].map(x=>x==null?'':fixed(x)),
    a?fixed(Math.atan2(a.y-a.q.y,a.x-a.q.x)*deg,1):'',
    frame(o.pics.foot),frame(o.pics.street),frame(o.pics.side)];
}
const titles=['轮廓编号','场景编号','街道方向索引','沿街X范围','图证状态','登记高度m','至Bloor轴最近m','至人行样点最近m','正面边i','正面长m','正面分支',
  '主要外露边i','主要外露边长m','主要外露边分支','主要外露边占比%','同分支其他待核数','墙面取样格数','未遮射线数','有未遮样点数','显著样点数',
  '双侧平均角面积积分msr·m','沿街±42度积分msr·m','首层积分msr·m','正面积分msr·m','正面占比%','峰值msr','峰值未遮格数',
  '峰值眼位X','眼位Y','眼位Z','目标X','目标Y','目标Z','转向角°','步行候选图@横纵估计','街上候选图@横纵估计','巷内候选图@横纵估计'];
const csv=[titles,...lots.map(values)];
assert(csv.every(r=>r.length===titles.length&&r.every(v=>typeof v!=='number'||Number.isFinite(v))));
const quote=s=>/[",\n]/.test(String(s))?'"'+String(s).replaceAll('"','""')+'"':s;
if(process.argv.includes('--write'))writeFileSync(file,'\ufeff'+csv.map(r=>r.map(quote).join(',')).join('\n')+'\n');
console.log(probes+' pavement rays, '+shots+' frame rays');
for(const set of [lots,lots.filter(o=>o.pending),lots.filter(o=>o.pending&&o.outer==='段内')])
  console.log(set.length+' rings: '+set.filter(o=>o.total>0).length+' at least one ray; '+set.filter(o=>o.seen).length+' at least one clear pair; '+set.filter(o=>o.seen>=3).length+' 3+ qualifying probes');
for(const o of order.slice(0,25)){
  const r=values(o);
  console.log(o.id,o.street,r[3],r[13],r[20],r[21],r[24]+'%',r[19],r[25],r[27],r[28],r[33],r[34].split('/').at(-2),r[35].split('/').at(-2));
}
