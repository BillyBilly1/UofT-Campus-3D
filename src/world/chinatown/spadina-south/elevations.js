import { dragonCondos } from './dragon-condos.js';
import { grangeCourt } from './grange-court.js';
import { square } from './square.js';
import { queenReturns } from './queen-returns.js';
import { rear } from './returns.js';
import { plateGlass } from './plate-glass.js';
import { queen } from './queen.js';
import { fashion } from './fashion.js';
import { grange } from './grange.js';
import { courtHouse } from './courts.js';
import { centre } from './centre.js';
import { garment } from './garment.js';
import { apron } from './forecourts.js';
import {
  M,
  v,
  B,
  face,
  panel,
  quad,
  roundel,
  roofPanel,
  X,
  Y,
  Z,
  rod,
  iron,
  zinc,
  tin,
  cream,
  cast,
  oak,
  slate,
  copper,
  daylight,
  windowGlass,
  balconyGlass,
} from './kit.js';
import { shops } from './retail.js';
// OID: wall color, street storey height, number above it, sash family,
// principal bay count, crown treatment. Widths on returns follow the footprint.
const register = {
  141335: [0x9a6241, 4.07, 2, 'sash', 4, 'stone'],
  140675: [0x9e6a5f, 4.5, 10, 'condo', 10, 'coping'],
  141338: [0xa74b33, 3.83, 1, 'sash', 9, 'soldier'],
  140672: [0xa26959, 4.32, 8, 'condo', 4, 'coping'],
  140835: [0x814333, 3.64, 1, 'pair', 2, 'stone'],
  140833: [0xa39174, 3.5, 0, 'shed', 2, 'zinc'],
  141134: [0x925336, 4.64, 3, 'mill', 7, 'soldier'],
  140838: [0xaea69a, 4.02, 5, 'office', 5, 'coping'],
  140700: [0xa77652, 4.11, 0, 'shed', 1, 'tile'],
  141458: [0x896143, 4.67, 2, 'mill', 4, 'stone'],
  140683: [0x88563d, 3.96, 2, 'pair', 6, 'zinc'],
  141455: [0xae4f32, 5.31, 4, 'plate', 4, 'dentil'],
  141454: [0x91402d, 4.78, 3, 'plate', 4, 'stone'],
  140695: [0xc9c5bd, 4.81, 1, 'centre', 4, 'coping'],
  140696: [0xb6b4b2, 4.87, 2, 'centre', 5, 'coping'],
  140689: [0xd1c6b8, 5.08, 2, 'centre', 3, 'coping'],
  140694: [0xe1dbcb, 4.47, 9, 'condo', 8, 'coping'],
  140688: [0xcbbeb5, 4.53, 5, 'condo', 7, 'coping'],
  140704: [0xa9aaad, 4.61, 3, 'centre', 3, 'coping'],
  141462: [0xc8b99c, 4.13, 2, 'pair', 5, 'stone'],
  141461: [0x86533d, 4.08, 2, 'sash', 10, 'dentil'],
  140869: [0xa65036, 4.84, 4, 'works', 7, 'dentil'],
  140692: [0x893f31, 3.93, 2, 'mill', 3, 'soldier'],
  140680: [0xa3654c, 4.03, 1, 'pair', 3, 'stone'],
  140698: [0x71523f, 3.96, 1, 'sash', 3, 'zinc'],
  140679: [0x8d4c35, 4.4, 3, 'works', 4, 'stone'],
  140697: [0xa86043, 4.64, 4, 'mill', 4, 'dentil'],
  140882: [0xceb995, 4.12, 4, 'office', 6, 'stone'],
  140939: [0x904a35, 3.42, 2, 'ocho', 4, 'dentil'],
  140854: [0xaa705d, 4.27, 8, 'curve', 9, 'coping'],
  140842: [0xa5664c, 3.52, 1, 'pair', 4, 'stone'],
  140848: [0xa45d49, 3.98, 2, 'sash', 4, 'coping'],
  141419: [0x9b7159, 4.61, 4, 'mill', 6, 'stone'],
  140391: [0x94523b, 3.69, 5, 'warehouse', 5, 'soldier'],
  141417: [0x99472e, 3.03, 1, 'school', 6, 'coping'],
  140793: [0xc1b39e, 4.28, 1, 'sash', 8, 'stone'],
  140791: [0x985741, 3.81, 2, 'sash', 9, 'dentil'],
  140792: [0xc3a27b, 3.88, 1, 'pair', 2, 'stone'],
  140247: [0x9c6549, 3.7, 1, 'pair', 3, 'zinc'],
  140800: [0x9c5d36, 4.37, 3, 'sash', 4, 'dentil'],
  141423: [0x7c4c39, 3.95, 1, 'sash', 6, 'stone'],
  141424: [0x9b5f41, 4.07, 2, 'sash', 16, 'soldier'],
  141433: [0xbeaa8c, 4.06, 1, 'pair', 3, 'zinc'],
  136578: [0xac8249, 3.62, 1, 'pair', 2, 'zinc'],
  136616: [0x975536, 4.11, 1, 'pair', 8, 'stone'],
  136617: [0x9c6235, 4.23, 3, 'mill', 4, 'dentil'],
  137000: [0xa05339, 3.99, 1, 'sash', 10, 'dentil'],
  137101: [0x9c8d7f, 4.82, 2, 'office', 3, 'coping'],
  137020: [0x795245, 3.97, 1, 'pair', 7, 'zinc'],
  137080: [0x9d5f3f, 4, 1, 'sash', 4, 'soldier'],
  136444: [0xc8b894, 4.84, 10, 'office', 6, 'stone'],
};
const browns = [0x9c6148, 0x945e40, 0xa66e4b, 0x865942, 0x8f5138, 0xb38b57];
const sashPaint = [0x614c3f, 0x382c27, 0x272a29, 0x363839, 0x444345, 0x2e2825];
const walls = [0x53463e, 0x554a42, 0x404344, 0x545751, 0x4b514e, 0x5c5041];
const white = new M(0xdad7ce, 0.39),
  dark = new M(0x272828, 0.28),
  grey = new M(0x898579, 0.0214);
const material = (colour, style) =>
  new M(colour, ['office', 'centre', 'condo', 'shed'].includes(style) ? 0.0214 : 0.0215);
function arc(x, z, r, h, dep, trim, skin, glass, segments) {
  // Segmental brick arch around a recessed fanlight.
  const point = (i, r, h, d) =>
    v(x + r * Math.cos((i * Math.PI) / segments), d, z + h * Math.sin((i * Math.PI) / segments));
  for (let i = 0; i < segments; i++) {
    let a = point(i, r, h, dep),
      b = point(i + 1, r, h, dep),
      c = point(i, r, h, -0.075),
      e = point(i + 1, r, h, -0.075);
    const f = point(i, r + 0.116, h + 0.128, -0.077),
      g = point(i + 1, r + 0.116, h + 0.128, -0.077);
    quad(v(x, dep, z), a, b, b, glass);
    // The curved soffit faces the opening, not the masonry.
    quad(c, e, b, a, trim);
    quad(c, f, g, e, trim);
    quad(f, v(f.x, -0.008, z + h + 0.14), v(g.x, -0.008, z + h + 0.14), g, skin);
    if (i > 0 && i % 2 === 0) quad(c, c.add(X.scale(0.018)), f.add(X.scale(0.018)), f, skin);
  }
  B(x - 0.067, -0.125, z + h - 0.026, x + 0.067, 0.066, z + h + 0.198, trim);
}
function window(l, r, z, t, style, skin, j, k, isTop, rich, id) {
  const w = r - l;
  const mill = ['mill', 'plate', 'works', 'warehouse', 'school'].includes(style);
  const arched = style === 'geologic' || style === 'ocho' || (style === 'plate' && isTop) || (style === 'sash' && isTop && id !== 141338);
  const band = ['office', 'curve', 'centre', 'condo'].includes(style);
  const solid = band ? 0.095 : mill ? 0.175 : style === 'sash' ? 0.244 : 0.192;
  const a = l + w * solid,
    b = r - w * solid,
    x = (a + b) / 2;
  const sill = z + (band ? 0.197 : mill ? 0.176 : 0.216) * (t - z);
  const head = t - (band ? 0.124 : 0.16) * (t - z),
    rise = arched ? Math.min(0.37, w * 0.122) : 0,
    top = head - rise;
  const reveal = rich ? 0.224 : 0.128;
  const trim = style === 'ocho' || style === 'works' ? white : band ? tin : style === 'plate' ? dark : iron;
  const rim = style === 'geologic' ? skin : style === 'works' || style === 'ocho' || style === 'plate' ? cream : cast;
  const shade = walls[(k + 2 * j) % walls.length];
  const inner = new M(shade, 0.3791 + ((k + j * 3) % 8) * 0.00008);
  // Continuous masonry spandrels, jamb returns, glass and a second wall.
  panel(l, r, 0, z, sill, skin);
  panel(l, a, 0, sill, head, skin);
  panel(b, r, 0, sill, head, skin);
  panel(l, r, 0, head, t, skin);
  face(v(a, 0, sill), Y.scale(reveal), Z.scale(top - sill), skin);
  face(v(b, reveal, sill), Y.scale(-reveal), Z.scale(top - sill), skin);
  roofPanel(a, b, 0, reveal, sill, rim);
  if (!arched) face(v(a, reveal, top), X.scale(b - a), Y.scale(-reveal), rim);
  else B(a - 0.018, -0.011, top - 0.033, b + 0.017, reveal + 0.026, top + 0.034, trim);
  panel(a, b, reveal, sill, top, windowGlass);
  panel(a, b, reveal + 0.64, sill, head, inner);
  // Opposing cheek normals keep the room closed when viewed from either side.
  face(v(a, reveal, sill), Y.scale(0.648), Z.scale(head - sill), slate);
  face(v(b, reveal + 0.648, sill), Y.scale(-0.648), Z.scale(head - sill), slate);
  roofPanel(a, b, reveal, reveal + 0.65, sill, oak);
  face(v(a, reveal + 0.65, head), X.scale(b - a), Y.scale(-0.65), slate);
  if ((2 * k + j) % 5 === 1) {
    const drop = (top - sill) * (k % 2 ? 0.33 : 0.63);
    panel(a + 0.024, b - 0.02, reveal + 0.106, top - drop, top, (k + j) % 3 ? grey : cream);
    panel(a + 0.024, b - 0.02, reveal + 0.093, top - drop - 0.03, top - drop + 0.01, zinc);
  } else if (rich && mill && (k + j) % 3 === 0)
    panel(x - 0.32, x + 0.32, reveal + 0.55, top - 0.205, top - 0.104, daylight);
  if (arched) arc(x, top, (b - a) / 2, rise, reveal, rim, skin, windowGlass, 8);
  if(style==='geologic'){
    // Raised brick voussoirs and a pale string above the lower sash.
    const at=(i,rr,h)=>v(x+Math.cos(i)*rr,-.091,top+Math.sin(i)*h);
    const r=(b-a)*.5;
    for(let i=0;i<12;i++){
      const p=i*Math.PI/12+.006,q=(i+1)*Math.PI/12-.006;
      quad(at(p,r+.004,rise+.012),at(p,r+.108,rise+.114),
        at(q,r+.108,rise+.114),at(q,r+.004,rise+.012),i%3?skin:new M(0x944534,.0215));
    }
    B(x-.049,-.132,head+.034,x+.049,-.069,head+.171,cream);
    B(a-.093,-.134,sill-.087,b+.091,.033,sill-.016,cream);
    B(a-.057,-.103,sill-.123,b+.059,.022,sill-.084,cast);
  }
  const bars = band ? 2 : mill ? (style === 'plate' || style === 'works' ? 3 : 2) : style === 'pair' ? 1 : 0;
  for (let u = 0; u <= bars + 1; u++) {
    const c = a + ((b - a) * u) / (bars + 1);
    panel(c - 0.028, c + 0.028, reveal - 0.027, sill, top, trim);
  }
  for (const q of [sill, top - 0.059, sill + (top - sill) * (mill ? 0.68 : 0.54)])
    panel(a, b, reveal - 0.036, q, q + 0.048, trim);
  if (mill && rich) panel(a, b, reveal - 0.04, sill + (top - sill) * 0.293, sill + (top - sill) * 0.293 + 0.028, trim);
  if (!band) {
    B(a - 0.07, -0.128, sill - 0.104, b + 0.07, reveal, sill + 0.009, rim);
    if (!arched && rich) B(a - 0.06, -0.057, top, b + 0.06, 0.044, top + 0.113, style === 'warehouse' ? skin : rim);
  }
  if (id === 140391 && (k + 2 * j) % 4 === 0) {
    B(x - 0.265, -0.327, sill + 0.04, x + 0.265, 0.203, sill + 0.399, tin);
    for (let i = 0; i < 5; i++)
      panel(x - 0.229, x + 0.229, -0.33, sill + 0.093 + i * 0.052, sill + 0.114 + i * 0.052, slate);
  }
}
function crown(w, h, skin, key, rich) {
  const rim = key === 'coping' ? tin : key === 'zinc' ? zinc : cream;
  B(0.006, -0.146, h - 0.172, w - 0.006, 0.15, h + 0.011, rim);
  B(0.007, -0.218, h - 0.016, w - 0.007, 0.189, h + 0.058, key === 'tile' ? copper : slate);
  if (key === 'stone' || key === 'dentil') B(0.011, -0.089, h - 0.331, w - 0.011, 0.109, h - 0.24, cast);
  if (key === 'dentil' && rich) {
    const n = Math.max(1, Math.floor(w / 0.328));
    for (let i = 0; i < n; i++)
      B(((i + 0.22) * w) / n, -0.122, h - 0.281, ((i + 0.68) * w) / n, 0.024, h - 0.156, cream);
  }
  if (key === 'soldier' && rich) {
    B(0.006, -0.068, h - 0.412, w - 0.006, 0.04, h - 0.341, skin);
    for (let a = 0.04; a < w - 0.02; a += 0.107) panel(a, a + 0.008, -0.026, h - 0.34, h - 0.173, grey);
  }
}
// Upper facades adapt to separately registered wings. Shop row boundaries
// control different masonry returns, instead of windows crossing a party wall.
function upper(w, base, h, floors, type, count, key, skin, id, run) {
  const changing = [141338, 141461, 141424, 140791, 136616, 137000, 140793, 140683].includes(id);
  const zones = changing ? run.map((a) => a[0] * w) : [w];
  let left = 0;
  for (let i = 0; i < zones.length; i++) {
    const right = zones[i],
      width = right - left;
    const cols = changing ? Math.max(1, Math.round(width / 2.83)) : Math.min(count, Math.max(1, Math.floor(w / 1.25)));
    const color = changing
      ? [skin, new M(0x7a4a35, 0.0215), new M(0xc3af92, 0.0214), new M(0x974532, 0.0215), new M(0x865f44, 0.0215)][
          i % 5
        ]
      : skin;
    const style = id===141424&&run[i]?.[2]==='GEOLOGIC'?'geologic':changing && i % 3 === 2 ? 'pair' : type;
    const rise = (h - base - 0.27) / floors;
    if (!floors || rise < 1) panel(left, right, 0, base, h, color);
    else {
      for (let c = 0; c < cols; c++) {
        const a = left + (c * width) / cols,
          b = left + ((c + 1) * width) / cols;
        for (let j = 0; j < floors; j++)
          window(a, b, base + j * rise, base + (j + 1) * rise, style, color, j, c, j === floors - 1, true, id);
        if (['works', 'plate', 'office', 'mill'].includes(style)) {
          const pier = style === 'office' ? cast : color;
          const dx = style === 'plate' ? 0.21 : 0.143;
          const x = a + (c === 0 ? dx : 0);
          B(x - dx, -0.187, base - 0.032, x + dx, 0.044, h - 0.166, pier);
          B(x - dx - 0.043, -0.226, base + 0.026, x + dx + 0.043, 0.057, base + 0.232, cream);
          if (style === 'plate' || style === 'works') {
            B(x - dx - 0.076, -0.235, h - 0.66, x + dx + 0.074, 0.061, h - 0.42, cream);
            B(x - dx - 0.043, -0.217, h - 0.418, x + dx + 0.043, 0.046, h - 0.26, cast);
            panel(x - 0.068, x + 0.068, -0.196, h - 1.53, h - 0.774, cream);
          }
        }
      }
      panel(left, right, 0, h - 0.27, h, color);
      if (type === 'works' || type === 'plate')
        B(left, -0.207, h - rise - 0.292, right, 0.027, h - rise - 0.192, cream);
    }
    if (changing) B(left, -0.136, base, left + 0.152, 0.036, h + 0.103, color);
    left = right;
  }
  crown(w, h, skin, key, true);
  if (type === 'plate' || type === 'works' || type === 'office') {
    B(0.008, -0.273, base - 0.093, w - 0.008, 0.107, base + 0.077, cream);
    B(0.004, -0.327, base + 0.026, w - 0.004, 0.087, base + 0.103, slate);
  }
}
export function elevation(id, k, w, h, base, run, exposure, north, east, road) {
  const rec = register[id];
  const [color, storey, floors, type, count, key] = rec ?? [
    h > 19 ? 0xb8b3aa : h < 5 ? 0x8a8275 : browns[id % browns.length],
    3.45,
    Math.max(0, Math.round(h / 3.36) - 1),
    h > 19 ? 'condo' : 'sash',
    4,
    'zinc',
  ];
  const skin = material(color, type);
  if (run) apron(w, id, k);
  if (!base && dragonCondos(id, k, w, h, run, shops)) return;
  if (!base && !run && grangeCourt(id, k, w, h)) return;
  if (!base && !run && square(id, k, w, h, exposure)) return;
  if (!base && queenReturns(id, k, w, h, run)) return;
  if (!run && !base && rear(id, k, w, h, exposure)) return;
  if (!base && fashion(id, k, w, h, run, exposure)) return;
  if (!base && queen(id, k, w, h, run, exposure)) return;
  if (!base && plateGlass(id, k, w, h, run)) return;
  if (!base && grange(id, k, w, h)) return;
  if (!base && courtHouse(id, k, w, h, exposure)) return;
  if (!base && centre(id, k, w, h, run, exposure)) return;
  if (!base && garment(id, k, w, h, run, exposure)) return;
  if (run) {
    const top = Math.min(h, storey);
    shops(w, top, run, id, skin);
    upper(w, top, h, floors, type, count, key, skin, id, run);
    return;
  }
  if (w < 1.76 || base > 0 || h < 2.87 || (exposure(0.5) >= h && exposure(0.12) >= h && exposure(0.88) >= h)) {
    panel(0, w, 0, base, h, skin);
    return;
  }
  if (id === 141455 && k === 3) {
    const n = Math.round(w / 4.12);
    for (let i = 0; i < n; i++) window((i * w) / n, ((i + 1) * w) / n, 0, storey, type, skin, 0, i, false, true, id);
    upper(w, storey, h, floors, type, n, key, skin, id, []);
    return;
  }
  const units = [140871, 140872, 141026, 141447, 141451, 140952, 141079, 141047, 140162, 140762].includes(id);
  const residential = units && road && w > 4.01;
  const block = type === 'condo' || type === 'curve' || type === 'office';
  const n = Math.max(1, Math.round(w / (residential ? 5.17 : block ? 3.87 : type === 'school' ? 4.72 : 3.17)));
  const levels = Math.max(1, floors + 1),
    pitch = w / n,
    dz = (h - 0.15) / levels;
  // A separate aperture, solid cheek and continuous physical glazing on returns.
  for (let c = 0; c < n; c++) {
    const a = pitch * c,
      b = a + pitch,
      x = (a + b) / 2;
    const paint = residential
      ? [new M(0x8c432e, 0.0215), new M(0xbb946a, 0.0215), new M(0x934937, 0.0215), new M(0x805644, 0.0215)][c % 4]
      : skin;
    const behind = exposure((c + 0.5) / n);
    for (let j = 0; j < levels; j++) {
      const z = j * dz,
        t = z + dz;
      if (!j && id === 140793 && k === 5 && !c) {
        // The north return abuts the convenience unit's sign end.
        // Its solid corner carries a louvred ventilation grille.
        B(a, 0.003, z, b, 0.139, t, paint);
        B(a + 0.337, -0.071, 0.453, b - 0.172, 0.018, 0.627, cast);
        B(a + 0.769, -0.038, 2.069, b - 0.327, 0.016, 2.831, slate);
        for (let z = 2.134; z < 2.826; z += 0.092) B(a + 0.799, -0.091, z, b - 0.364, -0.032, z + 0.034, cast);
        continue;
      }
      // Saffron Spice, 459 Queen. The east return abuts the kitchen
      // glazing. A recessed side window here put its back reveal across
      // the dining aisle. Finish the brick party wall through this bay.
      if(!j&&id===136578&&k===1&&c===n-1){
        B(a,-.006,z,b,.114,t,skin);
        B(a+.025,-.084,.152,b-.063,.023,.496,cast);
        continue;
      }
      if (!j && id === 136444 && k === 2) {
        // Granite on the southeast corner, between the garage and lobby.
        B(a, -0.014, z, b, 0.126, t, cast);
        for (let z = 0.194; z < t - 0.511; z += 0.527) B(a + 0.018, -0.066, z, b - 0.019, 0.018, z + 0.495, paint);
        B(a, -0.127, t - 0.226, b, 0.071, t - 0.034, slate);
        continue;
      }
      if (behind > t - 0.26 || dz < 2.1) {
        panel(a, b, 0, z, t, paint);
        continue;
      }
      if (residential) {
        const left = a + pitch * 0.343;
        if (!j) {
          panel(a, left, 0, z, t, paint);
          const h = Math.min(2.43, dz - 0.12);
          B(a + 0.23, -0.08, 0.156, left - 0.086, 0.02, h, new M(sashPaint[c % 6], 0.18));
          panel(a + 0.325, left - 0.179, -0.093, 1.12, h - 0.132, new M(0x55606a, 0.386));
          B(a + 0.084, -0.657, h + 0.017, left + 0.09, 0.073, h + 0.136, slate);
          B(a + 0.32, -0.202, 0.13, left - 0.17, 0.067, 0.196, cast);
        } else window(a, left, z, t, 'sash', paint, j, c, false, false, id);
        window(left, b, z, t, 'pair', paint, j, c, j === levels - 1, false, id);
      } else {
        const density = type === 'school' ? 0.082 : block ? 0.141 : 0.261;
        const left = a + pitch * density,
          right = b - pitch * density;
        const s = z + dz * (block ? 0.184 : 0.229),
          head = t - dz * 0.181;
        panel(a, b, 0, z, s, skin);
        panel(a, left, 0, s, head, skin);
        panel(right, b, 0, s, head, skin);
        panel(a, b, 0, head, t, skin);
        const tone = new M(walls[(j + c) % walls.length], 0.3792);
        // The north return of 99 Cameron has two short residential
        // bays before the setback. Avoid the old 46 cm display recess.
        const end=id===140694&&k===0&&j<2,depth=end?1.763:.55;
        panel(left, right, depth, s, head, tone);
        if(end){
          if(c===0){
            B(left+.061,.847,s,right-.284,1.545,s+.31,slate);
            B(left+.034,1.384,s+.301,right-.267,1.623,s+.792,slate);
            B(x-.245,1.155,s+.308,x+.069,1.424,s+.61,cream);
            panel(right-.278,right-.013,.371,s,head,tin);
            if(!j){
              rod(v(x+.401,1.232,s+.305),v(x+.401,1.232,s+1.103),.021,copper,6);
              rod(v(x+.401,1.232,s+.961),v(x+.401,1.232,s+1.207),.162,daylight,9,.084);
            }
          }else{
            B(left+.06,1.272,s,right-.084,1.707,s+.715,oak);
            B(left+.032,1.219,s+.708,right-.051,1.721,s+.762,cream);
            for(const [u,h,m]of [[x-.366,.31,tin],[x-.227,.375,iron],[x-.134,.27,oak],[x+.063,.389,slate]])
              B(u,1.323,s+.761,u+.088,1.609,s+.76+h,m);
            panel(left+.016,right-.009,.449,head-(j?.789:.276),head,cream);
            B(x-.38,.721,head-.094,x+.329,.902,head,daylight);
          }
        }
        panel(left, right, 0.084, s, head, windowGlass);
        face(v(left, 0, s), Y.scale(depth), Z.scale(head - s), paint);
        face(v(right, depth, s), Y.scale(-depth), Z.scale(head - s), paint);
        roofPanel(left, right, 0, depth, s, cast);
        face(v(left, depth, head), X.scale(right - left), Y.scale(-depth), slate);
        panel(x - 0.028, x + 0.028, 0.052, s, head, iron);
        panel(left, right, 0.044, head - 0.457, head - 0.415, iron);
        panel(left - 0.061, right + 0.061, -0.048, s - 0.096, s, cast);
        if (block && j > 0 && c % 3 === 1 && pitch > 2.1) {
          B(a + 0.13, -0.692, z - 0.091, b - 0.13, 0.048, z + 0.049, cast);
          panel(a + 0.17, b - 0.17, -0.684, z + 0.042, z + 0.93, balconyGlass);
          B(a + 0.14, -0.708, z + 0.914, b - 0.14, -0.65, z + 0.962, iron);
        }
      }
    }
    if (residential) {
      const gable = h + (0.96 + (c % 3) * 0.19);
      const p = v(x, -0.189, gable),
        l = v(a, -0.189, h - 0.101),
        r = v(b, -0.189, h - 0.101),
        ridge = p.add(Y.scale(4.68));
      quad(l, r, p, p, paint);
      quad(l, p, ridge, l.add(Y.scale(4.68)), slate);
      quad(p, r, r.add(Y.scale(4.68)), ridge, slate);
      for (const q of [l, r]) rod(q, p, 0.066, cream, 5);
      roundel(x, -0.201, h + 0.255, 0.152, iron, 9);
      if (c % 2 === 1) B(b - 0.62, 2.61, h, b - 0.27, 3.08, h + 1.36, skin);
    }
  }
  panel(0, w, 0, h - 0.15, h, skin);
  crown(w, h, skin, key, false);
}
