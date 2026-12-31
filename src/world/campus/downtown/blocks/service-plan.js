// Yonge / College low-rise service fronts. Inherited equipment placements
// are estimates. A rear door, handle, vents and pipes must displace the
// walkable edge by the same amount as the parts projecting from the mesh.
// usable depth (m), delivery width, stair entrance on right, roof equipment
// (compressors, stairs, hoods, skylights and chimneys).
export const plantings={
 games:[18.07,3.48,true,'SHVGC'],fus:[22,1.89,false,'GHC'],stewart:[27.6,2.46,true,'CVCGG'],gerrard:[30.2,3.1,false,'SVGHH'],
 montreal:[30,1.54,true,'GGCS'],eater:[12.71,2.26,true,'VH'],ramen:[17.21,1.65,false,'VHC'],walton:[18.17,2.1,true,'HCVH'],
 gift:[25.13,1.8,false,'GVC'],shawarma:[25.75,2.21,true,'HHCV'],kodak:[25.62,2.69,false,'GVCG'],
 congee:[30.3,3.41,true,'SHHVHC'],mac:[30.1,3.27,false,'VVHHS'],salad:[33.86,3.17,true,'SCVHHSG'],
 mart:[52.48,2.88,true,'SVVGGCH'],warehouse:[54.4,2.64,false,'CGHHSGV'],jolly:[61.27,2.37,true,'HGCVVSHH'],escape:[61.12,2.73,false,'SCGSVG'],
 baklava:[19.51,1.42,false,'CHV'],daves:[19.7,1.72,true,'HCVH'],planet:[20.13,3.26,false,'VSVV'],
 bbq:[39.43,2.33,true,'HCHHSV'],spirit:[39.15,1.9,false,'SCVVC'],shaw:[38.62,1.68,true,'HHGCV'],pita:[31.31,2.1,false,'HVHGS'],
 snail:[36.54,3.62,true,'SVVHHSC'],bmv:[29.81,3.26,false,'GGVSC'],books:[19.4,2.39,true,'CHHG'],
};

export function frontEdge(id,ring) {
  if(id==='bmv')return 0;
  if(id==='books')return 2;
  if(ring[0][0]<1570)return 1;
  return ['bbq','spirit','shaw','pita'].includes(id)?3:0;
}

export function serviceEdge(id,ring,i,w) {
  const rear=id==='gerrard'?3:(frontEdge(id,ring)+2)%ring.length;
  return w>3.44&&(i===rear||(id==='games'&&i===4));
}

export function serviceParts(id,w) {
  const [,loading,right]=plantings[id];
  const p=right?w-1.353:1.353;
  const q=right?p-1.052:p+1.052;
  // Coordinates in the local facade frame (tangent, inward, rise).
  const door=[
    [p-.523,-.244,.193,p+.517,.012,2.349],
    [p-.389,-.258,1.46,p+.393,-.234,2.069],
    [p+.346,-.308,1.083,p+.403,-.226,1.247]
  ];
  const meter=[q-.244,-.224,1.271,q+.241,.013,1.898];
  const straps=[w-.151,.171].map(s=>[s-.091,-.248,s+.093,.011]);
  return {loading,right,p,q,door,meter,straps};
}

export function serviceReturns(blocks) {
  const rings=[];
  for(const id of Object.keys(plantings)) {
    const r=blocks[id];
    for(let i=0;i<r.length;i++) {
      const [x,y]=r[i],[u,v]=r[(i+1)%r.length];
      const w=Math.hypot(u-x,v-y);
      if(!serviceEdge(id,r,i,w))continue;
      const tx=(u-x)/w,ty=(v-y)/w;
      const xy=(s,d)=>[x+tx*s-ty*d,y+ty*s+tx*d];
      // The inside of the footprint is already solid. Close just the
      // projections below head height. Leave the shutter hood and lamp open.
      const wing=(a,b,d)=>rings.push([xy(a,d),xy(b,d),xy(b,0),xy(a,0)]);
      const {loading,right,door,meter,straps}=serviceParts(id,w);
      for(const [a,d,,b] of [...door,meter])wing(a,b,d);
      for(const [a,d,b] of straps)wing(a,b,d);
      const s=right?.274:w-.274-loading;
      wing(s,s+loading,-.152);
      wing(s+.077,s+loading-.071,-.184);
      if(w>10.1) {
        const l=w/2-1.108,t=w/2+1.106;
        wing(l,t,-.308);
        for(let x=l;x<t;x+=1.43)wing(x,x+.042,-.328);
      }
    }
  }
  return rings;
}
