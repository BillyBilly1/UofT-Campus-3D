import {streetRack} from './cotton.js';
import { showcase } from './dining-boards.js';
import {
  M,
  B,
  v,
  quad,
  tri,
  paint,
  lit,
  ink,
  cream,
  stone,
  limestone,
  iron,
  zinc,
  lead,
  satin,
  brass,
  casing,
  line,
  chinese,
  pipe,
  stile,
  rail,
  tube,
  ellipse,
  ring,
  under,
  rod,
  shade,
  panel,
  place,
  arc,
  pair,
} from './detail.js';

const printPaper=new M(0xd6cf68,.23);
const green = new M(0x085b47, 0.36),
  orange = new M(0xc37439, 0.34),
  coffee = new M(0x6e3d26, 0.28),
  biscuit = new M(0xc49d5c, 0.0218),
  ochre = new M(0xcfaa77, 0.0218),
  warmWhite = new M(0xf5eacd, 1.052);
function stripes(l, r, z, c1, c2, drop, d) {
  const n = Math.ceil((r - l) / 0.162);
  for (let k = 0; k < n; k++) {
    const a = l + (k * (r - l)) / n,
      b = l + ((k + 1) * (r - l)) / n;
    const m = k % 2 ? c1 : c2;
    quad(v(a, -0.101, z), v(a, -d, z - drop), v(b, -d, z - drop), v(b, -0.101, z), m);
    panel(a, b, -d, z - drop - 0.136, z - drop, m);
    ellipse((a + b) / 2, -d - 0.003, z - drop - 0.122, b - a, 0.147, m, 8);
  }
  for (const x of [l, r]) tube(v(x, -0.021, z - 0.735), v(x, -d, z - drop), 0.014, iron, 5);
}
function tubes(x, y, z, w, word, c) {
  panel(x - w * 0.5, x + w * 0.5, y, z - 0.146, z + 0.148, ink);
  line(word.replace('?', ''), x - 0.02, y - 0.006, z, w * 0.804, 0.153, c, 1);
  if (word.endsWith('?')) {
    arc(x + w * 0.438, y - 0.007, z + 0.034, 0.038, 0.041, 0.007, c, 9, -1.525, 3.113);
    ellipse(x + w * 0.438, y - 0.008, z - 0.055, 0.021, 0.021, c, 7);
  }
}
function tray(x, y, z, w, m, produce) {
  const l = x - w * 0.5,
    r = x + w * 0.5;
  B(l, y, z, r, y + 0.233, z + 0.253, m);
  panel(l + 0.017, r - 0.018, y - 0.011, z + 0.217, z + 0.259, coffee);
  panel(l + 0.049, l + 0.239, y - 0.013, z + 0.062, z + 0.166, cream);
  panel(l + 0.068, l + 0.221, y - 0.017, z + 0.1, z + 0.126, green);
  for (let i = 0; i < 4; i++) {
    const p = l + (w * (i + 0.54)) / 4;
    ellipse(p, y + 0.048, z + 0.281, 0.14, 0.119, produce, 8);
    tri(
      v(p - 0.061, y + 0.051, z + 0.266),
      v(p + 0.021, y + 0.057, z + 0.362),
      v(p + 0.039, y + 0.056, z + 0.28),
      green,
    );
  }
}
function blade(x, z, w, h, m, fn) {
  B(x - 0.079, -w - 0.214, z, x + 0.079, -0.116, z + h, m);
  for (const y of [z + 0.131, z + h - 0.149]) B(x - 0.049, -w - 0.227, y, x + 0.045, 0.097, y + 0.063, iron);
  for (const s of pair)
    place(v(x + 0.082 * s, -0.171 - w * 0.5, z), v(0, s, 0), () => {
      casing(-w * 0.463, w * 0.462, -0.004, 0.054, h - 0.059, brass, 0.02);
      fn(w, h);
    });
}
function blueNeon(x, y, z, s) {
  for (const sign of pair) {
    const p = x + s * 0.207 * sign;
    ring(p, y, z, 0.191 * s, 0.131 * s, lit.blue, 0.021, 16);
    tube(v(p + sign * 0.183 * s, y, z), v(p + sign * 0.323 * s, y, z + 0.042 * s), 0.016, lit.blue, 4);
  }
  panel(x - 0.039 * s, x + 0.043 * s, y, z, z + 0.042 * s, lit.blue);
}
function stripedStone(a, b, z, t, m, edge) {
  B(a, -0.117, z, b, 0.027, t, m);
  for (let k = z + 0.11; k < t; k += 0.15) panel(a, b, -0.12, k, k + 0.009, edge);
  const n = Math.round((b - a) / 0.18);
  for (let j = 1; j < n; j++) panel(a + (j * (b - a)) / n, a + 0.007 + (j * (b - a)) / n, -0.123, z, t, edge);
}
export function shopObjects(q, z, top) {
  const { start: a, end: b, cells, no } = q,
    w = b - a,
    x = a + w * 0.5;
  const panes = cells.filter((c) => !c.depth && c.key !== 's' && c.key !== 'p');
  const first = panes[0],
    last = panes.at(-1);
  if (!first) return;
  const mid = (q) => (q.a + q.b) / 2;
  if(no==='426')streetRack(q);
  if(no==='428'){
    // The projecting restaurant sign faces traffic. Its lettering
    // is indistinct in the older view. Preserve the panel and brackets.
    blade(a+.134,top+.129,.889,2.692,iron,(width,h)=>{
      panel(-width*.441,width*.441,-.011,.083,h-.088,cream);
      panel(-width*.433,width*.439,-.016,.091,.694,paint.lime);
      line('RESTAURANT',0,-.026,.361,width*.791,.093,ink,1,.009);
      for(let j=0;j<3;j++)
        ring(.003,-.022,1.068+j*.544,.13,.139,paint.red,.022,10);
    });
    const l=last.a+.034,r=last.b-.028;
    for(let j=1;j<=9;j++){
      const u=l+(r-l)*j/10;
      B(u-.012,.061,.369,u+.012,.084,z-.051,satin);
    }
    for(const h of [.49,1.622,z-.156])rail(l,.052,h,r,.094,h+.032,satin);
    for(const u of [first.a+.017,last.a-.082,b-.093])B(u,-.096,.164,u+.088,.041,z+.297,stone);
    panel(first.a+.072,first.b-.057,.111,.682,1.836,paint.red);
    for(const k of [0,1,2])ring(mid(first),.103,1.616-.329*k,.158,.134,cream,.019,13);
  }
  if(no==='349'||no==='438'&&['SAHAR','JJ INTERNATIONAL'].includes(q.store)){
    for(const c of panes){
      const n=Math.ceil((c.b-c.a)/.138);
      for(let j=1;j<n;j++){
        const u=c.a+(c.b-c.a)*j/n;
        stile(u-.009,.102,.358,u+.009,.123,2.411,iron);
      }
      for(const h of [.412,1.253,2.227])rail(c.a,.096,h,c.b,.127,h+.026,lead);
    }
    if(no==='349'){
      const c=cells[1],u=mid(c);
      B(u-.328,.123,2.349,u+.328,.582,2.639,stone);
      for(let j=0;j<7;j++)panel(u-.281,u+.198,.116,2.384+j*.032,2.401+j*.032,lead);
      B(u+.224,.108,2.404,u+.296,.121,2.564,cream);
    }
  }
  let plate = 0;
  const menu = (...args) => showcase(no, plate++ > 0, ...args);
  switch (no) {
    case '438':
      if (q.store === 'JJ INTERNATIONAL' || q.store === 'SAHAR') {
        const jj = q.store === 'JJ INTERNATIONAL',
          c = jj ? first : last;
        const h = jj ? 2.066 : 1.902;
        panel(c.a + 0.076, c.a + 0.514, 0.063, h - 0.189, h + 0.189, jj ? paint.maroon : paint.indigo);
        line(jj ? 'UNIT 3' : 'UNIT 4', c.a + 0.299, 0.058, h, 0.355, 0.083, cream);
      }
      break;
    case '407':
      // Stepped stone reveals, circular blade and the menu inside the glazing.
      for (const l of [a + 0.036, b - 0.186]) {
        for (let h = 0.184; h < z - 0.113; h += 0.213)
          B(l, -0.098, h, l + 0.151, 0.026, Math.min(h + 0.204, z), limestone);
      }
      for (const sign of [-1, 1]) {
        place(v(a + 0.244 + sign * 0.043, -0.61, z + 0.454), v(0, sign, 0), () => {
          ellipse(0, 0, 0, 0.757, 0.749, cream, 21);
          ring(0, -0.011, 0, 0.375, 0.375, brass, 0.036, 19);
          line('KOKUMI', 0, -0.016, 0.011, 0.542, 0.128, ink, 0);
        });
      }
      B(a + 0.221, -0.765, z + 0.368, a + 0.267, 0.027, z + 0.486, iron);
      tubes(mid(first), 0.034, 2.037, 0.839, 'OPEN', lit.red);
      // A glazed service leaf inferred from the adjacent door. Keep
      // the post, lower kick plate and pull separate from the overlight.
      B(last.a+.072,.036,.307,last.b-.072,.222,.821,paint.charcoal);
      casing(last.a+.077,last.b-.077,.022,.336,2.068,ink,.048);
      B(last.a+.128,.029,.811,last.b-.122,.172,.873,iron);
      for(const h of [.919,1.259])B(last.a+.166,-.037,h,last.a+.223,.141,h+.034,satin);
      B(last.a+.166,-.057,.917,last.a+.223,-.012,1.298,satin);
      menu(first.a+.328,.042,1.283,.425,.589,paint.red);
      panel(first.a+.131,first.b-.139,.03,.406,.638,paint.charcoal);
      line('MINI HOT POT',mid(first),.027,.524,first.b-first.a-.43,.115,cream);
      break;
    case '409':
      B(a + 0.174, -0.137, z - 0.164, b - 0.166, 0.044, z, paint.charcoal);
      for (const p of panes) {
        B(p.a + 0.019, -0.031, 0.31, p.b - 0.024, 0.031, 0.538, paint.bronze);
        casing(p.a + 0.083, p.b - 0.086, -0.036, 0.348, 0.496, brass, 0.016);
      }
      break;
    case '405':
      {
        const p = last.b - 0.451;
        panel(p - 0.322, p + 0.324, 0.049, 0.873, 1.826, ink);
        for (const [j, m] of ['CHICKEN', 'RICE', 'SALAD'].entries()) {
          ellipse(p, 0.04, 1.706 - j * 0.293, 0.431, 0.127, j === 0 ? orange : ochre, 10);
          line(m, p, 0.038, 1.589 - j * 0.293, 0.421, 0.066, cream);
        }
      }
      break;
    case '365': {
      const c=cells[3],u=mid(c);
      B(c.a,-.054,.154,c.b,.079,z,satin);
      B(u-.121,-.092,1.139,u+.121,-.041,1.479,iron);
      panel(u-.103,u+.104,-.094,1.161,1.461,satin);
      for(let i=0;i<6;i++)panel(u-.066,u+.063,-.097,1.367+i*.013,1.372+i*.013,lead);
      ellipse(u,-.098,1.231,.081,.083,ink,11);
      ellipse(u,-.099,1.231,.044,.044,lit.white,9);
      for(const p of panes){
        for(const h of [.761,1.301,1.861,2.388])rail(p.a+.017,.007,h,p.b-.016,.043,h+.041,cream);
        if(p.key==='w')stile(mid(p)-.021,.012,.359,mid(p)+.022,.051,2.413,cream);
      }
      for (const [j, p] of panes.entries()) {
        const u = mid(p);
        if (j === 1 || j === 2) {
          panel(u - 0.228, u + 0.229, 0.063, 1.196, 1.827, cream);
          panel(u - 0.19, u + 0.192, 0.059, 1.606, 1.781, j === 1 ? green : paint.blue);
          for (let k = 0; k < 4; k++)
            panel(u - 0.167, u + 0.169, 0.055, 1.272 + k * 0.072, 1.293 + k * 0.072, iron);
        }
        panel(p.a+.046,p.b-.047,.055,.384,.744,j===0?lead:stone);
      }
      break;
    }
    case '360':
      // Faceted unit number and folded grille bundles at the two entrances.
      for (const [i, p] of cells.filter((c) => c.key === 'D').entries()) {
        B(p.a + 0.033, -0.149, z - 0.3, p.b - 0.029, 0.043, z, paint.maroon);
        line(i ? 'WHOLESALE' : 'TAP PHONG', mid(p), -0.157, z - 0.151, 1.18, 0.143, cream, 0);
        const n = mid(p) - 0.411;
        panel(n - 0.281, n + 0.28, p.depth - 0.048, 1.819, 2.126, paint.maroon);
        line('360', n, p.depth - 0.054, 1.974, 0.471, 0.171, lit.white, 0);
        for (const u of [p.a - 0.059, p.b + 0.053]) {
          for (const d of [-0.037, 0, 0.037])
            stile(u + d - 0.011, -0.089, 0.165, u + d + 0.011, 0.062, z - 0.101, iron);
          for (const h of [0.25, 1.187, 2.156]) B(u - 0.054, -0.124, h, u + 0.054, 0.019, h + 0.058, satin);
        }
        for (const j of [0, 1]) {
          const u = mid(p) + (j ? 0.286 : -0.284);
          panel(u - 0.123, u + 0.123, p.depth - 0.044, 1.512, 1.747, cream);
          panel(u - 0.111, u + 0.113, p.depth - 0.046, 1.688, 1.728, j ? paint.red : green);
        }
        if (i === 0) tubes(first.a + 0.458, 0.039, 1.921, 0.802, 'OPEN', lit.red);
      }
      break;
    case '376–378': {
      const door = cells.find((c) => c.depth);
      const y = door.depth - 0.087;
      for (let j = 0; j < 9; j++) {
        const u = door.a + 0.173 + ((door.b - door.a - 0.341) * j) / 8;
        panel(u - 0.006, u + 0.006, y, 0.385, 1.213, satin);
      }
      for (let j = 0; j < 8; j++)
        panel(door.a + 0.172, door.b - 0.167, y, 0.391 + j * 0.116, 0.402 + j * 0.116, satin);
      for (const { a: l, b: r } of panes){
        for (const h of [0.218, 0.331, 0.445, 0.55]) panel(l, r, -0.052, h, h + 0.011, stone);
        // One broad display light between each brick pier. The shelf
        // clips and small labels are inside the glass, not a grille.
        for(const x of [l+.067,r-.064]){
          panel(x-.009,x+.009,.109,.655,2.418,iron);
          for(const z of [.691,1.043,1.417,1.771,2.121]){
            panel(x-.019,x+.019,.102,z,z+.044,satin);
          }
        }
      }
      for(const [x,h,m] of [[.217,1.344,paint.red],[.532,1.748,cream],[.754,1.614,paint.blue]])
        B(door.a+x-.072,y-.006,h,door.a+x+.071,y+.047,h+.123,m);
      break;
    }
    case '433': {
      const x = first.a + 0.546;
      panel(x - 0.403, x + 0.403, 0.065, 1.073, 1.679, paint.blue);
      line('FOR LEASE', x, 0.058, 1.469, 0.677, 0.097, lit.white, 0);
      line('1468 SQ FT', x, 0.058, 1.269, 0.57, 0.068, cream);
      break;
    }
    case '382':
      tubes(mid(first), 0.052, 1.927, 1.089, 'HAPPY HOUR', lit.gold);
      tubes(mid(last), 0.043, 1.749, 0.786, 'OPEN', lit.red);
      menu(first.a + 0.461, 0.066, 0.639, 0.669, 0.852, paint.aqua);
      break;
    case '397':
      for (let i = 0; i < 3; i++) {
        const p = mid(last) + (i - 1) * 0.521;
        ellipse(p, 0.063, 1.502, 0.361, 0.369, [paint.rose, cream, ochre][i], 14);
        tri(v(p - 0.151, 0.046, 1.443), v(p + 0.144, 0.046, 1.443), v(p, 0.046, 1.228), biscuit);
      }
      break;
    case '361':
      for(const c of panes){
        panel(c.a+.033,c.b-.032,.046,1.38,2.287,paint.red);
        panel(c.a+.037,c.b-.039,.043,2.197,2.268,paint.gold);
        for(let k=0;k<4;k++)
          panel(c.a+.071,c.b-.111,.042,1.706+.081*k,1.731+.081*k,cream);
        B(c.a,-.034,.121,c.b,.113,.578,paint.red);
      }
      menu(last.b - 0.441, 0.061, 0.819, 0.642, 0.889, paint.red);
      break;
    case '359':
      for(const c of panes)B(c.a,-.031,.116,c.b,.049,.911,lead);
      ring(last.b - 0.476, 0.041, 1.809, 0.309, 0.32, brass, 0.028, 21);
      line('HOT POT', last.b - 0.476, 0.033, 1.808, 0.455, 0.117, lit.gold);
      break;
    case '442':
    case '444':
      // Folding glazed leaves and painted bottom rails of the lounge.
      for (const { a: l, b: r } of panes) {
        const n = Math.max(3, Math.round((r - l) / (q.no==='442'?.391:.324)));
        for (let j = 0; j <= n; j++) {
          const p = l + ((r - l) * j) / n;
          stile(p - 0.018, -0.021, 0.398, p + 0.017, 0.062, 2.391, coffee);
        }
        for(const h of no==='442'?[.632,1.149,1.615,2.085]:[.632,1.031,1.888,2.194])
          rail(l,-.024,h,r,.071,h+.04,coffee);
        for(let j=0;j<n;j+=no==='442'?3:4){
          const p=l+j*(r-l)/n;
          for(const h of [.718,1.85]){
            B(p-.027,-.057,h,p+.033,-.019,h+.086,brass);
            pipe(p,-.063,h-.009,h+.095,.014,paint.bronze,6);
          }
        }
        B(l, -0.054, 0.191, r, 0.052, 0.637, coffee);
        for (const h of [0.24, 0.486, 0.58]) panel(l, r, -0.057, h, h + 0.026, paint.bronze);
      }
      break;
    case '454–456':
      for (const q of [first, last]) {
        for (let h = 0.446; h < 0.652; h += 0.082)
          panel(q.a + 0.033, q.b - 0.041, 0.047, h, h + 0.037, paint.maroon);
        ring(mid(q), 0.035, 1.787, 0.322, 0.322, brass, 0.024, 18);
        chinese('黃記煌', mid(q), 0.027, 1.778, 0.57, 0.158, lit.gold);
      }
      break;
    case '350':
    case '352': {
      const label = no === '350' ? 'PHO HUNG     VIETNAMESE RESTAURANT' : 'MINH CHAU    352 SPADINA AVE.';
      const start = no === '350' ? a + 0.164 : a + 0.035,
        end = no === '350' ? b - 0.721 : b - 0.041;
      shade(start, end, -0.132, z, 0.716, 0.161, paint.blue, cream, 0.19);
      line(label, (start + end) / 2, -0.856, z - 0.246, end - start - 0.214, 0.112, lit.white);
      for (let u = start + 0.094; u < end - 0.03; u += 0.189)
        ellipse(u, -0.852, z - 0.345, 0.19, 0.107, paint.blue, 8);
      if(no==='352'){
        tubes(first.b-.341,.046,1.91,.504,'OPEN',lit.red);
        for(const p of panes){
          rail(p.a+.058,.118,.633,p.b-.049,.501,.705,satin);
          for(let j=0;j<4;j++){
            const u=p.a+.127+j*(p.b-p.a-.219)/4;
            B(u,.132,.702,u+.191,.323,.849,ink);
            for(let k=0;k<3;k++)ring(u+.032+k*.061,.121,.786,.021,.027,brass,.008,10);
          }
        }
        const u=last.a+.309;
        pipe(u,.324,.697,1.221,.09,paint.bronze);
        for(const [d,h] of [[-.163,1.514],[-.068,1.677],[.157,1.548],[.059,1.585],[.215,1.681]]){
          rod(v(u,.327,1.154),v(u+d,.285,h),.009,paint.bottle,6);
          for(let n=0;n<5;n++)ellipse(u+d+Math.sin(n*1.257)*.036,.261,h+Math.cos(n*1.257)*.038,.058,.076,paint.yellow,7);
          ellipse(u+d,.253,h,.043,.044,paint.orange,6);
        }
      }
      if (no === '350') {
        tubes(first.a + 0.571, 0.047, 1.931, 0.792, 'OPEN', lit.red);
        menu(last.b - 0.467, 0.045, 0.648, 0.731, 1.12, paint.yellow);
        for (const { a: l, b: r } of panes) panel(l + 0.061, r - 0.063, 0.035, 0.42, 0.569, paint.red);
      } else {
        for (const { a: l, b: r } of panes) {
          for (let j = 0; j < 3; j++) {
            const p = l + ((j + 0.5) * (r - l)) / 3;
            ellipse(p, 0.166, 1.212, 0.247, 0.392, paint.cream, 12);
            arc(p, 0.144, 1.304, 0.088, 0.147, 0.008, brass, 9, 3.142, 6.282);
            ellipse(p, 0.123, 1.158, 0.047, 0.061, paint.gold, 9);
          }
        }
      }
      break;
    }
    case '354':
      for (const p of [first, last]) {
        panel(p.a + 0.027, p.b - 0.024, 0.029, 0.721, 0.806, paint.maroon);
        menu(p.b - 0.459, 0.048, 1.198, 0.675, 0.887, paint.scarlet);
      }
      break;
    case '358':
      for (const p of panes) {
        panel(p.a + 0.037, p.b - 0.04, 0.033, 0.443, 0.758, ink);
        line('FUDAO', mid(p), 0.022, 0.604, p.b - p.a - 0.148, 0.161, brass);
      }
      tubes(last.b - 0.536, 0.037, 2.146, 0.872, 'OPEN', lit.gold);
      break;
    case '345':
      B(a + 0.082, -0.549, z - 0.034, b - 0.083, -0.121, z + 0.011, satin);
      panel(a + 0.084, b - 0.083, -0.552, z - 0.184, z - 0.034, ochre);
      line('MASHION BAKERY    345 SPADINA AVE.', x, -0.559, z - 0.103, w - 0.429, 0.106, coffee);
      blade(a + 0.247, top - 0.216, 1.364, 0.764, ink, (w, h) => {
        chinese(q.han, 0, -0.011, 0.493, w * 0.83, 0.221, lit.gold);
        line('Mashion Bakery', 0, -0.013, 0.239, w * 0.821, 0.117, cream);
      });
      tubes(last.a + 0.529, 0.052, 1.883, 0.847, 'OPEN', lit.red);
      panel(last.b - 0.404, last.b - 0.103, 0.054, 1.003, 1.367, cream);
      line('TAKEOUT', last.b - 0.252, 0.042, 1.211, 0.25, 0.059, paint.red);
      break;
    case '415': {
      const u = mid(first),
        s = first.b - first.a;
      for (const p of [a + 0.066, b - 0.159]) {
        for (let k = 0; k < 3; k++)
          stile(p + 0.044 * k, -0.098, 0.144, p + 0.044 * k + 0.039, 0.017, z, k === 1 ? coffee : biscuit);
      }
      // Hand-painted galloping horse from the tea shop window.
      const path = (points, t) => {
        for (let i = 1; i < points.length; i++) {
          const [x0, h0] = points[i - 1],
            [x1, h1] = points[i];
          tube(v(u + x0 * s, 0.046, h0), v(u + x1 * s, 0.046, h1), t, cream, 4);
        }
      };
      path(
        [
          [-0.42, 1.22],
          [-0.32, 1.441],
          [-0.179, 1.525],
          [0.071, 1.439],
          [0.183, 1.602],
          [0.246, 1.784],
          [0.39, 1.62],
        ],
        0.053,
      );
      path(
        [
          [-0.23, 1.452],
          [-0.14, 1.365],
          [0.091, 1.288],
          [0.189, 1.483],
          [0.266, 1.751],
        ],
        0.041,
      );
      path(
        [
          [0.137, 1.386],
          [0.259, 1.319],
          [0.361, 1.122],
        ],
        0.029,
      );
      path(
        [
          [0.116, 1.351],
          [0.181, 1.188],
          [0.287, 1.123],
        ],
        0.033,
      );
      path(
        [
          [-0.178, 1.394],
          [-0.266, 1.093],
          [-0.359, 0.973],
        ],
        0.032,
      );
      path(
        [
          [-0.128, 1.343],
          [-0.119, 1.082],
          [-0.257, 0.932],
        ],
        0.033,
      );
      break;
    }
    case '411':
      for (const p of panes) {
        const n = Math.max(3, Math.floor((p.b - p.a) / 0.333));
        for (let j = 0; j < n; j++) {
          const u = p.a + ((j + 0.5) * (p.b - p.a)) / n,
            z = 0.638 + 0.219 * (j % 3),
            m = [paint.aqua, paint.maroon, paint.mango, paint.blue, paint.white][j % 5];
          panel(u - 0.118, u + 0.122, 0.066, z, z + 0.24, m);
          ellipse(u, 0.059, z + 0.126, 0.192, 0.192, ink, 12);
          ellipse(u, 0.057, z + 0.126, 0.049, 0.049, cream, 8);
          panel(u - 0.087, u + 0.088, 0.055, z + 0.253, z + 0.28, paint.ivory);
        }
      }
      for (const u of [a + 0.365, b - 0.366]) {
        B(u - 0.132, -0.049, z - 0.126, u + 0.134, 0.052, z, ink);
        under(u - 0.11, u + 0.109, -0.042, 0.046, z - 0.127, lit.white, true);
      }
      break;
    case '403':
      for (const p of [a + 0.084, b - 0.163]) stripedStone(p, p + 0.135, 0.163, z, stone, cream);
      tubes(first.a + 0.513, 0.036, 1.989, 0.834, 'OPEN', lit.red);
      break;
    case '401':
      blade(b - 0.197, z - 0.18, 0.893, 0.48, cream, (w, h) =>
        line('TATTOO', 0, -0.012, h * 0.511, w * 0.839, 0.149, ink, 0),
      );
      // Security head box and the rolled shutter stopped above the display.
      B(first.a - 0.056, -0.162, z - 0.119, last.b + 0.064, -0.006, z, paint.black);
      for (let u = z - 0.168; u > 2.142; u -= 0.055) rail(first.a, -0.028, u, last.b, 0.062, u + 0.047, satin);
      for (const u of [first.a, last.b]) stile(u - 0.034, -0.039, 0.201, u + 0.034, 0.066, z - 0.114, ink);
      break;
    case '399':
      for (const u of [a + 0.041, b - 0.203]) {
        B(u, -0.11, 0.177, u + 0.16, 0.026, z, paint.rose);
        for (let h = 0.312; h < z; h += 0.201) panel(u, u + 0.16, -0.116, h, h + 0.012, paint.maroon);
      }
      B(a + 0.051, -0.142, z - 0.272, b - 0.049, 0.044, z, paint.rose);
      for (let j = 0; j < 4; j++)
        ellipse(a + 0.713 + w * 0.229 * j, -0.152, z - 0.149, 0.089, 0.092, lit.white, 9);
      break;
    case '395':
      for (let j = 0; j < 10; j++) {
        const u = first.a + 0.06 + ((first.b - first.a - 0.12) * j) / 9;
        panel(u - 0.008, u + 0.008, 0.022, 0.231, 2.382, iron);
      }
      for (let j = 0; j < 5; j++) {
        const u = last.b - 0.304,
          h = 0.65 + j * 0.287,
          m = [satin, paint.maroon, ink, paint.cream, paint.sky][j];
        ellipse(u, 0.036, h, 0.391, 0.093, m, 11);
        ellipse(u, 0.05, h + 0.061, 0.235, 0.174, m, 12);
      }
      break;
    case '393':
      ring(mid(first), 0.04, 1.518, 0.432, 0.422, lit.rose, 0.025, 21);
      line('XOXO', mid(first), 0.03, 1.511, 0.626, 0.171, lit.white);
      break;
    case '387':
      panel(first.a + 0.092, first.a + 0.709, 0.038, 0.574, 1.479, paint.violet);
      line('Spice', first.a + 0.395, 0.032, 1.258, 0.528, 0.129, cream, 3);
      for (let k = 0; k < 5; k++)
        panel(first.a + 0.197, first.a + 0.569, 0.03, 0.729 + k * 0.069, 0.754 + k * 0.069, cream);
      tubes(mid(last), 0.041, 1.843, 0.712, 'OPEN', lit.red);
      break;
    case '383':
      for (const p of [first, last]) menu(mid(p), 0.043, 0.723, 0.659, 1.388, paint.yellow);
      break;
    case '381':
      for (const { a: l, b: r } of panes) {
        panel(l + 0.046, r - 0.049, 0.061, 0.416, 0.854, paint.wine);
        for (let j = 0; j < 4; j++) {
          const u = l + ((r - l) * (j + 0.5)) / 4;
          ellipse(u, 0.051, 0.639, 0.319, 0.186, cream, 11);
          ellipse(u, 0.046, 0.639, 0.257, 0.14, coffee, 10);
        }
      }
      break;
    case '396': {
      // April 2026 street check from 396: the old full-coverage BIA
      // graphics are gone. Keep the printer visible through clear glass.
      for(const c of panes){
        const l=c.a+.055,r=c.b-.059,m=(l+r)*.5,wide=r-l;
        for(const u of [l-.047,r+.012])stile(u,-.047,.248,u+.041,.042,z,satin);
        rail(l-.033,-.041,.333,r+.037,.037,.416,satin);
        if(c===first){
          ring(m,.209,1.975,.387,.151,lit.blue,.018,28);
          line('Open',m,.195,1.973,.551,.149,lit.red,4,.008,.104);
          for(const u of [m-.226,m+.231])pipe(u,.26,2.113,z-.045,.008,iron,4);
          for(const u of [l+.104,l+.312,l+.523]){
            B(u,.589,.366,u+.159,.808,.844,cream);
            panel(u+.025,u+.116,.587,.567,.612,ink);
          }
        }else{
          const hi=Math.min(z-.118,2.431);
          B(l,.184,1.496,r,.20,hi,printPaper);
          for(const [j,word]of ['COPY   PRINT','BINDERY','DIGITAL PRINT','LARGE FORMAT'].entries())
            line(word,m,.179,hi-.15-j*.196,wide*.887,.118,ink,1);
          for(let k=0;k<4;k++){
            const x=l+.089+k*.197;
            B(x,.561,.416,x+.17,.785,.978+k*.042,k%2?cream:paint.ivory);
            B(x+.044,.535,.531,x+.134,.561,.669,k%2?paint.blue:paint.scarlet);
          }
        }
      }
      for(const p of [a+.011,b-q.pier+.015])panel(p,p+q.pier-.031,-.069,.171,z-.12,cream);
      break;
    }
    case '412':
      menu(last.a + 0.409, 0.061, 0.689, 0.672, 1.079, paint.indigo);
      for (const d of [first.a, first.b - 0.089]) stile(d, -0.036, 0.153, d + 0.089, 0.017, z, coffee);
      break;
    case '417':
      for (const p of [first.a + 0.167, first.b - 0.165])
        chinese('中國工藝品', p, -0.038, 1.471, 0.173, 1.391, brass, true);
      break;
    case '425–427':
      for (const { a: l, b: r } of panes) {
        panel(l + 0.017, r - 0.018, 0.047, 0.342, 0.774, paint.bronze);
        for (let i = 0; i < 6; i++)
          panel(l + ((r - l) * i) / 6 + 0.018, l + ((r - l) * i) / 6 + 0.029, 0.041, 0.352, 0.774, biscuit);
      }
      break;
    case '435':
      for (let k = 0; k < 8; k++) {
        const y = 2.271 - k * 0.051;
        panel(last.a + 0.036, last.b - 0.044, 0.261, y, y + 0.048, biscuit);
      }
      tubes(mid(first), 0.033, 2.01, 0.704, 'OPEN', lit.mint);
      break;
    case '311':
      // Sliding grille inside the glazing. Keep the door on the south
      // side and leave the approach open up to its actual pull.
      B(first.a,-.236,z-.232,last.b,.051,z+.003,satin);
      rail(first.a,-.244,z-.241,last.b,-.133,z-.209,lead);
      for(const c of cells){
        const l=c.a+.058,r=c.b-.051,y=c.depth+.117;
        const count=Math.max(3,Math.round((r-l)/.193));
        for(let j=0;j<18;j++){
          const h=.365+j*.111;
          rail(l,y,h,r,y+.021,h+.016,satin);
          for(let k=0;k<count;k++){
            const u=l+(k+(j%2?.712:.211))*(r-l)/count;
            panel(u-.007,u+.007,y-.002,h,h+.115,satin);
          }
        }
      }
      for (let y = 0.521; y < 1.3; y += 0.224)
        for (let k = 0; k < 7; k++) {
          const u = last.a + 0.112 + ((last.b - last.a - 0.218) * k) / 6;
          panel(u - 0.041, u + 0.041, 0.259, y, y + 0.094, paint.indigo);
          ring(u, 0.248, y + 0.091, 0.026, 0.028, brass, 0.008, 9);
        }
      break;
    case '309':
      stripes(a+.084,b-.072,z+.029,cream,green,.255,.717);
      B(a+.102,-.733,z-.297,b-.119,-.601,z-.246,iron);
      for(let u=a+.183;u<b-.176;u+=.187){
        pipe(u,-.687,z-.338,z-.289,.022,brass,5);
        pipe(u,-.687,z-.393,z-.332,.039,lit.gold,7);
      }
      for (const p of [a, b - 0.226]) stripedStone(p, p + 0.226, 0.143, z, coffee, limestone);
      chinese('雲吞魚片牛丸粉麵', mid(last), 0.063, 1.732, (last.b - last.a) * 0.92, 0.179, paint.red);
      menu(last.b - 0.438, 0.042, 0.619, 0.623, 0.813, paint.red);
      menu(first.a + 0.388, 0.048, 0.644, 0.598, 0.78, paint.leaf);
      for (const p of panes) {
        panel(p.a + 0.013, p.b - 0.014, 0.041, 0.54, 0.619, green);
        panel(p.a + 0.013, p.b - 0.014, 0.041, 0.469, 0.521, paint.mango);
      }
      break;
    case '307':
      B(a + 0.061, -0.394, z - 0.063, b - 0.053, 0.067, z + 0.038, paint.ink);
      // Wainscot terminates at the last mullion, never across the recessed door.
      for (const { a: l, b: r } of panes)
        for (let u = l + 0.036; u + 0.032 < r - 0.024; u += 0.111)
          stile(u, -0.19, 0.117, u + 0.032, -0.069, 0.545, paint.black);
      for (const p of [first.a + 0.187, first.a + 0.711, first.a + 1.219]) {
        tube(v(p, -0.161, z - 0.043), v(p, -0.173, z - 0.241), 0.012, iron, 4);
        pipe(p, -0.174, z - 0.494, z - 0.241, 0.105, lit.gold, 8);
        pipe(p, -0.174, z - 0.548, z - 0.482, 0.11, ink, 8);
      }
      menu(last.b - 0.361, 0.049, 1.126, 0.523, 0.866, paint.red);
      break;
    case '305':
      blueNeon(mid(last), -0.038, 1.977, 1.143);
      for (let j = 0; j < 5; j++) {
        const y = 0.682 + j * 0.193;
        rail(last.a + 0.077, 0.287, y, last.b - 0.074, 0.48, y + 0.021, satin);
        for (let k = 0; k < 4; k++) {
          const u = last.a + 0.191 + ((last.b - last.a - 0.392) * k) / 3;
          for (const sign of pair)
            ring(u + sign * 0.074, 0.291, y + 0.088, 0.066, 0.042, j % 2 ? brass : ink, 0.009, 9);
          panel(u - 0.022, u + 0.023, 0.291, y + 0.061, y + 0.075, ink);
        }
      }
      break;
    case '303':
      blade(a + 0.219, top - 0.204, 1.307, 1.283, paint.cream, (w, h) => {
        line('HONG KONG', 0, -0.011, 0.866, w * 0.815, 0.199, paint.wine, 1);
        line('HAIR DESIGN', 0, -0.011, 0.463, w * 0.749, 0.144, paint.indigo, 2);
      });
      break;
    case '318':
      menu(first.a + 0.453, 0.063, 0.767, 0.779, 1.193, paint.wine);
      menu(first.b - 0.521, 0.058, 0.713, 0.773, 1.158, coffee);
      tubes(mid(last), 0.024, 1.977, 1.089, 'OPEN', lit.red);
      break;
    case '322':
      menu(mid(first), 0.052, 0.713, 0.962, 1.263, green);
      line('VIETNAMESE SANDWICH', mid(first), 0.038, 2.147, first.b - first.a - 0.101, 0.117, paint.red);
      for (let k = 0; k < 2; k++) {
        const p = first.a + 0.389 + 0.749 * k;
        tray(p, -0.289, 0.147, 0.692, k ? biscuit : ochre, k ? paint.red : paint.mango);
        if (!k) tray(p + 0.058, -0.281, 0.444, 0.636, biscuit, paint.orange);
      }
      for (let k = 0; k < 4; k++) {
        const p = last.a + 0.239 + k * 0.302;
        rod(v(p, 0.243, 0.851), v(p + 0.183, 0.266, 1.207), 0.052, biscuit, 7);
        for (let j = 1; j < 4; j++)
          panel(p + 0.036 * j, p + 0.036 * j + 0.086, 0.203, 0.849 + 0.071 * j, 0.871 + 0.071 * j, cream);
      }
      break;
    case '324':
      B(a + 0.088, -0.446, z - 0.419, b - 0.083, 0.064, z + 0.018, paint.bronze);
      chinese('花旗參', a + w * 0.219, -0.462, z - 0.201, w * 0.269, 0.243, lit.gold);
      line('HEALTH SUPPLEMENTS', a + w * 0.635, -0.463, z - 0.203, w * 0.488, 0.137, lit.gold, 2);
      for (const p of [first.a + 0.241, first.b - 0.231, last.b - 0.252]) {
        for (const sign of pair) {
          const z = 0.497 + 0.461 * (sign + 1);
          panel(p - 0.104, p + 0.103, 0.053, z, z + 0.337, paint.red);
          ellipse(p, 0.044, z + 0.179, 0.139, 0.126, paint.gold, 12);
        }
      }
      break;
    case '326':
      stripes(a + 0.076, b - 0.076, z + 0.031, paint.mango, paint.yellow, 0.129, 0.455);
      for (const p of panes) {
        const m = mid(p);
        for (let j = 0; j < 3; j++)
          for (let k = 0; k < 3; k++) {
            const x = m + (k - 1) * 0.192,
              y = 0.932 + j * 0.296;
            panel(
              x - 0.081,
              x + 0.081,
              0.128,
              y,
              y + 0.263,
              [paint.blue, paint.red, paint.green, paint.black, paint.rose][j + k],
            );
            panel(x - 0.061, x + 0.041, 0.123, y + 0.173, y + 0.21, cream);
          }
      }
      break;
    case '328':
      tubes(mid(first), 0.045, 2.113, Math.min(1.623, first.b - first.a - 0.113), 'GOT DUMPLING?', lit.mint);
      menu(first.a + 0.412, 0.042, 0.756, 0.634, 1.004, paint.wine);
      for (const p of panes) {
        panel(p.a + 0.015, p.b - 0.012, 0.062, 0.352, 0.887, green);
        line('DUMPLING HOUSE', mid(p), 0.049, 0.641, p.b - p.a - 0.176, 0.119, cream, 1);
      }
      blade(b - 0.242, top + 0.563, 1.184, 2.944, paint.red, (w, h) => {
        chinese('東方餃子樓', 0, -0.009, h * 0.556, w * 0.727, h * 0.788, lit.white, true);
        line('328', 0, -0.011, 0.271, w * 0.549, 0.188, lit.yellow);
      });
      break;
    case '332':
      for (const p of [a + 0.49, b - 0.49]) {
        rod(v(p, -0.067, z + 0.017), v(p, -0.617, z + 0.031), 0.018, ink, 5);
        pipe(p, -0.531, z - 0.634, z - 0.026, 0.18, lit.red, 10);
        for (const d of [0.056, 0.582]) pipe(p, -0.531, z - d - 0.041, z - d, 0.192, ink, 9);
      }
      menu(last.b - 0.492, 0.061, 0.752, 0.63, 1.193, paint.red);
      break;
    case '334':
    case '336':
    case '356': {
      const p = mid(last),
        width = Math.min(last.b - last.a - 0.099, 1.704);
      if (no === '334') break;
      if(no==='356'){
        // The 2026 shutter covers the whole window left of the door.
        // Shelving and stored goods remain in the interior.
        for(const p of [first.a+.199,first.b-.243]){
          B(p-.123,.182,.423,p+.127,.463,1.563,paint.bronze);
          for(let h=.502;h<1.63;h+=.261){
            B(p-.151,.161,h,p+.143,.475,h+.038,zinc);
            for(const d of [-.092,0,.091]){
              pipe(p+d,.246,h+.039,h+.167,.033,cream,6);
              ellipse(p+d,.212,h+.106,.045,.046,paint.red,6);
            }
          }
        }
      }
      if (no === '336') shade(a + 0.046, b - 0.022, -0.039, z, 0.781, 0.224, paint.scarlet, cream);
      if(no==='356'){
        // Store the inferred clothing rail behind the shutter, clear
        // of the window counter, till and recessed doorway.
        place(v(0,2.814,.024),v(1,0,0),()=>{
          const left=p-width*.471,right=p+width*.459;
          for(const u of [left+.049,right-.049]){
            B(u-.083,-.239,.141,u+.084,-.02,.202,ink);
            B(u-.019,-.175,.177,u+.019,-.13,1.196,zinc);
          }
          B(left,-.176,1.17,right,-.131,1.214,iron);
          // Separate shirt fronts and backs hang from the two shoulders.
          // The darker jersey has full raglan sleeves and ribbed cuffs,
          // the visitor tee has a short sleeve and a dipped hem.
          for(const [x,z,w,tone,jersey] of [
            [left+.346,.468,.433,paint.red,true],
            [right-.353,.517,.459,paint.white,false]
          ]){
            ring(x,-.155,1.155,.039,.052,brass,.009,8);
            const edge=jersey?cream:paint.red;
            for(const sign of [-1,1])
              rod(v(x,-.149,1.11),v(x+sign*w*.472,-.149,1.01),.012,brass,4);
            const cloth=(s,h,back=false)=>{
              const waist=h<.72?.416:.391;
              const x0=x+s*w*waist+(jersey?-.024:.015)*(1-h);
              const pleat=.009*Math.sin(8*s+5*h)+.004*Math.cos(15*s-h);
              return v(x0,(back?-.114:-.202)+pleat,h-.026*Math.abs(s)*(h>.94?1:.284));
            };
            for(const [b,t] of [[z,z+.037],[z+.037,.733],[.733,1.063]]){
              for(let k=0;k<6;k++){
                const a=k/3-1,c=(k+1)/3-1;
                quad(cloth(a,b),cloth(c,b),cloth(c,t),cloth(a,t),b===z&&jersey?edge:tone);
                quad(cloth(c,b,true),cloth(a,b,true),cloth(a,t,true),cloth(c,t,true),tone);
                if(b===z)quad(cloth(c,b),cloth(a,b),cloth(a,b,true),cloth(c,b,true),tone);
                if(t===1.063)quad(cloth(a,t),cloth(c,t),cloth(c,t,true),cloth(a,t,true),tone);
              }
              for(const q of [-1,1]){
                const l=cloth(q,b,q<0),r=cloth(q,b,q>0);
                quad(l,r,cloth(q,t,q>0),cloth(q,t,q<0),tone);
              }
            }
            for(const sign of [-1,1]){
              const far=x+sign*w*(jersey?.674:.636), drop=jersey?(sign>0?.674:.629):.873;
              const arm=(u,back=false)=>{
                const p=x+sign*w*.345;
                const cx=p+(far-p)*u,w0=.058-u*(jersey?.017:.004);
                const y=(back?-.107:-.203)+sign*u*.011,h=1.007+u*(drop-1.007);
                return [v(cx-w0,y,h-sign*.031),v(cx+w0,y,h+sign*.031)];
              };
              for(const [u,t] of [[0,.825],[.825,1]]){
                const [a,b]=arm(u),[c,d]=arm(t),[A,C]=arm(u,true),[D,E]=arm(t,true);
                const m=u?edge:tone;
                quad(a,c,d,b,m);quad(C,E,D,A,m);
                quad(A,D,c,a,m);quad(b,d,E,C,m);
                if(t===1)quad(c,D,E,d,m);
                if(!u)quad(a,b,C,A,m);
              }
            }
            ellipse(x,-.216,1.052,.144,.051,edge,10);
            ellipse(x,-.221,1.056,.107,.039,ink,10);
            if(jersey){
              line('CANADA',x,-.223,.916,w*.662,.059,cream,1);
              line('67',x,-.22,.746,w*.465,.199,cream,3);
            }else{
              for(const sign of [-1,1]){
                tri(v(x,-.219,.801),v(x+sign*.068,-.219,.946),v(x+sign*.087,-.219,.818),paint.red);
                tri(v(x,-.219,.792),v(x+sign*.062,-.219,.897),v(x+sign*.146,-.219,.873),paint.red);
              }
              tri(v(x-.046,-.219,.838),v(x+.046,-.219,.838),v(x,-.219,.981),paint.red);
              panel(x-.008,x+.008,-.219,.749,.854,paint.red);
              line('TORONTO',x,-.219,.67,w*.628,.051,paint.red,1);
            }
          }
        });
        break;
      }
      for (let k = 0; k < 4; k++) {
        // Four bags must fit between both entrance stiles on the
        // 1.12 m display at 336. Moving the whole set to one side
        // clears one leaf only by impinging on the opposite leaf.
        const x = p+width*.245*(k-1.5),
          half=.109,
          c = [paint.wine, ink, paint.blue, paint.red][k];
        B(x - half, -0.182, 0.447, x + half, 0.019, 0.814, c);
        casing(x - half+.005, x + half-.005, -0.187, 0.46, 0.79, ink, 0.019);
        arc(x, -0.144, 0.811, 0.067, 0.078, 0.012, iron, 8);
        panel(x - 0.09, x + 0.091, -0.191, 0.544, 0.636, cream);
      }
      const shelf=.504;
      B(p - width * shelf, -0.251, 0.389, p + width * shelf, 0.013, 0.444, coffee);
      for (const s of pair)
        B(p + s * width * 0.433 - 0.028, -0.236, 0.139, p + s * width * 0.433 + 0.027, -0.167, 0.394, iron);
      break;
    }
    case '338':
      menu(mid(first), 0.038, 0.884, 0.739, 1.129, paint.red);
      menu(mid(last), 0.037, 0.835, 0.626, 1.007, paint.wine);
      panel(first.a + 0.118, first.b - 0.098, 0.032, 2.112, 2.358, paint.red);
      line('OPEN', mid(first), 0.027, 2.231, 0.697, 0.174, lit.gold);
      break;
    case '340':
      blueNeon(mid(first), 0.012, 1.708, 1.5);
      break;
    case '346':
      B(x - 2.663, -1.471, z - 0.151, x + 2.662, 0.162, z + 0.047, iron);
      B(x - 2.703, -1.52, z + 0.035, x + 2.707, -1.284, z + 0.267, stone);
      for (const p of [x - 2.389, x + 2.389]) {
        rod(v(p, -1.412, z + 0.242), v(p, -0.077, z + 1.293), 0.028, zinc, 7);
        under(p - 0.162, p + 0.162, -1.208, -0.947, z - 0.157, lit.white, true);
      }
      for (const p of [a + 0.116, b - 0.448]) stripedStone(p, p + 0.336, 0.149, z, limestone, stone);
      break;
    case '386':
    case '406–408': {
      const p = mid(last),
        w = last.b - last.a - 0.181;
      tube(v(p - w * 0.5, -0.262, 0.344), v(p + w * 0.5, -0.262, 0.344), 0.024, satin, 6);
      for (let k = 0; k < 7; k++) {
        const x = p - w * 0.441 + k * w * 0.147,
          m = [paint.mango, paint.leaf, paint.red, paint.ivory, paint.sky, paint.violet, paint.blue][k];
        pipe(x, -0.227, 0.216, 0.996 + (k % 3) * 0.146, w * 0.072, m, 8);
        pipe(x, -0.227, 0.992 + (k % 3) * 0.146, 1.014 + (k % 3) * 0.146, w * 0.042, ink, 7);
      }
      for (let j = 0; j < 9; j++)
        stile(
          first.a + 0.031 + (j * (first.b - first.a - 0.061)) / 8,
          -0.018,
          0.224,
          first.a + 0.048 + (j * (first.b - first.a - 0.061)) / 8,
          0.032,
          z - 0.127,
          satin,
        );
      break;
    }
    case '390': {
      const d=cells[0];
      const a=first.a+.061,b=first.b-.047;
      B(a,-.018,.154,b,.059,.637,stone);
      for(let h=.224;h<.627;h+=.087)panel(a,b,-.023,h,h+.009,ink);
      for(const u of [a,mid(first),b])stile(u-.032,-.039,.614,u+.031,.121,z-.038,iron);
      line('390',mid(d),d.depth-.035,2.257,.764,.287,lit.white,1,.011);
      // Paired seafood neon panels in the projecting right display at 390.
      const path = (x, pts, m) => {
        for (let j = 1; j < pts.length; j++) {
          const p = pts[j - 1],
            q = pts[j];
          tube(v(x + p[0], 0.03, p[1]), v(x + q[0], 0.03, q[1]), 0.012, m, 4);
        }
      };
      const p = mid(first) - .734,
        u = mid(first) + .734;
      for (const v of [p, u]) casing(v - 0.494, v + 0.493, 0.036, 0.575, 1.914, lit.mint, 0.014);
      path(
        p,
        [
          [-0.31, 0.728],
          [-0.229, 0.88],
          [-0.107, 0.934],
          [0.065, 1.213],
          [0.155, 1.381],
          [0.265, 1.604],
          [0.194, 1.738],
          [0.09, 1.622],
          [0.14, 1.514],
          [-0.123, 1.349],
          [-0.218, 1.24],
          [-0.304, 1.04],
          [-0.31, 0.728],
        ],
        lit.red,
      );
      for (let j = 0; j < 4; j++)
        path(
          p,
          [
            [-0.319 + j * 0.061, 1.349 + j * 0.096],
            [-0.235 + j * 0.077, 1.232 + j * 0.066],
            [-0.146 + j * 0.07, 1.212 + j * 0.061],
          ],
          lit.white,
        );
      path(
        u,
        [
          [-0.319, 0.819],
          [-0.297, 1.035],
          [-0.151, 1.298],
          [0.111, 1.416],
          [0.238, 1.529],
          [0.108, 1.628],
          [0.282, 1.799],
          [0.372, 1.627],
          [0.324, 1.416],
          [0.231, 1.194],
          [0.178, 0.971],
          [0.048, 0.814],
          [-0.119, 0.773],
          [-0.319, 0.819],
        ],
        lit.yellow,
      );
      for (let j = 0; j < 2; j++) ring(u - 0.175 + j * 0.118, 0.018, 0.976, 0.045, 0.058, lit.red, 0.014, 9);
      arc(u - 0.126, 0.022, 0.861, 0.132, 0.051, 0.012, lit.red, 9, 3.142, 6.281);
      break;
    }
    case '388': {
      const door=cells[1],l=first.a+.074,r=first.b-.083;
      // Etched privacy band with two stepped key borders; the
      // restaurant's tall bronze security bars continue above it.
      B(door.b-.009,-.073,.189,door.b+.126,.105,z,paint.black);
      for(const p of [door.a+.287,door.b-.284])pipe(p,.348,z-.119,z-.072,.105,lit.white,9);
      // CBRE, 388 Spadina, pp. 1,4,5: one uninterrupted sheet,
      // a fine grille behind it, stepped fret and an opaque lower band.
      // Leave the glass face clear to reflect the street over the etching.
      for(let k=0;k<=23;k++){
        const u=l+.034+k*(r-l-.068)/23;
        stile(u-.006,.16,1.283,u+.007,.184,z-.103,lead);
      }
      B(l,.156,1.921,r,.189,1.947,lead);
      panel(l,r,.118,.482,1.298,paint.ivory);
      for(let k=0;k<7;k++){
        const u=1.298+.018*k;
        panel(l,r,.119,u,u+.016-k*.002,cream);
      }
      for(const [p,q]of [[l,l+.042],[r-.042,r]])B(p,.097,.441,q,.171,z-.074,iron);
      const neon=r-.486;
      ellipse(neon,.052,2.217,.648,.336,paint.bottle,18);
      ring(neon,.044,2.217,.307,.153,lit.red,.016,23);
      line('OPEN',neon,.036,2.217,.434,.117,lit.white,2,.006);
      for(const [sign,o] of [[1,l],[-1,r]]){
        for(const [s,k] of [[1,.536],[-1,1.256]]){
          let a=o+sign*.058,b=k;
          for(const [dx,dz] of [[.22,0],[0,.096],[-.168,0],[0,.063],[.077,0],[0,-.127],[-.073,0]]){
            tube(v(a,.101,b),v(a+dx*sign,.101,b+s*dz),.009,iron,4);
            a+=dx*sign;b+=s*dz;
          }
        }
      }
      for(const z of [.537,1.256])panel(l+.39,r-.39,.106,z,z+.014,iron);
      line('388',door.a+.464,door.depth-.039,2.268,.458,.254,lit.white,1,.009);
      for(const z of [.698,.893,1.096,1.325])
        panel(door.a+.119,door.a+.696,door.depth-.04,z,z+.111,z>.9?paint.blue:paint.red);
      break;
    }
    case '452':
    case '448':
      // On 452 both outside bays are doors. Centre the cover over
      // the structural pier so it cannot intrude into either vestibule.
      for (const p of [a + .101, b - .101]) stile(p - .074,-.127,.14,p + .074,.074,z,paint.ink);
      for (let j = 0; j < 3; j++) {
        const p = first.a + 0.273 + 0.337 * j;
        panel(p - 0.144, p + 0.14, 0.052, 0.639, 0.979, paint.white);
        panel(p - 0.122, p + 0.119, 0.049, 0.711, 0.951, [paint.red, paint.blue, ink][j]);
      }
      break;
  }
}
