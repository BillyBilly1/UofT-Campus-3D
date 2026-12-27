import { centre, landing, stair, count, rise, tread, base, front } from '../../../../simulation/campus/trinity.js';
import { block } from '../../../../engine/geometry/context.js';
import { Tree } from '../../landscape/grove.js';
import { Sugar, Elm, Linden } from '../../landscape/tree-sites.js';
import { prototype, softscapeBloom, hosta } from '../botany.js';
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  place,
  rod,
  pole,
  arch,
  turn,
  chain,
  emitter,
  quad,
  face,
  iron,
  lead,
  lamp,
  ash,
  grey,
  bed,
  dark,
  light,
  Dice,
  tau,
  sides,
} from './stone.js';
import { blossom, yew } from './blossom.js';
import { label } from '../design.js';
import { exposedAggregate } from '../../../../engine/materials/masonry.js';

function lantern(x, y, z) {
  turn(x, y, z, z + 0.174, 0.172, 0.094, iron);
  pole(x, y, z + 0.151, z + 2.241, 0.061, iron, 9);
  for (const q of [z + 0.216, z + 1.93, z + 2.142]) turn(x, y, q, q + 0.076, 0.092, 0.081, lead);
  turn(x, y, z + 2.204, z + 2.339, 0.085, 0.206, iron);
  turn(x, y, z + 2.314, z + 2.89, 0.147, 0.189, lamp, 6);
  for (let j = 0; j < 6; j++) {
    const p = (r, h) => v(x + r * Math.cos((tau * j) / 6), y + r * Math.sin((tau * j) / 6), z + h);
    rod(p(0.15, 2.292), p(0.194, 2.903), 0.019, iron, 5);
    rod(p(0.061, 2.041), p(0.176, 2.329), 0.015, iron, 5);
  }
  turn(x, y, z + 2.873, z + 3.115, 0.247, 0.046, iron, 6);
  turn(x, y, z + 3.111, z + 3.244, 0.059, 0.011, iron);
  emitter(v(x, y, z + 2.619), 6.1, 7.43, 0xffd194, 2);
}

// The stone newels at the bottom of the steps carry a trefoil recess,
// a bell-shaped cap and a weathered foot. The lamps stand further back.
function newel(cx) {
  const cy = stair + 0.312;
  const brown = new M(0x797165, 0.0212);
  const cap = new M(0x414244, 0.0212);
  const recess = new M(0x282a2b, 0.0212);
  const profile = [
    [0.085, 0.469, brown], [0.321, 0.469, brown], [0.397, 0.417, bed],
    [1.186, 0.417, brown], [1.388, 0.417, cap], [1.467, 0.451, dark],
    [1.531, 0.451, cap], [1.59, 0.399, dark], [1.678, 0.342, cap],
    [1.762, 0.331, cap], [1.794, 0.372, dark], [1.842, 0.372, cap],
    [1.858, 0.331, dark], [1.966, 0.331, cap], [2.031, 0.156, cap],
  ];
  const point = ([z,r],i) => v(cx + (i===0 || i===3 ? -r : r),cy + (i<2 ? -r : r),z);
  for (let i = 0; i < 4; i++) {
    const j = (i+1)%4;
    for (let k = 1; k < profile.length; k++) {
      const a=profile[k-1],b=profile[k];
      quad(point(a,i),point(a,j),point(b,j),point(b,i),b[2]);
    }
  }
  const peak = profile.at(-1);
  quad(...[0,1,2,3].map(i=>point(peak,i)),cap);
  for (const t of [-1, 1]) {
    const x = cx + 0.217*t;
    B(x-0.048,cy-0.471,0.42,x+0.048,cy-0.404,1.191,bed);
    B(x-0.069,cy-0.491,0.358,x+0.069,cy-0.405,0.486,brown);
    B(x-0.017,cy-0.477,0.501,x+0.017,cy-0.443,1.164,brown);
  }
  // Cut a deep three-lobed panel into a dark weathering course. The
  // cusps return into the well beneath each of the two pointed hoods.
  const front=cy-0.509;
  B(cx-0.19,cy-0.424,0.469,cx+0.19,cy-0.412,1.115,recess);
  B(cx-0.157,cy-0.429,0.516,cx+0.157,cy-0.421,1.082,brown);
  for (const z of [0.793,0.923,1.071])
    B(cx-0.407,cy-0.436,z,cx+0.407,cy-0.414,z+0.012,bed);
  B(cx-0.384,cy-0.448,1.019,cx+0.384,cy-0.418,1.393,recess);
  B(cx-0.182,cy-0.451,1.038,cx+0.182,cy-0.445,1.24,brown);
  arch(cx,front,1.025,0.196,0.314,0.067,0.091,cap,18,0.42);
  arch(cx,front-0.009,1.022,0.252,0.371,0.037,0.108,dark,18,0.42);
  for (const s of sides) {
    const p=(u,h)=>v(cx+s*u,front-0.004,h);
    const path=[p(0.184,1.026),p(0.18,1.133),p(0.136,1.176),p(0.094,1.174),
      p(0.059,1.152),p(0.087,1.217),p(0.071,1.264),p(0.04,1.292),p(0,1.311)];
    chain(path,0.021,brown,6);
    for(let i=1;i<path.length;i++) {
      const a=path[i-1], b=path[i];
      quad(a,b,b.add(v(0,0.046,0)),a.add(v(0,0.046,0)),bed);
    }
    B(cx+s*0.184,front,0.964,cx+s*0.273,cy-0.421,1.024,cap);
  }
  B(cx-0.218,cy-0.468,0.471,cx+0.218,cy-0.401,0.54,bed);
}

export function approach() {
  const top = stair + count * tread;
  const granite = [0x989999, 0xa3a4a3, 0xb1b2b0, 0x949391].map(c => new M(c, exposedAggregate));
  place(v(centre, 0), X, () => {
    B(-2.54, 244.08, 0.104, 2.54, stair, base-0.008, bed);
    // Broomed walk, sawn joints, narrow curb and a row of drainage slots.
    const walk = new Dice(96004);
    for(let j=0; j<4; j++) {
      const a = 244.08+j*(stair-244.08)/4;
      const b = 244.08+(j+1)*(stair-244.08)/4;
      B(-2.373,a+0.006,base-0.016,2.373,b-0.007,base,new M(walk.tint(0xa4a5a2,0.031),exposedAggregate));
      for(const s of sides){
        B(2.381*s,a+0.004,base-0.022,2.562*s,b-0.004,base+0.014,granite[(j+s+1)%4]);
      }
    }
    for(const s of sides) {
      B(1.796*s,stair-0.587,base-0.009,2.371*s,stair-0.364,base+0.006,lead);
      for(let j=0;j<16;j++)
        B((1.8+0.0356*j)*s,stair-0.575,base+0.005,(1.813+0.0356*j)*s,stair-0.377,base+0.013,iron);
    }
    for (let j = 0; j < count; j++) {
      const y = stair + j * tread,
        h = base + (j + 1) * rise;
      B(-2.475, y + 0.012, 0.091, 2.475, y + tread, h - 0.028, bed);
      const ends = j%2 ? [-2.475, -1.182, 0.883, 2.475] : [-2.475,-0.411,1.429,2.475];
      for (let i=1; i<ends.length; i++) {
        const a = ends[i-1]+0.007, b = ends[i]-0.007;
        B(a, y-0.008, h-rise, b, y+0.027, h-0.039, granite[(i+j)%4]);
        B(a, y-0.022, h-0.046, b, y+tread, h, granite[(i+j+1)%4]);
        B(a, y-0.024, h-0.018, b, y-0.016, h-0.002, light);
        B(a, y-0.009, h-0.069, b, y-0.001, h-0.047, bed);
      }
      B(-2.469, y+0.035, h, 2.469, y+0.055, h+0.003, bed);
    }
    B(-3.04, top, 0.068, 3.04, front, landing - 0.017, grey);
    // Return the west end of the landing to the single oak door.
    B(-4.232, front - 1.73, 0.087, -3.027, front, landing - 0.031, grey);
    for (let j = 0; j < 3; j++)
      B(-4.236, front - 1.73 + j * 0.574, landing - 0.038, -3.028, front - 1.162 + j * 0.574, landing, ash);
    for (const x of [-4.144, -3.526, -2.864]) pole(x, front - 1.661, landing, landing + 0.754, 0.037, iron, 7);
    for (const z of [landing + 0.284, landing + 0.636]) {
      B(-4.161, front - 1.684, z, -2.843, front - 1.64, z + 0.045, iron);
      B(-4.169, front - 1.678, z, -4.123, front - 0.091, z + 0.045, iron);
    }
    for (let j = 0; j < 16; j++) {
      const y = top + ((front - top) * j) / 16;
      for (let i = -3; i <= 3; i++)
        B(
          i * 0.865 - 0.43,
          y + 0.004,
          landing - 0.034,
          i * 0.865 + 0.43,
          y + (front - top) / 16 - 0.004,
          landing,
          new M((i + j) % 3 ? 0xb2a594 : 0xb6ab99, 0.0214),
        );
    }
    for (const s of sides) {
      const x = 2.514 * s;
      B(s * 2.461, stair, 0.063, s * 3.041, top, landing, grey);
      B(s * 2.438, stair, landing - 0.147, s * 3.062, top, landing, ash);
      newel(2.859 * s);
      lantern(2.764 * s, top + 1.286, landing);
      for (let i = 0; i < 33; i++) {
        const y = top + 0.368 + i*0.317;
        B(2.848*s, y, landing, 2.879*s, y+0.032, landing+0.774,iron);
        turn(2.864*s,y+0.016,landing+0.731,landing+0.827,0.031,0.004,iron,4);
      }
      const u = 2.163 * s;
      for (const [y,h] of [[stair-0.057,base],[top-0.105,landing],[top+0.763,landing]]) {
        turn(u,y,h,h+0.036,0.093,0.08,iron);
        turn(u,y,h+0.036,h+0.114,0.053,0.038,lead);
        for (const j of sides) pole(u+j*0.058,y,h+0.034,h+0.05,0.011,lead,6);
      }
      for (const [y, h] of [
        [stair - 0.057, base],
        [top - 0.105, landing],
        [top + 0.763, landing],
      ])
        pole(u, y, h - 0.013, h + 0.946, 0.027, iron);
      chain(
        [
          v(u, stair - 0.137, base + 0.911),
          v(u, stair - 0.046, base + 0.982),
          v(u, top - 0.129, landing + 0.973),
          v(u, top + 0.758, landing + 0.973),
          v(u, top + 0.808, landing + 0.915),
        ],
        0.033,
        iron,
        8,
      );
      for (const z of [0.271, 0.624]) B(x - 0.026, 244.141, z, x + 0.026, stair, z + 0.045, iron);
      for (let i = 0; i < 70; i++) {
        const y = 244.16 + i * 0.161;
        B(x - 0.018, y, 0.144, x + 0.018, y + 0.033, 0.708, iron);
        turn(x, y + 0.017, 0.701, 0.776, 0.037, 0.005, iron, 4);
      }
      for (let j = 0; j < 5; j++) {
        const y = top + 0.174 + j * (s < 0 ? (front - 1.661 - top - 0.174) / 4 : 2.781);
        pole(2.864 * s, y, landing, landing + 0.754, 0.049, iron);
        if (j)
          for (const z of [landing + 0.284, landing + 0.636])
            B(
              s * 2.864 - 0.021,
              y - (s < 0 ? (front - 1.661 - top - 0.174) / 4 : 2.781),
              z,
              s * 2.864 + 0.021,
              y,
              z + 0.045,
              iron,
            );
      }
      for (let i = 0; i < 26; i++) {
        const a = (3.216 + i * 1.048) * s;
        B(a, stair + 0.47, 0.083, a + 1.039 * s, stair + 1.211, 0.789, bed);
        for (let k=0; k<5; k++) {
          const z = 0.107 + k*0.136;
          const split = (i+k)%3 === 0 ? 0.324 : 0.703;
          B(a,stair+0.403,z,a+(split-0.009)*s,stair+0.487,z+0.123,grey);
          B(a+split*s,stair+0.41,z,a+1.036*s,stair+0.481,z+0.123,(k+i)%2 ? grey : bed);
        }
        B(a, stair + 0.368, 0.782, a + 1.039 * s, stair + 1.276, 0.872, ash);
        B(a, stair - 0.711, 0.093, a + 1.052 * s, stair + 0.464, 0.211, new M(0x564131, 0.0217));
      }
    }
    const x = -6.024,
      y = 250.438;
    for (const s of sides) B(x + s * 1.291, y, 0.119, x + s * 1.291 + 0.071, y + 0.084, 1.773, iron);
    B(x - 1.477, y - 0.104, 0.759, x + 1.478, y + 0.043, 1.857, new M(0x233549, 0.239));
    B(x - 1.418, y - 0.117, 0.827, x + 1.42, y - 0.092, 1.788, new M(0xd5d5ca, 0.224));
    label('Trinity College', v(x, y - 0.142, 1.352), X, 2.343, 0.302, 0.019, new M(0x243140, 0.27));
  });
}

export function planting(g) {
  const d = new Dice(18621);
  const cherries = [8121, 4587].map(seed => prototype(g, fine => blossom(seed, fine)));
  for (const [x, y, type, w, h] of [
    [711.72, 259.243, cherries[0], 1.137, 1.381],
    [720.189, 259.615, cherries[1], 1.152, 1.276],
    [708.816, 267.236, cherries[1], 1.368, 1.467],
    [723.641, 267.199, cherries[0], 1.433, 1.412],
    [704.7, 301.89, Elm, 0.864, 0.986],
    [719.74, 302.43, Linden, 0.716, 0.928],
    [698.76, 316.12, Sugar, 0.648, 0.778],
    [701.824, 331.06, Elm, 0.932, 1.153],
    [724.15, 332.18, Sugar, 0.738, 0.827],
  ]) {
    g.placements.push(new Tree(type, v(x, y, 0.116), d.sample(0, tau), w, h, 44));
    block(x - 0.114, y - 0.114, x + 0.114, y + 0.114);
  }
  const hedge=prototype(g,yew);
  const trim = new Dice(45170);
  const shrub=(x,y,h)=>g.placements.push(new Tree(hedge,v(x,y,0.123),trim.sample(0,tau),trim.sample(1.059,1.319),h,31));
  for(const side of sides) {
    for(let j=0;j<4;j++) shrub(centre+side*(5.358+j*0.945),269.015+trim.sample(-0.115,0.11),trim.sample(1.04,1.218));
    for(let j=0;j<7;j++) shrub(centre+side*(11.753+j*0.97),273.814+trim.sample(-0.085,0.115),trim.sample(0.86,1.012));
    for(let j=0;j<5;j++) shrub(686.291+j*0.88,261.856+side*(2.362+trim.sample(0.03,0.189)),trim.sample(0.882,1.137));
  }
  const kinds = [0xb33128, 0xf8dd7a, 0x8b68a0, 0xf2e7d5].map((c, i) =>
    prototype(g, (fine) => {
      const seed = new Dice(8261 + i);
      hosta(v(), seed, 0.781, fine, i % 3);
      for (let j = 0; j < 4; j++)
        softscapeBloom(v(seed.sample(-0.181, 0.181), seed.sample(-0.166, 0.166), 0.054), seed, 0.695, fine, c);
    }),
  );
  const flower = (x, y, z, k) =>
    g.placements.push(new Tree(kinds[k], v(x, y, z), d.sample(0, tau), 1.33, d.sample(1.09, 1.48), 16));
  for (const s of sides) {
    for (let i = 0; i < 68; i++)
      for (const off of [-0.267, 0.201]) {
        flower(
          centre + s * (3.481 + i * 0.394),
          stair - 0.117 + off + d.sample(-0.076, 0.076),
          0.194,
          Math.floor(i / 6) % 4,
        );
      }
    for (let j = 0; j < (s < 0 ? 22 : 25); j++)
      flower(centre + s * 3.481, 260.883 + j * 0.368, 0.146, 2 + (Math.floor(j / 6) % 2));
    for (let j = 0; j < 33; j++) flower(centre + s * (3.316 + 0.361 * j), 292.644, 0.129, 3);
  }
}
