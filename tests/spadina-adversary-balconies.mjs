// Reconcile long rays in front of 22/34 Walmer with physical railing
// panels. A background building beyond a balcony is a normal result.
import fs from 'node:fs';
import {join} from 'node:path';
const dir=process.env.EVIDENCE??'qa/spadina-adversary/facades15';
const read=k=>JSON.parse(fs.readFileSync(join(dir,k+'.json')));
const inv=read('inventory'),out=[];
const bodies=[...inv,...read('dupont/inventory'),...read('verge/inventory')];
const close=x=>Math.round(x*100000)/100000;
for(const name of ['firsthit','repeated14',...(/facades(?:1[6789]|2[0-9])$/.test(dir)?['repeated15']:[]),...(dir.endsWith('facades20')?['repeated16','repeated17','repeated18','repeated19']:dir.endsWith('facades19')?['repeated16','repeated17','repeated18']:dir.endsWith('facades18')?['repeated16','repeated17']:dir.endsWith('facades17')?['repeated16']:[])]){
 for(const [i,t] of read(name).entries()){
   if(!['empty','far'].includes(t.state))continue;
   const q=bodies.find(a=>a.key===t.key||a.pieces?.some(v=>v.key===t.key));
   const r={source:name,index:i,key:t.key,shot:t.id,state:t.state,glass:t.pane,reverse:t.rev,front:t.front,balcony:false};
   out.push(r);
   if(!q)continue;
   let [x,y,z]=t.pane.point;
   if(q.zone==='Chinatown'){x-=152.17;y+=961.01}
   const planes=[];
   for(const [j,[a,b]] of q.ring.entries()){
     const [u,v]=q.ring[(j+1)%q.ring.length],w=Math.hypot(u-a,v-b);
     if(w<.001)continue;
     const e=((x-a)*(u-a)+(y-b)*(v-b))/w,f=((x-a)*(v-b)-(y-b)*(u-a))/w;
     const s=Math.hypot(f,Math.max(0,-e,e-w));
     planes.push({edge:j,along:close(e),outward:close(f),distance:close(s)});
     if(q.id===137831&&j===6&&Math.abs(f-1.223)<.002){
       const level=Math.floor((z-3.733)/((q.h-3.733)/6)),base=3.733+level*(q.h-3.733)/6;
       const k=Math.floor((e-.198)*10/(w-.396)),left=.198+k*(w-.396)/10;
       const margin=Math.min(e-left-.012,left+(w-.396)/10-.012-e);
       if(k>=0&&k<10&&level>=0&&level<6&&margin>-.002&&z>=base+.154&&z<=base+.943)
         r.balcony={edge:j,bay:k,floor:level+2,surface:close(f),planeError:close(f-1.223),edgeClearance:close(margin),bottom:close(base+.156),top:close(base+.941)};
     }
     if(![359946,359950].includes(q.id)||w<1.062)continue;
     const n=q.id===359946?6:8,step=w/Math.max(1,Math.round(w/3.53)),k=Math.floor(e/step);
     if(step<=2.85||e<0||e>w||(q.id===359950?j===18:k%3!==1))continue;
     const pitch=(q.h-.2)/n,level=Math.floor((z-.2)/pitch),low=level*pitch+.371;
     const margin=step*.319+.298-Math.abs(e-(k+.5)*step);
     if(level<1||level>=n||z<low-.002||z>low+.835||margin<-.002||Math.abs(f-1.193)>.002)continue;
     r.balcony={edge:j,bay:k,floor:level+1,surface:close(f),planeError:close(f-1.193),edgeClearance:close(margin),bottom:close(low),top:close(low+.833)};
   }
   r.nearest=planes.sort((a,b)=>a.distance-b.distance)[0];
 }
}
fs.writeFileSync(join(dir,'glass-uses.json'),JSON.stringify(out,null,2)+'\n');
for(const [name,g] of Object.entries(Object.groupBy(out,t=>t.source))){
 const rail=g.filter(t=>t.balcony);
 console.log(name,g.length,rail.length,Math.max(...rail.map(t=>Math.abs(t.balcony.planeError))));
 for(const [k,list] of Object.entries(Object.groupBy(g.filter(t=>!t.balcony),t=>t.key)))console.log(k,list.length, list[0].nearest);
}
