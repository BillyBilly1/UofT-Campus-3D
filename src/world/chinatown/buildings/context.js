import { replaced } from '../../campus/downtown/ownership.js';
import {marketMasts} from '../streets/market-masts.js';
import { southClaims } from '../spadina-south/plan.js';
import { block, group, M, scene, choose } from '../../../engine/geometry/context.js';
import { pole, iron, rod, steel, silver, tile } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { linkClaims } from '../../campus/spadina-link/plan.js';
import { Tokens } from '../../../engine/geometry/input.js';
import { footprint, addExtensions } from './laneway-envelope.js';
import { lanewayBlock } from './laneway.js';

export function pairedStandards() {
  group('Horizon / Spadina and Huron');
  for(const {x,y} of marketMasts) {
    pole(x,y,0,8,.103,new M(0x444b43));
    pole(x,y,0,.7,.21,new M(iron));
    block(x-.21,y-.21,x+.21,y+.21);
    for(const q of [1,-1]) {
      rod(new V(x,y,7.46),new V(x+q*1.69,y,7.98),.035,new M(steel));
      pole(x+q*1.69,y,7.85,8.01,.164,new M(silver));
    }
  }
}
export function context() {
  pairedStandards();
  group('Horizon / Toronto 2025 context massing');
  let inValue = new Tokens(scene.sourceDir + '/context.txt');
  const sites=[];
  while(inValue.good()) {
    const id=inValue.next(), height=inValue.next(), count=inValue.next();
    const points=Array.from({length:count},()=>new V(inValue.next(),inValue.next()));
    // 16 204093 DEM closed 2017-05-02. 106 D'Arcy remained in the
    // context export but its roof is absent on the 2025 orthophoto.
    // Exclude it from both party-wall decisions and the walkable mask.
    if(count<3 || +id===141068)continue;
    const paint = height>23 ? new M(choose([0x586876,0x58626d,0x8891a1,0x687982]),-1) : tile('terracotta',2.8,0xdecfc8);
    sites.push(footprint(id,height,points,paint));
  }
  addExtensions(sites);
  for(const site of sites)if(!southClaims.has(site.id) && !linkClaims.has(+site.id) && !replaced.has(+site.id) && +site.id!==141354 && +site.id!==141358 && +site.id!==140897)lanewayBlock(site,sites);
}
