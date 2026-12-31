// Exercise the actual player/grade/collider code at the same camera stations
// against an archived or current bundle. Start each short walk independently.
// A blocked centreline is a review point, not necessarily a broken sidewalk.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
const [base,dir,target,track]=process.argv.slice(2);
const reportTag=target.replace(/\.json$/,'');
const moduleAt=path=>import(pathToFileURL(base+'/src/simulation/'+path+'.js'));
const {Controller}=await moduleAt('controller'),{Spawn}=await moduleAt('campus/coordinates');
const s=new Controller('Campus'),unpack=k=>gunzipSync(Buffer.from(fs.readFileSync(base+'/data/Campus/'+k+'.js','ascii').split('"')[1],'base64'));
const data=unpack('sites');
s.colliders(new Float32Array(data.buffer,data.byteOffset+4,data.readUInt32LE(0)*4));
s.install(unpack('paths'),true);s.install(unpack('guide'),false);
const jobs=JSON.parse(fs.readFileSync(dir+'/coverage.json')),poses=JSON.parse(fs.readFileSync(dir+'/views.json'));
const events=[],stats={stations:jobs.length,steps:0,advanced:0,limited:0,totalTravel:0};
// An optional trace records only continuous, independently started walks.
// Never draw a segment across a teleport or an initially blocked camera.
const {blocked,playable}=await moduleAt('campus/scene');
const {collides}=await moduleAt('barriers');
const spans=[];
let buffer=track?new Float32Array(3*Math.max(jobs.length*20,1024)):null;
let count=0;
function record(){
  const {x,y,floor}=s.player.p;
  if(!Number.isFinite(x+y+floor))throw Error('Invalid walking pose');
  if(count+3>buffer.length){
    const grown=new Float32Array(buffer.length*2);
    grown.set(buffer);buffer=grown;
  }
  buffer[count++]=x;buffer[count++]=y;buffer[count++]=floor;
}
const start=performance.now();
for(const [id,name,kind,a,b,d,u,v,,angle,walk] of jobs){
  const [x,y,z,X,Y]=poses[walk];
  const theta=Math.atan2(Y-y,X-x);
  const startZ=z-1.73;
  s.player.jump(Object.assign(new Spawn(x,y,theta*180/Math.PI,0),{floor:startZ}));
  const prev=s.player.p.floor;
  const capture=track&&!blocked(x,y,s.sim.boxes,prev);
  const first=count/3;
  if(capture)record();
  // Pause traffic so a parked car can be distinguished from a moving one.
  for(let i=0;i<8;i++){
    const state=s.step(1/8,1,true);
    if(!state.every(Number.isFinite))throw Error('Nonfinite controller at '+walk);
    if(capture)record();
    stats.steps++;
  }
  const p=s.player.p,r=Math.hypot(p.x-x,p.y-y);
  if(capture)spans.push({id,name,kind,walk,start:first,end:count/3});
  if(r<1.58)stats.limited++;else stats.advanced++;
  stats.totalTravel+=r;
  if(r<1.58||Math.abs(p.floor-prev)>.15||Math.abs(startZ-prev)>.45)
    events.push({id,name,kind,walk,x,y,motion:+r.toFixed(3),floor:prev,end:p.floor,reference:startZ});
}
stats.seconds=(performance.now()-start)/1000;
stats.totalTravel=+stats.totalTravel.toFixed(2);
fs.writeFileSync(target,JSON.stringify({stats,events},null,2)+'\n');
if(track){
  const {surface}=await moduleAt('campus/grade');
  const progress={visited:0,started:0,walkedMetres:0,controls:0,skipped:0};
  const intervals=[];
  function sweep(id,name,kind,walk,x,y,z,u,v,length,station){
    // Restart each interrupted section ahead of an obstruction. The skipped
    // distance is never counted as motion. Validate each start using the same
    // colliders, traffic state and compressed floor grid as the camera passes.
    const yaw=Math.atan2(v,u)*180/Math.PI;
    let at=0,covered=0;
    while(at<length-.01){
      const X=x+u*at,Y=y+v*at,h=surface(X,Y,z);
      if(blocked(X,Y,s.sim.boxes,h)){
        at+=.38;continue;
      }
      s.player.jump(Object.assign(new Spawn(X,Y,yaw,0),{floor:h}));
      const first=count/3;
      record();
      let d=0;
      for(let j=0;j<Math.ceil((length-at)/.21)+8;j++){
        const remaining=length-at-d;
        if(remaining<.012)break;
        s.step(Math.min(.125,remaining/1.68),1,true);
        record();
        const p=s.player.p,t=(p.x-X)*u+(p.y-Y)*v;
        if(t<=d+.0001)break;
        d=t;
      }
      if(d>.0001)spans.push({id,name,kind,walk,start:first,end:count/3});
      else count=first*3;
      at+=d+.38;covered+=d;
    }
    if(station!==undefined){
      const X=x+u*length/2,Y=y+v*length/2;
      const reason=covered>.01?(covered>=length-.02?'complete':'partial'):
        collides(X,Y,s.sim.boxes)?'object':!playable(X,Y)?'restricted':'no-progress';
      intervals.push({station,id,name,kind,x:X,y:Y,z:surface(X,Y,z),length,metres:covered,reason});
    }
    if(covered>.01)progress.started++;else progress.skipped++;
    progress.visited++;progress.walkedMetres+=covered;
  }
  const axes=fs.existsSync(dir+'/axes.json')?JSON.parse(fs.readFileSync(dir+'/axes.json')):null;
  if(axes&&axes.length!==jobs.length)throw Error('Incomplete route directions');
  progress.exactDirections=!!axes;
  for(const [i,[id,name,kind,,,length,x,y,,,walk]]of jobs.entries()){
    const [a,b,h,A,B]=poses[walk],d=Math.hypot(A-a,B-b);
    if(!d||!Number.isFinite(length)||length<=0)throw Error('Invalid station '+walk);
    const [u,v]=axes?axes[i]:[(A-a)/d,(B-b)/d];
    if(!(Math.abs(Math.hypot(u,v)-1)<1e-8))throw Error('Invalid road tangent '+walk);
    sweep(id,name,kind,walk,x-u*length/2,y-v*length/2,h-1.73,u,v,length,i);
  }
  // Independent transverse witnesses through narrow walls and poles missed
  // by centerlines. These are collision checks, not routes players must cross.
  const controls=[
    ['Park Hyatt north',917.307,709.89,0,1,2.2],
    ['Park Hyatt link',919.16,707,1,0,1.2],
    ['Gardiner terrace',969.439,527.96,0,1,1.5],
    ['Queen W',1502.66,-1448.454,0,1,.7],['Queen E',1688.8,-1438.824,0,1,.7],
    ['Queen W return',1477,-1448.78,0,1,1.2],['Queen E return',1690.44,-1438.79,0,1,.72],
    ['Victoria',1686.564,-1438.824,0,1,1.1],
    ...[[1441.51,1608.22],[1461.11,1608.251],[1480.71,1608.282],[1500.31,1608.313]]
      .map(([x,y])=>['Macpherson lane',x,y,1,0,.95]),
    ['Asquith lane',1693.813,792.684,1,0,.95],
    ['Intact Centre',895.55,-464.35,1,0,.85],
    ['Bistro Lane',1525.732,20.4165,0,1,.83],
    ['Yonge footway',1457.1,233.02,1,0,.95],
    ['Parking aisle',500.763,695.762,1,0,1.5],
  ];
  for(const [i,[name,x,y,u,v,L]]of controls.entries())for(const sign of [-1,1]){
    sweep('solid-'+i,name,'control','control-'+i,x-u*L*sign,y-v*L*sign,.17,u*sign,v*sign,2*L);
    progress.controls++;
  }
  if(intervals.length!==jobs.length||!intervals.length)throw Error('Missing road intervals');
  fs.writeFileSync(reportTag+'-intervals.json',JSON.stringify(intervals,(_,v)=>
    typeof v==='number'?Math.round(v*1e5)/1e5:v)+'\n');
  if(process.argv.includes('--entrances')){
    // Trace outward travel at each actual jump point and across approach
    // treads in both directions. Keep traces separate, including after a
    // blocked start. An opposed stair or wall may legitimately stop motion.
    const {list}=await moduleAt('campus/locations');
    const {approaches}=await import('./approaches.js');
    const landings=[];
    const probe=(id,name,kind,centre)=>{
      let reach=0,started=0,highest=0;
      const [x,y,z,angle]=centre;
      for(let k=0;k<8;k++){
        const yaw=angle+45*k,a=yaw*Math.PI/180,u=Math.cos(a),v=Math.sin(a);
        const r=kind==='poi'?0:1.26,X=x-r*u,Y=y-r*v,h=r?surface(X,Y,z):z;
        if(blocked(X,Y,s.sim.boxes,h))continue;
        s.player.jump(Object.assign(new Spawn(X,Y,yaw,0),{floor:h}));
        const p=s.player.p;
        if(blocked(p.x,p.y,s.sim.boxes,p.floor))continue;
        const first=count/3;
        record();
        started++;
        let stopped=0;
        for(let j=0;j<28;j++){
          const {x:l,y:b,floor:g}=p;
          s.step(.0625,1,true);
          record();
          const distance=(p.x-X)*u+(p.y-Y)*v;
          stopped=Math.hypot(p.x-l,p.y-b)<1e-5?stopped+1:0;
          reach=Math.max(reach,distance);
          highest=Math.max(highest,Math.abs(p.floor-g));
          if(distance>=2.51||stopped>=3)break;
        }
        spans.push({id,name,kind,walk:id+'-'+k,start:first,end:count/3});
      }
      landings.push({id,name,x,y,z,started,reach,highest});
    };
    for(const [i,q]of list.entries()){
      if(!s.jump(i))throw Error('Invalid road access M'+(i+1)+' '+q.title);
      const {x,y,floor,yaw}=s.player.p;
      probe('M'+(i+1),q.title,'poi',[x,y,floor,yaw]);
    }
    for(const [i,[name,x,y,z]]of approaches.entries())probe('W'+i,name,'tread',[x,y,z,0]);
    progress.jumps=list.length;progress.approaches=approaches.length;
    const trapped=landings.filter(p=>p.reach<1.24);
    fs.writeFileSync(reportTag+'-entrances.json',JSON.stringify(landings,null,2)+'\n');
    if(trapped.length){
      console.error('Unreachable street entrances',trapped.slice(0,20));
      process.exitCode=1;
    }
  }
  progress.walkedMetres=+progress.walkedMetres.toFixed(3);
  fs.writeFileSync(track+'.f32',new Uint8Array(buffer.buffer,0,count*4));
  fs.writeFileSync(track,JSON.stringify({stations:jobs.length,poses:count/3,progress,spans}));
  console.log(progress);
}
console.log(stats);
