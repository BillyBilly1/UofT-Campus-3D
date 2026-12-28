// 502A–508 Yonge. The 506 ground plan shows a full drive-in door,
// a deep storeroom and two shallow partitions. The other rear doors
// follow the clear parts of the two courts, not the shop centre lines.
import { M,B,v,X,Y,Z,quad,rod,group,span,panel,grille,ash,iron,zinc,lead,cream,oak } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation,cooler,exhaust } from './assembly.js';
import { studio,slats,dining } from './suites.js';
import { lowerSash,narrow,broad,hopper,steelDoor,roofMembrane,rainPipe,hood,duct,
  services,chimney,conduit } from './st-luke-craft.js';
import { courtSlope } from './lemon-site.js';
import { pastryEnds,pastryBack,pastryRear,milanoEnds,milanoBack,milanoRear } from './grosvenor-site.js';
const brick=new M(0x88533b,.0231),smoke=new M(0x674538,.0231),band=new M(0x794637,.0231);
const clay=new M(0xa2664d,.0231),lime=new M(0xb89975,.0231),damp=new M(0x827164,.0231);
const trim=new M(0xb0a694,.0216),concrete=new M(0x8e857a,.0214),buff=new M(0xa59d8e,.0214);
const black=new M(0x292629,.374),grey=new M(0x4a4542,.364),alloy=new M(0x958e82,.446);
const roof=new M(0x72665e,.0219),rubber=new M(0x4b4643,.0219),white=new M(0xafa99e,.0219);
const ironBlue=new M(0x455059,.375),yellow=new M(0xd0a43d,.389),red=new M(0x914a42,.318);
const tile=new M(0xc8bcaa,.0216),lamp=new M(0xf1da9f,1.35),diffuser=new M(0x9d9e90,.422);
const shed=3.511,salon=4.074,ridge=10.426,dark=10.525;
function cover(a,b,z,t,h,m){
  span(a,b,w=>{
    panel(.008,w-.006,.017,z,t+.074,m);
    B(-.017,-.077,t-.051,w+.024,.183,t+h,m);
    B(-.036,-.102,t+h-.011,w+.063,.207,t+h+.073,lead);
  });
}
function pastryGable(w){
  // The north party wall was exposed when the building at 510 was
  // taken down to one level. Flashed shoulders and two blocked arches.
  panel(0,w,.013,3.789,ridge,brick);
  B(-.024,-.112,4.114,w+.011,.043,4.478,smoke);
  B(1.793,-.087,4.467,11.843,.076,4.982,band);
  B(8.811,-.061,4.942,10.217,.059,6.452,clay);
  for(const x of [2.928,6.374]){
    B(x-.545,-.017,7.055,x+.555,.212,8.799,band);
    B(x-.622,-.079,6.951,x+.614,.019,7.067,damp);
    hood(x,.6,8.786,.111,clay,.058,.18,11);
  }
  for(const x of [2.113,9.021,12.227]){
    B(x-.044,-.037,4.44,x+.047,.099,ridge,band);
    B(x-.091,-.069,5.586,x+.091,.031,5.831,smoke);
  }
  B(-.043,-.073,ridge-.217,w+.081,.171,ridge+.147,brick);
  B(-.092,-.128,ridge+.097,w+.104,.213,ridge+.211,zinc);
  B(-.018,-.061,4.092,.327,.171,ridge+.283,smoke);
  rainPipe(w-.286,4.514,ridge+.103);
  grille(10.863,11.424,-.081,7.482,8.144,ironBlue);
  for(const z of [9.142,9.216]){
    rod(v(.183,-.137,z),v(w-.429,-.139,z),.025,iron,6);
    for(const x of [1.047,5.172,8.414,12.448])B(x-.039,-.158,z-.047,x+.043,.054,z+.043,alloy);
  }
}
function pastryRearWall(w,fit){
  let x0=0;
  for(const [x,r,open]of [[1.661,.642,true],[3.743,.414,false],[6.212,.542,true],[7.899,.519,true]]){
    const a=x-r,b=x+r;
    panel(x0,a,0,shed-.179,ridge,brick);
    panel(a,b,0,shed-.179,4.388,brick);
    if(open)lowerSash(fit,x,2*r,4.388,5.961,r>.61?broad:narrow,trim,x>7?slats:studio);
    else {
      panel(a,b,0,4.388,5.961,band);
      grille(a+.139,b-.134,-.076,4.664,5.361,iron);
    }
    panel(a,b,0,5.961,7.191,brick);
    lowerSash(fit,x,2*r,7.191,8.637,r>.6?broad:narrow,trim,x>3?dining:studio);
    panel(a,b,0,8.637,ridge,brick);
    for(const z of [5.96,8.632])hood(x,r+.031,z,.128,band,.059,.159,9);
    x0=b;
  }
  panel(x0,w,0,shed-.179,ridge,brick);
  B(0,-.084,6.373,w,.142,6.534,smoke);
  B(-.021,-.075,9.874,w,.083,10.133,clay);
  B(-.019,-.122,ridge-.316,w+.009,.192,ridge+.126,band);
  B(-.044,-.149,ridge+.118,w+.036,.229,ridge+.198,zinc);
  rainPipe(.416,shed+.188,ridge+.051);
  B(4.388,-.034,3.32,4.781,.167,ridge+.124,smoke);
  B(4.442,-.334,3.427,4.717,.039,6.822,alloy);
  B(4.405,-.381,6.764,4.765,.063,6.926,zinc);
}
function milanoRearWall(w,fit){
  panel(0,.633,.006,salon-.18,dark,smoke);
  let end=.633;
  for(const [x,r,frame]of [[1.394,.761,broad],[3.037,.464,narrow],[5.696,.7,hopper],[7.497,.529,narrow]]){
    const a=x-r,b=x+r;
    if(a>end+.01)panel(end,a,0,salon-.18,dark,smoke);
    panel(a,b,0,salon-.18,4.564,brick);
    lowerSash(fit,x,2*r,4.564,5.916,frame,concrete,x<2?slats:studio);
    panel(a,b,0,5.916,7.357,smoke);
    lowerSash(fit,x,2*r,7.357,8.863,frame,trim,x>5?studio:dining);
    panel(a,b,0,8.863,dark,smoke);
    for(const z of [5.931,8.86]){
      B(a-.097,-.083,z,b+.093,.114,z+.18,clay);
      B(a-.031,-.108,z+.022,b+.042,.092,z+.077,band);
    }
    end=b;
  }
  panel(end,w,0,salon-.18,dark,smoke);
  B(-.043,-.069,9.163,w+.017,.178,9.355,smoke);
  B(-.058,-.106,dark-.307,w+.023,.154,dark+.119,smoke);
  B(-.072,-.131,dark+.103,w+.039,.179,dark+.204,lead);
  B(3.993,-.231,salon-.33,4.482,.143,dark+.128,brick);
  B(3.907,-.283,7.326,4.554,.158,7.419,trim);
  rainPipe(w-.199,salon+.234,dark+.139);
  B(1.261,-.306,4.338,2.072,.091,4.631,zinc);
  grille(1.318,1.992,-.332,4.37,4.61,ironBlue);
  rod(v(.334,-.116,4.336),v(.333,-.119,7.243),.041,alloy,7);
  rod(v(.338,-.125,7.239),v(3.984,-.126,7.236),.041,zinc,7);
}
function roofLantern(x,y,h,w,d,m){
  B(x-.093,y-.093,h-.023,x+w+.098,y+d+.089,h+.091,rubber);
  B(x,y,h+.069,x+w,y+d,h+.319,m);
  B(x-.043,y-.047,h+.278,x+w+.051,y+d+.035,h+.393,zinc);
  B(x+.068,y+.083,h+.359,x+w-.078,y+d-.076,h+.422,diffuser);
  for(const a of [w*.333,w*.667])B(x+a-.024,y+.014,h+.39,x+a+.027,y+d-.021,h+.447,ash);
}
function upperRoofs(){
  const [a,b,c]=pastryBack,d=pastryEnds[1],e=milanoBack[1],f=milanoEnds[0];
  roofMembrane([a,b,c,d],ridge,white,zinc);
  roofMembrane([b,e,f,c],dark,roof);
  elevation(d,a,pastryGable);
  elevation(a,b,pastryRearWall);
  elevation(b,e,milanoRearWall);
  cover(b,c,ridge-.26,dark,.137,smoke);
  cover(e,f,dark-.717,dark,.212,brick);
  // Red square vent, pale pair of lights and the division wall stack.
  B(1546.093,-170.064,ridge,1547.812,-168.337,ridge+.151,band);
  B(1546.229,-169.936,ridge+.136,1547.675,-168.474,ridge+.327,red);
  exhaust(1547.001,-169.211,ridge+.29,.379,.264);
  roofLantern(1546.411,-166.363,ridge,1.127,.823,concrete);
  roofLantern(1546.236,-174.969,dark,1.352,.712,black);
  roofLantern(1546.301,-178.474,dark,1.312,.791,black);
  chimney(1544.422,-172.107,dark,1.251,.536,.932,brick,3);
  chimney(1552.103,-172.058,dark,.944,.451,.715,smoke,2);
  chimney(1551.846,-163.432,ridge,.973,.434,.832,brick,2);
  for(const [x,y,w,d]of [[1541.32,-166.328,.913,.594],[1552.481,-180.674,1.193,.417]]){
    B(x,y,dark-.109,x+w,y+d,dark+.066,rubber);
    exhaust(x+w*.52,y+d*.49,dark+.052,.147,.313);
  }
  B(1540.836,-180.823,dark,1541.339,-179.697,dark+1.27,brick);
  B(1541.314,-180.86,dark,1542.227,-180.364,dark+1.083,brick);
  B(1540.773,-180.883,dark+1.187,1541.404,-179.646,dark+1.334,trim);
  rod(v(1541.058,-180.504,dark+1.201),v(1542.671,-178.127,dark+1.112),.142,smoke,7);
  rod(v(1542.671,-178.127,dark+1.131),v(1542.671,-178.127,dark+.112),.143,smoke,7);
  B(1542.451,-178.402,dark-.051,1542.889,-177.924,dark+.247,lead);
  B(1542.49,-178.374,dark+.241,1542.829,-177.973,dark+.32,ash);
  for(const x of [1543.428,1549.222,1553.873]){
    B(x,-180.988,dark-.008,x+.058,-172.435,dark+.016,concrete);
    B(x,-171.969,ridge-.008,x+.073,-163.491,ridge+.023,buff);
  }
}
function driveIn(w){
  const a=.776,b=w-.873,h=2.99;
  B(-.017,-.079,.114,a,.311,shed+.21,lime);
  B(b,-.079,.114,w+.028,.311,shed+.211,lime);
  B(a,-.017,h,b,.26,shed+.179,buff);
  B(a-.013,.213,.263,b+.013,.339,h+.049,ironBlue);
  B(a-.064,-.178,.224,b+.061,.244,.323,concrete);
  for(let j=0;j<7;j++){
    const z=.339+j*.376;
    B(a+.029,.169,z,b-.031,.248,z+.358,buff);
    for(const k of [0,.5]){
      const x=a+.122+(b-a-.186)*k;
      B(x,.158,z+.058,x+(b-a-.377)*.496,.188,z+.31,tile);
      B(x+.054,.149,z+.094,x+(b-a-.477)*.487,.201,z+.131,ash);
    }
  }
  for(const x of [a,b]){
    B(x-.069,-.133,.224,x+.064,.248,h+.088,iron);
    B(x-.136,-.109,.139,x+.134,.184,.741,concrete);
    B(x-.133,-.149,.466,x+.118,-.093,.618,yellow);
  }
  B(a-.114,-.132,h-.036,b+.154,.247,h+.121,iron);
  B(a-.074,.116,.319,b+.033,.231,.377,black);
  B(.105,-.127,.122,.493,.03,.792,concrete);
  B(.254,-.164,1.277,.431,.037,1.711,grey);
  B(.268,-.202,1.307,.412,-.118,1.574,black);
  B(a+.214,-.142,3.194,a+.864,.014,3.451,grey);
  label('506',a+.531,-.151,3.322,.396,.142,cream);
  B(2.141,-.366,3.343,3.439,.203,3.448,lead);
  B(2.282,-.329,3.303,3.295,-.251,3.358,lamp);
  B(-.042,-.142,shed-.119,w+.047,.311,shed+.181,band);
  B(-.074,-.189,shed+.171,w+.068,.317,shed+.249,zinc);
  rainPipe(w-.376,.447,shed+.183,-.216);
}
function laneSide(w,fit){
  // The long storeroom faces the back of 510. Facing north, local
  // x rises westward. Only the eastern head has a separate egress.
  let done=0;
  for(const [x,r]of [[5.153,1.063],[9.683,.783]]){
    const a=x-r,b=x+r;
    panel(done,a,.009,.1,shed+.09,lime);
    panel(a,b,.009,.1,2.192,lime);
    lowerSash(fit,x,r*2,2.192,2.812,hopper,concrete,slats);
    panel(a,b,.009,2.812,shed+.09,lime);
    B(a-.093,-.058,2.787,b+.101,.149,2.974,brick);
    for(let p=a+.091;p<b-.014;p+=.276)rod(v(p,-.121,2.141),v(p,-.121,2.954),.017,iron,5);
    for(const z of [2.212,2.83])B(a-.049,-.142,z,b+.052,-.057,z+.046,iron);
    done=b;
  }
  panel(done,w,.009,.1,shed+.09,lime);
  B(-.056,-.062,.112,w+.024,.129,.669,damp);
  B(.013,-.039,3.08,w,.094,3.248,clay);
  B(-.041,-.087,shed-.043,w+.027,.253,shed+.198,band);
  B(-.061,-.111,shed+.186,w+.077,.287,shed+.24,zinc);
  for(const x of [.185,3.55,7.674,11.921,15.588,w-.231]){
    B(x-.137,-.099,.199,x+.143,.162,shed-.144,brick);
    B(x-.164,-.119,.219,x+.171,.171,.681,concrete);
    B(x-.192,-.131,3.233,x+.183,.163,3.371,damp);
  }
  steelDoor(1.683,1.127,2.563,.247,grey,true);
  B(.91,-.578,2.739,2.502,.119,2.786,lead);
  for(const x of [1.031,2.341])rod(v(x,-.517,2.78),v(x,-.037,3.183),.019,iron,5);
  B(1.383,-.398,2.667,1.876,-.227,2.744,lamp);
  services(2.744,1.358,.366);
  grille(12.754,13.792,-.076,2.181,2.766,iron);
  B(12.69,-.306,2.723,13.849,.069,2.822,zinc);
  rainPipe(11.54,.516,shed+.101);
  rainPipe(w-.627,.559,shed+.122);
  for(const z of [1.761,1.862]){
    rod(v(12.124,-.152,z),v(w-.396,-.152,z),.021,alloy,6);
    for(const x of [12.171,13.786,15.501,w-1.104])B(x-.058,-.17,z-.084,x+.061,.034,z+.066,lead);
  }
  rod(v(12.114,-.149,.366),v(12.11,-.153,1.876),.03,ash,6);
}
function salonDock(w,fit){
  const recess=.057;
  panel(0,4.681,recess,.086,salon+.141,smoke);
  panel(4.681,7.074,recess,.086,1.651,brick);
  lowerSash(fit,5.8775,2.393,1.651,2.891,hopper,concrete,slats,recess);
  panel(4.681,7.074,recess,2.891,salon+.141,brick);
  panel(7.074,w,recess,.077,salon+.141,smoke);
  B(4.566,-.087,2.884,7.164,.155,3.071,damp);
  B(-.031,-.081,.132,w+.041,.27,.711,concrete);
  B(-.041,-.059,salon-.153,w+.027,.139,salon+.167,band);
  B(-.067,-.094,salon+.149,w+.056,.169,salon+.226,lead);
  B(.087,-.104,.203,.489,.222,salon-.09,brick);
  B(4.092,-.093,.123,4.468,.232,salon-.119,brick);
  steelDoor(1.364,1.242,2.651,.273,ironBlue,true);
  steelDoor(3.177,1.129,2.413,.266,grey);
  B(.461,-.537,2.818,3.997,.139,2.906,iron);
  B(.379,-.599,2.775,4.088,-.506,2.936,zinc);
  for(const x of [.542,2.281,3.825])rod(v(x,-.544,2.882),v(x,-.037,3.474),.022,alloy,7);
  for(const u of [1.402,3.196]){
    B(u-.171,-.398,2.775,u+.144,-.26,2.826,lamp);
    B(u-.297,-.148,2.051,u+.267,-.077,2.298,black);
  }
  label('504',1.419,-.152,2.17,.364,.135,tile);
  label('502A',3.181,-.153,2.169,.424,.119,tile);
  services(7.643,1.153,.483);
  grille(6.487,7.731,-.107,3.19,3.728,alloy);
  rainPipe(4.274,.511,salon+.166,-.178);
  for(const x of [4.733,5.437,6.287,7.013]){
    B(x-.018,-.119,1.539,x+.022,-.059,2.909,iron);
  }
  for(const z of [1.773,2.238,2.457,2.729])B(4.639,-.136,z,7.127,-.047,z+.033,iron);
}
function lowRoofs(){
  const [p,q,r,s,t,u,f]=pastryRear,[l,a,g]=milanoRear;
  roofMembrane([pastryBack[0],p,q,r,s,t,u,f],shed,white,zinc);
  roofMembrane([g,f,u,l,a],salon,rubber,lead);
  span(r,s,driveIn);
  elevation(q,r,laneSide);
  elevation(l,a,salonDock);
  cover(p,q,.098,shed,.162,brick);
  span(p,q,w=>{
    steelDoor(2.036,1.172,2.442,.234,ironBlue,true);
    grille(.347,1.093,-.066,1.893,2.486,iron);
    B(1.278,-.524,2.676,2.773,.19,2.769,lead);
    B(1.743,-.299,2.608,2.41,-.176,2.701,lamp);
    rainPipe(w-.352,.438,shed+.115);
  });
  cover(s,t,.138,shed,.232,damp);
  span(s,t,w=>{
    B(-.032,-.143,.12,w+.047,.139,.788,concrete);
    B(.11,-.09,2.366,w-.309,.149,2.581,brick);
    for(const x of [.183,4.294,w-.143])B(x-.173,-.113,.149,x+.163,.123,shed-.024,brick);
    grille(2.014,3.653,-.128,1.621,2.356,grey);
    B(1.951,-.276,2.324,3.713,.079,2.391,lead);
    rainPipe(w-.538,.528,shed+.073,-.174);
    services(5.384,1.112,.46);
    for(const z of [2.814,2.923])rod(v(1.178,-.172,z),v(w-.036,-.172,z),.029,zinc,6);
  });
  cover(f,pastryBack[0],.081,shed,.111,smoke);
  cover(pastryBack[0],p,.159,shed,.128,brick);
  cover(t,u,shed-.211,salon,.162,damp);
  cover(u,f,shed-.231,salon,.167,damp);
  cover(a,g,.126,salon,.233,smoke);
  // The kitchen cowl and the little blue-covered unit sit directly by
  // the old party wall. The longest silver ducts are on the salon roof.
  B(1530.489,-172.067,shed,1531.759,-170.637,shed+.409,ironBlue);
  B(1530.406,-172.109,shed+.378,1531.83,-170.561,shed+.489,new M(0x698799,.442));
  cooler(1532.113,-172.037,shed,2.931,1.627,.821,2);
  duct([[1534.736,-171.166],[1536.974,-171.166],[1536.974,-172.126]],shed+.207,.499,.526);
  for(const x of [1535.501,1536.169])exhaust(x,-171.019,shed,.249,.861);
  for(const x of [1518.369,1523.361,1528.764,1533.343])B(x,-172.429,shed-.022,x+.046,-167.864,shed+.021,concrete);
  conduit(1518.591,-172.424,1529.583,-172.224,shed+.121,.062);
  B(1534.951,-167.559,shed,1536.039,-164.307,shed+.137,concrete);
  exhaust(1535.206,-165.437,shed,.209,.681);
  cooler(1525.179,-178.209,salon,2.493,1.309,.912,1);
  cooler(1529.319,-176.496,salon,2.196,2.413,1.114,2);
  B(1527.671,-176.137,salon,1528.648,-175.296,salon+.482,alloy);
  exhaust(1528.149,-175.758,salon+.428,.352,.491);
  duct([[1524.947,-173.773],[1534.623,-173.773],[1534.623,-177.172],[1538.493,-177.172]],salon+.121,.533,.432);
  conduit(1524.98,-174.356,1533.97,-174.086,salon+.138,.064);
  B(1535.967,-174.703,salon,1537.908,-173.266,salon+.56,concrete);
  grille(1536.033,1537.8,-174.751,salon+.101,salon+.49,grey);
  B(1535.922,-174.747,salon+.531,1537.977,-173.22,salon+.647,lead);
  for(const x of [1536.351,1536.949,1537.56])exhaust(x,-173.78,salon+.615,.237,.258);
  for(const x of [1538.492,1539.099]){
    B(x-.101,-179.669,salon,x+.107,-175.826,salon+.209,zinc);
    B(x-.127,-176.961,salon+.187,x+.144,-176.805,salon+.262,lead);
  }
}
function apron(){
  const asphalt=new M(0x68605a,.0219),seam=new M(0x534d4a,.0219),line=new M(0xaa9a79,.399);
  const pad=(x,y,r,t,z,m)=>{
    const p=(u,w)=>v(u,w,courtSlope(u)+z);
    quad(p(x,y),p(r,y),p(r,t),p(x,t),m);
  };
  pad(1515.943,-167.73,1534.876,-163.127,.004,asphalt);
  pad(1528.601,-163.21,1534.868,-162.857,.006,seam);
  pad(1515.941,-181.312,1524.839,-172.722,.002,asphalt);
  pad(1515.978,-172.889,1516.578,-167.621,.007,concrete);
  pad(1516.186,-172.556,1516.572,-168.266,.022,tile);
  pad(1519.971,-167.619,1520.106,-163.112,.011,seam);
  pad(1526.867,-167.617,1527.163,-163.117,.012,seam);
  pad(1518.668,-181.258,1519.638,-172.884,.018,seam);
  pad(1516.337,-177.223,1522.273,-177.143,.023,line);
  pad(1516.482,-174.014,1522.392,-173.918,.021,line);
  for(const [x,y]of [[1522.4,-179.655],[1531.977,-165.566]]){
    pad(x-.342,y-.29,x+.334,y+.291,.029,grey);
    for(let i=0;i<8;i++)pad(x-.268+i*.071,y-.252,x-.222+i*.071,y+.249,.039,iron);
  }
}
export function spaYard(){
  group('央街装饰窗楣店宅山墙与高屋面 · 502A–508 gable and skylights');
  upperRoofs();
  group('央街五百零六号车库和西院 · 506 Yonge drive-in and west courts');
  lowRoofs();
  apron();
}
