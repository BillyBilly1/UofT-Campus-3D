// The T139127–132 survey predates demolition. The 2025 ortho still shows
// the basement slab at 100 College. The December 23 photo shows a graded
// site and retained low wall, also visible behind Surrey Place in May.
import {
  M,B,group,v,Z,segment,plate,rod,ring,aluminium,zinc,metal,ash,light,charcoal,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { southParked } from '../../assets.js';
const brick=new M(0x824333,.0215),repointed=new M(0x91614d,.0215),
  concrete=new M(0x907c68,.0214), coping=new M(0x785845,.0216),
  limestone=new M(0xc4b49e,.0216),soil=new M(0x89724e,.0217),
  lawn=new M(0x878451,.0217),verge=new M(0x677447,.0217),
  paver=new M(0xb4aa9d,.0214),asphalt=new M(0x656465,.0222),
  paint=new M(0xe4e0cf,.0214);
function boundary() {
  const plan=[[1103.997,-336.725],[1104.182,-341.388],[1149.632,-341.498],[1149.604,-340.313]];
  for(let k=1;k<plan.length;k++) {
    const f=segment(plan[k],plan[k-1]),w=f.width;
    f.ledge(-.086,w+.07,.062,1.082,-.419,.011,concrete);
    f.ledge(-.064,w+.069,1.076,2.907,-.378,.002,brick);
    f.ledge(-.116,w+.113,2.863,2.972,-.441,.082,coping);
    f.ledge(-.135,w+.136,2.965,3.024,-.468,.113,metal);
    for(let c=2.556;c<w-.139;c+=3.716)
      f.panel(c,c+.021,.219,1.087,.021,coping);
    if(k===2) {
      for(const [x,n,z,h] of [[1.244,2.102,2.278,2.674],[13.172,2.442,1.114,1.985],
        [22.759,1.725,1.117,2.459],[36.293,1.412,1.088,1.827]])
        f.panel(x,x+n,z,h,.019,repointed);
      for(const x of [1.733,3.198,17.552,32.731]) {
        f.ledge(x-.098,x+.092,2.526,2.704,-.043,.167,zinc);
        f.ledge(x-.089,x+.089,2.567,2.697,.166,.184,light);
      }
    }
  }
  block(1103.732,-341.567,1149.802,-340.858);
  block(1103.727,-341.521,1104.457,-336.68);
}
function cycleRing(x) {
  const y=-387.166;
  rod(v(x,y,.183),v(x,y,1.082),.038,metal,8);
  ring(v(x,y,.767),v(1,0),Z,.273,.032,metal,16);
  for(const z of [.493,1.031])rod(v(x,y-.061,z),v(x,y+.06,z),.042,zinc,6);
  block(x-.207,y-.048,x+.209,y+.048);
}
function curb() {
  for(const x of [1098.453,1108.366,1128.647,1135.775]) cycleRing(x);
  for(const x of [1089.743,1105.944,1123.344,1139.478]) {
    B(x-1.285,-383.816,.156,x+1.18,-381.818,.207,verge);
    B(x-1.33,-383.837,.177,x+1.23,-383.758,.247,light);
    B(x-1.33,-381.876,.181,x+1.23,-381.794,.241,light);
  }
  B(1084.339,-387.94,.159,1158.744,-383.861,.194,paver);
  B(1085.612,-384.134,.187,1158.739,-383.944,.228,ash);
  for(let x=1084.834;x<1158;x+=2.486)B(x,-387.802,.19,x+.026,-384.121,.2,ash);
  B(1087.536,-385.674,.194,1158.072,-385.647,.202,concrete);
  for(const x of [1092.463,1148.718]) {
    B(x-.35,-387.564,.192,x+.344,-387.168,.201,charcoal);
    for(let k=0;k<11;k++)B(x-.311+.06*k,-387.558,.196,x-.294+.06*k,-387.184,.21,zinc);
  }
}
function access() {
  // The driveway along the east property line remains open by No. 88.
  B(1150.013,-379.972,.108,1173.431,-348.123,.17,asphalt);
  for(let k=0;k<=8;k++) {
    const y=-375.149+k*2.886;
    B(1166.28,y,.163,1171.803,y+.073,.182,paint);
    if(k<8)B(1171.11,y+.336,.163,1171.293,y+2.492,.291,ash);
  }
  for(const [y,tint] of [[-373.695,0x31323a],[-367.925,0xe1ded2],[-365.044,0x8f8882],
    [-359.231,0x425366],[-353.596,0x222a30]]) {
    southParked(v(1168.696,y,.175),Math.PI,tint);
    block(1166.394,y-.907,1170.946,y+.906);
  }
  for(const y of [-378.288,-362.721,-350.87]) {
    B(1150.257,y-.143,.157,1150.533,y+.147,.34,concrete);
    rod(v(1150.39,y,.327),v(1150.39,y,1.264),.071,metal,8);
    rod(v(1150.39,y,1.076),v(1150.39,y,1.173),.074,paint,8);
  }
  B(1150.418,-383.207,.118,1173.116,-379.96,.189,paver);
  B(1150.429,-383.202,.18,1173.128,-383.089,.211,limestone);
}
export function banting() {
  group('班廷楼旧址、保留围墙与学院街步道 · Former Banting site and retained wall, College Street');
  plate([[1080.126,-383.891],[1080.007,-341.288],[1104.186,-341.134],
    [1149.971,-341.398],[1150.072,-380.396],[1149.617,-383.916]],.155,lawn);
  B(1080.072,-341.397,.109,1104.746,-331.053,.165,asphalt);
  B(1103.715,-341.619,.102,1132.815,-330.396,.164,verge);
  B(1149.583,-348.244,.098,1162.497,-332.206,.163,asphalt);
  B(1080.113,-383.876,.139,1149.598,-381.473,.175,verge);
  B(1080.916,-381.411,.143,1149.991,-381.168,.175,soil);
  boundary();curb();access();
}
