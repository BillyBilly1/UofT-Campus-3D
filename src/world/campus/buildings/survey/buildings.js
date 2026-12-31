import { robertCollege, robertRoof } from './robert-college.js';
import { retailBase } from './the-college.js';
import { oslerHall, oslerRoof } from './huron-455.js';
import { walmerPlace, walmerCap } from './walmer-place.js';
import { sussexElevation, sussexRoofs, mews, condoApron } from './sussex-west.js';
import { rossHouse, rossRoof } from './gage.js';
import { oneTerraceWall } from './campus-one.js';
import {lanes} from '../bay-east/lanes.js';
import {bayNorth} from '../bay-east/north.js';
import {baySouth} from '../bay-east/residences.js';
import {miningCourt,miningRoof,haultain,haultainRoof,mechanical,mechanicalRoof} from '../charles/engineering-court.js';
import {stewart,stewartRoof} from '../charles/stewart.js';
import { residence as oldLoretto } from '../park-east/thomas.js';
import { annesley, annesleyRoof } from '../park-east/annesley.js';
import { prattStairs, birgeRidge } from '../park-east/library.js';
import { parkProjects } from '../park-east/colleges.js';
// The top surfaces and footprints remain in the survey. Dispatch the
// corresponding perimeter exactly once, ahead of the six generic bay styles.
import { group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { Front } from '../context-skin.js';
import { donnelly, medical } from './modern.js';
import { rosebrugh, roseRoof } from '../park-west/rosebrugh.js';
import { clinical, clinicalRoof } from '../park-west/clinical.js';
import { clubhouse, clubRoof } from '../park-west/york-club.js';
import { stationWing, busLoop, westStation, westStationRoof } from '../park-west/bedford-station.js';
import { faculty, facultyRoof } from '../park-west/factor.js';
import { hilda, hildaRoof } from '../park-west/hilda.js';
import { munk, munkRoof } from '../park-west/munk.js';
import { pavilion, pavilionRoof } from '../park-west/pavilion.js';
import { enrolment, enrolmentRoof } from '../park-west/enrolment.js';
import { larkin, larkinRoof } from '../park-west/larkin.js';
import { oise, oiseBuilding } from '../park-west/oise.js';
import { hart, hartCourt } from '../park-west/hart.js';
import { wycliffe, wycliffeRoof } from '../park-west/wycliffe.js';
import { library, libraryCourt, jackman, lawRoof } from '../park-west/law.js';
import { johnson, musicRoof } from '../park-west/music.js';
import { gardiner, gardinerRoof } from '../park-west/gardiner.js';
import { pratt, kelly, bader } from './institutions.js';
import { flavelle, flavelleRoof } from '../park-west/flavelle.js';
import { falconer, falconerRoof } from '../park-west/falconer.js';
import { massey, masseyRoof } from '../park-west/massey.js';
import { emmanuel, fitzgerald } from './heritage.js';
import { galbraith, galbraithRoof } from './galbraith.js';
import { collegeLabProjects } from './college-labs.js';
import { fleming, flemingRoof } from './fleming.js';

import { residence, tartu, miles, flahiff, health, humanities, studentCentre } from './colleges.js';

import { athletics, athleticsFinish } from './athletics.js';
import { naylor, exams, addison, alumni, continuing } from './faculties.js';

export const projects = [
  ...baySouth, ...bayNorth, ...lanes,
  ['罗伯特街与学院街北排 · Robert and College / Grant Building and former theatre',robertCollege,[138884],robertRoof],
  ['学院街297与301号大统华及银行 · The College / supermarket and bank',retailBase,[140449]],
  ['休伦街455号 · Osler Hall / New Hope Fellowship',oslerHall,[359874,359875],oslerRoof],
  ['沃尔默广场公寓与裙房后翼 · Walmer Place / tower and Bloor service courts',walmerPlace,[359927,359928],walmerCap],
  ['萨塞克斯大道57至65号 · Sussex Avenue paired houses and solar roof',sussexElevation,[138004,137934,138230],sussexRoofs],
  ['萨塞克斯巷156号 · Sussex Mews coach house',mews,[138279]],
  ['学院街公寓南露台 · The College / south service terrace',condoApron,[140450]],
  ['机械工程楼 · Mechanical Engineering Building / limestone clock tower and laboratories', mechanical,[138659,138660,138661,138662,138663,138664,138666,138667,138669],mechanicalRoof],
  ['霍尔坦楼 · Haultain Building / brick laboratory and enclosed bridge',haultain,[138665,138668],haultainRoof],
  ['矿业楼北院 · Lassonde Mining / north court and gabled roof',miningCourt,[138670,138671,138672,138673],miningRoof],
  ['二百周年纪念馆 · Louis B. Stewart Observatory / Bicentennial House', stewart,[138594,138595],stewartRoof],
  ['Bora Laskin Law Library / limestone fins and stepped forecourt', library, [138571, 138573, 138574], libraryCourt],
  ['Donnelly Centre / interrupted glass tower', donnelly, [137744]],
  ['Jackman Law Building / limestone screens', jackman, [138575, 138576, 138577, 138578], lawRoof],
  ['Medical Sciences / concrete ribs and west wing', medical, [138698, 138699, 138708]],
  ['Gardiner Museum / framed gallery and terrace', gardiner, [139291], gardinerRoof],
  [
    'Edward Johnson Building / recital hall frontage',
    johnson,
    [138563, 138564, 138565, 138566, 138567, 138568, 138569, 138570],
    musicRoof,
  ],
  ['E. J. Pratt Library / stone book stack and clerestory', pratt, [137702], prattStairs],
  ['John M. Kelly Library / precast hoods', kelly, [139181, 139182, 139183]],
  ['Isabel Bader Theatre / lobby and auditorium', bader, [137704]],
  ['Lillian Massey Building / Queen’s Park portico', massey, [137699], masseyRoof],
  ['Flavelle House / brick hall and portico', flavelle, [138572], flavelleRoof],
  ['Falconer Hall / gables and chimneys', falconer, [137748], falconerRoof],
  ['Annesley Hall / dormers facing Queen’s Park', annesley, [139293], annesleyRoof],
  ['Emmanuel College / stone bays and battlements', emmanuel, [139274], birgeRidge],
  [
    'FitzGerald Building / College Street laboratories',
    fitzgerald,
    [138674, 138675, 138676, 138677, 138678, 138679, 138680, 138681, 138682],
  ],
  ...collegeLabProjects,
  ['34 Ross Street / former residence', rossHouse, [140974], rossRoof],
  ['CampusOne / glazed east dining room and stepped south lane', oneTerraceWall, [141679,141680,141682,141683,141686,141687]],
  ['Galbraith Building / St George, engineering court and plant', galbraith, [138635], galbraithRoof],
  ['Sandford Fleming / eastern engineering wings', fleming, [138633, 138634, 138638, 138639], flemingRoof],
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
  ['Loretto College / residence on St Mary', oldLoretto, [139789, 139790, 139791, 139792, 139211, 139788, 139793]],
  ['Health Sciences Building / 155 College', health, [140866, 141667]],
  ['Jackman Humanities Building / former Medical Arts', humanities, [359876, 359878, 359879, 359880, 359881, 359882]],
  ['Warren Stevens Building / Athletic Centre on Harbord', athletics, [138815, 138821], athleticsFinish],
  ['C. David Naylor Building / corner balcony', naylor, [138328, 138329, 138683, 138684]],
  ['School of Continuing Studies / glazed canopy at 158 St George', continuing, [138502]],
  ['Central Exams Facility / McCaul factory piers', exams, [140865, 141669, 141670, 141668, 141671]],
  ['Margaret Addison Hall / garden residence', addison, [138321, 139295]],
  ['Muzzo Family Alumni Hall / stone wings', alumni, [139167, 139168, 139169, 139170]],
  ['Wycliffe College / Hoskin entrance, chapel and lodge', wycliffe, [138593, 137770], wycliffeRoof],
  ['Hart House / quadrangle, north lane, pool and gymnasium', hart, [138588, 138589, 138590, 138591], hartCourt],
  ['Medical Sciences / service court, stair cores and Gerstein link', clinical, [138686, 138695, 138700, 138706, 138709, 138704, 138710], clinicalRoof],
  ['Rosebrugh Building / arcaded wall and Donnelly atrium', rosebrugh, [137741], roseRoof],
  ['Ontario Institute for Studies in Education / podium and folded lights', oise, [360519], oiseBuilding],
  ['Factor-Inwentash Faculty of Social Work / McColl-Frontenac Building', faculty, [356905], facultyRoof],
  ['The York Club / Bloor and St George', clubhouse, [359583, 359584], clubRoof],
  ['St George Station / St George Street curved entrance', westStation, [359582], westStationRoof],
  ['St George Station / Bedford Road entrance and bus loop', stationWing, [359578], busLoop],
  ['Gerald Larkin Building / George Ignatieff Theatre and south piers', larkin, [138547, 138548], larkinRoof],
  ['St Hilda’s College / Devonshire Place portico and mansard', hilda, [138533, 138534, 138535, 138536, 138537, 138538, 138539], hildaRoof],
  ['Devonshire House / Munk Centre and Graham Library', munk, [138544, 138545, 138546], munkRoof],
  ['Varsity Pavilion / south track and precast gallery', pavilion, [138554, 138555], pavilionRoof],
  ['Enrolment Services / copper gable and corner turret', enrolment, [360520, 360521], enrolmentRoof],
  ...parkProjects,
];
const lookup = new Map();
for (const project of projects) for (const id of project[2]) {
  if (lookup.has(id)) throw Error('Two survey owners for ' + id + ': ' + lookup.get(id)[0] + ' / ' + project[0]);
  lookup.set(id, project);
}
const key = (r) =>
  r
    .slice(0, 4)
    .map((v) => Math.round(v * 100))
    .join('/');

// Two adjacent structures share an outline at different heights. Keep the
// taller exposure, retaining all free edges of the lower building.
export function selectProject(r) {
  const [x, y, u, v, , , , , id] = r;
  if (id === 141686 && Math.abs(x-205.5)<.1 && Math.abs(u-205.5)<.1) return; // Spadina collegeService
  if (id === 138699 && y > -187 && u < x) return;
  if (id === 138639 && Math.max(x, u) < 561.5) return lookup.get(138635); // shared Galbraith / Fleming perimeter
  if (id === 139292 && Math.max(x, u) < 1012 && Math.min(y, v) > 477) return lookup.get(139293);
  return lookup.get(id);
}

export function surveyedBuildings(rows, frontage) {
  for (const project of projects) {
    const [name, emit, , finish] = project,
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
    // Keep the roof, stairs and outbuildings with their own model in the studio.
    finish?.();
  }
}
