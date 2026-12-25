import { group, M } from '../../../engine/geometry/context.js';
import { B, tile, rod } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Random, housesWall, housesTone } from './house-joinery.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { housesRadial, folded } from '../landscape/house-flora.js';

export function studio() {
  group('Spadina / corner studio');
  let dark = new M(0x413b34, 0.13),
    birch = new M(0xa27f5e, 0.119);
  B(122.84, 15.11, 0.126, 126.34, 18.758, 0.224, tile('bed', 2.2, 0xbea895));
  B(122.83, 15.11, 0.178, 122.921, 18.76, 3.907, new M(0xa5947e));
  B(122.83, 18.701, 0.17, 126.34, 18.763, 3.881, new M(0xbead91));
  B(122.85, 15.11, 3.81, 126.338, 18.754, 3.913, new M(0xd8cebd));
  B(122.91, 18.643, 0.199, 126.35, 18.74, 0.363, new M(0x8f7563));
  B(122.89, 15.12, 0.198, 122.997, 18.729, 0.365, new M(0x907b67));
  for (let x of [123.642, 125.018]) {
    for (let y of [15.677, 16.225]) {
      B(x - 0.023, y - 0.023, 0.218, x + 0.023, y + 0.023, 0.948, duplicate(dark));
    }
  }
  B(123.546, 15.583, 0.926, 125.115, 16.31, 0.984, duplicate(birch));
  B(123.588, 15.645, 0.88, 125.083, 16.267, 0.936, new M(0x705440));
  let r = new Random(9657);
  let covers = [0x676d64, 0x704033, 0x524c3c, 0x998063, 0x4b5453, 0xc3b383, 0x3a3d40, 0x8a6344];
  for (let i = 0; i < 2; i++) {
    let z = 0.984;
    for (let j = 0; j < (i ? 4 : 2); j++) {
      let x = (i ? 124.509 : 123.82) + r.sample(-0.034, 0.041),
        y = 15.784 + r.sample(-0.047, 0.043),
        h = r.sample(0.026, 0.059);
      let c = covers[r.index(8)];
      B(x, y, z, x + 0.317, y + 0.229, z + h, new M(c));
      B(x - 0.004, y + 0.003, z + 0.005, x + 0.311, y + 0.237, z + h - 0.005, new M(0xc5b495));
      z += h;
    }
  }
  for (let y of [16.08, 17.208, 18.336]) {
    B(122.916, y, 0.232, 123.238, y + 0.038, 2.563, duplicate(birch));
  }
  for (let j = 0; j < 6; j++) {
    let z = 0.385 + 0.426 * j;
    B(122.914, 16.079, z, 123.244, 18.378, z + 0.034, duplicate(birch));
    if (j == 5) {
      continue;
    }
    for (let y of [16.135, 17.264]) {
      if (j == 2 && y < 17) {
        continue;
      }
      let n = r.index(9) + 3;
      for (let k = 0; k < n; k++) {
        let width = r.sample(0.046, 0.078),
          height = r.sample(0.185, 0.366);
        let color = covers[r.index(8)];
        B(122.949, y, z + 0.033, 123.182, y + width, z + height, new M(color));
        if (k % 2) {
          B(123.178, y + 0.002, z + 0.098, 123.185, y + width - 0.002, z + 0.112, new M(0xc8b998));
        }
        y += width + 0.005;
      }
    }
  }
  let rear = new housesWall(new V(123.3, 18.699, 0), X.clone());
  for (let x of [0.419, 1.345, 2.271]) {
    rear.slab(x - 0.309, x + 0.309, -0.007, 0.062, 1.212, 2.212, duplicate(dark));
    rear.slab(x - 0.286, x + 0.286, 0.056, 0.063, 1.242, 2.186, new M(0xdacaae));
    for (let j = 0; j < 4; j++) {
      let height = 1.522 + 0.103 * j;
      rear.flat(x - 0.195, x + 0.195, 0.068, height, height + 0.097, new M(covers[r.index(8)]));
    }
    rear.flat(x - 0.281, x + 0.281, 0.077, 1.246, 2.18, new M(0xe5ddcd, -6));
  }
  let pot = new V(125.755, 15.705, 0.223);
  rod(pot.clone(), pot.add(Z.scale(0.472)), 0.164, new M(0x855541, 0.095), 14, 0.235);
  rod(pot.add(Z.scale(0.419)), pot.add(Z.scale(0.506)), 0.244, new M(0x995d43), 14, 0.25);
  rod(pot.add(Z.scale(0.503)), pot.add(Z.scale(0.513)), 0.218, new M(0x45322a), 12);
  for (let j = 0; j < 3; j++) {
    let p = pot.add(Z.scale(0.497)),
      top = p.add(housesRadial(j * 2.1).scale(0.162)).add(Z.scale(r.sample(0.824, 1.47)));
    rod(p.clone(), top.clone(), 0.01, new M(0x59432e, -0.78), 5, 0.003);
    for (let i = 0; i < 13; i++) {
      let dir = housesRadial(i * 2.399 + j * 0.672),
        q = p.add(top.sub(p).scale((i + 1) / 13));
      let end = q.add(dir.scale(r.sample(0.171, 0.255))).add(Z.scale(r.sample(-0.097, 0.192)));
      folded(
        q.clone(),
        end.clone(),
        Z.cross(dir).scale(r.sample(0.043, 0.088)),
        Z.scale(0.038),
        housesTone(0x355831, r.sample(0.745, 1.247)),
        true,
      );
    }
  }
  for (let x of [123.54, 125.24]) {
    let p = new V(x, 16.378, 3.807);
    rod(p.clone(), p.sub(Z.scale(0.123)), 0.04, duplicate(dark), 6);
    rod(p.sub(Z.scale(0.113)), p.sub(Z.scale(0.283)), 0.083, duplicate(dark), 9, 0.139);
    rod(p.sub(Z.scale(0.282)), p.sub(Z.scale(0.294)), 0.123, new M(0xf4dfb5, 1.478), 9);
  }
}
