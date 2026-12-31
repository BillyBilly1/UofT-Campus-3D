import {v} from './craft.js';
import {Tree} from '../../landscape/grove.js';
import {Linden,Plane} from '../../landscape/tree-sites.js';
import {squareSouth} from './square-9.js';
import {squareMiddle} from './square-13.js';
import {squareNorth} from './square-21.js';
import {sqPoint,sqTrees,sqBed} from './square-plan.js';
export function square(){
  squareSouth();
  squareMiddle();
  squareNorth();
}
export function courtyardTrees(grove){
  for(const [i,[u,t,h]] of sqTrees.entries()){
    const [x,y]=sqPoint(u,t);
    grove.placements.push(new Tree(i?Plane:Linden,v(x,y,sqBed-.036),
      i?1.378:5.173,i?.438:.452,h/(i?15.1:14.6),57));
  }
}
