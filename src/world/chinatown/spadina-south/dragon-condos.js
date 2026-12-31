import {block} from '../../../engine/geometry/context.js';
// 10 Willison Square and 270–274 Spadina, the two dark-glass ends and
// white recessed middle of Dragon Condos. References: C5653443, C4900932,
// Strata.ca west corner. Floor spacing shares datum across the five solids.
// The podium's utility bays and lobby layout are inferred from the images.
import {
  B,
  v,
  quad,
  face,
  X,
  Y,
  Z,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  windowGlass,
  balconyGlass,
  cream,
  iron,
  zinc,
  tin,
  cast,
  daylight,
  slate,
  oak,
} from './kit.js';
import { paint, gunmetal, black, chalk, milk, brass, mould, chamber, surround, flutes, springDoor } from './joinery.js';
import { booth, bevel, bowls } from './display.js';
import { florist } from './fittings.js';
const charcoal = paint(0x353439, 0.0215),
  tile = paint(0x3c393d, 0.0215),
  blackBrick = paint(0x29282c, 0.0215),
  cherry = paint(0xbb2a23, 0.32),
  aluminium = paint(0xe6e8e9, 0.471),
  smoke = paint(0x3c4957, 0.37917),
  anodized = paint(0x272832, 0.432),
  cement = paint(0xc9cbd0, 0.0212),
  shade = paint(0x947f6b, 0.37917);
const datum = 4.32,
  rise = (28.48 - datum) / 8;
function stripe(l, r, y, z, h, red) {
  mould(l, r, y, 0.052, z, z + h, red ? aluminium : charcoal);
  if (red) {
    mould(l, r, y - 0.029, y + 0.032, z + h - 0.064, z + h + 0.038, cherry);
    for (let p = l + 1.426; p < r - 0.1; p += 1.426) panel(p - 0.011, p + 0.011, y - 0.006, z, z + h - 0.064, iron);
  } else {
    const n = Math.ceil(h / 0.101);
    for (let j = 1; j < n; j++) panel(l, r, y - 0.003, z + (h * j) / n, z + (h * j) / n + 0.008, slate);
    for (let p = l + 0.203; p < r; p += 0.294) panel(p - 0.005, p + 0.005, y - 0.002, z + 0.015, z + h - 0.012, slate);
  }
}
function glazing(a, b, y, z, t, colour, style, well = 1.05) {
  const count = Math.max(1, Math.round((b - a) / 1.389)),
    pitch = (b - a) / count;
  chamber(a, b, z, t, y, y + well, tin, colour, anodized, tin);
  panel(a, b, y + 0.136, z, t, windowGlass);
  for (let j = 0; j < count; j++) {
    const l = a + pitch * j,
      r = l + pitch;
    mould(l - 0.018, l + 0.019, y + 0.028, y + 0.154, z, t, style);
    const p = z + (t - z) * (pitch > 1.332 ? 0.46 : 0.656);
    panel(l + 0.015, r - 0.016, y + 0.094, p, p + 0.047, style);
    if (j === 1 || j === 4 || j === 9) {
      const u = t - (t - z) * (j === 4 ? 0.667 : 0.233);
      panel(l + 0.048, r - 0.056, y + well - 0.153, u, t, cement);
      mould(l + 0.044, r - 0.047, y + well - 0.188, y + well - 0.113, u - 0.027, u, aluminium);
      if (j === 1 && t - z > 1.96) surround(l + 0.107, r - 0.113, z + 0.071, p, y + 0.076, y + 0.129, iron, 0.022);
    }
  }
  mould(b - 0.018, b + 0.019, y + 0.028, y + 0.154, z, t, style);
  for (const u of [z, t - 0.062]) mould(a, b, y + 0.013, y + 0.142, u, u + 0.058, style);
}
function balcony(a, b, z, t, forward, coat, returns = true) {
  const depth = Math.min(1.19, (b - a) * 0.387),
    div = Math.ceil((b - a) / 1.529);
  const y = forward ? -depth : 0.036,
    s = forward ? 0.026 : depth;
  glazing(a, b, s, z + 0.152, t - 0.062, smoke, coat, 0.89);
  for (const p of [z, t - 0.107]) mould(a, b, y - 0.068, s + 0.141, p, p + 0.122, cement);
  if (!forward) {
    // Both jambs face into the recessed bay. This side is visible above
    // 266 Spadina on the approach from the south.
    face(v(a, y, z), Y.scale(s - y), Z.scale(t - z), slate);
    face(v(b, s, z), Y.scale(y - s), Z.scale(t - z), slate);
  }
  panel(a, b, y + 0.033, z + 0.158, z + 1.165, balconyGlass);
  for (let n = 0; n <= div; n++) {
    const x = a + (n * (b - a)) / div;
    mould(x - 0.016, x + 0.017, y + 0.01, y + 0.065, z + 0.109, z + 1.172, coat);
  }
  for (const h of [z + 0.142, z + 1.153]) mould(a, b, y, y + 0.079, h, h + 0.043, coat);
  if (returns)
    for (const p of [a, b]) {
      const inner = y + 0.043, outer = s + 0.012;
      face(v(p, p === a ? outer : inner, z + 0.185), Y.scale(p === a ? inner - outer : outer - inner), Z.scale(0.977), balconyGlass);
      B(p - 0.019, y + 0.017, z + 1.146, p + 0.019, s + 0.023, z + 1.192, coat);
    }
}
function darkEnd(w, h, start, east, turn = false) {
  const framed = w > 3.1;
  const l = framed ? 0.233 : 0,
    r = framed ? w - 0.294 : w;
  if (framed)
    for (const [a, b] of [
      [0, l],
      [r, w],
    ])
      mould(a, b, -0.044, 0.13, start, h, blackBrick);
  for (let i = 0; datum + rise * i < h - 0.07; i++) {
    const z = datum + rise * i,
      t = Math.min(h, z + rise);
    if (z < start - 0.09) continue;
    if (t - z < 1.821) {
      mould(l, r, -0.068, 0.112, z, t, charcoal);
      continue;
    }
    const line = i === 1 || i === 2 || i === 5 || i === 6,
      bottom = z + (line ? 0.411 : 0.774);
    if (turn && r - l > 5.85 && i !== 3) {
      const inset = east ? l + 2.997 : r - 2.921;
      const a = east ? inset : l,
        b = east ? r : inset;
      stripe(a, b, -0.054, z, bottom - z, line);
      glazing(a, b, 0, bottom, t, smoke, anodized);
      balcony(east ? l : inset, east ? inset : r, z, t, false, anodized, false);
    } else {
      stripe(l, r, -0.054, z, bottom - z, line);
      glazing(l, r, 0, bottom, t, i === 2 || i === 6 ? shade : smoke, anodized, 0.841);
    }
  }
  if (start > datum) panel(0, w, 0, 0, start, blackBrick);
  mould(0, w, -0.093, 0.227, h - 0.175, h + 0.027, anodized);
}
function can(a, b, offset = 0) {
  mould(a, b, -1.143, 0.031, 3.738 + offset, 3.94 + offset, cherry);
  mould(a, b, -1.076, 0.062, 3.711 + offset, 3.751 + offset, cherry);
  for (let u = a + 0.09; u < b - 0.06; u += 0.273) roofPanel(u, u + 0.011, -0.034, -1.069, 3.707 + offset, anodized);
  const n = Math.max(1, Math.round((b - a) / 2.56));
  for (let j = 0; j < n; j++) {
    const u = a + ((j + 0.5) * (b - a)) / n;
    roofPanel(u - 0.113, u + 0.114, -0.862, -0.711, 3.703 + offset, daylight);
  }
}
function lobbyBay(a, b, entry, unit, m = aluminium) {
  const x = (a + b) / 2;
  chamber(a + 0.041, b - 0.041, 0.155, 3.472, 0, 1.716, cast, shade, gunmetal, milk);
  mould(a + 0.016, b - 0.016, 0.594, 1.336, 0.163, 0.272, slate);
  if (entry) {
    const l = x - 1.066,
      r = x + 1.066;
    springDoor(l, r, 0.188, 0.158, 3.026, m, '', true);
    // Long brushed pulls and lettering on the translucent panel by the doors.
    const frost = paint(0x82b4ac, 0.37),
      center = (a + l) / 2;
    panel(a + 0.082, l - 0.027, 0.163, 0.214, 3.012, frost);
    for (let x = a + 0.143; x < l - 0.069; x += 0.156)
      for (let z = 0.294; z < 2.976; z += 0.237) roundel(x, 0.148, z, 0.009, milk, 5);
    letters(unit, center, 0.079, 1.938, 0.226, 0.151, chalk, 1, 0.016);
    letters('Willison Square', center, 0.081, 1.766, l - a - 0.216, 0.117, chalk, 1, 0.015);
    for (const q of [x - 0.179, x + 0.179]) {
      pole(q, 0.019, 0.443, 2.149, 0.021, tin, 7);
      for (const z of [0.467, 2.117]) rod(v(q, 0.016, z), v(q, 0.178, z), 0.017, tin, 6);
    }
    mould(b - 0.306, b - 0.184, -0.027, 0.109, 1.171, 1.354, black);
    roundel(b - 0.244, -0.037, 1.301, 0.018, daylight, 7);
    for (const [s, t] of [
      [a + 0.041, l],
      [r, b - 0.041],
    ])
      if (t > s + 0.05) {
        panel(s, t, 0.119, 0.161, 3.026, glass);
        mould(s - 0.021, s + 0.022, -0.009, 0.181, 0.161, 3.029, m);
      }
    panel(a, b, 0.131, 3.019, 3.446, glass);
    mould(a, b, -0.021, 0.167, 3.002, 3.082, m);
    for (let j = 0; j < 8; j++) mould(a + 0.119 + j * 0.109, a + 0.17 + j * 0.109, 1.267, 1.511, 0.221, 2.917, iron);
    B(b - 0.729, 0.859, 0.166, b - 0.143, 1.618, 1.071, anodized);
    B(b - 0.748, 0.769, 1.058, b - 0.121, 1.643, 1.113, chalk);
  } else {
    const n = Math.ceil((b - a) / 1.371);
    panel(a + 0.041, b - 0.041, 0.143, 0.171, 3.468, glass);
    for (let j = 0; j <= n; j++) {
      const p = a + 0.036 + ((b - a - 0.072) * j) / n;
      mould(p - 0.021, p + 0.021, 0.027, 0.167, 0.155, 3.472, m);
    }
    mould(a, b, 0.027, 0.161, 2.794, 2.872, m);
    if (b - a > 2.11) {
      booth(x, 1.306, 0.164, (b - a) * 0.745, slate, iron);
      for (const p of [x - 0.432, x + 0.48]) {
        pole(p, 0.842, 0.157, 0.816, 0.043, iron, 6);
        pole(p, 0.842, 0.806, 0.87, 0.349, chalk, 10);
        bowls(p, 0.849, 0.871, 1, cream);
        pole(p, 0.851, 2.386, 3.433, 0.012, iron, 5);
        bevel(p, 0.85, 2.147, 0.148, 0.236, brass);
      }
    }
  }
  mould(a - 0.011, a + 0.037, -0.019, 0.16, 0.151, 3.47, m);
  mould(b - 0.035, b + 0.012, -0.019, 0.16, 0.151, 3.47, m);
  mould(a, b, -0.043, 0.212, 0.042, 0.169, cast);
  panel(a, b, 0, 3.46, datum, blackBrick);
}
function whiteStack(w, h, start, core) {
  const left = w * 0.21,
    right = w * 0.821;
  for (let j = 0; j < 11; j++) {
    const z = datum + rise * j,
      t = Math.min(h, z + rise);
    if (t <= start + 0.001) continue;
    if (core) {
      const deep = j < 7;
      const p = j < 7 ? left : 0,
        q = j < 7 ? right : w;
      if (deep) {
        glazing(0, left, 0, z, t, smoke, tin);
        mould(right, w, -0.053, 0.119, z, t, cement);
        for (let x = right + 0.487; x < w - 0.045; x += 1.233) mould(x - 0.022, x + 0.021, -0.081, 0.021, z, t, tin);
      }
      balcony(p, q, z, t, true, aluminium);
      if (j === 6 || j === 1 || j === 3) {
        const m = p + (q - p) * (j === 6 ? 0.71 : 0.366);
        B(m - 0.389, -0.767, z + 0.139, m + 0.399, -0.318, z + 0.397, iron);
        B(m - 0.384, -0.418, z + 0.369, m + 0.395, -0.331, z + 0.987, cement);
        pole(m + 0.482, -0.581, z + 0.134, z + 0.695, 0.049, tin, 6);
        pole(m + 0.482, -0.581, z + 0.68, z + 0.756, 0.237, slate, 9);
      }
    } else {
      glazing(0, w, 0, z, t, smoke, tin);
      mould(0, w, -0.161, 0.07, z, z + 0.229, cement);
    }
  }
}
export function dragonCondos(id, k, w, h, run, shops) {
  if (id === 140672) {
    if (run) {
      shops(w, datum, run, id, anodized);
      if (k === 9) darkEnd(w, h, datum, true, true);
      else {
        for (let j = 0; j < 8; j++) {
          const z = datum + rise * j;
          glazing(0, w, 0, z, z + rise, smoke, tin, 0.904);
          for (const p of [0.266, w - 0.319]) mould(p - 0.153, p + 0.154, -0.111, 0.09, z, z + rise, aluminium);
          mould(0, w, -0.072, 0.051, z, z + 0.124, cement);
        }
      }
    } else if ([3, 4, 6, 8].includes(k)) {
      if (k === 8) {
        // This narrow return meets the Bao dining window just beyond
        // its corner post. End the window at the jamb. A deep independent
        // booth here used to project its blind back across the main room.
        panel(0, w, 0, 0.055, 0.241, anodized);
        panel(0, w, 0, 3.421, datum, blackBrick);
        for (const p of [0, w - 0.119]) mould(p, p + 0.119, -0.03, 0.127, 0.174, 3.429, aluminium);
        panel(0.114, w - 0.113, 0.085, 0.239, 3.422, glass);
        for (const p of [w * 0.318, w * 0.669]) mould(p - 0.032, p + 0.032, 0.024, 0.122, 0.231, 3.49, aluminium);
        mould(0.055, w - 0.046, 0.019, 0.134, 2.773, 2.849, aluminium);
        // The glass turns into the same restaurant. Close just the
        // short sill, head and west cheek. The adjoining room supplies
        // the full-depth floor, occupied booths and far party walls.
        B(0.007, 0.022, 0.105, 0.121, 1.782, 3.431, gunmetal);
        B(0.05, 0.044, 0.119, w - 0.162, 0.224, 0.149, cast);
        B(0.051, 0.047, 3.395, w - 0.143, 0.226, 3.429, aluminium);
        B(0.118, 0.019, 0.206, w - 0.101, 0.055, 0.252, aluminium);
        // The corner display case ends on the southern return. Its end
        // panel and tea shelves sit just inboard of the lateral pane,
        // closing the view of the adjacent utility atrium via the corner.
        B(w-.684,.169,.211,w-.192,.227,3.398,anodized);
        for(const z of [1.361,1.907,2.514,3.007])B(w-.688,.104,z,w-.169,.241,z+.032,brass);
        for(const z of [1.396,1.942,2.549])for(const p of [w-.602,w-.471,w-.288])pole(p,.137,z,z+.149,.044,z>2?milk:cherry,6);
        // Double-sided tea cabinet. The inside face is also visible
        // looking south through the end pane of the Spadina dining room.
        B(0.144, 0.631, 0.204, w - 0.378, 0.718, 3.391, gunmetal);
        B(0.159, 0.218, 0.143, w - 0.412, 0.885, 0.776, blackBrick);
        for (const z of [0.749, 1.232, 1.724, 2.223]) {
          B(0.193, 0.225, z, w - 0.414, 0.934, z + 0.054, anodized);
          if (z < 2.2)
            for (const x of [0.49, 0.886, 1.693, 2.094, 2.473]) {
              pole(x, 0.438, z + 0.054, z + 0.29, 0.094, z > 1.5 ? milk : cherry, 8);
              pole(x, 0.438, z + 0.287, z + 0.326, 0.103, brass, 8);
            }
        }
        for (const x of [0.223, 1.34, 2.983]) B(x - 0.038, 0.241, 0.247, x + 0.047, 0.825, 3.383, iron);
        for (const p of [0.667, 1.689, 2.614]) {
          pole(p, 0.288, 2.868, 3.419, 0.012, iron, 6);
          bevel(p, 0.288, 2.647, 0.127, 0.213, brass);
        }
        mould(0.081, w - 0.09, -0.069, 0.151, 0.186, 0.264, gunmetal);
      } else lobbyBay(0, w, false, '', aluminium);
      darkEnd(w, h, datum, false, k === 6);
      can(-0.026, w + 0.026);
      if (k === 8) {
        letters('狗不理', w * 0.316, -0.075, 3.591, 1.277, 0.199, chalk, 2, 0.037);
        letters('BAO', w * 0.724, -0.084, 3.585, 0.922, 0.192, cherry, 1, 0.026);
      }
    } else {
      panel(0, w, 0, 0.024, h, blackBrick);
      if ([5, 7].includes(k)) can(-1.143, w + 1.142);
    }
    return true;
  }
  if (id === 140674) {
    if (k === 0) {
      B(.003,-2.411,.059,w-.002,-.008,.144,cement);
      for(let i=1;i<13;i++){
        const x=w*i/13;
        roofPanel(x-.009,x+.009,-2.402,-.019,.148,slate);
      }
      frostedLobby(0,3.961,4);
      lobbyBay(3.961, 7.719, false, '');
      lobbyBay(7.719, 13.511, true, '10');
      lobbyBay(13.511, w, false, '');
      can(-0.027, w + 0.029);
      panel(0, w, 0, datum, h, cement);
    } else panel(0, w, 0, 0.034, h, cement);
    return true;
  }
  if (id === 140675) {
    panel(0, w, 0, 0.018, datum, blackBrick);
    if (k === 10) whiteStack(w, h, datum, true);
    else if (k === 0 || k === 1 || k === 2 || k === 7) whiteStack(w, h, datum, false);
    else panel(0, w, 0, datum, h, slate);
    return true;
  }
  return false;
}
export function dragonWest(id, k, w, h) {
  if (id === 140678 && (k === 2 || k === 3)) {
    if (k === 2) {
      lobbyBay(0, w * 0.535, false, '');
      const p=w*.2675;
      if(p>1.24){
        B(.304,1.614,1.263,p+.172,1.724,2.347,anodized);
        for(const z of [1.301,1.758,2.219])B(.308,1.258,z,p+.191,1.665,z+.052,chalk);
        B(.383,1.31,2.193,p+.148,1.399,2.224,daylight);
        for(const [i,m] of [brass,tin,slate,cherry].entries()){
          const u=.48+i*.214;
          pole(u,1.46,1.351,1.592-(i%3)*.04,.071,m,8);
          pole(u,1.46,1.589-(i%3)*.04,1.681-(i%3)*.04,.034,black,7);
        }
        for(const u of [p-.55,p-.242])for(let i=0;i<3;i++)
          pole(u,1.459,1.804+i*.041,1.851+i*.041,.123-i*.006,cream,10);
        B(p+.417,1.609,1.446,p*2-.375,1.726,2.382,brass);
        panel(p+.481,p*2-.428,1.604,1.516,2.321,slate);
        roundel(p*1.5,1.593,1.913,.254,chalk,15);
      }
      // The parking opening is on the south elevation, not the alley.
      frostedLobby(w*.535,w-1.55,3,true);
      // A solid corner pier separates the return windows from the
      // perpendicular garage. Neither room crosses the other.
      mould(w-1.55,w,-.019,.127,.06,datum,blackBrick);
      for(const z of [.191,1.146,2.148,3.517])mould(w-1.551,w-.023,-.071,.026,z,z+.052,iron);
    } else {
      // The sole numbered lobby is farther east on the low 140674
      // frontage. Do not repeat the number over this parking entrance.
      sharedParking(w*.509);
      frostedLobby(w*.509,w,5);
      can(w*.509+.032,w+.021);
    }
    darkEnd(w, h, datum, false, false);
  } else if (id === 140677 && (k === 0 || k === 1)) {
    panel(0, w, 0, 0.019, 19.525, blackBrick);
    for (let j = 5; j < 9; j++) {
      const z = datum + j * rise;
      balcony(0, w, z, Math.min(h, z + rise), true, aluminium);
    }
  } else return false;
  return true;
}

// Looking north from Willison Square. The depth is limited by the
// setback of the 140677 core. Neither bay is an accessible interior.
function sharedParking(w){
  const red=paint(0xb12d28,.274),floor=paint(0x766e68,.0213);
  const a=.333,b=w-.351,h=3.253;
  for(const [p,q]of [[0,a],[b,w]]){
    B(p,-.093,.051,q,.164,datum,blackBrick);
    B(p+.024,-.137,.124,q-.02,.016,h+.017,anodized);
    for(let z=.208;z<h-.048;z+=.161)panel(p+.034,q-.027,-.141,z,z+.016,iron);
  }
  B(a,-.078,h,b,.067,datum,anodized);
  chamber(a,b,.143,h,0,1.438,floor,slate,cement,anodized);
  for(let i=0;i<16;i++){
    const z=.169+i*.185;
    B(a+.08,1.371,z,b-.069,1.429,z+.174,i>10&&i<13?smoke:zinc);
    if(i>10&&i<13)for(let p=a+.371;p<b-.168;p+=.279)
      B(p-.018,1.324,z,p+.019,1.386,z+.178,iron);
  }
  for(const p of [a+.082,b-.078])B(p-.057,1.241,.145,p+.068,1.392,h,iron);
  B(a+.029,1.186,h-.184,b-.02,1.394,h,tin);
  for(const [k,u]of [a+.296,b-.309].entries()){
    const d=k?.841:.639;
    const x=-73.77+u-.005618*d,y=-77.67+.005618*u+d;
    block(x-.21,y-.225,x+.216,y+.213);
    B(u-.199,d-.206,.14,u+.208,d+.204,h,chalk);
    B(u-.221,d-.229,.143,u+.226,d+.233,.306,cement);
    for(const z of [.429,.547,.665])B(u-.205,d-.213,z,u+.212,d+.208,z+.041,red);
    B(u-.182,d-.222,1.236,u+.186,d-.183,1.835,pearlWhite);
    letters('CAR',u,d-.228,1.66,.264,.113,black,1,.007);
    letters('SHARE',u,d-.228,1.492,.318,.073,black,1,.006);
    B(u-.162,d-.238,1.324,u+.162,d-.218,1.393,red);
    roofPanel(u-.062,u+.062,.018,d-.212,.146,cream);
  }
  for(const p of [a+.991,b-.991]){
    B(p-.37,.666,3.094,p+.381,.879,3.221,iron);
    B(p-.318,.673,3.08,p+.318,.868,3.099,daylight);
  }
  // Red cassette cladding wraps the boxed soffit with recessed joints.
  B(.002,-.825,h-.009,w-.021,.187,4.129,anodized);
  for(let j=0;j<8;j++){
    const l=.017+j*(w-.049)/8,r=l+(w-.049)/8-.011;
    B(l,-.843,3.272,r,-.764,4.096,red);
    B(l,-.817,3.23,r,.004,3.257,red);
  }
  for(const p of [.004,w-.039])B(p,-.833,3.254,p+.028,.061,4.121,red);
  B(.006,-.861,4.106,w-.018,.078,4.167,zinc);
}
const pearlWhite=paint(0xeeeae1,.206);
function frostedLobby(l,r,count,returnWall=false){
  const left=l+.062,right=r-.063,step=(right-left)/count;
  // A shallow return keeps the alley glazing clear of the car park
  // behind the west corner. Furniture stays behind the fritted band.
  const depth=returnWall?.864:1.436;
  chamber(left,right,.172,3.494,0,depth,cast,cement,anodized,iron);
  for(let i=0;i<count;i++){
    const a=left+i*step,b=a+step;
    panel(a,b,.137,.184,3.482,windowGlass);
    panel(a+.021,b-.021,.178,.229,2.342,paint(0xc0ccc8,.37917));
    for(let j=0;j<22;j++){
      const z=.244+j*.093;
      panel(a+.027,b-.027,.143,z,z+(j<15?.048:.028),milk);
    }
    B(a-.034,.023,.173,a+.035,.185,3.495,aluminium);
    if(i===count-1)B(b-.029,.033,.167,b+.037,.19,3.495,aluminium);
    B(a+.084,depth-.368,.178,b-.086,depth-.029,1.391,i===0||i===3?oak:slate);
    for(const z of [.439,.846,1.213])B(a+.111,depth-.375,z,b-.119,depth-.362,z+.027,tin);
    if(i===1||i===3)B(a+.063,depth-.461,3.287,b-.061,depth-.337,3.359,daylight);
  }
  for(const z of [.179,2.351,3.435])B(l,.024,z,r,.166,z+.064,aluminium);
  for(const p of [l,r-.061])B(p,-.043,.073,p+.061,.137,3.511,anodized);
  mould(l,r,-.032,.133,.053,.172,cast);
  stripe(l,r,-.034,3.487,datum-3.487,false);
}
