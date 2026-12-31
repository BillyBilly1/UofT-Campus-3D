// Build-time partition of exposed ground and door finishes. The survey
// identifies *where to check*, never supplies substitute geometry.
// Require two real static horizontal surfaces at the given public level.
// Bearings, tags and bounds must match before clipping the original UVs.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {east,north} from '../../src/simulation/spadina-origin.js';
import {V} from '../../src/engine/geometry/math.js';
import {inlays} from '../../src/world/campus/streets/inlays.js';

export function scopesFrom(samples) {
  const names=[],fields=new Map();
  const key=n=>{let i=names.indexOf(n); if(i===-1){i=names.length;names.push(n);}return i;};
  for(const q of samples){
    if(!q.open||!(q.area>.0001)||Math.abs(q.z)>3)continue;
    const [a,b]=q.tags;
    const ids=[key(q.source),a,key(q.target),b];
    const k=ids.join(',');
    if(!fields.has(k))fields.set(k,[...ids,[]]);
    if(q.ga[0]!==q.gb[0])continue;
    const shift=q.ga[0]==='H';
    fields.get(k)[4].push([q.z,...q.bounds.map((t,j)=>shift?+(t-(j%2?north:east)).toFixed(4):t)]);
  }
  return {names,fields:[...fields.values()]};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const data=scopesFrom(JSON.parse(readFileSync(process.argv[2])));
  writeFileSync(process.argv[3],JSON.stringify(data)+'\n');
}
const survey=JSON.parse(readFileSync(new URL('../../assets/Campus/survey/finish-levels.json',import.meta.url)));
// The mask must not extend beyond the uncovered public interval. A
// single background triangle can also run all the way under a building.
function localPolygon(triangle,[,l,b,r,t]){
  let p=triangle;
  for(const side of [a=>a.x-l+.0002,a=>r-a.x+.0002,a=>a.y-b+.0002,a=>t-a.y+.0002]){
    const next=[];
    for(let j=0;j<p.length;j++){
      const a=p[j],q=p[(j+1)%p.length],s=side(a),u=side(q);
      if(s>=0)next.push(a);
      if(s*u<0){
        const k=s/(s-u);
        next.push(new V(a.x+(q.x-a.x)*k,a.y+(q.y-a.y)*k,a.z));
      }
    }
    if(next.length<3)return;
    p=next;
  }
  return p;
}
// Count the footprint of each continuous finish once per group and level.
// Higher faces win in the submillimetre band. At equal Z keep small insets
// (stone flags, thresholds, rails) over larger backing fields. Stable ties
// give the same choice independent of authoring or tile order.
export function finishCuts(src,groups,visit,recut,spec=survey) {
  const {names,fields}=spec,bins=names.map(()=>new Map());
  function register(a,ta,b,tb,windows){
    const key=b+'/'+tb;
    const row=bins[a];
    if(!row.has(ta))row.set(ta,{peers:new Map(),windows:[]});
    const data=row.get(ta);
    data.peers.set(key,windows);data.windows.push(...windows);
  }
  for(const [a,ta,b,tb,w] of fields){
    register(a,ta,b,tb,w);
    if(a!==b||ta!==tb)register(b,tb,a,ta,w);
  }
  const index=new Map(names.map((label,i)=>[label,i]));
  const records=new Map(), changes=new Map(), ledger=[];
  for(let i=0;i<groups.length;i++){
    const [label,start]=groups[i],a=index.get(label);
    if(a==null)continue;
    const range=bins[a];
    visit(src,start,groups[i+1]?.[1]??src.length,undefined,(j,p,tag,color)=>{
      const data=range.get(tag);
      if(!data)return;
      const z=p[0].z,l=Math.min(...p.map(q=>q.x)),r=Math.max(...p.map(q=>q.x));
      const b=Math.min(...p.map(q=>q.y)),t=Math.max(...p.map(q=>q.y));
      if(!data.windows.some(([h,x,y,u,v])=>Math.abs(h-z)<.0005&&x<r+.001&&u>l-.001&&y<t+.001&&v>b-.001))return;
      const code=[a,tag,color,z].join('/');
      if(!records.has(code))records.set(code,{label,code,z,tag,color,area:0,owner:a+'/'+tag,peers:data.peers,faces:[]});
      const f=records.get(code);
      f.faces.push([j,p]);
      const [A,B,C]=p;
      f.area+=.5*((B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x));
    },true);
  }
  const byRank=[...records.values()].sort((a,b)=>b.z-a.z||a.area-b.area||a.code.localeCompare(b.code));
  for(let i=0;i<byRank.length;i++){
    const f=byRank[i],map=inlays();
    let present=false;
    for(let k=i-1;k>=0;k--){
      const g=byRank[k];
      if(g.z-f.z>=.0004)break;
      if(!f.peers.has(g.owner))continue;
      for(const window of f.peers.get(g.owner)){
        if(Math.abs(window[0]-f.z)>.0005||Math.abs(window[0]-g.z)>.0005)continue;
        for(const [,t] of g.faces){
          const polygon=localPolygon(t,window);
          if(!polygon)continue;
          map.add(polygon,2);
          present=true;
        }
      }
    }
    if(!present)continue;
    let faces=0,removed=0,witness=null;
    for(const [j,p]of f.faces){
      const cut=recut(src,j,p,map);
      if(!cut)continue;
      changes.set(j,cut.out);
      removed+=cut.removed;faces++;
      if(!witness)witness=[p[0].x,p[0].y,p[0].z];
    }
    if(faces)ledger.push({type:'finish-partition',name:f.label,tag:f.tag,colour:f.color.toString(16),witness,faces,removed});
  }
  return {changes,ledger};
}
