// Build-time QA and archived comparisons. Supply a genuine walk.js trace from this same world.
// node tools/roads/frontages.js . --packets qa/roads/trace qa/roads/frontages.json
// Replace --packets with a same-world packets.js .bin to replay an archive.
import fs from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';

// Pick genuine road poses on both levels of a bridge separately. An
// independently generated camera or blocked centreline cannot seed a walk.
// Side probes stop after hitting a barrier. Restarting behind a wall would
// make disconnected rooms appear publicly reachable.
export const buildSpacing=Object.freeze([12,6,4,3]);
export function frontageSeeds(points,spans,spacing=12){
  if(Array.isArray(spacing)){
    // The different spacings hit different parts of a frontage even
    // when the smallest evenly divides the others (e.g. 6 vs. 3).
    if(!spacing.length||!spacing.every(Number.isFinite))throw Error('Invalid frontage spacing list');
    const selected=new Map();
    for(const interval of spacing){
      for(const seed of frontageSeeds(points,spans,interval))
        if(!selected.has(seed.step))selected.set(seed.step,seed);
    }
    return [...selected.values()];
  }
  if(!(spacing>=2&&spacing<=64))throw Error('Invalid frontage spacing');
  const bins=new Map();
  let previous=0;
  for(const {id,name,kind,start,end}of spans){
    if(!(Number.isInteger(start)&&Number.isInteger(end)&&start>=previous&&end>start&&3*end<=points.length))
      throw Error('Invalid road span '+id);
    previous=end;
    if(['control','poi','tread','frontage'].includes(kind))continue;
    for(let i=start;i+1<end;++i){
      const k=3*i,x=points[k],y=points[k+1],z=points[k+2];
      const dx=points[k+3]-x,dy=points[k+4]-y,dz=points[k+5]-z;
      if(!Number.isFinite(x+y+z+dx+dy+dz))throw Error('Invalid road motion '+id);
      const d=Math.hypot(dx,dy);
      if(d>.5)throw Error('Discontinuous road motion '+id);
      if(d<.071||Math.abs(dz)>.21)continue;
      const X=Math.floor(x/spacing),Y=Math.floor(y/spacing),Z=Math.round(z/1.5);
      // Preserve a transverse arm at an intersection. Opposite directions
      // of the same street produce the same pair of side probes.
      const key=X+','+Y+','+Z+','+Number(Math.abs(dx)>Math.abs(dy));
      const score=(x-(X+.5)*spacing)**2+(y-(Y+.5)*spacing)**2;
      const prior=bins.get(key);
      if(!prior||score<prior.score)bins.set(key,{id,name,source:kind,step:i,x,y,z,u:dx/d,v:dy/d,score});
    }
  }
  return [...bins.values()];
}

export function traceFrontages({points,spans,controller,Spawn,blocked,append,spacing=12,distance=15}){
  if(!(distance>=1&&distance<=25))throw Error('Invalid frontage distance');
  const seeds=frontageSeeds(points,spans,spacing);
  const summary={spacing,distance,seeds:seeds.length,blocked:0,diverged:0,stopped:0,walks:0,poses:0,metres:0};
  const n=Math.ceil(distance/.21)+1,buffer=new Float32Array(3*(n+1));
  const boxes=controller.sim.boxes;
  for(const {id,name,source,step,x,y,z,u,v}of seeds){
    if(blocked(x,y,boxes,z)){summary.blocked++;continue;}
    for(const sign of [-1,1]){
      const a=-sign*v,b=sign*u;
      controller.player.jump(Object.assign(new Spawn(x,y,Math.atan2(b,a)*180/Math.PI,0),{floor:z}));
      const p=controller.player.p;
      if(!Number.isFinite(p.x+p.y+p.floor))throw Error('Invalid frontage start '+id);
      if(Math.hypot(p.x-x,p.y-y,p.floor-z)>.025||blocked(p.x,p.y,boxes,p.floor)){
        summary.diverged++;
        continue;
      }
      let count=0,progress=0;
      const record=()=>{
        buffer[count++]=p.x;buffer[count++]=p.y;buffer[count++]=p.floor;
      };
      record();
      for(let k=0;k<n&&distance-progress>.001;k++){
        const X=p.x,Y=p.y;
        controller.step(Math.min(.125,(distance-progress)/1.68),1,true);
        if(!Number.isFinite(p.x+p.y+p.floor)||Math.hypot(p.x-X,p.y-Y)>.5)
          throw Error('Invalid frontage step '+id);
        const travel=(p.x-x)*a+(p.y-y)*b;
        if(travel<=progress+.0001){summary.stopped++;break;}
        record();
        summary.metres+=Math.hypot(p.x-X,p.y-Y);progress=travel;
        if(Math.abs((p.x-x)*b-(p.y-y)*a)>1.2)break;
      }
      if(count===3)continue;
      append({id,name,kind:'frontage',walk:'side-'+step+'-'+(sign<0?'R':'L'),source,step},buffer.subarray(0,count));
      summary.walks++;summary.poses+=count/3;
    }
  }
  summary.metres=+summary.metres.toFixed(3);
  return summary;
}

export function frontageCSV(issues,spans){
  const routes=new Map(spans.map(q=>[q.walk,q]));
  const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  const rows=['severity,type,roadId,road,source,sourceStep,walk,step,object,name,related,floor,level,x,y,z,face,material,colour,pane'];
  for(const q of issues){
    const origin=routes.get(q.walk);
    if(!origin||q.step<origin.start||q.step+1>=origin.end)throw Error('Unmatched frontage '+q.walk);
    for(const p of q.points)rows.push([q.severity,q.type,q.id,q.name,origin.source,origin.step,q.walk,q.step,
      q.object,q.objectName,q.related?.join('|'),q.start[2],[.41,1.04,1.61][p.level],
      p.x,p.y,p.z,p.ordinal,p.material,p.colour,p.pane].map(quote).join(','));
  }
  return rows.join('\n')+'\n';
}

async function inspect(base,mesh,trace,report,range='12'){
  const spacing=range==='all'?buildSpacing:Number(range);
  if(!base||!mesh||!trace||!report?.endsWith('.json'))
    throw Error('Expected <world> <--packets|mesh.bin> <walk-trace> <report.json>');
  const out=report.slice(0,-5),track=out+'.poses';
  const inputs=[trace,trace+'.f32',mesh].map(f=>resolve(f));
  if([report,out+'.csv',track,track+'.f32'].some(f=>inputs.includes(resolve(f))))
    throw Error('Frontage output would replace the source walk');
  const source=JSON.parse(fs.readFileSync(trace,'utf8')),bytes=fs.readFileSync(trace+'.f32');
  if(!source.spans?.length||!Number.isInteger(source.poses)||bytes.byteLength!==source.poses*12)
    throw Error('Missing or truncated road trace');
  const points=new Float32Array(bytes.buffer,bytes.byteOffset,bytes.length/4);
  const moduleAt=path=>import(pathToFileURL(base+'/src/simulation/'+path+'.js'));
  const {Controller}=await moduleAt('controller'),{Spawn}=await moduleAt('campus/coordinates');
  const {blocked}=await moduleAt('campus/scene');
  const controller=new Controller('Campus');
  const packet=k=>gunzipSync(Buffer.from(fs.readFileSync(base+'/data/Campus/'+k+'.js','ascii').split('"')[1],'base64'));
  const data=packet('sites');
  controller.colliders(new Float32Array(data.buffer,data.byteOffset+4,data.readUInt32LE(0)*4));
  controller.install(packet('paths'),true);controller.install(packet('guide'),false);

  const spans=[];
  let count=0,progress;
  const fd=fs.openSync(track+'.f32','w');
  try{
    const append=(info,row)=>{
      const start=count;
      fs.writeFileSync(fd,new Uint8Array(row.buffer,row.byteOffset,row.byteLength));
      count+=row.length/3;
      spans.push({...info,start,end:count});
    };
    progress=traceFrontages({controller,Spawn,blocked,points,spans:source.spans,append,spacing});
  }finally{fs.closeSync(fd);}
  if(!count||count!==progress.poses)throw Error('Empty frontage trace');
  fs.writeFileSync(track,JSON.stringify({stations:progress.seeds,poses:count,spans,progress}));
  const check=fileURLToPath(new URL('./clearance.js',import.meta.url));
  const draft=report+'.tmp-'+process.pid;
  try{
    const run=spawnSync(process.execPath,[check,base,mesh,track,draft],{stdio:'inherit'});
    if(run.error)throw run.error;
    if(run.signal||![0,1].includes(run.status)||!fs.existsSync(draft))
      throw Error('Incomplete frontage inspection');
    const result=JSON.parse(fs.readFileSync(draft,'utf8'));
    if(result.stats.poses!==count||run.status!==Number(result.stats.errors>0))
      throw Error('Inconsistent frontage inspection');
    fs.writeFileSync(out+'.csv',frontageCSV(result.issues,spans));
    fs.renameSync(draft,report);
    if(run.status)process.exitCode=run.status;
  }finally{fs.rmSync(draft,{force:true});}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await inspect(...process.argv.slice(2));
