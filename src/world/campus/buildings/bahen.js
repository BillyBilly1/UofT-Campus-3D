// The entrance is against the old masonry return, not in the middle of the
// podium. 138723 is the low wing, 138719 the set-back tower and south drum.
// See docs/facades.md for viewpoints and the limits of the measurements.
import { northLabs, sunScreen, drum } from './bahen-labs.js';
import { inscription, tri } from './bloor/detail.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { bahenStair as stair } from '../../../simulation/campus/bahen.js';
import { B, face, rod, pole, quad } from '../core/geometry.js';
import { place, label, emitter } from './design.js';
import { curtain, southStair } from './portals.js';
import { rail } from './landmarks.js';
import { glazing, railPane, upperPane } from './interiors.js';
import { reveal, aluminium, bronze } from './reveals.js';

const buff = new M(0xd1c9ac, 0.0215),
  cream = new M(0xe0d7c4, 0.0214);
const granite = new M(0x635f5e, 0.0212),
  charcoal = new M(0x363536, 0.26);
const dark = new M(0x263033, 0.35),
  white = new M(0xe0dfd8, 0.43);
const teal = new M(0x567d7b, 0.48),
  glow = new M(0xffe6c1, 1.54);

function eastDoors() {
  const { radius, run, rise, tread } = stair;
  southStair(radius, -run, 5, rise, tread, granite);
  for (const x of [-3.52, 3.52]) {
    rail(new V(x, -5.9, 0.21), new V(x, -4.15, 0.801), Y);
    B(x - 0.35, -3.96, 0.795, x + 0.35, -0.14, 1.01, granite);
  }
  // Stone side return against the old brick building, and the shallow
  // stainless control pedestal beside the southernmost door.
  B(-4.54, -0.22, 0.1, -3.96, 1.87, 12.98, buff);
  B(-3.72,-0.94,0.802,-3.08,-0.47,1.719,aluminium);
  for(const x of [-3.719,-3.081]) tri(new V(x,-0.938,1.715),new V(x,-0.47,1.715),new V(x,-0.47,1.964),aluminium);
  B(-3.716,-0.496,1.706,-3.086,-0.463,1.96,aluminium);
  const edge=(x,t)=>new V(x,-0.951+t*0.496,1.714+t*0.266);
  quad(edge(-3.738,0),edge(-3.064,0),edge(-3.064,1),edge(-3.738,1),white);
  quad(...[[-3.624,0.34],[-3.18,0.34],[-3.18,0.579],[-3.624,0.579]].map(([x,t])=>edge(x,t).add(Z.scale(0.014))),charcoal);
  B(-3.691,-0.952,1.667,-3.11,-0.936,1.689,bronze);
  B(3.13, -3.8, 0.8, 4.23, -2.97, 1.96, granite);
  B(3.12, -3.815, 1.96, 4.24, -2.96, 2.01, aluminium);
  B(3.26, -3.824, 0.89, 3.91, -3.806, 1.88, white);
  for (const z of [1.01, 1.69]) B(3.26, -3.832, z, 3.91, -3.82, z + 0.035, dark);
  inscription('BAHEN',3.363,-3.844,1.751,0.442,0.074,dark);
  inscription('40',3.433,-3.844,1.374,0.278,0.177,dark);
  inscription('ST GEORGE',3.313,-3.844,1.214,0.532,0.058,dark);
  // Five narrow, light-coloured doors in a deep stainless transom.
  B(-3.97, 0.005, 0.04, 3.97, 6, 0.8, granite);
  B(-3.99, 0.16, 0.8, -3.95, 6, 12.97, buff);
  entryGallery();
  for (let j = 0; j < 5; j++) {
    const x = -2.96 + j * 1.07;
    curtain(x, 1.07, 0.08, 0.801, 3.22, white, true, j % 2 === 0);
    for (const a of [x, x + 0.965]) B(a, -0.02, 0.8, a + 0.105, 0.074, 3.23, white);
    B(x, -0.022, 0.8, x + 1.07, 0.077, 1.07, white);
    B(x, -0.022, 3.015, x + 1.07, 0.077, 3.225, white);
    curtain(x, 1.07, 3.72, 0.801, 3.22, aluminium, true, j % 2 === 0);
    const hand = x+(j%2 ? 0.137 : 0.933), hinge = x+(j%2 ? 1.006 : 0.064);
    for (const y of [0.08,3.72]) {
      for (const u of [x+0.112,x+0.951]) B(u-0.012,y-0.092,1.064,u+0.012,y-0.028,3.024,bronze);
      for (const z of [1.081,1.995,2.791]) {
        B(hinge-0.042,y-0.133,z,hinge+0.042,y-0.081,z+0.138,aluminium);
        pole(hinge,y-0.138,z, z+0.137,0.019,bronze,6);
      }
      for (const z of [1.609,2.225]) {
        B(hand-0.042,y-0.116,z-0.067,hand+0.042,y-0.084,z+0.069,aluminium);
        rod(new V(hand,y-0.113,z),new V(hand,y-0.154,z),0.035,bronze,8);
      }
      B(x+0.075,y-0.116,0.808,x+0.993,y-0.093,0.917,aluminium);
      B(x+0.117,y-0.038,3.027,x+0.937,y-0.021,3.051,bronze);
    }
  }
  for (const [a, b] of [
    [-4, -2.96],
    [2.39, 3.98],
  ])
    curtain(a, b - a, 0.08, 0.8, 3.22, bronze, false, false);
  B(-3.99, -0.11, 3.22, 3.99, 3.95, 3.42, aluminium);
  B(-3.098,-0.119,0.786,2.523,0.104,0.817,aluminium);
  B(-3.112,-0.117,3.188,2.518,0.145,3.232,bronze);
  for (const x of [-3.087,2.39]) {
    B(x,-0.139,0.8,x+0.127,0.201,3.229,aluminium);
    B(x+0.012,-0.154,0.876,x+0.116,-0.125,3.168,white);
  }
  for (let j=0;j<5;j++) {
    const y = -run+j*tread, z = 0.209+j*rise;
    for (let i=0;i<9;i++) {
      const x=(i-4+(j%2?0.47:0))*0.873;
      B(x-0.005,y-0.004,z-0.14,x+0.005,y+0.021,z-0.029,charcoal);
      B(x-0.005,y+0.108,z-0.025,x+0.005,y+tread,z+0.003,charcoal);
    }
  }
  for (const x of [-2, 0, 2]) B(x - 0.38, 1.93, 3.184, x + 0.38, 2.05, 3.22, glow);
  // Clear skylight behind the projecting canopy, with transverse bridges.
  face(new V(-3.98, 0.087, 3.42), X.scale(7.96), Z.scale(9.56), glazing());
  for (let i = 0; i <= 4; i++) {
    const x = -3.98 + i * 1.99;
    B(x - 0.046, -0.028, 3.42, x + 0.046, 0.34, 13, aluminium);
  }
  for (const z of [4.84, 8.69, 12.86]) {
    B(-4, -0.032, z, 4, 0.28, z + 0.13, aluminium);
    B(-4, 2.94, z - 0.17, 4, 6, z + 0.035, cream);
    B(-4, 3.03, z - 0.215, 4, 3.2, z - 0.177, glow);
    if (z<12) {
      face(new V(-3.96,2.969,z+0.039),X.scale(7.92),Z.scale(1.019),glazing(railPane));
      B(-4,2.92,z+1.058,4,3.03,z+1.119,bronze);
      for(let j=-3;j<=3;j++) B(j*1.23-0.024,2.94,z,j*1.23+0.024,3.017,z+1.071,aluminium);
    }
  }
  for (let i = 0; i <= 8; i++) {
    const x = -3.98 + i * 0.995;
    B(x - 0.048, -4.36, 3.773, x + 0.048, 0.25, 3.925, bronze);
    B(x - 0.083, -4.39, 3.729, x + 0.083, 0.12, 3.777, charcoal);
    if (i < 8) face(new V(x, -4.42, 3.937), X.scale(0.995), Y.scale(4.48), glazing(railPane));
    for (const y of [-4.239,-2.313,-0.137]) {
      pole(x,y,3.894,3.959,0.054,aluminium,8);
      pole(x,y,3.951,3.976,0.027,bronze,6);
      if (i<8) B(x,y-0.027,3.831,x+0.995,y+0.035,3.891,aluminium);
    }
    if (i % 2 === 0) {
      rod(new V(x, -2.76, 3.54), new V(x, -2.76, 3.782), 0.025, bronze);
      B(x-0.041,-2.812,3.61,x+0.041,-2.715,3.796,aluminium);
    }
  }
  B(-4, -4.43, 3.927, 4, -4.406, 3.958, teal);
  B(-3.99, -2.862, 3.28, 4, -2.68, 3.664, new M(0x302725, 0.27));
  label(
    'BAHEN CENTRE FOR INFORMATION TECHNOLOGY',
    new V(0, -2.868, 3.475),
    X,
    6.93,
    0.172,
    0.019,
    new M(0xf8eee0, -1.42),
  );
  emitter(new V(0, 1.5, 2.99), 5, 1.21, 0xffdfb0);
}

// Only the first part of the atrium is visible beyond the second set of
// doors. Keep the centre of the corridor clear between both column lines.
function entryGallery() {
  const honey = new M(0x9a6845,0.0218), warm = new M(0xcea877,0.0218);
  B(-3.98,5.97,0.241,3.98,10.894,0.799,cream);
  B(-3.98,10.823,0.78,4,10.926,12.987,new M(0x686156,-1.31));
  B(-3.991,5.985,0.791,-3.944,10.854,12.983,buff);
  B(3.951,0.16,0.79,4.024,10.851,12.969,honey);
  B(-3.981,0.276,12.763,3.985,10.849,12.962,cream);
  for(let j=0;j<11;j++) {
    const y=0.64+j*0.933;
    B(-3.967,y,12.553,3.967,y+0.099,12.81,aluminium);
    B(-3.883,y+0.167,12.72,3.896,y+0.836,12.759,glow);
  }
  for(const s of [-1,1]) {
    for (const y of [4.462,7.391,10.321]) {
      const x=s*3.033;
      pole(x,y,0.796,12.755,0.221,warm,18);
      pole(x,y,0.793,1.358,0.231,bronze,18);
      for(const z of [1.328,4.642,8.497,12.423]) pole(x,y,z,z+0.077,0.241,aluminium,18);
    }
    const x=s*3.666;
    B(x-0.257,4.517,1.106,x+0.244,10.127,1.211,honey);
    for (let j=0;j<5;j++) {
      const t=4.559+j*1.363;
      B(x-0.241,t,0.797,x+0.221,t+0.082,1.121,bronze);
      B(x-0.078,t,1.184,x+0.124,t+0.288,1.245,glow);
      for(const z of [2.204,6.262,9.684]) {
        const d=s*3.895;
        B(d-0.04,t,z,d+0.043,t+1.132,z+1.721,bronze);
        for(let k=0;k<6;k++) B(d-0.056,t+0.041,z+0.083+k*0.282,d+0.064,t+1.09,z+0.134+k*0.282,aluminium);
      }
    }
  }
  for (const z of [4.84,8.69]) {
    B(-3.976,5.966,z-0.157,3.977,10.87,z+0.042,cream);
    for(let j=-5;j<=5;j++) {
      const x=j*0.663;
      rod(new V(x,2.918,z-0.06),new V(x,2.966,z-0.06),0.063,bronze,9);
    }
  }
  for (const y of [5.346,8.29]) {
    B(-1.939,y,4.57,1.923,y+0.115,4.689,glow);
    emitter(new V(0,y,4.404),5.611,3.55,0xffdfb0);
  }
}

function glassBox() {
  // Suspended two-level reading bay, glazed on three sides, point fixings.
  const a = 3.94,
    b = 8.72,
    d = -3.08;
  B(a, 0.91, 4.5, b, 1.1, 14.42, new M(0x425965, 0.32));
  face(new V(a, d, 4.54), X.scale(b - a), Z.scale(9.87), glazing());
  for (const x of [a, b]) {
    face(new V(x, d, 4.54), Y.scale(3.99), Z.scale(9.87), glazing(railPane));
    for (const y of [d, d + 1.48, -0.06]) B(x - 0.018, y, 4.54, x + 0.018, y + 0.034, 14.43, teal);
  }
  for (const z of [4.36, 8.74, 13.04]) {
    B(a, d, z, b, 1, z + 0.238, aluminium);
    B(a, d + 0.06, z - 0.052, b, 1, z, cream);
    if (z > 5) B(a + 0.63, d + 0.76, z - 0.124, b - 0.77, d + 0.93, z - 0.05, glow);
  }
  for (const z of [4.75, 6.69, 8.85, 10.97, 13.14, 14.39]) {
    B(a, d - 0.024, z, b, d + 0.019, z + 0.027, teal);
    for (let j = 0; j <= 3; j++) {
      const x = a + ((b - a) * j) / 3;
      const hub = new V(x,d+0.21,z);
      rod(new V(x,d-0.041,z),hub,0.046,aluminium,8);
      for (const s of [-1,1]) {
        if (x+s*0.105<a || x+s*0.105>b) continue;
        for(const t of [-1,1]) {
          if (z+t*0.126>14.42) continue;
          const p = new V(x+s*0.105,d,z+t*0.126);
          rod(hub,p,0.015,aluminium,5);
          rod(p.sub(Y.scale(0.024)),p.add(Y.scale(0.019)),0.032,bronze,8);
        }
      }
    }
  }
  for (let i = 1; i < 3; i++) {
    const x = a + ((b - a) * i) / 3;
    B(x - 0.015, d - 0.022, 4.57, x + 0.015, d + 0.01, 14.41, teal);
    face(new V(x, d, 4.61), Y.scale(0.36), Z.scale(9.77), glazing(railPane));
  }
  for (const z of [4.62, 9]) {
    pole(4.478,-0.624,z-0.072,z+4.214,0.211,cream,18);
    for (let j=0;j<7;j++) {
      const u=-2.841+j*0.497;
      B(a+0.087,u,z+3.91,b-0.082,u+0.053,z+4.047,aluminium);
    }
    for(const x of [4.93,7.794]) B(x-0.157,-2.57,z+3.797,x+0.157,0.624,z+3.926,cream);
    for (let i = 0; i < 3; i++) {
      const x = 4.82 + 1.44 * i;
      B(x - 0.42, -2.22, z + 0.36, x + 0.42, -1.49, z + 0.53, bronze);
      const seat = new M(i === 1 ? 0x925043 : 0x334650, 0.0218);
      B(x - 0.42, -1.6, z + 0.4, x + 0.42, -1.46, z + 1.05, seat);
      B(x - 0.39, -2.214, z + 0.527, x + 0.388, -1.651, z+0.624,seat);
      for(const s of [-1,1]) B(x+s*0.39-0.042,-2.192,z+0.457,x+s*0.39+0.042,-1.577,z+0.797,seat);
      for (const s of [-1, 1]) B(x + s * 0.32 - 0.024, -2.1, z, x + s * 0.32 + 0.024, -1.54, z + 0.39, charcoal);
    }
    pole(6.41, -1.31, z + 2.48, z + 4.12, 0.016, bronze);
    pole(6.41, -1.31, z + 2.24, z + 2.58, 0.144, glow);
  }
}

function eastWing() {
  const end = 34.13;
  B(3.98, 0.01, 0.028, end, 3.47, 0.36, granite);
  B(3.98, 0.14, 4.21, end, 3.52, 4.39, cream);
  B(3.98, 3.47, 0.36, end, 3.61, 4.24, new M(0x725843, -1.38));
  for (let i = 0; i < 20; i++) {
    const x = 3.98 + ((end - 3.98) * i) / 20,
      w = (end - 3.98) / 20;
    face(new V(x, 0.07, 0.36), X.scale(w), Z.scale(3.85), glazing());
    B(x - 0.046, -0.05, 0.36, x + 0.046, 0.18, 4.22, bronze);
    B(x, 0.86, 3.13, x + w, 1, 3.4, new M(0x70291f));
    B(x+0.224,1.953,4.123,x+1.165,2.139,4.216,new M(0xf9d093,1.25));
    if (i % 3 !== 0) {
      B(x + 0.14, 0.79, 1.07, x + 1.34, 1.58, 1.17, new M(0xb88454, 0.0218));
      for (const a of [x + 0.21, x + 1.21]) B(a, 0.84, 0.36, a + 0.058, 1.53, 1.08, charcoal);
      B(x + 0.46, 1.71, 0.36, x + 0.97, 2.05, 1.35, bronze);
    }
  }
  for (const [i,x] of columns.entries()) {
    pole(x, -0.74, 0.14, 4.39, 0.346, charcoal, 20);
    pole(x, -0.74, 0.14, 0.33, 0.375, granite, 18);
    pole(x,-0.74,0.328,0.407,0.354,bronze,24);
    pole(x,-0.74,3.925,4.033,0.381,granite,24);
    B(x - 0.27, -1.36, 4.025, x + 0.27, 1.62, 4.39, precastBeam);
    if (i>0) {
      const l=x-1.681;
      pole(l,-0.53,3.71,4.383,0.023,bronze,6);
      pole(l,-0.53,3.407,3.843,0.128,glow,12);
      pole(l,-0.53,3.841,3.887,0.147,bronze,12);
    }
  }
  B(end - 0.08, -0.698, 0.04, end + 0.04, 2.17, 13, buff);
  B(8.72, -0.69, 4.36, end, 1.13, 5.28, buff);
  B(8.72, -0.69, 12.37, end, 1.13, 13, buff);
  B(8.69, -0.754, 12.99, end + 0.04, 1.14, 13.1, bronze);
  // St George, reading south to north. The school plaque is the only
  // broad pier separating the first punched light from the tall blades.
  for (const [a, b] of [
    [8.72, 9.02],
    [10.73, 13.839],
    [19.44, 22.813],
    [24.871, 27.45],
    [31.22, end],
  ]) {
    B(a, -0.69, 5.28, b, 0.05, 12.37, buff);
    B(a, -0.699, 5.246, b, -0.682, 5.29, buff);
  }
  for (const [a, b, n] of [
    [9.02, 10.73, 1],
    [13.839, 19.44, 3],
    [22.813, 24.871, 1],
    [27.45, 31.22, 2],
  ]) {
    const tall = n === 3;
    const z = tall ? 5.28 : 5.817,
      head = tall ? 12.37 : 9.48;
    if (!tall) {
      B(a, -0.69, 5.28, b, 0, z, buff);
      B(a, -0.69, head, b, 0, 12.37, buff);
    }
    face(new V(a, -0.44, z), X.scale(b - a), Z.scale(head - z), glazing(upperPane));
    B(a, 1.08, z, b, 1.14, head, new M(0x475153, 0.23));
    for (let j = 0; j <= n; j++) {
      const x = a + ((b - a) * j) / n;
      B(x - 0.05, -0.708, z, x + 0.05, 1.11, head, bronze);
    }
    B(a, -0.73, z, b, 1.15, z + 0.14, aluminium);
    B(a, -0.68, head - 0.12, b, 1.1, head, bronze);
    if (tall) {
      for(let i=0;i<4;i++){
        const x=a+(b-a)*i/3;
        B(x-0.032,-1.387,z,x+0.032,-1.326,head,aluminium);
        for (const u of [z,z+3.51,head-0.107]) B(x-0.05,-1.377,u,x+0.05,-0.617,u+0.107,bronze);
      }
      for (let j = 0; j < 13; j++) {
        const h = z + 0.31 + j * 0.53;
        face(new V(a, -1.32, h), X.scale(b - a), new V(0, 0.61, 0.124), glazing(railPane));
        B(a, -1.36, h - 0.045, b, -1.29, h + 0.045, teal);
        for (const x of [a + 0.29, b - 0.29]) B(x - 0.026, -1.32, h - 0.05, x + 0.026, -0.61, h + 0.028, aluminium);
      }
    } else {
      B(a,-0.502,head-0.822,b,-0.42,head-0.779,bronze);
      B(a-0.06,-0.816,z-0.062,b+0.061,-0.534,z+0.051,aluminium);
      if(a>25) for(const x of [a,(a+b)/2,b]) B(x-0.087,-1.036,z-0.048,x+0.082,-0.657,head+0.078,precastBeam);
      B(a+0.117,0.648,head-0.347,b-0.129,0.817,head-0.291,glow);
    }
  }
}
const precastBeam = new M(0xb8afa0, 0.0214);
const columns = [4.27, 7.47, 10.67, 13.87, 17.07, 20.27, 23.47, 26.67, 29.87, 33.07];

export function bahen() {
  group('Bahen Centre / St George portico');
  const { x, y, radius, run } = stair;
  place(new V(x, y, 0), Y, () => {
    eastDoors();
    glassBox();
    eastWing();
    // Continuous sill at the first-floor gallery. A narrow mechanical
    // intake is visible above the glazed corner facing St George.
    B(4.064,-0.16,1.038,34.13,-0.041,1.121,bronze);
    for(let j=0;j<21;j++){
      const x=4.078+j*1.428;
      B(x,-0.136,0.379,x+0.05,0.063,1.047,aluminium);
    }
    B(11.149,-0.82,5.606,13.372,-0.677,8.537,new M(0x203859,0.0219));
    inscription('ENGINEERING',11.346,-0.837,7.046,1.85,0.207,white);
    inscription('SCIENCE',11.349,-0.838,6.713,1.226,0.214,white);
    inscription('UNIVERSITY OF TORONTO',11.349,-0.838,8.057,1.828,0.092,white);
    inscription('40 ST GEORGE',11.349,-0.838,5.833,1.058,0.089,white);
    // Clear balustrade in front of the sunken lounge, continuous except
    // at the entrance and end of the colonnade.
    for(let j=0;j<17;j++){
      const a=4.096+j*1.737;
      face(new V(a,-1.159,0.223),X.scale(1.724),Z.scale(0.893),glazing(railPane));
      B(a,-1.214,0.15,a+0.048,-1.099,1.172,aluminium);
    }
    B(4.072,-1.209,1.103,33.654,-1.121,1.173,aluminium);
    B(13.916,-0.611,5.41,14.455,-0.486,12.196,charcoal);
    for(let j=0;j<34;j++)B(13.929,-0.738,5.515+0.197*j,14.429,-0.579,5.572+0.197*j,aluminium);
  });
  block(x - 0.19, y - radius, x + 0.13, y + 34.13);
  for (const offset of [-3.52, 3.52]) block(x + 3.95, y + offset - 0.055, x + run, y + offset + 0.055);
  block(x + 0.47, y - 3.72, x + 0.94, y - 3.08);
  block(x + 2.97, y + 3.13, x + 3.82, y + 4.23);
  block(x+1.118,y+4.06,x+1.192,y+33.654);
  for (const offset of columns) block(x + 0.414, y + offset - 0.324, x + 1.07, y + offset + 0.324);
}

function laboratory(f, low, h, bays) {
  const w = f.width,
    bay = w / bays;
  let z = low;
  for (let j = 0; j < 8; j++) {
    const a = 1.03 + 4.13 * j,
      b = a + 3.28;
    if (b <= low || a >= h) continue;
    f.panel(0, w, z, a, 0, cream);
    const sill=Math.max(low,a);
    if (b-sill < 0.085) { f.panel(0,w,sill,b,0,cream); z=b; continue; }
    reveal(f, 0, w, Math.max(low, a), b, {
      divisions: bays * 3,
      transom: 0.71,
      frame: aluminium,
      depth: 2.607,
      tint: 0x546473,
    });
    f.ledge(0, w, b - 0.05, b + 0.16, -0.17, 0.44, cream);
    f.panel(0, w, sill, a + 0.71, -0.128, new M(0x617382, 0.29));
    for (let k = 0; k < bays; k++) {
      const x = k*bay;
      const m = x+bay*0.71;
      for(const t of [x+bay/3,x+bay*2/3]) f.ledge(t-0.023,t+0.024,sill,b,-0.122,0.047,aluminium);
      f.ledge(x+0.17,x+bay-0.092,b-0.345,b-0.263,-0.19,0.484,aluminium);
      f.ledge(x+0.12,x+bay-0.092,b-0.259,b-0.233,-0.13,0.475,white);
      if (sill < b-1.073) {
        const t=x+2*bay/3+0.157, u=x+bay-0.229, z=b-0.941;
        f.panel(t,u,z,b-0.326,-0.163,new M(0x283a49,0.319));
        f.ledge(t-0.033,u+0.033,z-0.043,z+0.021,-0.163,0.034,aluminium);
        for(const d of [t,u]) f.ledge(d-0.029,d+0.031,z,b-0.289,-0.194,0.038,aluminium);
      }
      if (sill < b-2.59) {
        f.ledge(x+0.265,x+bay-0.261,sill+0.527,sill+0.629,-1.908,-0.968,bronze);
        if ((j+k)%4===0) f.ledge(x+0.49,m,b-0.269,b-0.217,-2.334,-2.091,glow);
        if ((j+3*k)%5===2) f.ledge(m-0.295,m+0.27,sill+0.669,sill+1.138,-1.456,-1.355,charcoal);
      }
    }
    z = b + 0.16;
  }
  f.panel(0, w, z, h, 0, cream);
  for (let k = 0; k < bays; k++) {
    const x = k * bay;
    f.ledge(x, x + 0.22, low, 33.98, -0.19, 0.47, cream);
    f.ledge(x + 0.224, x + 0.294, low, 33.98, -0.04, 0.365, aluminium);
  }
  f.ledge(w - 0.17, w, low, 33.98, -0.13, 0.46, cream);
  f.ledge(0, w, 33.89, h, -0.13, 0.35, buff);
  for(let k=0;k<=2*bays;k++) {
    const x=k*bay/2;
    f.panel(x-0.012,x+0.012,33.899,h-0.152,0.357,granite);
  }
  f.ledge(0,w,33.838,33.944,-0.063,0.478,aluminium);
  f.ledge(0, w, h - 0.13, h + 0.075, -0.14, 0.46, bronze);
}

function serviceDoors(f,x) {
  const a = x-1.6, b=x+1.6;
  for (const t of [a,b]) {
    f.ledge(t-0.058,t+0.057,0.197,3.63,-0.169,0.043,aluminium);
    for(const z of [0.467,1.454,2.263]) rod(f.at(t,z,0.049),f.at(t,z+0.162,0.049),0.023,bronze,6);
  }
  f.ledge(a-0.08,b+0.08,3.531,3.668,-0.134,0.173,aluminium);
  f.ledge(a,b,0.201,0.41,-0.108,-0.031,steelDoor);
  for (const t of [x-0.13,x+0.13]) {
    rod(f.at(t,0.891,0.082),f.at(t,1.733,0.082),0.023,aluminium,8);
    for(const z of [0.961,1.679]) rod(f.at(t,z,-0.135),f.at(t,z,0.084),0.027,steelDoor,7);
  }
  f.ledge(a,b,2.642,2.731,-0.167,0.047,white);
  f.ledge(a+0.58,b-0.58,3.831,3.992,-0.064,0.188,bronze);
  f.ledge(a+0.673,b-0.657,3.789,3.862,0.041,0.174,glow);
  f.ledge(b+0.222,b+0.401,1.255,1.572,-0.02,0.058,charcoal);
  f.panel(b+0.247,b+0.371,1.429,1.503,0.061,aluminium);
  f.ledge(0,f.width,0.041,0.176,-0.093,0.054,granite);
  f.ledge(0,f.width,7.163,7.36,-0.116,0.122,precastBeam);
  for(let u=2.931;u<f.width;u+=5.863) {
    if (Math.abs(u-x)>1.905) f.panel(u,u+0.021,0.191,7.174,0.012,granite);
  }
}
const steelDoor = new M(0x677477,0.46);

export function bahenWall(f, id, i, base, h) {
  const w = f.width;
  if (id === 138723) {
    // Projecting entrance and the full east wall are built as a single group.
    if (i >= 10 && i <= 15) return true;
    f.panel(0, w, base, h, 0, buff);
    if (w > 3.2 && base < 0.2) {
      f.ledge(0, w, 0.06, 0.77, 0, 0.09, granite);
      f.ledge(0, w, 4.2, 4.45, -0.1, 0.08, cream);
    }
    return true;
  }
  if (id === 138725) {
    if(i===6&&w>5){
      const stone=new M(0xb7aa91,0.0216),masonry=new M(0x897254,0.0215);
      f.panel(0,w,0,0.395,0,stone);
      for(const [l,a,b,c,m] of [[0.395,0.47,1.286,2.249,stone],[2.249,3.138,5.946,6.213,masonry],
        [6.213,7.113,9.914,10.411,masonry],[10.411,11.189,13.86,h,masonry]]){
        f.panel(0,w,l,a,0,m);
        f.panel(0,w,b,c,0,m);
        const r=l>1?0.958:0.673;
        for(const x of [1.381,w-1.381]){
          const left=x<w/2?0:w/2,right=left+w/2;
          f.panel(left,x-r,a,b,0,m);
          f.panel(x+r,right,a,b,0,m);
          reveal(f,x-r,x+r,a,b,{frame:bronze,transom:0.628,divisions:2,plane:-0.217});
          f.ledge(x-r-0.073,x+r+0.073,a-0.096,a,-0.296,0.246,stone);
          f.ledge(x-r-0.093,x+r+0.093,b,b+0.142,-0.253,0.104,stone);
        }
      }
      f.ledge(-0.016,w+0.011,2.027,2.311,-0.142,0.339,stone);
      f.ledge(-0.011,w+0.014,h-0.381,h+0.063,-0.239,0.173,teal);
      return true;
    }
    // Existing brick link between the glass staircase and Koffler.
    f.panel(0, w, base, h, 0, new M(0x927253, 0.0215));
    f.ledge(0, w, h - 0.45, h + 0.05, -0.06, 0.24, teal);
    if (w > 2.2 && base < 1 && i !== 5) {
      f.ledge(0, w, 0.04, 1.04, -0.06, 0.09, cream);
      for (const z of [2, 6.34, 10.68]) {
        const n = Math.max(1, Math.round(w / 3.7));
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) * w) / n;
          f.ledge(x - 0.78, x + 0.78, z - 0.12, z + 0.02, 0, 0.21, cream);
          f.panel(x - 0.66, x + 0.66, z, z + 2.53, 0.013, dark);
          f.panel(x - 0.59, x + 0.59, z + 0.12, z + 2.42, 0.036, new M(0x465156, 0.47));
          f.panel(x - 0.028, x + 0.028, z, z + 2.53, 0.06, bronze);
          f.panel(x - 0.66, x + 0.66, z + 1.69, z + 1.77, 0.065, bronze);
        }
      }
    }
    return true;
  }
  if (id !== 138719 && id !== 138724) return false;
  if (id === 138724 && base<30) {
    const n=Math.max(1,Math.round(w/2.46));
    f.panel(0,w,base,h,0,cream);
    for(let j=1;j<n;j++) {
      const t=w*j/n;
      f.panel(t-0.014,t+0.015,base,h,0.016,precastBeam);
    }
    for(let j=0;j<5;j++) {
      const z=17.65+j*4.13;
      f.ledge(0,w,z,z+0.072,-0.078,0.091,precastBeam);
    }
    f.ledge(0,w,h-0.28,h+0.097,-0.191,0.118,aluminium);
    return true;
  }
  if (id === 138719 && i >= 12 && i < 47) {
    drum(f, i, h);
    return true;
  }
  // #174 105–178 s. The south lobby and western wall below the strip
  // windows are separate from the upper floors. Do not close the recess.
  if (id === 138719 && i === 47) {
    sunScreen(f,h);
    return true;
  }
  if (id === 138719 && i === 48) {
    // Two service doors inset in a largely blank, pale brick lane.
    const x = (-275.14-f.o.y)/f.u.y;
    f.panel(0, x - 1.6, base, 7.38, 0, buff);
    f.panel(x + 1.6, w, base, 7.38, 0, buff);
    f.panel(x - 1.6, x + 1.6, 3.58, 7.38, 0, buff);
    f.panel(x - 1.6, x + 1.6, 0, 0.2, 0, granite);
    reveal(f, x - 1.6, x + 1.6, 0.2, 3.58, { divisions: 2, frame: white, transom: 0.74, blind: false, tint: 0xb09870 });
    serviceDoors(f,x);
    laboratory(f, 7.38, h, Math.round(w / 4.46));
    return true;
  }
  if (w > 2.3 && base < 33 && id === 138719 && (i >= 49 || i === 0 || i === 5)) {
    if (i>=49 && i<89 && f.n.y>0.95) northLabs(f,base,h);
    else laboratory(f, base, h, Math.max(1, Math.round(w / 3.68)));
  } else {
    f.panel(0, w, base, h, 0, cream);
    f.ledge(0, w, h - 0.16, h + 0.062, -0.15, 0.086, aluminium);
  }
  return true;
}
