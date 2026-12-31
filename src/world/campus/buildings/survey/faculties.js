// Campus photographs and game camera poses in docs/facade-sources.json.
import { M } from '../../../../engine/geometry/context.js';
import { Front } from '../context-skin.js';
import { B, rod } from '../../core/geometry.js';
import { bronze, precast, aluminium, reveal, limestone } from '../reveals.js';
import { ashlar, black, cap, masonry, shop, zinc } from './components.js';

const slate = new M(0x40454a, 0.32),
  white = new M(0xe1ddd1, 0.0216),
  cream = new M(0xcbb6a0, 0.0216);
const tan = new M(0xad8e65, 0.0215),
  brown = new M(0x935848, 0.0215);

// 158 St George. The glass lantern stops well below the upper two
// classroom ribbons. T138502's former single 12.48 m cap cut across the
// step. The east end owns both roof levels and the west ventilation plant.
export function continuing(f,z) {
  const w=f.width, h=13.197, lower=7.023;
  const shell=new M(0xb6aba4,.0214), rail=new M(0x495558,.369);
  function ribbon(front,l,r,base,top,count,frame=rail) {
    reveal(front,l,r,base,top,{frame,divisions:count,plane:-.184,depth:1.865,
      transom:.771,tint:0x465859});
    for(let j=0;j<=count;j++){
      const x=l+j*(r-l)/count;
      front.ledge(x-.035,x+.035,base,top,-.192,.035,frame);
      if(j%2===1 && j<count){
        front.ledge(x-.392,x+.408,base+.316,base+.382,-1.671,-.839,ashlar);
        front.ledge(x-.236,x+.196,base+.388,base+.766,-1.375,-1.302,black);
      }
    }
    front.ledge(l-.011,r+.011,base-.138,base,-.091,.108,zinc);
  }
  function classBands(front,l,r,count) {
    for(const [low,high] of [[lower,7.773],[9.244,10.663],[12.317,h]]) {
      front.panel(l,r,low,high,0,shell);
      for(let j=1;j<count;j++){
        const x=l+j*(r-l)/count;
        front.panel(x-.012,x+.012,low,high,.018,ashlar);
      }
      front.ledge(l,r,high-.083,high,-.013,.061,ashlar);
    }
    for(const [a,b] of [[7.773,9.244],[10.663,12.317]])ribbon(front,l,r,a,b,count);
    front.ledge(l,r,h-.069,h+.052,-.161,.116,zinc);
  }
  if(f.n.x>.97 && w>8) {
    shop(f,z,2.77,[w*.72],zinc,1.51,0x445651);
    reveal(f,0,w,2.77,lower-.421,{frame:aluminium,divisions:6,plane:-.05,blind:false,
      transom:.427,depth:3.6,tint:0x52706c});
    f.ledge(0,w,lower-.421,lower,-.16,.14,precast);
    f.ledge(w*.885,w+.06,.1,lower-.15,-.3,.29,ashlar);
    for(const k of [2.773,3.157,4.528,6.46]) f.ledge(.03,w*.885,k,k+.089,-.16,.18,aluminium);
    for(let i=0;i<=6;i++) {
      const x=w*i/6;
      f.ledge(x-.058,x+.058,2.771,lower-.249,-.117,.179,rail);
      f.ledge(x-.059,x+.059,lower-.48,lower-.26,-.18,2.81,zinc);
    }
    for(let j=0;j<24;j++) f.ledge(-.47,w+.46,lower-.29,lower-.14,.12*j,.12*j+.049,aluminium);
    f.ledge(-.47,w+.46,lower-.44,lower-.19,2.78,2.91,slate);
    const upper=new Front(f.at(0,0,-3.158),f.at(w,0,-3.158));
    classBands(upper,0,w,6);
    B(405.15,540.922,h-.117,441.964,549.98,h,slate);
    B(441.9,540.957,lower-.135,445.14,549.982,lower,precast);
    B(433.78,538.923,lower-.127,443.49,540.965,lower,precast);
    B(409.185,543.802,h-.038,430.315,548.718,15.199,zinc);
    B(411.442,544.191,15.171,424.236,548.509,16.357,aluminium);
    B(405.647,541.938,h-.032,409.066,546.227,14.286,ashlar);
    for(const y of [543.783,548.731])for(let j=0;j<15;j++) {
      const a=409.501+j*1.39;
      B(a,y-.044,13.433,a+1.222,y+.044,15.033,rail);
      for(let k=0;k<11;k++)B(a,y-.099,13.462+k*.146,a+1.222,y+.099,13.496+k*.146,aluminium);
    }
    for(let i=0;i<7;i++)B(410.675+i*3.091,542.139,h,410.941+i*3.091,543.96,13.818,precast);
    return;
  }
  if(w<3){
    f.panel(0,w,z,lower,0,shell);
    return;
  }
  if(f.n.x<-.97){
    // bpNichol Lane stair and intake. Retain the solid west return.
    f.panel(0,w,z,h,0,ashlar);
    f.ledge(.714,4.971,1.361,3.616,0,.092,black);
    for(let j=0;j<18;j++)f.ledge(.777,4.877,1.392+j*.124,1.427+j*.124,.088,.166,aluminium);
    for(const x of [5.754,6.081,6.408,6.735])f.ledge(x,x+.097,.177,h-.2,0,.143,shell);
    cap(f,h,zinc);
    return;
  }
  // The south recess projects below the classroom strip. The ribbon
  // above is set back by its full survey depth, not perched on its edge.
  const southPorch=f.n.y<-.97 && w<12;
  if(southPorch){
    f.panel(0,w,z,2.867,0,shell);
    ribbon(f,0,w,2.867,6.666,7);
    f.ledge(0,w,6.666,lower,-.067,.164,zinc);
    const upper=new Front(f.at(1.501,0,-2.03),f.at(w,0,-2.03));
    classBands(upper,0,upper.width,6);
    return;
  }
  const north=f.n.y>.97;
  const n=north?26:19;
  f.panel(0,w,z,1.198,0,shell);
  ribbon(f,0,w,1.198,3.336,n);
  f.panel(0,w,3.336,4.507,0,shell);
  ribbon(f,0,w,4.507,6.381,n);
  f.panel(0,w,6.381,lower,0,shell);
  classBands(f,0,north?w-3.159:w,north?24:19);
}

export {addison} from '../victoria/addison.js';

export function naylor(f, z, h, points, id) {
  const w = f.width;
  if (id !== 138328 || z > 1 || w < 2) return f.panel(0, w, z, h, 0, ashlar);
  const corner = f.n.x > 0.52 && f.n.y > 0.52;
  const mid = w / 2;
  masonry(
    f,
    z,
    h,
    corner ? [mid] : points,
    ashlar,
    limestone,
    3,
    corner ? 5 : Math.max(1, Math.round(w / 3.23)),
    0.48,
    black,
  );
  for (const k of [0.84, 4.87, 13.96]) f.ledge(0, w, k, k + 0.162, -0.095, 0.156, limestone);
  if (corner) {
    // Dark entrance on the diagonal, with its stone balcony and curved hood.
    for (const s of [-1, 1]) {
      const x = mid + s * 1.49;
      f.ledge(x - 0.24, x + 0.24, 0.18, 4.68, -0.2, 0.38, cream);
      f.ledge(x - 0.31, x + 0.31, 4.19, 4.61, -0.27, 0.54, limestone);
      rod(f.at(x, 4.79, 0.19), f.at(x, 8.72, 0.19), 0.219, limestone, 12);
      f.ledge(x - 0.31, x + 0.31, 8.69, 8.98, -0.21, 0.52, cream);
    }
    f.ledge(mid - 1.99, mid + 1.99, 4.47, 4.83, -0.21, 1.17, limestone);
    for (let i = -7; i <= 7; i++) {
      const u = mid + i * 0.238;
      rod(f.at(u, 4.83, 0.925), f.at(u, 5.53, 0.925), 0.066, cream, 7);
    }
    f.ledge(mid - 1.89, mid + 1.89, 5.53, 5.68, 0.77, 1.11, white);
    f.ledge(mid - 1.92, mid + 1.92, 8.96, 9.23, -0.17, 0.57, limestone);
    const arc = (i) => f.at(mid - 1.9 * Math.cos((i * Math.PI) / 22), 9.21 + 1.04 * Math.sin((i * Math.PI) / 22), 0.42);
    for (let j = 0; j < 22; j++) rod(arc(j), arc(j + 1), 0.116, limestone, 8);
    f.ledge(mid - 0.29, mid + 0.29, 9.46, 10.41, -0.05, 0.6, cream);
  }
  cap(f, h, limestone, 0.35);
}

export function alumni(f, z, h, points, id) {
  const w = f.width;
  // A low connector and two surveys of the same west return overlap.
  // Keep the full-height return and the short segments with doors.
  if ((id === 139167 && w > 3) || (id === 139168 && w > 18 && f.n.x < -0.96)) return;
  if (id === 139170 || w < 2.3) return f.panel(0, w, z, h, 0, precast);
  const bays = Math.max(1, Math.round(w / 4.47));
  masonry(f, z, h, points, white, limestone, 3, bays, 0.49, black);
  for (const k of [1.1, 5.26, h - 0.9]) f.ledge(0, w, k, k + 0.207, -0.23, 0.147, precast);
  for (let i = 1; i < 7; i++) f.panel(0, w, 0.45 + i * 0.68, 0.48 + i * 0.68, 0.012, precast);
  for (const x of [0.21, w - 0.21]) f.ledge(x - 0.17, x + 0.17, 5.4, h - 0.66, -0.12, 0.152, limestone);
  if (w > 8 && h > 14) {
    for (let j = 0; j < bays; j++) {
      const l = (j * w) / bays,
        b = ((j + 1) * w) / bays;
      f.ledge(l, l + 0.42, h, h + 0.66, -0.26, 0.04, white);
      for (let x = l + 0.58; x < b - 0.045; x += 0.23) f.ledge(x, x + 0.065, h, h + 0.61, -0.2, -0.059, limestone);
    }
    f.ledge(0, w, h + 0.54, h + 0.71, -0.3, 0.135, white);
  }
  cap(f, h, limestone);
}

export function exams(f, z, h, points, id) {
  const w = f.width;
  if (id !== 140865 || w < 2.6) return f.panel(0, w, z, h, 0, tan);
  if (f.n.x > -0.94) {
    masonry(f, z, h, points, tan, cream, 3, Math.max(1, Math.round(w / 3)), 0.59, black);
    return cap(f, h, tan);
  }
  // The old factory on McCaul has a deliberately wide entrance bay and
  // uninterrupted vertical strips to either side of the metal canopy.
  const x = points[0];
  function factory(a, b) {
    let count = Math.max(1, Math.round((b - a) / 2.61)),
      p = (b - a) / count;
    for (let i = 0; i < count; i++) {
      const u = a + i * p;
      f.ledge(u, u + 0.34 * p, z, h + 0.12, -0.38, 0.18, tan);
      f.ledge(u, u + 0.34 * p, 0.59, 0.82, -0.21, 0.25, cream);
      const l = u + 0.34 * p,
        r = u + p;
      f.panel(l, r, z, 1.06, 0, tan);
      for (const [s, t] of [
        [1.06, 5.33],
        [6.09, 8.57],
        [9.29, 11.9],
      ]) {
        reveal(f, l, r, s, t, { frame: slate, transom: 0.74, plane: -0.165, tint: 0x274059 });
        f.panel(l, r, t, t === 11.9 ? h : t === 8.57 ? 9.29 : 6.09, 0, tan);
      }
    }
  }
  if (x !== undefined) {
    const a = x - 3.38,
      b = x + 3.38;
    factory(0, a);
    factory(b, w);
    for (const [lo, hi] of [
      [4.38, 5.88],
      [8.41, 9.24],
      [11.77, h],
    ])
      f.panel(a + 0.49, b - 0.49, lo, hi, 0, tan);
    // The entry occupies the gap between the two piers.
    f.ledge(a, a + 0.49, z, h, -0.28, 0.24, tan);
    f.ledge(b - 0.49, b, z, h, -0.28, 0.24, tan);
    shop(new Front(f.at(a + 0.49, 0), f.at(b - 0.49, 0)), z, 4.38, [2.89], slate, 1.27);
    f.ledge(a + 0.38, b - 0.38, 4.16, 4.48, -0.21, 1.53, black);
    for (const k of [5.88, 9.24])
      reveal(f, a + 0.49, b - 0.49, k, k + 2.53, { frame: slate, divisions: 5, transom: 0.74, tint: 0x244660 });
  } else factory(0, w);
  cap(f, h, tan);
}
