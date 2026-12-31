// Reconstruct each pavement axis independently from the site ring.
// Keep market trade units separate from the adjacent host lot's views.
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {load} from './access-audit.mjs';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades19',dir=join(base,'east');
const mod=k=>import(pathToFileURL(resolve(process.env.NEW_WORLD||'.','src/world/campus/spadina-link/'+k+'.js')));
const {sites}=await mod('survey'),{eastBays}=await mod('kensington-east-plan'),{linkEntries}=await mod('plan');
const {pass,height}=load('Campus');
const read=p=>JSON.parse(fs.readFileSync(p)),write=(k,v)=>fs.writeFileSync(join(dir,k+'.json'),JSON.stringify(v,null,2)+'\n');
const ref=read('qa/spadina-adversary/facades18/inventory.json').find(t=>t.id===137502).ring.map(([x,y])=>[152.17+x,-961.01+y]);
const entries=[],poses={},old=process.env.NEW_WORLD;
for(const [id,i] of [[140625,0],[140620,4],[137502,3]]){
 const queen=id===137502,[h,ring]=queen?[10.29,ref]:sites[id];
 const [x,y]=ring[i],[a,b]=ring[(i+1)%ring.length],w=Math.hypot(a-x,b-y),ux=(a-x)/w,uy=(b-y)/w,nx=uy,ny=-ux;
 const banks=queen?[2.182,7.369,12.269,18.39].map((x,j)=>({no:(j%2?'door':'fixed')+(j+1),x,d:j%2?.082:.157,a:x-(j%2?1.019:1.09),b:x+(j%2?1.019:1.09)})):eastBays(id,i,w);
 for(const g of banks){
  const {no,x:s,a:l,b:r,d:depth,stairs}=g;
  const key=queen?'h137502s3u0':'alink'+id,cx=x+s*ux,cy=y+s*uy;
  if(!queen&&!linkEntries.some(t=>+t.id===id&&String(t.no)===no&&Math.hypot(t.x-cx-.724*nx,t.y-cy-.724*ny)<.001))throw Error('axis '+id+'/'+no);
  const views=[];
  for(const [name,dist,side,target] of [['front',6.976,0,2.581],['near',2.188,stairs?.17:1.031,stairs?1.84:1.47],['rake',8.34,-4.516,Math.min(4.2,h*.56)]]){
   const candidates=[];
   for(const u of [1,.93,.854,.76,1.186])for(const v of [side,-side,side*.7,-side*.7,.176,-.176]){
    const X=cx+dist*u*nx+v*ux,Y=cy+dist*u*ny+v*uy;
    const clear=pass(X,Y);
    candidates.push({X,Y,clear});
   }
   const {X,Y,clear}=candidates.find(t=>t.clear)||candidates[0];
   const k=['r19',key,id,no,name].join('-');
   poses[k]=[X,Y,height(X,Y)+1.63,cx,cy,target].map(t=>+t.toFixed(5));
   if(!clear)console.log('check',k,X,Y);
   views.push(k);
  }
  entries.push({key:(queen?'queen':'east')+id+'-'+no,id,no,x:cx-depth*nx,y:cy-depth*ny,nx,ny,width:r-l,depth,stairs,wall:[cx,cy],views});
 }
}
if(entries.length!==13||Object.keys(poses).length!==39)throw Error('Missing eastern openings');
if(old)write('proposed',entries);else write('doors',entries);
write('views',poses);
console.log(entries.length,Object.keys(poses).length);
