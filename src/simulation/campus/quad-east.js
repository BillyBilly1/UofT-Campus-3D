// Storefront sections in the same surveyed frames as the visible colonnade.
// Only the public apron/arcade is traversable. Shop and lobby glass stays shut.
function arcade(a,b,squares,rounds,depth,z) {
  const w = Math.hypot(b[0]-a[0],b[1]-a[1]);
  return {a,b,squares,rounds,depth,z,w,c:(b[0]-a[0])/w,s:(b[1]-a[1])/w};
}
export const centuryArcades = [
  arcade([1421.46,19.03],[1457.32,19.5],[0.351,5.54,15.998,25.673,35.582],[10.769,20.836,30.627],2.647,0.218),
  arcade([1457.76,19.53],[1464.46,19.62],[],[1.86,4.84],3.039,0.227),
  arcade([1464.91,19.6],[1483.09,19.84],[0.294,9.311,17.876],[4.803,13.594],2.656,0.218),
];
export const centuryBoards = [[11.642,.28,'Yee'],[26.476,.134,'Platis'],[31.501,.363,'Salon']];
function century(x,y) {
  if(x<1421.37||x>1483.19||y<16.8||y>23.27) return null;
  for (const [i,f] of centuryArcades.entries()) {
    const dx=x-f.a[0],dy=y-f.a[1],u=dx*f.c+dy*f.s,d=dy*f.c-dx*f.s;
    if(u<-.045||u>f.w+.045||d< -1.918||d>3.371)continue;
    if(i===0&&centuryBoards.some(([x,y])=>Math.abs(u-x)<.591&&Math.abs(d-y)<.639))return -1;
    if(d>f.depth-.245)return -1;
    if(i===1) {
      if(d>2.32&&(u<0.81||u>f.w-0.81||Math.abs(u-f.w/2)<0.583))return -1;
    } else {
      if(d>-.28&&d<1.11&&f.squares.some(t=>Math.abs(t-u)<0.632))return -1;
      if(i===0&&d>0.52&&(u<0.96||Math.abs(u-5.54)<0.52))return -1;
      if(i===2&&d>0.08&&u>f.w-0.723)return -1;
    }
    const t=d-(i===1?-.488:.401);
    if(f.rounds.some(r=>(r-u)**2+t*t<0.553**2))return -1;
    return f.z;
  }
  return null;
}
// Five 0.16 m risers and the parallel ramp share their datum and rail
// coordinates with the geometry of 20 Grosvenor. The sliding doors stay shut.
export const ymcaApron={
  x:1478.076,y:-189.395,plaza:.246,top:1.046,left:-7.43,right:4.814,rail:6.748,
  stepStart:-5.349,going:.339,rampToe:-13.245,
};
function centralYMCA(x,y){
  const {x:cx,y:cy,plaza,top,left,right,rail,stepStart,going,rampToe}=ymcaApron;
  const u=x-cx,t=y-cy;
  if(u<left-.55||u>rail+.53||t<rampToe-.06||t>.389)return null;
  const edge=stepStart+5*going;
  if(t>=-.233)return -1;
  if(t>stepStart-.29&&(u<left+.248||u>rail-.23))return -1;
  if(t>=rampToe-.091&&t<edge+.128&&u>right-.197&&u<rail+.203){
    if(u<right+.244||u>rail-.294)return -1;
    return plaza+(top-plaza)*Math.min(1,Math.max(0,(t-rampToe)/(edge-rampToe)));
  }
  if(t>stepStart-.771&&t<edge+.978&&[left+.122,-2.378,right-.107].some(a=>Math.abs(a-u)<.241))return -1;
  if(t>=edge)return top;
  if(t<stepStart)return plaza;
  return plaza+(top-plaza)*(Math.floor((t-stepStart)/going)+1)/5;
}
function easternLevel(x,y){
  if (x>1412.72&&x<1421.8&&y> -38.05&&y< -16.9) return driveLevel(x,y);
  if (x>1436.72&&x<1441.96&&y> -124.7&&y< -111.44) return houseLevel(x,y);
  if(y>=16.8&&y<=23.27)return century(x,y);
  if(y>=-202.78&&y<-188.89)return centralYMCA(x,y);
  if(x>1496.829&&x<1502.317&&y>-117.691&&y<-115.672){
    const u=1509.732-x,d=-117.341-y-.008284*u;
    if(d> -1.041)return -1;
    if(d> -1.456)return .214;
  }
  return null;
}
export const eastSurface = (x,y) => {
  const z=easternLevel(x,y);
  return z!==null&&z>=0?z:null;
};
export const eastLevel = eastSurface;
export function eastPassage(x,y) {
  const z=easternLevel(x,y);
  return z===null?null:z<0;
}
// Ground survey axes are shared with the two small park structures.
export const parkDrive=[[1413.19,-33.45],[1420.07,-33.37]];
export const leafHouse=[[1437.28,-121.44],[1441.14,-121.56]];
function localBasis([[x,y],[r,t]]){
  const w=Math.hypot(r-x,t-y),c=(r-x)/w,s=(t-y)/w;
  return (u,v)=>[(u-x)*c+(v-y)*s,(v-y)*c-(u-x)*s];
}
const onDrive=localBasis(parkDrive),onHouse=localBasis(leafHouse);
function driveLevel(x,y){
  const [u,v]=onDrive(x,y);
  if(v<0&&v> -4.41&&u>2.062&&u<5.656) return .323;
  if(u>-.249&&u<7.141&&v>-.277&&v<16.419) return -1;
  if(v<-.118&&((u-.891)**2+(v+.711)**2<.918**2||(u-.271)**2+(v+1.669)**2<.701**2||
    (u-6.579)**2+(v+1.331)**2<.596**2||(u-7.021)**2+(v+2.276)**2<.73**2||
    (u-7.482)**2+(v+2.939)**2<.951**2))return -1;
  return null;
}
function houseLevel(x,y){
  const [u,v]=onHouse(x,y);
  if(u>-.391&&u<4.217&&v>-.494&&v<5.951)return -1;
  if(Math.abs(u-1.928)<.426&&Math.abs(v+2.613)<.388)return -1;
  if(u>.583&&u<3.318&&v>5.929&&v<9.94)return .313;
  return null;
}
