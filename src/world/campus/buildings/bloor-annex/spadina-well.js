// 6 Spadina Road, west Line 2 entrance. Opening inside the station.
// The rear of local +Y points due west. The TTC documents a flight
// down to South Concourse, but not its exact run, width or riser count.
export const westStair={
  left:1.057, right:5.29, nose:5.482, end:8.576, run:.288, rise:.168, count:10
};
const {left,right,nose,end}=westStair;
export const spadinaShaft=[104.83-end,687.24+left,104.83-nose,687.24+right];

// Subtract only the private stair throat. The sidewalk, station doors
// and public terrain outside it retain their original grade.
export function aroundShaft(B,x,y,z,u,v,h,finish,local=false){
  const [l,b,r,t]=local?[left,nose,right,end]:spadinaShaft;
  if(u<=l||x>=r||v<=b||y>=t)return B(x,y,z,u,v,h,finish);
  if(x<l)B(x,y,z,l,v,h,finish);
  if(u>r)B(r,y,z,u,v,h,finish);
  if(y<b)B(Math.max(l,x),y,z,Math.min(r,u),b,h,finish);
  if(v>t)B(Math.max(l,x),t,z,Math.min(r,u),v,h,finish);
}
