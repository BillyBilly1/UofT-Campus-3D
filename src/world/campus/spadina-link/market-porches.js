import {baldwin119} from './baldwin-119.js';
import {oxfordPairs} from './oxford-pairs.js';
import {marketAxis} from './market-axis.js';
import {courtNumbers} from './addresses.js';
// Addresses resolved onto the road-facing City 3D wall, using Municipal
// Address Points. Blank second entries are shared or secondary doors.
import {
  B,
  v,
  tri,
  quad,
  rod,
  panel,
  rail,
  stile,
  pipe,
  ellipse,
  arc,
  line,
  wall,
  paint,
  lit,
  maple,
  fir,
  cream,
  brass,
  lead,
  stone,
  iron,
  zinc,
  ink,
  ash,
  slate,
  deep,
  enamel,
  tar,
  glass,
  shadow,
  satin,
  limestone,
  glow,
  lights,
  side,
  casing,
  under,
  shade,
  oriel,
} from './detail.js';
import { gable } from './market-houses.js';
const numbers = {
  140110: { 0: ['175', '179', ''], 20: ['173'] },
  140143: { 4: ['285', '289'] },
  140182: { 6: ['29'], 8: ['31', '33'] },
  140210: { 3: ['37A', '37'] },
  140231: { 3: ['14', '12'] },
  140238: { 3: ['10'], 5: ['8'] },
  140246: { 1: ['26C', '26B', '26A'] },
  140263: { 3: ['32'], 7: ['30'] },
  140277: { 9: ['27', '29'] },
  140298: { 1: ['28', '26'] },
  140308: { 7: ['149'] },
  140324: { 0: ['28B', '28A'] },
  140620: { 4: ['45', '41'] },
  140653: { 4: [''], 6: ['30', ''] },
  140635: { 8: ['5','7','9','11','13','15'] },
  140636: { 3: ['12','10','8','6','4','2'] },
  140880: {
    1: ['67'],
    3: ['69'],
    5: ['71'],
    51: ['53'],
    55: ['55', '57'],
    59: ['59'],
    61: ['61'],
    63: ['63', ''],
    65: ['65'],
  },
  140895: { 18: ['4', '6'], 20: ['8'], 22: ['10'], 24: ['12'], 26: ['14'], 30: ['16'], 34: ['18'], 36: ['22'] },
  140914: { 7: ['', '132'], 11: ['130'], 15: ['126'], 19: ['124'] },
  140916: { 11: ['112'], 15: ['110'], 17: ['108', '106'] },
  140919: { 22: ['130'], 24: ['128', '126'], 28: ['124'] },
  140936: { 0: ['', '29', '25'], 2: ['23', '21A', '21'] },
  140942: { 7: [''], 9: ['114', '116', '118'] },
  140945: { 6: ['118', '116'], 8: ['114'] },
  140959: { 13: ['120'], 17: ['116', ''], 23: ['114'] },
  140971: { 1: ['129', '131'], 3: ['133'] },
  140987: { 8: ['123'], 12: ['125'] },
  140992: { 13: ['113', '115'] },
  141018: { 11: ['109', '111', '111A'] },
  141094: { 1: ['117'], 5: ['119'] },
  141021: { 4: ['170', '172'] },
  141059: { 4: ['132'], 8: ['134'] },
  141062: { 1: ['130'], 15: ['128'], 17: [''] },
  141106: { 4: ['33', '31'] },
  141148: { 4: ['32'], 8: ['34'] },
  141163: { 1: ['56', ''], 3: ['54', '52'] },
  141258: { 1: ['138',''] },
  141238: { 10: ['120'], 12: ['', '122'], 16: ['124', ''] },
  141264: { 11: ['127'], 13: [''], 19: ['129', '131', ''] },
  140233: { 6: ['22'], 8: ['20'] },
  140237: { 8: ['31'], 10: ['33'] },
  140221: { 4: ['13', '15'] },
};
export function plateNumber(id, i, row, j, title) {
  const axis=marketAxis[id+'/'+i];
  if(axis)return axis.numbers[j]??'';
  if (courtNumbers[id]) return courtNumbers[id][i]?.[j] || "";
  const n = numbers[id]?.[i]?.[row.slice(0, j).replace(/[^dp]/g, '').length];
  if (n !== undefined) return n;
  const m = title.match(/^(\d+[A-Z]?)(?= )/);
  if (!m || /\b(rear|service|court)\b/.test(title)) return '';
  return m[0];
}

// Continuous verandas are built above the existing stairs and railings.
// Keep all original step and side-entry footprints identical to plan.js.
const shared = new Set([
  140153, 140175, 140182, 140210, 140221, 140231, 140233, 140237, 140238, 140277, 140298,
]);
export function hasVeranda(id) {
  return shared.has(id);
}
function deck(a, b, z, d, m, trim) {
  rail(a, -d, z - 0.117, b, 0.029, z, trim);
  rail(a - 0.036, -d - 0.043, z, b + 0.036, 0.029, z + 0.081, m);
  rail(a, -d - 0.025, z - 0.219, b, -d + 0.196, z - 0.109, m);
  for (let x = a + 0.087; x < b - 0.04; x += 0.31)
    B(x - 0.049, -d - 0.027, z - 0.28, x + 0.049, -d + 0.132, z - 0.189, trim);
}
function gallery(a, b, z, d, trim, bottom = 0.074) {
  for (const h of [z + bottom, z + 0.951]) rail(a, -d - 0.012, h, b, -d + 0.066, h + 0.044, trim);
  const n = Math.ceil((b - a) / 0.172);
  for (let i = 0; i <= n; i++) {
    const p = a + ((b - a) * i) / n;
    stile(p - 0.014, -d, z + bottom, p + 0.014, -d + 0.033, z + 0.954, trim);
  }
  for (const p of [a, b]) {
    B(p - 0.033, -d - 0.018, z, p + 0.033, -d + 0.071, z + 1.06, trim);
    rail(p - 0.021, -d, z + 0.943, p + 0.022, 0.032, z + 0.995, trim);
  }
}
function turret(x, z, r, trim) {
  const n = 8,
    peak = v(x, 0.106, z + 2.054);
  const point = (i, d, h) =>
    v(x + Math.cos(((i + 0.5) * Math.PI * 2) / n) * r * d, 0.106 + Math.sin(((i + 0.5) * Math.PI * 2) / n) * r * d, h);
  for (let i = 0; i < n; i++) {
    const p = point(i, 1, z),
      u = point(i + 1, 1, z);
    tri(p, u, peak, slate);
    rod(p, peak, 0.024, lead, 5);
    quad(p, u, point(i + 1, 1, z - 0.157), point(i, 1, z - 0.157), trim);
  }
  pipe(x, 0.106, z + 2.051, z + 2.358, 0.038, brass, 6);
  pipe(x, 0.106, z + 2.053, z + 2.151, 0.079, trim, 6);
}
function pilaster(x, base, top, trim) {
  B(x - 0.092, -0.128, base, x + 0.092, 0.061, top, trim);
  for (const h of [base, base + 0.157, top - 0.188, top - 0.098])
    B(x - 0.13, -0.173, h, x + 0.13, 0.079, h + 0.074, limestone);
}
function ironWork(x, z) {
  arc(x, -0.611, z - 0.399, 0.727, 0.402, 0.024, ink, 13);
  for (const s of [-1, 1]) {
    rod(v(x + s * 0.69, -0.622, z - 0.012), v(x + s * 0.69, -0.622, z - 0.462), 0.015, ink, 5);
    arc(x + s * 0.523, -0.607, z - 0.138, 0.098, 0.101, 0.012, iron, 9, 0.036, 5.773);
  }
}
function spandrel(x, z, r, trim, m) {
  for (const s of [-1, 1]) {
    const a = v(x + s * r, -0.197, z),
      b = v(x, -0.197, z + r * 1.15);
    rod(a, b, 0.087, trim, 5);
    rod(v(x + s * r * 0.81, -0.17, z), v(x, -0.17, z + r * 0.937), 0.037, m, 5);
  }
}
function dormer(x, z, r, t, trim, m) {
  B(x - r, -0.083, z - 0.156, x + r, 0.976, z + t, m);
  lights(x - r + 0.171, x + r - 0.171, z + 0.024, z + t - 0.132, 2, trim, -0.471, 0.382);
  casing(x - r + 0.171, x + r - 0.171, -0.49, z + 0.024, z + t - 0.132, trim, 0.066);
  B(x - r - 0.077, -0.598, z + t - 0.109, x + r + 0.077, 1.116, z + t + 0.054, slate);
  for (const p of [x - r, x + r]) side(p, -0.453, 0.014, z, z + t, m, p < x);
}
export function marketElevation(id, i, w, h, trim) {
  const z = h * 0.5 + 0.12;
  switch (id) {
    // HCD pp.164–170. Roof ridges, gables and porch extents differ even
    // between adjoining pairs. The survey separates these at the party walls.
    case 140153: return oxfordPairs(i,w,h);
    case 141262:
      if(i===7)baldwin119(w,h);
      if(i===11){
        gable(w*.501,h-.122,w*.481,2.861,5.266,-.175,wall.brown,paint.white,slate,.277,true);
        for(let k=-11;k<=11;k++){
          if(Math.abs(k)<=3)continue;
          const x=w*.501+k*.241;
          B(x-.019,-.216,h+.036,x+.021,-.167,h+2.669-Math.abs(k)*.226,paint.bronze);
        }
      }
      return;
    case 140880:
      if(i===55){
        // Shared low roof at 55/57 with a ventilated patterned frieze.
        const a=w*.25+.192,b=w-.233;
        quad(v(a,-.034,z-.023),v(a,-1.071,z-.459),v(b,-1.071,z-.459),v(b,-.034,z-.023),paint.spruce);
        B(a-.042,-1.104,z-.535,b+.038,-.986,z-.431,cream);
        for(let k=0;k<32;k++){
          const x=a+(b-a)*k/32;
          for(const sign of [-1,1])
            rod(v(x,-1.049,z-.633+sign*.093),v(x+(b-a)/32,-1.049,z-.633-sign*.093),.015,cream,5);
        }
        B(a,-1.086,z-.773,b,-1.024,z-.721,paint.spruce);
        for(const x of [w*.375-.877,w*.375+.877,w*.875-.877,w*.875+.877])
          B(x-.047,-.578,2.916,x+.048,-.471,z-.198,cream);
      }
      if(i===51||i===55||i===59||i===61||i===63){
        const balcony=i===59||i===63,wood=i===59?maple:cream;
        const g=i===59?paint.indigo:i===61?wall.warm:i===63?wall.rust:paint.spruce;
        const centre=i===55?w*.177:w*.5,half=i===55?w*.172:w*.468;
        gable(centre,h-.144,half,i===59?2.672:2.42,5.09,-.205,g,cream,slate,.241,true);
        if(balcony){
          const a=.233,b=w-.224,d=.863;
          deck(a,b,z-.127,d,wood,wood);
          gallery(a+.055,b-.057,z-.041,d-.016,wood);
          for(const x of [w*.25-.877,w*.25+.877]){
            B(x-.086,-.62,2.921,x+.088,-.434,z-.119,wood);
            rod(v(x,-.513,z-.567),v(x,-.819,z-.174),.058,wood,6);
          }
          for(const x of [a+.079,b-.078]){
            B(x-.064,-d,z-.043,x+.063,-d+.117,h-.139,wood);
            rod(v(x,-d+.057,z-.08),v(x,.01,z-.866),.05,wood,6);
          }
          B(a-.052,-d-.082,h-.246,b+.051,.034,h-.117,wood);
          quad(v(a,.056,h+.067),v(a,-d-.159,h-.096),v(b,-d-.159,h-.096),v(b,.056,h+.067),lead);
        }
      }
      return;
    case 140277:
      gable(w - 1.74, h - 0.272, 1.78, 2.462, 2.351, -0.183, wall.grey, cream, slate, 0.276, true);
      dormer(4.207, h - 0.158, 0.976, 0.965, cream, stone);
      deck(0.17, w - 0.195, z, 0.976, slate, cream);
      break;
    case 140237:
      if (i === 10) {
        gable(w - 0.951, h - 0.263, 1.347, 2.027, 1.786, -0.179, wall.grey, paint.indigo, slate, 0.221, true);
        for (let k = 0; k < 6; k++) rail(0.166, -0.632, z + k * 0.159, w - 0.122, -0.552, z + k * 0.159 + 0.151, maple);
        for (const p of [0.159, w * 0.5, w - 0.147]) stile(p - 0.044, -0.671, z, p + 0.045, -0.554, z + 1.005, fir);
      }
      deck(0.041, w - 0.037, z, 0.809, ink, paint.gray);
      break;
    case 140210:
      for (const u of [z, h - 0.135]) deck(0.089, w - 0.083, u, 0.873, fir, lead);
      for (const x of [0.147, w * 0.447, w * 0.562, w - 0.152])
        B(x - 0.068, -0.736, z, x + 0.068, -0.586, h, paint.bronze);
      gallery(0.132, w - 0.123, z + 0.071, 0.722, fir);
      for (const [a, b, m] of [
        [0.206, w * 0.439, cream],
        [w * 0.568, w - 0.23, wall.sand],
      ])
        panel(a, b, -0.768, z + 0.188, z + 0.944, m);
      break;
    // Nassau: pp.143–148
    case 140238:
    case 140231: {
      const split = id === 140238;
      deck(0.062, w - 0.059, z, 0.868, slate, split ? cream : paint.charcoal);
      if (split && i !== 3) break;
      const x = split ? w * 0.812 : w * 0.512;
      gable(
        x,
        h - 0.348,
        3.118,
        2.881,
        2.249,
        -0.73,
        split ? wall.sand : paint.bronze,
        split ? cream : paint.wine,
        slate,
        0.383,
      );
      for (const sign of [-1, 1])
        oriel(x + sign * 1.522, 0, z + 0.142, h - 0.293, 1.36, 0.737, sign < 0 && !split ? ink : cream);
      break;
    }
    case 140175:
      deck(0.066, w - 0.049, z, 0.876, wall.brown, paint.ivory);
      gable(w * 0.35, h - 0.391, 3.173, 2.415, 2.917, -0.18, wall.sand, fir, slate, 0.357);
      for (const x of [1.187, 3.578, 5.829, 8.275]) ironWork(x, z - 0.236);
      for (const p of [1.982, 5.218, 8.154]) pilaster(p, z + 0.074, h - 0.271, paint.cream);
      break;
    case 140233:
      if (i === 6) {
        gable(1.444, h - 0.153, 1.467, 2.503, 1.796, -0.218, wall.grey, paint.charcoal, slate, 0.19, true);
        deck(2.801, w - 0.014, z, 0.786, ink, cream);
      } else gable(w - 1.426, h - 0.14, 1.433, 2.374, 2.02, -0.184, wall.grey, lead, slate, 0.217, true);
      break;
    case 140298:
      deck(0.027, w - 0.044, 2.97, 0.833, paint.gray, lead);
      gallery(0.072, w - 0.091, 3.053, 0.743, iron);
      for (const x of [1.873, w - 1.828]) rail(x - 0.714, 0.227, 3.979, x + 0.724, 0.294, 4.65, paint.cream);
      break;
    case 140182:
      if (i === 8) {
        deck(0.12, w - 0.068, z, 0.947, paint.ivory, cream);
        gable(2.4, h - 0.17, 1.636, 2.483, 2.193, -0.729, wall.pale, cream, slate, 0.281);
        gable(w - 1.772, h - 0.132, 1.653, 2.567, 2.241, -0.746, paint.cream, paint.ivory, slate, 0.262);
        for (const x of [2.4, w - 1.772]) oriel(x, 0, z + 0.121, h - 0.11, 1.372, 0.704, paint.ivory);
      } else gable(w * 0.5, h - 0.174, 1.469, 2.103, 2.121, -0.203, paint.ink, cream, slate, 0.217);
      break;
    // St Andrew pp.195–196, the octagonal caps sit outside the centre gable.
    case 140221:
      for (const sign of [-1, 1]) {
        const x = w * 0.5 + w * sign * 0.359,
          m = sign === -1 ? paint.spruce : cream;
        for (const [b, t] of [
          [z - 0.757, z + 1.643],
          [z + 1.718, h - 0.064],
        ])
          oriel(x, 0, b, t, 1.41, 1.119, m);
        turret(x, h, 1.622, m);
        rail(x - 1.456, -1.237, z + 1.575, x + 1.456, 0.092, z + 1.734, wall.ox);
        arc(x, -0.184, z - 1.296, 1.305, 0.912, 0.148, wall.brown, 14);
      }
      gable(w * 0.5, h - 0.282, 2.18, 2.395, 2.227, -0.181, wall.scarlet, paint.spruce, slate, 0.378);
      rail(4.018, -0.266, h - 1.614, w - 3.978, 0.014, h - 1.504, wall.brown);
      break;
    case 140226:
      deck(0.198, w - 0.121, 3.332, 1.013, lead, paint.white);
      for (const x of [0.211, w - 0.231]) {
        pilaster(x, 0.145, 3.216, cream);
        rod(v(x, -0.113, 2.593), v(x, -0.96, 3.274), 0.044, cream, 5);
      }
      // The centre was behind the shed canopy. Hang the address from
      // the outer fascia with both vertical supports meeting the rim.
      for(const sign of [-1,1]){
        const x=w*.5+sign*1.313;
        B(x-.031,-1.042,2.937,x+.034,-.983,3.296,lead);
        B(x-.065,-1.076,2.653,x+.07,-.941,3.081,cream);
      }
      B(w*.5-1.572,-1.096,2.624,w*.5+1.573,-.982,3.052,paint.spruce);
      panel(w*.5-1.536,w*.5+1.538,-1.099,2.662,3.013,paint.ivory);
      line('14 ST ANDREW',w*.5,-1.118,2.838,2.713,.222,paint.spruce,1,.012);
      for(const sign of [-1,1]){
        const p=w*.5+sign*1.419;
        B(p-.019,-1.127,2.818,p+.019,-1.095,2.858,brass);
      }
      break;
    case 140516: {
      // p.41: 168 Baldwin has a stepped painted parapet and a wide arc sign.
      for (let n = 0; n < 4; n++) {
        const l = 0.186 + n * 0.711;
        rail(l, -0.187, h - 0.081 + n * 0.147, w - l, 0.154, h + 0.074 + n * 0.147, paint.yellow);
      }
      tri(v(2.21, -0.136, h + 0.521), v(w - 2.21, -0.136, h + 0.521), v(w * 0.5, -0.136, h + 0.838), paint.yellow);
      for (const x of [0.22, w - 0.22]) B(x - 0.146, -0.211, 0.158, x + 0.146, 0.068, h + 0.092, paint.yellow);
      rail(0.104, -0.324, z - 0.162, w - 0.097, 0.164, z + 0.034, paint.gold);
      arc(w - 1.211, -0.176, 2.553, 0.967, 0.576, 0.123, ink, 17);
      line('HOUSE OF MOSES', w - 1.208, -0.321, 2.69, 1.746, 0.129, paint.gold);
      break;
    }
    case 140110:
      if (i === 0) {
        for (const x of [2.615, 12.484])
          gable(x, h - 0.124, 1.921, 2.601, 2.444, -0.168, wall.red, cream, slate, 0.24, true);
        for (const [x, m] of [
          [8.443, paint.sky],
          [8.862, paint.violet],
          [9.281, paint.yellow],
          [9.7, paint.rose],
        ])
          stile(x, -0.155, z, x + 0.414, 0.027, h, m);
      }
      if (i === 1) deck(0.106, w - 0.122, z, 0.489, wall.brown, lead);
      break;
  }
}
