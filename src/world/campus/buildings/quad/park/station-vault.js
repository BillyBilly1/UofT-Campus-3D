// University / College NE vestibule (OSM 110122087). Unlike the other
// houses at this intersection its west end looks into the lift and the
// entrance is split east of the lift, with a fixed central wind screen.
import {
  B, M, X, Y, v, rod, quad, tri, glazing, inscription, panel, place,
  emitter, ash, lead, cream, zinc, charcoal,
} from '../../charles/parts.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hedge } from '../../design.js';

const copper=new M(0x78a59d,.37),seam=new M(0x548278,.39),
  pier=new M(0xb8afa3,.0214),tile=new M(0xe1ded9,.0212),
  pale=new M(0xd5d0cb,.0214),bracket=new M(0x363d3d,.39),
  bright=new M(0xfff7dd,1.56),red=new M(0xb0384b,.34),
  silver=new M(0xb3b7b8,.44),blue=new M(0x3289b3,.36),
  yellow=new M(0xf0b942,.39),black=new M(0x202026,.36),
  white=new M(0xf1f0eb,-1.3),seal=new M(0x3c574e,.39);
const h=2.94,length=12.23;
const at=(j,y,r=3.315)=>v(Math.cos((j*Math.PI)/28)*r,y,h+Math.sin((j*Math.PI)/28)*r*.924);
function ribs() {
  for(let i=0;i<28;i++){
    quad(at(i,-.331),at(i,length+.331),at(i+1,length+.331),at(i+1,-.331),copper);
    quad(at(i+1,-.321,3.033),at(i+1,length+.321,3.033),at(i,length+.321,3.033),at(i,-.321,3.033),cream);
    for(let j=0;j<=41;j++){
      const d=-.265+j*(length+.53)/41;
      // The raised parts of folded copper joints run over the whole vault.
      quad(at(i,d-.017),at(i,d,3.373),at(i+1,d,3.373),at(i+1,d-.017),seam);
      quad(at(i,d,3.373),at(i,d+.018),at(i+1,d+.018),at(i+1,d,3.373),seam);
    }
    for(let j=0;j<5;j++) {
      const d=.411+j*(length-.822)/4;
      quad(at(i+1,d-.018,3.008),at(i+1,d+.018,3.008),at(i,d+.018,3.008),at(i,d-.018,3.008),silver);
    }
  }
}
function buttress(s,y){
  // Exposed aggregate slopes towards College. The bevel continues across
  // the outside arris while the glass line remains vertical, behind the fin.
  const rim=(t,z)=>{
    const a=z>1?3.111:3.448,d=.341;
    const p=[[2.358,-d],[a-.081,-d],[a,-d+.084],[a,d-.09],[a-.093,d],[2.356,d]][t];
    return v(p[0]*s,y+p[1],z);
  };
  for(let i=0;i<6;i++){
    const j=(i+1)%6;
    quad(rim(i,.195),rim(j,.195),rim(j,2.872),rim(i,2.872),pier);
  }
  for(const z of [.366,1.178,2.45])
    rod(v(2.584*s,y-.354,z),v(2.584*s,y-.338,z),.019,lead,7);
}
function sides(){
  for(const s of [-1,1]){
    const n=(length-.661)/3;
    for(let j=0;j<=3;j++) {
      const d=.331+j*n;
      buttress(s,d);
      if(j===3)continue;
      const a=d+.283,b=d+n-.287;
      B(s*2.295,a,.19,s*2.526,b,1.144,pier);
      B(s*2.261,a,1.132,s*2.569,b,1.207,pale);
      B(s*2.381,a,1.206,s*2.402,b,h-.043,glazing());
      for(const y of [a,(a+b)/2,b]) B(s*2.327,y-.034,1.156,s*2.509,y+.028,h,silver);
      for(const z of [1.212,2.781]) B(s*2.336,a,z,s*2.457,b,z+.068,silver);
    }
    B(s*2.336,-.032,h-.14,s*3.138,length+.037,h-.087,bracket);
    B(s*2.416,-.05,h-.103,s*3.167,length+.05,h+.05,pale);
    if(s>0)for(const y of [3.776,7.693]){
      B(3.108,y-.252,2.65,3.246,y+.259,2.904,bracket);
      quad(v(3.146,y-.221,2.827),v(3.421,y-.221,2.617),
        v(3.421,y+.221,2.617),v(3.146,y+.221,2.827),pale);
      B(3.13,y-.197,2.618,3.351,y+.188,2.665,bright);
    }
  }
}
function access(x,y,z,size){
  place(v(x,y,z),X,()=>{
    const p=(a,b)=>v(a*size,-.021,b*size);
    B(-.51*size,-.012,-.51*size,.51*size,.014,.51*size,blue);
    rod(p(.098,.303),p(.098,.303).add(Y.scale(.032)),.087*size,white,9);
    for(const [a,b] of [[[.083,.15],[.051,-.111]],[[.07,.079],[-.172,.085]],
      [[.06,-.109],[-.163,-.095]],[[-.147,-.096],[-.293,-.297]]])rod(p(...a),p(...b),size*.031,white,5);
    const q=i=>p(.101+.219*Math.cos(i*.48-.181),-.144+.214*Math.sin(i*.48-.181));
    for(let i=0;i<11;i++)rod(q(i),q(i+1),size*.022,white,4);
  });
}
function mark(x,y,z) {
  place(v(x,y,z),X,()=>{
    for(const t of [-1,1]){
      const top=v(.053*t,-.017,.047),end=v(.203*t,-.017,.047);
      quad(top,end,end.add(v(-.052*t,0,-.071)),top.add(v(0,0,-.071)),red);
      for(let i=0;i<3;i++)
        rod(top.add(v(0,-.007,-.024*i)),end.add(v(-.016*i*t,-.007,-.024*i)),.006,white,4);
    }
    const corners=[[0,-.107],[-.079,-.04],[-.082,.058],[0,.101],[.081,.057],[.077,-.043]];
    for(const [i,p] of corners.entries()){
      const a=v(p[0],-.036,p[1]),b=corners[(i+1)%corners.length],c=v(b[0],-.036,b[1]);
      tri(a,c,v(0,-.036,0),red);
      rod(a,c,.008,white,4);
    }
    inscription('TTC',-.071,-.052,-.026,.142,.069,white);
  });
}
function stationName(east){
  B(-2.429,.028,2.441,2.435,.192,2.961,pale);
  if(east){
    B(-2.403,-.102,2.461,2.403,.057,2.951,black);
    B(-2.392,-.113,2.875,2.391,-.088,2.931,yellow);
    for(const x of [-1.098,.476,1.686])B(x-.012,-.121,2.473,x+.011,-.084,2.944,black);
    inscription('QUEEN S PARK',-2.178,-.133,2.594,1.031,.157,white);
    rod(v(-1.706,-.142,2.703),v(-1.693,-.146,2.757),.008,white,4);
    access(1.907,-.13,2.698,.201);
    B(2.111,-.148,2.597,2.313,-.111,2.797,white);
    B(2.143,-.16,2.624,2.284,-.145,2.728,black);
    for(const x of [2.175,2.217,2.257]){
      rod(v(x,-.165,2.633),v(x,-.164,2.691),.012,white,5);
      rod(v(x,-.164,2.701),v(x,-.165,2.712),.016,white,6);
    }
  }else{
    B(-1.571,-.028,2.544,1.571,.132,2.878,black);
    mark(-1.237,-.036,2.708);
    inscription('QUEEN S PARK',-.923,-.056,2.633,1.687,.161,white);
    rod(v(-.164,-.058,2.749),v(-.146,-.057,2.796),.009,white,4);
    access(.986,-.064,2.719,.224);
    rod(v(1.297,-.069,2.719),v(1.297,-.045,2.719),.113,yellow,15);
    inscription('1',1.259,-.084,2.659,.076,.122,black);
  }
}
function fan(east){
  for(let i=0;i<28;i++){
    quad(at(i,-.331),at(i+1,-.331),at(i+1,-.331,3.032),at(i,-.331,3.032),seam);
    quad(at(i,-.341,3.287),at(i+1,-.341,3.287),at(i+1,-.341,3.066),at(i,-.341,3.066),copper);
    quad(at(i,-.331,3.032),at(i+1,-.331,3.032),at(i+1,.228,3.032),at(i,.228,3.032),copper);
    tri(v(0,.214,h),at(i,.214,3.032),at(i+1,.214,3.032),glazing());
    quad(at(i,.151,3.032),at(i+1,.151,3.032),at(i+1,.151,2.977),at(i,.151,2.977),silver);
  }
  for(const x of [-1.337,-.071,1.314]){
    B(x-.029,.129,h,x+.032,.263,h+.923*Math.sqrt(3.032**2-x*x),silver);
  }
  if(east)for(let i=0;i<37;i++) {
    const z=h+.027+i*.074,r=Math.sqrt(3.011**2-((z-h)/.924)**2);
    panel(-r,r,.247,z,z+.021,bracket);
  }
  stationName(east);
}

function westEnd() {
  fan(false);
  B(-2.392,.186,.189,2.398,.47,1.127,pier);
  B(-2.402,.126,1.128,2.404,.481,1.207,pale);
  panel(-2.384,2.386,.231,1.172,2.463,glazing());
  for(const x of [-2.333,-1.243,.078,1.265,2.338])
    B(x-.027,.13,1.129,x+.026,.319,2.474,silver);
  for(const z of [1.184,2.418]) B(-2.378,.117,z,2.38,.346,z+.054,silver);
}
function eastEnd() {
  fan(true);
  B(-.862,.161,.191,1.409,.34,.352,pier);
  panel(-.857,1.406,.235,.345,2.453,glazing());
  B(-.85,.21,1.181,1.403,.224,1.374,tile);
  for(const x of [-2.335,-.872,-.197,1.038,1.412,2.319])
    B(x-.034,.098,Math.abs(x)>2?.198:.311,x+.036,.322,2.46,silver);
  B(-.86,.116,.334,1.433,.35,.404,silver);
  for(const [a,b] of [[-2.316,-.874],[1.411,2.339]]){
    B(a,.127,2.219,b,.37,2.319,silver);
    panel(a,b,.22,2.314,2.46,glazing());
  }
  for(const [x,z] of [[-2.563,1.624],[2.611,1.528]]) {
    B(x-.14,-.018,z-.105,x+.138,.011,z+.11,bracket);
    panel(x-.122,x+.123,-.029,z-.09,z+.098,tile);
    panel(x-.103,x+.093,-.038,z+.011,z+.044,red);
  }
}
function lift(){
  // West sight line runs through an unobstructed fixed pane to the lift.
  B(-2.342,4.843,.203,1.104,7.716,4.472,zinc);
  for(const x of [-2.21,-1.487,-.749,-.024,.711])
    B(x-.014,4.782,.231,x+.02,4.863,4.391,silver);
  B(-2.276,4.81,2.322,1.05,4.914,2.468,lead);
  B(-2.351,4.757,4.429,1.114,7.741,4.528,bracket);
  place(v(-.596,7.729),X.scale(-1),()=>{
    B(-1.19,-.065,.219,1.174,.086,2.573,bracket);
    for(const s of [-1,1]) {
      B(.014*s,-.093,.227,.749*s,-.043,2.404,silver);
      B(.714*s,-.124,.216,.796*s,.066,2.447,lead);
      B(.814*s,-.101,.21,1.145*s,-.058,2.452,zinc);
      B(.939*s-.045,-.129,1.146,.939*s+.043,-.071,1.47,lead);
      B(.924*s-.019,-.138,1.306,.924*s+.021,-.117,1.388,white);
    }
    B(-.78,-.115,2.419,.79,-.044,2.504,silver);
    B(-.948,-.203,2.568,.894,-.056,2.931,black);
    inscription('ELEVATOR',-.809,-.22,2.663,.734,.162,white);
    access(.367,-.226,2.744,.227);
    B(-1.463,-.233,.191,1.538,-.029,.25,silver);
    B(-1.369,-.229,.231,1.471,-.089,.254,lead);
  });
  // The stair and lift connect below grade. A closed rail blocks descent
  // here, like the west concourse. Its two approaches stay walkable.
  for(const x of [1.158,2.197]){
    B(x-.059,6.348,.213,x+.054,9.037,1.144,silver);
    rod(v(x,9.826,.292),v(x,9.826,1.073),.033,lead,6);
    rod(v(x,9.839,1.078),v(x,8.476,1.129),.032,lead,6);
    rod(v(x,8.481,1.132),v(x,6.66,.286),.035,lead,6);
  }
  for(let j=0;j<6;j++){
    B(1.231,7.751+j*.34,.218,2.145,8.077+j*.34,.233+j*.023,lead);
    B(1.231,8.036+j*.34,.212,2.145,8.081+j*.34,.238+j*.023,ash);
  }
  for(const z of [.327,.679,.908])rod(v(1.152,9.895,z),v(2.184,9.891,z),.022,silver,6);
  for(const x of [1.247,1.396,1.543,1.691,1.837,1.997,2.144])
    rod(v(x,9.889,.323),v(x,9.889,1.093),.014,silver,5);
  for(const s of [-1,1]){
    const x=s*2.252;
    B(x-.031,8.021,1.216,x+.027,9.085,2.142,lead);
    B(x-.036,8.084,1.273,x+.033,9.026,2.097,pale);
    for(const j of [0,1,2,3]){
      const y=8.179+j*.214,h=1.349+.114*j;
      B(x-.047,y-.034,h,x+.047,y+.038,1.966,j===0?red:j===2?seam:blue);
    }
  }

  rod(v(1.151,9.894,1.091),v(2.192,9.894,1.091),.042,lead,8);
  for(const x of [-1.052,.977]) for(const y of [2.485,9.931]){
    B(x-.167,y-.613,4.665,x+.174,y+.617,4.772,lead);
    B(x-.153,y-.56,4.633,x+.153,y+.553,4.679,bright);
    rod(v(x,y,4.712),v(x,y,5.627),.027,silver,6);
    emitter(v(x,y,4.415),5.47,22,0xffefd5,2);
  }
}
export function vault(sign,subwayPole) {
  place(v(981.59,-382.131),Y.scale(-1),()=>{
    B(-3.54,-.938,.069,3.538,length+.913,.211,ash);
    for(let i=0;i<8;i++)B(-2.403,1.28+i*1.486,.208,2.402,1.294+i*1.486,.216,pale);
    ribs();
    sides();
    westEnd();
    place(v(0,length),X.scale(-1),eastEnd);
    lift();
    subwayPole(3.763,-.741);
  });
  block(981.56,-385.35,989.397,-378.978);
  block(989.378,-385.518,993.927,-384.477);
  block(989.386,-379.785,993.921,-378.731);
  block(989.384,-384.511,991.53,-383.254);
  block(993.439,-383.032,993.756,-380.677);
  block(980.71,-386.03,980.971,-385.757);
  B(975.68,-385.643,.114,981.32,-378.44,.198,ash);
  B(993.788,-386.683,.102,997.208,-379.08,.187,pier);
  B(981.691,-386.872,.117,997.208,-385.25,.186,ash);
  for(const x of [983.141,986.958,990.855,994.59,996.712])B(x,-386.877,.168,x+.017,-385.279,.196,pier);
  for(let i=0;i<7;i++)B(976.27,-385.544+i*.334,.186,978.32,-385.498+i*.334,.206,lead);
  B(983.33,-378.34,.15,992.18,-377.343,.461,pier);
  hedge(v(984.01,-377.839,.426),v(991.46,-377.839,.426),.607,.86,0x807446,16);
  block(983.33,-378.34,992.18,-377.343);
  hedge(v(980.763,-383.738,.192),v(980.759,-380.451,.192),.73,.906,0x62803b,18);
  block(980.454,-383.772,981.068,-380.432);
}
