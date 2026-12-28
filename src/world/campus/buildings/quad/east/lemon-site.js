// The 514–516 passage, two independent shop fronts and the open
// service court are distinct on T139476 / T139478 / T139480 / T139481.
// Counter-clockwise polygons include the splayed central entrance.
import { effiSouth,jambPoint } from './kitchen-site.js';
export const lemonEnds=[[1554.23,-153.64],effiSouth[5]];
export const villageEnds=[[1554.4,-163.13],lemonEnds[0]];
export const lemonWest=[[1521.05,-153.98],[1527.98,-154.11],[1528.86,-154.07],
  [1528.86,-154.12],[1535.5,-153.87],[1535.49,-153.08],[1543.14,-152.88],
  [1543.14,-153.83],lemonEnds[0]];
export const lemonPorch=[2.798,5.886,1.573];
export const lemonThroat=[3.678,4.892,1.987];
export const marsDoor=[.377,1.531,.193],chickenDoor=[4.981,6.125,.197];
const [l,r,d]=lemonPorch,[a,b,h]=lemonThroat;
const call=(u,y)=>jambPoint(lemonEnds,u,y);
const recess=([u,t,y])=>[[u,0],[u,y],[t,y],[t,0]].map(([x,z])=>jambPoint(villageEnds,x,z));
export const lemonEntry=[lemonEnds[0],call(l,0),call(l,d),call(a,h),call(b,h),call(r,d),
  call(r,0),...effiSouth.slice(1).reverse(),...lemonWest.slice(0,-1)];
export const villageSouth=[[1528.79,-162.97],[1534.64,-163.3],[1540.63,-163.07],villageEnds[0]];
export const villageEntry=[villageEnds[0],...recess(marsDoor),...recess(chickenDoor),
  ...lemonWest.slice(3).reverse(),...villageSouth.slice(0,-1)];


export const binRow=[[1516.616,-153.537],[1520.727,-153.537],[1520.727,-151.971],[1516.616,-151.971]];
// The shop deliveries occupy a notch and a court. The former slabs
// filled this ground all the way to St Luke. Pavement falls ten cm
// from the lane to the loading doors.
export const serviceApron=[[1515.952,-163.019],...villageSouth.slice(0,1),
  ...lemonWest.slice(0,4).reverse(),effiSouth[1],effiSouth[0],[1515.952,-144.918]];
export const courtSlope=x=>.305-.092*Math.min(1,Math.max(0,(x-1516.11)/12.18));
