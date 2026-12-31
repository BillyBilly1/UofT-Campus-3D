// Use the packed triangles independently of the height and collision rules.
// Platforms on different levels occupy the same parcel at 162–166A.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {campusTriangles} from '../tools/campus-triangles.js';
import {load} from './access-audit.mjs';
import {arcadeSteps,arcadePoint} from '../src/simulation/spadina-arcade.js';
import {east,north} from '../src/simulation/spadina-origin.js';
const theta=Math.atan2(27.12,.13),ux=Math.cos(theta),uy=Math.sin(theta);
for(const zone of process.argv.slice(2).length?process.argv.slice(2):['Chinatown','Campus']){
 const city=zone==='Campus',dx=city?east:0,dy=city?north:0;
 const {sim,pass,height,meta}=load(zone),player=sim.player.p;
 const position=(s,d)=>{const [x,y]=arcadePoint(s,d);return [x+dx,y+dy];};
 const [ax,ay]=position(0,0);
 const groups=JSON.parse(read('.cache/'+(city?'Campus-market':'Chinatown')+'-groups.json'));
 const group=groups.find(x=>x.name.includes('160–166 Spadina'));
 assert(group&&group.bounds[2]<-1.25,'no cellar in '+zone);
 const cells=new Map(group.spans.map(([k])=>[k,null]));
 const tiles=[];
 const data=f=>read(f.replace('/Campus/','/'+zone+'/'),'utf8');
 for(const {p,indices}of campusTriangles(data,meta,cells)){
   for(let i=0;i<indices.length;i+=3){
     const n=indices[i]*3,m=indices[i+1]*3,k=indices[i+2]*3;
     const a=p[n],b=p[n+1],z=p[n+2],r=p[m]-a,s=p[m+1]-b,t=p[k]-a,u=p[k+1]-b;
     const det=r*u-s*t;
     if(Math.abs(det)<1e-8||a+Math.max(0,r,t)<dx-27.6||a+Math.min(0,r,t)>dx-21.84||
       b+Math.max(0,s,u)<dy-470||b+Math.min(0,s,u)>dy-453||Math.min(z,p[m+2],p[k+2])>3.56)continue;
     tiles.push({a,b,z,r,s,t,u,det,h:p[m+2]-z,j:p[k+2]-z});
   }
 }
 let errors=0,samples=0,heads=Infinity,roundTrips=0;
 const fail=(...m)=>{if(errors++<6)console.log(...m)};
 for(const f of arcadeSteps){
   const {nose,l,r,depth,run,rise,count}=f;
   const probes=[l+.36,(l+r)/2-.168,(l+r)/2,(l+r)/2+.168,r-.36];
   for(const x of probes){
     const [sx,sy]=position(x,nose);
     const line=tiles.filter(({a,b,r,s,t,u})=>{
       const dist=(a-sx)*ux+(b-sy)*uy;
       return dist+Math.min(0,r*ux+s*uy,t*ux+u*uy)<.002 &&
         dist+Math.max(0,r*ux+s*uy,t*ux+u*uy)>-.002;
     });
     for(let d=nose-.1885;d<depth-.475;d+=.005){
       if(Math.abs((d-nose)/run-Math.round((d-nose)/run))*run<.0003)continue;
       const [px,py]=position(x,d),g=height(px,py);
       const expected=.14+Math.min(count,Math.max(0,1+Math.floor((d-nose)/run)))*rise;
       let floor=-100,ceil=100;
       for(const {a,b,z,r,s,t,u,det,h,j}of line){
         const v=((px-a)*u-(py-b)*t)/det,w=((py-b)*r-(px-a)*s)/det;
         if(v<-.00001||w<-.00001||v+w>1.00001)continue;
         const h0=z+h*v+j*w;
         if(h0<expected+.025)floor=Math.max(floor,h0);
         else ceil=Math.min(ceil,h0);
       }
       if(Math.abs(floor-expected)>.012||Math.abs(g-expected)>.012||!pass(px,py)||ceil-expected<2.02)
          fail('support or clearance',zone,x,d,g,expected,floor,ceil,pass(px,py));
       heads=Math.min(heads,ceil-expected);samples++;
     }
     assert(!pass(...position(x,depth+.01)),'glass or jamb must stop the player');
     for(const hz of [6,12,24,30,37,60,120,144])for(const key of [1,257]){
       const [px,py]=position(x,nose-.392);
       Object.assign(player,{x:px,y:py,pitch:0,yaw:theta*180/Math.PI+90,floor:height(px,py)});
       for(const sign of [1,-1]){
         const duration=key===1?3.02:.89;
         for(let i=0;i<hz*duration;i++){
           sim.step(1/hz,key,true);
           const d=(player.y-ay)*ux-(player.x-ax)*uy;
           if(sign<0&&d<nose-.092)break;
           if(d>depth-.187)fail('crossed door',x,hz,key,d);
         }
         const d=(player.y-ay)*ux-(player.x-ax)*uy;
         if(!pass(player.x,player.y)||(sign>0?d<depth-.643||Math.abs(player.floor-(.14+count*rise))>.01:d>nose-.091))
           fail('movement',x,hz,key,sign,d,player.floor);
         player.yaw-=180;
       }
       roundTrips++;
     }
   }
 }
 console.log({zone,samples,heads,roundTrips,errors});
 assert.equal(errors,0);
}
