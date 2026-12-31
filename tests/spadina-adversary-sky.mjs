// Backface-only versus physically open sight lines. Rasterize from each
// actual eye onto a local facade plane in 1.5 cm increments. No room cut.
// Include host/adjacent mesh groups in both orientations. Exclude trim,
// street objects or neighbours only outside these groups.
import fs from 'node:fs';
import {campusTriangles,addRanges} from '../tools/campus-triangles.js';
const dst=process.env.EVIDENCE||'qa/spadina-adversary/facades13',read=n=>fs.readFileSync(n,'utf8'),data=n=>JSON.parse(read(dst+'/'+n+'.json'));
const groups={A:JSON.parse(read('.cache/Campus-groups.json')),H:JSON.parse(read('.cache/Campus-market-groups.json'))};
const catalogue=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1));
const inv=data('inventory').concat(data('dupont/inventory')),rays=data('rays').concat(data('dupont/rays')),poses=data('views').Campus,spans=new Map();
const shots=data('more');
const jobs=[],keys=['a359830','a359848','a359828','a357086','a357104','a357110','a358491','a357601','acastle12','acastle13','h137000','a137893','a357856','a357814','a357834','a359994','a357787','a357835','a360369','a358469','a356981','a357819','a357793','alink140124','alink141101','alink141162','alink141166','alink141260','alink140196'];
if(/facades(?:1[456789]|2[0-9])$/.test(dst)){
 for(const q of data('dupont/inventory'))if(!keys.includes(q.key))keys.push(q.key);
 keys.push('a139579','a137831','a138457','h141447','h141451','h136623','alink141141');
}
const expanded=/facades(?:1[56789]|2[0-9])$/.test(dst);
if(expanded&&fs.existsSync(dst+'/verge/rays.json')){
 const outer=data('verge/inventory');
 inv.push(...outer);rays.push(...data('verge/rays'));
 keys.push(...outer.map(q=>q.key));
}
const broad=process.argv.includes('--cohort'),skipped=[];
if(broad){keys.length=0;keys.push(...data('jobs').map(t=>t.key));}
const high=process.argv.includes('--clerestory');
if(high){
 keys.length=0;
 keys.push('alink141101','alink141162','alink141260','alink140124','a139579','alink141141','a138457','alink140196','alink141166');
 const q=data('green-place'),g='A'+(1+groups.A.findIndex(t=>t.name.includes('Green P garage')));
 for(const i of [1,9]){
  const key=q.key+'s'+i,[a,b]=q.ring[i],[c,e]=q.ring[i+1],w=Math.hypot(c-a,e-b),ux=(c-a)/w,uy=(e-b)/w;
  inv.push({...q,key,pieces:[],face:{x:(a+c)/2,y:(b+e)/2,w,ux,uy,nx:uy,ny:-ux}});
  rays.push({key,groups:[g]});keys.push(key);
  shots.push(...shots.filter(t=>t.key===q.key).map(t=>({...t,key})));
 }
}
if(high&&/facades(?:1[56789]|2[0-9])$/.test(dst)){
 for(const key of ['a357751','a359946','a359950','a137813','a359920','a357248','a356902','h136444','h140793','h140672','h137000','alink140656','alink141245','alink141160','alink140513','alink140654','alink140641','alink140462','alink140466','h141267','h141074','h141068'])if(!keys.includes(key))keys.push(key);
}
if(/facades(?:1[6789]|2[0-9])$/.test(dst)&&!broad){
 for(const key of ['h136444','a138454','a138456','a138457','h140647','h140672','h136578','hScontextw76','a359818'])if(!keys.includes(key))keys.push(key);
}
const market=process.argv.includes('--market');
if(market){
 if(!high)throw Error('Market windows require --clerestory');
 const pieces=data('market/inventory');
 keys.length=0;inv.length=0;rays.length=0;
 inv.push(...pieces);rays.push(...data('market/rays'));
 keys.push(...pieces.flatMap(q=>q.pieces.map(p=>p.key)));
 for(const e of data('market/doors'))for(const id of e.views){
  const q=shots.find(v=>v.id===id);
  if(!q)throw Error('Missing camera '+id);
  q.key=e.key;
 }
}
const d=broad?.045:.015;
for(const key of keys){
 const r=rays.find(t=>t.key===key),q=inv.find(t=>t.key===key||t.pieces.some(f=>f.key===key)),gs=r?.groups;if(!q||!gs){console.log("missing",key);continue;}
 const {x,y,w,ux,uy,nx,ny}=q.pieces.find(t=>t.key===key)||q.face,cx=x+(key[0]==='h'?152.17:0),cy=y-(key[0]==='h'?961.01:0);
 const candidates=Object.entries(poses).filter(([id])=>id===key||id==='rake-'+key||!broad&&id.match(/^h137000s5u[1-3]$/)&&key==='h137000');
 if(!broad)for(const q of shots)if((q.key===key || (key[0]==='h'||key.startsWith('alink'))&&q.key.startsWith(key+'s')) && /^(dp13|al13|dp14|r14|wi14|al14|r15|shop15|st15|south15|edge15|[a-z]+1[67])-/.test(q.id) && Math.hypot(q.view[0]-cx,q.view[1]-cy)<31)candidates.push([q.id,q.view]);
 for(const [id,eye] of candidates){
  const [ex,ey,ez]=eye,dist=(ex-cx)*nx+(ey-cy)*ny,off=(ex-cx)*ux+(ey-cy)*uy;
  if(dist<.9||!Number.isFinite(dist)){skipped.push({key,id,reason:'eye behind nominal plane'});continue;}
  if(broad&&!(eye[3]-ex||eye[4]-ey)){skipped.push({key,id,reason:'vertical eye'});continue;}
  const width=Math.floor((Math.min(broad?24:110,w)-.34)/d),height=Math.floor(((high?Math.min(q.h-.13,10):Math.min(q.h*.73,8))-.68)/d);
  const j={key,id,eye,dist,off,w,width,height,mask:new Uint8Array(width*height),cx,cy,ux,uy,nx,ny,ez};jobs.push(j);
  for(const g of gs)addRanges(spans,groups[g[0]][Number(g.slice(1))-1],j);
 }
}
function paint(job,p,u,v,w,pane){
 const {dist,off,width,height,cx,cy,ux,uy,nx,ny,ez,mask}=job;
 const project=i=>{
  const x=p[i]-cx,y=p[i+1]-cy,depth=dist-x*nx-y*ny;
  if(depth<.12)return;
  const k=dist/depth;
  return [(off+(x*ux+y*uy-off)*k)/d+width*.5,(ez+(p[i+2]-ez)*k-.68)/d];
 };
 if(broad && (Math.max(p[u],p[v],p[w])<cx-42||Math.min(p[u],p[v],p[w])>cx+42||Math.max(p[u+1],p[v+1],p[w+1])<cy-42||Math.min(p[u+1],p[v+1],p[w+1])>cy+42))return;
 const a=project(u),b=project(v),c=project(w);
 if(!a||!b||!c)return;
 const [x,y]=a,dx=b[0]-x,dy=b[1]-y,sx=c[0]-x,sy=c[1]-y,det=dx*sy-dy*sx;
 if(Math.abs(det)<1e-9)return;
 const flag=pane?4:det>0?1:2;
 const l=Math.max(0,Math.ceil(Math.min(x,b[0],c[0]))),r=Math.min(width-1,Math.floor(Math.max(x,b[0],c[0])));
 const t=Math.max(0,Math.ceil(Math.min(y,b[1],c[1]))),h=Math.min(height-1,Math.floor(Math.max(y,b[1],c[1])));
 for(let k=t;k<=h;k++)for(let i=l;i<=r;i++){
  const s=((i-x)*sy-(k-y)*sx)/det,m=((k-y)*dx-(i-x)*dy)/det;
  if(s>=-1e-8&&m>=-1e-8&&s+m<=1.00000001)mask[i+width*k]|=flag;
 }
}
for(const {p,pane,indices,runs} of campusTriangles(read,catalogue.Campus,spans))
 for(const [job,a,b] of runs)for(let j=a;j<b;j+=3)
  paint(job,p,indices[j]*3,indices[j+1]*3,indices[j+2]*3,pane);
const result=[];
for(const q of jobs){
 const {width,height,mask,ux,uy,cx,cy}=q;
 const loc=(i,j)=>[cx+(i-width*.5)*d*ux,cy+(i-width*.5)*d*uy,.68+j*d].map(x=>+x.toFixed(3));
 const fields={glassOnly:0,behindGlass:0,key:q.key,id:q.id,eye:q.eye,grid:[width,height],step:d,open:0,reverse:0,clusters:[]};
 for(let i=0;i<mask.length;i++){
  if(mask[i]&9)continue;
  const reverse=mask[i]&2,stack=[i],ids=[];let glass=0;
  mask[i]|=8;
  while(stack.length){
   const h=stack.pop();ids.push(h);if(mask[h]&4)glass++;
   for(const k of [h-1,h+1,h-width,h+width]){
    if(expanded&&Math.abs(k-h)===1&&Math.abs(k%width-h%width)>1)continue;
    if(k<0||k>=mask.length||(mask[k]&9)||(mask[k]&2)!==reverse)continue;
    mask[k]|=8;stack.push(k);
   }
  }
  fields[reverse?'reverse':'open']+=ids.length;fields[reverse?'behindGlass':'glassOnly']+=glass;
  if(ids.length<6)continue;
  let x=width,y=height,u=0,v=0;
  for(const h of ids){x=Math.min(x,h%width);u=Math.max(u,h%width);y=Math.min(y,Math.floor(h/width));v=Math.max(v,Math.floor(h/width))}
  // Choose an actual glazed ray within a connected void; the midpoint of
  // an irregular void can fall on a neighbouring section without glass.
  let p=ids[Math.floor(ids.length/2)];
  if(expanded && glass){
    let sx=0,sy=0,near=Infinity;
    for(const i of ids)if(mask[i]&4){sx+=i%width;sy+=Math.floor(i/width)}
    for(const i of ids)if(mask[i]&4){
      const dist=(i%width-sx/glass)**2+(Math.floor(i/width)-sy/glass)**2;
      if(dist<near){near=dist;p=i}
    }
  }
  fields.clusters.push({type:reverse?'reverse':'open',count:ids.length,glass,sample:loc(p%width,Math.floor(p/width)),ends:[loc(x,y),loc(u,v)]});
 }
 fields.clusters.sort((a,b)=>b.count-a.count);result.push(fields);
 console.log(q.id,fields.open,fields.reverse,fields.clusters.slice(0,3).map(t=>[t.type,t.count,t.sample].join(' ')).join(' | '));
}
fs.writeFileSync(dst+(market?'/market/sky.json':high?'/clerestory.json':broad?'/cohort-sky.json':'/sky.json'),JSON.stringify(result,null,2)+'\n');
if(broad)fs.writeFileSync(dst+'/cohort-skips.json',JSON.stringify(skipped,null,2)+'\n');
