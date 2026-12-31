// University Avenue. The edge of each island is sampled by the same
// stations in the paving mesh and in the walking simulation. The endpoints
// abut the published curb returns at Queen and Dundas. Keep calls to
// profile() outside module initialization to avoid a cyclic grade import.
export function islandStations(a,b,stations,profile,radius){
  const n=Math.ceil((b-a)/1.23);
  const ys=Array.from({length:n+1},(_,i)=>i===n?b:a+i*(b-a)/n);
  for(const [y] of stations)if(y>a&&y<b)ys.push(y);
  for(const [start,sign] of [[a,1],[b,-1]]){
    const r=radius(start,profile(start)[2]);
    // Equal angles at the two semicircular ends. A single metre chord
    // used to leave nearly a metre of walkable asphalt on each side.
    for(let j=1;j<=26;++j){
      const theta=j*Math.PI/52;
      const y=start+sign*r*(1-Math.cos(theta));
      if(y>a&&y<b)ys.push(y);
    }
  }
  ys.sort((a,b)=>a-b);
  const spans=[a];
  for(const y of ys)if(y-spans.at(-1)>.0015&&b-y>.0015)spans.push(y);
  spans.push(b);
  return spans;
}
export function interpolatedMedian(islands,stations,profile,radius,width) {
  const rings=islands.map(([,a,b])=>{
    const ys=islandStations(a,b,stations,profile,radius);
    return {a,b,ys,ws:ys.map(y=>width(y,profile(y)[2]))};
  });
  return (y)=>{
    for(const {a,b,ys,ws} of rings)if(y>=a&&y<=b){
      let i=0,j=ys.length-1;
      while(j-i>1){
        const k=(i+j)>>1;
        if(ys[k]<=y)i=k;else j=k;
      }
      return ws[i]+(ws[j]-ws[i])*(y-ys[i])/(ys[j]-ys[i]);
    }
    return 0;
  };
}
// Locate the exact ramp on each side of the divided road. Consecutive
// pours do not have equal lengths. The 280 mm stone is flat, followed
// by a 960 mm ramp. A whole sidewalk should never slope with the stone.
export function rampGrade(rows,profile,nearJunction,crossY,cutAt,returnSection){
  const sections=[[],[]],driveways=[];
  const add=(list,a,b)=>{
    if(list.length&&list.at(-1)[1]===a)list.at(-1)[1]=b;
    else list.push([a,b]);
  };
  for(const [a,b] of rows){
    if(a>=0)continue;
    const y=(a+b)/2,j=nearJunction(y);
    const access=cutAt(y);
    if(!j&&!access)continue;
    const [c,w]=profile(y);
    for(const s of [-1,1]){
      if(j){
        const edge=Math.abs(y-crossY(j,c+s*w-profile(j[0])[0]))-j[4];
        // Queen's return is cut to its skew outline in paving.js.
        // An opening at the sample midpoint can retain a real ramp at its end.
        if(j[s<0?2:3]&&edge<-.94&&j[1]!=='QUEEN ST W')continue;
        if(!(s>0&&access)&&Math.abs(edge)<3.08)add(sections[+(s>0)],a,b);
      }
      if(s>0&&access)add(driveways,a,b);
    }
  }
  return (side,y,d)=>{
    if(side>0)for(const [a,b] of driveways){
      if(y<a)break;
      if(y<b)return .116+.074*Math.min(1,d/1.38);
    }
    for(const [a,b] of sections[+(side>0)]){
      if(y<a)return;
      if(y<b){
        // A skew cross street can clip part of a ramp inside the
        // nominal opening. Only use the inclined slab outside the
        // actual carriageway, exactly as the polygon cutter does.
        const j=nearJunction(y);
        if(j&&j[side<0?2:3]){
          const x=profile(y)[0]+side,arm=returnSection?.(j,x);
          if(arm?y>=arm.lo-.00004&&y<=arm.hi+.00004:
              Math.abs(y-crossY(j,x-profile(j[0])[0]))<=j[4])return;
        }
        return .139+.051*Math.min(1,Math.max(0,(d-.28)/.96));
      }
    }
  };
}
