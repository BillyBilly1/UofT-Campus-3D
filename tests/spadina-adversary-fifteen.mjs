// Freeze R14's unbacked-pane probes before comparing with R15. No generated
// asset is edited. Aim each extra shot at the actual glass hit, retaining
// the original ray if its eye is reachable.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
const {pass,height}=load('Campus'),base='qa/spadina-adversary/',src=base+'facades14/',dst=base+'facades15/';
const read=k=>JSON.parse(fs.readFileSync(src+k+'.json','utf8')),write=(f,q)=>fs.writeFileSync(f+'.json',JSON.stringify(q,null,2)+'\n');
fs.mkdirSync(dst+'dupont',{recursive:true});
const groups=Object.fromEntries(read('rays').map(t=>[t.key,t.groups]));
const rows=read('firsthit').filter(t=>['empty','far'].includes(t.state)&&t.pane&&groups[t.key]?.includes(t.pane.group));
const prev=Object.groupBy(rows,t=>t.key),jobs=[];
for(const [key,list] of Object.entries(prev)){
 const w=([x,y,z])=>pass(x,y)&&Math.abs(z-height(x,y)-1.65)<.35;
 const byScore=t=>t.glass*(w(t.o)?10:1)*(t.state==='empty'?2:1)/(1+Math.abs(t.len-t.pane.l));
 const sorted=list.sort((a,b)=>byScore(b)-byScore(a));
 const primary=sorted[0],targets=[primary];
 if(['alink141141','alink141162','alink140124','alink140196','h137000','h136444s3u0','a359946','a359950'].includes(key)){
  const second=list.find(t=>Math.abs(t.pane.point[2]-primary.pane.point[2])>1.41);if(second)targets.push(second);
 }
 for(const [i,t] of targets.entries()){
  const a=[...t.o],p=t.pane.point;
  const id='r15-'+key+'-void'+i,view=a.concat(p).map(v=>+v.toFixed(4));
  jobs.push({key,id,view,from:t.id,free:pass(...a),street:w(a),r14:t});
 }
}
for(const [key,no,x,y,n] of [['alink141141s0u1',437,166.605,-453.007,-1],['alink141245s0u1',351,166.693,-695.22,-1],['alink140656s2u0',368,126.945,-732.92,1]]){
 for(const [label,d,v,z] of [['door',3.67,0,1.42],['rake',4.13,2.76,2.22]]){
  const dx=x+n*d,dy=y+v;
  const view=[dx,dy,height(dx,dy)+1.65,x,y, z].map(t=>+t.toFixed(4));
  jobs.push({key,id:'r15-'+key+'-'+no+label,view,free:pass(dx,dy),street:true});
 }
}
write(dst+'additions',jobs);write('/tmp/spcity/inspector15',Object.fromEntries(jobs.map(j=>[j.id,j.view])));
for(const k of ['extra','views','dupont-paths','dupont/inventory','dupont/paths','dupont/massing','one-address','south14','south-portals','green-place','massing','paths','survey-351','near-neighbours','corrections','changed-entrances','changed-paths','sightlines','difficult'])if(fs.existsSync(src+k+'.json'))write(dst+k,read(k));
write(dst+'more',[...read('more'),...jobs]);
console.log('keys',Object.keys(prev).length,'views',jobs.length,'reachable',jobs.filter(t=>t.free).length,'street',jobs.filter(t=>t.street).length,'extra',jobs.filter(t=>!t.free).map(t=>t.id));
