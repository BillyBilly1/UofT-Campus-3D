// Municipal address points place 51–55 in the tall rear part of 140620.
// The one-storey street frontage belongs to 140625. Stations run south,
// from St Andrew towards Dundas. See HCD vol 2 pp. 118,121 and 218.
// Door widths, positions within each lot and step heights are estimates.
const bays = {
  140625:{0:[
    ['55',0,5.129,3.985,1.174,.471],
    // Project 53 into the rear parcel (5457031) rather than 55's
    // plot. Preserve the surveyed forward wall of the low extension.
    ['53',5.129,9.902,8.716,1.117,.572],
    ['51',9.902,null,13.913,1.063,.671]
  ]},
  140620:{4:[
    ['49',1.439,5.931,4.703,1.148,.628],
    ['47',5.931,12.36,7.584,1.036,.462],
    ['45',12.36,17.622,16.648,.975,.534,[4,.154,.287,2.186]],
    ['43',17.622,22.517,18.562,.935,.533,[4,.154,.287,2.186]],
    ['41',22.517,27.296,26.269,.996,.345,[5,.158,.263,1.529]],
    ['39',27.296,null,28.234,.928,.448,[4,.162,.276,1.673]]
  ]}
};
export function eastBays(id,i,w){
  return bays[id]?.[i]?.map(([no,l,r,x,width,d,stairs])=>({
    no,l,r:r??w,x,a:x-.5*width,b:x+.5*width,d,stairs
  }));
}
const flights=[];
export function eastOutline(id,i,w,at,ring,walls,entrances){
  const units=eastBays(id,i,w);
  if(!units)return;
  const [x,y]=at(0,0),[p,q]=at(1,0),ux=p-x,uy=q-y;
  for(const {no,l,r,a,b,x:s,d,stairs} of units){
    const obstacle=(u,v,y,t)=>walls.push([at(u,y),at(v,y),at(v,t),at(u,t)]);
    const [cx,cy]=at(s,-.724);
    entrances.push({id:+id,no,x:cx,y:cy,store:no+' Kensington Avenue',yaw:Math.atan2(ux,-uy)*180/Math.PI});
    const face=d-(+no<=47?.096:.082);
    ring.push(at(a,0),at(a,-.059),at(a+.046,-.059),at(a+.046,face),
      at(a+.318,face),at(a+.318,d-.134),at(a+.32532,d-.15168),at(a+.343,d-.159),
      at(a+.36068,d-.15168),at(a+.368,d-.134),at(a+.368,face),
      at(b-.053,face),at(b-.053,-.049),at(b,-.049),at(b,0));
    if(stairs){
      flights.push([...at(s,0),ux,uy,...stairs,d]);
      for(const u of [s-.603,s+.603])obstacle(u-.024,u+.024,-stairs[3]-(stairs[0]-1)*stairs[2]+.041,.004);
    }
    if(no==='39')walls.push([[b+.29,0],[b+.862,-.612],[r-.748,-.612],[r-.193,0]].map(([s,d])=>at(s,d)));
    if(no==='39')obstacle(s+.593,r-.15,-1.481,-1.425);
    if(no==='41')for(const u of [a-.261,r-.126])obstacle(u-.114,u+.114,-1.432,-1.197);
    if(no==='47')for(const u of [s-1.218,s+1.218])obstacle(u-.052,u+.052,-3.682,-2.952);
    if(no==='47'||no==='49'||no==='43'||no==='45'||no==='39'){
      const offset=no==='47'||no==='49'?2.791:no==='39'?1.497:2.109;
      for(const u of [l+.133,no==='43'?l+1.981:r-.133])obstacle(u-.062,u+.062,-offset-.062,-offset+.062);
    }
  }
}
export function eastGrade(x,y){
  if(x<3.03||x>7.18||y< -850.56||y> -830.4)return;
  for(const [a,b,ux,uy,n,rise,run,front,d] of flights){
    const u=x-a,v=y-b,depth=u*uy-v*ux;
    if(Math.abs(u*ux+v*uy)>.644||depth< -d||depth>front+(n-1)*run)continue;
    return .145+rise*(n-Math.max(0,Math.ceil((depth-front)/run)));
  }
}
