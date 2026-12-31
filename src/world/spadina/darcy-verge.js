import {churchTrees,baptistGarden} from './baptist-garden.js';
import {beverleyGround,beverleyTrees} from './beverley-verge.js';
import {beverleyBuildings} from '../campus/spadina-link/beverley.js';
import {shrubLine} from '../chinatown/spadina-south/border-leaves.js';
import {darcyBeds} from '../../simulation/darcy-beds.js';
// City of Toronto 2025 aerial and address plots. The wall/door stations of
// 84–102 line up with darcy-houses.js. The paths are not evenly spaced.
// Small garden edges, paving and low planting are inferred.
import {M,group,block} from '../../engine/geometry/context.js';
import {B,quad,rod} from '../chinatown/core/geometry.js';
import {V} from '../../engine/geometry/math.js';
import {sectionAt} from '../../simulation/spadina.js';
import {linkRoads} from '../../simulation/spadina-corridor.js';

const stone=new M(0xb7afa2,.0214), lime=new M(0xc3b9aa,.0214), grit=new M(0x988b7c,.0214),
brick=new M(0x93523e,.0215), grass=new M(0x71804e,.0217), dirt=new M(0x674d38,.0217),
walnut=new M(0x704438,.0218), iron=new M(0x41413e,.42),
white=new M(0xf3ead2,.38), tar=new M(0x706969,.0213);
const road=linkRoads.find(r=>r.name==="D'Arcy St");
const v=(x,y,z)=>new V(x,y,z);
const back=x=>sectionAt(road,x)[0]+5.852;
function strip(l,r,y,t,h,m){
  quad(v(l,y,h),v(r,y,h),v(r,t,h),v(l,t,h),m);
}
function lawn(l,r,t,m){
  quad(v(l,back(l),.129),v(r,back(r),.129),v(r,t,.129),v(l,t,.129),m);
}
function walk(x,t,w,n,m,j){
  const l=x-w/2,r=x+w/2,y=back(x);
  B(l,y,.088,r,t,.135,grit);
  for(let i=0;i<n;i++){
    const s=y+(t-y)*i/n,q=s+(t-y)/n;
    strip(l+.013,r-.014,s+.012,q-.016,.141,m);
    if(j){
      const p=j>0?r-.108:l+.017;
      strip(p,p+.091,s+.021,(s+q)/2-.011,.144,brick);
      strip(p,p+.091,(s+q)/2+.012,q-.022,.144,brick);
    }
  }
  B(l-.079,t-.406,.119,r+.072,t,.163,stone);
}
function bed(a,b,y,t,m){
  const h=m===walnut?.265:.188;
  B(a,y,.111,b,t,h,dirt);
  for(const p of [a,b])B(p-.039,y-.039,.11,p+.042,t+.033,h+.039,m);
  for(const p of [y,t])B(a,p-.039,.111,b,p+.043,h+.053,m);
  const n=Math.max(1,Math.floor((t-y)/.65));
  for(let i=0;i<n;i++)
    shrubLine(a+.064,b-.063,y+(i+.5)*(t-y)/n,h,.26+(m===walnut?.11:.017));
}
const schoolTrees=[
  [442.596,-832.881,.836],[446.57,-841.93,.758],[449.36,-835.38,.876],
  [453.623,-839.627,.773],[456.274,-844.109,.793],[464.921,-836.019,.823],
  [470.863,-844.102,.829],[477.112,-845.861,.774],
  [339.321,-818.69,.87],[344.771,-819.993,.93],[342.841,-816.874,.74],
  [340.446,-844.102,.68],[358.493,-845.251,.63],[366.411,-844.041,.83],
  [380.833,-845.122,.706],[394.106,-844.426,.812],[398.827,-845.963,.451]
];
export const darcyTrees=[...schoolTrees,...beverleyTrees,...churchTrees];
// 106 D’Arcy, GEO_ID 6350019. The detached house was demolished.
// The retained front tree is registered in darcyTrees. The open court,
// gravel and vegetated edge follow the aerial survey. Wheel stops,
// drain covers and timber edging are interpreted, not measured.
function former106(){
  const gravel=new M(0x847f75,.0214), patches=new M(0x857469,.0213);
  strip(336.98,348.49,-838.365,-813.66,.126,gravel);
  strip(341.613,343.223,-840.728,-830.5,.135,lime);
  strip(343.294,348.432,-838.312,-817.006,.132,tar);
  strip(338.882,341.518,-838.095,-829.371,.131,patches);
  for(const [a,b] of [[337.208,338.715],[338.927,341.487],[343.365,345.592],[345.965,348.305]]){
    B(a,-832.124,.117,b,-831.931,.287,stone);
    for(const x of [a+.132,b-.132])B(x-.041,-832.133,.223,x+.041,-831.921,.289,grit);
  }
  for(const [x,y] of [[340.884,-827.118],[345.821,-837.172]]){
    B(x-.281,y-.476,.121,x+.281,y+.476,.141,iron);
    for(let i=0;i<12;i++){
      const d=y-.432+i*.075;
      B(x-.269,d,.14,x+.269,d+.024,.152,grit);
    }
  }
  for(const [x,y] of [[339.321,-818.69],[344.771,-819.993],[342.841,-816.874]]){
    B(x-.503,y-.533,.108,x+.482,y+.531,.144,dirt);
    block(x-.132,y-.132,x+.132,y+.132);
  }
}
export function darcyGardens(){
  group('达西街北排前院 · D’Arcy Street north gardens');
  // Extend support across the end of the original 335-m ground tiles.
  for(const x of [335,362,389]){
    strip(x,Math.min(x+27,412.4),-883,-847,-.0126,tar);
    strip(x,Math.min(x+27,412.4),-847,-810,-.0126,tar);
    strip(x,Math.min(x+27,412.4),-839,-810,.016,grit);
  }
  baptistGarden();
  lawn(334.211,335.228,-837.21,grit);
  lawn(335.228,344.02,-838.38,grass);
  lawn(344.02,348.65,-838.64,grit);
  lawn(348.65,356.71,-839,grass);
  lawn(356.71,360.524,-838.4,grass);
  lawn(360.524,364.063,-838.4,grit);
  lawn(364.063,367.627,-838.4,grass);
  lawn(367.627,371.004,-838.4,dirt);
  lawn(371.004,381.83,-838.405,grass);
  lawn(381.83,383.978,-838.392,dirt);
  lawn(383.978,387.92,-838.392,grass);
  lawn(387.92,391.132,-838.392,grit);
  lawn(391.132,402.5,-838.41,grass);
  lawn(402.5,411.17,-838.381,grit);
  // The school court and its service parking belong to the same access
  // walk. Keep the eastern pavement clear of the last driveway.
  strip(335,412.4,-838.36,-810,.081,grit);
  for(const x of [412.4,438.4,464.4])
    strip(x,Math.min(487,x+26),-881,-809,-.0126,tar);
  lawn(411.17,439.14,-810.1,grit);
  lawn(439.14,445.17,-810.1,stone);
  lawn(445.17,470.31,-810.1,grass);
  lawn(470.31,484.21,-810.1,dirt);
  lawn(484.21,486.08,-810.1,stone);
  for(const [a,b] of [[411.17,449.96],[449.96,486.08]])
    quad(v(a,-867,.129),v(b,-867,.129),v(b,back(b)-11.704,.129),v(a,back(a)-11.704,.129),grit);
  strip(441.48,448.134,-847.391,-827.34,.141,stone);
  strip(446.13,482.533,-846.135,-844.274,.14,stone);
  strip(478.82,482.131,-845.25,-840.716,.146,stone);
  for(const x of [417.722,421.041,424.366,427.67,431.01,434.34])
    strip(x,x+.073,-846.79,-842.07,.141,white);
  for(const y of [-839.461,-835.886,-832.189,-828.574,-825.137,-821.602])
    strip(411.39,415.811,y,y+.076,.143,white);
  for(const [x,y] of [[441.01,-835.912],[441.011,-840.186],[446.839,-840.13],[446.813,-835.89]]){
    B(x-.319,y-.93,.131,x+.319,y+.93,.584,stone);
    B(x-.187,y-.842,.576,x+.187,y+.842,.617,walnut);
    block(x-.316,y-.924,x+.316,y+.924);
  }
  for(const row of [
    [342.421,-840.747,1.455,5,stone,0],[355.01,-840.87,1.647,5,lime,1],
    [361.269,-841.224,1.631,5,lime,-1],[363.246,-841.126,1.558,4,stone,1],
    [368.376,-839.339,1.371,7,stone,0],[373.807,-840.867,1.482,5,lime,1],
    [377.633,-841.194,1.634,4,stone,-1],[383.195,-839.266,1.483,6,lime,0],
    [388.666,-840.656,1.418,5,brick,-1],[392.369,-841.205,1.484,5,stone,0],
    [401.137,-842.91,1.602,3,lime,1]
  ])walk(...row);
  former106();
  // Short groundcover at the margins of the two front lawns. Leave
  // the three recessed door paths, side stair and existing beds clear.
  for(const [a,b,y,h]of [
    [357.216,358.132,-844.017,.288],[359.198,360.049,-845.054,.192],
    [364.536,365.382,-842.337,.273],[365.229,366.641,-842.829,.216],
    [369.79,370.601,-844.861,.226],[369.584,370.668,-844.214,.317],
    [384.51,385.653,-843.939,.188],[384.968,386.408,-843.335,.257],
    [386.412,387.318,-842.773,.199]
  ])shrubLine(a,b,y,.129,h);
  for(const [a,b,y,t,m] of darcyBeds)bed(a,b,y,t,{walnut,stone,brick}[m]);
  for(const [x,y] of schoolTrees){
    if(y> -820)continue;
    strip(x-.47,x+.47,y-.476,y+.476,.133,dirt);
    block(x-.119,y-.119,x+.119,y+.119);
  }
  for(const x of [344.061,348.116,402.9,405.115]){
    B(x-.05,-846.862,.121,x+.051,-839.97,.194,stone);
  }
  beverleyGround();
  beverleyBuildings();
}
