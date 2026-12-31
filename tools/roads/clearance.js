// Read-only check of actual movement segments against opaque packet walls,
// posts and transformed tree prototypes. Input comes from packets.js and the
// optional fourth argument of walk.js. Build in streaming mode without a mesh dump.
// node tools/roads/clearance.js <world> <triangles.bin> <trace> <report.json>
import fs from 'node:fs';
import {streetTreeMask,treeMask} from './tree-signature.js';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';

const [base,mesh,trace,output]=process.argv.slice(2);
if(!output)throw Error('Expected world, triangles, trace and report');
const {Reader}=await import(pathToFileURL(base+'/src/engine/streaming/packet.js'));
const {readPacket}=await import(pathToFileURL(base+'/tools/read-packet.js'));
const json=name=>JSON.parse(fs.readFileSync(base+'/.cache/'+name+'.json','utf8'));
const packed=name=>Buffer.from(fs.readFileSync(base+'/data/Campus/'+name+'.js','ascii').split('"')[1],'base64');
const meta=json('Campus'),groups=[null];
for(const [name,prefix]of [['Campus-groups','A'],['Campus-market-groups','H']]){
  json(name).forEach(({name,spans},i)=>groups.push({name,spans,id:prefix+String(i+1).padStart(3,'0')}));
}
const {spans,stations,poses,progress}=JSON.parse(fs.readFileSync(trace,'utf8'));
const bytes=fs.readFileSync(trace+'.f32');
const p=new Float32Array(bytes.buffer,bytes.byteOffset,bytes.byteLength/4);
if(bytes.byteLength!==poses*12||p.length!==poses*3||!spans.length)throw Error('Missing or truncated walk trace');
const stats={stations,poses,progress,walks:spans.length,segments:0,staticFaces:0,instances:0,instanceFaces:0,
  candidates:0,intersections:0};
const levels=[.41,1.04,1.61];
const bin=t=>Math.floor(t/2);
let left=Infinity,bottom=Infinity,right=-Infinity,top=-Infinity,last=0;
for(const {start,end}of spans){
  if(!Number.isInteger(start)||!Number.isInteger(end)||start<last||end<=start||end>poses)throw Error('Invalid trace spans');
  last=end;
  for(let i=start;i<end;i++){
    const x=p[i*3],y=p[i*3+1],z=p[i*3+2];
    if(!Number.isFinite(x+y+z))throw Error('Invalid walking coordinate');
    left=Math.min(left,bin(x));bottom=Math.min(bottom,bin(y));
    right=Math.max(right,bin(x));top=Math.max(top,bin(y));
  }
}
const width=right-left+1,count=width*(top-bottom+1);
if(count>24000000)throw Error('Check walking bounds');
const first=new Int32Array(count).fill(-1),next=new Int32Array(poses),route=new Int32Array(poses);
const low=new Float32Array(count).fill(Infinity),high=new Float32Array(count).fill(-Infinity);
// Keep flat-face work confined to bins containing a change in height.
const changing=new Uint8Array(count);
let margin=.001,gradeLow=Infinity,gradeHigh=-Infinity;
for(const [q,{start,end}]of spans.entries())for(let i=start;i+1<end;i++){
  const n=i*3,x=p[n],y=p[n+1],z=p[n+2];
  const d=Math.hypot(p[n+3]-x,p[n+4]-y);
  const dz=Math.abs(p[n+5]-z);
  if(d<.0001&&dz<.00001)continue;
  if(d>.5)throw Error('Teleport in trace '+i);
  margin=Math.max(margin,d+.0001);
  const k=(bin(y)-bottom)*width+bin(x)-left;
  next[i]=first[k];first[k]=i;route[i]=q;
  low[k]=Math.min(low[k],z+.409,p[n+5]+.409);
  high[k]=Math.max(high[k],z+1.611,p[n+5]+1.611);
  if(dz>=.00001){
    changing[k]=1;
    gradeLow=Math.min(gradeLow,low[k]);
    gradeHigh=Math.max(gradeHigh,high[k]);
  }
  stats.segments++;
}
if(!stats.segments)throw Error('Trace contains no movement');

// A real segment/triangle crossing is stronger evidence than a wall near
// the player. Intersect at ankle, chest and eye height using the two actual
// floor heights. No upward-only filter, no assumed vertical building face.
const hits=new Map(),solidByStep=new Map();
function face(ax,ay,az,bx,by,bz,cx,cy,cz,owner,ordinal,colour,material){
  const minZ=Math.min(az,bz,cz),maxZ=Math.max(az,bz,cz);
  const flat=maxZ-minZ<.00001;
  if(flat&&(maxZ<gradeLow||minZ>gradeHigh))return;
  const x0=Math.min(ax,bx,cx)-margin,x1=Math.max(ax,bx,cx)+margin;
  const y0=Math.min(ay,by,cy)-margin,y1=Math.max(ay,by,cy)+margin;
  const l=Math.max(left,bin(x0)),r=Math.min(right,bin(x1));
  const b=Math.max(bottom,bin(y0)),t=Math.min(top,bin(y1));
  for(let j=b;j<=t;j++)for(let i=l;i<=r;i++){
    const k=(j-bottom)*width+i-left;
    if(first[k]===-1||minZ>high[k]||maxZ<low[k]||(flat&&!changing[k]))continue;
    for(let a=first[k];a!==-1;a=next[a]){
      const n=3*a,x=p[n],y=p[n+1],z=p[n+2];
      if(x<x0||x>x1||y<y0||y>y1)continue;
      stats.candidates++;
      const u=bx-ax,v=by-ay,w=bz-az,s=cx-ax,h=cy-ay,g=cz-az;
      const dx=p[n+3]-x,dy=p[n+4]-y,dz=p[n+5]-z;
      if(flat&&Math.abs(dz)<.00001)continue;
      const rx=dy*g-dz*h,ry=dz*s-dx*g,rz=dx*h-dy*s;
      const det=u*rx+v*ry+w*rz;
      if(Math.abs(det)<1e-11)continue;
      for(let m=0;m<levels.length;m++){
        const X=x-ax,Y=y-ay,Z=z+levels[m]-az;
        const U=(X*rx+Y*ry+Z*rz)/det;
        if(U< -1e-8||U>1+1e-8)continue;
        const qx=Y*w-Z*v,qy=Z*u-X*w,qz=X*v-Y*u;
        const V=(dx*qx+dy*qy+dz*qz)/det;
        if(V< -1e-8||U+V>1+1e-8)continue;
        const f=(s*qx+h*qy+g*qz)/det;
        if(f<=1e-7||f>1+1e-7)continue;
        stats.intersections++;
        const key=a+'/'+owner;
        if(!hits.has(key))hits.set(key,{a,owner,levels:0,solid:0,points:[]});
        const entry=hits.get(key);
        entry.levels|=1<<m;
        const pt={level:m,ordinal,x:x+dx*f,y:y+dy*f,z:z+levels[m]+dz*f,
          material:Math.round(material*1e4),colour:(colour&0xffffff).toString(16),pane:colour>>>24};
        entry.points.push(pt);
        // The renderer treats these finishes as leaves. Retain every
        // observation but do not harden a brush against a canopy into a wall.
        // Twigs are soft only on a recognised tree instance. A static
        // structure using the same material must still stop a walker.
        if(flat||[-7600,-7700,-7900].includes(pt.material)||(owner<0&&pt.material===-7800))continue;
        entry.solid|=1<<m;
        if(!solidByStep.has(a))solidByStep.set(a,[]);
        solidByStep.get(a).push([pt,entry]);
      }
    }
  }
}

const raw=gunzipSync(packed('sites'));
const start=8+16*meta.boxes,instances=new Float32Array(raw.buffer,raw.byteOffset+start,9*meta.instances);
const selected=new Map(),models=new Set(),extra=new Map();
function select(n){
  const [x,y,z,a,r,h,d,id]=instances.subarray(n*9,n*9+8);
  if(!(r>0&&h>0))throw Error('Invalid prototype scale '+n);
  if(!selected.has(id))selected.set(id,[]);
  selected.get(id).push({x,y,z,c:Math.cos(a)*r,s:Math.sin(a)*r,r,h,n});
  stats.instances++;
}
for(let n=0;n<meta.instances;n++){
  const id=instances[n*9+7];
  if(id<meta.far) select(n);
  else {
    if(!extra.has(id))extra.set(id,{rows:[],mask:0,parts:[]});
    extra.get(id).rows.push(n);
  }
}
function trees(model,positions,indices,rgb,mat){
  models.add(model);
  let reach=0;
  const order=[];
  for(let j=0;j<indices.length;j+=3){
    const a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3;
    const z0=Math.min(positions[a+2],positions[b+2],positions[c+2]);
    const z1=Math.max(positions[a+2],positions[b+2],positions[c+2]);
    order.push({a,b,c,z0,z1});
  }
  for(let j=0;j<positions.length;j+=3)reach=Math.max(reach,Math.hypot(positions[j],positions[j+1]));
  order.sort((a,b)=>a.z0-b.z0);
  const p=positions;
  for(const {x,y,z,c,s,h,r,n}of selected.get(model)){
    const extent=r*reach+margin;
    let lo=Infinity,hi=-Infinity;
    for(let j=Math.max(bottom,bin(y-extent));j<=Math.min(top,bin(y+extent));j++){
      for(let i=Math.max(left,bin(x-extent));i<=Math.min(right,bin(x+extent));i++){
        const k=(j-bottom)*width+i-left;
        lo=Math.min(lo,low[k]);hi=Math.max(hi,high[k]);
      }
    }
    if(hi<lo)continue;
    for(const {a,b,c:d,z0,z1}of order){
      if(z+h*z0>hi+.001)break;
      if(z+h*z1<lo-.001)continue;
      stats.instanceFaces++;
      face(x+c*p[a]-s*p[a+1],y+s*p[a]+c*p[a+1],z+h*p[a+2],
        x+c*p[b]-s*p[b+1],y+s*p[b]+c*p[b+1],z+h*p[b+2],
        x+c*p[d]-s*p[d+1],y+s*p[d]+c*p[d+1],z+h*p[d+2],-n-1,a/3,rgb[a/3],mat[a/3]);
    }
  }
}
// packets.js emits static parts only. Ignore moving and prototype ranges
// before building the static ordinal-to-object map.
const skipped=new Set();
for(const k of meta.packs){
  const packedData=readPacket(packed(k));
  const q=new Reader(packedData.buffer.slice(packedData.byteOffset,packedData.byteOffset+packedData.byteLength));
  for(let j=0,n=q.number();j<n;j++){
    const tag=q.number();q.number();
    const size=q.number(),length=q.number(),positions=q.array(Float32Array,size*3);
    q.array(Uint32Array,size);
    const rgb=q.array(Uint32Array,size),mat=q.array(Float32Array,size);
    if(tag===meta.firstWalker)q.array(Uint32Array,size);
    const indices=q.array(Uint32Array,length);
    if(tag!==0)skipped.add(k+'/'+j);
    if(tag<0&&selected.has(-1-tag))trees(-1-tag,positions,indices,rgb,mat);
    const opt=tag<0&&extra.get(-1-tag);
    if(opt){
      const mask=treeMask(size,i=>mat[i]);
      // Retain independent copies, not the full backing packet. A real
      // tree can have separate bark, twig and crown batches.
      if(mask){
        opt.mask|=mask;
        opt.parts.push([positions.slice(),indices.slice(),rgb.slice(),mat.slice()]);
      }
    }
  }
  q.check();
}
for(const [id,opt] of extra)if(opt.mask===streetTreeMask){
  for(const n of opt.rows)select(n);
  for(const part of opt.parts)trees(id,...part);
}
extra.clear();
if(models.size!==selected.size)throw Error('Missing tree prototypes');
const keys=[...meta.packs,...meta.cells.map(p=>p.join('_'))],offsets=new Map(keys.map((k,i)=>[k,i]));
const runs=[];
for(let i=1;i<groups.length;i++)for(const [key,part,offset,n]of groups[i].spans??[]){
  if(skipped.has(key+'/'+part))continue;
  if(!offsets.has(key)||offset%3||n%3)throw Error('Invalid span '+key);
  runs.push([offsets.get(key),part,offset/3,n/3,i]);
}
runs.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
let previous='',end=0,total=0;
for(const [k,j,o,n]of runs){
  if(previous!==k+'/'+j){end=0;previous=k+'/'+j;}
  if(end!==o)throw Error('Incomplete ownership '+previous);
  end+=n;total+=n;
}
let index=0,run=0,stop=0;
if(mesh==='--packets'){
  // Fresh packet decode. Check the part and every index range as well as
  // the final count. Never infer ownership from a neighbouring cell.
  const {campusTriangles}=await import(pathToFileURL(base+'/tools/campus-triangles.js'));
  const read=k=>fs.readFileSync(base+'/'+k,'utf8');
  const selection=new Map(keys.map(key=>[key,null]));
  for(const {p,rgb,material,indices,pane,key,part} of campusTriangles(read,meta,selection)){
    const first=index;
    if(indices.length%3)throw Error('Unfinished triangle in '+key);
    for(let i=0;i<indices.length;i+=3,index++){
      if(index===stop){
        const span=runs[run++];
        if(!span||span[0]!==offsets.get(key)||span[1]!==part||span[2]!==index-first)
          throw Error('Incorrect road ownership '+key+'/'+part+' at '+i);
        stop+=span[3];
      }
      const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2];
      face(p[a],p[a+1],p[a+2],p[b],p[b+1],p[b+2],p[c],p[c+1],p[c+2],
        runs[run-1][4],index,((rgb[indices[i]]&0xffffff)|(pane<<24))>>>0,material[indices[i]]);
    }
    if(index!==stop)throw Error('Partial road ownership '+key+'/'+part);
  }
  if(index!==total||run!==runs.length)throw Error('Incomplete packet coverage');
}else{
  if(fs.statSync(mesh).size!==total*44)throw Error('Static packet count mismatch');
  const fd=fs.openSync(mesh,'r'),buffer=Buffer.alloc(44*65536);
  const xf=new Float32Array(buffer.buffer,buffer.byteOffset,buffer.length/4);
  const xu=new Uint32Array(buffer.buffer,buffer.byteOffset,buffer.length/4);
  while(index<total){
    const length=Math.min(total-index,65536)*44;
    if(fs.readSync(fd,buffer,0,length,null)!==length)throw Error('Truncated packet mesh');
    for(let i=0;i<length/4;i+=11,index++){
      if(index===stop){stop+=runs[run][3];run++;}
      face(xf[i],xf[i+1],xf[i+2],xf[i+3],xf[i+4],xf[i+5],xf[i+6],xf[i+7],xf[i+8],
        runs[run-1][4],index,xu[i+9],xf[i+10]);
    }
  }
  fs.closeSync(fd);
}
stats.staticFaces=index;
// The height slices of one wall may belong to different delivery groups.
// Require a common crossing within Float32 tolerances. Never combine two
// different objects merely because they occupy the same controller step.
for(const contacts of solidByStep.values())for(let i=0;i<contacts.length;i++){
  const [p,A]=contacts[i];
  for(let j=i+1;j<contacts.length;j++){
    const [q,B]=contacts[j];
    if(A===B||Math.abs(p.level-q.level)!==1)continue;
    if(Math.hypot(p.x-q.x,p.y-q.y,p.z-levels[p.level]-q.z+levels[q.level])>.0015)continue;
    (A.related??=new Set()).add(B.owner);
    (B.related??=new Set()).add(A.owner);
  }
}
const objectId=owner=>owner>0?groups[owner].id:'I'+(-1-owner);
const issues=[];
for(const {a,owner,levels:mask,solid,related,points}of hits.values()){
  const {id,name,kind,walk}=spans[route[a]];
  const row=points[0],group=owner>0?groups[owner]:null;
  const severity=(solid&3)===3||(solid&6)===6||related?.size?'error':'review';
  issues.push({type:'walk-through',severity,id,name,kind,walk,object:group?.id??'I'+(-1-owner),
    objectName:group?.name??'tree',related:related&&[...related].map(objectId),step:a,levels:levels.filter((_,m)=>mask&(1<<m)),x:row.x,y:row.y,z:row.z,
    start:Array.from(p.subarray(a*3,a*3+3)),end:Array.from(p.subarray(a*3+3,a*3+6)),points});
}
issues.sort((a,b)=>a.step-b.step);
stats.errors=issues.filter(t=>t.severity==='error').length;
stats.review=issues.length-stats.errors;
fs.writeFileSync(output,JSON.stringify({stats,issues},(key,v)=>typeof v==='number'?Math.round(v*1e6)/1e6:v,2)+'\n');
console.log(stats);
if(stats.errors)process.exitCode=1;
