import {baldwinSouthHeight} from './spadina-baldwin-lane.js';
import {beverleyLaneZ,joinBeverley,joinedBeverley} from './spadina-beverley.js';
import {collegeLaneGrade} from './spadina-college-lane.js';
import {officeHeight} from '../world/campus/spadina-link/office377-plan.js';
import {stoopLevel} from '../world/campus/spadina-link/huron114-plan.js';
import {level478} from './harmony-well.js';
import {dundasLevel} from './dundas-entrances.js';
import {huronLevel} from './huron-entrances.js';
import {vintageLevel} from './kensington-heritage.js';
import {hallLevel} from '../world/campus/spadina-link/hall-plan.js';
import {porchHeight} from './darcy-terrace.js';
import {beverleyEntry,beverleyStrip} from '../world/campus/spadina-link/beverley-plan.js';
import {eastGrade} from '../world/campus/spadina-link/kensington-east-plan.js';
import {plantingLevel} from './darcy-beds.js';
import {marketStep} from '../world/campus/spadina-link/market-limits.js';
import {glenHeight} from '../world/campus/spadina-link/glen-plan.js';
import {shopLanding} from '../world/campus/spadina-link/plan.js';
import {wellTop} from './spadina-beds.js';
import {treeNodes} from '../world/spadina/verge.js';
// OpenStreetMap contributors, ODbL. College-frame metres. At Baldwin the
// east and west streets are offset by 26.3 m. Keep the two T junctions.
import {garmentEnd,garmentZone,way,network,pavementHeight,sectionAt,joinHeight} from './spadina.js';
import {east,north} from './spadina-origin.js';
import {islandAt,centres} from './chinatown/spadina-stop.js';
import {surface as marketFloor, westEdge, eastEdge, boundary as marketBounds} from './chinatown/scene.js';
export const linkRoads=network([
  way('Spadina Ave',true,[[-883,147.45,14.24,5.95],[-851.83,147.78,13.98],[-797.67,147.71,14.27],[-739.14,147.44,14.05],[-712.86,147.32,14.14],[-682.4,147.18,14.22],[-629.13,147.08,14.36],[-600.68,147.01,14.33],[-527.42,146.78,14.04],[-451,146.43,13.97],[-439,146.2,13.75]],14.1,6.11,true),
  way('Huron St',true,[[-904.4,305.55],[-852.66,306.12],[-739.9,304.26],[-600.96,303.25],[-431,301]],4.2,2.86),
  way('Kensington Ave',true,[[-957,-3.51],[-806.56,-4.65],[-795.4,-4.01],[-712.27,-2.68]],3.51,2.2),
  way('Glasgow St',true,[[-601.01,229.24],[-589,228.2],[-579.5,227.98],[-565,228.27],[-539.5,228.18],[-531.76,227.82],[-510.2,228.61],[-477.06,228.48]],2.15,1.47),
  way('Oxford St',false,[[-41.08,-526.31],[10.14,-526.89],[94.14,-527.7],[146.78,-527.42]],3.49,2.18),
  way('Cecil St',false,[[147.01,-600.68],[280.6,-601.01],[323,-601.02]],4.08,2.75),
  way('Nassau St',false,[[-35.42,-627.142],[-6,-627.53],[126,-628.83],[147.08,-629.13]],3.62,2.62),
  way('Baldwin St',false,[[-44,-711.59,3.09,2.431],[-2.68,-712.27,3.13,2.516],[21,-711.78,3.21,2.58],[39.44,-711.27],[147.32,-712.86]],3.35,2.63),
  way('Baldwin St',false,[[147.44,-739.14],[214.42,-739.87],[323,-739.9],[352,-740.33]],3.56,2.34),
  // St Andrew ends at Kensington. A fourth arm here used to cross
  // both the opposite sidewalk and the doors of 48–52 Kensington.
  way('St Andrew St',false,[[-4.01,-795.4],[58.29,-796.77],[147.71,-797.67]],3.43,2.39),
  joinBeverley(way("D'Arcy St",false,[[147.78,-851.83],[213.97,-852.18],[306.12,-852.66],[356.91,-852.89],[411.17,-853.17],[449.96,-853.46],[486.08,-853.79],[499.832,-853.356],[507.149,-853.521],[509.913,-853.49],[556.417,-852.808],[576.085,-852.806],[589.21,-852.89]],3.41,2.46)),
  // OSM ways 249842974, 251675774 and 4652015. Keep the 352 m
  // station of the earlier Baldwin section for the pavement seam.
  joinBeverley(way('Beverley St',true,[[-921.1,500.34],[-908.832,500.34],[-858.25,499.875],[-853.356,499.832],[-848.901,499.829],[-789.762,498.855],[-746.166,498.145],[-740.389,497.972],[-734.29,497.8],[-704,497.321]],5.91,2.62)),
  joinBeverley(way('Baldwin St',false,[[352,-740.33],[419.535,-739.983],[452.096,-740.004],[489.527,-740.348],[497.972,-740.389],[505.978,-740.408],[548.529,-740.501]],3.56,2.34)),
  // Toronto lane edge 43552 / TCL 20006273. Keep the measured west
  // mouth on Huron, narrowing to the service lane then flaring into
  // the merged downtown pavement at x=316.500.
  way('Ln N Cecil E Huron',false,[
    [302.56,-549.174,2.340],[306.20,-549.174,2.340],
    [307.795,-549.4093,2.0002],[308.838,-549.5742,1.7649],
    [309,-549.5913,1.7369],[309.59,-549.6534,1.6346],[309.951,-549.6914,1.5721],
    [311.085,-549.7615,1.4252],[312.447,-549.7828,1.3118],
    [316.5,-550.404,1.896],
  ],1.31,0),
]);
export const cecilLane=linkRoads.find(r=>r.name==='Ln N Cecil E Huron');
export const rails=[
  [north+112,centres[0]+east,centres[1]+east],[-821,145.44,148.5],[-797.78,145.18,148.41],
  [-790.26,145.26,148.38],[-678.69,145.29,148.56],[-648.89,145.33,148.64],[-629.09,145.35,148.56],
  [-615.55,145.17,148.51],[-448.37,145.4,148.55],[-439,144.55,147.85]
];
export const linkIslands=[
  {name:'Nassau',north:false,signY:-677.46,shelter:[-675.58,-661.32,4],
    rows:[[-682.35,141.99,144.44,.178],[-675.75,142,144.11,.178],[-651.23,141.93,144.04,.178],[-645.53,141.88,143.98,.178],[-641.02,141.85,143.13,.126],[-635.9,141.74,142.46,.022]]},
  {name:'Nassau',north:true,signY:-648.89,shelter:[-671.7,-656.92,4],
    rows:[[-682.38,149.94,152.49,.178],[-664.5,149.9,152.38,.178],[-646.43,150.19,152.31,.178],[-642.2,150.46,152.35,.152],[-635.94,151.46,152.39,.021]]},
  {name:'College',north:false,signY:-453.16,shelter:[-449.66,-434.66,4],
    rows:[[-455.12,141.48,143.86,.178],[-448.37,141.42,143.81,.178],[-439,140.83,143.08,.178],[-433.84,140.858,142.758,.189]]}
];
export const linkStops=[
  ['学院街电车站','College streetcar stop',129.64,-442.32,-59,5,'510 College Street'],
  ['牛津街','Oxford Street',129.15,-517.82,-105,7,'Oxford Kensington Market'],
  ['塞西尔街','Cecil Street',164.6,-590.04,-67,10,'Cecil Community Centre'],
  ['拿骚街','Nassau Street',129.56,-620.9,-105,5,'Nassau Kensington'],
  ['拿骚街站台','Nassau stop',150.93,-652.6,-95,3,'TTC 510'],
  ['肯辛顿市场','Kensington Market',129.34,-719.04,155,7,'Baldwin west'],
  ['鲍德温东口','Baldwin Street',164.68,-749.72,63,11,'Baldwin east'],
  ['圣安德鲁街','St. Andrew Street',129.97,-807.7,124,6,'St Andrew'],
  ['达西街','D’Arcy Street',164.81,-840.27,-52,9,"D'Arcy Street"]
];
const main=linkRoads[0];
export const wells=[];
for(const [raw,y] of treeNodes) {
  const [c,r]=sectionAt(main,y), s=raw<c?-1:1;
  const sidewalk=Math.abs(raw-c)>8;
  if(sidewalk && main.cuts.some(j=>Math.abs(y-j.t)<j.r+.8&& (s<0?j.left:j.right))) continue;
  if(!sidewalk && linkIslands.some(stop=>stop.north===(s===1)&&islandAt(stop.rows,y)))continue;
  const x=sidewalk?c+s*Math.max(r+.84,Math.min(r+1.83,Math.abs(raw-c))):sectionAt({points:rails},y)[s===1?1:0]+s*2.37;
  wells.push([x,y,sidewalk]);
}
// Transverse streets. The aerial view constrains the canopy clusters,
// not the exact location or diameter of individual trunks.
export const gardenWells=[
  [51.848,-520.072,true,.648],[64.064,-520.801,true,.938],[88.262,-520.327,true,.703],
  [18.679,-635.341,true,.667],[31.216,-635.694,true,.712],[45.381,-635.93,true,.793],
  [54.529,-636.061,true,.763],[65.592,-635.941,true,.837],[77.691,-636.418,true,.756],
  [88.235,-635.797,true,.693],
];
export function southernStreet(x,y) {
  if(y>=-439 || y < north+garmentEnd)return false;
  if(x>=325&&beverleyStrip(x,y))return true;
  // The existing walkable ranges end at 326 and resume at 336.98.
  // Admit only the surveyed lane through that gap. Furniture and
  // building collision checks still apply independently.
  if(!joinedBeverley && x>326 && x<336.98 && baldwinSouthHeight(x,y)!=null)return true;
  // The through lane is modelled past the old limit, which lies along
  // the south side of the temporary barrier and stays closed there.
  if(x>=411.17&&y< -908.36&&beverleyLaneZ(x,y)!==undefined)return true;
  const localY=y-north;
  // Follow the cross streets all the way to their end parcels. The
  // perpendicular returns close the view before the next rear lane.
  const west=y<=-593&&y>=-664?linkRoads[6].start:y>=-537.98&&y<=-449?linkRoads[4].start:
    y<=-679&&y>=-724?linkRoads[7].start:y< -724&&y>=north+60?-19.33:-13;
  if(y>=-859.42&&y< -810.1&&x>=325.96&&x<=485.73)return true;
  if(x>403.85&&x<485.73&&y>=-810.1&&y< -782.65)return true;
  if(localY>marketBounds.top)return x>=west&&x<=(y< -716&&y>=-770?linkRoads[8].end:326);
  if(localY>=60)return x>=west&&x<=east+eastEdge(localY);
  if(localY>=-75)return x>=east+westEdge(localY)&&x<=east+eastEdge(localY);
  return garmentZone(x-east,y-north);
}
export function linkFloor(x,y) {
  if(!joinedBeverley && y> -802 && y< -792) {
    const z=baldwinSouthHeight(x,y);
    if(z!=null)return z;
  }
  if(y< -906&&x>315){
    if(x>=491.811&&x<=508.86&&y>=-921.1&&y<=-908.36)
      return pavementHeight(linkRoads,x,y);
    const h=beverleyLaneZ(x,y);
    if(h!==undefined)return h;
  }
  if(x>=309 && x<=cecilLane.end && y>=-555 && y<=-545) {
    const [c,w]=sectionAt(cecilLane,x);
    if(Math.abs(y-c)<=w)return .004+.183*joinHeight(cecilLane,x);
    if(x>=309.72)return .137;
  }
  const lane=collegeLaneGrade(x,y);
  if(lane!==undefined)return lane;
  const office=officeHeight(x,y);if(office!==undefined)return office;
  const stoop=stoopLevel(x,y);if(stoop!==undefined)return stoop;
  const split=level478(x-east,y-north); if(split!==undefined)return split;
  const kitchen=dundasLevel(x-east,y-north); if(kitchen!==undefined)return kitchen;
  const stair=huronLevel(x-east,y-north);
  if(stair!==undefined)return stair;
  const vintage=vintageLevel(x-east,y-north);
  if(vintage!==undefined)return vintage;
  if(x>216&&x<220&&y< -842&&y> -845){
    const a=x-215.938,b=y+842.488;
    const z=hallLevel(.999949091*a-.010090472*b,-.010090472*a-.999949091*b);
    if(z!==undefined)return z;
  }
  if(x>=325 && y> -921.1 && y< -704){
    if(x>387 && x<394 && y>=-844 && y<=-838){
      const z=porchHeight(x,y);
      if(z!==undefined)return z;
    }
    const h=beverleyEntry(x,y);
    if(h!==undefined)return h;
    if((x>486.08 || (x>=410.8 && y< -866.8)) && beverleyStrip(x,y))
      return pavementHeight(linkRoads,x,y);
  }
  if(x>=3&&x<=7.2){
    const level=eastGrade(x,y);
    if(level!==undefined)return level;
  }
  if(x>=-14.636&&x< -10.848&&y> -852.896&&y< -847.089&&
     (y>=-850.457||x>=-13.416))return .175;
  if(x<5.7&&(x> -17.8||(x> -18.72&&y> -811.6&&y< -808.6))){
    const h=marketStep(x,y);
    if(h!==undefined)return h;
  }
  if(y>=-896.31&&y< -883&&x>=-19.33&&x< -9.82)return .137;
  const glen=glenHeight(x,y);if(glen!==undefined)return glen;
  if(x>166&&x<169&&y> -893&&y< -885){
    const sill=shopLanding(x,y);
    if(sill!==undefined)return sill;
  }
  // Lower courts of the D’Arcy terraces and the Huron return. The public
  // walk remains at its swept curb level and is not filled over a crossing.
  if(x>=315.37 && x<=402.46 && y>=-868.07 && y<=-858.48)return .136;
  if(x>=336.8&&x<=396.41&&y>=-846.61&&y<=-818.02){
    const h=plantingLevel(x,y);
    if(h!==undefined)return h;
  }
  if(x>=336.98&&x<=348.49&&y>=-838.38&&y<=-813.66){
    if(y>=-832.133&&y<=-831.921&&((x>=337.208&&x<=338.715)||
      (x>=338.927&&x<=341.487)||(x>=343.365&&x<=345.592)||(x>=345.965&&x<=348.305)))return .289;
    return .129;
  }
  if(x>=336.98&&x<403.85&&y>=-833.85&&y< -782.65)return .129;
  if(x>=403.85&&x<485.73&&y>=-810.1&&y< -782.65)return .134;
  if(x>=403.85&&x<411.17&&y>=-838.2&&y< -810.1)return .134;
  if(x>=411.17 && x<=486.08){
    const c=sectionAt(linkRoads[10],x)[0];
    if(y>=c+5.87&&y<=-810.1)return .137;
    if(y<c-5.87&&y>=-866.8)return .132;
  }
  if(x>=326 && x<=411.17 && y>=-846.68 && y<=-838.38)return .136;
  if(x>=326 && x<=411.17 && y>=-903.84 && y< -878.21)return .015;
  // The full city owns Kensington's carriageway and both footways.
  // The standalone Dundas preview has no road north of the old apron.
  if (y >= linkRoads[2].start && y <= north+60 && x > -10 && x < 2.21) {
    const [c,r,w] = sectionAt(linkRoads[2],y);
    if (Math.abs(x-c) <= r+w) return pavementHeight(linkRoads,x,y);
  }
  // At the back of 558 Dundas, the old service ground continues
  // to the edge of Kensington. Only the footway is at curb height.
  if(x>0 && x<10 && y>north+25.02 && y< -883){
    const [c,r,w]=sectionAt(linkRoads[2],y);
    if(x>c+r+w)return marketFloor(x-east,y-north);
  }
  if(x< -9.18 && y>=north+4 && y<=north+60) return marketFloor(x-east,y-north);
  if (y < -883 && !(x<10 && y>-957))return marketFloor(x-east,y-north);
  if(x<93&&((y< -519&&y> -523)||(y< -634&&y> -638))){
    const well=wellTop(x,y,gardenWells);
    if(well!==undefined)return well;
  }
  if(x>124&&x<169){
    const well=wellTop(x,y,wells);
    if(well!==undefined)return well;
  }
  if(x>139&&x<154) {
    for(const {rows} of linkIslands){
      const s=islandAt(rows,y);
      if(s&&x>=s[0]&&x<=s[1])return s[2];
    }
    const [l,r]=sectionAt({points:rails},y);
    if(x>=l-1.57&&x<=r+1.57)return .013;
    if(y>=rails[0][0]&&Math.abs(y+629.13)>=8.6&&Math.abs(y+797.67)>=8.55&&
       x>=l-2.13&&x<=r+2.13&&!linkIslands.some(i=>i.north===(x>r)&&islandAt(i.rows,y)))return .134;
  }
  return pavementHeight(linkRoads,x,y);
}
