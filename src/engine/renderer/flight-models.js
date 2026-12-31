// The hand-held models use millimetres. Their roots convert once to the
// world's metre scale. All hardware is local to the first-person sequence.
import * as T from 'three/webgpu';
import { materialColor } from 'three/tsl';

const black = 0x151a21, rubber = 0x282d36, carbon = 0x36414c, alloy = 0x82939f;
const shell = 0xe4e6de, orange = 0xff5819, textile = 0x45505b, jacket = 0x234657;
const mint = 0x56ffc8, red = 0xff2d16;
// Declare the standard colour node explicitly. The r183 material observer
// can otherwise skip unchanged parts of a paused rig, even when resizing
// has replaced the horizon texture sampled by the scene's fog node.
const paints = new Map();
function paint(color) {
  if (color.isMaterial) return color;
  if (!paints.has(color)) {
    const lit = color === mint || color === red;
    paints.set(color, new T.MeshStandardNodeMaterial({
      colorNode: materialColor,
      color, roughness: color === alloy ? 0.29 : 0.72, metalness: color === alloy ? 0.48 : 0.06,
      emissive: color, emissiveIntensity: lit ? 2 : 0.11,
    }));
  }
  return paints.get(color);
}

function attach(parent, item, x, y, z) {
  parent.add(item);
  item.position.set(x, y, z);
  return item;
}
const group = (parent, x, y, z) => attach(parent, new T.Group(), x, y, z);
function part(parent, geometry, color, x, y, z) {
  return attach(parent, new T.Mesh(geometry, paint(color)), x, y, z);
}

// A small radius on moulded edges catches the light even in silhouette.
function box(parent, color, x, y, z, w, h, d, radius = 0) {
  const segments = radius ? 5 : 1;
  const geo = new T.BoxGeometry(w, h, d, segments, segments, segments);
  if (radius) {
    const { position, normal } = geo.attributes;
    const v = new T.Vector3(), c = new T.Vector3();
    const limits = new T.Vector3(w, h, d).multiplyScalar(0.5).addScalar(-radius);
    const lo = limits.clone().negate();
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i);
      for (const a of ['x', 'y', 'z']) {
        const t = Math.abs(v[a]) / (limits[a] + radius);
        v[a] = Math.sign(v[a]) * (limits[a] + radius * Math.max(0, (t - 0.2) / 0.8));
      }
      c.copy(v).clamp(lo, limits);
      v.sub(c).normalize();
      if (v.lengthSq() === 0) v.fromBufferAttribute(normal, i);
      normal.setXYZ(i, v.x, v.y, v.z);
      c.addScaledVector(v, radius);
      position.setXYZ(i, c.x, c.y, c.z);
    }
  }
  return part(parent, geo, color, x, y, z);
}

const ball = new T.SphereGeometry(1, 18, 12);
function oval(parent, color, x, y, z, w, h, d) {
  const mesh = part(parent, ball, color, x, y, z);
  mesh.scale.set(w, h, d);
  return mesh;
}
function disc(parent, color, x, y, z, r, depth, end = r) {
  const mesh = part(parent, new T.CylinderGeometry(end, r, depth, 24), color, x, y, z);
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}
function link(parent, color, start, end, r, endRadius = r) {
  const a = new T.Vector3(...start), b = new T.Vector3(...end);
  const middle = a.clone().lerp(b, 0.5);
  const shape = new T.CylinderGeometry(endRadius, r, a.distanceTo(b), 16);
  const mesh = part(parent, shape, color, ...middle.toArray());
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize());
  return mesh;
}

function sleeve(parent, wrist, elbow) {
  const at = (u) => wrist.map((a, i) => a + (elbow[i] - a) * u);
  link(parent, rubber, wrist, at(0.27), 31, 37);
  link(parent, jacket, at(0.18), elbow, 43, 64);
  // Continue the sleeve behind the eye even during the initial reach.
  link(parent, jacket, at(0.99), at(2.1), 64, 79);
  link(parent, black, at(0.08), at(0.18), 36, 40);
  link(parent, orange, at(0.163), at(0.18), 40, 41);
  for (const k of [0.24, 0.33, 0.52]) {
    link(parent, 0x335466, at(k), at(k + 0.03), 45 + 20 * k, 40 + 20 * k);
  }
}

export function aircraft() {
  const body = new T.Group();
  const rotors = [];
  const blur = new T.MeshBasicNodeMaterial({
    colorNode: materialColor,
    color: 0xff7134, transparent: true, opacity: 0.28, side: T.DoubleSide, depthWrite: false,
  });
  for (const x of [-96, 96]) for (const y of [-84, 84]) {
    const arm = group(body, x / 2, y / 2, 28);
    arm.rotation.z = Math.atan2(y, x);
    box(arm, black, 0, 0, 0, 137, 19, 9, 3);
    box(arm, carbon, 0, 0, 5, 119, 14, 4, 1);
    box(arm, orange, 32, 0, 8, 5, 15, 2);
    for (const k of [-1, 1]) box(arm, rubber, 0, k * 2, 8, 105, 3, 2);
    disc(body, rubber, x, y, 14, 10, 28, 14);
    disc(body, carbon, x, y, 30, 18, 12);
    disc(body, orange, x, y, 40, 15, 8);
    disc(body, black, x, y, 46, 15, 8, 12);
    disc(body, alloy, x, y, 50, 10, 3);
    const hub = group(body, x, y, 54);
    const blades = group(hub, 0, 0, 0);
    for (let i = 0; i < 3; i++) {
      const blade = group(blades, 0, 0, 0);
      blade.rotation.z = i * Math.PI * 2 / 3;
      blade.rotation.x = 0.19 * Math.sign(x * y);
      oval(blade, y < 0 ? orange : carbon, 35, -2, 0, 36, 8.5, 2).rotation.z = -0.095;
      box(blade, y < 0 ? shell : orange, 60, -4, 0, 4, 12, 3, 1);
    }
    const sweep = part(hub, new T.RingGeometry(9, 71, 64), blur, 0, 0, 0);
    disc(hub, alloy, 0, 0, 3, 6, 7, 4);
    rotors.push({ blades, sweep, direction: Math.sign(x * y) });
  }
  box(body, carbon, 0, 1, 26, 64, 172, 12, 4);
  box(body, black, 0, 5, 18, 49, 126, 6, 3);
  for (let i = -2; i <= 2; i++) box(body, carbon, 0, i * 12, 14, 36, 6, 3, 1);
  for (const y of [-45, 52]) box(body, orange, 0, y, 14, 46, 6, 3, 1);
  box(body, black, 0, 1, 45, 56, 149, 31, 6);
  box(body, shell, 0, 5, 62, 61, 152, 10, 4);
  for (const side of [-1, 1]) {
    for (const y of [-63, -24, 24, 63]) disc(body, orange, side * 28, y, 45, 3.6, 30);
    box(body, orange, side * 29, 69, 51, 8, 42, 48, 4);
    box(body, rubber, side * 29, -35, 11, 9, 48, 22, 4);
    box(body, side < 0 ? mint : red, side * 20, -79, 39, 16, 6, 8, 2);
    link(body, rubber, [side * 19, -54, 55], [side * 35, -112, 96], 2.3);
    link(body, black, [side * 30, -94, 83], [side * 38, -121, 103], 4);
    oval(body, orange, side * 38, -121, 103, 4, 4, 4);
  }
  const camera = group(body, 0, 78, 51);
  camera.rotation.x = -Math.PI / 2 + 0.15;
  box(camera, rubber, 0, 0, 0, 44, 42, 35, 7);
  disc(camera, alloy, 0, 0, 18, 18, 6);
  disc(camera, black, 0, 0, 22, 16, 8);
  oval(camera, 0x284355, 0, 0, 26, 12, 12, 4);
  box(body, carbon, 0, -3, 86, 50, 103, 39, 6);
  box(body, orange, 0, -3, 105, 43, 94, 3, 1);
  for (const y of [-33, 29]) {
    box(body, black, 0, y, 86, 54, 14, 46, 5);
    box(body, textile, 0, y, 109, 45, 10, 2);
  }
  for (let i = -1; i <= 1; i++) {
    box(body, shell, 0, i * 9, 107, 24, 4, 1).rotation.z = 0.34;
    box(body, mint, i * 7, -55, 88, 4, 2, 10);
  }
  body.traverse((m) => {
    if (m.isMesh && m.material !== blur) m.castShadow = m.receiveShadow = true;
  });
  return { body, rotors };
}

// The palm rests on the pack. Each finger has a separate hinge so the
// fingertips can clear the straps before the wrist draws back.
export function placingHand() {
  const palm = new T.Group(), fingers = [];
  sleeve(palm, [67, -46, 139], [282, -360, 299]);
  const hand = group(palm, 23, -14, 132);
  hand.rotation.z = -0.43;
  box(hand, rubber, 4, -1, 0, 98, 87, 47, 23);
  box(hand, textile, 2, -2, 17, 73, 72, 20, 10);
  for (let i = -1; i <= 1; i++) box(hand, carbon, 2, i * 13, 27, 44, 6, 3, 1).rotation.z = 0.15;
  for (let i = 0; i < 4; i++) {
    const y = 28 - 19 * i;
    const finger = group(palm, -9, y, 134 - i);
    const length = [27, 32, 30, 25][i];
    oval(finger, rubber, 0, 0, 0, 15, 10, 12);
    box(finger, textile, -11, 0, 0, length, 18, 21, 8);
    link(finger, black, [-20, 0, 0], [-32, 0, -25], 10, 9);
    oval(finger, rubber, -32, 0, -25, 10, 9, 11);
    link(finger, rubber, [-32, 0, -25], [-29, 0, -46], 9, 8);
    oval(finger, black, -29, 0, -46, 8, 8, 8);
    fingers.push(finger);
  }
  const thumb = group(palm, 44, 8, 121);
  link(thumb, rubber, [0, 0, 0], [-2, 26, -14], 17, 13);
  oval(thumb, textile, -2, 26, -14, 13, 14, 14);
  link(thumb, black, [-2, 26, -14], [-6, 35, -34], 13, 11);
  oval(thumb, black, -6, 35, -34, 11, 11, 11);
  return { palm, fingers, thumb };
}

export const displayWidth = 164, displayHeight = displayWidth * 9 / 16;
export function radio(feed, overlay) {
  const pad = new T.Group(), sticks = [];
  // Screen glass lies on z = 0, with the face normal towards the pilot.
  box(pad, black, 0, 0, -27, 303, 118, 39, 19);
  box(pad, shell, 0, 0, -19, 302, 116, 30, 14);
  box(pad, carbon, 0, 0, -6, 180, 107, 10, 5);
  box(pad, black, 0, 0, -3, 174, 101, 5, 2);
  // Renderer targets have the opposite vertical origin to canvas artwork.
  const screen = new T.PlaneGeometry(displayWidth, displayHeight);
  const picture = screen.clone(), uv = picture.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
  part(pad, picture, new T.MeshBasicMaterial({ map: feed, fog: false }), 0, 0, 0);
  const osd = new T.MeshBasicMaterial({ map: overlay, transparent: true, depthWrite: false, fog: false });
  part(pad, screen, osd, 0, 0, 0.4);
  for (const s of [-1, 1]) {
    const side = group(pad, 0, 0, 0);
    side.scale.x = s;
    const antenna = group(side, 72, 51, -29);
    antenna.rotation.z = -0.18;
    disc(antenna, black, 0, 3, 0, 8, 17);
    box(antenna, rubber, 0, 28, 0, 13, 58, 9, 4);
    box(antenna, carbon, 0, 32, 4, 8, 45, 2, 1);
    box(antenna, orange, 0, 49, 5, 9, 3, 1);
    box(side, rubber, 121, 54, -23, 33, 14, 24, 6);
    box(side, carbon, 121, -27, -30, 57, 91, 49, 21).rotation.z = -0.16;
    box(side, shell, 120, -17, -24, 56, 90, 38, 18).rotation.z = -0.14;
    disc(side, alloy, 117, 11, -4, 23, 4);
    disc(side, rubber, 117, 11, -2, 20, 4);
    disc(side, black, 117, 11, 0, 16, 4);
    const stick = group(side, 117, 11, 0);
    disc(stick, alloy, 0, 0, 12, 4, 24);
    disc(stick, orange, 0, 0, 24, 8, 5, 10);
    disc(stick, rubber, 0, 0, 28, 10, 4);
    disc(side, s > 0 ? red : mint, 102, 41, -3, 4, 3);
    disc(side, carbon, 120, 41, -3, 6, 4);
    for (let j = 0; j < 4; j++) box(side, carbon, 101 + j * 5, -32, -4, 2, 13, 2, 1);
    for (const y of [-45, 45]) disc(side, alloy, 86, y, -1, 1.4, 1);
    // The thumbs are parented at the palm and bend with stick deflection.
    sleeve(side, [174, -57, 6], [235, -188, 135]);
    oval(side, rubber, 158, -29, -5, 36, 60, 34).rotation.z = 0.33;
    oval(side, textile, 175, -26, 7, 17, 47, 19).rotation.z = 0.33;
    for (let i = 0; i < 4; i++) {
      const y = 25 - i * 22;
      oval(side, rubber, 150, y, -33, 16, 12, 25);
      oval(side, black, 130, y, -49, 21, 11, 10);
    }
    const thumb = group(side, 161, -21, 13);
    link(thumb, rubber, [0, 0, 0], [-22, 21, 20], 22, 16);
    oval(thumb, textile, -17, 17, 20, 19, 17, 16);
    link(thumb, black, [-22, 21, 20], [-44, 32, 27], 15, 13);
    oval(thumb, rubber, -44, 32, 27, 15, 13, 13);
    const guard = group(thumb, -42, 32, 37);
    guard.rotation.z = -0.36;
    box(guard, textile, 0, 0, 0, 18, 19, 6, 3);
    for (const y of [-5, 0, 5]) box(guard, carbon, 0, y, 3, 12, 2, 1);
    sticks.push({ stick, thumb });
  }
  return { pad, sticks, osd };
}
