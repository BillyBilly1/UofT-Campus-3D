// 62 Wellesley, two roof levels. The 2024 and 2025 vertical images
// show a south terrace with planting and two rooms opening onto it,
// nine square condensers, a central duct, and the west exhaust cluster.
import { M,B,v,rod,pole,plate,faces,segment,quad,aluminium,metal,brass } from '../../park-east/common.js';
import { fanWheel,fit } from './manufactured.js';
import { rose,rowlock,rail,gasket,curb,matte,windowGlass } from './place-house.js';
const flashing=new M(0x929597,.42), steel=new M(0x6e7273,.44),
  arctic=new M(0xc6c9c8,.48),felt=new M(0x888889,.0219),recess=new M(0x313335,.22),
  tile=new M(0xb1ab9d,.0214),lip=new M(0x999287,.0214),room=new M(0x4e5356,.37934),
  lining=new M(0x675c53,.37931),hedge=new M(0x536442,.0217),earth=new M(0x493e39,.0217);
const deck=51.766,ceiling=58.819;
const plant=[
  [1256.734,47.071],[1256.734,61.273],[1294.614,61.273],[1294.614,47.071],
  [1278.344,47.071],[1278.344,45.946],[1271.502,45.946],[1271.502,47.071],
  [1266.389,47.071],[1266.389,45.957],[1260.419,45.957],[1260.419,47.071],
];
const boxes=[1286.809,1289.083,1291.303],rows=[52.653,54.909,57.182];
export const deckTrees=[
  [1259.046,39.009,.304],[1264.009,38.946,.416],[1273.623,38.929,.351],
  [1276.719,39.071,.328],[1288.177,38.938,.392],[1292.659,39.193,.287],
  [1258.177,45.529,.338],[1293.437,44.36,.322],
];
function seating(fine){
  for(const x of [-.854,.855])for(const y of [-.219,.222]){
    B(x-.027,y-.028,0,x+.028,y+.028,.417,steel);
    if(fine&&y>0)rod(v(x,y,.404),v(x,y+.091,.792),.019,steel,5);
  }
  if(fine){
    for(let i=0;i<5;i++)B(-1.012,-.284+i*.115,.41,1.013,-.18+i*.115,.456,lip);
    for(let i=0;i<3;i++)B(-1.012,.251+i*.024,.488+i*.111,1.011,.312+i*.024,.581+i*.111,lip);
  }else{
    B(-1.012,-.284,.411,1.012,.301,.456,lip);
    B(-1.012,.25,.458,1.012,.31,.81,lip);
  }
}
export function placeRoofOrders(){
  for(const x of boxes)for(const y of rows)fit(fanWheel,v(x,y,59.239),0,.697,.994,93);
  for(const x of [1270.095,1282.04])fit(seating,v(x,39.236,deck),Math.PI,1,1,74);
}
function terrace(){
  B(1256.848,37.434,deck-.067,1294.578,47.223,deck,tile);
  for(let j=1;j<47;j++){
    const x=1256.835+j*.803;
    B(x-.009,37.494,deck-.011,x+.011,47.086,deck+.008,lip);
  }
  for(let i=0;i<12;i++){
    const y=37.739+i*.794;
    B(1256.799,y-.013,deck-.008,1294.491,y+.013,deck+.01,lip);
  }
  for(const [x,y,r] of deckTrees){
    const width=2.663*r;
    B(x-width,y-width,deck,x+width,y+width,deck+.694,curb);
    B(x-width-.042,y-width-.043,deck+.661,x+width+.047,y+width+.048,deck+.773,lip);
    B(x-width+.095,y-width+.091,deck+.767,x+width-.081,y+width-.082,deck+.805,earth);
    for(const s of [-1,1])B(x-width+.088,y+s*width*.725-.181,deck+.797,x+width-.091,y+s*width*.724+.183,deck+1.059,hedge);
  }
  for(const [x,l] of [[1258.817,6.617],[1271.916,5.963],[1286.364,5.467]]){
    B(x,37.623,deck,x+l,38.014,deck+.357,lip);
    B(x+.032,37.632,deck+.346,x+l-.024,38.013,deck+.78,hedge);
  }
  for(const [x,width] of [[1260.418,5.97],[1271.504,6.836]]){
    B(x-.044,45.616,deck+.095,x+width+.039,45.919,deck+.162,curb);
    B(x-.282,44.081,deck+3.462,x+width+.283,46.076,deck+3.676,steel);
    for(let i=0;i<15;i++){
      const u=x+i*width/14;
      B(u-.037,44.172,deck+3.658,u+.037,45.981,deck+3.709,flashing);
    }
    for(const u of [x+.131,x+width-.132])B(u-.065,44.203,deck,u+.061,44.328,deck+3.5,rail);
  }
}
function cabinet(f,a,b,z,h){
  f.ledge(a,b,z,h,-.237,.034,steel);
  f.panel(a+.074,b-.084,z+.091,h-.076,.041,recess);
  const n=Math.floor((h-z)*7);
  for(let i=0;i<n;i++){
    const t=z+.124+i*(h-z-.182)/n;
    quad(f.at(b-.087,t,.124),f.at(a+.09,t,.124),f.at(a+.09,t+.108,.046),f.at(b-.086,t+.108,.046),flashing);
  }
  for(const x of [a+.02,(a+b)*.5,b-.018])f.ledge(x-.036,x+.036,z,h,.029,.161,steel);
}
function roomFace(f,i){
  const w=f.width;
  if(i===5||i===9){
    f.panel(0,w,deck,deck+3.482,-4.138,lining);
    f.panel(.204,w-.192,deck+.083,deck+3.325,-.081,windowGlass);
    for(let j=0;j<=5;j++){
      const x=.207+(w-.409)*j/5;
      f.ledge(x-.051,x+.053,deck+.062,deck+3.394,-.213,.021,rail);
      if(j===0||j===5)f.ledge(x-.078,x+.079,deck+.101,deck+3.433,-4.19,-.082,room);
    }
    for(const x of [0,w-.165])f.ledge(x,x+.169,deck,deck+3.501,-.188,.022,rose);
    for(const y of [deck+.039,deck+2.374,deck+3.264])f.ledge(.169,w-.153,y,y+.124,-.126,.034,rail);
    f.panel(0,w,deck+3.386,ceiling,0,rose);
    cabinet(f,.419,w-.433,deck+4.311,deck+6.611);
  }else{
    f.panel(0,w,deck,ceiling,0,rose);
    if(i===0||i===2)cabinet(f,4.331,w-4.039,deck+3.829,ceiling-.62);
    if(i===1){
      cabinet(f,1.473,9.506,deck+4.023,ceiling-.574);
      cabinet(f,w-11.043,w-1.931,deck+4.021,ceiling-.577);
    }
    if(i===3){
      cabinet(f,1.291,w-1.394,deck+3.639,ceiling-.486);
      for(const x of [1.227,6.217,11.217])f.ledge(x-.046,x+.045,deck+.187,deck+3.639,-.069,.081,flashing);
    }
  }
  f.ledge(-.033,w+.024,ceiling-.132,ceiling+.187,-.331,.027,rose);
  f.ledge(-.045,w+.041,ceiling+.177,ceiling+.258,-.363,.066,flashing);
}
function centralPlant(){
  B(1272.113,46.887,ceiling-.119,1278.149,53.585,61.354,steel);
  B(1271.964,46.747,61.327,1278.286,53.719,61.581,flashing);
  B(1272.138,46.921,61.574,1278.129,53.483,61.679,matte);
  const f=segment([1278.146,46.863],[1272.134,46.863]);
  cabinet(f,.136,5.885,59.241,61.284);
  // Three circular exhausts on a smaller box, with a 90 degree duct
  // returning into the rectangular housing.
  const x=1278.731,y=55.261;
  B(x-.248,y-.317,58.767,x+3.629,y+1.972,60.009,steel);
  B(x-.355,y-.448,59.991,x+3.731,y+2.034,60.173,flashing);
  for(let j=0;j<3;j++){
    const t=x+.494+j*1.176;
    pole(t,y+.712,60.161,60.229,.53,rail,14);
    pole(t,y+.712,60.227,60.291,.411,gasket,12);
    for(let k=-2;k<=2;k++){
      const d=Math.sqrt(.397**2-(k*.139)**2);
      B(t-.013+k*.139,y+.712-d,60.289,t+.015+k*.139,y+.712+d,60.316,aluminium);
    }
  }
  const a=new M(0xd6d6d2,.37);
  B(1273.538,52.929,59.036,1274.858,55.864,60.221,a);
  B(1274.616,55.144,59.036,1278.691,56.379,60.228,a);
  for(let j=0;j<=3;j++){
    const u=1275.023+j*.932;
    B(u-.041,55.094,59.948,u+.042,56.43,60.259,steel);
  }
  for(let j=0;j<7;j++){
    const t=j*Math.PI/14;
    const p=(r,z)=>v(1274.756-r*Math.cos(t),55.143+r*Math.sin(t),z);
    const q=(r,z)=>v(1274.756-r*Math.cos(t+Math.PI/14),55.143+r*Math.sin(t+Math.PI/14),z);
    quad(p(1.231,60.244),q(1.231,60.244),q(.161,60.244),p(.161,60.244),arctic);
    quad(q(1.231,59.132),p(1.231,59.132),p(1.231,60.244),q(1.231,60.244),a);
  }
}
function equipment(){
  for(const x of boxes)for(const y of rows){
    B(x-.844,y-.888,58.805,x+.82,y+.871,59.113,steel);
    B(x-.889,y-.925,59.096,x+.857,y+.926,59.221,arctic);
    B(x-.817,y-.797,59.21,x+.814,y+.804,59.253,recess);
  }
  const ducts=[[1273.862,48.108,1273.818,52.641],[1277.813,50.954,1292.217,50.962],
    [1292.22,50.959,1292.184,58.829],[1258.617,51.424,1272.375,51.441]];
  for(const [x,y,u,v1] of ducts){
    for(const k of [0,.197]){
      const a=v(x+k,y+k,58.997),b=v(u+k,v1+k,58.997);
      rod(a,b,.062,arctic,6);
      for(let i=0;i<6;i++){
        const p=a.add(b.sub(a).scale(i/6));
        rod(p,p.add(v(0,0,-.184)),.064,steel,5);
      }
    }
  }
  B(1261.168,47.092,58.815,1266.276,50.563,60.064,flashing);
  B(1261.12,47.021,60.057,1266.314,50.633,60.126,steel);
  cabinet(segment([1261.183,50.572],[1266.264,50.572]),.134,4.964,59.022,59.89);
  for(const [x,y,h] of [[1258.14,50.31,60.558],[1261.619,54.235,60.913],[1262.437,55.019,60.983],
    [1265.693,54.774,61.086],[1266.414,54.701,60.924],[1267.679,59.094,60.14],
    [1270.222,58.391,60.211],[1292.296,59.281,59.528],[1293.316,53.12,59.591]]){
    B(x-.272,y-.27,ceiling-.053,x+.272,y+.279,ceiling+.233,steel);
    pole(x,y,ceiling+.198,h,.114,flashing,8);
    pole(x,y,h-.146,h+.015,.232,arctic,8,.127);
  }
  pole(1268.392,54.24,ceiling,61.395,.141,rail,8);
  rod(v(1268.427,54.263,61.078),v(1268.628,53.995,61.641),.168,arctic,10,.625);
}
export function placeRoof(){
  terrace();
  faces(plant,roomFace);
  plate(plant,ceiling,felt);
  for(let i=0;i<27;i++){
    const x=1257.872+i*1.36;
    B(x-.009,47.273,ceiling-.008,x+.013,61.077,ceiling+.017,matte);
  }
  centralPlant();
  equipment();
}
