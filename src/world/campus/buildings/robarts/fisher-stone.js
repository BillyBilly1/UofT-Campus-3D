// ERA survey photographs 2–4, 13 and 16. Marble storage box, shadow
// joint, exposed aggregate reading gallery and a separate exhaust shaft.
import { honedMarble } from '../../../../engine/materials/masonry.js';
import { M, bronze, black, warm, sill, shade, stone, glazing, sign, rod, quad, wall, edges, bands, grout, lid, closed, v, zinc } from './cast.js';

const slabs = [0xd3cfc5, 0xc9c4bd, 0xcec8c2, 0xd6cfc6, 0xceccc7].map((c) => new M(c, honedMarble));
const joint = new M(0x837867, 0.0213);
const bead = new M(0xa39e91, 0.378);
const dark = new M(0x4d4841, 0.34);
const pink = new M(0x9c2954, 0.189);

// Recessed joints run continuously through the storage floors. A small
// bevel catches the light across the open joints and casts onto the kerf.
function slab(f,a,b,z,h,back,d,m) {
  const bevel=0.017;
  const corners=(t,s)=>[f.at(b-s,z+s,t),f.at(a+s,z+s,t),f.at(a+s,h-s,t),f.at(b-s,h-s,t)];
  const edge=corners(d-bevel,0), front=corners(d,bevel), rear=corners(back,0);
  quad(...front,m);
  for(let k=0;k<4;k++){
    const l=(k+1)%4;
    quad(edge[k],edge[l],front[l],front[k],m);
    quad(rear[k],rear[l],edge[l],edge[k],k===0?joint:m);
  }
}

// Temporary exhibition graphics are schematic. Three individual cases
// on bronze feet with an inner rail, recessed graphic and clear glass.
function displays(f) {
  for (let j = 0; j < 3; j++) {
    const a = 0.815 + j * 2.719,
      b = a + 2.664;
    for (const x of [a + 0.24, b - 0.24]) f.ledge(x - 0.056, x + 0.056, 0.026, 0.336, 0.05, 0.282, bronze);
    f.ledge(a, b, 0.298, 3.562, 0.027, 0.078, dark);
    for (const x of [a, b - 0.069]) f.ledge(x, x + 0.069, 0.315, 3.56, 0.07, 0.302, black);
    for (const z of [0.305, 3.475]) f.ledge(a, b, z, z + 0.081, 0.07, 0.311, bronze);
    f.ledge(a - 0.022, b + 0.022, 3.542, 3.626, 0.061, 0.351, bead);
    for(const x of [a+0.079, b-0.079]) {
      f.ledge(x-0.012,x+0.012,0.385,3.48,0.11,0.281,bead);
      for(const t of [0.541, 1.972, 3.305]) {
        rod(f.at(x,t,0.258),f.at(x,t,0.296),0.022,bronze,7);
        rod(f.at(x,t,0.292),f.at(x,t,0.303),0.014,bead,7);
      }
    }
    f.ledge(a+0.082,b-0.081,0.379,0.429,0.084,0.275,bronze);
    f.ledge(a+0.148,b-0.148,3.422,3.453,0.104,0.249,new M(0xffead6,1.14));
    f.panel(a + 0.065, b - 0.065, 0.383, 3.49, 0.265, glazing());
    f.panel(a + 0.12, b - 0.12, 0.46, 3.411, 0.085, pink);
    for (let n = 0; n < 8; n++) {
      const x = a + 0.223 + n * 0.262;
      const u = x + 0.201;
      const h = 1.53 + Math.cos(n * 1.19 + j * 1.8) * 0.31;
      const cap = 2.97 - 0.27 * Math.cos(n * 0.88);
      quad(
        f.at(u, h, 0.097),
        f.at(x, h + 0.072, 0.097),
        f.at(x + 0.18, cap + 0.052, 0.097),
        f.at(u + 0.18, cap, 0.097),
        n % 3 === 0 ? dark : new M(0x76264c, 0.16),
      );
    }
    for (let i = 0; i < 3; i++)
      f.panel(a + 0.287, a + 1.228 - i * 0.15, 0.923 - i * 0.075, 0.947 - i * 0.075, 0.101, warm);
  }
}

export function vault(f, i) {
  const width = f.width,
    n = Math.max(2, Math.round(width / 3.165));
  f.ledge(0, width, -0.181, 3.921, -0.14, 0.019, stone);
  for (let k = 0; k < 5; k++) {
    const z = 0.057 + 0.731 * k;
    const count = Math.max(1, Math.round(width / 2.18));
    for (let j = 0; j < count; j++)
      slab(f,
        (j * width) / count + 0.015,
        ((j + 1) * width) / count - 0.015,
        z,
        z + 0.713,
        0.017,
        0.057,
        slabs[((i + j + k) % 4) + 1],
      );
  }
  if (i === 4) displays(f);
  for (let j = 0; j < n; j++) {
    const a = (j * width) / n,
      b = ((j + 1) * width) / n;
    const u = (a + b) / 2;
    f.ledge(u - 0.442, u + 0.442, 3.417, 3.825, 0.035, 0.232, stone);
    f.ledge(a + 0.012, b - 0.012, 3.756, 3.934, -0.041, 0.277, warm);
    f.ledge(a + 0.014, b - 0.014, 3.908, 4.05, 0.019, 0.191, shade);
  }
  f.panel(0, width, 3.91, 15.041, -0.024, joint);
  const lines = [3.983, 7.611, 11.219, 14.887];
  for (let j = 0; j < n; j++) {
    const a = (width * j) / n,
      b = (width * (j + 1)) / n;
    for (let k = 0; k < 3; k++) {
      const z = lines[k],
        h = lines[k + 1];
      const tint = slabs[(i * 3 + j * 7 + k * 11) % slabs.length];
      slab(f,a+0.013,b-0.013,z+0.016,h-0.017,-0.038,0.011,tint);
      for (const t of [z+1.194,z+2.412]) {
        f.panel(a+0.03,b-0.03,t,t+0.014,0.014,joint);
        f.panel(a+0.03,b-0.03,t+0.014,t+0.022,0.014,slabs[3]);
      }
      for (const x of [a + 0.105, b - 0.105])
        for (const t of [z + 0.132, h - 0.132]) f.panel(x - 0.021, x + 0.021, t - 0.021, t + 0.021, 0.021, joint);
    }
  }
  f.ledge(-0.003,width+0.003,14.723,14.781,-0.037,0.068,bead);
  f.ledge(-0.003,width+0.003,14.783,14.874,-0.037,0.065,dark);
  f.ledge(-0.014, width + 0.014, 14.876, 15.162, -0.136, 0.127, shade);
  f.ledge(-0.041, width + 0.041, 15.161, 15.246, -0.156, 0.189, black);
  if (i === 1 || i === 3) sign(f, 'FISHER RARE BOOK LIBRARY', width * 0.5, 6.941, width * 0.855, 0.294, 0.056);
}

export function siding(f) {
  const n = Math.max(2, Math.round(f.width / 2.33));
  for (let i = 0; i < n; i++) {
    const a = (i * f.width) / n,
      b = ((i + 1) * f.width) / n;
    for (const [z, h] of [
      [17.854, 18.717],
      [23.115, 23.649],
      [23.65, 24.19],
    ]) {
      f.ledge(a + 0.014, b - 0.014, z + 0.004, h - 0.004, 0.071, 0.123, slabs[(i + Math.floor(h)) % 5]);
    }
    for (const x of [a + 0.148, b - 0.148]) f.panel(x - 0.023, x + 0.023, 23.282, 23.329, 0.127, joint);
  }
  f.ledge(0, f.width, 18.581, 18.708, 0.111, 0.178, sill);
  f.ledge(0, f.width, 23.036, 23.167, 0.03, 0.187, warm);
}

// Flashed cheeks replaced the older stepped wall on the Harbord stairs.
// Build in local coordinates so that both flights share the actual nosings.
export function stairCheeks(stair, pt) {
  const { half, steps, run, rise } = stair;
  for (const t of [half - 0.089, -half + 0.089]) {
    for (let i = 0; i < steps.length; i++) {
      const [a, b, h] = steps[i];
      const next = b - a > run + 0.01 ? a + run : b;
      const at = (u, z, d = 0) => pt(u, t + d, z);
      if (i === 0 || i === steps.length - 1) {
        const u = i === 0 ? a : b;
        const high = h + 1.046 + (i === 0 ? 0 : rise);
        const end = [at(u, 0.15, -0.094), at(u, 0.15, 0.094), at(u, high, 0.094), at(u, high, -0.094)];
        quad(...(i === 0 ? end.reverse() : end), bead);
      }
      for (const [p, q, r] of [
        [a, next, h + rise],
        [next, b, h + rise],
      ]) {
        if (q - p < 0.01) continue;
        const top = 1.046 + (p === a ? h : r);
        const end = 1.046 + r;
        for (const s of [-0.094, 0.094]) {
          const corners = [at(p, h - 0.021, s), at(q, h - 0.021, s), at(q, end, s), at(p, top, s)];
          quad(...(s > 0 ? corners.reverse() : corners), i % 5 === 0 ? bead : new M(0x8b9292, 0.41));
        }
        quad(at(p, top, -0.094), at(q, end, -0.094), at(q, end, 0.094), at(p, top, 0.094), bead);
        if (i % 4 === 0) rod(at(p, h + 0.074, 0.095), at(p, top, 0.095), 0.016, bronze, 4);
      }
    }
  }
}

// The end-on view from Harbord shows daylight through both the mouth
// and the back of the Fisher shaft. Pour the sidewalls individually and
// connect them above the opening. The reveal follows the oblique rear
// wall rather than ending in a painted or opaque grille.
export function fisherCrown(head) {
  const start=28.28, lintel=34.734, top=35.3;
  const cut=(i,t)=>{
    const a=head[i], b=head[i+1];
    return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
  };
  const back=[cut(1,0.388),cut(1,0.734)];
  const front=[cut(4,0.185),cut(4,0.574)];
  const cheeks=[
    [head[0],head[1],back[0],front[1],head[5]],
    [head[2],head[3],head[4],front[0],back[1]]
  ];
  const lining=new M(0x665e55,0.0213);
  lid(head,start+0.017,grout);
  for(const [j,corners] of cheeks.entries()){
    edges(corners,(w,i)=>{
      const inside=i===(j?3:2);
      const W=w.width;
      w.panel(0,W,start,lintel,0,inside?lining:stone);
      bands(w,0,W,start,lintel,0,0.697);
      if(!inside) {
        for(let x=0.636;x<W-0.28;x+=2.026)
          w.panel(x,x+0.014,start+0.081,lintel-0.057,0.027,joint);
        return;
      }
      // Small returns on the two open lips, bronze edging and a deep
      // inclined rain baffle against each side wall, clear of the axis.
      for(const u of [0,W-0.117])
        w.ledge(u,u+0.117,start+0.041,lintel,-0.035,0.109,warm);
      for(const u of [0.258,W-0.291])
        w.ledge(u,u+0.041,start+0.061,lintel,0.011,0.081,bronze);
      for(let k=0;k<12;k++){
        const z=30.154+k*0.352;
        const a=1.132, b=W-1.436;
        quad(w.at(b,z,0.189),w.at(a,z,0.189),w.at(a,z+0.231,0.04),w.at(b,z+0.231,0.04),dark);
        w.ledge(a,b,z-0.032,z+0.012,0.125,0.202,zinc);
      }
      for(const x of [1.084,W-1.45])w.ledge(x,x+0.054,30.073,34.49,0.022,0.237,bronze);
    });
  }
  closed(head,lintel,top,stone,grout,true);
  edges(head,w=>{
    w.ledge(0,w.width,top-0.164,top-0.101,-0.008,0.059,warm);
    w.panel(0,w.width,top-0.197,top-0.166,0.009,grout);
  });
  for(const [a,b] of [front,back]){
    const w=wall(a,b);
    w.ledge(-0.118,w.width+0.118,start,start+0.103,-0.249,0.079,sill);
    w.ledge(-0.02,w.width+0.02,lintel-0.091,lintel+0.056,-0.71,0.034,bronze);
  }
  // Ribbed soffit under the cap. Nothing crosses the lower opening.
  for(let i=1;i<14;i++){
    const q=i/14;
    const at=(j)=>v(...front[j],lintel-0.03).scale(1-q).add(v(...back[1-j],lintel-0.03).scale(q));
    rod(at(0),at(1),0.053,dark,5);
  }
}
