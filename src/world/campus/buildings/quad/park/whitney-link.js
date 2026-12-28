// Between Whitney's second cross wing and the west curtain of the
// Macdonald galleries. The south view is almost entirely transparent.
// Seven bright vent heads show up on both aerials. The 2015 and 2023
// height samples put the actual roof below the Macdonald parapet.
import { M,v,Z,group,plate,quad,tri,rod,segment,metal,aluminium,emitter } from '../../park-east/common.js';
const bronze=new M(0x6e756c,.4),alder=new M(0x827965,.0218),
  dark=new M(0x373a37,.42),glass=new M(0x9ac5c2,-6),lintel=new M(0xc2beb2,.0216),
  sill=new M(0xa5a491,.0216),wire=new M(0x454f4d,.46),zinc=new M(0x828d86,.52),
  white=new M(0xc5c6c0,.48),deck=new M(0x464849,.0219),
  weld=new M(0x676968,.0219),pale=new M(0xb6bbb0,.0214),lit=new M(0xfff0c8,1.51),
  clamp=new M(0x6b736d,.51),black=new M(0x303439,.36);
const side=segment([1140.357,-81.829],[1177.571,-81.511]);
const L=side.width,W=3.879;
const roof=x=>6.967+.379*x/L;
const at=(x,d,z)=>side.at(x,roof(x)+z,-d);
function box(a,b,d,t,z,h,m){
  const l=at(a,d,z),r=at(b,d,z),u=at(a,t,z),w=at(b,t,z),
    L=at(a,d,h),R=at(b,d,h),U=at(a,t,h),T=at(b,t,h);
  quad(l,L,R,r,m);quad(w,T,U,u,m);
  quad(u,U,L,l,m);quad(r,R,T,w,m);
  quad(L,U,T,R,m);quad(r,w,u,l,m);
}
function screen(m,d,s){
  const span=(a,b,z,h,x,y,mat)=>box(a,b,Math.min(d+s*x,d+s*y),Math.max(d+s*x,d+s*y),z,h,mat);
  span(.024,L-.016,-3.628,-3.132,-.174,.242,sill);
  span(.017,L-.011,-3.631,-3.56,-.218,.101,bronze);
  span(.013,L-.016,-3.102,-3.003,-.092,.173,zinc);
  span(.023,L-.007,-.289,-.117,-.147,.34,bronze);
  span(.009,L-.008,-.132,-.038,-.172,.213,zinc);
  span(.003,L-.008,-.045,.017,-.206,.327,white);
  for(const z of [-2.348,-.402])span(.018,L-.037,z,z+.076,-.066,.147,bronze);
  for(const z of [-3.111,-2.341,-.441])span(.019,L-.018,z,z+.026,-.082,.086,white);
  // One continuous rail, carried on a leg fixed to every second
  // bronze frame, reads through both the north and south windows.
  rod(at(.02,d+s*.298,-2.212),at(L-.03,d+s*.298,-2.212),.044,alder,8);
  rod(at(.021,d+s*.288,-2.312),at(L-.018,d+s*.288,-2.312),.019,iron,6);
  for(let i=0;i<29;i++){
    const a=L*i/29,b=L*(i+1)/29;
    const point=(x,z)=>at(x,d+s*.036,z);
    for(const [h,t] of [[-3.078,-2.316],[-2.31,-.407],[-.411,-.269]]){
      const p=[point(a,h),point(a,t),point(b,t),point(b,h)];
      quad(...(s>0?p:p.reverse()),glass);
    }
    span(a-.047,a+.046,-3.137,-.131,-.097,.122,zinc);
    span(a-.034,a+.033,-3.124,-.183,-.123,-.087,white);
    if(i%2===0){
      rod(at(a,d+s*.285,-2.383),at(a,d+s*.285,-2.207),.023,zinc,6);
      rod(at(a,d+s*.11,-2.371),at(a,d+s*.29,-2.371),.023,zinc,6);
    }
    if([3,11,18,26].includes(i)){
      span(a-.113,a+.136,-3.632,-.099,-.191,.129,bronze);
      span(a-.099,a+.129,-3.41,-.108,-.199,-.158,pale);
      for(const z of [-3.321,-.439])span(a-.113,a+.144,z,z+.147,-.204,-.187,clamp);
    }
    if(i%3===0)span(a-.01,a+.011,-3.637,-3.142,-.181,-.161,dark);
  }
}
const iron=new M(0x58645e,.5);
function hood(x,w,y,t,h){
  const a=x-w/2,b=x+w/2;
  box(a-.088,b+.086,y-.066,t+.069,-.051,.112,black);
  box(a,b,y,t,.106,h,white);
  const n=Math.floor((h-.136)/.084);
  for(let i=0;i<n;i++){
    const z=.143+i*.084;
    for(const q of [y,t])box(a+.069,b-.071,q-.023,q+.023,z,z+.041,wire);
    for(const u of [a,b])box(u-.021,u+.021,y+.094,t-.091,z,z+.041,wire);
  }
  box(a-.061,b+.06,y-.064,t+.065,h-.012,h+.092,white);
  box(a+.011,b-.018,y+.008,t-.009,h+.081,h+.127,pale);
}
function linkEnds(){
  for(const [x,s] of [[.173,1],[L-.186,-1]]){
    const c=x-.089,e=x+.089;
    box(c-.018,e+.018,-.19,W+.19,-3.748,.142,dark);
    box(c-.037,e+.037,.314,W-.316,-3.271,-.447,sill);
    box(c-.052,e+.052,.469,W-.48,-3.202,-.577,wire);
    box(c-.073,e+.073,.568,W-.578,-3.109,-.712,bronze);
    const u=x+s*.178;
    for(const a of [.653,1.958]) {
      quad(at(u,a,-3.054),at(u,a+1.218,-3.054),at(u,a+1.218,-.824),at(u,a,-.824),glass);
      for(const t of [a,a+1.184])box(u-.037,u+.037,t,t+.053,-3.064,-.82,zinc);
      for(const z of [-2.037,-1.621])box(u-.023,u+.024,a,a+1.21,z,z+.049,lintel);
    }
    for(const d of [.184,W-.198]) {
      box(x-.196,x+.197,d-.151,d+.156,-3.792,.171,sill);
      box(x-.231,x+.232,d-.121,d+.125,-3.674,.148,pale);
    }
  }
}
export function skybridge(){
  group('Whitney Block / glazed passage to Macdonald Block');
  box(.041,L-.048,.097,W-.097,-3.639,-3.087,lintel);
  box(.027,L-.054,.187,W-.183,-3.087,-3.059,sill);
  box(.036,L-.011,.031,W-.029,-.312,-.098,pale);
  box(.031,L-.021,.007,W-.006,-.096,-.068,deck);
  for(let k=0;k<24;k++){
    const x=.14+1.537*k;
    box(x,x+.029,.095,W-.108,-.069,-.046,weld);
    box(x,x+.021,.136,W-.131,-3.061,-3.056,dark);
  }
  for(const x of [2.277,7.614,13.108,18.622,24.125,29.673,35.149]){
    box(x-.093,x+.092,.178,W-.174,-.381,-.309,bronze);
    box(x-.064,x+.062,.837,W-.838,-.412,-.371,lit);
    box(x-.181,x+.192,.063,W-.081,-3.682,-3.599,sill);
    box(x-.117,x+.118,.263,W-.265,-3.701,-3.666,wire);
    emitter(at(x,W*.5,-.535),4.318,14,0xffdfa7);
  }
  for(const d of [.452,1.149,2.718,3.42])box(.025,L-.018,d-.013,d+.014,-3.661,-3.639,bronze);
  screen(0,0,1);
  screen(1,W,-1);
  hood(1.469,1.284,1.259,2.873,.518);
  hood(3.488,1.228,1.219,2.846,.499);
  for(const x of [9.593,19.206,28.934])hood(x,1.531,1.152,2.836,.728);
  hood(34.064,1.179,.78,2.226,.494);
  hood(36.016,1.123,.748,2.224,.514);
  linkEnds();
}
