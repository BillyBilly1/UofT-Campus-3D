// Orthophotographs 2024 (Beverley) and 2025 (John) give two distinct
// orientations and terminal positions. The 31 + 23 locking positions use
// the operator's station_information counts, superseding the 15 on
// w681175960. The centre of the GBFS map marker can be off the dock.
// A few parked bikes indicate how the angled row is used, not a live feed.
const direction=(a,b)=>[a/Math.hypot(a,b),b/Math.hypot(a,b)];
export const dockOrigin=[512.216,-1060.35];
export const dockAxis=direction(.0081,-1);
export const kiosk=-13.94;
export const dockBays=Array.from({length:31},(_,j)=>-13.00+j*.776);
export const locked=[1,4,9,13,17,20,21,29];

export const johnOrigin=[583.092,-1424.0];
export const johnAxis=direction(-.011,1);
export const johnTerminal=-7.957;
export const johnBays=Array.from({length:23},(_,i)=>-10.242+i*.772+(i>=3?1.018:0));
export const johnLocked=[1,4,6,9,11,14,17,19,22];

export const axle=()=>[.642,-.64];
function rack(origin,axis,bays,terminal,parked){
  const project=(x,y)=>[origin[0]+axis[0]*x-axis[1]*y,
    origin[1]+axis[1]*x+axis[0]*y];
  const hull=(x,y,w,d,u,t)=>[[-w,-d],[w,-d],[w,d],[-w,d]]
    .map(([a,b])=>project(x+.5*(a*u-b*t),y+.5*(a*t+b*u)));
  const l=bays[0]-.388,r=bays.at(-1)+.388;
  return [
    hull((r+l)/2,0,r-l,.414,1,0),
    hull(terminal,-.043,.936,.612,1,0),
    ...(origin===johnOrigin?[hull(-1.405,.544,18.345,.493,1,0),
      hull(-10.775,.093,.264,1.017,1,0)]:[]),
    ...parked.map(i=>hull(bays[i]+axle(i)[0],axle(i)[1],1.819,.429,-Math.SQRT1_2,Math.SQRT1_2)),
  ];
}
export const dockSolids=rack(dockOrigin,dockAxis,dockBays,kiosk,locked);
export const johnSolids=rack(johnOrigin,johnAxis,johnBays,johnTerminal,johnLocked);
