import {hedge} from '../design.js';
import {block} from '../../../../engine/geometry/context.js';
// The university residences at Charles are low, paired, and have narrow
// arched lights. Across the street the two St Thomas towers use different
// material systems and distinct entrance proportions.
import {
  lamp,emitter,tri,rod,quad,v,door,
  B,
  M,
  metal,
  bronze,
  ash,
  slate,
  light,
  pale,
  brass,
  flat,
  letters,
  sash,
  shop,
  shift,
  reveal,
  segment,
  faces,
  rectangle,
  plate,
} from './common.js';
import { archBand, hip, band, chimney, dormer, rooms, eaves } from './heritage.js';

const clay = new M(0x924334, 0.0215),
  copper = new M(0xa05234, 0.31),
  cream = new M(0xe2dacc, 0.0216),
  bronzeGlass = new M(0x43545a, -6),
  dark = new M(0x463b36, 0.32),
  brown = new M(0x99583d, 0.0215);
function evening(f, a, b, z, h, n, frame = bronze) {
  reveal(f, a, b, z, h, {
    frame,
    glass: bronzeGlass,
    divisions: n,
    depth: 1.525,
    plane: -0.167,
    blind: false,
    tint: 0x594c40,
  });
}
export function one(f, z, h, pts, id) {
  const w = f.width,
    crown = id === 139354;
  if (w < 1.5) return f.panel(0, w, z, h, 0, cream);
  const entry = !crown && f.n.x < -0.963 && w > 10;
  const n = Math.max(1, Math.round(w / 3.644));
  if (!crown) {
    if (entry) {
      const m = 0.5 * w;
      // Stern's cut limestone portal. The sloping jambs return to the
      // bronze vestibule. The hood is present in later street photographs.
      const radius=1.307, can=new M(0x232227,.23);
      for(const [a,b] of [[0,m-2.663],[m+2.663,w]]){
       sash(f,a,b,z,3.391,.886,2.874,cream,light,{ratio:.593,divisions:2,transom:.676});
       sash(f,a,b,3.391,7.241,4.054,6.814,cream,light,{ratio:.599,divisions:2,transom:.734});
      }
      const g=shift(f,-1.132);
      door(g,m,.166,3.126,1.149,metal);
      g.panel(m-1.68,m-1.149,.12,3.16,0,cream);
      g.panel(m+1.149,m+1.68,.12,3.16,0,cream);
      g.panel(m-1.71,m+1.71,3.121,6.021,0,cream);
      g.ledge(m-.079,m+.079,3.781,4.946,0,.107,light);
      g.ledge(m-.398,m+.398,3.566,3.858,0,.139,pale);
      for(const s of [-1,1]){
        const side=m+s*2.664,foyer=m+s*1.667;
        const a=f.at(side,.041),b=g.at(foyer,.041),rise=v(0,0,5.934);
        quad(a,b,b.add(rise),a.add(rise),cream);quad(b,a,a.add(rise),b.add(rise),cream);
        for(let k=1;k<9;k++){
          const d=v(0,0,.663*k);
          rod(a.add(d),b.add(d),.013,ash,4);
        }
        const l=m+s*2.736;
        f.ledge(l-.109,l+.112,.12,6.32,-.177,.121,pale);
        f.ledge(l-.237,l+.238,3.11,4.35,.17,.573,bronze);
        for(let j=-2;j<=2;j++)f.ledge(l+j*.071-.021,l+j*.071+.021,3.24,4.22,.572,.61,lamp);
        for(const t of [3.137,4.278])f.ledge(l-.293,l+.293,t,t+.094,.03,.634,metal);
        const q=f.at(l,0,.931);
        f.ledge(l-.471,l+.471,.112,.71,.47,1.42,metal);
        rod(f.at(l,.707,.937),f.at(l,2.826,.937),.381,new M(0x3c5639,.13),8,.047);
        block(q.x-.421,q.y-.422,q.x+.421,q.y+.421);
        emitter(f.at(l,3.588,.711),3.344,32,0xffdda2);
      }
      f.ledge(m-2.677,m+2.677,5.95,7.248,-1.218,.014,cream);
      for(let j=0;j<4;j++)f.ledge(m-2.63-j*.074,m+2.63+j*.074,5.92+j*.12,6.043+j*.12,-1.32,.048+j*.064,light);
      const hood=(a,d)=>f.at(m+radius*Math.cos(a),2.85+.91*Math.sin(a),d);
      for(let j=0;j<14;j++){
       const a=j*Math.PI/14,b=(j+1)*Math.PI/14;
       const p=hood(a,1.918),q=hood(b,1.918);
       tri(p,q,f.at(m,2.836,1.918),can);tri(q,p,f.at(m,2.836,1.918),can);
       quad(p,q,hood(b,-1.137),hood(a,-1.137),can);
       quad(q,p,hood(a,-1.137),hood(b,-1.137),can);
      }
      f.ledge(m-1.321,m+1.321,2.767,2.874,-1.165,1.92,can);
      letters(f,'ONE ST THOMAS',m,3.012,1.824,.181,1.938,pale);
      f.ledge(m-2.816,m+2.816,.044,.161,-1.373,3.282,light);
    } else {
      rooms(
        f,
        z,
        7.239,
        pts,
        cream,
        [
          [3.869, 0.699, 3.446, 3.652, 0.613, 2, 2],
          [0, 4.347, 6.716, 3.652, 0.613, 2, 2],
        ],
        light,
        bronze,
      );
    }
    band(f, 7.243, 0.536, pale, 0.364);
    z = 7.769;
  }
  const levels = Math.max(1, Math.round((h - z) / 3.569));
  for (let j = 0; j < levels; j++) {
    const a = z + (j * (h - z)) / levels,
      b = z + ((j + 1) * (h - z)) / levels;
    for (let i = 0; i < n; i++) {
      const l = (i * w) / n,
        r = ((i + 1) * w) / n,
        corner = w < 6 && w > 4.7;
      if (corner && !crown && n === 1) {
        evening(f, 0, w, a + 0.224, b, 4);
        f.ledge(0, w, a, a + 0.235, -0.225, 0.376, metal);
        f.ledge(0, w, a + 0.94, a + 1.03, 0.127, 0.346, metal);
        for (let x = 0.07; x < w; x += 0.29) f.ledge(x, x + 0.036, a + 0.232, a + 0.97, 0.24, 0.289, metal);
      } else {
        sash(f, l, r, a, b, a + 0.553, b - 0.364, cream, ash, {
          ratio: crown ? 0.512 : 0.702,
          divisions: crown ? 2 : 3,
          frame: metal,
          transom: 0.18,
          depth: 1.718,
        });
        f.ledge(l + 0.12, r - 0.12, a + 0.036, a + 0.149, -0.07, 0.098, pale);
      }
    }
  }
  for (let i = 0; i <= n; i++) {
    const x = (i * w) / n;
    f.ledge(x - 0.138, x + 0.138, z + 0.043, h - 0.136, -0.05, crown ? 0.227 : 0.383, cream);
  }
  band(f, h - 0.45, 0.494, cream, 0.308);
}
export function oneRoof() {
  // Side shoulders step down from the surveyed, taller central core.
  for (const [x, y, u, t, z, h] of [
    [1214.61, 471.96, 1242, 495.9, 87.93, 94.31],
    [1216.41, 474, 1240.42, 493.45, 94.25, 99.26],
    [1219, 477.11, 1238.15, 490.35, 99.24, 104.21],
  ]) {
    const plan = rectangle(x, y, u, t);
    faces(plan, (f) => {
      const n = Math.max(1, Math.round(f.width / 3.473));
      for (let j = 0; j < n; j++)
        sash(f, (j * f.width) / n, ((j + 1) * f.width) / n, z, h, z + 0.64, h - 0.869, cream, pale, {
          ratio: 0.622,
          frame: bronze,
          divisions: 2,
        });
      flat(f, h, pale, 0.37);
    });
    plate(plan, h, slate);
  }
  B(1222.76, 480.24, 113.96, 1234.31, 487.364, 115.218, ash);
  B(1224.16, 481.44, 115.199, 1232.91, 486.234, 115.9, cream);
}
export function two(f, z, h, pts, id) {
  const w = f.width;
  if (w < 1.24) return f.panel(0, w, z, h, 0, ash);
  if (id === 139330) {
    rooms(
      f,
      z,
      h,
      pts,
      new M(0x8a4a40, 0.0215),
      [
        [3.542, 1.04, 3.014, 3.17, 0.495, 2, 1],
        [6.68, 4.107, 6.119, 3.17, 0.48, 2, 1],
        [0, 7.214, 9.356, 3.17, 0.475, 2, 1],
      ],
      pale,
      light,
    );
    flat(f, h, ash, 0.321);
    return;
  }
  if (id === 139334) {
    const entry = f.n.x > 0.94 && f.o.x > 1191.49 && w > 10,
      m = w * 0.413;
    shop(shift(f, -0.384), z, 4.24, entry ? [m] : pts, bronze, 1.415);
    if (entry) {
      const wood=new M(0x88452d,.0218), end=m+4.27;
      for (const x of [m - 3.06, m + 3.06]) {
        f.ledge(x-.221,x+.221,z,4.231,-.546,1.327,wood);
        for(let j=1;j<11;j++)f.ledge(x-.227,x+.226,.38*j,.38*j+.016,-.544,1.344,brown);
        f.ledge(x-.138,x+.138,2.475,2.83,1.312,1.493,metal);
        f.ledge(x-.131,x+.13,2.421,2.476,1.349,1.461,lamp);
        emitter(f.at(x,2.412,1.462),3.141,44,0xffba7b);
      }
      f.ledge(m-3.33,m+3.33,3.772,4.373,-.54,1.384,wood);
      for(let j=0;j<8;j++)f.ledge(m-3.258+j*.845,m-3.227+j*.845,3.769,4.379,-.53,1.398,brown);
      f.ledge(m+3.301,w,.099,4.22,-.466,.47,ash);
      f.ledge(end-.737,end+.739,2.152,2.957,.434,.556,metal);
      letters(f,'TWO',end,2.489,1.036,.354,.567,copper);
      letters(f,'ST THOMAS',end,2.303,1.184,.117,.567,pale);
      f.ledge(end-.176,end+.176,3.524,3.799,.418,.659,metal);
      emitter(f.at(end,3.476,.725),3.04,43,0xffc591);
      for(const side of [-1,1]){
        const x=m+side*4.322;
        f.ledge(x-1.277,x+1.274,.136,.728,1.594,2.748,cream);
        f.ledge(x-1.152,x+1.157,.731,.758,1.691,2.676,dark);
        for(const d of [1.931,2.296])hedge(f.at(x-1.071,.734,d),f.at(x+1.071,.734,d),.562,.193,0x718141,8);
        const a=f.at(x,0,2.113);
        block(a.x-.527,a.y-1.176,a.x+.527,a.y+1.176);
        for(const t of [-.994,.992])f.ledge(x+t-.08,x+t+.08,.132,.593,2.78,3.27,metal);
        for(let j=0;j<5;j++)f.ledge(x-1.177,x+1.177,.586,.653,2.768+j*.11,2.866+j*.11,wood);
        const b=f.at(x,0,3.063);
        block(b.x-.211,b.y-1.164,b.x+.212,b.y+1.164);
      }
    } else band(f, 3.889, 0.347, pale, 0.57);
    const n = Math.max(1, Math.round(w / 3.47));
    for (const y of [4.24, 7.245]) {
      evening(f, 0, w, y, y + 2.721, n * 2);
      band(f, y + 2.721, 0.288, ash, 0.246);
    }
    for (let j = 0; j <= n; j++) f.ledge((w * j) / n - 0.161, (w * j) / n + 0.161, 4.24, h, -0.17, 0.21, pale);
    flat(f, h, light, 0.402);
    return;
  }
  if (z < 0) {
    shop(f, z, 4.02, pts, bronze);
    band(f, 3.944, 0.308, ash, 0.327);
    z = 4.217;
  }
  const n = Math.max(1, Math.round((h - z) / 3.15)),
    bays = Math.max(1, Math.round(w / 4.67));
  const decks = f.n.y < -0.881 || f.n.y > 0.93 || f.n.x > 0.94;
  for (let i = 0; i < n; i++) {
    const a = z + ((h - z) * i) / n,
      b = z + ((h - z) * (i + 1)) / n;
    evening(f, 0, w, a, b - 0.163, bays * 3);
    band(f, b - 0.207, 0.233, decks ? pale : metal, decks ? 1.17 : 0.096);
    if (decks) {
      f.panel(0, w, a + 0.027, a + 1.121, 1.132, new M(0x777571, -6));
      f.ledge(0, w, a + 1.105, a + 1.153, 1.053, 1.163, metal);
    }
  }
  for (let j = 0; j <= bays; j++) {
    const x = (j * w) / bays;
    f.ledge(x - 0.089, x + 0.089, z, h, -0.253, decks ? 0.88 : 0.223, j === 0 || j === bays ? cream : bronze);
  }
  flat(f, h, pale, 0.369);
}
export function twoRoof() {
  B(1172.11, 485.36, 78.267, 1176.61, 495.33, 79.454, ash);
  for (let j = 0; j < 6; j++) B(1172.09, 485.354, 78.382 + j * 0.172, 1176.666, 495.371, 78.462 + j * 0.172, bronze);
}
// The two adjacent rental towers at 55 and 57 Charles are joined by
// a low court. A concrete jamb flanks continuous dark window bands.
