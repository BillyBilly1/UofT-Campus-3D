// University Settlement, 23 Grange Rd. Campus coordinates, in metres.
// The two-storey wing establishes the orientation. The upper lid is
// approximately 0.36 m south of the MP37020 eave in the 2023 scan.
const length=Math.hypot(23.261,.268);
export const settlementOrigin=[601.45,-1223.999];
export const settlementAxis=[23.261/length,.268/length];
const [a,b]=settlementAxis,[x0,y0]=settlementOrigin;
export const at23=(u,t)=>[x0+a*u-b*t,y0+b*u+a*t];
export const local23=(x,y)=>[(x-x0)*a+(y-y0)*b,(y-y0)*a-(x-x0)*b];
export const global23=p=>p.map(q=>at23(...q));
export const poolFloor=.211,drainBottom=-.809;
export const stair23={a:48.771,b:50.207,t:24.513,n:6,d:.287,h:.17};
export const hatch23=[47.421,23.825,50.355,26.235];
export const poolWall=23.897,poolCorner=61.741,poolWest=32.395;
export const gymBack=-15.843,gymLeft=23.463,gymRight=61.719,gymFront=3.703;
export const wingWest=.234,wingNorth=18.706,wingSouth=-.369;
export const lobby=[22.728,18.705,32.237,23.314];
export const roofPlan=[
  [[.074,-.494],[23.463,-.494],[23.463,3.688],[32.458,3.688],[32.458,18.867],[.074,18.867]],
  [[22.673,18.631],[32.451,18.631],[32.451,23.417],[22.673,23.417]],
  [[21.678,-18.027],[33.889,-18.027],[33.889,-15.723],[23.539,-15.723],[23.539,-1.25],[21.678,-1.25]],
  [[23.361,-15.979],[61.885,-15.979],[61.885,3.79],[23.361,3.79]],
  [[32.156,3.575],[62.555,3.575],[62.555,25.256],[32.156,25.256]],
].map(global23);
export const settlementHull=[
  [wingWest,wingSouth],[gymLeft,wingSouth],[gymLeft,-1.256],[21.796,-1.256],
  [21.796,-17.948],[33.787,-17.948],[33.787,gymBack],
  [gymRight,gymBack],[gymRight,gymFront],[poolCorner,gymFront],[poolCorner,poolWall],
  [50.185,poolWall],[50.185,23.819],[47.583,23.819],[47.583,poolWall],
  [poolWest,poolWall],[poolWest,wingNorth],[lobby[2],wingNorth],[lobby[2],lobby[3]],
  [28.218,lobby[3]],[28.218,23.146],[25.284,23.146],[25.284,lobby[3]],
  [lobby[0],lobby[3]],[lobby[0],wingNorth],[wingWest,wingNorth],
];
export const services23=[
  [32.477,23.908,33.565,24.357],  // gas riser
  [35.833,23.944,37.489,24.895],  // meter and steel post cage
  [50.455,23.93,51.211,24.754],   // ventilator cabinet
  [47.44,23.898,48.742,24.571],   // return at the blue doors
  [48.679,24.579,48.795,25.966],[50.185,23.971,50.279,26.137],
  [59.243,24.159,61.708,25.393],
  [20.972,18.873,22.045,19.514],  // grit bin
  [40.806,23.916,41.049,24.216], // capped pipe projecting from the plinth
  [42.219,23.917,43.815,24.282], // separate utility enclosure and regulator
  [52.773,-18.412,58.266,-15.904],
  [58.277,-18.404,59.905,-16.159],
];
export const schoolFence=[
  [.291,18.837,.393,33.436],[.407,33.326,20.314,33.458],
  [20.216,19.751,20.342,33.31],[20.228,18.786,20.339,19.695],
  [21.864,24.112,22.561,24.221],[22.445,22.045,22.562,24.103],
  [29.142,23.692,29.24,28.717],[29.246,23.682,32.336,23.792],
  [32.351,23.924,32.445,28.797],
];
export const settlementSolids=[settlementHull,...[...services23,...schoolFence].map(
  ([x,y,r,t])=>[[x,y],[r,y],[r,t],[x,t]])].map(global23);
export function stairLevel(t){
  const {h,n,d,t:y}=stair23;
  return drainBottom+Math.min(n,Math.max(0,1+Math.floor((t-y)/d)))*h;
}
export function settlementGrade(x,y){
  if(x<648.513||x>651.819||y< -1199.951||y> -1197.102)return;
  const [u,t]=local23(x,y);
  if(t>=23.876&&t<26.235&&u>=stair23.a&&u<stair23.b)return stairLevel(t);
}
