// Dundas West 548. The stair to 548A is independent of the training
// room. The two entries and the shop next door share the one city edge.
// Wall colours, paired door and taiji plate are from the 2026 exterior.
// Cladding courses, panel sizes, latches and paint wear are estimates.
import {B,v,rod,letters,roundel,quad,cream,iron,zinc,tin,cast,slate} from './kit.js';
import {paint,mould,surround,black} from './joinery.js';
export const rose=paint(0xc9656a,.0215),chalkBrick=paint(0xe5e0d8,.0215),
  bayFrame=paint(0x992425,.243),oldGold=paint(0xf0c459,.347),
  shopBrick=paint(0xd7bd9b,.0215),canvas=paint(0xd77385,.18);
const dark=paint(0x201d1c,.16), ivory=paint(0xf7f1df,.192),bronze=paint(0xb88e53,.476);
// The halves and the eyes use distinct planes. The centres of the two
// smaller arcs meet the left edge of the black half at the poles.
function emblem(x,y,z,r){
  roundel(x,y,z,r,oldGold,28);
  roundel(x,y-.003,z,r*.94,dark,28);
  const radius=r*.854;
  const at=(dx,dz)=>v(x+radius*dx,y-.006,z+radius*dz);
  for(let j=0;j<16;j++){
    const p=Math.PI*j/16,q=Math.PI*(j+1)/16;
    quad(at(0,0),at(Math.sin(q),Math.cos(q)),at(Math.sin(p),Math.cos(p)),at(Math.sin(p),Math.cos(p)),ivory);
  }
  roundel(x,y-.009,z+radius*.5,radius*.5,ivory,20);
  roundel(x,y-.009,z-radius*.5,radius*.5,dark,20);
  roundel(x,y-.012,z+radius*.5,radius*.122,dark,11);
  roundel(x,y-.012,z-radius*.5,radius*.122,ivory,11);
}
export function clubPlate(l,r){
  const a=l+.083,b=r-.082;
  mould(l,r,-.198,.12,2.841,3.691,rose);
  mould(a,b,-.231,-.193,2.899,3.647,dark);
  surround(a+.026,b-.026,2.923,3.626,-.262,-.199,black,.032);
  for(const z of [2.981,3.569])mould(a+.081,b-.084,-.254,-.232,z,z+.018,oldGold);
  for(const x of [a+.112,b-.115])
    for(const z of [3.076,3.477])roundel(x,-.257,z,.014,bronze,6);
  emblem(a+.49,-.239,3.28,.247);
  letters('HONG LUCK',(a+b)/2+.316,-.261,3.349,r-l-1.231,.245,oldGold,1,.032);
  letters('KUNG FU',(a+b)/2+.316,-.257,3.096,1.441,.123,oldGold,1,.027);
  for(const p of [l+.083,r-.117]){
    B(p-.037,-.117,.174,p+.041,.046,2.848,bayFrame);
    B(p-.045,-.129,.121,p+.048,.063,.268,cast);
    B(p-.043,-.126,2.649,p+.049,.05,2.848,black);
  }
}
export function gate(){
  // The two adjacent roof polygons are only 34 cm apart. Keep this a
  // non-walkable return, with the bars tucked into the west stair reveal.
  for(const x of [-.298,-.023])B(x-.019,.208,.152,x+.019,.246,2.56,iron);
  for(const z of [.181,.398,1.411,2.414,2.534])B(-.317,.203,z,-.006,.257,z+.026,slate);
  for(let x=-.248;x<-.048;x+=.061){
    B(x-.007,.213,.201,x+.007,.231,2.623,iron);
    rod(v(x,.222,2.589),v(x,.222,2.686),.017,black,4,.003);
  }
  B(-.082,.184,1.29,-.022,.238,1.442,zinc);
  roundel(-.051,.178,1.363,.012,bronze,8);
  for(const z of [.372,1.388,2.393])B(-.037,.194,z,.084,.247,z+.041,iron);
}
export function kimAwning(l,r){
  const a=l-.063,b=r+.065;
  mould(a,b,-.124,.061,2.847,3.664,shopBrick);
  for(const x of [a+.098,(a+b)*.5,b-.119]){
    rod(v(x,-.082,2.992),v(x,-1.841,2.9),.019,tin,6);
    rod(v(x,-1.841,2.9),v(x,-.084,3.553),.024,iron,6);
    B(x-.041,-.161,2.946,x+.041,-.081,3.579,iron);
  }
  const width=(b-a)/9;
  for(let i=0;i<9;i++){
    const u=a+width*i,vx=u+width;
    const back=v(u,-.126,3.609),front=v(u,-1.88,2.981);
    const high=v(vx,-.126,3.609),low=v(vx,-1.88,2.981);
    quad(front,low,high,back,canvas);
    quad(v(u,-.129,3.59),v(vx,-.129,3.59),v(vx,-1.88,2.966),v(u,-1.88,2.966),rose);
    rod(back,front,.008,rose,5);
  }
  B(a,-1.909,2.589,b,-1.856,2.989,canvas);
  B(a,-1.926,2.584,b,-1.853,2.622,cream);
  for(const p of [a,b]) {
    const a0=v(p,-1.881,2.978),b0=v(p,-.127,3.608),c=v(p,-.126,2.923);
    quad(a0,b0,c,c,canvas);
    quad(a0,c,b0,b0,canvas);
  }
  letters('KIM VIETNAMESE',(a+b)*.5,-1.933,2.801,b-a-.478,.218,ivory,1,.028);
}
import {dundasDoors} from '../../../simulation/dundas-entrances.js';
export function kimSteps(l,r){
  const {u,z}=dundasDoors.kitchen;
  for(const [a,b,h] of [[-1.169,-.837,.271],[-.837,.698,z]]){
    B(u-.716,a,.123,u+.716,b,h-.022,cast);
    B(u-.718,a-.009,h-.022,u+.718,b,h,chalkBrick);
    B(u-.667,a+.033,h,u+.667,a+.048,h+.0015,zinc);
  }
  for(const [a,b] of [[l,u-.718],[u+.718,r]]){
    B(a,-.093,.128,b,.286,.622,black);
    B(a,-.102,.623,b,.284,.852,iron);
  }
  for(let p=u+.749;p<r-.22;p+=.326)B(p,-.105,.186,p+.018,-.091,.617,slate);
}
