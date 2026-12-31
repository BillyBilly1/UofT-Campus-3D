import { arcadeBack, arcadeLip } from '../../../simulation/campus/galbraith.js';
import { bayAt } from '../../../simulation/campus/bloor-road.js';
import { centre, front, landing, base, descent, end } from '../../../simulation/campus/trinity.js';
import { group, M, scene, block } from '../../../engine/geometry/context.js';
import { place, emitter, label, Dice } from '../buildings/design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, rod, pole, quad } from '../core/geometry.js';
import { firstEntry } from '../../../simulation/campus/traffic.js';
import { entrance, bloor, crown, siteAxis } from '../../../simulation/campus/site-levels.js';
import { ribbon } from '../core/runoff.js';
import { car } from '../../../modeling/vehicles/campus/vehicle.js';
import { soft, bone } from '../buildings/trail-stone.js';

// Architectural details estimated from the project films. All dimensions
// in metres. Glazing is a single sheet between solid stops, never a box.
export function macLeod() {
  group('Macleod / recessed double doors, transom, vestibule and portal');
  let bronze = new M(0x302c29, 0.55),
    seal = new M(0x191e20, 0.25),
    nickel = new M(0xbbb7ac, 0.69),
    red = new M(0xc7352f, 0.34);
  let limestone = new M(0xb6aea0, 0.0214),
    glass = new M(0x7e9594, -8.31);
  place(new V(739.27, -189.12, 0), X.clone(), () => {
    B(-4.24, -0.012, 3.696, 6.14, 4.201, 4.563, duplicate(limestone));
    B(-4.24, 0.014, 0.087, 6.14, 4.26, 0.177, new M(0x756960));
    for (let i = 0; i < 16; ++i) {
      for (let j = 0; j < 7; ++j) {
        let x = -4.225 + 0.641 * i,
          y = 0.112 + 0.574 * j;
        face(new V(x, y, 0.181), X.scale(0.634), Y.scale(0.566), new M((i + j) % 5 ? 0x9c9388 : 0x988d84, 0.0214));
      }
    }
    B(-4.22, 3.97, 0.166, 6.17, 4.22, 3.712, new M(0x766752));
    for (let x of [-4.11, 5.998]) {
      B(x - 0.15, -0.159, 0.076, x + 0.15, 4.17, 4.565, duplicate(limestone));
      B(x - 0.16, -0.17, 0.137, x + 0.16, 4.11, 0.317, new M(0x6a645e));
    }
    for (let x of [-2.92, 2.98]) {
      B(x - 0.148, 1.769, 0.171, x + 0.148, 2.064, 3.733, duplicate(limestone));
      for (let i = 0; i < 13; ++i) {
        B(x - 0.151, 1.763, 0.24 + i * 0.259, x + 0.151, 1.768, 0.25 + i * 0.259, new M(0x857c70));
      }
    }
    for (let y of [0.933, 3.262]) {
      B(-2.53, y, 3.62, 3.64, y + 0.237, 3.718, duplicate(bronze));
      B(-2.482, y + 0.021, 3.598, 3.598, y + 0.217, 3.621, new M(0xffefd6, 1.63));
      emitter(new V(0.47, y + 0.12, 3.526), 5.9, 11.6, 0xffdfb1, 3);
    }
    for (let x of [-2.45, 1.77, 3.35, 4.8]) {
      B(x - 0.613, 3.81, 0.286, x + 0.613, 3.98, 2.59, duplicate(bronze));
      B(x - 0.561, 3.774, 0.39, x + 0.561, 3.826, 2.523, new M(0x394449));
      B(x - 0.566, 3.766, 1.092, x + 0.56, 3.79, 1.18, duplicate(nickel));
    }
    for (let j = 0; j < 14; j++) {
      B(-1.45, 0.155 + j * 0.134, 0.177, 1.45, 0.28 + j * 0.134, 0.189, new M(0x383639));
    }
    for (let row of [0, 1]) {
      let y = row ? 2.512 : 0.106,
        dx = row ? 0.34 : 0;
      B(-4, y - 0.08, 0.17, 5.99, y + 0.103, 0.203, duplicate(nickel));
      B(-4, y - 0.055, 2.474, 5.99, y + 0.074, 2.607, duplicate(bronze));
      B(-4, y - 0.067, 3.618, 5.99, y + 0.1, 3.736, duplicate(seal));
      for (let x of [-3.97, -2.768, -1.234 + dx, dx, 1.234 + dx, 2.692, 4.277, 5.83]) {
        B(x - 0.044, y - 0.065, Math.abs(x - dx) < 0.01 ? 2.511 : 0.175, x + 0.044, y + 0.074, 3.676, duplicate(seal));
      }
      for (let s of [-1, 1]) {
        let bind = scene.joint;
        if (!row) {
          scene.joint = (firstEntry + Math.trunc(s > 0)) >>> 0;
        }
        let x = dx + s * 0.616;
        face(new V(x - 0.568, y, 0.249), X.scale(1.136), Z.scale(2.173), duplicate(glass));
        B(x - 0.566, y - 0.058, 0.214, x + 0.566, y + 0.045, 0.375, duplicate(bronze));
        B(x - 0.566, y - 0.057, 1.036, x + 0.566, y + 0.046, 1.302, duplicate(bronze));
        B(x - 0.566, y - 0.061, 2.374, x + 0.566, y + 0.057, 2.483, duplicate(bronze));
        B(x - 0.421, y - 0.103, 2.306, x + 0.211, y - 0.028, 2.382, duplicate(seal));
        for (let t of [0.103, 1.139]) {
          let a = dx + s * t;
          B(a - 0.036, y - 0.054, 0.202, a + 0.036, y + 0.051, 2.468, duplicate(bronze));
        }
        let a = dx + 0.163 * s;
        for (let h of [0.979, 1.344]) {
          rod(new V(a, y - 0.037, h), new V(a, y - 0.171, h), 0.019, duplicate(nickel), 10);
          rod(new V(a, y - 0.066, h), new V(a, y - 0.08, h), 0.047, duplicate(seal), 10);
        }
        pole(a, y - 0.171, 0.901, 1.426, 0.024, duplicate(red), 12);
        for (let h of [0.927, 1.403]) {
          pole(a, y - 0.171, h, h + 0.018, 0.0247, duplicate(nickel), 12);
        }
        B(x - 0.555, y + 0.056, 1.048, x + 0.555, y + 0.164, 1.139, duplicate(nickel));
        scene.joint = bind;
      }
      face(new V(-3.994, y, 0.199), X.scale(2.785 + dx), Z.scale(2.32), duplicate(glass));
      face(new V(1.209 + dx, y, 0.199), X.scale(4.694 - dx), Z.scale(2.32), duplicate(glass));
      face(new V(-3.994, y, 2.519), X.scale(9.897), Z.scale(1.121), duplicate(glass));
      for (let x of [-3.948, 1.684]) {
        B(x, y - 0.073, 0.219, x + 1.098, y + 0.074, 0.327, duplicate(bronze));
      }
      for (let x = -3.93; x < 5.78; x += 0.155) {
        if (Math.abs(x - dx) > 1.263) {
          B(x, y - 0.015, 1.174, x + 0.053, y - 0.005, 1.203, new M(0xc6cbbe));
        }
      }
    }
    B(-2.95, -0.091, 2.765, 2.899, 0.027, 3.709, new M(0x273332, 0.29));
    label('MACLEOD', new V(0, -0.105, 3.225), X.clone(), 3.412, 0.369, 0.024, new M(0xe6e0cf, 0.236));
    for (let x of [-3.51, 3.544]) {
      B(x - 0.091, -0.081, 1.01, x + 0.091, -0.029, 1.337, duplicate(nickel));
      rod(new V(x, -0.079, 1.187), new V(x, -0.095, 1.187), 0.061, new M(0x264e77, 0.29), 16);
    }
  });
  block(734.98, -189.18, 738.096, -188.96);
  block(740.444, -189.18, 745.424, -188.96);
  block(734.98, -186.708, 745.424, -186.473);
  for (let side of [-1, 1]) {
    let x = entrance.x + side * 1.26;
    block(x - 0.064, -189.08, x + 0.064, -186.671);
  }
  for (let j = 0; j < 24; j++) {
    let y = -195.16 + j * 0.25;
    for (let k = 0; k < 24; ++k) {
      let x = 734.768 + k * 0.46 + (j & 1) * 0.23;
      face(new V(x, y, 0.17), X.scale(0.453), Y.scale(0.244), new M((j + 3 * k) % 7 ? 0x685c54 : 0x6e6057, 0.0221));
    }
  }
}

export function arcadeFloor(mid, a, b, half) {
  let skirting = new M(0x8b8175, 0.0216),
    stone = new M(0xafaa9e, 0.0214),
    dark = new M(0x393a38, 0.297);
  B(mid - half, a, 0.068, mid + half, b, 0.169, new M(0x756d63));
  let rows = Math.trunc(Math.ceil((b - a) / 0.794));
  let d = new Dice((mid * 879) >>> 0);
  for (let j = 0; j < rows; j++) {
    let y = a + ((b - a) * j) / rows,
      end = a + ((b - a) * (j + 1)) / rows;
    for (let k = 0; k < 5; k++) {
      let w = (2 * half - 0.45) / 5,
        l = mid - half + 0.225 + k * w;
      B(l + 0.003, y + 0.003, 0.164, l + w - 0.003, end - 0.003, 0.176, new M(d.tint(0xb6aa99, 0.032), 0.0214));
    }
    for (let s of [-1, 1]) {
      let x = mid + (half - 0.173) * s;
      B(x - 0.045, y, 0.168, x + 0.045, end, 0.173, duplicate(dark));
      for (let u = y; u < end - 0.02; u += 0.065) {
        B(x - 0.048, u, 0.174, x + 0.048, u + 0.018, 0.18, new M(0x8a8a80, 0.52));
      }
      B(x + s * 0.054, y, 0.138, x + s * 0.19, end - 0.006, 0.2, stone);
      B(x + s * 0.096, y, 0.16, x + s * 0.17, end - 0.005, 0.314, duplicate(skirting));
    }
  }
}

export function bloorStreet() {
  group('Alexandra / Bloor Street West, cycle lanes, granite curbs, drains');
  let asphalt = new M(0x5d5e60, 0.0213),
    edge = new M(0xb7afa3, 0.0214),
    paint = new M(0xd4cfc3, 0.118);
  let d = new Dice(190027);
  B(787.24, 614.69, 0.059, 807.18, 618.24, 0.174, duplicate(edge));
  for (let i = 0; i < 12; i++) {
    B(787.246 + i * 1.66, 614.771, 0.169, 788.898 + i * 1.66, 618.054, 0.18, new M(d.tint(0xb9b2a7, 0.02), 0.0214));
  }
  for (let j = -7; j < 14; j++) {
    // The regular ninth bay lands inside Avenue Road's north crossing.
    // Keep its lamp, light and collider together on the west approach.
    let x = j === 9 ? 924.1 : 714.5 + j * 24.6,
      s = j % 2 ? 1 : -1,
      y = siteAxis(x) + s * 7.927;
    pole(x, y, 0.15, 0.752, 0.137, new M(0x434843));
    rod(new V(x, y, 0.728), new V(x, y, 7.408), 0.094, new M(0x767873, 0.37), 10, 0.061);
    let tip = new V(x, y - s * 2.68, 7.779);
    rod(new V(x, y, 7.316), tip.clone(), 0.049, new M(0x858887), 8);
    B(x - 0.23, tip.y - 0.479, 7.691, x + 0.23, tip.y + 0.479, 7.839, new M(0x444849));
    B(x - 0.213, tip.y - 0.445, 7.667, x + 0.212, tip.y + 0.445, 7.694, new M(0xe8e4d6, 1.413));
    emitter(tip.sub(Z.scale(0.17)), 17, 84, 0xffddb6);
    block(x - 0.11, y - 0.11, x + 0.11, y + 0.11);
  }
  for (let i = 0; i < 6; i++) {
    let x = [746, 767, 785, 802, 815, 846][i];
    let side = i % 2 ? 1 : -1,
      dy = side * (bayAt(x) - 1.08);
    let y = siteAxis(x) + dy;
    place(new V(x, y, crown(dy)), X.scale(side), () => {
      car(0, 0, [0x355260, 0xb9b9b6, 0x474b54, 0x682529, 0xe1e2db, 0x394652][i], true);
      scene.obstacles.pop();
    });
    block(x - 2.38, y - 0.988, x + 2.38, y + 0.988);
  }

}

export function streetDetails() {
  macLeod();
  bloorStreet();
  group('Trinity / flagstones, granite plinths and channel drains');
  place(new V(0, 0, landing - base), X, () => arcadeFloor(centre, front, descent, 1.969));
  arcadeFloor(centre, end, 291.67, 1.969);
  for (let y = 273.45; y < 290; y += 3.099) {
    for (let s of [-1, 1]) {
      let x = 715.941 + s * 1.837;
      B(x - 0.199, y - 0.138, 0.161, x + 0.201, y + 0.304, 0.296, duplicate(soft));
      B(x - 0.174, y - 0.106, 0.29, x + 0.174, y + 0.267, 0.368, duplicate(bone));
    }
  }
  group('Galbraith / paving to both thresholds');
  arcadeFloor(527.58, -255.84, -235.317, 1.767);
  // The side skirting previously continued through the dropped curb
  // into Galbraith Road. End on the sidewalk, clear of the road edge
  // at y=-228.392. Preserve the two south entrance landings.
  arcadeFloor(527.58, -235.317, -230.395, 2.24);
  // Two metre curb ramp between the plinths. Share the surveyed skew
  // at the road edge. The flares rise back to the adjacent paving.
  const apron=new M(0xb5aca1,.0214);
  const lip = (x,h) => new V(x,arcadeLip(x),h);
  const back = x => new V(x,arcadeBack,.176);
  quad(back(526.27),back(528.89),lip(528.89,.021),lip(526.27,.021),apron);
  for (const [outer,inner] of [[525.34,526.27],[529.82,528.89]]) {
    // Split the two nonplanar wings explicitly for independent normals.
    const heel=back(outer), toe=lip(inner,.021), shoulder=lip(outer,.166);
    const tri=(a,b,c)=>outer<inner?quad(a,b,c,c,apron):quad(a,c,b,b,apron);
    tri(heel,back(inner),toe);
    tri(heel,toe,shoulder);
    tri(toe,lip(outer,.021),shoulder);
  }
  for (let s of [-1, 1]) {
    let x = 527.58 + 2.19 * s;
    B(x, -235.52, 0.051, x + 3.7 * s, -228.95, 0.178, new M(0x978979));
    B(x, -235.31, 0.177, x + 3.7 * s, -229.6, 0.239, duplicate(soft));
  }
  B(525.33, -256.16, 0.124, 529.84, -255.84, 0.177, new M(0xb1a390));
  B(525.29, -235.44, 0.102, 529.87, -235.27, 0.178, new M(0xb1a390));
}
