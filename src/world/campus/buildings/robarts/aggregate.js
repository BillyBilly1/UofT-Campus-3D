import { exposedAggregate } from '../../../../engine/materials/masonry.js';
import { pendant } from './formwork.js';
// The two outer faces of a pointed reading bay are asymmetric in the
// ACO street photographs. Exposed aggregate wraps onto one return. The
// opposite point has a bronze window strip, not another stack panel.
import { M, rod, quad, stone, warm, pebbles, grout, bronze, sill, glazing, upperPane, wall, closed, lid, zinc, black } from './cast.js';
const tooth = new M(0x716e6b, exposedAggregate);
const dark = new M(0x413f3d, exposedAggregate);
const arris = new M(0x92918b, exposedAggregate);
const face = new M(0x838381, exposedAggregate);
const drip = new M(0x716859, 0.0214);

// One V-cut per casting line. Only the broad faces are ribbed. The
// short returns close against the side of the window recess.
export function fluting(f, a, b, z, h, d, pitch, mat = face, outer = arris) {
  const n = Math.max(1, Math.round((b - a) / pitch)),
    step = (b - a) / n;
  for (let k = 0; k < n; k++) {
    const x = a + k * step;
    const p = (s, t, dx) => f.at(x + s * step, t, d + dx);
    const strip = (u, x0, w, x1, m) => quad(p(w, z, x1), p(u, z, x0), p(u, h, x0), p(w, h, x1), m);
    strip(0, 0, 0.23, 0.049, outer);
    // Split the exposed crown into two broken bevels. Alternate the
    // aggregate batch subtly along the zig-zag of each form.
    const k0 = 0.421 + 0.117 * Math.sin(k * 18.97 + a);
    strip(0.23, 0.049, k0, 0.063, k % 7 === 2 ? outer : mat);
    strip(k0, 0.063, 0.71, 0.049, (k + 3) % 9 === 1 ? tooth : mat);
    strip(0.71, 0.049, 1, 0, dark);
  }
}

// The tips sit a storey below the paired carrels, two below the centre
// cap. The two panes meet at a bronze angle. Individual rectangular room
// inserts would cross the opposite pane here. Use triangular plates on the
// same plan as the inclined soffit, with one reading station per level.
const desk = new M(0x956d48,0.0218);
const felt = new M(0x4d514e,0.18);
const paint = new M(0xb8ada3,0.34);
const glass = glazing(upperPane);

export function pointedStudy(f, outline, z, reach) {
  const low = z+0.387, pitch = 3.633, top = low+6*pitch;
  const m=f.width/2;
  const xy=(x,d)=>{
    const p=f.at(x,0,d);
    return [p.x,p.y];
  };
  // A thin insulated slab turns the sharp corner. Both its upper and
  // lower surfaces are visible through the two glass walls.
  closed(outline,z-0.029,low,stone,paint,true);
  const plate=[xy(0.18,0.071),xy(m,reach-0.228),xy(f.width-0.18,0.071)];
  f.ledge(0,f.width,z,61.71,-0.203,0.074,pebbles);
  f.ledge(0,f.width,top+0.078,61.713,-0.184,0.336,stone);
  for(let i=0;i<6;i++){
    const l=low+i*pitch, h=l+pitch;
    closed(plate,h-0.188,h+0.036,bronze,felt,true);
    f.panel(0.166,f.width-0.166,l+0.057,h-0.189,0.091,paint);
    for(let k=0;k<8;k++) {
      const x=m-1.933+0.501*k;
      f.ledge(x,x+0.057,l+0.063,h-0.237,0.093,0.169,desk);
    }
    // Reading desk, returns, task light and free-standing chair.
    f.ledge(m-1.27,m+1.27,l+0.801,l+0.889,1.711,2.411,desk);
    for(const u of [m-1.161,m+1.105]){
      f.ledge(u,u+0.056,l+0.023,l+0.809,1.841,2.347,bronze);
      f.ledge(u-0.057,u+0.112,l+0.888,l+1.053,1.927,2.109,black);
    }
    const x=m+0.449*Math.sin(i*4.133);
    f.ledge(x-0.243,x+0.243,l+0.466,l+0.55,1.057,1.561,bronze);
    f.ledge(x-0.243,x+0.243,l+0.519,l+0.911,1.047,1.122,desk);
    f.ledge(x-0.04,x+0.04,l+0.03,l+0.49,1.22,1.32,black);
    pendant(f,m,h-0.201,2.221,0.429);
    f.ledge(m-0.644,m+0.644,h-0.253,h-0.185,1.969,2.441,i%4===3?paint:new M(0xffebcc,1.32));
    if(i%3!==0){
      const p=m-0.657;
      for(let k=0;k<4;k++)
        f.ledge(p-0.19+k*0.015,p+0.19,l+0.89+k*0.058,l+0.941+k*0.058,1.93,2.19,k%2?paint:felt);
    }
  }
  for(const i of [0,1]){
    const w=wall(outline[i],outline[i+1]), L=w.width;
    const split=i ? L*0.343 : L*0.657;
    const [a,b,l,r]=i ? [0,split,split,L] : [split,L,0,split];
    w.ledge(l,r,low,top+0.251,-0.215,0.067,pebbles);
    // The interior return is also visible from the other side.
    const inner=wall(outline[i+1],outline[i]);
    inner.panel(L-r,L-l,low,top+0.06,0.222,paint);
    fluting(w,l,r,low+0.027,top,0.072,0.148);
    w.ledge(split-0.076,split+0.076,low,top+0.078,-0.222,0.113,warm);
    // Continuous bronze angle at the point, then a single pane per
    // floor. Sun shades hang on the inside, above the sightline.
    const tip=i?0:L;
    w.ledge(tip-0.049,tip+0.049,low-0.042,top+0.291,-0.032,0.063,bronze);
    for(let j=0;j<6;j++){
      const y=low+j*pitch, h=y+pitch;
      w.panel(a,b,y,h,-0.004,glass);
      w.ledge(a,b,h-0.252,h+0.066,-0.082,0.044,bronze);
      w.ledge(a,b,h-0.277,h-0.238,-0.062,0.065,zinc);
      w.ledge(l,r,h-0.092,h+0.051,0.061,0.138,warm);
      w.ledge(a+0.224,b-0.224,h-0.407,h-0.203,-0.168,-0.097,paint);
      for(const u of [a+0.098,b-0.103])
        w.ledge(u-0.022,u+0.022,y+0.024,h-0.218,-0.021,0.049,bronze);
    }
    w.ledge(0,L,top-0.029,top+0.327,-0.171,0.119,warm);
    w.ledge(-0.02,L+0.02,top+0.289,top+0.369,-0.164,0.139,sill);
    for(let j=1;j<6;j++){
      const x=L*j/6;
      w.panel(x-0.012,x+0.012,top-0.018,top+0.285,0.125,grout);
    }
  }
  lid(outline,top+0.231,zinc);
  const d=0.55;
  for(let i=1;i<=6;i++){
    const t=i/8;
    f.ledge(m*t+0.111, f.width-m*t-0.111,top+0.224,top+0.261,reach*t,reach*t+0.031,drip);
  }
  // The upper crosspiece stays at the abutment, behind the glazing.
  f.ledge(0.093,f.width-0.093,58.305,58.457,0.25,d,warm);
  f.ledge(0,f.width,60.452,61.756,0.25,0.604,warm);
  f.ledge(-0.028,f.width+0.028,61.702,61.826,-0.206,0.657,sill);
  for(const x of [0,f.width-0.623])
    f.ledge(x,x+0.623,top+0.19,60.51,0.235,0.595,warm);
  for(let j=0;j<11;j++)
    f.ledge(0.617,f.width-0.617,58.505+j*0.167,58.566+j*0.167,0.342,0.41,bronze);
}

// Board joints turn underneath the cantilever. Lines follow the inclined
// planes, very slightly outside their faces, all the way to the mitre.
export function boardMarks(a, b, c, d) {
  for (let j = 1; j < 10; j++) {
    const q = j / 10;
    const l = a.add(d.sub(a).scale(q)),
      r = b.add(c.sub(b).scale(q));
    rod(l, r, 0.017, drip, 4);
  }
  rod(b, c, 0.055, stone, 5);
}

// ERA east door and ACO street detail. Ceiling pans under the smooth
// lintel and narrow backlit glass transoms, not a second awning.
export function eastDoor(f, a, b) {
  f.ledge(a + 0.014, b - 0.014, 3.265, 3.355, -0.466, 0.487, grout);
  for (let i = 0; i < 9; i++) {
    const x = a + ((b - a) * (i + 0.5)) / 9;
    f.ledge(x - 0.026, x + 0.026, 3.224, 3.289, -0.435, 0.485, bronze);
  }
  for (const x of [a, b - 0.138]) {
    f.ledge(x, x + 0.138, 0.155, 3.307, -0.448, 0.082, bronze);
    f.ledge(x - 0.009, x + 0.151, 0.241, 0.477, -0.39, 0.126, stone);
    for (let k = 0; k < 5; k++)
      f.ledge(x + 0.046, x + 0.092, 0.511 + 0.52 * k, 0.572 + 0.52 * k, -0.018, 0.108, warm);
  }
  f.ledge(a, b, 0.162, 0.183, -0.155, 0.237, grout);
  for (let k = 0; k < 4; k++) f.ledge(a, b, 0.182, 0.194, -0.111 + 0.086 * k, -0.081 + 0.086 * k, stone);
}
