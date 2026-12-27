// 85 Grenville. The aerial separates the east office block from the
// two lower west roofs. The double-height windows on Dr Emily Stowe Way
// and the freestanding concrete entrance frame appear in clip 165,
// 1011–1026 seconds. The shared wall with the Archives is not a facade.
import {
  B,M,v,rod,quad,group,segment,shift,faces,plate,reveal,letters,metal,ash,aluminium,
  charcoal,bronze,lamp,zinc,light,slate,ring,X,Y,
} from '../../park-east/common.js';
import { parkStairs, stair, stairRails, stairFrame } from './entries.js';
const brick=new M(0xb06a51,.0215), inner=new M(0x8d5344,.0215),
  concrete=new M(0xc3bdb5,.0214), seam=new M(0x827975,.0214),
  fleck=new M(0xa79c90,.0214), mullion=new M(0xafaba4,.41),
  glass=new M(0x67808b,-7), entrance=new M(0x7390a0,-6),
  shadow=new M(0x393b43,.25), deck=new M(0x888281,.0214),
  roofpaper=new M(0x79736e,.0214), planter=new M(0x647043,.0217);
const wing=[
  [1215.14,-331.58],[1220.85,-331.67],[1220.88,-329.29],[1226.7,-329.26],
  [1226.84,-353.31],[1220.96,-353.37],[1220.89,-351.33],[1215.25,-351.43]
];
const office=[
  [1226.75,-327.33],[1246.105,-327.23],[1246.23,-353.07],
  [1246,-353.07],[1245.96,-355.04],[1226.79,-355.13],[1226.84,-353.31],[1226.7,-329.26]
];

function base(f,z,t) {
  const w=f.width;
  f.panel(0,w,z,t,0,concrete);
  f.ledge(0,w,t-.113,t,-.145,.083,fleck);
  f.panel(0,w,(t+z)/2-.018,(t+z)/2+.017,.012,seam);
  const n=Math.max(1,Math.round(w/3.07));
  for(let i=1;i<n;i++) {
    const x=w*i/n;
    f.panel(x-.011,x+.011,z,t-.119,.012,seam);
  }
  if(w>1.51) for(let k=0;k<n;k++) {
    for(const d of [.23,.77]) {
      const x=w*(k+d)/n;
      for(const h of [z+.441,t-.416]) f.panel(x-.027,x+.027,h,h+.051,.017,seam);
    }
  }
}
function highWindow(f,l,r,z,t,count,lit=false) {
  reveal(f,l,r,z,t,{glass,frame:mullion,plane:-.22,depth:2.144,
    divisions:count,sill:false,blind:false,tint:lit?0x967960:0x414956});
  for(let j=0;j<=count;j++) {
    const x=l+(r-l)*j/count;
    f.ledge(x-.032,x+.032,z,t,-.266,-.073,mullion);
  }
  f.ledge(l-.057,r+.057,z-.057,z+.044,-.234,.072,mullion);
  f.ledge(l-.038,r+.039,t-.048,t+.036,-.24,-.034,bronze);
  for(let j=0;j<count;j+=2) {
    const x=l+(r-l)*(j+.59)/count;
    f.ledge(x-.386,x+.386,t-.173,t-.114,-1.869,-1.283,lit?lamp:fleck);
  }
}
function strip(f,a,b,tiers,count,lights) {
  const [z,t]=tiers;
  f.panel(a,b,z,z+.525,0,brick);
  highWindow(f,a,b,z+.525,t-.619,count,lights);
  f.panel(a,b,t-.619,t,0,brick);
  f.panel(a,b,t-.041,t-.019,.014,inner);
}
function upper(f,n,height=29.46){
  const w=f.width,b=w/n,z=9.811, top=height-.746;
  for(let j=0;j<n;j++) {
    const a=j*b,r=a+b,l=a+.907,u=r-.884;
    f.panel(a,l,z,top,0,brick);
    f.panel(u,r,z,top,0,brick);
    for(let i=0;i<6;i++) {
      const lo=z+(top-z)*i/6,hi=z+(top-z)*(i+1)/6;
      strip(f,l,u,[lo,hi],Math.max(2,Math.round((u-l)/1.808)),i===2||i===4&&j===0);
    }
  }
  f.ledge(-.036,w+.036,top,height-.115,-.41,.029,brick);
  f.ledge(-.066,w+.066,height-.115,height,-.416,.099,concrete);
}
function doubleHeight(f,n) {
  const w=f.width,b=w/n;
  base(f,-.121,2.162);
  for(let j=0;j<n;j++) {
    const a=j*b,r=a+b,l=a+1.178,u=r-1.112;
    f.ledge(a,l,2.162,9.811,-.432,.035,brick);
    f.ledge(u,r,2.162,9.811,-.432,.035,brick);
    f.ledge(l,u,2.162,2.836,-.451,-.121,concrete);
    f.ledge(l,u,8.917,9.811,-.441,.025,concrete);
    const g=shift(f,-.491);
    reveal(g,l,u,2.836,8.917,{glass:entrance,frame:metal,plane:-.142,depth:3.036,
      divisions:4,blind:false,sill:false,tint:0x333741});
    for(let i=0;i<=4;i++){
      const x=l+(u-l)*i/4;
      g.ledge(x-.029,x+.029,2.836,8.917,-.169,-.03,metal);
    }
    for(const z of [4.871,7.142]) g.ledge(l,u,z-.026,z+.032,-.168,-.026,metal);
    for(const x of [l,u]) f.ledge(x-.038,x+.038,2.157,8.933,-.681,.019,inner);
    f.ledge(l,u,2.748,2.839,-.71,-.068,fleck);
    f.ledge(l,u,8.87,8.958,-.67,.009,seam);
    g.ledge(l,u,4.931,5.424,-3.18,-1.167,shadow);
    g.ledge(l+.383,u-.339,7.769,7.962,-2.08,-1.751,concrete);
    f.ledge(l-.181,l+.167,1.816,2.214,-.026,.127,light);
    if(j===0) {
      f.ledge(r-.69,r-.581,3.831,3.982,-.076,.169,aluminium);
      rod(f.at(r-.637,3.9,.136),f.at(r-.472,3.804,.39),.087,mullion,7);
    }
  }
  f.ledge(-.013,w+.012,9.679,9.813,-.197,.072,concrete);
}
function garage(f,n) {
  const w=f.width,b=w/n;
  for(let j=0;j<n;j++) {
    const a=j*b,r=a+b;
    f.ledge(a,a+.448,.081,2.373,-1.296,.018,concrete);
    f.ledge(r-.449,r,.081,2.373,-1.31,.032,concrete);
    f.ledge(a+.448,r-.448,.123,2.389,-1.989,-1.894,shadow);
    for(let k=0;k<15;k++) f.panel(a+.501,r-.477,.201+k*.134,.234+k*.134,-1.879,seam);
    for(const x of [a+.448,r-.448]) f.ledge(x-.021,x+.021,.129,2.416,-1.948,.047,metal);
    f.ledge(a,r,2.37,2.914,-2.049,.117,concrete);
    f.ledge(a+.316,r-.314,.103,.161,-2.02,.217,deck);
    const l=a+.927,u=r-.927;
    f.panel(a,l,2.914,9.811,0,brick); f.panel(u,r,2.914,9.811,0,brick);
    highWindow(shift(f,-.49),l,u,2.914,9.248,3);
    for(const x of [l,u])f.ledge(x-.022,x+.022,2.91,9.38,-.78,.031,inner);
    f.ledge(l,u,9.248,9.811,-.83,.06,concrete);
    for(const h of [4.972,7.157]) f.ledge(l,u,h,h+.063,-.713,-.481,mullion);
  }
}
function vestibule(){
  const p=parkStairs.nurses,f=stairFrame(p),z=p.base+p.count*p.rise;
  stair(p,concrete,fleck);
  stairRails(p,zinc,.944);
  f.panel(0,f.width,.115,z,0,concrete);
  for(const x of [-.067,f.width+.064])f.ledge(x-.079,x+.079,.16,5.761,-.486,.049,fleck);
  f.ledge(0,f.width,5.683,5.789,-.426,.031,concrete);
  reveal(f,0,f.width,z,z+3.26,{glass:entrance,frame:metal,plane:-.217,depth:2.69,divisions:2,
    blind:false,sill:false,transom:.793,tint:0x675a4f});
  for(const x of [.047,p.half,f.width-.047]) f.ledge(x-.048,x+.048,z,z+3.26,-.231,-.089,metal);
  for(const x of [p.half-.167,p.half+.167]) rod(f.at(x,z+.783,-.052),f.at(x,z+1.53,-.052),.022,aluminium,7);
  f.ledge(-.03,f.width+.035,z+3.26,z+3.93,-.212,.153,charcoal);
  letters(f,'85 GRENVILLE',p.half,z+3.463,2.373,.236,.183,light);
  f.ledge(.062,f.width-.062,z+3.178,z+3.212,.18,1.6,lamp);
  f.ledge(-.06,f.width+.06,z+3.21,z+3.362,.091,1.748,metal);
  // Paired heavy concrete lintels enclose a tall open bay. The planting
  // rises on the north side of the stair as seen from Elizabeth.
  const front=segment([1215.06,-331.56],[1215.06,-326.56]);
  front.ledge(4.016,5.001,.119,10.57,-1.525,.088,concrete);
  for(const t of [1.64,3.03,4.42,5.81,7.2,8.59,9.98])front.panel(4.017,5,t,t+.017,.099,seam);
  for(const h of [6.173,9.784]) {
    front.ledge(3.996,5.014,h,h+.793,-6.004,.098,concrete);
    front.ledge(4.028,4.974,h-.047,h,-5.982,-1.4,seam);
  }
  for (let i=0;i<5;i++) {
    const u=1215.95+.718*i,t=.694+.309*i;
    B(u,-328.749,.12,u+.724,-327.684,t,fleck);
    B(u+.078,-328.675,t,u+.704,-327.794,t+.398,planter);
  }
  B(1219.455,-329.096,.161,1220.87,-326.594,2.129,fleck);
  B(1219.61,-328.879,2.119,1220.729,-326.779,2.561,planter);
}
function colonnade(f,n) {
  const w=f.width,g=shift(f,-1.849);
  for(let i=0;i<n;i++) {
    const a=w*i/n,b=w*(i+1)/n;
    g.panel(a,b,-.147,.536,0,fleck);
    highWindow(g,a,b,.536,4.491,4);
    g.ledge(a,b,4.491,5.141,-.781,.131,fleck);
    highWindow(g,a,b,5.141,9.114,4);
    f.ledge(a,b,9.114,9.811,-2.261,.092,concrete);
    for(const x of [a+.151,b-.151]) f.ledge(x-.151,x+.151,.143,9.114,-.728,.015,concrete);
    f.ledge(a,b,4.42,5.121,-2.043,.053,concrete);
    f.ledge(a+.39,b-.39,4.367,4.421,-1.146,-.979,lamp);
  }
  // The west return of the short north colonnade backs the entrance.
  // Leave the doorway open right through to the inner glazing.
  for(const x of [0,w]) f.ledge(x-.045,x+.061,n===1&&x===0?5.679:.13,9.116,-2.112,.015,fleck);
}
function side(f,doorway=false) {
  if(!doorway) base(f,-.13,2.097);
  const w=f.width,z=doorway?5.681:2.097;
  if(w<2.93) {
    f.panel(0,w,z,29.46,0,brick);
    f.ledge(0,w,9.711,9.815,-.084,.041,concrete);
    f.ledge(0,w,29.354,29.46,-.24,.084,fleck);
  } else {
    f.panel(0,w,z,2.848,0,brick); f.panel(0,.967,2.848,9.811,0,brick);
    f.panel(w-.967,w,2.848,9.811,0,brick);
    highWindow(f,.967,w-.967,2.848,8.901,2);
    for(const h of [4.875,7.14])f.ledge(.967,w-.967,h,h+.067,-.24,.021,metal);
    f.ledge(.967,w-.967,8.901,9.811,-.375,.043,concrete);
    upper(f,1);
  }
}
function exhaust(x,y,z,r) {
  const p=v(x,y,z);
  rod(p,p.add(v(0,0,.153)),r,mullion,12);
  rod(p.add(v(0,0,.153)),p.add(v(0,0,.191)),r*.883,shadow,12);
  for(let j=0;j<5;j++) {
    const q=(d,a)=>p.add(v(r*d*Math.cos(a),r*d*Math.sin(a),.219)),t=j*Math.PI*.4;
    quad(q(.13,t),q(.799,t+.044),q(.71,t+.719),q(.151,t+.347),aluminium);
  }
  rod(p.add(v(0,0,.19)),p.add(v(0,0,.243)),r*.133,zinc,8);
}
function nursesRoof() {
  plate(wing,29.204,deck);
  plate(office,29.213,roofpaper);
  const high=[[1226.74,-336.02],[1246.18,-335.94],[1245.98,-355.03],[1226.79,-355.13]];
  faces(high,(f,i)=>{
    if(i===1)return;
    f.panel(0,f.width,29.19,32.75,0,fleck);
    for(let x=.552;x<f.width;x+=.493)f.panel(x,x+.026,29.31,32.71,.014,seam);
    if(i===0) {
      reveal(shift(f,.3),1.87,12.66,29.5,32.32,{glass,frame:metal,plane:-.158,depth:.13,divisions:6,blind:false});
      f.ledge(14.37,16.28,29.21,31.78,.017,.135,charcoal);
      f.ledge(14.61,14.669,30.36,30.99,.13,.23,aluminium);
    } else {
      f.ledge(2.159,7.843,30.118,32.091,.035,.129,shadow);
      for(let i=0;i<10;i++) f.ledge(2.186,7.813,30.214+i*.178,30.281+i*.178,.121,.206,metal);
    }
    f.ledge(0,f.width,32.617,32.789,-.275,.113,concrete);
  });
  plate(high,32.71,deck);
  // Narrow roof garden above the Grenville arcade. Its east end meets
  // the solid Archives wall. The square hatch is on the higher roof.
  B(1227.53,-335.48,29.201,1236.44,-327.901,29.307,fleck);
  B(1227.628,-332.463,29.31,1236.33,-328.014,29.443,planter);
  B(1227.671,-335.39,29.31,1232.12,-332.84,29.39,concrete);
  for(let j=0;j<7;j++)B(1227.53+j*.677,-335.39,29.39,1227.571+j*.677,-332.84,29.406,deck);
  for(let j=0;j<3;j++) {
    B(1230.12+j*2.103,-331.706,29.424,1231.11+j*2.103,-330.906,29.645,inner);
    B(1230.17+j*2.103,-331.61,29.637,1231.01+j*2.103,-331.01,30.103,planter);
  }
  B(1228.81,-341.267,32.71,1232.26,-337.806,33.071,concrete);
  B(1229.127,-340.921,33.069,1231.957,-338.082,33.111,slate);
  for(let y=-353.76;y<-336.74;y+=1.678)B(1226.96,y,32.71,1245.781,y+.039,32.721,roofpaper);
  B(1221.721,-350.82,29.203,1225.308,-346.233,29.969,metal);
  for(const x of [1222.663,1224.304])for(const y of [-347.489,-349.573])exhaust(x,y,29.966,.696);
  B(1221.587,-344.774,29.199,1223.806,-343.331,29.697,aluminium);
  exhaust(1222.638,-344.044,29.697,.482);
  for(const x of [1227.946,1238.54,1244.195]) {
    rod(v(x,-342.147,32.709),v(x,-342.147,33.154),.209,zinc,9);
    rod(v(x,-342.147,33.151),v(x,-342.147,33.239),.298,aluminium,9);
  }
}
function archivePlant() {
  // Retain all the existing 77 Grenville geometry. The six fans along
  // its north edge, duct elbows and roof access are visible from Bay.
  const z=43.333;
  B(1254.02,-330.484,z,1271.319,-326.729,44.472,ash);
  B(1254.122,-330.375,44.47,1271.204,-326.824,44.554,light);
  for(const x of [1266.582,1268.139,1269.704])for(const y of [-329.374,-327.788])
    exhaust(x,y,44.554,.679);
  for(let x=1254.52;x<1265.7;x+=1.443)
    B(x,-330.44,44.552,x+.069,-326.759,44.587,mullion);
  B(1261.927,-337.071,48.31,1267.107,-333.453,48.471,zinc);
  exhaust(1264.736,-335.39,48.472,1.46);
  ring(v(1264.736,-335.39,48.712),X,Y,.836,.022,mullion,15);
  const duct=[[1262.318,-334.095],[1258.561,-334.095],[1257.856,-334.838],
    [1257.856,-337.671],[1258.567,-338.456],[1258.567,-343.288],
    [1259.331,-344.12],[1260.863,-344.12]];
  for(let i=1;i<duct.length;i++) {
    const f=segment(duct[i-1],duct[i]);
    f.ledge(-.106,f.width+.104,47.551,48.44,-.776,.776,light);
    if(i===1||i===5) for(let j=.15;j<f.width;j+=1.048)
      f.ledge(j,j+.046,47.891,48.472,-.788,.788,aluminium);
  }
  for(let j=0;j<4;j++)B(1262.692+j*.64,-343.117,47.531,1262.998+j*.64,-341.154,48.027,metal);
  for(let y=-344.23;y<-334.4;y+=.571)B(1265.413,y,47.529,1265.852,y+.268,47.753,zinc);
  // Perimeter support rails leave the central lanes open.
  for(const y of [-347.363,-348.469]){
    B(1250.811,y,z+.282,1276.682,y+.09,z+.379,zinc);
    for(let i=0;i<19;i++)B(1250.91+i*1.423,y-.042,z,1251.081+i*1.423,y+.149,z+.311,metal);
  }
}
function driveApron(){
  const bollard=new M(0xdcaa51,.31);
  B(1213.371,-359.991,.075,1227.841,-351.27,.169,deck);
  B(1227.83,-360.171,.104,1246.19,-355.039,.166,deck);
  const poles=[1215.84,1218.18,1220.51];
  for(const x of poles) rod(v(x,-352.013,.163),v(x,-352.013,1.179),.066,bollard,8);
  for(let i=1;i<poles.length;i++) {
    const p=t=>v(poles[i-1]+(poles[i]-poles[i-1])*t,-352.013,.964-.206*Math.sin(Math.PI*t));
    for(let j=0;j<8;j++) rod(p(j/8),p((j+1)/8),.012,zinc,4);
  }
  // A small sign faces approaching visitors along Grenville. No banner
  // is applied to the upper masonry or to the neighbouring archive.
  const f=segment(office[0],office[1]);
  f.ledge(.881,6.115,4.477,5.133,.052,.167,concrete);
  letters(f,'85 GRENVILLE',3.498,4.706,4.153,.227,.201,bronze);
  const g=shift(f,-1.849);
  g.ledge(1.036,5.551,.611,1.395,-1.9,-1.412,inner);
  g.ledge(1.007,5.581,1.391,1.502,-1.935,-1.369,concrete);
  letters(g,'ONA',3.317,2.149,1.432,.421,-.104,light);
  g.ledge(7.103,11.742,2.17,3.253,-1.714,-1.627,shadow);
  g.ledge(7.328,11.573,2.423,2.493,-1.624,-1.593,light);
  for(let j=0;j<5;j++)g.panel(7.457+j*.826,8.038+j*.826,2.652,2.873,-1.591,mullion);
}
export function grenville85(){
  group('85 Grenville / Ontario Nurses’ Association and Dr Emily Stowe Way service drive');
  faces(wing,(f,i)=>{
    if(i===3)return;
    if(i===7)doubleHeight(f,2);
    else if(i===6||i===4)garage(f,1);
    else if(i===2)colonnade(f,1);
    else {side(f,i===1);return;}
    upper(f,i===7?2:1);
  });
  faces(office,(f,i)=>{
    if(i===1||i===6)return;
    if(i===0)colonnade(f,3);
    else if(i===4)garage(f,3);
    else {side(f);return;}
    upper(f,3);
  });
  vestibule();
  B(1220.281,-328.823,.142,1221.148,-326.664,10.467,concrete);
  // Close the short return below the first-storey setback.
  B(1215.173,-331.648,.159,1218.753,-331.472,1.832,concrete);
  driveApron();
  nursesRoof();
  group('77 Grenville / Archives rooftop intake, chiller and exhaust ductwork');
  archivePlant();
}
