import {ShapeUtils,Vector2} from 'three';
import {richmond} from '../../../../simulation/campus/richmond-survey.js';
import {richmondHeight} from '../../../../simulation/campus/richmond.js';
import {block} from '../../../../engine/geometry/context.js';
import {v,M,tri,quad} from '../../buildings/bloor/detail.js';
import {mask} from './joins.js';
const materials={
  asphalt:new M(0x555558,.0213),paint:new M(0xe8e5d9,.121),
  walk:new M(0xb3b0ac,.0214),curb:new M(0xa9a7a4,.0214),
  island:new M(0xb7ac9e,.0214),mortar:new M(0x807167,.0214),
  band:new M(0x82766d,.0214),soil:new M(0x687947,.0217)
};
const [l,b,r,t]=richmond.limits;
export const richmondCut=mask([v(l,b),v(r,b),v(r,t),v(l,t)]);
export function richmondApproach(){
  for(const [kind,rings] of richmond.layers){
    const paths=rings.map(line=>line.map(([x,y])=>new Vector2(Math.fround(x),Math.fround(y))));
    const faces=ShapeUtils.triangulateShape(paths[0],paths.slice(1));
    const pts=paths.flat().map(({x,y})=>v(x,y,richmondHeight(kind,y,x)));
    for(const [a,b,c] of faces)tri(pts[a],pts[b],pts[c],materials[kind]);
  }
  for(const [kind,[x,y],[u,t]] of richmond.lips){
    quad(v(x,y,richmondHeight('asphalt',y,x)),v(u,t,richmondHeight('asphalt',t,u)),
         v(u,t,richmondHeight(kind,t,u)),v(x,y,richmondHeight(kind,y,x)),materials.curb);
  }
  for(const [x,y] of richmond.trees)block(x-.118,y-.118,x+.118,y+.118);
}
