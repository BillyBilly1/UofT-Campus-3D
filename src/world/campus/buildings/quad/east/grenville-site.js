// T139498. The older northern projection under 480 is now occupied
// by the garage wing of IMMIX. The low western service passage is
// still visible in the city orthophoto and 2023 height raster.
import { jambPoint } from './kitchen-site.js';
const a=[1556.17,-305.99],b=[1555.99,-268.76];
const edge=y=>[1556.17-.18*(305.99+y)/37.23,y];
const walls=[a,edge(-294.602),edge(-287.935),edge(-281.279),edge(-274.66),b];
export const arches=[walls[0],walls[1]],flaming=[walls[1],walls[2]],village=[walls[2],walls[3]],
  souper=[walls[3],walls[4]],pizza=[walls[4],walls[5]];
export const turn=[[1525.46,-306.14],a],utility=[[1523.8,-303.84],[1525.45,-303.83],turn[0]];
export const rear=[[1525.47,-274.66],[1525.56,-293.7],[1523.75,-293.71],utility[0]];
export const arm=[[1516.92,-269.49],[1516.96,-274.7],rear[0]];
export const seam=[b,[1549.72,-268.78],[1549.72,-268.59],[1543.6,-268.83],[1531.69,-268.52],
  [1521.29,-268.4],[1521.29,-269.28],arm[0]];
export const leases={mc:[.731,3.336,2.228],north:[9.829,10.902,1.389],kitchen:[2.151,4.249,.633],
  noodles:[4.664,5.951,.753],hotPot:[.231,1.563,.681],domino:[.447,1.591,.321]};
const {mc,north,kitchen,noodles,hotPot,domino}=leases;
const jambs=(ends,pairs)=>pairs.flatMap(([x,u,d])=>[[x,0],[x,d],[u,d],[u,0]].map(([t,z])=>jambPoint(ends,t,z)));
export const counterLine=[...turn,...jambs(arches,[mc,north]),...jambs(flaming,[kitchen]),...jambs(village,[noodles]),
  ...jambs(souper,[hotPot]),...jambs(pizza,[domino]),...seam,arm[1],...rear,utility[1]];
export const mainRoof=[[1525.548,-294.74],arches[1],pizza[0],rear[0]];
export const cornerRoof=[...turn,arches[1],[1525.548,-294.74],[1525.56,-293.696],rear[2],utility[0],utility[1]];
export const takeoutRoof=[arm[1],pizza[0],...seam];
// The rear bay is almost four metres shallower north of the former
// bank wall in the old lot line. Blend into the higher lane paving.
export const dockHeight=x=>.306-.075*Math.min(1,Math.max(0,(x-1519.7)/5.79));
