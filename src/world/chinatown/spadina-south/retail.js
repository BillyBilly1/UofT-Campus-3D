import {centreSteps} from "./centre-steps.js";
import {queenCounter,queenCard} from './queen-counter.js';
import { merchant } from './merchants.js';
import { bespokeSign } from './exchange.js';
import {
  M,
  B,
  quad,
  pole,
  rod,
  v,
  panel,
  roundel,
  letters,
  section,
  lamp,
  iron,
  zinc,
  tin,
  cream,
  cast,
  slate,
  bronze,
  glass,
  red,
  daylight,
} from './kit.js';
import { furnish, marketStand } from './interiors.js';
const steel = new M(0x566267, 0.421),
  amber = new M(0xffbd36, 1.41),
  peacock = new M(0x006955, 0.16),
  white = new M(0xf7f2e7, 0.26),
  maroon = new M(0x923231, 0.24);
const facePaint = (c) => new M(c, 0.21);
const typefaces = {
  265: 4,
  269: 3,
  248: 4,
  235: 3,
  229: 3,
  251: 0,
  273: 3,
  160: 0,
  441: 5,
  438: 5,
  241: 5,
  206: 0,
  214: 4,
  195: 0,
  252: 4,
  186: 3,
  392: 0,
};

function shade(l, r, z, c, striped) {
  const n = striped ? Math.ceil((r - l) / 0.19) : Math.max(1, Math.ceil((r - l) / 2));
  for (let i = 0; i < n; i++) {
    const a = l + (i * (r - l)) / n,
      b = l + ((i + 1) * (r - l)) / n;
    const fabric = striped && i % 2 ? cream : facePaint(c);
    quad(v(a, -1.39, z - 0.32), v(b, -1.39, z - 0.32), v(b, -0.12, z), v(a, -0.12, z), fabric);
    panel(a, b, -1.39, z - 0.472, z - 0.318, fabric);
    if (striped) roundel((a + b) / 2, -1.394, z - 0.459, 0.066, fabric, 8, (b - a) / 2);
  }
  for (const p of [l + 0.09, r - 0.09]) {
    rod(v(p, -0.06, z - 0.65), v(p, -1.38, z - 0.34), 0.019, iron, 5);
    rod(v(p, -0.12, z), v(p, -1.38, z - 0.34), 0.024, tin, 5);
  }
  B(l, -1.382, z - 0.361, r, -1.329, z - 0.316, iron);
}
function blade(x, t, text, bg, fg) {
  B(x - 0.066, -1.08, t - 0.915, x + 0.066, -0.224, t, bg);
  for (const z of [t - 0.15, t - 0.8]) B(x - 0.03, -0.34, z, x + 0.03, 0.037, z + 0.045, zinc);
  for (const side of [-1, 1]) {
    section(v(x + side * 0.067, side > 0 ? -1.08 : -0.224), v(x + side * 0.067, side > 0 ? -0.224 : -1.08), (w) => {
      panel(0.019, w - 0.019, -0.001, t - 0.887, t - 0.024, fg);
      panel(0.035, w - 0.035, -0.003, t - 0.871, t - 0.041, bg);
      letters(text, w / 2, -0.016, t - 0.46, 0.7, 0.47, fg, 0);
    });
  }
}
function burgerArch(x, y, z, s) {
  // Two hoops in yellow channel stock carried on a red square.
  for (const sign of [-1, 1]) {
    const arc = (a, t) => v(x + sign * s * 0.207 + Math.cos(a) * s * t, y, z - s * 0.29 + Math.sin(a) * s * 0.64);
    for (let i = 0; i < 14; i++) {
      const a = (Math.PI * i) / 14,
        b = a + Math.PI / 14;
      quad(arc(a, 0.248), arc(b, 0.248), arc(b, 0.167), arc(a, 0.167), amber);
    }
  }
}

function fascia(l, r, z, t, bay, id) {
  if (bespokeSign(l, r, z, t, bay)) return;
  const [, num, name, sub, c, ink, kind, , cloth] = bay;
  const w = r - l,
    h = t - z,
    x = l + w / 2;
  const paint = facePaint(c),
    lettersPaint = new M(ink, -1.412),
    weight = typefaces[num] ?? (kind === 'lobby' ? 3 : 1);
  const bladeText = {
    265: '永',
    269: '福',
    271: '足',
    261: '先',
    252: 'SAIGON',
    254: 'PHO',
    247: 'TD',
    223: '223',
    215: '215',
    370: '370',
    195: 'OCHO',
    222: '222',
  };
  const strip = kind === 'produce' || kind === 'mall' || kind === 'bank';
  const p = kind === 'lobby' ? -0.1 : strip ? -0.33 : -0.25;
  B(l, p + 0.026, z, r, 0.151, t, kind === 'lobby' ? steel : slate);
  B(l + 0.046, p, z + 0.041, r - 0.046, p + 0.031, t - 0.042, paint);
  for (const a of [z + 0.037, t - 0.037]) B(l, p - 0.021, a - 0.017, r, p + 0.05, a + 0.017, zinc);
  const cn = /\p{Script=Han}/u.test(sub),
    stamp = cn || kind === 'shirts' || kind === 'burger' || name === 'SONIC BOOM';
  if (kind === 'burger') {
    B(l + 0.15, p - 0.025, z + 0.063, l + h - 0.019, p + 0.002, t - 0.068, maroon);
    burgerArch(l + 0.5 * h, p - 0.038, z + h / 2, h * 0.77);
    letters(name, x + h * 0.47, p - 0.043, z + 0.49 * h, w - h - 0.27, h * 0.58, lettersPaint, 0, 0.034);
  } else if (name === 'TD Canada Trust') {
    B(l + 0.11, p - 0.044, z + 0.042, l + h + 0.04, p + 0.03, t - 0.042, peacock);
    letters('TD', l + 0.49 * h, p - 0.06, z + 0.55 * h, h * 0.73, h * 0.53, white, 0, 0.02);
    letters('Canada Trust', l + 0.34 * w, p - 0.042, z + 0.53 * h, 0.43 * w, h * 0.5, iron, 1, 0.026);
    letters(sub, l + 0.754 * w, p - 0.041, z + 0.51 * h, 0.398 * w, h * 0.36, iron);
    B(l + 0.09, p - 0.049, z + 0.072, r - 0.09, p - 0.004, z + 0.151, peacock);
  } else if (kind === 'produce' || (num === '260' && sub === '萬寧藥房')) {
    letters(sub, l + 0.247 * w, p - 0.045, z + h * 0.52, 0.427 * w, h * 0.704, lettersPaint, 0, 0.034);
    letters(name, l + 0.721 * w, p - 0.041, z + h * 0.53, 0.476 * w, h * 0.47, lettersPaint, 0, 0.036);
  } else if (name === 'SONIC BOOM') {
    roundel(l + w * 0.107, p - 0.014, z + h * 0.51, 0.397 * h, iron);
    roundel(l + w * 0.107, p - 0.019, z + h * 0.51, 0.168 * h, amber, 12);
    letters(name, x + w * 0.049, p - 0.056, z + 0.58 * h, w * 0.65, h * 0.54, lettersPaint, 0, 0.045);
    for (let q = 0; q < 19; q++) roundel(x + w * (q - 9) * 0.037, p - 0.056, z + 0.149 * h, 0.027, daylight, 5);
  } else if (kind === 'lobby' && name.length <= 3) {
    letters(name, x, p - 0.036, z + h * 0.5, w * 0.6, h * 0.6, lettersPaint, 3, 0.028);
  } else {
    if (cn) letters(sub, x, p - 0.038, z + h * 0.661, w * 0.868, h * 0.468, lettersPaint, 0, 0.032);
    letters(
      name,
      x,
      p - 0.035,
      z + h * (cn ? 0.235 : sub ? 0.636 : 0.51),
      w * 0.88,
      h * (cn ? 0.215 : sub ? 0.396 : 0.54),
      lettersPaint,
      weight,
      stamp ? 0.029 : 0.017,
    );
    if (sub && !cn) letters(sub, x, p - 0.033, z + h * 0.248, w * 0.813, h * 0.256, lettersPaint, 1);
  }
  if (cloth) shade(l + 0.04, r - 0.044, z - 0.018, cloth, [265, 267, 262, 227].includes(+num));
  if (
    bladeText[num] &&
    name !== 'MEEPLEMART' &&
    name !== 'DARK HORSE' &&
    name !== '215 SPADINA' &&
    kind !== 'mall' &&
    w > 3.2
  )
    blade(r - 0.176, t + 0.28, bladeText[num], num === '247' ? peacock : paint, num === '247' ? white : lettersPaint);
  if (name === 'HORSESHOE') {
    B(l + 0.12, -1.22, z - 0.147, r - 0.12, -0.123, z, iron);
    for (let k = 0; k < 25; k++) roundel(l + (w * (k + 0.9)) / 26, -1.23, z - 0.075, 0.039, daylight, 6);
  }
  if (kind === 'bank' || kind === 'mall' || kind === 'produce' || kind === 'record' || kind === 'burger')
    lamp(x, -0.62, z - 0.124, 4.4, 3.36, kind === 'bank' ? 0xe2ffee : 0xffdfad, 2);
}

// 346 Queen W. Geologic's own listing identifies crystal specimens and
// fossils. Material samples and display-case positions are inferred.
function mineral(x,y,z,h,r,col){
  const p=v(x,y,z),q=v(x+r*.23,y,z+h*.69),u=v(x+r*.076,y+r*.123,z+h);
  rod(p,q,r,col,5,r*.87);
  rod(q,u,r*.871,col,5,.006);
}
// The right-hand grille is a pair of thin crossed steel ribbons behind
// the glass, clipped to the two channels. The entry leaves remain clear.
function crystalGrille(l,r,b,t){
  const y=.297,dy=.016;
  for(const x of [l,r])B(x-.025,.242,b,x+.025,.35,t,white);
  for(const h of [b,t])B(l,.263,h-.023,r,.351,h+.019,white);
  for(const sign of [-1,1]){
    const u=sign===1?l:r,d=y+dy*sign,m=.667;
    for(let z=b-(r-l)/m+.259;z<t;z+=.516){
      const h=Math.max(z,b),k=Math.min(z+(r-l)/m,t);
      if(k-h<.008)continue;
      const a=u+(h-z)*m*sign,c=u+(k-z)*m*sign;
      quad(v(a-.008,d,h),v(a+.008,d,h),v(c+.008,d,k),v(c-.008,d,k),white);
    }
  }
}
function cabinet(a,b,t,first){
  const x=(a+b)/2,w=b-a,amethyst=facePaint(0x644d84),opal=facePaint(0x4c928e);
  B(a+.094,.67,.151,b-.098,1.444,.774,steel);
  B(a+.052,.628,.749,b-.059,1.478,.818,cream);
  const backing=first ? facePaint(0xb1a99b) : facePaint(0x2b527b);
  B(a+.107,2.717,.152,b-.12,3.463,t-.024,backing);
  for(const u of [a+.153,b-.161])B(u-.019,2.638,.159,u+.023,2.734,t-.041,bronze);
  if(!first)crystalGrille(a+.068,b-.062,.363,t-.055);
  for(const z of [1.236,1.89,2.347]){
    B(a+.124,2.374,z,b-.129,2.722,z+.044,bronze);
    B(a+.173,2.429,z-.049,b-.183,2.534,z,daylight);
  }
  // Low specimen cradles, mixed cut stones and two larger geological
  // sections. The stone types and shelf assignments are interpretive.
  for(const [row,z] of [1.28,1.934,2.391].entries()){
    const span=w-.412,n=Math.floor(span/(row===0?.454:row===1?.374:.324));
    const limit=[1.823,2.281,t-.078][row]-z;
    if(limit<.11)continue;
    for(let i=0;i<n;i++){
      const p=a+.206+(i+.5)*span/n,code=(i+row*3+(first?0:2))%6;
      const material=[amethyst,opal,peacock,maroon,cream,steel][code];
      const h=(limit-.035)*[.51,.81,.63,.88,.57,.72][code];
      const dx=span/n*.408;
      B(p-dx,2.399,z,p+dx,2.691,z+.029,code===1?bronze:slate);
      if((code===1||code===4)&&row!==2){
        const r=Math.min(.145,dx*.88,limit*.394),center=z+r+.068;
        for(const sign of [-1,1])pole(p+sign*r*.53,2.572,z+.029,center,.011,bronze,5);
        rod(v(p,2.588,center),v(p,2.518,center),r,material,13);
        roundel(p,2.513,center,r*.85,cream,12);
        roundel(p+.009,2.51,center+.008,r*.612,code===1?amethyst:opal,10);
        roundel(p,2.508,center-.01,r*.346,iron,8);
      }else{
        mineral(p-.036,2.571,z+.029,h,Math.min(.097,dx*.59),material);
        if(code!==5)mineral(p+.068,2.476,z+.029,h*.493,.05,code===2?opal:cream);
      }
      panel(p-.047,p+.047,2.393,z+.002,z+.037,white);
    }
  }
  if(first){
    for(const [u,h,c] of [[.16,.748,opal],[.33,1.223,amethyst],[.57,.544,cream],[.721,.983,peacock],[.871,.389,bronze]]){
      const p=a+u*w;
      mineral(p,1.069,.818,h,.106+u*.047,c);
      mineral(p-.138,.95,.818,h*(.62-u*.32),.067,c);
      if(h>.67){
        for(const [dx,dy,ratio] of [[.137,-.051,.62],[-.065,.128,.76],[.021,-.168,.42]]){
          const low=v(p+dx*.64,1.069+dy*.64,.818),
            shoulder=v(p+dx,1.069+dy,.818+h*ratio*.713),
            tip=v(p+dx*1.319,1.069+dy*1.13,.818+h*ratio);
          rod(low,shoulder,.074,c,5,.062);
          rod(shoulder,tip,.062,c,5,.004);
        }
      }
      panel(p-.077,p+.086,.65,.819,.926,white);
    }

  }else{
    pole(x,1.053,.817,1.097,.048,bronze,6);
    roundel(x,1.09,1.456,.414,bronze,14);
    roundel(x,1.08,1.456,.371,cream,15);
    for(let j=0;j<14;j++){
      const q=j*.517,r=.321-j*.017;
      roundel(x+Math.cos(q)*r,1.063,1.456+Math.sin(q)*r,.061,steel,6);
    }
    B(a+.058,2.069,.153,b-.052,2.412,1.071,steel);
    B(a+.019,1.987,1.052,b-.025,2.436,1.133,cream);
  }
}
function counter(a, b, d, t, bay, frame, first) {
  if (b - a < 0.2) return;
  const kind = bay[6],
    n = Math.max(1, Math.round((b - a) / (kind === 'mall' ? 1.98 : 1.57)));
  B(a, -0.043, 0.082, b, d + 0.36, 0.304, kind === 'bank' ? tin : cast);
  B(a, -0.046, 0.294, b, d + 0.093, 0.347, frame);
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * i) / n,
      r = a + ((b - a) * (i + 1)) / n;
    panel(x, r, d, 0.34, t, glass);
    if (i) B(x - 0.027, d - 0.068, 0.337, x + 0.027, d + 0.055, t, frame);
    if (i === 0 && kind === 'beauty') {
      panel(x + 0.154, r - 0.152, d - 0.021, 0.43, 1.31, cream);
      for (let j = 0; j < 3; j++) panel(x + 0.192, r - 0.192, d - 0.026, 0.574 + j * 0.216, 0.62 + j * 0.216, bronze);
    }
  }
  B(a, d - 0.041, t - 0.298, b, d + 0.08, t - 0.245, frame);
  if (kind === 'chemist' && bay[1] === '227') {
    for (let x = a + 0.1; x < b - 0.046; x += 0.154) panel(x, x + 0.012, d - 0.079, 0.356, t, iron);
  }
  if(bay[2]==='GEOLOGIC')return cabinet(a,b,t,first);
  if(!queenCounter(bay[2],a,b,t,first)) furnish(a,b,bay);
}
function entry(a, b, t, bay, frame, d) {
  const dual = b - a > 1.8;
  const center = (b + a) / 2,
    deep = bay[2] === 'DeSerres',
    depth = d + (dual ? 0.27 : 0.15) + (deep ? .44 : 0);
  for (let x of [a, b]) {
    B(x - 0.05, d - 0.078, 0.143, x + 0.05, depth + 0.076, t, frame);
    B(x - 0.047, -0.053, 0.16, x + 0.047, d + 0.022, 0.352, frame);
  }
  panel(a, b, depth, 0.183, t, glass);
  for (let z of [0.167, 0.32, 1.03, 2.3, t - 0.063]) B(a, depth - 0.051, z, b, depth + 0.053, z + 0.047, frame);
  B(a, -0.051, 0.14, b, depth + 0.164, 0.17, tin);
  if (dual) B(center - 0.034, depth - 0.05, 0.16, center + 0.034, depth + 0.056, 2.34, frame);
  for (const x of dual ? [center - 0.161, center + 0.161] : [a + 0.162]) {
    pole(x, depth - 0.142, 0.871, 1.473, 0.023, tin, 7);
    for (let z of [0.91, 1.426]) rod(v(x, depth - 0.143, z), v(x, depth, z), 0.019, tin, 5);
  }
  panel(center - 0.215, center + 0.215, depth - 0.033, 2.36, 2.572, slate);
  letters(bay[1], center, depth - 0.047, 2.456, 0.371, 0.159, white);
  B(center - 0.27, deep ? depth+.165 : .62, 0.179, center + 0.27, deep ? depth+.737 : 1.2, 0.197, iron);
  if (queenCard(bay[2],a,b)) return;
  if (['noodles', 'eat', 'bakery', 'tea'].includes(bay[6])) {
    const x = b + 0.21;
    B(x - 0.186, 0.004, 1.02, x + 0.187, 0.137, 1.65, iron);
    panel(x - 0.168, x + 0.168, -0.005, 1.037, 1.635, cream);
    for (let j = 0; j < 5; j++)
      panel(x - 0.122, x + 0.11 - 0.03 * (j % 3), -0.012, 1.121 + j * 0.083, 1.135 + j * 0.083, slate);
    panel(x - 0.115, x + 0.115, -0.012, 1.536, 1.596, red);
  }
}
export function shops(w, top, run, id, wall) {
  let l = 0;
  for (const bay of run) {
    const r = bay[0] * w,
      width = r - l,
      kind = bay[6],
      pos = bay[7],
      side = kind === 'mall' ? 0.28 : width < 4 ? 0.095 : 0.17;
    const z = Math.max(
      2.62,
      top - (kind === 'lobby' ? 0.7 : kind === 'produce' ? 1.41 : kind === 'mall' ? 1.19 : bay[3] ? 1.036 : 0.901),
    );
    if (id===140696 && bay[2]==='CHINATOWN CENTRE') {
      centreSteps(l,r,top);
      l=r;
      continue;
    }
    const dw = Math.min(width - 0.65, ['GEOLOGIC','130','FAMOUS CANADA'].includes(bay[2]) ? 1.862 : width > 8 ? 2.11 : 1.087),
      mid = l + Math.max(side + dw / 2 + 0.12, Math.min(width - side - dw / 2 - 0.12, pos * width));
    const a = mid - dw / 2,
      b = mid + dw / 2;
    const d = kind === 'mall' ? 0.43 : kind === 'office' ? 0.34 : 0.18;
    const inner = kind === 'mall' ? 4.3 : 3.55;
    const frame = bay[2] === 'GEOLOGIC' ? facePaint(0x95613d) : ['lobby', 'coffee', 'eat', 'burger', 'pub', 'record', 'shirts'].includes(kind)
      ? iron
      : kind === 'bank'
        ? zinc
        : bronze;
    const trim = kind === 'lobby' ? cast : kind === 'eat' ? wall : kind === 'produce' ? red : frame;
    // Full-depth partitions belong between units. At either end the
    // surveyed return already has masonry and recessed glazing of its own.
    // Keep trim at the reveal and pull floor/ceiling ends behind the corner.
    const x0 = l === 0 ? l + side : l;
    const x1 = r === w ? r - side : r;
    B(l, -0.043, 0, l + side, l === 0 ? d + 0.12 : inner, top, trim);
    B(r - side, -0.043, 0, r, r === w ? d + 0.12 : inner, top, trim);
    // 431–437 are a stepped row. The west party wall turns north by
    // 0.84 m before 439, so a façade return cannot close the room here.
    // The 439 and 163A tenancies are called separately on the two legs
    // of the Tim Hortons corner. Both *ends* of each are internal party
    // walls. Extend the full pier to the back wall, including the bulkhead.
    // The McDonald's return units and the 152 lobby also arrive as
    // independent calls. At 272 the south reveal meets the recessed
    // lobby. Keep the partition within the pier rather than widening it.
    const detached =
      id === 136578 || id === 140793 || id === 136444 || id === 140672 || (id === 137000 && (bay[1] === '439' || bay[1] === '163A'));
    if (id === 137000 || detached) {
      if (bay[1] === '437' || detached) B(x1, d + 0.106, 0.079, r - 0.012, inner + 0.026, top, steel);
      // 272 has one dining room shared with the glass return on wall 8.
      if (bay[1] === '431' || (detached && !(id === 140672 && bay[1] === '272')))
        B(l + 0.008, d + 0.11, 0.08, x0, inner + 0.024, top, wall);
      // Bridge the fascia soffit to the shop ceiling over the glazing.
      B(x0, -0.039, z - 0.018, x1, 0.136, z + 0.061, trim);
    }
    B(x0, 0.015, 0.072, x1, inner, 0.148, kind === 'lobby' ? cream : slate);
    const soffit=bay[2]==='130'?3.875:z;
    B(x0,0.122,soffit-.017,x1,inner,soffit+.02,cream);
    if(soffit>z){
      B(x0,.19,z-.016,a,.444,soffit,cream);
      B(b,.19,z-.016,x1,.444,soffit,cream);
      panel(x0,x1,inner,z,soffit,slate);
    }
    panel(
      x0,
      x1,
      inner,
      0.147,
      z,
      new M(kind === 'bank' ? 0x486657 : kind === 'coffee' ? 0x523326 : kind === 'mall' ? 0x665747 : 0x524b42, 0.3793),
    );
    for (let i = 0; i < Math.ceil(width / 3.45); i++) {
      const x = l + ((i + 0.5) * width) / Math.ceil(width / 3.45);
      B(x - 0.32, 0.714, soffit - 0.076, x + 0.32, 1.42, soffit - 0.015, daylight);
    }
    if (merchant(l, r, a, b, z, top, bay, id, d, side, entry)) {
      if (kind === 'mall') lamp((l + r) / 2, -0.62, z - 0.124, 4.4, 3.36, 0xffdfad, 2);
      l = r;
      continue;
    }
    if (kind === 'storage') {
      B(l + 0.19, 0.099, 0.163, r - 0.19, 0.315, z, steel);
      for (let q = 0.24; q < z; q += 0.162) panel(l + 0.2, r - 0.2, 0.085, q, q + 0.044, zinc);
    } else {
      counter(l + side, a, d, z, bay, frame, true);
      counter(b, r - side, d, z, bay, frame, false);
      entry(a, b, z, bay, frame, d);
      if (a - l - side <= 0.2) panel(l + side, a, d, 0.152, z, frame);
      if (r - side - b <= 0.2) panel(b, r - side, d, 0.152, z, frame);
      if (
        !['251', '273', '277', '223', '225', '262'].includes(bay[1]) &&
        ['produce', 'boxes', 'flower', 'gifts'].includes(kind)
      ) {
        if(bay[2]==='GEOLOGIC'){
          // Keep the front footprint of the existing wooden boxes.
          for(const [p,q,z,c] of [[l+side+.061,a-.355,.744,peacock],[b+.346,r-side-.062,.89,bronze]]){
            B(p,-.897,.152,q,-.19,z,slate);
            B(p-.01,-.906,z-.058,q+.009,-.182,z+.012,steel);
            const u=(p+q)*.5;
            for(const [offset,h,m] of [[-.237,.28,cream],[0,.36,c],[.274,.2,tin]]){
              mineral(u+offset,-.52,z+.011,h,.111,m);
            }
            panel(u-.137,u+.139,-.902,z-.243,z-.115,cream);
          }
        }else{
          marketStand(l + side, a - 0.3, kind);
          marketStand(b + 0.3, r - side, kind);
        }
      }
    }
    fascia(l, r, z, top, bay, id);
    l = r;
  }
}
