import fs from 'node:fs';
import {load} from './access-audit.mjs';
const {height,pass}=load('Campus');
const old='qa/spadina-adversary/facades10/',dest='qa/spadina-adversary/facades11/',read=k=>JSON.parse(fs.readFileSync(old+k+'.json')),docs=read('review'),doors=read('paths'),links=read('linkwalk').checks;
let res=[],known=new Set(docs.map(q=>q.key));
function put(key,x,y,a,b,suffix='gate',z=null,h=1.91){
 if(!known.has(key))throw Error(key);
 const out=[x,y,z??(height(x,y)+1.65),a,b,h].map(t=>+t.toFixed(3));
 const id='r11-'+key+'-'+suffix;
 if(!out.every(Number.isFinite)||res.some(q=>q.id===id))throw Error(id);
 res.push({id,key,view:out,free:pass(x,y),street:z===null});
}
function pair(key,u,v,dx,dy,dist=5,suffix=''){
 for(const [h,k] of [[0,'front'],[.7,'side']]){
 let choices=[];
 for(let d of [dist,4,6,8,10,13,16,19,21,26,31]){
 for(let s of h===0?[0,.16,-.16]:[h,-h,.95,-.95,.48,-.48]){
 let x=u+dx*d-dy*s*d,y=v+dy*d+dx*s*d;
 if(!pass(x,y)||height(x,y)>.94)continue;
 let hit=0;
 for(let j=1;j<26;j++){
 const t=j/30;
 if((1-t)*d>3.31&&!pass(x+t*(u-x),y+t*(v-y)))hit++;
 }
 choices.push({x,y,d,score:hit*12+Math.abs(d-dist)+Math.abs(Math.abs(s)-h)*7});
 }}
 let q=choices.sort((a,b)=>a.score-b.score)[0];
 if(q)put(key,q.x,q.y,u,v,suffix+k,null,1.62+q.d*.12);
 else put(key,u+dx*10-dy*7*h,v+dy*10+dx*7*h,u,v,suffix+k,12.5,4.25)
 }
}
for(const key of ['a357819','a357291','a357761','a357088','a358004','a357349','a357976','a359830','a359848']){
 let direct=doors.filter(p=>'a'+p.id===key);
 if(!direct.length){console.log('no path',key);continue;}
 for(const [i,t] of direct.entries())pair(key,t.entry.x,t.entry.y,-t.k.x,-t.k.y,4.75,''+i);
}
for(let [key,data] of Object.entries({
 a139579:[125.84,-320.29,1,0,3.5],a139582:[124.7,-342.505,1,0],a141690:[208.85,-410.08,0,1,3.3],a358053:[74.31,781.84,1,0],
 a141686:[205.4,-437.15,-1,0],a139091:[87.57,215.61,0,-1],a138813:[201,198,-1,0],
 h140694:[66.13,-1175.48,-1,0,15],h141452:[187.25,-1173,0,1,7],h140781:[31.15,-1291.34,0,1,17],
 h140765:[26.1,-1361.5,-1,0,13],h140764:[27.98,-1366.07,-1,0,14],h136425:[65.52,-1549.01,0,1,16],h136426:[83.11,-1549.08,0,1,16],
 h141303:[336.11,-931.18,0,-1,8],h140677:[80.3,-1033,-1,0,9],
 hS493South:[193.32,-976.062,0,1,5],alink140469:[104.75,-538,0,1],alink140476:[100.49,-547,0,-1],
 h140711:[32.166,-1213.29,1,0,6]
})){
 if(key==='a138813'||key==='h140711'){
 let q=read('more').find(t=>t.id==='east-a138813-gradlobby');
 if(key==='h140711')q=read('extra').find(t=>t.id==='inspect-origin-h140711');
 const [x,y,,u,v]=q.view,l=Math.hypot(x-u,y-v);data=[u,v,(x-u)/l,(y-v)/l,7];
 }
 if(known.has(key))pair(key,...data);
}
for(const key of ['alink141160','alink141263','alink141156']){
 const e=links.find(q=>q.key.startsWith(key)),ang=e.yaw*Math.PI/180;
 pair(key,e.x,e.y,-Math.cos(ang),-Math.sin(ang),7);
}
for(const key of ['h141055','h141068','h141074','h141267','h141298','h140677','h140781','h136425','h136426','h141354','h140765','h140764','h141303']){
 const t=read('sightlines').find(t=>t.key===key),[, , ,u,v]=t.old;
 put(key,u+12,v-10,u,v,'mass',23,4);
}
const byId=Object.fromEntries(res.map(t=>[t.id,t.view]));
fs.writeFileSync('/tmp/spcity/inspector11.json',JSON.stringify(byId)+'\n');
fs.writeFileSync(dest+'corrections.json',JSON.stringify(res,null,2)+'\n');
console.log(res.length,'additional',res.filter(q=>q.street).length,'street',res.filter(q=>q.street&&!q.free).length,'blocked');
