import { lower } from '../../downtown/blocks/hydro-cut.js';
import { medicalReturns } from '../../../../simulation/campus/medical-returns.js';
import { sickKidsRings } from '../../../../simulation/campus/sickkids-plan.js';
// Accessible public space stops at the doors. Canopies and raised walkways
// never participate in the footprint union. Existing MaRS and Hydro Place
// need the southern ends of their footprints beyond Campus' old survey cut.
import {survey} from './survey.js';
import { baySouthRings } from '../../../../simulation/campus/bay-south-return.js';
const rect=(x,y,u,w)=>[[x,y],[x,w],[u,w],[u,y]];
export const rings = Object.values(survey).filter(p=>p[3]).map(p=>p===survey.intact?lower:p[1]).concat([
  ...baySouthRings, ...medicalReturns, ...sickKidsRings,
  rect(903.21,-578.21,913.63,-584.38),
  rect(980.18,-617.94,981.58,-621.37),
  rect(985.08,-572.6,986.12,-579.78),
  rect(990.01,-722.54,990.94,-730.09),
  rect(993.64,-706.73,995.04,-716.11),
  rect(995.1,-752.41,997.08,-764.02),
  rect(923.86,-636.43,924.41,-637.01),
  rect(924.51,-675.26,925.1,-675.84),
  rect(925.51,-587.53,927.11,-588.81),
  rect(925.69,-592.97,927.23,-594.28),
  rect(924.08,-823.36,925.45,-824.66),
  rect(924.26,-866.07,925.67,-867.37),
  rect(925.19,-846.14,926.38,-847.46),
  rect(894.64,-866.44,895.84,-867.66),
  rect(894.19,-822.78,895.4,-823.98),
]);
export const stops=[
 ['马尔斯中心大学大道661号','MaRS West Tower at 661 University',1004.46,-406.89,-1.408,.449],
 ['玛嘉烈公主癌症中心','Princess Margaret Cancer Centre',964.86,-548.56,-2.64,.38],
 ['多伦多综合医院','Toronto General Hospital',972.13,-571.72,.191,.267],
 ['西奈山医院','Mount Sinai Hospital',969.11,-666.03,2.91,.32],
 ['多伦多康复研究所','Toronto Rehab University Centre',954.8,-764.51,2.71,.25],
 ['多伦多儿童医院','The Hospital for Sick Children',982.45,-714.18,-.813,.219],
 ['大学大道与榆树街','University Avenue at Elm Street',936.83,-816.35,-.35,.28],
 ['多大康复科学楼','U of T Rehabilitation Sciences Building',956.3,-887.35,-2.81,.36],
 ['大学大道488号','The Residences of 488 University Avenue',971.9,-970.8,2.64,.67],
 ['邓达斯西街250号','250 Dundas Street West',871.6,-973.22,2.54,.17],
];

// Same baselines as the entrance geometry. Positive d is the street side.
export function medicalLevel(x,y) {
 if (x<842||x>942||y< -940||y> -535)return null;
 if(y< -587.35&&y> -594.51){
  const d=x-924.06-.018*(-590-y);
  if(d>=-.3&&d<=2.66)return 1.106;
  if(d>2.66&&d<4.77)return 1.106-.151*Math.floor((d-2.66)/.35);
 }
 if(y< -557.29&&y> -563.31){
  const d=x-922.88;
  if(d>=-2.4&&d<1.699)return .905-.142*Math.max(0, Math.ceil((d-.278)/.355));
 }
 if(y< -636.3&&y> -676.64){
  const t=-611.34-y, d=x-920.62-.01248*t;
  if(d<0||d>6.411)return null;
  if(d<=4.118)return .683;
  if(t>=56.74)return .694-.504*(t-56.74)/8.536;
  if(t>36.59&&t<46.142&&d<5.289)return .689-.166*Math.max(0,Math.ceil((d-4.505)/.392));
 }
 if(y< -747.29&&y> -750.81){
  const d=x-923.24;
  if(d>-.286&&d<2.001)return 1.172-.141*Math.max(0,Math.ceil((d-.116)/.314));
 }
 return null;
}
