// McCaw & Lennox corner and the detached coach house. Parcel axes remain
// in the rotated Campus frame. Door and service clearances are measured
// along the actual, slightly skew east return.
export const fryMain=[[1553.73,-126.26],[1553.56,-117.34],[1542.69,-117.26],[1542.8,-126.26]];
export const breadWing=[fryMain[3],fryMain[2],[1534.61,-117.2],[1534.7,-126.35]];
export const breadKitchen=[breadWing[3],breadWing[2],[1530.01,-117.17],[1530.1,-120.51],
  [1528.65,-120.55],[1528.82,-126.47]];
export const coachHouse=[[1522.67,-126.57],[1522.39,-117.35],[1516.2,-117.51],[1516.16,-126.47]];
export const fryDepth=1.723,kreamBay=2.762,fryBay=6.081;
export const fryWidth=Math.hypot(.17,8.92);
export const fryPoint=(u,d)=>[1553.73+(-.17*u-8.92*d)/fryWidth,-126.26+(8.92*u-.17*d)/fryWidth];
export const frySteps=[fryPoint(kreamBay,0),fryPoint(fryBay,0),fryPoint(fryBay,fryDepth),fryPoint(kreamBay,fryDepth)];
export const fryRailing=[
  [[1535.108,-117.22],[1535.108,-115.978]],[[1535.108,-115.978],[1538.453,-115.991]],
  [[1539.411,-115.997],[1541.824,-116.015]],[[1542.961,-116.023],[1548.047,-116.06]],
  [[1548.047,-116.06],[1548.047,-117.301]],
];
const railPolygon=([[x,y],[u,t]])=>{
  const w=Math.hypot(u-x,t-y),a=(u-x)*.043/w,b=(t-y)*.043/w;
  return [[x+b,y-a],[u+b,t-a],[u-b,t+a],[x-b,y+a]];
};
export const menuRails=[[1554.038,-125.031],[1554.112,-124.226],[1553.783,-124.172],[1553.771,-125.061]];
export const breadCorner=[
  [fryMain[0],frySteps[0],frySteps[3],frySteps[2],frySteps[1],...fryMain.slice(1)],
  breadWing,breadKitchen,coachHouse,...fryRailing.map(railPolygon),menuRails,
];
export function fryLevel(x,y){
  if(x<1551.655||x>1553.71||y< -123.571||y> -120.15)return null;
  const a=x-1553.73,b=y+126.26;
  const u=(-.17*a+8.92*b)/fryWidth,d=(-8.92*a-.17*b)/fryWidth;
  return u>kreamBay&&u<fryBay&&d>0&&d<fryDepth?.338:null;
}
