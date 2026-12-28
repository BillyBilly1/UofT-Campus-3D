// The Granite squares on the Grosvenor side and the round corrugated
// vessels on Surrey are visible in the walk at 1118–1124 and 1151–1166.
import {
  M,B,group,v,Z,rod,segment,letters,plate,metal,zinc,aluminium,ash,shadow,light,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { oval } from '../../../core/shapes.js';
import { hedge } from '../../design.js';
import { southParked } from '../../assets.js';
import { fit } from './manufactured.js';
import { stairRails,parkStairs } from './entries.js';

const road=new M(0x605e58,.0222),sunken=new M(0x4f4b48,.0214),soil=new M(0x443022,.0217),
  edge=new M(0x969086,.0214),cement=new M(0xbdb7ab,.0214),walk=new M(0xa8a197,.0214),
  granite=new M(0x92897f,.0214),pine=new M(0x365229,.0217),shade=new M(0x294025,.0217),
  paint=new M(0xebe5cc,.0214),black=new M(0x2f2926,.351),leaf=new M(0x617b3c,.0217),
  white=new M(0xf6f0e7,.29),cream=new M(0xf2dcba,1.67);
const pots=[
  [1104.429,-226.992],[1105.913,-226.989],[1107.334,-226.997],
  [1143.944,-235.084],[1145.392,-235.079],[1146.837,-235.078],
  [1143.899,-240.052],[1145.372,-240.054],[1146.798,-240.049],
];
const round=[[1148.624,-240.737],[1147.845,-239.709],[1147.87,-235.507],[1148.62,-234.491]];
const beds=[[1105.93,-224.891],[1109.167,-224.872]];
const trees=[[1107.162,-229.061],[1107.174,-227.947],[1115.49,-229.099],
  [1142.97,-235.948],[1142.997,-239.26]];
function flowers(fine) {
  for(const [x,y] of [[-.214,.044],[.134,.195],[.147,-.146],[-.19,-.22]]){
    oval(v(x,y,.014),v(.129,.116,.06),leaf,5,3);
    if(!fine)continue;
    const z=y<0?.078:.122;
    rod(v(x,y,.006),v(x+.021,y+.031,z),.007,pine,4);
    oval(v(x+.021,y+.031,z),v(.053,.053,.031),white,6,3);
  }
}
export function ribbed(fine){
  rod(v(0,0,.003),v(0,0,.143),.339,edge,fine?19:8,.436);
  rod(v(0,0,.136),v(0,0,.816),.476,cement,fine?28:10);
  rod(v(0,0,.811),v(0,0,.824),.42,soil,14);
  if(fine){
    for(let i=0;i<32;i++){
      const angle=i*Math.PI/16,x=.464*Math.cos(angle),y=.464*Math.sin(angle);
      rod(v(x,y,.159),v(x,y,.782),.036,cement,5);
    }
    rod(v(0,0,.089),v(0,0,.158),.489,cement,24);
    rod(v(0,0,.774),v(0,0,.814),.495,cement,24);
  }
}
function evergreen(fine) {
  B(-.476,-.477,.081,.475,.477,.716,edge);
  B(-.481,-.481,.65,.483,.483,.742,cement);
  B(-.419,-.42,.738,.421,.42,.751,soil);
  rod(v(0,0,.742),v(0,0,2.486),.415,shade,fine?13:7,.017);
  if(!fine)return;
  for(let j=0;j<5;j++){
    const r=.282-j*.052,y=.966+j*.289;
    for(let i=0;i<7;i++){
      const a=i*Math.PI*2/7+j*.512;
      oval(v(Math.sin(a)*r,Math.cos(a)*r,y),v(r*.519,r*.536,.228),pine,5,3,.773);
    }
  }
}
export function frostOrders() {
  for(const [x,y] of round)fit(ribbed,v(x,y,.175),0,1,1,38);
  for(const [x,y] of trees)fit(evergreen,v(x,y,.163),0,1,1,41);
  for(const [x,y] of pots)fit(flowers,v(x,y,.843),0,1,1,25);
  for(const [x,y] of beds)for(const dx of [-.72,0,.72])fit(flowers,v(x+dx,y,.647),0,1,1,28);
}
function pot(x,y,w,d,z,h){
  B(x-w+.056,y-d+.055,z,x+w-.055,y+d-.052,z+.103,sunken);
  B(x-w,y-d,z+.087,x+w,y+d,z+h,granite);
  B(x-w+.064,y-d+.066,z+h-.009,x+w-.07,y+d-.07,z+h+.007,soil);
  for(const s of [-1,1]) {
    B(x+s*w-.021,y-d,z+h-.039,x+s*w+.02,y+d,z+h+.048,edge);
    B(x-w,y+s*d-.021,z+h-.041,x+w,y+s*d+.021,z+h+.047,edge);
  }
  block(x-w,y-d,x+w,y+d);
}
function court(){
  B(1103.737,-230.151,.128,1123.394,-223.24,.1949,walk);
  for(const x of [1104.413,1106.452,1108.473,1110.481,1112.537,1114.528,1116.542,1118.516,1120.517,1122.572])
    B(x,-230.017,.192,x+.012,-223.254,.201,edge);
  for(const y of [-225.892,-228.413])
    B(1103.764,y,.192,1123.376,y+.017,.203,shadow);
  B(1141.979,-240.455,.113,1149.356,-234.474,.168,cement);
  for(const x of [1142.815,1144.982,1147.131,1149.193])
    B(x,-240.452,.155,x+.018,-234.491,.179,edge);
  B(1142.451,-237.453,.156,1149.209,-237.437,.183,edge);
  for(const [x,y] of pots)pot(x,y,.527,.527,x<1140?.194:.168,x<1140?.642:.668);
  for(const [x,y] of beds)pot(x,y,1.232,.487,.195,.445);
  for(const [x,y] of [...round,...trees])block(x-.414,y-.418,x+.414,y+.417);
  for(const [x,y] of [[1098.899,-227.647],[1125.089,-226.952]]) {
    rod(v(x,y,.115),v(x,y,1.196),.249,cement,9);
    rod(v(x,y,1.138),v(x,y,8.459),.058,aluminium,9);
    block(x-.18,y-.184,x+.184,y+.187);
  }
  for(const [a,b] of [
    [[1079.275,-228.731],[1106.479,-228.767]],[[1115.017,-228.921],[1143.221,-228.966]],
    [[1143.266,-228.745],[1143.289,-234.268]],[[1143.138,-240.601],[1143.082,-244.739]],
    [[1078.275,-229.937],[1078.201,-244.811]]]){
    hedge(v(...a,.14),v(...b,.14),1.146,1.018,0x415c2c,8);
    block(Math.min(a[0],b[0])-.369,Math.min(a[1],b[1])-.36,
      Math.max(a[0],b[0])+.372,Math.max(a[1],b[1])+.359);
  }
  // Through rail is on the west. Leave the east shoulder clear for the
  // horizontal ramp return off the top landing.
  stairRails(parkStairs.frostNorth,aluminium,1,[-1]);
  for(const x of [1108.304,1113.435]) {
    B(x-.081,-227.747,.182,x+.081,-227.582,1.043,metal);
    B(x-.076,-227.756,.844,x+.076,-227.565,.968,cream);
  }
  const f=segment([1121.817,-224.851],[1122.469,-225.445]);
  f.ledge(.476,.598,.148,1.478,-.092,.067,metal);
  f.ledge(.216,.867,1.451,2.049,-.05,.086,new M(0x254790,.304));
  rod(f.at(.546,1.898,.095),f.at(.546,1.898,.138),.054,white,7);
  for(const [a,b] of [[[.545,1.811],[.574,1.662]],[[.545,1.735],[.393,1.735]],
    [[.578,1.665],[.432,1.679]],[[.429,1.677],[.342,1.523]]])
    rod(f.at(...a,.114),f.at(...b,.114),.018,white,5);
  for(let i=0;i<8;i++) {
    const q=j=>f.at(.574+.132*Math.cos(j*.599+.285),1.641+.129*Math.sin(j*.599+.285),.112);
    rod(q(i),q(i+1),.011,white,5);
  }
  block(1121.981,-225.362,1122.226,-225.16);
}
function passage(){
  // The two cars below the link in the leaf-off orthophoto sit outside
  // the old projection in T139576. That projection is not a roof.
  plate([[1072.42,-252.942],[1077.229,-247.316],[1079.821,-244.344],[1125.87,-244.328],
    [1125.858,-274.167],[1096.895,-274.167],[1081.01,-302.052],[1076.1,-301.287],
    [1068.38,-293.841],[1088.605,-262.897]],.149,road);
  B(1116.902,-268.416,.127,1153.607,-261.732,.162,road);
  B(1140.307,-269.794,.113,1148.76,-268.624,.181,walk);
  B(1149.178,-271.576,.08,1151.703,-258.584,.17,walk);
  for(const x of [1109.566,1112.294,1115.012,1117.738]){
    B(x,-273.187,.132,x+.069,-267.347,.162,paint);
  }
  for(const [x,y,a,c] of [
    [1110.924,-270.401,Math.PI/2,0x242734],[1113.646,-270.428,Math.PI/2,0x9d3928],[1116.249,-270.52,Math.PI/2,0x9c5438],
    [1098.001,-248.183,-.664,0xe3ded6],[1095.657,-252.221,-.373,0x5c5a5b],
  ]){
    southParked(v(x,y,.153),a,c);
    block(x-(x>1100?.962:1.923),y-(x>1100?2.25:1.103),x+(x>1100?.962:1.923),y+(x>1100?2.25:1.112));
  }
  for(const [x,y] of [[1101.297,-259.308],[1142.568,-265.038]]) {
    rod(v(x,y,.14),v(x,y,.17),.357,metal,13);
    rod(v(x,y,.169),v(x,y,.174),.309,zinc,13);
    for(let i=-2;i<=2;i++)B(x-.202,y+i*.093-.019,.172,x+.202,y+i*.093+.013,.186,metal);
  }
}
export function frostNorthCourt(){
  group('弗罗斯特北楼庭院、坡道与连廊车道 · Frost North court and covered drive');
  court();
  passage();
}
