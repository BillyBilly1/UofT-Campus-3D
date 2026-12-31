// South frontage. Approximate centres from Attachment 7 of Toronto's
// 2021 zoning report, p.35. Only the residential address is confirmed
// by the operator. 142 is an OAR Structure, not a door measurement.
export const darcySouth = [.068,.358,.532,.811];

export const lobbyHalfWidth = i => i===3 ? 1.369 : .988;
export const lobbySetback = main => main ? .51 : .288;

// Match both fixed lights, the central stile and the paired projecting
// handles. Each approach stays open to the outer door.
export function darcyOutline(w,at,ring){
  for(const [i,k] of darcySouth.entries()){
    const x=w*k,r=lobbyHalfWidth(i),d=lobbySetback(i===3);
    const append=(a,b,front)=>ring.push(at(x+a,d+.047),at(x+a,d+front),
      at(x+b,d+front),at(x+b,d+.047));
    ring.push(at(x-r,0),at(x-r,d-.041),at(x-r+.088,d-.041),at(x-r+.088,d+.047));
    append(-.173,-.125,-.141);
    append(-.042,.042,-.041);
    append(.125,.173,-.141);
    ring.push(at(x+r-.088,d+.047),at(x+r-.088,d-.041),at(x+r,d-.041),at(x+r,0));
  }
}
