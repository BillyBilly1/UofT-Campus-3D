// OSM n6528504840. Distances taken from the 2025 city ortho and
// compared with the paving courses in the sculptor's photographs.
export const basin=[556.823,-1101.159], bearing=.8276;
const turn=Math.PI/4;
export const cups=Array.from({length:7},(_,i)=>{
  const t=bearing+turn*(i+1);
  return [basin[0]+1.139*Math.cos(t),basin[1]+1.139*Math.sin(t),t];
});
const start=[basin[0]+2.197*Math.cos(bearing),basin[1]+2.197*Math.sin(bearing)];
function arc(a,b,c,d,n){
  return Array.from({length:n+1},(_,i)=>{
    const t=i/n,s=1-t;
    return [0,1].map(j=>s*s*s*a[j]+3*s*s*t*b[j]+3*s*t*t*c[j]+t*t*t*d[j]);
  });
}
export const rill=arc(start,[565.794,-1091.054],[575.707,-1089.104],[584.109,-1089.221],24);
export const poolRim=[
  ...arc([612.837,-1108.694],[609.27,-1110.159],[609.998,-1118.664],[614.322,-1122.188],12),
  ...arc([614.322,-1122.188],[618.295,-1125.404],[622.892,-1126.095],[624.049,-1133.844],13).slice(1),
];
function circle(x,y,r,n){
  return Array.from({length:n},(_,i)=>[x+r*Math.cos(2*Math.PI*i/n),y+r*Math.sin(2*Math.PI*i/n)]);
}
export function ribbon(p,offset){
  const pts=p.map(([x,y],i)=>{
    const [a,b]=p[Math.max(0,i-1)],[u,t]=p[Math.min(p.length-1,i+1)];
    const s=offset/Math.hypot(u-a,t-b);
    return [x-(t-b)*s,y+(u-a)*s];
  });
  return pts;
}
function outline(points,a,b){
  return [...ribbon(points,a),...ribbon(points,b).reverse()];
}
export const waterside=[
  circle(...basin,.718,20), ...cups.map(([x,y])=>circle(x,y,.176,9)),
  outline(rill,-.423,.423),
  outline([basin,start],-.157,.157),
  outline(poolRim,-.419,.39),
];

