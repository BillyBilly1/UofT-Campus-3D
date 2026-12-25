import * as T from 'three/webgpu';
import {
  Fn,
  If,
  cos,
  attribute,
  dot,
  float,
  normalLocal,
  normalViewGeometry,
  normalWorld,
  positionLocal,
  sin,
  smoothstep,
  uniform,
  vec2,
  vec3,
} from 'three/tsl';

// A single real mesh in all passes. The viewer uniform is the player's
// position, including during mirror and sunlight shadow renders.
export function undergrowth(view) {
  const viewer = uniform(new T.Vector3());
  const mat = new T.MeshStandardNodeMaterial({ side: T.DoubleSide });
  mat.shadowSide = T.DoubleSide;
  const root = attribute('grassRoot', 'vec4'),
    data = attribute('grassShape', 'vec4');
  const paint = attribute('grassPigment', 'vec3');
  const slope = attribute('grassSlope', 'vec2');
  const rotate = (q) => vec2(q.x.mul(data.x).sub(q.y.mul(data.y)), q.x.mul(data.y).add(q.y.mul(data.x)));
  mat.positionNode = Fn(() => {
    const delta = root.xy.sub(viewer.xy),
      reach = root.w.mul(viewer.z);
    const fade = smoothstep(0.358, 1, dot(delta, delta).div(reach.mul(reach))).oneMinus();
    const xy = rotate(positionLocal.xy);
    const level = positionLocal.z.mul(data.z).add(dot(slope, xy));
    const gust = sin(dot(root.xy, vec2(0.967, 0.392)).add(view.breeze))
      .mul(0.52)
      .add(sin(dot(root.xy, vec2(3.129, 1.448)).add(view.breeze.mul(2.06))).mul(0.25));
    const bend = gust.mul(level.max(0).pow(2)).mul(2.26);
    normalLocal.assign(vec3(rotate(normalLocal.xy).sub(slope), normalLocal.z));
    return root.xyz.add(vec3(xy.add(vec2(bend, bend.mul(0.48))), level).mul(fade));
  })();
  const tint = paint.mul(data.w);
  mat.colorNode = tint;
  // Thin leaves transmit direct light. Give both sides the same upward
  // canopy normal so orbiting the viewer can't invert the light response.
  mat.normalNode = normalViewGeometry;
  mat.roughnessNode = float(0.829);
  const sheen = dot(view.sunVector, normalWorld).abs().mul(0.105).add(0.13).mul(view.night.oneMinus());
  mat.emissiveNode = tint.mul(vec3(0.85, 1, 0.63)).mul(sheen);
  return { material: mat, viewer };
}

// Add the medium-scale layer that remains visible as individual leaves
// resolve to less than a pixel. Brown patches overlap thinner growth where
// the same moisture field is low. Excludes mulch and artificial surfacing.
export function grassColour(uv, tint, grass, base, footprint, patina) {
  return Fn(() => {
    const out = base.toVar();
    // Varsity green #416137 after the same packed conversion as packet.js.
    const artificial = tint.mul(255).sub(vec3(13, 30, 10));
    If(
      grass
        .greaterThan(0.5)
        .and(dot(artificial, artificial).greaterThan(0.25))
        .and(tint.g.greaterThan(tint.r.mul(1.08)))
        .and(tint.g.greaterThan(tint.b.mul(2.26))),
      () => {
        const moisture = sin(dot(uv, vec2(1.213, 0.476)))
          .add(sin(dot(uv, vec2(-0.463, 2.914))).mul(0.609))
          .add(cos(dot(uv, vec2(5.655, 3.158))).mul(0.371));
        const soil = patina(uv.mul(0.72).add(moisture.mul(0.16)));
        const roots = patina(uv.mul(3.89).add(soil.mul(1.72)));
        const clippings = patina(uv.mul(13.72).add(roots.mul(0.86)));
        const coarse = smoothstep(0.31, 1.57, footprint).oneMinus();
        const fine = smoothstep(0.07, 0.38, footprint).oneMinus();
        const worn = smoothstep(0.52, 1.171, moisture.mul(-0.433).add(soil.mul(0.82)).add(roots.mul(0.49)));
        const shade = roots.mul(coarse).mul(0.329).add(clippings.mul(fine).mul(0.397));
        const tone = vec3(0.049, -0.19, -0.174)
          .mul(soil)
          .add(vec3(0.56, -0.14, -0.032).mul(worn));
        out.assign(out.mul(tone.add(shade).add(1)));
      },
    );
    return out;
  })();
}
