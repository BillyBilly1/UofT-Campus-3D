// Distances along the original City 3D walls, not door setback depths.
// Project Toronto One Address Structure Entrance points onto the frontage.
// 71/73 are Land points, use the paired building and the 71 photograph
// (Kensington HCD volume 2 p.124) for that short, recessed return.
// Recesses, adjoining window widths and the unnumbered corner leaf are
// interpretations. Render, route anchor and label use the same stations.
export const marketAxis = {
  // HCD 166–167. Central twin stairs, separate doors and shared verandas.
  '140153/7': {street:'Oxford St',bounds:[0,3.231,4.735,6.307],numbers:{1:'19',2:'21'}},
  '140153/11': {street:'Oxford St',bounds:[0,3.188,4.922,6.673],numbers:{1:'23',2:'25'}},
  '140515/1': {
    street:'Baldwin St', bounds:[0,2.471,4.501,6.581,8.611,10.992,13.022],
    numbers:{1:'146',3:'144',5:'138'}
  },
  '140110/1': {
    street:'Kensington Ave',bounds:[0,2.528,5.016,7.044,10.179,13.551,15.577],
    numbers:{0:'',2:'77',5:'75'}
  },
  '140110/3': {
    street:'Kensington Ave',bounds:[0,3.259,4.963,6.538],
    numbers:{1:'73',2:'71'}
  },
  // The linked addresses are also listed together in HCD vol. 2 p.198.
  '140653/0': {
    street:'Kensington Ave',
    bounds:[0,1.711,3.563,5.75,7.602,10.118,11.97,14.248,15.918,17.758,19.618,23.075,26.4,29.84],
    numbers:{1:'69',3:'67',5:'65',7:'63',8:'61',9:'61 1/2',13:''}
  }
};
export function bayEnds(axis, width, j, count) {
  return axis ? [axis.bounds[j],axis.bounds[j+1]??width] : [width/count*j,width/count*j+width/count];
}

export function frontageMask(key){
  const {bounds,numbers}=marketAxis[key];
  return bounds.map((_,i)=>i in numbers?'d':'g').join('');
}
