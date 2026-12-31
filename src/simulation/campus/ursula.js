import {centreX,crescentCentreY,crescentRadius} from './arc.js';

// The two ramps meet the measured kerbs and match the outer Crescent.
export const south=-196.297,north=-187.705;
export function verge(y,walk=0){
  return centreX+Math.sqrt((crescentRadius+8.4+walk)**2-(y-crescentCentreY)**2);
}
export const ursula=[[0,.002],[220.01,.137],[222.932,.137],[226.30,.021]];
export function raisedCrossing(x,y){
  if(x<216.7||x>226.30||y<south||y>north||x<verge(y))return;
  for(let i=1;i<ursula.length;i++){
    const [u,b]=ursula[i],[v,a]=ursula[i-1],l=v||verge(y);
    if(x<=u)return a+(b-a)*(x-l)/(u-l);
  }
}
