// Read-only reconciliation of whole-street and selective reviews. Group by
// survey owner, not postal code. A single corner shop may have two addresses.
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {list} from '../src/simulation/campus/locations.js';
const base='qa/spadina-adversary';
const read=name=>JSON.parse(readFileSync(join(base,name),'utf8'));
const prior=read('recheck/review.json'), current=read('facades9/review.json');
const interim=new Map(read('facades8/review.json').map(row=>[row.key,row]));
const massing=new Map(read('facades9/massing.json').rows.map(r=>[r.owner,r]));
const byKey=new Map(current.map(r=>[r.key,r]));
const chosen=prior.filter(r=>r.road.startsWith('Spadina')&&r.status==='退回');
if(chosen.length!==byKey.size||chosen.some(r=>byKey.get(r.key)?.owner!==r.owner))throw Error('Incomplete rematch');
function photo(path,caption){
  if(!existsSync(join(base,path)))throw Error('Missing photograph '+path);
  return {path,caption};
}
function nearest(x,y){
  let d=Infinity, m;
  list.forEach(({pose},i)=>{
    const gap=Math.hypot(x-pose.x,y-pose.y);
    if(gap<d){ d=gap; m=i+1; }
  });
  return [m,Math.round(d)];
}
const houses=Object.entries(Object.groupBy(prior.filter(r=>r.key!=='auc'),r=>r.owner)).map(([id,items])=>{
  const root=items.find(r=>r.key===id);
  const [x,y]=root.target.split(',').map(Number);
  if(!Number.isFinite(x+y))throw Error('Invalid position for '+id);
  const records=items.sort((a,b)=>Number(b.key===id)-Number(a.key===id)).map(r=>{
    const n=byKey.get(r.key);
    const photos=[photo('recheck/'+r.image,'第七版 · '+r.status)];
    if(n){
      const mid=interim.get(r.key);
      photos.push(photo('facades8/'+mid.views[0].path,'第八版 · '+mid.status));
      photos.push(...n.views.map((v,i)=>photo('facades9/'+v.path,'第九版 · '+(i===0?'同机位':i===1?'斜视':v.id.startsWith('clear-')?'补拍':'附加角度'))));
    }
    else if(r.side)photos.push(photo('recheck/'+r.side,'第七版 · 斜视'));
    return {key:r.key,title:r.label,street:r.road,type:r.role,photos,decision:n?.status??r.status,
      note:n?.note??r.reason,before:n?interim.get(r.key).note:null,links:n?[n.map,n.panorama,n.city]:null};
  });
  return {id,y,area:root.source,place:nearest(x,y),survey:massing.get(id),records};
}).sort((a,b)=>b.y-a.y);
const tpl=readFileSync(new URL('./spadina-houses.html',import.meta.url),'utf8');
writeFileSync(join(base,'houses.html'),tpl.replace('__HOUSES__',()=>JSON.stringify(houses).replaceAll('<','\\u003c')));
console.log(houses.length,'groups',houses.reduce((n,h)=>n+h.records.length,0),'observations',current.length,'rematched');
