import { streetDraw, streetReset } from './street-range.js';
import { indexedOutline } from '../renderer/horizon-data.js';
import { siteIndex } from './sites.js';
import { resetSelection, retireSubset } from './view-instances.js';
import { retireHorizon } from '../renderer/horizon-cells.js';
import { scramblePhase } from '../../simulation/campus/bloor-road.js';
import { westOffset, cols, rows } from '../../simulation/campus/grid.js';
import { junctionLamp } from '../../simulation/chinatown/spadina-stop.js';
import { canopyBands } from '../materials/canopy.js';
import { GroundCover } from '../renderer/ground-cover.js';
import { readLightField } from '../renderer/lanterns.js';
import { primeGeometry, releaseGeometry } from '../geometry/lifetime.js';
import { geometry } from '../geometry/renderable.js';
import { Controller } from '../../simulation/controller.js';
import * as T from 'three/webgpu';

import { Reflectors } from './panes.js';
import { Reader } from './packet.js';
import { loadPacket, loadWidth } from './loader.js';

async function parallel(list, limit, action) {
  let cursor = 0;
  async function work() {
    while (cursor < list.length) await action(list[cursor++]);
  }
  await Promise.all(Array.from({ length: Math.min(list.length, limit) }, work));
}

// Re-bin the trees more frequently, so we only upload the expensive
// near meshes within one short stride of their first visible frame.
const treeStep = 0.375;
const windMargin = 0.1; // max deflection in canopy.js is below 9.5 cm
const nearbyStep = 1.5;

const digits = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111];

function lampOn(channel, seconds) {
  const blink = seconds % 1 < 0.568;
  if (seconds >= 59) {
    if (channel === 400 || channel === 410) return true;
    if (channel === 420 || channel === 422) return seconds < 65;
    if (channel === 421 || channel === 423) return seconds >= 74 || (seconds >= 65 && blink);
    if (channel < 440 || seconds >= 74) return false;
    // Both pedestrian countdowns end together.
    seconds = (channel >= 460 ? 28 : 57) - (74 - seconds);
  }
  switch (channel) {
    case 200:
      return seconds < 25;
    case 300:
      return seconds >= 25 && seconds < 28;
    case 400:
      return seconds >= 28;
    case 210:
      return seconds >= 30 && seconds < 54;
    case 310:
      return seconds >= 54 && seconds < 57;
    case 410:
      return seconds < 30 || seconds >= 57;
    case 420:
      return seconds >= 30 && seconds < 39;
    case 421:
      return seconds < 30 || seconds >= 57 || (seconds >= 39 && blink);
    case 422:
      return seconds < 10;
    case 423:
      return seconds >= 28 || (seconds >= 10 && blink);
  }
  const side = channel >= 460;
  const segment = channel - (side ? 460 : 440);
  const left = (side ? 28 : 57) - Math.floor(seconds);
  if (segment < 0 || segment > 13 || left <= 0 || left > 18 || (segment >= 7 && left < 10)) return false;
  return !!(digits[segment < 7 ? left % 10 : Math.floor(left / 10)] & (1 << segment % 7));
}

export class District {
  constructor(zone, materials) {
    this.zone = zone;
    this.campus = zone === 'Campus';
    this.meta = window.Toronto[zone];
    this.materials = materials;
    this.layout = { street: true, firstWalker: this.meta.firstWalker, stride: this.meta.stride, campus: this.campus };
    this.group = new T.Group();
    this.group.matrixAutoUpdate = false;
    this.cells = new Map();
    this.signals = new Map();
    this.actors = [];
    this.prototypes = new Map();
    this.reach = new Float32Array(this.meta.models);
    this.canopyParts = new Map();
    this.eye = new T.Vector2();
    this.bound = new T.Sphere();
    this.reflectors = new Reflectors();
    this.windows = new Map();
    this.bones = Array.from({ length: this.meta.joints }, () => new T.Bone());
    this.walkers = [];
    this.hours = new Map(this.meta.visitors);
    this.generation = 0;
    this.batches = new Set();
    this.casterRevision = 0;
    this.lastUpdate = new T.Vector2(Infinity, Infinity);
    this.lastAltitude = Infinity;
    this.lastCells = new T.Vector2(Infinity, Infinity);
    this.lastTreeUpdate = new T.Vector2(Infinity, Infinity);
    this.busy = new Map();
    this.uploads = new Set();
    const width = this.meta.width;
    this.tiles = this.meta.cells.map(([a, b], i) => ({
      extent: this.meta.cellBounds?.[i] ?? [a * width, b * width, (a + 1) * width, (b + 1) * width],
      key: a + '_' + b,
      x: (a + 0.5) * width,
      y: (b + 0.5) * width,
    }));
  }

  async openSites() {
    const [sites, paths] = await Promise.all([
      loadPacket(this.zone, 'sites'),
      this.campus && loadPacket(this.zone, 'paths'),
    ]);
    const w = (this.w = new Controller(this.zone));
    const reader = new Reader(sites.raw ?? sites);
    const count = reader.number();
    if (count !== this.meta.boxes) throw new Error('碰撞数据版本不匹配');
    w.colliders(reader.array(Float32Array, count * 4));
    this.sites = reader.array(Float32Array, reader.number() * 9);
    reader.check();
    this.indexSites(sites.index);
    if (this.campus) this.install(paths, 1);
  }

  async open(report) {
    const fetch = (key) => loadPacket(this.zone, key);
    let finished = 0;
    // Read the sparse light volume in the same queue as the permanent
    // models so its inflate work overlaps disk and JS parsing.
    const queue = [...this.meta.packs];
    if (this.meta.lawn) queue.unshift('lawn');
    if (this.meta.illumination) queue.unshift('lighting');
    if (this.meta.outline) queue.unshift('outline');
    // Site transforms and paths are independent of the immutable model
    // prototypes and light field. Join before binding the reflector grid.
    await Promise.all([
      this.openSites(),
      parallel(queue, Math.max(1, loadWidth() - 2), async (key) => {
        if (key === 'outline') {
          const buffer = await fetch(key);
          if (!this.disposed) this.outline = buffer.xyz ? buffer : indexedOutline(buffer);
          report(++finished / queue.length);
          return;
        }
        if (key === 'lawn') {
          const buffer = await fetch(key);
          if (!this.disposed) this.grass = new GroundCover(buffer, this.group, this.materials.undergrowth);
          report(++finished / queue.length);
          return;
        }
        if (key === 'lighting') {
          const buffer = await fetch(key);
          if (!this.disposed) this.irradiance = readLightField(buffer);
          report(++finished / queue.length);
          return;
        }
        const packet = await loadPacket(this.zone, key, this.layout);
        if (this.disposed) return;
        this.decode(packet, this.group);
        report(++finished / queue.length);
      }),
    ]);
    this.reflectors.instances(this.group, this.sites, this.windows);
    this.windows.clear();
  }

  install(raw, paths) {
    this.w.install(raw, paths);
  }

  async map() {
    if (this.layers) return this.layers;
    if (!this.campus) {
      this.layers = this.w.guide.raster();
      return this.layers;
    }
    const guide = await loadPacket(this.zone, 'guide');
    this.install(guide, 0);
    const input = new Reader(guide);
    input.offset = 4 + cols * rows * 2;
    this.layers = [];
    for (let i = 0; i < 5; ++i) {
      const path = new Path2D();
      const rings = input.number();
      for (let r = 0; r < rings; ++r) {
        const points = input.array(Uint16Array, 2 * input.number());
        for (let j = 0; j < points.length; j += 2) {
          const x = points[j] * 0.5 - westOffset,
            y = points[j + 1] * 0.5 - 460;
          if (j === 0) path.moveTo(x, y);
          else path.lineTo(x, y);
        }
        path.closePath();
      }
      this.layers.push(path);
    }
    input.check();
    return this.layers;
  }

  plan(x, y, targetUpper) {
    const n = this.w.plan(x, y, targetUpper);
    if (!n) return null;
    const points = this.w.polyline();
    return { points, length: this.w.routeLength() };
  }

  decode(parts, group) {
    for (const part of parts) {
      const { tag, pane, lamps, base } = part;
      const geo = geometry(part);
      if (lamps.length) this.signals.set(geo, lamps);
      const material = pane ? this.materials.glass : this.materials.solid;
      let mesh;
      if (tag < 0) {
        const id = -tag - 1;
        if (part.patches?.length && id < this.meta.models) {
          if (!this.windows.has(id)) this.windows.set(id, []);
          this.windows.get(id).push(...part.patches);
        }
        if (!this.prototypes.has(id)) this.prototypes.set(id, []);
        // Keep the existing CPU views
        // for rebuilding a dormant high-resolution tree batch on demand.
        const crown = this.campus && id < this.meta.far && !pane && !lamps.length ? part : null;
        this.prototypes.get(id).push({ geo, pane, sphere: geo.boundingSphere.clone(), crown });
        // A long placement can start outside the streaming radius while its
        // near end still projects in front of the skyline. Cache a footprint
        // in the model frame once per prototype, shared by every placement.
        // Street far meshes follow the campus trees in a compact array.
        // Their source is streetStart + ordinal, not id modulo models.
        const source = this.sourceModel(id);
        if (this.campus && source < this.meta.far) this.canopyParts.set(id, this.prototypes.get(id));
        let r2 = 0;
        for (let k = 0; k < part.positions.length; k += 3) {
          const x = part.positions[k],
            y = part.positions[k + 1];
          r2 = Math.max(r2, x * x + y * y);
        }
        this.reach[source] = Math.max(this.reach[source], Math.sqrt(r2));
        continue;
      }
      if (pane && !tag) this.reflectors.add(group, part.patches);
      if (part.ids) {
        mesh = new T.SkinnedMesh(geo, material);
        const skeleton = new T.Skeleton(this.bones.slice(base, base + this.meta.stride));
        mesh.userData.hours = this.hours.get((base - this.meta.firstWalker) / this.meta.stride) ?? 7;
        this.walkers.push(mesh);
        mesh.bind(skeleton, new T.Matrix4());
        // Follow the hip joint with enough margin for swinging limbs and bags.
        mesh.boundingSphere = new T.Sphere(new T.Vector3(), geo.boundingSphere.radius + 1.2);
      } else {
        mesh = new T.Mesh(geo, material);
        if (tag > 0) this.actors.push({ mesh, tag });
      }
      this.attach(mesh, group, pane, tag === 0);
      if (tag === 0) {
        // Fountain jets deform in the glass vertex shader.
        const box = part.bounds;
        if (pane) {
          box[0] -= 0.25;
          box[1] -= 0.25;
          box[2] -= 3;
          box[3] += 0.25;
          box[4] += 0.25;
        }
        mesh.userData = { bounds: box, screens: part.screens, pane };
        if (part.street) {
          mesh.userData.street = part.street;
          mesh.onBeforeRender = streetDraw;
          mesh.onAfterRender = streetReset;
        }
        const bounds = group.userData.bounds;
        if (!bounds) group.userData.bounds = box.slice();
        else for (let i = 0; i < 3; i++) {
          bounds[i] = Math.min(bounds[i], box[i]);
          bounds[i + 3] = Math.max(bounds[i + 3], box[i + 3]);
        }
      }
    }
  }

  attach(mesh, group, pane, fixed = false) {
    mesh.matrixAutoUpdate = false;
    mesh.castShadow = mesh.receiveShadow = !pane;
    if (pane) mesh.layers.set(1);
    else {
      mesh.layers.enable(fixed ? 2 : 3);
      if (!fixed) mesh.layers.enable(6);
      mesh.layers.enable(5);
    }
    group.add(mesh);
  }

  sourceModel(id) {
    const street = id - 2 * this.meta.models - this.meta.far;
    return street >= 0 && street < this.meta.streetFar ? this.meta.streetStart + street : id % this.meta.models;
  }

  indexSites(index) {
    const { models, far } = this.meta;
    const prepared = index ?? siteIndex(this.sites, models, this.campus ? far : 0, this.campus ? null : new T.Color());
    this.placements = prepared.placements;
    if(this.meta.streetStart !== undefined){
      const tint=new T.Color();
      for (let i=0;i<this.sites.length;i+=9) if(this.sites[i+7]>=this.meta.streetStart)
        tint.setHex(this.sites[i+8]).toArray(this.placements,i/9*10+7);
    }
    this.capacity = prepared.capacity;
    this.trees = prepared.trees;
    this.blocks = prepared.blocks;
    this.levels = new Uint8Array(this.sites.length / 9);
    this.bins = this.meta.prototypes.map(() => []);
  }

  updateInstances(x, y, range, z = 0) {
    this.grass?.update(x, y, range);
    const eye = this.eye.set(x, y);
    // Tree bands use the ground footprint. A balcony, window or roof fitting
    // must also pick up a camera moving vertically at an unchanged XY.
    const full = this.lastUpdate.distanceToSquared(eye) + (z - this.lastAltitude) ** 2 >= nearbyStep ** 2 || range !== this.range;
    if (!full && (!this.trees.length || this.lastTreeUpdate.distanceToSquared(eye) < treeStep ** 2)) return;
    if (full) {
      this.lastUpdate.set(x, y);
      this.lastAltitude = z;
      this.range = range;
      for (const list of this.bins) list.length = 0;
    } else {
      for (const id of this.canopyParts.keys()) this.bins[id].length = 0;
    }
    this.lastTreeUpdate.set(x, y);
    if (this.trees.length) this.selectTrees(x, y, range);
    if (full) this.selectProps(x, y, range, z);
    this.writeInstances(full ? this.prototypes : this.canopyParts);
  }

  selectTrees(x, y, range) {
    const data = this.sites,
      bins = this.bins;
    const { crownStart, crownEnd, sprayStart, sprayEnd } = canopyBands;
    const crownLimit = (crownEnd + treeStep) ** 2,
      crownIn = (crownStart - treeStep) ** 2;
    const sprayLimit = (sprayEnd + treeStep) ** 2,
      sprayIn = (sprayStart - treeStep) ** 2;
    for (const i of this.trees) {
      const flat = (data[i] - x) ** 2 + (data[i + 1] - y) ** 2;
      const model = data[i + 7],
        detail = data[i + 6];
      if (flat > (range + treeStep + windMargin + this.reach[model] * Math.abs(data[i + 4])) ** 2) continue;
      const d2 = flat + data[i + 2] ** 2;
      // Landmark trees use the full mesh out to the distant transition.
      if (d2 <= (detail <= 0 ? sprayLimit : crownLimit)) bins[model].push(i);
      if (detail > 0 && d2 >= crownIn && d2 <= sprayLimit) bins[model + this.meta.models].push(i);
      if (d2 >= sprayIn) bins[model + 2 * this.meta.models].push(i);
    }
  }

  selectProps(x, y, range, z = 0) {
    const data = this.sites,
      bins = this.bins;
    for (const block of this.blocks) {
      if (block.reach === undefined) {
        let reach = 0;
        for (const i of block.offsets) reach = Math.max(reach, this.reach[data[i + 7]] * Math.abs(data[i + 4]));
        block.reach = reach + 16 + nearbyStep;
      }
      if (Math.abs(block.cx - x) > range + block.reach || Math.abs(block.cy - y) > range + block.reach) continue;
      for (const i of block.offsets) {
        const flat = (data[i] - x) ** 2 + (data[i + 1] - y) ** 2;
        const model = data[i + 7],
          detail = data[i + 6];
        if (flat > (range + nearbyStep + this.reach[model] * Math.abs(data[i + 4])) ** 2) continue;
        const d2 = flat + (data[i + 2] - z) ** 2;
        const was = this.levels[i / 9];
        const near = detail <= 0 ? Infinity : Math.min(detail, detail >= 60 ? (range > 200 ? 40 : 28.5) : 18.5);
        // Use different inbound/outbound radii so pausing or pacing at a
        // boundary cannot keep switching between the same two prototypes.
        const fade = was === 2 ? -1.85 : was === 1 ? 1.85 : 0;
        const outer = 24;
        let level = 0;
        const street=model-this.meta.streetStart;
        const hasFar=street>=0 && street<this.meta.streetFar;
        if ((model < this.meta.far || hasFar) && d2 > (outer + (was === 3 ? -3.15 : 1.32)) ** 2) level = 2;
        else if (d2 > (near + fade) ** 2) level = 1;
        this.levels[i / 9] = level + 1;
        const index = (level===2 && hasFar ? this.meta.far+street : model) + level*this.meta.models;
        bins[index].push(i);
      }
    }
  }

  writeInstances(prototypes) {
    for (const [id, parts] of prototypes) {
      const tree = this.campus && id % this.meta.models < this.meta.far;
      const list = this.bins[id];
      // Detailed parked vehicles can share one paint finish across several
      // neighbourhoods. A single union sphere then encloses the entire eye
      // position. Partition expensive, small opaque instances by location
      // so the main, reflection and shadow frusta can each reject a batch.
      if (parts.spatial === undefined) {
        parts.spatial =
          !tree &&
          id < this.meta.models &&
          this.capacity[id] >= 8 &&
          this.meta.prototypes[id] >= 40000 &&
          this.reach[id] < 5 &&
          parts.every((p) => !p.pane && !this.signals.has(p.geo));
      }
      if (!parts.spatial) {
        this.writeBatch(id, parts, list, tree);
        continue;
      }
      const tiles = new Map();
      for (const i of list) {
        const key = Math.floor(this.sites[i] / 36) + 65536 * Math.floor(this.sites[i + 1] / 36);
        if (!tiles.has(key)) tiles.set(key, []);
        tiles.get(key).push(i);
      }
      // Only instance transforms and bounds are batch-specific. Immutable
      // vertex streams and indices live until this whole district retires.
      const batches = (parts.batches ??= [parts]);
      let n = 0;
      for (const sites of tiles.values()) {
        if (n === batches.length) {
          batches.push(
            parts.map(({ geo: source, sphere, pane }) => {
              const geo = new T.InstancedBufferGeometry();
              for (const [name, attr] of Object.entries(source.attributes))
                if (!attr.isInterleavedBufferAttribute) geo.setAttribute(name, attr);
              geo.setIndex(source.index);
              geo.boundingSphere = sphere.clone();
              return { geo, sphere, pane };
            }),
          );
        }
        this.writeBatch(id, batches[n++], sites, false);
      }
      while (n < batches.length) this.writeBatch(id, batches[n++], [], false);
    }
  }

  writeBatch(id, parts, list, tree) {
    const data = this.sites,
      bound = this.bound,
      values = this.placements;
    const previous = (parts.previous ??= []);
    let first = 0;
    while (first < list.length && previous[first] === list[first]) first++;
    if (first === list.length && previous.length === list.length) return;
    previous.length = list.length;
    for (let i = first; i < list.length; i++) previous[i] = list[i];
    for (const part of parts) {
      if (!list.length) {
        if (part.mesh) part.mesh.visible = false;
        resetSelection(part);
        this.batches.delete(part);
        continue;
      }
      const { geo, sphere, pane } = part;
      const stride = tree && id < 2 * this.meta.models ? 11 : 10;
      if (!part.mesh) {
        // The compact far layer stores Campus tree hulls before the
        // streetcar district's pole and trees. Allocation still belongs
        // to the full-resolution source, not the neighbouring campus prop.
        const capacity = this.capacity[this.sourceModel(id)];
        const buffer = (part.buffer = new T.InstancedInterleavedBuffer(new Float32Array(capacity * stride), stride));
        geo.setAttribute('siteOffset', new T.InterleavedBufferAttribute(buffer, 4, 0));
        geo.setAttribute('siteBasis', new T.InterleavedBufferAttribute(buffer, 3, 4));
        geo.setAttribute('siteTint', new T.InterleavedBufferAttribute(buffer, 3, 7));
        if (stride === 11) geo.setAttribute('siteTier', new T.InterleavedBufferAttribute(buffer, 1, 10));
        const material = tree
          ? id >= this.meta.models * 2
            ? this.materials.sprays
            : this.materials.crown
          : pane
            ? this.materials.modelGlass
            : this.materials.model;
        part.mesh = new T.Mesh(geo, material);
        this.attach(part.mesh, this.group, pane);
      }
      if (!pane && list.length >= 2 && geo.index.count * list.length >= 54000) this.batches.add(part);
      else if (this.batches.delete(part)) {
        resetSelection(part);
      }
      part.mesh.visible = true;
      part.mesh.layers.enable(0);
      part.cold = false;
      if (list.length > part.buffer.count) throw Error("Instance overflow for model "+id);
      geo.instanceCount = list.length;
      geo.boundingSphere.makeEmpty();
      const center = sphere.center;
      for (let j = 0; j < list.length; j++) {
        const k = (list[j] / 9) * 10;
        const target = part.buffer.array;
        const start = j * stride;
        if (j >= first) {
          for (let c = 0; c < 10; c++) target[start + c] = values[k + c];
          if (stride === 11) target[start + 10] = id >= this.meta.models ? 1 : data[list[j] + 6] <= 0 ? 0 : -1;
        }
        const c = values[k + 4],
          s = values[k + 5],
          xy = values[k + 6],
          z = values[k + 3];
        bound.center.set(
          values[k] + xy * (c * center.x - s * center.y),
          values[k + 1] + xy * (s * center.x + c * center.y),
          values[k + 2] + z * center.z,
        );
        bound.radius = sphere.radius * Math.max(Math.abs(xy), Math.abs(z));
        geo.boundingSphere.union(bound);
      }
      if (tree) geo.boundingSphere.radius += windMargin;
      if (first < list.length) {
        // A previously culled mesh might still have pending ranges.
        // Preserve the earliest dirty slot until Three consumes it.
        const begin = Math.min(part.buffer.updateRanges[0]?.start ?? Infinity, first * stride);
        part.buffer.clearUpdateRanges();
        part.buffer.addUpdateRange(begin, list.length * stride - begin);
        part.buffer.needsUpdate = true;
      }
    }
  }

  trimCrowns(parked) {
    // Keep one jump of history to avoid re-uploading on a short round trip.
    // Never dispose while walking or while the batch is still visible.
    if (!this.campus) return;
    for (let id = 0; id < this.meta.far; id++)
      for (const part of this.prototypes.get(id) ?? []) {
        if (!part.crown || !part.mesh || part.mesh.visible) continue;
        if (!parked && !part.cold) {
          part.cold = true;
          continue;
        }
        retireSubset(part);
        part.mesh.removeFromParent();
        releaseGeometry(part.geo);
        // A fresh wrapper matters. Backend caches are keyed by geometry
        // and attribute identity, even when the raw arrays are unchanged.
        part.geo = geometry(part.crown);
        part.mesh = part.buffer = null;
      }
  }

  refresh(x, y, range, progress) {
    const distance = this.lastCells.distanceTo(this.eye.set(x, y));
    if (!progress && distance < 6 && this.lastRange === range) return;
    if (progress && distance > 2 * canopyBands.crownEnd) this.trimCrowns(false);
    // Use actual travel, including sideways movement and navigation. Never
    // extrapolate a teleport. Keep the old all-direction margin for turns.
    const lead = !progress && distance > 0.5 && distance < 24 ? 32 / distance : 0;
    const aheadX = lead ? x + (x - this.lastCells.x) * lead : x;
    const aheadY = lead ? y + (y - this.lastCells.y) * lead : y;
    this.lastCells.set(x, y);
    this.lastRange = range;
    const generation = ++this.generation;
    const gap = (box, px, py) => Math.hypot(Math.max(0, box[0] - px, px - box[2]), Math.max(0, box[1] - py, py - box[3]));
    const desired = [];
    for (const tile of this.tiles) {
      const { key } = tile;
      const d = (tile.distance = gap(tile.extent, x, y));
      const active = d <= range + 26;
      const group = this.cells.get(key);
      if (group) {
        if (d > range + 48) {
          this.release(group);
          this.cells.delete(key);
        } else group.visible = active;
      } else if (active || (lead && gap(tile.extent, aheadX, aheadY) <= range + 20)) {
        desired.push(tile);
      }
    }
    desired.sort((a, b) => a.distance - b.distance);
    let done = 0;
    // Let independent tiles decompress concurrently. Limit file:// script
    // bursts during play, reuse inflight jobs across refreshes, and yield
    // between expensive scene attachments when the origin is still live.
    const live = !progress || this.entering;
    return parallel(desired, loadWidth(live), async ({ key, distance }) => {
      if (generation !== this.generation) return;
      let job = this.busy.get(key);
      if (!job) {
        // Retain a resolved packet while the attachment budget is spent.
        // A new generation may need the very same tile in the next RAF.
        job = loadPacket(this.zone, key, this.layout);
        this.busy.set(key, job);
      }
      let parts;
      try {
        parts = await job;
        while (live && this.attachMs >= 1.3 && typeof requestAnimationFrame === 'function') {
          if (generation !== this.generation) return;
          await new Promise(requestAnimationFrame);
        }
      } catch (error) {
        if (generation !== this.generation || distance > range + 26) return;
        throw error;
      } finally {
        if (job === this.busy.get(key)) this.busy.delete(key);
      }
      if (generation !== this.generation) return;
      const begin = performance.now();
      const tile = new T.Group();
      tile.matrixAutoUpdate = false;
      tile.visible = distance <= range + 26;
      tile.userData.bytes = parts[0]?.positions.buffer.byteLength ?? 0;
      this.decode(parts, tile);
      this.group.add(tile);
      if (!progress || this.entering) this.uploads.add(tile);
      if (distance < 110) this.casterRevision++;
      this.cells.set(key, tile);
      progress?.(++done / desired.length);
      if (live) {
        if (!this.attachPending && typeof requestAnimationFrame === 'function') {
          this.attachPending = true;
          requestAnimationFrame(() => {
            this.attachPending = false;
            this.attachMs = 0;
          });
        }
        this.attachMs = (this.attachMs || 0) + performance.now() - begin;
      }
    });
  }

  // Run while the origin is still being drawn. The distant survey and the
  // shared vehicle prototypes are much larger than individual street tiles.
  // None of these steps switches active cameras, lighting or uniforms.
  async stage(view) {
    if (this.background) return;
    const { renderer, city } = view;
    const next = () => new Promise(requestAnimationFrame);
    if (this.irradiance) {
      renderer.initTexture(this.irradiance.index);
      renderer.initTexture(this.irradiance.bricks);
      await next();
    }
    city.stage(this);
    await next();
    const group = this.background.group;
    // Each facade block shares the very same position, colour and index
    // streams. Prime the first one only.
    const pieces = [group.children[0], group.children[1], ...this.group.children];
    let end = performance.now() + 2;
    for (const m of pieces) {
      if (!m?.visible || !m.geometry || m === this.grass?.mesh) continue;
      primeGeometry(renderer, m.geometry);
      if (performance.now() >= end) {
        await next();
        end = performance.now() + 2;
      }
    }
    if (view.gpu) await view.primeArrival(this);
  }

  prewarm(renderer, enter = false) {
    if (!this.uploads.size) return;
    // Multiple workers can all finish before the same animation frame.
    // Their progress callbacks share one upload allowance.
    const start = performance.now();
    const shared = enter && typeof requestAnimationFrame === 'function';
    if (shared && !this.warming) {
      this.warming = { bytes: 32 * 1024 * 1024, ms: 2.5 };
      requestAnimationFrame(() => {
        this.warming = null;
      });
    }
    const allowance = shared ? this.warming : null;
    if (allowance && (allowance.bytes <= 0 || allowance.ms <= 0)) return;
    let budget = allowance?.bytes ?? 1536 * 1024;
    const end = start + (allowance?.ms ?? 0.48);
    upload: for (const tile of this.uploads) {
      const state = tile.userData;
      state.cursor ??= 0;
      while (state.cursor < tile.children.length) {
        const mesh = tile.children[state.cursor++];
        if (mesh.userData.bounds) budget -= primeGeometry(renderer, mesh.geometry);
        if (budget <= 0 || performance.now() >= end) break upload;
      }
      this.uploads.delete(tile);
    }
    if (allowance) {
      allowance.bytes = budget;
      allowance.ms -= performance.now() - start;
    }
  }

  suspend(keepMiB = 16) {
    this.uploads.clear();
    this.generation++;
    this.group.removeFromParent();
    this.trimCrowns(true);
    // Inactive district retains its common models and a bounded cache
    // of nearby cell buffers. No additional streaming runs while parked.
    let budget = keepMiB * 1024 * 1024;
    const nearest = this.tiles.filter((t) => this.cells.has(t.key)).sort((a, b) => a.distance - b.distance);
    for (const { key } of nearest) {
      const group = this.cells.get(key);
      if (group.userData.bytes <= budget) budget -= group.userData.bytes;
      else {
        this.release(group);
        this.cells.delete(key);
      }
    }
  }

  tick(dt, mask, paused, period) {
    const w = this.w;
    const state = w.step(dt, mask, paused);
    const transforms = w.matrices();
    for (const { mesh, tag } of this.actors) {
      mesh.matrix.fromArray(transforms, tag * 16);
      mesh.matrixWorldNeedsUpdate = true;
    }
    for (let i = this.meta.firstWalker; i < this.bones.length; i++) {
      this.bones[i].matrixWorld.fromArray(transforms, i * 16);
    }
    for (const mesh of this.walkers) {
      mesh.visible = !!(mesh.userData.hours & (1 << period));
      const root = mesh.skeleton.bones[0].matrixWorld;
      mesh.boundingSphere.center.copy(mesh.geometry.boundingSphere.center).applyMatrix4(root);
    }
    for (const [geo, lights] of this.signals) {
      const color = geo.attributes.color;
      let first = Infinity,
        end = 0;
      for (const lamp of lights) {
        const { pixels, side, channel } = lamp;
        const market=w.sim.market?.traffic;
        const lit = side===6 || side===7 ? junctionLamp(channel,market.signal(side-6),market.seconds) : this.campus
          ? lampOn(channel, side === 5 ? scramblePhase(state[5]) : state[side])
          : junctionLamp(channel, state[side], state[5]);
        if (lamp.lit === lit) continue;
        lamp.lit = lit;
        const intensity = lit ? 1 : 0.025;
        for (let i = 0; i < pixels.length; i += 4) {
          const a = pixels[i];
          color.array[a] = pixels[i + 1] * intensity;
          color.array[a + 1] = pixels[i + 2] * intensity;
          color.array[a + 2] = pixels[i + 3] * intensity;
        }
        // Each lamp's offsets are in vertex order, in 4-byte RGBA units.
        first = Math.min(first, pixels[0]);
        end = Math.max(end, pixels[pixels.length - 4] + 4);
      }
      if (end) {
        // A culled batch can change again before its last update is uploaded.
        for (const range of color.updateRanges) {
          first = Math.min(first, range.start);
          end = Math.max(end, range.start + range.count);
        }
        color.clearUpdateRanges();
        color.addUpdateRange(first, end - first);
        color.needsUpdate = true;
      }
    }
    return state;
  }

  release(group) {
    this.uploads.delete(group);
    group.removeFromParent();
    this.reflectors.remove(group);
    group.traverse((mesh) => {
      if (mesh.geometry) {
        this.signals.delete(mesh.geometry);
        releaseGeometry(mesh.geometry);
      }
    });
    group.clear();
  }

  dispose() {
    this.disposed = true;
    this.generation++;
    this.uploads.clear();
    if (this.background) retireHorizon(this.background);
    this.background = null;
    this.release(this.group);
    this.cells.clear();
    this.reflectors.grid.clear();
    for (const mesh of this.walkers) mesh.skeleton.dispose();
    this.irradiance?.dispose();
    this.batches.clear();
    this.prototypes.clear();
    this.canopyParts.clear();
    this.signals.clear();
    this.actors.length = 0;
    this.w = null;
  }
}
