import {canopy438,angledDisplay,pinnedFlags} from './oxford-shops.js';
import { south315 } from './darcy-south.js';
import { addReveals, terraces } from './darcy.js';
import {
  group,
  perimeter,
  plate,
  span,
  v,
  B,
  M,
  quad,
  tri,
  rod,
  pipe,
  panel,
  under,
  side,
  line,
  chinese,
  satin,
  stone,
  paint,
  wall,
  lights,
  ledge,
  casing,
  glass,
  outerGlass,
  ash,
  glow,
  limestone,
  tar,
  fir,
  maple,
  oak,
  iron,
  brass,
  cream,
  lead,
  zinc,
  pair,
  ink,
  arc,
  ellipse,
  arch,
  concrete,
  enamel,
  flood,
  emitter,
} from './detail.js';
import { baysByWall } from './plan.js';
import { storefront } from './retail.js';
import { sash } from './upper.js';
import { entrance, doorLeaf, backWall } from './blocks.js';

const butter = new M(0xdcb37b, 0.0215),
  oxidized = new M(0x51857c, 0.43),
  sand = new M(0xe1d3b8, 0.0216);
function windowBand(a, b, z, t, m, trim, bars, wing = false) {
  const offset = Math.min(wing ? 0.25 : 0.171, (b - a) * 0.113);
  const l = a + offset,
    r = b - offset,
    low = z + (t - z) * (wing ? 0.295 : 0.196),
    high = t - (t - z) * (wing ? 0.177 : 0.156);
  panel(a, l, 0, z, t, m);
  panel(r, b, 0, z, t, m);
  panel(l, r, 0, z, low, m);
  panel(l, r, 0, high, t, m);
  lights(l, r, low, high, bars, trim, 0, 0.814);
  casing(l, r, 0.038, low, high, trim, 0.066);
  for (let j = 1; j < bars; j++) {
    const x = l + ((r - l) * j) / bars;
    panel(x - 0.027, x + 0.027, 0.029, low, high, trim);
  }
  panel(l, r, 0.027, high - 0.486, high - 0.414, trim);
  if (!wing) ledge(l - 0.038, r + 0.038, 0.078, low - 0.089, 0.101, sand);
}
function balconies(x, y, r, theta, first, top, m) {
  const at = (angle, t, h) => v(x + t * Math.cos(angle), y + t * Math.sin(angle), h);
  for (let k = 0; k < 2; k++) {
    const bottom = first + ((top - first) * k) / 2,
      t = first + ((top - first) * (k + 1)) / 2;
    for (let j = 0; j < 14; j++) {
      const p = theta + Math.PI * (j / 14 - 0.5),
        q = p + Math.PI / 14;
      const u = at(p, r, bottom),
        v1 = at(q, r, bottom);
      quad(u, v1, at(q, r, bottom + 1.149), at(p, r, bottom + 1.149), m);
      quad(u, v1, at(q, 0.03, bottom), at(p, 0.03, bottom), concrete);
      quad(
        at(p, r, bottom + 1.149),
        at(q, r, bottom + 1.149),
        at(q, r - 0.156, bottom + 1.149),
        at(p, r - 0.156, bottom + 1.149),
        limestone,
      );
      for (const h of [bottom - 0.062, bottom + 1.136]) rod(at(p, r + 0.028, h), at(q, r + 0.028, h), 0.045, lead, 5);
      if (j === 3 || j === 11) rod(at(p, r - 0.223, bottom + 1.08), at(p, r - 0.223, t), 0.061, oxidized, 5);
      if (k === 1) {
        tri(at(p, r, t), at(q, r, t), at(p, 0, t), concrete);
        quad(at(p, r, t - 0.285), at(q, r, t - 0.285), at(q, r, t + 0.903), at(p, r, t + 0.903), butter);
        rod(at(p, r + 0.006, t + 0.903), at(q, r + 0.006, t + 0.903), 0.063, stone, 5);
      }
    }
  }
}
// Sahar's own catalogue lists bags, luggage and perfume at 438, unit 4.
// Inferred display in three separate angled reveals. The glass and rear
// wall sit at .139 and .814. Narrow the returns to clear each bevel.
function saharReturn(i,w){
  const l=.284,r=w-.283,x=w*.5;
  B(l,.291,.65,r,.694,.773,fir);
  B(l-.01,.242,.772,r+.011,.727,.822,cream);
  if(i===5){
    // Two ribbed travel cases with individual wheel sets and extended grips.
    for(const [u,top,finish]of [[x-.341,1.57,paint.wine],[x+.318,1.748,paint.indigo]]){
      for(const side of [-1,1]){
        const p=u+.188*side;
        pipe(p,.392,.822,.884,.033,iron,6);
        B(p-.017,.573,top,p+.017,.605,top+.264,zinc);
      }
      B(u-.227,.325,.883,u+.227,.626,top,finish);
      B(u-.221,.303,.949,u+.222,.327,top-.056,finish);
      B(u-.211,.556,top+.249,u+.211,.617,top+.301,ink);
      for(let j=-2;j<=2;j++)B(u+.081*j-.009,.296,1.003,u+.081*j+.009,.317,top-.101,brass);
    }
  }else if(i===4){
    for(const p of [l+.055,r-.055])B(p-.012,.569,.82,p+.012,.593,1.937,brass);
    for(const [j,z] of [.822,1.242,1.581].entries()){
      if(j)B(l,.283,z-.037,r,.647,z,cream);
      for(const k of [-1,0,1]){
        const p=x+k*.201,h=z+.179+.031*((k+j+1)%3);
        B(p-.064,.334,z,p+.064,.494,h,[paint.indigo,paint.rose,wall.honey][(k+j+1)%3]);
        B(p-.036,.396,h,p+.036,.463,h+.052,brass);
        panel(p-.046,p+.045,.329,z+.039,z+.117,cream);
      }
    }
  }else{
    B(l+.023,.339,.822,x+.061,.669,1.195,maple);
    for(const [u,z,m] of [[l+.359,1.195,paint.bottle],[r-.323,.822,wall.brown]]){
      B(u-.226,.329,z,u+.226,.604,z+.334,m);
      B(u-.221,.31,z+.217,u+.221,.441,z+.368,m);
      B(u-.04,.299,z+.156,u+.037,.336,z+.24,brass);
      arc(u,.407,z+.353,.113,.084,.018,ink,9);
    }
  }
  B(l,.346,2.632,r,.535,2.733,iron);
  B(l+.047,.357,2.608,r-.048,.512,2.633,glow);
}
// The curved south-east corner is carried by two limestone piers. The two
// storeys above the third-floor band step back behind half-round balconies.
export function oxford(id, r, h) {
  group('438 Spadina · Kwong Fat Hong / 8 Oxford • 廣發行大廈 / ' + id);
  const cornice = 10.696;
  plate(r, cornice, ash);
  canopy438();
  perimeter(r, (w, i) => {
    if (i < 2 || i > 6) return backWall(id, r, i, w, cornice, 0);
    if (i === 6) {
      for (const q of baysByWall.get(id + '/6')) storefront(id, q, h);
      pinnedFlags(.167,3.212,-.141,3.031,7);
    } else if (i === 2) {
      const span = w / 5;
      for (let j = 0; j < 5; j++) {
        const a = span * j,
          b = a + span;
        if (j === 2) {
          for (const u of [a, a + span * 0.71]) sash(u, u + span * 0.29, 0.028, 4.165, sand, 'g', oxidized, stone);
          entrance(a + span * 0.29, a + span * 0.71, 0.024, 4.165, sand, oxidized, '8', 'g');
        } else sash(a, b, 0.024, 4.165, sand, 'g', oxidized, stone);
        B(a, -0.174, 0.036, a + 0.284, 0.245, 4.315, sand);
        B(a - 0.09, -0.252, 3.724, a + 0.383, 0.183, 4.22, limestone);
      }
    } else {
      windowBand(0, w, 0.024, 3.225, limestone, oxidized, 2);
      saharReturn(i,w);
      panel(0, w, 0, 3.225, 4.165, sand);
      angledDisplay(i,w);
      if(i===4){
        B(.24,-.463,3.674,w-.236,-.014,4.092,paint.white);
        line('438',w*.5,-.476,3.877,w*.575,.307,paint.black,2,.016);
      }
    }
    ledge(0, w, 0.231, 4.082, 0.173, sand);
    const bays = i === 6 ? 3 : i === 2 ? 5 : 1;
    for (let j = 0; j < bays; j++) {
      const a = (w * j) / bays,
        b = (w * (j + 1)) / bays;
      for (let k = 0; k < 2; k++) {
        const z = 4.257 + k * 3.122;
        windowBand(a, b, z, z + 3.122, butter, oxidized, bays > 1 ? 5 : 2);
      }
      if (bays > 1 || i === 3) B(a - 0.111, -0.146, 4.226, a + 0.147, 0.094, 10.438, sand);
    }
    ledge(0, w, 0.164, 10.398, 0.182, butter);
    ledge(0, w, 0.234, 10.575, 0.194, sand);
    if (i === 5 || i === 3)
      B(i === 3 ? -0.169 : w - 0.222, -0.178, 0.122, i === 3 ? 0.193 : w + 0.134, 0.14, 10.562, sand);
    if (i === 6) {
      B(0.142, -0.216, 3.527, 2.762, -0.117, 4.123, limestone);
      chinese('廣發行大廈', 1.412, -0.222, 3.867, 2.1, 0.27, iron);
      line('KWONG FAT HONG', 1.412, -0.228, 3.622, 2.108, 0.099, iron);
    }
  });
  const pent = [
    [97.15, -516.114],
    [123.23, -516.077],
    [124.712, -515.701],
    [125.423, -514.93],
    [125.71, -513.87],
    [125.634, -498.08],
    [97.143, -498.04],
  ];
  plate(pent, h, tar);
  perimeter(pent, (w, i) => {
    if (w < 1.933) {
      for (const z of [cornice, cornice + 3.57]) windowBand(0, w, z, z + 3.574, butter, oxidized, 2);
    } else {
      const n = [6, 1, 1, 1, 4, 7, 4][i];
      for (let j = 0; j < n; j++)
        for (let k = 0; k < 2; k++) {
          const a = (w * j) / n,
            b = (w * (j + 1)) / n,
            d = (h - cornice) / 2;
          windowBand(a, b, cornice + d * k, cornice + d * (k + 1), butter, oxidized, 3, true);
        }
    }
    ledge(0, w, 0.119, h - 0.171, 0.207, sand);
  });
  for (const x of [99.114, 103.91, 108.633, 113.494, 118.267])
    balconies(x, -516.094, 1.564, -Math.PI * 0.5, cornice, h, butter);
  for (const y of [-510.769, -506.305, -501.941]) balconies(125.67, y, 1.598, 0, cornice, h, butter);
  const towerX = 123.918,
    towerY = -514.403;
  const arcRing = Array.from({ length: 15 }, (_, i) => {
    const f = -Math.PI * 0.585 + (i * Math.PI * 0.67) / 14;
    return [towerX + 3.282 * Math.cos(f), towerY + 3.282 * Math.sin(f)];
  });
  for (let i = 1; i < arcRing.length; i++)
    span(arcRing[i - 1], arcRing[i], (w) => {
      for (const z of [cornice, cornice + 3.563]) {
        panel(0, w, 0, z, z + 0.759, butter);
        panel(0, w, 0, z + 2.883, z + 3.565, butter);
        lights(0, w, z + 0.759, z + 2.883, 1, oxidized, 0, 0.472);
        if (i % 2) B(-0.025, -0.048, z + 0.738, 0.038, 0.153, z + 2.876, oxidized);
      }
      panel(0, w, 0, h - 0.106, h + 1.144, butter);
      ledge(0, w, 0.109, h + 1.122, 0.108, stone);
    });
  plate(arcRing, h + 1.132, ash);
  for (const p of [arcRing[0], arcRing.at(-1)]) pipe(...p, cornice, h + 0.076, 0.149, sand);
  B(104.441, -510.44, h, 111.977, -504.72, h + 1.951, wall.sand);
  B(104.293, -510.61, h + 1.893, 112.137, -504.633, h + 2.059, zinc);
}
// The old back-of-house structure rises above the one-storey corner marquee.
// Its dark, fish-scale attic returns above the Cecil Street side of the club.
export function tavern(id, r, h) {
  if (id === 141254) {
    group('379 Spadina · Grossman’s Tavern · corner marquee and Cecil mural / ' + id);
    plate(r, h, ash);
    perimeter(r, (w, i) => {
      if (i === 2) {
        for (const q of baysByWall.get(id + '/2')) storefront(id, q, h);
      } else if (i === 16) {
        entrance(w * 0.5 - 0.844, w * 0.5 + 0.844, 0.041, 3.117, cream, satin, '379', 'g');
        for (const [a, b] of [
          [0, w * 0.5 - 0.844],
          [w * 0.5 + 0.844, w],
        ]) {
          panel(a, b, 0, 0, 3.134, wall.cream);
          for (let x = a + 0.094; x < b; x += 0.178) panel(x, x + 0.014, -0.011, 0.117, 3.143, lead);
          for (let z = 0.44; z < 2.331; z += 0.711) arc(a + 0.43, -0.034, z, 0.172, 0.346, 0.013, iron, 8);
        }
        ledge(0, w, 0.536, 2.94, 1.115, paint.ivory);
        for (let z = 3.015; z < 4.04; z += 0.198) panel(0, w, -0.543, z, z + 0.031, lead);
        panel(0, w, 0, 4.041, h, paint.ink);
        flood(w * 0.5, -0.116, 4.257);
      } else if (i === 13 || i === 11) {
        panel(0, w, 0, 0.031, h, paint.indigo);
        const scale = w / 8.211;
        for (let k = 0; k < 5; k++) panel(0.322, w - 0.344, -0.031, 1.484 + 0.196 * k, 1.504 + 0.196 * k, paint.sky);
        for (const [u, z, t, m] of [
          [0.7, 1.652, 3.468, paint.rose],
          [2.1, 2.136, 3.952, paint.sky],
          [3, 2.048, 3.824, paint.gold],
          [5.76, 1.689, 3.274, paint.ivory],
          [6.91, 2.223, 3.811, paint.orange],
        ]) {
          const x = u * scale;
          ellipse(x, -0.044, z, 0.577, 0.383, m, 16);
          panel(x + 0.226, x + 0.285, -0.051, z, t, m);
          arc(x + 0.517, -0.054, t - 0.333, 0.271, 0.346, 0.035, m, 9);
        }
        for (let k = 0; k < 14; k++) {
          const x = (w * (k + 0.43)) / 14;
          B(x - 0.1, -0.124, h - 0.25, x + 0.106, 0.026, h - 0.106, iron);
        }
        ledge(0, w, 0.215, h - 0.123, 0.221, paint.leaf);
        if (i === 13) {
          B(w - 2.039, -0.27, 2.477, w - 0.374, 0.033, 4.716, paint.bottle);
          casing(w - 1.997, w - 0.413, -0.285, 2.531, 4.672, cream, 0.044);
          line('Grossman’s', w - 1.195, -0.286, 4.11, 1.328, 0.196, cream, 4);
          line('dining', w - 1.195, -0.286, 3.425, 1.104, 0.208, paint.gold, 3);
          line('room', w - 1.195, -0.286, 3.163, 1.212, 0.211, paint.gold, 3);
        }
      } else panel(0, w, 0, 0.014, h, wall.ink);
    });
  } else {
    group('Grossman’s Tavern / mansard • attic dormers / ' + id);
    const gutter = 7.289;
    perimeter(r, (w, i) => {
      const n = [4, 3, 4, 3][i];
      for (let k = 0; k < n; k++) {
        const a = (w * k) / n,
          b = (w * (k + 1)) / n;
        if (i === 0 || i === 3) {
          panel(a, b, 0, 0.027, 5.44, paint.indigo);
          sash(a, b, 5.44, gutter, paint.indigo, 'w', paint.ivory, lead);
        } else {
          sash(a, b, 0.025, 3.841, wall.ink, 't', iron, limestone);
          sash(a, b, 3.841, gutter, wall.ink, 'w', iron, limestone);
        }
        const x = (a + b) / 2;
        B(x - 0.719, 0.072, gutter - 0.006, x + 0.722, 1.061, h - 0.173, iron);
        panel(x - 0.541, x + 0.548, 0.046, gutter + 0.139, h - 0.548, glass);
        panel(x - 0.527, x + 0.535, 0.024, gutter + 0.146, h - 0.574, paint.ivory);
        panel(x - 0.519, x + 0.531, 0.021, gutter + 0.734, gutter + 0.781, lead);
        arch(x, 0.021, h - 0.564, 0.52, 0.149, 0.184, iron, 12);
      }
      ledge(0, w, 0.191, gutter - 0.175, 0.148, paint.bottle);
      for (let k = 0; k < 13; k++) {
        const u = k / 13,
          t = (k + 1) / 13;
        quad(
          v(u * 0.896, u * 0.874, gutter + u * (h - gutter)),
          v(w - u * 0.896, u * 0.874, gutter + u * (h - gutter)),
          v(w - t * 0.896, t * 0.874, gutter + t * (h - gutter)),
          v(t * 0.896, t * 0.874, gutter + t * (h - gutter)),
          k % 2 ? lead : iron,
        );
      }
    });
    B(172.742, -624.284, h - 0.052, 180.161, -613.154, h + 0.062, lead);
    B(178.437, -619.668, h, 179.285, -618.178, h + 1.117, wall.brown);
    B(178.35, -619.756, h + 1.078, 179.387, -618.069, h + 1.222, stone);
  }
}

const cladding = new M(0xddd8c7, 0.0212),
  spandrel = new M(0x655d58, 0.351);
function towerRow(w, z, t, count, m, balcony) {
  const step = w / count;
  for (let j = 0; j < count; j++) {
    const a = j * step,
      b = a + step;
    if (step < 1.68) {
      panel(a, b, 0, z, t, m);
      continue;
    }
    const l = a + 0.184,
      u = b - 0.224;
    panel(a, l, 0, z, t, m);
    panel(u, b, 0, z, t, m);
    panel(l, u, 0, z, z + 0.573, m);
    panel(l, u, 0, t - 0.343, t, m);
    lights(l, u, z + 0.573, t - 0.343, 3, iron, 0, 0.849);
    casing(l, u, 0.044, z + 0.573, t - 0.345, iron, 0.063);
    panel(l + 0.081, l + 0.755, 0.026, z + 0.614, z + 1.236, spandrel);
    if (balcony && j > 0 && j < count - 1 && (j < 3 || j >= count - 3)) {
      B(a, -1.063, z - 0.08, b, 0.09, z + 0.162, stone);
      panel(a, b, -1.026, z + 0.16, z + 1.157, outerGlass);
      panel(a, b, -1.042, z + 1.121, z + 1.178, zinc);
      for (const p of [a, (a + b) / 2, b]) B(p - 0.023, -1.044, z + 0.134, p + 0.022, -0.98, z + 1.176, iron);
    }
  }
  ledge(0, w, 0.067, t - 0.151, 0.123, m);
}
// The west podium has no confirmed active shop roster. Fit the
// individual glazed divisions without assigning imaginary businesses.
// Furniture is illustrative. The corner vestibule remains open to view.
function podiumLight(p,q,k,gate,right){
  const x=(p+q)/2,w=q-p;
  const y=k===2?1.461:1.972;
  if(w<.316)return;
  for(const u of [p+.094,q-.094])B(u-.018,.672,3.519,u+.018,2.509,3.576,lead);
  B(p+.081,.677,3.487,q-.083,.826,3.553,glow);
  if(gate){
    if(right){
      for(let i=0;i<8;i++){
        const u=p+.112+i*(w-.224)/8;
        B(u,1.981,.303,u+.049,2.093,3.571,maple);
      }
      B(p+.132,1.166,.269,q-.134,1.866,1.076,fir);
      B(p+.087,1.131,1.064,q-.076,1.905,1.148,stone);
      B(x-.233,1.497,1.137,x+.206,1.621,1.517,ink);
      panel(x-.207,x+.169,1.491,1.188,1.477,lead);
      return;
    }
    B(p+.073,1.171,.277,q-.138,2.331,.743,wall.ox);
    B(p+.088,1.848,.741,q-.151,2.336,1.331,paint.wine);
    for(const u of [p+.481,q-.547]){
      pipe(u,.747,.271,.384,.303,lead);
      pipe(u,.747,.383,.951,.049,brass);
      pipe(u,.747,.941,1.016,.396,maple,16);
    }
    return;
  }
  if(right){
    B(p+.048,1.996,.278,q-.041,2.422,2.413,k%2?lead:maple);
    for(const z of [.637,.989,1.493,1.991]){
      B(p+.032,1.937,z,q-.036,2.351,z+.04,limestone);
      if(w>.66&&z<1.5)B(p+.099,1.992,z+.04,q-.112,2.263,z+.22,k===5?wall.rose:ash);
    }
    return;
  }
  if(k===0||k===5){
    const n=k?3:2;
    for(let i=0;i<n;i++){
      const u=p+.316+(w-.637)*i/(n-1),h=.634+.179*i;
      B(u-.224,1.274,.27,u+.225,1.817,h,i?oak:ash);
      B(u-.197,1.296,h,u+.2,1.792,h+.036,cream);
      pipe(u,1.491,h+.033,h+.388,i?.091:.113,i===1?wall.rust:brass,10);
    }
  }else if(k===1||k===3){
    const u=k===1?p+.786:q-.67;
    B(p+.135,1.411,.27,q-.149,1.912,.843,fir);
    B(p+.105,1.38,.822,q-.107,1.939,.934,cream);
    for(const x of [p+.288,u,q-.36]){
      B(x-.097,1.539,.931,x+.108,1.727,1.09,lead);
      pipe(x,1.641,1.068,1.291,.037,paint.bottle);
    }
    for(let a=p+.192;a<q-.156;a+=.196)B(a,2.344,.301,a+.081,2.437,3.271,maple);
  }else{
    const end=k===2?x+.186:q-.207;
    B(p+.061,y,.268,end,y+.39,2.977,k===6?wall.brown:limestone);
    for(let i=0;i<3;i++){
      const u=p+.181+(end-p-.273)*i/3;
      B(u,y-.051,.941,u+(end-p-.274)/3-.053,y+.017,2.264,iron);
      panel(u+.031,u+(end-p-.274)/3-.084,y-.068,.981,2.212,[maple,cream,wall.red][(k+i)%3]);
    }
    if(k===2)pipe(q-.442,.877,.274,.668,.221,ash,12);
  }
}
function shopShell(a, b, gate,k=7) {
  const x = (a + b) / 2,
    m = wall.scarlet;
  const l = a + 0.334,
    r = b - 0.337;
  panel(a, l, -0.041, 0.048, 4.69, m);
  panel(r, b, -0.041, 0.048, 4.69, m);
  B(a + 0.011, -0.248, 0.104, l + 0.099, 0.281, 0.483, stone);
  B(r - 0.089, -0.246, 0.104, b - 0.012, 0.287, 0.486, stone);
  B(a + 0.039, -0.172, 0.472, l, 0.02, 4.628, m);
  B(r, -0.174, 0.471, b - 0.042, 0.034, 4.629, m);
  panel(l, r, 0, 3.962, 4.69, m);
  const door = x + (gate ? 0 : (b - a) * 0.172);
  for (const [p, q] of [
    [l, door - 0.558],
    [door + 0.558, r],
  ]) {
    if (q <= p) continue;
    lights(p, q, 0.262, 3.966, Math.ceil((q - p) / 1.242), iron, 0, 2.668);
    B(p, -0.021, 0.081, q, 0.162, 0.263, stone);
    casing(p, q, 0.04, 0.222, 3.965, iron, 0.076);
    panel(p, q, 0.022, 2.647, 2.738, iron);
    podiumLight(p,q,k,gate,p>door);
  }
  doorLeaf(door, 0.254, 0.197, 2.727, 1.086, iron, true);
  B(door-.559,-.032,2.654,door+.559,.632,2.729,iron);
  lights(door - 0.559, door + 0.559, 2.727, 3.967, 2, iron, 0, 0.62);
  B(door - 0.638, -0.145, 0.068, door + 0.638, 0.507, 0.192, stone);
  for (const p of [door - 0.553, door + 0.552]) B(p - 0.026, -0.034, 0.164, p + 0.028, 0.277, 3.973, iron);
  if (gate) {
    B(l - 0.224, -1.697, 3.28, r + 0.22, 0.169, 3.734, ink);
    line('THE DARCY', x, -1.754, 3.522, b - a - 0.871, 0.254, cream, 2, 0.039);
    B(r - 0.686, -0.24, 1.206, r - 0.114, -0.038, 1.992, brass);
    line('315', r - 0.404, -0.245, 1.721, 0.427, 0.18, ink, 2);
    for (let i = 0; i < 5; i++) panel(r - 0.612, r - 0.201, -0.246, 1.335 + 0.045 * i, 1.353 + 0.045 * i, ink);
    for (const u of [l + 0.467, x, r - 0.467]) under(u - 0.161, u + 0.162, -1.121, -0.922, 3.266, glow, true);
    emitter(v(x, -0.751, 3.113), 3.21, 7.18, 0xffd39e, 2);
  } else {
    B(l, -0.398, 3.112, r, 0.092, 3.232, iron);
    for (const p of [l + 0.309, r - 0.309]) rod(v(p, -0.386, 3.174), v(p, 0, 3.827), 0.018, zinc, 5);
  }
}
export function darcy(id, r, h) {
  group('315 Spadina • The Darcy / brick podium & seven shop bays / ' + id);
  const podium = 14.119;
  plate(r, podium, ash);
  perimeter(r, (w, i) => {
    if (i === 0) {
      for (let j = 0; j < 7; j++) shopShell((w * 0.81 * j) / 7, (w * 0.81 * (j + 1)) / 7, false,j);
      shopShell(w * 0.81, w, true);
    } else if (i === 2) {
      south315(w);
    } else if (i === 5) {
      const l = w * 0.159,
        u = w * 0.64;
      panel(0, l, 0, 0.027, 4.69, wall.ox);
      panel(u, w, 0, 0.027, 4.69, wall.ox);
      B(l, 0.31, 0.082, u, 0.444, 4.69, zinc);
      for (let k = 0; k < 23; k++) panel(l, u, 0.303, 0.263 + k * 0.186, 0.289 + k * 0.186, iron);
      for (const p of [l, u]) side(p, 0, 0.31, 0.121, 4.69, concrete, p === u);
      B(l - 0.177, -0.722, 4.059, u + 0.174, 0.03, 4.41, ink);
      line('LOADING', 0.5 * (l + u), -0.729, 4.229, 1.473, 0.224, cream);
    } else {
      const n = Math.max(1, Math.round(w / 3.8));
      for (let j = 0; j < n; j++) windowBand((j * w) / n, ((j + 1) * w) / n, 0.012, 4.69, wall.ox, iron, 3);
    }
    const count = Math.max(1, Math.round(w / 3.23));
    for (let k = 0; k < 3; k++) {
      const z = 4.69 + ((podium - 4.69) * k) / 3;
      towerRow(w, z, 4.69 + ((podium - 4.69) * (k + 1)) / 3, count, i === 0 || i === 2 ? wall.red : wall.ox, false);
      if (i === 0 || i === 2 || i === 8) addReveals(w, z, 4.69 + ((podium - 4.69) * (k + 1)) / 3, i, k, count, true);
    }
    ledge(0, w, 0.179, 4.613, 0.191, wall.brown);
    ledge(0, w, 0.122, podium - 0.191, 0.263, cladding);
  });
  group('315 Spadina • stepped residences and mechanical level / ' + id);
  const tower = [
    [170.367, -800.42],
    [170.56, -839.439],
    [195.462, -839.331],
    [195.493, -834.422],
    [204.231, -834.373],
    [204.322, -804.071],
    [198.23, -804.12],
    [198.189, -800.426],
  ];
  const top = h - 3.724;
  plate(tower, top, tar);
  perimeter(tower, (w, i) => {
    const count = [12, 8, 2, 3, 9, 2, 1, 8][i],
      level = (top - podium) / 9;
    for (let k = 0; k < 9; k++) {
      const z = podium + k * level;
      towerRow(w, z, z + level, count, i === 0 || i === 7 || i === 1 ? cladding : wall.grey, i === 4 || i === 7);
      addReveals(w, z, z + level, i, k, count);
    }
    if ([0, 4, 7].includes(i))
      for (const p of [0, w * 0.5, w]) B(p - 0.173, -0.181, podium, p + 0.176, 0.052, top, cladding);
    ledge(0, w, 0.166, top - 0.247, 0.639, cladding);
  });
  terraces(podium, top);
  const pent = [
    [175.143, -807.336],
    [175.366, -832.132],
    [188.185, -832.067],
    [188.032, -807.324],
  ];
  plate(pent, h, ash);
  perimeter(pent, (w) => {
    panel(0, w, 0, top, h, lead);
    for (let z = top + 0.201; z < h - 0.112; z += 0.191) panel(0.074, w - 0.076, -0.028, z, z + 0.074, zinc);
    for (let k = 0; k < w; k += 2.326) B(k - 0.064, -0.061, top, k + 0.063, 0.045, h, iron);
    ledge(0, w, 0.115, h - 0.184, 0.191, enamel);
  });
  for (const [x, y] of [
    [195.6, -825.3],
    [195.64, -819.6],
    [195.67, -814.3],
  ]) {
    B(x - 1.636, y - 1.137, top, x + 1.633, y + 1.138, top + 0.961, lead);
    for (const u of pair) pipe(x + u * 0.766, y, top + 0.941, top + 1.051, 0.622, ink, 14);
  }
}
