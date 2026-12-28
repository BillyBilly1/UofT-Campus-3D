import { faceBrick } from '../../../engine/materials/masonry.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { quad, rod, B, face, PI, pole, box } from '../core/geometry.js';
import {
  heritageSlate,
  heritagePitch,
  tin,
  heritageLimestone,
  lightStone,
  upright,
  heritageBrick,
  frame,
  heritageIronwork,
  drafting,
  heritageLamp,
  heritageConcrete,
  heritageTuft,
} from './heritage.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { place, Dice } from './design.js';
import {
  heritageSash,knoxAttic,
  dial,
  Arch,
  heritageBay,
  pinnacle,
  heritageDrain,
  gable as _gable,
  pier,
  hip,
} from './heritage-masonry.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { Tree } from '../landscape/grove.js';
import { Birch } from '../landscape/tree-sites.js';
import { northCourt } from './context-crescent.js';

export function knoxRoof(x, start, end, outward,wall) {
  for (let side of [-1, 1]) {
    const exterior=side===outward;
    const dist=Math.abs(x-wall);
    const e=exterior ? new V(wall-1.453*side,start,10.869+8.418*1.453/dist) : new V(x+4.187*side,start,13.899),
      t=new V(x,start,19.287);
    let back = Y.scale(end - start),
      slope = t.sub(e),
      n = new V(slope.z*side, 0, Math.abs(slope.x)).unit();
    heritagePitch(e,t,t.add(back),e.add(back));
    for (let i = 1; i < 26; i++) {
      let p = e.add(slope.scale(i / 26));
      let q = p.add(n.scale(0.019));
      quad(p.clone(), p.add(back), q.add(back), q.clone(), new M(0x2b3033));
      heritagePitch(
        q.clone(),
        q.add(back),
        p.add(back).add(slope.scale(0.031)),
        p.add(slope.scale(0.031)),
        i % 4 ? new M(0x393d42, 0.087) : new M(0x3e4247, 0.16),
      );
    }
    for (let v = start + 0.206; v < end; v += 3.057) {
      let p = e.add(Y.scale(v - start)).add(n.scale(0.022));
      rod(p.clone(), p.add(slope), 0.023, duplicate(tin), 4);
      B(p.x-0.044,v-0.085,e.z-0.081,p.x+0.044,v+0.082,e.z+0.094,tin);
    }
    rod(e.clone(), e.add(back), 0.106, duplicate(tin), 8);
    if(!exterior){
      // The historic slopes die into the lower planting trays. The
      // masonry returns to the old core behind a continuous lead valley.
      const inner=x+2.688*side;
      const drip=e.x+side*0.073;
      B(Math.min(inner,e.x),start+0.107,10.214,Math.max(inner,e.x),end-0.072,13.881,heritageBrick);
      B(Math.min(e.x,drip)-0.032,start,13.548,Math.max(e.x,drip)+0.031,end,13.843,lightStone);
      const edge=e.x+side*0.684;
      B(Math.min(e.x,edge),start,13.683,Math.max(e.x,edge),end,13.744,tin);
      rod(new V(drip,start,13.782),new V(drip,end,13.782),0.047,frame,6);
      for(let y=start+0.247;y<end-0.247;y+=1.426){
        B(drip-0.049,y-0.062,13.543,drip+0.049,y+0.064,13.875,tin);
      }
    }
  }
  rod(new V(x, start, 19.287), new V(x, end, 19.287), 0.131, duplicate(tin), 7);
}

// The terminal cross-wing at y=-192 is OID 138896, not a repeating run
// of the southern facade. Its blank gable, oculus and paired vertical
// jambs are the principal landmark from Ursula Franklin Street.
export function endWing(side) {
  let east = side > 0;
  let a = east ? -198.137 : -196.307,
    b = east ? -186.492 : -187.702;
  let m = (a + b) * 0.5,
    r = (b - a) * 0.5;
  let x = east ? 183.965 : 108.824;
  let shoulder = east ? 11.761 : 12.164;
  let depth = east ? 17.79 : 15.856;
  place(new V(x, m, 0), Y.scale(side), () => {
    let warm = new M(0xb5a285,faceBrick),
      buttress = new M(0xbaa98c, 0.0216);
    B(-r + 1.428, 1.422, 0.043, r - 1.428, depth, shoulder, duplicate(warm));
    B(-r, 0, 0.012, r, 1.438, 1.036, duplicate(heritageLimestone));
    B(-r - 0.079, -0.191, 0.832, r + 0.078, 0.016, 1.071, duplicate(lightStone));
    let roof = (gableHeight) => {
      let crest = new V(0, 0, shoulder + gableHeight);
      if(east){
        quad(new V(-r, 0, shoulder), new V(r, 0, shoulder), crest.clone(), crest.clone(), duplicate(warm));
      } else {
        // Saw the four attic openings out of the west gable. The corner
        // panels taper with the rake, above the pointed stone hoods.
        const line=x=>shoulder+gableHeight*(1-Math.abs(x)/r);
        const pane=(a,b,z)=>quad(new V(a,0,z),new V(b,0,z),new V(b,0,line(b)),new V(a,0,line(a)),warm);
        for(const i of [-1,1]){
          let a=0;
          const strip=(l,t,h)=>i<0?pane(-t,-l,h):pane(l,t,h);
          for(const [c,h] of [[0.476,14.737],[2.147,14.126]]){
            const l=c-0.3515,t=c+0.3515;
            strip(a,l,shoulder);
            strip(l,t,h);
            B(i*l,0,shoulder,i*t,1.067,12.355,warm);
            B(i*l,0.004,h,i*t,1.176,h+0.101,lightStone);
            for(const u of [l,t])B(i*u-0.031,0.011,12.349,i*u+0.031,1.153,h,heritageLimestone);
            heritageSash(i*c,0,0.703,12.355,h);
            a=t;
          }
          strip(a,r,shoulder);
        }
      }
      for (let i of [-1, 1]) {
        let p = new V(r * i, 0, shoulder),
          rise = crest.sub(p);
        let d = Y.scale(depth),
          n = new V(0.809 * i, 0, 0.588);
        heritagePitch(p,p.add(d),crest.add(d),crest);
        upright(p.sub(Y.scale(0.063)), crest.sub(Y.scale(0.063)), 0.198, 0.181, duplicate(lightStone));
        upright(
          p.sub(Y.scale(0.066)).add(n.scale(0.153)),
          crest.sub(Y.scale(0.066)).add(n.scale(0.153)),
          0.082,
          0.216,
          duplicate(tin),
        );
        for (let j = 1; j < 31; j++) {
          let q = p.add(rise.scale(j / 31)).add(n.scale(0.021));
          heritagePitch(q,q.add(d),q.add(d).add(rise.scale(0.0025)),q.add(rise.scale(0.0025)),j%3?new M(0x323538,0.21):new M(0x45474a,0.24));
        }
        rod(p.clone(), p.add(d), 0.106, duplicate(tin), 8);
      }
      rod(crest.clone(), crest.add(Y.scale(depth)), 0.096, duplicate(tin), 8);
    };
    if (east) {
      for (let s of [-1, 1]) {
        let c = 3.055 * s;
        B(c - 1.664, 0, 1.027, c + 1.664, 1.437, 1.716, duplicate(heritageBrick));
        B(c - 1.654, 0, 4.501, c + 1.654, 1.439, 6.602, duplicate(heritageBrick));
        for (let t of [-1, 1]) {
          let p = c + t * 0.804;
          let head = 9.446;
          for (let h of [1.695, 6.584]) {
            for (let d of [-1, 1]) {
              let q = p + d * 0.718;
              B(q - 0.091, -0.073, h, q + 0.091, 1.423, h < 2 ? 4.581 : head, duplicate(heritageLimestone));
            }
          }
          heritageSash(p, 0, 1.256, 6.621, head);
          B(p - 0.627, 0.663, 1.662, p + 0.627, 0.732, 4.618, new M(0x4e473e, -1.42));
          face(new V(p - 0.622, 0.144, 1.721), X.scale(1.244), Z.scale(2.779), glazing(upperPane));
          for (let z of [1.734, 3.42, 4.419]) {
            B(p - 0.674, 0.064, z, p + 0.674, 0.245, z + 0.079, duplicate(frame));
          }
          B(p - 0.021, 0.067, 1.714, p + 0.021, 0.244, 4.486, duplicate(frame));
          for (let d of [-1, 1]) {
            B(p + d * 0.62 - 0.052, 0.047, 1.704, p + d * 0.62 + 0.06, 0.266, 4.532, duplicate(heritageIronwork));
          }
          B(p - 0.709, -0.122, 1.56, p + 0.709, 0.049, 1.718, duplicate(lightStone));
          B(p - 0.797, 0, head, p + 0.796, 1.431, shoulder, duplicate(warm));
        }
        B(c - 0.102, -0.123, 1.611, c + 0.102, 0.154, 8.571, duplicate(lightStone));
        B(s * 4.61, 0, 1.032, s * r, 1.456, shoulder, duplicate(warm));
        B(0, 0, 1.029, 1.522 * s, 1.444, shoulder, duplicate(warm));
        for (let q of [c - s * 1.622, c + s * 1.622]) {
          B(q - 0.091, -0.139, 0.889, q + 0.091, 0.079, 9.214, duplicate(buttress));
          B(q - 0.134, -0.204, 6.478, q + 0.134, 0.116, 6.614, duplicate(lightStone));
        }
      }
      roof(8.111);
      dial(0, -0.063, 11.189, 1.077, true);
      for (let j = -1; j <= 1; j++) {
        let c = j * 0.469,
          h = j == 0 ? 16.76 : 16.11;
        let vent = new Arch(c, -0.018, h - 0.317, 0.181, 0.321);
        vent.surround(0.051, 0.082, duplicate(heritageLimestone), 5);
        vent.fill(new M(0xd6c9ac));
        B(c - 0.187, -0.042, 14.636, c + 0.187, 0.012, h - 0.306, duplicate(lightStone));
        B(c - 0.026, -0.074, 14.663, c + 0.023, -0.038, h - 0.193, new M(0x968978));
      }
      B(-3.473, -0.122, 14.519, 3.473, 0.036, 14.648, duplicate(lightStone));
    } else {
      let pitch = 1.541;
      for (let k = -1; k <= 1; k++) {
        heritageBay(k * pitch, 0, pitch, 1.033, 4.976, 1.313, 4.479, 1.074, 1, false);
        heritageBay(k * pitch, 0, pitch, 4.976, shoulder, 5.922, 9.531, 1.113, 1, false);
      }
      for (let k of [-1, 1]) {
        B(k * r, 0, 1.034, k * pitch * 1.5, 1.437, shoulder, duplicate(warm));
        for (let z of [1.262, 5.616]) {
          B(k * 2.22, -0.16, z - 0.145, k * r, 0.087, z + 0.011, duplicate(lightStone));
          B(k * 2.68, -0.17, z - 0.361, k * 2.84, 0.046, z - 0.077, duplicate(heritageLimestone));
        }
        B(k * 2.158, -0.105, 1.186, k * 2.323, 0.17, 9.191, duplicate(heritageLimestone));
        B(k * 2.085, -0.143, 4.918, k * 2.493, 0.061, 5.196, duplicate(lightStone));
      }
      B(-2.268, -0.118, 5.486, 2.268, 0.066, 5.638, duplicate(lightStone));
      B(-2.503, -0.169, 11.763, 2.503, 0.063, 11.893, duplicate(lightStone));
      roof(6.761);
      B(-0.461, -0.087, 15.614, 0.461, 0.019, 16.603, duplicate(frame));
      for (let j = 0; j < 8; j++) {
        B(-0.452, -0.15, 15.673 + 0.11 * j, 0.45, -0.079, 15.712 + 0.11 * j, duplicate(tin));
      }
    }
    for (let k of [-1, 1]) {
      B(k * r - 0.218, -0.237, 0.146, k * r + 0.216, 1.428, shoulder + 0.147, duplicate(heritageLimestone));
      B(k * r - 0.278, -0.295, 0.647, k * r + 0.277, 0.292, 0.962, duplicate(lightStone));
      for (let z = 1.039; z < shoulder; z += 0.646) {
        B(k * r - 0.235, -0.246, z, k * r + 0.234, 0.488, z + 0.229, duplicate(heritageBrick));
      }
      if (east) {
        pinnacle(k * r, 0, shoulder, 4.066);
      }
      heritageDrain(k * r - k * 0.416, -0.234, shoulder);
    }
    for (let k of [-1, 1]) {
      let w = east ? 8.862 : 7.416;
      place(new V(k * r, w * 0.5, 0), Y.scale(k), () => {
        for (let j = -1; j <= 1; j++) {
          let span = w / 3;
          heritageBay(j * span, -0.087, span, 0, 4.918, 0.991, 4.33, 1.107, 1);
          heritageBay(j * span, -0.087, span, 4.918, shoulder, 6.094, 9.677, 1.059, 1);
        }
        B(-w * 0.5, -0.139, 0.622, w * 0.5, 0.214, 0.827, duplicate(lightStone));
        B(-w * 0.5, -0.164, 5.114, w * 0.5, 0.214, 5.242, duplicate(lightStone));
        B(-w * 0.5, -0.179, shoulder - 0.187, w * 0.5, 0.085, shoulder + 0.023, duplicate(heritageLimestone));
      });
    }
  });
  if (east) {
    block(166.132, -198.189, 184.107, -186.431);
  } else {
    block(108.59, -196.34, 124.78, -187.633);
  }
}

// Carved secondary doorway below the tall east dormer. Its closed oak
// leaves are recessed behind the buttresses, within the existing block.
function eastDoor(x,w){
  const brick=heritageBrick, ash=lightStone,iron=heritageIronwork;
  B(x-w/2,0,0.064,x-0.821,1.436,4.852,brick);
  B(x+0.821,0,0.064,x+w/2,1.436,4.852,brick);
  B(x-0.822,0,3.331,x+0.822,1.419,4.852,brick);
  B(x-0.828,-0.193,0.066,x+0.828,1.235,0.233,ash);
  const oak=new M(0x4b3426,0.0218);
  B(x-0.869,0.648,0.225,x+0.869,0.748,3.331,new M(0x3d3029,0.37947));
  B(x-0.82,0.346,0.228,x+0.82,0.461,1.079,oak);
  for(const s of [-1,1]){
    const u=x+s*0.417;
    B(u-0.396,0.293,0.307,u+0.395,0.396,0.928,oak);
    face(new V(u-0.372,0.379,1.038),X.scale(0.744),Z.scale(2.252),glazing(shopPane));
    for(const k of [-1,1]){
      const t=u+0.363*k;
      B(t-0.049,0.261,0.23,t+0.049,0.453,3.314,oak);
    }
    B(u-0.361,0.268,2.372,u+0.362,0.458,2.473,oak);
    pole(x+s*0.186,0.222,1.194,1.792,0.021,tin,7);
    const t=x+s*0.986;
    for(let j=0;j<8;j++){
      B(t-0.166,-0.253,0.166+0.312*j,t+0.166,0.309,0.466+0.312*j,j%3===0?heritageLimestone:ash);
    }
    pole(t,-0.231,0.344,2.597,0.073,heritageLimestone);
    B(t-0.241,-0.329,2.412,t+0.239,0.264,2.622,ash);
  }
  const hood=new Arch(x,-0.174,2.508,0.987,1.289);
  hood.surround(0.121,0.163,ash);
  new Arch(x,-0.174,2.508,0.867,1.116).surround(0.073,0.127,heritageLimestone);
  _gable(x,-0.254,2.724,1.281,1.758,0.424);
  const over=new Arch(x,-0.266,2.707,0.484,0.734);
  over.fill(iron);over.surround(0.073,0.087,ash);
  dial(x,-0.368,2.971,0.184);
}

export function heritageLateral(s){
  const a=-222.349,b=s>0?-198.149:-196.349;
  const c=s>0?174.523:116.393,x=s>0?170.349:120.612;
  const pitch=(b-a)/6, fall=(19.287-10.869)/Math.abs(c-x);
  place(new V(c,(b+a)/2,0),Y.scale(s),()=>{
    for(let i=0;i<6;i++){
      const u=(i-2.5)*pitch;
      const gate=s>0 && i===4;
      if(gate)eastDoor(u,pitch);
      else heritageBay(u,0,pitch+0.003,0,4.854,0.996,4.106,1.042,2,true);
      heritageBay(u,0,pitch+0.003,4.854,9.289,5.428,8.581,1.102,2);
      const type=gate?'tall':i%2?'single':'light';
      knoxAttic(u,0,pitch,type,fall);
      for(const side of [-1,1]){
        const l=u+side*(gate?1.587:i%2?1.066:1.376),r=u+side*pitch/2;
        const p=new V(l,0,10.869),q=new V(r,0,10.869),off=new V(0,1.475,fall*1.475);
        heritagePitch(p,q,q.add(off),p.add(off));
      }
      if(i!==5) {
        const p=u+pitch*0.5;
        pier(p,-0.066,0.101,10.714);
        if(i===1||i===4)heritageDrain(p+0.39,-0.167,10.777);
      }
    }
    const r=3*pitch;
    for(let z of [0.677,4.835,9.269])
      B(-r-0.016,-0.175,z-0.093,r+0.012,0.036,z+0.061,lightStone);
  });
  knoxRoof(x,a,b+6.082,s,c);
  B(x-2.72,-220.507,0.073,x+2.72,b+6.127,13.636,heritageBrick);
  block(c,a,c-s*8.331,b);
}

export function stairTower() {
  let x = 172.473,
    y = -199.892;
  B(x - 2.139, y - 2.181, 13.832, x + 2.117, y + 2.185, 21.071, duplicate(heritageBrick));
  for (let z of [17.04, 20.572, 20.971]) {
    B(x - 2.234, y - 2.269, z, x + 2.23, y + 2.319, z + 0.175, duplicate(lightStone));
  }
  for (let i = 0; i < 4; i++) {
    let u = new V(Math.cos(i * PI * 0.5), Math.sin(i * PI * 0.5), 0);
    place(new V(x, y, 0), u.clone(), () => {
      // Return each projected belfry pair to the tower, including the
      // spandrels over its arches. The louvers sit forward of the core.
      for (const t of [-1, 1]) {
        heritageSash(t * 0.639, -2.591, 0.984, 17.671, 20.056, true);
        B(t*1.155,-2.516,17.625,t*1.279,-2.097,20.154,heritageLimestone);
        B(t*1.188,-2.548,17.549,t*1.319,-2.101,17.716,lightStone);
        B(t*1.133,-2.316,17.694,t*0.08,-2.093,20.118,heritageBrick);
      }
      B(-0.093,-2.561,17.671,0.093,-2.096,20.117,lightStone);
      B(-1.321,-2.703,17.498,1.321,-2.085,17.684,lightStone);
      B(-1.294,-2.585,20.052,1.294,-2.099,20.224,heritageBrick);
      B(-1.372,-2.669,20.197,1.372,-2.126,20.284,heritageLimestone);
      B(-1.391,-2.682,20.276,1.391,-2.121,20.305,tin);
      for (const a of [-1.16,0,1.16]) {
        B(a-0.113,-2.577,17.316,a+0.113,-2.091,17.511,heritageLimestone);
        B(a-0.133,-2.632,17.423,a+0.133,-2.098,17.527,lightStone);
      }
      for (let k = -5; k < 6; k++) {
        let a = k * 0.341;
        B(a - 0.074, -2.316, 20.322, a + 0.074, -2.136, 20.639, duplicate(heritageLimestone));
      }
      _gable(0, -2.203, 21.083, 1.118, 1.84, 0.976);
      pinnacle(2.028, -2.031, 21.087, 2.14);
    });
  }
  hip(x, y, 21.124, 2.289, 0.033, 5.176);
}

// The new addition is made up of folded perforated metal bays, narrow joints
// of vision glass between them and a distinct recessed concrete porch.
export function studioReturn(s) {
  let east = s > 0;
  let x = east ? 177.024 : 117.537;
  let a = east ? -186.457 : -187.669,
    b = -164.551;
  let w = (b - a) / 7,
    half = w * 3.5;
  place(new V(x, (a + b) * 0.5, 0), Y.scale(s), () => {
    let screen = new M(0xbabcbd, 0.207),
      side = new M(0x353a43, 0.42),
      rib = new M(0x85888e, 0.347);
    let floor = east ? 0.619 : 0.178;
    B(-half, 3.947, 0.106, half, 4.357, 16.961, new M(0x9a8467, -1.42));
    B(-half, 0.527, floor, half, 4.031, floor + 0.027, new M(0x898379, 0.34));
    B(-half, 1.211, 3.829, half, 4.057, 4.121, new M(0xb9bdb6, -1.42));
    let rnd = new Dice(37382637);
    for (let k = 0; k < 3; k++) {
      let t = (k * 4.121 - 8.327) * s;
      if (k != 0) {
        drafting(t, 2.614, floor + 0.027, 1.376, k, rnd);
      }
      B(t - 0.041, 1.671, 3.759, t + 0.041, 3.467, 3.826, duplicate(heritageLamp));
      B(t - 1.289, 3.844, 1.601, t + 1.249, 3.903, 3.428, new M(0xe3c78c, 1.147));
    }
    B(-half, 0.093, 4.091, half, 5.138, 4.398, new M(0x4a4d51));
    B(-half, 1.363, 4.378, half, 1.568, 17.267, new M(0x404043));
    B(-half, 0.136, 0.113, half, 4.652, floor, duplicate(heritageConcrete));
    let crest = (t) => {
      let fraction = (half + s * t) / (2 * half);
      return 17.241 + 1.364 * Math.max(0, 1 - fraction * 4) + 1.942 * Math.max(0, (fraction - 0.58) / 0.42);
    };
    for (let j = -3; j <= 3; j++) {
      let p = j * w - w * 0.5,
        q = p + w,
        left = crest(p),
        right = crest(q);
      let vent = s * j < -1;
      let open = east ? 0.512 : 0.49;
      let vertex = new V(p, -0.356, left),
        next = new V(q, -0.356, right);
      quad(
        vertex.clone(),
        next.clone(),
        next.add(Y.scale(5.041)).sub(Z.scale(0.677)),
        vertex.add(Y.scale(5.041)).sub(Z.scale(0.677)),
        new M(0x55575c,0.376),
      );
      quad(vertex.clone(), next.clone(), next.sub(Z.scale(0.161)), vertex.sub(Z.scale(0.161)), duplicate(frame));
      B(p - 0.101, -0.331, 4.248, p + 0.091, 0.214, left, duplicate(side));
      let l = east ? p + open : p + 0.114,
        r = east ? q - 0.114 : q - open;
      for (let z of [4.297, 9.47, 13.011]) {
        let cap = z < 8 ? 9.463 : z < 11 ? 12.999 : 0;
        let h = cap > 0 ? cap : left - 0.139,
          k = cap > 0 ? cap : right - 0.139;
        let shift = (j + 3) % 3 == 0 ? 0.117 : 0.046;
        quad(new V(p, 0.046, z), new V(q, 0.046, z), new V(q, 0.046, k), new V(p, 0.046, h), glazing(upperPane));
        let folds = vent ? 10 : 4;
        for (let n = 0; n < folds; n++) {
          let t = n / folds,
            u = (n + 1) / folds,
            x = l + (r - l) * t,
            v = l + (r - l) * u;
          let y = -0.232 + (0.232 - shift) * t,
            dh = h + (k - h) * t,
            dk = h + (k - h) * u;
          if (vent) {
            B(x - 0.021, -0.489, z, x + 0.033, 0.034, dh, duplicate(side));
            B(x - 0.028, -0.493, z, x + 0.039, -0.473, dh, duplicate(rib));
          } else {
            quad(
              new V(x, y - 0.084, z),
              new V(v, y + 0.05, z),
              new V(v, y + 0.05, dk),
              new V(x, y - 0.084, dh),
              duplicate(screen),
            );
            quad(
              new V(v, y + 0.051, z),
              new V(v, y - 0.084, z),
              new V(v, y - 0.084, dk),
              new V(v, y + 0.051, dk),
              duplicate(rib),
            );
            B(x - 0.016, y - 0.112, z, x + 0.016, y - 0.057, dh, duplicate(rib));
          }
        }
        B(p, -0.371, z - 0.042, q, 0.038, z + 0.041, duplicate(side));
      }
      let m = (p + q) * 0.5;
      if (m * s < (east ? 1.624 : -4.953)) {
        B(p - 0.069, 0.72, floor, p + 0.072, 0.953, 4.082, duplicate(frame));
        face(new V(p, 0.819, floor), X.scale(w), Z.scale(4.082 - floor), glazing(shopPane));
        B(m - 0.044, 0.756, floor, m + 0.045, 0.927, 4.082, duplicate(side));
        for (let h of [floor + 0.028, floor + 2.51, 4.001]) {
          B(p, 0.727, h, q, 0.916, h + 0.08, duplicate(side));
        }
        for (let t of [-1, 1]) {
          pole(m + t * 0.17, 0.622, 1.211, 2.014, 0.022, duplicate(tin));
          B(m + t * 0.17 - 0.023, 0.619, 1.261, m + t * 0.17 + 0.023, 0.833, 1.303, duplicate(tin));
          B(m + t * 0.17 - 0.023, 0.619, 1.947, m + t * 0.17 + 0.023, 0.833, 1.989, duplicate(tin));
        }
        B(p + 0.258, 1.079, 3.939, q - 0.274, 1.192, 3.994, duplicate(heritageLamp));
      } else {
        B(p, -0.041, 0.081, q, 4.143, 4.214, new M(0x92908a, 0.0214));
      }
    }
    if (east) {
      B(-6.016, 1.843, 16.856, 5.589, 4.938, 19.226, new M(0x383b40, 0.38));
      for (let k = 0; k < 47; k++) {
        let t = -6.046 + k * 0.248;
        B(t - 0.031, 1.618, 17.063, t + 0.029, 1.88, 19.597, duplicate(side));
      }
      for (let h of [17.694, 19.042]) {
        B(-6.069, 1.739, h, 5.474, 1.853, h + 0.089, duplicate(tin));
      }
    }
    let p = -half * s,
      q = east ? 1.768 : half - 2 * w;
    let c = new V(p, -2.728, east ? 4.923 : 3.851),
      d = new V(q, -2.728, east ? 3.564 : 6.284);
    let back = (t) => {
      return new V(t.x, 0.842, east ? t.z : 3.868);
    };
    // Opposite hands, but identical folds on the soffit and the upper
    // face. Preserve the c-to-back(d) diagonal of the non-planar slab.
    const up=Z.scale(0.326);
    const corners=q<p?[c,back(c),back(d),d]:[c,d,back(d),back(c)];
    const [a0,b0,a1,b1]=corners;
    quad(a0,b1,a1,b0,heritageConcrete);
    quad(a0.add(up),b0.add(up),a1.add(up),b1.add(up),heritageConcrete);
    for(let j=0;j<4;j++){
      const a=corners[j],b=corners[(j+1)%4];
      quad(a,b,b.add(up),a.add(up),heritageConcrete);
    }
    const [left,right]=p<q?[c,d]:[d,c];
    quad(left.sub(Z.scale(0.099)),right.sub(Z.scale(0.099)),right,left,side);
    upright(c.add(Z.scale(0.34)), d.add(Z.scale(0.34)), 0.093, 0.059, duplicate(tin));
    B(p - 0.162, -2.734, 0.082, p + 0.162, 0.951, c.z + 0.326, duplicate(heritageConcrete));
    if (east) {
      B(q - 0.086, -2.641, floor, q + 0.087, 0.316, 3.784, duplicate(side));
    } else {
      B(q - 0.192, -2.741, 0.109, q + 0.207, 0.863, 3.856, duplicate(heritageConcrete));
      for (let t of [-0.192, 0.207]) {
        let a = d.add(X.scale(t)),
          b = back(d.clone()).add(X.scale(t));
        quad(a.clone(), b.clone(), new V(b.x, b.y, 3.839), new V(a.x, a.y, 3.839), duplicate(heritageConcrete));
      }
      B(q - 0.191, -2.746, 3.833, q + 0.208, -2.699, 6.603, duplicate(heritageConcrete));
      let a = new V(half, -0.337, 4.213),
        b = new V(half, -0.336, 18.501);
      quad(a.clone(), b.clone(), b.add(Y.scale(3.785)), a.add(Y.scale(3.785)), duplicate(side));
      B(half - 0.134, -0.309, 4.176, half + 0.078, 1.134, 18.59, duplicate(side));
      for (let k = 0; k < 5; k++) {
        let t = half - 0.918 - k * 0.419;
        upright(new V(t, 1.251, 4.309), new V(t + 0.109, 1.256, 17.682), 0.042, 0.096, duplicate(frame));
      }
    }
    for (let k = 0; k < 6; k++) {
      let t = (k + 0.5) / 6;
      let v = c.add(d.sub(c).scale(t)),
        w = back(c.clone()).add(back(d.clone()).sub(back(c.clone())).scale(t));
      rod(
        v.add(w.sub(v).scale(0.117)).sub(Z.scale(0.074)),
        v.add(w.sub(v).scale(0.831)).sub(Z.scale(0.074)),
        0.029,
        duplicate(heritageLamp),
        5,
      );
    }
  });
}

// The construction gallery shows a small birch grove between the front
// doors and the three steps. Instance the campus tree, rotated per well.
export const eastPits = [
  new V(181.132, -177.886, 0.633),
  new V(183.699, -177.808, 0.633),
  new V(186.212, -177.784, 0.633),
  new V(182.469, -179.841, 0.633),
  new V(185.061, -179.91, 0.633),
  new V(187.617, -179.89, 0.633),
];

export function eastTrees(g) {
  let d = new Dice(31257893);
  for (let p of eastPits) {
    g.placements.push(
      new Tree(Birch >>> 0, p.clone(), d.sample(0, 6.28), d.sample(0.328, 0.412), d.sample(0.372, 0.481), 32),
    );
    block(p.x - 0.092, p.y - 0.092, p.x + 0.092, p.y + 0.092);
  }
}

export function saplings() {
  let d = new Dice(154472);
  for (let p of eastPits) {
    p.z = 0.62;
    box(p.sub(new V(0.554, 0.563, 0.004)), p.add(new V(0.552, 0.558, 0.014)), new M(0x594d41));
    for (let side of [-1, 1]) {
      let x = p.x + side * 0.557,
        y = p.y + side * 0.557;
      B(x - 0.027, p.y - 0.561, 0.619, x + 0.027, p.y + 0.573, 0.639, duplicate(tin));
      B(p.x - 0.581, y - 0.026, 0.619, p.x + 0.581, y + 0.025, 0.639, duplicate(tin));
    }
    for (let i = -9; i <= 9; i++) {
      let u = i * 0.055,
        a = 0.545,
        b = Math.abs(i) < 4 ? 0.195 : 0.008;
      for (let s of [-1, 1]) {
        let p0 = p.add(new V(u, b * s, 0.018)),
          p1 = p.add(new V(u, a * s, 0.018));
        upright(p0.clone(), p1.clone(), 0.014, 0.027, new M(d.tint(0x756c64, 0.126), 0.309));
      }
    }
  }
  let x = 188.489,
    y = -177.493;
  B(x - 0.179, y - 0.188, 0.621, x + 0.178, y + 0.181, 0.724, duplicate(heritageIronwork));
  B(x - 0.14, y - 0.148, 0.714, x + 0.144, y + 0.148, 3.817, new M(0xb72b22, 0.197));
  B(x + 0.139, y - 0.093, 1.382, x + 0.156, y + 0.094, 1.923, duplicate(frame));
  B(x + 0.15, y - 0.082, 1.512, x + 0.161, y + 0.084, 1.852, new M(0x857c72));
  for (let h of [1.603, 1.746]) {
    rod(new V(x + 0.16, y, h), new V(x + 0.174, y, h), 0.023, duplicate(tin), 8);
  }
  B(x - 0.143, y - 0.151, 3.691, x + 0.146, y + 0.153, 3.777, new M(0xd8e9fa, 1.66));
  B(x - 0.151, y - 0.152, 3.806, x + 0.15, y + 0.154, 3.879, duplicate(heritageIronwork));
  block(x - 0.157, y - 0.157, x + 0.157, y + 0.157);
}

export function eastApron() {
  saplings();
  let pave = new M(0xaeaaa4, 0.0214),
    joint = new M(0x797974, 0.11);
  let slope = (x) => {
    return 0.139 + clamp((207.42 - x) / 29.94, 0, 1) * 0.477;
  };
  let pt = (x, y) => {
    return new V(x, y, slope(x));
  };
  B(176.85, -186.317, 0.107, 190.382, -176.639, 0.617, duplicate(pave));
  B(176.883, -176.701, 0.103, 177.524, -174.228, 0.615, duplicate(pave));
  for (let k = 0; k < 3; k++) {
    let x = 191.373 - k * 0.371;
    B(190.297, -186.35, 0.113, x, -176.672, 0.29 + 0.164 * k, duplicate(pave));
    B(x - 0.033, -186.347, 0.226 + 0.164 * k, x + 0.048, -176.676, 0.291 + 0.164 * k, new M(0x928e82));
  }
  B(191.375, -186.351, 0.088, 207.676, -176.667, 0.14, duplicate(pave));
  for (let y of [-186.342, -184.084, -181.821, -179.543, -177.279]) {
    B(176.928, y, 0.616, 190.393, y + 0.014, 0.62, duplicate(joint));
    B(191.368, y, 0.139, 207.634, y + 0.014, 0.142, duplicate(joint));
  }
  for (let x = 178.266; x < 207.63; x += 1.414) {
    let h = x < 190.37 ? 0.617 : 0.14;
    B(x, -186.333, h - 0.004, x + 0.012, -176.736, h + 0.003, duplicate(joint));
  }
  for (let y of [-186.407, -176.671]) {
    B(184.479, y, 0.104, 205.927, y + 0.137, 0.374, new M(0xc7c1b3, 0.0216));
    B(185.083, y - 0.027, 0.369, 205.628, y + 0.163, 0.401, duplicate(lightStone));
  }
  for (let y of [-185.517, -177.535]) {
    block(190.162, y - 0.057, 191.689, y + 0.057);
    for (let k = 0; k < 3; k++) {
      let x = 190.256 + k * 0.694,
        h = 0.643 - 0.253 * k;
      pole(x, y, h - 0.081, h + 0.944, 0.028, duplicate(tin));
      if (k < 2) {
        rod(new V(x, y, h + 0.944), new V(x + 0.694, y, h + 0.691), 0.031, duplicate(tin), 7);
      }
    }
  }
  block(190.413, -176.762, 205.693, -176.541);
  quad(pt(177.36, -176.48), pt(207.42, -176.48), pt(207.42, -174.328), pt(177.36, -174.328), duplicate(pave));
  for (let y of [-176.478, -174.324]) {
    let a = pt(177.36, y),
      b = pt(207.42, y);
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.071)), a.sub(Z.scale(0.517)), duplicate(heritageConcrete));
    rod(a.clone(), b.clone(), 0.042, new M(0xc3beb1), 6);
  }
  let d = new Dice(64029583);
  for (let k = 0; k < 379; k++) {
    let x = d.sample(178.33, 202.1),
      y = d.sample(-174.233, -167.31);
    heritageTuft(new V(x, y, 0.061 + northCourt(x, y)), d, d.sample(0.184, 0.626), d.sample() < 0.36);
  }
  for (let i = 0; i < 3; i++) {
    let x = 192.331 + i * 3.227;
    B(x, -187.041, 0.128, x + 2.865, -186.497, 0.456, duplicate(heritageLimestone));
    for (let k = 0; k < 12; k++) {
      let t = x + 0.052 + k * 0.232;
      B(t, -187.057, 0.457, t + 0.213, -186.464, 0.493, new M(0x846343, 0.0218));
    }
  }
}

export function eastWing() {
  group('One Spadina / end gables, east oculus, folded side elevations and court');
  for (let s of [-1, 1]) {
    heritageLateral(s);
    endWing(s);
    studioReturn(s);
  }
  stairTower();
  eastApron();
  block(114.691, -181.364, 117.839, -180.658);
  block(117.439, -180.871, 118.573, -164.531);
  block(117.962, -187.729, 118.573, -180.718);
}
