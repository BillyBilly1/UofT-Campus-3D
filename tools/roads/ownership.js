// Reconcile the city survey, block grounds and finished entrance floors
// *before* the guide, lighting and tile streams are derived. Restrict each
// claim to a named background. Roofs, glass, slopes, kerb faces, moving
// geometry and the lower faces of slabs never take part in these cuts.
import {finishCuts} from './planes.js';
import {V} from '../../src/engine/geometry/math.js';
import {inlays} from '../../src/world/campus/streets/inlays.js';

const rules = [
  // name of continuous backing, level (mm), eligible finishes on the
  // backing, higher priority streetscape or architectural surface.
  ['Neighbourhood / cross-street verges',95,[-6930],/UTSG \/ public path network/],
  ['UTSG / public path network',166,[222,224],/./],
  ['UTSG / public path network',151,[214],/Bahen Centre|CAMH|Woodsworth College|bpNichol Lane 100|Trinity \/ inner quad/],
  ['215 Huron / courts',174,[214],/Bahen \/ curved overhang/],
  ['Back Campus / limestone',124,[217],/Earth Sciences \/ punched/],
  ['Beverley · school-side walk',132,[217],/Heydon Park north yard/],
  ['Yonge St / west walk',180,[214],/Sultan and St Thomas Streets/],
  ['苏丹街与圣托马斯街',170,[214],/Bloor \/ roadbed/],
  ['UTSG / public path network',129,[213],/St Thomas Chancel|Sussex Avenue shared north lane/],
  ['Kensington / block ground',137,[214],/Oxford · Sonya/],
  ['Yonge St / east walk',180,[214],/Wellesley Station/],
  ['College at Bay / west loading lane',161,[214],/85 Grenville/],
  ['女王公园大道与布洛尔街口',196,[214],/Museum Station/],
  ['赫斯特楼低阶和东柱廊',183,[214],/Hearst east court/],
  ['苏丹街与圣托马斯街',179,[214],/56 Wellesley West/],
  ['University Avenue · ',190,[214],/Hospital entrances/],
  ['College / surveyed radii',156,[214],/Wallberg Memorial/],
  ['士巴丹拿南侧 奥古斯塔大道合作住宅',232,[214],/SQ2 courtyard/],
  ['Spadina South / Vanauley St road & walk',145,[214],/Vanauley Street \/ west tower/],
];
// Flush dressed stones, paving bands and entrance flags on a base of
// the same height. Keys are stable site names and *ordered* pairs of
// finishes. A higher floor, another lot and differently painted stones
// cannot trigger the rule. The low walls and soffits are left in place.
export const finishes=[
  ['Queen’s Park North / King Edward',0xaba5a1,0x827f7d],
  ['赫斯特楼低阶和东柱廊',0xa89b8b,0xb4a99c],
  ['Edward Johnson Building /',0x8e8b81,0xbcb1a1],
  ['Edward Johnson Building /',0xa59785,0xbcb1a1],
  ['D’Arcy · service lane',0x697842,0x768157],
  ['格伦莫里斯街四号剧场',0xb9ac96,0xe4d7bb],
  ['Queen’s Park / Ontario Legislative',0x895c50,0xb78d78],
  ['韦尔斯利街门牌石墙和车道',0x817469,0xb3a69a],
  ['士巴丹拿大道 · 123 D’Arcy',0x855638,0xb3a597],
  ['Woodsworth College / Peter F.',0xb6b2a5,0xa59f96],
  ['Hart House / upright stone',0x5b5248,0x958a7c],
  ['Trinity / south front',0x55514d,0x68615b],
  ['Bloor Annex / 398 Bloor',0x73635b,0xc8b69c],
  ['Bloor Annex / 398 Bloor',0x948276,0xc8b69c],
  ['Bloor Annex / 417 Bloor',0x777475,0xc4b2a1],
  ['Bloor Annex / 750 Spadina',0x777475,0xcabeb3],
  ['Bloor / side street return',0x136341,0xb3a597],
  ['Bloor / side street return',0x704639,0xe9e5dd],
  ['Bloor / side street return',0x777475,0xb3a597],
  ['Bloor / side street return',0x715b50,0x777475],
  ['韦尔斯利街七十七号阶梯',0xa89b8b,0xbdb6ab],
  ['鲍德温阶梯',0x878380,0xb3a597],
  ['McLennan / Huron Street',0xaca79e,0xbfb7a8],
  ['University College / garden front',0xad9e87,0xbeb099],
  ['Physical Geography Building',0x8e7962,0xb5ada0],
];
const cross=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);
function visit(src,from,end,z,callback,verified=false) {
  const {size,pages,words}=src;
  for(let j=from;j<end;j+=3) {
    const p=Math.floor(j/size),i=(j%size)*12,a=pages[p];
    const h=a[i+2];
    if((z===undefined?verified?Math.abs(h)>3:h<-.3||h>2.45:h!==z)||words[p][i+11]||a[i+10]<-5)continue;
    const b=pages[Math.floor((j+1)/size)],u=((j+1)%size)*12;
    const c=pages[Math.floor((j+2)/size)],v=((j+2)%size)*12;
    if(b[u+2]!==h||c[v+2]!==h)continue;
    const t=[new V(a[i],a[i+1],h),new V(b[u],b[u+1],h),new V(c[v],c[v+1],h)];
    if(cross(...t)<=1e-8)continue;
    callback(j,t,Math.round(a[i+10]*1e4),words[p][i+8]&0xffffff);
  }
}
function recut(src,j,t,map) {
  let removed=0;
  const out=[],whole=cross(...t),uv=[];
  for(let k=j;k<j+3;k++){
    const p=Math.floor(k/src.size),i=(k%src.size)*12;
    uv.push([src.pages[p][i+6],src.pages[p][i+7]]);
  }
  // The source UVs need not use world metres. Re-evaluate them in
  // barycentric coordinates while preserving the packed colour word.
  const word=src.words[Math.floor(j/src.size)],i=(j%src.size)*12;
  function put(p) {
    const u=cross(t[0],p,t[2])/whole,v=cross(t[0],t[1],p)/whole;
    const w=new Uint32Array(word.subarray(i,i+12)),a=new Float32Array(w.buffer);
    a[0]=p.x; a[1]=p.y;
    for(let m=0;m<2;m++)a[6+m]=uv[0][m]*(1-u-v)+uv[1][m]*u+uv[2][m]*v;
    out.push(w);
  }
  map.tile(t,1,(a,b,c,mat)=>{
    if(mat===2)removed+=cross(a,b,c)*.5;
    else {put(a);put(b);put(c);}
  });
  if(removed>1e-6)return {out,removed};
}

// Copy unchanged runs in page-sized units. Discard consumed page references
// as we go. Triangle indices can straddle pages, including the final page.
function repack(src,groups,changes) {
  const {size}=src,previous=src.words.slice(),pool=[];
  const rows=Array.from(changes.keys()).sort((a,b)=>a-b);
  const first=Math.floor(rows[0]/size);
  let read=first*size,write=read;
  src.words.length=src.pages.length=first;
  function copy(words,start,count) {
    while(count>0) {
      const k=Math.floor(write/size),i=write%size,n=Math.min(count,size-i);
      if(!src.words[k]) {
        src.words[k]=pool.pop()??new Uint32Array(size*12);
        src.pages[k]=new Float32Array(src.words[k].buffer);
      }
      src.words[k].set(words.subarray(start*12,(start+n)*12),i*12);
      write+=n; start+=n; count-=n;
    }
  }
  function until(end) {
    while(read<end) {
      const k=Math.floor(read/size),i=read%size,n=Math.min(end-read,size-i);
      copy(previous[k],i,n);
      read+=n;
      if(i+n===size){pool.push(previous[k]);previous[k]=null;}
    }
  }
  let group=0;
  for(const j of rows) {
    until(j);
    while(group<groups.length&&groups[group][1]<=j)groups[group++][1]+=write-read;
    for(const vertex of changes.get(j))copy(vertex,0,1);
    read+=3;
  }
  until(src.length);
  while(group<groups.length)groups[group++][1]+=write-read;
  src.length=write;
}

export function resolvePaving(mesh,policies=rules) {
  const src=mesh.core.raw,groups=mesh.groups,changes=new Map(),ledger=[];
  const end=i=>groups[i+1]?.[1]??src.length;
  for(const [name,level,tags,owner]of policies) {
    const z=Math.fround(level/1000),back=[];
    for(let i=0;i<groups.length;i++)if(groups[i][0].startsWith(name))back.push(i);
    if(!back.length)continue;
    const map=inlays();
    let removed=0,faces=0;
    for(let k=0;k<groups.length;k++) {
      const [label,start]=groups[k];
      if(label.startsWith(name)||!owner.test(label))continue;
      visit(src,start,end(k),z,(_,t)=>map.add(t,2));
    }
    for(const k of back)visit(src,groups[k][1],end(k),z,(j,t,tag)=>{
      if(!tags.includes(tag))return;
      const cut=recut(src,j,t,map);
      if(!cut)return;
      if(changes.has(j))throw Error('Ambiguous paving claim '+[groups[k][0],j]);
      changes.set(j,cut.out); removed+=cut.removed; faces++;
    });
    if(faces)ledger.push({name,level,faces,removed});
  }
  for(const [prefix,under,over]of finishes){
    let removed=0,faces=0;
    for(let i=0;i<groups.length;i++){
      const [name,start]=groups[i];
      if(!name.startsWith(prefix))continue;
      const byLevel=new Map(),candidates=[];
      visit(src,start,end(i),undefined,(j,t,tag,color)=>{
        if(color===under)candidates.push([j,t]);
        if(color!==over)return;
        const z=t[0].z;
        if(!byLevel.has(z))byLevel.set(z,inlays());
        byLevel.get(z).add(t,2);
      });
      for(const [j,t]of candidates) {
        const mask=byLevel.get(t[0].z);
        if(!mask)continue;
        const cut=recut(src,j,t,mask);
        if(!cut)continue;
        if(changes.has(j))throw Error('Two owners for entrance paving '+[name,j]);
        changes.set(j,cut.out);removed+=cut.removed;faces++;
      }
    }
    if(faces)ledger.push({name:prefix,under,over,faces,removed});
  }
  if(changes.size)repack(src,groups,changes);
  const ground=finishCuts(src,groups,visit,recut);
  if(ground.changes.size)repack(src,groups,ground.changes);
  return ledger.concat(ground.ledger);
}
