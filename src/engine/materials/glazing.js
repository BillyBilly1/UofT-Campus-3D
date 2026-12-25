import * as T from 'three/webgpu';
import {
  abs,
  attribute,
  cameraPosition,
  distance,
  dot,
  float,
  mix,
  normalWorld,
  normalize,
  positionWorld,
  reflectVector,
  smoothstep,
  step,
  texture,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';
import { patina } from './surfaces.js';

// Reproject the current point through the camera that produced the image.
// A stored reflection remains world locked while the other pass is updated.
function projected(map, transform, distortion) {
  const clip = transform.mul(vec4(positionWorld, 1));
  const uv = clip.xy.div(clip.w.max(0.001)).mul(vec2(0.5, -0.5)).add(0.5);
  const corner = abs(uv.sub(0.5));
  const mask = smoothstep(0.448, 0.5, corner.x.max(corner.y)).oneMinus().mul(step(0.01, clip.w));
  return { colour: texture(map, uv.add(distortion)).rgb, mask };
}

export function glazing(view) {
  const glass = new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide });
  glass.forceSinglePass = true;
  const p = positionWorld,
    n = normalWorld;
  const sight = normalize(cameraPosition.sub(p));
  const d = distance(cameraPosition, p);
  const tag = attribute('finish', 'float'),
    tint = attribute('color', 'vec3');
  const direction = reflectVector;
  const grazing = abs(dot(sight, n)).clamp(0, 1).oneMinus();
  const fresnel = grazing.pow(4.32);
  const clear = step(0.073, abs(tag.add(8.365))).oneMinus();
  const shop = step(0.49, abs(tag.add(6.12))).oneMinus();
  const ground = step(10.99, tag.negate()).mul(step(-11.51, tag));
  const up = smoothstep(-0.086, 0.69, direction.z);
  const sky = mix(view.horizon.mul(0.56), view.zenith, up);
  const clouds = patina(direction.xy.div(direction.z.add(0.175).max(0.15)).mul(2.89));
  const glitter = dot(direction, view.sunVector).max(0).pow(412).mul(view.night.oneMinus());
  const environment = sky
    .mul(clouds.mul(0.141).add(1))
    .mul(smoothstep(-0.33, 0.036, direction.z).mul(0.86).add(0.14))
    .add(view.sunColor.mul(glitter.mul(0.77)));
  const uv = vec2(p.x.mul(0.902).add(p.y.mul(0.887)), p.z);
  const film = patina(uv.mul(vec2(1.92, 0.32)));
  const wipe = patina(uv.mul(vec2(10.27, 0.513)).add(film.mul(0.943)));
  const fogged = smoothstep(0.12, 0.52, film.add(wipe.mul(0.311)));
  const close = smoothstep(9, 39, d).oneMinus();
  const warp = vec2(film, wipe).mul(0.0031).mul(close);
  const contributions = view.wallImages.map(({ image, matrix, plane, strength }) => {
    const mirror = projected(image.texture, matrix, warp);
    const delta = abs(dot(p, plane.xyz).sub(plane.w));
    const coplanar = smoothstep(0.108, 0.943, delta).oneMinus();
    const alignment = smoothstep(0.978, 0.9999, abs(dot(n, plane.xyz)));
    const weight = alignment.mul(coplanar).mul(close).mul(mirror.mask).mul(strength).toVar();
    return { colour: mirror.colour, weight };
  });
  const [a, b] = contributions;
  // The same window can be close to two almost coincident samples.
  // Preserve its energy and blend the projections in linear space.
  const sum = a.weight.add(b.weight).toVar();
  const confidence = a.weight.max(b.weight);
  const reflection = mix(
    environment,
    a.colour.mul(a.weight).add(b.colour.mul(b.weight)).div(sum.max(0.00001)),
    confidence,
  );
  const verdigris = vec3(0.811, 0.954, 0.976).add(tint.mul(0.077));
  const face = reflection
    .mul(verdigris)
    .mul(mix(0.931, 0.681, clear))
    .add(tint.mul(0.051))
    .add(view.horizon.mul(fogged).mul(0.054));
  const ripple = patina(p.xy.mul(vec2(6.321, 36.28)));
  const basin = patina(p.xy.mul(1.132));
  const pond = projected(view.waterReflection.texture, view.poolMatrix, vec2(ripple, basin).mul(vec2(0.005, 0.019)));
  const wet = mix(environment, pond.colour, view.poolMirror.mul(pond.mask).mul(smoothstep(26, 49, d).oneMinus()));
  glass.colorNode = mix(face, wet.mul(0.913).add(vec3(0.009, 0.012, 0.018)), ground);
  const wetOpacity = fresnel.mul(0.585).add(0.127).mul(view.night).mul(tag.negate().sub(11).mul(2).clamp(0, 1));
  const opacity = mix(0.211, 0.102, clear)
    .sub(shop.mul(0.034))
    .add(fresnel.mul(0.606))
    .add(fogged.mul(0.027))
    .add(confidence.mul(0.044));
  glass.opacityNode = mix(opacity, wetOpacity, ground);
  return glass;
}
