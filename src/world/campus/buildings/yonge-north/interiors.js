import { customDesk, baxter } from './counters.js';
// Window displays in local metres. Shallow recesses have solid returns
// and a full back wall. Exteriors follow the field notes in yonge-north.md.
// Contents away from windows are interpretations of the business type.
import {
  B,
  M,
  v,
  X,
  Y,
  Z,
  face,
  rod,
  label,
  place,
  panel,
  quad,
  glazing,
  ink,
  clay,
  wine,
  iron,
  oak,
  brass,
  ash,
  stone,
  cream,
  linen,
  fern,
  bronze,
  zinc,
  pewter,
  slate,
  lead,
  lamp,
  flowers,
  rail,
} from '../axis-north/fabric.js';
import { black, glowing, ruby, cobalt, snow, copper, sneakers } from '../bloor-mink/fittings.js';

const jade = new M(0x639985, 0.31),
  blue = new M(0x5482a7, 0.36),
  rose = new M(0xcb9193, 0.28),
  pale = new M(0xffded0, 0.26),
  pine = new M(0xc59661, 0.25),
  cherry = new M(0xa13432, 0.27),
  saffron = new M(0xe4ad49, 0.3),
  terracotta = new M(0xc35338, 0.29),
  lemon = new M(0xb8cb47, 0.31),
  violet = new M(0x484165, 0.31),
  neon = new M(0xff183e, 1.79),
  mint = new M(0x18db72, 1.42),
  electric = new M(0x2e6bff, 1.67),
  mirror = new M(0x718385, 0.56),
  milk = new M(0xeee4d4, 0.27),
  birch = new M(0xb59b7c, 0.28),
  wall = new M(0x59534d, 0.0213),
  tile = new M(0xe8ddcc, 0.0212);
const disk = (x, y, z, r, h, m, s = r, n = 10) => rod(v(x, y, z), v(x, y, z + h), r, m, n, s);
const wheel = (x, y, z, r, m, n = 16) => rod(v(x, y, z), v(x, y - 0.028, z), r, m, n);
const bar = (x, y, z, a, b, c, m, r = 0.019) => rod(v(x, y, z), v(a, b, c), r, m, 5);
const block = (x, y, z, w, d, h, m) => B(x - w * 0.5, y - d * 0.5, z, x + w * 0.5, y + d * 0.5, z + h, m);
function tube(text, x, y, z, w, h, m, oval) {
  label(text, x, y, z, w, h, m, 0.11);
  let last;
  for (let i = 0; i <= 24; i++) {
    const a = (i * Math.PI) / 12,
      p = v(x + w * 0.64 * Math.cos(a), y + 0.008, z + h * (0.53 + 1.04 * Math.sin(a)));
    if (i) rod(p, last, 0.013, oval, 5);
    last = p;
  }
}
function vial(x, y, z, m, height = 0.28) {
  disk(x, y, z, 0.052, height * 0.72, m, 0.052, 6);
  disk(x, y, z + height * 0.72, 0.052, height * 0.094, m, 0.022, 6);
  disk(x, y, z + height * 0.814, 0.022, height * 0.186, brass, 0.022, 6);
  panel(x - 0.029, x + 0.029, y - 0.054, z + height * 0.17, z + height * 0.53, cream);
}
// Cropped blazers, fitted darts and flared skirts are made from separate
// closed fabric lengths draped from shaped wooden hangers. No mannequins.
function clothes(x, y, z, width, fabric, edge, length, skirt = false) {
  const Xs = (u) => x + u * width;
  function ribbon(levels, m) {
    let last;
    for (let [u, a, b, t] of levels) {
      const q = [
        v(Xs(u - a), y - b, z - t),
        v(Xs(u + a), y - b, z - t),
        v(Xs(u + a), y + b, z - t),
        v(Xs(u - a), y + b, z - t),
      ];
      if (last) for (let k = 0; k < 4; k++) quad(last[k], q[k], q[(k + 1) % 4], last[(k + 1) % 4], m);
      else quad(...q, m);
      last = q;
    }
    quad(...last.reverse(), m);
  }
  bar(x, y, z + 0.12, x, y, z - 0.06, brass, 0.011);
  for (const s of [-1, 1]) {
    bar(x, y, z + 0.038, Xs(s * 0.48), y, z - 0.086, pine, 0.018);
    ribbon(
      [
        [0.344 * s, 0.123, 0.039, 0.086],
        [0.45 * s, 0.109, 0.052, 0.232],
        [0.529 * s, 0.083, 0.045, 0.535],
        [0.534 * s, 0.081, 0.043, 0.585],
      ],
      fabric,
    );
    bar(Xs(0.471 * s), y - 0.047, z - 0.549, Xs(0.604 * s), y - 0.047, z - 0.553, edge, 0.011);
  }
  ribbon(
    [
      [0, 0.13, 0.043, 0.033],
      [0, 0.414, 0.068, 0.09],
      [0, 0.328, 0.08, 0.219],
      [0, 0.26, 0.072, 0.455],
      [0, skirt ? 0.504 : 0.36, 0.088, length - 0.027],
      [0, skirt ? 0.511 : 0.365, 0.093, length],
    ],
    fabric,
  );
  for (const s of [-1, 1]) {
    quad(
      v(Xs(0.107 * s), y - 0.092, z - 0.041),
      v(Xs(0.248 * s), y - 0.092, z - 0.071),
      v(Xs(0.18 * s), y - 0.091, z - 0.18),
      v(x, y - 0.094, z - 0.327),
      edge,
    );
    bar(Xs(0.093 * s), y - 0.084, z - 0.474, Xs(0.257 * s), y - 0.084, z - 0.451, edge, 0.008);
  }
  for (let j = 0; j < 3; j++) wheel(x, y - 0.094, z - 0.351 - j * 0.079, 0.014, brass, 6);
  if (skirt)
    for (let j = -2; j <= 2; j++)
      bar(Xs(0.09 * j), y - 0.081, z - 0.483, Xs(0.174 * j), y - 0.092, z - length, edge, 0.006);
}
const outfits = {
  'ELLIE MAE': [rose, violet, pale, oak, 0.86],
  CLEMENTINES: [cherry, brass, black, ink, 1.17],
  VERT: [fern, milk, jade, ash, 0.92],
  'JAMES PERSE': [slate, ink, linen, black, 0.69],
  'THE LATEST SCOOP': [jade, pale, cream, brass, 1.27],
  SMYTHE: [ink, snow, blue, brass, 0.76],
  NARWHAL: [violet, saffron, clay, oak, 1.15],
  "THURSDAY'S": [milk, slate, clay, pine, 0.82],
  '1132 CONSIGNMENT': [rose, blue, saffron, ink, 1.19],
  LEMONWOOD: [milk, pine, rose, pewter, 0.74],
  'RAINY DAYS': [saffron, jade, cobalt, ink, 1.16],
  'GERRY WEBER': [cherry, linen, snow, iron, 0.81],
  'PEARL ALTERATION': [violet, birch, blue, iron, 0.99],
  'NEW WAY CLEANERS': [milk, slate, cobalt, ash, 0.96],
  'DRY CLEANERS PLUS': [blue, milk, ink, snow, 0.96],
  'GENTLE BEAU CLEANERS': [slate, cherry, cream, oak, 0.84],
};

function tailoring(x, w, key) {
  const [a, b, c, trim, h] = outfits[key];
  const dry = key.includes('CLEANERS') || key === 'PEARL ALTERATION',
    oakBench = key === 'ELLIE MAE' || key === 'SMYTHE' || key === 'JAMES PERSE';
  const y = dry ? 2.29 : oakBench ? 1.36 : 0.94,
    n = Math.min(4, Math.max(1, Math.floor(w / 0.79))),
    rack = n * 0.74,
    zBase = dry ? 1.087 : oakBench ? 0.72 : 0.51;
  for (const s of [-1, 1]) {
    const u = x + s * rack * 0.5;
    block(u, y, 0.194, 0.072, 0.56, 0.045, trim);
    bar(u, y, 0.2, u, y, 2.31, trim, 0.022);
  }
  bar(x - rack * 0.5, y, 2.28, x + rack * 0.5, y, 2.28, trim, 0.023);
  for (let i = 0; i < n; i++)
    clothes(
      x + (i - (n - 1) * 0.5) * 0.74,
      y,
      2.167,
      0.538,
      [a, b, c, a][i],
      [b, a, a, c][i],
      Math.min(h + i * 0.073, 2.054 - zBase),
      h > 1 && i % 2 === 0,
    );
  const z = zBase;
  block(x, y - 0.071, 0.198, rack - 0.03, 0.6, z - 0.198, dry ? tile : oakBench ? birch : wall);
  block(x, y - 0.071, z, rack + 0.06, 0.66, 0.048, trim);
  if (!dry) {
    for (let j = 0; j < Math.max(1, n - 1); j++)
      for (let i = 0; i < 3 + (j % 2); i++)
        block(
          x + (j + 1 - n / 2) * 0.545 + 0.023 * i,
          y - 0.154,
          z + 0.049 + i * 0.056,
          0.415,
          0.308,
          0.055,
          [c, b, a, b][i],
        );
  } else {
    // Bobbins, thread guide, arm, presser foot and shears.
    block(x, 0.81, 0.193, rack, 0.556, 0.884, birch);
    block(x, 0.81, 1.077, rack + 0.056, 0.614, 0.056, cream);
    block(x, 0.806, 1.137, 0.595, 0.236, 0.035, milk);
    block(x + 0.211, 0.804, 1.169, 0.152, 0.214, 0.317, cream);
    block(x, 0.806, 1.393, 0.55, 0.212, 0.109, milk);
    block(x - 0.21, 0.806, 1.265, 0.144, 0.187, 0.195, cream);
    bar(x - 0.21, 0.765, 1.273, x - 0.21, 0.765, 1.17, zinc, 0.012);
    wheel(x + 0.211, 0.687, 1.322, 0.048, slate, 8);
    for (let i = 0; i < 3; i++)
      disk(x + 0.19 - i * 0.118, 0.814, 1.501, 0.034, 0.091, [wine, jade, cream][i], 0.034, 7);
  }
}
function seat(x, y, m, dir = 1) {
  const wood = m === birch || m === oak;
  block(x, y, 0.613, 0.394, 0.419, 0.085, m);
  for (const dx of [-1, 1])
    for (const dy of [-1, 1])
      bar(x + 0.198 * dx, y + 0.211 * dy, 0.193, x + 0.123 * dx, y + 0.147 * dy, 0.637, wood ? oak : ink);
  for (const s of [-1, 1])
    bar(x + 0.142 * dir, y + 0.167 * s, 0.628, x + 0.242 * dir, y + 0.18 * s, 1.1, wood ? oak : ink);
  if (wood)
    for (const z of [0.879, 0.986, 1.093])
      block(x + dir * (0.213 + (z - 1) * 0.15), y, z, 0.041, 0.422, 0.051, m);
  else block(x + dir * 0.22, y, 0.852, 0.082, 0.386, 0.273, m);
}
function latte(x, y, z, m) {
  disk(x, y, z, 0.114, 0.012, cream);
  disk(x, y, z + 0.012, 0.053, 0.071, m, 0.077);
  disk(x, y, z + 0.083, 0.064, 0.005, oak);
  for (let i = 0; i < 2; i++) bar(x + 0.063, y, z + 0.042 + i * 0.023, x + 0.104, y, z + 0.055, m, 0.009);
}
function china(x, y, z) {
  disk(x, y, z, 0.129, 0.027, milk, 0.16, 12);
  disk(x, y, z + 0.027, 0.132, 0.007, cream, 0.132, 12);
  for (const d of [-1, 1])
    bar(x + 0.183 * d, y - 0.095, z + 0.012, x + 0.183 * d, y + 0.103, z + 0.012, zinc, 0.011);
  disk(x + 0.105, y + 0.199, z, 0.039, 0.127, glazing(-8), 0.052, 8);
}
function booths(x, span, m, coffee, form) {
  const n = span > 4.91 ? 2 : 1;
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) * 0.5) * 2.19,
      y = 0.98 + form * 0.147;
    if (form === 2) {
      block(u, y + 0.507, 0.209, 1.54, 0.529, 0.457, oak);
      block(u, y + 0.707, 0.656, 1.54, 0.158, 0.726, m);
      block(u, y + 0.465, 0.635, 1.533, 0.436, 0.094, m);
      for (let j = -2; j <= 2; j++) wheel(u + 0.258 * j, y + 0.624, 1.123, 0.017, brass, 6);
    } else if (span > 1.62) for (const s of [-1, 1]) seat(u + s * 0.633, y, m, s);
    else seat(u, y + 0.496, m);
    disk(u, y, 0.203, 0.238, 0.054, ink);
    disk(u, y, 0.247, 0.046, 0.649, bronze);
    if (form === 1) disk(u, y, 0.883, 0.405, 0.07, birch, 0.405, 12);
    else block(u, y, 0.89, 0.862, 0.682, 0.063, form === 0 ? woodTone(m) : milk);
    for (const s of [-1, 1]) {
      if (coffee) latte(u + s * 0.224, y, 0.958, s > 0 ? cream : m);
      else china(u + s * 0.221, y, 0.958);
    }
    if (!coffee) vial(u, y + 0.161, 0.955, fern, 0.308);
  }
}
function woodTone(m) {
  return m === iron ? ash : oak;
}
function bakery(x, span, y, collection) {
  const w = Math.min(span - 0.06, 2.167),
    count = Math.max(2, Math.floor(w / 0.349));
  block(x, y, 0.195, w, 0.689, 0.557, collection === 'NADEGE' ? milk : oak);
  for (let j = 0; j < 3; j++) {
    const z = 0.756 + j * 0.235;
    block(x, y, z, w, 0.695, 0.032, pewter);
    for (let i = 0; i < count; i++) {
      const u = x + ((i - (count - 1) * 0.5) * (w - 0.089)) / count;
      if (collection === 'NADEGE' || collection === 'BOMOU') {
        for (let k = 0; k < 3; k++) {
          const q = u + (k - 1) * 0.081,
            m = [rose, jade, saffron, cream, terracotta][(i + j + k) % 5];
          for (const t of [0, 0.036]) disk(q, y, z + 0.034 + t, 0.037, 0.023, m, 0.037, 7);
          disk(q, y, z + 0.057, 0.032, 0.013, milk, 0.032, 7);
        }
      } else {
        disk(u, y, z + 0.039, 0.118, 0.049, j === 2 ? rose : j === 1 ? pine : cream, 0.093, 7);
        disk(u, y, z + 0.088, 0.073, 0.037, j === 2 ? cream : terracotta, 0.036, 6);
      }
      block(u, y - 0.309, z + 0.046, 0.12, 0.013, 0.059, milk);
    }
  }
  for (let d of [-1, 1]) block(x + d * w * 0.495, y, 0.749, 0.024, 0.722, 0.734, brass);
  panel(x - w / 2, x + w / 2, y - 0.361, 0.752, 1.48, glazing(-7));
  block(x, y, 1.474, w, 0.713, 0.031, glazing(-8));
}

// The tea shops have stacked canisters and the flower shop has a sloped
// arrangement of wrapped bunches. Smaller shelves fit the narrowest units.
function provisions(x, span, key) {
  const width = Math.min(3.142, span - 0.083),
    n = Math.max(3, Math.floor(width / 0.213));
  if (key === 'PARTERRE FLOWERS') {
    for (let i = 0; i < 5; i++) {
      const u = x + width * ((i - 2) * 0.16);
      flowers(u, 0.72 + (i % 2) * 0.6, 1.062 + (i % 3) * 0.259, [rose, ruby, fern, pale, lemon][i]);
    }
    for (let i = 0; i < 3; i++) {
      const q = x + 0.52 * (i - 1);
      bar(q, 1.12, 2.196, q, 1.12, 3.77, bronze, 0.012);
      disk(q, 1.12, 2.03, 0.125, 0.166, clay, 0.191);
      for (let j = 0; j < 7; j++) {
        const p = v(q + 0.28 * Math.cos(j * 2.4), 1.12 + 0.228 * Math.sin(j * 2.4), 2.35 - 0.119 * (j % 4));
        rod(v(q, 1.12, 2.18), p, 0.016, jade, 4, 0.082);
      }
    }
    return;
  }
  if (['PISCES GOURMET', 'OLLIFFE', 'PANTRY', 'HARVEST WAGON'].includes(key)) {
    const fish = key === 'PISCES GOURMET',
      meat = key === 'OLLIFFE';
    block(x, 1.73, 0.205, width, 0.87, 0.758, fish ? blue : meat ? cherry : fern);
    block(x, 1.73, 0.959, width + 0.035, 0.91, 0.115, fish ? milk : zinc);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < n * 0.557; i++) {
        const u = x - width * 0.5 + ((i + 0.5) * width) / Math.ceil(n * 0.557),
          y = 1.45 + j * 0.28;
        if (fish) {
          rod(v(u - 0.152, y, 1.129), v(u + 0.12, y, 1.129), 0.072, pewter, 6, 0.031);
          rod(v(u + 0.108, y, 1.127), v(u + 0.166, y, 1.127), 0.023, ash, 5, 0.068);
          wheel(u - 0.094, y - 0.058, 1.145, 0.016, ink, 5);
        } else if (meat) {
          disk(u, y, 1.08, 0.115, 0.044, milk);
          disk(u, y, 1.118, 0.094, 0.04, terracotta);
        } else
          for (let s of [-1, 1])
            disk(u + s * 0.066, y, 1.078, 0.08, 0.125, [lemon, ruby, saffron, jade][(j + i) % 4], 0.065, 7);
        if (!j) block(u, 1.28, 1.087, 0.138, 0.023, 0.076, black);
      }
    if (fish || meat) {
      panel(x - width * 0.5, x + width * 0.5, 1.254, 1.058, 1.53, glazing(-7));
      block(x, 1.73, 1.506, width, 0.937, 0.04, glazing(-8));
    }
    return;
  }
  const teashop = key === 'TAO TEA LEAF' || key === 'HOUSE OF TEA',
    bottles = key === 'THE SOBER MARKET' || key === 'THE DETOX MARKET' || key === 'COCO MARKET',
    books = key === 'CHRISTIAN SCIENCE READING ROOM' || key === 'D & E LAKE',
    cabinet = books ? oak : teashop ? ink : bottles ? cream : pine;
  const y = books ? 1.04 : bottles ? 1.27 : 1.63;
  for (const s of [-1, 1]) block(x + s * width * 0.5, y, 0.195, 0.052, 0.527, 2.076, cabinet);
  block(x, y, 0.196, width, 0.534, 0.278, cabinet);
  for (let j = 0; j < 4; j++) {
    const z = 0.483 + j * 0.446;
    block(x, y, z, width, 0.525, 0.052, cabinet);
    for (let i = 0; i < n; i++) {
      const u = x + ((i + 0.5) / n - 0.5) * width,
        m = [rose, blue, lemon, cream, fern, saffron, terracotta, violet][(i + 3 * j) % 8];
      if (teashop) {
        disk(u, y, z + 0.053, 0.088, 0.24, key === 'HOUSE OF TEA' ? brass : fern);
        disk(u, y, z + 0.293, 0.092, 0.039, bronze);
        block(u, y - 0.089, z + 0.09, 0.115, 0.013, 0.136, milk);
        block(u, y - 0.1, z + 0.16, 0.084, 0.012, 0.029, m);
      } else if (bottles)
        vial(u, y, z + 0.052, [bronze, fern, milk, clay][(i + j * 2) % 4], 0.215 + (j % 2) * 0.12);
      else if (books) {
        const t = 0.254 + (i % 4) * 0.027;
        block(u, y, z + 0.056, 0.175, 0.08, t, m);
        block(u, y - 0.048, z + t * 0.84, 0.133, 0.009, 0.029, milk);
        block(u, y - 0.049, z + 0.093, 0.071, 0.009, 0.017, milk);
      } else {
        block(u, y, z + 0.054, 0.172, 0.192, i % 2 ? 0.156 : 0.24, m);
        block(u, y - 0.104, z + 0.113, 0.113, 0.013, 0.054, milk);
      }
    }
  }
}
function reading(x, span, eyes) {
  block(x, 1.071, 0.2, span, 0.703, 0.524, eyes ? milk : violet);
  block(x, 1.064, 0.706, span, 0.729, 0.059, brass);
  for (const z of [0.771, 1.166, 1.561]) {
    block(x, 1.043, z, span, 0.68, 0.037, glazing(-7));
    for (let i = -1; i <= 1; i++) {
      const q = x + 0.29 * i * span;
      if (eyes) {
        block(q, 1.06, z + 0.04, 0.062, 0.129, 0.178, oak);
        for (const s of [-1, 1]) {
          wheel(q + s * 0.069, 0.981, z + 0.207, 0.059, bronze, 10);
          wheel(q + s * 0.069, 0.951, z + 0.207, 0.043, mirror, 10);
          bar(q + s * 0.117, 0.99, z + 0.225, q + s * 0.123, 1.17, z + 0.225, bronze, 0.009);
        }
        bar(q - 0.02, 0.958, z + 0.225, q + 0.02, 0.958, z + 0.225, brass, 0.007);
      } else {
        disk(q, 1.093, z + 0.034, 0.094, 0.156, cream, 0.147, 8);
        disk(q, 1.093, z + 0.191, 0.147, 0.094, milk, 0.083, 8);
        for (const s of [-1, 1]) bar(q + 0.084 * s, 0.989, z + 0.248, q, 0.964, z + 0.139, brass, 0.009);
        wheel(q, 0.953, z + 0.141, 0.023, i === 0 ? jade : ruby, 7);
      }
      block(q, 0.79, z + 0.043, 0.1, 0.024, 0.044, cream);
    }
  }
  for (const s of [-1, 1]) block(x + s * (span * 0.5 - 0.024), 1.071, 0.751, 0.041, 0.657, 1.201, brass);
}
function salon(x, width, m) {
  const n = width > 2.4 ? 2 : 1;
  for (let i = 0; i < n; i++) {
    const u = x + (i - 0.5 * (n - 1)) * 1.23;
    wheel(u, 3.35, 1.767, 0.532, brass, 24);
    wheel(u, 3.312, 1.767, 0.506, lamp, 24);
    wheel(u, 3.274, 1.767, 0.482, mirror, 24);
    block(u, 3.301, 0.977, 1.089, 0.424, 0.114, m);
    for (let j = 0; j < 4; j++)
      vial(u + 0.269 + j * 0.108, 3.164, 1.094, [rose, milk, fern, ink][j], 0.168 + 0.06 * (j % 2));
    disk(u, 1.409, 0.198, 0.309, 0.058, zinc);
    disk(u, 1.409, 0.244, 0.083, 0.416, pewter);
    block(u, 1.409, 0.631, 0.624, 0.526, 0.133, m);
    block(u, 1.666, 0.738, 0.575, 0.114, 0.458, m);
    for (let s of [-1, 1]) {
      block(u + 0.323 * s, 1.419, 0.885, 0.086, 0.527, 0.062, bronze);
      bar(u + 0.323 * s, 1.161, 0.893, u + 0.238 * s, 1.211, 0.643, pewter, 0.032);
    }
    block(u, 1.036, 0.474, 0.459, 0.156, 0.052, zinc);
    bar(u, 1.062, 0.47, u, 1.418, 0.52, zinc, 0.029);
  }
}
function fineArt(x, span, key) {
  const w = Math.min(2.704, span);
  if (key === 'SLEEP COUNTRY' || key === 'SILK & SNOW') {
    block(x, 2.077, 0.195, 2.08, 2.316, 0.358, oak);
    block(x, 3.21, 0.492, 2.081, 0.142, 0.991, linen);
    block(x, 2.061, 0.552, 2.04, 2.2, 0.334, milk);
    for (let s of [-1, 1]) block(x + s * 0.482, 2.731, 0.89, 0.835, 0.412, 0.162, cream);
    block(x, 1.632, 0.881, 2.078, 1.347, 0.101, blue);
    block(x, 1.129, 0.979, 2.094, 0.361, 0.074, pine);
    return;
  }
  if (key === 'THIRTY SIX KNOTS') {
    for (let i = 0; i < 9; i++) {
      const u = x + (w * (i - 4)) / 10;
      const m = [birch, wall, linen, pine, milk][i % 5];
      if (key === 'THIRTY SIX KNOTS')
        disk(u, 0.843 + 0.29 * (i % 2), 0.19, 0.125, 1.061 + 0.27 * (i % 4), m, 0.125, 8);
      else block(u, 2.621 - 0.122 * i, 0.195, w * 0.279, 0.087, 2.203 - (i % 3) * 0.25, m);
    }
    return;
  }
  const furnishing = key === 'PUTTI' || key === 'IN STYLE HOME' || key === 'ABSOLUTELY NORTH';
  if (furnishing) {
    for (const u of [x - 0.327 * w, x + 0.327 * w]) {
      block(u, 0.971, 0.201, w * 0.261, 0.591, 0.659, cream);
      block(u, 0.971, 0.859, w * 0.289, 0.637, 0.061, birch);
      disk(u, 0.951, 0.916, 0.082, 0.134, brass, 0.029);
      disk(u, 0.951, 1.049, 0.031, 0.277, brass);
      disk(u, 0.951, 1.29, 0.194, 0.241, lamp, 0.106);
    }
  }
  block(x, 2.851, 0.203, w, 0.152, 2.468, bronze);
  block(x, 2.76, 0.295, w - 0.172, 0.063, 2.277, cream);
  for (let i = 0; i < 6; i++) {
    const u = x + 0.232 * w * Math.sin(2.573 * i + 0.7 * w);
    wheel(
      u,
      2.712 - i * 0.044,
      0.78 + i * 0.252,
      (0.122 + i * 0.029) * Math.min(w, 2) * 0.633,
      [jade, terracotta, blue, bronze, saffron, cream][i],
      13,
    );
  }
}
function lobby(x, width, key) {
  const w = Math.min(3.63, width),
    paint = key === 'TD' ? fern : key === 'ROGERS' ? cherry : key === 'ROSEDALE COMPUTERS' ? blue : oak;
  if (key === 'POWER INSTITUTE') {
    for (let j = 0; j < 2; j++) {
      const z = 0.583 + 0.444 * j;
      block(x, 1.751, z, w, 0.44, 0.077, slate);
      for (let k = 0; k < 5; k++) {
        const q = x + w * (k - 2) * 0.19;
        bar(q, 1.57, z + 0.162, q, 1.934, z + 0.162, pewter, 0.041);
        for (let y of [1.599, 1.89]) wheel(q, y, z + 0.162, 0.093, ink, 8);
      }
    }
    for (let s of [-1, 1]) block(x + s * w * 0.452, 1.784, 0.19, 0.057, 0.478, 1.091, iron);
    return;
  }
  const tech = key === 'ROGERS' || key === 'ROSEDALE COMPUTERS';
  block(x, 2.123, 0.192, w, 0.83, 0.83, paint);
  block(x, 2.123, 1.018, w + 0.031, 0.884, 0.073, milk);
  for (let i = 0; i < Math.floor(w / 0.17); i++)
    block(x - w * 0.5 + 0.088 + 0.17 * i, 1.697, 0.302, 0.046, 0.072, 0.612, brass);
  const n = tech && w > 1.34 ? 3 : 1;
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) * 0.5) * w * 0.303;
    block(u, 2.098, 1.093, 0.267, 0.204, 0.023, ash);
    block(u, 2.147, 1.106, 0.052, 0.08, 0.187, zinc);
    block(u, 2.113, 1.219, 0.593, 0.081, 0.327, black);
    panel(u - 0.277, u + 0.277, 2.068, 1.241, 1.527, tech ? [blue, violet, jade][i] : mirror);
    if (tech) {
      block(u, 1.918, 1.091, 0.397, 0.126, 0.019, zinc);
      for (let j = 0; j < 3; j++) block(u - 0.07, 2.061, 1.394 + 0.042 * j, 0.286, 0.014, 0.017, milk);
    }
  }
}
const foodStyles = {
  'QUANTO BASTA': [oak, 0],
  'AVANT GOUT': [wine, 1],
  "CAREN'S": [ink, 2],
  'EL TENEDOR': [ink, 0],
  'ROBOT BOIL HOUSE': [pine, 1],
  "MAMMA'S PIZZA": [cherry, 2],
  'BURRITO BOYZ': [black, 0],
  'LEE CHEN ASIAN BISTRO': [oak, 2],
  'REBEL HOUSE': [oak, 0],
  'THE REBEL HOUSE': [oak, 0],
  SASH: [slate, 1],
  SORREL: [ink, 2],
  MANITA: [pine, 1],
  'A COTE': [fern, 0],
  'THE QUAIL & FIRKIN': [wine, 2],
  'HAPPY BURGER': [cherry, 0],
  'THE QUAIL': [oak, 2],
  TERRONI: [birch, 0],
  SUBWAY: [fern, 2],
  'ROLLSTAR SUSHI': [black, 0],
  'MONKEY SUSHI': [ruby, 2],
  "WYLIE'S": [jade, 0],
  'PIZZA HUT': [ruby, 2],
  'CROWN & DRAGON': [wine, 0],
  "RANDY'S ROTI": [saffron, 1],
  'UMAMI POKE': [jade, 2],
  'IMPACT KITCHEN': [birch, 1],
  POPPADUM: [oak, 2],
  SEAHORSE: [fern, 0],
  'CAFE ROSARIUM': [rose, 1],
  'U TEA': [jade, 1],
  MITFAR: [blue, 0],
  'COFFEE LUNAR': [oak, 1],
  'SPARK SHOP & COFFEE': [birch, 0],
  'SPRING CAFE': [black, 2],
  NUTBAR: [milk, 1],
};
function goods(key, kind, w, start, end, h, detail) {
  if (kind === 'empty' || detail === 'upstairs' || !key) return;
  const left = start - 0.28,
    right = w - 0.28 - end,
    span = Math.max(left, right),
    x = right > left ? end + right * 0.5 : 0.28 + left * 0.5;
  if (span < 0.5) return;
  if (key === 'THE ONE CAVIAR BAR') {
    block(1.398, 2.08, 0.194, 2.166, 1.089, 0.939, ink);
    block(1.398, 2.08, 1.128, 2.234, 1.164, 0.106, brass);
    for (let k = 0; k < 21; k++) block(0.411 + 0.098 * k, 1.524, 0.213, 0.031, 0.032, 0.899, bronze);
    for (let j = 0; j < 3; j++) {
      const a = 0.696 + j * 0.705;
      disk(a, 0.998, 0.194, 0.162, 0.044, iron);
      disk(a, 0.998, 0.227, 0.032, 0.64, brass);
      disk(a, 0.998, 0.856, 0.181, 0.116, wine);
      disk(a, 1.881, 1.238, 0.118, 0.034, cream);
      disk(a, 1.881, 1.274, 0.074, 0.062, ink);
    }
    for (let j = 0; j < 3; j++) {
      const z = 1.011 + j * 0.561;
      block(2.51, 4.175, z, 3.871, 0.404, 0.081, oak);
      block(2.51, 3.973, z, 3.843, 0.019, 0.025, lamp);
      for (let k = 0; k < 11; k++)
        vial(
          0.882 + 0.321 * k,
          4.079,
          z + 0.083,
          [fern, brass, wine, cobalt][(k + j) % 4],
          0.287 + 0.039 * (k % 3),
        );
    }
    return;
  }
  if (key === 'MINERAL') {
    // The oval bar and chef's counter are described by the restaurant.
    // Dimensions, pendant positions and finishes are interpretations.
    const ax = 2.88,
      ay = 1.02;
    const point = (i, a, b, z) =>
      v(x + a * Math.cos((i * Math.PI) / 24), 2.69 + b * Math.sin((i * Math.PI) / 24), z);
    for (let i = 0; i < 48; i++) {
      const p = (a, b, z) => point(i, a, b, z),
        q = (a, b, z) => point(i + 1, a, b, z);
      quad(p(ax, ay, 0.194), q(ax, ay, 0.194), q(ax, ay, 1.17), p(ax, ay, 1.17), i % 3 ? oak : bronze);
      quad(
        p(ax + 0.135, ay + 0.127, 1.14),
        q(ax + 0.135, ay + 0.127, 1.14),
        q(ax + 0.135, ay + 0.127, 1.224),
        p(ax + 0.135, ay + 0.127, 1.224),
        milk,
      );
      quad(
        p(ax + 0.135, ay + 0.127, 1.224),
        q(ax + 0.135, ay + 0.127, 1.224),
        q(ax - 0.371, ay - 0.419, 1.224),
        p(ax - 0.371, ay - 0.419, 1.224),
        tile,
      );
      rod(p(ax + 0.068, ay + 0.064, 0.414), q(ax + 0.068, ay + 0.064, 0.414), 0.022, brass, 6);
      rod(p(ax - 0.71, ay - 0.21, 2.768), q(ax - 0.71, ay - 0.21, 2.768), 0.038, lamp, 6);
      if (i % 12 === 0)
        rod(p(ax - 0.71, ay - 0.21, 2.768), p(ax - 0.71, ay - 0.21, h - 0.057), 0.014, brass, 6);
      if (i % 4 === 0) {
        const c = p(ax + 0.416, ay + 0.497, 0.196);
        disk(c.x, c.y, 0.193, 0.203, 0.049, ink);
        disk(c.x, c.y, 0.239, 0.044, 0.663, brass);
        disk(c.x, c.y, 0.892, 0.205, 0.089, fern);
        const f = p(ax - 0.161, ay - 0.135, 1.224);
        disk(f.x, f.y, 1.226, 0.147, 0.018, cream);
      }
    }
    block(x, 2.69, 0.193, 2.87, 0.41, 1.346, bronze);
    for (let j = 0; j < 11; j++)
      vial(x + (j - 5) * 0.217, 2.662, 1.539, [fern, rose, brass][j % 3], 0.24 + 0.039 * (j % 4));
    block(1.266, 3.443, 0.197, 1.83, 0.78, 0.903, oak);
    block(1.266, 3.443, 1.1, 1.92, 0.807, 0.067, cream);
    return;
  }
  if (outfits[key]) {
    tailoring(x, span, key);
    if (left > 1.131 && right > 1.131) {
      const q = right > left ? 0.28 + left * 0.5 : end + right * 0.5;
      const dry = key.includes('CLEANERS') || key === 'PEARL ALTERATION';
      if (!dry) {
        block(q, 0.976, 0.21, 0.902, 0.66, 0.392, birch);
        bar(q, 1.076, 0.598, q, 1.076, 2.432, bronze, 0.026);
        bar(q, 1.076, 2.393, q, 0.776, 2.393, brass, 0.022);
        clothes(q, 0.784, 2.284, 0.584, outfits[key][1], outfits[key][0], outfits[key][4] + 0.117, true);
      }
    }
  } else if (detail === 'shoe') {
    const q = right > left ? 0.99 : w - 1.014;
    for (let i = 0; i < 4; i++) {
      const u = q + 0.143 * (i % 2),
        z = 0.616 + i * 0.423;
      block(u, 2.454, z, 1.19, 0.57, 0.064, ash);
      sneakers(u, 2.403, z + 0.068, [ink, blue, ruby, milk][i]);
    }
    block(q, 2.679, 0.194, 0.143, 0.115, 1.744, iron);
  } else if (kind === 'diner' || kind === 'coffee') {
    const s = foodStyles[key],
      coffee = kind === 'coffee';
    if (['NADEGE', 'BOMOU', 'PETITE THUET', 'TIM HORTONS'].includes(key)) bakery(x, span, 1.23, key);
    else if (detail === 'boxcar') {
      for (let j = 0; j < 3; j++) {
        const q = 0.649 + j * 0.976;
        disk(q, 0.906, 0.214, 0.236, 0.044, ink);
        disk(q, 0.906, 0.244, 0.043, 0.759, iron);
        disk(q, 0.906, 0.983, 0.184, 0.071, birch);
        latte(q, 0.342, 1.239, milk);
      }
    } else booths(x, span, s[0], coffee, s[1]);
    const u = w * 0.5,
      b = Math.min(w - 0.699, 5.921);
    block(u, 3.964, 0.198, b, 0.772, 0.945, coffee ? birch : wall);
    block(u, 3.964, 1.136, b + 0.053, 0.813, 0.074, coffee ? milk : oak);
    if (coffee) {
      block(u, 3.952, 1.217, 0.947, 0.413, 0.396, black);
      block(u, 3.932, 1.554, 0.986, 0.481, 0.098, pewter);
      for (let j = -2; j <= 2; j++) disk(u + j * 0.152, 3.893, 1.654, 0.064, 0.083, milk, 0.045);
      for (let j of [-1, 1]) bar(u + j * 0.215, 3.745, 1.418, u + j * 0.257, 3.531, 1.391, zinc, 0.029);
    } else if (!['SUBWAY', 'HAPPY BURGER', 'PIZZA HUT', 'BURRITO BOYZ', "MAMMA'S PIZZA"].includes(key)) {
      for (let j = 0; j < 2; j++) {
        block(u, 4.377, 1.681 + j * 0.478, b, 0.312, 0.064, bronze);
        for (let i = 0; i < 8; i++)
          vial(
            u + (i - 3.5) * 0.202,
            4.297,
            1.742 + j * 0.478,
            [fern, clay, brass, cobalt][(i + 3 * j) % 4],
            0.253 + (i % 3) * 0.054,
          );
      }
    }
  } else if (kind === 'market' || kind === 'paint' || key === 'THE DETOX MARKET' || key === 'D & E LAKE')
    provisions(x, span, key);
  else if (key === 'PUTTI' || kind === 'art') {
    if (key !== 'PAUL HAHN & CO') fineArt(x, span, key);
  } else if (kind === 'jewel' || key === 'LENSR OPTICAL')
    reading(x, Math.min(span, 2.48), key !== 'SILVER4U');
  else if (kind === 'care' && !/DENTAL|DOGS|DOGFATHER|TIRE BITER|VETERINARY|MD|HEARING|CLINIC/.test(key))
    salon(x, span, detail === 'blade' ? ink : linen);
  else if (['ROGERS', 'ROSEDALE COMPUTERS', 'POWER INSTITUTE'].includes(key)) lobby(x, span, key);
  else customDesk(key, w, h, x, span);
}

// Frame, transom tone, display sill, entry setback, jamb, transom and
// handle style. These are shop-specific estimates from the sidewalk.
const joinery = {
  MATHNASIUM: [pewter, ruby, 0.491, 0.627, 0.122, 2.824, 'tall'],
  FUSION: [ink, bronze, 0.211, 0.271, 0.103, 0, 'rail'],
  'JUNO VETERINARY': [bronze, oak, 0.457, 0.671, 0.25, 2.594, 'bistro'],
  TD: [fern, iron, 0.22, 0.19, 0.094, 2.728, 'rail'],
  'CUMBERLAND TERRACE': [brass, bronze, 0.274, 0.742, 0.226, 2.687, 'bistro'],
  'JACKMAN PERFORMANCE CENTRE': [ink, ash, 0.202, 0.307, 0.146, 2.809, 'rail'],
  'DOGFATHER & CO': [ink, oak, 0.428, 0.321, 0.187, 2.391, 'walnut'],
  'EFFORT TRUST': [cobalt, zinc, 0.298, 0.566, 0.143, 0, 'tall'],
  'EXPEDIA CRUISES': [cobalt, cream, 0.588, 0.582, 0.192, 2.454, 'rail'],
  '889 YOGA': [bronze, pine, 0.317, 0.422, 0.139, 2.77, 'walnut'],
  'CHAMPION TAEKWONDO': [pewter, iron, 0.217, 0.392, 0.154, 2.462, 'bistro'],

  'QUANTO BASTA': [black, bronze, 0.744, 0.582, 0.212, 2.562, 'bistro'],
  'AVANT GOUT': [wine, cream, 0.213, 0.384, 0.138, 2.36, 'walnut'],
  "CAREN'S": [lead, brass, 0.468, 0.659, 0.093, 2.616, 'tall'],
  'PARTERRE FLOWERS': [fern, ink, 0.486, 0.314, 0.124, 2.674, 'walnut'],
  SMYTHE: [milk, brass, 0.237, 0.724, 0.091, 0, 'tall'],
  'THE LATEST SCOOP': [ink, iron, 0.313, 0.168, 0.224, 0, 'tall'],
  'ELLIE MAE': [cream, bronze, 0.571, 0.317, 0.184, 2.471, 'walnut'],
  MITFAR: [oak, brass, 0.663, 0.574, 0.173, 2.465, 'bistro'],
  PUTTI: [cream, brass, 0.623, 0.739, 0.194, 2.326, 'walnut'],
  'PAUL HAHN & CO': [wine, bronze, 0.489, 0.228, 0.119, 2.482, 'walnut'],
  'LE TIGRE': [bronze, brass, 0.692, 0.316, 0.203, 2.721, 'walnut'],
  VERT: [ink, pine, 0.23, 0.433, 0.157, 0, 'tall'],
  'THE REBEL HOUSE': [milk, bronze, 0.496, 0.687, 0.193, 2.611, 'walnut'],
  'JAMES PERSE': [black, ash, 0.361, 0.482, 0.201, 0, 'tall'],
  'BOXCAR SOCIAL': [black, iron, 0.829, 0.702, 0.127, 2.901, 'bistro'],
  'THE SOBER MARKET': [black, iron, 0.461, 0.413, 0.091, 2.31, 'rail'],
  'GV & CO': [iron, lead, 0.363, 0.221, 0.123, 2.561, 'tall'],
  'QB HOUSE': [bronze, woodTone(ink), 0.589, 0.264, 0.156, 0, 'tall'],
  '1 YORKVILLE DENTAL': [bronze, brass, 0.605, 0.649, 0.13, 0, 'tall'],
  'THE ONE CAVIAR BAR': [ink, brass, 0.408, 0.496, 0.131, 2.83, 'walnut'],
  MINERAL: [bronze, brass, 0.247, 0.456, 0.151, 0, 'tall'],
  'OWL HEARING': [ink, lead, 0.215, 0.354, 0.168, 0, 'tall'],
  'SHOPPERS DRUG MART': [iron, ink, 0.263, 0.309, 0.102, 0, 'rail'],
  'EL TENEDOR': [ink, black, 0.516, 0.271, 0.249, 2.714, 'bistro'],
  SILVER4U: [iron, ink, 0.339, 0.094, 0.236, 2.673, 'rail'],
  'SPARK SHOP & COFFEE': [black, slate, 0.363, 0.089, 0.225, 2.674, 'bistro'],
  'ROSEDALE COMPUTERS': [ink, lead, 0.252, 0.096, 0.221, 2.671, 'rail'],
  'POWER INSTITUTE': [ink, slate, 0.273, 0.085, 0.218, 2.675, 'rail'],
  'PEARL ALTERATION': [ink, black, 0.319, 0.092, 0.221, 2.679, 'rail'],
  'CHRISTIAN SCIENCE READING ROOM': [iron, ink, 0.312, 0.176, 0.22, 2.675, 'rail'],
  'ROBOT BOIL HOUSE': [oak, ink, 0.716, 0.384, 0.127, 2.484, 'rail'],
  'MONKEY SUSHI': [iron, ruby, 0.614, 0.294, 0.171, 2.553, 'rail'],
  "MAMMA'S PIZZA": [black, lead, 0.432, 0.151, 0.138, 2.531, 'rail'],
  WEEDJAR: [pewter, ash, 0.634, 0.366, 0.077, 2.446, 'rail'],
  'BURRITO BOYZ': [ink, black, 0.522, 0.299, 0.11, 2.351, 'rail'],
  'LEE CHEN ASIAN BISTRO': [bronze, oak, 0.649, 0.282, 0.204, 2.729, 'bistro'],
  'TORONTO ISLAMIC CENTRE': [pewter, ash, 0.721, 0.784, 0.137, 0, 'tall'],
  'CROWN & DRAGON': [oak, iron, 0.717, 0.669, 0.199, 2.543, 'walnut'],
  SEAHORSE: [wine, bronze, 0.692, 0.582, 0.248, 2.35, 'walnut'],
  'IMPACT KITCHEN': [black, iron, 0.469, 0.327, 0.141, 2.621, 'tall'],
  'THE DETOX MARKET': [milk, pine, 0.319, 0.39, 0.204, 0, 'tall'],
  'INFINITY MART': [ink, iron, 0.247, 0.164, 0.101, 2.641, 'rail'],
  'CAFE ROSARIUM': [bronze, wine, 0.539, 0.338, 0.167, 2.357, 'walnut'],
  TERRONI: [bronze, black, 0.688, 0.479, 0.164, 2.614, 'walnut'],
  'PISCES GOURMET': [ink, pewter, 0.467, 0.384, 0.196, 2.677, 'rail'],
  OLLIFFE: [black, bronze, 0.391, 0.659, 0.184, 2.624, 'bistro'],
  NADEGE: [black, brass, 0.429, 0.379, 0.18, 2.594, 'tall'],
  'HARVEST WAGON': [black, slate, 0.571, 0.481, 0.118, 2.562, 'rail'],
  'BAR CENTRALE': [iron, bronze, 0.552, 0.683, 0.119, 2.69, 'walnut'],
  'THE QUAIL & FIRKIN': [oak, brass, 0.757, 0.492, 0.213, 2.351, 'walnut'],
  SORREL: [ink, iron, 0.42, 0.239, 0.107, 2.461, 'bistro'],
  MANITA: [oak, cream, 0.513, 0.427, 0.168, 2.552, 'bistro'],
  'PETITE THUET': [black, brass, 0.693, 0.287, 0.164, 2.498, 'walnut'],
  NUTBAR: [cream, oak, 0.527, 0.22, 0.136, 0, 'tall'],
  'TIM HORTONS': [bronze, ash, 0.527, 0.364, 0.136, 2.671, 'rail'],
  "BALZAC'S": [iron, slate, 0.398, 0.543, 0.151, 2.607, 'bistro'],
};
function frame(w, h, id, key, kind, m, bays, e, detail) {
  const custom = joinery[key],
    fine = kind === 'art' || kind === 'fashion' || kind === 'jewel',
    [trim, top, sill, depth, jamb, tr, handle] =
      custom ||
      (fine
        ? [m, brass, 0.276, 0.437, 0.153, 0, 'tall']
        : kind === 'coffee' || kind === 'diner'
          ? [m, bronze, 0.527, 0.332, 0.168, 2.485, 'bistro']
          : kind === 'market' || kind === 'paint'
            ? [iron, m, 0.347, 0.238, 0.071, 2.546, 'rail']
            : kind === 'empty'
              ? [iron, ash, 0.476, 0.289, 0.179, 2.593, 'rail']
              : kind === 'desk'
                ? [pewter, iron, 0.214, 0.503, 0.101, 2.794, 'tall']
                : [m, pewter, 0.459, 0.222, 0.141, 2.466, 'rail']);
  const L = jamb,
    R = w - jamb,
    T = h - 0.732,
    bay = (R - L) / bays,
    l = L + bay * e,
    r = l + bay,
    blank = kind === 'empty';
  const plaster = fine
    ? milk
    : kind === 'diner'
      ? wall
      : kind === 'market'
        ? birch
        : kind === 'desk'
          ? stone
          : linen;
  const band = tr && tr < T - 0.18 ? tr : 0;
  const doorHeight = Math.min(T, band || 2.758),
    wooden = handle === 'walnut',
    slim = handle === 'tall',
    heavy = wooden || handle === 'bistro',
    hardware = heavy ? brass : zinc,
    screen = blank ? wall : kind === 'diner' ? oak : plaster;
  const floor = 0.193,
    ceiling = h - 0.092,
    back = 5.014;
  B(0.003, 0.006, 0.102, w - 0.003, back, floor, heavy ? oak : stone);
  B(0.003, -0.018, ceiling, w - 0.003, back, h, heavy ? oak : cream);
  B(0.003, back - 0.089, 0.16, w - 0.003, back, h, screen);
  B(0.003, 0.01, 0.16, L, back - 0.045, h, plaster);
  B(R, 0.01, 0.16, w - 0.003, back - 0.045, h, plaster);
  for (const [a, b] of [
    [0.003, L],
    [R, w - 0.003],
  ]) {
    const pier = id >= 909 && id <= 927 && id % 2 === 1 ? tile : trim;
    B(a, -0.079, 0.071, b, 0.203, h, pier);
    if (heavy) {
      B(a - 0.003, -0.111, 0.135, b + 0.002, 0.039, sill + 0.053, top);
      B(a - 0.006, -0.121, T - 0.174, b + 0.006, 0.116, T + 0.023, top);
      B(a + 0.038, -0.119, sill + 0.107, b - 0.038, 0.048, T - 0.213, trim);
    }
  }
  B(L, -0.028, T, R, 0.287, h, m);
  if (!blank) {
    const pendants =
      (kind === 'diner' && detail !== 'seahorse' && key !== 'MINERAL') ||
      key === 'MITFAR' ||
      key === 'CAFE ROSARIUM';
    const count = Math.max(1, Math.floor(w / (pendants ? 1.68 : 1.991)));
    for (let j = 0; j < count; j++) {
      const u = (w * (j + 0.5)) / count;
      if (pendants) {
        const z = 2.422 + (j % 2) * 0.136,
          shade = heavy ? brass : trim;
        bar(u, 1.381, z, u, 1.381, ceiling, bronze, 0.012);
        disk(u, 1.381, z - 0.064, 0.211, 0.215, shade, 0.037, 10);
        disk(u, 1.381, z - 0.089, 0.145, 0.023, lamp);
      } else {
        block(u, 1.276, ceiling - 0.094, 1.228, 0.172, 0.095, ink);
        block(u, 1.276, ceiling - 0.108, 1.169, 0.133, 0.016, lamp);
      }
    }
  }
  for (const [a, b] of [
    [L, l],
    [r, R],
  ]) {
    if (b - a < 0.09) continue;
    const cut =
      slim || key === 'BOXCAR SOCIAL' || key === 'PEARL ALTERATION'
        ? Math.max(1, Math.round((b - a) / (bay * 1.57)))
        : Math.round((b - a) / bay);
    B(a, -0.043, 0.071, b, 0.206, sill, trim);
    if (sill > 0.42) B(a, -0.122, sill - 0.041, b, 0.248, sill + 0.018, top);
    for (let j = 0; j < cut; j++) {
      const u = a + ((b - a) * j) / cut,
        vv = a + ((b - a) * (j + 1)) / cut;
      panel(u, vv, 0.103, sill, T, glazing(-7));
      if (j) B(u - 0.029, 0.012, sill, u + 0.029, 0.144, T, trim);
      if (sill > 0.45 && heavy) {
        B(u + 0.073, -0.063, 0.239, vv - 0.073, -0.041, sill - 0.108, top);
        B(u + 0.116, -0.079, 0.272, vv - 0.116, -0.058, sill - 0.151, trim);
      }
      if (blank && detail !== 'board') {
        const slat =
          id === 830 || id === 844 || id === 873 || id === 1052 || id === 1106 || id === 1196 || id === 1242;
        if (slat)
          for (let t = 1.001; t < T - 0.2; t += 0.128)
            B(u + 0.03, 0.288, t, vv - 0.031, 0.364, t + 0.089, linen);
        else if (
          id === 826 ||
          id === 836 ||
          id === 908 ||
          id === 1140 ||
          id === 1174 ||
          id === 1231
        )
          panel(u + 0.032, vv - 0.032, 0.267, sill + 0.034, T - 0.26, cream);
      }
    }
    if (band) B(a, -0.003, band - 0.039, b, 0.214, band + 0.033, top);
    if (heavy && band)
      for (let j = 1; j < cut * 2; j++) {
        const u = a + ((b - a) * j) / (cut * 2);
        B(u - 0.016, 0.046, band, u + 0.016, 0.136, T, trim);
      }
    if (heavy && key !== 'THE REBEL HOUSE' && key !== 'BOXCAR SOCIAL') {
      for (let j = 0; j < cut; j++) {
        const u = a + ((b - a) * j) / cut,
          vv = a + ((b - a) * (j + 1)) / cut;
        B(u + 0.018, 0.033, 0.202, vv - 0.014, 0.177, 0.256, top);
      }
    }
  }
  // The deeper entrances have glazed jamb returns and a tiled threshold.
  for (const u of [l, r]) {
    B(u - 0.046, -0.019, 0.188, u + 0.046, 0.193, T, trim);
    if (depth > 0.267) {
      B(u - 0.021, 0.148, 0.198, u + 0.021, depth, T, glazing(-7));
      B(u - 0.036, 0, 0.194, u + 0.036, depth, sill, trim);
      B(u - 0.042, 0.063, doorHeight - 0.052, u + 0.042, depth + 0.029, doorHeight + 0.031, top);
    }
  }
  B(l, -0.015, 0.189, r, depth + 0.043, 0.227, stone);
  const leaves = bay > 1.754 ? 2 : 1;
  for (let j = 0; j < leaves; j++) {
    const a = l + (j * bay) / leaves,
      b = l + ((j + 1) * bay) / leaves,
      door = wooden ? oak : trim;
    const kick = wooden ? 0.761 : slim ? 0.28 : heavy ? 0.47 : 0.372;
    B(a, depth - 0.051, 0.217, b, depth + 0.043, kick, door);
    B(a, depth - 0.053, doorHeight - 0.104, b, depth + 0.041, doorHeight, door);
    for (const u of [a + 0.047, b - 0.047])
      B(u - 0.044, depth - 0.046, kick, u + 0.044, depth + 0.037, doorHeight, door);
    panel(a + 0.076, b - 0.076, depth, kick, doorHeight, glazing(-7));
    const pull = j ? a + 0.121 : b - 0.121;
    const z = slim ? 0.72 : heavy ? 0.991 : 1.096,
      high = slim ? 1.977 : heavy ? 1.483 : 1.413;
    for (const t of [z, high]) bar(pull, depth - 0.043, t, pull, depth - 0.131, t, hardware, 0.018);
    bar(pull, depth - 0.128, z, pull, depth - 0.128, high, hardware, 0.022);
    if (!slim) {
      const s = j ? a + 0.061 : b - 0.061;
      wheel(s, depth - 0.066, 0.949, 0.027, brass, 7);
      B(a + 0.024, depth - 0.071, 0.262, b - 0.024, depth - 0.043, 0.306, hardware);
    }
    if (wooden) {
      B(a + 0.074, depth - 0.076, 0.37, b - 0.074, depth - 0.046, 0.683, bronze);
      B(a + 0.119, depth - 0.084, 0.399, b - 0.119, depth - 0.061, 0.654, oak);
      B(a + 0.069, depth - 0.043, 1.06, b - 0.081, depth + 0.018, 1.13, oak);
    }
  }
  if (doorHeight < T - 0.052) {
    panel(l, r, depth, doorHeight, T, glazing(-7));
    for (const u of [l, r]) B(u - 0.047, depth - 0.061, doorHeight, u + 0.047, depth + 0.064, T, trim);
  }
  if (detail !== 'upstairs' && detail !== 'board' && id !== 913 && detail !== 'gallery') {
    const p = (l + r) / 2;
    if (heavy || slim) {
      block(
        p,
        depth - 0.071,
        doorHeight - 0.204,
        Math.min(0.817, bay - 0.16),
        0.042,
        0.206,
        heavy ? bronze : trim,
      );
    }
    label(
      String(id).split(' ')[0],
      p,
      depth - 0.099,
      doorHeight - 0.268,
      Math.min(0.654, bay * 0.681),
      0.129,
      glowing,
    );
  }
  if (detail === 'gallery') {
    // The gallery is seen through a single narrow door. Recessed wall
    // screens and switch samples are an interpretation of the show room.
    B(.015,1.221,.218,.144,4.244,3.062,oak);
    B(.126,1.654,.889,.218,3.684,2.334,black);
    B(.217,1.717,.962,.249,3.622,2.273,mirror);
    B(.213,2.115,.211,.938,3.872,.893,ink);
    B(.181,2.069,.883,.986,3.921,.962,stone);
    for (let j=0;j<4;j++)B(.469,2.253+j*.42,.962,.752,2.416+j*.42,1.047,j%2?cream:lead);
    B(.089,4.258,.216,w-.071,4.367,h-.261,wall);
    for(let j=0;j<7;j++)B(.329+j*.244,4.21,.223,.371+j*.244,4.274,3.022,oak);
  } else if (id !== 927) goods(key, kind, w, l, r, h, detail);
  signatures(key, id, w, h, l, r, depth);
  if (id === 917 || id === 919) baxter(id, w);
}
export { frame };

// Street-facing details visible in 52 @1577–1597 and 53 @98–151.
function signatures(key, id, w, h, l, r, depth) {
  const middle = w * 0.5,
    x = r < w - l ? (w + r) / 2 : l / 2;
  if (id >= 909 && id <= 927 && id % 2 === 1) {
    // Projecting charcoal light trough and pale masonry separating the bays.
    B(0, -0.691, h - 0.186, w, 0.115, h - 0.079, ink);
    B(0, -0.724, h - 0.336, w, -0.631, h - 0.121, black);
    for (const a of [0.272, w - 0.274]) {
      bar(a, -0.109, h - 0.517, a, -0.637, h - 0.19, iron, 0.032);
      block(a, -0.149, 2.451, 0.107, 0.117, 0.772, ink);
      block(a, -0.218, 2.452, 0.067, 0.02, 0.621, lamp);
    }
  }
  switch (key) {
    case 'PEARL ALTERATION': {
      // Film 53 @146.25 s. Keep the neon inside the glass left of
      // the entry jamb. The old full-width letters ran over the door.
      const q = (.221 + l) * .5, dx = (l - .221) * .438;
      label('LEATHER & ZIP CHANGE', q, -.017, .491, dx * 1.98, .096, glowing);
      label('DRY CLEANING', q, -.024, 2.132, dx * 1.81, .149, neon, .095);
      for (const t of [2.052, 2.373]) block(q, -.004, t, dx*2, .017, .019, electric);
      for (const sign of [-1, 1]) block(q + sign*dx, -.004, 2.052, .021, .017, .333, electric);
      tube('OPEN', q - .119, -.019, 1.623, .598, .151, neon, neon);
      for (const y of [1.153, 1.626, 2.033]) {
        block(l * 0.49, y, 0.196, 0.381, 0.411, 0.591, ash);
        for (let j = 0; j < 5; j++)
          block(l * 0.49, y, 0.788 + 0.046 * j, 0.386, 0.321, 0.043, [rose, birch, fern, blue, linen][j]);
      }
      break;
    }
    case 'SILVER4U':
      B(.158,-.167,h-.979,w-.121,.12,h-.343,new M(0x594b41,.249));
      label('SILVER 4U',w*.5,-.194,h-.647,w*.39,.226,new M(0xddd9d1,1.521));
      label('CUSTOM JEWELRY SILVER & GOLD',w*.5,-.195,h-.887,w*.781,.142,new M(0xcac6bf,1.445));
      label('913',(l+r)/2,-.063,2.873,.413,.161,brass);
      for(const u of [l-.119,r+.126]) B(u-.025,-.088,.275,u+.025,.014,2.721,bronze);

      label('SILVER 4U', (r + w - .236) * .5, -.028, 1.918, (w - .236 - r)*.782, .162, glowing, -0.11);
      block(l * 0.486, 0.571, 0.207, l - 0.637, 0.537, 0.781, cream);
      for (let i = 0; i < 5; i++) disk(0.36 + 0.223 * i, 0.526, 0.972, 0.073, 0.104, copper, 0.103);
      break;
    case 'EL TENEDOR':
      for (let j = 0; j < 8; j++)
        B(0.13, -1.233, 0.231 + 0.129 * j, l - 0.082, -1.181, 0.32 + 0.129 * j, ink);
      for (let q = 0.187; q < l; q += 1.086) block(q, -1.213, 0.144, 0.059, 0.088, 1.151, black);
      for (let q of [0.139, l - 0.124]) {
        block(q, -0.633, 0.174, 0.072, 1.211, 1.089, iron);
        for (let i = 0; i < 8; i++)
          B(q - 0.046, -1.203, 0.227 + 0.129 * i, q + 0.048, 0.061, 0.316 + 0.129 * i, ink);
      }
      for (let q of [1.678, 4.291, 7.164])
        if (q < l - 0.8) {
          place(v(q, -1.662, 0), X, () => booths(0, 2.06, ink, false, 0));
        }
      B(0.06, -0.936, h - 0.579, w - 0.062, 0.013, h - 0.217, ink);
      label('EL TENEDOR', middle, -0.953, h - 0.518, 3.339, 0.246, brass);
      label('909', (l+r)*.5, -.963, h-.521,.742,.236,milk);
      B(middle-.237,-.14,.181,middle+.237,.079,h-.568,tile);
      for(let k=0;k<3;k++)B(middle-1.51+k*.071,-.097,2.885,middle-1.479+k*.071,.001,3.183,brass);
      for (let i = 0; i < 4; i++)
        B(0.39 + i * 0.077, -0.961, h - 0.442, 0.426 + i * 0.077, -0.927, h - 0.142, brass);
      break;
    case 'POWER INSTITUTE':
      for (let q = 0.286; q < w - 0.492; q += 1.378) {
        block(q + 0.636, 0.053, 0.519, 1.304, 0.023, 0.166, lemon);
        block(q + 0.636, 0.052, 1.465, 1.302, 0.022, 0.051, fern);
      }
      label('PERSONAL TRAINING', x, 0.031, 2.319, w * 0.351, 0.158, glowing);
      break;
    case 'ROSEDALE COMPUTERS':
      label('SERVICE & REPAIRS', x, 0.049, 0.512, w * 0.398, 0.118, cobalt);
      break;
    case 'CHRISTIAN SCIENCE READING ROOM': {
      // 53, 147.3–151.2 s, northbound. The door is on the south
      // (screen-right) half. The north window contains open books.
      B(w*.5-.393,-.176,.176,w*.5+.393,.109,h-.127,tile);
      const pineGreen = new M(0x0e502a,.23);
      for (const u of [w*.25,w*.75]) {
        B(u-w*.211,-.157,h-.971,u+w*.211,.106,h-.327,pineGreen);
        label('CHRISTIAN SCIENCE READING ROOM',u,-.18,h-.722,3.491,.158,cream);
        for (const x of [u-1.892,u+1.892])
          B(x-.036,-.147,.187,x+.036,.103,h-.364,ink);
      }
      const x = (w+r)/2-.084;
      B(x-.449,-.037,.622,x+.449,-.01,1.414,blue);
      B(x-.426,-.046,.637,x+.424,-.041,.914,ink);
      B(x-.387,-.059,1.634,x+.378,-.035,1.943,milk);
      B(x-.312,-.064,1.841,x+.246,-.06,1.875,cobalt);
      label('OPEN',x,-.064,2.073,.587,.139,cream);
      for(let j=0;j<5;j++)
        B(x-.301,-.052,.683+j*.041,x+.301-j*.027,-.05,.693+j*.041,milk);
      for(let j=0;j<5;j++)
        bar(x+.23,-.068,1.031,x+(j-2)*.192,-.066,1.392,j%2?jade:cream,.012);
      for(const t of [1.003,1.409])
        B(r-.274,-.129,t,r-.228,.218,t+.037,pewter);
      B(r-.274,-.149,1.003,r-.228,-.113,1.444,pewter);
      // Recessed angled display shelves. Each half of an open volume
      // slopes in two axes, with a dark cover below the pages.
      for(const u of [.877,3.452]) {
        B(u-.044,.447,.223,u+.044,.545,1.735,ink);
        B(u-.044,1.05,.223,u+.044,1.141,1.813,ink);
      }
      for(let j=0;j<2;j++){
        const z=.471+j*.743;
        const point=(u,s,t,k=0)=>v(u+s,.405+t*.482,z+.236*t+Math.abs(s)*.312+k);
        quad(v(.752,.391,z),v(3.567,.391,z),v(3.567,.996,z+.296),v(.752,.996,z+.296),oak);
        B(.74,.352,z-.047,3.581,.411,z+.081,bronze);
        for(let k=0;k<3;k++){
          const u=1.197+.952*k;
          for(const sign of [-1,1]){
            // Mirroring across the spine flips the winding. Both page
            // normals must face up and out through the shop window.
            const page=(a,b,c,d,material)=>sign>0?quad(a,b,c,d,material):quad(a,d,c,b,material);
            const t=sign*(k===1?.39:.343);
            page(point(u,0,.041,.013),point(u,t,.041,.013),point(u,t,.95,.013),
                 point(u,0,.95,.013),[wine,ink,jade][k]);
            page(point(u,0,.091,.028),point(u,t*.94,.091,.028),point(u,t*.94,.918,.028),
                 point(u,0,.918,.028),k===1?cream:milk);
            for(let line=0;line<6;line++){
              const y=.235+line*.093;
              page(point(u,t*.161,y,.032),point(u,t*.828,y,.032),point(u,t*.828,y+.015,.032),
                   point(u,t*.161,y+.015,.032),slate);
            }
          }
        }
      }
      B(.391,3.191,.206,3.911,3.679,1.066,oak);
      B(.349,3.156,1.056,3.967,3.716,1.111,cream);
      break;
    }
    case "MAMMA'S PIZZA":
      block(l * 0.501, 0.047, 0.482, l - 0.309, 0.069, 0.823, ruby);
      label('TRY OUR', l * 0.601, 0.001, 0.927, l * 0.444, 0.134, glowing);
      label('PASTAS', l * 0.601, 0.002, 0.686, l * 0.43, 0.158, glowing);
      wheel(l * 0.27, -0.002, 0.878, 0.326, milk);
      wheel(l * 0.27, -0.042, 0.878, 0.261, pine);
      for (let j = 0; j < 7; j++)
        wheel(
          l * 0.27 + 0.183 * Math.cos(j * 1.91),
          -0.077,
          0.878 + 0.142 * Math.sin(j * 1.91),
          0.049,
          terracotta,
          7,
        );
      tube('OPEN', l * 0.594, 0.026, 2.03, 0.612, 0.173, neon, mint);
      break;
    case 'LEE CHEN ASIAN BISTRO':
      tube('OPEN', w - 0.954, 0.026, 2.097, 0.689, 0.182, neon, mint);
      for (let j = 0; j < 4; j++) {
        disk(w - 0.497 - j * 0.677, 0.609, 2.339, 0.176, 0.279, lamp, 0.121, 9);
        bar(w - 0.497 - j * 0.677, 0.609, 2.589, w - 0.497 - j * 0.677, 0.609, h - 0.082, iron);
      }
      break;
    case 'TORONTO ISLAMIC CENTRE':
      for (const [a, b] of [
        [0.131, l - 0.086],
        [r + 0.086, w - 0.131],
      ]) {
        panel(a, b, 0.222, 0.704, 2.057, new M(0x8fa9ab, 0.34));
        panel(a, b, 0.224, 2.142, 2.242, mirror);
      }
      block(middle, -0.091, 2.572, 3.16, 0.341, 1.568, stone);
      for (const s of [-1, 1]) block(middle + s * 1.481, -0.132, 0.141, 0.362, 0.452, 3.21, stone);
      for (let j = 0; j < 15; j++) {
        const point = (a, r, y) => v(middle + r * Math.cos(a), y, 2.381 + r * Math.sin(a));
        const a = (j * Math.PI) / 15,
          b = ((j + 1) * Math.PI) / 15;
        quad(
          point(a, 1.315, -0.278),
          point(b, 1.315, -0.278),
          point(b, 1.033, -0.281),
          point(a, 1.033, -0.281),
          j === 7 ? cream : ash,
        );
        rod(point(a, 1.046, -0.301), point(b, 1.046, -0.301), 0.051, cream, 6);
      }
      break;
    case 'MONKEY SUSHI':
      for (let s of [-1, 1])
        place(v(w - 0.124, -0.723, 3.237), Y.scale(s), () => {
          block(0, -0.063, -0.561, 1.011, 0.136, 1.121, ruby);
          wheel(0, -0.148, 0.127, 0.337, cream);
          for (let d of [-1, 1]) {
            wheel(d * 0.221, -0.183, 0.149, 0.081, oak);
            wheel(d * 0.096, -0.241, 0.118, 0.023, ink, 7);
          }
          wheel(0, -0.201, 0.113, 0.206, oak);
          wheel(0, -0.278, 0.042, 0.079, cream);
          label('MONKEY', 0, -0.179, -0.412, 0.852, 0.141, milk);
        });
      break;
    case 'QUANTO BASTA':
      // Deep fascia and short striped hem, dark panelled base below the lights.
      for (let q = r + 0.41; q < w - 0.41; q += 1.211) {
        block(q, 0.069, 0.279, 0.973, 0.229, 0.401, ink);
        block(q, -0.062, 0.313, 0.914, 0.043, 0.324, bronze);
        block(q, -0.099, 0.349, 0.841, 0.046, 0.255, black);
      }
      break;
    case 'BOXCAR SOCIAL':
      B(0.195, -0.18, 0.226, l, 0.15, 0.814, oak);
      for (let j = 0; j < 5; j++)
        B(0.219, -0.21, 0.271 + j * 0.1, l, -0.147, 0.364 + j * 0.1, j === 2 ? birch : pine);
      label('BOXCAR', l * 0.494, -0.026, 1.551, 1.381, 0.183, milk);
      for (let j = 0; j < 4; j++) block(0.743 + j * 0.825, -0.092, h - 0.407, 0.054, 0.432, 0.055, iron);
      break;
  }
}
