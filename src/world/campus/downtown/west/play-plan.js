
// Play elements located from the observed fall zones and OSM park nodes.
// Keep the underside of the climbing decks open where headroom permits.
import { placed } from './park-plan.js';
export const swings=[
  [635.817,-1115.666,.464,7.091,2.611,3,0],
  [635.131,-1141.969,-.482,6.74,3.467,2,1],
];
export const huts=[
  [635.841,-1102.775,1.959,1.221],
  [632.625,-1104.138,1.959,1.342],
];
export const stage=[638.129,-1154.082,-.43];
export const tub=[629.175,-1108.998,.423];
export const climbing=[619.987,-1165.447,-.92];
export const playSolids=[
  ...swings.flatMap(([x,y,t,w,h,n,tall])=>[
    ...[-1,1].map(s=>placed(x,y,t,.178,2.288,s*w/2,0)),
    ...Array.from({length:n},(_,i)=>placed(x,y,t,tall?1.247:.647,tall?1.231:.342,(i+.5)*w/n-w*.5,0)),
  ]),
  ...huts.flatMap(([x,y,t])=>[placed(x,y,t,2.089,2.461),placed(x,y,t,.787,2.312,0,-2.183)]),
  placed(...tub,2.69,1.839),placed(...climbing,1.54,6.221),
  placed(...stage,4.058,2.557),placed(...stage,1.005,5.01,.459,-3.481),
  placed(...stage,2.74,1.391,-3.28,.051),
  placed(...stage,1.473,3.621,-.962,2.99),
  placed(609.451,-1197.643,.167,3.641,2.517),
  placed(612.729,-1196.497,.958,2.619,.928),
];
