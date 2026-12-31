
// 74 McCaul, one shop in a matching pair of gabled Victorian houses.
// City Planning ID 3662. The central bay and two end bays do not share
// the same wall plane. The raised entrance is set back 0.9 m.
export const shop=[
  [680.894,-1165.766],[680.886,-1165.126],[685.428,-1165.074],[685.441,-1166.194],
  [691.282,-1166.127],[691.332,-1170.492],[690.746,-1170.499],[690.795,-1174.78],
  [691.697,-1174.769],[691.752,-1179.55],[685.43,-1179.623],[685.445,-1180.871],
  [677.04,-1180.967],[677.031,-1180.167],[675.85,-1180.181],[675.817,-1177.231],
  [674.841,-1177.242],[674.773,-1171.38],[675.535,-1171.371],[675.472,-1165.829]
];
export const shopAxis=[-.011512,.9999337];
const origin=shop[9];
export const steps=[.371,.531,.691,.851,1.011,1.171];
const map=(x,y)=>[origin[0]+shopAxis[0]*x-shopAxis[1]*y,origin[1]+shopAxis[1]*x+shopAxis[0]*y];
export const shopSolids=[shop,...[4.838,6.899,9.006].map(x=>[[x-.036,-2.943],[x+.039,-2.943],[x+.037,.657],[x-.033,.698]].map(p=>map(...p)))];
export function shopGrade(x,y){
  if(x<690||x>695||y< -1175.041||y> -1170.288)return;
  const dx=x-origin[0],dy=y-origin[1];
  const t=dx*shopAxis[0]+dy*shopAxis[1],s=dy*shopAxis[0]-dx*shopAxis[1];
  if(t<4.75||t>9.111||s< -2.788||s>.961)return;
  return steps[Math.min(5,Math.floor((s+2.788)/.331))];
}
