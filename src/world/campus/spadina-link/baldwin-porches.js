// Local to the surveyed lot edge. The foremost post moulding at knee
// height is a square 1.23 times the timber section, not the smaller
// round shaft. Capitals are above the walking envelope.
export const verandaDepth={100:1.372,98:1.194,96:.812,94:1.793,92:1.152,
  107:1.947,105:1.438,39:1.907,41:1.907};
export function veranda(e){
  const {no,l,r,a,b}=e;
  const d=verandaDepth[no],front=-d+.079,endPosts=[l+.151,r-.151];
  const fence=no!=='96'&&no!=='39'&&no!=='41';
  const right=a-l<r-b,x=right?b+.177:a-.177;
  return {d,front,endPosts,fence,newel:x-l>.452&&r-x>.452?x:null,
    s:right?x:l+.189,t:right?r-.189:x};
}
export function verandaBounds(e,guard){
  const {no,l,r,a,b,x}=e;
  const post=(u,v,k)=>guard(u-k,u+k,v-k,v+k);
  if(no==='99'||no==='101'){
    const left=no==='99',j=left?l+2.619:r-2.041,rail=left?x-.882:x+.641;
    if(left)post(r,-1.202,.121);
    post(left?j+.066:j-.066,-1.202,.121);
    post(rail,-1.202,.121);
    guard(left?j:rail,left?rail:j,-1.248,-1.156);
    return;
  }
  if(no==='103'){
    for(const u of [l+.182,r-.132])post(u,-1.421,.121);
    for(const u of [l+.193,a-.216])guard(u-.056,u+.056,-1.488,-1.37);
    guard(l+.093,a-.193,-1.519,-1.389);
    return;
  }
  const {front,endPosts,fence,newel,s,t}=veranda(e);
  for(const u of endPosts)post(u,front,.114*1.23);
  if(fence){
    if(newel!==null)post(newel,front,.076*1.23);
    if(t-s>.415)guard(s,t,front,front+.099);
  }
  if(no==='96')for(const u of [a-.091,b+.091])guard(u-.066,u+.066,-.109,.03);
  if(no==='107'||no==='98'||no==='92')guard(r-.14,r-.018,-.188,.029);
  if(no==='39'||no==='41'){
    const white=no==='39';
    guard(white?l+.138:x+.646,white?x-.646:r-.148,-1.89,.042);
    post(white?x-.646:x+.646,-1.802,.076*1.23);
  }
}
