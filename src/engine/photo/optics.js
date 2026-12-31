import * as T from 'three/webgpu';
import { Fn, mix, normalize, positionLocal, smoothstep, texture, uniform, vec2 } from 'three/tsl';
import { patina } from '../materials/surfaces.js';

export const rad = Math.PI / 180;
export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export const defaults = {
  x: 642,
  y: -68,
  z: 3,
  yaw: 90,
  pitch: 10,
  roll: 0,
  fov: 42,
  aperture: 9,
  focus: 60,
  hour: 15.5,
  weather: 'clear',
  azimuth: null,
  altitude: null,
  sun: 1,
  ambient: 1,
  ev: 0,
  kelvin: 6500,
  shadow: 8192,
  softness: 1,
  distance: 110,
  reflections: 1,
  water: 1,
  metal: 1,
  bloom: 0.23,
  grade: 'film',
  ao: 1.16,
  samples: 12,
  width: 3840,
  height: 2160,
};
// Full-frame equivalent at a fixed 36 mm horizontal gate.
export const focal = (p) => (18 * p.height) / p.width / Math.tan((p.fov * rad) / 2);
export const field = (p, mm) => (2 * Math.atan((18 * p.height) / p.width / mm)) / rad;

export function solar(hour) {
  const t = (hour * Math.PI) / 12;
  const height = 57 * -Math.cos(t) + 4;
  return {
    azimuth: (hour * 15 + 360) % 360,
    altitude: Math.max(2, height) + 14 * T.MathUtils.smoothstep(-height, 0, 18),
  };
}

// Linear RGB keyframes using the production film's east, day and gold lights.
// [time, direct colour/power, sky, ground, fill, zenith, horizon, clarity, practicals]
const night = [0, 0xb3c8f2, 0.34, 0x8aa7dc, 0x927e99, 0.76, 0x0c1a38, 0x504e68, 0, 1];
const blue = [5.4, 0xb2caff, 0.69, 0xa2c4ff, 0xbb94a2, 1.04, 0x18387c, 0xeb9b87, 0.09, 0.88];
const gold = [6.55, 0xffc482, 4.48, 0xc9deff, 0xc2a593, 1.52, 0x416a9d, 0xffd3aa, 0.41, 0.04];
const keys = [
  night,
  [4.5, ...night.slice(1)],
  blue,
  gold,
  [8.9, 0xffe6bd, 4.65, 0xcddfff, 0xbfb39b, 1.65, 0x26659e, 0xbddbf4, 0.87, 0],
  [12, 0xfff1d7, 4.53, 0xcfe4ff, 0xbbb2a6, 1.7, 0x215b93, 0xb6dcfa, 1, 0],
  [15.5, 0xffedcd, 4.52, 0xcfe4ff, 0xbbb2a6, 1.69, 0x28679f, 0xb9dbf4, 0.92, 0],
  [17, 0xffdda8, 4.56, 0xccdeff, 0xc9ad95, 1.74, 0x386699, 0xffdfbd, 0.65, 0],
  [17.65, ...gold.slice(1)],
  [18.5, 0xff975e, 1.51, 0xb3caff, 0xcf9885, 1.4, 0x314876, 0xff9160, 0.21, 0.56],
  [19, ...blue.slice(1)],
  [20.05, ...night.slice(1)],
  [24, ...night.slice(1)],
];
const weather = {
  clear: [0, 1, 0, 0],
  clouds: [0.41, 0.81, 0.00085, 0],
  overcast: [0.87, 0.25, 0.002, 0],
  rain: [0.94, 0.19, 0.005, 1],
  mist: [0.7, 0.49, 0.009, 0],
  wet: [0.29, 0.87, 0.0015, 1],
};

export function studioSky(view) {
  const coverage = uniform(0);
  const ray = normalize(positionLocal);
  const uv = ray.xy.div(ray.z.max(0.04).add(0.12)).mul(vec2(1.72, 2.88));
  const n = patina(uv)
    .add(patina(uv.mul(3.4)).mul(0.5))
    .add(patina(uv.mul(13)).mul(0.2));
  const deck = smoothstep(0.62, 1.02, n.add(coverage));
  const grey = mix(view.horizon, view.zenith.mul(0.84).add(view.horizon.mul(0.18)), ray.z.max(0).sqrt());
  const sky = view.materials.sky;
  sky.colorNode = mix(sky.colorNode, grey.mul(n.mul(0.18).add(1)), deck.mul(coverage.sqrt()));
  return coverage;
}

export function lighting(v, p) {
  const hour = (p.hour + 24) % 24;
  const i = keys.findIndex((k) => k[0] > hour);
  const a = keys[i - 1],
    b = keys[i],
    t = (hour - a[0]) / (b[0] - a[0]);
  const number = (j) => T.MathUtils.lerp(a[j], b[j], t);
  const colour = (out, j) => out.setHex(a[j]).lerp(new T.Color(b[j]), t);
  const [cover, direct, haze, wet] = weather[p.weather];
  const auto = solar(hour);
  const bearing = (p.azimuth ?? auto.azimuth) * rad,
    h = (p.altitude ?? auto.altitude) * rad;
  v.sunVector.value.set(Math.sin(bearing) * Math.cos(h), Math.cos(bearing) * Math.cos(h), Math.sin(h));
  v.night.value = number(9);
  v.time = v.night.value > 0.5 ? 2 : 0;
  v.noon.value = number(8) * (1 - 0.52 * cover);
  v.rain.value = wet;
  v.coverage.value = cover;
  v.film.haze.value = haze;
  v.sun.intensity = number(2) * direct * p.sun;
  colour(v.sun.color, 1);
  v.sunColor.value.copy(v.sun.color).multiplyScalar(Math.sqrt(direct * p.sun));
  colour(v.fill.color, 3);
  colour(v.fill.groundColor, 4);
  v.fill.intensity = number(5) * p.ambient * (1 + 0.32 * cover);
  colour(v.horizon.value, 7);
  colour(v.zenith.value, 6);
  const grey = new T.Color(0xa6b6c5).multiplyScalar(1 - 0.925 * v.night.value);
  v.zenith.value.lerp(grey, cover * 0.91);
  v.horizon.value.lerp(grey, cover * 0.82);
  v.scene.fog.color.copy(v.horizon.value);
}

// Sample a disc in the directional shadow map. The sampling radius is
// expressed in world units so a change of precision preserves penumbra width.
export function penumbra(width) {
  return Fn(({ depthTexture, shadowCoord }) => {
    const uv = shadowCoord.xy;
    const edge = uv.sub(0.5).abs();
    const sum = texture(depthTexture, uv).compare(shadowCoord.z).toVar();
    for (let k = 0; k < 12; ++k) {
      const a = k * 2.39996323,
        r = Math.sqrt((k + 0.5) / 12);
      const tap = uv.add(vec2(Math.cos(a) * r, Math.sin(a) * r).mul(width));
      sum.addAssign(texture(depthTexture, tap).compare(shadowCoord.z));
    }
    return mix(sum.div(13), 1, smoothstep(0.4, 0.495, edge.x.max(edge.y)));
  });
}

export function pupil(i, count, p) {
  if (count === 1) return [0, 0, 0, 0];
  const a = i * 2.39996323 + 0.57;
  const radius = 0.001 * p.aperture * Math.sqrt((i + 0.5) / count);
  const x = radius * Math.cos(a),
    y = radius * Math.sin(a);
  const scale = p.height / (2 * Math.tan((p.fov * rad) / 2) * p.focus);
  const jitter = ((i * 0.754877666 + 0.5 / count) % 1) - 0.5;
  return [x, y, -x * scale + jitter, y * scale + (i + 0.5) / count - 0.5];
}
