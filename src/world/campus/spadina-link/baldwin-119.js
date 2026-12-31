// 119 Baldwin was still changing in the 2025 massing/ortho pair. The
// finished north facade is visible in August 2026. Extra floor heights,
// south return, deck, shades and the depth of the dormers are estimates.
// Work in the 5.06 m local frame of wall 7. Preserve the 121 party line.
import {B,v,quad,rod,panel,side,under,lights,casing,wall,paint,iron,cream,
  slate,lead,zinc,limestone,shadow,brass,line} from './detail.js';

function window(l,r,y,s,t,n) {
  lights(l,r,s,t,n,paint.black,y,1.23);
  casing(l,r,y-.044,s,t,iron,.078);
  B(l-.097,y-.133,s-.093,r+.102,y+.115,s+.016,limestone);
  B(l-.113,y-.094,t-.01,r+.116,y+.09,t+.121,cream);
  for(const x of [l-.089,r+.021])B(x,y-.067,s+.013,x+.066,y+.076,t,cream);
  panel(l,r,y+.765,s-.02,t+.042,shadow);
  for(const x of [l+.033,r-.184])for(let j=0;j<3;j++){
    const a=x+j*.046;
    panel(a,a+.046,y+.373+.023*(j%2),s+.086,t-.073,paint.ivory);
  }
}
export function baldwin119(w,z){
  const x=w*.75,t=z+2.932,h=t+2.162,front=-.083;
  // Projecting portico, fluted square posts and a single incised lintel.
  for(const a of [x-.877,x+.877]){
    B(a-.123,-.676,.719,a+.122,-.41,3.146,limestone);
    for(const [s,e,r]of [[.714,.862,.152],[.879,.962,.132],[2.871,2.973,.133],[3,3.14,.169]])
      B(a-r,-.556-r,s,a+r,-.556+r,e,cream);
    for(const d of [-.061,0,.061])panel(a+d-.012,a+d+.012,-.679,1.041,2.813,wall.pale);
  }
  B(x-1.082,-.798,3.123,x+1.081,.017,3.441,wall.pale);
  B(x-1.124,-.853,3.441,x+1.128,.027,3.538,cream);
  line('119 BALDWIN ST',x,-.807,3.281,1.702,.116,iron,0,.009);
  for(const p of [x-.954,x+.952])B(p-.017,-.815,3.272,p+.017,-.797,3.304,brass);
  // The upper extension follows the eastern wing to the change in the rear wall.
  const far=18.685;
  side(.047,0,far,z,t,wall.pale,true);
  side(w+.016,0,far,z,t,wall.pale);
  quad(v(.047,far,z),v(.047,far,t),v(w+.016,far,t),v(w+.016,far,z),wall.pale);
  under(.046,w+.017,0,far,z+.028,wall.ink);
  for(let k=0;k<2;k++){
    const a=k*w/2,b=a+w/2,l=a+.526,r=b-.483,s=z+.502,e=t-.668;
    panel(a,l,0,z,t,wall.pale);panel(r,b,0,z,t,wall.pale);
    panel(l,r,0,z,s,wall.pale);panel(l,r,0,e,t,wall.pale);
    window(l,r,.041,s,e,2);
    for(const q of [a+.172,b-.192])B(q-.062,-.07,z,q+.061,.045,t,cream);
  }
  B(-.039,-.158,z-.087,w+.048,.122,z+.139,cream);
  B(-.069,-.172,t-.332,w+.073,.168,t-.174,limestone);
  for(let i=0;i<27;i++){
    const p=(i+.5)*w/27;
    B(p-.044,-.189,t-.183,p+.044,.018,t-.058,cream);
  }
  B(-.107,-.224,t-.082,w+.112,far,t+.049,lead);
  // Split the steep slate apron at the two dormers. No opaque roof
  // triangle crosses the glazing. Give each aperture its own cheek walls.
  const slope=(x,z0)=>v(x,front+(z0-t)*.442,z0);
  function piece(l,r,b,e){
    quad(slope(l,b),slope(r,b),slope(r,e),slope(l,e),slate);
  }
  for(let k=0;k<2;k++){
    const a=k*w*.5,b=a+w*.5,l=a+.529,r=b-.472,s=t+.262,e=h-.397;
    piece(a,l,t,h);piece(r,b,t,h);piece(l,r,t,s);piece(l,r,e,h);
    for(const p of [l,r]){
      side(p,-.139,.921,s,e,lead,p===l);
      B(p-.058,-.168,s-.065,p+.067,-.029,e+.063,zinc);
    }
    window(l,r,-.121,s,e,2);
    B(l-.18,-.249,e+.052,r+.184,.892,e+.164,iron);
    B(l-.149,-.207,s-.134,r+.156,.13,s-.048,lead);
    for(const x of [a+.197,b-.222])rod(slope(x,t),slope(x,h),.016,zinc,5);
  }
  for(const x of [0,w]){
    const a=slope(x,t),b=slope(x,h),c=v(x,far,h),d=v(x,far,t);
    if(x===0)quad(a,b,c,d,slate);else quad(a,d,c,b,slate);
  }
  under(0,w,front+(h-t)*.442,far,h,lead);
  quad(v(0,far,t),v(0,far,h),v(w,far,h),v(w,far,t),slate);
  for(const y of [3.128,11.447]){
    B(1.173,y,h,2.748,y+1.241,h+.175,zinc);
    B(1.231,y+.072,h+.175,2.687,y+1.172,h+.207,iron);
    for(let k=0;k<4;k++)B(1.296+k*.442,y+.062,h+.205,1.333+k*.442,y+1.181,h+.224,zinc);
  }
}
