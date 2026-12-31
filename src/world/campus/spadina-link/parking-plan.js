// 20 St Andrew / 161 Baldwin, Green P carpark 68. Only the low storey
// is walkable. Keep the decks out of the ground-level obstacle set.
export const columns=[];
for(const x of [40.22,47.991,56.21,63.641,72.083,79.91])
  for(let y=-725.013;y>(x>66?-752:-782.7);y-=7.234)
    columns.push([x,y]);

export const cores=[
  [36.65,-739.37,43.52,-733.429],
  [59.11,-781.462,65.961,-776.721]
];
export const ramp=[49.317,-760.754,56.567,-739.881];
export const parkingOpening=(i,j)=>(i===1&&j===1)||(i===9&&j===2);
export const parkingCount=w=>Math.max(1,Math.round(w/6.115));

// All obstacles in ramp-local space use +Y into the garage. Keep the
// centre of the passage free. Cars in this scene never enter the garage.
export function parkingObstacles(points){
  const rings=[];
  const box=(a,b,c,d)=>rings.push([[a,b],[c,b],[c,d],[a,d]]);
  for(const [x,y] of columns)box(x-.241,y-.229,x+.238,y+.246);
  for(const core of cores)box(...core);
  box(ramp[0]-.187,ramp[1],ramp[2]+.187,ramp[3]+.018);
  points.forEach(([x,y],i)=>{
    const [u,v]=points[(i+1)%points.length],w=Math.hypot(u-x,v-y);
    const X=(u-x)/w,Y=(v-y)/w;
    const at=(a,d)=>[x+a*X-d*Y,y+a*Y+d*X];
    const fill=(l,r,p,q)=>rings.push([at(l,p),at(r,p),at(r,q),at(l,q)]);
    if(w<2.737){ fill(0,w,0,.067);return }
    const count=parkingCount(w);
    for(let j=0;j<count;j++){
      const a=w*j/count,b=w*(j+1)/count;
      fill(a-.236,a+.234,-.049,.419);
      if(!parkingOpening(i,j)){fill(a,b,.019,.191);continue}
      for(const p of [a+.544,b-.544])fill(p-.072,p+.072,-.373,-.229);
      if(i===9){
        fill(a+.312,a+.674,1.123,1.644);
        fill(b-.186,b+.191,-.19,.519);
      }
    }
  });
  return rings;
}
