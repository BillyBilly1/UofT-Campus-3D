// 90–92 Walmer (357534). 2025 municipal orthophotography shows a round
// roof at either end of the eastern slope. ACO Toronto Building #5304,
// 1893. Approximate the drum and roof pitch, trim and slate colours.
// The lower masonry follows the municipal perimeter.
import {v,quad,tri,redbrick,sill,lead,shingles,roofBrown,band,B,panel,stone,ash,glazing,sash,entrance,iron,brass} from './parts.js';

export function walmerCaps(h) {
  function turret(x,y,r,rise,slate) {
    const n=18;
    const ring=(i,k,z)=>v(x+r*k*Math.cos(i*2*Math.PI/n), y+r*k*Math.sin(i*2*Math.PI/n),h+z);
    const lower=v(x,y,h-.128), top=v(x,y,h+rise);
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      function strip(k,z,l,w,m){
        quad(ring(i,k,z),ring(j,k,z),ring(j,l,w),ring(i,l,w),m);
      }
      tri(lower,ring(j,.79,-.128),ring(i,.79,-.128),band);
      strip(.79,-.128,.898,.177,redbrick);
      strip(.898,.177,.898,1.082,redbrick);
      strip(.898,1.082,.934,1.13,band);
      strip(.934,1.13,.934,1.242,redbrick);
      strip(.934,1.242,1,1.286,sill);
      strip(1,1.286,1,1.383,lead);
      strip(1,1.383,.846,1.679,slate);
      strip(.846,1.679,.089,rise-.434,slate);
      tri(ring(i,.089,rise-.434),ring(j,.089,rise-.434),top,lead);
    }
  }
  turret(9.114,1152.369,1.614,4.239,shingles);
  turret(9.012,1161.807,1.658,4.309,roofBrown);
}

// City Address Point 14206960 is a Structure Entrance linked to Land
// 879435 (92). At (-5.6953,1161.8425) it is 0.58 m inside the north
// return, not a second number for the principal entrance. The weather
// door and the finish of the vestibule are inferred. Keep its outer
// surface precisely on the existing solid footprint, including pull.
export function northEntry(w,h,m,trim){
  // p[13] to p[14], local +x to the west, +y into the building.
  const x=2.5692,l=x-.537,r=x+.537,s=.174,t=2.511;
  const lo=.6+(h-.6)*.6255,hi=.6+(h-.6)*.901;
  panel(0,l,0,.085,t,m);
  panel(l,r,0,.085,s,band);
  panel(r,w,0,.085,t,m);
  panel(0,w,0,t,lo,m);
  // Retain the existing centred upper-floor opening.
  panel(0,w/2-.48,0,lo,hi,m);
  panel(w/2+.48,w,0,lo,hi,m);
  sash(w/2-.48,w/2+.48,0,lo,hi,1,trim);
  panel(0,w,0,hi,h,m);
  B(l-.051,.004,.121,r+.052,.49,s,stone);
  B(l,.004,t-.045,r,.492,t+.006,band);
  for(const u of [l,r]){
    B(u-.042,.001,s,u+.042,.474,t,trim);
    B(u-.016,.002,s,u+.017,.054,t,lead);
  }
  B(l+.029,.001,s,r-.03,.183,s+.095,lead);
  B(l+.029,.001,t-.063,r-.03,.068,t,trim);
  panel(l+.037,r-.036,.006,s+.095,t-.063,glazing(-6));
  B(l+.048,.002,s+.761,l+.133,.021,s+1.013,brass);
  B(l+.068,.002,s+.787,l+.113,.01,s+.991,iron);
  entrance(x,.377,s,r-l,t-s-.042,trim,'92A');
  B(l+.117,1.861,s,r-.114,2.274,.694,ash);
  B(l+.096,1.833,.689,r-.099,2.31,.731,stone);
  panel(l+.172,r-.156,2.345,1.317,1.88,band);
}
export function northEntryPath(){
  // The gap to 94 Walmer narrows to 1.94 m. The new walk stays
  // entirely between the two survey rings and below the threshold.
  B(-6.428,1162.403,.121,-4.973,1163.624,.163,stone);
  B(-6.428,1163.624,.123,19.677,1164.841,.162,stone);
  for(const x of [-4.973,-3.246,-1.568,.292,2.154,4.021,5.889,7.757,9.626,11.491,13.336,15.182,17.018,18.877])
    B(x,1163.646,.147,x+.017,1164.815,.165,ash);
  for(const y of [1163.643,1164.772])B(-4.894,y,.15,19.648,y+.037,.167,band);
}
