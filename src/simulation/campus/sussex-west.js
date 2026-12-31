// Front stoops, west to east; 59 and 61 have different façade setbacks.
export const sussexDoors=[
  [65,35.631,376.76,4,.151],[63,41.948,376.76,4,.151],
  [61,45.874,376.267,3,.166],[59,53.554,376.884,4,.163],[57,57.573,374.274,3,.161],
];
export function sussexLanding(x,y){
  if(x<34||x>59||y<374||y>379.32)return;
  for(const [,u,v,n,h] of sussexDoors){
    const d=y-v,w=Math.abs(x-u);
    if(w>.922||d<-.081||d>1.065+.282*n)continue;
    if(w>.683||d<.114)return -1;
    return .151+h*Math.max(0,Math.min(n,n-Math.floor((d-1.065)/.282)-1));
  }
}
