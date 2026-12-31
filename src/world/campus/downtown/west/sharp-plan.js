// Point pairs from the intersections of Toronto Planning building 2692
// with Z=115.34 and Z=119.4. Extrapolate the centre of each inclined tube
// to the ground socket and underside. No collision hull spans Butterfield.
export const pencils=[
  [666.788,-1130.317,671.021,-1130.285],
  [667.058,-1156.204,671.240,-1153.584],
  [676.854,-1130.219,672.621,-1130.270],
  [677.074,-1156.112,672.841,-1153.570],
  [682.664,-1131.693,685.571,-1130.624],
  [683.165,-1157.026,686.635,-1153.516],
  [691.286,-1148.783,687.827,-1152.305],
  [693.310,-1080.301,687.669,-1083.842],
  [693.396,-1088.572,687.684,-1085.152],
  [693.559,-1103.101,687.918,-1106.643],
  [693.645,-1111.373,687.933,-1107.953],
  [691.364,-1128.513,688.463,-1129.596],
];
export const tableOrigin=[664.015,-1161.275],tableAxis=[.99993939,.011012];
export const tableW=31.403,tableD=84.619,tableZ=26.004,tableH=36.644;
export const collegeOrigin=[689.449,-1127.796],collegeAxis=[-.011012,.99993939];
export const collegeAt=(a,b)=>[
  collegeOrigin[0]+a*collegeAxis[0]-b*collegeAxis[1],
  collegeOrigin[1]+a*collegeAxis[1]+b*collegeAxis[0],
];
export const mainLimits=[
  [0,39.108],[0,0],[6.472,0],[6.472,.139],
  [22.315,.139],[22.315,1.165],[24.094,1.165],[24.094,1.885],
  [25.537,1.885],[25.537,2.571],[27.138,2.571],[27.138,3.217],
  [35.2,3.217],[35.2,2.274],[37.311,2.274],[37.311,1.212],
  [40.863,1.212],[40.863,.228],[62.705,.228],[62.705,-.242],
  [102.119,-.242],[102.119,36.581],[64.492,36.581],[64.492,39.101],
];
export const reidPlan=[
  [610.732,-1081.113],[625.046,-1080.95],[625.059,-1081.715],
  [636.032,-1081.595],[636.023,-1080.835],[649.93,-1080.687],
  [649.826,-1068.039],[610.593,-1068.457],
];
export const sharpSolids=[
  reidPlan,mainLimits.map(([a,b])=>collegeAt(a,b)),
  ...pencils.map(([x,y,a,b])=>Array.from({length:14},(_,j)=>{
    const h=2*Math.PI*j/14;
    return [x+(a-x)*.036+.517*Math.cos(h),y+(b-y)*.036+.517*Math.sin(h)];
  })),
];


export const accessZ=x=>.211+Math.min(1,Math.max(0,(x-5.762)/16.128))*.224;
const box=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]].map(([u,v])=>collegeAt(u,v));
// Projecting directory at the masonry return, above the ground-floor toe.
sharpSolids.push(box(40.988,-.112,41.437,.236),...[-3.352,-.879].map(y=>box(5.804,y-.045,24.518,y+.045)),
  ...[24.558,38.388].map(x=>box(x-.056,-2.864,x+.051,-.34)),
  ...[27.209,35.136].flatMap(x=>[box(x-.161,-.351,x+.162,-.096),box(x-.163,.316,x+.183,.627)]),
  ...[22.515,26.628,35.996,40.316].map(x=>box(x-.181,1.861,x+.182,2.22)));
export function collegeGrade(x,y){
  if(x<683||x>695||y< -1124||y> -1086)return;
  const t=x-collegeOrigin[0],s=y-collegeOrigin[1],u=t*collegeAxis[0]+s*collegeAxis[1],
    d=s*collegeAxis[0]-t*collegeAxis[1];
  if(u<5.762||u>38.591||d>3.41)return;
  if(u<=24.518&&d>= -3.461)return accessZ(u);
  if(d>= -1.606)return .435;
  if(d>= -2.294)return d>= -1.95?.412:.311;
}
