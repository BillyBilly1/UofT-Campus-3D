import { Segment } from './segment.js';
import { start, paths, members } from './north-routes.js';
import { clamp, V } from '../../engine/geometry/math.js';

export const legacy = 0;

export const slab = 1;

export const brick = 2;

export const buff = 3;

export const road = 4;

export const stone = 5;

export const quadstone = 6;

export const sidneybank = 7;

export const serviceSteps = 8;

// Physical risers and camera smoothing refer to the same nosings.
// A wider landing gives the player room to stand outside a shut door.
export const hallSteps = { x:542.298, y:83.921, top:0.654, base:0.145, tread:0.369, steps:3, landing:1.074 };
export const courtSteps = { top:1.37, base:0.635, tread:0.295, steps:5, landing:0.963 };
export const stairRun = s => s.landing + (s.steps - 1) * s.tread;
export const stairZ = (s,i) => s.top - (s.top - s.base) * (i/s.steps);
export const stairEdge = (s,i) => s.landing + s.tread * i;
function entranceLevel(s,d,eye){
  const k=(d-s.landing)/s.tread;
  return stairZ(s,clamp(eye?k+0.49:Math.ceil(k),0,s.steps));
}

// Door centres along the inner west wall. The two outer approaches
// already have entries in north-routes. Keep the two added paths local
// so that all indices in the compiled street grid stay stable.
export const wilsonDoors = [
  38.059 - 5.5 * (38.059 - 10.18) / 9,
  38.059 - 1.5 * (38.059 - 10.18) / 9,
  77.915 - 7.5 * (77.915 - 49.541) / 9,
  77.915 - 3.5 * (77.915 - 49.541) / 9,
];
export const wilsonPaths = wilsonDoors.slice(1,3).map(y =>
  new Segment(496.93,y,492.62,y,1 / (496.93-492.62)**2,0.755,0,-1,0,-1,quadstone)
);

export function locate(x, y, margin = 0.09) {
  if (x < 120 || x >= 560 || y < -61 || y >= 210) {
    return null;
  }
  if(x>491 && x<498 && y>32 && y<56){
    for (const p of wilsonPaths) if(p.square(x,y)<(p.radius-margin)**2)return p;
  }
  let cell = Math.trunc((x - 120) * 0.0625) + 28 * Math.trunc((y + 64) * 0.0625);
  for (let i = start[cell]; i < start[cell + 1]; ++i) {
    let p = paths[members[i]];
    let r = p.radius - margin;
    if (p.square(x, y) < r * r) {
      return p;
    }
  }
  return null;
}

export function walkable(x, y) {
  return (x > 411.81 && x < 413.59 && y > 14 && y < 20.52) || locate(x, y) != null;
}

// The arch stands three treads above the east sidewalk. Fall gently
// across the final 9 m of the quad to meet Erindale Walk at field level.
export function quadGrade(x) {
  return 0.155 + 0.48 * clamp((548.1 - x) / 9, 0, 1);
}

export function bank(x) {
  return 0.153 - 0.815 * clamp((x - 336.88) / 5.57, 0, 1);
}

// The north loading stair descends to the asphalt lane. Preserve the
// known elevations at both ends of the path and ease over each tread.
export function serviceLevel(s, x, y, eye) {
  let length = 1 / Math.sqrt(s.inv);
  let t = clamp(((x - s.x) * (s.u - s.x) + (y - s.y) * (s.v - s.y)) / length, 0, length);
  let q = length - 1.185;
  if (t < q) {
    return 0.16 + 0.378 * clamp(t / (q - 1.23), 0, 1);
  }
  let u = clamp((t - q) / 1.185, 0, 1);
  return 0.538 - 0.432 * (eye ? u : Math.min(3, 1 + Math.floor(3 * u)) / 3);
}

export function laneSection(s, step, across) {
  const a = new V(s.x + s.ax * across, s.y + s.ay * across),
    b = new V(s.u + s.bx * across, s.v + s.by * across);
  return a.add(b.sub(a).scale(step));
}

// The legacy trail capsules continue around the bend into Classic Ave.
// They are guide data. Only the real mitred road panel owns its grade.
const lanes=new Map(paths.filter(s=>s.kind===road).map(s=>[s,[
  laneSection(s,0,-s.radius),laneSection(s,1,-s.radius),
  laneSection(s,1,s.radius),laneSection(s,0,s.radius),
]]));
function laneThroughTrail(x,y){
  const cell=Math.trunc((x-120)/16)+28*Math.trunc((y+64)/16);
  for(let i=start[cell];i<start[cell+1];i++){
    const s=paths[members[i]],p=lanes.get(s);
    if(!p)continue;
    let j=0;
    for(;j<4;j++){
      const a=p[j],b=p[(j+1)%4];
      if((b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x)<-1e-8)break;
    }
    if(j===4)return pavement(s,x,y);
  }
}

export function pavement(s, x, y) {
  if (s.kind == quadstone) {
    return quadGrade(x);
  }
  if (s.kind == sidneybank) {
    return bank(x);
  }
  if (s.kind == road) {
    if (s.x === 158.461) return .002+.077*clamp((x-158.461)/4.739,0,1);
    // The forecourt grade changes across the whole approach span.
    return x < 315 ? .079 : .106+.034*clamp((x-398.34)/7.03,0,1);
  }
  if (s.kind == stone) {
    return 0.155;
  }
  if (s.kind == brick) {
    return 0.154;
  }
  return 0.16;
}

export function northLevel(x, y, eye) {
  let skip = -10;
  if (x < 120 || x >= 560 || y < -61 || y >= 210) {
    return skip;
  }
  let tread = (run, span, low, high, n) => {
    let q = clamp(run / span, 0, 1);
    return low + (high - low) * (eye ? q : clamp(1 + Math.floor(q * n), 0, n) / n);
  };
  if(x>=hallSteps.x-0.137 && x<hallSteps.x+stairRun(hallSteps) && Math.abs(y-hallSteps.y)<=1.764){
    return entranceLevel(hallSteps,x-hallSteps.x,eye);
  }
  if (x > 491.5 && x < 551.5 && y > 9.53 && y < 78) {
    const run=stairRun(courtSteps);
    if(x<491.726+run && wilsonDoors.some(c=>Math.abs(y-c)<1.002))return entranceLevel(courtSteps,x-491.726,eye);
    if(y>77.914-run && Math.abs(x-502.704)<1.002)return entranceLevel(courtSteps,77.914-y,eye);
    if(y<10.178+run && Math.abs(x-509.658)<1.002)return entranceLevel(courtSteps,y-10.178,eye);
    return quadGrade(x);
  }
  if (x > 472.4 && x < 559.75 && y > -8.13 && y < -4.05) {
    return 0.155;
  }
  if (x >= 325.77 && x <= 342.45 && y >= 11.06 && y < 26.1 && (x < 337.11 || y < 21)) {
    return bank(x);
  }
  if (x >= 337.21 && x < 363.91 && y >= 21.0 && y < 26.94) {
    return 2.061;
  }
  if (x >= 411.04 && x < 422.48 && y >= 21.08 && y < 26.94) {
    return 2.061;
  }
  if (x > 342.87 && x < 346.108 && y >= 15.387 && y < 21.02) {
    return tread(y - 15.387, 5.629, -0.662, 2.065, 16);
  }
  if (x > 414.99 && x < 421.69 && y >= 15.605 && y < 21.083) {
    return tread(y - 15.605, 5.474, -0.662, 2.063, 16);
  }
  if (x > 411.79 && x < 413.62 && y > 14 && y < 20.58) {
    return y < 19.212 ? -0.662 : tread(y - 19.212, 1.056, -0.662, -0.236, 3);
  }
  if (x > 363.91 && x < 421.67 && y >= 11.1 && y < 16.12) {
    return -0.662;
  }
  if (x >= 338.61 && x < 339.9 && y >= 76.69 && y <= 81.795) {
    return 0.158;
  }
  if (x >= 342.315 && x < 342.84 && y >= 81.784 && y <= 83.37) {
    return 2.062;
  }
  if (x >= 339.9 && x < 342.84 && y >= 76.69 && y < 81.784) {
    return tread(x - 339.9, 2.94, 0.158, 2.062, 11);
  }
  if (x >= 340.446 && x < 344.19 && y >= 83.37 && y <= 97.16) {
    if (y > 95.52) {
      return 0.958;
    }
    if (x < 342.31) {
      return 0.155 + 0.803 * clamp((y - 86.88) / 8.64, 0, 1);
    }
    return 0.958 + 1.104 * clamp((95.52 - y) / 12.15, 0, 1);
  }
  if (x >= 342.84 && x < 368.11 && y >= 74.39 && y < 85.96) {
    return 2.062;
  }
  if (x > 422.21 && x <= 436.33 && y > 48.27 && y <= 85.91) {
    return 2.062;
  }
  if (x > 432.9 && x <= 436.33 && y >= 29.16 && y <= 48.27) {
    return 2.062;
  }
  if (x >= 413.37 && x < 422.44 && y >= 76.61 && y < 85.91) {
    return 2.062;
  }
  if (x > 436.33 && x <= 447.36 && y >= 29.41 && y <= 81.34) {
    if (x > 442.72) {
      return 0.145;
    }
    if (x >= 440.36) {
      return tread(442.72 - x, 2.36, 0.145, 1.102, 6);
    }
    if (x >= 438.69) {
      return 1.102;
    }
    return tread(438.69 - x, 2.36, 1.102, 2.062, 6);
  }
  if (x > 444.72 && x <= 446.64 && y > 130.37 && y < 139.95) {
    return 0.147 + 0.789 * clamp((y - 130.377) / 9.569, 0, 1);
  }
  if (x > 444.76 && x < 448.43 && y >= 139.94 && y <= 146.79) {
    return x < 446.63 ? 0.936 : tread(448.396 - x, 1.78, 0.147, 0.936, 5);
  }
  if (x > 472.275 && x < 477.7 && Math.abs(y - 184.31) < 1.7) {
    return tread(x - 475.398, 1.896, 0.171, 1.131, 6);
  }
  if (x >= 491 && x < 546 && y > 145.3 && y < 207.99) {
    return x < 530 ? 0.164 : 0.145;
  }
  if (y >= 87.31 && x > 472.2 && x <= 550) {
    return 0.145;
  }
  {
    let p = locate(x, y, 0);
    if (p) {
      if (p.kind == serviceSteps) {
        return serviceLevel(p, x, y, eye);
      }
      if (p.kind != legacy) {
        return pavement(p, x, y);
      }
      const z=laneThroughTrail(x,y);
      if(z!==undefined)return z;
    }
  }
  return skip;
}
