import {cameronHall,cameronWorks as workroom} from './cameron-work.js';
// Rear courtyards, surviving workshop lanes and the former warehouse
// returns. Indexing is in the municipal CCW rings. Where the survey has
// separate elevator over-runs, use a mechanical screen above the common
// wall instead of placing a row of windows on a shared party wall.
import { B, v, rod, pole, panel, quad, cream, iron, tin, zinc, slate, cast, oak, daylight } from './kit.js';
import {
  paint,
  gunmetal,
  milk,
  redOak,
  limestone,
  chalk,
  terracotta,
  mould,
  coping,
  surround,
  chamber,
  springDoor,
  scupper,
  utility,
} from './joinery.js';
import { millWindow, ventilator } from './lofts.js';

const claret = paint(0x802d2b),
  blue = paint(0x274657),
  brown = paint(0x71432f, 0.0215),
  buff = paint(0xb68966, 0.0215),
  plaster = paint(0xc5b591, 0.0214),
  dark = paint(0x343537, 0.3793),
  shell = paint(0x786556, 0.3792);
const lanes = {
  // public court pavilion. High light and twin door opposite park path
  '140332/0': [buff, blue, 1, 'hhdhh', 'school'],
  '140332/1': [buff, blue, 1, 'tht', 'school'],
  '140332/5': [buff, blue, 1, 'hts', 'school'],
  // Willison. Window heights step between the older rear additions
  '140834/0': [brown, claret, 2, 'ds', 'ocho'],
  '140834/1': [brown, claret, 2, 'ttshd', 'ocho'],
  '140834/3': [brown, claret, 2, 'wgsw', 'ocho'],
  '140835/0': [terracotta, claret, 2, 'sg', 'ocho'],
  '140835/8': [terracotta, claret, 2, 'wtthdwgh', 'ocho'],
  '140703/2': [plaster, iron, 1, 'gds', 'school'],
  '140703/4': [plaster, iron, 1, 't', 'school'],
  // Plate Glass shared rear and the south-facing Sullivan elevation
  '141454/2': [terracotta, iron, 4, 'wdggw', 'loft'],
  '141454/3': [terracotta, iron, 4, 'hsh', 'loft'],
  '141455/4': [terracotta, iron, 5, 'wdhw', 'loft'],
  '141458/10': [buff, claret, 3, 'gshdg', 'loft'],
  '141460/1': [buff, blue, 3, 'dh', 'lozenge'],
  '141461/1': [brown, claret, 3, 'wwdhst', 'ocho'],
  '141461/2': [brown, claret, 3, 'gtthdwggt', 'ocho'],
  '141462/10': [buff, blue, 3, 'htdgg', 'ocho'],
  '141463/7': [buff, iron, 3, 's', 'loft'],
  '141464/1': [brown, gunmetal, 3, 'gd', 'ocho'],
  // Cameron and alley to the rear of the Queen block
  '141429/0': [brown, iron, 2, 'th', 'factory'],
  '141429/1': [brown, iron, 2, 'gtgd', 'factory'],
  '141429/2': [brown, iron, 2, 'hh', 'factory'],
  '141425/0': [buff, blue, 2, 'ctthdw', 'ocho'],
  '141425/4': [buff, blue, 2, 'hwtgdht', 'ocho'],
  '141433/15': [plaster, iron, 2, 'httshgwh', 'factory'],
  '141433/17': [plaster, iron, 2, 'hh', 'loft'],
  '141433/18': [plaster, iron, 2, 'sgwdh', 'loft'],
  '141433/19': [plaster, iron, 2, 'hwhdshgh', 'loft'],
  '140798/1': [terracotta, iron, 4, 'd', 'ocho'],
  '140799/0': [brown, iron, 2, 'htdg', 'loft'],
  '140799/6': [buff, blue, 2, 'hdtwhg', 'ocho'],
  '140799/8': [buff, blue, 2, 'wd', 'loft'],
  '140247/5': [terracotta, iron, 2, 'gtdsh', 'ocho'],
  '140802/6': [brown, claret, 3, 'dhhtsg', 'ocho'],
  '136617/1': [brown, blue, 4, 'gdth', 'factory'],
  '137020/3': [buff, iron, 2, 'tdhhsgg', 'loft'],
  '137080/3': [brown, claret, 2, 'shgd', 'factory'],
  '137081/1': [buff, blue, 3, 'hgdt', 'ocho'],
  '137026/1': [buff, blue, 3, 'gdhhhwgg', 'factory'],
  '140845/3': [plaster, blue, 2, 'dw', 'loft'],
  '140846/4': [buff, blue, 2, 'g', 'loft'],
  '140847/5': [buff, blue, 2, 'htdw', 'loft'],
  '140848/0': [brown, gunmetal, 3, 'sggh', 'factory'],
  '140848/1': [brown, gunmetal, 3, 'hhwhhdhwhg', 'factory'],
  '140848/2': [brown, gunmetal, 3, 'gtdh', 'factory'],
  '140842/0': [brown, claret, 2, 'swggd', 'factory'],
  '140842/11': [brown, claret, 2, 'gtd', 'factory'],
  '140794/3': [brown, iron, 1, 'gs', 'loft'],
  '140795/3': [buff, claret, 1, 'dhhgs', 'factory'],
  '140796/3': [brown, blue, 1, 'gsd', 'factory'],
  '140796/4': [brown, blue, 1, 'tdgt', 'factory'],
  '140796/9': [brown, blue, 1, 'thgsghhtdggtg', 'factory'],
};
const screens = {
  141456: [terracotta, 17.79],
  141457: [brown, 14.12],
  141459: [terracotta, 17.89],
  140690: [plaster, 15.16],
  140691: [plaster, 13.43],
  140772: [buff, 25.38],
};

function servicePanel(l, r, b, h, skin, coat) {
  panel(l, r, 0, b, h, skin);
  const x = (l + r) * 0.5;
  const span = Math.min(1.427, (r - l) * 0.371);
  const t = h - 0.521,
    s = Math.max(t - 1.379, b + 0.291);
  if (t - s < 0.291) return;
  mould(x - span, x + span, -0.047, 0.009, s, t, dark);
  surround(x - span, x + span, s, t, -0.118, 0.033, coat, 0.045);
  for (let j = s + 0.067; j < t - 0.05; j += 0.093)
    mould(x - span + 0.041, x + span - 0.041, -0.109, -0.032, j, j + 0.042, zinc);
  if (span > 0.884) mould(x - 0.026, x + 0.026, -0.132, 0.039, s, t, iron);
  if (b < 0.1) utility(l + 0.26, -0.207, 0.497, 0.787);
}
function goods(l, r, t, skin, coat) {
  const a = l + 0.143,
    b = r - 0.143,
    h = Math.min(t - 0.283, 3.337),
    x = (a + b) / 2;
  panel(l, a, 0, 0, t, skin);
  panel(b, r, 0, 0, t, skin);
  panel(a, b, 0, h, t, skin);
  chamber(a, b, 0.12, h, 0, 0.653, cast, slate, skin);
  panel(a, b, 0.167, 0.126, h, coat);
  for (let z = 0.172; z < h - 0.114; z += 0.142) mould(a, b, 0.13, 0.178, z, z + 0.027, zinc);
  for (let p of [a + 0.047, b - 0.047]) mould(p - 0.045, p + 0.045, 0.011, 0.211, 0.119, h, iron);
  mould(a, b, 0.066, 0.193, 0.127, 0.187, gunmetal);
  mould(a - 0.09, b + 0.09, -0.183, 0.05, h, h + 0.147, cast);
  for (let u of [x - 0.311, x + 0.311]) B(u - 0.059, 0.037, 0.689, u + 0.064, 0.138, 0.769, tin);
  if (h > 2.478)
    for (let i = 0; i < 3; i++) {
      const u = a + (b - a) * (0.214 + 0.287 * i);
      mould(u - 0.227, u + 0.227, 0.029, 0.154, 1.475, 1.758, gunmetal);
      panel(u - 0.181, u + 0.181, 0.023, 1.512, 1.713, blue);
    }
}
function courtDoor(l, r, t, skin, frame, dual) {
  const x = (l + r) / 2,
    span = Math.min(dual ? 1.08 : 0.66, (r - l) * 0.408);
  const a = x - span,
    b = x + span,
    h = Math.min(3.017, t - 0.278);
  panel(l, a, 0, 0, t, skin);
  panel(b, r, 0, 0, t, skin);
  panel(a, b, 0, h, t, skin);
  chamber(a, b, 0.134, h, 0, 2.61, cast, shell, limestone);
  springDoor(a, b, 0.521, 0.164, h, frame, '', dual);
  B(a + 0.081, 1.411, 0.152, b - 0.117, 1.867, 0.587, redOak);
  for (const z of [0.69, 0.799, 0.915]) mould(a + 0.114, b - 0.137, 1.818, 1.939, z, z + 0.084, oak);
  mould(a - 0.175, b + 0.175, -0.789, 0.071, h + 0.007, h + 0.139, gunmetal);
  mould(a - 0.187, b + 0.178, -0.818, 0.075, h + 0.139, h + 0.193, zinc);
  B(x - 0.262, -0.414, h - 0.038, x + 0.262, -0.299, h + 0.011, daylight);
  for (const u of [a - 0.094, b + 0.093]) rod(v(u, -0.71, h), v(u, -0.047, h - 0.413), 0.037, frame, 5);
  B(a - 0.086, -0.282, 0.131, b + 0.094, 0.179, 0.176, cast);
  if (a > l + 0.392) {
    B(a - 0.327, -0.127, 1.149, a - 0.116, 0.016, 1.449, iron);
    for (let i = 0; i < 3; i++) mould(a - 0.284, a - 0.154, -0.145, -0.115, 1.195 + i * 0.083, 1.223 + i * 0.083, tin);
  }
}
export function rear(id, k, w, h, exposure) {
  if (screens[id] && w > 1.68) {
    const [skin, b] = screens[id];
    panel(0, w, 0, 0, b, skin);
    if (exposure(0.5) > h - 0.214) panel(0, w, 0, b, h, skin);
    else {
      servicePanel(0, w, b, h, skin, iron);
      coping(0, w, h, cast, zinc);
      if (k === 2) scupper(w - 0.196, -0.129, h, tin, b + 0.064);
    }
    return true;
  }
  const rec = lanes[id + '/' + k];
  if (!rec) return false;
  const [skin, frame, n, cells, style] = rec;
  const step = w / cells.length;
  const dz = (h - 0.23) / n;
  const pavilion = id === 140332;
  for (let i = 0; i < cells.length; i++) {
    const l = i * step,
      r = l + step,
      c = cells[i];
    const top = exposure((i + 0.5) / cells.length);
    for (let j = 0; j < n; j++) {
      const z = dz * j,
        t = z + dz;
      if (top > t - 0.234) {
        panel(l, r, 0, z, t, skin);
        continue;
      }
      if (!j && c === 'g') goods(l, r, t, skin, id===140848&&k===1 ? tin : frame);
      else if (!j && c === 'd'){
        if(id===140848&&k===1)cameronHall(l,r,t,skin);
        else courtDoor(l,r,t,skin,frame,pavilion);
      }
      else if (!j && c === 's') servicePanel(l, r, z, t, skin, frame);
      else {
        const arch = style === 'ocho' && j > 0 ? 0.13 : 0;
        const cameronWorks=id===140848&&k===1;
        millWindow(l, r, z, t, skin, frame, cameronWorks&&!j ? 3 : c === 'h' ? 4 : c === 't' ? 2 : 3, i + 2 * j, style, arch,
          cameronWorks?(j?2.243:2.865):undefined,cameronWorks);
        if(id===140848&&k===1){
          const x=(l+r)/2,b=z+dz*.192,d=t-dz*.156;
          B(x-.104,.132,b+.027,x+.101,.19,b+.084,tin);
          if(!j)workroom(i,x,b,d);
          else if(i===1||i===4||i===6||i===9){
            const u=i===1||i===4?x-.712:x+.666;
            for(const p of [u-.102,u+.316])B(p,1.676,b,p+.048,2.227,d-.273,oak);
            for(const h of [b+.312,b+.909,b+1.356])B(u-.132,1.623,h,u+.385,2.218,h+.049,j===2?tin:oak);
          }
          if(j&&(i===1||i===9)){
            const q=i===1?x-step*.139:x+step*.17;
            B(q-.147,.619,b,q+.159,1.418,d,i===1?redOak:iron);
            if(j<2){
              const L=i===1?q+.164:l+step*.131,R=i===1?r-step*.148:q-.159;
              B(L,1.161,b,R,1.414,b+.774,j===1?blue:claret);
              B(L,1.061,b+.767,R,1.411,b+.825,oak);
              B(L+.092,1.127,b+.82,L+.29,1.363,b+1.161,j===1?cream:cast);
            }
          }else if(j===2&&(i===3||i===4||i===7)){
            const q=i===4?x+.241:x-.282;
            B(q-.211,.762,b,q+.19,1.346,d-.391,i===3?claret:blue);
            for(const z of [b+.241,b+.751,b+1.264]){
              if(z+.37<d-.398)panel(q-.167,q+.152,.754,z,z+.37,cream);
            }
          }
          if(j&&(i===0||i===2||i===5||i===8)){
            const p=i===0||i===5?l+step*.317:r-step*.291;
            B(p-.047,.688,b,p+.057,1.423,d,j===2?blue:oak);
            B(l+.147*step,.941,b,r-.157*step,1.421,b+.328,j===2?iron:blue);
            panel(x-step*.155,x+step*.159,1.399,b+.524,d-.182,cream);
          }else if(j===1&&i!==1){
            mould(l+.149*step,r-.149*step,.692,1.427,b,b+.203,redOak);
            mould(x-.178,x+.398,.773,1.181,b+.205,b+.356,cast);
          }
        }
        // The community room has two different uses either side of the
        // door. Keep the tables, display and book ledges inside the recess.
        if(pavilion && k===0 && (i===3 || i===4)){
          // Folding gym benches and the three wall bars are visible
          // through the two tall lights to the right of the south door.
          if(i===3){
            for(const x of [l+.476,l+1.49,r-.537]){
              B(x-.046,.934,.883,x+.046,1.131,2.857,oak);
              for(const z of [1.112,2.654])B(x-.051,1.131,z,x+.052,1.375,z+.066,iron);
            }
            for(let j=0;j<8;j++)rod(v(l+.476,.994,1.144+j*.218),v(r-.537,.994,1.144+j*.218),.035,oak,7);
          }else{
            for(let j=0;j<3;j++){
              const x=l+.55+j*.616;
              for(const z of [1.272,2.226])B(x-.119,.878,z,x+.119,1.365,z+.084,tin);
              B(x-.264,.711,.902,x+.261,.863,2.637,j===1?claret:blue);
              for(const z of [1.296,2.237])B(x-.268,.676,z,x+.265,.713,z+.062,iron);
            }
          }
        }
        if (pavilion && k === 1 && i === 1) {
          const p = (l + r) / 2;
          mould(l + 0.416, r - 0.42, 1.187, 1.335, 1.145, 2.218, oak);
          panel(l + 0.458, r - 0.467, 1.172, 1.197, 2.161, blue);
          for (const [u, m, q] of [
            [p - 0.37, cream, 0.122],
            [p + 0.053, claret, 0.019],
            [p + 0.411, chalk, 0.249],
          ]) {
            panel(u - 0.138, u + 0.137, 1.16, 1.649 - q, 2.089 - q, m);
            for (let j = 0; j < 3; j++)
              panel(u - 0.102, u + 0.093, 1.149, 1.698 - q + j * 0.062, 1.717 - q + j * 0.062, slate);
          }
        } else if (pavilion && k === 1 && i === 2) {
          // Inferred equipment return beside the neighbouring ball court.
          const mid=(l+r)*.5;
          for(const x of [l+.32,mid+.17,r-.319]){
            mould(x-.028,x+.028,.644,1.192,.966,2.473,blue);
            for(const z of [1.103,1.451,1.819,2.266])panel(x-.013,x+.013,.638,z,z+.049,tin);
          }
          for(const z of [.986,1.393,1.808,2.214]){
            B(l+.288,.618,z,r-.288,1.227,z+.052,oak);
            rod(v(l+.295,.634,z+.139),v(mid+.18,.634,z+.139),.016,zinc,6);
          }
          for(const [z,n,colour] of [[1.039,3,terracotta],[1.446,2,cream],[1.861,3,claret]]){
            for(let j=0;j<n;j++){
              const x=l+.491+j*.303, p=h=>v(x,.807,z+h);
              rod(p(0),p(.066),.033,colour,9,.115);
              rod(p(.066),p(.129),.115,colour,9,.131);
              rod(p(.129),p(.142),.132,iron,9,.132);
              rod(p(.142),p(.203),.131,colour,9,.115);
              rod(p(.203),p(.27),.115,colour,9,.033);
            }
          }
          for(const [z,n,m] of [[1.039,2,blue],[1.446,4,cream],[1.861,3,buff]])
            for(let k=0;k<n;k++)B(mid+.239,.697+k*.017,z+.077*k,r-.397,1.113,z+.074+k*.077,k%2?tin:m);
          for(const x of [l+.496,l+.845,mid+.107])pole(x,.899,2.264,2.567,.126,slate,8);
        } else if (pavilion && k === 1 && i === 0) {
          for (const x of [l + 0.642, r - 0.649]) {
            pole(x, 0.738, 1.096, 1.628, 0.018, blue, 6);
            rod(v(x, 0.738, 1.594), v(x, 0.738, 1.887), 0.157, milk, 8, 0.111);
          }
          B(l + 0.913, 0.675, 1.094, r - 0.952, 0.976, 1.118, cream);
        }
        if (!j && id === 140835 && k === 8) {
          const x = (l + r) * 0.5,
            s = dz * 0.186;
          if (i === 1 || i === 2) {
            mould(l + 0.53, r - 0.523, 0.612, 1.147, s + 0.341, s + 0.406, redOak);
            for (const p of [l + 0.611, r - 0.611]) pole(p, 0.883, s, s + 0.345, 0.032, iron, 6);
            if (i === 1) {
              for (const [p, m] of [
                [x - 0.238, slate],
                [x + 0.036, buff],
                [x + 0.235, terracotta],
              ]) {
                pole(p, 0.87, s + 0.408, s + 0.666, 0.07, m, 6);
                pole(p, 0.87, s + 0.666, s + 0.759, 0.028, m, 6);
              }
            } else {
              pole(x, 0.843, s + 0.411, s + 0.877, 0.017, tin, 6);
              rod(v(x, 0.843, s + 0.833), v(x, 0.843, s + 1.132), 0.171, cream, 8, 0.117);
            }
          } else if (i === 5 || i === 7) {
            mould(l + 0.51, r - 0.5, 1.132, 1.236, s + 0.137, s + 1.463, gunmetal);
            panel(l + 0.548, r - 0.545, 1.114, s + 0.186, s + 1.424, i === 5 ? buff : blue);
            for (let q = 0; q < 3; q++)
              rod(
                v(x - 0.191, 1.085, s + 0.483 + q * 0.134),
                v(x + 0.204, 1.085, s + 0.729 + q * 0.167),
                0.036,
                cream,
                4,
              );
          }
        }
        if (pavilion && !(k === 1 && i === 2)) {
          for (const y of [0.782, 0.904]) B(l + 0.492, y, 1.04, r - 0.41, y + 0.061, 1.093, oak);
          for (const x of [l + 0.647, r - 0.576]) pole(x, 0.837, 0.976, 1.061, 0.033, iron, 5);
        }
      }
      if (j === 0 && top < 0.31 && c !== 'd' && c !== 'g') mould(l, r, -0.039, 0.019, 0.147, 0.318, limestone);
    }
    if (top < h - 0.624 && (style === 'factory' || pavilion)) {
      mould(l, l + 0.157, -0.163, 0.011, top, h - 0.304, skin);
      mould(l - 0.016, l + 0.177, -0.175, 0.034, h - 0.62, h - 0.483, cast);
    }
  }
  panel(0, w, 0, h - 0.231, h, skin);
  coping(0, w, h, pavilion ? blue : skin, pavilion ? milk : cast);
  if (exposure(0.015) < 0.34 && w > 4) scupper(0.211, -0.198, h, tin);
  if (w > 9 && exposure(0.959) < 0.38) {
    utility(w - 0.337, -0.219, 0.771, 0.91);
    if (n > 1) scupper(w - 0.161, -0.129, h, zinc);
  }
  return true;
}

export function westRoof(id, h) {
  if (id === 140753) {
    // Measured OID 140758 is a plant room on top of the 14-storey
    // volume, not a second building or a ground-level collision ring.
    B(-209.15, -351.47, h - 0.026, -188.36, -326.11, h + 0.092, gardenTop);
    B(-203.11, -346.55, h + 0.081, -194.19, -329.31, h + 0.161, cast);
    B(-202.14, -345.50, h + 0.148, -195.15, -330.47, 51.734, plaster);
    B(-202.23, -345.59, 51.722, -195.08, -330.36, 51.9, chalk);
    B(-201.58, -344.86, 51.893, -195.736, -333.19, 51.957, gardenTop);
    for (const x of [-200.754, -198.562, -196.505]) {
      ventilator(x, -331.834, 51.924, 1.653, 1.896, slate);
      ventilator(x, -347.957, h + 0.103, 1.634, 2.059, zinc);
    }
    for (const x of [-193.3, -191.14])
      for (const y of [-342.29, -335.17, -327.76]) ventilator(x, y, h + 0.097, 1.662, 2.145, zinc);
    return true;
  }
  if (id === 140754) {
    // OID 140757 has a skewed east wall. Retain the surveyed bevel.
    B(-207.37, -318.94, h, -191.54, -302.81, h + 0.131, slate);
    B(-207.19, -318.72, h + 0.121, -203.614, -303.04, h + 0.196, gardenTop);
    const wing = [[-194.73, -318.76], [-192.89, -308.28], [-198.37, -308.29], [-198.37, -318.12]];
    for (let j = 0; j < 4; j++) {
      const a = wing[j], b = wing[(j + 1) % 4];
      quad(v(...a, h), v(...b, h), v(...b, 18.25), v(...a, 18.25), cast);
    }
    quad(...wing.map(p => v(...p, 18.25)), chalk);
    for (const y of [-315.65, -311.82]) ventilator(-196.285, y, 18.253, 1.772, 2.314, slate);
    ventilator(-202.385, -314.573, h + 0.149, 1.511, 2.263);
    return true;
  }
  if (id === 140751) {
    B(-209.37, -366.425, h + 0.012, -190.83, -356.52, h + 0.093, gardenTop);
    B(-200.62, -362.98, h + 0.081, -198.396, -361.074, h + 0.231, cast);
    B(-200.402, -362.703, h + 0.211, -198.612, -361.239, h + 0.297, plaster);
    return true;
  }
  if (id >= 140747 && id <= 140752 || id === 140755 || id === 140756) return true;
  if (id === 140149 || id === 140379 || id === 140670 || id === 140746 || id === 140759 || id === 140761) {
    // Flush vent cowls, no penthouse. A manufactured box does not sit
    // above each door in these row houses.
    const centres = {
      140149: [[-244.61, -30.16], [-243.57, -58.38], [-244.73, -64.23]],
      140379: [[-213.99, -47.927], [-196.577, -44.591], [-181.71, -45.901]],
      140670: [[-209.74, -82.626], [-199.11, -85.602], [-187.672, -83.743]],
      140746: [[-240.49, -351.228], [-225.513, -347.911]],
      140759: [[-269.306, -301.023], [-256.522, -300.771], [-238.52, -301.027], [-223.39, -303.173]],
      140761: [[-262.112, -330.383], [-264.167, -355.137], [-266.992, -366.541]],
    };
    for (const [x,y] of centres[id]) {
      pole(x, y, h, h + 0.361, 0.127, zinc, 7);
      pole(x, y, h + 0.341, h + 0.389, 0.156, tin, 7);
    }
    return true;
  }
  return false;
}
const gardenTop = paint(0x73844b, 0.0217);
