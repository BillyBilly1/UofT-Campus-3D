// The Hoskin end is a polygonal apse. Its three windows and the side
// bays have different sill levels. Model the pierced head light by light.
import {
  M,
  B,
  v,
  X,
  Y,
  Z,
  place,
  along,
  quad,
  face,
  rod,
  pole,
  chain,
  arch,
  turn,
  cusps,
  spandrel,
  ash,
  light,
  bed,
  grey,
  dark,
  lead,
  patina,
  slate,
  oak,
  iron,
  lamp,
  sides,
  stonework,
  opening,
  cut,
} from './stone.js';
import { glazing, upperPane } from '../interiors.js';
import { tri } from '../botany.js';
import { drain, slatePlane } from './skyline.js';

// Diamond quarries clipped to each light. The two families of lead strips
// are slightly offset so they do not fight on the face of the glazing.
function diamonds(x, r, bottom, h, y, pitch=0.218) {
  const slope=1.51, gap=slope*pitch, t=0.008;
  for(const s of sides) {
    const p=(u,z) => v(x+s*(u-r),y+0.002*s,z);
    for(let z=bottom-2*r*slope; z<h-t; z+=gap) {
      const a=Math.max(0,(bottom+t-z)/slope);
      const b=Math.min(2*r,(h-t-z)/slope);
      if (b-a<0.009) continue;
      const l=z+a*slope,q=z+b*slope;
      const strip=[p(a,l-t),p(b,q-t),p(b,q+t),p(a,l+t)];
      quad(...(s>0?strip:strip.reverse()),lead);
    }
  }
}

function merlons(w,y,z,n,depth) {
  const pitch=w/n;
  for(let j=0;j<n;j++){
    const x=(j+0.5)*pitch-w/2,r=pitch*0.272;
    B(x-r,y,z,x+r,y+depth,z+0.251,grey);
    B(x-r-0.021,y-0.051,z+0.205,x+r+0.021,y+depth,z+0.273,ash);
    for(const s of sides) {
      const q=v(x+s*(r-0.012),y-0.044,z+0.237);
      const end=v(x+s*(r-0.018),y-0.044,z+0.099);
      rod(q,end,0.034,light,4);
      rod(end,v(x,y-0.044,z+0.014),0.034,light,4);
      B(x+s*r,y-0.033,z-0.017,x+s*(pitch/2),y+depth,z+0.033,ash);
    }
  }
}
function glass(r, apse, n, door) {
  const bottom = apse ? 3.436 : 5.093,
    spring = door?11.823:12.174,
    span = (2 * r) / n;
  const shade = cut(0x34383a);
  face(v(-r, 0.48, bottom), X.scale(r * 2), Z.scale(14.63 - bottom), shade);
  face(v(-r, 0.147, bottom), X.scale(2 * r), Z.scale(14.63 - bottom), glazing(upperPane));
  const rise=door?2.459:2.049;
  spandrel(0,-0.057,spring,r,rise,14.793,0.337,grey,0.55);
  if (door) {
    // Radiating ring of darker voussoirs at the east porch.
    const point=(i,d,y) => {
      const a=Math.PI*(i/30-0.5),u=Math.sin(a);
      return v((r+d)*u,y,spring+(rise+d)*Math.cos(a)*(1-0.55*Math.abs(u)));
    };
    for(let j=0;j<30;j++){
      const a=j+0.039,b=j+0.961;
      const m=[grey,bed,ash,bed,grey][j%5];
      quad(point(a,0.213,-0.121),point(b,0.213,-0.121),point(b,0.46,-0.172),point(a,0.46,-0.172),m);
      quad(point(a,0.46,-0.172),point(b,0.46,-0.172),point(b,0.46,0.018),point(a,0.46,0.018),m);
    }
  }
  for (const [w, y, t, m] of [
    [-0.027, -0.129, 0.079, light],
    [0.042, -0.092, 0.12, ash],
    [0.153, -0.188, 0.075, light],
  ]) {
    arch(0, y, spring, r + w, rise + w, t, 0.273, m, 24, 0.55);
    for (const s of sides) B((r + w) * s, y, bottom, (r + w + t) * s, 0.526, spring, m);
  }
  const foot = apse ? 2.172 : bottom;
  for (let i = 0; i < n; i++) {
    const x = -r + span * (i + 0.5),
      top = spring + 0.219 - 0.472 * Math.abs(x / r);
    if (apse) {
      B(x - span / 2, -0.064, foot, x + span / 2, 0.169, bottom, bed);
      arch(x, -0.138, bottom - 0.442, span * 0.392, 0.342, 0.047, 0.156, light, 12, 0.52);
    }
    arch(x, -0.113, top - 0.36, span * 0.412, 0.46, 0.061, 0.166, ash, 12, 0.47);
    cusps(x, -0.125, top, span * 0.376, light);
    diamonds(x,span*0.5-0.041,bottom,top-0.203,0.121);
    for(const s of sides){
      const u=x+span*0.421*s;
      chain([v(u,-0.034,top-0.371),v(u,-0.041,top+0.083),v(x+span*0.297*s,-0.063,top+0.381),v(x,-0.106,top+0.657)],0.039,ash);
      const t=x+span*0.235*s;
      chain([v(x,-0.092,top+0.057),v(t,-0.053,top+0.394),v(t,-0.065,top+0.673)],0.022,bed,4);
    }
    if (i > 0) {
      const u = x - span / 2,
        h = spring + rise * (1-0.592*Math.abs(u/r))*Math.sqrt(1-(u/r)**2);
      B(u - 0.061, -0.096, foot, u + 0.061, 0.251, h, ash);
      B(u - 0.035, -0.14, foot, u + 0.035, 0.162, h, light);
      for (const s of sides) {
        const p = (a, b) => v(u + s * a * span, -0.081, spring + b * (h - spring));
        chain([p(0.015, 0.031), p(0.054, 0.298), p(0.288, 0.591), p(0.22, 0.821), p(0, 0.986)], 0.046, ash);
      }
    }
  }
  for (let z = bottom + 1.041; z < spring - 0.2; z += 1.071) B(-r, 0.087, z, r, 0.123, z + 0.016, lead);
  B(-r - 0.244, -0.243, foot - 0.161, r + 0.244, 0.483, foot + 0.021, ash);
  B(-r - 0.281, -0.286, foot - 0.023, r + 0.281, 0.276, foot + 0.063, light);
}
function pier(x) {
  for (const [z, h, d, w] of [
    [0.08, 2.269, 0.972, 0.397],
    [2.269, 7.428, 0.818, 0.339],
    [7.428, 12.484, 0.626, 0.296],
    [12.484, 15.29, 0.47, 0.254],
  ]) {
    B(x - w, -d, z, x + w, 0.424, h, bed);
    const n=Math.round((h-z)/0.258);
    for(let j=0;j<n;j++){
      const b=z+j*(h-z)/n,t=b+(h-z)/n-0.012;
      const m=[grey,grey,ash,bed,grey][j%5];
      const d0=d+0.034+0.009*Math.cos(j*7.08);
      B(x-w,-d0,b,x+w,-d+0.067,t,m);
      for(const s of sides) B(x+s*(w-0.01),-d0,b,x+s*(w+0.026),-d+(j%2?0.339:0.22),t,m);
    }
    quad(v(x-w-0.04,-d-0.08,h),v(x+w+0.04,-d-0.08,h),v(x+w+0.04,-d+0.224,h+0.17),v(x-w-0.04,-d+0.224,h+0.17),ash);
    B(x - w - 0.049, -d - 0.071, h - 0.147, x + w + 0.049, 0.252, h, ash);
    B(x - w - 0.076, -d - 0.115, h - 0.073, x + w + 0.076, 0.239, h + 0.027, light);
  }
  turn(x, -0.344, 15.21, 15.914, 0.291, 0.067, bed);
  turn(x, -0.339, 15.907, 16.137, 0.089, 0.031, ash);
}
function bay(w, apse, n, door, bayId) {
  const r = Math.min(1.931, w * 0.331);
  stonework(
    -w / 2,
    w / 2,
    door ? 4.88 : 0.079,
    15.601,
    Math.round(312*w+bayId*73),
    [opening(0, r, apse ? 2.172 : 5.093, 14.63)],
    true,
  );
  glass(r, apse, n, door);
  for (const z of [0.424, 1.629, 14.981, 15.403]) {
    if (door && z<4.88) {
      for (const s of sides) B(1.532*s,-0.36,z,(w/2+0.023)*s,0.514,z+0.129,ash);
    } else B(-w/2-0.023,-0.18,z,w/2+0.023,0.514,z+0.129,z>15?bed:ash);
  }
  merlons(w,-0.188,15.525,door?6:7,0.374);
  pier(-w / 2);
}
export function chapel() {
  westReturn();
  const apex = v(676.632, 249.142, 19.414);
  const outline = [
    [671.017, 249.041],
    [673.764, 244.517],
    [679.511, 244.517],
    [682.23, 249.041],
  ];
  for (let i = 0; i < 3; i++) {
    const [x, y] = outline[i],
      [u, w] = outline[i + 1];
    along(x, y, u, w, (len) => place(v(len / 2, 0), X, () => bay(len, true, 4, false, i)));
    slatePlane(v(x, y, 15.541), v(u, w, 15.541), apex);
    rod(v(x, y, 15.541), apex, 0.079, patina, 6);
  }
  const ridge = v(676.632, 282.639, 19.414);
  rod(apex, ridge, 0.124, patina);
  for (const s of sides) {
    const x = s > 0 ? 682.23 : 671.017;
    const d = v(x, 249.041, 15.541),
      e = v(x, 282.639, 15.541);
    slatePlane(d, e, ridge, apex);
    for(let i=1;i<31;i++){
      const a=d.add(apex.sub(d).scale(i/31));
      const b=e.add(ridge.sub(e).scale(i/31));
      rod(a,b,0.014,lead,4);
    }
    rod(e,ridge,0.069,patina,6);
    B(x-0.171,279.791,0.097,x+0.17,282.638,15.555,grey);
    rod(d, e, 0.125, patina, 7);
    const pitch = 5.126;
    for (let j = 0; j < 6; j++) {
      const y = 249.041 + (j + 0.5) * pitch;
      if (j === 2 && s > 0) continue;
      place(v(x, y), Y.scale(s), () => bay(pitch, false, 3, false, j+9+s*4));
    }
    place(v(x, s > 0 ? 249.041 : 279.797), Y.scale(s), () => {
      drain(5.46, 0, 15.441);
      drain(25.257, 0, 15.441);
    });
  }
  tri(v(682.23,282.639,15.532),v(671.017,282.639,15.532),ridge,grey);
  B(671.021,282.241,0.067,682.229,282.639,15.541,grey);
  // The projecting entrance interrupts the regular nave rhythm.
  place(v(684.489, 261.856), Y, () => {
    bay(5.622, false, 4, true, 19);
    B(-2.813, -0.491, 4.878, 2.813, 2.863, 5.117, bed);
    for (const s of sides) {
      B(1.532 * s, -0.274, 0.072, 2.831 * s, 2.419, 4.939, grey);
      B(2.619 * s, -0.13, 4.882, 2.844 * s, 2.479, 15.693, grey);
      B(1.266 * s, -0.351, 0.093, 1.593 * s, 0.422, 3.128, ash);
      B(0.004 * s, -0.091, 0.109, 1.141 * s, 0.14, 2.828, oak);
      B(0.054*s,-0.173,0.189,0.102*s,-0.071,2.767,oak);
      B(0.067*s,-0.167,0.162,1.103*s,-0.076,0.308,oak);
      B(0.067*s,-0.167,2.673,1.103*s,-0.076,2.797,oak);
      for (let j=0;j<4;j++){
        const x=s*(0.086+j*0.326);
        B(x,-0.162,0.309,x+0.042*s,-0.083,2.683,oak);
      }
      for(const z of [1.192,1.705]) rod(v(s*0.148,-0.197,z),v(s*0.148,-0.081,z),0.049,iron,8);
      for(const x of [1.101,1.296,1.461]){
        const d=0.389-(x-1.13)*0.18;
        pole(s*x,-d,0.114,3.079,0.072,light);
        for(const z of [0.149,0.411,2.914]) turn(s*x,-d,z,z+0.096,0.094,0.087,ash);
      }
      for(let j=0;j<13;j++){
        const z=0.159+j*0.336;
        B(s*1.886,-0.727,z,s*2.352,-0.632,z+0.317,j%3?bed:grey);
      }
      const lx=2.955*s;
      turn(lx,-1.14,0.089,0.431,0.118,0.071,iron);
      pole(lx,-1.14,0.431,2.484,0.043,iron);
      turn(lx,-1.14,2.372,2.511,0.067,0.153,lead);
      turn(lx,-1.14,2.507,2.951,0.124,0.157,lamp,6);
      turn(lx,-1.14,2.946,3.113,0.191,0.017,iron,6);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        const p=(r,z)=>v(lx+r*Math.cos(a),-1.14+r*Math.sin(a),z);
        rod(p(0.136,2.49),p(0.17,2.957),0.015,iron,5);
      }
      for (let j = 0; j < 3; j++)
        B((0.094 + j * 0.337) * s, -0.128, 0.344, (0.373 + j * 0.337) * s, -0.091, 2.669, new M(0x92542d, 0.0218));
      B(1.071 * s, -0.163, 0.176, 1.248 * s, 0.211, 2.934, ash);
      pole(0.148 * s, -0.184, 1.222, 1.705, 0.036, lead);
      B(0.015 * s, -0.078, 2.919, 1.267 * s, 0.181, 4.016, bed);
      B(0.05*s,-0.159,3.009,0.497*s,-0.077,3.584,dark);
      cusps(0.271*s,-0.206,3.623,0.256,ash);
      diamonds(0.269*s,0.217,3.008,3.561,-0.171,0.11);
      arch(0.27*s,-0.181,3.493,0.241,0.24,0.05,0.119,ash,12,0.48);
      B(1.874 * s, -0.689, 0.074, 2.367 * s, 0.33, 4.809, grey);
      for (const z of [0.519, 1.97, 2.681, 4.491]) B(1.814 * s, -0.746, z, 2.421 * s, 0.176, z + 0.129, light);
    }
    spandrel(0, -0.156, 3.071, 1.294, 1.095, 4.917, 0.526, grey, 0.51);
    arch(0, -0.398, 3.071, 1.266, 1.091, 0.217, 0.357, ash, 22, 0.51);
    B(-1.294, -0.254, 2.803, 1.291, 0.178, 2.936, ash);
    for(const d of [-0.462,-0.333,-0.25]) arch(0,d,3.073,1.072-d*0.751,0.958-d*0.71,0.063,0.214,light,22,0.51);
    arch(0,-0.294,2.904,1.109,1.072,0.121,0.26,light,20,0.52);
    B(-2.752,-0.573,4.947,2.752,-0.096,5.104,ash);
    B(-2.752,-0.54,4.84,2.752,-0.075,4.976,bed);
    merlons(5.462,-0.491,5.099,6,0.354);
    B(-1.268,-0.486,0.069,1.268,0.06,0.143,ash);
    B(-1.533,-0.714,0.041,1.533,-0.469,0.159,light);
    // The approach meets the path between the boxwood bushes.
    for(let j=0;j<4;j++){
      const y=-0.699-j*0.489;
      for(const s of sides)B(0.007*s,y-0.483,0.067,(j<2?1.124:0.889)*s,y,0.151,ash);
    }
    // Hood stones and carved label stops return into the buttresses.
    for (const s of sides) {
      for(let j=1;j<12;j++){
        const a=j*Math.PI/24;
        const P=(r)=>v(r*s*Math.sin(a),-0.407,3.071+(r-0.172)*Math.cos(a)*(1-0.51*Math.sin(a)));
        rod(P(1.332),P(1.492),0.009,bed,4);
      }
      for(let j=0;j<8;j++){
        const z=0.36+j*0.325;
        B(1.188*s,-0.384,z,1.518*s,-0.202,z+0.311,(j+s)%3 ? ash:bed);
      }
      for(const z of [3.156,3.216,3.267])
        B(1.422*s,-0.486,z,1.674*s,-0.114,z+0.052,z===3.216?ash:bed);
      for(const z of [0.589,2.302]){
        B(0.899*s,-0.193,z,1.062*s,-0.139,z+0.049,lead);
        rod(v(1.034*s,-0.196,z-0.034),v(1.034*s,-0.196,z+0.086),0.021,iron,6);
      }
    }
    for (const s of sides)
      slatePlane(v(-2.911, 1.69 + s * 1.911, 15.839), v(2.911, 1.69 + s * 1.911, 15.839), v(0, 1.69, 18.183));
    for (const s of sides)
      slatePlane(v(s * 2.911, -0.221, 15.839), v(s * 2.911, 3.601, 15.839), v(0, 1.69, 18.183));
    B(-2.899, -0.222, 15.657, 2.891, 3.694, 15.863, patina);
    pier(2.711);
  });
  B(666.231, 249.351, 10.028, 671.221, 263.706, 10.282, patina);
  B(666.274, 258.141, 12.089, 671.221, 263.641, 12.342, lead);
}

// Lower west return at the Hoskin apse. The two roof levels abut the
// nave at x=671.017. T138549, T138551 and T138553 share the same masonry.
function westReturn() {
  function lightPair(x,lo,top) {
    const r=.683, spring=top-.726;
    face(v(x-r,.873,lo),X.scale(2*r),Z.scale(top-lo),dark);
    face(v(x-r,.191,lo),X.scale(2*r),Z.scale(top-lo),glazing(upperPane));
    spandrel(x,-.006,spring,r,.611,top,.391,grey,.48);
    arch(x,-.11,spring,r,.611,.085,.306,ash,18,.48);
    for(const s of sides) {
      const c=x+s*.341;
      B(x+s*r,-.087,lo,x+s*(r+.087),.47,spring,ash);
      B(x+s*(r+.092),-.046,lo,x+s*(r+.146),.248,spring,bed);
      arch(c,-.085,spring-.31,.267,.394,.062,.231,light,10,.48);
      cusps(c,-.119,spring-.04,.247,ash);
      diamonds(c,.277,lo+.067,spring-.202,.156,.177);
      B(c-.28,.067,lo+.873,c+.28,.179,lo+.901,lead);
      for(const z of [lo+.161,spring-.23])B(x+s*.645,-.135,z,x+s*.799,.226,z+.098,light);
    }
    B(x-.052,-.118,lo,x+.052,.251,spring+.312,ash);
    B(x-.028,-.151,lo,x+.028,.097,spring+.296,light);
    B(x-.894,-.226,lo-.138,x+.894,.486,lo+.019,ash);
    B(x-.932,-.26,lo-.041,x+.932,.463,lo+.045,light);
  }
  function side(x,y,u,t,h,bays,seed) {
    along(x,y,u,t,w=>{
      const holes=[];
      for(const c of bays) {
        holes.push(opening(c,.683,1.546,4.073),opening(c,.683,5.819,8.517));
      }
      stonework(0,w,.005,h,seed,holes,true,.418);
      for(const c of bays) {
        lightPair(c,1.546,4.073);
        lightPair(c,5.819,8.517);
      }
      for(const z of [.394,.632,4.506,h-.351,h-.128]) {
        B(-.039,-.142,z,w+.037,.36,z+.107,ash);
        B(-.07,-.172,z+.081,w+.066,.318,z+.134,light);
      }
      for(const x of [.139,w-.14]) {
        for(let k=0;k<27;k++) {
          const z=.13+k*(h-.367)/27;
          B(x-.167,-.163,z,x+.164,.071,z+(h-.367)/27-.013,k%3?bed:ash);
        }
      }
      B(-.068,-.169,h+.006,w+.068,.429,h+.085,lead);
    });
  }
  side(666.68,249.35,671.017,249.374,10.264,[2.126],310);
  side(666.62,257.98,666.68,249.35,10.264,[2.211,6.342],311);
  side(666.59,263.54,666.62,257.98,12.321,[2.779],312);
  side(671.017,263.57,666.59,263.54,12.321,[],313);
  B(666.604,257.964,10.249,671.119,258.231,12.327,grey);
  for(let j=0;j<6;j++) B(666.441+j*.772,249.399,10.281,666.477+j*.772,257.97,10.328,lead);
  for(const y of [249.884,257.582,263.014]) {
    const h=y>260?12.22:10.19;
    pole(666.357,y,.321,h,.061,patina,8);
    for(let t=.693;t<h;t+=1.453) B(666.264,y-.049,t,666.659,y+.049,t+.046,lead);
    rod(v(666.357,y,.321),v(666.164,y,.193),.065,patina,8);
  }
}
