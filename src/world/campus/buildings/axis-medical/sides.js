import { B, v, plate, faces } from '../park-east/common.js';
import {
  group,
  M,
  rod,
  tri,
  segment,
  shift,
  shell,
  bays,
  ribbon,
  screen,
  coping,
  plant,
  vents,
  hood,
  shop,
  store,
  letters,
  bushes,
  stone,
  concrete,
  granite,
  blue,
  red,
  ink,
  light,
  bronze,
  zinc,
  warm,
  ash,
  prism,
  cloud,
  teal,
  ice,
  metal,
  wood,
} from './components.js';

const salmon = new M(0x96665a, 0.0216),
  sandy = new M(0xc8b891, 0.0216),
  yellow = new M(0xf3b722, 0.165),
  mint = new M(0x29aeab, 0.161),
  emerald = new M(0x116541, 0.131),
  rose = new M(0xd96283, 0.171),
  ivory = new M(0xccc2ad, 0.0214),
  navy = new M(0x273c54, 0.26);

// Keep the existing 661 University shell and mullions. These counter fronts
// and suspended signs sit behind the existing glazing, not on the spandrels.
export function marsCounters() {
  group('马尔斯中心临街内景 · 661 University / MaRS retail interiors');
  // College elevation. Only the TTC lightbox at the foot of the existing
  // 661 University blade is added here. Its lettering is in charles/mars.
  const blade = segment([1010.838, -428.153], [1015.431, -428.153]),
    c = blade.width * 0.5;
  blade.ledge(0.043, blade.width - 0.043, 0.217, 3.972, -0.112, 0.061, ink);
  for (const x of [0.472, blade.width - 0.472])
    for (const z of [0.592, 3.625, 5.118, 15.917, 26.734]) {
      rod(blade.at(x, z, 0.023), blade.at(x, z, 0.162), 0.089, zinc, 8);
    }
  const enamel = new M(0xc5223d, 1.16),
    white = new M(0xfffaf3, 1.327);
  for (const [d, r, m] of [
    [0.121, 0.052, white],
    [0.173, 0, enamel],
  ]) {
    blade.ledge(c - 1.231 - r, c + 1.231 + r, 1.667 - r, 1.993 + r, 0.042, d, m);
    blade.ledge(c - 0.988 - r, c + 0.988 + r, 1.365 - r, 1.704 + r, 0.061, d + 0.01, m);
    blade.ledge(c - 0.762 - r, c + 0.762 + r, 1.305 - r, 2.688 + r, 0.081, d + 0.02, m);
  }
  letters(blade, 'TTC', c, 1.748, 1.317, 0.724, 0.215, white);
  const f = segment([985.05, -517.96], [984.22, -454.78]);
  for (const [y, name, wall, w] of [
    [465.96, 'STARBUCKS', emerald, 6.11],
    [478.96, 'RBC', blue, 3.22],
    [485.75, 'FLOCK', ink, 3.771],
    [492.87, 'AROMA', red, 3.91],
  ]) {
    const x = 517.96 - y;
    f.ledge(x - w / 2, x + w / 2, 2.917, 3.749, -0.958, -0.518, wall);
    letters(f, name, x, 3.121, w * 0.745, 0.39, -0.491, ice);
    if (name === 'RBC') {
      for (const i of [-0.826, 0.826]) {
        f.ledge(x + i - 0.545, x + i + 0.545, 0.332, 2.411, -1.669, -0.985, wall);
        f.panel(x + i - 0.404, x + i + 0.404, 1.013, 1.834, -0.969, metal);
        f.panel(x + i - 0.299, x + i + 0.299, 1.299, 1.727, -0.953, cloud);
        f.ledge(x + i - 0.304, x + i + 0.304, 1.084, 1.156, -1.174, -0.785, zinc);
      }
    } else {
      f.ledge(x - w * 0.441, x + w * 0.441, 0.232, 1.168, -1.395, -0.693, wood);
      f.ledge(x - w * 0.465, x + w * 0.465, 1.153, 1.224, -1.484, -0.611, light);
      for (let j = 0; j < 4; j++) {
        const u = x + (0.5 - (j + 0.5) / 4) * w * 0.86;
        rod(f.at(u, 4.977, -1.034), f.at(u, 2.685, -1.034), 0.022, ink, 5);
        rod(f.at(u, 2.695, -1.034), f.at(u, 2.527, -1.034), 0.051, warm, 9, 0.158);
        rod(f.at(u, 1.226, -1.041), f.at(u, 1.417, -1.041), 0.087, ice, 7, 0.096);
        rod(f.at(u, 1.416, -1.041), f.at(u, 1.44, -1.041), 0.1, wall, 7);
      }
    }
  }
}

// Mount Sinai, 25 Orde and 60 Murray. Each riser starts at the main
// roof, not on the sidewalk. The gap between the two roofs remains open.
function sinaiPlant() {
  const units = [
    [141759,27.8,[[783.8,-552.03],[783.85,-569.71],[786.28,-569.71],[786.29,-576.55],[779.44,-576.56],[779.4,-563.99],[773.79,-558.6],[767.82,-558.62],[767.81,-552.08]]],
    [141761,29.6,[[800.34,-558.44],[800.39,-587.26],[792.08,-587.27],[792.29,-564.57],[792.27,-558.44]]],
    [141757,27.2,[[798.1,-602.5],[806.3,-602.4],[806.3,-601.6],[807.5,-601.6],[807.5,-606.5],[798.1,-606.5]]],
    [141758,27.6,[[814.8,-580.6],[806.1,-580.7],[806,-571.4],[814.7,-571.3]]],
    [141760,28.1,[[806.1,-585.3],[814.8,-585.3],[814.8,-594.6],[806.1,-594.6]]],
  ];
  for (const [id,h,p] of units) {
    plate(p,h,id===141759?ice:cloud);
    faces(p,(f,i)=>{
      const w=f.width;
      if ((id===141761 && i===2) || (id===141759 && (i===4 || i===8)) ||
         (id!==141761 && id!==141759 && Math.abs(f.n.x)>.94 && w>7)){
        f.panel(0,w,24.4,25.041,0,stone);
        vents(f,25.041,h-.358,metal);
        f.panel(0,w,h-.358,h,0,zinc);
      } else {
        f.panel(0,w,24.4,h,0,id===141759?concrete:ice);
        for(let x=.325;x<w-.14;x+=1.03) f.ledge(x,x+.038,24.42,h,-.02,.055,zinc);
      }
      coping(f,h,zinc,.074);
    });
  }
  plant(795.51,-556.45,24.4,1.12,3);
  plant(764.12,-591.38,24.4,1.641,3);
  // Folded sheet-metal ducts on the Orde roof. Paired trunks ascend
  // beside the intake, then turn towards the three western chillers.
  for(const [x,y,span] of [[757.49,-562.13,9.13],[759.88,-567.13,7.79],[762.04,-573.88,4.73]]){
    B(x,y,24.61,x+span,y+1.408,25.83,zinc);
    B(x,y-7.53,24.61,x+1.41,y,25.83,zinc);
    for(let j=0;j<6;j++){
      const t=y-1.34*j;
      B(x-.067,t,24.54,x+1.47,t+.081,25.914,metal);
    }
    for(const t of [y-6.42,y-1.36]) B(x-.162,t,24.399,x+1.579,t+.208,24.623,concrete);
  }
  for(const x of [761.8,772.2])
    rod(v(x,-589.053,24.4),v(x,-589.053,27.498),.329,metal,12);
}

export function murray() {
  group('默里街医院附楼与榆树街 · Murray Street / west wings and Elm Street');
  for (const [name, levels, m] of [
    ['m1756', 6, ivory],
    ['m1636', 5, salmon],
    ['m864', 4, ash],
    ['m1630', 4, sandy],
  ]) {
    shell(name, (f, i, z, h) => {
      const w = f.width;
      if (w < 2.212) {
        f.panel(0, w, z, h, 0, m);
        return;
      }
      let start = z,
        n = levels;
      if ((f.n.x > 0.95 && w > 19) || (f.n.y < -0.97 && w > 17)) {
        if (name === 'm1630' && i === 1) {
          shop(shift(f, -0.51, 0, w - 9.4), 0.17, 4.09, [w * 0.563], ink, 1.843);
          store(shift(f, -0.305, w - 9.4, w), 'BREAD AND BOWL', ink, ice, 'cafe', 4.129, 0.346);
        } else {
          shop(shift(f, -0.708), 0.17, 4.09, [w * 0.48], bronze, 1.624);
          hood(f, w * 0.48, 3.27, 7.772, 1.889, metal);
        }
        for (let x = 0.63; x < w; x += 5.376) f.ledge(x - 0.243, x + 0.243, 0.151, 4.183, -0.861, 0.134, m);
        start = 4.087;
        n--;
      }
      if (name === 'm1756' || name === 'm864')
        ribbon(f, start, h, n, m, prism, name === 'm1756' ? 1.61 : 2.018, metal, 0.581);
      else
        bays(f, start, h, n, Math.max(1, Math.round(w / 3.472)), m, {
          bar: 2,
          height: 0.601,
          ratio: name === 'm1630' ? 0.692 : 0.563,
          frame: bronze,
          glass: teal,
          sill: stone,
        });
      coping(f, h, concrete);
    });
  }
  shell('sanatorium', (f, i, z, h) => f.panel(0, f.width, z, h, 0, concrete));
  sinaiPlant();
  plant(788.62, -675.09, 18.9, 1.257, 3);
  plant(796, -771, 16.49, 1.346);
}
function apartments(f, z, h, n, pitch) {
  const w = f.width;
  if (w < 2.32) {
    f.panel(0, w, z, h, 0, ivory);
    return;
  }
  if (w < 8.461) screen(f, z, h, n, Math.max(2, Math.round(w / 1.736)), teal, bronze, granite);
  else {
    const count = Math.round(w / pitch);
    for (let j = 0; j < count; j++) {
      const a = (j * w) / count,
        b = a + w / count;
      const t = shift(f, 0, a, b);
      ribbon(t, z, h, n, ivory, teal, 1.547, bronze, 0.623);
      f.ledge(a - 0.144, a + 0.144, z, h, -0.221, 0.243, ivory);
      for (let k = 1; k < n; k += 2)
        f.ledge(a, b, z + (k * (h - z)) / n, z + (k * (h - z)) / n + 0.088, 0.011, 0.207, light);
    }
  }
  coping(f, h, stone);
}
export function simcoe() {
  group('森高街住宅 · Hastings Co-op, 300 Simcoe and One Park Lane');
  shell('m905', (f, i, z, h) => {
    const w = f.width;
    if (w < 2.28) f.panel(0, w, z, h, 0, salmon);
    else {
      bays(f, z, h, 12, Math.round(w / 3.204), salmon, {
        bar: 2,
        glass: teal,
        height: 0.531,
        ratio: 0.619,
        sill: concrete,
      });
      if (i === 2 || i === 6 || i === 20)
        for (let j = 1; j < 12; j++) {
          const l = (j * h) / 12;
          f.ledge(0, w, l, l + 0.142, -0.13, 0.941, concrete);
          f.ledge(0, w, l + 0.145, l + 1.118, 0.78, 0.887, metal);
        }
    }
    coping(f, h);
  });
  shell('m1593', (f, i, z, h) => {
    if (f.width > 2) vents(f, z, h);
    else f.panel(0, f.width, z, h, 0, salmon);
  });
  shell('m929', (f, i, z, h) => {
    const w = f.width;
    if (i === 6) store(f, 'HASTY MARKET', bronze, red, 'retail', 4.38, 0.636);
    else if (i === 5) {
      shop(shift(f, -0.514, 0, 12.37), 0.167, 4.389, [6.18], metal, 1.331);
      store(shift(f, 0, 12.37, w), 'HASTY MARKET', bronze, red, 'retail', 4.38, 0.584);
    } else if (w > 2.284) shop(f, 0.17, 4.391, i === 3 ? [7.13] : [], metal, 1.535);
    else f.panel(0, w, z, 4.399, 0, bronze);
    f.ledge(0, w, 4.369, h, -0.537, 0.372, sandy);
    coping(f, h, metal);
  });
  for (const [name, levels, pitch] of [
    ['m1596', 14, 6.713],
    ['m1600', 11, 5.557],
    ['m1586', 10, 7.125],
    ['m1588', 14, 5.973],
  ]) {
    shell(name, (f, i, z, h) => {
      if ((name === 'm1588' && i === 21) || (name === 'm1596' && i === 7)) {
        shop(shift(f, -0.55), 0.166, 3.856, [f.width * 0.51], metal, 1.661);
        hood(f, f.width * 0.51, 3.285, 7.835, 2.367, bronze);
        bushes(f, 0.211, 3.013, 0.126, 0.719);
        apartments(f, 3.839, h, levels - 1, pitch);
      } else apartments(f, z, h, levels, pitch);
    });
  }
  plant(845.59, -835.492, 42.43, 1.047, 3);
  plant(811.54, -884.72, 28.96, 1.163, 3);
  plant(852.144, -909.52, 41.65, 1.201, 3);
}
function parking(f, i, z, h) {
  const w = f.width;
  if (w < 4.551) {
    f.panel(0, w, z, h, 0, concrete);
    return;
  }
  f.panel(0, w, z, h, -2.884, ink);
  for (let j = 0; j < 6; j++) {
    const l = z + ((h - z) * j) / 6;
    f.ledge(0, w, l, l + 1.357, -2.989, 0.162, concrete);
    f.ledge(0, w, l + 1.237, l + 1.388, -0.042, 0.207, light);
    f.ledge(0, w, l + 1.589, l + 1.637, -0.212, -0.158, yellow);
  }
  for (let a = 0; a < w; a += 6.754) f.ledge(a, a + 0.274, z, h, -1.133, -0.049, metal);
  coping(f, h, concrete);
}
function garageBanner(f, a, w) {
  f.ledge(a, a + w, 0.112, 16.896, -0.72, 0.344, ink);
  const half = w / 2;
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 2; j++) {
      const x = a + j * half,
        l = 2.51 + i * half;
      if (l > 16) continue;
      const p = (u, y) => f.at(x + u * half, l + y * half, 0.379);
      tri(p(0, 0), p(0, 1), p(1, i % 2), [red, mint, yellow, ice][(i * 3 + j) % 4]);
      if (i === 2 || i === 4)
        rod(
          f.at(x + half * 0.5, l + half * 0.5, 0.39),
          f.at(x + half * 0.5, l + half * 0.5, 0.411),
          half * 0.36,
          i === 2 ? ice : ink,
          15,
        );
    }
  f.ledge(a, a + half, 3.81, 6.312, 0.337, 0.488, yellow);
  letters(f, 'P', a + half * 0.5, 4.211, 1.095, 1.539, 0.514, ice);
}
export function edward() {
  group('爱德华街牙医学院 · U of T Faculty of Dentistry / 124 Edward');
  shell('m2207', (f, i, z, h) => {
    const w = f.width;
    if (w < 2.21) {
      f.panel(0, w, z, h, 0, ash);
      return;
    }
    if (i === 14) {
      shop(shift(f, -0.51), 0.16, 4.413, [12.408, 15.123], bronze, 1.721);
      hood(f, 13.811, 3.312, 11.862, 2.516, metal);
      letters(f, 'FACULTY OF DENTISTRY', 13.816, 3.904, 8.341, 0.371, 0.039, ice);
      ribbon(f, 4.37, h, 4, concrete, teal, 1.784, metal, 0.635);
    } else ribbon(f, z, h, 5, ivory, teal, 1.711, bronze, 0.522);
    for (let x = 0; x < w; x += 4.614) f.ledge(x, x + 0.189, 0.181, h, -0.12, 0.229, concrete);
    coping(f, h, ash);
  });
  shell('dental', (f, i, z, h) => {
    ribbon(f, z, h, 1, concrete, prism, 1.8, metal, 0.471);
    coping(f, h);
  });
  plant(1076.54, -842.37, 23.03, 1.292, 4);
  group('登打士爱德华中心 · Dundas Edward Centre / 180 Dundas and 123 Edward');
  shell('m2243', (f, i, z, h) => {
    if (i === 0 || i === 3 || i === 5) return;
    parking(f, i, z, h);
    if (i === 1) garageBanner(f, f.width - 4.26, 4.26);
    if (i === 6)
      for (let j = 0; j < 10; j++) {
        const x = 0.168 + j * 2.194;
        for (const d of [-1, 1]) rod(f.at(x, 0.939, 0.317), f.at(x - 0.55, 0.939 + d * 0.488, 0.317), 0.121, yellow, 4);
      }
  });
  shell('m2242', (f, i, z, h) => {
    if (i === 1) garageBanner(f, 0, f.width);
  });
  shell('m2244', (f, i, z, h) => {
    if (i === 8) {
      f.panel(0, f.width, z, 3.423, -1.442, ink);
      f.ledge(0, f.width, 3.359, 3.591, -1.563, 0.15, yellow);
      screen(f, 3.58, h, 4, 7, teal, metal, metal);
      for (let x = 0; x < f.width; x += 0.578) f.ledge(x, x + 0.207, 3.379, 3.53, 0.151, 0.191, ink);
      f.ledge(f.width - 0.681, f.width, 0.197, 5.343, -1.525, 0.314, metal);
      f.ledge(f.width - 1.216, f.width - 0.179, 4.002, 5.211, 0.234, 0.531, yellow);
      letters(f, 'P', f.width - 0.689, 4.239, 0.536, 0.753, 0.561, ice);
    } else if (i !== 9) parking(f, i, z, h);
  });
  for (const name of ['lab', 'east']) {
    const tower = name === 'east';
    shell(name, (f, i, z, h) => {
      const w = f.width;
      if (tower && i === 0) {
        store(shift(f, -0.671, 0, 12.352), 'TD', emerald, ice, 'bank', 5.712, 0.421);
        shop(shift(f, -0.914, 12.352, 26.921), 0.181, 5.713, [4.17, 7.96], metal, 1.516);
        store(shift(f, -0.61, 26.921, w), 'BLOOM', ice, rose, 'cafe', 5.719, 0.251);
        f.panel(w - 5.52, w - 0.42, 0.992, 2.348, -0.378, rose);
        letters(f, 'BLOOM', w - 3.048, 1.682, 1.355, 0.234, -0.36, ink);
        bushes(f, w - 5.264, w - 0.649, -0.276, 0.709);
      } else if (!tower && i === 1) {
        store(shift(f, -0.439, 3.66, 16.749), 'DRUXYS', bronze, ice, 'cafe', 5.72, 0.348);
        store(shift(f, -0.468, 36, 47.42), 'VICTOR PHARMACY', blue, ice, 'retail', 5.72, 0.399);
        for (const [a, b] of [
          [0, 3.66],
          [16.749, 36],
          [47.42, w],
        ])
          shop(shift(f, -0.541, a, b), 0.17, 5.719, b === 36 ? [8.312] : [], bronze, 1.684);
      } else shop(shift(f, -0.614), 0.174, 5.713, [], ink, 1.852);
      ribbon(f, 5.698, h, tower ? 25 : 14, tower ? ash : stone, teal, 1.623, metal, tower ? 0.543 : 0.591);
      for (let x = 0.019; x < w; x += tower ? 6.113 : 4.939)
        f.ledge(x, x + 0.539, 0.114, h, -0.751, 0.282, tower ? granite : concrete);
      coping(f, h);
    });
  }
  plant(1117.86, -964.51, 104.1, 1.541, 3);
  plant(1088.34, -932.56, 58.8, 1.592, 4);
}
