import { treeBed } from '../../../../simulation/campus/downtown/tree-beds.js';
import { westOak,treeFoot } from '../../../../simulation/campus/downtown/soho.js';
import { Tree } from '../../landscape/grove.js';
import { diameter } from '../../landscape/tree-sites.js';
import { groves } from './groves.js';
import { streetSurface } from '../../../../simulation/campus/downtown/surfaces.js';
import { v,M,group,basis,two,steel,iron,ink,edge,rod } from '../geometry.js';

const mulch=new M(0x655442,.0217),cast=new M(0x494944,.321),
  concrete=new M(0xbab4a7,.0214),sand=new M(0xa59370,.0214);
const bounded=(x,a,b)=>Math.max(a,Math.min(x,b));

export function treePits(){
  group('街树 · tree pits and curbside containers');
  for(const [x,y,dx,dy,model,dbh,height,env] of [...groves,westOak]){
    const bed=treeBed(x,y,dbh,env);
    if(!bed)continue;
    const {r,l,w,z,t,planter,queen}=bed;
    const f=basis(x,y,dx,dy);
    f.box(-l,-w,z-.125,l,w,t-.009,planter?concrete:edge);
    f.cap(-l+.058,l-.058,-w+.054,w-.054,t,env==='Gravel'?sand:mulch);
    for(const s of two){
      f.box(-l-.014,s*w-.038,t-.114,l+.014,s*w+.038,t+.018,planter?edge:iron);
      f.box(s*l-.035,-w+.037,t-.114,s*l+.035,w-.037,t+.018,planter?edge:iron);
    }
    if(queen){
      for(const s of two){
        f.box(-l+.065,s*w-.018,z+.056,l-.065,s*w+.018,z+.311,concrete);
        f.box(-l+.097,s*w-.024,z+.04,l-.097,s*w+.024,z+.059,edge);
        f.box(s*l-.021,-w+.069,z+.056,s*l+.021,w-.069,z+.311,concrete);
        for(const a of [-.463,.463])f.box(a-.027,s*w-.022,z+.059,a+.027,s*w+.022,z+.31,edge);
      }
    }
    if(planter || env==='Gravel' || env==='Planting Bed')continue;
    for(let j=-14;j<=14;j++){
      const a=j*(l-.066)/14;
      const e=Math.abs(a)<r?Math.sqrt(r*r-a*a)+.026:0;
      for(const s of two)f.cap(a-.021,a+.021,s>0?e:.045-w,s>0?w-.045:-e,t+.014,cast);
    }
    for(let j=0;j<16;j++){
      const p=i=>f.p((r+.027)*Math.cos(i*Math.PI/8),(r+.027)*Math.sin(i*Math.PI/8),t+.02);
      rod(p(j),p(j+1),.018,iron,4);
    }
    for(const s of two)for(const t0 of [.041,w*.68]){
      for(const end of two){
        const d=t0<r?r+.034:0;
        f.cap(end>0?d:.048-l,end>0?l-.048:-d,s*t0-.025,s*t0+.025,t+.021,steel);
      }
    }
  }
}
export function streetTrees(grove){
  // Canopy height uses the measured prototype mesh rather than a single
  // average for both understory saplings and mature deciduous specimens.
  const tops=new Map();
  const modelHeight=k=>{
    if(tops.has(k))return tops.get(k);
    const g=grove.high[k];
    let h=0;
    for(let i=0;i<g.length;i++)h=Math.max(h,g.at(i).p.z);
    tops.set(k,h);
    return h;
  };
  for(const [x,y,dx,dy,model,dbh,height,env] of [...groves,westOak]){
    const measured=height>1.4?bounded(height/modelHeight(model),.25,1.88):0;
    const scale=dbh>0?bounded(dbh/diameter[model],.227,1.63):measured||1;
    const shaft=measured||Math.pow(scale,.56);
    const r=bounded(scale,.36*shaft,1.78*shaft);
    const z=(treeFoot(x,y)??streetSurface(x,y)??.137)-.032;
    const yaw=Math.atan2(dy,dx)+((x*1.00713-y*.821)%6.28318);
    const tree=new Tree(model,v(x,y,z),yaw,r,shaft,68,true);
    tree.grated=env==='Tree Pit' || env==='Tree Container';
    grove.placements.push(tree);
  }
}
