// The c.1890 front stair stands entirely outside the former survey polygon.
// Keep the handrail and both stone cheeks independent of the usable treads.
export const mac = { start: 477.33, centre: 500.55, run: .318, step: .17, count: 7, half: 1.245, grade: .18, back: 481.61 };
export const harris = {start:477.541,centre:554.207,run:.344,step:.165,count:4,half:1.27,grade:.18,back:480.81};
export const bailey = {start:476.805,centre:529.679,run:.321,step:.164,count:8,half:1.16,grade:.18,back:480.93};
const fronts=[harris,bailey];
// Cable wall cut-outs at 100 Devonshire. Set the pedestrian limit by
// the local soffit height. The northern forecourt is still behind fencing.
export const goldEntries=[
  {x:568.08,y:502.405,half:1.911,n:1,lo:498.745,hi:509.748,depth:3.546,z0:11.893,z1:1.121},
  {x:568.08,y:558.721,half:1.6,n:1,lo:555.915,hi:561.782,depth:3.36,z0:3.484,z1:11.893,closed:true},
  {x:540.277,y:556.691,half:1.58,n:-1,lo:553.331,hi:559.521,depth:2.312,z0:3.476,z1:11.873},
  {x:540.277,y:502.24,half:1.553,n:-1,lo:499.272,hi:505.782,depth:2.272,z0:11.873,z1:.217},
];
function sportLevel(x,y) {
  if(x<534.72||x>577.017||y<464.922||y>585.772)return null;
  if(y<496.809&&x>537.981&&x<574.313&&y>465.182)return -1;
  if(y>568.409&&y<573.911&&x>536.468&&x<538.416)return -1;
  if(x>535.775&&x<539.726&&y>513.987&&y<550.493)return -1;
  if(x>571.767&&x<575.184&&(y>497.151&&y<498.222||y>508.626&&y<509.682))return -1;
  if(x>569.873&&x<575.25-Math.max(0,y-542.6)*.179&&y>511.758&&y<=553.542)return -1;
  if(x>572.749&&x<573.532&&y>563.571&&y<567.888)return -1;
  if(y>553.418&&y<585.76&&x>567.626&&x<573.158)return -1;
  if(x>537.865&&x<571.633&&y>=564.423&&y<579.148)return -1;
  if(x>540.686&&x<561.799&&y>=579&&y<583.966)return -1;
  if(x>554.212&&x<561.804&&y>=583.92&&y<584.759)return -1;
  for(const h of goldEntries){
    if(h.closed||y<h.lo||y>h.hi)continue;
    const d=(x-h.x)*h.n;
    if(d<-.29||d>h.depth+.419)continue;
    const z=h.z0+(h.z1-h.z0)*(y-h.lo)/(h.hi-h.lo);
    if(d<.235||z<2.33||y<h.lo+.19||y>h.hi-.19)return -1;
    return .18;
  }
  return null;
}
// Survey axes in the court are slightly off the street grid. Share the
// bearings of all eleven gallery doors and both tower flights with the mesh.
function front(a,b,doors){
  const w=Math.hypot(b[0]-a[0],b[1]-a[1]);
  return {a,b,w,doors,c:(b[0]-a[0])/w,s:(b[1]-a[1])/w};
}
export const courtFaces=[
  front([520.424,517.13],[520.281,547.212],[2.434,6.572,10.71,14.849,18.986,23.125,27.269]),
  front([520.281,547.212],[503.53,547.13],[2.092,6.271,10.457,14.641]),
  front([503.561,543.257],[498.766,543.257]),
  front([516.625,512.349],[516.598,517.123]),
];
function gallery(x,y) {
  if(x<495.17||x>520.8||y<508.43||y>547.5)return null;
  if(x<=496.82&&y<512.841){
    if(y>=509.73&&y<=511.562)return .179;
    if(x<=496.304||y>=509.28&&y<512.03)return -1;
  }
  for(const f of courtFaces) {
    const dx=x-f.a[0],dy=y-f.a[1],u=dx*f.c+dy*f.s,d=dy*f.c-dx*f.s;
    if(u<0||u>f.w||d<-.23||d>1.113)continue;
    const centre=f.doors?f.doors.some(t=>Math.abs(t-u)<.849):Math.abs(u-f.w/2)<.884;
    if(d<(centre?-.014:.211))return -1;
    if(f.doors)return d>.691?.179:d>.368?.311:.471;
    if(u>=.95&&u<f.w-.934&&d<=.888)return d>.598?.207:d>.308?.344:.481;
  }
  return null;
}
export function coreLevel(x,y) {
  const sport=sportLevel(x,y);
  if(sport!==null&&sport>=0)return sport;
  const court=gallery(x,y);
  if(court!==null&&court>=0)return court;
  if(x>471.24&&x<481.62&&y>499.23&&y<555.58){
    if(x<mac.start&&Math.abs(y-mac.centre)<1.317)return mac.grade;
    for(const h of fronts) if(x<h.start&&Math.abs(y-h.centre)<h.half)return h.grade;
  }
  if(x>476.7&&x<481&&y>528.4&&y<555.58)for(const h of fronts) {
    if (x>=h.start&&x<h.back&&Math.abs(y-h.centre)<h.half)
      return h.grade+h.step*Math.min(h.count,1+Math.floor((x-h.start)/h.run));
  }
  if (x >= mac.start && x < mac.back && Math.abs(y - mac.centre) < mac.half) {
    return mac.grade + mac.step * Math.min(mac.count,1 + Math.floor((x - mac.start) / mac.run));
  }
  return null;
}
export function corePassage(x,y) {
  const sport=sportLevel(x,y);
  if(sport!==null)return sport<0;
  if(x>=474.58&&x<=530.715&&y>=473.792&&y<=512.318){
    if(y<=490.938&&x<=530.428)return true;
    if(x>=496.11&&y<=499.924)return true;
    if(x>=520.154&&y<512.3)return true;
  }
  const court=gallery(x,y);
  if(court!==null)return court<0;
  if(x>476.58&&x<481.1&&y>528&&y<556)for(const h of fronts) {
    if(x>=h.start-.14&&x<h.back+.15&&Math.abs(y-h.centre)<h.half+.33)
      return Math.abs(y-h.centre)>h.half-.18||x>h.back-.19;
  }
  if (x>=mac.start-.16 && x<mac.back+.1 && Math.abs(y-mac.centre)<1.93) {
    const edge=Math.abs(y-mac.centre);
    return edge>mac.half-.15 || (edge<.125 && x<479.92) || (x>480.97 && edge>.83) || x>mac.back-.21;
  }
  return null;
}
