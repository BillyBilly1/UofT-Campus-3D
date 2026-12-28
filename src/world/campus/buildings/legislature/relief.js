// Credit Valley sandstone, porch and north library. Carving silhouettes
// follow TOBuilt OntarioLegislature2, 4 and 5. The relief is interpreted:
// no lettering or heraldic charges have been guessed from the photos.
import { V } from '../../../../engine/geometry/math.js';
import { M } from '../../../../engine/geometry/context.js';
import { B, pole, rod } from '../../core/geometry.js';
import { bead, cast, cord } from '../../landscape/queens/grounds.js';
import { brown, cut, trim, shadow, sides, mould, bronze, panel } from './stone.js';
const honed = new M(0xbe9782, 0.0212);
const flute = new M(0x674235, 0.0212);
function leaf(x, y, z, dx, dz, w) {
  const a = new V(x, y, z),
    b = new V(x + dx * 0.68, y - 0.11, z + dz * 0.51),
    c = new V(x + dx, y - 0.036, z + dz);
  rod(a, b, w * 0.212, trim, 6, w);
  rod(b, c, w, cut, 6, w * 0.113);
  rod(a.add(new V(0, -0.038, 0)), b.add(new V(0, -w, 0)), 0.019, honed, 4);
}
function mask(x, y, z, s) {
  const stone = (a, b, c, r, d, h, m = cut) => bead(x + a * s, y + b * s, z + c * s, r * s, d * s, h * s, m, 7);
  stone(0, 0, 0, 0.382, 0.315, 0.431, trim);
  stone(0, -0.217, -0.211, 0.227, 0.211, 0.233);
  for (const side of sides) {
    stone(side * 0.164, -0.297, -0.193, 0.146, 0.126, 0.128);
    stone(side * 0.145, -0.293, 0.067, 0.068, 0.043, 0.046, flute);
    stone(side * 0.313, -0.063, 0.263, 0.113, 0.122, 0.155, cut);
    rod(
      new V(x + side * 0.046 * s, y - 0.348 * s, z + 0.139 * s),
      new V(x + side * 0.309 * s, y - 0.221 * s, z + 0.203 * s),
      0.073 * s,
      cut,
      6,
      0.036 * s,
    );
    for (let j = 0; j < 5; j++)
      leaf(
        x + side * 0.312 * s,
        y - 0.043 * s,
        z + (0.252 - j * 0.138) * s,
        side * (0.196 - 0.019 * j) * s,
        -0.237 * s,
        0.089 * s,
      );
  }
  stone(0, -0.432, -0.079, 0.112, 0.096, 0.087, shadow);
  stone(0, -0.29, -0.337, 0.152, 0.135, 0.054, brown);
}
export function bosses(y) {
  for (const s of sides) {
    const x = 3.776 * s;
    mask(x, y - 0.412, 7.088, 1.163);
    for (let k = 0; k < 4; k++) {
      for (const t of sides) leaf(x, y - 0.192, 5.289 + k * 0.327, t * 0.158, 0.348, 0.088);
    }
    B(x - 0.513, y - 0.586, 7.495, x + 0.513, y - 0.042, 7.662, trim);
    for (let j = 0; j < 7; j++) {
      const a = (j - 3) * 0.153;
      bead(x + a, y - 0.599, 7.621, 0.069, 0.083, 0.095, cut, 6);
    }
    // Enriched springing blocks; fluted inner order inside the wider arch ring.
    for (let j = -8; j <= 8; j++) leaf(x + j * 0.119, y - 0.435, 4.789, j % 2 ? 0.051 : -0.056, 0.226, 0.079);
    for (const t of [3.785, 10.09]) {
      const a = t * s;
      pole(a, -5.271, 1.53, 1.873, 0.419, trim, 12);
      pole(a, -5.271, 1.873, 1.982, 0.496, cut, 12, 0.403);
      bead(a, -5.271, 2.347, 0.459, 0.459, 0.48, trim, 14);
      for (let k = 0; k < 10; k++) {
        const u = (k * Math.PI) / 5;
        const pr = (r, z) => [a + Math.cos(u) * r, -5.271 + Math.sin(u) * r, z];
        cord([pr(0.308, 2.058), pr(0.483, 2.311), pr(0.434, 2.526), pr(0.241, 2.759)], cut, 0.047, 5);
      }
      pole(a, -5.271, 2.726, 2.836, 0.183, cut, 9, 0.092);
    }
  }
}
export function shield(y) {
  // Tapering shield in front of the archivolt, with opposed foliage and
  // sculpted corner figures on either end of the upper loggia.
  cast(
    [
      [0, y - 0.567, 5.725, 0.141, 0.066],
      [0, y - 0.562, 6.027, 0.52, 0.142],
      [0, y - 0.546, 6.902, 0.636, 0.143],
      [0, y - 0.502, 7.086, 0.533, 0.186],
    ],
    trim,
    12,
  );
  for (const s of sides) {
    cord(
      [
        [0, y - 0.648, 5.731],
        [s * 0.546, y - 0.682, 6.064],
        [s * 0.66, y - 0.675, 6.975],
        [0, y - 0.677, 7.097],
      ],
      cut,
      0.048,
      6,
    );
    cord(
      [
        [s * 0.458, y - 0.356, 7.271],
        [s * 0.847, y - 0.403, 6.682],
        [s * 1.237, y - 0.266, 6.179],
        [s * 1.773, y - 0.209, 5.921],
      ],
      cut,
      0.134,
      7,
    );
    for (let j = 0; j < 7; j++) {
      const x = s * (0.638 + 0.142 * j),
        z = 6.856 - 0.161 * j;
      leaf(x, y - 0.371, z, s * 0.398, 0.125, 0.123);
      leaf(x, y - 0.339, z, s * 0.212, -0.322, 0.105);
    }
    const x = s * 2.611;
    B(x - 0.394, y - 0.43, 7.136, x + 0.394, y + 0.572, 8.244, brown);
    cast(
      [
        [x, y - 0.11, 8.071, 0.372, 0.438],
        [x, y + 0.02, 8.847, 0.426, 0.526],
        [x, y - 0.127, 9.323, 0.344, 0.431],
      ],
      trim,
      10,
    );
    mask(x, y - 0.345, 9.449, 0.853);
    for (const j of sides) {
      const t = x + j * 0.227;
      rod(new V(t, y - 0.441, 8.232), new V(t, y - 0.327, 9.015), 0.109, cut, 7, 0.159);
      bead(t, y - 0.483, 8.241, 0.137, 0.202, 0.112, cut);
    }
  }
  B(-0.492, y - 0.701, 7.096, 0.492, y - 0.273, 7.313, cut);
  for (let i = -2; i <= 2; i++) pole(i * 0.205, y - 0.536, 7.306, 7.583 - 0.03 * Math.abs(i), 0.096, trim, 6, 0.031);
  for (let k = 0; k < 2; k++)
    for (let i = -1; i <= 1; i++) leaf(i * 0.257, y - 0.713, 6.118 + 0.435 * k, i * 0.042, 0.348, 0.096);
}
export function oak(z, y) {
  const wood = new M(0x975932, 0.0218),
    dark = new M(0x63321e, 0.0218),
    brass = new M(0xb58745, 0.57);
  for (const s of sides) {
    const x = 0.621 * s;
    // A narrow raised oak frame leaves the existing vestibule glass
    // exposed. The bronze kick plates sit just clear of the threshold.
    B(x-.574,y-.203,z+.009,x+.573,y-.064,z+.623,wood);
    B(x-.572,y-.212,z+2.755,x+.573,y-.059,z+2.864,wood);
    B(x-.498,y-.232,z+.087,x+.498,y-.193,z+.424,brass);
    for(const sign of sides){
      const u=x+sign*.481;
      B(u-.092,y-.211,z+.586,u+.092,y-.021,z+2.78,wood);
      B(u-.031,y-.242,z+.493,u+.031,y-.192,z+2.806,dark);
      B(x+sign*.389-.018,y-.195,z+.624,x+sign*.389+.019,y-.027,z+2.716,brass);
      for(const t of [.116,.403]){
        const a=new V(x+sign*.456,y-.241,z+t);
        rod(a,a.add(new V(0,-.019,0)),.021,dark,6);
      }
    }
    for(const t of [.643,2.746]){
      B(x-.411,y-.208,z+t-.061,x+.412,y-.033,z+t+.065,wood);
      B(x-.457,y-.234,z+t-.022,x+.456,y-.203,z+t+.023,dark);
    }
    if(s<0){
      const paper=new M(0xe4dfd4,.0214);
      B(x-.141,y-.074,z+1.196,x+.175,y-.038,z+1.568,paper);
      B(x-.125,y-.073,z+1.736,x+.143,y-.042,z+1.902,paper);
      mould(x+.014,y-.079,z+1.387,.083,.018,.009,true,12,[flute]);
      rod(new V(x-.061,y-.091,z+1.457),new V(x+.088,y-.091,z+1.318),.012,flute,5);
      for(let i=0;i<3;i++)panel(x-.083,x+.091,y-.081,z+1.761+i*.047,z+1.773+i*.047,flute);
    }
    const handle = 0.159 * s;
    pole(handle, y - 0.376, z + 0.959, z + 1.678, 0.032, brass, 7);
    for (const t of [0.961, 1.676])
      rod(new V(handle, y - 0.191, z + t), new V(handle, y - 0.372, z + t), 0.042, brass, 6);
  }
}

export function northCarvings(y){
  // Two looped stone panels and the relief across all four springers.
  // The line of cut foliage returns into the inner order.
  for(const s of sides){
    const x=s*4.878;
    B(x-.785,y-.087,4.68,x+.785,y+.034,5.403,brown);
    for(const t of [4.684,5.394])B(x-.807,y-.176,t-.037,x+.807,y-.091,t+.036,cut);
    for(const sign of sides){
      const p=x+.776*sign;
      B(p-.031,y-.169,4.667,p+.031,y-.101,5.414,cut);
    }
    for(let j=-2;j<=2;j++){
      for(const h of [4.926,5.154]){
        mould(x+j*.273,y-.111,h,.109,.044,.093,true,10,[trim,cut]);
        const a=new V(x+j*.273,y-.229,h);
        rod(a,a.add(new V(s*.115,-.013,.094)),.029,trim,5,.016);
      }
    }
    for(const k of [s*3.018,s*6.051]){
      const width=Math.abs(k)>4?.874:1.908,n=width>1?9:4;
      const h=width>1?2.564:2.468;
      B(k-width/2,y-.242,h-.24,k+width/2,y+.051,h+.087,trim);
      B(k-width/2-.031,y-.327,h-.263,k+width/2+.032,y-.087,h-.213,cut);
      for(let j=0;j<n;j++){
        const p=k+width*((j+.5)/n-.5);
        for(const a of sides)leaf(p,y-.244,h-.22,a*.078,.183,.054);
        bead(p,y-.296,h-.013,.048,.059,.046,cut,6);
      }
      B(k-width/2-.031,y-.337,h+.079,k+width/2+.038,y+.087,h+.116,cut);
    }
    const u=3.044*s;
    for(const z of [3.335,3.621,4.063,4.286]){
      pole(u,y-.555,z,z+.045,.258,flute,8);
    }
    rod(new V(u,y-.554,4.398),new V(u,y-.554,4.639),.298,flute,8,.066);
    pole(u,y-.551,4.633,4.786,.031,flute,7);
    rod(new V(u,y-.556,3.247),new V(u,y-.556,3.069),.139,flute,7,.043);
    for(const j of sides){
      const p=s*2.329+j*.173;
      pole(p,y-.277,1.074,2.341,.062,bronze,8);
      pole(p,y-.277,2.237,2.364,.094,trim,7);
    }
    for(let j=0;j<6;j++){
      const a=s*(1.867+.124*j),h=6.635+.071*j;
      leaf(a,y-.165,h,-s*.204,.291,.083);
      leaf(a,y-.155,h,-s*.229,-.022,.067);
    }
  }
  for(const [d,r,n] of [[-.304,2.281,28],[.504,2.037,27],[1.269,2.052,23]]){
    const p=(j,u,h)=>new V(Math.cos(j*Math.PI/n)*u,y+d-h,3.14+Math.sin(j*Math.PI/n)*u);
    for(let j=0;j<n;j++){
      const tip=p(j+.471,r-.077,.053);
      rod(p(j+.076,r+.052,.027),tip,.028,trim,5,.061);
      rod(tip,p(j+.895,r+.052,.027),.061,cut,5,.024);
      bead(tip.x,tip.y-.018,tip.z,.039,.065,.045,honed,6);
    }
  }
  // Recessed stone half-round above the pair of oak doors.
  for(let i=-7;i<=7;i++){
    const x=i*.135,h=4.57+.412*Math.sqrt(1-(i/7.5)**2);
    panel(x-.068,x+.068,1.405,4.492,h+.062,flute);
    leaf(x,1.37,4.502,.074*Math.sign(i),h-4.505,.089);
    for(const s of sides)leaf(x,1.335,4.523,.091*s,(h-4.514)*.577,.052);
  }
}
