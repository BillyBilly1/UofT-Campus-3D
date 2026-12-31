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
  positionLocal,
  sin,
  reflectVector,
  smoothstep,
  step,
  texture,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';
import { patina } from './surfaces.js';
import { vision, spandrel, rubyFilm, marineFilm } from './solar-control.js';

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
  // Each Sankofa jet stores its own nozzle elevation in the finish.
  // Scale from that base to keep the changing arcs anchored to the drain.
  const jet = step(8.61, tag.negate()).mul(step(-8.91, tag));
  const height = positionLocal.z.sub(tag.negate().sub(8.62).mul(10)).clamp(0, 2.42);
  const surge = sin(positionLocal.x.mul(0.597).add(positionLocal.y.mul(0.419)).sub(view.elapsed.mul(2.11)))
    .mul(0.44)
    .add(0.49);
  const shift = jet.mul(height).mul(surge);
  glass.positionNode = positionLocal.sub(vec3(shift.mul(0.085), shift.mul(-0.027), shift));
  const direction = reflectVector;
  const grazing = abs(dot(sight, n)).clamp(0, 1).oneMinus();
  const fresnel = grazing.pow(5);
  const clear = step(0.073, abs(tag.add(8.365))).oneMinus();
  const shop = step(0.49, abs(tag.add(6.12))).oneMinus();
  // Solar-control glass on the library entrance. Keep the moving leaves
  // transparent from both sides and preserve reflections when doors swing.
  const smoked = step(0.013, abs(tag.add(7.47))).oneMinus();
  // The tower has a neutral reflective outer skin over two different
  // cavities. Pigmentation and daytime reflectance differ between panes.
  // Reuse the same projected reflection and Fresnel term as other glass.
  const lowE = step(0.009, abs(tag.sub(vision))).oneMinus();
  const frit = step(0.009, abs(tag.sub(spandrel))).oneMinus();
  const coated = lowE.add(frit);
  const marine = step(0.005, abs(tag.sub(marineFilm))).oneMinus();
  const ruby = step(0.009, abs(tag.sub(rubyFilm))).oneMinus();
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
    .mul(mix(vec3(1), vec3(0.812, 0.861, 0.918).add(tint.mul(0.473)), coated))
    .mul(mix(0.931, 0.681, clear).mul(mix(1, 0.834, view.noon)))
    .add(tint.mul(mix(0.051, 0.022, view.noon)))
    .add(view.horizon.mul(fogged).mul(mix(0.054, 0.027, view.noon)));
  const standing = step(11.485, tag.negate()).mul(ground);
  const drift = view.breeze.mul(standing.add(view.rain.mul(0.38)));
  const ripple = patina(p.xy.mul(vec2(6.321, 36.28)).add(vec2(drift.mul(0.73), drift.mul(1.31)))).mul(
    smoothstep(12, 45, d).oneMinus(),
  );
  const basin = patina(p.xy.mul(1.132));
  const pond = projected(view.waterReflection.texture, view.poolMatrix, vec2(ripple, basin).mul(vec2(0.005, 0.019)));
  const wet = mix(environment, pond.colour, view.poolMirror.mul(pond.mask).mul(smoothstep(26, 49, d).oneMinus()));
  // The Grenville laminate filters both live reflections and sky. The
  // conference room and the open terrace behind it remain transparent.
  const filtered = face.mul(vec3(0.72, 0.018, 0.146)).add(tint.mul(0.41));
  glass.colorNode = mix(
    mix(face, filtered, ruby).mul(mix(vec3(1), vec3(0.217, 0.289, 0.268), smoked)),
    wet
      .mul(0.94)
      .add(vec3(0.009, 0.012, 0.018))
      .add(view.sunColor.mul(glitter).mul(standing.mul(0.49).add(0.13))),
    ground,
  );
  // The thin film is rain-only. Deep spots also retain water after sundown.
  const sheen = smoothstep(0.16, 0.38, basin.add(ripple.mul(0.13)).add(0.26));
  const waterFilm = view.rain.mul(sheen.mul(0.59).add(0.41));
  const apron = step(abs(tag.add(11.28)), 0.001);
  // Permanent water (Lake Devo) uses the same planar camera as puddles.
  // Its Fresnel term stays active in dry daylight.
  const damp = view.night.mul(apron.oneMinus()).max(waterFilm).max(standing);
  const wetOpacity = fresnel
    .mul(0.704)
    .add(0.166)
    .add(standing.mul(0.072))
    .mul(damp)
    .mul(tag.negate().sub(11).mul(2.43).clamp(0, 1));
  const opacity = mix(0.211, 0.102, clear)
    .sub(shop.mul(0.034))
    .add(smoked.mul(0.204))
    .add(marine.mul(mix(0.496, 0.214, view.night)).mul(fresnel.oneMinus()))
    .add(ruby.mul(0.362).mul(fresnel.oneMinus()))
    .add(lowE.mul(0.146).add(frit.mul(0.297)).mul(fresnel.oneMinus()).mul(view.night.oneMinus()))
    .add(fresnel.mul(0.606))
    .add(fogged.mul(mix(0.027, 0.014, view.noon)))
    .add(confidence.mul(0.044));
  // Porous woven site screens use the same transparency pass as panes,
  // but transmit the view through the weave without a mirrored image.
  const textile = step(0.009, abs(tag.add(7.89))).oneMinus();
  const laminate = face.mul(vec3(0.278, 0.654, 0.548))
    .add(tint.mul(mix(0.327, 0.074, view.night)));
  glass.colorNode = mix(glass.colorNode, laminate, marine);
  glass.colorNode = mix(glass.colorNode, tint.mul(mix(0.126, 0.876, view.night.oneMinus())), textile);
  glass.colorNode = mix(glass.colorNode, vec3(0.474, 0.689, 0.83).add(ripple.mul(0.28)), jet);
  glass.opacityNode = mix(mix(mix(opacity, 0.827, textile), wetOpacity, ground), float(0.34).add(ripple.mul(0.22)), jet);
  return glass;
}
