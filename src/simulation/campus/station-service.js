// University Station's loading bays and the north shipping court are
// separate entrances off Spadina. The intervening planted strip and tree
// remain open to soil. Source: 2025 Toronto ortho, College survey ring 0.
// Dimensions behind the fence are inferred from the existing thresholds.
export const shippingCourt=[
  [164.23,-331.73],[168.41,-333.31],[190.97,-333.05],[201.08,-330.56],
  [206.11,-328.06],[211.44,-327.73],[211.44,-312.18],[192.17,-312.18],
  [192.17,-323.92],[186.01,-325.33],[170.66,-325.39],[166.72,-327.55],
];
export const loadingBays=[
  // west, east, back, length of dropped kerb, level, finish
  [169.716,173.251,-345.17,1.52,.143,'concrete'],
  [178.416,181.777,-345.23,1.52,.143,'concrete'],
  [185.943,199.027,-360.081,1.72,.143,'dock'],
  [199.225,208.65,-351.11,2.55,.133,'parking']
];
export const loadingLip=x=>-341.7198-(x-162.1072)*1.2868/(208.6882-162.1072);
const northEdge=x=>-337.6532-(x-161.9247)*1.295/(208.8003-161.9247);
function inCourt(x,y) {
  let hit=false;
  for(let i=0,j=shippingCourt.length-1;i<shippingCourt.length;j=i++){
    const [a,b]=shippingCourt[j],[u,v]=shippingCourt[i];
    if((b>y)!==(v>y)&&x<a+(u-a)*(y-b)/(v-b))hit=!hit;
  }
  return hit;
}
export function serviceHeight(x,y) {
  if(y>=-312.18&&y<=-295.74&&x>=192.17&&x<=212.77)
    return x>=199.63&&x<=204.79&&y>=-303.29?.153:.126;
  if(y>=-333.31&&y<=-312.18&&inCourt(x,y))return .129;
  if(y> -337.64||x<162.1072||x>208.6882)return;
  const d=loadingLip(x)-y;
  if(d<=0&&y<=northEdge(x))return .021;
  if(d>0)for(const [l,r,back,run,z] of loadingBays)
    if(x>=l&&x<=r&&y>=back)return .021+(z-.021)*Math.min(1,d/run);
}
