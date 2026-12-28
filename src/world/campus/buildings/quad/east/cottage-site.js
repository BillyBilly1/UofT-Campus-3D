// West elevation north to south. T137708 ends at Cottage Lane.
export const cottageFront=[[1491.31,307.75],[1492.44,252.75]];
export const cottageBack=[[1501.81,252.95],[1501.78,254.49],[1506.75,254.47],[1506.59,262.37],
 [1508.01,262.4],[1507.94,265.9],[1506.64,265.88],[1506.57,269.4],[1509.16,269.45],[1509.18,273.81],
 [1501.62,273.68],[1501.56,276.69],[1506.61,276.79],[1506.67,280.15],[1508.48,280.15],[1508.6,282.79],
 [1506.56,283.1],[1506.45,284.57],[1501.2,284.46],[1501.14,287.29],[1506.27,287.4],[1506.11,295.37],
 [1501.25,295.27],[1501.19,298.24],[1506.31,298.35],[1506.15,306.12],[1501.19,306.02],[1501.15,307.95]];
export const names=['OAK','ELM','IVY','ASH','MAPLE','ROSE','HAZEL','SPRUCE','BIRCH','BEECH'];
export const cottageStep={path:.201,step:.159,going:.291,toe:-2.458,post: .762};
const edges=[0,10.962,21.956,33.021,43.939,55.0116];
export const cottages=names.map((name,i)=>{
  const pair=i>>1,odd=i%2,from=edges[pair],to=edges[pair+1],c=(from+to)/2;
  const l=odd?c:from,r=odd?to:c,x=odd?c+.981:c-.981;
  const bay=odd?r-1.817:l+1.817;
  return {name,i,l,r,odd,x,bay,no:63-i*2,planted:i===6||i===7,iron:i<4,wood:i<2,top:.201+.159*4};
});
