import { group, M, scene, choose } from '../../../engine/geometry/context.js';
import { pole, iron, rod, steel, silver, tile } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { tower } from './china-context.js';
import { Tokens } from '../../../engine/geometry/input.js';
import { footprint, addExtensions } from './laneway-envelope.js';
import { lanewayBlock } from './laneway.js';

export function context() {
  group('Horizon / Spadina and Huron');
  for (let a of [-21, 11.8, 146, 160.5]) {
    for (let dir of [1, -1]) {
      let y = dir > 0 ? 3 : -14;
      for (let j = 0; j < 6; j++) {
        let b = y + dir * (15 + 22 * j);
        pole(a, b, 0, 8, 0.103, new M(0x444b43));
        pole(a, b, 0, 0.7, 0.21, new M(iron));
        for (let q of [1, -1]) {
          rod(new V(a, b, 7.46), new V(a + q * 1.69, b, 7.98), 0.035, new M(steel));
          pole(a + q * 1.69, b, 7.85, 8.01, 0.164, new M(silver));
        }
      }
    }
  }
  for (let a of [-6, 153]) {
    for (let dir of [1, -1]) {
      for (let i = 0; i < 3; i++) {
        let x = a - 19 + 17 * i,
          y = dir * (170 + 9 * i),
          h = 23 + i * 11;
        tower(x, y, h, i);
      }
    }
  }
  group('Horizon / Toronto 2025 context massing');
  let inValue = new Tokens(scene.sourceDir + '/context.txt');
  const sites=[];
  while(inValue.good()) {
    const id=inValue.next(), height=inValue.next(), count=inValue.next();
    const points=Array.from({length:count},()=>new V(inValue.next(),inValue.next()));
    if(count<3)continue;
    const paint = height>23 ? new M(choose([0x586876,0x58626d,0x8891a1,0x687982]),-1) : tile('terracotta',2.8,0xdecfc8);
    sites.push(footprint(id,height,points,paint));
  }
  addExtensions(sites);
  for(const site of sites)lanewayBlock(site,sites);
}
