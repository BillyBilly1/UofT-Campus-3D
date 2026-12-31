import {trunk75}from './elizabeth-courts.js';
import {yardTrees} from './marriott-plan.js';
import { precinctTrees,courtGrade } from './precinct-plan.js';
import { surveyTrees } from './trinity-plan.js';
import { v } from './construction.js';
import { Tree } from '../../landscape/grove.js';
import { Elm, Plane, Oak, Linden, Birch, Sugar, Norway, Whip, Chestnut } from '../../landscape/tree-sites.js';
import { habit } from '../../landscape/trees.js';
import { civicPlanting, crown } from './sites.js';
export function civicTrees(grove){
  for(const [i,[x,y,z,height,width]] of [...civicPlanting,...crown].entries()){
    const model=height<5.18?Whip:height<9.24?[Elm,Birch,Sugar][i%3]:
      height>15.39?[Oak,Chestnut,Linden][i%3]:[Plane,Norway,Linden][i%3];
    const h=habit[model];
    grove.placements.push(new Tree(model,v(x,y,z),i*2.3989+1.234,width/h.reach,height/h.height,42));
  }
}

export function trinityTrees(grove) {
  for(const [i,[x,y,z,height,width]]of surveyTrees.entries()) {
    const model=y< -1278?i%2?Sugar:Elm:Linden;
    const h=habit[model];
    grove.placements.push(new Tree(model,v(x,y,z),i*2.39996+2.598,width/h.reach,height/h.height,42));
  }
}

export function courtTrees(grove) {
  for(const [i,[x,y,height,width]]of precinctTrees.entries()) {
    const model=i<4?[Elm,Linden,Plane,Norway][i]:i===9||i===10?Chestnut:i>17?Linden:i%3===0?Elm:Plane;
    const h=habit[model];
    grove.placements.push(new Tree(model,v(x,y,courtGrade(x,y)+.034),i*2.15-.416,width/h.reach,height/h.height,42));
  }
}

export function hotelTrees(grove) {
  for(const [i,[x,y,height,width]]of yardTrees.entries()){
    const species=[Elm,Linden,Elm,Chestnut,Norway,Sugar,Plane,Linden][i];
    const h=habit[species];
    grove.placements.push(new Tree(species,v(x,y,.235),.703+i*2.532,width/h.reach,height/h.height,42));
  }
}

export function gardenTrees75(grove){
 const species=[Elm,Linden,Norway,Sugar,Elm,Plane,Linden,Elm,Norway,Chestnut,Plane,Elm,Oak,Oak,Oak,Oak,Linden,Norway];
 for(const [i,[x,y,height,width]]of trunk75.entries()){
   const id=species[i],h=habit[id],z=i===14||i===15?.711:i<3?.252:.235;
   grove.placements.push(new Tree(id,v(x,y,z),2.418*i+.143,width/h.reach,height/h.height,42));
 }
}
