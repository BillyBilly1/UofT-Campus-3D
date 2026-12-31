// Lower coffee entrance beside the raised vintage shop at 44 Kensington.
// City OID 140285 edge 2. The two levels are documented, but depth, run
// and the exact landing width are estimates. u is north, d is into the lot.
import {marketLots} from '../world/campus/spadina-link/market-perimeter.js';
const [,ring]=marketLots[140285];
const [x0,y0]=ring[2], [x1,y1]=ring[3], w=Math.hypot(x1-x0,y1-y0);
const vx=(x1-x0)/w,vy=(y1-y0)/w;
const l=w*.214+.5305+.287,r=w-.194,nose=-2.172,run=.284,rise=.174,count=7,depth=.691;
const low=.137-count*rise;
export const coffee={l,r,nose,run,rise,count,depth,low,back:depth+2.903};
export const wellPoint=(u,d)=>[x0+vx*u-vy*d,y0+vy*u+vx*d];
// The entire glass-fronted café is below grade. The street and backing
// layers must stop behind its back wall, even though the playable
// landing stops at the locked door. The height field also describes
// the sealed floor behind that door. Collision still blocks entry.
export const wellRing=[
  wellPoint(l,nose),wellPoint(r,nose),wellPoint(r,coffee.back),wellPoint(l,coffee.back)
];
// Match the packed riser edges, including the rounding of *each* end of
// an oblique tread. A point exactly on the analytical grid can otherwise
// be assigned to the neighbouring stair, one full rise away.
function risers(stair, point) {
  const edges=Array.from({length:stair.count},(_,j)=>{
    const d=stair.nose+j*stair.run;
    const [x,y]=point(stair.l,d).map(Math.fround);
    const [r,t]=point(stair.r,d).map(Math.fround);
    return [x,y,r-x,t-y];
  });
  return (x,y)=>{
    for(let j=edges.length-1;j>=0;j--){
      const [a,b,u,v]=edges[j];
      if(u*(y-b)>=v*(x-a))return .137-(j+1)*stair.rise;
    }
  };
}
const coffeeSteps=risers(coffee,wellPoint);
export function coffeeHeight(x,y){
  const a=x-x0,b=y-y0,u=vx*a+vy*b,d=vx*b-vy*a;
  if(u<l||u>r||d<nose-.001||d>coffee.back)return;
  return coffeeSteps(x,y);
}

// City plate 110 shows one continuous flight split by the title line,
// and a separate basement opening to the right of the blue house.
// The depth and count below grade are estimates, kept outside the bay.
const [,pair]=marketLots[140260];
const [px,py]=pair[8],[ex,ey]=pair[9],len=Math.hypot(ex-px,ey-py);
const ux=(ex-px)/len,uy=(ey-py)/len;
export const cellar={l:6.538,r:7.868,nose:-2.891,depth:-.505,run:.223,
  count:7,rise:.174,low:.137-7*.174};
export const cellarPoint=(u,d)=>[px+ux*u-uy*d,py+uy*u+ux*d];
export const cellarRing=[[cellar.l,cellar.nose],[cellar.r,cellar.nose],
  [cellar.r,cellar.depth+.015],[cellar.l,cellar.depth+.015]].map(p=>cellarPoint(...p));
const cellarSteps=risers(cellar,cellarPoint);
export function cellarHeight(x,y){
  const hx=x-px,hy=y-py,u=ux*hx+uy*hy,d=ux*hy-uy*hx;
  if(u<cellar.l||u>cellar.r||d<cellar.nose-.001||d>cellar.depth+.015)return;
  return cellarSteps(x,y);
}
// The title line crosses the recessed threshold near u=4.20 m.
// Widths are estimated from the photograph. Both flights and both
// guard rings share one station at the seam, with no central rail.
export const pairSplit=.462;
// The outer rails end at their landing posts in front of both splayed
// bay windows. A rail extending to depth zero would pierce the glass.
export const pairEnd=-.644;
export const paired=no=>no==='20'?[2.374,len*pairSplit]:[len*pairSplit,6.042];

// HCD plate 115. The narrow opening below the end porch at No. 36
// is visible. The eight risers and the landing behind them are inferred.
const [,row]=marketLots[140599], [bx,by]=row[25], [cx,cy]=row[26];
const bw=Math.hypot(cx-bx,cy-by), ax=(cx-bx)/bw, ay=(cy-by)/bw;
// On the right of the five-step stoop as seen from Kensington.
export const porch36={l:5.354,r:6.891,nose:-3.172,depth:-.321,run:.238,
  count:8,rise:.174,low:.137-8*.174};
export const point36=(u,d)=>[bx+ax*u-ay*d,by+ay*u+ax*d];
export const pit36=[point36(porch36.l,porch36.nose),point36(porch36.r,porch36.nose),
  point36(porch36.r,porch36.depth+.012),point36(porch36.l,porch36.depth+.012)];
const drops36=risers(porch36,point36);
export function height36(x,y){
  const u=(x-bx)*ax+(y-by)*ay,d=(y-by)*ax-(x-bx)*ay;
  if(u<porch36.l||u>porch36.r||d<porch36.nose-.001||d>porch36.depth+.012)return;
  return drops36(x,y);
}

// The side guards follow three different survey directions. In the
// lower flights their width and depth, not world X/Y, are the slide axes.
// Stop at the door even where a sealed interior has a lower floor height.
import {arcadeFlights} from './spadina-arcade.js';
import {stair as harmony} from './harmony-well.js';
import {east,north} from './spadina-origin.js';
const flights = [
  [harmony,east,north,1,0],[harmony,0,0,1,0],
  ...arcadeFlights,
  [cellar, px, py, ux, uy],
  [porch36, bx, by, ax, ay],
  [coffee, x0, y0, vx, vy],
];
export function lowerFlight(x, y, reach = 0) {
  for (const row of flights) {
    const [stair, x0, y0, u, v] = row;
    const a = x - x0, b = y - y0;
    const s = a * u + b * v, d = b * u - a * v;
    if (s >= stair.l - reach && s <= stair.r + reach &&
        d >= stair.nose - reach && d <= stair.depth + reach) return row;
  }
}

// Packed riser endpoints round to float32. A millimetre of margin is
// larger than that rounding and prevents one substep spanning two risers.
const minTread = Math.min(...flights.map(([f])=>f.run)) - .001;
export function treadLimit(x, y, reach) {
  if (reach <= minTread) return;
  const flight = lowerFlight(x, y, reach);
  if (flight) return flight[0].run - .001;
}
