import { selectInstances } from './view-instances.js';
// Camera-specific visibility bits keep the other passes intact. In particular,
// a hidden building can still cast a shadow or appear through a shop window.
import * as T from 'three/webgpu';

const pv = new T.Matrix4(),
  frustum = new T.Frustum();

// AABB fully in the shadow of one real, opaque rectangle, in metres.
// Test the four silhouette planes using the most exposed box corner.
// Skip every ambiguous case, including a viewer near the wall plane.
export function behind(box, wall, eye) {
  const a = wall.axis,
    b = 1 - a,
    sign = wall.sign,
    d = (eye[a] - wall.plane) * sign;
  if (d < 0.35 || d > 65) return false;
  const far = (eye[a] - box[a + (sign > 0 ? 0 : 3)]) * sign;
  const near = (eye[a] - box[a + (sign > 0 ? 3 : 0)]) * sign;
  if (near <= d + 0.12) return false;
  const l = wall.left - eye[b],
    r = wall.right - eye[b],
    bottom = wall.bottom - eye[2],
    top = wall.top - eye[2];
  return (
    (box[b] - eye[b]) * d > l * (l > 0 ? far : near) &&
    (box[b + 3] - eye[b]) * d < r * (r < 0 ? far : near) &&
    (box[2] - eye[2]) * d > bottom * (bottom > 0 ? far : near) &&
    (box[5] - eye[2]) * d < top * (top < 0 ? far : near)
  );
}

function intersects(box, planes) {
  for (let i = 0; i < 6; i++) {
    const { normal: n, constant: c } = planes[i];
    if (c + n.x * box[n.x > 0 ? 3 : 0] + n.y * box[n.y > 0 ? 4 : 1] + n.z * box[n.z > 0 ? 5 : 2] < -0.01) return false;
  }
  return true;
}

export class Visibility {
  constructor() {
    this.eye = [0, 0, 0];
    this.candidates = [];
    this.walls = [];
    this.sorted = [];
  }
  select(district, cam, mirror = false, range = Infinity) {
    cam.updateMatrixWorld();
    const eye = cam.position.toArray(this.eye);
    const { walls, candidates, sorted } = this;
    walls.length = 0;
    candidates.length = 0;
    const bit = mirror ? 32 : 3;
    frustum.setFromProjectionMatrix(
      pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
      cam.coordinateSystem,
    );
    for (const group of district.cells.values()) {
      if (!group.visible) continue;
      const state = group.userData;
      // Use the union of real, padded meshes. A long roof can extend
      // past its nominal streaming tile. Never clear shadow bits.
      if (state?.bounds && !intersects(state.bounds, frustum.planes)) {
        if (!(state.hidden & bit)) {
          for (const o of group.children) if (o.userData.bounds) o.layers.mask &= ~bit;
          state.hidden |= bit;
        }
        continue;
      }
      if (state) state.hidden &= ~bit;
      for (const o of group.children) {
        const u = o.userData,
          box = u.bounds;
        if (!box || (mirror && u.pane)) continue;
        // The oblique projection tilts the mirror's far plane too. The
        // reflected camera has a finite optical range in its own basis.
        // The main shader has already handed every fragment outside
        // this cylinder to the independent skyline. An AABB nearest
        // point keeps long walls whose centres lie beyond the cutoff.
        // Reflected views use their own clipping plane and shadow bits.
        if (!mirror) {
          const dx = Math.max(box[0] - eye[0], 0, eye[0] - box[3]);
          const dy = Math.max(box[1] - eye[1], 0, eye[1] - box[4]);
          if (dx * dx + dy * dy > range * range) {
            o.layers.mask &= ~bit;
            continue;
          }
        }
        const v = cam.matrixWorld.elements;
        const tooFar =
          mirror &&
          v[8] * (eye[0] - box[v[8] > 0 ? 3 : 0]) +
            v[9] * (eye[1] - box[v[9] > 0 ? 4 : 1]) +
            v[10] * (eye[2] - box[v[10] > 0 ? 5 : 2]) >
            cam.far;
        if (tooFar || !intersects(box, frustum.planes)) {
          o.layers.mask &= ~bit;
          continue;
        }
        o.layers.mask |= mirror ? 32 : u.pane ? 2 : 1;
        if (mirror) continue; // an oblique near plane could cut away a wall
        candidates.push(o);
        if (!u.screens) continue;
        for (const w of u.screens) {
          const d = (eye[w.axis] - w.plane) * w.sign;
          if (d <= 0.35 || d > 65) continue;
          const r = (eye[1 - w.axis] - w.center) ** 2 + d * d;
          if (r > 4800) continue;
          w.weight = w.area / r;
          walls.push(w);
        }
      }
    }
    if (mirror) return;
    if (district.batches) for (const part of district.batches) selectInstances(part, frustum, eye, range);
    walls.sort((a, b) => b.weight - a.weight);
    sorted.length = Math.min(20, walls.length);
    for (let i = 0; i < sorted.length; i++) sorted[i] = walls[i];
    for (const o of candidates) {
      for (let i = 0; i < sorted.length; i++) {
        if (behind(o.userData.bounds, sorted[i], eye)) {
          o.layers.mask &= ~bit;
          break;
        }
      }
    }
    walls.length = sorted.length = candidates.length = 0;
  }
}
