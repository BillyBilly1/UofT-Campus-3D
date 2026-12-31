import fs from 'node:fs';
import {load} from './access-audit.mjs';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {porchFrames} from '../src/simulation/campus/crescent-houses.js';
const {pass,height}=load('Campus');
const base='qa/spadina-adversary/',src=base+'facades13/',dst=base+'facades14/';
const read=f=>JSON.parse(fs.readFileSync(f+'.json','utf8')),write=(f,q)=>fs.writeFileSync(dst+f+'.json',JSON.stringify(q,null,2)+'\n');
fs.mkdirSync(dst,{recursive:true});
const inv=read(src+'inventory'),paths=read(src+'paths'),pre=fs.readFileSync(src+'judgements.txt','utf8').trim().split('\n').map(l=>l.split(' '));
const jobs=read(base+'dupont12/retakes14').map(({key,id,pose:view})=>({key,id,view,free:pass(view[0],view[1]),street:view[2]<2.5}));
function add(key,tag,x,y,z,u,v,h){
 const view=[x,y,z??height(x,y)+1.65,u,v,h].map(v=>+v.toFixed(3));
 if(!view.every(Number.isFinite))throw Error(key);
 jobs.push({id:'r14-'+key+'-'+tag,key,view,free:pass(x,y),street:z==null});
}
function frame(key,tag,x,y,nx,ny,range,lateral=0,h=1.49,z){
 const at=(r,s)=>[x+r*nx+s*ny,y+r*ny-s*nx];
 const a=[at(range,lateral),at(range+.53,lateral*.66),at(range+1.68,-lateral)].find(p=>pass(...p))||at(range,lateral);
 add(key,tag,...a,z,x,y,h);
}
const J=read(base+'south10/doors14');write('south14',J);
for(const [key,v] of Object.entries(J)){
 for(const s of [0,1,-1])frame(key,'door'+(s+1),...v.campus,...v.normal,3.76,s*2.2,s===0?1.26:1.67);
}
for(const [i,p] of linkEntries.filter(q=>q.id===141141&&q.no==='433').entries()){
 const a=p.yaw*Math.PI/180,nx=-Math.cos(a),ny=-Math.sin(a),d=[.946,.102,.104][i]+.705;
 for(const s of [0,1,-1])frame('alink141141s0u3','door'+i+(s+1),p.x-d*nx,p.y-d*ny,nx,ny,2.63,s*1.52,s===0?1.12:1.74);
}
for(const p of porchFrames.slice(0,2)){
 const key=p.kind==='552'?'a137893':'a137859',d=p.kind==='552'?5.3:6.7;
 for(const s of [-1,0,1])frame(key,'path'+(s+1),p.x+2.98*p.b,p.y-2.98*p.a,p.b,-p.a,d-1.83,s*3.12,s===0?.16:.44);
 frame(key,'arch',p.x,p.y,p.b,-p.a,3.87,-1.7,3.51);
}
for(const [i,p] of paths.filter(q=>[359848,359830,359828,357086,357104,357110,357900,358491,357819,356981,357793,357787,357835,358469,360369].includes(q.id)).entries()){
 const side=i%2===0?1:-1;
 frame('a'+p.id,'head'+i,p.entry.x,p.entry.y,-p.k.x,-p.k.y,Math.max(4.08,p.yStart+1.29),side*1.36,p.id===357900?.34:3.32);
}
for(const key of ['a359848','a359830','a359828','a357086','a357104','a357110','a358491','a357787','a357835','a360369','a358469','acastle12','acastle13','a137831','a138457']){
 const {x,y,nx,ny,w}=inv.find(q=>q.key===key).face;
 for(const s of [-1,1])frame(key,'pane'+(s+1),x+s*ny*w*.243,y-s*nx*w*.243,nx,ny,5.11,s*1.94,key==='a358491'?5.17:2.51);
}
const queen=inv.find(q=>q.key==='h137000').pieces;
for(const p of queen.concat({key:'h137000s7u0',x:32.83-.225*(32.83-16.34),y:-501.3625,nx:-.006064,ny:.999982})){
 const {key,nx,ny}=p,x=p.x+152.17,y=p.y-961.01;
 for(const s of [-1,0,1])frame(key,'glare'+(s+1),x,y,nx,ny,s===0?4.53:5.72,s*3.51,s===0?1.34:5.35);
}
const points=[
 ['h137000s7u0','439',178.66,-1457.77,null,181.27,-1462.35,1.84],
 ['h137000','east',213.05,-1463.18,null,208.92,-1471.96,3.81],
 ['h137000','lane',203.22,-1488.02,6.37,191.71,-1487.73,3.91],
 ['h137000','corner',162.35,-1459.33,null,171.8,-1467.04,3.72],
 ['a359994','west',-141.31,1557,null,-158.53,1557,1.68],
 ['a359994','limit',-155.9,1547,1.824,-153.203,1543.906,1.96],
 ['a139579','jamb',127.85,-320.61,null,125.96,-320.19,.36],
 ['a139579','return',127.63,-318.997,null,125.96,-320.22,.44],
 ['alink140658','20',51.52,-791.17,null,51.63,-784.56,1.46],
 ['alink140658','161',77.71,-712.53,null,77.61,-721.43,1.24],
 ['alink140658','enter',51.64,-784.36,null,52.12,-770.7,1.26],
 ['alink140658','ramp',51.62,-765.68,null,58.83,-762.73,1.55],
 ['alink140658','cross',59.4,-754.11,null,61.22,-744.52,1.35],
 ['alink140658','toward',59.1,-736.31,null,78.92,-733.27,1.74],
 ['alink140658','exit',77.82,-728.78,null,77.9,-717.01,1.41]
];
for(const p of points)add(...p);
const v=read(src+'views').Campus;
for(const [key,tag] of pre.filter(([key,t])=>!'DL'.includes(t)&&!jobs.some(u=>u.key===key))){
 const [a,b,,x,y]=v[key],d=Math.hypot(x-a,y-b);
 frame(key,'close',x,y,(a-x)/d,(b-y)/d,3.91,-2.14,1.82);
}
for(const q of jobs.filter(q=>q.street&&!q.free)){
 const [x,y,,u,v,h]=q.view,dist=Math.hypot(u-x,v-y),nx=(x-u)/dist,ny=(y-v)/dist;
 let pos;
 for(let r=0;r<=24&&!pos;r+=.5)for(const j of [0,-1.2,1.2,2.5,-2.5,-4,4,-9,9]){
  const a=x+r*nx+j*ny,b=y+r*ny-j*nx;
  if(pass(a,b)){pos=[a,b];break}
 }
 if(pos){q.view=[...pos,height(...pos)+1.65,u,v,h].map(t=>+t.toFixed(3));q.free=pass(...q.view.slice(0,2))}
 else{q.street=false;q.view[2]=15}
}
const out=Object.fromEntries(jobs.map(q=>[q.id,q.view]));
if(Object.keys(out).length!==jobs.length)throw Error('duplicate');
console.log(jobs.length,'shots',jobs.filter(q=>q.street&&!q.free).map(q=>q.id));
fs.writeFileSync('/tmp/spcity/inspector14.json',JSON.stringify(out)+'\n');
write('additions',jobs);
