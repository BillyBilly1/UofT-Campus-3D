import {instituteFront} from '../spadina-west/institute.js';
import {westHouses} from '../../../simulation/campus/crescent-houses.js';
import {casing} from '../spadina-west/joinery.js';
import { M, group } from '../../../engine/geometry/context.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { rod, quad, tile, B, face } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { housesWall } from '../buildings/house-joinery.js';
import { housesPlace, Clipped, Hydrangea, Hosta, Spirea, Sedge, Box } from '../landscape/house-flora.js';
import { neighbour } from '../buildings/house-context.js';

export function light(w, c, d, bottom, width, height, frame, tall) {
  const l=c-width*.5,r=c+width*.5;
  w.openings.push([l,r,bottom,bottom+height]);
  casing(w,l,r,bottom,bottom+height,d,frame,tall?2:1,bottom>3);
}
// Build jambs and wall sections between measured openings only. Do
// not run the former continuous brick or ashlar plate through the panes.
function bays(w,length,base,top,material){
  const heights=[...new Set([base,top,...w.openings.flatMap(o=>o.slice(2))])].sort((a,b)=>a-b);
  for(let i=1;i<heights.length;i++){
    const z=heights[i-1],h=heights[i];
    if(z<base||h>top)continue;
    const spans=w.openings.filter(o=>o[2]<h&&o[3]>z).sort((a,b)=>a[0]-b[0]);
    let left=0;
    for(const [a,b] of spans){
      w.slab(left,a,-.64,0,z,h,material);
      left=Math.max(left,b);
    }
    w.slab(left,length,-.64,0,z,h,material);
  }
}

export function flag(p, type) {
  let top = p.add(X.scale(1.18)).add(Z.scale(0.758));
  rod(p.clone(), top.add(X.scale(0.036)), 0.021, new M(0x9e9e94, 0.33), 6);
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 2; j++) {
      let at = (a, b) => {
        let x = a / 6,
          z = b / 2;
        return p.add(
          new V(
            0.779 * x + 0.401,
            0.083 * Math.sin(x * 8.08 + z * 0.7 + type) * z,
            0.758 - 0.496 * (1 - x) - 0.727 * z,
          ),
        );
      };
      let col = type == 0 ? 0x9f372d : type == 1 ? (i == 0 || i == 5 ? 0xa32a26 : 0xe2ded3) : j ? 0xdeb651 : 0x305c97;
      quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), new M(col));
    }
  }
}

export function institute() {
  let brick = tile('wine', 3.1, 0xccb4a3);
  let cope = 0x91887f;
  B(82.51, 71.68, 0.109, 86.21, 84.36, 9.18, duplicate(brick));
  B(86.16, 72.318, 0.109, 110.38, 95.13, 9.18, duplicate(brick));
  B(110.31, 71.78, 0.109, 118.002, 91.71, 9.18, duplicate(brick));
  B(86.16, 95.105, 0.109, 116.03, 107.59, 12.95, duplicate(brick));
  B(110.389, 91.71, 0.109, 116.03, 95.14, 12.95, duplicate(brick));
  B(86.085, 95.022, 12.844, 118.647, 107.678, 13.041, new M(cope));
  B(110.306, 91.623, 12.844, 118.647, 95.031, 13.041, new M(cope));
  B(82.435, 71.594, 9.037, 118.725, 91.719, 9.26, new M(cope));
  B(86.075, 91.713, 9.037, 110.395, 95.198, 9.26, new M(cope));
  let hall = new housesWall(new V(118.64, 71.78, 0), Y.clone()),
    residence = new housesWall(new V(118.55, 91.71, 0), Y.clone()),
    south = new housesWall(new V(86.16, 71.68, 0), X.clone());
  for(const w of [hall,residence,south])w.openings=[];
  for (let i = 0; i < 7; i++) {
    let c = 1.36 + i * 2.753;
    {
      light(hall, c, 0, 1.07, 1.305, 1.92, 0x5b5148, true);
    }
    for (let j = 0; j < 2; j++) {
      light(hall, c, 0, 4.026 + 2.612 * j, 1.295, 1.731, 0x5b5148, true);
    }
  }
  instituteFront(residence,flag);
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 6; i++) {
      light(south, 5.47 + i * 3.554, 0.03, 1.019 + j * 2.68, 1.195, 1.72, 0x615448, false);
    }
  }
  for (let h of [3.771, 6.394, 8.862]) {
    hall.slab(-0.084, 20.003, -0.018, 0.141, h, h + 0.109, new M(0x9a846d));
  }
  bays(hall,19.93,.109,9.18,brick);
  bays(south,24.22,.109,9.18,brick);
  B(120.12,98.26,.071,128.71,103.432,.147,tile('sidewalk',2.1,0xdbd3ca));
  B(120.025, 84.515, 0.115, 128.711, 90.434, 0.147, tile('sidewalk', 2.1, 0xdbd3ca));
  B(118.65, 71.5, 0.126, 128.711, 75.507, 0.145, tile('road', 4.7, 0xb4b1aa));
  // Leave the breaks in front of all three walks. The dark soil edge
  // and grouped shrubs sit inside the original strip.
  const mulch=new M(0x533f2b), lip=new M(0xa0907a);
  for (const [a,b,plants] of [
    [77.019,80.926,[[77.516,Clipped,1.08,1.09],[78.708,Box,.97,.78],[79.502,Hosta,.74,.59],[80.311,Hydrangea,1.104,.97]]],
    [93.244,97.931,[[93.761,Spirea,.986,1.08],[94.309,Sedge,.816,.656],[94.967,Hydrangea,1.21,1.29],[95.843,Box,.943,.907],[96.431,Hosta,.879,.633],[97.284,Spirea,.963,.913]]],
    [104.186,107.024,[[104.686,Box,.89,.85],[105.606,Hydrangea,1.01,1.244],[106.583,Spirea,.816,.903]]],
  ]){
    B(120.529,a,.115,121.713,b,.193,mulch);
    B(121.676,a,.131,121.759,b,.229,lip);
    for(const [y,k,w,h] of plants)
      housesPlace(k,new V(k===Hosta?121.315:k===Sedge?121.412:k===Box?120.916:k===Spirea?121.196:121.013,y,.193),y*.7,w,h);
  }
}

export function chapel() {
  B(75.41, 118.16, 0.087, 107.315, 133.219, 6.99, tile('sand', 1.28, 0xc4ae97));
  B(75.31, 118.061, 6.866, 107.46, 133.302, 7.151, new M(0x66645f));
  B(107.211, 120.217, 0.143, 112.04, 126.441, 5.647, new M(0x9e8b79));
  let line = [
    new V(112.57, 118.56, 0),
    new V(120.28, 118.49, 0),
    new V(121.28, 119.48, 0),
    new V(121.5, 127.07, 0),
    new V(120.42, 128.08, 0),
    new V(112.64, 128.02, 0),
    new V(111.57, 126.47, 0),
    new V(111.99, 120.13, 0),
  ];
  let centre = new V(116.46, 123.71, 7.321);
  for (let i = 0; i < 8; i++) {
    let a = line[i].clone(),
      b = line[(i + 1) % 8].clone(),
      u = b.sub(a);
    let w = new housesWall(a.clone(), u.unit());
    w.flat(0, u.len(), 0, 0.112, 6.99, tile('buff', 2.25, 0xcbbfa9));
    w.flat(0, u.len(), 0.052, 6.746, 7.079, new M(0x615a52));
    quad(a.add(Z.scale(7.064)), b.add(Z.scale(7.064)), centre.clone(), centre.clone(), new M(0x5a5854));
    if (i == 0 || i == 2) {
      for (let j = 0; j < 4; j++) {
        let c = 0.867 + ((u.len() - 1.734) * j) / 3;
        w.slab(c - 0.373, c + 0.373, -0.041, 0.106, 0.938, 6.17, new M(0x766757));
        w.flat(c - 0.243, c + 0.243, 0.115, 1.084, 6.026, new M(0x635d51, 0.227));
        w.slab(c - 0.045, c + 0.045, 0.1, 0.17, 0.967, 6.06, new M(0xc4b297));
      }
    }
  }
  B(121.14, 121.626, 0.1, 128.711, 125.946, 0.146, tile('sidewalk', 2.1, 0xd8cbc1));
}

export function lofts() {
  let ashlar = tile('grit', 2.4, 0xf4e7cd);
  B(107.88, -73.24, 0.118, 122.91, -62.918, 10.34, duplicate(ashlar));
  B(108.76, -74.41, 0.118, 113.12, -73.13, 10.27, duplicate(ashlar));
  B(122.78, -72.23, 0.127, 122.973, -63.16, 10.23, duplicate(ashlar));
  B(107.79, -73.294, 10.265, 123.138, -62.174, 10.41, new M(0x393833));
  B(122.97, -72.34, 10.16, 123.695, -63.031, 10.358, new M(0x4f4a40));
  let front = new housesWall(new V(123.61, -72.23, 0), Y.clone()),
    north = new housesWall(new V(122.91, -62.28, 0), X.scale(-1));
  front.openings=[];north.openings=[];
  for (let i = 0; i < 4; i++) {
    let c = 1.176 + i * 2.228;
    for (let j = 0; j < 3; j++) {
      let door = (i == 1 || i == 2) && !j;
      let z = 0.683 + j * 3.108;
      light(front, c, 0, door ? z : z + 0.294, door ? 1.297 : 1.624, door ? 2.546 : 2.15, 0x383b3a, true);
      light(north, 2.237 + i * 3.377, 0, z + 0.379, 1.314, 1.953, 0x494844, true);
    }
  }
  bays(front,9.07,.127,10.23,ashlar);
  bays(north,15.03,.118,10.34,ashlar);
  for (let h of [3.471,6.58,9.733]) {
    front.slab(-.026,9.096,-.054,.096,h,h+.063,new M(0x867968));
  }
  for(const x of [3.404,5.632]){
    for(const sign of [-1,1])front.slab(x+.082*sign-.021,x+.082*sign+.021,.122,.206,1.594,2.042,new M(0x958877,.55));
    front.slab(x-.61,x+.61,.084,.145,.691,.854,new M(0x383634,.23));
  }
  front.slab(2.217, 6.893, -0.061, 1.332, 3.414, 3.578, new M(0x414037));
  for (let j = 0; j < 4; j++) {
    front.slab(2.234, 6.824, j * 0.294, (j + 1) * 0.294, 0.135, 0.73 - j * 0.146, tile('bed', 2.2, 0xc3b8ab));
  }
  B(124.73, -70.11, 0.114, 128.711, -65.24, 0.147, tile('sidewalk', 2.1, 0xe3ded9));
}

export function outer() {
  group('Spadina / west approach');
  face(new V(73.23, 54.5, 0.133), X.scale(128.711 - 73.23), Y.scale(81.86), new M(0x475831, -0.693));
  face(new V(100.18, -88, 0.133), X.scale(128.711 - 100.18), Y.scale(33.5), new M(0x495833, -0.693));
  neighbour(606, ...westHouses[606], true);
  neighbour(608, ...westHouses[608], true);
  B(95.54, 58.678, 0.091, 110.148, 60.697, 8.2, tile('wine', 3.1, 0xd3c9be));
  institute();
  chapel();
  neighbour(580, ...westHouses[580], true);
  lofts();
  neighbour(574, ...westHouses[574], true);
  neighbour(572, ...westHouses[572], true);
  B(109.67, -91.263, 0.103, 118.164, -76.197, 8.635, tile('terracotta', 3.1, 0xdfd1c4));
  neighbour(570, ...westHouses[570], true);
  neighbour(568, ...westHouses[568], true);
}
