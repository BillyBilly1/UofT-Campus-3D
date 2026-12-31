// 421 Dundas West. Campus survey Z converted from the 95.68 m local
// datum. 2023 points descend east from x 207.9 to a recessed doorway.
// The higher landing belongs to the adjoining step-free approach.
export const pit=[207.861,-20.981,213.043,-17.526];
export const bottom=-1.675,landing=.915;
export const outerStair=[216.816,217.994,-14.547,-20.86,5,.305,.145,.154];
export const slope=x=>.145+Math.max(0,Math.min(1,(x-209.284)/7.532))*.77;
export function lumbLevel(x,y){
  if(x<205.744||x>218.064||y< -21.12||y> -14.524)return;
  if(x>=pit[0]&&x<=pit[2]&&y>=pit[1]&&y<=pit[3])
    return .145-Math.min(12,1+Math.floor((x-pit[0])/.318))*(.145-bottom)/12;
  if(x>=216.816&&x<=217.994&&y<=-14.547)
    return .145+Math.min(5,1+Math.floor((-14.547-y)/.305))*.154;
  if(x>=209.284&&x<=216.816&&y<=-16.143&&y>=-17.36)return slope(x);
  if(x>=213.043&&y<=-17.36)return landing;
}
// Cut inside the thickness of the retaining walls. The exposed face of
// the east return must not coincide with any of the three older aprons.
// The small second rectangle also clears the lower glazed vestibule.
export const voids=[
  [pit[0]-.047,pit[1]-.048,pit[2]+.076,pit[3]+.061],
  [211.463,-24.182,213.189,pit[1]-.048]
];
export function aroundPit(draw){
  return voids.reduce(split,draw);
}
function split(draw,[L,B,R,T]){
  return function(x,y,u,v){
    const l=Math.min(x,u),b=Math.min(y,v),r=Math.max(x,u),t=Math.max(y,v);
    if(l>=R||b>=T||r<=L||t<=B)return draw(l,b,r,t);
    const i=Math.max(l,L),j=Math.min(r,R);
    if(l<i)draw(l,b,i,t);
    if(j<r)draw(j,b,r,t);
    if(b<B)draw(i,b,j,B);
    if(t>T)draw(i,T,j,t);
  };
}
