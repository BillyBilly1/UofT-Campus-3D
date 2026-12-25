import * as T from 'three/webgpu';
import {
  Fn,
  abs,
  attribute,
  dot,
  float,
  floor,
  fract,
  length,
  positionGeometry,
  mix,
  normalWorld,
  normalLocal,
  positionWorld,
  positionLocal,
  sin,
  smoothstep,
  uniform,
  varying,
  vec2,
  vec3,
} from 'three/tsl';
import { isFinish, patina } from './surfaces.js';

export const canopyBands = { crownStart: 18.75, crownEnd: 22.5, sprayStart: 84, sprayEnd: 91 };

// Use the player's eye even in the shadow pass and the two mirrors.
// Choose complementary parts of the crown in the unbent local space of
// the tree. Wind, panning and camera resolution cannot move the pattern.
function canopyMask(view, offset, far) {
  const { crownStart, crownEnd, sprayStart, sprayEnd } = canopyBands;
  const eye = uniform(view.cam.position);
  const radius = length(vec3(offset.xy.sub(eye.xy), offset.z));
  const spray = smoothstep(sprayStart, sprayEnd, radius);
  const cell = fract(floor(positionGeometry.mul(8.3)).mul(vec3(0.1031, 0.1099, 0.0927)));
  const p = cell.add(dot(cell, cell.yzx.add(33.33)));
  const spot = fract(p.x.add(p.y).mul(p.z));
  if (far) return spot.lessThan(varying(spray));
  // -1 is a nearby crown, 0 a landmark skipping the medium mesh,
  // and +1 the medium crown between both distance bands.
  const tier = attribute('siteTier', 'float');
  const near = smoothstep(crownStart, crownEnd, radius);
  const band = varying(vec2(tier.lessThan(0).select(near, spray), tier.greaterThan(0).select(near, 1)));
  return spot.greaterThanEqual(band.x).and(spot.lessThan(band.y));
}

// Tree prototypes have no paint override. The three siteTint scalars
// carry crown flexibility, gust phase and an individual colour variation.
export function canopy(view, offset, basis, rotate, far) {
  const mat = new T.MeshStandardNodeMaterial({ side: T.DoubleSide });
  mat.shadowSide = T.DoubleSide;
  const marker = attribute('siteTint', 'vec3');
  const finish = attribute('finish', 'float');
  const leaf = isFinish(finish, -0.76).add(isFinish(finish, -0.77)).add(isFinish(finish, -0.79));
  mat.positionNode = Fn(() => {
    const local = vec3(rotate(positionLocal).mul(basis.z), positionLocal.z.mul(offset.w));
    const xy = local.xy.add(offset.xy);
    const phase = view.breeze.add(marker.y);
    const pressure = sin(phase.add(dot(xy, vec2(0.128, 0.081))));
    const rustle = sin(
      phase
        .mul(2.372)
        .add(local.z.mul(0.67))
        .add(dot(xy, vec2(1.93, 0.694))),
    );
    const deflect = local.z
      .clamp(0, 18)
      .mul(0.0038)
      .mul(smoothstep(0.34, 3.25, local.z));
    const wind = pressure.add(rustle.mul(0.232)).mul(deflect).mul(marker.x);
    normalLocal.assign(vec3(rotate(normalLocal).div(basis.z), normalLocal.z.div(offset.w)));
    return local.add(offset.xyz).add(vec3(wind, wind.mul(0.472), wind.mul(-0.104)));
  })();
  const p = positionWorld;
  const paint = attribute('color', 'vec3');
  const s = vec2(p.x.mul(0.81).sub(p.y.mul(0.62)).add(p.z.mul(0.24)), p.z.add(p.y.mul(0.31)));
  const swirls = patina(s.mul(vec2(4.1, 0.87)));
  const grooves = patina(s.mul(vec2(34.3, 3.88)).add(swirls.mul(2.1)));
  const dust = patina(s.mul(112).add(grooves.mul(1.3)));
  const branch = grooves.mul(0.41).add(dust.mul(0.246)).add(swirls.mul(0.339));
  const cloud = vec2(p.x.add(p.y.mul(0.74)), p.z.sub(p.y.mul(0.41)));
  const texture = patina(cloud.mul(far ? 5.21 : 2.41)).add(patina(cloud.mul(far ? 11.4 : 42.5)).mul(0.461));
  mat.maskNode = canopyMask(view, offset, far);
  if (far) {
    // Cut small gaps in each distant spray, with the same silhouette
    // in the direct-light shadow map and both reflection passes.
    const edge = patina(vec2(p.x.mul(0.713).sub(p.y), p.z.add(p.x.mul(0.311))).mul(4.937));
    mat.maskNode = mat.maskNode.and(leaf.lessThan(0.35).or(texture.add(edge.mul(0.68)).greaterThan(-0.147)));
  }
  const variegation = texture.mul(far ? 0.442 : 0.232);
  const pigment = mix(branch, variegation, leaf).add(1).add(marker.z);
  mat.colorNode = paint.mul(pigment);
  mat.roughnessNode = float(0.86).sub(leaf.mul(0.214)).add(swirls.mul(0.101));
  const facing = abs(dot(view.sunVector, normalWorld));
  const scattered = vec3(0.851, 1, 0.762)
    .mul(0.091)
    .add(view.sunColor.mul(facing.mul(0.134)));
  mat.emissiveNode = paint.mul(scattered).mul(leaf).mul(view.night.oneMinus());
  return mat;
}
