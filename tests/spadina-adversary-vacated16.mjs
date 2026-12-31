// 106 D'Arcy was demolished. Preserve the old footprint only as a mask
// against which to measure any stale mesh, barrier or inaccessible strip.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
import {inside} from './spadina-adversary-sites.mjs';
import {sweep} from '../src/simulation/barriers.js';
import {campusTriangles,addRanges} from '../tools/campus-triangles.js';
const dir=process.env.EVIDENCE??'qa/spadina-adversary/facades16',read=p=>fs.readFileSync(p,'utf8');
const old=JSON.parse(read('qa/spadina-adversary/facades15/inventory.json')).find(t=>t.key==='h141068');
const ring=old.ring.map(([x,y])=>[x+152.17,y-961.01]),f=x=>+x.toFixed(5);
const {pass,height,meta,sim}=load('Campus');
const X=336.46,Y=-845.54,d=.05,w=164,h=650;
// Keep both profiles. Flexible leaf triangles and the 12–22 mm twigs
// are not the walkable surface. Use the actual packet finish, not the
// simulation's flower-bed function, to separate them from the earth.
const plants=/facades(\d+)$/.test(dir)&&Number(dir.slice(-2))>=18;
const leaf=new Float32Array(w*h).fill(-999),twig=new Float32Array(w*h).fill(-999);
const floor=new Float32Array(w*h).fill(-999),top=new Float32Array(w*h).fill(-999),cuts=new Uint16Array(w*h),spans=new Map(),names=['-'];
for(const [side,tag] of [['Campus','A'],['Campus-market','H']]){
 for(const [i,g] of JSON.parse(read('.cache/'+side+'-groups.json')).entries()){
  const e=g.bounds;if(!e||g.file?.match(/\/(vehicles|cast)\//)||e[0]>X+w*d||e[3]<X||e[1]>Y+h*d||e[4]<Y||e[2]>13||e[5]<-.2)continue;
  addRanges(spans,g,names.push(tag+(i+1)+' '+g.name)-1);
 }
}
for(const {p,indices,runs,pane,material,rgb} of campusTriangles(read,meta,spans)){
 for(const [id,a,b] of runs)for(let k=a;k<b;k+=3){
  const i=3*indices[k],j=3*indices[k+1],m=3*indices[k+2];
  const l=Math.max(0,Math.ceil((Math.min(p[i],p[j],p[m])-X)/d)),r=Math.min(w-1,Math.floor((Math.max(p[i],p[j],p[m])-X)/d));
  const s=Math.max(0,Math.ceil((Math.min(p[i+1],p[j+1],p[m+1])-Y)/d)),u=Math.min(h-1,Math.floor((Math.max(p[i+1],p[j+1],p[m+1])-Y)/d));
  if(l>r||s>u)continue;
  const ax=p[j]-p[i],ay=p[j+1]-p[i+1],bx=p[m]-p[i],by=p[m+1]-p[i+1],det=ax*by-ay*bx;
  if(Math.abs(det)<1e-10)continue;
  const finish=material[indices[k]],colour=rgb[indices[k]]&0xffffff;
  const light=plants&&(Math.abs(finish+.76)<.0001?leaf:
   Math.abs(finish-.0218)<.0001&&colour===0x57452d?twig:null);
  for(let y=s;y<=u;y++)for(let x=l;x<=r;x++){
   const dx=x*d+X-p[i],dy=y*d+Y-p[i+1],n=(dx*by-dy*bx)/det,t=(ax*dy-ay*dx)/det;
   if(n<0||t<0||n+t>1)continue;
   const z=p[i+2]+n*(p[j+2]-p[i+2])+t*(p[m+2]-p[i+2]),q=x+y*w;
   if(z>top[q]&&z<14){top[q]=z;cuts[q]=id}
   if(!pane&&det>0&&z<.55){
    const surface=light||floor;
    if(z>surface[q])surface[q]=z;
   }
  }
 }
}
const bins=new Map(),tiles=[],free=new Uint8Array(w*h),runs=[];
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const q=x+w*y,a=f(X+d*x),b=f(Y+d*y),inOld=inside(ring,a,b),z=height(a,b),ok=pass(a,b),high=top[q],ground=floor[q];
 free[q]=ok?1:0;
 if(!inOld)continue;
 const code=ok?'free':'blocked',k=code+' '+(high>2.09?'high':high>.41?'fitting':'ground')+' '+names[cuts[q]];
 if(!bins.has(k))bins.set(k,{k,n:0,first:[a,b],zMax:high,zMin:high,last:[a,b]});
 const bin=bins.get(k);bin.n++;bin.zMax=Math.max(bin.zMax,high);bin.zMin=Math.min(bin.zMin,high);bin.last=[a,b];
 tiles.push({a,b,q,ok,z,high,ground,id:cuts[q]});
}
const queue=[],reachable=new Uint8Array(w*h);
for(let x=0;x<w;x++)if(free[x]){queue.push(x);reachable[x]=1;}
for(let j=0;j<queue.length;j++){
 const q=queue[j];
 for(const n of [q-1,q+1,q+w,q-w])if(free[n]&&!reachable[n]&&Math.abs(q%w-n%w)<2){reachable[n]=1;queue.push(n)}
}
for(const x of [337.45,337.94,338.45,339.16,339.92,340.34,341.01,341.41,342.03,342.69,343.16]){
 let last=null,prev=false,events=[];
 for(let i=0;i<=3200;i++){
  const y=Y+i*.01,p={x,y,z:height(x,y)},issue=!pass(x,y)?'stop':last&&sweep(last,p,sim.sim.boxes)?'sweep':last&&Math.abs(p.z-last.z)>.22?'jump':'walk';
  if(issue!==prev)events.push([issue,f(y)]);prev=issue;last=p;
 }
 runs.push({x,events});
}
const payload={reference:{key:old.key,label:'106 D’Arcy',ring,oldHeight:old.h},d,w,h,oldMaskPoints:tiles.length,blocked:tiles.filter(q=>!q.ok).length,walkReachable:tiles.filter(t=>reachable[t.q]).length,overTwoMetres:tiles.filter(t=>t.high>2.09).length,overSixMetres:tiles.filter(t=>t.high>6).length,unsupported:tiles.filter(t=>t.ok&&Math.abs(t.ground-t.z)>.12).length,groups:Array.from(bins.values()).sort((a,b)=>b.n-a.n),runs};
const n=process.argv.includes('--baseline')?'darcy106-before':'darcy106';
if (!process.argv.includes('--baseline')){
 const tree=sim.sim.boxes.find(t=>Math.abs(t.left-339.189)<.0001&&Math.abs(t.bottom+818.822)<.0001);
 const delta=tiles.filter(t=>t.ok&&Math.abs(t.ground-t.z)>.12);
 const categories=Object.groupBy(delta,t=>t.ground<-.1?'missing':t.b>-829&&t.b< -820&&t.a<341.22?'planter':t.b>-832.2&&t.b< -831.9?'parking-stop':'other');
 const blocked=tiles.filter(t=>!t.ok),dist=t=>Math.hypot(Math.max(0,t.a-tree.right,tree.left-t.a),Math.max(0,t.b-tree.top,tree.bottom-t.b));
 payload.tree={box:tree,maxBlockedDistance:Math.max(...blocked.map(dist)),minClearDistance:Math.min(...tiles.filter(t=>t.ok).map(dist))};
 payload.discrepancies=Object.fromEntries(Object.entries(categories).map(([k,q])=>[k,{count:q.length,first:q[0],last:q.at(-1)}]));
 if(plants){
  const either=tiles.filter(t=>t.ok&&Math.max(leaf[t.q],twig[t.q])>t.ground);
  const all=tiles.filter(t=>t.ok&&Math.abs(Math.max(leaf[t.q],twig[t.q],floor[t.q])-t.z)>.12);
  const beds=tiles.filter(t=>t.ok&&t.ground>=.18&&t.ground<=.32);
  const extrema=beds.map(t=>Math.abs(t.ground-t.z));
  payload.vegetation={rawOver12cm:all.length,solidOver12cm:delta.length,
   leafPoints:either.filter(t=>leaf[t.q]>t.ground).length,twigPoints:either.filter(t=>twig[t.q]>t.ground).length,
   solidRaisedPoints:beds.length,solidRaisedMaxError:f(Math.max(0,...extrema)),
   solidRaisedOver2cm:extrema.filter(n=>n>.02).length,
   examples:all.slice(0,5).map(t=>({x:t.a,y:t.b,walk:t.z,solid:t.ground,leaf:leaf[t.q],twig:twig[t.q]}))};
 }
}
fs.writeFileSync(dir+'/'+n+'.json',JSON.stringify(payload,null,2)+'\n');
console.log({...payload,runs:runs.slice(0,2),groups:payload.groups.slice(0,5)});
