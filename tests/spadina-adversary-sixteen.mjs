// Freeze R15 cameras separately. Inspect the steel patio, the true east facade
// of 353, exposed pane edges and two address mismatches from public approaches.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
const {pass,height}=load('Campus'),root='qa/spadina-adversary/',src=root+'facades15/',dst=root+'facades16/';
const read=k=>JSON.parse(fs.readFileSync(src+k+'.json','utf8')),write=(f,q)=>fs.writeFileSync(f+'.json',JSON.stringify(q,null,2)+'\n');
const shots=[],poses=read('more');
const street=(key,name,x,y,u,v,h=1.71,eye=0)=>{
  const z=eye||height(x,y)+1.65;
  const pos=[x,y,z,u,v,h].map(a=>+a.toFixed(4));
  const free=pass(x,y);
  shots.push({key,id:'r16-'+key+'-'+name,view:pos,free,street:free&&Math.abs(z-height(x,y)-1.65)<.35});
};
for(const n of ['dupont','verge'])fs.mkdirSync(dst+n,{recursive:true});
for(const k of ['extra','views','dupont-paths','dupont/inventory','dupont/paths','dupont/massing','verge/inventory','verge/massing','one-address','south14','south-portals','green-place','massing','paths','survey-351','near-neighbours','corrections','changed-entrances','changed-paths','sightlines','difficult'])
 if(fs.existsSync(src+k+'.json'))write(dst+k,read(k));
const source='a138454',clinic='a138457',lobby='a138456';
street(source,'steel',126.21,509.125,124.717,508.953,1.162);
street(source,'north',126.546,513.121,124.717,510.311,1.35);
street(source,'entry',126.734,503.761,122.952,503.842,1.451);
street(source,'blade',125.817,500.321,123.831,502.394,1.986);
street(source,'corner',130.642,517.859,121.215,506.246,2.451);
street(source,'aerial',134.86,498.46,121.124,503.228,1.015,12.59);
street(clinic,'rail',126.457,494.81,124.671,494.933,1.12);
street(clinic,'gateway',126.318,497.729,118.963,497.601,2.195);
street(clinic,'walk',126.582,490.244,124.534,505.371,1.391);
street(lobby,'cross',138.215,492.338,117.591,490.51,3.331);
const first='a1319088882';
street(first,'brunswick',-167.777,1538.435,-181.119,1538.429,4.399);
street(first,'stairs',-174.629,1543.851,-180.219,1543.655,2.363);
street(first,'jamb',-177.135,1542.164,-180.231,1543.615,1.35);
street(first,'blade',-174.688,1549.799,-181.033,1543.231,3.516);
street(first,'lower',-182.456,1549.215,-182.398,1545.344,1.491);
street(first,'row',-194.754,1564.912,-195.649,1545.214,4.981);
street(first,'upper',-181.788,1553.272,-181.839,1545.265,6.647);
for(const r of read('dupont/inventory').filter(o=>o.id>1e9&&o.key!==first)){
 const f=r.face;
 street(r.key,'upper',f.x,1552.784,f.x,f.y,6.482);
}
for(const key of ['a357776','a357809','a357833','a360020']){
 const f=read('verge/inventory').find(t=>t.key===key).face;
 street(key,'corner',f.x+f.ux*3.711+f.nx*5.845,f.y+f.uy*3.711+f.ny*5.845,f.x,f.y,2.312);
}
street('h136444','south',128.733,-1532.455,127.23,-1526.23,6.771);
street('h136444','balcony',132.854,-1526.817,127.235,-1526.23,7.463,7.258);
street('h140672s9u0','joint',131.351,-1037.889,127.478,-1037.981,1.952);
street('h140672s9u0','oblique',128.838,-1034.896,127.478,-1037.981,2.384);
street('h140647','corner',131.49,-913.793,126.334,-914.559,6.014);
street('h136578s2u0','shop',75.813,-1458.877,75.655,-1462.775,2.376);
street('a359818','east',184.547,1563.615,180.945,1561.552,1.987);
street('hScontextw76','side',79.552,-976.031,77.244,-979.65,3.273);
for(const q of read('screen').records.filter(q=>q.inView&&!q.balcony&&['empty','far'].includes(q.state)&&q.pane)){
 const key=q.key==='h140672'?'h140672s9u0':q.key;
 if(shots.some(r=>r.key===key&&r.from))continue;
 const [x,y,z]=q.o;
 street(key,'trace',x,y,...q.pane.point,z);
 const r=shots.at(-1);r.r15=q;r.from=q.id;
}
for(const key of ['alink141141s0u1','alink141245s0u1','alink140656s2u0']){
 const [x,y,z,u,v]=poses.find(q=>q.key===key&&q.id.startsWith('r15-')&&q.id.endsWith('door')).view;
 street(key,'stile',u+Math.sign(x-u)*1.257,v+.398,u,v,.819);
}
const all=[...poses,...shots];
const old=[...Object.values(read('views').Campus),...poses.concat(read('extra')).map(t=>t.view)].map(t=>t.join());
if(shots.some(q=>old.includes(q.view.join())))throw Error('repeated R15 camera');
write(dst+'additions',shots);
write(dst+'more',all);
write('/tmp/spcity/inspector16',Object.fromEntries(shots.map(t=>[t.id,t.view])));
console.log(shots.length,shots.filter(t=>!t.free).map(t=>t.id));
