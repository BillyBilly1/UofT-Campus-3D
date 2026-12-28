// North/South suite schedules. Opalini joins two street bedrooms
// on the upper floors. Quarzi turns back to the short side balcony,
// with a full-depth central projection in the courtyard. The glass
// cheeks on Bay and on the lane have no projecting balcony plates.
// Early 2004 plans precede the higher as-built roof levels used here.
import { B,M,v,X,Y,Z,rod,panel,face,span,plate,perimeter,group,lead,ash,zinc,iron } from '../../axis-north/fabric.js';
import { elevation,levels,coping,housing,cooler,exhaust } from './assembly.js';
import { roofMembrane,duct,conduit } from './st-luke-craft.js';
import { grosvenor,grenville,podium,station,contour,floorPlate,highRoof,headhouse,clerestory } from './murano-site.js';
import { suiteWall,balconyRail,screenEdge } from './murano-frame.js';
import { vision,spandrel } from '../../../../../engine/materials/solar-control.js';
const stone=new M(0xada99e,.0214),lining=new M(0x88867d,.0214),slate=new M(0x444d50,.433);
const pale=new M(0xbec1bf,.441),skin=new M(0x828c8d,.429),spine=new M(0x545859,.418);
const smoked=new M(0x6d8389,spandrel),sky=new M(0x89a7ad,vision),glass=new M(0x899e9f,-8);
const silver=new M(0xbdc2c0,.427),roof=new M(0x9f9688,.0219),gravel=new M(0x79746c,.0219);
const ridge=new M(0x707474,.432),enclosure=new M(0xb2aca0,.421),chip=new M(0x645e53,.0214);
const frit=new M(0xb0b8bb,.431),shade=new M(0x353e42,.427),clear=new M(0xb5c3c9,-8);
const eastRoom=[[3.861,'window'],[2.977,'bedroom'],[1.582,'desk'],[2.617,'kitchen'],
  [2.818,'bedroom'],[1.589,'corner'],[3.815,'window']];
const westRoom=[[3.655,'window'],[1.982,'corner'],[2.962,'bedroom'],[2.142,'desk'],
  [2.994,'kitchen'],[2.721,'bedroom'],[2.813,'window']];
const regularEnd=[[2.029,'corner'],[2.962,'slider'],[3.006,'living'],[2.848,'table'],
  [2.273,'slider'],[2.661,'living'],[2.749,'slider'],[2.166,'kitchen'],[2.808,'living'],
  [2.691,'slider'],[2.864,'living'],[2.036,'corner']];
const combinedEnd=[[2.033,'corner'],[2.071,'slider'],[3.712,'living'],[3.003,'slider'],
  [3.221,'slider'],[4.968,'living'],[2.602,'slider'],[2.391,'table'],
  [2.418,'living'],[2.696,'slider'],[2.033,'corner']];
const courtRooms=[[2.169,'corner'],[1.079,'slot'],[3.172,'living'],[2.793,'slider'],
  [3.261,'table'],[3.089,'living'],[3.07,'slider'],[3.151,'living'],[.877,'slot'],[2.532,'corner']];
const screenPlan=[[1.866,'desk'],[2.386,'living'],[3.417,'window'],[3.295,'bedroom'],
  [2.483,'desk'],[2.703,'kitchen'],[2.858,'window'],[2.917,'bedroom'],[2.513,'corner']];
const xend=31.094,dend=19.269,sideA=3.166,sideB=27.963;
function storeys(t){
  const count=24+t.upper;
  const low=levels(podium,t.glass,count);
  const courts=[...low.slice(0,-1),t.shoulder];
  const top=[t.glass,(t.glass+t.crown)/2-.24,t.crown-.54];
  return {low,courts,top,full:[...low,...top.slice(1)]};
}
function schedule(t,plan){
  return t.north?[...plan].reverse():plan;
}
function breaks(t,w,posts){
  return t.north?[...posts].reverse().map(x=>w-x):posts;
}
function flatEnds(t,f){
  const low=f.low.slice(0,25),high=f.low.slice(24);
  elevation(...station(t,[0,0],[xend,0]),(w,fit)=>{
    // Four full-height privacy screens below the combined two-bedroom units.
    suiteWall(fit,w,low,schedule(t,regularEnd),.047,true);
    suiteWall(fit,w,high,schedule(t,combinedEnd),.047,true);
    const left=t.north?2.025:2.031,right=w-(t.north?2.031:2.025);
    balconyRail(fit,left,right,low,1.201,breaks(t,w,[7.893,13.122,18.421,23.446]),true,false);
    balconyRail(fit,left,right,high,1.201,breaks(t,w,[7.893,19.047,23.446]),true);
    suiteWall(fit,w,f.top,schedule(t,screenPlan),.081,false);
    for(const x of [left,right]){
      B(x-.046,-.242,podium-.103,x+.051,.161,t.glass,skin);
      panel(x-.036,x+.031,-.247,podium,t.glass,slate);
    }
  });
}
// Bay window shades, read upwards from the public art wall. Mounts
// and roller drops follow the long curtain-wall lights. The first
// four south tiers use the direct view of the installation. Above,
// the shade positions interpret the oblique views of the two ends.
const overSport=[
  '0084300','0031000','0056777','9999999','7587881','0028311','8820000',
  '0176010','1388822','2132*00','6441034','0065879','3099880','7224004',
  '2004812','8175*00','6999818','0065000','4086271','7800759','8996803',
];
const overOptics=[
  '0087143','4425112','00*0181','5556045','2781999','0080000','7620022',
  '4301274','0057422','0000892','45*5600','5597344','1274099','7786961',
  '2211899','4047742','58*0220','2226977','4002052','1835330','0079248',
];
function sideFaces(t,f){
  for(const [a,b,flats]of [[[xend,0],[xend,dend],eastRoom],[[0,dend],[0,0],westRoom]]){
    elevation(...station(t,a,b),(w,fit)=>{
      const shades=flats===westRoom?(t.north?overOptics:overSport):[];
      suiteWall(fit,w,f.full,schedule(t,flats),0,false,shades);
      // Vertical corners extend past the roof wind screen.
      for(const x of [0,w]){
        B(x-.038,-.086,podium-.124,x+.047,.117,t.crown-.35,slate);
        panel(x-.024,x+.025,-.088,podium,t.crown-.324,silver);
      }
    });
  }
}
function fingers(t,f){
  // Two narrow outdoor rooms frame the deeper court wall. Their
  // side returns are full height, and their glass stays unpainted.
  const cheek=[[.792,'slot'],[2.283,'slider']];
  for(const [a,b]of [[xend,sideB],[sideA,0]]){
    const east=a===xend;
    elevation(...station(t,[a,dend],[b,dend]),(w,fit)=>{
      const openLeft=t.north===east;
      const rooms=east?cheek:[...cheek].reverse();
      suiteWall(fit,w,f.low,schedule(t,rooms),.028,true);
      const l=openLeft?0:.628,r=openLeft?w-.628:w;
      balconyRail(fit,l,r,f.low,1.456,[]);
      B((openLeft?r:l)-.049,-.142,podium,(openLeft?r:l)+.051,.147,t.glass,spine);
    });
  }
  for(const [a,b]of [[[sideB,dend],[sideB,22.356]],[[sideA,22.356],[sideA,dend]]]){
    const west=a[0]===sideA;
    elevation(...station(t,a,b),(w,fit)=>{
      const l=t.north===west?1.527:0,r=t.north===west?w:w-1.527;
      const plan=west?[[1.58,'desk'],[1.52,'slot']]:[[1.52,'slot'],[1.58,'desk']];
      suiteWall(fit,w,f.courts,schedule(t,plan));
      panel(l+.035,r-.032,-.025,podium,t.shoulder-.014,smoked);
      panel(l-.01,l+.048,-.039,podium,t.shoulder,skin);
      panel(r-.031,r+.029,-.04,podium,t.shoulder,slate);
      for(const z of f.courts)panel(l,r,-.039,z-.079,z+.064,skin);
    });
  }
  for(const [a,b]of [[[sideB,22.356],[28.165,22.356]],[[28.165,22.356],[28.165,23.522]],
    [[2.97,23.522],[2.97,22.356]],[[2.97,22.356],[sideA,22.356]]]){
    span(...station(t,a,b),w=>{
      panel(0,w,.006,podium,t.shoulder,w>.81?smoked:slate);
      for(const z of f.courts)panel(0,w,-.027,z-.077,z+.067,skin);
      B(-.032,-.047,podium,.027,.06,t.shoulder,spine);
    });
  }
  elevation(...station(t,[28.165,23.522],[2.97,23.522]),(w,fit)=>{
    suiteWall(fit,w,f.courts,schedule(t,courtRooms),.023,true);
    const left=t.north?3.334:3.315,right=w-(t.north?3.315:3.334);
    balconyRail(fit,left,right,f.courts,1.241,breaks(t,w,[9.383,15.721]));
    for(const x of [left,right])B(x-.057,-.112,podium,x+.061,.115,t.shoulder,skin);
  });
  // The upper two return apartments end flush where the foot of the
  // wind screen steps down to the planted terrace.
  elevation(...station(t,[xend,dend],[0,dend]),(w,fit)=>{
    suiteWall(fit,w,[Math.min(t.glass,t.shoulder),...f.top.slice(1)],schedule(t,screenPlan),.118);
  });
}
function crown(t){
  const h=t.crown-.53;
  const outer=contour(t,highRoof),inner=contour(t,clerestory);
  roofMembrane(outer,h,gravel,spine);
  perimeter(outer,(w,i)=>{
    screenEdge(w,t.crown,h-.035,i%2===0);
  });
  // The open ring is traversed by two strips of steel grille. It is
  // distinct from the higher white enclosure of the plant.
  perimeter(inner,w=>{
    B(0,-.063,h-.041,w,.176,h+.467,skin);
    B(-.082,-.127,h+.381,w+.091,.218,h+.507,pale);
    for(let x=.306;x<w;x+=.344)
      panel(x-.062,x+.069,-.074,h+.028,h+.347,shade);
  });
  plate(inner,t.crown-.139,roof);
  const wing=contour(t,[[sideA,dend],[sideB,dend],[sideB,22.356],[28.165,22.356],[28.165,23.522],
    [2.97,23.522],[2.97,22.356],[sideA,22.356]]);
  coping(wing,t.shoulder-.207,stone,roof,.253);
  span(...station(t,[sideA,dend],[sideB,dend]),w=>{
    for(const x of [1.74,4.392,19.419,22.103]){
      B(x-.343,-3.187,t.shoulder-.219,x+.347,-.639,t.shoulder-.031,lining);
      B(x-.294,-3.148,t.shoulder-.034,x+.299,-.686,t.shoulder+.072,silver);
      for(let j=0;j<4;j++){
        const u=x-.253+j*.137;
        B(u,-3.08,t.shoulder+.068,u+.043,-.729,t.shoulder+.103,spine);
      }
    }
  });
}
function upperPlant(t){
  const p=contour(t,headhouse),z=t.crown-.154,h=t.plant-.2;
  housing(p,z,h,enclosure,t.north?[1,2]:[0,3]);
  // Set the equipment in the local coordinates of the measured plant
  // box. Its louvres face the street on each tower.
  const a=t.north?15.245:4.302;
  span(t.point(6.514,a),t.point(28.091,a),w=>{
    for(const x of [2.119,5.424,8.673,11.958,15.245,18.543])B(x-.033,.39,h-.011,x+.026,10.483,h+.029,skin);
    const row=t.north?6.723:.624;
    B(w-7.283,row-.211,h-.013,w-.707,row+3.635,h+.204,chip);
    B(w-7.049,row-.038,h+.172,w-.941,row+3.433,h+.923,pale);
    for(const y of [row+.192,row+1.678]){
      for(const x of [w-6.694,w-5.237,w-3.802,w-2.371]){
        B(x,y,h+.906,x+1.259,y+1.256,h+.972,spine);
        for(let k=0;k<5;k++)B(x+.075+k*.232,y+.079,h+.966,x+.143+k*.232,y+1.174,h+1.014,skin);
      }
    }
    const base=t.north?4.001:6.61;
    B(2.713,base-.721,h-.009,4.374,base+.739,h+.192,chip);
    exhaust(3.483,base,h+.18,.561,1.057);
    exhaust(4.892,base+.401,h+.012,.324,.476);
    exhaust(12.977,t.north?5.858:7.727,h+.023,.465,.541);
    exhaust(16.845,t.north?1.554:8.929,h+.041,.26,.433);
    B(9.108,3.527,h+.017,10.438,4.711,h+.326,slate);
    B(9.147,3.578,h+.304,10.409,4.691,h+.377,skin);
    conduit(3.514,base,13.819,base,h+.139,.068);
    conduit(13.815,base,13.816,row+1.736,h+.152,.069);
    conduit(13.806,row+1.74,15.276,row+1.742,h+.154,.071);
    conduit(9.891,base,9.892,4.103,h+.119,.043);
  });
  const terrace=t.north?23.522:19.269;
  span(t.point(sideA,terrace),t.point(sideB,terrace),w=>{
    const y=t.north?2.791:.56;
    for(const x of [5.365,7.417,14.787,16.133])exhaust(x,y,t.shoulder-.199,.289,.637);
    B(12.438,.225,t.shoulder-.191,12.588,4.159,t.shoulder+.328,spine);
    B(12.229,.199,t.shoulder+.32,12.676,4.188,t.shoulder+.392,silver);
  });
}
export function muranoPlates(){
  for(const t of [grosvenor,grenville]){
    group(t.north?'格罗夫纳街双塔北座 · Murano North on Grosvenor':'格伦维尔街双塔南座 · Murano South on Grenville');
    const f=storeys(t);
    plate(contour(t,floorPlate),podium-.108,lining,true);
    flatEnds(t,f);
    sideFaces(t,f);
    fingers(t,f);
    crown(t);
    upperPlant(t);
  }
}
