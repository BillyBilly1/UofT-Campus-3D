import { faceBrick,roofSlate } from '../../../engine/materials/masonry.js';
import { wilsonPitch,buffWall } from './wilson-roof.js';
import { study } from './whitney-study.js';
import { M, group } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { Front } from './context-skin.js';
import { quad, rod, B } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { courtSteps,stairEdge,stairZ } from '../../../simulation/campus/north-walk.js';
import { ferguson, hallStart } from './ferguson.js';
import { Dice } from './design.js';

export const residenceLimestone = new M(0xbeb099, 0.0216);

export const residenceFrame = new M(0xdbd4bf, 0.0218);

export const residencePaint = new M(0x332f2a, 0.257);

// Cut openings in a wall expressed in Front coordinates. Each opening
// is also used to position its room, so the brick never crosses a pane.
function shell(w,l,b,z,h,plane,m,cuts){
  const levels=[z,h,...cuts.flatMap(t=>[t[2],t[3]]).filter(t=>t>z&&t<h)].sort((a,b)=>a-b);
  for(let i=1;i<levels.length;i++){
    const low=levels[i-1],top=levels[i];
    if(top-low<0.0001)continue;
    let cursor=l;
    for(const [x,r,base,head] of cuts){
      if(base>=top || head<=low)continue;
      w.panel(cursor,x-r,low,top,plane,m);
      cursor=x+r;
    }
    w.panel(cursor,b,low,top,plane,m);
  }
}
export function residenceWindow(w, c, z, r, h, d, rng, bay = false) {
  let l = c - r,
    b = c + r;
  let timber = new M(rng.tint(0xc5c0ac, 0.072), 0.0218),
    seal = new M(0x48443d, 0.19);
  w.ledge(l - 0.103, b + 0.103, z - 0.106, z + 0.013, d - 0.098, d + 0.239, duplicate(residenceLimestone));
  w.ledge(l - 0.063, b + 0.063, z + h, z + h + 0.091, d - 0.031, d + 0.206, duplicate(residenceLimestone));
  for (let t of [l - 0.062, b]) {
    w.ledge(t, t + 0.067, z, z + h, d - 0.022, d + 0.169, duplicate(residenceLimestone));
  }
  const depth=bay?0.454:0.894,glass=d-0.073;
  const shade=rng.pick([0x3c3a35,0x47433a,0x4e514e,0x453f3a]);
  const p=w.at(c,z);
  const lit=Math.sin(p.x*11.13+p.y*7.56+z*8.11)>0.432;
  w.panel(l,b,z,z+h,d-depth,new M(shade,lit?0.37954:0.202));
  if (!bay)study(w,l,b,z,z+h,d,depth);
  for(const x of [l,b]){
    w.ledge(x-0.048,x+0.048,z,z+h,d-depth,d+0.065,residenceLimestone);
    w.ledge(x-0.061,x+0.061,z+0.025,z+h-0.023,glass-0.038,glass+0.077,timber);
  }
  w.ledge(l,b,z-0.036,z+0.037,d-depth,d+0.061,residenceLimestone);
  w.ledge(l,b,z+h-0.042,z+h+0.023,d-depth,d+0.056,residenceLimestone);
  w.ledge(c-0.082,c+0.082,z+h+0.013,z+h+0.189,d-0.057,d+0.147,residenceLimestone);
  let opening = rng.sample(-0.147, 0.93);
  if (opening > 0) {
    let blind = z + h * (1 - opening);
    w.panel(l, b, blind, z + h, d - 0.337, new M(rng.pick([0xada69a, 0xa89d8d, 0x807668, 0x6e6c67]), 0.0218));
    w.panel(l, b, blind, blind + 0.025, d - 0.318, duplicate(seal));
  }
  w.panel(l, b, z, z + h, glass, glazing(upperPane));
  for (let x of [l, b - 0.067]) {
    w.ledge(x, x + 0.067, z, z + h, glass+0.003, glass+0.074, duplicate(timber));
  }
  for (let k of [0, h * 0.465, h - 0.057]) {
    w.ledge(l, b, z + k, z + k + 0.057, glass-0.009, glass+0.097, duplicate(timber));
  }
  for (let k of [0.337, 0.663]) {
    let x = l + 2 * r * k;
    w.panel(x - 0.014, x + 0.014, z + (bay ? 0.021 : 0.471) * h, z + h, glass+0.025,duplicate(residenceFrame));
  }
  w.panel(l, b, z + h * 0.731, z + h * 0.731 + 0.028, glass+0.034,duplicate(residenceFrame));
  if (bay) {
    w.panel(l, b, z + h * 0.228, z + h * 0.228 + 0.031, glass+0.027,duplicate(residenceFrame));
  }
}

export function residenceOriel(wall, c, rng) {
  let point = (i, h) => {
    let t = (i - 2) * 0.288;
    return wall.at(c + 2.97 * Math.sin(t), h, 0.168 + 2.97 * (Math.cos(t) - Math.cos(0.576)));
  };
  for (let i = 0; i < 4; ++i) {
    let a = point(i, 0),
      b = point(i + 1, 0);
    let w = new Front(a.clone(), b.clone());
    shell(w,0,w.width,0.704,3.876,0,buffWall,[[w.width*0.5,w.width*0.423,1.559,3.521]]);
    residenceWindow(w, w.width * 0.5, 1.559, w.width * 0.423, 1.962, 0.006, rng, true);
    w.ledge(0, w.width, 3.647, 3.781, -0.062, 0.178, duplicate(residenceLimestone));
    w.ledge(0, w.width, 3.765, 3.819, 0.012, 0.193, new M(0x71665a, 0.293));
    quad(point(i + 1, 3.814),point(i,3.814), wall.at(c, 3.83, 0.081), wall.at(c, 3.83, 0.081), new M(0x6e6150));
  }
}

export function residenceGate(wall, c) {
  let brass = new M(0x9a7750, 0.528),
    oak = new M(0x393b31, 0.0218);
  wall.ledge(c - 0.796, c + 0.796, 1.286, 3.491, 0.012, 0.248, duplicate(residenceLimestone));
  wall.ledge(c - 0.796, c + 0.796, 3.79, 3.947, -0.45, 0.248, duplicate(residenceLimestone));
  wall.panel(c - 0.667, c + 0.667, 1.286, 3.491, 0.249, duplicate(oak));
  wall.ledge(c - 0.667,c + 0.667,3.459,3.499,-0.45,0.29,residenceFrame);
  for(const x of [c-0.671,c+0.671])wall.ledge(x-0.041,x+0.041,3.481,3.806,-0.443,0.292,residenceFrame);
  wall.panel(c-0.674,c+0.674,3.47,3.821,-0.433,new M(0x756554,0.37942));
  for (let k of [c - 0.711, c + 0.65]) {
    wall.ledge(k, k + 0.078, 1.294, 3.912, 0.18, 0.334, duplicate(residenceFrame));
  }
  for (let k of [1.37, 2.21, 3.445, 3.78]) {
    wall.ledge(c - 0.683, c + 0.668, k, k + 0.071, 0.225, 0.315, duplicate(k < 3 ? oak : residenceFrame));
  }
  for (let k of [c - 0.76, c + 0.694]) {
    wall.ledge(k, k + 0.054, 1.368, 3.901, 0.308, 0.357, duplicate(residenceLimestone));
  }
  wall.panel(c - 0.67, c + 0.65, 3.49, 3.799, 0.282, glazing(upperPane));
  wall.ledge(c - 0.806, c + 0.805, 3.393, 3.498, 0.248, 0.41, duplicate(residenceFrame));
  let toe = wall.at(c, 3.495, 0.331);
  for (let k = -3; k <= 3; ++k) {
    let t = k * 0.486;
    let bar = wall.at(c + 0.618 * Math.sin(t), 3.499 + 0.29 * Math.cos(t), 0.336);
    rod(toe.clone(), bar.clone(), 0.012, duplicate(residenceFrame), 4);
    if (k == -3) {
      continue;
    }
    let last = wall.at(c + 0.618 * Math.sin(t - 0.486), 3.499 + 0.29 * Math.cos(t - 0.486), 0.337);
    rod(last.clone(), bar.clone(), 0.016, duplicate(residenceFrame), 5);
  }
  wall.ledge(c - 0.333, c + 0.332, 3.12, 3.268, 0.263, 0.296, new M(0xbdb69d, 0.31));
  for (let k of [c - 0.602, c - 0.248, c + 0.105]) {
    wall.panel(k, k + 0.299, 1.563, 2.128, 0.263, new M(0x44453c, 0.0218));
    wall.panel(k, k + 0.296, 2.386, 3.351, 0.265, new M(0x45453e, 0.0218));
    for (let q of [k - 0.021, k + 0.296]) {
      wall.ledge(q, q + 0.026, 1.55, 3.37, 0.25, 0.294, duplicate(oak));
    }
    for (let h of [1.52, 2.134, 2.335, 3.35]) {
      wall.ledge(k, k + 0.307, h, h + 0.026, 0.25, 0.294, duplicate(oak));
    }
  }
  for (let k of [3.883, 4.021]) {
    wall.ledge(c - 1.005, c + 1.005, k, k + 0.127, 0.041, 0.483, duplicate(residenceLimestone));
  }
  rod(wall.at(c + 0.499, 2.164, 0.304), wall.at(c + 0.499, 2.554, 0.304), 0.028, duplicate(brass), 8);
  for (let j = 0; j < courtSteps.steps; j++) {
    const z=stairZ(courtSteps,j), d=stairEdge(courtSteps,j);
    wall.panel(c - 0.935, c + 0.935, z - 0.069, z - 0.046, d + 0.002, new M(0x7b7260, 0.0216));
    wall.ledge(c - 1.003, c + 1.003, 0.588, z, 0.025, d, new M(0xad9e87, 0.0216));
    wall.ledge(c - 1.005, c + 1.005, z - 0.041, z, d - 0.113, d + 0.028, duplicate(residenceLimestone));
  }
  for (let s of [-1, 1]) {
    let a = c + s * 0.927;
    const grip=[];
    for (const j of [0,courtSteps.steps-1]){
      const p=wall.at(a,stairZ(courtSteps,j)-0.008,stairEdge(courtSteps,j)-0.079);
      grip.push(p.add(Z.scale(0.902)));
      rod(p,grip.at(-1),0.028,residencePaint,7);
    }
    rod(grip[0],grip[1],0.029,residencePaint,7);
    rod(grip[0],wall.at(a,grip[0].z,0.164),0.029,residencePaint,7);
  }
}

export function residenceRailing(wall, l, r, base, depth) {
  if (r - l < 0.187) {
    return;
  }
  for (let z of [base + 0.159, base + 0.971]) {
    rod(wall.at(l, z, depth), wall.at(r, z, depth), 0.022, duplicate(residencePaint), 5);
  }
  let n = Math.max(1, Math.trunc(Math.ceil((r - l) / 0.127)));
  for (let j = 0; j <= n; ++j) {
    let t = l + ((r - l) * j) / n;
    let p = wall.at(t, base, depth);
    let main = j % 11 == 0 || j == n;
    rod(p.clone(), p.add(Z.scale(main ? 1.132 : 1.043)), main ? 0.022 : 0.011, duplicate(residencePaint), 4);
    if (main) {
      rod(p.add(Z.scale(1.112)), p.add(Z.scale(1.177)), 0.044, duplicate(residencePaint), 6, 0.009);
    }
  }
  wall.ledge(l, r, base - 0.047, base + 0.074, depth - 0.094, depth + 0.063, duplicate(residenceLimestone));
  wall.ledge(l, r, -0.159, 0.038, 0.062, depth + 0.069, new M(0x524835, 0.0216));
  wall.ledge(l, r, 0.037, base - 0.016, depth - 0.073, depth + 0.063, new M(0x877965, 0.0216));
  wall.ledge(l, r, 0.026, 0.053, depth - 0.241, depth - 0.12, duplicate(residencePaint));
  for (let k of [l, r]) {
    wall.ledge(k - 0.071, k + 0.072, 0.023, base + 0.039, 0.049, depth + 0.073, duplicate(residenceLimestone));
  }
  for (let j = 0; j < n; j++) {
    wall.panel(
      l + ((r - l) * j) / n,
      l + ((r - l) * (j + 0.58)) / n,
      0.044,
      0.063,
      depth - 0.23,
      duplicate(residencePaint),
    );
  }
}

export function residenceWing(w, count, doors, bows, d, west = false) {
  let width = w.width,
    pitch = width / count;
  let copper = new M(0x695d4b, 0.341),
    cornice = new M(0xb7aa94, 0.0216);
  const openings=[];
  w.panel(0,width,0.073,0.801,0.162,buffWall);
  w.ledge(0, width, 0.529, 0.777, 0.017, 0.216, duplicate(residenceLimestone));
  for (let i = 0; i < count; i++) {
    let l = pitch * i,
      c = l + 0.5 * pitch;
    const door=doors.includes(i), bow=bows.includes(i);
    const cuts=[[c,0.592,4.956,6.905]];
    if(door) cuts.push([c,0.659,3.49,3.796]);
    else if(bow) cuts.push([c,Math.min(1.547,pitch*0.493),1.552,3.525]);
    else cuts.push([c,0.626,1.611,3.584]);
    shell(w,l,l+pitch,0.799,7.786,0.164,new M(d.tint(0xb09b7d,0.051),faceBrick),cuts);
    if (door) {
      residenceGate(w, c);
    } else {
      if (bow) {
        residenceOriel(w, c, d);
      } else {
        residenceWindow(w, c, 1.611, 0.626, 1.973, 0.177, d);
        let low = west ? 0.216 : 0.788;
        w.ledge(c - 0.542, c + 0.542, low - 0.061, 1.216, 0.173, 0.229, duplicate(residenceLimestone));
        w.panel(c - 0.469, c + 0.469, low, 1.12, 0.232, new M(0x3b3936, 0.247));
        w.ledge(c - 0.542, c + 0.542, low - 0.1, low, 0.144, 0.397, duplicate(residenceLimestone));
        w.ledge(c - 0.542, c + 0.542, 1.19, 1.27, 0.157, 0.381, duplicate(residenceLimestone));
        for (let j = -3; j <= 3; j++) {
          w.ledge(c + j * 0.127 - 0.014, c + j * 0.127 + 0.014, low, 1.152, 0.229, 0.266, duplicate(residencePaint));
        }
        if (west) {
          w.ledge(c - 0.49, c + 0.49, 0.61, 0.664, 0.229, 0.289, duplicate(residencePaint));
        }
      }
    }
    residenceWindow(w, c, 4.956, 0.592, 1.949, 0.177, d);
    if (i>=1 && i<count-1 && (!door||!west)) {
      openings.push(c);
    }
    if (i % 5 == 1) {
      let a = l + 0.078;
      rod(w.at(a, 0.895, 0.262), w.at(a, 7.987, 0.262), 0.048, duplicate(copper), 7);
      for (let z = 0.953; z < 7.893; z += 1.824) {
        rod(w.at(a, z, 0.262), w.at(a, z + 0.039, 0.262), 0.062, duplicate(residencePaint), 6);
      }
    }
  }
  for (let [z, dep] of [
    [7.416, 0.218],
    [7.645, 0.289],
    [7.824, 0.381],
    [7.959, 0.441],
  ]) {
    w.ledge(0, width, z, z + 0.164, 0.021, dep, duplicate(cornice));
  }
  wilsonPitch(w,openings);
  if (west) {
    let l=0.243;
    for(const i of doors){
      const a=(i+0.5)*pitch;
      residenceRailing(w,l,a-1.094,0.626,1.284);
      l=a+1.094;
    }
    residenceRailing(w,l,width-0.237,0.626,1.284);
  }
}

export function portal(d) {
  let w = new Front(new V(491.784, 49.541), new V(491.784, 38.059));
  let c = w.width * 0.5;
  let ashlar = new M(0xb6a285, 0.0216),
    brick = buffWall;
  for (let sign of [-1, 1]) {
    let a = c + sign * 1.529,
      b = c + sign * 1.862;
    w.ledge(Math.min(a, b), Math.max(a, b), 0.599, 3.817, 0.001, 0.309, duplicate(ashlar));
    w.ledge(Math.min(a, b) - 0.058, Math.max(a, b) + 0.058, 3.683, 3.841, 0.122, 0.366, duplicate(residenceLimestone));
    w.panel(Math.min(a, b), Math.max(a, b), 3.838, 4.947, 0.002, duplicate(brick));
    shell(w,
      Math.min(c + sign * 1.817, c + sign * 5.779),
      Math.max(c + sign * 1.817, c + sign * 5.779),
      0.483,
      4.922,
      0.022,
      duplicate(brick),[[c+sign*3.487,0.621,1.706,3.565]],
    );
  }
  // Use the spring points and subdivision count of the opposing vault
  // in daniel.js. A 19-sided return through that 25-sided surface used
  // to leave alternating slivers of the inner face visible at the lip.
  const back = 479.732 + 11.98 - 491.784;
  let pt = (j, r, deep) => {
    let a = (j / 25 - .5) * 1.402;
    return w.at(c + (2.372 + r) * Math.sin(a), 1.973 + (2.372 + r) * Math.cos(a), deep);
  };
  for (let j = 0; j < 25; ++j) {
    let depth = j == 12 ? 0.373 : 0.279,
      m = j == 12 ? 0.429 : 0.318;
    let a = pt(j, 0, depth),
      b = pt(j + 1, 0, depth),
      p = pt(j, m, depth),
      q = pt(j + 1, m, depth);
    const colour = [0xb3a184, 0xac957c, 0xb5a288, 0xb9ac96][j % 4];
    quad(a, b, q, p, new M(colour,.0212));
    quad(a, b, pt(j + 1, 0, back), pt(j, 0, back), new M(colour,.0212));
    quad(p, q, pt(j + 1,m,.009), pt(j,m,.009), new M(colour,.0212));
    if(j===12) {
      quad(a,p,pt(j,m,.009),pt(j,0,.009),ashlar);
      quad(b,q,pt(j+1,m,.009),pt(j+1,0,.009),ashlar);
    }
    let s = pt(j, m, 0.011),
      t = pt(j + 1, m, 0.011);
    quad(s.clone(), t.clone(), t.add(Z.scale(4.921 - t.z)), s.add(Z.scale(4.921 - s.z)), duplicate(brick));
  }
  B(491.706,42.271,.556,492.351,45.329,.633,new M(0x938578,.0212));
  const bays=[-3.487,0,3.487];
  shell(w,0,w.width,4.792,11.327,0.021,brick,bays.flatMap(u=>[[c+u,0.68,5.587,7.406],[c+u,0.49,8.881,10.379]]));
  for (let offset of bays) {
    if (offset) {
      residenceWindow(w, c + offset, 1.706, 0.621, 1.859, 0.083, d);
    }
    residenceWindow(w, c + offset, 5.587, 0.68, 1.819, 0.089, d);
    residenceWindow(w, c + offset, 8.881, 0.49, 1.498, 0.089, d);
  }
  for (let z of [4.804, 7.828, 11.143]) {
    w.ledge(-0.068, w.width + 0.068, z, z + 0.131, 0.013, 0.324, duplicate(ashlar));
  }
  w.wedge(-0.051, w.width + 0.051, 11.32, 13.35, 0.039, duplicate(brick));
  for (let a of [-0.142, w.width + 0.142]) {
    const p=w.at(a,11.342,0.166),q=w.at(c,13.386,0.166), back=w.n.scale(-3.679);
    rod(p,q,0.138,ashlar,5);
    const r=p.add(back),t=q.add(back);
    if(a<c)quad(p,r,t,q,new M(0x609085,0.36));
    else quad(q,t,r,p,new M(0x678b83,0.36));
    const knee=w.at(c,11.339,-3.513);
    if(a<c)quad(r,knee,t,t,brick);
    else quad(t,knee,r,r,brick);
    for(let k=1;k<7;k++){
      const u=p.add(q.sub(p).scale(k/7));
      rod(u,u.add(back),0.024,new M(0x446560,0.357),4);
    }
  }
}

export function residenceBuild() {
  group('University College / garden front and courtyard portal');
  let d = new Dice(7351491);
  residenceWing(new Front(new V(491.726, 77.915), new V(491.726, 49.541)), 9, [3,7], [1,6], d, true);
  residenceWing(new Front(new V(491.726, 38.059), new V(491.726, 10.18)), 9, [1,5], [2,7], d, true);
  residenceWing(new Front(new V(491.626, 10.178), new V(544.084, 10.178)), 16, [5], [13], d);
  residenceWing(new Front(new V(hallStart, 77.914), new V(491.628, 77.914)), 5, [1], [3], d);
  B(490.399,79.499,7.862,hallStart-0.043,88.77,11.347,new M(0x655f53,0.213));
  const north=new Front(new V(479.732,89.923),new V(hallStart,89.923));
  wilsonPitch(north,Array.from({length:6},(_,j)=>4.257+j*3.21));
  portal(d);
  ferguson();
  for (let [x, y] of [
    [544.108, -2.03],
  ]) {
    let w = new Front(new V(x, y + 12.21), new V(x, y));
    shell(w,0,w.width,0.123,8.137,0.085,buffWall,[0.5,1.5,2.5].flatMap(k=>[1.556,4.817].map(z=>[k*w.width/3,0.559,z,z+1.856])));
    w.wedge(0, w.width, 8.084, 11.342, 0.097, new M(0x5a554f,roofSlate));
    for (let j = 0; j < 3; ++j) {
      let c = (w.width * (j + 0.5)) / 3;
      for (let z of [1.556, 4.817]) {
        residenceWindow(w, c, z, 0.559, 1.856, 0.139, d);
      }
    }
    w.ledge(-0.048, w.width + 0.048, 7.873, 8.116, 0.012, 0.283, duplicate(residenceLimestone));
  }
}
