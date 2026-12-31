import {dundasFixtures} from './dundas-fixtures.js';
import { M, scene } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { box, pole, rod, black, iron, steel, front, tile, white, cream, PI, B, face } from '../core/geometry.js';
import { loft, Slice, patchMesh } from '../core/shapes.js';
import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';

// Glass is its own optical surface. The room and every fixture behind it use
// normal world coordinates, including when viewed from a neighbouring bay.
export const shopPane = -6;

// Glass is its own optical surface. The room and every fixture behind it use
// normal world coordinates, including when viewed from a neighbouring bay.
export const upperPane = -7;

// Glass is its own optical surface. The room and every fixture behind it use
// normal world coordinates, including when viewed from a neighbouring bay.
export const railPane = -8;

export function glazing(kind = shopPane) {
  return new M(0xdbe9ec, kind);
}

export class Room {
  constructor(a = 0, b = 0, wall = 0, s = 0, base = 0) {
    this.a = a;
    this.b = b;
    this.wall = wall;
    this.s = s;
    this.base = base;
  }
  pos(x, depth, z) {
    return new V(x, this.wall + this.s * depth, this.base + z);
  }
  item(x, d, z, w, len, h, m) {
    box(this.pos(x - w / 2, d, z), this.pos(x + w / 2, d + len, z + h), m);
  }
  furnish(k) {
    if (k === 'magic') {
      return;
    }
    if (this.s > 0 && this.a >= 48 && this.b < 144) {
      if (k === 'yue' || k === 'bbq' || k === 'stone' || k === 'trade') {
        this.base = 0.15 + 3 * 0.156;
      }
      if (k === 'spice') {
        this.base = 0.15 + 4 * 0.156;
      }
      if (k === 'eyes') {
        this.base = 0.15 + 2 * 0.156;
      }
      if (k === 'town' || k === 'hair' || k === 'gold' || k === 'brothers') {
        this.base = 0.15 + 0.156;
      }
    }
    let bank = k === 'cibc' || k === 'bank' || k === 'national';
    let cafe =
      k === 'hot' ||
      k === 'stone' ||
      k === 'hey' ||
      k === 'brothers' ||
      k === 'spice' ||
      k === 'bbq' ||
      k === 'laon' ||
      k === 'seoul' ||
      k === 'tim' ||
      k === 'noodle' ||
      k === 'yue' ||
      k === 'dumpling';
    let salon = k === 'spa' || k === 'hair' || k === 'matNB';
    let goods =
      k === 'gifts' ||
      k === 'tea' ||
      k === 'town' ||
      k === 'books' ||
      k === 'trade' ||
      k === 'eyes' ||
      k === 'ankang' ||
      k === 'rex';
    let mid = (this.a + this.b) / 2,
      w = this.b - this.a,
      ceiling = (k === 'trade' ? 3.837 : k === 'seoul' ? 3.691 : 3.175) - this.base;
    let oak = cafe ? 0x8c502e : goods ? 0x925b37 : 0x787475;
    let accent =
      k === 'tea' ? 0x204b3e : k === 'bank' ? 0x18375d : k === 'cibc' ? 0x981a2b : cafe ? 0x90432b : 0x715146;
    let lamp = new M(cafe ? 0xffd89c : 0xfff7df, 2.08);
    let plaster = new M(bank ? 0xd7d7cf : cafe ? 0xb39172 : 0xd6c9b2, -1.33);
    this.item(
      mid,
      k === 'rex' || bank ? 0.125 : 2.26,
      -0.11,
      w,
      k === 'rex' || bank ? 6.46 : 4.31,
      0.11,
      new M(cafe ? 0x725442 : 0xb9aea1, 0.25),
    );
    this.item(mid, 6.41, 0, w, 0.17, ceiling, duplicate(plaster));
    this.item(mid, 0, ceiling, w, 6.57, 0.075, duplicate(plaster));
    for (let x of [this.a + 0.067, this.b - 0.067]) {
      if (x > 16 || k === 'context') {
        this.item(x, 0.15, -this.base, 0.134, 6.4, 3.18, duplicate(plaster));
      }
    }
    if (k === 'context') {
      return;
    }
    let n = Math.max(1, Math.trunc(w / 1.92));
    for (let j = 0; j < n; j++) {
      let x = this.a + ((j + 0.5) * w) / n;
      for (let d of [2.44, 4.81]) {
        if (cafe) {
          rod(this.pos(x, d, ceiling), this.pos(x, d, ceiling - 0.39), 0.008, new M(black), 6);
          rod(this.pos(x, d, ceiling - 0.51), this.pos(x, d, ceiling - 0.39), 0.167, new M(0x613c27), 12, 0.064);
          rod(this.pos(x, d, ceiling - 0.536), this.pos(x, d, ceiling - 0.506), 0.134, duplicate(lamp), 12);
        } else {
          this.item(x, d, ceiling - 0.063, 0.22, 1.057, 0.046, new M(iron));
          this.item(x, d + 0.024, ceiling - 0.072, 0.194, 1.01, 0.016, duplicate(lamp));
        }
      }
      if (cafe) {
        if(k==='laon'||k==='brothers')continue;
        let z = Math.min(1.38, ceiling - 0.815),
          width = Math.min(1.52, w / n - 0.127);
        let artwork =
          k === 'stone'
            ? 'menu'
            : k === 'yue'
              ? 'matBuffet'
              : k === 'hot'
                ? 'matHot'
                : k === 'hey'
                  ? 'matNoodle'
                  : j % 2
                    ? 'matSpecial'
                    : 'matCombo';
        this.item(x, 6.262, z, width, 0.117, 0.716, new M(black));
        front(x, this.wall + this.s * 6.254, this.base + z + 0.037, width - 0.073, 0.642, tile(artwork), this.s);
        for (let off = (-w / n) * 0.44; off < (w / n) * 0.45; off += 0.129) {
          this.item(x + off, 6.299, 0.02, 0.066, 0.086, z - 0.03, new M(oak));
        }
      } else {
        if (bank) {
          if (j == Math.trunc(n / 2)) {
            this.item(x, 6.281, 0, w / n, 0.12, ceiling, new M(accent));
            for (let off = -0.67; off < 0.74; off += 0.137) {
              this.item(x + off, 6.246, 0.014, 0.048, 0.041, ceiling - 0.041, new M(oak));
            }
          } else {
            this.item(x, 6.265, 0.137, w / n - 0.08, 0.119, 1.92, new M(0x47474b));
            this.item(x, 6.243, 0.18, w / n - 0.172, 0.024, 1.82, new M(0x7a8e9e, 0.34));
            for (let i = 0; i < 9; i++) {
              this.item(x, 6.201, 0.795 + 0.053 * i, w / n - 0.158, 0.056, 0.026, new M(0xbac6c6));
            }
          }
        } else {
          if (k === 'gold') {
            let span = w / n - 0.051;
            this.item(x, 6.174, 0.079, span, 0.193, ceiling - 0.135, new M(0x453328));
            for (let a of [x - 0.478 * span, x + 0.478 * span]) {
              this.item(a, 5.79, 0.072, 0.049, 0.432, ceiling - 0.134, new M(0x36271f));
            }
            for (let row = 0; row < 4; row++) {
              let z = 0.394 + row * 0.482;
              this.item(x, 5.826, z, span, 0.389, 0.036, new M(0x291c1a));
              this.item(x, 5.814, z + 0.005, span, 0.017, 0.018, new M(0xb39a69));
              for (let k = 0; k < 4; k++) {
                let p = this.pos(x + (k - 1.5) * span * 0.234, 5.981, z + 0.036);
                let tone = [0x725336, 0xd3c7b9, 0x778566, 0xb29052];
                let h = 0.184 + 0.034 * ((row + j + k * 3) % 5);
                loft(
                  p.clone(),
                  1,
                  new M(tone[(row + j + k) % 4], 0.27),
                  [
                    new Slice(0, 0, 0, 0.058, 0.058),
                    new Slice(h * 0.41, 0, 0, 0.113, 0.113),
                    new Slice(h * 0.75, 0, 0, 0.089, 0.089),
                    new Slice(h * 0.876, 0, 0, 0.044, 0.044),
                    new Slice(h, 0, 0, 0.053, 0.053),
                  ],
                  9,
                );
              }
            }
          } else {
            if (salon) {
              this.item(x, 6.212, 0.308, 1.29, 0.164, 1.63, new M(black));
              front(
                x,
                this.wall + this.s * 6.201,
                this.base + 0.355,
                1.19,
                1.535,
                tile(j % 2 ? 'matHair' : 'matSalon'),
                this.s,
              );
            } else {
              let colors = [0xa05837, 0x254a41, 0xab2f31, 0xdcb068, 0x395872, 0xefe5ce, 0xbc8a4d];
              let pitch = (w / n - 0.12) / 10;
              this.item(x, 6.193, 0.055, w / n - 0.012, 0.196, ceiling - 0.155, new M(k === 'rex' ? 0x53636a : oak));
              for (let row = 0; row < (ceiling > 2.38 ? 6 : 5); row++) {
                let z = 0.198 + 0.312 * row;
                this.item(x, 5.904, z, w / n - 0.018, 0.319, 0.043, new M(k === 'rex' ? white : 0x382d25));
                for (let t = 0; t < 10; t++) {
                  let px = x + (t - 4.5) * pitch;
                  let seed = j * 7 + Math.trunc(t / 2) + row * 9;
                  let color = k === 'rex' && seed % 3 ? 0xe7e6e7 : colors[(seed + Math.trunc(row / 2)) % 7];
                  this.item(px, 5.951, z + 0.045, pitch * 0.93, 0.197, 0.177 + 0.017 * (seed % 5), new M(color));
                  if (k === 'rex' || k === 'tea') {
                    this.item(px, 5.946, z + 0.09, pitch * 0.863, 0.009, 0.042, new M(colors[(seed + 3) % 7]));
                  }
                }
              }
            }
          }
        }
      }
    }
    if(dundasFixtures(this,k,ceiling))return;
    let cx = mid + 0.085 * w,
      cw = w * 0.65;
    if (k === 'rex') {
      cx = this.a + 4.8;
      cw = 3.08;
      for (let x = this.a + 8.55; x < this.b - 1.3; x += 2.83) {
        this.item(x, 2.191, 0.013, 0.255, 3.44, 1.725, new M(0xc3c6c9));
        for (let row = 0; row < 5; row++) {
          let z = 0.265 + 0.297 * row;
          this.item(x, 2.108, z, 0.918, 3.56, 0.045, new M(0xd6dadd));
          for (let side of [-1, 1]) {
            for (let i = 0; i < 12; i++) {
              let palette = [0x599fa7, 0x174c69, 0xdfb967, 0xa46c75, 0xd3d3d3];
              let d = 2.16 + i * 0.287;
              let seed = (Math.trunc(x) + row * 4 + Math.trunc(i / 3)) % 5;
              this.item(
                x + side * 0.307,
                d,
                z + 0.046,
                0.254,
                0.24,
                0.168 + 0.018 * (seed % 4),
                new M(seed < 2 ? 0xe9e6dc : palette[seed]),
              );
              this.item(x + side * 0.307, d - 0.006, z + 0.112, 0.268, 0.255, 0.051, new M(palette[(seed + 1) % 5]));
            }
          }
        }
        this.item(x, 2.17, 1.76, 0.85, 0.046, 0.193, new M(0x007e91));
      }
    }
    this.item(cx, 4.647, 0.018, cw, 0.66, 0.993, new M(oak));
    this.item(cx, 4.546, 0.983, cw + 0.082, 0.8, 0.072, new M(bank ? 0xe8e6de : 0x362923));
    this.item(cx, 4.622, 0.086, cw, 0.025, 0.071, new M(iron));
    for (let i = 0; i < Math.max(1, Math.trunc(cw / 2)); i++) {
      let x = cx - cw * 0.33 + 1.894 * i;
      this.item(x, 4.842, 1.02, 0.065, 0.14, 0.267, new M(black));
      this.item(x, 4.799, 1.153, 0.389, 0.054, 0.246, new M(iron));
      this.item(x, 4.789, 1.171, 0.342, 0.012, 0.194, new M(bank ? 0x578dcc : 0x73908e, 1.51));
    }
    if (cafe || k === 'tea') {
      for (let j = 0; j < Math.trunc(cw / 0.089); j++) {
        this.item(cx - cw * 0.5 + 0.047 + j * 0.089, 4.617, 0.157, 0.052, 0.036, 0.794, new M(0x724428));
      }
      for (let q of [cx - cw * 0.44, cx + cw * 0.42]) {
        for (let j = 0; j < 5; j++) {
          let p = this.pos(q, 4.905, 1.056 + 0.027 * j);
          rod(p.clone(), p.add(Z.scale(0.115)), 0.036, new M(cream), 9, 0.046);
        }
      }
    }
    if (bank || k === 'tea' || salon) {
      // Centre the plant in the last gap between desks so its leaves
      // clear both tabletops. Keep the side aisle by the checkout free.
      const last = this.a + 0.734 + Math.floor((w - 0.734 - 0.53) / 1.905) * 1.905;
      const potX = !salon && w > 3.2 ? last - 1.905 / 2 : this.b - 0.932;
      let pot = this.pos(potX, 3.392, 0.013);
      rod(pot.clone(), pot.add(Z.scale(0.408)), 0.137, new M(0x705541), 12, 0.19);
      for (let k = 0; k < 17; k++) {
        let a = 2.4 * k;
        let dir = X.scale(Math.cos(a)).add(Y.scale(Math.sin(a))),
          cross = Z.cross(dir);
        let centre = pot.add(Z.scale(0.383));
        let tip = centre.add(dir.scale(0.143 + 0.054 * (k % 4))).add(Z.scale(0.403 + 0.114 * (k % 5)));
        rod(centre.clone(), tip.clone(), 0.008, new M(0x365532), 5);
        patchMesh(3, 7, new M(k % 2 ? 0x456936 : 0x25452c), (u, t) => {
          return centre
            .add(tip.sub(centre).scale(0.28 + 0.72 * t))
            .add(cross.scale((u - 0.5) * 0.126 * Math.sin(t * PI)))
            .add(Z.scale(0.167 * Math.sin(t * PI)));
        });
      }
    }
    if (cafe || salon || bank) {
      for (let x = this.a + 0.734; x < this.b - 0.53; x += 1.905) {
        if (Math.abs(x - mid) < 0.65 && w > 3.25) {
          continue;
        }
        let d = 2.86;
        if (!salon) {
          this.item(x, d, 0.745, 0.77, 0.64, 0.054, new M(oak, 0.29));
          this.item(x, d + 0.272, 0, 0.096, 0.096, 0.746, new M(iron));
          this.item(x, d + 0.18, 0.8, 0.166, 0.182, 0.104, new M(cream));
          rod(this.pos(x + 0.19, d + 0.12, 0.8), this.pos(x + 0.19, d + 0.12, 0.996), 0.036, new M(accent));
        }
        for (let t of [2.419, 3.825]) {
          if (salon && t > 3) {
            continue;
          }
          this.item(x, t, 0.422, 0.49, 0.426, 0.079, new M(accent));
          this.item(x, t + (t > 3 ? 0.391 : 0), 0.47, 0.478, 0.05, 0.468, new M(accent));
          for (let q of [x - 0.201, x + 0.201]) {
            for (let e of [t + 0.024, t + 0.36]) {
              this.item(q, e, 0, 0.033, 0.034, 0.446, new M(iron));
            }
          }
        }
        if (salon) {
          this.item(x, 3.48, 0.18, 0.753, 0.087, 1.93, new M(0x444340, 0.87));
        }
      }
    }
    if (goods || (!cafe && !bank && !salon)) {
      let labels = [0xc0472e, 0x24402f, 0xd7ae6f, 0xe7d8b9, 0x9e7839, 0x64352f, 0x385669];
      for (let x of [this.a + 0.371, this.b - 0.371]) {
        this.item(x, 2.252, 0, 0.49, 3.69, 2.176, new M(oak));
        let dir = x < mid ? 1 : -1;
        let edge = x + dir * 0.257;
        for (let row = 0; row < 5; row++) {
          let z = 0.365 + 0.353 * row;
          this.item(edge, 2.24, z, 0.423, 3.67, 0.036, new M(iron));
          for (let j = 0; j < 15; j++) {
            let id = Math.abs(Math.trunc(x * 11)) + j * 7 + row * 5;
            let h = 0.16 + 0.026 * (id % 5);
            this.item(
              edge + 0.096 * dir,
              2.292 + 0.231 * j,
              z + 0.037,
              0.169,
              0.185,
              h,
              new M(labels[Math.trunc(id / 3) % 7], -1.33),
            );
            if (!(k === 'books')) {
              this.item(edge + 0.096 * dir, 2.287 + 0.231 * j, z + 0.064, 0.175, 0.19, 0.061, new M(cream));
            }
          }
        }
      }
      if (w > 3.94) {
        for (let x of [this.a + 1.044, this.b - 1.044]) {
          this.item(x, 2.368, 0, 0.93, 0.72, 0.74, new M(oak));
          for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 5; j++) {
              if (!j) {
                this.item(x, 2.365, 0.73 + 0.299 * i, 0.96, 0.55, 0.026, new M(iron));
              }
              let xx = x + (j - 2) * 0.181;
              let q = this.pos(xx, 2.52, 0.757 + 0.299 * i);
              rod(q.clone(), q.add(Z.scale(0.178)), 0.069, new M(labels[(j + 3 * i) % 7]), 8);
              rod(q.add(Z.scale(0.178)), q.add(Z.scale(0.205)), 0.072, new M(0xdbb978), 8);
            }
          }
        }
      }
    }
  }
}

// Upper-storey openings cut through the brick skin. Every aperture has
// splayed jambs, glazing, reveal, cloth or blinds and its own recessed wall.
export function upperWindows(a, b, y, z, h, s, cols, frame, ribbon, masonry, annie = false) {
  let step = (b - a) / cols;
  for (let j = 0; j < cols; j++) {
    let x = a + step * (j + 0.5),
      w = step * (ribbon ? 0.91 : 0.63),
      l = x - w / 2,
      r = x + w / 2;
    let boxAt = (left, right, from, to, low, high, mat) => {
      B(left, y + from * s, low, right, y + to * s, high, mat);
    };
    boxAt(x - step * 0.5, l, 0, 1.24, z, z + h, duplicate(masonry));
    boxAt(r, x + step * 0.5, 0, 1.24, z, z + h, duplicate(masonry));
    let style = scene.gen.sample() % 7 | 0;
    boxAt(l, r, 0.994, 1.24, z, z + h, style == 1 ? new M(0xc0915c, 1.14) : new M(0x373334));
    for (let t of [l, r - 0.063]) {
      boxAt(t, t + 0.063, -0.034, 0.217, z, z + h, new M(frame));
    }
    for (let t of [z, z + h - 0.064, z + h * 0.737]) {
      boxAt(l, r, -0.046, 0.169, t, t + 0.063, new M(frame));
    }
    front(x, y + 0.061 * s, z + 0.025, w - 0.049, h - 0.048, glazing(upperPane), s);
    let n = Math.max(2, Math.trunc(w / 0.89));
    for (let i = 1; i < n; i++) {
      boxAt(l + (w * i) / n - 0.026, l + (w * i) / n + 0.026, -0.032, 0.142, z, z + h, new M(frame));
    }
    if (annie) {
      // Use the glass and reveal above the stair. Keep the original shade
      // draw so later lots still receive their own deterministic fittings.
      const hi=z+h;
      boxAt(l+.043,r-.048,.449,.951,z,z+.239,new M(0x694338));
      boxAt(l+.031,r-.031,.432,.972,z+.226,z+.286,new M(0xd4ad79));
      if(j===0){
        boxAt(l+.065,r-.065,.836,.945,z+.319,hi-.151,new M(0x483839));
        boxAt(l+.106,r-.114,.812,.841,z+.382,hi-.211,new M(0x91a6ad,.54));
        for(const p of [l+.076,r-.082])
          boxAt(p-.022,p+.022,.772,.828,z+.359,hi-.213,new M(0xffdec0,1.38));
        pole(x,y+.538*s,z+.287,z+.536,.034,new M(steel),7);
        boxAt(x-.195,x+.195,.36,.548,z+.519,z+.867,new M(0x743937));
        boxAt(x-.144,x+.144,.387,.525,z+.876,z+.972,new M(0x512828));
      }else{
        boxAt(l+.087,r-.096,.579,.928,z+.753,z+.788,new M(0x905f49));
        for(const [n,depth,base,height,c] of [[0,.714,.288,.267,0xe9ccac],[1,.6,.288,.169,0x80383c],[2,.71,.288,.314,0x586f84],[0,.715,.788,.313,0x4f6859],[1,.747,.788,.243,0xe6d8bd]]){
          const p=x-.173+n*.16,h=z+base;
          pole(p,y+depth*s,h,h+height,.053,new M(c),7);
          pole(p,y+depth*s,h+height,h+height+.043,.025,new M(iron),6);
        }
        for(let j=0;j<5;j++){
          const t=hi-.061-j*.073;
          face(new V(l,y+.326*s,t),X.scale(w),new V(0,.042*s,-.039),new M(0xddc9b5));
        }
      }
    } else if (style < 3) {
      let limit = z + h * (0.51 - 0.177 * style);
      for (let t = z + h - 0.05; t > limit; t -= 0.058) {
        face(new V(l, y + 0.229 * s, t), X.scale(w), new V(0, 0.042 * s, -0.049), new M(style ? 0xc4b49e : 0x8c9298));
      }
      boxAt(l, r, 0.226, 0.289, limit - 0.034, limit, new M(iron));
    } else {
      for (let k = 0; k < 2; k++) {
        let edge = k ? r : l,
          span = w * (k ? -0.204 : 0.175) * (0.69 + 0.105 * style);
        patchMesh(18, 3, new M(style % 2 ? 0xb0a39b : 0x675749), (u, t) => {
          return new V(edge + span * u, y + s * (0.291 + 0.054 * Math.sin(u * 28.6)), z + 0.042 + (h - 0.042) * t);
        });
      }
      boxAt(l + 0.106, r - 0.116, 0.465, 0.784, z + 0.064, z + 0.42, new M(0x413932));
      boxAt(l + 0.102, r - 0.111, 0.447, 0.786, z + 0.42, z + 0.468, new M(0x887058));
    }
    boxAt(l - 0.105, r + 0.105, -0.17, 0.18, z - 0.11, z - 0.024, new M(ribbon ? frame : 0xc5b5a1));
    if (!ribbon) {
      boxAt(l - 0.12, r + 0.12, -0.134, 0.04, z + h + 0.05, z + h + 0.18, new M(0x9e8674));
    }
  }
}
