// Devonshire Place. Film #170, seconds 704–722, shows the open north
// sidewalk, exposed steel supporting the canopy and a free-standing red
// brick wicket. The roof of the service room is not part of the canopy.
import { M, B, v, X, Y, Z, pair, quad, rod, place, inscription, panel } from '../bloor/detail.js';
import { plate, segment } from '../park-east/common.js';
import { beam } from '../varsity-materials.js';
import { masonry, redBrick, cast, base, stone, joint, concrete, membrane, white,
  zinc, steel, frame, inox, panels, lead, navy, chip, black, cavity, chalk, vision,
  facade, slab, perimeter, downlight, col, fencing } from './pavilion-kit.js';

const house=[[596.33,442.11],[604.01,443.63],[608.24,447.87],[610.27,445.86],
  [613.83,443.1],[611.11,433.8],[596.18,438.78]];
const shade=[[592.62,439.71],[611.85,433.02],[653.24,433.06],[654.75,434.16],
  [656.55,428.02],[592.73,427.62]];
const canopyTop=4.854, rim=5.728;
const darkSteel=new M(0x3f4143,.48), slabEdge=new M(0xc6c3b8,.0212),
  worn=new M(0x8b8a88,.0229),red=new M(0xbb3b2c,.347);
function eastPair(w){
  const l=2.184,r=4.523;
  B(0,0,-.109,l,.251,rim,masonry);
  B(r,0,-.109,w,.251,rim,masonry);
  B(l,0,2.943,r,.266,rim,redBrick);
  B(l,-.031,.031,r,.218,.201,base);
  B(0,-.021,.038,l+.044,.081,.476,cast);
  B(r-.046,-.021,.038,w,.081,.476,cast);
  B(l-.127,-.178,2.921,r+.13,.133,3.026,zinc);
  B(l,2.736,.144,r,2.801,3.018,concrete);
  B(l,.164,.097,r,2.762,.218,stone);
  B(l,.166,2.935,r,2.763,3.021,panels);
  for(const x of [l,r])B(x-.061,.173,.204,x+.059,2.749,2.992,concrete);
  B(l+.119,1.873,.291,r-.096,2.521,1.14,zinc);
  B(l+.079,1.744,1.126,r-.041,2.565,1.216,white);
  B(l+.347,1.877,1.243,l+.977,1.971,1.662,black);
  B(l+.571,1.873,1.196,l+.714,2.063,1.323,steel);
  B(l+.199,.876,2.863,r-.174,1.082,2.945,white);
  for(const s of pair){
    const a=s<0?l+.043:(l+r)/2+.009;
    B(a,.061,.214,a+1.105,.209,1.323,navy);
    B(a,.061,2.269,a+1.105,.209,2.872,navy);
    B(a,.061,1.307,a+.15,.21,2.279,navy);
    B(a+.981,.061,1.298,a+1.105,.21,2.279,navy);
    B(a+.031,.037,.239,a+1.09,.064,.444,steel);
    for(const x of [a+.134,a+.994])B(x-.032,.017,1.297,x+.033,.135,2.289,black);
    for(const z of [1.315,2.253])B(a+.101,.014,z-.028,a+1.015,.164,z+.023,black);
    panel(a+.146,a+.979,.087,1.332,2.249,vision);
    const m=a+(s<0?.982:.117);
    B(m-.041,-.014,.972,m+.044,.087,1.234,steel);
    rod(v(m,-.051,1.089),v(m+s*.242,-.051,1.089),.019,inox,8);
    for(const z of [.833,1.943,2.562])B(a+(s<0?-.013:1.063),.012,z,a+(s<0?.03:1.111),.123,z+.118,zinc);
  }
  for(const x of [l+.014,r-.018])B(x-.039,-.025,.133,x+.039,.224,2.985,lead);
  B(l,-.011,2.857,r,.232,2.952,lead);
  // Vented pier and its louvred header, set clear of the doors.
  B(6.192,-.054,.644,8.219,.049,2.918,lead);
  for(let j=0;j<23;j++){
    const z=.691+j*.094;
    quad(v(6.267,-.128,z),v(8.132,-.128,z),v(8.132,-.039,z+.077),v(6.267,-.039,z+.077),zinc);
  }
  for(const x of [6.23,7.191,8.159])B(x-.032,-.149,.665,x+.031,-.028,2.892,steel);
}
function houseSign(w){
  const edges=[0,1.17,4.546,9.754,13.726,w],grades=[.412,.547,.693,.833,.948];
  for(let k=0;k<grades.length;k++){
    const a=edges[k],b=edges[k+1],h=grades[k];
    B(a,-.051,.034,b,.21,h,cast);
    B(a,.001,h,b,.272,rim,masonry);
    B(a,-.021,h-.017,b,.027,h+.042,base);
    if(k>0)B(a-.009,-.057,.179,a+.012,-.043,h-.075,concrete);
  }
  // Metal letters follow the angle of the brickwork, not the street.
  for(const [word,z,h,l,r] of [['VARSITY CENTRE',2.642,.447,.447,5.757],
    ['ENTRANCE TO STADIUM AND ARENA',2.196,.194,.491,5.628]]){
    inscription(word,l,-.018,z,r-l,h,lead);
    inscription(word,l-.009,-.05,z+.01,r-l,h,inox);
  }
  for(const x of [6.262,11.684,15.208])B(x-.014,-.008,.995,x+.014,.027,4.341,joint);
}
export function entryHouse(){
  facade(house[6],house[5],houseSign);
  facade(house[5],house[4],eastPair);
  for(const i of [0,1,2,3,6]){
    const f=segment(house[i],house[(i+1)%7]),w=f.width;
    f.ledge(0,w,-.111,.467,-.222,.016,cast);
    f.ledge(0,w,.465,rim-.157,-.259,0,i===6?masonry:redBrick);
    f.ledge(0,w,rim-.158,rim-.036,-.283,.027,masonry);
    for(let k=2.948;k<w-.055;k+=2.949)f.ledge(k-.01,k+.01,.12,.464,-.027,.023,concrete);
    if(i===3){
      f.ledge(.436,2.187,.691,3.021,-.041,.076,zinc);
      for(let j=0;j<19;j++)f.ledge(.531,2.114,.763+.112*j,.804+.112*j,.069,.141,steel);
      f.ledge(.291,2.247,3.003,3.086,-.046,.271,lead);
    }
  }
  B(600.611,439.208,0,610.865,441.923,.204,base);
  slab(house,5.318,5.499,membrane,base);
  perimeter(house,5.446,5.714,.016,.273,cast);
  perimeter(house,5.698,rim+.054,.076,.402,inox);
  perimeter(house,5.458,5.593,-.26,.074,steel);
  for(const [x,y] of [[598.171,440.662],[607.887,440.71]]){
    B(x-.519,y-.549,5.49,x+.548,y+.541,5.538,concrete);
    B(x-.444,y-.421,5.532,x+.441,y+.422,5.646,zinc);
    for(const s of pair)B(x+s*.421-.032,y-.428,5.623,x+s*.421+.03,y+.451,5.692,alloyEdge);
  }
  rod(v(603.731,441.538,5.491),v(603.731,441.538,5.922),.143,zinc,10);
  rod(v(603.731,441.538,5.874),v(603.731,441.538,5.984),.216,white,11);
  for(const i of [0,2,5]){const [x,y]=house[i];rod(v(x,y,5.721),v(x,y,5.862),.024,lead,6);}
}
const alloyEdge=new M(0x737473,.471);

function canopyBench(x){
  B(x-1.029,428.549,.16,x+1.049,429.084,.399,worn);
  B(x-1.219,428.404,.379,x+1.217,429.184,.69,stone);
  for(const y of [428.398,429.177])B(x-1.21,y,.651,x+1.223,y+.018,.686,slabEdge);
  B(x-1.126,428.511,.367,x+1.142,429.121,.403,steel);
  for(const s of pair){
    const u=x+s*.901;
    rod(v(u,428.793,.685),v(u,428.793,.697),.016,base,6);
  }
}
function signPanel(){
  const a=v(595.912,428.177),b=v(596.431,429.451);
  facade([b.x,b.y],[a.x,a.y],w=>{
    for(const u of [.086,w-.086]){
      B(u-.046,-.03,.171,u+.052,.073,2.177,black);
      B(u-.129,-.113,.157,u+.124,.145,.214,steel);
    }
    B(.042,-.021,.541,w-.042,.093,2.122,black);
    for(const y of [-.03,.102]){
      B(.073,y-.007,.593,w-.073,y+.011,1.742,chalk);
      B(.073,y-.007,1.766,w-.073,y+.011,2.067,white);
    }
    inscription('TORONTO',.185,-.052,1.847,w-.371,.116,navy);
    inscription('FACULTY OF',.151,-.052,1.21,w-.309,.083,black);
    inscription('KINESIOLOGY',.151,-.052,1.036,w-.312,.098,black);
    inscription('AND PHYSICAL',.151,-.052,.894,w-.312,.085,black);
    inscription('EDUCATION',.151,-.052,.726,w-.312,.097,black);
  });
}
function bottom() {
  // The western run grows in depth beneath the triangular end of the roof.
  const start=[596.991,601.173,605.349,609.528,613.734,617.884,622.057,626.231,630.401,634.575,638.754,642.928,647.101,651.279];
  for(let i=0;i<start.length;i++){
    const x=start[i], y=428.168+(x-592.73)*.00627;
    const n=x<611.85?439.703-(x-592.62)*.348:433.024+(x-611.85)*.00096;
    col(x,y,4.13,.237);
    for(const z of [1.026,2.843,3.99]){
      B(x+.19,y-.136,z,x+.266,y-.066,z+.039,frame);
    }
    if(i===0||i===5||i===10){
      rod(v(x+.251,y-.091,.188),v(x+.251,y-.091,4.329),.054,zinc,8);
      B(x+.188,y-.19,.177,x+.311,y-.039,.629,steel);
    }
    // Keep the beam width in metres even when the west canopy widens.
    B(x-.161,y-.394,4.116,x+.168,n-.038,4.193,steel);
    B(x-.031,y-.394,4.189,x+.031,n-.038,4.448,panels);
    B(x-.158,y-.394,4.412,x+.158,n-.037,4.481,white);
    for(const yy of [y,n-.37]){
      B(x-.182,yy-.072,4.149,x+.183,yy+.048,4.471,frame);
      for(const s of pair)rod(v(x+s*.118,yy,4.088),v(x+s*.118,yy,4.166),.029,zinc,6);
    }
    const px=x-2.09;
    downlight(px,y+.772,4.454,i%2===0);
    if(i<4)downlight(px,n-1.791,4.454,true);
    if(i>3)downlight(px,n-1.482,4.457,i%2===1);
    if(i<=2)downlight(px,y+3.609,4.456,false);
    if(i>3)col(x,n-.338,4.107,.206);
    if(i<4) {
      B(x-.188,n-.209,3.717,x+.182,n+.052,4.434,darkSteel);
      B(x-.193,n-.198,3.667,x+.188,n+.071,3.741,lead);
    }
  }
  // Closely spaced metal deck folds between the transverse I sections.
  for(let y=428.169;y<439.516;y+=.177){
    const x=y<433.013?654.066:592.62+(439.682-y)/.348;
    if(x<593)continue;
    quad(v(592.799,y,4.464),v(592.799,y+.047,4.436),v(x,y+.047,4.436),v(x,y,4.464),zinc);
    quad(v(592.799,y+.047,4.436),v(592.799,y+.093,4.436),v(x,y+.093,4.436),v(x,y+.047,4.436),steel);
  }
  B(611.786,432.458,4.003,653.272,432.978,4.384,cast);
  B(612.031,432.548,3.942,653.258,432.962,4.073,base);
  facade([596.133,438.521],[611.397,433.237],w=>{
    B(.064,-.287,3.825,w,.108,4.499,darkSteel);
    B(3.382,-.359,3.188,w-.091,-.089,4.091,lead);
    B(3.382,-.393,3.14,w-.07,-.064,3.218,zinc);
  });
}
function trackApron(){
  // A pale perimeter walk follows lane eight all the way to the stand.
  // Cut its inner edge against the same arc as the track and tuck 5 cm
  // beneath the paint. The low blue access strip ends at the wicket.
  const r=36.52+8*1.209,arc=(i,d=0)=>{
    const a=i*Math.PI/96;
    return [642.12-(r+d)*Math.cos(a),482.93-(r+d)*Math.sin(a)];
  };
  const walk=[[602.343,453.719],[609.814,446.146],[612.819,433.558],[652.868,433.132],
    [678.222,448.892],[681.178,444.247],[687.264,448.169],[692.707,445.343],
    [697.184,445.217],[696.481,464.386],[690.995,482.939]];
  for(let i=96;i>=20;i--)walk.push(arc(i,-.067));
  plate(walk,.152,worn);
  for(let i=20;i<96;i++){
    const a=arc(i,-.029),b=arc(i,.851),c=arc(i+1,.851),d=arc(i+1,-.029);
    plate([a,b,c,d],.158,new M(0x446791,.23));
    if(i%2===0){
      const e=arc(i,.969),f=arc(i+1,.969);
      plate([b,e,f,c],.161,steel);
    }
  }
  plate([[611.347,433.623],[612.735,438.586],[619.724,438.539],[619.667,433.241]],.164,concrete);
  plate([[608.051,447.873],[610.301,445.866],[613.856,443.167],[611.121,433.846],
    [615.339,433.298],[618.827,443.698],[611.862,450.991]],.165,concrete);
}
export function canopy(){
  trackApron();
  slab(shade,4.454,canopyTop,membrane,steel);
  perimeter(shade,canopyTop-.238,canopyTop+.081,.019,.174,lead);
  perimeter(shade,canopyTop+.062,canopyTop+.118,.064,.227,frame);
  perimeter(shade,canopyTop-.096,canopyTop+.038,-.168,.069,steel);
  const drain=segment([592.713,427.623],[656.538,428.028]);
  drain.ledge(.129,drain.width-.11,canopyTop+.001,canopyTop+.01,.221,.517,zinc);
  for(let j=0;j<26;j++){
    const u=.167+j*2.445;
    const d=u<19.015?11.787-u*.354:4.783;
    drain.ledge(u,u+.019,canopyTop-.005,canopyTop+.009,.377,d,concrete);
    drain.ledge(u,u+.013,4.464,canopyTop+.029,-.049,.056,zinc);
  }
  for(const x of [596.986,617.877,638.748]){
    const y=428.142+(x-592.724)*.00631;
    rod(v(x,y,canopyTop),v(x,y,canopyTop+.072),.158,zinc,9);
    rod(v(x,y,canopyTop+.064),v(x,y,canopyTop+.084),.131,black,9);
  }
  bottom();
  for(const x of [599.04,603.245,615.714,624.152])canopyBench(x);
  signPanel();
  // Public pavement reaches the track fence. Keep the adjoining lane open.
  plate([[592.423,427.644],[656.52,428.061],[654.97,434.218],[611.6,434.231],
    [596.12,439.86],[592.555,440.311]],.169,concrete);
  for(let x=593.937;x<=654;x+=2.089){
    const y=x<611.85?439.676-(x-592.62)*.348:433.142;
    B(x,428.109,.165,x+.016,y,.178,base);
  }
  for(let j=0;j<6;j++){
    const y=428.618+j*1.988;
    B(593.131,y,.167,y<433.109?654.107:592.591+(439.782-y)/.348,y+.017,.178,base);
  }
  for(const [x,y] of [[598.393,431.298],[621.011,430.694],[648.11,431.043]]){
    rod(v(x,y,.168),v(x,y,.187),.247,lead,12);
    for(let j=-4;j<=4;j++){
      const d=Math.sqrt(.227**2-(j*.049)**2);
      B(x-d,y+j*.049-.009,.181,x+d,y+j*.049+.01,.192,steel);
    }
  }
  fencing([611.23,433.745],[613.124,433.151],true);
  fencing([613.124,433.151],[648.51,433.196]);
  fencing([648.51,433.196],[653.246,433.219],true);
}
