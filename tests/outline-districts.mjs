// Chinatown has no surveyed Campus edge map. Run the standalone outline
// builder through a specialist finish, a masonry panel and real glazing.
import assert from 'node:assert/strict';
import { outline } from '../tools/outline.js';
const count=402, size=count*3, page=new Float32Array(size*12);
const packed=new Uint32Array(page.buffer);
for(let n=0;n<count;n++) {
  for(const [j,[x,y,z]] of [[0,[0,0,4]],[1,[3,0,4]],[2,[3,0,7]]]) {
    const i=(3*n+j)*12;
    page.set([x+n,y,z],i);
    packed[i+8]=0x907060;
    page[i+10]=n===0?1.52:n===1?-.8:n===2?-7:.0215;
  }
}
const mesh={groups:[['Local brick and shop windows',0]],core:{raw:{length:size,size,pages:[page],words:[packed]}}};
const data=outline(mesh,'Chinatown');
assert.equal(data.length,400*10);
assert.equal(data[0],(2-600)*40);
assert.equal(data.at(-10),(401-600)*40);
assert.equal(data[9] & 0x8000,0x8000);
assert.equal(data[19] & 0x8000,0);
console.log('Chinatown specialist finishes omitted, glass and ordinary masonry retained');
