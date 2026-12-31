// 398 Spadina. A September 2025 street photograph of the Nassau return
// shows painted lap siding, grey upper boards, a barred sash, black service
// doors and an external lantern. The cosmic painting here is original.
// Both businesses are listed in the city register. Unit 2's exact entrance
// is unconfirmed, so it appears on the shared directory only.
import {v,B,M,stile,rail,rod,tri,pipe,paint,ink,iron,zinc,lit,cream,brass,ash,
  glass,line,panel,ellipse,arc,ring,casing,ledge,side,under} from './detail.js';
import {sash} from './upper.js';
const cladding=new M(0x41424b,.0218),blue=new M(0x5089b3,.0218),
  night=new M(0x413052,.0218),orchid=new M(0x864f87,.0218),
  violet=new M(0x664c8f,.0218),coral=new M(0xce653e,.0218),
  amber=new M(0xe69350,.0218),tan=new M(0xf4cc8c,.0218);
function screen(c){
  const l=c-.554,r=c+.554;
  B(l,.024,.154,r,.104,2.383,ink);
  casing(l+.024,r-.024,-.046,.149,2.382,iron,.068);
  panel(l+.086,r-.086,.013,.213,2.286,cladding);
  B(l,-.064,.129,r,.246,.165,zinc);
  B(l+.208,-.045,1.114,l+.23,.016,1.725,iron);
  for(const z of [1.139,1.7])B(l+.187,-.028,z,l+.245,.029,z+.023,iron);
  const x=c+.261;
  B(x-.086,-.049,2.584,x+.086,.027,2.879,iron);
  B(x-.029,-.192,2.812,x+.031,-.03,2.875,iron);
  pipe(x,-.195,2.638,2.84,.081,lit.white,8);
  pipe(x,-.195,2.833,2.904,.111,leadGrey,8);
  pipe(x,-.195,2.624,2.66,.088,iron,8);
}
const leadGrey=new M(0x3e4041,.436);
function sky(a,b,i){
  const c=(a+b)*.5;
  const width=b-a;
  panel(a,b,-.002,.215,3.321,blue);
  const colours=i?[night,violet,coral,amber]:[night,orchid,violet,coral];
  for(let k=0;k<4;k++){
    const d=-.006-k*.002;
    const lo=1.048-.202*k;
    const p=(j,z)=>v(a+width*j/15,d,z);
    for(let j=0;j<15;j++){
      const h=s=>lo+.139*Math.sin(s*.622+i*2+k*.417)+.094*Math.cos(.67*s);
      tri(p(j,.211),p(j+1,.211),p(j+1,h(j+1)),colours[k]);
      tri(p(j,.211),p(j+1,h(j+1)),p(j,h(j)),colours[k]);
    }
  }
  const x=c+(i?-.226:.181),z=i?1.917:1.799;
  ellipse(x,-.012,z,1.511,1.511,night,21);
  ellipse(x,-.015,z,1.338,1.338,i?coral:orchid,23);
  ellipse(x+.139,-.018,z+.089,1.033,1.033,i?amber:violet,21);
  arc(x,-.023,z,1.241,.257,.044,tan,29,2.833,6.617);
  arc(x,-.024,z,1.049,.39,.027,coral,27,3.739,6.538);
  for(const [u,h,s]of [[-.372,2.823,.047],[-.216,1.24,.027],[.104,2.73,.036],[.334,1.617,.049],[.392,2.352,.032],[-.327,2.144,.031]]){
    const x=c+u*width;
    for(const sign of [-1,1])tri(v(x-s,-.032,h),v(x+s,-.032,h),v(x,-.032,h+sign*s*2),tan);
  }
}
export function cosmo(w,h){
  const corner=3.314;
  // The front counter already occupies this corner. Close the short return
  // with its own shallow sill, without putting a second counter through it.
  panel(0,corner,0,0,.507,ink);
  panel(0,corner,.021,.507,2.713,glass);
  for(const x of [.043,1.077,2.161,corner-.051])
    B(x-.041,-.039,.453,x+.042,.145,2.746,iron);
  for(const z of [.466,2.248,2.671])rail(0,-.053,z,corner,.163,z+.069,ink);
  B(0,-.132,2.713,corner,.139,3.323,cladding);
  line('COSMO',1.651,-.143,3.043,1.891,.321,lit.white,1,.012);
  B(corner-.037,-.104,.151,corner+.047,.095,3.404,leadGrey);
  for(const x of [8.188,13.539])screen(x);
  for(const [a,b,j] of [[corner,7.634,0],[8.742,12.985,1],[14.093,w,2]]){
    panel(a,b,0,0,.216,ink);
    if(j===2)panel(a,b,0,.216,3.321,night);
    else sky(a,b,j);
    for(let z=.244;z<3.249;z+=.217)panel(a,b,-.036,z,z+.012,cladding);
  }
  for(const x of [8.188,13.539]){
    panel(x-.554,x+.554,0,2.383,3.321,blue);
    for(let z=2.414;z<3.249;z+=.217)panel(x-.554,x+.554,-.018,z,z+.012,cladding);
  }
  ring(4.206,-.051,3.163,.079,.079,ink,.012,13);
  ring(4.202,-.052,3.163,.037,.038,ink,.011,9);
  line('COSMOCAFEBAR',5.531,-.052,3.165,2.316,.144,ink,1,.009);
  sash(0,3.045,3.321,h,cladding,'w',ink,iron);
  panel(3.045,10.815,0,3.321,h,cladding);
  sash(10.815,12.979,3.321,h,cladding,'w',iron,zinc);
  panel(12.979,w,0,3.321,h,cladding);
  for(let z=3.336;z<h-.084;z+=.193){
    for(const [a,b]of [[0,.729],[2.316,11.226],[12.568,w]])
      B(a,-.027,z,b,.011,z+.019,ink);
  }
  for(let u=11.23;u<12.616;u+=.137)stile(u-.011,-.102,3.931,u+.011,-.073,5.991,zinc);
  for(const z of [3.959,4.927,5.94])B(11.196,-.11,z,12.611,-.071,z+.034,leadGrey);
  for(const u of [3.55,12.936]){
    B(u-.083,-.133,3.421,u+.081,.049,3.579,iron);
    rod(v(u,-.136,3.538),v(u+.372,-.241,4.166),.012,iron,5);
  }
  pipe(w-.081,-.087,.164,h,.061,leadGrey,8);
  ledge(0,w,.237,h-.185,.184,leadGrey);
  return true;
}
