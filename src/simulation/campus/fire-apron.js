// 12 Grosvenor Street, Toronto Fire Station 314. Edge of Road 18411,
// sidewalk 12503 and the joint with the two apparatus bays in the 2025
// city orthophoto. Crossfall and the dropped wings are interpolated.
const x0=1493.85,y0=-195.82,k=.0171,unit=1/Math.hypot(1,k);
const localX=(x,y)=>(x-x0-k*(y-y0))*unit;
const localY=(x,y)=>(k*(x-x0)+y-y0)*unit;
const world=(u,d,z)=>[x0+unit*(u+k*d),y0+unit*(d-k*u),z];
// Use the exported street edge, including the two corners at the old
// single-lane slot. The building grid is rotated relative to this curb.
const edge=[[1492.8134,-205.2151],[1498.0031,-205.1991],[1500.38115,-205.19178],[1501.92,-205.1923],[1509.9875,-205.1952]]
  .map(([x,y])=>[localX(x,y),localY(x,y)]);
const left=-.452,right=14.898;
const joints=Array.from({length:6},(_,i)=>.073+i*2.751);
const columns=[left,.99,10.387,11.876,right,...edge.slice(1,-1).map(([u])=>u),...joints.flatMap(u=>[u,u+.022])].sort((a,b)=>a-b);
function section(u){
  const i=edge.findIndex(([t])=>t>=u);
  const [l,a]=edge[i-1],[r,b]=edge[i];
  const lip=a+(b-a)*(u-l)/(r-l);
  const start=(-205.367-y0)/unit+k*u;
  const raised=Math.min(1,Math.max(0,(.99-u)/(.99-left),(u-10.387)/(11.876-10.387)));
  // Public asphalt, curb face, gutter, two sidewalk panels, apron,
  // drainage grates and threshold. The joints are true subdivisions.
  return [
    [start,.201],[lip,.201],[lip,.201+.107*raised],
    [lip+.22,.212+.08*raised],[lip+1.86,.292],[lip+1.881,.292],
    [lip+3.69,.292],[lip+3.711,.292],[-3.175,.304],[-3.154,.304],
    [-1.08,.318],[.486,.318],
  ];
}
const profiles=columns.map(section);
const rows=profiles.map((row,i)=>row.map(([d,z])=>world(columns[i],d,z)));
export const engineMask=[rows[0][0],rows.at(-1)[0],rows.at(-1).at(-1),rows[0].at(-1)];
// Run only during offline scene construction.
export function engineApron(emit){
  for(let i=1;i<columns.length;i++){
    const a=rows[i-1],b=rows[i];
    const joint=columns[i]-columns[i-1]<.024;
    for(let j=1;j<a.length;j++){
      if(j===2&&a[j][2]===a[j-1][2]&&b[j][2]===b[j-1][2])continue;
      const surface=j===1?'road':j===2?'curb':joint||j===3||j===5||j===7||j===9?'joint':'concrete';
      emit(a[j-1],b[j-1],b[j],a[j],surface);
    }
  }
  // Side faces close the raised apron against the existing yard datum.
  const low=([x,y])=>[x,y,.18];
  for(const row of [rows[0],rows.at(-1)])for(let j=1;j<row.length;j++){
    if(j===2)continue;
    const [a,b]=row===rows[0]?[row[j],row[j-1]]:[row[j-1],row[j]];
    emit(low(a),low(b),b,a,'curb');
  }
}
// Interpolate on the identical diagonal used by emitQuad. Only one
// column needs searching on either side of the player's current line.
export function fireLevel(x,y){
  if(x<1493||x>1509||y< -205.368||y> -195.31)return;
  const u=localX(x,y),d=localY(x,y);
  if(u<left||u>right||d>.486)return;
  const i=Math.max(1,columns.findIndex(t=>t>=u));
  const a=profiles[i-1],b=profiles[i],t=(u-columns[i-1])/(columns[i]-columns[i-1]);
  const at=(l,r)=>l+(r-l)*t;
  if(d<at(a[0][0],b[0][0]))return;
  for(let j=1;j<a.length;j++){
    const [v,h]=a[j],[w,z]=b[j];
    if(j===2||d>at(v,w))continue;
    const [p,f]=a[j-1],[q,g]=b[j-1];
    return d<at(p,w)?at(f,g)+(d-at(p,q))*(z-g)/(w-q)
                    :at(h,z)-(at(v,w)-d)*(h-f)/(v-p);
  }
}
