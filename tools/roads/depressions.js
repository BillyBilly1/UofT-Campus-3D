// Offline comparison of genuine controller traces with the delivered static world.
// node tools/roads/depressions.js . qa/roads/drops.json qa/roads/trace [qa/roads/frontages.poses]
// Keep each trace's paired .f32. No motion is inferred between spans or levels.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve,basename} from 'node:path';

const bearings=16;
const radii=[.005,.012,.025,.05,.08,.12,.18,.25,.32,.4,.5,.65,.8,1,1.25,1.5,1.8,2.25,2.75,3.25];
const directions=Array.from({length:bearings},(_,i)=>[Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)]);
const rounded=n=>Number.isFinite(n)?+n.toFixed(5):null;

// Reverse index by one-metre cells. This keeps the hundred-million-face packet
// stream out of memory. Never project an overhead deck onto the passage below.
function groundSamples(points,feed){
  const count=points.length/3;
  if(!Number.isInteger(count)||!count)throw Error('No ground samples');
  let west=Infinity,south=Infinity,east=-Infinity,north=-Infinity,low=Infinity,high=-Infinity;
  for(let j=0;j<points.length;j+=3){
    const x=points[j],y=points[j+1],h=points[j+2];
    if(!Number.isFinite(x+y+h))throw Error('Nonfinite ground sample');
    west=Math.min(west,Math.floor(x));south=Math.min(south,Math.floor(y));
    east=Math.max(east,Math.floor(x));north=Math.max(north,Math.floor(y));
    low=Math.min(low,h-1.6);high=Math.max(high,h+.28);
  }
  const width=east-west+1,total=width*(north-south+1);
  if(total>32000000)throw Error('Invalid ground bounds');
  const head=new Int32Array(total).fill(-1),next=new Int32Array(count);
  const z=new Float32Array(count).fill(-Infinity),back=new Float32Array(count).fill(-Infinity);
  const owner=new Int32Array(count),face=new Int32Array(count).fill(-1);
  const colour=new Uint32Array(count),material=new Int32Array(count);
  for(let i=0;i<count;i++){
    const b=(Math.floor(points[3*i+1])-south)*width+(Math.floor(points[3*i])-west);
    next[i]=head[b];head[b]=i;
  }
  let inspected=0;
  feed((x,y,h,u,v,t,r,s,w,id,k,ink,mat)=>{
    inspected++;
    if(Math.min(h,t,w)>high||Math.max(h,t,w)<low)return;
    const ux=u-x,uy=v-y,vx=r-x,vy=s-y,area=ux*vy-uy*vx;
    if(Math.abs(area)<1e-8)return;
    const a=Math.max(west,Math.floor(Math.min(x,u,r))),b=Math.min(east,Math.floor(Math.max(x,u,r)));
    const c=Math.max(south,Math.floor(Math.min(y,v,s))),d=Math.min(north,Math.floor(Math.max(y,v,s)));
    const sign=area>0?1:-1,den=Math.abs(area),eps=den*1e-7;
    for(let Y=c;Y<=d;Y++)for(let X=a;X<=b;X++){
      for(let i=head[(Y-south)*width+(X-west)];i>=0;i=next[i]){
        const j=3*i,dx=points[j]-x,dy=points[j+1]-y;
        const p=sign*(dx*vy-dy*vx);
        if(p< -eps)continue;
        const q=sign*(dy*ux-dx*uy);
        if(q< -eps||p+q>den+eps)continue;
        const value=h+(p*(t-h)+q*(w-h))/den;
        if(value<points[j+2]-1.6||value>points[j+2]+.28)continue;
        if(sign===-1){back[i]=Math.max(back[i],value);continue;}
        if(value<=z[i])continue;
        z[i]=value;owner[i]=id;face[i]=k;colour[i]=ink&0xffffff;material[i]=Math.round(mat*1e4);
      }
    }
  });
  return {z,back,owner,face,colour,material,inspected};
}

export function depressions(points,spans,feed,groups){
  if(!spans.length)throw Error('No walk spans');
  const result=groundSamples(points,feed),issues=[];
  let last=0,poses=0,low=0;
  for(const {id,name,kind,walk,start,end,origin='',offset=0}of spans){
    if(!Number.isInteger(start)||!Number.isInteger(end)||start<last||end<=start||3*end>points.length)
      throw Error('Invalid ground trace span '+walk);
    last=end;
    if(kind==='control'||end-start<2)continue;
    poses+=end-start;
    let first=-1,length=0;
    for(let i=start;i<=end;i++){
      // Float32 values 0.192 and -0.028 differ by 0.220000002 m.
      // Treat the documented 220 mm boundary consistently across decoders.
      const below=i<end&&points[3*i+2]-result.z[i]>.22001;
      if(i>start&&i<end){
        const distance=Math.hypot(points[3*i]-points[3*i-3],points[3*i+1]-points[3*i-2]);
        if(distance>.5)throw Error('Discontinuous ground trace '+walk);
        if(first>=0&&below)length+=distance;
      }
      if(below){
        low++;
        if(first<0)first=i;
      }else if(first>=0){
        const m=Math.floor((first+i-1)/2),X=points[3*m],Y=points[3*m+1],floor=points[3*m+2];
        const surface=groups[result.owner[m]],z=result.z[m],covered=result.back[m]>z+.001;
        issues.push({type:'ground-depression',severity:'review',origin,id,name,kind,walk,step:m-offset,
          first:first-offset,last:i-1-offset,samples:i-first,metres:rounded(length),x:X,y:Y,floor,
          z:rounded(z),drop:rounded(floor-z),covered,object:surface?.id,objectName:surface?.name,
          face:result.face[m],material:result.material[m],colour:result.colour[m].toString(16).padStart(6,'0')});
        first=-1;length=0;
      }
    }
  }

  // An exposed skirt is an error only for a sustained real walk between
  // nearby raised edges. Preserve parks, drainage and unclassified levels
  // for review. Missing decks are separate from measured depressions.
  let passes=1;
  const stride=bearings*radii.length;
  for(let off=0;off<issues.length;off+=3000){
    const batch=issues.slice(off,off+3000),test=new Float32Array(3*batch.length*stride);
    let k=0;
    for(const {x,y,floor}of batch)for(const [u,v]of directions)for(const r of radii){
      test[k++]=x+r*u;test[k++]=y+r*v;test[k++]=floor;
    }
    const edges=groundSamples(test,feed);
    if(edges.inspected!==result.inspected)throw Error('Ground packets changed during inspection');
    passes++;
    for(const [j,item]of batch.entries()){
      if(item.z===null){item.type='ground-unsupported';continue;}
      const sides=directions.map((_,i)=>{
        for(let t=0;t<radii.length;t++){
          const n=j*stride+i*radii.length+t,h=edges.z[n];
          if(h-item.z>.205&&Math.abs(h-item.floor)<.185)return {distance:radii[t],z:rounded(h),
            object:groups[edges.owner[n]]?.id,face:edges.face[n]};
        }
        return null;
      });
      let width=Infinity;
      for(let i=0;i<bearings/2;i++){
        const a=sides[i],b=sides[i+bearings/2];
        if(a&&b&&a.distance+b.distance<width){
          width=a.distance+b.distance;
          item.section={bearing:i*360/bearings,width:rounded(width),a,b};
        }
      }
      item.enclosed=sides.filter(Boolean).length;
      // trailsPigment(11) is the buried base of this campus survey.
      const base=item.material===217&&item.colour==='807d66'&&Math.abs(item.z+.179)<.002;
      if(base)item.type='ground-exposed-base';
      if(base&&!item.covered&&item.metres>=.24&&item.samples>=3&&item.enclosed>=10&&width>=.08&&width<=1.75)
        item.severity='error';
    }
  }
  const errors=issues.filter(q=>q.severity==='error').length;
  return {stats:{poses,low,staticFaces:result.inspected,passes,errors,review:issues.length-errors},issues};
}

async function inspect(base,report,...traces){
  if(!base||!report?.endsWith('.json')||!traces.length)
    throw Error('Expected <world> <out.json> <trace> [another-trace...]');
  const csv=report.slice(0,-5)+'.csv';
  if(traces.some(t=>[resolve(report),resolve(csv)].includes(resolve(t))))throw Error('Output would replace a trace');
  const {campusTriangles,addRanges}=await import(pathToFileURL(base+'/tools/campus-triangles.js'));
  const read=k=>fs.readFileSync(base+'/'+k,'utf8'),json=k=>JSON.parse(read('.cache/'+k+'.json'));
  const meta=json('Campus'),groups=[null],ranges=new Map();
  for(const [key,prefix]of [['Campus-groups','A'],['Campus-market-groups','H']]){
    json(key).forEach(({name,spans},i)=>{
      const owner=groups.push({id:prefix+String(i+1).padStart(3,'0'),name})-1;
      addRanges(ranges,{spans},owner);
    });
  }
  const keys=[...meta.packs,...meta.cells.map(p=>p.join('_'))],select=new Map(keys.map(k=>[k,null]));
  const feed=add=>{
    let ordinal=0;
    for(const {key,part,p,rgb,material,indices}of campusTriangles(read,meta,select)){
      const runs=ranges.get(key)?.get(part)??[];
      runs.sort((a,b)=>a[1]-b[1]);
      let end=0;
      for(const [owner,start,stop]of runs){
        if(start!==end||start%3||stop<=start||stop%3||stop>indices.length)
          throw Error('Invalid ground ownership '+key+'/'+part);
        for(let i=start;i<stop;i+=3,ordinal++){
          const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2];
          add(p[a],p[a+1],p[a+2],p[b],p[b+1],p[b+2],p[c],p[c+1],p[c+2],owner,ordinal,rgb[indices[i]],material[indices[i]]);
        }
        end=stop;
      }
      if(end!==indices.length)throw Error('Incomplete ground ownership '+key+'/'+part);
    }
  };
  const spans=[],buffers=[];
  let offset=0;
  for(const t of traces){
    const data=JSON.parse(fs.readFileSync(t,'utf8')),bytes=fs.readFileSync(t+'.f32');
    if(!Number.isInteger(data.poses)||bytes.length!==12*data.poses||!data.spans?.length)
      throw Error('Truncated ground trace '+t);
    for(const q of data.spans){
      if(q.start<0||q.end>data.poses)throw Error('Ground span outside source '+t);
      spans.push({...q,start:q.start+offset,end:q.end+offset,origin:basename(t),offset});
    }
    buffers.push(bytes);offset+=data.poses;
  }
  const raw=Buffer.concat(buffers),points=new Float32Array(raw.buffer,raw.byteOffset,raw.length/4);
  const result=depressions(points,spans,feed,groups);
  const columns=['severity','type','id','name','object','objectName','x','y','floor','z','drop','origin','walk',
    'first','last','step','metres','samples','face','material','colour','covered','enclosed','section'];
  const quote=v=>'"'+(typeof v==='object'&&v?JSON.stringify(v):String(v??'')).replaceAll('"','""')+'"';
  fs.writeFileSync(report,JSON.stringify(result,null,2)+'\n');
  const rows=[columns.join(','),...result.issues.map(q=>columns.map(k=>quote(q[k])).join(','))];
  fs.writeFileSync(csv,rows.join('\n')+'\n');
  console.log(result.stats);
  if(result.stats.errors)process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await inspect(...process.argv.slice(2));
