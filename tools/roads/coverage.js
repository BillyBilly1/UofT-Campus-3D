// Compare every centreline interval with *exported* triangles. TCL also
// describes streets far outside the model. Keep those in the ledger,
// but never call a camera looking into the void a successful inspection.
// Usage: node tools/roads/coverage.js city.bin plan prefix [inspect.log [walk-intervals.json]]
import fs from 'node:fs';
import {asphalt,paint} from './contacts.js';

const [, ,mesh,plan,out,inspect,motion]=process.argv;
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const coverage=read(plan+'/coverage.json'),axes=read(plan+'/axes.json'),views=read(plan+'/views.json');
const walks=motion?read(motion):[],viewLog=new Map();
if(inspect)for(const line of fs.readFileSync(inspect,'utf8').trim().split(/\r?\n/)){
  const [name,drawn,fill]=line.split(' ');
  if(!views[name]||viewLog.has(name)||!(+fill>=0&&+fill<=1)||!(+drawn>=0))throw Error('invalid capture '+line);
  viewLog.set(name,+fill);
}
if(inspect&&viewLog.size!==Object.keys(views).length)throw Error('incomplete capture');
const grid=new Map(),size=10,key=(x,y)=>x+8192*y;
const offsets=[0,-1.45,1.45,-3.75,3.75];
const bins=q=>Math.floor(q/size);
const rows=coverage.map(([id,name,kind,a,b,length,x,y,...modes],i)=>{
  const z=views[modes[0]][5],[dx,dy]=axes[i];
  const w=walks[i],reshoot=modes.some(m=>viewLog.get(m)<.01);
  if(w&&(w.id!==id||w.station!==i||Math.hypot(w.x-x,w.y-y)>.001))throw Error('stale walk '+id);
  const q={i,id,name,kind,a,b,x,y,z,length,modes,reason:w?.reason,walk:w?.metres,any:false,
    dx,dy,rays:[],stamp:-1,reshoot};
  let l=Infinity,r=-l,d=l,t=-l;
  for(const side of offsets){
    const u=x-side*dy-dx*length*.5,v=y+side*dx-dy*length*.5;
    l=Math.min(l,u,u+dx*length);r=Math.max(r,u,u+dx*length);
    d=Math.min(d,v,v+dy*length);t=Math.max(t,v,v+dy*length);
    q.rays.push({side,x:u,y:v,deck:[],paved:[],road:[]});
  }
  for(let j=bins(l);j<=bins(r);++j)for(let k=bins(d);k<=bins(t);++k){
    const id=key(j,k);
    if(!grid.has(id))grid.set(id,[]);
    grid.get(id).push(q);
  }
  return Object.assign(q,{l,r,d,t});
});
// Half-plane clipping returns the complete run along this ray. This
// retains a short segment where it leaves the last occupied map cell.
function slice(q,ray,ax,ay,bx,by,cx,cy,level,paved,road,i) {
  const {x,y}=ray,{dx,dy}=q;
  let u=0,v=q.length;
  for(let j=0;j<3;j++){
    const l=j===0?ax:j===1?bx:cx,d=j===0?ay:j===1?by:cy;
    const w=(j===0?bx:j===1?cx:ax)-l,h=(j===0?by:j===1?cy:ay)-d;
    const s=w*(y-d)-h*(x-l),a=w*dy-h*dx;
    if(a>0) u=Math.max(u,-s/a);
    else if(a<0)v=Math.min(v,-s/a);
    else if(s<0)return;
    if(v-u<1e-7)return;
  }
  q.any=true;
  if(q.reshoot) {
    const score=(road?60:paved?40:level?20:0)+Math.min(10,v-u)-.08*Math.abs(ray.side);
    if(!q.anchor||score>q.anchor.score){
      const px=x+dx*(u+v)/2,py=y+dy*(u+v)/2;
      const det=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
      const z=f[i+2]+((f[i+5]-f[i+2])*((px-ax)*(cy-ay)-(py-ay)*(cx-ax))+
        (f[i+8]-f[i+2])*((py-ay)*(bx-ax)-(px-ax)*(by-ay)))/det;
      q.anchor={score,px,py,z,side:ray.side};
    }
  }
  if(!level&&!road&&!paved)return;
  if(level)ray.deck.push([u,v]);
  if(paved)ray.paved.push([u,v]);
  if(road)ray.road.push([u,v]);
}
const fd=fs.openSync(mesh,'r'),buf=Buffer.allocUnsafe(44*32768);
const f=new Float32Array(buf.buffer,buf.byteOffset,buf.length/4),g=new Uint32Array(buf.buffer,buf.byteOffset,buf.length/4);
let ordinal=0;
for(;;){
  const n=fs.readSync(fd,buf);
  if(!n)break;
  if(n%44)throw Error('truncated mesh');
  for(let i=0;i<n/4;i+=11) {
    ++ordinal;
    const ax=f[i],ay=f[i+1],bx=f[i+3],by=f[i+4],cx=f[i+6],cy=f[i+7];
    if((bx-ax)*(cy-ay)-(by-ay)*(cx-ax)<1e-8)continue;
    const l=Math.min(ax,bx,cx),r=Math.max(ax,bx,cx),d=Math.min(ay,by,cy),t=Math.max(ay,by,cy);
    const lo=Math.min(f[i+2],f[i+5],f[i+8]),hi=Math.max(f[i+2],f[i+5],f[i+8]);
    const m=Math.round(f[i+10]*1e4),c=g[i+9]&0xffffff;
    const road=asphalt(m,c,ax,ay)||paint(m,c);
    const paving=road||m===214||m===222||m===-6930||m===215||m===216;
    if(!paving&&(lo>12||hi< -12))continue;
    for(let u=bins(l);u<=bins(r);++u)for(let v=bins(d);v<=bins(t);++v){
      const candidates=grid.get(key(u,v));
      if(!candidates)continue;
      for(const q of candidates){
        if(q.stamp===ordinal||q.l>r||q.r<l||q.d>t||q.t<d)continue;
        q.stamp=ordinal;
        const level=lo<=q.z+.65&&hi>=q.z-.65;
        const near=lo<=q.z+2.25&&hi>=q.z-2.25;
        if(!level&&q.any&&!(near&&paving))continue;
        for(const ray of q.rays)slice(q,ray,ax,ay,bx,by,cx,cy,level,paving&&near,road&&near,i);
      }
    }
  }
}
fs.closeSync(fd);
function union(segments){
  let r=0,total=0;
  for(const [a,b]of segments.sort((p,q)=>p[0]-q[0])){
    if(b>r){total+=b-Math.max(a,r);r=b;}
  }
  return +total.toFixed(5);
}
const stats={},review=[],names=new Set(),totals={};
const output=rows.map(({dx,dy,d,t,l,r,stamp,rays,reshoot,any,...q})=>{
  const deck=union(rays.flatMap(r=>r.deck)),paving=union(rays.flatMap(r=>r.paved)),road=union(rays.flatMap(r=>r.road));
  const main=union(rays[0].road),walk=q.walk>0;
  const scope=road?'asphalt':paving?'pavement':walk?'walkable':deck?'substrate':any?'perimeter':'outside';
  const st=stats[scope]??={stations:0,metres:0,walk:0,low:0};
  st.stations++;st.metres+=q.length;st.walk+=q.walk||0;
  const keep=scope!=='outside'||q.modes.some(m=>viewLog.get(m)>.01);
  if(keep)for(const m of q.modes)names.add(m);
  const low=q.modes.filter(m=>viewLog.get(m)<.01);
  if(low.length) {
    st.low++;
    if(any||walk)review.push({type:'empty-camera',severity:walk||road?'error':'review',scope,...q,low});
  }
  const count=totals[q.kind]??={stations:0,represented:0};
  count.stations++;if(any||walk)count.represented++;
  return {...q,scope,main,road,paving,deck,low:low.length};
});
for(const name in views)if(name.startsWith('cell-'))names.add(name);
const summary={triangles:ordinal,stations:rows.length,stats,kept:names.size,review:review.length,totals};
for(const q of Object.values(stats)){q.metres=+q.metres.toFixed(2);q.walk=+q.walk.toFixed(2);}
for(const [key,data]of Object.entries({summary,review,intervals:output,views:Object.fromEntries([...names].map(k=>[k,views[k]]))}))
  fs.writeFileSync(out+'-'+key+'.json',JSON.stringify(data,null,key==='summary'?2:undefined));
console.log({stats,review:review.length,kept:names.size});
