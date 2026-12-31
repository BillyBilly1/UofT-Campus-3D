// Film samples are simultaneous. A live camera instead uses a short history
// of MSAA frames and a subpixel shift on the street camera only. Keep depth
// alongside linear light. No motion vectors exist for traffic and leaves,
// so reject changes in colour as well as disocclusions.
import * as T from 'three/webgpu';
import { abs, dot, float, Fn, mix, screenUV, smoothstep, texture, uniform, vec2, vec3, vec4 } from 'three/tsl';

const offsets = [
  [0.125, -0.375],
  [-0.125, 0.375],
  [0.375, 0.125],
  [-0.375, -0.125],
];

export class History {
  constructor(colour, sight) {
    this.images = [0, 1].map(() => {
      const image = new T.RenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false });
      image.texture.name = 'Temporal resolve';
      return image;
    });
    this.last = new T.Matrix4();
    this.eye = new T.Vector3();
    this.facing = new T.Quaternion();
    this.currentToPrevious = uniform(new T.Matrix4());
    // Reproject between the two sampled grids, but present at the fixed
    // pixel centres. Projection subtracts (p[8], p[9]) from NDC and screen
    // UVs run downwards, so the display lookup has opposite X/Y signs.
    this.displayOffset = uniform(new T.Vector2());
    this.weight = uniform(0);
    this.previous = texture(this.images[0].texture);
    this.result = texture(this.images[1].texture, screenUV.add(this.displayOffset));
    const m = new T.MeshBasicNodeMaterial({ depthTest: false, depthWrite: false });
    m.fragmentNode = Fn(() => {
      const ray = vec3(sight.xy, -1);
      const clip = this.currentToPrevious.mul(vec4(ray.mul(sight.z), 1)).toVar();
      const uv = clip.xy.div(clip.w.max(0.001)).mul(vec2(0.5, -0.5)).add(0.5).toVar();
      const edge = abs(uv.sub(0.5));
      const history = this.previous.sample(uv).toVar();
      const valid = abs(history.a.sub(clip.w))
        .lessThan(sight.z.mul(0.011).add(0.028))
        .and(edge.x.max(edge.y).lessThan(0.499))
        .and(clip.w.greaterThan(0));
      const error = abs(history.rgb.sub(colour)).toVar();
      const limit = dot(colour, vec3(0.2126, 0.7152, 0.0722))
        .mul(0.42)
        .add(0.036);
      const trust = smoothstep(limit.mul(0.37), limit.mul(1.6), error.x.max(error.y).max(error.z)).oneMinus();
      const weight = valid.select(this.weight.mul(trust), float(0));
      const sample = history.rgb.clamp(colour.sub(limit), colour.add(limit));
      return vec4(mix(colour, sample, weight), sight.z);
    })();
    this.quad = new T.QuadMesh(m);
  }
  shift(cam, view) {
    // View.draw starts with a fresh centred projection. At rest let MSAA
    // and history converge without cycling the coverage of thin edges.
    if (this.eye.equals(cam.position) && this.facing.equals(cam.quaternion)) return;
    const p = cam.projectionMatrix;
    const [x, y] = offsets[view.frame % offsets.length];
    p.elements[8] = (2 * x) / view.canvas.width;
    p.elements[9] = (2 * y) / view.canvas.height;
    cam.projectionMatrixInverse.copy(p).invert();
  }
  draw(view, cam) {
    const { renderer, canvas, frame } = view;
    const [a, b] = this.images;
    const p = cam.projectionMatrix.elements;
    const keep =
      frame > 0 &&
      a.width === canvas.width &&
      a.height === canvas.height &&
      cam.position.distanceToSquared(this.eye) < 1.44 &&
      Math.abs(this.facing.dot(cam.quaternion)) > 0.999;
    this.weight.value = keep ? (view.rain.value ? 0.22 : 0.56) : 0;
    this.displayOffset.value.set(-p[8] * 0.5, p[9] * 0.5);
    this.currentToPrevious.value.multiplyMatrices(this.last, cam.matrixWorld);
    this.last.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    this.eye.copy(cam.position);
    this.facing.copy(cam.quaternion);
    for (const target of this.images) target.setSize(canvas.width, canvas.height);
    this.previous.value = a.texture;
    this.result.value = b.texture;
    renderer.setRenderTarget(b);
    try {
      this.quad.render(renderer);
    } finally {
      renderer.setRenderTarget(null);
    }
    this.images.reverse();
  }
  dispose() {
    this.quad.material.dispose();
    for (const target of this.images) target.dispose();
  }
}
