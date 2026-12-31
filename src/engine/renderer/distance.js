// Medium-distance architecture and woodlots share the distant city's
// camera. Avoid coincident, differently quantized near and far triangles
// in a single depth buffer. The near scene fades into this pass in fog.
import * as T from 'three/webgpu';
import {
  abs,
  attribute,
  cameraPosition,
  dot,
  float,
  mix,
  max,
  normalWorld,
  positionGeometry,
  uniformArray,
  varying,
  vec4,
  positionWorld,
  smoothstep,
  step,
  vec2,
  vec3,
} from 'three/tsl';
import { patina } from '../materials/surfaces.js';

import { outlineData, linear } from './horizon-data.js';
export function silhouette(buffer) {
  const { xyz, colour, normals } = buffer.xyz ? buffer : outlineData(buffer);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(xyz, 3));
  geo.setAttribute('tone', new T.BufferAttribute(colour, 4, true));
  geo.setAttribute('normal', new T.BufferAttribute(normals, 4, true));
  if (buffer.blocks) geo.boundingSphere = new T.Sphere(new T.Vector3(), 10000);
  else geo.computeBoundingSphere();
  return geo;
}
// The stream is cylindrical, but the near camera also has a finite
// projection depth. At a steep pitch an upper storey can cross its far
// plane while still inside the street radius. Blend before either limit.
export function handoffDistance(range) {
  const ray = positionWorld.sub(cameraPosition);
  return max(ray.xy.length(), ray.length().mul(range).div(range.add(21)));
}
function depth(view, range) {
  const d = handoffDistance(range);
  const margin = d.div(range);
  const near = smoothstep(0.737, 0.867, margin);
  const haze = view.horizon.mul(mix(0.875, 0.315, view.night));
  const send = near.mul(mix(0.941, 1, view.noon).div(d.mul(mix(0.00198, 0.00053, view.noon)).add(1)));
  return { d, margin, near, haze, send };
}
// Decode the fourth UNORM16 lane *before* interpolation. The shadow
// caster and CPU airspace continue to use precisely the same XYZ data.
// TSL's positionGeometry caches its vec3 view by name. A distinct node
// cache key permits the vec4 view of the very same vertex input.
function vertexTint() {
  const rgba = attribute('position', 'vec4');
  rgba.getHash = () => 'cityPositionWithTint';
  const word = rgba.w.mul(65535).add(.5).floor();
  const palette = uniformArray(Array.from(linear, v => v / 255), 'float');
  const channel = divisor => palette.element(word.div(divisor).floor().mod(32).toUint());
  return varying(vec4(channel(1024), channel(32), channel(1), step(32768,word)));
}
export function silhouetteMaterial(view, range, packed = false) {
  const m = new T.MeshBasicNodeMaterial({ side: T.DoubleSide, fog: false });
  const { margin, haze, send } = depth(view, range);
  m.maskNode = margin.greaterThan(0.737);
  const p = positionWorld,
    n = normalWorld;
  const tone = packed ? vertexTint() : attribute('tone', 'vec4');
  const daylight = dot(n, view.sunVector).max(0);
  const sun = view.sunColor.mul(daylight.mul(0.351)).add(view.horizon.mul(0.174)).add(0.461);
  const body = tone.rgb.mul(sun).mul(mix(1, 0.089, view.night));
  const side = step(0.707, abs(n.x));
  const uv = vec2(mix(p.x, p.y, side), p.z).div(vec2(3.25, 3.814));
  // The packed glass bit belongs to a real opening. A synthetic grid
  // here also painted windows on stone piers and mechanical screens.
  const wall = smoothstep(0.158, 0.344, abs(n.z)).oneMinus();
  const field = wall.mul(smoothstep(0.4, 1.2, p.z));
  const panes = tone.w;
  const office = patina(uv.floor().add(n.xy.mul(1.7).floor()));
  const glass = view.horizon.mul(vec3(0.147, 0.168, 0.193)).mul(office.mul(0.47).add(0.91));
  const lit = smoothstep(0.211, 0.39, office).mul(view.night).mul(field).mul(panes);
  const local = mix(body, glass, panes).add(vec3(0.426, 0.308, 0.138).mul(lit));
  m.colorNode = mix(haze, local, send);
  return m;
}

// Reuse the outer branches of the final instanced tree model. Work from
// the local coordinates of the leaf sprays, preserving species, size,
// colour, angle and lean. Five volumes suffice at ~150–500 metres.
function crownClusters(parts) {
  const points = [];
  for (const { geo } of parts) {
    const a = geo.attributes,
      p = a.position.array,
      c = a.color.array,
      f = a.finish.array;
    for (let j = 0; j < f.length; j++) {
      if (f[j] > -0.75 || f[j] < -0.8) continue;
      points.push([p[3 * j], p[3 * j + 1], p[3 * j + 2], c[4 * j], c[4 * j + 1], c[4 * j + 2]]);
    }
  }
  const result = [];
  if (!points.length) return result;
  function branch(set, count) {
    const lower = [Infinity, Infinity, Infinity],
      upper = [-Infinity, -Infinity, -Infinity],
      t = [0, 0, 0, 0, 0, 0];
    for (const a of set) {
      for (let k = 0; k < 3; k++) {
        lower[k] = Math.min(a[k], lower[k]);
        upper[k] = Math.max(a[k], upper[k]);
      }
      for (let k = 0; k < 6; k++) t[k] += a[k];
    }
    const spans = upper.map((x, i) => x - lower[i]);
    if (count > 1 && set.length >= 8) {
      const axis = spans.indexOf(Math.max(...spans));
      set.sort((a, b) => a[axis] - b[axis]);
      const k = Math.floor(count / 2),
        end = Math.floor((set.length * k) / count);
      branch(set.slice(0, end), k);
      branch(set.slice(end), count - k);
      return;
    }
    const mean = t.map((x) => x / set.length);
    const spread = [0, 0, 0];
    for (const a of set) for (let k = 0; k < 3; k++) spread[k] += (a[k] - mean[k]) ** 2;
    const radii = spread.map((x, k) => Math.max(0.153, Math.min(spans[k] * 0.625, 2.19 * Math.sqrt(x / set.length))));
    result.push({ mean, radii });
  }
  branch(points, 5);
  return result;
}

export function woodlands(district) {
  const { sites, trees, prototypes, meta } = district;
  if (!trees?.length) return null;
  const clusters = Array.from({ length: meta.far }, (_, id) =>
    crownClusters(prototypes.get(id + meta.models * 2) || []),
  );
  const roots = [],
    radii = [],
    paint = [];
  for (const i of trees) {
    const x = sites[i],
      y = sites[i + 1],
      z = sites[i + 2],
      angle = sites[i + 3],
      xy = sites[i + 4],
      vertical = sites[i + 5];
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const samples = clusters[sites[i + 7]];
    if (!samples.length) continue;
    let gap = Infinity,
      top = 0;
    for (const { mean: a, radii: b } of samples) {
      const base = a[2] * vertical,
        h = b[2] * vertical;
      gap = Math.min(gap, base - h);
      top = Math.max(top, base + h);
      roots.push(x + xy * (cos * a[0] - sin * a[1]), y + xy * (sin * a[0] + cos * a[1]), z + base, angle);
      radii.push(b[0] * xy, b[1] * xy, h, 1);
      paint.push(Math.round(a[3]), Math.round(a[4]), Math.round(a[5]), 255);
    }
    const radius = Math.max(0.11, top * 0.0144),
      h = Math.max(0.473, gap * 0.5 + top * 0.138);
    roots.push(x, y, z + h - 0.17, 0);
    radii.push(radius, radius, h + 0.314, 0);
    paint.push(20, 14, 10, 255);
  }
  if (!radii.length) return null;
  const g = new T.InstancedBufferGeometry();
  const hull = new T.IcosahedronGeometry(1.051, 0);
  g.setAttribute('position', hull.attributes.position);
  g.setAttribute('grove', new T.InstancedBufferAttribute(new Float32Array(roots), 4));
  g.setAttribute('extent', new T.InstancedBufferAttribute(new Float32Array(radii), 4));
  g.setAttribute('pigment', new T.InstancedBufferAttribute(new Uint8Array(paint), 4, true));
  g.instanceCount = radii.length / 4;
  g.computeBoundingSphere();
  return g;
}
export function woodMaterial(view, range) {
  const material = new T.MeshBasicNodeMaterial({ fog: false });
  const origin = attribute('grove', 'vec4'),
    r = attribute('extent', 'vec4');
  const a = positionGeometry.mul(r.xyz);
  const u = origin.w.cos(),
    v = origin.w.sin();
  const d = origin.xy.sub(cameraPosition.xy).length();
  const scale = smoothstep(379, 537, d)
    .oneMinus()
    .mul(smoothstep(0.51, 0.712, d.div(range)));
  material.positionNode = origin.xyz.add(vec3(a.x.mul(u).sub(a.y.mul(v)), a.x.mul(v).add(a.y.mul(u)), a.z).mul(scale));
  const { margin, haze, send } = depth(view, range);
  const p = positionWorld,
    leaf = attribute('extent', 'vec4').w;
  const uv = vec2(p.x.add(p.y.mul(0.7)), p.z.add(p.y.mul(0.39)));
  const spray = patina(uv.mul(0.996)),
    dotting = patina(uv.mul(3.75).add(spray));
  const fringe = positionGeometry.length();
  const holes = spray.mul(0.693).add(dotting).mul(leaf);
  material.maskNode = margin.greaterThan(0.74).and(holes.lessThan(fringe.mul(-1.09).add(1.352)));
  const pigment = attribute('pigment', 'vec4').rgb;
  const value = holes.mul(0.631).add(positionGeometry.z.mul(0.268)).add(0.937);
  const tone = pigment.mul(value).mul(mix(0.96, 0.093, view.night));
  material.colorNode = mix(haze, tone, send);
  return material;
}
