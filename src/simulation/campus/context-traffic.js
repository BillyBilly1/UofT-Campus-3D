import { M, block, group } from '../../engine/geometry/context.js';
import { V, duplicate } from '../../engine/geometry/math.js';
import { quad, B, rod, PI, face } from '../../world/campus/core/geometry.js';
import { Y } from './coordinates.js';
import { place, Dice } from '../../world/campus/buildings/design.js';
import { southParked } from '../../world/campus/buildings/assets.js';

export function shell(colour, body) {
  let paint = new M(colour, 0.514),
    rubber = new M(0x252526, 0.073),
    chrome = new M(0xa7a6a0, 0.46);
  let screen = new M(0x34424a, 0.422),
    belt = new M(0x24282b, 0.118),
    redLens = new M(0x8b211d, 0.489);
  let tall = body == 2,
    compact = body == 1;
  let back = compact ? -1.962 : -2.286,
    front = tall ? 2.31 : compact ? 2.052 : 2.25;
  let h = tall ? 1.634 : compact ? 1.486 : 1.407;
  let sill = tall ? 0.992 : compact ? 0.891 : 0.853;
  let width = tall ? 0.951 : compact ? 0.872 : 0.924;
  class Frame {
    constructor(x = 0, w = 0, z = 0) {
      this.x = x;
      this.w = w;
      this.z = z;
    }
  }
  let contour = [
    new Frame(back, 0.776, 0.836),
    new Frame(back + 0.149, 0.937, 0.941),
    new Frame(back + 0.457, 0.983, 1),
    new Frame(-0.844, 0.991, 0.988),
    new Frame(0.31, 0.974, 0.957),
    new Frame(1.312, 1, 0.964),
    new Frame(front - 0.431, 0.975, 0.897),
    new Frame(front - 0.157, 0.961, 0.798),
    new Frame(front, 0.783, 0.698),
  ];
  let profile = (i, s) => {
    let { x, w, z } = contour[i];
    let y = s * width * w;
    return [
      new V(x, y * 0.836, 0.176),
      new V(x, y * 0.956, 0.258),
      new V(x, y, 0.443),
      new V(x, y * 0.99, sill * z - 0.106),
      new V(x, y * 0.935, sill * z),
      new V(x, 0, sill * z + 0.045),
    ];
  };
  for (let s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      let a = profile(i, s),
        b = profile(i + 1, s);
      for (let q = 0; q < 5; q++) {
        let mat = duplicate(!q ? rubber : paint);
        if (!i && q == 2) {
          mat = redLens;
        }
        if (i >= 7 && q == 2) {
          mat = chrome;
        }
        if (s > 0) {
          quad(b[q].clone(), a[q].clone(), a[q + 1].clone(), b[q + 1].clone(), mat);
        } else {
          quad(a[q].clone(), b[q].clone(), b[q + 1].clone(), a[q + 1].clone(), mat);
        }
      }
    }
  }
  for (let i of [0, 8]) {
    let a = profile(i, -1),
      b = profile(i, 1);
    for (let q = 0; q < 4; q++) {
      let mat = duplicate(i == 0 && q == 2 ? redLens : q == 0 ? rubber : paint);
      if (i) {
        quad(a[q].clone(), b[q].clone(), b[q + 1].clone(), a[q + 1].clone(), mat);
      } else {
        quad(b[q].clone(), a[q].clone(), a[q + 1].clone(), b[q + 1].clone(), mat);
      }
    }
    quad(a[4].clone(), b[4].clone(), a[5].clone(), a[5].clone(), paint);
    let x = contour[i].x;
    if (i) {
      B(x - 0.041, -0.477, 0.261, x + 0.011, 0.477, 0.497, duplicate(belt));
    }
    B(x - 0.023, -0.17, 0.344, x + 0.022, 0.17, 0.519, new M(0xc2c1ba));
    for (let s of [-1, 1]) {
      B(x - 0.016, s * 0.424, 0.461, x + 0.019, s * 0.717, 0.57, i ? new M(0xb4b8b6, 0.571) : duplicate(redLens));
    }
  }
  class Pillar {
    constructor(x = 0, y = 0) {
      this.x = x;
      this.y = y;
    }
  }
  let boot = tall || compact ? back + 0.245 : back + 0.486;
  let stations = [
    new Pillar(boot, boot + 0.054),
    new Pillar(boot + 0.343, boot + 0.573),
    new Pillar(-0.298, -0.352),
    new Pillar(-0.214, -0.256),
    new Pillar(1.148, 0.354),
    new Pillar(1.257, 0.477),
  ];
  let pillar = (i, s) => {
    let { x, y: u } = stations[i];
    return [
      new V(x, s * width * 0.925, sill - 0.057),
      new V(u, s * width * 0.748, h - 0.079),
      new V(u, s * width * 0.557, h - 0.013),
      new V(u, 0, h + 0.008),
    ];
  };
  for (let s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      let a = pillar(i, s),
        b = pillar(i + 1, s);
      quad(
        a[0].clone(),
        b[0].clone(),
        b[1].clone(),
        a[1].clone(),
        duplicate(i == 1 || i == 3 ? screen : i == 2 ? belt : paint),
      );
      for (let k = 1; k < 3; k++) {
        quad(a[k].clone(), b[k].clone(), b[k + 1].clone(), a[k + 1].clone(), paint);
      }
      rod(a[0].clone(), b[0].clone(), 0.019, duplicate(chrome), 4);
    }
    for (let i of [0, 5]) {
      let a = pillar(i, s);
      let x = a[0].x;
      quad(new V(x, 0, sill - 0.08), a[0].clone(), a[1].clone(), a[3].clone(), duplicate(screen));
      quad(a[1].clone(), a[2].clone(), a[3].clone(), a[3].clone(), paint);
      rod(a[0].clone(), a[1].clone(), i ? 0.041 : 0.047, paint, 4);
    }
    for (let x of [-0.216, 0.781]) {
      B(x - 0.148, s * width * 0.962, sill - 0.184, x + 0.015, s * width * 0.999, sill - 0.144, duplicate(chrome));
    }
    B(0.855, s * 0.817, sill - 0.034, 1.027, s * 1.056, sill + 0.094, paint);
    for (let x of [back + 0.828, front - 0.822]) {
      let y = width * s,
        z = tall ? 0.331 : 0.309;
      rod(new V(x, 0.747 * y, z), new V(x, 1.021 * y, z), z, duplicate(rubber), 12);
      rod(new V(x, 1.02 * y, z), new V(x, 1.03 * y, z), z * 0.626, new M(0x7e8083, 0.369), 10);
      rod(new V(x, 1.028 * y, z), new V(x, 1.042 * y, z), z * 0.18, duplicate(chrome), 8);
      for (let j = 0; j < 7; j++) {
        let a = (j * 2 * PI) / 7;
        let p = new V(x, 1.037 * y, z),
          v = new V(Math.cos(a), 0, Math.sin(a));
        face(p.add(v.scale(0.054)), v.scale(z * 0.388), Y.cross(v).scale(0.032), new M(0xb6b4b3));
      }
    }
  }
}

export function vehicle(root, angle, colour, body) {
  place(root.clone(), new V(Math.cos(angle), Math.sin(angle), 0), () => {
    shell(colour, body);
  });
  if (root.x > 406 && root.x < 436 && root.y > 106 && root.y < 125) {
    let l = body == 1 ? 2.083 : 2.364;
    block(root.x - 1.061, root.y - l, root.x + 1.061, root.y + l);
  }
}

// Parallel bays along the south wall, normal bays north of the lane.
// Use the marked bay centres for the wheels and the collision boxes.
export const wrightParking={x:405.78,y:105.36,pitch:5.95,depth:2.72,deck:.109};
export function parking() {
  group('University service court / parked vehicles');
  let r = new Dice(8548321);
  let colours = [0x535656, 0x6a2924, 0x363333, 0xadafae, 0x2b3942, 0xdcd8ce, 0x6d7581, 0x44484b];
  let i = 0;
  const row=wrightParking;
  for (let y of [row.y+row.depth*.5, 123.273]) {
    for (let slot = 0; slot < 9; slot++) {
      if (y > 120 && slot < 3) {
        continue;
      }
      if (slot == 4 || (y < 120 && (slot == 1 || slot == 7 || slot == 6))) {
        continue;
      }
      const parallel=y<120;
      const x=parallel?row.x+(i+.5)*row.pitch:408.481+slot*2.884;
      const a=r.sample(-.044,.044)+(parallel?0:PI*.5)+(i%3?0:PI);
      const p=new V(x+r.sample(-.16,.16),y+r.sample(-.11,.09),row.deck-.001);
      southParked(p.clone(),a,colours[i%8]);
      const c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));
      const dx=2.333*c+1.023*s,dy=2.333*s+1.023*c;
      block(p.x-dx,p.y-dy,p.x+dx,p.y+dy);
      i++;
    }
  }
}

export function cycle(x, y, turn, frame) {
  place(new V(x, y, 0.145), new V(Math.cos(turn), Math.sin(turn), 0), () => {
    let tyre = new M(0x242325, 0.097),
      rim = new M(0x938d80, 0.31),
      coat = new M(frame, 0.251);
    // A single annulus vanished from the reverse side of each rack.
    // Sweep a closed section around the hub, with the tread, sidewalls
    // and bead ordered outwards. Spokes lace to alternating hub flanges.
    const profile = [[.339,0],[.331,-.018],[.303,-.014],[.287,-.009],
                     [.287,.009],[.303,.014],[.331,.018]];
    const segments = 20;
    for (let x of [-0.522, 0.522]) {
      let c = new V(x, 0, 0.337);
      const loop = i => {
        const a = i*2*PI/segments;
        return profile.map(([r,y])=>c.add(new V(Math.cos(a)*r,y,Math.sin(a)*r)));
      };
      let previous=loop(0);
      for (let i = 1; i <= segments; i++) {
        const next=loop(i);
        for (let j=0;j<profile.length;j++) {
          const k=(j+1)%profile.length;
          quad(previous[j],next[j],next[k],previous[k],j>=2&&j<=4?rim:tyre);
        }
        const sign=i%2?1:-1;
        const start=c.add(Y.scale(.036*sign));
        const end=next[i%2?4:3];
        const side=end.sub(start).cross(Y).unit().scale(.0021);
        const a=start.sub(side), b=end.sub(side), d=start.add(side), e=end.add(side);
        quad(a,b,e,d,rim);
        quad(d,e,b,a,rim);
        previous=next;
      }
      rod(c.sub(Y.scale(0.068)), c.add(Y.scale(0.068)), 0.044, new M(0x302d2a), 5);
    }
    let hub = new V(-0.074, 0, 0.312),
      head = new V(0.371, 0, 0.806),
      seat = new V(-0.214, 0, 0.794);
    rod(hub.clone(), head.clone(), 0.026, duplicate(coat), 5);
    rod(hub.clone(), seat.clone(), 0.028, duplicate(coat), 5);
    rod(seat.clone(), head.clone(), 0.022, duplicate(coat), 5);
    rod(hub.sub(Y.scale(.079)),hub.add(Y.scale(.079)),.041,rim,7);
    rod(hub.sub(Y.scale(.057)),hub.sub(Y.scale(.047)),.092,tyre,12);
    for (const side of [-1,1]) {
      const crank=hub.add(Y.scale(.077*side));
      const pedal=crank.add(new V(.105*side,0,.088*side));
      rod(crank,pedal,.013,rim,5);
      B(pedal.x-.043,pedal.y,pedal.z-.014,pedal.x+.043,pedal.y+.083*side,pedal.z+.014,tyre);
      rod(new V(-.522,-.052,.337+.04*side),new V(hub.x,-.052,hub.z+.09*side),.006,tyre,4);
      rod(new V(.298,.19*side,1.009),new V(.298,.284*side,1.009),.022,tyre,6);
    }
    for (let p of [hub.clone(), seat.clone()]) {
      rod(p.clone(), new V(-0.522, 0, 0.337), 0.017, duplicate(coat), 5);
    }
    rod(new V(0.522, 0, 0.337), new V(0.298, 0, 1.008), 0.021, duplicate(coat), 5);
    rod(new V(0.298, -0.276, 1.009), new V(0.298, 0.281, 1.009), 0.016, duplicate(tyre), 5);
    rod(seat.clone(), new V(-0.256, 0, 0.93), 0.017, duplicate(rim), 4);
    B(-0.367, -0.073, 0.91, -0.132, 0.073, 0.976, duplicate(tyre));
  });
}
