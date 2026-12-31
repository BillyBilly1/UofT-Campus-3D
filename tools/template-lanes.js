// Isolated Chinatown material pass. Tint is used only for classifying
// red-brown backing brick, never to infer the real building's identity.
import { readFileSync } from 'node:fs';
import { beginDistrict } from '../src/world/chinatown/core/district.js';
import { scene, M } from '../src/engine/geometry/context.js';
import { V } from '../src/engine/geometry/math.js';
import { supply } from '../src/engine/geometry/input.js';
import { inputs } from './source.js';
import { footprint, addExtensions } from '../src/world/chinatown/buildings/laneway-envelope.js';
import { lanewayBlock } from '../src/world/chinatown/buildings/laneway.js';
for (const [file, data] of inputs('Chinatown')) supply(file, data);
beginDistrict();
const sites = readFileSync('assets/Chinatown/context.txt', 'utf8')
  .trim()
  .split('\n')
  .map((line) => {
    const [id, h, n, ...p] = line.trim().split(/\s+/).map(Number);
    return footprint(
      id,
      h,
      Array.from({ length: n }, (_, j) => new V(p[2 * j], p[2 * j + 1])),
      h > 23 ? new M(0x586876, -1) : new M('terracotta', 2.8, 0xdecfc8),
    );
  });
addExtensions(sites);
const rows = sites.map((site) => {
  scene.v.length = 0;
  lanewayBlock(site, sites);
  let brick = false,
    red = false;
  for (let j = 0; j < scene.v.length; j += 3) {
    const v = scene.v[j];
    if (scene.tiles[v.layer] === 'terracotta') brick = red = true;
    if (Math.abs(v.gloss - 0.0215) < 1e-5) {
      const r = (v.rgb >> 16) & 255,
        g = (v.rgb >> 8) & 255,
        b = v.rgb & 255;
      brick = true;
      if (r > g * 1.38 && r - b >= 46) red = true;
    }
  }
  return { id: site.id, red, name: red ? '红褐砖材' : brick ? '其他砖材' : '其他材料' };
});
process.stdout.write(JSON.stringify(rows));
