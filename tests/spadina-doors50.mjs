// Local axes measured along the City building face and outward into
// the street. Test both the packed world and the live outline index.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {sites} from '../src/world/campus/spadina-link/survey.js';
import {baysByWall,linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {annexWall} from '../src/simulation/campus/annex.js';

const {pass}=load('Campus');
let count=0,samples=0,edges=0;
const cases=[
  [140473,7,'426','wDww'],[141255,0,'365','WWdpdww'],
  [141255,0,'361','wwwd'],[141255,0,'359','dWW'],
  [141319,0,'311','wwd'],[141319,0,'309','dWW'],
  [141245,0,'349','WdWd'],[141245,0,'351','wWd']
];
for(const [id,i,no,order] of cases){
  const r=sites[id][1], [x,y]=r[i], [b,t]=r[(i+1)%r.length];
  const w=Math.hypot(b-x,t-y),a=(b-x)/w,c=(t-y)/w;
  const at=(u,d)=>[x+a*u+c*d,y+c*u-a*d];
  function check(u,d,ok){
    const p=at(u,d),info=no+' '+u.toFixed(4)+' / '+d.toFixed(4);
    assert.equal(!annexWall(...p),ok,'index '+info);
    assert.equal(pass(...p),ok,'scene '+info);
    samples++;
  }
  function edge(u,d,eps=.002){
    check(u,d+eps,true);
    check(u,d-eps,false);
    edges++;
  }
  const q=baysByWall.get(id+'/'+i).find(q=>q.no===no);
  assert.equal(q.cells.map(c=>c.key).join(''),order);
  const destinations=linkEntries.filter(e=>e.id===id&&e.no===no);
  assert.equal(destinations.length,q.cells.filter(c=>c.depth).length);
  for(const cell of q.cells.filter(c=>c.depth)){
    const u=(cell.a+cell.b)/2,[X,Y]=at(u,.705);
    assert(destinations.some(e=>Math.hypot(X-e.x,Y-e.y)<.001));
    for(const dx of [-.156,0,.156]){
      for(let j=0;j<=67;j++)check(u+dx,1.73-j/67*(1.73+cell.depth-.451),true);
      check(u+dx,.194-cell.depth,false);
    }
    const first=cell.key==='D'?-.0865:cell.b-u-.15;
    for(const off of cell.key==='D'?[first,.0815]:[first-.123]){
      const delta=cell.key==='D'?0:.123;
      edge(u+off,.163+Math.sqrt(.257**2-delta**2)-cell.depth,.003);
    }
    count++;
  }
  if(no==='365'){
    const u=(q.cells[3].a+q.cells[3].b)/2;
    edge(u,.331);
    for(const f of [-1,1])edge(u+f*.098,.331);
  }
  if(no==='426'){
    const l=q.cells[1].b+.268,r=q.end-.276;
    for(const u of [l,r])edge(u,1.183);
    for(let j=0;j<=50;j++)edge(l+.32+(r-l-.64)*j/50,1.154);
    for(const u of [l-.301,r+.301]){
      const dir=u<l?-1:1;
      for(let k=0;k<6;k++){
        check(u+.003*dir,.57+k*.054,true);
        check(u-.003*dir,.57+k*.054,false);
      }
    }
  }
}
assert.equal(count,10);
console.log({count,samples,edges});
