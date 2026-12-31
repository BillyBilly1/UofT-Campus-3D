// FORM · The MP2693 ground return is narrower than the cantilevered
// upper stories. In particular, leave both the southeast retail approach
// and the western service drive open. Dimensions are in metres.
const length=Math.hypot(21.148,.086);
export const formOrigin=[673.969,-1289.023];
export const formAxis=[21.148/length,.086/length];
const [a,b]=formAxis,[x0,y0]=formOrigin;
export const formPoint=(u,t)=>[x0+a*u-b*t,y0+b*u+a*t];
export const localForm=(x,y)=>[(x-x0)*a+(y-y0)*b,(y-y0)*a-(x-x0)*b];
export const formGround=.211,formWidth=21.147;
export const formLayers=[
  // slab, southern face, north limit
  [3.22,8.111,58.407],[5.99,8.111,58.407],
  [8.93,6.035,58.407],[11.63,6.035,58.407],
  [14.33,3.959,58.407],[17.03,3.959,58.407],
  [19.73,1.864,58.407],[22.43,1.864,58.407],
  [25.37,1.864,58.407],[28.31,1.864,58.407],
  [31.25,1.864,58.407],[34.19,0,53.052],
  [37.43,0,40.571],[41.63,15.161,40.571],
];
// Ground polygon traced from F588–707, separating the two thin door jambs.
export const footForm=[
  [0,8.111],[21.147,8.111],[21.147,12.734],[18.734,12.734],
  [18.734,28.31],[20.833,28.31],[20.833,28.602],[20.548,28.602],
  [20.548,33.831],[20.817,33.831],[20.817,34.139],[19.453,34.139],
  [19.453,57.557],[0,57.557],[0,57.689],[-4.057,57.689],
  [-4.057,46.251],[-3.165,46.251],[-3.165,25.943],[4.129,25.943],
  [4.129,15.676],[1.441,15.676],[1.441,12.112],[0,12.112],
];
// The two end cheeks are lower roof gardens above the underground ramp.
const roofShape=[
  [0,0],[formWidth,0],[formWidth,58.407],[0,58.407],[0,57.689],
  [-4.057,57.689],[-4.057,46.251],[-3.165,46.251],[-3.165,25.943],[0,25.943],
];
// Curved ends of the seat beds meet the angled walk from Stephanie.
export const treeBeds10=[
  [[1.084,-.122],[1.788,-.871],[4.602,-.871],[5.387,.038],[5.387,2.978],[1.084,2.978]],
  [[8.154,.019],[8.843,-.937],[11.563,-.937],[12.329,.082],[12.329,3.983],[8.154,3.983]],
  [[15.271,.079],[15.829,-.868],[18.662,-.868],[19.264,-.129],[19.264,4.326],[15.271,4.326]],
];
export const eastBoxes=[
  [21.451,14.663,23.117,27.386],[21.495,34.963,22.901,57.787],
];
export const formTrees=[
  // Local centre, 2023 height estimate, top of soil
  [3.093,.143,4.46,.512],[10.217,.605,4.88,.538],[17.278,.852,4.65,.56],
  [22.308,16.32,5.91,.467],[22.249,26.237,5.89,.467],
  [22.341,36.907,5.43,.467],[22.286,46.631,5.54,.467],[22.378,56.032,5.58,.467],
];
// Identity sign, short walls, cabinet and four pedestrian light shafts.
export const formPlinth=[22.281,28.198,22.883,29.978];
export const formPots=[[21.476,28.884],[21.563,33.686]];
export const formLanterns=[[.063,3.447],[6.546,.074],[13.679,.637],[20.577,1.452]];
export const servicePins=[
  [-.264,5.237],[.823,5.296],[-2.7,24.992],[3.842,25.047],[1.158,15.276],
];
export const retailRail=[[.474,2.985,1.011,4.393],[5.654,.308,5.838,1.142],
  [12.89,.68,13.074,1.495],[19.678,.943,19.862,1.772]];
const galleryColumns=[[18.734,12.734,28.31,4],[19.453,34.139,57.557,6]].flatMap(([x,s,n,k])=>
  Array.from({length:k+1},(_,i)=>{
    const t=s+(n-s)*i/k,d=i&&i<k?.336:.125;
    return [x+.001,Math.max(s+.001,t-d),x+.153,Math.min(n-.001,t+d)];
  }));
const rectangle=([x,y,u,t])=>[[x,y],[u,y],[u,t],[x,t]];
const global=p=>p.map(v=>formPoint(...v));
export const roofForm=[global(roofShape)];
// Church lot vehicles are in the Campus frame, outside the tilted tower.
export const formCars=[
  [661.359,-1253.998,1.556,0xadafae],
  [661.401,-1259.925,-1.58,0xd9d8ce],
  [662.012,-1270.815,1.552,0x474b54],
];
export const formSolids=[
  footForm,...treeBeds10,...[...eastBoxes,...galleryColumns,formPlinth,...retailRail].map(rectangle),
  ...formPots.map(([x,y])=>rectangle([x-.329,y-.334,x+.329,y+.331])),
  ...formLanterns.map(([x,y])=>rectangle([x-.087,y-.087,x+.087,y+.087])),
  ...[2,6,11,15].map(i=>{
    const x=19.453*(1-i/16);
    return rectangle([x-.358,57.558,x+.368,57.72]);
  }),
  ...servicePins.map(([x,y])=>rectangle([x-.09,y-.09,x+.09,y+.09])),
].map(global);
formSolids.push(rectangle([663.365,-1273.416,663.653,-1250.916]));
for (const [x,y,t]of formCars){
  const c=Math.cos(t),s=Math.sin(t);
  formSolids.push(rectangle([-2.37,-1.04,2.37,1.04]).map(([a,b])=>[x+a*c-b*s,y+a*s+b*c]));
}
