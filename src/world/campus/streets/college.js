import {returns as approaches} from './college-returns.js';
import {bayCuts,loadingPaving} from './loading-bays.js';
import {inlays} from './inlays.js';
import { offLane } from './survey-cuts.js';
import {ursula,verge,north,south} from '../../../simulation/campus/ursula.js';
import {trim,bounds} from '../../spadina/road-ribbons.js';
import { inscription } from '../buildings/bloor/detail.js';
import { stationBase } from '../buildings/site-ground.js';
import { B, quad, face, pole, rod, PI, steel, iron2, cream } from '../core/geometry.js';
import { M, group, scene, block } from '../../../engine/geometry/context.js';
import { links, ramps } from '../../../simulation/campus/plan.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { roadReturns } from '../buildings/horizon.js';
import { tactile, pedestrian, asphalt, waterPlug } from '../buildings/fittings.js';
import { Tokens } from '../../../engine/geometry/input.js';
import { V } from '../../../engine/geometry/math.js';
import { kerb, edge as _edge } from '../../../simulation/campus/paths.js';
import { place as _place, label, Dice } from '../buildings/design.js';
import { cycleTrack, postAndRing, streetBin } from '../buildings/cycling.js';
import { ribbon } from '../core/runoff.js';
import { offcut } from '../buildings/debris.js';
import { cycle } from '../../../simulation/campus/context-traffic.js';
import { southParked } from '../buildings/assets.js';
import { glazing, railPane } from '../buildings/interiors.js';
export function southStrip(a, b, width, ink) {
  let n = Z.cross(b.sub(a).unit()).scale(width * 0.5);
  quad(a.sub(n), b.sub(n), b.add(n), a.add(n), ink);
}

export function collegeInlays() {
  const cuts=inlays();
  for(const [x,y,X,Y,r,type] of links){
    const kind=Math.trunc(type);
    if(kind===5)continue;
    const a=new V(x,y),d=new V(X-x,Y-y),u=d.unit();
    asphalt(a,u,Z.cross(u),d.len(),r,kind,cuts);
  }
  return cuts;
}

export function southPavement() {
  const inlay=collegeInlays();
  roadReturns();
  tactile();
  group('College / surveyed radii, walk, coping, expansion joints');
  let inValue = new Tokens(scene.sourceDir + '/ground.dat');
  let x = 0,
    y = 0,
    r = 0,
    t = 0,
    u = 0,
    w = 0,
    k = 0;
  // Retire only the transverse end curbs. The radius, tactile
  // returns and stop bars of the College intersection stay in place.
  loadingPaving();
  const oldCaps=[[146.2,-439,13.75],[301,-431,4.2],
    [398.35,-441,4.2],[494,-450,5.88],[592.8,-450,4.14]];
  const capped=(x,y)=>(x>=644.76&&x<649.66&&Math.abs(y+400.74)<10.18)||oldCaps.some(([cx,cy,w])=>y<=cy+.14 && y>cy-4.7 && Math.abs(x-cx)<w+.45);
  // Clip old sidewalk noses, vertical joints and lines against the
  // same swept verge, and remove the transverse west College end.
  const masks=[bounds([[91.8,-391.4],[96.03,-391.4],[96.07,-371.26],[91.8,-371.26]]),
    bounds([[210,south],[226.3,south],[226.3,north],[210,north]])];
  for(const [l,h] of [[-202,south],[north,-182]])for(let i=0;i<9;i++){
    const a=l+(h-l)*i/9,b=l+(h-l)*(i+1)/9;
    masks.push(bounds([[210,a],[verge(a,2.15),a],[verge(b,2.15),b],[210,b]]));
  }
  const galbraith=[
    bounds([[525.34,-230.395],[529.82,-230.395],[529.82,-228.3973],[525.34,-228.3917]]),
    bounds([[531.9976,-226.944],[535.55,-226.882],[535.55,-221.7669],[532.004,-221.7669]]),
    bounds([[532.004,-221.7669],[535.55,-221.7669],[535.55,-221.6228],[531.9814,-221.6228]]),
    bounds([[531.9814,-221.6228],[535.55,-221.6228],[535.55,-221.6034],[531.86,-221.6034]]),
    bounds([[531.86,-221.6034],[535.55,-221.6034],[535.55,-221.0097],[531.86,-221.17]])
  ];
  const ties=approaches.map(({x,y})=>bounds([[x-11,y-12],[x+11,y-12],[x+11,y],[x-11,y]]));
  const emit=(a,b,c,d,m,asphalt=false)=>{
    const l=Math.min(a.x,b.x,c.x,d.x),r=Math.max(a.x,b.x,c.x,d.x);
    if(Math.min(a.y,b.y,c.y,d.y)<-440 && r>386 && l<604){
      const active=ties.filter(q=>r>q.l && l<q.r && Math.min(a.y,b.y,c.y,d.y)<q.t);
      if(active.length)return trim([a,b,c,d],active,q=>quad(...q,m));
    }
    if(!asphalt && r>169.7 && l<208.66 && Math.min(a.y,b.y,c.y,d.y)<-341.72 && Math.max(a.y,b.y,c.y,d.y)>-360.09)
      return trim([a,b,c,d],bayCuts,q=>quad(...q,m));
    if(!asphalt && r>525.33 && l<535.56 && Math.min(a.y,b.y,c.y,d.y)<-221 && Math.max(a.y,b.y,c.y,d.y)>-230.4)
      return trim([a,b,c,d],galbraith,q=>quad(...q,m));
    if(r>540 && l<548 && Math.min(a.y,b.y,c.y,d.y)<-440) return offLane([a,b,c,d],m);
    if((r>91&&l<97)||(r>210&&l<227))trim([a,b,c,d],masks,q=>quad(...q,m));
    else quad(a,b,c,d,m);
  };
  let count = 0;
  for (inValue, count = inValue.next(), true; count-- > 0; ) {
    (((((((inValue, (x = inValue.next()), true), (y = inValue.next()), true), (r = inValue.next()), true),
    (t = inValue.next()),
    true),
    (u = inValue.next()),
    true),
    (w = inValue.next()),
    true),
      (k = inValue.next()),
      true);
    let pt = (x, y) => {
      return new V(x, y, k == 0 ? 0.021 : k == 3 ? 0.0223 : k == 4 ? 0.0241 : kerb(x, y, k == 1 ? 0.161 : 0.156));
    };
    if(k!==0 && capped((x+r+u)/3,(y+t+w)/3))continue;
    let a = pt(x, y),
      b = pt(r, t),
      c = pt(u, w);
    if (b.sub(a).cross(c.sub(a)).z < 0) {
      [b, c] = [c, b];
    }
    const mat=k >= 3
        ? new M(0xc9c5b7, 0.0214)
        : k == 0
          ? new M(0x69686b, 0.0213)
          : k == 1
            ? new M(0xaea9a0, 0.0214)
            : new M(0xb0a99f, 0.0214);
    if(k===0)inlay.tile([a,b,c],mat,(p,q,r,ink)=>emit(p,q,r,r.clone(),ink,true));
    else emit(a,b,c,c.clone(),mat);
  }
  for (inValue, count = inValue.next(), true; count-- > 0; ) {
    (((((inValue, (x = inValue.next()), true), (y = inValue.next()), true), (r = inValue.next()), true),
    (t = inValue.next()),
    true),
      (k = inValue.next()),
      true);
    if(capped((x+r)/2,(y+t)/2))continue;
    emit(
      new V(x, y, -0.143),
      new V(r, t, -0.143),
      new V(r, t, k ? 0.156 : kerb(r, t, 0.161)),
      new V(x, y, k ? 0.156 : kerb(x, y, 0.161)),
      new M(0x90897e),
    );
  }
  for (inValue, count = inValue.next(), true; count-- > 0; ) {
    ((((inValue, (x = inValue.next()), true), (y = inValue.next()), true), (r = inValue.next()), true),
      (t = inValue.next()),
      true);
    if(capped((x+r)/2,(y+t)/2))continue;
    const a=new V(x,y,.157),b=new V(r,t,.157),n=Z.cross(b.sub(a).unit()).scale(.008);
    emit(a.sub(n),b.sub(n),b.add(n),a.add(n),new M(0x837e78));
  }
  if (!inValue) {
    throw new Error('Bad ground.dat');
  }
  for(let i=1;i<ursula.length;i++){
    const [l,a]=ursula[i-1],[r,b]=ursula[i];
    for(let j=0;j<18;j++){
      const y=south+(north-south)*j/18,t=south+(north-south)*(j+1)/18;
      quad(new V(l||verge(y),y,a),new V(r,y,b),new V(r,t,b),new V(l||verge(t),t,a),new M(0x69686b,.0213));
    }
    for(const y of [south,north])
      quad(new V(l||verge(y),y,-.025),new V(r,y,-.025),new V(r,y,b),new V(l||verge(y),y,a),new M(0x88847c,.0214));
  }
  for (let j = 0; j < 7; j++) {
    B(220.01, -195.87 + j * 1.191, 0.137, 222.932, -195.34 + j * 1.191, 0.141, new M(0xd5cdbd));
  }
  for (let a of [94, 260, 426]) {
    if (a === 260) stationBase(a, -446, a + 166, -54, -0.051, new M(0x606e42, 0.0217));
    else face(new V(a, -446, -0.051), X.scale(166), Y.scale(392), new M(0x606e42, 0.0217));
  }
  face(new V(592, -446, -0.051), X.scale(57), Y.scale(145), new M(0x606e42, 0.0217));
  face(new V(96, -429, -0.044), X.scale(550), Y.scale(64), new M(0xa09a90, 0.0214));
  for (let x of [298, 462]) {
    face(new V(x - 18, -369, -0.041), X.scale(36), Y.scale(203), new M(0xaba494, 0.0214));
  }
}

export function southMast(p, dir, name, controlled = true, bloor = false, grade = 0) {
  p.z = kerb(p.x, p.y) - 0.155;
  if (_edge(p.x, p.y) < 0.01) {
    p.z = -0.134;
  }
  if (bloor) p.z = .063 + grade;
  block(p.x - 0.108, p.y - 0.108, p.x + 0.108, p.y + 0.108);
  _place(p.clone(), dir.clone(), () => {
    pole(0, 0, 0.095, controlled ? 6.936 : 3.794, 0.093, new M(0x505854));
    pole(0, 0, 0.101, 0.567, 0.147, new M(0x3e4844));
    let w = name.length > 13 ? 2.591 : 1.84;
    B(-w * 0.5, -0.142, 2.98, w * 0.5, -0.099, 3.416, new M(0x194268));
    B(-w * 0.5, -0.153, 2.98, w * 0.5, -0.148, 3.016, new M(0xbec4c2));
    if (bloor) inscription(name,-w*.5+.084,-.158,3.102,w-.168,.202,new M(0xf0f3ec));
    else label(name, new V(0, -0.155, 3.211), X.clone(), w - 0.164, 0.223, 0.018, new M(0xe1e5e4));
    B(-w * 0.5, 0.099, 2.98, w * 0.5, 0.142, 3.416, new M(0x194268));
    if (bloor) _place(new V(),X.scale(-1),()=>inscription(name,-w*.5+.084,-.158,3.102,w-.168,.202,new M(0xf0f3ec)));
    else label(name, new V(0, 0.156, 3.211), X.scale(-1), w - 0.164, 0.223, 0.018, new M(0xe1e5e4));
    for (let t of [3.012, 3.337]) {
      pole(0, 0, t, t + 0.052, 0.117, new M(0x989995, 0.57), 12);
      for (let s of [-1, 1]) {
        B(-w * 0.507, s * 0.142, t - 0.039, w * 0.507, s * 0.151, t - 0.024, new M(0x9badac));
        for (let x of [-0.135, 0.135]) {
          rod(new V(x, s * 0.141, t + 0.027), new V(x, s * 0.164, t + 0.027), 0.014, new M(0x7c8b8f), 6);
        }
      }
    }
    for (let s of [-1, 1]) {
      B(s * w * 0.503, -0.143, 2.977, s * w * 0.494, 0.143, 3.416, new M(0x263950));
    }
    pole(0, 0, 0.121, 0.223, 0.192, new M(0x42494a), 12);
    for (let i = 0; i < 6; i++) {
      pole(0.163 * Math.cos((i * PI) / 3), 0.163 * Math.sin((i * PI) / 3), 0.22, 0.257, 0.018, new M(steel), 6);
    }
    if (!controlled) {
      return;
    }
    rod(new V(0, 0, 5.872), new V(0, -4.57, 5.872), 0.061, new M(steel));
    rod(new V(0, 0, 6.853), new V(0, -4.35, 5.872), 0.024, new M(steel));
    for (let a of [-0.453, -4.223]) {
      B(-0.17, a - 0.241, 4.601, 0.17, a + 0.241, 5.845, new M(0xd39416));
      for (let j = 0; j < 3; j++) {
        for (let s of [-1, 1]) {
          let q = new V(s * 0.165, a, 4.837 + 0.384 * j);
          rod(q.clone(), q.add(X.scale(s * 0.142)), 0.156, new M(0x25252a), 9);
          for (let k = 0; k < 8; k++) {
            let rim = (i, d) => {
              let t = -0.21 + i * 0.4452;
              return q.add(new V(d * s, 0.163 * Math.cos(t), 0.163 * Math.sin(t)));
            };
            quad(rim(k, 0.052), rim(k + 1, 0.052), rim(k + 1, 0.319), rim(k, 0.319), new M(0x343434));
          }
          let phase = -2 - j - (Math.abs(dir.x) > 0.7 ? 0.1 : 0);
          rod(
            q.add(X.scale(s * 0.141)),
            q.add(X.scale(s * 0.155)),
            0.126,
            new M(j == 2 ? 0xee3025 : j == 1 ? 0xffb421 : 0x36c890, phase),
            14,
          );
        }
      }
    }
    B(-0.17, -0.377, 3.534, 0.167, 0.246, 4.049, new M(0x252629));
    pedestrian(Math.abs(dir.x) > 0.7);
  });
}

export function southCrossing(x, y, a, b, name, other, lights = true, returns = {}) {
  for (let s of [-1, 1]) {
    southMast(new V(x + s * (a + 1.31), y + s * (b + 1.11), 0), X.scale(s), other, lights);
    const corner = s < 0 ? returns.southeast : returns.northwest;
    const foot = corner ? new V(...corner) : new V(x - s * (a + 1.27), y + s * (b + 1.11), 0);
    southMast(foot, Y.scale(s), name, lights);
  }
}

export function streetwork() {
  group('College / rail, wire, signals, street names & curbside hardware');
  let d = new Dice(7211357);
  for (let e of links) {
    let a = new V(e[0], e[1], 0),
      b = new V(e[2], e[3], 0),
      u = b.sub(a).unit(),
      n = Z.cross(u);
    let r = e[4],
      len = b.sub(a).len();
    let kind = Math.trunc(e[5]);
    let station = (q, t, z) => {
      return a.add(u.scale(q)).add(n.scale(t)).add(Z.scale(z));
    };
    if (kind == 0) {
      cycleTrack(a.clone(), u.clone(), n.clone(), len, r);
    }
    if (kind != 5) {
      asphalt(a.clone(), u.clone(), n.clone(), len, r, kind);
    }
    if (kind < 2) {
      for (let s of [-1, 1]) {
        for (let lateral of [4.413, 6.004]) {
          for (let q = 1.4; q < len - 3; q += 11.17) {
            let start = station(q, lateral * s, 0.024);
            if (_edge(start.x, start.y, kind) < 5.1) {
              continue;
            }
            let seed = Math.abs(Math.trunc(73 * start.x + 57 * start.y)) >>> 0;
            let span = Math.min(len - q - 0.15, 3.73 + (seed % 41) * 0.126);
            ribbon(start.clone(), start.add(u.scale(span)), 0.282 + (seed % 13) * 0.007, seed, 0.011, 0.68);
          }
        }
        southStrip(station(0, s * 1.65, 0.023), station(len, s * 1.65, 0.023), 3.28, new M(0x88847f, 0.0214));
        rod(station(0, s * 1.65, 5.94), station(len, s * 1.65, 5.94), 0.019, new M(iron2), 5);
        for (let rail of [-1, 1]) {
          let t = s * 1.65 + rail * 0.7475;
          for (let q = 0.5; q < len - 2; q += 17.21) {
            let end = Math.min(q + 14.763, len);
            ribbon(station(q, t - 0.049, 0.029), station(end, t - 0.049, 0.029), 0.046, (152 * q) >>> 0, 0.003);
          }
          southStrip(station(0, t, 0.026), station(len, t, 0.026), 0.194, new M(0x343337));
          southStrip(station(0, t + 0.022, 0.032), station(len, t + 0.022, 0.032), 0.071, new M(0xaaa8a1, 0.6));
        }
      }
    }
    for (let q = 1; q < len - 1; q += 6.1) {
      let p = station(q, 0, 0);
      if (_edge(p.x, p.y, kind) < 4.6) {
        continue;
      }
      if (kind != 7 && kind != 5 && kind != 12) {
        southStrip(
          station(q, 0, kind < 2 ? 0.024 : 0.0221),
          station(Math.min(q + 3.64, len), 0, kind < 2 ? 0.024 : 0.0221),
          0.104,
          new M(0xd3ad54),
        );
        if (kind < 2 || kind == 6) {
          for (let t of [-1, 1]) {
            if (kind != 0) {
              southStrip(
                station(q, t * (r - 1.741), 0.0223),
                station(Math.min(len, q + 6.031), t * (r - 1.741), 0.0223),
                0.117,
                new M(0xcfcabe),
              );
            }
            if (kind < 2) {
              southStrip(
                station(q, 3.621 * t, 0.0223),
                station(Math.min(len, q + 3.247), 3.621 * t, 0.0223),
                0.123,
                new M(0xd0cabb),
              );
            }
          }
        }
      }
      if (d.sample() < 0.238) {
        let t = d.sample(-0.67, 0.67) * r;
        let c = station(q, t, 0.024);
        if ((kind < 2 && Math.abs(t) < 3.715) || kind == 5) {
          continue;
        }
        pole(c.x, c.y, 0.018, 0.0253, 0.344, new M(0x454448), 12);
        for (let j = -3; j < 4; j++) {
          southStrip(
            c
              .add(n.scale(j * 0.062))
              .add(Z.scale(0.002))
              .sub(u.scale(0.163)),
            c
              .add(n.scale(j * 0.062))
              .add(Z.scale(0.002))
              .add(u.scale(0.163)),
            0.019,
            new M(0x656466),
          );
        }
      }
    }
    if (kind == 12 || kind > 7) {
      continue;
    }
    for (let q = 8.16; q < len - 1; q += d.sample(26, 33)) {
      if (_edge(a.add(u.scale(q)).x, a.add(u.scale(q)).y, kind) < 6) {
        continue;
      }
      for (let s of [1, -1]) {
        let p = station(q, (r + 0.685) * s, 0.143);
        if (_edge(p.x, p.y, kind) < 1.5) {
          continue;
        }
        if (kind == 5) {
          continue;
        }
        if (s == -1 && kind > 1) {
          continue;
        }
        if (Math.hypot(p.x-360.39,p.y+185.71)<0.05) p=station(q-6.941,(r+0.685)*s,0.143);
        block(p.x - 0.1, p.y - 0.1, p.x + 0.1, p.y + 0.1);
        rod(p.clone(), p.add(Z.scale(8.886)), 0.154, new M(0x676863, 0.23), 8, 0.07);
        rod(p.clone(), p.add(Z.scale(0.623)), 0.223, new M(0x494944));
        let l = p.add(Z.scale(8.73)).sub(n.scale(s * 2.149));
        rod(p.add(Z.scale(7.911)), l.clone(), 0.044, new M(steel), 6);
        rod(l.clone(), l.sub(n.scale(s * 0.766)), 0.124, new M(0x55575a), 7);
        rod(l.sub(Z.scale(0.078)), l.sub(n.scale(s * 0.64)).sub(Z.scale(0.078)), 0.083, new M(0xcaccc8, 1.42), 7);
        if (kind < 2 && s > 0) {
          rod(p.add(Z.scale(6.105)), p.add(Z.scale(6.105)).sub(n.scale(2 * r + 1.37)), 0.012, new M(iron2), 5);
        }
        if (s > 0 && d.sample() < 0.44) {
          let f = p.add(u.scale(1.494));
          if(Math.hypot(f.x-415.59,f.y+185.45)<0.054) f=f.add(u.scale(4.897));
          waterPlug(f.clone(), u.clone());
          block(f.x - 0.157, f.y - 0.157, f.x + 0.157, f.y + 0.157);
        }
      }
    }
    for (let s of [-1, 1]) {
      for (let q = 1; q < len; q += d.sample(0.52, 2.8)) {
        let shift = d.sample(-0.51, 1.499);
        let f = station(q, s * (r + shift), shift > 0.01 ? 0.1614 : 0.023);
        if (_edge(f.x, f.y, kind) < 2) {
          continue;
        }
        if (shift > 0.01) {
          f.z = kerb(f.x, f.y) + 0.001;
        }
        offcut(f.clone(), d.next() % 65536);
        if (d.sample() < 0.21) {
          for (let i = 0; i < 5; i++) {
            offcut(f.add(u.scale(d.sample(-0.15, 0.42))), d.next() % 65536);
          }
        }
      }
      if (kind == 7 || kind == 5) {
        continue;
      }
      for (let q = d.sample(10, 21); q < len - 6; q += d.sample(21, 47)) {
        let p = station(q, s * (r + 0.714), 0.152);
        if (_edge(p.x, p.y, kind) < 4) {
          continue;
        }
        let open = kerb(p.x, p.y) > 0.152;
        for (let c of ramps) {
          if (Math.hypot(p.x - c[0], p.y - c[1]) < 3.573) {
            open = false;
          }
        }
        if (d.sample() < 0.61) {
          if (!open) {
            d.next();
            d.next();
            continue;
          }
          if (Math.hypot(p.x-361.04,p.y+185.68)<0.05) p=p.add(u.scale(-5.043));
          if (Math.hypot(p.x-390.27,p.y+185.54)<0.05) p=p.add(u.scale(-6.128));
          let l = p.sub(u.scale(0.453)),
            m = p.add(u.scale(0.453));
          postAndRing(p.clone(), u.clone());
          cycle(
            p.x + n.x * 0.16,
            p.y + n.y * 0.16,
            Math.atan2(u.y, u.x) + d.sample(-0.16, 0.16),
            d.pick([0x891e21, 0x1d323b, 0x383537, 0x375954]),
          );
          block(l.x - 0.09, l.y - 0.09, m.x + 0.09, m.y + 0.09);
        } else {
          if (!open) {
            continue;
          }
          streetBin(p.clone(), u.scale(-s));
          block(p.x - 0.36, p.y - 0.36, p.x + 0.36, p.y + 0.36);
        }
      }
    }
  }
  // The centreline jog at Spadina and the curved St George approach cut
  // across the nominal rectangular corners. Use clear sites on the actual
  // ramp shoulders, estimated from the link widths and tactile landings.
  southCrossing(146.52, -386.94, 13.75, 10.1, 'Spadina Ave', 'College St', true, {
    southeast: [165.02, -403.97], northwest: [127.9, -370.81],
  });
  southCrossing(300.84, -395.05, 4.2, 10.1, 'Huron St', 'College St');
  southCrossing(492.79, -399.73, 6, 10.1, 'St George St', 'College St', true, {
    northwest: [485.52, -380],
  });
  southMast(new V(485.22, -411, 0), Y.clone(), 'Beverley St');
  southMast(new V(392.59, -408.9, 0), Y.clone(), 'Ross St', false);
  southMast(new V(598.1, -412.45, 0), Y.clone(), 'Henry St', false);
  southCrossing(464.78, -190.21, 6, 4.3, 'St George St', 'Ursula Franklin St');
  southMast(new V(294.31, -196.58, 0), X.scale(-1), 'Ursula Franklin St', false);
  southMast(new V(324.95, -185.764, 0), Y.clone(), 'Huron St', false);
  southMast(new V(313.342, -94.447, 0), X.clone(), 'Bancroft Ave', false);
  southMast(new V(471.41, -229.61, 0), X.clone(), 'Galbraith Rd', false);
  southMast(new V(222.94, -197.74, 0), Y.clone(), 'Spadina Cres', false);
}

export function furnish() {
  group('College & university / parked vehicles, shelters, benches');
  let d = new Dice(91236);
  for (let q of [
    new V(296.93, -326),
    new V(303.18, -353.9),
    new V(303.07, -287.66),
    new V(302.82, -228.45),
    new V(239, -194.49),
    new V(338, -187.84),
    new V(405, -187.56),
    new V(378, -193.31),
    new V(296.86, -311),
    new V(303.19, -343),
    new V(302.972, -275),
    new V(302.931, -238),
    new V(248, -193.92),
    new V(346, -187.912),
    new V(413, -187.521),
    new V(371, -192.93),
    new V(322.257, -145.51),
    new V(461, -254),
    new V(469, -297),
    new V(468, -152),
  ]) {
    let north = q.y > -374 && (Math.abs(q.x - 300) < 6 || q.x > 440 || q.x == 322.257);
    let dir = (north ? Y : X).clone();
    let orient = north ? PI * 0.5 : 0;
    if (north ? q.x < 300 || Math.abs(q.x - 461) < 0.4 : (q.y > -398 && q.y < -365) || q.y > -191) {
      orient += PI;
    }
    southParked(
      q.add(Z.scale(0.021)),
      orient + d.sample(-0.023, 0.021),
      d.pick([0x202b39, 0x6f2926, 0xb1b0ad, 0x474b54, 0xd9d8ce, 0x334249]),
    );
    let r = dir.scale(2.373).add(Z.cross(dir).scale(1.01));
    block(q.x - r.x, q.y - r.y, q.x + r.x, q.y + r.y);
  }
  for (let p of [new V(195, -380.9), new V(282, -407.66), new V(430, -385.12), new V(510, -412.84)]) {
    let r = p.y > -400 ? X.clone() : X.scale(-1);
    _place(p.clone(), r.clone(), () => {
      for (let x of [-2.67, 2.67]) {
        for (let y of [-0.73, 0.73]) {
          pole(x, y, 0.13, 2.753, 0.044, new M(iron2));
        }
        face(new V(x, -0.73, 0.397), Y.scale(1.461), Z.scale(2.166), glazing(railPane));
      }
      for (let k = -2; k < 2; k++) {
        face(new V(k * 1.34, 0.718, 0.359), X.scale(1.338), Z.scale(2.253), glazing(railPane));
        pole(k * 1.34, 0.713, 0.146, 2.685, 0.028, new M(iron2), 6);
        for (let h of [1.219, 1.281]) {
          B(k * 1.34, 0.702, h, (k + 1) * 1.34, 0.716, h + 0.019, new M(cream));
        }
      }
      for (let k = 0; k < 4; k++) {
        B(-1.619, 0.054 + 0.101 * k, 0.56, 1.619, 0.147 + 0.101 * k, 0.612, new M(0x866048));
      }
      for (let x of [-1.402, 1.402]) {
        B(x, 0.074, 0.145, x + 0.06, 0.413, 0.57, new M(iron2));
      }
      B(-2.79, -0.843, 2.672, 2.79, 0.86, 2.803, new M(0x313439));
      pole(-3.48, -0.454, 0.131, 3.632, 0.05, new M(iron2));
      B(-3.963, -0.556, 2.581, -2.995, -0.482, 3.59, new M(0xb02521));
      label('506 CARLTON', new V(-3.476, -0.562, 3.112), X.clone(), 0.897, 0.184, 0.026, new M(0xebe8dd));
    });
    block(p.x - 2.69, p.y - 0.737, p.x + 2.69, p.y + 0.737);
  }
  for (let x of [201, 207.57, 215.2, 222.9, 231, 267, 306]) {
    for (let k = 0; k < 32; k++) {
      offcut(new V(x + d.sample(-2, 2), d.sample(-6.7, -5.212), 0.168), d.next() % 65536);
    }
  }
}
