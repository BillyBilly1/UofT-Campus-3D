import { weatheredPole } from '../streets/gift-mast.js';
import { group, M, block } from '../../../engine/geometry/context.js';
import { poleAsset } from '../core/craft.js';
import { pole as _pole, tile, steel, iron, xf, rod, ring, red } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { Z, X } from '../../../simulation/chinatown/coordinates.js';

export function light(x, y, s) {
  let hero = s > 0 && x == 68.8,
    gifts = s > 0 && x == 118.6;
  if (gifts) {
    weatheredPole(x, y);
  }
  if (hero) {
    group('Street / Blender pole');
    poleAsset(x, y);
    group('Street / brackets and wires');
  }
  let close = s > 0 && x < 146;
  let start = hero ? 3.48 : gifts ? 3.673 : close ? 3.106 : 0.145;
  _pole(x, y, start, 8.52, 0.108, tile('grit', 1.22), hero ? 32 : 14);
  if (!close) {
    _pole(x, y, 0.145, 0.42, 0.128, new M(steel));
  }
  for (let z of [0.49, 1.76, 2.31, 5.82, 6.54, 7.73]) {
    if (!close || hero || gifts || z > 3.11) {
      _pole(x, y, z, z + 0.053, 0.12, new M(iron));
    }
  }
  if (!close && Math.trunc(x) % 3 == 1) {
    xf(x - 0.111, y, 1.34, 0.192, 0.42, 'poster', -1);
  }
  if (x > 115 && x < 120 && !gifts) {
    _pole(x - 0.16, y + 0.12, 0.14, 5.74, 0.07, new M(iron));
    _pole(x - 0.21, y - 0.032, 0.14, 5.74, 0.054, new M(steel));
    xf(x - 0.234, y + 0.12, 0.18, 0.143, 2.1, 'conduit', -1);
  }
  if (x > 80 && x < 90) {
    xf(x - 0.116, y, 2.43, 0.29, 0.44, 'nostop', -1);
  }
  let last = new V(x, y, 6.12);
  for (let i = 1; i <= 9; i++) {
    let t = i / 9;
    let next = new V(x, y - s * 2.41 * t, 6.12 + 1.2 * Math.sin(t * 1.91));
    rod(last.clone(), next.clone(), 0.037, new M(steel));
    last = next;
  }
  rod(last.clone(), last.sub(Z.scale(0.22)), 0.04, new M(steel));
  rod(last.sub(Z.scale(0.27)), last.sub(Z.scale(0.13)), 0.247, new M(iron), 14, 0.072);
  rod(last.sub(Z.scale(0.35)), last.sub(Z.scale(0.266)), 0.159, new M(0xffdc99, 6), 14, 0.232);
  if (s > 0) {
    rod(new V(x, y, 5.73), new V(x - 1, y, 5.73), 0.03, new M(0x5b3535));
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        let c = new V(x - 0.76 + (i - j) * 0.17, y, 5.07 + (i + j) * 0.17);
        ring(c.clone(), X.clone(), Z.clone(), 0.139, 0.021, new M(0x9c3c32), 10);
      }
    }
    for (let j = -3; j <= 3; j++) {
      rod(new V(x - 0.76 + j * 0.014, y, 4.7), new V(x - 0.76 + j * 0.04, y, 3.49), 0.012, new M(0x9e2e21), 5);
    }
    rod(new V(x - 0.76, y, 5.75), new V(x - 0.76, y, 5.51), 0.015, new M(red));
  }
  block(x - 0.11, y - 0.11, x + 0.11, y + 0.11);
}
