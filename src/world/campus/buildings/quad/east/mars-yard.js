// Rear service court. The low roof is 4–5 m above grade (T139476).
// The west wall is 12.5 m east of the lane. The notch at the north
// end contains a screened refuse bay in the winter 2024 ortho.
import { M,B,v,X,Y,Z,rod,face,quad,panel,grille,group,span,lead,zinc,ash,
  iron,oak,cream } from '../../axis-north/fabric.js';
import { exhaust,cooler } from './assembly.js';
import { roofMembrane,rainPipe,steelDoor,services,conduit,duct } from './st-luke-craft.js';
import { villageSouth,villageEnds,lemonWest,courtSlope,binRow } from './lemon-site.js';
const sand=new M(0x947559,.0231),red=new M(0x854533,.0231),block=new M(0x877e73,.0214);
const knock=new M(0xab8d72,.0216),tar=new M(0x655f5c,.0219),panelled=new M(0x554e4b,.353);
const membrane=new M(0x847e74,.0219),roofLight=new M(0xb7b1a0,.411),steel=new M(0x50545a,.447);
const stack=new M(0x454345,.354),stone=new M(0xa7a096,.0214),shade=new M(0x413833,.327);
const roll=new M(0x485b73,.343),lid=new M(0x284770,.357),kicker=new M(0x343a44,.375);
const pavement=new M(0x615c54,.0219),ashphalt=new M(0x746f64,.0219),rubber=new M(0x2d2b2e,.332);
const field=4.231;
function parapet(a,b,z,m,h){
  span(a,b,w=>{
    panel(0,w,.017,z,field,m);
    B(-.032,-.053,field-.124,w+.027,.158,field+h,m);
    B(-.078,-.085,field+h-.021,w+.034,.202,field+h+.062,zinc);
  });
}
function service(w){
  B(.021,.028,.118,w-.022,.294,field,sand);
  B(.014,-.049,.148,w-.016,.223,.61,block);
  B(.017,-.143,field-.21,w+.048,.33,field+.316,block);
  B(-.071,-.162,field+.279,w+.063,.37,field+.387,zinc);
  B(.044,-.102,2.847,w-.167,.087,3.028,knock);
  for(const x of [.138,4.829,w-.149]){
    B(x-.113,-.142,.198,x+.108,.071,field+.164,red);
    B(x-.147,-.183,3.814,x+.144,.079,4.021,knock);
  }
  steelDoor(1.42,1.173,2.544,.239,panelled);
  steelDoor(7.587,1.127,2.439,.237,iron,true);
  for(const [x,a,b,t]of [[1.316,.572,2.267,2.735],[7.567,6.664,8.324,2.777]]){
    B(a,-.614,t,b,.013,t+.067,zinc);
    B(a-.018,-.648,t-.043,b+.027,-.575,t+.113,lead);
    for(const u of [a+.117,b-.124])rod(v(u,-.56,t+.06),v(u,-.059,3.363),.017,steel,5);
    B(x-.148,-.38,t-.061,x+.149,-.199,t-.007,cream);
  }
  B(2.416,-.081,.678,4.018,.084,2.631,red);
  grille(2.566,3.869,-.127,1.719,2.448,iron);
  services(3.079,1.146,.373);services(3.668,1.163,.363);
  services(5.781,1.062,.491);
  grille(5.27,6.573,-.097,1.903,2.588,steel);
  for(const [x,t]of [[2.421,3.61],[4.023,3.485],[5.119,3.735]]){
    rod(v(x,-.141,.701),v(x,-.141,t),.036,lead,5);
    rod(v(x,-.141,t),v(6.581,-.141,t),.036,zinc,5);
  }
  rainPipe(.456,.451,4.324);rainPipe(6.781,.446,4.196);
}
function roof(){
  const [a,b,c,d]=villageSouth;
  const [l,r,m,n,k,u]=lemonWest.slice(3);
  const split=[1528.821,-158.369],turn=[1554.311,-158.392];
  roofMembrane([a,b,c,d,turn,split],field,tar);
  roofMembrane([split,turn,u,k,n,m,r,l],field,membrane);
  span(l,a,service);
  parapet(a,b,.136,sand,.148);
  parapet(b,c,.131,red,.207);
  parapet(c,d,.127,sand,.164);
  span(...villageEnds,w=>{
    B(.007,-.007,3.078,w,.369,field+.154,block);
    B(-.011,-.044,field+.138,w+.018,.407,field+.239,zinc);
  });
  // Paired stacks along the division between the two shops and the
  // rectangular light plenum at the end of the upper kitchen.
  B(1536.362,-156.853,field,1538.462,-154.467,field+.124,lead);
  B(1536.427,-156.761,field+.079,1538.371,-154.519,field+.941,stone);
  grille(1536.594,1538.124,-156.82,field+.133,field+.807,steel);
  B(1536.339,-156.832,field+.901,1538.466,-154.431,field+1.024,roofLight);
  exhaust(1537.743,-155.487,field+.996,.331,.249);
  cooler(1542.631,-156.568,field,1.832,1.396,.716,1);
  cooler(1530.062,-159.482,field,2.966,1.493,.97,1);
  B(1532.921,-159.403,field,1535.453,-158.042,field+.639,block);
  grille(1533.149,1535.261,-159.452,field+.143,field+.503,steel);
  duct([[1530.596,-157.019],[1537.414,-157.019],[1537.414,-156.817]],field+.178,.373,.308);
  duct([[1538.624,-159.247],[1543.978,-159.247],[1543.978,-156.417]],field+.102,.447,.459);
  conduit(1541.318,-157.361,1552.271,-157.393,field+.127,.073);
  conduit(1533.874,-160.416,1533.938,-162.296,field+.102,.071);
  for(const x of [1539.585,1542.962,1544.16]){
    B(x-.361,-158.889,field,x+.377,-158.046,field+.331,steel);
    exhaust(x,-158.467,field+.286,.229,.589);
  }
  for(const [u,t]of [[1544.827,-159.064],[1542.933,-160.248],[1546.278,-158.672]]){
    B(u,t,field,u+.917,t+.764,field+.431,stack);
    B(u-.042,t-.038,field+.398,u+.949,t+.791,field+.523,roofLight);
    grille(u+.083,u+.836,t-.039,field+.087,field+.359,iron);
  }
  // The pale strips follow the repairs in the orthophoto.
  for(const x of [1544.764,1548.819,1551.494])B(x,-162.733,field,x+.046,-154.083,field+.019,lead);
  for(const y of [-161.328,-160.686,-157.637,-155.348])
    B(1548.71,y,field,1552.833,y+.146,field+.029,tar);
  B(1546.073,-162.32,field,1549.739,-161.715,field+.022,block);
}
function bin(x,y,z,w){
  B(x+.053,y+.08,z+.112,x+w-.066,y+1.159,z+.959,roll);
  for(const u of [x+.167,x+w-.171])for(const t of [y+.158,y+1.083]){
    rod(v(u-.063,t,z+.084),v(u+.052,t,z+.084),.083,rubber,7);
    B(u-.076,t-.027,z+.079,u+.078,t+.028,z+.166,iron);
  }
  for(const h of [.197,.826]){
    B(x+.026,y+.041,z+h,x+w-.023,y+.104,z+h+.055,lid);
    for(const u of [x+.032,x+w-.072])B(u,y+.058,z+h,u+.043,y+1.169,z+h+.061,lid);
  }
  B(x,y+.016,z+.94,x+w,y+1.218,z+1.071,lid);
  B(x+.157,y+.065,z+.518,x+.698,y+.081,z+.76,cream);
  B(x+.161,y+.049,z+.529,x+.681,y+.075,z+.612,roll);
  for(let i=1;i<7;i++){
    const u=x+w/7*i;
    B(u-.021,y+.149,z+1.019,u+.022,y+1.113,z+1.101,roll);
  }
}
function apron(){
  const draw=(x,y,u,t,h,m)=>{
    const p=(a,b)=>v(a,b,courtSlope(a)+h);
    quad(p(x,y),p(u,y),p(u,t),p(x,t),m);
  };
  draw(1515.992,-163.161,1528.889,-154.011,0,pavement);
  draw(1515.994,-154.16,1521.181,-144.842,.002,ashphalt);
  draw(1519.741,-154.449,1520.212,-145.02,.009,pavement);
  draw(1520.969,-163.112,1521.023,-154.042,.012,ash);
  draw(1524.272,-163.067,1524.342,-154.291,.009,ash);
  draw(1521.114,-161.003,1527.663,-160.702,.007,ashphalt);
  for(const y of [-161.648,-155.389]){
    draw(1526.209,y,1526.871,y+.576,.027,iron);
    for(let i=0;i<9;i++)draw(1526.256+i*.066,y+.052,1526.283+i*.066,y+.514,.039,lead);
  }
  const [[x,y],[u],[,t]]=binRow,z=courtSlope(x)+.007;
  bin(x+.113,y+.166,z,1.575);
  bin(x+1.808,y+.146,z,1.463);
  B(x+3.347,y,z,x+3.963,t,z+1.748,oak);
  for(const a of [x+.044,u-.061])B(a-.053,y+.017,z,a+.032,t,z+1.287,lead);
  for(let j=0;j<8;j++)B(x+.024,t-.048,z+j*.16,x+4.058,t+.061,z+j*.16+.146,walnut);
  for(const a of [x+3.443,x+3.593,x+3.747,x+3.88])
    B(a-.021,y-.024,z,a+.022,y+.028,z+1.762,walnut);
}
const walnut=new M(0x61412f,.0218);
export function marsYard(){
  group('央街送货院及两家后厨 · St Luke loading court and 510–512 service side');
  roof();
  apron();
}
