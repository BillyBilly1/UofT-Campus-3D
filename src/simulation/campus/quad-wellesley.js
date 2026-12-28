// Short frontage of 56 Wellesley West follows the street. Datum is
// the outer southwest corner of the precast frame. The back lane and
// stair use the same rotation so the handrails and collision tests agree.
export const wellesley56={x:1301.146,y:22.297,angle:.010837,width:28.782,depth:51.604,
  tread:.339,count:10,rise:.163,base:.18,start:-5.282,
  rails:[12.859,16.092,19.346,22.591,25.826,29.054]};
const q=wellesley56,c=Math.cos(q.angle),s=Math.sin(q.angle);
export function bayWorld(u,w){return [q.x+c*u-s*w,q.y+s*u+c*w];}
export function bayLocal(x,y){return [c*(x-q.x)+s*(y-q.y),c*(y-q.y)-s*(x-q.x)];}
export const flightTop=q.base+q.count*q.rise;

// The stairs meet a single terrace at the southeast corner. The north
// shops and the garage drive are at pavement level, below this terrace.
export const bayStairs={start:30.418,rails:[9.28,12.61,15.94,19.27,22.6]};
export const southEdge=q.start+q.tread*q.count,eastEdge=bayStairs.start-q.tread*q.count;
export const columns=[.816,9.913,18.922,27.961],rows=[.698,8.281,16.305,24.081,32.827,41.748,50.868];
export const lobbyPlane=2.573,shopPlane=24.745;
export const courtEnd=22.96;
export function bayApron(x,y,hit){
  const [u,w]=bayLocal(x,y);
  const drive=bayDrive.east-u,offset=w-bayDrive.south;
  if(drive>-.389&&drive<bayDrive.length+.282&&offset>-.162&&offset<bayDrive.width+.174)
    return garage(drive,offset,hit);
  // Bridge the gap to the Bay sidewalk. Some old samples in this
  // strip were patches of the substrate at -7 cm, between the two
  // independent survey grids. Leave street furniture collisions intact.
  if(u>bayStairs.start+.218&&u<32.774&&w>-5.521&&w<59.148)return hit?null:q.base;
  if(u>28.927&&u<32.774&&w>51.56&&w<59.148)return hit?null:q.base;
  if(w<=2.757&&u<.013)return null;
  if(w>2.757&&u<.562&&!rows.some(t=>Math.abs(t-w)<.705&&u>.116))return null;
  if(u<-.207||u>bayStairs.start+.218||w<q.start-.218||w>q.depth+.2)return null;
  const high=u<=(w<=9.03?29.29:eastEdge)&&w<=courtEnd;
  if(!hit){
    if(w<southEdge&&u>=q.rails[0]&&u<=29.29)
      return w<q.start?q.base:q.base+q.rise*Math.min(q.count,1+Math.floor((w-q.start)/q.tread));
    if(u>eastEdge&&w>=bayStairs.rails[0]&&w<=courtEnd)
      return u>bayStairs.start?q.base:q.base+q.rise*Math.min(q.count,1+Math.floor((bayStairs.start-u)/q.tread));
    return high&&w>=southEdge?flightTop:q.base;
  }
  if(w<q.start-.184)return false;
  if(w<southEdge+.792){
    if(u<q.rails[0]+.186||u>=29.245)return w>q.start-.173&&u<=29.542;
    if(q.rails.some(i=>Math.abs(i-u)<.196))return true;
  }
  if(w>courtEnd-.236&&w<courtEnd+.286&&u<bayStairs.start+.118)return true;
  if(u>eastEdge-.764&&w>=9.016&&w<=courtEnd&&bayStairs.rails.some(i=>Math.abs(i-w)<.19))return true;
  if(w<southEdge-.184)return false;
  if(w>8.854&&w<9.226&&u>eastEdge-.233&&u<29.391)return true;
  if(w>courtEnd&&rows.some(t=>Math.abs(t-w)<.708)&&Math.abs(columns[3]-u)<.719)return true;
  if(w<=9.339&&w>southEdge-.193&&u>29.001&&u<29.545)return true;
  if(w>=-.482&&w<lobbyPlane&&u<1.022)return true;
  if(w>lobbyPlane-.223&&u<=(w<22.96?shopPlane+.208:28.069))return true;
  if(u<12.673&&w<-.42)return true;

  if(u>27.432&&w>1.714&&w<7.626&&u<29.446)return true;
  if(w>.012&&w<22.8&&rows.some(t=>Math.abs(t-w)<.705)&&columns.some(t=>Math.abs(t-u)<.704))return true;
  return false;
}

// The mouth of the 56 Wellesley parking driveway is on Bay, just
// beside the last shop. Distances past the lintel are inferred.
export const bayDrive={east:28.878,south:51.705,width:7.416,length:22.117,gate:21.437,cover:17.041};
export function garageWorld(d,u){
  return bayWorld(bayDrive.east-d,bayDrive.south+u);
}
export function garageLevel(d){
  if(d<=0)return .18;
  if(d<=2.714)return .18-d*.062;
  if(d<18.971)return .011732-(d-2.714)*.164;
  return -2.654416-Math.min(d-18.971,1.611)*.064;
}
function garage(d,u,hit){
  const g=bayDrive;
  if(!hit)return garageLevel(d);
  if(d<-.215)return false;
  if(d<1.077&&d>.28&&u>g.width-1.736)return true;
  return d>g.gate-.235||u<.568||u>g.width-.569;
}
