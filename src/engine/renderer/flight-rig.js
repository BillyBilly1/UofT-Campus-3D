import * as T from 'three/webgpu';
import { aircraft, placingHand, radio, displayWidth, displayHeight } from './flight-models.js';
import { liftoff, handoff } from '../../simulation/flight.js';

const { smoothstep, lerp, degToRad, radToDeg } = T.MathUtils;
export const flightZoom = 0.82;

function instruments() {
  const sheet = document.createElement('canvas');
  sheet.width = 768;
  sheet.height = 432;
  const ctx = sheet.getContext('2d');
  ctx.shadowColor = '#02121a';
  ctx.shadowBlur = 5;
  ctx.fillStyle = '#51ffbf';
  ctx.fillRect(24, 24, 12, 12);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('FPV', 46, 38);
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('∞', 652, 40);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.strokeRect(689, 19, 43, 21);
  ctx.fillRect(733, 24, 5, 11);
  ctx.fillStyle = '#51ffbf';
  ctx.fillRect(694, 24, 33, 11);
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(384 + s * 9, 215, s * 25, 3);
    ctx.fillRect(384 + s * 9, 209, s * 3, 9);
  }
  return new T.CanvasTexture(sheet);
}

// This rig is built once, attached only while launching, and reused across
// districts. The pilot and the quad share the live scene, light and shadows.
export class FlightRig {
  constructor() {
    this.feed = new T.RenderTarget(960, 540, { type: T.HalfFloatType });
    this.camera = new T.PerspectiveCamera();
    this.camera.up.set(0, 0, 1);
    this.camera.layers.enable(1);
    this.root = new T.Group();
    this.head = new T.Group();
    Object.assign(this, aircraft(), placingHand(), radio(this.feed.texture, instruments()));
    this.root.add(this.body, this.palm, this.head);
    this.head.add(this.pad);
    for (const model of [this.body, this.palm, this.pad]) model.scale.setScalar(0.001);
    this.pose = new Float64Array(5);
  }

  remove() {
    this.root.removeFromParent();
  }

  // The transmitter shows a second camera at the nose. Exclude the entire
  // rig from that pass so the monitor never samples its own target.
  transmit(view, district, flight, push) {
    const { renderer, scene, sky, cam, city } = view;
    const camera = this.camera;
    camera.position.copy(flight.position);
    camera.rotation.set(Math.PI / 2 + degToRad(flight.pitch), 0, this.root.rotation.z, 'ZXY');
    camera.translateZ(-0.096 * (1 - push));
    camera.fov = cam.fov;
    camera.aspect = displayWidth / displayHeight;
    camera.near = cam.near;
    camera.far = cam.far;
    camera.coordinateSystem = cam.coordinateSystem;
    camera.zoom = flightZoom * Math.min(1, camera.aspect / cam.aspect);
    camera.updateProjectionMatrix();
    this.osd.opacity = 1 - smoothstep(push, 0.65, 0.94);
    this.root.visible = false;
    const previous = renderer.getRenderTarget();
    try {
      sky.position.copy(camera.position);
      city.draw(view, district, camera, this.feed);
      // The pilot zooms into the radio while the feed stays wide. Reusing
      // the pilot's visibility masks cuts off buildings during the handoff.
      view.visibility.select(district, camera, false, view.range);
      renderer.setRenderTarget(this.feed);
      renderer.render(scene, camera);
    } finally {
      renderer.setRenderTarget(previous);
      this.root.visible = true;
      sky.position.copy(cam.position);
    }
  }

  stage(view, district, flight, player) {
    if (!this.root.parent) view.scene.add(this.root);
    const t = flight.elapsed;
    const { pad, yaw, ground, distance } = flight.site;
    const { root, body, palm, head } = this;
    const ease = (a, b) => smoothstep(t, a, b);
    const enter = ease(0, 0.55), reach = ease(0.12, 1.48), withdraw = ease(1.71, 2.32);
    const settle = ease(0, 0.62), stand = ease(1.9, 2.96);
    const liftRadio = ease(2.25, 3.07), rise = ease(liftoff, 4.85);
    const center = ease(4.72, 5.61), push = ease(5.16, handoff);
    const a = degToRad(yaw);
    root.rotation.z = a - Math.PI / 2;
    root.position.set(player[0], player[1], pad.z);

    // Keep the pack and the hand together up to contact, then uncurl and
    // lift the wrist before pulling it towards the right shoulder.
    const height = lerp(Math.max(0.32, player[2] - pad.z - 0.55), 0, reach);
    body.position.set(0.13 * (1 - reach) + 0.36 * (1 - enter), lerp(0.38, distance, reach),
      height + flight.position.z - pad.z - 0.062);
    body.rotation.set(-0.14 * (1 - reach), 0.11 * (1 - reach), -0.18 * (1 - reach));
    palm.visible = t < 2.32;
    palm.position.copy(body.position);
    palm.rotation.copy(body.rotation);
    const open = ease(1.43, 1.79);
    for (const finger of this.fingers) finger.rotation.y = open * 0.85;
    this.thumb.rotation.y = -open * 0.8;
    palm.position.x += 0.49 * withdraw;
    palm.position.y -= 0.7 * withdraw;
    palm.position.z += ease(1.54, 1.94) * 0.095 + withdraw * 0.12;
    palm.rotation.z -= withdraw * 0.5;
    const power = ease(2.97, 3.42);
    for (const { blades, direction, sweep } of this.rotors) {
      blades.rotation.z = direction * (0.27 + power * (t - 2.97) * 94);
      blades.visible = power < 0.88;
      sweep.visible = power > 0.43;
    }
    const throttle = ease(2.92, 3.35) - ease(4.42, 4.96);
    this.sticks[0].stick.rotation.x = -0.47 * throttle;
    this.sticks[0].thumb.rotation.z = -0.24 * throttle;
    this.sticks[1].stick.rotation.y = 0.11 * Math.sin(Math.PI * rise);

    // A crouch, followed by a tracking shot. Keep the aircraft above the
    // radio as the pilot rises, then square up and push into the glass.
    const crouch = ease(0.17, 1.52) * (1 - stand);
    const lean = (distance - 0.49) * crouch;
    const eye = lerp(lerp(player[2], ground + 1.63, stand), pad.z + 0.685, crouch);
    const bearing = Math.atan2(body.position.z + 0.073 + pad.z - eye, body.position.y - lean);
    const pitch = lerp(degToRad(player[4]), bearing - degToRad(12 * liftRadio + 8 * center), settle);
    this.pose.set([player[0] + Math.cos(a) * lean, player[1] + Math.sin(a) * lean, eye,
      lerp(player[3], yaw, settle), radToDeg(pitch)]);
    head.position.set(0, lean, eye - pad.z);
    head.rotation.x = Math.PI / 2 + pitch;
    head.visible = t > 2.25;
    const aspect = view.cam.aspect;
    const d = lerp(0.29, 0.114, push);
    const fit = Math.min(1, aspect / 1.12);
    this.pad.position.set(0, -d * (0.36 + 0.94 * (1 - liftRadio)) * (1 - center), -d);
    this.pad.scale.setScalar(fit * 0.001);
    this.pad.rotation.set(-0.22 * (1 - center), 0, (0.021 + 0.12 * (1 - liftRadio)) * (1 - center));
    const halfHeight = d * Math.tan(degToRad(view.cam.fov / 2));
    const fill = 2 * halfHeight * 1000 * Math.max(aspect / displayWidth, 1 / displayHeight) / fit;
    this.zoom = lerp(1, fill * 1.004, push);
    if (head.visible) this.transmit(view, district, flight, push);
    return this.pose;
  }
}
