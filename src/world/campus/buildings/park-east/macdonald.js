// Each of the four office blocks meets the galleries at a different
// level. The tall central hall stands above the perimeter sedum roofs.
import { group } from './common.js';
import { bayPlaza } from '../quad/park/mac-plaza.js';
import { galleries } from '../quad/park/mac-hall.js';
import { livingRoofs } from '../quad/park/mac-canopy.js';
import { innerGarden,gardenFronts } from '../quad/park/mac-gardens.js';

export { hepburn } from '../quad/park/hepburn.js';
export { ferguson } from '../quad/park/ferguson.js';
export { hearst } from '../quad/park/hearst.js';
export { mowat } from '../quad/park/mowat.js';

export function macdonald() {
  group('Macdonald Block / two-storey glass podium and roof gardens');
  livingRoofs();
  group('麦克唐纳楼南北门廊与连廊接口 · Macdonald garden fronts and Whitney joint');
  galleries();
  innerGarden();
  gardenFronts();
  bayPlaza();
}
