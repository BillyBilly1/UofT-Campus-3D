// City of Toronto Lane Edge 43561, TCL 14041394/5 and 20006347.
// Campus metres. The western inlet is on the Huron sidewalk; the
// southern spur stops at the surveyed church annex. The other six
// cells follow the joined district's deck contour, including the
// narrow change of grade at the western gutter of Beverley.
// Triangulated once with ShapeUtils in the same order as those decks.
const plan=[
  [[
    [315.97,-911.18],[320.601,-912.291],[320.601,-906.966],[315.97,-906.84]
  ],[
    [2,3,0],[0,1,2]
  ]],
  [[
    [340.926,-917.25],[341.086,-931.295],[336.45,-931.3],[336.45,-931.24],
    [332.68,-931.24],[332.68,-932.51],[336.4,-932.51],[336.4,-932.744],
    [344.809,-932.744],[344.718,-917.25]
  ],[
    [8,9,0],[2,3,4],[4,5,6],[6,7,8],
    [8,0,1],[2,4,6],[6,8,1],[1,2,6]
  ]],
  [[
    [320.601,-906.966],[324,-906.978],[324,-912.336],[320.601,-912.291]
  ],[
    [1,0,3],[3,2,1]
  ]],
  [[
    [344.718,-917.25],[340.926,-917.25],[340.707,-912.555],[324,-912.336],
    [324,-906.978],[345.21,-907.059],[353.271,-906.978],[357.156,-907.098],
    [360,-907.107],[360,-912.201],[344.694,-912.585]
  ],[
    [1,0,10],[10,9,8],[7,6,5],[5,4,3],
    [2,1,10],[10,8,7],[7,5,3],[3,2,10],
    [10,7,3]
  ]],
  [[
    [360,-912.201],[360,-907.107],[396,-907.218],[396,-911.445],
    [388.803,-911.478]
  ],[
    [1,0,4],[4,3,2],[2,1,4]
  ]],
  [[
    [396,-911.445],[396,-907.218],[419.289,-907.29],[432,-907.287],
    [432,-911.475],[414.645,-911.358]
  ],[
    [1,0,5],[5,4,3],[2,1,5],[5,3,2]
  ]],
  [[
    [442.461,-913.185],[445.674,-911.748],[445.668,-911.709],[435.633,-911.499],
    [432,-911.475],[432,-907.287],[468,-907.278],[468,-915.321],
    [448.593,-914.958],[444.831,-916.638],[440.613,-920.841],[432,-920.94],
    [432,-916.821],[438.888,-916.74]
  ],[
    [1,0,13],[13,12,11],[11,10,9],[8,7,6],
    [6,5,4],[13,11,9],[6,4,3],[1,13,9],
    [6,3,2],[1,9,8],[8,6,2],[2,1,8]
  ]],
  [[
    [491.796,-907.062],[491.796,-907.278],[491.811,-911.436],[487.242,-911.508],
    [487.242,-911.562],[491.811,-911.679],[491.811,-915.801],[490.095,-915.735],
    [468,-915.321],[468,-907.278],[489.846,-907.272]
  ],[
    [1,0,10],[10,9,8],[7,6,5],[3,2,1],
    [1,10,8],[8,7,5],[3,1,8],[8,5,4],
    [4,3,8]
  ]]
];
export const beverleyLane=plan.flatMap(([points,triangles],index)=>
  triangles.map(indices=>{
    const ring=indices.map(i=>points[i]);
    const X=ring.map(p=>p[0]),Y=ring.map(p=>p[1]);
    const heights=X.map(x=>index===0&&x<316?.149:x>491?.011:.116);
    return {ring,heights,index,l:Math.min(...X),b:Math.min(...Y),r:Math.max(...X),t:Math.max(...Y)};
  }));
export function beverleyLaneZ(x,y) {
  if(x<315.97 || x>491.811 || y< -932.744 || y> -906.84)return;
  for(const q of beverleyLane){
    if(x<q.l||x>q.r||y<q.b||y>q.t)continue;
    const [[a,b],[u,v],[r,s]]=q.ring,[z,h,k]=q.heights;
    const det=(u-a)*(s-b)-(v-b)*(r-a);
    const i=((x-a)*(s-b)-(y-b)*(r-a))/det;
    const j=((u-a)*(y-b)-(v-b)*(x-a))/det;
    if(i>=-1e-8&&j>=-1e-8&&i+j<=1.00000001)return z+(h-z)*i+(k-z)*j;
  }
}
export const beverleyOpening=[-912.112,-911.436,-907.278,-906.58];
export function beverleyApron(y,d,w,z){
  const [b,a,h,t]=beverleyOpening;
  const weight=Math.max(0,Math.min(1,(y-b)/(a-b),(t-y)/(t-h)));
  return z+weight*(.008+.003*Math.max(0,Math.min(1,d/w))-z);
}
// Chinatown metres. Keep both the ramp into the roadway and the
// 81 Huron basement stair at the south end of the apron.
export const huronInlet=[48.464,49.83,50.44,54.17,55.943];
export function huronApron(x,y){
  const [b,a,,h,t]=huronInlet;
  const w=Math.max(0,Math.min(1,(y-b)/(a-b),(t-y)/(t-h)));
  const curb=.021+.098*Math.max(0,(50.44-y)/2.096)+.004;
  return .149+w*Math.max(0,1-(x-160.5)/1.92)*(curb-.149);
}

// The downtown assembly enables the surveyed ends. Keep the short
// independent strips on their original datums in isolated previews.
export const joinedBeverley = true;

// Campus metres. Match the exact shared sides of Road Edges 56236,
// 56254, 56248 and the eastern D'Arcy continuation. Entries give the
// last untouched station, seam, both kerbs and both outside walk edges.
const entries={
  'Beverley St':[
    [-908.832,-921.099,493.386,505.680,491.811,507.846],
    [-719.20,-704.001,491.427,503.628,489.300,505.416]
  ],
  'Baldwin St':[[532.36,548.529,-745.170,-737.646,-746.400,-736.059]],
  "D'Arcy St":[[578.238,589.209,-857.730,-850.383,-858.759,-848.739]]
};
// Lane Edge 43546 at Baldwin, 43531 and the #42 drive at D'Arcy.
const gates={
  'Baldwin St':[[-1,545.47,546.222,548.529,549.32]],
  "D'Arcy St":[[-1,552.62,553.365,559.035,559.81],[1,574.07,574.89,578.238,578.96]]
};
const smooth=t=>t*t*(3-2*t);
export function joinBeverley(road) {
  if(!joinedBeverley || !entries[road.name])return road;
  const points=road.points;
  road.returns=[];
  for (const [from,to,left,right,low,high] of entries[road.name]) {
    const start=from>to;
    const a=points[start?0:points.length-1],b=points[start?1:points.length-2];
    const walk=a[3], radius=a[2];
    const slope=(b[1]-a[1])/(b[0]-a[0]),toe=a[1]+(from-a[0])*slope-radius-walk;
    const rows=[];
    for (let i=0;i<=8;i++) {
      const f=i/8,k=smooth(f),t=from+(to-from)*f;
      const centre=a[1]+(t-a[0])*slope;
      const x=centre+k*((left+right)/2-centre),r=radius+k*((right-left)/2-radius);
      // D'Arcy and Baldwin narrow towards the north. Hold the surveyed
      // property line on the south instead of bending it into the lots.
      const w=road.north&&!start?walk+k*(left-low-walk):x-r-(toe+(low-toe)*f);
      const east=walk+k*(high-right-walk);
      rows.push([t,x,r,w,east,k]);
    }
    if(start)rows.reverse();
    const l=rows[0][0],h=rows.at(-1)[0];
    const patch=rows.map(row=>row.slice(0,4));
    if(start)points.splice(0,b[0]===from?2:1,...patch);
    else points.splice(b[0]===from?points.length-2:points.length-1,2,...patch);
    road.returns.push({l,h,rows});
  }
  road.start=points[0][0];road.end=points.at(-1)[0];
  road.driveways=gates[road.name];
  return road;
}
// Ordinary rows retain their symmetric footways. Only the four joins
// have distinct opposite widths. Interpolate the very same knots for
// the court cuts, draw mesh and player's feet.
function returnValue(road,t,k,otherwise) {
  if(!road.returns)return otherwise;
  for(const {l,h,rows} of road.returns){
    if(t<l||t>h)continue;
    const pos=(t-l)*8/(h-l),i=Math.min(7,Math.floor(pos));
    return rows[i][k]+(rows[i+1][k]-rows[i][k])*(pos-i);
  }
  return otherwise;
}
export const walkWidth=(road,t,side,w)=>side>0?returnValue(road,t,4,w):w;
export const endBlend=(road,t)=>returnValue(road,t,5,0);
export function joinedWalkZ(road,t,s,d,w,z) {
  const k=endBlend(road,t);
  if(k)z+=k*(.14465-(road.north?.145:.1469));
  for (const [side,l,b,c,r] of road.driveways??[]) {
    if(s!==side||t<l||t>r)continue;
    const weight=Math.min(1,(t-l)/(b-l),(r-t)/(r-c));
    return z+weight*(.007+.004*Math.max(0,Math.min(1,d/w))-z);
  }
  return z;
}
