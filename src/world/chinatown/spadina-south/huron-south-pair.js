// OID 141090/4. Street-facing wall at local x=146.23, from y=-303
// north to -290.07. Keep the centre path free. Both doors are on
// the returns of projecting porches; the exact stair at 12 is inferred.
import {block} from '../../../engine/geometry/context.js';
import {B,v,section,panel,quad,roofPanel,pole,rod,letters,roundel,
  windowGlass,cream,slate,tin,zinc,oak,iron,cast} from './kit.js';
import {paint,chamber,surround,flutes,redOak} from './joinery.js';
import {passage} from './huron-porches.js';
const brick=paint(0x8f4935,.0215),bone=paint(0xeee9dd,.0213),smoke=paint(0x61737d,.0218),
  claret=paint(0x773d31,.0218),wood=paint(0xa67a51,.0218),pine=paint(0x52653a,.0217);
const front=-.748,back=1.552;
function slats(l,r,y,a,b,m){
  if(r<=l||b<=a)return;
  const n=Math.ceil((b-a)/.151);
  for(let i=0;i<n;i++){
    const z=a+(b-a)*i/n;
    B(l,y,z,r,y+.036,a+(b-a)*(i+1)/n-.003,m);
    panel(l,r,y+.022,a+(b-a)*(i+1)/n-.003,a+(b-a)*(i+1)/n,slate);
  }
}
function lights(l,r,y,b,t,n,m,cross){
  panel(l,r,y+.074,b,t,windowGlass);
  surround(l+.034,r-.032,b+.039,t-.04,y-.018,y+.134,m,.044);
  for(let i=1;i<n;i++){
    const u=l+(r-l)*i/n;
    B(u-.023,y-.022,b,u+.026,y+.136,t,m);
  }
  if(cross)B(l,y-.011,cross-.023,r,y+.107,cross+.034,m);
}
function porch(no,l,r){
  const left=no===10,m=left?smoke:claret;
  const a=l+.184,b=r-.203,z=left?.761:.769;
  const low=left?1.391:1.33,hi=left?3.108:3.181;
  B(l,front,.095,r,back,z-.016,brick);
  B(l,front,z-.016,r,back,z,wood);
  slats(l,r,front,z,low,m);
  slats(l,r,front,hi,3.41,m);
  for(const [u,p]of [[l,a],[b,r]])slats(u,p,front,low,hi,m);
  lights(a,b,front,low,hi,4,bone,left?2.587:2.222);
  B(a-.028,front-.123,low-.063,b+.029,front+.068,low+.002,cream);
  B(l-.058,front-.121,3.386,r+.059,back+.011,3.537,bone);
  B(l-.126,front-.156,3.537,r+.097,back+.045,3.623,slate);
  const side=left?l:r;
  B(side-.019,front,z,side+.019,.005,3.407,m);
  B(side-.047,front-.042,z,side+.047,front+.042,3.399,bone);
  // Interior wall with a private second door at the back of each porch.
  B(l,back-.019,z,r,back+.041,3.388,m);
  const p=left?r-1.143:l+1.32;
  B(p-.496,back-.124,z,p+.496,back-.016,z+2.201,bone);
  panel(p-.409,p+.408,back-.132,z+.134,z+2.109,left?redOak:iron);
  panel(p-.309,p+.298,back-.139,z+.985,z+1.889,left?cream:smoke);
  B(p+.311,back-.203,z+.891,p+.383,back-.117,z+1.011,tin);
  const u=left?l+.253:r-1.69;
  B(u,.626,z,u+1.421,1.182,z+.452,left?wood:cream);
  B(u+.042,.612,z+.448,u+1.398,1.167,z+.55,left?cream:smoke);
  if(left){
    for(let i=0;i<3;i++)B(u+.165+i*.173,.883,z+.536,u+.311+i*.173,1.134,z+.889-i*.063,[claret,wood,pine][i]);
  }else{
    flutes(a+.093,a+.759,low,hi,-.383,6,cream,cast);
    panel(b-.453,b-.096,-.351,low+.182,hi,cream);
  }
  // Axis turns through 90 degrees at each landing. The second
  // section transformer applies after this one, preserving the normals.
  const s=left?r:l;
  section(v(s,left?front:back),v(s,left?back:front),w=>{
    passage(no,0,w,3.389,m,left?redOak:cream);
  });
  block(146.95,-303+l+.023,146.992,-303+r-.017);
}
function inner(l,r,south){
  const y=back,m=south?smoke:claret;
  const a=l+.104,b=r-.109;
  slats(l,r,y,.092,1.268,m);
  slats(l,r,y,2.933,3.576,m);
  for(const [x,u]of [[l,a],[b,r]])slats(x,u,y,1.268,2.933,m);
  chamber(a,b,1.268,2.933,y,y+1.419,oak,cream,cast);
  lights(a,b,y,1.268,2.933,south?3:1,bone,south?0:1.834);
  if(!south){
    const x=(a+b)*.5;
    B(x-.027,y-.019,1.289,x+.028,y+.111,1.835,bone);
    B(a+.071,y+.498,1.271,b-.103,y+1.166,1.635,redOak);
    panel(a+.029,b-.024,y+.357,2.537,2.927,cream);
  }else{
    flutes(a+.095,a+.319,1.281,2.933,y+.289,4,cast,cream);
  }
}
function meter(x,z){
  B(x-.163,1.216,z-.172,x+.164,1.381,z+.143,zinc);
  B(x-.094,1.164,z-.082,x+.096,1.23,z+.077,iron);
  panel(x-.065,x+.068,1.161,z-.048,z+.041,cream);
  for(const [q,h]of [[x-.112,.135],[x+.115,z+.231]]){
    pole(q,1.304,Math.min(z+.171,h),Math.max(z+.224,h),.023,tin,7);
    rod(v(q,1.304,h),v(q,1.554,h),.027,zinc,6);
    pole(q,1.304,z+.132,z+.19,.047,iron,7);
  }
}
function dormer(x,h,light){
  const frame=light?bone:iron;
  const a=x-.801,b=x+.801,z=h+.229,t=h+1.491;
  B(a,-.19,h-.03,b,2.643,z,slate);
  for(const p of [a,b])B(p-.055,-.205,z,p+.055,2.294,t,slate);
  chamber(a,b,z,t,-.179,1.429,oak,claret,cream);
  lights(a,b,-.184,z,t,2,frame,z+.673);
  B(a-.122,-.283,t-.014,b+.114,2.241,t+.091,frame);
  const p=v(a-.117,-.262,t+.082),q=v(b+.12,-.262,t+.082),m=v(x,-.262,t+.523);
  quad(p,q,m,m,frame);
  quad(p,m,v(x,2.193,t+.523),v(a-.117,2.193,t+.082),slate);
  quad(m,q,v(b+.12,2.193,t+.082),v(x,2.193,t+.523),slate);
}
export function huronSouthPair(w,h){
  porch(10,0,3.506);
  porch(12,7.987,w);
  inner(3.506,5.158,true);
  inner(6.216,7.987,false);
  B(5.158,1.476,.02,6.216,1.581,3.587,brick);
  meter(5.449,.756);meter(5.919,.904);
  // Infill the court, where the earlier unbroken front wall stood.
  for(const [a,b]of [[3.506,4.984],[4.984,5.993],[5.993,7.986]])
    B(a,front,.088,b-.006,1.57,.145,cast);
  B(3.506,.023,3.575,7.987,1.581,3.763,slate);
  B(0,-.816,3.616,w,.191,3.743,bone);
  for(const [i,[l,r]]of [[0,2.589],[2.589,5.67],[5.67,9.411],[9.411,w]].entries()){
    const x=(l+r)*.5,s=4.449,t=6.812;
    const d=i===2?.796:i===0?.652:.718;
    panel(l,r,0,3.739,s,brick);
    panel(l,r,0,t,h,brick);
    panel(l,x-d,0,s,t,brick);
    panel(x+d,r,0,s,t,brick);
    chamber(x-d,x+d,s,t,0,1.738,oak,i===2?claret:cream,cast);
    lights(x-d,x+d,.067,s,t,i===2?2:1,i<2?bone:iron,i===3?5.371:5.857);
    B(x-d-.071,-.136,s-.096,x+d+.088,.067,s+.01,stone);
    B(x-d-.092,-.118,t-.016,x+d+.083,.053,t+.145,claret);
    if(i===0||i===3)flutes(x-d+.132,x-d+.473,s,t,.479,5,cream,cast);
    else panel(x-d+.037,x+d-.039,.331,t-(i===1?.456:.893),t,cream);
    B(x-d+.072,1.142,s,x+d-.114,1.68,s+.294,i===1?redOak:oak);
  }
  B(5.323,-.149,3.727,5.963,.602,h+2.982,brick);
  B(5.215,-.169,h+2.902,6.061,.684,h+3.052,stone);
  for(const x of [5.437,5.839])pole(x,.263,h+3.043,h+3.273,.142,claret,8);
  B(0,-.171,h-.239,w,.016,h-.078,cream);
  // Keep the rear roof at its municipal height. Cut the steep front
  // slope around the dormers instead of passing it through the glazing.
  const top=h+2.613;
  for(const [a,b]of [[0,1.843],[3.443,8.418],[10.018,w]]){
    quad(v(a,-.185,h-.101),v(b,-.185,h-.101),v(b,3.136,top),v(a,3.136,top),slate);
  }
  for(const x of [2.643,9.218]){
    dormer(x,h,x<5);
    quad(v(x-.801,1.619,h+1.373),v(x+.801,1.619,h+1.373),v(x+.801,3.136,top),v(x-.801,3.136,top),slate);
  }
  quad(v(0,3.136,top),v(w,3.136,top),v(w,6.119,h),v(0,6.119,h),slate);
  for(const u of [0,w]){
    const a=v(u,-.185,h-.101),b=v(u,3.136,top),c=v(u,6.119,h);
    if(!u)quad(a,c,b,b,brick);else quad(a,b,c,c,brick);
  }
  garden();
}
const stone=paint(0xc1b6a4,.0214);
function garden(){
  // The street-facing strip is in the public verge. Keep both turn-ins
  // clear of the two private stair nosings and the low timber fence.
  const fence=(a,b,c,d)=>{
    const n=Math.ceil(Math.hypot(c-a,d-b)/.142);
    for(let i=0;i<=n;i++){
      const x=a+(c-a)*i/n,y=b+(d-b)*i/n;
      B(x-.047,y-.034,.125,x+.047,y+.035,.817,wood);
      rod(v(x,y,.812),v(x,y,.891),.059,wood,4,.005);
    }
    for(const z of [.314,.722])rod(v(a,b,z),v(c,d,z),.041,redOak,4);
    block(146.23-Math.max(b,d)-.051,-303+Math.min(a,c)-.037,
      146.23-Math.min(b,d)+.051,-303+Math.max(a,c)+.037);
  };
  fence(7.339,-.91,7.339,-4.392);fence(7.484,-4.399,12.191,-4.399);
  for(const [u,y,h]of [[.742,-1.628,.547],[1.134,-1.771,.636],[1.632,-1.671,.433],[2.144,-1.554,.511],[2.99,-1.374,.396]]){
    rod(v(u,y,.144),v(u-.042,y-.092,h),.289,pine,7,.161);
    rod(v(u,y,.155),v(u+.114,y+.134,h+.083),.185,pine,6,.092);
  }
  pole(.614,-4.211,.136,1.371,.034,zinc,7);
  B(.468,-4.327,1.241,.762,-4.117,1.612,slate);
  B(.506,-4.353,1.389,.724,-4.311,1.552,iron);
  panel(.537,.685,-4.357,1.437,1.526,cream);
  block(150.326,-302.545,150.591,-302.24);
}
export function huronSouthReturn(w,h){
  // Keep the narrow south passage clear. The high side windows
  // are set into the brickwork above the sealed service wall.
  panel(0,w,0,.011,4.524,brick);
  panel(0,w,0,6.572,h,brick);
  B(.023,-.059,.057,w-.027,.034,.528,cast);
  let x0=0;
  for(const p of [1.117,4.293,6.573]){
    const l=p-.408,r=p+.409;
    panel(x0,l,0,4.524,6.572,brick);
    chamber(l,r,4.524,6.572,0,1.367,slate,cream,cast);
    lights(l,r,.043,4.524,6.572,1,iron,5.817);
    panel(l+.053,r-.047,.527,p<4?5.122:5.448,6.571,cream);
    B(l+.041,.783,4.528,r-.045,1.29,4.876,wood);
    B(l-.041,-.114,4.437,r+.043,.139,4.529,stone);
    x0=r;
  }
  panel(x0,w,0,4.524,6.572,brick);
}
