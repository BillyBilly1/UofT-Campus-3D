// Add slant views of all new west-side doors and recover the actual
// construction survey as a separate cohort. Do not alter the original 541.
import fs from 'node:fs';
import {sites} from '../src/world/campus/spadina-link/survey.js';
const base='qa/spadina-adversary/',d=base+'facades14/',src=base+'dupont12/';
const read=k=>JSON.parse(fs.readFileSync(k+'.json')),write=(f,q)=>fs.writeFileSync(d+f+'.json',JSON.stringify(q,null,2)+'\n');
const update=read(src+'revision14'),old=read(base+'facades13/dupont/inventory');
write('green-place',{key:'alink140658',zone:'Campus',ring:sites[140658][1],label:'161 Baldwin / 20 St Andrew · Green P',id:140658,h:sites[140658][0]});
const jobs={},supplement=read(src+'retakes14');
for(const q of update.filter(t=>t.key.startsWith('a13'))){
 const [entry]=q.entries;
 const {x,y}=entry.entry;
 jobs['wi14-'+q.key+'-rake']=[x+3.218,y+4.394,1.781,x,y,1.914];
}
for(const [id,tag,view]of[
 ['a357464','rake',[-184.28,1574.82,1.772,-191.72,1581.361,2.87]],
 ['a358035','rake',[-158.54,1573.24,1.758,-164.98,1578.05,1.96]],
 ['a358044','rake',[-164.15,1572.92,1.772,-159.291,1578.04,1.92]],
 ['a358888','rake',[-148.97,1578.24,1.774,-147.13,1586.83,4.099]],
 ['a357670','535',[-157.13,1531.08,1.784,-153.177,1533.295,1.647]],
 ['a1319088881','limit',[-205.61,1550.813,1.712,-213.047,1550.23,1.21]],
 ['a357670','south',[-161.79,1533.641,1.768,-161.608,1529.11,.97]],
 ['a358888','roof',[-175.39,1602.14,18.595,-162.1,1595.49,4.398]]
])jobs['wi14-'+id+'-'+tag]=view;
fs.writeFileSync('/tmp/spcity/west14-inspector.json',JSON.stringify(jobs)+'\n');
const alias=q=>q.entries[0]?[-q.entries[0].k.x,-q.entries[0].k.y]:[0,-1];
const faces=q=>{
 const [nx,ny]=alias(q),ring=q.ring;
 const fs=ring.map(([x,y],i)=>{
 const [a,b]=ring[(i+1)%ring.length],w=Math.hypot(a-x,b-y);
 const ux=(a-x)/w,uy=(b-y)/w;
 return {i,w,x:(x+a)/2,y:(y+b)/2,nx:uy,ny:-ux,ux,uy,road:q.entries[0]?.road||'Dupont St',s:uy*nx-ux*ny};
 });
 const first=q.entries[0]?.entry;
 const score=f=>f.s<.99?-1000:f.w-(first?Math.hypot(f.x-first.x,f.y-first.y):0);
 return fs.sort((a,b)=>score(b)-score(a))[0];
};
const all=old.filter(t=>t.id!==359994).concat(update.map(q=>{
 const id=+q.key.slice(1);
 return {key:q.key,id,h:q.eave,ring:q.ring,label:q.label,base:0,source:'Dupont',zone:'Campus',box:q.bounds,pieces:[],face:faces(q),group:q.label,pose:supplement.find(t=>t.key===q.key).pose};
}));
console.log('new angles',Object.keys(jobs).length,'west',all.length,all.map(q=>[q.key,q.face.w.toFixed(1),q.face.s?.toFixed(3)]));
const paths=read(src+'doorPaths14').filter(q=>all.some(t=>t.id===q.id));
if(paths.length!==17||all.length!==15)throw Error('Updated lot count');
write('dupont/inventory',all);write('dupont/paths',paths);write('dupont-paths',paths);
