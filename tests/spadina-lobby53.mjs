// Use the packed triangles independently of the height and collision rules.
// Four shallow curved treads, six glazed leaves and a lateral ramp at 222.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {campusTriangles} from '../tools/campus-triangles.js';
import {load} from './access-audit.mjs';
import {arc,centrePoint,left,right,door,ramp} from '../src/simulation/spadina-centre.js';
import {sprintSpeed} from '../src/simulation/sprint.js';
import {east,north} from '../src/simulation/spadina-origin.js';
const theta=Math.atan2(19.52,.01),ux=Math.cos(theta),uy=Math.sin(theta);
for(const zone of process.argv.slice(2).length?process.argv.slice(2):['Chinatown','Campus']){
 const city=zone==='Campus',dx=city?east:0,dy=city?north:0;
 const {sim,pass,height,meta}=load(zone),player=sim.player.p;
 const position=(s,d)=>{const [x,y]=centrePoint(s,d);return [x+dx,y+dy];};
 const [ax,ay]=position(0,0);
 const groups=JSON.parse(read('.cache/'+(city?'Campus-market':'Chinatown')+'-groups.json'));
 const group=groups.find(x=>x.name.includes('222 Spadina / Chinatown Centre'));
 assert(group,'missing vestibule in '+zone);
 const cells=new Map(group.spans.map(([k])=>[k,null]));
 const tiles=[];
 const data=f=>read(f.replace('/Campus/','/'+zone+'/'),'utf8');
 for(const {p,indices}of campusTriangles(data,meta,cells)){
   for(let i=0;i<indices.length;i+=3){
     const n=indices[i]*3,m=indices[i+1]*3,k=indices[i+2]*3;
     const a=p[n],b=p[n+1],z=p[n+2],r=p[m]-a,s=p[m+1]-b,t=p[k]-a,u=p[k+1]-b;
     const det=r*u-s*t;
     if(Math.abs(det)<1e-8||a+Math.max(0,r,t)<dx-26||a+Math.min(0,r,t)>dx-21.5||
       b+Math.max(0,s,u)<dy-226||b+Math.min(0,s,u)>dy-210||Math.min(z,p[m+2],p[k+2])>6.25)continue;
     tiles.push({a,b,z,r,s,t,u,det,h:p[m+2]-z,j:p[k+2]-z});
   }
 }
 let errors=0,samples=0,heads=Infinity,roundTrips=0;
 const fail=(...m)=>{if(errors++<6)console.log(...m)};
 const check=(u,d,z,line)=>{
   const [px,py]=position(u,d),g=height(px,py);
   let floor=-100,ceil=100;
   for(const {a,b,z:z0,r,s,t,u,det,h,j}of line){
     const v=((px-a)*u-(py-b)*t)/det,w=((py-b)*r-(px-a)*s)/det;
     if(v<-.00001||w<-.00001||v+w>1.00001)continue;
     const h0=z0+h*v+j*w;
     if(h0<z+.025)floor=Math.max(floor,h0);
     else ceil=Math.min(ceil,h0);
   }
   if(Math.abs(floor-z)>.012||Math.abs(g-z)>.012||!pass(px,py)||ceil-z<2.02)
     fail('support or clearance',zone,u,d,g,z,floor,ceil,pass(px,py));
   heads=Math.min(heads,ceil-z);samples++;
 };
 const subset=(x,y,h,k)=>tiles.filter(({a,b,r,s,t,u})=>{
   const dist=(a-x)*h+(b-y)*k;
   return dist+Math.min(0,r*h+s*k,t*h+u*k)<.002&&dist+Math.max(0,r*h+s*k,t*h+u*k)>-.002;
 });
 const centre=(left+right)/2;
 const stepHeight=(d,nose)=>.145+.132*Math.max(0,Math.min(4,1+Math.floor((d-nose)/.301)));
 const dNow=()=>(player.y-ay)*ux-(player.x-ax)*uy;
 const uNow=()=>(player.x-ax)*ux+(player.y-ay)*uy;
 const hzList=[6,12,24,30,37,60,120,144];
 for(const u of [left+.881,left+1.342,left+2.022,left+2.854,right-2.814,right-2.14,right-1.426,right-.833]){
   const i=arc.findIndex(([x])=>x>u),[p,h]=arc[i-1],[q,t]=arc[i],nose=h+(u-p)/(q-p)*(t-h);
   const line=subset(...position(u,nose),ux,uy);
   for(let d=nose-.1875;d<door-.482;d+=.005){
     if(Math.abs((d-nose)/.301-Math.round((d-nose)/.301))*.301<.0003)continue;
     check(u,d,stepHeight(d,nose),line);
   }
   assert(!pass(...position(u,door+.011)),'crossed glass');
   for(const hz of hzList)for(const key of [1,257]){
     const [x,y]=position(u,-3.486);
     Object.assign(player,{x,y,pitch:0,yaw:theta*180/Math.PI+90,floor:height(x,y)});
     for(const sign of [1,-1]){
       for(let i=0;i<hz*(key===1?3.02:.93);i++){
         sim.step(1/hz,key,true);
         if(sign<0&&dNow()<nose-.096)break;
         if(dNow()>door-.187)fail('crossed door',u,hz,key,dNow());
       }
       // A sprint disc stops one discrete substep before a collision.
       // Check the next substep against the obstruction at this track
       // (pull, jamb or leaf); the door plane alone is not that surface.
       const dt=Math.min(.15,1/hz),delta=(key===1?1.68:sprintSpeed)*dt/Math.ceil(dt/.03334);
       const advance=delta/Math.ceil(delta/.24);
       const reaches=pass(player.x-uy*(advance+.0009),player.y+ux*(advance+.0009));
       if(!pass(player.x,player.y)||(sign>0?reaches||dNow()+advance<door-.48||Math.abs(player.floor-.673)>.01:dNow()>nose-.089))
         fail('movement',u,hz,key,sign,dNow(),player.floor);
       player.yaw-=180;
     }
     roundTrips++;
   }
 }
 for(const d of [-.445,-.617,-.832]){
   const line=subset(...position(right,d),-uy,ux);
   for(let u=right-.674;u<right+ramp.length+.211;u+=.0075)
     check(u,d,.673-.528*Math.min(1,Math.max(0,(u-right)/6.43)),line);
   for(const hz of hzList)for(const key of [1,257]){
     const [x,y]=position(right+ramp.length+.216,d);
     Object.assign(player,{x,y,pitch:0,yaw:theta*180/Math.PI+180,floor:height(x,y)});
     for(const sign of [1,-1]){
       for(let i=0;i<hz*(key===1?6.05:1.97);i++){
         sim.step(1/hz,key,true);
         if(sign<0?uNow()>right+ramp.length+.061:uNow()<right-.526)break;
       }
       if(!pass(player.x,player.y)||(sign>0?uNow()>right-.525||Math.abs(player.floor-.673)>.01:uNow()<right+ramp.length+.06))
         fail('ramp',d,hz,key,sign,uNow(),player.floor);
       player.yaw-=180;
     }
     roundTrips++;
   }
 }
 for(const u of [left+.114,right-.114])assert(!pass(...position(u,-2.749)),'missing pillar');
 for(const d of [-2.418,-2.03,-1.69])assert(!pass(...position(centre,d)),'missing handrail');
 for(const d of [ramp.start,ramp.end])for(let u=right+.077;u<right+6.43;u+=.127)
   assert(!pass(...position(u,d)),'missing ramp rail');
 assert(heads<6.5,'no overhead geometry sampled');
 console.log({zone,samples,minHeadroom:heads,roundTrips,errors});
 assert.equal(errors,0);
}
