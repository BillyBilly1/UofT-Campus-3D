// The stair runs and landings are also the dimensions used by the mesher.
// t is distance outwards from the wall. The front of a tread belongs to
// the lower riser, avoiding an overstated first step at the pavement.
export const approaches = [
  // wall X,Y, normal, half width, landing, steps, run, rise, foot
  [253.72,-210.11,0,1,2.48,1.81,14,0.31,0.154,0.163],
  [208.48,-375.43,0,-1,1.51,2.06,6,0.31,0.153,0.153],
  [205.705,-257.267,-1,0,1.61,0.12,2,0.395,0.15,0.163],
  [442.295,-369.11,0,-1,3.15,1.898,15,0.342,0.152,0.174],
  [399.155,-368.62,0,-1,1.61,0.201,1,0.28,0.12,0.174],
  [449.655,-307.21,1,0,2.327,1.89,4,0.365,0.154,0.157],
  [442.055,-217.299,1,0,1.026,1.32,4,0.311,0.154,0.16],
  [320.912,-202,0,1,2.039,1.512,4,0.342,0.154,0.159],
  [335.222,-202,0,1,2.039,1.512,4,0.342,0.154,0.159],
  [360.951,-177.34,0,-1,3.136,1.674,9,0.362,0.163,0.167],
  [330.91,-130.466,-1,0,3.91,1.961,6,0.382,0.17,0.167],
  [438.623,-109.998,0,-1,3.38,0.172,7,0.349,0.16,0.155],
  [254.432,-107.395,0,1,1.789,2.076,4,0.335,0.149,0.155],
  [235.38,-89.691,0,-1,2.338,1.581,5,0.34,0.154,0.171],
  [270.975,-89.656,0,-1,1.121,0.428,3,0.34,0.155,0.116],
  [282.166,-88.336,1,0,0.924,0.072,3,0.338,0.178,0.183],
  [293.66,-176.332,0,-1,1.03,0.041,7,0.5,0.115,0.17],
];
export function collegeWestLevel(x,y){
  if(x<156 || x>457 || y>0 || y< -384)return null;
  // OSM stops at the stone front, but the green doors are a further
  // 2.55 m back under the three arches. Keep the actual floor level
  // across the inside landing as well as the four outdoor treads.
  if(x>202&&x<208.3&&y> -133.41&&y< -126.8){
    const t=(204.801-x)*0.7282+(-130.25-y)*0.6854;
    const s=(204.801-x)*0.6854-(-130.25-y)*0.7282;
    if(t>=-2.562&&t<=2.163&&Math.abs(s)<1.35)
      return 0.309+0.157*Math.min(3,Math.max(0,Math.floor((2.162-t)/0.366)));
    if(t> -2.57&&t< -0.336&&s>1.344&&s<7.886)return 0.78;
  }
  if(x>193.149&&x<200.44&&y> -55.374&&y< -25.315)return 0.915;
  if(x>=193.024&&x<205.571&&y>=-58.121&&y<=-55.343)
    return 0.915-0.183*Math.max(0,Math.floor((-y-56.436)/0.421));
  if(x>216.911&&x<218.711&&y<=-15.678&&y> -17.18)
    return 0.145+0.913*Math.min(6,1+Math.floor((-y-15.678)/0.25833))/6;
  if(x>=292.628&&x<=294.698&&y>=-176.333&&y< -169.215)
    return 0.975-0.796*Math.max(0,(y+173.749)/4.534);
  if(x>294.698&&x<301.802&&y> -176.363&&y<=-173.747)
    return 0.975-0.796*(x-294.698)/7.104;
  if(x<282.247&&x>280.426&&y< -87.427&&y> -89.28)return 1.811-0.182*Math.max(0,Math.floor((x-280.445)/0.297));
  if(x>248.298&&x<250.871&&y>=-92.924&&y< -89.612)return y< -91.97?0.334:0.523;
  if(x>=243.207&&x<=266.989&&y< -103.798&&y>=-109.098){
    if(y<=-105.31&&x<=266.575)return 0.751;
    if(y<=-103.854&&x>=257.471&&x<=266.901)
      return 0.75-Math.max(0,x-259.731)*0.594/7.17;
  }
  if(x>434.634&&x<442.38&&y>=-110.17&&y< -105.35)return 1.275;
  if(x>=329.958&&x<365.562&&y>=-177.34&&y<=-68.068){
    if(y>=-137.58&&y<=-124.402&&x>=354.814&&x<358.03)return 1.187-0.17*Math.min(6,1+Math.floor((x-354.814)/0.534));
    if(x>=357.954&&y< -156.88)return 1.634;
    if(y< -164.01 || x<=332.138 ||
      (y>=-137.58&&x<358.026&&y<=-124.402) || (x<338.603&&y> -124.5))return huronDeck(y);
  }
  if(x>cutting.west&&x<cutting.east&&y>cutting.south&&y<cutting.north)return serviceGrade(y);
  if(x>389.018&&x<cutting.west&&y> -179.437&&y< -140.093)return walkGrade(y);
  if(x>449.811&&x<451.539&&y>=-304.883&&y< -297.176)
    return 0.773-(y+304.883)*0.62/7.707;
  if(x>436.67&&x<447.92&&y< -372.127&&y> -376.138&&Math.abs(x-442.295)>3.149)
    return 0.174+Math.min(6,1+Math.floor((y+376.138)/0.342))*0.152;
  if(x>337.26&&x<344.971&&y> -202.065&&y< -200.529)
    return 0.775-(x-337.26)*0.616/7.711;
  for(const [u,v,a,b,r,l,n,w,h,z] of approaches){
    const t=(x-u)*a+(y-v)*b, s=(y-v)*a-(x-u)*b;
    if(Math.abs(s)<r && t>=-0.24 && t<l+n*w)
      return z+h*(n-Math.max(0,Math.floor((t-l)/w)));
  }
  return null;
}

// The dropped drive and public walk have separate, non-overlapping
// footprints. The slope was estimated from the exposed plinth in #17.
export const cutting = { west:391.119,east:396.701,south:-179.683,north:-142.497 };
export function serviceGrade(y){
  const u=Math.max(0,Math.min(1,(y-cutting.south)/30.317));
  return 0.164-3.018*u;
}
export function walkGrade(y){
  if(y < -179.282||y> -140.168)return 0.171;
  return y< -178.957||y> -140.497?0.311:0.451;
}

// The six steps along Huron and the nine at the south entrance have
// distinct landings. Interpolate only along the west side of the tower.
export function huronDeck(y){
  return 1.187+0.447*Math.max(0,Math.min(1,(-y-138.019)/25.951));
}
