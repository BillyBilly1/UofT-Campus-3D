// 2025 City orthophoto, west of 17 St Andrew. Both north rows and
// the narrow neck beside the west service wall are visible. Wheel stops,
// grate inverts and paint condition are inferred. Keep the through route.
import {block,group,M} from '../../engine/geometry/context.js';
import {v,B,quad,iron,ash,zinc,pipe,stone,lead} from '../campus/spadina-link/detail.js';
import {nassauCars} from '../campus/spadina-link/back-lanes.js';
import {southParked} from '../campus/buildings/assets.js';
const aggregate=new M(0x74706b,.0214),aged=new M(0x92877b,.0213),
  stripe=new M(0xc7bda8,.22),apron=new M(0xb5a796,.0214),tyre=new M(0x686462,.0213);
function paving(l,r,b,t,m,z=.142){
  quad(v(l,b,z),v(r,b,z),v(r,t,z),v(l,t,z),m);
}
function plate(x,y){
  B(x-.381,y-.221,.14,x+.381,y+.223,.153,lead);
  B(x-.334,y-.18,.149,x+.334,y+.18,.162,iron);
  for(let u=x-.306;u<x+.324;u+=.058)B(u,y-.192,.161,u+.019,y+.192,.168,zinc);
}
function bollard(x,y){
  pipe(x,y,.136,1.061,.087,iron,8);
  pipe(x,y,.77,.904,.092,stripe,8);
  pipe(x,y,1.054,1.101,.095,lead,8);
  block(x-.087,y-.087,x+.087,y+.087);
}
function bay(x,y,d,colour){
  const end=x+d*2.138;
  B(end-.098,y-.834,.128,end+.101,y+.831,.255,stone);
  for(const v of [y-.539,y+.539])pipe(end,v,.25,.269,.021,iron,5);
  if(!colour)return;
  southParked(v(x,y,.146),d===1?0:Math.PI,colour,53);
  block(x-2.39,y-1.05,x+2.39,y+1.05);
}
export function andrewParking(){
  group('圣安德鲁街 17 号 · 17 St Andrew parking and delivery court');
  // Cut the apron at the back of the sidewalk and leave 17 and 27's
  // original masonry steps and door returns visible.
  // The apron steps 512 mm into the west neck and also owns the end
  // of the narrow asphalt divider. Share its south edge at both joins.
  paving(33.021,37.844,-836.131,-806.057,aged);
  paving(33.021,37.332,-806.057,-803.069,aged);
  paving(38.297,56.413,-829.11,-806.057,aggregate);
  paving(38.297,52.638,-846.712,-829.11,aggregate);
  paving(52.638,56.403,-832.48,-829.11,aged);
  paving(37.844,38.297,-835.493,-806.057,ash);
  paving(37.332,57.918,-806.057,-802.911,apron);
  for(const u of [38.281,40.194,43.831,47.433,50.751,53.71,55.81])
    paving(u,u+.026,-806.069,-802.911,ash,.145);
  for(const [a,b] of [[38.411,43.999],[50.063,56.21]]){
    B(a,-806.068,.141,b,-805.877,.257,stone);
    B(a,-805.888,.141,b,-805.629,.19,ash);
  }
  for(const x of [43.749,50.327])bollard(x,-805.973);
  for(const x of [38.117,56.301])for(let j=0;j<7;j++){
    const y=-806.191-j*3.113;
    B(x-.084,y-3.086,.134,x+.088,y,.241,stone);
  }
  for(const x of [44.812,48.111]){
    paving(x,x+.35,-824.911,-806.078,tyre,.145);
    paving(x+.041,x+.314,-831.774,-826.507,tyre,.145);
  }
  const white=0xd9d8ce,dark=0x343336,blue=0x2b3942,silver=0xadafae;
  // Individual surveyed spaces. Leave one open at each end of the aisle.
  const west=[[-808.11,dark],[-810.954,white],[-813.722,blue],[-816.412,dark],
              [-819.338,silver],[-822.079,dark],[-825.714,white]];
  const east=[[-807.149,white],[-809.889,white],[-812.427,white],[-815.097,0],
              [-817.789,white],[-820.389,silver],[-823.061,blue],[-825.791,0]];
  for(const [x,dir,row] of [[41.274,-1,west],[53.483,1,east]]){
    for(let i=0;i<row.length;i++){
      const [y,m]=row[i];
      bay(x,y,dir,m);
      const t=i?.5*(y+row[i-1][0]):y+1.261;
      paving(x-2.524,x+2.48,t,t+.069,stripe,.148);
    }
    paving(x-2.524,x+2.48,-827.24,-827.177,stripe,.148);
  }
  plate(47.209,-825.751);
  plate(38.14,-809.956);
  // Service strips and back lane at the south turn, along Glen Baillie.
  paving(33.063,37.68,-850.854,-836.134,aged);
  paving(37.7,52.628,-851.18,-846.723,aged);
  for(const x of [33.208,36.961,52.369])bollard(x,-846.669);
  // Keep the west entrance, grille and the narrow east door clear.
  group('Nassau and Huron · parked cars in the forecourts');
  for(const {x,y,yaw,colour} of nassauCars){
    southParked(v(x,y,.162),yaw,colour,53);
    // Exact oblique hull is registered in linkRings. Keep the boxes
    // inside the hull, clear of the path to either grille.
    for(let j=-4;j<=4;j++){
      const u=x+j*.479*Math.cos(yaw),w=y+j*.479*Math.sin(yaw);
      block(u-.677,w-.205,u+.677,w+.205);
    }
  }
  southParked(v(240.99,-523.284,.161),0,0xdcd8ce,53);
  block(238.6,-524.334,243.38,-522.234);
}
