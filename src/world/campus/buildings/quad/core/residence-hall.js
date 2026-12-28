// Glazed academic and residential ground floor. Basis for the corridor,
// seminar tables, stair bays, lift lobbies and Bloor entrances is the
// October 2003 U of T classroom wing plan, drawing E, p.28. The coffee
// bar is modelled independently in bloor-central/south.
import { B, M, v, Z, rod, segment, group, letters, emitter, quad, plate } from '../../park-east/common.js';
import { iron, lead, zinc, sides, brass } from './joinery.js';
import { fit } from './fittings.js';
import { podium } from './residence-podium.js';
import { residenceDoors } from '../../../../../simulation/campus/quad-residence.js';

const glass=new M(0xb3d4dc,-6),greenGlass=new M(0x9cbdc7,-7.47),
  chair=new M(0x794242,.25),uplight=new M(0xffecc5,1.34),mercury=new M(0xe0e9e3,1.42),
  porcelain=new M(0xe7e1d7,.31),plaster=new M(0xbab6ad,.21),ceiling=new M(0xb5afa3,.25),
  clear=new M(0xcadce3,-8.365),ice=new M(0xaac2c2,.44), mat=new M(0x424240,.26),
  silver=new M(0xc8c9c6,.47),steel=new M(0x383b3e,.41),black=new M(0x1e252e,.34),
  maple=new M(0xbd9066,.0218),oak=new M(0x825735,.0218),floor=new M(0x77756d,.0214),
  terrazzo=new M(0xa19d97,.023),vinyl=new M(0x89908f,.21),bevel=new M(0x4e4841,.32),
  blue=new M(0x173157,.27),signal=new M(0x4dcd75,1.38),teal=new M(0x31727a,.25);

function post(f,x,z,h){
  f.ledge(x-.023,x+.023,z,h,-.252,-.039,steel);
  f.ledge(x-.014,x+.014,z+.048,h-.073,-.081,-.025,silver);
}
function entrance(f,x,width,depth,z,number){
  const a=x-width/2,b=x+width/2,w=b-a,t=z+2.479;
  // Pair of pivot doors at the back of the recess, glazed side cheeks
  // and a canopy return at the head. Bumpers live on the moving leaf.
  f.ledge(a,b,z-.064,z,-depth-.11,.014,terrazzo);
  f.ledge(a+.017,b-.021,z-.006,z+.013,-depth-.049,-depth+.142,silver);
  f.ledge(a+.121,b-.119,z-.002,z+.006,-depth+.15,-.068,mat);
  for(const u of [a,b]){
    post(f,u,z,3.871);
    quad(f.at(u,z,-.128),f.at(u,z,-depth),f.at(u,t,-depth),f.at(u,t,-.128),glass);
    f.ledge(u-.039,u+.041,z,t+.116,-depth-.019,-depth+.065,steel);
    f.ledge(u-.036,u+.034,t-.011,t+.065,-depth-.021,-.055,steel);
    for(const y of [z+.255,z+1.15])f.ledge(u-.022,u+.026,y,y+.027,-depth,-.119,metal);
  }
  f.ledge(a,b,t,t+.132,-depth-.084,-.067,iron);
  f.ledge(a-.076,b+.084,3.681,3.836,-.339,.078,steel);
  f.panel(a,b,t+.123,3.693,-.171,greenGlass);
  f.ledge(a+.074,b-.074,t+.158,3.614,-.344,-.304,blue);
  if(number){
    letters(f,String(number),x,3.354,.853,.326,-.148,porcelain);
    const words=number===321?'WOODSWORTH COLLEGE':'UNIVERSITY OF TORONTO';
    letters(f,words,x,2.915,w-.234,.109,-.145,porcelain);
  }
  for(const s of sides){
    const c=x+w*.25*s,l=c-w*.25+.023,r=c+w*.25-.023;
    f.panel(l,r,z+.124,t-.071,-depth,clear);
    for(const u of [l,r])f.ledge(u-.024,u+.024,z,t,-depth-.049,-depth+.045,steel);
    f.ledge(l,r,z+.015,z+.245,-depth-.053,-depth+.056,zinc);
    f.ledge(l,r,t-.109,t,-depth-.048,-depth+.063,steel);
    f.ledge(l,r,z+1.138,z+1.184,-depth-.011,-depth+.027,vinyl);
    f.ledge(c-.251,c+.254,t-.139,t-.038,-depth-.024,-depth+.125,zinc);
    const pull=x+s*.159;
    rod(f.at(pull,z+.728,-depth+.148),f.at(pull,z+1.561,-depth+.148),.021,silver,7);
    for(const h of [.785,1.484])rod(f.at(pull,z+h,-depth+.037),f.at(pull,z+h,-depth+.152),.018,silver,6);
  }
  f.ledge(a+.092,a+.184,z+1.096,z+1.218,-.137,-.061,iron);
  f.panel(a+.109,a+.17,z+1.174,z+1.194,-.053,signal);
  f.ledge(b-.352,b-.106,z+1.363,z+1.662,-depth,-depth+.024,porcelain);
  for(let j=0;j<5;j++)f.panel(b-.318,b-.144,z+1.472+.036*j,z+1.485+.036*j,-depth+.029,steel);
  f.ledge(a+.162,b-.163,t-.018,t+.021,-.648,-.491,uplight);
  emitter(f.at(x,t-.139,-.463),3.022,18,0xffe8cb,2);
}
const metal=new M(0x797e80,.49);
function windows(f,a,b,n,z,kind){
  if(b-a<.086)return;
  const top=3.864;
  f.ledge(a,b,z-.116,z+.092,-.544,-.041,steel);
  f.ledge(a,b,top-.089,3.947,-.292,-.029,black);
  for(let j=0;j<n;j++){
    const l=a+(b-a)*j/n,r=a+(b-a)*(j+1)/n;
    post(f,l,z+.065,top);
    if(kind==='air'){
      f.panel(l,r,z+.068,top-.065,-.194,black);
      for(let i=0;i<28;i++)f.ledge(l+.026,r-.025,z+.15+.107*i,z+.177+.107*i,-.164,-.024,lead);
      continue;
    }
    if(kind==='frost'){
      f.panel(l,r,z+.059,top-.06,-.229,ice);
      f.panel(l+.007,r-.01,z+.059,top-.06,-.082,new M(0xcae3e4,-7.62));
      continue;
    }
    f.panel(l+.005,r-.005,z+.056,top-.061,-.127,kind==='court'?clear:kind==='commerce'?greenGlass:glass);
    if(kind==='commerce'){
      f.panel(l,r,1.326,1.573,-.101,ice);
      if(j%2===0)letters(f,'ROTMAN COMMERCE',(l+r)/2,1.513,r-l-.214,.119,-.088,black);
    }
    if(kind==='lecture'){
      f.ledge(l,r,3.16,3.246,-.178,-.063,lead);
      f.panel(l+.045,r-.049,2.167,3.75,-.297,vinyl);
    }
    if(kind==='lounge'&&j%2===0){
      f.ledge(l+.091,r-.091,3.691,3.717,-.283,-.151,uplight);
      f.panel(l+.056,r-.052,2.739,3.69,-.371,porcelain);
    }
  }
  post(f,b,z+.073,top);
}
function full(a,b,n,type,z=.184) {
  const f=segment(a,b);
  windows(f,0,f.width,n,z,type);
}
function lobby(f,door,n0,n1,address){
  const {u,width,depth,z}=door;
  windows(f,0,u-width/2,n0,z,'lounge');
  windows(f,u+width/2,f.width,n1,z,'lounge');
  entrance(f,u,width,depth,z,address);
}
function doorSet(key,n0,n1,address) {
  const d=residenceDoors[key];
  lobby(segment(d.a,d.b),d,n0,n1,address);
}
function column(x,y,z=.164) {
  B(x-.236,y-.227,z,x+.221,y+.229,3.96,plaster);
  B(x-.248,y-.246,z,x+.245,y+.251,z+.196,zinc);
  B(x-.26,y-.246,3.576,x+.247,y+.24,3.891,white);
}
const white=new M(0xdbdcd7,.22);
function floorPlate(){
  plate(podium,.181,floor);
  plate(podium,3.812,ceiling,true);
  B(477.562,572.776,.16,491.541,597.436,.622,terrazzo);
  B(480.556,564.359,.16,491.56,572.911,.62,terrazzo);
  for(let j=0;j<3;j++)B(477.771,597.38,.161,491.372,597.704+.292*j,.625-j*.146,terrazzo);
  for(const [x,y] of [[478.11,609.735],[484.04,609.722],[490.051,609.721],
    [478.192,605.128],[484.035,605.186],[490.062,605.179],
    [478.181,601.857],[484.24,601.819],[490.093,601.768],[478.151,582.689],
    [478.12,576.269],[490.013,579.629],[490.261,573.589],[490.151,568.373],
    [493.613,590.037],[499.347,587.413],[515.906,597.073],[517.798,582.777],
    [517.759,590.122],[517.842,575.792],[517.802,566.611],[530.561,566.298],
    [530.498,573.861],[530.624,581.424],[530.998,600.979],[530.953,609.768],
    [523.043,609.666],[517.111,609.688],[511.132,609.819],[516.947,601.037],[523.209,601.049]])column(x,y);
  // Columns and soffit below the street corner never cross the café.
  for(const [x,y,w] of [[478.261,607.116,15.773],[480.049,602.367,14.797],
    [478.542,590.689,9.39],[478.98,578.727,9.014],[494.882,591.552,4.22],
    [510.715,605.117,19.335],[511.141,600.373,18.356],
    [517.437,568.871,12.664],[518.11,577.971,12.723],[517.882,588.497,10.944]]){
    for(const offset of [-.879,.879]){
      B(x,y+offset-.119,3.662,x+w,y+offset+.134,3.8,metal);
      B(x+.057,y+offset-.073,3.633,x+w-.058,y+offset+.086,3.685,mercury);
    }
  }
}
function chairUnit(fine) {
  B(-.214,-.214,.427,.213,.211,.496,chair);
  B(-.202,.158,.514,.203,.231,.858,chair);
  if(!fine){B(-.171,-.032,.028,.171,.058,.438,iron);return;}
  for(const s of sides){
    B(s*.179-.015,-.176,.02,s*.179+.017,-.143,.45,steel);
    B(s*.179-.016,.156,.02,s*.179+.017,.188,.749,steel);
    B(s*.179-.016,-.169,.008,s*.179+.017,.199,.035,zinc);
  }
  B(-.122,.155,.681,.118,.191,.716,lead);
}
function seat(x,y,z,yaw,s=1){fit(chairUnit,v(x,y,z),yaw,s,1,31);}
function meeting(x,y,z,w,len,n) {
  B(x-w/2,y-len/2,z+.697,x+w/2,y+len/2,z+.752,maple);
  for(const s of sides){
    const a=x+s*(w/2-.14);
    for(const u of [y-len*.41,y+len*.41])B(a-.026,u-.026,z,a+.025,u+.025,z+.701,steel);
    for(let j=0;j<n;j++)seat(x+s*(w/2+.35),y-len/2+(j+.5)*len/n,z,-s*Math.PI/2);
  }
  B(x-.101,y-len*.31,z+.751,x+.099,y+len*.31,z+.783,zinc);
}
function sofa(x,y,z,width,orientation){
  const f=segment([x,y],[x+width*orientation[0],y+width*orientation[1]]),n=Math.round(width/.767);
  f.ledge(0,width,z+.111,z+.332,-.874,.012,iron);
  f.ledge(.044,width-.044,z+.249,z+.841,-.833,-.674,teal);
  for(let i=0;i<n;i++)f.ledge(width*i/n+.013,width*(i+1)/n-.014,z+.323,z+.471,-.713,.009,teal);
  for(const x of [0,width-.124])f.ledge(x,x+.122,z+.121,z+.614,-.862,.041,teal);
}
function workstations(){
  // West meeting room, four advice rooms and the two rows of desks.
  B(477.709,584.583,.615,488.39,584.697,3.808,oak);
  B(477.716,597.057,.604,488.381,597.212,3.824,plaster);
  B(488.331,584.695,.611,488.453,597.071,3.833,white);
  B(482.46,590.813,.621,482.554,597.078,3.811,teal);
  B(479.24,596.681,1.875,481.936,596.837,3.196,black);
  B(479.329,596.641,1.98,481.854,596.698,3.095,lead);
  meeting(480.134,594.007,.624,1.293,3.361,5);
  for(let j=0;j<4;j++){
    const y=585.389+1.428*j;
    B(489.872,y,.623,493.367,y+.834,1.382,maple);
    B(489.783,y-.041,1.361,493.438,y+.851,1.415,porcelain);
    for(const x of [490.693,492.39]){
      seat(x,y+.941,.624,0);
      B(x-.251,y+.127,1.505,x+.251,y+.164,1.843,black);
      B(x-.026,y+.156,1.404,x+.027,y+.227,1.665,zinc);
    }
  }
  for(let j=0;j<3;j++){
    const x=478.374+j*1.489;
    B(x,585.32,.62,x+.092,589.746,1.481,mat);
    for(const y of [586.061,587.464,588.824]){
      B(x+.052,y-.337,1.319,x+.839,y+.329,1.385,maple);
      seat(x+1.062,y,.623,-Math.PI/2,.86);
      B(x+.226,y-.238,1.458,x+.264,y+.243,1.806,lead);
      B(x+.221,y-.026,1.381,x+.274,y+.035,1.531,zinc);
    }
  }
  for(const y of [589.326,592.794,595.961]){
    B(482.494,y,.621,488.419,y+.122,3.799,white);
    meeting(485.737,y-1.592,.621,1.062,1.482,2);
  }
  // Lift core backs onto a seating area between the suites and the court.
  B(489.156,593.301,.614,497.051,598.861,3.833,plaster);
  const lift=segment([496.976,593.273],[489.178,593.273]);
  for(const u of [2.319,4.131]){
    lift.ledge(u-.733,u+.735,.607,3.019,-.019,.044,steel);
    for(const s of sides)lift.ledge(u+s*.343-.322,u+s*.343+.328,.632,2.955,.029,.083,metal);
    lift.ledge(u-.18,u+.178,3.113,3.27,-.018,.055,black);
    lift.panel(u-.034,u+.037,3.136,3.236,.067,signal);
  }
  sofa(498.47,587.758,.181,3.884,[0,1]);
  B(495.623,587.683,.137,496.056,590.211,.523,oak);
  B(495.463,587.509,.491,496.27,590.361,.575,maple);
  sofa(491.929,592.764,.626,2.437,[1,0]);
  meeting(482.932,578.697,.623,1.294,4.394,5);
  for(const y of [575.994,578.418,580.842])meeting(488.064,y,.622,1.169,1.462,2);
  B(479.302,575.101,.628,479.879,577.928,1.663,oak);
  B(479.218,575.064,1.64,479.98,577.973,1.697,white);
  B(480.835,580.477,1.662,481.571,580.761,2.067,metal);
}
function lecture(){
  // The east wing terminates in the stepped classroom of drawing E.
  B(521.1,564.561,.174,521.194,572.364,3.805,teal);
  B(521.124,572.334,.172,530.993,572.466,3.801,white);
  for(let j=0;j<5;j++){
    const x=523.122+j*1.427;
    B(x-.053,565.271,.183,x+.038,571.523,.861,oak);
    B(x-.082,565.242,.856,x+.472,571.548,.916,maple);
    for(let k=0;k<7;k++)seat(x+.811,565.774+k*.887,.182,-Math.PI/2,.946);
  }
  B(521.137,565.405,1.122,521.225,571.281,3.273,black);
  B(521.216,565.472,1.197,521.243,571.208,3.172,white);
  B(522.081,566.161,.173,522.71,566.976,1.33,teal);
  for(const x of [518.088,487.416]){
    const y=x<500?565.157:573.183;
    for(let j=0;j<11;j++){
      const h=.632+j*.164;
      B(x,y+j*.284,h-.151,x+1.66,y+(j+1)*.284+.004,h,plaster);
      B(x,y+j*.284,h-.032,x+1.662,y+j*.284+.034,h+.007,metal);
    }
    rod(v(x+.116,y,1.562),v(x+.116,y+3.16,3.369),.027,silver,7);
  }
  for(const y of [578.119,582.397,586.716,591.095,595.462]){
    B(520.786,y,.128,529.451,y+.097,3.79,plaster);
    B(520.711,y+.083,.185,520.813,y+2.769,3.742,glass);
    B(520.744,y+.047,.18,520.878,y+.132,3.783,steel);
    meeting(524.519,y+1.846,.18,1.344,2.609,3);
  }
}
function frontDesk(){
  B(488.327,599.104,.147,488.466,605.137,3.834,oak);
  B(488.429,605.032,.138,495.632,605.173,3.834,maple);
  B(495.53,605.113,.148,495.715,610.296,3.875,oak);
  const back=segment([488.536,605.198],[495.485,605.198]);
  back.ledge(.658,6.375,1.342,3.115,.013,.083,blue);
  letters(back,'WOODSWORTH',3.493,2.848,4.572,.416,.104,porcelain);
  letters(back,'COLLEGE RESIDENCE',3.485,2.109,4.566,.228,.105,silver);
  B(489.706,606.142,.174,494.541,607.186,1.164,plaster);
  B(489.554,606.084,1.106,494.683,607.297,1.209,white);
  for(let j=0;j<31;j++)B(489.728+j*.153,607.162,.332,489.814+j*.153,607.215,1.091,oak);
  for(const x of [490.653,493.337]){
    B(x-.26,606.764,1.349,x+.262,606.862,1.709,black);
    B(x-.037,606.811,1.195,x+.032,606.925,1.457,zinc);
  }
  sofa(479.542,607.583,.186,2.918,[1,0]);
  sofa(484.575,602.733,.186,3.599,[0,1]);
  B(478.617,601.709,.187,484.353,601.8,3.695,teal);
  B(480.813,604.224,.155,481.653,605.823,.528,oak);
  B(480.712,604.106,.482,481.741,605.911,.611,maple);
  emitter(v(491.61,607.337,3.385),5.459,42,0xffece1,2);
  B(510.323,600.221,.119,510.43,610.236,3.812,white);
  B(510.408,600.311,.133,526.057,600.423,3.837,teal);
  B(525.883,600.488,.124,526.03,606.371,3.799,white);
  for(const y of [602.911,606.623])for(const x of [519.535,523.462,528.912])
    meeting(x,y,.187,1.393,2.57,3);
  B(511.28,604.256,.161,513.117,605.19,1.114,oak);
  B(511.136,604.179,1.078,513.202,605.276,1.174,porcelain);
  emitter(v(514.198,606.274,3.321),4.224,31,0xffe7ce,2);
}
export function residenceHall(){
  group('伍兹沃思宿舍入口与东翼教室 · Woodsworth Residence foyers and classroom wing');
  floorPlate();
  doorSet('residence',5,5,321);doorSet('east',2,9,317);
  full([531.598,610.454],[531.614,593.254],10,'lounge');
  full([531.612,593.239],[529.935,593.233],1,'frost');
  full([529.925,593.228],[529.937,584.209],5,'air');
  full([529.927,584.206],[531.412,584.213],1,'frost');
  full([531.409,584.211],[531.424,564.351],11,'lecture');
  full([531.42,564.326],[517.018,564.319],8,'lecture');
  doorSet('eastCourt',13,4);
  full([516.989,596.153],[500.047,596.15],10,'court');
  full([500.039,596.151],[500.035,586.471],6,'court');
  doorSet('hallCourt',1,3);
  doorSet('westCourt',4,9);
  full([491.649,564.321],[480.738,564.321],6,'lounge',.62);
  doorSet('commerce',2,1,125);
  full([480.741,572.713],[477.514,572.715],2,'lounge',.622);
  const f=segment([477.501,572.727],[477.483,610.449]);
  for(const [a,b,n,kind,z] of [
    [0,2.39,2,'frost',.62],[2.39,6.411,3,'commerce',.621],
    [6.411,10.081,2,'frost',.621],[10.081,21.482,7,'commerce',.622],
    [21.482,24.36,2,'air',.621],[24.36,26.767,2,'frost',.191],
    [26.767,37.722,7,'commerce',.183],
  ])windows(f,a,b,n,z,kind);
  frontDesk();lecture();
  group('罗特曼商科咨询处与研讨室 · Rotman Commerce advising and seminar rooms');
  workstations();
}
