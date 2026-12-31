import {ShapeUtils,Vector2} from 'three';
import {baySurvey} from '../../../simulation/campus/bay-survey.js';
import {bayLevel} from '../../../simulation/campus/bay-junctions.js';
import {M,quad,tri,v,group} from '../buildings/bloor/detail.js';

const road=new M(0x464649,.0213);
const materials={road,bank:new M(0xb4ac9f,.0214),back:new M(0xb6b2ac,.0214),score:new M(0x898680,.32),amber:new M(0xe0b260,.13),stock:new M(0xa69d93,.0214),joint:new M(0x696159,.32)};
export function bayJunctions(concrete,service,paint,split=false) {
  const chunks=new Map();
  const cell=y=>{
    const k=split?Math.floor(y/96):0;
    if(!chunks.has(k))chunks.set(k,{surfaces:[],edges:[]});
    return chunks.get(k);
  };
  for(const layer of baySurvey.layers)cell(layer[1][0][0][1]).surfaces.push(layer);
  for(const edge of baySurvey.kerbs)cell(edge[0][1]).edges.push(edge);
  for(const [k,{surfaces,edges}] of chunks) {
    if(split)group('海湾街 · Bay Street / '+k*96+' m');
    buildSection(surfaces,edges,concrete,service,paint);
  }
}
function buildSection(surfaces,edges,concrete,service,paint) {
  for(const [kind,rings] of surfaces) {
    // Round before ear cutting. Quantizing after triangulation can
    // reverse a long, narrow triangle alongside an oblique paint stripe.
    const p=rings.map(q=>q.map(t=>new Vector2(Math.fround(t[0]),Math.fround(t[1]))));
    const triangles=ShapeUtils.triangulateShape(p[0],p.slice(1));
    const vertices=p.flat().map(({x,y})=>v(x,y,bayLevel(kind,x,y)));
    for(const abc of triangles) {
      const [a,b,c]=abc.map(i=>vertices[i]);
      tri(a,b,c,materials[kind]??(kind==='ink'?paint:kind==='drive'?service:concrete));
    }
  }
  // A vertical face joins the two actual levels. There is no tube
  // protruding into the carriageway or running across the throat.
  for(const [[x,y],[u,t]] of edges) {
    quad(v(x,y,bayLevel('road',x,y)),v(u,t,bayLevel('road',u,t)),
         v(u,t,bayLevel('walk',u,t)),v(x,y,bayLevel('walk',x,y)),concrete);
  }
}
