import { M, scene, block, choose } from '../../../engine/geometry/context.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { patchMesh, sqsign, oval } from '../../../world/campus/core/shapes.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import {
  PI,
  quad,
  rod,
  iron2,
  steel,
  black,
  box,
  ring as _ring,
  pole,
  silver,
} from '../../../world/campus/core/geometry.js';

export function wheel(hub, front, knobby, reflector) {
  let rubber = new M(0x1c1a1c, 0.045),
    alloy = new M(0x89898b, 0.47);
  let thick = knobby ? 0.029 : 0.021,
    radius = 0.343 - thick;
  let radial = (angle) => {
    return X.scale(Math.cos(angle)).add(Z.scale(Math.sin(angle)));
  };
  let torus = (r, width, depth, section, finish) => {
    patchMesh(
      32,
      section,
      duplicate(finish),
      (u, t) => {
        return hub
          .add(radial(u * 2 * PI).scale(r + depth * Math.cos(t * 2 * PI)))
          .sub(Y.scale(width * Math.sin(t * 2 * PI)));
      },
      true,
    );
  };
  torus(radius, thick, thick, 8, duplicate(rubber));
  torus(0.295, knobby ? 0.014 : 0.011, 0.014, 6, duplicate(alloy));
  if (knobby) {
    for (let i = 0; i < 48; i++) {
      let r = radial((i * PI) / 24),
        a = r.cross(Y);
      let p = hub.add(r.scale(0.344)).add(Y.scale(i % 2 ? 0.009 : -0.009));
      quad(
        p.sub(a.scale(0.011)).sub(Y.scale(0.012)),
        p.add(a.scale(0.011)).sub(Y.scale(0.012)),
        p.add(a.scale(0.008)).add(Y.scale(0.012)),
        p.sub(a.scale(0.014)).add(Y.scale(0.012)),
        new M(0x252425),
      );
      quad(
        p.add(a.scale(0.011)).sub(Y.scale(0.012)),
        p.add(a.scale(0.008)).add(Y.scale(0.012)),
        p.add(a.scale(0.008)).add(Y.scale(0.012)).sub(r.scale(0.006)),
        p.add(a.scale(0.011)).sub(Y.scale(0.012)).sub(r.scale(0.006)),
        duplicate(rubber),
      );
    }
  }
  rod(hub.sub(Y.scale(0.06)), hub.add(Y.scale(0.06)), 0.018, new M(iron2), 10);
  for (let s of [-1, 1]) {
    rod(hub.add(Y.scale(0.032 * s)), hub.add(Y.scale(0.038 * s)), 0.029, duplicate(alloy), 12);
    rod(hub.add(Y.scale(0.057 * s)), hub.add(Y.scale(0.072 * s)), 0.012, new M(steel), 6);
  }
  for (let j = 0; j < 28; j++) {
    let angle = (2 * PI * j) / 28;
    let a = hub.add(radial(angle + (j % 4 < 2 ? 0.88 : -0.88)).scale(0.022)).add(Y.scale(j % 2 ? 0.035 : -0.035));
    rod(a.clone(), hub.add(radial(angle).scale(0.284)), 0.00128, new M(0x888680), 3);
  }
  let stem = radial(front ? 1.37 : 0.487);
  rod(hub.add(stem.scale(0.283)), hub.add(stem.scale(0.25)), 0.003, new M(black), 5);
  if (reflector) {
    let base = hub.add(new V(0.06, 0, -0.218));
    box(base.sub(new V(0.046, 0.006, 0.017)), base.add(new V(0.046, 0.006, 0.017)), new M(0xed840c, 0.54));
  }
}

export function saddle(top, wrapped) {
  rod(top.sub(X.scale(0.083)), top.add(X.scale(0.071)), 0.012, new M(steel, 0.39));
  if (!wrapped) {
    patchMesh(
      16,
      8,
      new M(0x211f23, 0.132),
      (u, t) => {
        let a = PI * 2 * u,
          b = (t - 0.5) * 3.138;
        let x = Math.cos(a) * Math.cos(b);
        return top.add(
          new V(
            0.144 * x,
            0.074 * (1 - 0.65 * x) * Math.sin(a) * Math.cos(b),
            0.028 + 0.028 * Math.sin(b) + 0.022 * x * x,
          ),
        );
      },
      true,
    );
    rod(top.add(new V(-0.117, 0, 0.01)), top.add(new V(-0.155, 0, 0.001)), 0.021, new M(0xad241c, 0.52));
    return;
  }
  patchMesh(
    48,
    16,
    new M(0xe4e3e8, 0.202),
    (u, t) => {
      let a = 2 * PI * u,
        foldA = 7 * a + t * 2.36,
        foldB = 16 * a - 3.7 * t;
      let f = 0.68 + 0.38 * Math.sin(t * 2.46) + 0.091 * Math.sin(foldA) + 0.052 * Math.cos(foldB);
      if (t > 0.81) {
        f *= Math.sqrt(Math.max(0.003, (1 - t) / 0.19));
      }
      let drop = (0.245 + 0.046 * Math.cos(a) + 0.026 * Math.sin(foldA)) * (1 - t);
      return top.add(
        new V(
          0.174 * f * sqsign(Math.cos(a), 0.69),
          0.118 * f * sqsign(Math.sin(a), 0.72),
          0.109 - 0.018 * f * f - drop,
        ),
      );
    },
    true,
  );
}

export function shoppingBag(hand) {
  let cloth = new M(0x146f3d, 0.14);
  let rim = (u, t) => {
    let a = 2 * PI * u,
      f = 0.95 + 0.037 * Math.cos(a * 11 + t * 3) + 0.025 * Math.sin(5 * a - t * 6);
    return hand.add(
      new V(
        -0.043 - 0.062 * (1 - t) + 0.153 * f * sqsign(Math.cos(a), 0.19),
        0.039 + 0.071 * f * sqsign(Math.sin(a), 0.2),
        -0.418 + 0.36 * t + 0.017 * Math.cos(a),
      ),
    );
  };
  patchMesh(36, 6, duplicate(cloth), rim, true);
  for (let i = 0; i < 36; i++) {
    let a = rim(i / 36, 0),
      b = rim((i + 1) / 36, 0),
      bottom = hand.add(new V(-0.1, 0.039, -0.413));
    quad(b.clone(), a.clone(), bottom.clone(), bottom.clone(), duplicate(cloth));
  }
  for (let side of [1, -1]) {
    let p = hand.add(Y.scale(side * 0.034)).sub(X.scale(0.019));
    for (let sign of [1, -1]) {
      let q = hand.add(new V(-0.043 + 0.09 * sign, 0.039 + side * 0.068, -0.081));
      quad(p.clone(), p.add(X.scale(0.026)), q.add(X.scale(0.028)), q.clone(), duplicate(cloth));
    }
    rod(p.clone(), p.add(Y.scale(0.042)), 0.018, duplicate(cloth), 8);
  }
}

export function muffs(bar) {
  for (let side of [-1, 1]) {
    let center = bar
      .add(Y.scale(side * 0.248))
      .sub(X.scale(0.059))
      .add(Z.scale(0.038));
    patchMesh(
      22,
      8,
      new M(0x23232c, 0.14),
      (u, t) => {
        let a = 2 * PI * u,
          f = 0.9 + 0.14 * Math.cos(t * 3.4) + 0.048 * Math.cos(6 * a + 7 * t);
        f *= Math.min(1, 0.04 + 5 * t);
        return center.add(
          new V(
            0.092 - 0.271 * t,
            0.105 * f * sqsign(Math.cos(a), 0.75),
            -0.003 - 0.126 * t + 0.099 * f * sqsign(Math.sin(a), 0.72),
          ),
        );
      },
      true,
    );
    oval(center.sub(X.scale(0.175)).sub(Z.scale(0.13)), new V(0.013, 0.077, 0.08), new M(0x191921, 0.07), 14, 6);
  }
  let c = bar.add(Z.scale(0.018));
  box(c.sub(new V(0.023, 0.057, 0.045)), c.add(new V(0.014, 0.057, 0.046)), new M(black));
  box(c.sub(new V(0.027, 0.043, 0.028)), c.add(new V(-0.022, 0.043, 0.031)), new M(0x774333, 0.36));
}

// A shackle encircles the seatpost and the curb ring's upright.
export function lock(poleX, seat) {
  let base = new V(poleX, 1.54, seat.z);
  let axis = seat.sub(base).unit(),
    side = axis.cross(Z);
  rod(
    base.sub(axis.scale(0.045)).sub(side.scale(0.064)),
    base.sub(axis.scale(0.045)).add(side.scale(0.064)),
    0.014,
    new M(iron2),
    8,
  );
  for (let s of [1, -1]) {
    let d = side.scale(s * 0.037);
    rod(base.sub(axis.scale(0.045)).add(d), seat.add(d), 0.008, new M(black), 6);
  }
  let at = (a) => {
    return seat.add(side.scale(0.037 * Math.cos(a))).add(axis.scale(0.037 * Math.sin(a)));
  };
  for (let i = 0; i < 6; i++) {
    rod(at((i * PI) / 6), at(((i + 1) * PI) / 6), 0.008, new M(black), 5);
  }
}

export const Plain = 0;

export const Wrapped = 1;

export const cyclesAmber = 2;

export const Shopper = 3;

export const Covers = 4;

export const Trail = 5;

export function parked(x, y, paint, angle, lean, gear = Plain, post = 0) {
  let first = scene.v.length;
  let mountain = gear != Plain && gear != cyclesAmber;
  let rear = new V(-0.54, 0, 0.487),
    front = new V(0.54, 0, 0.487),
    tube = new V(-0.159, 0, 0.918),
    crank = new V(-0.093, 0, 0.43),
    head = new V(0.369, 0, 0.994),
    fork = new V(0.409, 0, 0.879);
  let finish = new M(paint, 0.36),
    alloy = new M(0x888987, 0.48),
    grip = new M(0x29272b, 0.086);
  wheel(rear.clone(), false, mountain, false);
  wheel(front.clone(), true, mountain, gear == cyclesAmber);
  rod(crank.clone(), tube.clone(), 0.019, duplicate(finish));
  rod(crank.clone(), fork.clone(), 0.027, duplicate(finish));
  rod(tube.sub(tube.sub(crank).scale(mountain ? 0.26 : 0.015)), head.sub(Z.scale(0.033)), 0.018, duplicate(finish));
  rod(fork.clone(), head.clone(), 0.023, duplicate(finish));
  rod(tube.clone(), tube.add(tube.sub(crank).scale(0.37)), 0.013, duplicate(alloy));
  rod(tube.sub(Z.scale(0.017)), tube.add(Z.scale(0.017)), 0.024, new M(iron2), 10);
  saddle(tube.add(tube.sub(crank).scale(0.358)), gear == Wrapped);
  rod(crank.sub(Y.scale(0.09)), crank.add(Y.scale(0.09)), 0.021, new M(iron2));
  let stem = head.sub(X.scale(0.024)).add(Z.scale(0.098)),
    bar = stem.add(X.scale(0.071)).add(Z.scale(0.026));
  if (gear == Covers) {
    muffs(bar.clone());
  }
  if (gear == Shopper) {
    shoppingBag(bar.add(Y.scale(0.239)).sub(X.scale(0.062)).add(Z.scale(0.03)));
  }
  rod(head.clone(), stem.clone(), 0.016, duplicate(alloy));
  rod(stem.clone(), bar.clone(), 0.017, new M(iron2));
  rod(bar.sub(Y.scale(0.094)), bar.add(Y.scale(0.094)), 0.014, new M(iron2));
  for (let side of [-1, 1]) {
    let axle = rear.add(Y.scale(side * 0.059)),
      end = front.add(Y.scale(side * 0.056));
    rod(axle.clone(), tube.sub(Z.scale(0.063)), 0.011, duplicate(finish));
    rod(axle.clone(), crank.add(Y.scale(side * 0.039)), 0.012, duplicate(finish));
    let upper = fork.add(Y.scale(side * 0.05)),
      mid = upper.scale(0.46).add(end.scale(0.54));
    rod(fork.clone(), upper.clone(), 0.019, duplicate(finish));
    rod(upper.clone(), mid.clone(), 0.013, duplicate(mountain ? alloy : finish));
    rod(mid.clone(), end.clone(), mountain ? 0.019 : 0.013, duplicate(finish), 8, 0.011);
    let pedal = crank
      .add(Y.scale(0.078 * side))
      .add(X.scale(0.141 * side))
      .add(Z.scale(0.081 * side));
    rod(crank.add(Y.scale(0.078 * side)), pedal.clone(), 0.014, duplicate(alloy));
    box(pedal.add(new V(-0.034, 0, -0.012)), pedal.add(new V(0.034, 0.093 * side, 0.012)), duplicate(grip));
    let hand = bar
        .add(Y.scale(side * 0.174))
        .sub(X.scale(0.041))
        .add(Z.scale(0.03)),
      tip = hand.sub(X.scale(0.033)).add(Y.scale(side * 0.121));
    rod(bar.add(Y.scale(side * 0.09)), hand.clone(), 0.014, new M(iron2));
    rod(hand.clone(), tip.clone(), 0.016, duplicate(grip));
    rod(
      hand.add(X.scale(0.006)),
      hand
        .add(X.scale(0.043))
        .sub(Z.scale(0.051))
        .add(Y.scale(side * 0.076)),
      0.008,
      duplicate(alloy),
      6,
    );
    rod(hand.sub(Y.scale(side * 0.016)), hand.add(Y.scale(side * 0.021)), 0.022, new M(iron2));
    let target = side < 0 ? fork.sub(Y.scale(0.05)) : tube.sub(Z.scale(0.044));
    let q = hand.clone();
    for (let i = 1; i <= 10; i++) {
      let t = i / 10,
        s = Math.sin(t * PI);
      let p = hand
        .scale(1 - t)
        .add(target.scale(t))
        .add(new V((side < 0 ? 0.191 : 0.31) * s, 0.061 * side * s, -0.179 * s));
      rod(q.clone(), p.clone(), 0.0036, new M(black), 4);
      q = p;
    }
  }
  let hub = rear.sub(Y.scale(0.053)),
    chain = crank.sub(Y.scale(0.061));
  rod(hub.sub(Y.scale(0.016)), hub.add(Y.scale(0.011)), 0.037, duplicate(alloy), 14, 0.068);
  _ring(chain.clone(), X.clone(), Z.clone(), 0.087, 0.008, new M(iron2), 16);
  for (let i = 0; i < 5; i++) {
    let rr = X.scale(Math.cos(PI * i * 0.4)).add(Z.scale(Math.sin(PI * i * 0.4)));
    rod(chain.clone(), chain.add(rr.scale(0.084)), 0.009, new M(iron2), 5);
  }
  rod(chain.add(Z.scale(0.087)), hub.add(Z.scale(0.048)), 0.004, new M(iron2), 5);
  rod(chain.sub(Z.scale(0.087)), hub.sub(Z.scale(0.048)), 0.004, new M(iron2), 5);
  rod(hub.sub(Y.scale(0.019)), hub.sub(Y.scale(0.019)).sub(X.scale(0.029)).sub(Z.scale(0.087)), 0.013, new M(black), 6);
  let stand = crank.sub(X.scale(0.104)),
    foot = stand.add(new V(-0.118, 0.153, -0.287));
  foot.z -= foot.y * Math.sin(lean);
  rod(stand.clone(), foot.clone(), 0.009, new M(iron2), 6);
  rod(foot.clone(), foot.add(Z.scale(0.035)), 0.013, duplicate(grip), 6);
  let cs = Math.cos(angle),
    sn = Math.sin(angle),
    cl = Math.cos(lean),
    sl = Math.sin(lean);
  let rotate = (p) => {
    let t = cl * p.y - sl * p.z;
    return new V(cs * p.x - sn * t, sn * p.x + cs * t, sl * p.y + cl * p.z);
  };
  let anchor = new V(x, y, 0.145);
  for (let i = first; i < scene.v.length; i++) {
    scene.v[i].p = anchor.add(rotate(scene.v[i].p.sub(Z.scale(0.145))));
    scene.v[i].n = rotate(scene.v[i].n.clone());
  }
  if (post) {
    lock(post, anchor.add(rotate(tube.sub(Z.scale(0.145)))));
  }
  for (let k = 0; k < 3; k++) {
    let l = x - 0.89 + k * 0.585,
      r = l + 0.585,
      b = 10,
      t = -10;
    for (let i = first; i < scene.v.length; i++) {
      let p = scene.v[i].p.clone();
      if (p.x >= l && p.x <= r) {
        b = Math.min(b, p.y);
        t = Math.max(t, p.y);
      }
    }
    block(l, b, r, t);
  }
}

export function parkCycles() {
  for (let a of [37, 51, 72, 74.28, 104, 113.44, 80.46, 131.1]) {
    let y = a == 74.28 ? 1.4 : 1.54;
    pole(a, y, 0.134, 0.99, 0.032, new M(silver));
    _ring(new V(a, y, 0.76), X.clone(), Z.clone(), 0.218, 0.017, new M(steel));
    pole(a, y, 0.139, 0.161, 0.052, new M(iron2));
    block(a - 0.213, y - 0.05, a + 0.213, y + 0.05);
  }
  pole(116.32, 1.354, 0.134, 1.065, 0.028, new M(0x777679, 0.26), 10);
  pole(116.32, 1.354, 1.064, 1.067, 0.024, new M(iron2), 10);
  block(116.29, 1.324, 116.35, 1.384);
  let paint = Array(7).fill(0);
  for (let tint of paint) {
    tint = choose([0x244844, black, steel, 0x243453]);
  }
  parked(73.83, 1.61, 0x24293b, 0.29, 0.041, Covers);
  parked(80.645, 1.716, 0x797698, 0.021, 0.043, Trail, 80.46);
  parked(80.255, 1.366, 0x243459, PI - 0.024, 0.056, cyclesAmber, 80.46);
  parked(105.7, 1.61, 0xb0aca3, 0.15, 0.04, Shopper);
  parked(113.648, 1.714, 0x1f2024, 0.021, 0.059, Wrapped, 113.44);
  parked(113.303, 1.357, 0x39263d, 0.048, -0.056, Plain, 113.44);
  parked(132, 1.61, paint[5], 0.22, 0.039);
  parked(41.4, 1.61, paint[6], -0.12, 0.056);
}
