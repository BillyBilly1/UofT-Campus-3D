import {westPassage} from '../src/simulation/campus/quad-west.js';
import {corePassage} from '../src/simulation/campus/quad-core.js';
import {parkPassage} from '../src/simulation/campus/quad-park.js';
import {eastPassage} from '../src/simulation/campus/quad-east.js';
import {trunkBarriers} from './roads/trunks.js';
import {resolvePaving} from './roads/ownership.js';
import {amendedGround} from './roads/survey.js';
import {shopSills} from './shop-sills.js';
import { brunswickSolid } from '../src/simulation/campus/brunswick-solid.js';
import { westLevel } from '../src/simulation/campus/quad-west.js';
import { axisAt } from '../src/simulation/campus/bloor-road.js';
import { westOffset } from '../src/simulation/campus/grid.js';
import { nearTrinity, trinityLevel } from '../src/simulation/campus/trinity.js';
import { civicLevel } from '../src/simulation/campus/civic-stairs.js';
import { parkWestLevel } from '../src/simulation/campus/park-west.js';
import { eastLevel } from '../src/simulation/campus/quad-east.js';
import { collegeWestLevel } from '../src/simulation/campus/west.js';
import { robartsLevel } from '../src/simulation/campus/robarts.js';
import { prattLevel, annesleyLevel, masonLevel, oldVicLevel, vicLandingLevel } from '../src/simulation/campus/park-steps.js';
import { walkLevel } from '../src/simulation/campus/philosophers.js';
import { circleLevel } from '../src/simulation/campus/circle.js';
import { bloorSteps } from '../src/simulation/campus/bloor.js';
import { legislativeSteps } from '../src/simulation/campus/legislature.js';
import { courtLevel } from '../src/simulation/campus/court-grade.js';
import { danielsApron, danielsBank } from '../src/simulation/campus/heritage-levels.js';
// Derive walkable ground from the final static mesh. Run in the Node build
// only. The game and the geometry Worker share the resulting site packets,
// but never need the rasterizer or its temporary working set.
import { crescentApproach } from '../src/simulation/campus/bridge.js';
import { bodyRadius } from '../src/simulation/barriers.js';
import { playable } from '../src/simulation/campus/scene.js';
import { surface } from '../src/simulation/campus/grade.js';
import { surface as street } from '../src/simulation/chinatown/scene.js';
import { W, H, R, authored } from '../src/simulation/campus/trail-grade.js';

// Walk the backing pages without allocating the usual per-vertex views. The
// page length isn't a multiple of three, so B or C can start in the next one.
function triangles(mesh, visit, heights = false) {
  const { pages, words, size, length } = mesh.core.raw;
  for (let i = 0; i < length; i += 3) {
    const p = Math.floor(i / size),
      a = (i % size) * 12;
    if (words[p][a + 11]) continue; // moving/animated objects have live colliders
    const b = (a + 12) % (size * 12),
      c = (a + 24) % (size * 12);
    const A = pages[p],
      B = b ? A : pages[p + 1],
      C = c > b ? B : pages[p + 1];
    const u = A[a + 2],
      v = B[b + 2],
      w = C[c + 2];
    const low = Math.min(u, v, w);
    if (Math.max(u, v, w) < -0.75 || low > (heights ? 8.8 : 4.1)) continue;
    // -0.76 marks flexible leaf blades. The adjacent bark and masonry
    // use different finishes. Do not bake transient blades as rigid walls.
    if (heights && Math.abs(A[a + 10] + 0.76) < 0.0001) continue;
    visit(A[a], A[a + 1], u, B[b], B[b + 1], v, C[c], C[c + 1], w, A[a + 10], A[a + 9]);
  }
}

const clamp = (x, a, b) => Math.max(a, Math.min(x, b));

// Scan rows, not the full bounding rectangle. Long thin triangles are common
// around the curbs and municipal survey polygons.
function floors(mesh) {
  const floor = new Uint8Array(W * H);
  const verges = [];
  const vergeWest = (478 + westOffset) * R, vergeEast = (611 + westOffset) * R;
  // Untinted tile layers acquire their final finish only in pack.js.
  // Keep walls and poles out of the extra ground set even if the packer
  // later assigns them the same finish as the pavement.
  const paving = mesh.tiles.map(name =>
    ['road', 'sidewalk', 'curb', 'bed', 'aging', 'grit'].includes(name));
  triangles(mesh, (x, y, z, u, v, w, m, n, h, material, layer) => {
    // Wilson Hall's terrace is explicit geometry. Its sloping grass
    // strips and the stone ledge share exact elevations on all bays.
    const terrace =
      x >= 195 &&
      x <= 248 &&
      y >= 22 &&
      y <= 49 &&
      Math.abs(Math.max(z, w, h) - 1.502) < 0.001 &&
      (Math.abs(Math.min(z, w, h) - 0.79) < 0.001 || Math.abs(Math.min(z, w, h) - 1.502) < 0.001);
    if (!terrace && (Math.min(z, w, h) > 0.31 || Math.max(z, w, h) < -0.15)) return;
    // Most of the 54 mm skirt is distant scenery. At the two survey
    // ends south of College it is also the visible shoulder beside the
    // footway. Keep its actual triangles just where the base is walkable.
    const verge = Math.abs(z - 0.054) < 1e-5 && z === w && w === h;
    if (verge && (Math.min(y,v,n) > -431 || Math.max(x,u,m) < 478 || Math.min(x,u,m) > 611)) return;
    const twice = (u - x) * (n - y) - (m - x) * (v - y);
    // A valid tessellation either side of a narrow longitudinal seam
    // can have much less than 10 cm² of area (Sappers Lane). Rasterise
    // every supported, upward asphalt or footway face. Keep the slope, furniture,
    // background and wall tests independent of its triangle size.
    const surface = (material === 0 && paving[layer]) ||
      Math.abs(material - .0213) < 1e-6 || Math.abs(material - .0214) < 1e-6;
    if (terrace ? Math.abs(twice)<.002 : twice<(surface ? .000002 : .002)) return;
    const sx = ((w - z) * (n - y) - (h - z) * (v - y)) / twice;
    const sy = ((h - z) * (u - x) - (w - z) * (m - x)) / twice;
    if (sx * sx + sy * sy > 1.15) return;
    if (y > v) {
      [x, u] = [u, x];
      [y, v] = [v, y];
      [z, w] = [w, z];
    }
    if (v > n) {
      [u, m] = [m, u];
      [v, n] = [n, v];
      [w, h] = [h, w];
    }
    if (y > v) {
      [x, u] = [u, x];
      [y, v] = [v, y];
      [z, w] = [w, z];
    }
    const first = Math.max(1, Math.ceil((y + 460) * R)),
      last = Math.min(H - 2, Math.floor((n + 460) * R));
    for (let j = first; j <= last; j++) {
      const q = j / R - 460;
      const edge = x + (m - x) * ((q - y) / (n - y));
      const other = q < v || v === n ? x + (u - x) * ((q - y) / (v - y)) : u + (m - u) * ((q - v) / (n - v));
      const l = Math.max(1, Math.ceil((Math.min(edge, other) + westOffset) * R - 1e-6));
      const r = Math.min(W - 2, Math.floor((Math.max(edge, other) + westOffset) * R + 1e-6));
      const offset = j * W;
      if (verge) {
        if (q <= -431 && r >= vergeWest && l <= vergeEast)
          verges.push([offset + Math.max(l, vergeWest), offset + Math.min(r, vergeEast)]);
        continue;
      }
      let a = Math.round((z + sy * (q - y)) * 200) + 76;
      for (let i = l; i <= r; i++) {
        if (sx) a = Math.round((z + sy * (q - y) + sx * (i / R - westOffset - x)) * 200) + 76;
        if (terrace) {
          const zTop = 171 + Math.round((z + sy * (q - y) + sx * (i / R - westOffset - x) - 0.72) * 100);
          floor[offset + i] = Math.max(floor[offset + i], zTop);
        } else if (a > floor[offset + i] && a < 140) floor[offset + i] = a;
      }
    }
  });
  // Keep the original footprint. A zero cell is outside the playable
  // surface even if the background polygon extends across it.
  const shoulder = Math.round(0.054 * 200) + 76;
  for (const [a,b] of verges)
    for (let i=a; i<=b; i++) if (floor[i] && floor[i]<shoulder) floor[i]=shoulder;
  return floor;
}

// Clip upright triangles at several elevations. This respects walls under
// arches, glazed doors, columns, rails and sloping stair approaches, while
// leaving paving joints, curbs, signs above head height and roof lines clear.
function upright(mesh, visit) {
  triangles(mesh, visit, true);
  if (!mesh.grove) return;
  for (const t of mesh.grove.placements) {
    if (!t.solid || t.origin.z > 8.8) continue;
    const { x: a, y: b, z: c } = t.origin;
    const s = Math.sin(t.yaw) * t.scaleXY,
      r = Math.cos(t.yaw) * t.scaleXY;
    const h = t.scaleZ;
    triangles(
      { core: mesh.grove.high[t.model] },
      (x, y, z, u, v, w, m, n, k) => {
        visit(
          a + x * r - y * s,
          b + x * s + y * r,
          c + z * h,
          a + u * r - v * s,
          b + u * s + v * r,
          c + w * h,
          a + m * r - n * s,
          b + m * s + n * r,
          c + k * h,
        );
      },
      true,
    );
  }
}

function slices(mesh, plot) {
  upright(mesh, (x, y, z, u, v, w, m, n, h) => {
    const rise = Math.max(z, w, h) - Math.min(z, w, h);
    if (
      rise < 0.012 ||
      (rise < 0.214 && Math.max(Math.abs(u - x), Math.abs(m - x), Math.abs(v - y), Math.abs(n - y)) < 0.85)
    )
      return;
    const ex = u - x,
      ey = v - y,
      ez = w - z,
      fx = m - x,
      fy = n - y,
      fz = h - z;
    const normal = ex * fy - ey * fx;
    if (normal * normal > 0.39 * ((ey * fz - ez * fy) ** 2 + (ez * fx - ex * fz) ** 2)) return;
    if (z > w) {
      [x, u] = [u, x];
      [y, v] = [v, y];
      [z, w] = [w, z];
    }
    if (w > h) {
      [u, m] = [m, u];
      [v, n] = [n, v];
      [w, h] = [h, w];
    }
    if (z > w) {
      [x, u] = [u, x];
      [y, v] = [v, y];
      [z, w] = [w, z];
    }
    // The old global cut at 3.92 m missed torso-height intersections on
    // the raised Daniels walks (summit 6.7 m), planted banks and bridge.
    // Only subdivide the upper spans where the ground can actually rise.
    let ceiling = 3.92;
    if (h > ceiling) {
      const l = Math.min(x, u, m),
        r = Math.max(x, u, m);
      const b = Math.min(y, v, n),
        t = Math.max(y, v, n);
      if (l < 438 && r > 395 && b < 340 && t > 228) ceiling = 6.7;
      else if (l < 194 && r > 94 && b < -132 && t > -179) ceiling = 8.8;
      else if (l < 809 && r > 767 && b < 566 && t > 284) ceiling = 5.4;
      else if (l < 858 && r > 812 && b < 80 && t > -65) ceiling = 6.5;
    }
    const low = Math.max(z, -0.23),
      high = Math.min(h, ceiling);
    if (low >= high) return;
    const count = Math.ceil((high - low) / 0.46);
    for (let i = 0; i < count; i++) {
      const level = low + ((i + 0.5) * (high - low)) / count;
      const a = (level - z) / (h - z),
        b = level < w ? (level - z) / (w - z) : (level - w) / (h - w);
      plot(
        x + (m - x) * a,
        y + (n - y) * a,
        level < w ? x + (u - x) * b : u + (m - u) * b,
        level < w ? y + (v - y) * b : v + (n - v) * b,
        level,
      );
    }
  });
}

// Analytical grades are needed in the original individually authored blocks.
// Code 255 explicitly defers to that surface function at runtime.
function markOriginal(floor, paths) {
  const amended=amendedGround(paths);
  for (let j = 1, k = W; j < H - 1; j++, k += W) {
    const y = j / R - 460;
    for (let i = 1; i < W - 1; i++) {
      const index = i + k;
      const x = i / R - westOffset;
      // The normal terrain pass accepts low slabs only. At Queen's
      // Park the old ground survey is clipped away and the real slope
      // is well above .31. Restore its analytical grade before solving
      // walls, railings and guide reachability on the normal grid.
      if(x>829 && x<848 && y> -64 && y<79 && crescentApproach(x,y)){
        floor[index]=authored;
        continue;
      }
      // The six steps at 25 Grosvenor reach the same landing as the
      // parallel ramp. The floor pass only sees the sidewalk underneath.
      if (y > -230.7 && y < -217.6 && x > 1449.5 && x < 1461.4 && eastLevel(x, y) !== null) {
        floor[index] = authored;
        continue;
      }
      if (x < -40 || x >= 1400 || y > 710 || (y > 614 && y < 644 && Math.abs(y - axisAt(x)) < 8)) continue;
      if ((x >= 163 && x <= 261.5 && y >= 213 && y <= 291 && westLevel(x,y) !== null) ||
          (nearTrinity(x,y) && trinityLevel(x, y) !== null) ||
          (civicLevel(x,y) !== null) ||
          (x > 775 && x < 816 && y > 394 && y < 408 && walkLevel(x, y) !== null) ||
          (vicLandingLevel(x, y) !== null) ||
          (x > 1046 && x < 1081 && y > 366 && y < 392 && oldVicLevel(x, y) !== null) ||
          parkWestLevel(x, y) !== null ||
          (x > 1081 && x < 1092 && y > 326 && y < 332 && prattLevel(x, y) !== null) ||
          (x > 985 && x < 991 && y > 501 && y < 505 && annesleyLevel(x, y) !== null) ||
          (x > 1072 && x < 1077 && y > 108 && y < 111 && masonLevel(x, y) !== null) ||
          collegeWestLevel(x, y) !== null ||
          robartsLevel(x, y) !== null ||
          circleLevel(x, y) !== null ||
          (x > 927 && x < 952 && legislativeSteps(x, y) !== null) || (y > 521 && bloorSteps(x, y) !== null)) {
        floor[index] = authored;
        continue;
      }
      if (x > 176 && x < 208 && y > -187 && y < -174 && danielsApron(x, y) !== null) {
        floor[index] = authored;
        continue;
      }
      if (x > 95 && x < 193 && y > -177.4 && y < -133.18 && danielsBank(x, y) > 0.006) {
        floor[index] = 252;
        continue;
      }
      if (x >= 1117.44 && x <= 1119.88 && y > 365.96 && y < 370.25) {
        floor[index] = 109;
        continue;
      }
      if (x > 325 && x < 446 && y > 10 && y < 30 && courtLevel(x, y) !== null) {
        floor[index] = authored;
        continue;
      }
      // The new Harbord deck, footways and mews supersede the low
      // background skirt, including the old sidewalks across its mouths.
      if (x > -5.62 && x < 196.41 && y > 158.25 && y < 274.24 && floor[index] >= 99) continue;
      // A newly recut surface has no legacy override. Keep the measured
      // height and the independent wall raster instead of guessing a floor.
      if (amended && amended[index>>>3] & (1<<(index&7)) && floor[index]) continue;
      if (floor[index] >= 171) continue;
      if (paths[index]) {
        floor[index] = paths[index];
        continue;
      }
      // The sunken Willcocks lawn ends at the south wall of Sidney.
      // North of it keep the modeled yard instead of extending that
      // lawn to the service court at y=118. Steps still use northLevel.
      if (x >= 364 && x < 425 && y > 30 && y < 211 && floor[index]) continue;
      if (
        ((x >= -8 && x <= 606 && y >= -420 && y < 211) ||
          (y >= 614 && y <= 646 && x > 470 && x < 980) ||
          (x >= 680 && x <= 750 && y >= -192 && y < -166) ||
          (x >= 792 && x <= 808 && y >= 261 && y <= 274)) &&
        playable(x, y)
      )
        floor[index] = authored;
    }
  }
}

function wallField(mesh, floor) {
  const wall = new Uint8Array(floor.length);
  const radius = R * bodyRadius;
  // Limit the high-cost analytic queries to cells touched by actual geometry.
  const heights = new Map();
  slices(mesh, (x, y, u, v, z) => {
    x = (x + westOffset) * R;
    y = (y + 460) * R;
    u = (u + westOffset) * R;
    v = (v + 460) * R;
    const dx = u - x,
      dy = v - y,
      length = dx * dx + dy * dy;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
    for (let i = 0; i <= steps; i++) {
      const a = x + dx * (i / steps),
        b = y + dy * (i / steps);
      const start = Math.max(0, Math.ceil(a - 1.6)),
        end = Math.min(W - 1, Math.floor(a + 1.6));
      for (let j = Math.max(0, Math.ceil(b - 1.6)); j <= Math.min(H - 1, Math.floor(b + 1.6)); j++) {
        const offset = j * W;
        for (let k = start; k <= end; k++) {
          const p = offset + k;
          if (wall[p] || !floor[p]) continue;
          const t = length > 0 ? clamp(((k - x) * dx + (j - y) * dy) / length, 0, 1) : 0;
          if ((x + dx * t - k) ** 2 + (y + dy * t - j) ** 2 > radius * radius) continue;
          const X = k / R - westOffset,
            Y = j / R - 460;
          let g = (floor[p] - 76) * 0.005;
          if (floor[p] >= 171 && floor[p] <= 250) g = 0.72 + (floor[p] - 171) * 0.01;
          else if (
            floor[p] >= 251 ||
            (X > 762 && X < 808 && Y > 285 && Y < 565) ||
            (X > 532 && X < 536 && Y > -147 && Y < -141) ||
            (X > 818 && X < 857 && Y > -63 && Y < 80) ||
            (X > 120 && X < 570 && Y > -62 && Y < 211) ||
            (X > 638.61 && X < 644.83 && Y > -2.28 && Y < 17.18) ||
            (X > 669 && X < 673 && Y > 0 && Y < 4) ||
            (X > 563 && X < 618 && Y > -217 && Y < -162) ||
            (X > 510 && X < 715 && Y > -391 && Y < -377)
          ) {
            g = heights.get(p);
            if (g === undefined) {
              g = surface(X, Y, undefined, floor[p]);
              heights.set(p, g);
            }
          }
          if (z > g + 0.34 && z < g + 1.72) wall[p] = 1;
        }
      }
    }
  });
  return wall;
}

// Keep the hand-measured collider rectangles for tree trunks, furniture,
// static vehicles, etc. Reject areas sealed by either geometry or a collider.
function markBoxes(boxes, wall) {
  for (const { left: l, right: r, bottom: b, top: t } of boxes) {
    const start = Math.max(0, Math.ceil((l + westOffset - bodyRadius) * R));
    const end = Math.min(W - 1, Math.floor((r + westOffset + bodyRadius) * R));
    for (
      let j = Math.max(0, Math.ceil((b + 460 - bodyRadius) * R));
      j <= Math.min(H - 1, Math.floor((t + 460 + bodyRadius) * R));
      j++
    ) {
      const y = j / R - 460;
      for (let i = start; i <= end; i++) {
        const x = i / R - westOffset;
        if ((x - clamp(x, l, r)) ** 2 + (y - clamp(y, b, t)) ** 2 < bodyRadius ** 2) wall[j * W + i] = 1;
      }
    }
  }
}

// Flood horizontal spans. A narrow cut in a building shell can be a real
// doorway, so never subtract the roof projection or a bounding rectangle.
function connected(floor, wall, start, width) {
  const stack = [start];
  const free = (i) => (!floor || floor[i]) && !wall[i];
  while (stack.length) {
    let i = stack.pop();
    if (!free(i)) continue;
    while (free(i - 1)) --i;
    let north = false,
      south = false;
    for (; free(i); ++i) {
      wall[i] = 2;
      if (free(i + width)) {
        if (!north) stack.push(i + width);
        north = true;
      } else north = false;
      if (free(i - width)) {
        if (!south) stack.push(i - width);
        south = true;
      } else south = false;
    }
  }
}

export function campusAccess(mesh, paths, stops, trunks=[]) {
  const paving=resolvePaving(mesh);
  console.log('Paving interfaces',paving.length,paving.reduce((a,b)=>a+b.removed,0).toFixed(4),'m² reconciled');
  const floor = floors(mesh);
  // West of the original grade raster. The 25 Brunswick canopy is
  // passable between columns. The added south school range is solid.
  for (const [left,right,bottom,top] of [[-132,-124,-319,-303],[-370,-295,225,282],[-583,-546,-416,-389]]) {
    for (let j=(bottom+460)*R;j<=(top+460)*R;j++) {
      for (let i=(left+westOffset)*R;i<=(right+westOffset)*R;i++) {
        const solid=brunswickSolid(i/R-westOffset,j/R-460);
        if (solid!==undefined) floor[j*W+i]=solid ? 0 : 56;
      }
    }
  }
  markOriginal(floor, paths);
  console.log('Trunk barriers',trunkBarriers(mesh,(x,y,z)=>{
    const u=Math.round((x+westOffset)*R),v=Math.round((y+460)*R);
    const cell=u>=0&&u<W&&v>=0&&v<H ? floor[v*W+u] : 0;
    return surface(x,y,z,cell);
  },(box,x,y)=>{
    // Architectural passages intentionally override obsolete building
    // hulls. Preserve the independent living trees inside these openings.
    const open=(a,b)=>(westPassage(a,b)??corePassage(a,b)??parkPassage(a,b)??eastPassage(a,b))===false;
    if(open(x,y)||open(x-.3,y)||open(x+.3,y)||open(x,y-.3)||open(x,y+.3))trunks.push(box);
  }));
  const wall = wallField(mesh, floor);
  markBoxes(mesh.boxes, wall);
  for (const { pose: p } of stops)
    connected(floor, wall, Math.round((p.y + 460) * R) * W + Math.round((p.x + westOffset) * R), W);
  let available = 0;
  for (let k = 0; k < wall.length; k++) {
    if (wall[k] !== 2) floor[k] = 0;
    else ++available;
  }
  console.log('Campus free ground', Math.round(available / R ** 2), 'm² on the 1/6 m grid');
  return floor;
}

// Dundas occupies a smaller, denser area. Merge the surveyed wall pixels
// into ordinary collider rectangles, reusing the existing site format and
// avoiding an extra runtime terrain packet. Radius is applied once, in
// barriers.js. The wall pixels have no artificial clearance padding.
export function streetAccess(mesh, stops) {
  console.log('Trunk barriers',trunkBarriers(mesh,street));
  const paving=resolvePaving(mesh);
  console.log('Paving interfaces',paving.length,paving.reduce((a,b)=>a+b.removed,0).toFixed(4),'m² reconciled');
  const R = 16,
    // Cover Paul Lane and the full Queen block through Drom Taberna.
    left = -293,
    bottom = -716,
    // The joined market remains accessible east to world X=520.
    // The previous local X=274 stopped midway through Beverley Lane.
    width = (368 - left) * R,
    height = 841 * R;
  const walls = new Uint8Array(width * height);
  slices(mesh, (x, y, u, v, z) => {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x - u), Math.abs(y - v)) * R));
    for (let i = 0; i <= steps; i++) {
      const a = x + (u - x) * (i / steps),
        b = y + (v - y) * (i / steps);
      const k = Math.round((a - left) * R),
        j = Math.round((b - bottom) * R);
      if (k < 0 || j < 0 || k >= width || j >= height || walls[k + j * width]) continue;
      const g = street(a, b);
      if (z > g + 0.34 && z < g + 1.72) walls[k + j * width] = 1;
    }
  });
  // Seed the same span fill as the campus on the detailed shopfront
  // mask. Exclude enclosed shells even for direct map probes, without
  // blocking through lanes or imposing a box around an entire footprint.
  function boxes(state) {
    for (const b of mesh.boxes) {
      const l = Math.max(0, Math.ceil((b.left - left) * R)),
        r = Math.min(width - 1, Math.floor((b.right - left) * R));
      if (l > r) continue;
      const start = Math.max(0, Math.ceil((b.bottom - bottom) * R)),
        end = Math.min(height - 1, Math.floor((b.top - bottom) * R));
      for (let j = start; j <= end; j++) walls.fill(state, l + j * width, r + j * width + 1);
    }
  }
  boxes(1);
  walls.fill(1, 0, width);
  walls.fill(1, width * (height - 1));
  for (let k = 0; k < walls.length; k += width) walls[k] = walls[k + width - 1] = 1;
  for (const { pose: p } of stops)
    connected(null, walls, Math.round((p.y - bottom) * R) * width + Math.round((p.x - left) * R), width);
  for (let k = 0; k < walls.length; k++) walls[k] = walls[k] === 2 ? 0 : 1;
  // The sentinel ring bounds flood fill only. Never export it into a
  // through street, including when the next block lives in the campus frame.
  walls.fill(0, 0, width);
  walls.fill(0, width * (height - 1));
  for (let k = 0; k < walls.length; k += width) walls[k] = walls[k + width - 1] = 0;
  boxes(0);
  shopSills(mesh,triangles,{walls,width,left,bottom,R});
  const first = mesh.boxes.length;
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      const p = i + j * width;
      if (!walls[p]) continue;
      let n = 1;
      while (i + n < width && walls[p + n]) ++n;
      let k = j;
      next: while (k + 1 < height) {
        for (let t = 0; t < n; t++) if (!walls[(k + 1) * width + i + t]) break next;
        ++k;
      }
      for (let y = j; y <= k; y++) walls.fill(0, y * width + i, y * width + i + n);
      mesh.boxes.push({
        left: left + i / R,
        bottom: bottom + j / R,
        right: left + (i + n - 1) / R,
        top: bottom + k / R,
      });
      i += n - 1;
    }
  console.log('Dundas wall segments', mesh.boxes.length - first);
}
