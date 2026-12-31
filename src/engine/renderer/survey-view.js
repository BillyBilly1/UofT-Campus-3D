import * as T from 'three/webgpu';

// The survey camera stores the pose of the last real render, never
// the last sampled pose. Repeated small rotations cannot accumulate.
export class SurveyView {
  constructor(camera) {
    this.camera = camera;
    this.matrix = new T.Matrix4();
    this.rotation = new T.Quaternion();
    this.corner = new T.Vector4();
  }
  reuse(cam, range) {
    const c = this.camera;
    if (this.zoom !== cam.zoom || c.aspect !== cam.aspect || c.fov !== cam.fov) return false;
    if (this.guard === 1) return c.position.equals(cam.position) && c.quaternion.equals(cam.quaternion);
    // Nearest survey surface is at 0.73 * range. Bound translation
    // (including motion toward the screen edge) to < 1 output pixel.
    const limit = (0.73 * range * 0.56) / this.focal;
    if (c.position.distanceToSquared(cam.position) > limit * limit) return false;
    const q = this.rotation.copy(c.quaternion).invert().multiply(cam.quaternion);
    const m = this.matrix.makeRotationFromQuaternion(q);
    m.premultiply(c.projectionMatrix).multiply(cam.projectionMatrixInverse);
    // A homography maps straight edges to straight edges. Reject the
    // entire cache if even a single corner would sample outside the rim.
    for (let x = -1; x <= 1; x += 2) {
      for (let y = -1; y <= 1; y += 2) {
        const v = this.corner.set(x, y, 0.5, 1).applyMatrix4(m);
        if (Math.max(Math.abs(v.x), Math.abs(v.y)) >= 0.997 * v.w) return false;
      }
    }
    return true;
  }
  reset(cam, height, guard) {
    this.guard = guard;
    this.zoom = cam.zoom;
    this.focal = 0.5 * height * cam.projectionMatrix.elements[5];
    this.matrix.makeScale(1 / this.guard, 1 / this.guard, 1);
    // On a fresh survey match the inverse projection used by reuse().
    // The overscanned camera is centred, the street sample is off-axis.
    if (guard !== 1) {
      const p = cam.projectionMatrix.elements;
      this.matrix.setPosition(p[8] / guard, p[9] / guard, 0);
    }
  }
}
