// OID 140942, street edge 9. Widths follow the survey. The stair runs
// and fence gaps are estimated from the existing paths and porch limits.
const width=Math.hypot(.48,14.25);
export const huronStoops=[
  {x:width/12,no:'114',deck:.582,count:3,run:.281,landing:.923,half:.909},
  {x:width*9/12,no:'116',deck:.588,count:3,run:.283,landing:.604,half:.843},
  {x:width*11/12,no:'118',deck:.711,count:4,run:.263,landing:.794,half:.885},
];
export const gardenMesh=[[.072,.397],[1.985,9.927],[11.509,12.267],[13.877,14.186]];
export const fenceDepth=3.782;
export function huronApproach(add,gate){
  for(const [l,r] of gardenMesh)add(l-.022,r+.022,fenceDepth-.027,fenceDepth+.027);
  for(const {x,no,half,landing,count,run} of huronStoops){
    const end=landing+(count-1)*run;
    for(const sign of [-1,1]){
      const u=x+sign*(half-.054);
      add(u-.051,u+.051,.003,end+.009);
    }
    gate(x,.17,no,no+' Huron');
  }
}
export function stoopLevel(x,y){
  if(x<292||x>294.36||y< -692.75||y> -678.12)return;
  const u=((x-292.21)*.48+(y+692.60)*14.25)/width;
  const d=((x-292.21)*14.25-(y+692.60)*.48)/width;
  if(d<0)return;
  for(const s of huronStoops){
    if(Math.abs(u-s.x)>s.half)continue;
    const k=Math.max(0,Math.ceil((d-s.landing)/s.run));
    if(k<s.count)return s.deck-(s.deck-.147)*k/s.count;
  }
}
