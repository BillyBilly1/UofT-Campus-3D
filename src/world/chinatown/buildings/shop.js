import {bankParcel as bankParcelDundas} from '../downtown/bank.js';
import {salon455} from './dundas-455.js';
import {highSoffit} from './magic-landing.js';
import {harmony,noodles478} from './dundas-478.js';
import { dundasWest } from '../spadina-south/dundas-west.js';
import { eastShop } from './dundas-east.js';
import { bankParcel } from './scotiabank.js';
import { dragonParcel } from './dragon-city.js';
import { noodleBay } from './china-return.js';
import { section } from './china-blocks.js';
import { group, M, choose, block, scene } from '../../../engine/geometry/context.js';
import { B, tile, black, steel, pole, iron, front, silver, cream, rod } from '../core/geometry.js';
import { Room, upperWindows, glazing } from './interiors.js';
import { northGround } from './storefront.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { facadeDetails } from './details.js';

export function shop(p, s = 1) {
  let { a: a, b: b, y: y, h: h, name: k, brick: brick, trim: trim, step: step, floors: floors } = p;
  let x = (a + b) / 2,
    w = b - a,
    base = 0.15 + step;
  group((s > 0 ? 'N / ' : 'S / ') + k + ' ' + String(Math.trunc(a)));
  if(s===-1&&((k==='cibc'&&a===49.07)||(k==='ankang'&&a===62.54)||(k==='tim'&&a===68)))return bankParcelDundas(k);
  if (k === 'context' && a >= 188.75 && b <= 213.5) return eastShop(p, s);
  if (s<0 && k==='context' && b<=-25) {
    dragonParcel(p);
    return;
  }
  if(s>0 && b<=-25) {
    const original=Math.max(1,Math.round((h-4.3)/3.1));
    // The north-west corner has a continuous two-storey roofline.
    for(let i=1;i<original;i++)for(let j=0;j<4;j++)scene.gen.sample();
    if (a >= -50.5) {
      // Retain the former trim choice and three first-floor shade draws.
      for(let i=0;i<4;i++)scene.gen.sample();
      bankParcel(a,b);
      return;
    }
    // Three western shop volumes keep their original group and stream offsets.
    // One frame material choice and three shades on the old second storey.
    for (let i=0;i<4;i++)scene.gen.sample();
    dundasWest(a);
    return;
  }
  let depth = (d) => {
    return y + d * s;
  };
  let piece = (u, v, d, f, z, top, m) => {
    B(u, depth(d), z, v, depth(f), top, m);
  };
  let mat = tile(brick, 2.68);
  let surveyed = s > 0 && a >= 48 && b < 144;
  const salon=k==='matNB'&&s<0;
  piece(a, b, 6.56, 18, salon?4.48:0, h, mat);
  const split=s>0&&((k==="trade"&&a===85.7)||(k==="hey"&&a===89.2));
  if(!salon)piece(a,b,0,6.58,split?3.796:k==="magic"?highSoffit:3.18,4.48,mat);
  piece(a, b, 1.235, 6.58, 4.48, h, mat);
  if(!split&&!salon)new Room(a,b,y,s,base).furnish(k);
  piece(a - 0.02, b + 0.02, -0.112, 18.05, h, h + 0.16, new M(0x564e4a));
  piece(a, b, -0.16, 0.01, h - 0.27, h - 0.16, new M(0x826c60));
  if(!salon)piece(a, b, -0.065, 0.01, 4.12, 4.24, new M(trim));
  if (!floors) {
    floors = Math.max(1, Math.trunc(Math.round((h - 4.3) / 3.1)));
  }
  let interval = (h - 4.48) / floors;
  for (let i = 0; i < floors; i++) {
    let bottom = 4.48 + i * interval,
      sill = bottom + 0.15 * interval,
      top = sill + interval * 0.58;
    piece(a, b, 0, 1.24, bottom, sill, mat);
    piece(a, b, 0, 1.24, top, bottom + interval, mat);
    for (let x of [a, b - 0.17]) {
      piece(x, x + 0.17, 0, 1.24, sill, top, mat);
    }
    upperWindows(
      a + 0.17,
      b - 0.17,
      y,
      sill,
      interval * 0.58,
      s,
      Math.max(2, Math.trunc(w / 2.45)),
      choose([black, 0x3f3631, 0x6c6059, 0xe0dcca]),
      salon || k === 'cibc' || k === 'spa' || k === 'bank' || k === 'spice' || k === 'sacred',
      mat,
      k === 'hair' && i === 0,
    );
  }
  if (h > 9) {
    piece(a + 0.5, a + w * 0.45, 4, 7, h, h + 0.72, tile('grit', 1, 0xb4bfbd));
    for (let i = a + 0.6; i < a + w * 0.45; i += 0.26) {
      piece(i, i + 0.09, 3.97, 4, h + 0.12, h + 0.59, new M(steel));
    }
  }
  if (s===1 && k==='context' && a===180.5) {
    section(new V(a,y),new V(b,y),noodleBay);
    block(a,y,b-2.092,y+18);
    block(b-2.092,y+0.71,b-0.329,y+18);
    block(b-0.329,y-0.063,b,y+18);
    return;
  }
  if(salon)return salon455(a,b,y);
  if (surveyed) {
    if(split)(k==="trade"?harmony:noodles478)();
    else northGround(p);
    piece(a, b, -0.241, 0.015, h - 0.115, h - 0.047, new M(0x625952));
    if (!(k === 'bank') && !(k === 'tea')) {
      for (let x = a + 0.139; x < b - 0.18; x += 0.36) {
        piece(x, x + 0.124, -0.126, 0.01, h - 0.44, h - 0.257, mat);
      }
      let x = b - 0.077;
      pole(x, y - 0.112, 4.459, h - 0.31, 0.047, new M(0x5d504a, 0.49), 12);
      for (let z = 4.682; z < h - 0.34; z += 1.53) {
        pole(x, y - 0.112, z, z + 0.043, 0.056, new M(0x89776d, 0.43), 10);
      }
    }
    return;
  }
  piece(a, a + 0.235, -0.025, 1.24, 0, 3.3, mat);
  piece(b - 0.235, b, -0.025, 1.24, 0, 3.3, mat);
  let inside = glazing();
  let door = a + w * (s > 0 ? 0.63 : 0.35),
    dw = Math.min(w * 0.37, 1.88);
  let dl = door - dw * 0.5,
    dr = door + dw * 0.5;
  piece(dl, dr, 0.76, 0.85, base + 2.39, 3.25, new M(iron));
  front(door, depth(0.818), base + 0.13, dw - 0.12, 2.28, duplicate(inside), s);
  for (let u of [dl + 0.06, door, dr - 0.06]) {
    piece(u - 0.026, u + 0.026, 0.79, 0.89, base, 3.15, new M(silver));
  }
  piece(dl, dr, 0.76, 0.78, base + 2.34, base + 2.42, new M(silver));
  for (let u of [door - 0.12, door + 0.12]) {
    piece(u - 0.013, u + 0.013, 0.723, 0.79, base + 0.72, base + 1.18, new M(cream));
  }
  piece(dl - 0.008, dr + 0.008, -0.04, 2.241, 0, base, tile('grit', 1.1));
  let ns = Math.trunc(Math.round(step / 0.155));
  for (let j = 0; j < ns; j++) {
    let q = -0.04 - 0.265 * (ns - j);
    piece(dl, dr, q, q + 0.27, 0, 0.15 + (step * (j + 1)) / ns, tile('grit', 0.95));
  }
  if (ns > 1) {
    let l = depth(-0.04 - 0.265 * ns);
    rod(new V(dl, l, 0.15), new V(dl, l, 1), 0.022, new M(iron));
    rod(new V(dl, l, 1), new V(dl, depth(0.63), base + 0.95), 0.023, new M(iron));
  }
  for (let [u, v] of [
    [a + 0.22, dl],
    [dr, b - 0.22],
  ]) {
    if (v - u < 0.01) {
      continue;
    }
    piece(u, v, 0, 1.23, 0, base + 0.44, new M(trim));
    piece(u + 0.005, v - 0.005, 0.096, 2.233, 0, base + 0.44, new M(iron));
    piece(u, v, -0.01, 0.1, base + 0.39, base + 0.46, new M(steel));
    let count = Math.max(1, Math.trunc(Math.round((v - u) / 1.24)));
    for (let j = 0; j < count; j++) {
      let ww = (v - u) / count,
        xx = u + (j + 0.5) * ww;
      front(xx, depth(0.062), base + 0.49, ww - 0.046, 2.98 - base, duplicate(inside), s);
      piece(xx - ww * 0.5, xx - ww * 0.5 + 0.04, 0.01, 0.102, base + 0.45, 3.26, new M(trim));
    }
    for (let xx of [u, v - 0.054]) {
      piece(xx - 0.007, xx + 0.061, -0.021, 0.75, 0, 3.27, new M(trim));
    }
    if (v - u > 0.92) {
      let center = (v + u) / 2;
      if (
        k === 'stone' ||
        k === 'bbq' ||
        k === 'yue' ||
        k === 'hot' ||
        k === 'tea' ||
        k === 'hair' ||
        k === 'magic' ||
        k === 'trade' ||
        k === 'herb' ||
        k === 'dumpling'
      ) {
        let poster =
          k === 'tea'
            ? 'milktea'
            : k === 'hair'
              ? 'barber'
              : k === 'trade'
                ? 'herbal'
                : k === 'yue'
                  ? 'lunch'
                  : k === 'hot'
                    ? 'hotpot'
                    : 'menu';
        front(center, depth(-0.04), base + 0.45, v - u - 0.08, k === 'tea' ? 0.55 : 1.15, tile(poster), s);
      }
      if (k === 'bbq' || k === 'yue' || k === 'tim' || k === 'laon') {
        front(center, depth(-0.032), 2.39, 0.6, 0.24, tile('open'), s);
      }
    }
  }
  let shared = k === 'ankang' || k === 'tim' || k === 'cibc';
  let z = shared ? 2.864 : k === 'spa' || k === 'sacred' ? 3.102 : 3.19;
  let top = shared ? 3.405 : k === 'spa' || k === 'sacred' || k === 'seoul' ? 3.874 : 4.164;
  piece(a + 0.04, b - 0.04, -0.31, -0.003, z, top, new M(trim));
  if (k === 'tim') {
    for (let side of [-1, 1]) {
      front(x + side * 1.951, depth(-0.317), z + 0.032, 3.45, 0.477, tile(k), s);
    }
  } else {
    if (k === 'cibc') {
      for (let at of [58.633, 60.075]) {
        piece(at - 0.534, at + 0.534, -0.073, 0.128, 0.15, 2.48, new M(0x5a595b));
        front(at, depth(-0.081), 2.071, 0.92, 0.378, tile('atm'), s);
        piece(at - 0.36, at + 0.36, -0.084, -0.074, 1.188, 1.906, new M(iron));
        front(at, depth(-0.091), 1.395, 0.48, 0.339, new M(0x87a7ca, 0.69), s);
        piece(at - 0.319, at + 0.319, -0.22, -0.076, 1.073, 1.13, new M(steel));
      }
    } else {
      if (!(k === 'context')) {
        front(x, depth(-0.317), z + 0.032, w - 0.19, top - z - 0.064, tile(k), s);
      }
    }
  }
  if (!shared && !(k === 'context')) {
    for (let u = a + 0.58; u < b - 0.46; u += 1.33) {
      rod(new V(u, depth(-0.2), 4.16), new V(u, depth(-0.63), 4.29), 0.018, new M(black));
      piece(u - 0.12, u + 0.12, -0.7, -0.55, 4.21, 4.3, new M(black));
    }
  }
  if (a > 10 && b < 150) {
    facadeDetails(a, b, y, s, h, k, door, base);
  }
  block(a, depth(0.01), dl, depth(17));
  block(dl, depth(0.818), dr, depth(17));
  block(dr, depth(0.01), b, depth(17));
}
