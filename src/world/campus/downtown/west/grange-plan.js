// Project 3D wall returns and walking surfaces into the same house axes.
// The path between the garden wings runs across the upper stone terrace,
// behind the four broad garden steps rather than through two end walls.
export const houseOrigin=[589.053,-1081.527];
export const houseAxis=[.99996291,.008613];
export const houseAt=(u,v)=>[
  houseOrigin[0]+houseAxis[0]*u-houseAxis[1]*v,
  houseOrigin[1]+houseAxis[1]*u+houseAxis[0]*v,
];
export const houseRect=(a,b,c,d)=>[houseAt(a,b),houseAt(c,b),houseAt(c,d),houseAt(a,d)];
export const columns=[[-2.918,-.443],[-1.021,-.432],[1.031,-.432],
  [2.952,-.443],[-1.021,-1.888],[1.031,-1.888]];
export const gardenEntranceZ=.735, porchZ=1.341;
export const outerStair=[.211,.342,.473,.604,gardenEntranceZ];
export const porchWidths=[4.302,4.122,3.949,3.781,3.618,3.462];
export const stairsFront=-3.838,innerDepth=.253;
export const stairBegin=-8.824,outerDepth=.402;
export const terraceHalf=9.342;
export const stairLine=(x,i)=>stairBegin+.01157*x*x+outerDepth*i;
export const handrails=[-8.614,-5.693,5.698,8.625];
// Three stations on each return follow the measured centreline of the
// older western path and the diagonal eastern approach from the lawn.
export const returns=[
  [[-terraceHalf,-4.961,gardenEntranceZ],[-12.265,-5.542,.523],[-16.042,-6.437,.231]],
  [[terraceHalf,-5.373,gardenEntranceZ],[12.527,-6.491,.487],[15.986,-7.528,.231]]
];
export const pathRadius=1.364;
export const frontage=[
  ...columns.map(([a,b])=>houseRect(a-.241,b-.241,a+.241,b+.241)),
  ...handrails.map(u=>houseRect(u-.057,stairLine(u,0)-.419,u+.057,stairLine(u,4)+.273)),
  ...[-1,1].map(s=>[[s*4.17,-3.979],[s*4.512,-3.919],[s*3.546,-.093],[s*3.246,-.145]].map(p=>houseAt(...p))),
  [[574.15,-1078.343],[576.653,-1078.343],[576.653,-1075.99],[574.15,-1075.99]],
  // The projecting memorial sill plus clearance at shoulder height.
  houseRect(10.043,4.201,10.572,8.989),
  houseRect(-9.374,-3.463,-9.085,-.097),
  houseRect(9.091,-3.821,9.381,-.098),
  ...returns.flatMap(path=>path.slice(1).flatMap(([x,y],j)=>{
    const [a,b]=path[j];
    return [-1,1].map(s=>{
      const d=s*pathRadius;
      return [houseAt(a,b+d-.064),houseAt(x,y+d-.064),houseAt(x,y+d+.063),houseAt(a,b+d+.063)];
    });
  })),
];
export function houseGrade(x,y){
  if(x<572.8||x>605.26||y> -1081.183||y< -1090.979)return;
  const ax=x-houseOrigin[0],ay=y-houseOrigin[1],
    u=ax*houseAxis[0]+ay*houseAxis[1],v=ay*houseAxis[0]-ax*houseAxis[1];
  const r=Math.abs(u);
  if(r>terraceHalf){
    const path=returns[u>0?1:0];
    for(let j=1;j<path.length;j++){
      const [a,b,z]=path[j-1],[c,d,h]=path[j];
      if(r<=Math.abs(c)){
        const f=(u-a)/(c-a);
        if(Math.abs(v-b-(d-b)*f)<=pathRadius+.019)return z+(h-z)*f;
        return;
      }
    }
    return;
  }
  if(r<=porchWidths[0]&&v>=stairsFront){
    const k=Math.min(porchWidths.length-1,Math.floor((v-stairsFront)/innerDepth));
    if(r<=porchWidths[k])return gardenEntranceZ+(porchZ-gardenEntranceZ)*(k+1)/porchWidths.length;
  }
  const d=v-stairLine(u,0);
  if(d>=0)return outerStair[Math.min(4,1+Math.floor(d/outerDepth))];
}
