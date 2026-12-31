// 222 Spadina / 99 Cameron. The centre has two structurally distinct
// elevations. The atrium is behind the court, with a separate solid
// podium and recessed apartment balconies towards Cameron Street.
import {
  B,
  v,
  quad,
  panel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  windowGlass,
  balconyGlass,
  cream,
  tin,
  cast,
  slate,
  iron,
  zinc,
  oak,
  daylight,
  bronze,
  section,
  lamp,
} from './kit.js';
import {
  paint,
  chalk,
  limestone,
  gunmetal,
  brass,
  black,
  milk,
  redOak,
  mould,
  sill,
  surround,
  chamber,
  coping,
  utility,
  springDoor,
  litCase,
  corridor,
} from './joinery.js';
import { shops } from './retail.js';
import { stool, ventilator } from './lofts.js';
const verde = paint(0x14644f),
  red = paint(0xba2838, -1.44),
  pearl = paint(0xddd6c8, 0.0214),
  blue = paint(0x36869d, 0.38),
  grey = paint(0x92887f, 0.0214),
  pewter = paint(0x7c8887, 0.42);
const jade = paint(0x618c88, 0.427),
  bronzed = paint(0x53493c, 0.472),
  smoke = paint(0x556577, 0.3792),
  dark = paint(0x424643, 0.37955);
function rotunda(w, h) {
  const c = w / 2,
    r = 6.42;
  const p = (i, r, z) => v(c - r * Math.cos((Math.PI * i) / 30), -r * Math.sin((Math.PI * i) / 30), z);
  // Outside faces run counter-clockwise, +y into the foyer.
  const belt = (i, r, b, t, m) => quad(p(i, r, b), p(i + 1, r, b), p(i + 1, r, t), p(i, r, t), m);
  const deck = (i, r, d, z, m) => quad(p(i, r, z), p(i + 1, r, z), p(i + 1, d, z), p(i, d, z), m);
  for (let i = 0; i < 30; i++) {
    for (let j = 0; j < 3; j++) {
      const u = r + 1.403 - 0.364 * j,
        z = 0.293 + 0.134 * j;
      belt(i, u, z - 0.147, z, grey);
      deck(i, u, u - 0.383, z, pearl);
      deck(i, u - 0.035, u - 0.071, z + 0.003, tin);
    }
    deck(i, r + 0.326, 0, 0.561, cast);
    deck(i, 0, r + 0.072, 3.612, pearl);
    deck(i, r + 0.072, r - 0.968, 3.613, pearl);
    belt(i, r, 3.614, 4.977, chalk);
    belt(i, r + 0.073, 3.604, 3.664, tin);
    belt(i, r + 0.082, 4.937, 5.001, pewter);
    deck(i, r + 0.082, r - 0.241, 4.981, tin);
    const title = '   CHINATOWN CENTRE  文 華 中 心  ';
    const ch = title[i];
    if (ch && ch !== ' ')
      section(p(i, r, 0), p(i + 1, r, 0), (s) => {
        const cn = i >= 20;
        letters(ch, s / 2, -0.096, 4.295, s * (cn ? 1.49 : 0.77), cn ? 0.893 : 0.587, red, 0, 0.091);
      });
    for (let z of [5.02, 6.767, 8.904]) {
      const t = z < 6 ? 6.767 : z < 8 ? 8.904 : h - 0.241;
      belt(i, r - 0.18, z, t, windowGlass);
      belt(i, r - 0.15, z, z + 0.086, pewter);
      if (i % 2 === 0) {
        const a = p(i, r - 0.105, z);
        pole(a.x, a.y, z, t, 0.054, tin, 5);
      }
    }
    belt(i, r - 0.146, h - 0.237, h + 0.024, pearl);
    deck(i, r + 0.013, 0, h + 0.027, pewter);
    deck(i, 0, r - 0.114, h - 0.232, smoke);
    if (i % 5 === 2) {
      const a = p(i, r - 0.296, 3.568);
      pole(a.x, a.y, 3.547, 3.621, 0.082, daylight, 7);
    }
  }
  for (let i = 0; i < 30; i += 3) {
    const a = p(i, 5.409, 0),
      b = p(i + 3, 5.409, 0);
    section(a, b, (s) => {
      if (i === 3 || i === 9 || i === 15 || i === 18 || i === 21)
        springDoor(0.022, s - 0.022, 0, 0.564, 3.54, milk, '', true);
      else {
        panel(0, s, 0, 0.561, 3.605, glass);
        surround(0.036, s - 0.039, 0.599, 3.567, -0.041, 0.026, tin, 0.037);
        mould(0.032, s - 0.031, -0.043, 0.038, 2.797, 2.872, milk);
        if (i === 0 || i === 27) letters('222', s / 2, -0.073, 3.141, 0.741, 0.242, red, 0, 0.031);
      }
      B(-0.05, -0.083, 0.565, 0.064, 0.092, 3.612, milk);
    });
  }
  for (let i of [8, 14, 23]) {
    const a = p(i, r + 1.852, 1.119),
      b = p(i, r - 0.127, 1.542);
    rod(a, b, 0.038, tin, 8);
    for (let f of [0.157, 0.643, 0.967]) {
      const u = a.add(b.sub(a).scale(f));
      rod(v(u.x, u.y, 0.158 + (f < 0.25 ? 0 : 0.397)), u, 0.033, tin, 6);
    }
  }
  chamber(c - r, c + r, 0.561, h, 0, 4.023, pearl, smoke, pewter, chalk);
  panel(c - r, c + r, 3.91, 0.574, 4.547, dark);
  B(c - 5, 0.011, 4.77, c + 5, 3.911, 5.011, grey);
  for (let x of [c - 4.601, c - 1.314, c + 1.314, c + 4.601]) {
    pole(x, 0.463, 0.56, h - 0.157, 0.196, milk, 12);
    pole(x, 0.463, 0.56, 0.973, 0.214, bronze, 12);
    B(x - 0.049, -0.261, 5.123, x + 0.052, 1.26, 5.724, jade);
  }
  for (let z of [5.165, 6.056]) rod(v(c - r, -0.704, z), v(c + r, -0.704, z), 0.041, tin, 6);
  panel(c - r, c + r, -0.704, 5.165, 6.054, balconyGlass);
  for (let i = 0; i < 15; i++) {
    const x = c - 2.984 + 0.358 * i,
      z = 0.561 + 0.21 * i;
    B(x, -0.151, z, x + 0.361, 2.014, z + 0.212, limestone);
    B(x - 0.022, -0.173, z + 0.187, x + 0.343, 2.044, z + 0.22, black);
  }
  for (let y of [-0.185, 2.047]) {
    rod(v(c - 3.03, y, 1.713), v(c + 2.441, y, 4.973), 0.056, black, 7);
    for (let i = 0; i < 15; i += 2) pole(c - 2.853 + 0.358 * i, y, 0.649 + i * 0.21, 1.818 + i * 0.21, 0.023, tin, 5);
  }
  B(c - 4.221, -1.381, 0.559, c - 3.194, -1.036, 2.336, black);
  litCase(c - 4.134, c - 3.271, -1.475, 1.398, 'CENTRE');
  for (let [a, b] of [
    [0, c - r],
    [c + r, w],
  ]) {
    corridor(a, b, 0.153, 3.774, 3.022, 'dark');
    springDoor(a + 0.16, b - 0.16, 0.371, 0.156, 3.729, gunmetal, '222', true);
    for (let x of [a, b - 0.161]) mould(x, x + 0.161, -0.093, 0.388, 0.149, 3.811, pewter);
    mould(a, b, -0.072, 0.276, 3.792, 4.891, black);
    letters(a === 0 ? 'EXCHANGE' : 'SHOPS', (a + b) / 2, -0.119, 4.294, b - a - 0.624, 0.314, milk, 3, 0.025);
    ribbon(a, b, 4.891, h - 0.037, 2);
  }
  lamp(c, -4.169, 3.458, 7.46, 5.1, 0xffdfb5);
}
function ribbon(a, b, z, t, n, common = false) {
  chamber(a, b, z, t, 0, 2.43, pewter, smoke, grey, pearl);
  const step = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const l = a + i * step,
      r = l + step;
    mould(l, r, -0.105, 0.183, z, z + 0.236, pearl);
    panel(l, r, 0.171, z + 0.23, t - 0.478, windowGlass);
    mould(l, r, -0.123, 0.17, t - 0.497, t, pearl);
    mould(l, r, -0.148, 0.067, t - 0.159, t - 0.088, jade);
    mould(l - 0.018, l + 0.068, 0.058, 0.218, z + 0.171, t - 0.455, pewter);
    mould(l, r, 0.078, 0.21, t - 1.018, t - 0.948, tin);
    if (step > 2.04) mould(l + step / 2 - 0.029, l + step / 2 + 0.029, 0.115, 0.198, z + 0.221, t - 0.47, tin);
    if(common){
      // Ground return at the apartment corner. Preserve ribbon framing
      // and make the screens part of a furnished common room.
      if(i===0||i===3){
        B(l+.178,.832,0,r-.39,1.622,.394,i?verde:bronzed);
        B(l+.168,1.484,.384,r-.373,1.713,.936,i?verde:bronzed);
        for(const p of [l+.239,r-.86])B(p,1.108,.391,p+.332,1.504,.749,i?pearl:jade);
        B(r-.378,1.913,0,r-.135,2.41,3.432,oak);
        panel(l+.144,r-.593,2.408,1.255,2.346,i?pearl:blue);
        B(l+.54,.931,3.376,r-.712,1.13,3.479,daylight);
        for(const u of [l+.646,r-.838])pole(u,1.01,3.462,t,.017,tin,6);
      }else if(i===1||i===4){
        B(l+.134,1.628,0,r-.198,2.397,.908,bronzed);
        B(l+.098,1.568,.892,r-.121,2.402,.97,pearl);
        for(const p of [l+.297,l+.521,l+.713,r-.672]){
          const hi=p===l+.297?1.571:p===l+.521?1.321:1.443;
          pole(p,1.891,.969,hi,.083,p===l+.713?redOak:jade,7);
        }
        if(i===1)stool(r-.61,.871,0,iron);
      }else{
        B(l+.182,1.87,0,r-.212,2.412,2.56,oak);
        for(const z of [.561,.948,1.339,1.82]){
          B(l+.113,1.441,z,r-.176,1.899,z+.045,pewter);
          for(const p of [l+.287,l+.546,r-.692])
            B(p,1.486,z+.043,p+.21,1.826,z+.316,p===l+.546?slate:cream);
        }
      }
    }else if (i % 2 === 0) {
      B(l + 0.026, 1.931, z + 0.369, r - 0.023, 2.15, z + 0.803, bronzed);
      B(l + 0.036, 0.907, t - 0.758, r - 0.064, 1.017, t - 0.697, daylight);
      panel(l + 0.068, r - 0.112, 2.374, z + 0.846, t - 0.792, blue);
      if (step > 1.75) mould(l + 0.324, r - 0.211, 1.137, 1.369, z + 0.472, z + 1.511, cast);
    }
  }
}
function arcade(id, k, w, h, run) {
  const north = id === 140695,
    entrance = id === 140689;
  const corner = (north && k >= 6 && k <= 10) || (id === 140696 && k >= 19 && k < 27);
  const court = id === 140696 && k === 27;
  const top = north ? 4.693 : 4.818;
  if (north && k === 2) {
    rotunda(w, h);
    return true;
  }
  if (!(corner || run || court)) return false;
  if (corner) {
    const tilts = Math.max(1, Math.round(w / 1.58));
    ribbon(0, w, 0, top, tilts);
    B(0.057, 0.832, 0.323, w - 0.113, 1.143, 0.738, oak);
    for (let i = 0; i < tilts; i++) {
      const x = (w * (i + 0.481)) / tilts;
      B(x - 0.283, 0.973, 0.738, x + 0.295, 1.311, 1.027, brass);
      roundel(x, 0.931, 1.417, 0.227, red, 13);
      pole(x, 0.952, 1.628, top - 0.483, 0.014, bronze, 4);
    }
  } else if ((north && k === 11) || entrance || court) {
    const n = court ? 7 : entrance ? 5 : 4;
    for (let i = 0; i < n; i++) {
      const l = (w * i) / n,
        r = (w * (i + 1)) / n,
        x = (l + r) / 2;
      const door = entrance ? i === 2 : court ? i === 1 || i === 4 : i === 1;
      const frame = entrance ? pewter : bronzed;
      const a = l + 0.17,
        b = r - 0.174;
      mould(l, a, -0.127, 0.396, 0.121, top, pearl);
      mould(b, r, -0.129, 0.391, 0.121, top, pearl);
      mould(a, b, -0.106, 0.373, 3.651, top, pearl);
      chamber(a, b, 0.153, 3.652, 0, 3.68, pearl, smoke, grey, pearl);
      if (door) {
        springDoor(a + 0.024, b - 0.022, 0.621, 0.155, 3.581, tin, '222', true);
        B(a + 0.14, 0.748, 0.149, b - 0.191, 1.541, 0.182, black);
        B(a + 0.051, 3.289, 0.152, b - 0.071, 3.411, 2.695, bronzed);
        panel(a + 0.084, b - 0.086, 3.266, 0.314, 2.577, slate);
        for (let j = 0; j < 3; j++)
          mould(a + 0.121, b - 0.122, 3.191, 3.338, 0.446 + j * 0.952, 0.512 + j * 0.952, tin);
      } else {
        panel(a, b, 0.231, 0.149, 3.651, glass);
        surround(a + 0.045, b - 0.043, 0.234, 3.547, 0.138, 0.289, frame, 0.046);
        mould(a, b, 0.126, 0.281, 2.795, 2.871, frame);
        mould(x - 0.029, x + 0.029, 0.152, 0.284, 0.216, 3.573, frame);
        B(a + 0.082, 2.551, 0.178, b - 0.132, 3.272, 1.068, court ? oak : bronzed);
        B(a + 0.054, 2.543, 1.042, b - 0.091, 3.351, 1.163, cream);
        if (entrance && i === 4) {
          for (let u of [x - 0.722, x + 0.731]) {
            B(u - 0.418, 2.861, 1.151, u + 0.424, 2.913, 2.537, black);
            panel(u - 0.379, u + 0.378, 2.846, 1.217, 2.511, pewter);
            stool(u, 1.548, 0.15, black);
          }
          letters('SeeFu', x, 0.086, 2.413, 1.563, 0.367, milk, 4, 0.015);
        } else if (i % 2 === 0) {
          for (let j = 0; j < 3; j++) {
            const u = a + ((b - a) * (j + 0.5)) / 3;
            B(u - 0.271, 1.018, 0.162, u + 0.268, 1.614, 0.736 + j * 0.171, cast);
            pole(u, 1.286, 0.72 + j * 0.171, 1.059 + j * 0.171, 0.188, jade, 10);
            rod(v(u, 1.286, 1.044 + j * 0.171), v(u, 1.286, 1.373 + j * 0.171), 0.117, brass, 9, 0.213);
          }
        } else {
          for (let j = 0; j < 4; j++) B(a + 0.191, 2.793, 1.272 + j * 0.417, b - 0.162, 3.612, 1.336 + j * 0.417, milk);
          for (let j = 0; j < 4; j++) stool(a + 0.451 + 0.614 * j, 1.454, 0.155, bronzed);
        }
        B(a + 0.131, 1.126, 3.515, b - 0.131, 1.291, 3.621, daylight);
      }
    }
    const end = entrance ? w * 0.807 : w;
    mould(0.141, end - 0.125, -0.69, -0.123, 3.779, 4.541, pearl);
    for (let z of [3.754, 4.54]) mould(0.117, end - 0.11, -0.723, 0.119, z, z + 0.052, tin);
    if (!court) {
      letters('CHINATOWN CENTRE', end * 0.367, -0.759, 4.171, end * 0.599, 0.421, red, 0, 0.064);
      letters('文華中心', end * 0.816, -0.764, 4.173, end * 0.293, 0.564, red, 1, 0.062);
      lamp(end * 0.51, -0.436, 3.539, 5.47, 3.81, 0xffe6bf);
    } else {
      for (let j = 0; j < 5; j++) ventilator(1.088 + j * 6.118, -0.787, 3.869, 1.649, 0.151, bronzed);
    }
  } else shops(w, top, run, id, pearl);
  let levels = north ? 1 : 2;
  for (let j = 0; j < levels; j++) {
    const z = top + ((h - top) * j) / levels,
      t = top + ((h - top) * (j + 1)) / levels;
    ribbon(0, w, z, t, Math.max(1, Math.round(w / (corner ? 1.28 : 2.865))));
  }
  mould(0, w, -0.218, 0.138, h - 0.111, h + 0.065, pewter);
  return true;
}
// The west side of the three-level buff podium projects into the narrow
// Cameron strip. Stepped wings occlude the lower edge of the main tower.
export function apartment(l, r, z, t, i, balcony, curve = 0, skin = pearl, frame = milk) {
  const w = r - l,
    h = t - z;
  const a = l + w * (balcony ? 0.053 : 0.138),
    b = r - (a - l);
  const inn = balcony ? 1.533 : 0.224,
    s = z + h * (balcony ? 0.084 : 0.263),
    head = t - 0.328;
  panel(l, r, 0, z, s, skin);
  panel(l, r, 0, head, t, skin);
  panel(l, a, 0, s, head, skin);
  panel(b, r, 0, s, head, skin);
  chamber(a, b, s, head, 0, inn + 1.781, cast, i % 3 === 0 ? smoke : dark, grey, chalk);
  panel(a, b, inn, s, head, windowGlass);
  const n = balcony ? 4 : 3;
  for (let j = 0; j <= n; j++) {
    const x = a + ((b - a) * j) / n;
    mould(x - 0.025, x + 0.025, inn - 0.058, inn + 0.032, s, head, frame);
  }
  mould(a, b, inn - 0.069, inn + 0.039, s + 0.517, s + 0.567, frame);
  const x = (a + b) / 2;
  B(a + 0.034, inn + 1.436, s, b - 0.081, inn + 1.729, s + 0.238, bronzed);
  // Curtains sit against the outside jambs, leaving the room itself open.
  for (let j = 0; j < (i % 3 === 0 ? 6 : 3); j++) {
    const u = i % 2 ? a + 0.086 + j * 0.154 : b - 0.181 - j * 0.154;
    panel(u, u + 0.138, inn + 0.206 + (j % 2) * 0.043, s, head, i % 2 ? chalk : cast);
  }
  if (!balcony) {
    sill(a, b, s, pearl, 0.087);
    return;
  }
  const segments = curve ? 8 : 1;
  const p = (q, y, h) => v(l + (q * w) / segments, y - curve * Math.sin((q * Math.PI) / segments), h);
  for (let j = 0; j < segments; j++) {
    for (let [u, vv, mt] of [
      [z - 0.068, z + 0.129, pearl],
      [s + 0.03, s + 0.957, balconyGlass],
      [s + 0.937, s + 1.018, pewter],
    ]) {
      const d = u === z - 0.068 ? -0.243 : -0.156;
      quad(p(j, d, u), p(j + 1, d, u), p(j + 1, d, vv), p(j, d, vv), mt);
    }
    const depth = (q, h) => v(l + (q * w) / segments, 0.035, h);
    quad(p(j, -0.243, z + 0.129), p(j + 1, -0.243, z + 0.129), depth(j + 1, z + 0.129), depth(j, z + 0.129), cast);
    quad(depth(j, z - 0.068), depth(j + 1, z - 0.068), p(j + 1, -0.243, z - 0.068), p(j, -0.243, z - 0.068), grey);
    if (j % 2 === 0) rod(p(j, -0.166, s + 0.031), p(j, -0.166, s + 1.014), 0.028, pewter, 4);
  }
  if (!curve)
    for (let j = 1; j < 4; j++) {
      const x = l + (w * j) / 4;
      mould(x - 0.021, x + 0.021, -0.178, -0.104, s, s + 1.017, pewter);
    }
  if (i % 5 === 2) {
    B(x - 0.659, 0.28, s + 0.061, x + 0.645, 0.924, s + 0.648, redOak);
    for (let p of [x - 0.42, x - 0.13, x + 0.212, x + 0.416])
      rod(v(p, 0.572, s + 0.641), v(p, 0.609, s + 1.077), 0.164, verde, 6, 0.096);
  } else if (i % 4 === 1) stool(x - 0.39, 0.738, s, iron);
}
function apartmentBays(w, b, h, count, columns, balconies, curve, visibility) {
  const dz = (h - b) / count;
  for (let i = 0; i < columns.length - 1; i++) {
    const l = w * columns[i],
      r = w * columns[i + 1],
      visible = visibility((l + r) / 2 / w);
    for (let j = 0; j < count; j++) {
      const z = b + dz * j;
      if (z + dz - 0.245 < visible) {
        panel(l, r, 0, z, z + dz, pearl);
        continue;
      }
      apartment(l, r, z, z + dz, j + 3 * i, balconies.includes(i), curve.includes(i) ? 0.742 : 0);
    }
    mould(l - 0.029, l + 0.041, -0.083, 0.021, b, h - 0.104, pearl);
  }
}
function westPodium(w, h) {
  const cuts = [0, 0.101, 0.149, 0.207, 0.292, 0.355, 0.447, 0.527, 0.615, 0.706, 0.774, 0.839, 0.927, 1];
  const top = 12.441;
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = w * cuts[i],
      b = w * cuts[i + 1],
      x = (a + b) / 2;
    if (i === 3) {
      const l = x - 1.992,
        r = x + 1.992;
      mould(a, l, -0.094, 0.076, 0.101, 3.727, bronzed);
      mould(r, b, -0.094, 0.076, 0.101, 3.727, bronzed);
      corridor(l,r,.139,3.701,4.048,'dark');
      // The 99 Cameron recess belongs to the west podium, not the
      // neighbouring 140694 apartment ribbon.
      const back=2.798;
      for(const u of [x-1.016,x,x+1.016])B(u-.035,back,.148,u+.035,back+.088,3.699,bronzed);
      panel(x-1.016,x+1.016,back+.039,.152,3.673,glass);
      for(const z of [.224,1.108,2.369])B(x-1.016,back-.015,z,x+1.016,back+.101,z+.052,bronzed);
      for(const u of [x-.107,x+.107])B(u-.023,back-.087,.964,u+.022,back+.012,1.422,tin);
      for(const p of [l,x+1.046]){
        B(p,2.798,.144,p+.945,2.972,3.687,verde);
        B(p+.108,2.759,.972,p+.816,2.812,2.267,pewter);
        panel(p+.145,p+.773,2.748,1.247,2.074,cream);
        B(p+.162,2.512,2.358,p+.757,2.855,2.447,daylight);
      }
      B(x-.929,.988,.142,x+.938,2.69,.159,verde);
      springDoor(x - 1.093, x + 1.093, 0.843, 0.164, 3.676, tin, '99', true);
      for (let [a, b] of [
        [l, x - 1.1],
        [x + 1.1, r],
      ]) {
        panel(a, b, 0.844, 0.153, 3.687, glass);
        surround(a + 0.036, b - 0.036, 0.213, 3.634, 0.785, 0.918, pewter, 0.034);
      }
      // Residential entrance. Scalloped hood over square granite posts,
      // distinct from the 222 Spadina commercial entrance behind it.
      const west = l - 0.183,
        east = r + 0.166;
      const profile = (p, i) => {
        const angle = (Math.PI * 0.5 * i) / 8;
        return v(p, -1.224 - 0.604 * Math.sin(angle), 3.539 + 0.598 * Math.cos(angle));
      };
      B(west, -1.779, 3.146, east, 0.196, 3.227, cream);
      mould(west, east, -1.828, -1.217, 3.212, 3.541, verde);
      B(west, -1.225, 3.215, east, 0.033, 4.136, verde);
      for (let i = 0; i < 8; i++) {
        const a = profile(west, i),
          b = profile(east, i),
          c = profile(east, i + 1),
          d = profile(west, i + 1);
        quad(a, d, c, b, verde);
        for (const p of [west, east]) {
          const corner = v(p, -1.22, 3.534),
            f = profile(p, i),
            g = profile(p, i + 1);
          if (p === west) quad(corner, g, f, f, verde);
          else quad(corner, f, g, g, verde);
        }
      }
      for (let j = 1; j < 14; j++) {
        const p = west + ((east - west) * j) / 14;
        for (let i = 0; i < 8; i++) rod(profile(p, i), profile(p, i + 1), 0.009, jade, 5);
      }
      letters('99', x, -1.85, 3.516, 0.32, 0.177, milk, 1, 0.022);
      letters('CAMERON STREET', x, -1.85, 3.322, 1.874, 0.136, milk, 1, 0.022);
      for (const p of [l - 0.254, r + 0.251]) {
        B(p - 0.131, -1.453, 0.128, p + 0.137, -1.172, 3.734, bronzed);
        for (let z = 0.554; z < 3.312; z += 0.621) panel(p - 0.129, p + 0.136, -1.46, z, z + 0.009, black);
        pole(p + (p < x ? 0.942 : -0.939), -0.96, 3.119, 3.147, 0.108, daylight, 9);
      }
      lamp(x, -0.673, 3.113, 4.936, 4.324, 0xffdfc2);
    } else if (i === 4) {
      mould(a, b, -0.049, 0.139, 0.133, 3.715, bronzed);
      const signGold = paint(0xe4c991, 0.445);
      const stone = paint(0x47433e, 0.421);
      mould(a, b, -0.121, 0.069, 0.158, 3.697, stone);
      for (let p = a + 0.892; p < b - 0.12; p += 0.893) panel(p, p + 0.013, -0.124, 0.162, 3.696, black);
      for (let z = 0.167; z < 3.632; z += 0.862) panel(a, b, -0.125, z, z + 0.01, black);
      letters('文華中心', x - 0.13, -0.205, 2.542, 2.126, 0.472, signGold, 3, 0.079);
      letters('CHINATOWN CENTRE', x - 0.13, -0.203, 2.02, 3.749, 0.257, signGold, 3, 0.076);
      letters('RESIDENCE', x - 0.13, -0.205, 1.615, 2.201, 0.251, signGold, 3, 0.077);
      const pot = b - 1.239;
      B(pot - 0.987, -1.227, 0.129, pot + 0.974, -0.255, 0.653, cast);
      for (let z = 0.176; z < 0.633; z += 0.056)
        mould(pot - 0.986, pot + 0.974, -1.262, -1.22, z, z + 0.037, limestone);
      B(pot - 1.019, -1.296, 0.64, pot + 1.009, -0.19, 0.697, chalk);
      B(pot - 0.958, -1.189, 0.695, pot + 0.945, -0.248, 0.723, black);
      for (const s of [-1, 1]) {
        const p = pot + 0.422 * s;
        pole(p, -0.718, 0.717, 1.993, 0.031, bronze, 6);
        for (let j = 0; j < 6; j++) {
          const z = 1.026 + 0.16 * j;
          rod(v(p, -0.72, z), v(p + s * (j % 2 ? -0.27 : 0.304), -0.87, z + 0.177), 0.133, verde, 6, 0.082);
        }
      }
    } else if (i === 1 || i === 2 || i === 9 || i === 11) {
      const l = a + 0.339,
        r = b - 0.317;
      mould(a, l, -0.109, 0.319, 0.133, 3.719, pearl);
      mould(r, b, -0.109, 0.319, 0.142, 3.719, pearl);
      chamber(l, r, 0.145, 3.706, 0, 2.195, cast, dark, grey, slate);
      const gap = i === 11 ? 2.933 : i === 9 ? 1.41 : 0.197;
      for (let z = gap; z < 3.713; z += 0.142) mould(l + 0.076, r - 0.082, 0.634, 0.713, z, z + 0.123, zinc);
      B(l + 0.126, 0.816, 0.152, l + 0.314, 1.763, 3.684, black);
      B(r - 0.318, 0.816, 0.152, r - 0.117, 1.763, 3.684, black);
      B(l + 0.12, 0.939, 0.138, r - 0.12, 2.178, 0.611, iron);
      mould(l + 0.134, r - 0.127, 1.052, 1.429, 3.303, 3.454, daylight);
      if (i === 9 || i === 11)
        for (let u of [l - 0.124, r + 0.117]) {
          pole(u, -0.292, 0.123, 1.279, 0.114, brass, 9);
          pole(u, -0.292, 0.931, 1.055, 0.121, black, 9);
        }
    } else {
      panel(a, b, 0, 0.082, 3.711, pearl);
      if (i === 5 || i === 10 || i === 0) {
        B(x - 1.208, -0.146, 0.136, x + 1.191, 0.051, 2.519, slate);
        for (let u of [x - 1.142, x + 0.045]) {
          mould(u, u + 1.114, -0.181, -0.142, 0.172, 2.433, pewter);
          mould(u + 0.087, u + 1.028, -0.21, -0.173, 0.639, 0.685, tin);
          ventilator(u + 0.557, -0.218, 1.718, 0.845, 0.076);
        }
      } else for (let u of [a + 0.691, b - 1.179]) ventilator(u, -0.092, 2.376, 1.021, 0.13);
    }
    panel(a, b, 0, 3.711, 4.77, pearl);
    panel(a, b, 0, 6.426, top, pearl);
    const l = a + 0.474,
      r = b - 0.489;
    panel(a, l, 0, 4.77, 6.426, pearl);
    panel(r, b, 0, 4.77, 6.426, pearl);
    ribbon(l, r, 4.77, 6.426, Math.max(2, Math.round((r - l) / 1.462)));
    if (i === 3 || i === 4 || i === 5) {
      roundel(x, -0.021, 8.952, 1.045, pewter, 26);
      for (let j = -9; j <= 9; j++) {
        const dy = 0.1 * j,
          dx = Math.sqrt(0.985 - dy * dy);
        mould(x - dx, x + dx, -0.091, -0.022, 8.932 + dy, 8.976 + dy, slate);
      }
    } else {
      for (let j = 0; j < 3; j++)
        ventilator(x, -0.091, 8.364 + j * 0.614, Math.min(b - a - 0.588, 4.373), 0.145, pewter, 4);
    }
    panel(a, a + 0.034, -0.013, 3.738, top, grey);
  }
  for (let z of [3.713, 6.417, 7.424, 10.528, 12.171]) mould(0.014, w - 0.015, -0.064, 0.017, z, z + 0.048, grey);
  for (let x of [1.431, 27.641, 52.734, 71.438]) utility(x, -0.216, 0.972);
}
function cameron(id, k, w, h, exposure) {
  const short = id === 140688;
  if (short && k === 0) {
    westPodium(w, h);
    apartmentBays(
      w,
      12.441,
      h - 0.14,
      3,
      [0, 0.046, 0.113, 0.169, 0.236, 0.322, 0.384, 0.432, 0.487, 0.557, 0.646, 0.705, 0.772, 0.844, 0.907, 0.964, 1],
      [1, 4, 6, 7, 9, 12, 14],
      [6, 7, 12],
      exposure,
    );
  } else if (!short && [2, 4].includes(k)) {
    const count = k === 4 ? 10 : 9;
    const split =
      k === 4
        ? [
            0, 0.064, 0.102, 0.139, 0.21, 0.257, 0.314, 0.361, 0.393, 0.449, 0.502, 0.565, 0.626, 0.698, 0.754, 0.809,
            0.873, 0.937, 1,
          ]
        : [
            0, 0.051, 0.106, 0.147, 0.205, 0.269, 0.337, 0.401, 0.452, 0.508, 0.575, 0.644, 0.686, 0.748, 0.821, 0.874,
            0.929, 1,
          ];
    const start = k === 4 ? 0 : 3.953;
    if (start) {
      ribbon(0, 14.591, 0, start, 5,true);
      panel(14.591, w, 0, 0, start, pearl);
    }
    apartmentBays(w, start, h - 0.172, count, split, [1, 4, 7, 8, 11, 14, 16], [4, 7, 8, 14], exposure);
  } else return false;
  coping(0, w, h, pearl, pewter);
  return true;
}
export function centre(id, k, w, h, run, exposure) {
  if (id === 140688 || id === 140694) return cameron(id, k, w, h, exposure);
  if (id === 140689 || id === 140695 || id === 140696) return arcade(id, k, w, h, run);
  return false;
}
