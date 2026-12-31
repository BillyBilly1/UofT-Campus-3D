// The two rising fingers from the Bay-facing drum have a curved transverse
// profile. The observatory glazing and the white pair above the north wing
// are separate structures, over 43 m apart in plan.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {
 parcel,forecourt,westFace,poolEnd,hotelBase,cuts,rampOutline,rampLedges,driveHeight as drive,
 drivewayLights,yardTrees,piers,shelters,gates,signs,grassHeight as z,
} from './marriott-plan.js';
import {ring} from './navigation.js';
import {
  tile,polished,shell,warmGrey,darkSand,cap,plaster,joint,
  lighter,slate,brassTrim,blueTrim,glass,recess,film,clear,
  curtainSheer,greyLining,sun,warmLamp,trim,light,interior,shade,
  red,ruby,cherry,pink,pine,sage,globe,emblem,
} from './marriott-stone.js';
import {
  upperEast,northWest,southWest,southElbow,northElbow,terraceOne,terraceTwo,terraceThree,
  incline,tall,pent,northOrients,southOrients,risers,roofPlan,roofWest,roofEast,
} from './marriott-survey.js';

const weather=new M(0xaaa190,.0213),seam=new M(0x847e74,.337),
    roofGlass=new M(0x5d8192,-7.475),rib=new M(0xb1c2c2,.471),
    valley=new M(0x666d73,.401),rim=new M(0xbbb5ac,.478),
    shutter=new M(0x566267,.437),sandstone=new M(0xbdae9f,.0214);
function curb(profile,z,h=.295,full=true){
  strip(profile,.183,-.005,z-.047,z+h,plaster,plaster,plaster,full);
  strip(profile,.203,-.029,z+h-.024,z+h+.046,rim,light,warmGrey,full);
}
function panelSeams(rect,h,count,across){
  const [p,q,r,s]=rect;
  const run=(a,b,c,d,n)=>{
    for(let j=1;j<n;j++){
      const a1=between(a,b,j/n),b1=between(c,d,j/n);
      strip([a1,b1],.005,-.005,h-.004,h+.007,seam);
    }
  };
  run(p,q,s,r,count);
  run(p,s,q,r,across);
}
function penthouse(foot,base,ceiling,kind){
  const p=ccw(foot);
  slab(p,ceiling-.229,ceiling,concrete,sandstone,slate);
  sides(p,(a,b,i)=>{
    const f=bay(a,b),w=f.n;
    f.box(0,.039,base-.127,w,.683,ceiling-.139,plaster);
    const cols=Math.ceil(w/1.348),height=ceiling-base;
    for(let j=0;j<cols;j++){
      const l=w*j/cols+.007,r=w*(j+1)/cols-.007;
      const shaft=i===0||i===2||kind&&i===4;
      const grille=shaft&&j>=1&&j<cols-1;
      if(grille){
        f.box(l,-.004,base+.168,r,.152,ceiling-.529,shutter);
        for(let k=0;k<(height-1.052)/.162;k++){
          const z=base+.292+k*.162;
          f.box(l,-.074,z,r,.013,z+.073,blueTrim);
          f.front(l+.016,r-.017,-.078,z+.042,z+.064,aluminium);
        }
      }else{
        f.box(l,-.011,base-.068,r,.218,ceiling-.224,kind?rim:plaster);
        for(let k=1;k<5;k++){
          const z=base+k*height/5;
          f.front(l,r,-.016,z,z+.016,joint);
        }
      }
      f.box(l-.037,-.088,base+.049,l+.038,.153,ceiling-.014,lighter);
    }
    f.box(0,-.046,base+.021,w,.224,base+.167,brassTrim);
    f.box(0,-.048,ceiling-.627,w,.121,ceiling-.119,lighter);
    f.box(0,-.067,ceiling-.191,w,.246,ceiling+.055,light);
  });
  curb(p,ceiling,.146);
  const a=kind?[1427.962,-1119.481]:[1409.863,-1135.7];
  B(a[0]-.127,a[1],ceiling-.056,a[0]+.132,kind?-1110:-1126.178,ceiling+.29,rim);
  B(a[0]-.144,a[1],ceiling+.259,a[0]+.158,kind?-1110:-1126.178,ceiling+.332,cap);
  if(kind){
    panelSeams([[1422.177,-1119.154],[1431.192,-1119.131],
      [1431.103,-1110.241],[1422.032,-1110.32]],ceiling,7,7);
    panelSeams([[1431.635,-1116.192],[1436.113,-1116.182],
      [1436.101,-1107.799],[1431.597,-1107.803]],ceiling,4,7);
  }else panelSeams(p,ceiling,8,8);
}
function lantern(x,y){
  // Registered class-six points resolve a shallow spherical cap,
  // not a vertical cone or a deep ventilation shaft.
  const r=1.068;
  pole(x,y,tall-.012,tall+.161,r+.104,valley,30);
  strip(disk(x,y,r+.053,32),.072,-.037,tall+.137,tall+.232,rib,rim,rim,true);
  const stations=[[1.092,.209],[.952,.381],[.769,.557],[.563,.678],[.339,.745],[.16,.786],[0,.803]];
  const p=(j,k)=>{
    const a=TAU*j/28,[s,h]=stations[k];
    return v(x+s*Math.cos(a),y+s*Math.sin(a),tall+h);
  };
  for(let j=0;j<28;j++)for(let k=0;k<6;k++){
    const a=p(j,k),b=p(j+1,k),c=p(j+1,k+1),d=p(j,k+1);
    if(k===5)tri(a,b,d,white);else quad(a,b,c,d,white);
    if(j%7===0)tube(a,d,.007,light,5);
  }
}
function cupola(){
  const x0=1361.814,x1=1369.079,x2=1372.523,Y=-1131.118,D=2.303;
  // 2023 midline heights above the game datum including the two inflexions.
  const h=x=>x<x1?42.133+(50.876-42.133)*(x-x0)/(x1-x0):50.876;
  const sill=x=>x<1366.296?36.537:x<1370.211?41.846:47.773;
  const xs=[x0,1362.912,1364.049,1365.159,1366.295,1367.434,1368.336,x1,1370.21,1371.361,x2];
  const P=(x,t,d=0)=>v(x,Y+D*Math.sin(t),h(x)-.963+1.01*Math.cos(t)+d);
  for(let j=0;j<xs.length;j++){
    const x=xs[j];
    for(let k=0;k<12;k++){
      const a=(k-6)*Math.PI/12,b=(k-5)*Math.PI/12;
      tube(P(x,a,.017),P(x,b,.017),j===0||j===xs.length-1?.084:.042,rib,7);
      if(!j)continue;
      const y=xs[j-1];
      quad(P(y,a),P(x,a),P(x,b),P(y,b),roofGlass);
      quad(P(y,b,-.694),P(x,b,-.694),P(x,a,-.694),P(y,a,-.694),shutter);
      quad(P(y,a,-.697),P(x,a,-.697),P(x,b,-.697),P(y,b,-.697),greyLining);
      tube(P(x,a,.024),P(y,a,.024),.031,light,6);
      if(k===11)tube(P(x,b,.024),P(y,b,.024),.037,rim,6);
    }
    if(!j)continue;
    const y=xs[j-1],z=sill((x+y)*.5),t=h(y)-.963,u=h(x)-.963;
    for(const s of [-1,1]){
      const q=Y+s*D,a=v(y,q,z-.091),b=v(x,q,z-.091),c=v(x,q,u),d=v(y,q,t);
      if(s===-1)quad(a,b,c,d,blueTrim);
      else quad(b,a,d,c,blueTrim);
      strip([[y,q],[x,q]],.118,-.117,[t-.134,u-.134],[t+.076,u+.076],light);
      B(x-.032,q-.037,z-.107,x+.036,q+.037,u,rim);
      for(let z0=z+.786;z0<t-.17;z0+=.869){
        B(y,q-.016,z0,x,q+.016,z0+.017,trim);
      }
    }
  }
  for(const x of [x0,x2]){
    const z=x===x0?39.112:47.693;
    B(x-.041,Y-D,z,x+.046,Y+D,h(x)-.922,rib);
    for(let j=0;j<6;j++){
      const y=Y-D+.142+j*(D*2-.222)/6;
      B(x-.062,y,z+.252,x+.064,y+.609,h(x)-1.223,roofGlass);
    }
    for(let k=0;k<12;k++){
      const a=(k-6)*Math.PI/12,b=(k-5)*Math.PI/12;
      const p=P(x,a),w=P(x,b),m=v(x,Y,h(x)-.964);
      if(x===x0)tri(m,p,w,blueTrim);else tri(m,w,p,blueTrim);
    }
  }
  // Two louvred raised hatches and their flashing on the sloping hood.
  for(const [x,hei]of [[1363.394,44.677],[1366.773,48.673]]){
    const l=x-.391,r=x+.595;
    B(l,Y-.49,h(l)-.639,r,Y+.471,hei,slate);
    B(l-.043,Y-.526,hei-.152,r+.041,Y+.499,hei+.042,rim);
    for(let j=0;j<6;j++)B(l+.063+j*.146,Y-.435,hei+.029,l+.127+j*.146,Y+.442,hei+.113,rib);
  }
}
function stairTops(){
  const w=westFace;
  const north=[w[0],[1366.27,-1121.53],[1370.17,-1121.51]];
  const south=[w[13],[1366.35,-1140.73],[1370.25,-1140.71]];
  for(const [side,row]of [[0,north],[1,south]]){
    for(let i=0;i<2;i++){
      const d=side?1:-1,z=i?terraceTwo:terraceOne;
      const inner=side?-1133.433:-1128.824;
      const p=ccw([row[i],row[i+1],[row[i+1][0]+.023,inner],[row[i][0]+.023,inner]]);
      slab(p,z-.206,z,weather,plaster,slate);curb(p,z,.398);panelSeams(p,z,4,7);
      const [a,b]=[row[i],row[i+1]],f=side?bay(a,b):bay(b,a);
      f.box(.007,-.014,z-.023,f.n-.013,.542,z+.479,tile);
      f.box(-.058,-.046,z+.428,f.n+.05,.537,z+.561,cap);
      const corner=[a,[a[0]+.04,inner]];
      strip(corner,.296,-.299,z-.06,z+.437,tile);
      strip(corner,.304,-.31,z+.431,z+.542,cap);
      if(!i){
        const x=a[0]+2.227,y=a[1]+d*3.229;
        B(x-.464,y-.509,z-.017,x+.531,y+.51,z+.74,lighter);
        B(x-.492,y-.521,z+.72,x+.55,y+.561,z+.792,rim);
        for(let j=0;j<6;j++)B(x-.522,y-.431+.151*j,z+.687,x-.454,y-.399+.151*j,z+.848,joint);
      }
    }
    for(let j=0;j<6;j++){
      const x=1372.582+j*4.238,y=side?-1139.771+j*.023:-1122.424+j*.014;
      B(x-.273,y-.327,terraceThree-.038,x+.299,y+.329,terraceThree+.146,rim);
      B(x-.199,y-.209,terraceThree+.121,x+.203,y+.217,terraceThree+.242,plaster);
      pole(x,y,terraceThree+.214,terraceThree+.349,.11,valley,8);
    }
  }
  const r=[south[2],roofPlan[13],...roofPlan.slice(14,19),northElbow,north[2]];
  slab(r,terraceThree-.203,terraceThree,weather,tile,slate);
  curb(ccw(r),terraceThree,.297);
  panelSeams([south[2],[1395.893,-1140.596],[1395.829,-1121.413],north[2]],terraceThree,24,18);
  for(const [x,y,z]of [[1372.266,-1123.847,terraceThree],[1373.093,-1123.93,terraceThree+1.085],
    [1372.14,-1138.719,terraceThree]]){
    B(x,y,terraceThree,x+.649,y+.914,z+.33,light);
    B(x-.035,y-.047,z+.287,x+.693,y+.953,z+.383,rim);
    for(let j=0;j<3;j++)B(x-.042,y+.123+.187*j,z+.123,x+.055,y+.181+.188*j,z+.256,slate);
  }
  cupola();
}
function splayedRoof(){
  const p=poolEnd;
  // The last return is almost parallel to the end parapet.
  const q=[...p.slice(16),roofPlan[18],roofPlan[19],roofPlan[20],p[15]];
  slab(q,incline-.22,incline,weather,shell,shade);curb(ccw(q),incline,.289);
  const s=[upperEast[1],...upperEast.slice(2,6),[1431.435,-1119.522],
    roofEast[0],roofPlan[5],roofPlan[6],roofPlan[7],roofPlan[8],[1414.431,-1128.77]];
  slab(s,incline-.182,incline,weather,shell,shade);
  curb(upperEast.slice(1,6),incline,.309,false);
  const band=[roofPlan[5],roofPlan[6],roofPlan[7],roofPlan[8]];
  strip(band,.269,-.02,incline-.036,tall-.093,tile);
  for(let j=0;j<6;j++)strip(band,.178,-.031,incline+.231+j*.53,incline+.256+j*.53,joint);
  slab(roofPlan,tall-.262,tall,weather,plaster,joint);
  const p3=roofPlan;
  const close=[p3[13],p3[14],p3[15],p3[16],p3[17],p3[18],p3[19],p3[20],p3[21]];
  for(let j=0;j<close.length-1;j++){
    const a=close[j+1],b=close[j],f=bay(a,b);
    const z=j<5?terraceThree:incline;
    f.box(0,.013,z-.42,f.n,.626,tall-.146,j<4?sandstone:warmGrey);
    if(j===6){
      const n=15;
      for(let k=1;k<=n;k++){
        const x=(f.n-2.46)*k/(n+1)+1.001;
        f.box(x-.371,-.029,z+.416,x+.357,.116,z+1.636,film);
        f.box(x-.342,.114,z+.41,x+.333,.158,z+1.677,interior);
        f.box(x-.397,-.052,z+.406,x-.312,.163,z+1.618,rim);
      }
      f.box(.818,-.082,z+.338,f.n-1.047,.216,z+.445,light);
      f.box(.899,-.062,z+1.617,f.n-1.13,.287,z+1.726,cap);
    }else if(j===4||j===0){
      const n=Math.max(1,Math.floor(f.n/2.226));
      for(let k=0;k<n;k++){
        const x=(k+.5)*f.n/n;
        f.box(x-.663,-.011,z+.737,x+.681,.063,z+1.988,slate);
        for(let l=0;l<9;l++)f.box(x-.656,-.073,z+.781+l*.133,x+.669,.019,z+.836+l*.133,rib);
      }
    }
  }
  curb([...roofPlan.slice(12),roofPlan[0],roofPlan[1]].reverse(),tall,.289,false);
  curb(roofPlan.slice(5,9).reverse(),tall,.261,false);
  penthouse(roofWest,tall,pent,false);
  penthouse(roofEast,tall,pent,true);
  // Pair of crowns on the diagonal spine, registered from the 2023 scan.
  lantern(1412.383,-1119.583);lantern(1415.348,-1116.608);
  for(const [x,y,w,d,h]of [[1406.186,-1124.931,1.56,1.286,.862],
    [1408.492,-1124.179,.706,1.257,1.624],[1411.461,-1124.338,.735,.821,2.527],
    [1412.069,-1124.383,.712,.78,2.591]]){
    B(x,y,tall-.052,x+w,y+d,tall+h,slate);
    B(x-.031,y-.04,tall+h-.11,x+w+.041,y+d+.033,tall+h+.008,light);
    for(let j=0;j<h/.196;j++)B(x+.059,y+d-.051,tall+.083+j*.154,x+w-.066,y+d+.02,tall+.143+j*.154,rib);
  }
  panelSeams([[1405.071,-1125.684],[1413.973,-1125.673],
    [1421.156,-1118.796],[1411.947,-1118.786]],tall,9,10);
  panelSeams([[1410.359,-1118.751],[1421.032,-1118.616],
    [1420.995,-1106.637],[1417.832,-1107.103]],tall,7,10);
  panelSeams([[1396.692,-1133.345],[1405.692,-1133.254],
    [1405.666,-1128.516],[1396.607,-1128.557]],tall,9,6);
}
export function marriottRoof(){
  group('525 Bay • stepped setbacks, steel and glass inclined hood');
  stairTops();
  group('525 Bay • 142205 and 142206 upper mechanical enclosure, lanterns and twin shutters');
  splayedRoof();
}

