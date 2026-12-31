// Robert Brown, 1891. u runs south along the six Beverley entrances,
// t runs east towards Cayley Lane. The Stephanie pair faces across u.
// The front walk, porch and stair boundaries are separate. Only the
// portions of the roof above grade are used in the roof comparison.
import {within} from './block-plan.js';

const k=Math.hypot(.0091,1);
export const brownAxis=[.0091/k,-1/k];
export const brownOrigin=[512.388,-1303.664];
const [a,b]=brownAxis,[x0,y0]=brownOrigin;
export const fromBrown=(u,t)=>[x0+a*u-b*t,y0+b*u+a*t];
export const toBrown=(x,y)=>[a*(x-x0)+b*(y-y0),a*(y-y0)-b*(x-x0)];
export const pairInBrown=(x,t)=>[1.102+t,31.221-x];
export const pairPoint=(x,t)=>fromBrown(...pairInBrown(x,t));
export const pairAxis=[b,-a];
export const brownLot=[[512.68,-1302.097],[512.687,-1303.285],[510.899,-1303.302],[511.13,-1334.958],[543.927,-1334.655],[543.816,-1301.864]];
export const brownSites=[
  [518.589,-1302.477,16.03],[525.981,-1302.789,17.51],
  [536.622,-1325.369,18.21],[533.774,-1309.056,15.43],
];
// Left reveal, centreline, right reveal, depth. The two wide central
// dormers each span a pair of units, divided at the ridge centre.
export const oriels=[
  [.873,2.701,4.492,.233],
  [7.237,10.926,14.588,.079],
  [17.351,21.046,24.723,.106],
  [27.511,29.288,31.065,.216],
];
export const frontY=.872;
export const reveal=(i)=>[oriels[i][2],oriels[i+1][0]];
export const roofCourt=[[10.022,12.095],[20.184,22.091]];
export const rearT=[16.641,16.818,16.649];
export const endU=31.065;
export const gableU=.631;
export const eWest=[
  [gableU,frontY],...oriels.flatMap(([l,m,r,d],j)=>[[l,frontY],[l,d],[r,d],[r,frontY]]),
  [endU,rearT[2]],[22.091,rearT[2]],[22.091,10.239],[20.184,10.239],
  [20.184,rearT[1]],[12.095,rearT[1]],[12.095,10.021],[10.022,10.021],[10.022,rearT[0]],[gableU,rearT[0]],
];
export const brownRows=[
  // Addresses, landing limits in u, tread span, step count, landing
  // surface, and front return of the retaining wall.
  ['39','37',2.911,8.116,2.032,8,1.609,-1.317],
  ['35','33',13.682,18.297,2.198,8,1.653,-1.359],
  ['31','29',24.112,29.088,1.927,7,1.412,-1.295],
];
export const stoopBase=.215;
// The final flight meets the southeast drop to Cayley Lane.
export const lastFlightBase=.187;
const rect=(u,t,r,s)=>[[u,t],[r,t],[r,s],[u,s]];
const west=eWest.filter(([u,t],i,p)=>!i||Math.hypot(u-p[i-1][0],t-p[i-1][1])>.002);
const north=[
  [0,.987],[.339,.987],[.339,0],[3.483,0],[3.483,.908],[5.578,.908],[5.578,.019],
  [8.696,.019],[8.696,1.99],[8.956,1.99],[8.956,17.422],[4.722,17.422],[4.722,19.865],[1.755,19.865],[1.755,17.422],[0,17.422],
];
export const pairWalls=north;
export const pairLean=[1.755,4.722,17.422,19.865];
export const pairReturns=[[1.4,2.792,.361,.687],[1.395,2.8,.604,.521]];
export const pairStoop=[3.342,5.742,-1.894,.247,1.664,9];
export const eNorth=north.map(v=>pairPoint(...v));
export const eRow=west.map(v=>fromBrown(...v));
export const rowCaps=[eRow],pairCaps=[eNorth];
const solids=[...brownRows.flatMap(([h,g,l,u,s,n,z,t])=>[
  // Leave the rising route open between the railing and the facade.
  rect(l-s,t-.036,u+s,t+.062),
  rect(l-s,-.063,l+.016,.067),rect(u-.019,-.061,u+s,.068),
]),rect(4.106,-1.229,4.245,-1.083),rect(7.394,-1.226,7.537,-1.091)];
const pairBlocks=[rect(3.226,-1.901,3.391,-.002),rect(5.701,-1.906,5.865,.016)];
export const backPorch=[1.075,16.608,3.776,17.679],backStep=[2.552,17.677,3.746,18.985,1.454,7];
export const twoSheds=[
  [10.022,12.095,10.021,12.292,14.974,18.31,7.308,14.638,5.393,5.087,4.372,3.348],
  [20.184,22.091,10.239,11.982,14.282,18.428,17.572,24.679,5.259,4.972,4.42,3.159],
];
export const rearPins=twoSheds.flatMap(([l,r,start,t,u,n,a,b])=>
  [[a+.114,n-.137],[(l+r)*.5,n-.128],[b-.119,n-.141]]);
export const meterBoxes=[[.647,13.384,.97,14.396],[30.623,15.512,31.19,16.239]];
export const rearRails=[
  [.978,16.661,1.117,17.756],[1.119,17.587,2.614,17.751],
  [2.476,17.756,2.593,18.974],[3.708,16.647,3.829,18.989],
];
export const rowFence=[
  [[-.914,1.174],[-.914,5.653]],
  [[-.914,6.787],[-.914,12.928]],
  [[-.914,14.216],[-.914,16.374]],
  [[-.914,16.374],[.493,16.374]],
  [[-.915,1.174],[.372,1.174]],
];
export const pairFence=[
  [[-.118,-2.249],[3.232,-2.249]],
  [[5.881,-2.249],[8.791,-2.249]],
  [[-.118,-2.249],[-.118,.923]],
  [[8.791,-2.249],[8.791,.056]],
];
// Both gate leaves fold back parallel to the fixed steel fence.
export const gate45=[[3.232,-2.328,1.936],[5.881,-2.328,7.176]];
export const pairBins=[
  [2.791,-.631,.51,.603,1.057,0],[2.89,-1.329,.566,.602,1.014,1],
  [6.217,-.681,.534,.61,1.16,2],[6.318,-1.418,.552,.584,1.109,1],
  [6.831,-1.153,.394,.448,.97,2],
];
export const rowBins=[
  [10.833,-.231,.431,.537,1.051,2],
  [21.313,-.244,.404,.517,1.068,1],
  [21.343,-.821,.452,.507,1.023,2],
];
const zone=([[x,t],[u,v]])=>x===u
  ? rect(x-.022,Math.min(t,v)+.023,x+.022,Math.max(t,v)-.023)
  : rect(Math.min(x,u)-.021,t-.021,Math.max(x,u)+.021,t+.021);
const bin=([x,t,w,d])=>rect(x-w*.481,t-d*.49,x+w*.481,t+d*.49);
// Projections with head or shoulder contact. Each entrance has two
// narrow boxes in the returns. Centre the solids on the same jambs.
const postal=oriels.slice(0,3).flatMap((_,i)=>{
  const [l,r]=reveal(i);
  return [l+.08,r-.071].map((x,k)=>rect(x-.047,.498,x+(!i&&!k?.131:.069),.859));
});
const frontHardware=[
  ...postal,rect(15.913,.594,16.023,.867),rect(27.283,.593,27.39,.863),
  // Trim each stone sill to the adjacent stair wall. The inner
  // section is already carried by the continuous retaining edge.
  ...[[1.805,3.51,.233],[10.151,10.346,.079],[13.701,13.795,.079],
    [18.075,18.275,.106],[21.548,22.182,.106],[28.437,30.242,.216]]
  .map(([l,r,d])=>rect(l,d-.104,r,d-.003)),
  ...[[4.121,.233],[7.784,.079],[14.212,.079],[17.691,.106],[24.382,.106],[28.046,.216]]
  .map(([x,d])=>rect(x-.14,d-.09,x+.14,d-.003)),
];
const rearHardware=[
  ...[[.769,5.793,rearT[0]],[12.18,20.062,rearT[1]],[22.213,30.951,rearT[2]]]
  .flatMap(([l,r,t])=>[l+.093,r-.094].map(x=>rect(x-.068,t+.003,x+.069,t+.139))),
  ...[[6.72,0],[14.818,1],[16.984,1],[25.447,2],[29.748,2]]
  .map(([x,i])=>rect(x-.498,rearT[i]+.005,x+.503,rearT[i]+.104)),
  ...roofCourt.flatMap(([l,r],i)=>{
    const d=rearT[i+1],u=rearT[i];
    return [rect(l+.003,u-1.963,l+.104,u-1.075),
      rect(r-.104,d-1.981,r-.003,d-1.081)];
  })
];
const pairHardware=[
  ...gate45.map(([x,t,u])=>rect(Math.min(x,u)-.021,t-.029,Math.max(x,u)+.021,t+.031)),
  ...[[1.904,0],[7.128,.019]].map(([x,t])=>rect(x-.794,t-.106,x+.803,t-.006)),
  ...[1.043,15.941].map(t=>rect(-.13,t-.078,-.002,t+.082)),
  rect(-.199,9.554,-.003,9.993),rect(-.109,4.111,-.005,4.227),
  rect(-.105,1.141,-.006,3.346),rect(8.788,.194,8.893,.895),
  rect(8.607,17.427,8.755,17.558),
  rect(.213,17.426,.711,17.568),
  rect(1.624,19.844,1.751,19.978),rect(4.726,19.857,4.853,19.978),
  rect(8.961,4.803,9.044,6.888),
];
export const rowSolids=[
  eRow,...[...solids,...frontHardware,...rearHardware,
     rect(.458,.941,.629,1.232),
     rect(3.73,.162,3.979,.221),
     rect(20.397,10.241,21.927,10.377),rect(10.186,10.023,11.907,10.157),
     rect(-.172,2.674,-.08,2.764),...rowFence.map(zone),...rowBins.map(bin)].map(s=>s.map(p=>fromBrown(...p))),
  ...rearRails.map(b=>rect(...b).map(p=>fromBrown(...p))),
  ...rearPins.map(([x,t])=>rect(x-.051,t-.051,x+.051,t+.051).map(p=>fromBrown(...p))),
  ...brownSites.slice(0,2).map(([x,y])=>rect(x-.223,y-.223,x+.223,y+.223))
];
export const pairSolids=[
  eNorth,...[rect(8.961,2.203,9.237,3.361)].map(s=>s.map(p=>pairPoint(...p))),
  ...[...pairHardware,...pairBlocks,...pairFence.map(zone),...pairBins.map(bin)].map(s=>s.map(p=>pairPoint(...p))),
  ...brownSites.slice(2).map(([x,y])=>rect(x-.169,y-.17,x+.169,y+.17)),
];
export const brownSolids=[...rowSolids,...pairSolids];
const cap=x=>Math.max(0,Math.min(x,1));
export function brownGround(u,t){
  // The flight data places the court slightly above the two footways.
  // Let the shared street levels control the four actual boundary joins.
  const north=cap((u+1.49)/4.941),south=cap((31.216-u)/5.347);
  const core=cap((t-6.352)/10.247)*cap((31.19-t)/9.341);
  const eastSlide=cap((t-29.117)/1.948),southSlide=cap((u-29.209)/1.914);
  const drop=Math.max(eastSlide,southSlide)*cap((t+1.466)/1.83)*cap((u+1.419)/1.864);
  let h=.215-.076*drop+.439*core*north*south;
  // Level both edges of the landing across the steps, then blend into
  // the measured slope. This keeps the bottom riser out of the paving.
  const apron=(l,r,a,b,width)=>cap(1-Math.max(l-u,u-r,0)/width)*cap(1-Math.max(a-t,t-b,0)/width);
  h+=(.591-h)*apron(2.512,3.808,18.661,19.182,1.162);
  h+=(.354-h)*apron(21.316,21.892,27.837,29.307,1.287);
  return h;
}
export function brownGrade(x,y){
  if(x<510.87||x>543.94||y< -1334.97||y> -1301.85||!within(brownLot,x,y))return;
  const [u,t]=toBrown(x,y);
  for(const [, ,l,r,s,n,h,edge]of brownRows){
    if(u<l-s||u>r+s||t<edge||t>frontY+.029)continue;
    const d=Math.max(l-u,0,u-r);
    if(d>0&&t>.037)continue;
    const start=u>29.088?lastFlightBase:stoopBase;
    return start+Math.max(1,n-Math.floor(n*d/s+1e-6))*(h-start)/n;
  }
  const [x1,x2,t1,t2,deck,n]=pairStoop;
  const a=31.221-t,b=u-1.102;
  if(a>=x1&&a<=x2&&b>=t1&&b<=.95){
    const j=b>=t2?n:1+Math.floor(n*(b-t1)/(t2-t1));
    return stoopBase+j*(deck-stoopBase)/n;
  }
  const local=pairLean[1]-a;
  for(let [l,r,reach,h]of pairReturns){
    if(local>=l&&local<=r&&b>=pairLean[3]&&b<=pairLean[3]+reach)return h;
  }
  const [l,s,r,northEdge]=backPorch;
  if(u>=l&&u<=r&&t>=s&&t<=northEdge+.002)return backStep[4];
  const [left,low,right,high,height,num]=backStep;
  if(u>=left&&u<=right&&t>=low&&t<=high){
    const leftZ=brownGround(left,high);
    return leftZ+(height-leftZ)*(1+Math.floor(num*(high-t)/(high-low)))/num;
  }
  return brownGround(u,t);
}

