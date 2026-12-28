// T137725. The lot steps back by one half-storey width at each party
// wall. All measurements use each house's own front tangent toward west.
export const westIrwin=[
  {no:23,line:[[1458.41,213.14],[1453.70,213.07]],back:[[1453.33,201.98],[1458.59,202.07]],
    bay:1.629,door:3.817,r:.624,base:.201,count:1,rise:.164,landing:.863,going:.318,bend:0,cap:11.219},
  {no:25,line:[[1453.66,215.52],[1448.51,215.43]],back:[[1448.04,201.89],[1453.33,201.98]],
    bay:1.631,door:4.107,r:.692,base:.201,count:10,rise:.163,landing:1.097,going:.314,bend:.613,cap:11.317},
  {no:27,line:[[1448.46,217.88],[1443.68,217.80]],back:[[1442.78,204.15],[1448.00,204.24]],
    bay:1.523,door:3.887,r:.664,base:.201,count:10,rise:.161,landing:1.057,going:.312,bend:.467,cap:11.317},
  {no:29,line:[[1443.64,220.11],[1437.26,220.00]],back:[[1437.31,205.26],[1442.76,205.28]],
    bay:1.961,door:4.799,r:.729,base:.201,count:10,rise:.164,landing:1.154,going:.314,bend:.504,cap:11.278},
];
export const westIrwinOutline=[[1437.26,220],[1443.64,220.11],[1443.68,217.8],[1448.46,217.88],
  [1448.51,215.43],[1453.66,215.52],[1453.70,213.07],[1458.41,213.14],[1458.59,202.07],
  [1453.33,201.98],[1448.04,201.89],[1448,204.24],[1442.78,204.15],[1442.76,205.28],[1437.31,205.26]];
export function westToe({landing,count,going}){return -landing-count*going;}
export function westStairAt(e,t){
  const a=Math.min(1,Math.max(0,t));
  return e.door+e.bend*(.246*Math.sin(2*Math.PI*a)-a*a);
}
// The raised beds occupy the gaps between the curved stair and the
// neighbouring lot. A low masonry edge frames the first doorway.
export const westGardens=[
  [23,4.375,-2.886,4.631,-.413],[25,4.706,-6.283,5.081,-4.486],
  [27,4.357,-6.117,4.735,-4.643],[29,5.472,-4.276,6.166,-.356],
];
