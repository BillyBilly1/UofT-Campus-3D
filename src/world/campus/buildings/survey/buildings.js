// The top surfaces and footprints remain in the survey. Dispatch the
// corresponding perimeter exactly once, ahead of the six generic bay styles.
import { group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { Front } from '../context-skin.js';
import { donnelly, goldring, jackman, medical, rotman, woodsworth } from './modern.js';
import { gardiner, johnson, pratt, kelly, bader, innis } from './institutions.js';
import { massey, flavelle, falconer, newman, annesley, emmanuel, fitzgerald, fleming } from './heritage.js';

import { residence, tartu, miles, flahiff, loretto, health, humanities, studentCentre } from './colleges.js';

import { athletics, naylor, exams, addison, alumni, continuing } from './faculties.js';

export const projects = [
  ['Donnelly Centre / interrupted glass tower', donnelly, [137744]],
  ['Goldring Centre / Devonshire inclined glazing', goldring, [139680, 139681, 139685, 139686, 139687, 139688]],
  ['Woodsworth College Residence / tower and podium', woodsworth, [138508, 138509]],
  ['Jackman Law Building / limestone screens', jackman, [138575, 138576, 138577, 138578]],
  [
    'Rotman School of Management / bronze entrance box',
    rotman,
    [139694, 139698, 139699, 139700, 139701, 139702, 139703],
  ],
  ['Medical Sciences / concrete ribs and west wing', medical, [138698, 138699, 138708]],
  ['Gardiner Museum / framed gallery and terrace', gardiner, [139291]],
  [
    'Edward Johnson Building / recital hall frontage',
    johnson,
    [138563, 138564, 138565, 138566, 138567, 138568, 138569],
  ],
  ['E. J. Pratt Library / stone book stack and clerestory', pratt, [137702]],
  ['John M. Kelly Library / precast hoods', kelly, [139181, 139182, 139183]],
  ['Isabel Bader Theatre / lobby and auditorium', bader, [137704]],
  ['Innis College / red brick street wing', innis, [138480, 138482, 138483, 138484]],
  ['Lillian Massey Building / Queen’s Park portico', massey, [137699]],
  ['Flavelle House / brick hall and portico', flavelle, [138572]],
  ['Falconer Hall / gables and chimneys', falconer, [137748]],
  ['Newman Centre / St George turret', newman, [138543]],
  ['Annesley Hall / dormers facing Queen’s Park', annesley, [139293]],
  ['Emmanuel College / stone bays and battlements', emmanuel, [139274]],
  [
    'FitzGerald Building / College Street laboratories',
    fitzgerald,
    [138674, 138675, 138676, 138677, 138678, 138679, 138680, 138681, 138682],
  ],
  ['Sandford Fleming / eastern engineering wings', fleming, [138633, 138634, 138638, 138639]],
  ['Tartu College / horizontal bands facing Bloor', tartu, [360502, 360503, 360505, 360506, 360507]],
  ['Miles Nadal JCC / glazed corner on Spadina', miles, [138451, 138452, 138450, 138447, 138448]],
  [
    'Cardinal Flahiff Building / north loggia and Newman Hall Chapel',
    flahiff,
    [139185, 139187, 137731, 139186, 139184],
  ],
  [
    'Innis Residence / oriel and arch on St George',
    residence,
    [138330, 138331, 138332, 138526, 138527, 138528, 138529, 138530, 138531, 138532],
  ],
  ['Goldring Student Centre / Victoria College lobby', studentCentre, [139292, 139294]],
  ['Loretto College / residence on St Mary', loretto, [139790, 139791, 139792]],
  ['Health Sciences Building / 155 College', health, [140866, 141667]],
  ['Jackman Humanities Building / former Medical Arts', humanities, [359876, 359878, 359879, 359880, 359881, 359882]],
  ['Warren Stevens Building / Athletic Centre on Harbord', athletics, [138815]],
  ['C. David Naylor Building / corner balcony', naylor, [138328, 138329, 138683, 138684]],
  ['School of Continuing Studies / glazed canopy at 158 St George', continuing, [138502]],
  ['Central Exams Facility / McCaul factory piers', exams, [140865, 141669, 141670, 141668, 141671]],
  ['Margaret Addison Hall / garden residence', addison, [138321, 139295]],
  ['Muzzo Family Alumni Hall / stone wings', alumni, [139167, 139168, 139169, 139170]],
];
const lookup = new Map(projects.flatMap((project) => project[2].map((id) => [id, project])));
const key = (r) =>
  r
    .slice(0, 4)
    .map((v) => Math.round(v * 100))
    .join('/');

// Two adjacent structures share an outline at different heights. Keep the
// taller exposure, retaining all free edges of the lower building.
export function selectProject(r) {
  const [x, y, u, v, , , , , id] = r;
  if (id === 138699 && y > -187 && u < x) return;
  if (id === 138639 && Math.max(x, u) < 559) return; // Galbraith Hall
  if (id === 139292 && Math.max(x, u) < 1012 && Math.min(y, v) > 477) return lookup.get(139293);
  return lookup.get(id);
}

export function surveyedBuildings(rows, frontage) {
  for (const project of projects) {
    const [name, emit] = project,
      segments = rows.filter((row) => selectProject(row) === project);
    if (!segments.length) continue;
    group(name);
    const highest = new Map(),
      doors = new Map();
    for (const r of segments) {
      const edge = key(r);
      if (r[4] < 0) highest.set(edge, Math.max(highest.get(edge) ?? 0, r[5]));
      const entrances = frontage(r).points;
      if (entrances) doors.set(edge, entrances);
    }
    const seen = new Set();
    for (const r of segments) {
      const [x, y, u, v, z, h, , , id] = r;
      if (z < 0 && h < highest.get(key(r)) - 0.005) continue;
      const stamp = key(r) + '/' + z + '/' + h;
      if (seen.has(stamp)) continue;
      seen.add(stamp);
      const f = new Front(new V(u, v), new V(x, y));
      if (f.width < 0.01 || h - z < 0.01) continue;
      const points = (z < 0.26 ? (doors.get(key(r)) ?? []) : []).map((q) => f.width - q.station).sort((a, b) => a - b);
      emit(f, z, h, points, id);
    }
  }
}
