// One city record (2025:140878; 2026:3665), four separate tenancies
// and two rear building lines. The rooftop step at the bakery has a
// narrow open slot all the way to the lane. 228 has an extra low shed.
export const mccaulOrigin=[665.141,-1439.507];
const c=1/Math.hypot(1,.01074),s=c*.01074;
export const mccaulAxis=[c,s];
export function shopPoint(u,t){
  return [mccaulOrigin[0]+c*u-s*t,mccaulOrigin[1]+s*u+c*t];
}
export function shopLocal(x,y){
  x-=mccaulOrigin[0];y-=mccaulOrigin[1];
  return [c*x+s*y,c*y-s*x];
}
export const mcEast=33.524, mcNorth=35.836;
export const bakeryCap=[[21.523,-1.083],[mcEast,-1.083],[mcEast,mcNorth],
  [22.404,mcNorth],[22.404,11.118],[21.523,11.118]];
export const lowBack=[[15.275,26.662],[17.862,26.662],[17.862,31.241],[15.275,31.241]];
export const leaseCap=[[15.274,-1.113],[21.523,-1.113],[21.523,11.118],
  [21.615,11.118],[21.615,26.679],[15.274,26.679]];
export const alphaCap=[[8.941,-1.086],[15.274,-1.086],[15.274,36.41],[8.941,36.41]];
export const warehouseCap=[[0,-1.042],[8.941,-1.042],[8.941,36.41],[0,36.41]];
const toXY=points=>points.map(pt=>shopPoint(...pt));
export const q224Caps=[bakeryCap,leaseCap,lowBack,alphaCap,warehouseCap].map(toXY);
const bakery=[[21.523,-1.083],[21.813,-1.083],[21.813,-.528],[23.932,-.528],
  [23.932,-1.083],[31.297,-1.083],[31.297,-.528],[33.145,-.528],
  [33.145,-1.083],[mcEast,-1.083],[mcEast,17.051],[33.445,17.051],[33.445,18.494],[mcEast,18.494],
  [mcEast,33.753],[32.127,33.753],[32.127,35.538],[mcEast,35.538],
  ...bakeryCap.slice(2)];
const vacant=[[15.274,-1.113],[17.126,-1.113],[17.126,.115],
  [19.481,.115],[19.481,-1.113],...leaseCap.slice(1)];
const alpha=[[8.941,-1.086],[9.414,-1.086],[10.213,-1.086],[10.213,.053],[11.183,.053],
  [11.183,-1.086],[14.019,-1.086],[14.019,-.81],[15.039,-.81],[15.039,-1.086],...alphaCap.slice(1)];
const wh=[[0,-1.042],[5.979,-1.042],[5.979,-.062],[7.221,-.062],[7.221,-.227],[8.407,-.227],[8.407,-1.042],...warehouseCap.slice(1)];
export const shopPads=[
  [5.964,-1.094,8.425,.257,.237],[9.404,-1.126,11.203,.265,.248],
  [14.005,-1.13,15.05,-.624,.247],[17.108,-1.143,19.494,.259,.359],
  [21.804,-1.122,23.944,-.281,.324],[31.283,-1.101,33.162,-.288,.221],
  [33.144,17.029,33.651,18.514,.24],[31.922,33.728,33.633,35.561,.202]];
const box=(a,b,d,e)=>[[a,b],[d,b],[d,e],[a,e]];
export const patio=[-2.201,-.993,-.002,13.917];
export const boards=[[5.563,-2.026,.643,.61],[8.655,-2.039,.735,.647],
  [13.609,-4.367,.629,.571]];
export const q224Solids=[bakery,vacant,lowBack,alpha,wh,
  [[11.172,-1.947],[11.312,-1.94],[11.21,-1.006],[11.086,-.956]],box(...patio),...boards.map(([u,t,w,d])=>box(u-w/2,t-d/2,u+w/2,t+d/2)),
  // Rain leader kicked out at the foot of the low 228 shed, and the
  // actual controls, handles and projecting sills at each adjoining shop.
  // Three thin sills and a discharge nozzle on the east face; board
  // corner, projecting rear controls, and low seats against the west edge.
  box(33.514,18.626,33.635,19.381),box(33.536,18.914,33.684,19.124),
  box(33.474,29.36,33.618,29.683),box(24.196,-1.169,31.356,-1.064),
  box(14.061,-.91,15.028,-.806),box(9.566,36.312,9.775,36.573),
  box(13.39,36.398,13.591,36.561),box(1.856,36.366,3.673,36.536),
  box(-.107,23.383,.054,24.546),box(-.107,26.493,.049,27.542),
  box(-.107,31.046,.055,32.669),
  box(18.271,26.664,18.42,26.986),box(18.93,26.652,21.077,26.756),
  box(20.93,-1.338,21.258,-1.099),box(15.017,-1.462,15.648,-1.036),
  box(14.192,-1.003,14.238,-.801),box(6.911,-.164,6.993,-.036),
  box(27.523,-1.249,28.686,-1.061),box(31.283,-1.112,31.437,-.479),
  box(33.511,18.64,33.686,18.834),box(22.558,35.811,22.741,35.937),
  box(33.046,35.369,33.21,35.578),box(10.297,36.38,12.446,36.548),
  box(4.496,36.345,4.702,36.581),box(-.314,30.421,.139,30.612)
].map(toXY);
for(const [x,y,r]of [[673.096,-1442.952,.274],[666.419,-1443.729,.256]]){
  q224Solids.push(Array.from({length:12},(_,j)=>[x+r*Math.cos(j*Math.PI/6),y+r*Math.sin(j*Math.PI/6)]));
}
export function q224Grade(x,y){
  if(x<664||x>699.1||y< -1441.45||y> -1402.1)return;
  const [u,t]=shopLocal(x,y);
  if(u>9.567&&u<10.987&&t> -1.993&&t< -1.153)return .226;
  if(u>6.098&&u<8.351&&t> -1.072&&t< -.34)return .245;
  for(const [a,b,d,e,h]of shopPads)if(u>a&&u<d&&t>b&&t<e)return h;
}
