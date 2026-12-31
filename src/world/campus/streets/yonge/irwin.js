import { surveyCuts } from '../survey-cuts.js';
// The skewed Irwin frontage is supplied by Charles. Match its asphalt and
// curb grades to the corresponding edges of the Yonge return survey.
import { v, quad } from '../../buildings/bloor/detail.js';
import { mask } from '../axis/joins.js';
import { origin, along, across, start, finish, south, north } from '../../../../simulation/campus/irwin.js';
const p = (s,d,z=0) => origin.add(along.scale(s)).add(across.scale(d)).add(v(0,0,z));
function panel(left,right,lo,hi,z,h) {
  return [p(start,left,z),p(finish,lo,h),p(finish,hi,h),p(start,right,z)];
}
const existing = s => mask([p(s,-7.04),p(start,-7.04),p(start,7.04),p(s,7.04)]);
const transition = mask(panel(-7.04,7.04,south-1.94,north+1.94,0,0));
// Include the municipal Bay arm. Previously the backing slab at .180
// crossed its whole throat west of the Charles deck.
const bayArm = surveyCuts(1345,238,1411.3,270);
const crossing=mask([v(1407.658,166.61),v(1414.342,166.61),v(1414.342,296.06),v(1407.658,296.06)]);
export const irwinBed = [...bayArm,crossing,existing(0),transition];
// Leave the separate west intersection and its cross street intact.
export const irwinReturn = [...bayArm,existing(10),transition];
export function irwinApron(road,walk,kerb) {
  quad(...panel(-3.94,3.94,south,north,.131,.201),road);
  for (const s of [-1,1]) {
    const a = s*3.94, b = s<0?south:north;
    const surface = (l,r,lo,hi,z,h,m) => {
      const vertices = panel(l,r,lo,hi,z,h);
      quad(...(s>0?vertices:vertices.reverse()),m);
    };
    surface(a,a+s*.23,b,b+s*.12,.192,.308,kerb);
    surface(a+s*.23,s*7.04,b+s*.12,b+s*1.94,.176,.292,walk);
    const face = [p(start,a,.131),p(finish,b,.201),p(finish,b,.308),p(start,a,.192)];
    quad(...(s>0?face:face.reverse()),kerb);
  }
}
