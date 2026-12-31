// [south, north, door plane, rear, height]. Use one set of lot boundaries
// for the porch, the stair treads and the player's clearance.
export const westHouses={
  568:[-106.813, -99.197, 122.88, 110.4, 10.77],
  570:[-98.654, -91.536, 125.12, 107.47, 9.4],
  572:[-89.381, -83.529, 121.92, 102.84, 9.71],
  574:[-83.529, -77.621, 121.92, 102.89, 9.71],
  580:[-60.907, -54.551, 123.118, 103.82, 9.36],
  582:[-54.54, -48.39, 124.01, 100.77, 9.34],
  584:[-48.39, -42.2, 124.01, 100.77, 9.34],
  586:[-42.2, -35.29, 123.79, 101.62, 8.67],
  588:[-35.28, -28.98, 123.72, 105.24, 9.48],
  590:[-28.97, -22.06, 123.56, 102.25, 10.33],
  596:[20.64, 25.09, 125.52, 102.59, 9.79],
  598:[25.09, 29.52, 124.96, 106.03, 9.79],
  600:[29.52, 33.96, 125.52, 106.68, 9.79],
  602:[35.48, 42.43, 124.39, 105.46, 10.54],
  604:[43.03, 49.8, 123.78, 102.2, 10.01],
  606:[50.54, 56.897, 123.52, 101.77, 7.49],
  608:[60.637, 67.672, 122.51, 93.08, 8.76],
};
export function doorCentre(number,width){
  const leaf=(width-width*.586-.18)*.5;
  return (number/2)%2 ? leaf : width-leaf;
}
export const stoops=Object.entries(westHouses).map(([number,[south,north,x]])=>({
  number:+number,x,y:south+doorCentre(+number,north-south),
}));
// Closed door face at +.118. Keep a full body radius between the
// player's centre and both door leaf and side handrails. A corner
// of the broad-phase bay box otherwise spans the entire staircase.
export const instituteStair={mid:101.164,half:2.113,level:.939,n:5,rise:.1584,run:.326};
// Surveyed faces of 137893 and 357468 run in opposite directions.
// Use the same local X as the joinery. Coordinates are the municipal
// wall ends, not raster cells rounded towards the centre of a door.
function stair(x,y,u,v,offset,kind) {
  const w=Math.hypot(u-x,v-y),a=(u-x)/w,b=(v-y)/w;
  return {x:x+a*offset,y:y+b*offset,a,b,kind};
}

export const porchFrames=[
  stair(78.08,-136.76,80.93,-133.56,Math.hypot(2.85,3.20)*.5,'552'),
  stair(81.25,-130.63,84.17,-128.27,Math.hypot(2.92,2.36)*.5,'554'),
  stair(109.61,725.95,109.59,732.64,Math.hypot(.02,6.69)-1.332,'8C'),
  stair(108.9,732.64,108.88,739.48,1.449,'8D'),
];
function stairGrade(f,x,y) {
  const u=x-f.x,v=y-f.y,d=u*f.b-v*f.a,side=Math.abs(u*f.a+v*f.b);
  const north=f.kind[0]==='8';
  // Pickets at 2.344 m, with a shallow planting bed behind the gate.
  if(north&&d>1.499&&d<2.611){
    const along=u*f.a+v*f.b,w=f.kind==='8C'?6.69:6.84;
    const p=along+(f.kind==='8C'?w-1.332:1.449);
    if(p>-.18&&p<w+.18&&side>.687)return -1;
  }
  const limit=north?1.041:1.702,margin=north?.839:.79;
  if(d<-.11||d>limit+.26||side>margin+.24)return;
  if(side>margin-.255&&d<limit+.234)return -1;
  if(d<(north?.258:.277))return -1;
  if(d>limit)return .145;
  return north ? .283+.133*Math.min(2,Math.floor((limit-d)/.295))
    : d<.517?.934:.281+.16*Math.min(4,Math.floor((limit-d)/.242));
}
export function stoop(x,y){
  // 486 service door, between two solid returns. The 1/6-m raster had
  // inherited a display plinth from the 620 mm wall around the corner.
  if(x>=125.82 && x<=127.31 && y>=-321.1 && y<=-319.46){
    const t=y+321.009, d=x-125.961-t*.006;
    const gap=Math.min(t-0.032,1.504-t);
    if(gap<0&&x<126.91)return -1;
    if(gap<.24&&d<(t<.5?.77:.63)+Math.sqrt(.24**2-gap**2))return -1;
    if(d<.24+.147&&Math.min(t,1.549-t)<.344)return -1;
    const pull=Math.max(0,Math.abs(t-1.244)-.027);
    if(d<.207 || (pull<.24&&d<.045+Math.sqrt(.24**2-pull**2)))return -1;
    return .166;
  }
  if((x>=78&&x<88&&y>=-140&&y<=-125)||(x>=108&&x<=113&&y>=725&&y<=740)){
    for(const f of porchFrames){
      const z=stairGrade(f,x,y);
      if(z!==undefined)return z;
    }
  }
  if(x>=118.48&&x<=120.46&&y>91.714&&y<103.55){
    const {mid,half,level,n,rise,run}=instituteStair;
    const d=x-118.55,u=Math.abs(y-mid);
    if(u<=half+.227&&d<n*run+.214&&Math.min(u,Math.abs(u-half))<.247)return -1;
    if(y<mid-half&&d<1.823)return -1;
    if(u<half){
      if(d<.247)return -1;
      return d>=n*run?.147:level-Math.floor(d/run)*rise;
    }
  }
  if(x<121.8||x>127.2||y< -107||y>68)return;
  for(const house of stoops){
    const along=Math.abs(y-house.y),d=x-house.x;
    if(along>=.82||d<-.05||d>1.53)continue;
    if(along>.411)return -1;
    if(d<.359)return -1;
    if(d>1.068)return .146;
    return .793-Math.floor(d/.267)*.16;
  }
}
