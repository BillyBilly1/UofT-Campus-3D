// Toronto Lane Edge polygons. Campus metres, up to 3 cm simplification of the
// city survey. The 2025 ortho supports pale concrete, weathered concrete
// or older tar. Heights stay with the existing level yard in each block.
import { ShapeUtils, Vector2 } from 'three';

// The district assembly replaces this literal with the survey import.
// A standalone archive has no dependency on unassembled city assets.
import {decks as cityDecks} from '../campus/downtown/streets/decks.js';
const laneEdges = [
  [43577,0xa39b8f,[[
      [220.2677,-1251.5107],[220.1336,-1268.8577],[220.0047,-1285.5325],[219.9614,-1291.1346],
      [222.1512,-1296.5382],[215.8968,-1296.4942],[217.7639,-1291.1074],[217.7138,-1285.3328],
      [217.5689,-1268.6338],[217.4632,-1256.4476],[210.7855,-1256.493],[210.7999,-1256.182],
      [210.8766,-1254.5718],[210.8804,-1254.5681],[217.0496,-1254.41],[217.1304,-1249.076],
      [232.6784,-1248.8678],[294.1969,-1248.0475],[299.3257,-1247.9794],[303.6932,-1247.9213],
      [305.3373,-1247.8993],[305.363,-1250.796],[303.7221,-1250.8098],[293.9486,-1250.8917],
      [233.477,-1251.3996]
    ]]],
  [43560,0xb7b0a6,[[
      [215.879,-782.553],[215.775,-793.8],[249.909,-794.249],[268.534,-794.343],
      [294.476,-794.981],[301.168,-794.811],[301.197,-799.604],[294.101,-799.514],
      [253.054,-799.963],[241.855,-799.644],[229.137,-799.594],[218.709,-799.452],
      [216.178,-802.192],[215.549,-842.307],[216.22,-849.552],[210.823,-849.571],
      [210.343,-819.724],[210.34,-805.69],[210.524,-761.354],[210.165,-743.723],
      [216.225,-743.749]
    ]]],
  [43565,0xc1bcb3,[[
      [214.631,-1140.649],[214.624,-1146.318],[304.402,-1145.663],[304.431,-1148.465],
      [214.62,-1149.121],[214.55,-1200.593],[211.748,-1200.615],[211.884,-1099.111],
      [214.686,-1098.791]
    ]]],
  [43599,0xafa598,[[
      [95.704,-567.602],[95.424,-613.032],[95.521,-625.871],[92.096,-625.84],
      [92.217,-612.896],[92.551,-594.387],[91.802,-581.134],[91.683,-580.713],
      [91.473,-580.331],[91.182,-580.005],[90.824,-579.755],[90.419,-579.592],
      [89.987,-579.525],[83.162,-579.522],[60.457,-579.594],[31.208,-579.316],
      [6.603,-579.289],[-18.753,-579.459],[-42.503,-579.781],[-68.44,-580.226],
      [-68.466,-577.192],[-63.585,-577.013],[-37.133,-576.844],[-12.749,-576.582],
      [13.958,-576.489],[40.458,-576.489],[85.821,-576.178],[86.666,-576.066],
      [87.628,-575.845],[88.564,-575.528],[89.463,-575.118],[90.316,-574.619],
      [91.115,-574.037],[91.851,-573.378],[92.516,-572.647],[92.762,-549.381],
      [92.762,-531.222],[95.85,-531.227]
    ]]],
  [32031,0xb4aa99,[[
      [96.901,-523.904],[90.682,-523.894],[90.621,-494.482],[90.544,-480.708],
      [67.142,-480.276],[67.14,-477.594],[96.54,-477.455],[96.411,-486.962]
    ]]],
  [31769,0x7c7770,[[
      [198.242,-597.451],[195.016,-597.45],[195.056,-590.977],[194.867,-579.24],
      [194.799,-560.062],[194.89,-559.514],[195.078,-558.99],[195.355,-558.508],
      [195.715,-558.083],[196.811,-557.095],[197.384,-556.408],[197.876,-555.661],
      [198.282,-554.864],[198.596,-554.027],[198.886,-552.742],[199.117,-537.583],
      [199.198,-522.153],[199.935,-502.249],[208.355,-502.539],[226.455,-502.812],
      [226.551,-511.085],[221.872,-510.466],[203.539,-510.71],[203.192,-526.428],
      [203.097,-556.225],[202.989,-556.68],[202.787,-557.103],[202.499,-557.472],
      [199.497,-558.843],[197.717,-564.75],[197.765,-583.442]
    ]]],
  [43575,0xaba299,[[
      [314.6449,-1253.3706],[312.9023,-1253.3581],[312.8683,-1250.556],[314.6154,-1250.5685],
      [324.3363,-1250.6384],[342.8748,-1250.7717],[344.3936,-1250.6585],[345.902,-1250.4455],
      [347.3926,-1250.1343],[348.86,-1249.7257],[350.2972,-1249.222],[350.582,-1249.1095],
      [352.0919,-1248.4961],[353.6374,-1247.9747],[355.2117,-1247.5479],[356.8096,-1247.2168],
      [358.4247,-1246.9823],[360.0511,-1246.846],[361.6823,-1246.8083],[363.3131,-1246.8689],
      [363.5028,-1246.8824],[364.9342,-1247.0266],[366.3725,-1247.0713],[367.8102,-1247.0161],
      [369.2408,-1246.8613],[370.6577,-1246.6074],[372.053,-1246.2562],[373.4209,-1245.8085],
      [374.7544,-1245.2674],[376.047,-1244.635],[377.2929,-1243.9143],[378.1553,-1243.3444],
      [379.1912,-1242.6058],[380.2815,-1241.9506],[381.4196,-1241.3829],[382.599,-1240.9058],
      [383.8121,-1240.5229],[385.0514,-1240.236],[386.3092,-1240.0471],[387.5777,-1239.9569],
      [388.8492,-1239.9668],[389.7683,-1240.0362],[394.3864,-1240.1251],[394.7098,-1240.1227],
      [395.0174,-1240.0226],[395.28,-1239.8338],[395.4735,-1239.5738],[395.5792,-1239.268],
      [395.5875,-1238.9443],[395.5757,-1238.8717],[395.6714,-1218.3723],[395.7155,-1208.9227],
      [395.7228,-1207.3691],[398.5243,-1207.3518],[398.5172,-1208.8977],[398.4727,-1218.4473],
      [398.3995,-1234.1138],[398.3776,-1238.6492],[398.3941,-1238.7507],[398.368,-1239.773],
      [397.9788,-1240.8991],[397.2667,-1241.8547],[396.3001,-1242.551],[395.1645,-1242.9217],
      [394.3691,-1242.9271],[389.6357,-1242.8363],[388.7328,-1242.768],[387.6659,-1242.7597],
      [386.6167,-1242.8339],[385.576,-1242.9905],[384.5509,-1243.228],[383.5476,-1243.5448],
      [382.5718,-1243.9391],[381.6301,-1244.4093],[380.728,-1244.9509],[379.7416,-1245.6546],
      [378.7681,-1246.2981],[377.3658,-1247.1091],[375.8983,-1247.8269],[374.3842,-1248.4412],
      [372.8315,-1248.9493],[371.2472,-1249.3482],[369.6393,-1249.6364],[368.0151,-1249.8124],
      [366.383,-1249.8748],[364.7501,-1249.8242],[363.2629,-1249.6743],[363.1612,-1249.6672],
      [361.6628,-1249.6116],[360.2005,-1249.6454],[358.7428,-1249.7674],[357.2953,-1249.9773],
      [355.8635,-1250.2743],[354.4524,-1250.6568],[353.068,-1251.1239],[351.6241,-1251.7103],
      [351.2761,-1251.8481],[349.6998,-1252.4004],[348.0555,-1252.858],[346.3845,-1253.2072],
      [344.6941,-1253.4455],[342.969,-1253.5746],[324.0919,-1253.4386]
    ]]],
  [31822,0x706f6e,[[
      [311.8616,-1161.0933],[311.8409,-1158.4581],[313.5332,-1158.454],[322.9657,-1158.4316],
      [342.2856,-1158.3861],[342.5504,-1161.0882],[327.826,-1161.1097],[322.7244,-1161.1963],
      [318.6151,-1161.2661],[313.576,-1161.1372]
    ]]],
  [43563,0xaaa197,[[
      [443.423,-1027.039],[443.709,-1042.272],[443.848,-1058.764],[445.074,-1087.927],
      [439.502,-1087.951],[439.277,-1061.744],[439.011,-1048.493],[438.772,-1032.978],
      [438.663,-1032.735],[438.473,-1032.547],[438.228,-1032.442],[423.273,-1032.829],
      [389.5,-1032.638],[357.171,-1032.043],[357.216,-1043.94],[356.996,-1044.357],
      [356.693,-1044.719],[356.322,-1045.01],[355.808,-1045.247],[330.416,-1045.494],
      [311.045,-1045.431],[311.031,-1042.727],[318.119,-1042.768],[352.369,-1042.373],
      [352.792,-1042.267],[353.18,-1042.067],[353.513,-1041.785],[353.773,-1041.435],
      [353.948,-1041.035],[354.026,-1040.605],[353.922,-1029.04],[353.597,-1013.835],
      [353.645,-997.573],[353.309,-978.617],[352.893,-974.125],[358.443,-974.131],
      [357.713,-979.505],[357.248,-1024.63],[357.185,-1025.099],[357.221,-1025.571],
      [357.355,-1026.025],[357.581,-1026.441],[357.889,-1026.801],[358.266,-1027.088],
      [358.673,-1027.282],[389.371,-1027.04],[418.275,-1027.075],[438.522,-1026.944],
      [438.579,-1019.646],[439.192,-1001.833],[438.822,-974.423],[443.642,-974.4]
    ]]],
];
const bins = new Map(), size = 16;
function bounds(poly) {
  const x = poly.map(p=>p[0]), y = poly.map(p=>p[1]);
  return {l:Math.min(...x),r:Math.max(...x),b:Math.min(...y),t:Math.max(...y)};
}
function visit(q, fn) {
  for(let i=Math.floor(q.l/size); i<=Math.floor(q.r/size); ++i)
    for(let j=Math.floor(q.b/size); j<=Math.floor(q.t/size); ++j) fn(i*65536+j);
}
function index(paths,tone,kind) {
  const box=bounds(paths[0]);
  const road=kind==='lane'||kind==='asphalt'||kind==='drive';
  const traffic=road||kind==='parking';
  // City of Toronto 2025 aerial, north side of Baldwin at the school.
  // The nose-in bays and the raised entrance loop are private hard
  // standing. Neither is a TCL segment or a City Lane Edge.
  const school=kind==='lane' && box.l>417.85 && box.r<453.88 &&
    box.b> -734.13 && box.t< -718.88;
  const through=road&&!school;
  if(box.l>=591 || box.r<=-224 || box.t<=-1650 || box.b>=-439)return;
  const rings=paths.map(r=>r.map(([x,y])=>new Vector2(x,y)));
  const tris=ShapeUtils.triangulateShape(rings[0],rings.slice(1));
  const verts=rings.flat().map(p=>[p.x,p.y]);
  for(const tri of tris) {
    const ring=tri.map(i=>verts[i]);
    const [a,b,c]=ring, area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    if (Math.abs(area)<1e-9)continue;
    if (area<0)ring.reverse();
    const q={...bounds(ring),ring,tone,traffic,through};
    visit(q,id=>{
      if(!bins.has(id))bins.set(id,[]);
      bins.get(id).push(q);
    });
  }
}
let prepared=false;
function build() {
  // The new district owns its footprint first. A town-only preview
  // keeps every old floor and uses only the surveyed lane partition.
  for(const [kind,paths] of cityDecks)
    index(paths,0,kind);
  for(const [,tone,paths]of laneEdges)index(paths,tone);
  prepared=true;
}

// The source cells and each cut are convex. A rejected half-plane must
// leave the cell unchanged, even at a grazing intersection. Return the
// inside once so material changes do not stack a second surface.
function split(poly,cut,keep,inside) {
  const edges=cut.map(([x,y],i)=>{
    const [u,v]=cut[(i+1)%cut.length];
    return p=>(u-x)*(p[1]-y)-(v-y)*(p[0]-x);
  });
  if(edges.some(e=>poly.every(p=>e(p)<=1e-9))) {keep.push(poly);return;}
  for(const edge of edges) {
    const pos=[],neg=[];
    for(let i=0;i<poly.length;i++) {
      const p=poly[i],q=poly[(i+1)%poly.length],u=edge(p),v=edge(q);
      if(u<=1e-9)neg.push(p);
      if(u>=-1e-9)pos.push(p);
      if((u< -1e-9 && v>1e-9)||(u>1e-9 && v< -1e-9)) {
        const f=u/(u-v),r=[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
        pos.push(r);neg.push(r);
      }
    }
    if(neg.length>2)keep.push(neg);
    if(pos.length<3)return;
    poly=pos;
  }
  if(inside)inside(poly);
}
export function courtPanels(source,joined,dx=0,dy=0,trafficOnly=false) {
  if(!prepared)build();
  const poly=source.map(([x,y])=>[x+dx,y+dy]), box=bounds(poly);
  const cuts=new Set();
  visit(box,id=>{
    for(const cut of bins.get(id)??[]) {
      // An existing forecourt and its parked vehicles retain their
      // material. Only public roads and driveways supersede that deck.
      if(trafficOnly==='through' && !cut.through)continue;
      if(!cut.tone&&(!joined || (trafficOnly&&!cut.traffic)))continue;
      if(cut.l>=box.r||cut.r<=box.l||cut.b>=box.t||cut.t<=box.b)continue;
      cuts.add(cut);
    }
  });
  if(!cuts.size)return [[source,0]];
  const panels=[];
  const store=(p,tone)=>panels.push([p.map(([x,y])=>[x-dx,y-dy]),tone]);
  let fragments=[poly];
  // A cell search visits spatial buckets in arbitrary order. Remove
  // transferred land in full before partitioning the surviving lane.
  for(const cut of [...cuts].sort((a,b)=>a.tone-b.tone)){
    const next=[];
    for(const part of fragments) {
      if(part.every(p=>p[0]<=cut.l)||part.every(p=>p[0]>=cut.r)||
         part.every(p=>p[1]<=cut.b)||part.every(p=>p[1]>=cut.t)) {next.push(part);continue;}
      split(part,cut.ring,next,cut.tone?p=>store(p,cut.tone):null);
    }
    fragments=next;
    if(!fragments.length)break;
  }
  for(const part of fragments)store(part,0);
  return panels;
}

// A clipped fragment must survive both the district buffer and the
// translated Float32 positions written by tools/join-city.js.
export function packedTop(a,b,c,dx=0,dy=0) {
  const f=Math.fround;
  // The packet builder also rejects edges shorter than one micrometre.
  // A short paint edge in Chinatown can round to 15 µm in Campus.
  // Test both frames before the districts emit different triangles.
  const edge=(x,y)=>x*x+y*y>=1e-12;
  const valid=(x,y,u,t,r,s)=>(u-x)*(s-y)-(t-y)*(r-x)>1e-8 &&
    edge(u-x,t-y) && edge(r-x,s-y) && edge(r-u,s-t);
  const local=[a,b,c].flatMap(p=>[f(p.x),f(p.y)]);
  if(!valid(...local))return false;
  if(!dx&&!dy)return true;
  return valid(...local.map((p,i)=>f(p+(i%2 ? dy : dx))));
}

export { split as splitSurface };
