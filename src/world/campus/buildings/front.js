import { verticalProfile, bank268 } from './profiles.js';
import { edge } from '../../../simulation/campus/paths.js';
import { M } from '../../../engine/geometry/context.js';
import { southRow } from './shoprow.js';
import { collegeTower, huronLab } from './institution.js';
import { Dice } from './design.js';
import { clamp, duplicate } from '../../../engine/geometry/math.js';
import { rod, quad } from '../core/geometry.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { reserveBay } from './campusbays.js';
import { Front } from './context-skin.js';

export function streetFront(f, id, l, h, seed) {
  let p = f.at(f.width * 0.5, 0);
  if (id == 138673 && ((p.y < -376.0 && f.n.y < -0.99) || (p.x < 666.2 && f.n.x < -0.99))) {
    return true;
  }
  if (id >= 138647 && id <= 138649 && p.y < -377.7 && f.n.y < -0.994) {
    return true;
  }
  if (id == 138649 && f.n.x < -0.995 && p.x < 486.4) {
    return true;
  }
  if (id >= 138648 && id <= 138649 && p.y < -378.5 && Math.abs(f.n.x) > 0.99) {
    return true;
  }
  if (verticalProfile(f, id, l, h, seed)) {
    return true;
  }
  if (id == 139578 && bank268(f, l, h)) {
    return true;
  }
  if (p.y > -62 || p.y < -453 || p.x < 72 || p.x > 641 || f.width < 1.3 || h - l < 2.2) {
    return false;
  }
  let dist = edge(p.x, p.y);
  if (dist > 53 || id == 138754 || id == 138756 || (id >= 138620 && id <= 138624)) {
    return false;
  }
  if (id == 138837 && Math.abs(f.n.x) > 0.99 && p.y > -108 && p.y < -89.3 && p.x > 291 && p.x < 310) {
    l = Math.max(4.495, l);
  }
  if (id == 138880 && f.n.y < -0.98 && p.y < -371.7) {
    l = Math.max(l, 4.004);
  }
  if (id == 140883 && p.y > -412.6) {
    if (p.x > 273.48 && p.x < 278.419) {
      l = Math.max(l, 6.789);
    }
    if (f.n.y > 0.92) {
      for (let k = 0; k < 2; k++) {
        f.ledge(0, f.width, h - 0.719 + k * 0.333, h - 0.58 + k * 0.333, -0.26, 0.31, new M(0xd4c0a3, 0.0216));
      }
    }
  }
  if (southRow(f, id, l, h, seed)) {
    l = Math.min(4.17, h * 0.56);
  }
  if (id == 138882) {
    return collegeTower(f, l, h, seed);
  }
  if (id == 138861 && h > 14.5 && l < 0.25) {
    return huronLab(f, l, h, seed);
  }
  let ba = id == 138720 && p.y > -302;
  let fins = id >= 139735 && id <= 139738,
    concrete = id >= 141704 && id <= 141708;
  let tower = id == 137746 || fins || concrete || (id >= 139580 && id <= 139589);
  let court = id == 138861 || id == 138841 || id == 138856 || id == 138837 || id == 137745;
  let red = id == 138721 || id == 138722 || id == 138841 || id == 138861 || id == 138333 || id == 138334;
  let market = id == 138876;
  let corner = market && ((f.n.x < -0.94 && p.x < 168) || (f.n.y < -0.94 && p.y < -377));
  if (corner) {
    l = Math.max(l, 4.046);
  }
  let antique = id == 138721 || id == 138722;
  let redLab = id == 137745 || id == 138841;
  let engineering = id == 138649 || id == 138648;
  let historic =
    (id == 138720 && !ba) ||
    id == 138861 ||
    id == 138736 ||
    id == 138741 ||
    id == 138726 ||
    id == 138731 ||
    id == 138722;
  let office = ba || tower || id == 138883 || id == 138649 || id == 138647;
  let rng = new Dice((seed | 1) >>> 0);
  let w = f.width;
  let body = new M(
    antique
      ? 0xc7aa78
      : engineering
        ? 0xae755a
        : redLab
          ? 0x9e5945
          : market
            ? 0xa48152
            : ba
              ? 0xb9aa8b
              : id == 138720
                ? 0xb39a71
                : fins
                  ? 0x848481
                  : concrete
                    ? 0xb2a692
                    : tower
                      ? 0x9a9289
                      : id == 138837
                        ? 0xcab18a
                        : red
                          ? 0x924736
                          : historic
                            ? 0x955743
                            : office
                              ? 0x837c6f
                              : [0xa57559, 0x90624f, 0xb5a287, 0x87493e, 0xac8367][id % 5],
    id == 138837 ? 0.0216 : 0.0215,
  );
  let limestone = historic ? 0xc3ae91 : 0xb3a894;
  let frame = antique
    ? 0xe0d8c9
    : engineering
      ? 0x303130
      : market
        ? 0xa9a9a1
        : office
          ? 0x42464b
          : historic
            ? 0x52483c
            : 0x383338;
  let step = antique ? 4.818 : engineering ? 4.207 : redLab ? 4.03 : tower ? 3.37 : ba ? 4.02 : historic ? 4.24 : 3.62;
  let floors = clamp(Math.trunc(Math.round(h / step)), 1, concrete ? 33 : 18);
  if (id == 138720 && !ba && h > 15.9) {
    floors = 3;
  }
  let dz = h / floors;
  let bays = Math.max(
    1,
    Math.trunc(
      Math.round(
        w /
          (antique
            ? 2.817
            : engineering
              ? 4.381
              : redLab
                ? 3.527
                : market
                  ? 2.15
                  : fins
                    ? 1.863
                    : concrete
                      ? 2.97
                      : tower
                        ? 2.23
                        : court
                          ? id == 138837
                            ? 2.83
                            : 3.19
                          : office
                            ? 3.5
                            : historic
                              ? 3.28
                              : 3.71),
      ),
    ),
  );
  let dx = w / bays;
  let close = dist < 25;
  let look = f.at(0.5 * w, 0, 1.21);
  let towards = edge(look.x, look.y) < dist - 0.314;
  let door =
    l < 0.16 &&
    w > 10.1 &&
    dist < 30 &&
    !ba &&
    p.y < -78 &&
    p.y > -440 &&
    towards &&
    id != 138720 &&
    id != 140883 &&
    id != 138721 &&
    id != 138722 &&
    id != 138333 &&
    id != 138334 &&
    id != 138856 &&
    id != 138841 &&
    id != 137745 &&
    !(id == 138876 && f.n.y > 0.42);
  let slot = Math.trunc(bays / 2);
  let doorA = dx * slot,
    doorB = dx * (slot + 1);
  if (id == 138876 && f.n.y > 0.9 && p.y > -349) {
    f.ledge(0, w, -0.09, 3.54, -0.213, 0, duplicate(body));
    f.ledge(0, w, 3.42, 3.556, 0, 0.223, new M(0x756a61));
    l = 3.54;
  }
  let jamb = id == 138837 && Math.abs(p.y + 99.151) < 8.33 && p.x > 287;
  f.panel(0, w, l - 0.123, h, jamb ? -0.533 : -2.892, new M(0x393534));
  if (market) {
    f.ledge(0, w, h - 0.318, h + 0.211, -0.362, 0.174, new M(0x9c8c75, 0.0216));
    for (let k = 0; k < bays; k++) {
      let m = k * dx;
      f.ledge(m, m + 0.11, Math.max(4.052, l), h - 0.273, 0, 0.067, new M(0x8d6846, 0.0215));
      if (k % 3 == 1) {
        f.ledge(m + 0.11, m + 0.298, Math.max(4.052, l), h - 0.273, 0, 0.059, duplicate(body));
      }
    }
  }
  for (let t of [0.0, w - 0.081]) {
    f.ledge(t, t + 0.081, l - 0.113, h, -0.317, 0.007, duplicate(body));
  }
  if (close && w > 7 && h > 4 && !tower && !ba) {
    let x = w - 0.279;
    let metal = new M(0x6c675e, 0.39);
    rod(f.at(x, 0.393, 0.131), f.at(x, h - 0.128, 0.131), 0.065, metal, 8);
    rod(f.at(x, 0.393, 0.131), f.at(x, 0.167, 0.374), 0.069, metal, 8);
    for (let t = 0.577; t < h - 0.181; t += 3.26) {
      f.ledge(x - 0.081, x + 0.081, t, t + 0.057, 0, 0.212, metal);
    }
  }
  if (id == 138741 || id == 138720 || red) {
    f.ledge(0, w, h - 0.509, h - 0.411, 0, 0.142, new M(limestone));
    for (let x = 0.155; x < w - 0.119; x += 0.552) {
      f.ledge(x, x + 0.132, h - 0.407, h - 0.205, 0, 0.147, new M(limestone));
    }
  }
  if (engineering && w > 3) {
    f.ledge(0, w, h - 0.184, h + 0.12, -0.313, 0.693, new M(0xc6c0b4, 0.41));
    for (let t of [0.311, 0.683, 1.086]) {
      f.ledge(0, w, h + 0.124, h + 0.167, t - 0.111, t, new M(0x92928b));
    }
    for (let k = 0.114; k < w; k += 0.723) {
      f.ledge(k, k + 0.064, h - 0.035, h + 0.151, 0.158, 1.098, new M(0xb0ada6, 0.32));
    }
  }
  if (tower) {
    for (let x = 0.141; x < w - 0.1; x += dx * (concrete ? 2 : 1)) {
      f.ledge(
        x - 0.123,
        x + 0.053,
        l,
        h,
        0.002,
        fins ? 0.532 : 0.327,
        concrete ? new M(0xb4aa9e, 0.0214) : new M(0x66625b, 0.36),
      );
    }
  }
  f.ledge(0, w, h - 0.208, h + 0.086, -0.215, 0.181, new M(limestone));
  f.ledge(0, w, h + 0.086, h + 0.132, -0.18, 0.218, new M(0x505052));
  if (l < 0.2) {
    for (let i = 0; i < bays; i++) {
      if (!door || i != slot) {
        f.ledge(i * dx, (i + 1) * dx, -0.113, 0.471, -0.246, 0.079, new M(court ? 0x988b78 : 0x796c62, 0.0216));
      }
    }
  }
  for (let j = 0; j < floors; j++) {
    let bottom = Math.max(l, j * dz),
      top = (j + 1) * dz;
    if (top <= l + 0.12) {
      continue;
    }
    let margin = office ? dx * 0.061 : historic ? dx * 0.215 : dx * 0.153;
    let sill = bottom + (j == 0 ? 1.034 : office ? 0.69 : 0.86);
    let lintel = top - (office ? 0.32 : historic ? 0.69 : 0.54);
    if (antique) {
      margin = dx * 0.244;
      lintel = top - 0.746;
      sill = bottom + 1.113;
    }
    if (redLab) {
      margin = dx * (j < 1 ? 0.052 : 0.119);
      sill = bottom + 0.584;
      lintel = top - 0.418;
    }
    if (engineering) {
      margin = 0.723;
      sill = bottom + (j == 0 ? 1.241 : 0.582);
      lintel = top - 0.726;
    }
    if (id == 138837) {
      margin = dx * 0.283;
      sill = bottom + (j == 0 ? 1.32 : 1.045);
    }
    if (market) {
      sill = bottom + 0.17;
      lintel = top - 0.621;
      margin = dx * 0.182;
    }
    if (id == 138720 && !ba) {
      sill = bottom + (j ? 0.736 : 0.991);
      lintel = top - 1.032;
    }
    if (lintel < sill + 0.65) {
      f.ledge(0, w, bottom, top, -0.21, 0, duplicate(body));
      continue;
    }
    let fascia = [0x8b2729, 0x2f4444, 0x683028, 0x363236, 0x223c4a][id % 5];
    if (antique) {
      for (let z of [top - 1.1, top - 0.94, top - 0.71, top - 0.416, top - 0.214]) {
        f.ledge(0, w, z, z + 0.081, 0.003, 0.037, new M(0x9d5141, 0.0215));
      }
    } else {
      if (historic || (office && !engineering)) {
        f.ledge(0, w, top - 0.18, top - 0.052, 0, 0.088, new M(limestone));
      }
    }
    for (let i = 0; i < bays; i++) {
      let a = i * dx,
        b = a + dx,
        u = a + margin,
        v = b - margin;
      if (door && j == 0 && i == slot) {
        continue;
      }
      f.ledge(
        a,
        b,
        bottom,
        sill,
        -0.21,
        0,
        office && j && !engineering ? new M(fins ? 0x525961 : 0x81786b, 0.0216) : duplicate(body),
      );
      f.ledge(a, b, lintel, top, -0.21, 0, duplicate(body));
      f.ledge(a, u, sill, lintel, -0.214, 0.003, duplicate(body));
      f.ledge(v, b, sill, lintel, -0.214, 0.003, duplicate(body));
      if (ba) {
        f.ledge(a, a + 0.159, bottom, top, 0.003, 0.19, new M(ba ? 0xd3c8b7 : 0xcfbfaa));
      }
      let shade = rng.pick([0x363c41, 0x454e53, 0x434240, 0x525658, 0x626467]);
      let deep = close && j < 5 && !jamb;
      let depth = deep ? rng.sample(-1.804, -1.142) : -0.498;
      f.panel(u, v, sill, lintel, depth, rng.sample() < 0.102 ? new M(0xb29c76, -1.42) : new M(shade, 0.13));
      let inside = (x, z, y, t, m) => {
        quad(f.at(x, z, depth), f.at(y, t, depth), f.at(y, t, -0.191), f.at(x, z, -0.191), m);
      };
      inside(u, sill, v, sill, new M(0x837769));
      inside(v, lintel, u, lintel, new M(0xb9b2a3));
      inside(u, lintel, u, sill, new M(0x948c80));
      inside(v, sill, v, lintel, new M(0x92887a));
      let mid = (u + v) * 0.5;
      if (rng.sample() < (market ? 0.878 : 0.598)) {
        let bottom = market ? rng.sample(sill + 0.19, sill + 0.833) : rng.sample(sill + 0.174, lintel - 0.15);
        let shade = new M(rng.tint(market ? 0xc9c8bc : office ? 0xaaa99d : 0x9c8c7b, 0.172));
        f.panel(u, v, bottom, lintel, -0.337, duplicate(shade));
        if (deep) {
          f.ledge(u, v, bottom - 0.033, bottom + 0.026, -0.372, -0.286, new M(0x726a60));
          for (let z = bottom + 0.105; z < lintel; z += 0.114) {
            f.panel(u, v, z, z + 0.013, -0.326, new M(0x827968));
          }
        }
      }
      if (deep && j < 3) {
        if (rng.sample() < 0.67) {
          f.ledge(
            u + 0.177,
            v - 0.177,
            lintel - 0.192,
            lintel - 0.146,
            depth + 0.093,
            depth + 0.296,
            new M(0xffe6c2, 1.48),
          );
        }
        if (rng.sample() < 0.66) {
          f.ledge(u + 0.046, mid + 0.191, sill, sill + 0.338, depth + 0.013, depth + 0.489, new M(0x725643));
          for (let n = 0; n < 4; n++) {
            f.ledge(
              u + 0.179 + n * 0.108,
              u + 0.262 + n * 0.108,
              sill + 0.339,
              sill + rng.sample(0.481, 0.667),
              depth + 0.231,
              depth + 0.448,
              new M(rng.pick([0x9e8258, 0x613b2c, 0x464237, 0x94886e])),
            );
          }
        }
      }
      if (engineering) {
        for (let t of [u, v]) {
          f.ledge(t - 0.056, t + 0.056, sill - 0.063, lintel + 0.097, 0, 0.133, new M(0xd1b997));
        }
        f.ledge(u - 0.084, v + 0.084, lintel, lintel + 0.148, 0, 0.151, new M(0xd8c4a8));
        f.ledge(u - 0.066, v + 0.066, sill - 0.156, sill, 0, 0.151, new M(0xbda583));
        if (j == 0) {
          f.ledge(u - 0.047, v + 0.047, 0.344, sill - 0.176, 0.003, 0.069, new M(0xcbb59a, 0.0216));
        }
      }
      if (antique) {
        for (let t of [u - 0.078, v + 0.013]) {
          f.ledge(t, t + 0.092, sill - 0.07, lintel + 0.133, 0.002, 0.107, new M(0xd4c1a3, 0.0216));
        }
        f.ledge(u - 0.174, v + 0.167, lintel + 0.047, lintel + 0.235, 0.008, 0.134, new M(0xb45841));
        f.ledge(u - 0.111, v + 0.111, sill - 0.159, sill, -0.123, 0.173, new M(0xe0ceab));
      }
      if (redLab) {
        f.ledge(a, a + 0.212, bottom, top, 0.002, 0.174, duplicate(body));
        for (let k = 1; k < 4; k++) {
          let pos = u + ((v - u) * k) / 4;
          f.ledge(pos - 0.017, pos + 0.017, sill, lintel, -0.111, -0.044, new M(0x564f46));
        }
        if (j == 0) {
          f.ledge(u, v, 0.263, sill - 0.012, 0.003, 0.128, new M(0x827d6c, 0.0216));
        }
      }
      if (id == 138837 && j == 0) {
        f.ledge(u, v, sill - 0.172, sill, -0.164, 0.226, new M(0xb5ae94, 0.0216));
      }
      if ((id == 138741 || id == 138861) && j < 4) {
        for (let k = -5; k <= 5; k++) {
          let step = (v - u + 0.29) / 11,
            x = mid + k * step;
          f.ledge(
            x - step * 0.463,
            x + step * 0.463,
            lintel + 0.01,
            lintel + 0.317 + 0.093 * Math.trunc(k == 0),
            0.001,
            0.081,
            k ? new M(0xa56b50, 0.0215) : new M(limestone, 0.0216),
          );
        }
      }
      if (court && j < 4) {
        f.ledge(u - 0.101, v + 0.09, sill - 0.173, sill - 0.134, 0, 0.102, new M(0x735848));
      }
      f.panel(u, v, sill, lintel, -0.121, glazing(upperPane));
      let z = market ? sill + (lintel - sill) * 0.234 : lintel - (lintel - sill) * 0.298;
      for (let t of [u, v - 0.066, (u + v) * 0.5 - 0.033]) {
        f.ledge(t, t + 0.064, sill, lintel, -0.149, -0.068, new M(frame));
      }
      f.panel(u, v, z - 0.027, z + 0.033, -0.059, new M(frame));
      f.ledge(u - 0.064, v + 0.064, sill - 0.112, sill, -0.121, 0.131, new M(limestone));
      if (historic && close) {
        f.ledge(u - 0.08, v + 0.08, lintel, lintel + 0.125, 0, 0.069, new M(limestone));
        for (let k = 1; k < 6; k++) {
          f.panel(
            u + 0.02,
            v - 0.02,
            sill + (k * (lintel - sill)) / 6 - 0.012,
            sill + (k * (lintel - sill)) / 6 + 0.011,
            -0.048,
            new M(0xa49985),
          );
        }
      }
    }
  }
  if (door) {
    let a = doorA,
      b = doorB,
      pitch = b - a,
      head = Math.min(3.18, dz - 0.825),
      center = (a + b) * 0.5;
    let r = Math.min(0.972, pitch * 0.317),
      u = center - r,
      v = center + r;
    let extras = new Dice((seed | 47) >>> 0);
    let wood = new M(0x875c3e, 0.0218),
      trim = new M(office ? 0x575758 : historic ? 0x49362a : 0x303332, 0.31);
    let wall = historic ? new M(limestone, 0.0216) : duplicate(body);
    let left = a + 0.158,
      right = b - 0.158;
    f.panel(a, b, 0.033, dz, -2.772, new M(0x96785d, -1.42));
    f.ledge(a, b, 0.031, 0.162, -2.8, 0.447, new M(0x8f857a, 0.0214));
    f.ledge(a, left, 0.146, head, -2.8, 0.147, duplicate(wall));
    f.ledge(right, b, 0.146, head, -2.8, 0.147, duplicate(wall));
    f.ledge(a, b, head, dz, -2.8, 0.121, duplicate(wall));
    for (let k = 0; k < 3; k++) {
      let t = a + pitch * (0.21 + 0.297 * k);
      f.ledge(t - 0.378, t + 0.379, head - 0.094, head - 0.063, -2.26, -1.98, new M(0xffe0b3, 1.62));
      f.ledge(t - 0.427, t + 0.423, 0.176, head - 0.278, -2.766, -2.53, duplicate(wood));
      f.panel(t - 0.379, t + 0.378, 0.254, head - 0.361, -2.523, new M(0x332c29));
      for (let row = 0; row < 4; row++) {
        let z = 0.54 + row * 0.385;
        f.ledge(t - 0.389, t + 0.389, z, z + 0.038, -2.531, -2.317, new M(0xa88156));
        if ((id + row + k) % 3) {
          for (let n = 0; n < 5; n++) {
            let x = t - 0.311 + 0.128 * n;
            f.ledge(
              x,
              x + 0.102,
              z + 0.039,
              z + extras.sample(0.162, 0.35),
              -2.49,
              -2.374,
              new M(extras.pick([0xc09c6b, 0x777567, 0x875141, 0x605c4f, 0xb19771])),
            );
          }
        }
      }
    }
    for (let s of [-1, 1]) {
      let x = s < 0 ? left : v,
        y = s < 0 ? u : right;
      f.panel(x, y, 0.309, head, -0.114, glazing(shopPane));
      f.ledge(x, y, 0.141, 0.413, -0.273, 0.067, trim);
      f.ledge(x, y, head - 0.49, head - 0.423, -0.161, -0.035, trim);
      if (y - x > 2.3) {
        f.ledge((x + y) * 0.5 - 0.034, (x + y) * 0.5 + 0.034, 0.374, head, -0.197, -0.041, trim);
      }
      let p = center + s * r;
      f.ledge(p - 0.063, p + 0.063, 0.143, head, -0.699, 0.016, trim);
      if (y - x > 0.94) {
        f.ledge(x + 0.128, y - 0.116, 0.165, 0.718, -1.61, -0.837, duplicate(wood));
        f.ledge(x + 0.112, y - 0.112, 0.712, 0.771, -1.678, -0.73, new M(0xc4a674));
        for (let t = x + 0.37; t < y - 0.19; t += 0.529) {
          f.ledge(
            t - 0.149,
            t + 0.15,
            0.771,
            rng.sample(0.89, 1.03),
            -1.211,
            -0.881,
            new M(rng.pick([0x653d2b, 0xce9f60, 0x8c5524, 0xe2dab9])),
          );
          if (!historic) {
            continue;
          }
          let o = f.at(t, head, -1.39);
          rod(o.clone(), o.sub(Z.scale(0.587)), 0.009, trim, 5);
          rod(o.sub(Z.scale(0.587)), o.sub(Z.scale(0.747)), 0.052, trim, 9, 0.176);
          rod(o.sub(Z.scale(0.747)), o.sub(Z.scale(0.761)), 0.149, new M(0xffdf97, 1.74), 10);
        }
      }
      let x0 = s < 0 ? u : center,
        x1 = x0 + r,
        t = center + 0.136 * s;
      f.panel(x0, x1, 0.164, head, -0.622, glazing(shopPane));
      for (let z of [0.192, 1.063, 2.348, head - 0.083]) {
        f.ledge(x0, x1, z, z + 0.081, -0.695, -0.547, trim);
      }
      f.ledge(center - 0.042, center + 0.042, 0.156, head, -0.691, -0.543, trim);
      rod(f.at(t, 0.931, -0.44), f.at(t, 1.562, -0.44), 0.018, new M(0xbaa27b, 0.71));
      for (let z of [0.98, 1.512]) {
        rod(f.at(t, z, -0.543), f.at(t, z, -0.44), 0.019, trim, 6);
      }
    }
    f.ledge(a - 0.152, b + 0.151, head - 0.114, head + 0.111, 0.03, 0.685, duplicate(wall));
    if (office) {
      for (let s of [-1, 1]) {
        rod(
          f.at(center + s * pitch * 0.412, head, 0.634),
          f.at(center + s * pitch * 0.412, head + 0.652, 0.129),
          0.022,
          trim,
          6,
        );
      }
    }
    let o = f.at(center, 0.118, 0.68);
    let walk = Math.min(edge(o.x, o.y) - 3.4, 21);
    // The College survey stops at x=96. Clip both sides of the
    // doorway approach to the north walk on the western extension.
    if(o.x<96 && o.x> -187 && o.y> -372 && o.y< -345){
      for(const t of [a-.22,b+.22]){
        const end=f.at(t,0,0),d=f.at(t,0,1).sub(end);
        const pitch=3.05/283.3,slope=d.y+pitch*d.x;
        if(slope<-.01)walk=Math.min(walk,(-371.08-pitch*(end.x-96)-end.y)/slope-.741);
      }
    }
    if (walk > 0.205) {
      f.ledge(a - 0.22, b + 0.22, -0.066, 0.131, 0.011, walk + 0.741, new M(0xa7a399, 0.0214));
      for (let q = 0.98; q < walk + 0.7; q += 1.67) {
        f.ledge(a - 0.22, b + 0.22, 0.128, 0.133, q, q + 0.016, new M(0x75746e));
      }
    }
  }
  return true;
}

// Clip both jambs before emitting any windows, blinds, backing or plinth.
export function collegeFront(f, id, l, h, seed) {
  let p = f.at(f.width * 0.5, 0);
  if (reserveBay(f, id, l, h, seed)) {
    return true;
  }
  if (id == 138741 && ((f.n.x < -0.98 && p.x < 313.33) || (f.n.y < -0.98 && p.y < -378.3))) {
    return true;
  }
  let r = 0,
    c = 0;
  if (id == 138720 && f.n.y < -0.98 && Math.abs(p.y + 367.17) < 0.51) {
    r = 7.76;
    c = (420.63 - f.o.x) / f.u.x;
  }
  if (id == 138720 && f.n.x > 0.98 && Math.abs(p.x - 449.66) < 0.29) {
    r = 5.81;
    c = (-307.21 - f.o.y) / f.u.y;
  }
  if (!r || c + r <= 0 || c - r >= f.width) {
    return streetFront(f, id, l, h, seed);
  }
  let emit = (a, b) => {
    if (b - a < 0.002) {
      return;
    }
    let g = new Front(f.at(a, 0), f.at(b, 0));
    if (!streetFront(g, id, l, h, seed)) {
      g.ledge(0, b - a, l, h, -0.26, 0, new M(0xb59f7c, 0.0215));
    }
  };
  emit(0, c - r);
  emit(c + r, f.width);
  return true;
}
