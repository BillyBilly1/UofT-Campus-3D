// Two four-leaf revolving doors at CF Patio. #184 shows the separate
// push panel on the right, an exit leaf between the drums, the safety
// dots and a continuous fascia placed behind the projecting sign.
import {v,M,B,quad,tri,span,group,bay,steel,aluminium,nickel,white,brass,
        curtain,led,tube,pole,type,emitter,TAU,plate} from './construction.js';
import {fasciaX as x,centreY as y,drumX,drumOffset,drumRadius as R,jamb,sideHinge} from './patio-plan.js';
import {lowCourt} from './patio-grade.js';
import {cross} from './south-plan.js';
const z=lowCourt,[,bottom,,top]=cross,head=z+2.365;
const inox=new M(0x979b98,.51),tin=new M(0xd7d9d3,.463),shell=new M(0xc3c4be,.382),
  rubber=new M(0x242527,.305),matte=new M(0x383933,.287),clear=new M(0x90a9a6,-8.11),
  pane=new M(0x87a2a9,-8.365),blue=new M(0x185884,.343),cyan=new M(0x98d7e2,.39),
  pool=new M(0x1c4a61,.357),black=new M(0x191d1c,.369),gold=new M(0xdaba37,.352),
  bulb=new M(0xffefd4,1.47),shadow=new M(0x484448,.35);
function drum(sign){
  const X=drumX,Y=y+sign*drumOffset;
  pole(X,Y,z-.053,z+.022,R+.046,inox,48);
  pole(X,Y,z+.023,z+.029,R-.023,matte,48);
  pole(X,Y,z+.028,z+.034,R-.067,rubber,48);
  pole(X,Y,z+.017,head,.046,inox,14);
  pole(X,Y,head-.128,head+.165,R+.057,tin,46);
  pole(X,Y,head-.137,head-.127,R+.033,steel,48);
  pole(X,Y,head-.143,head-.137,R-.034,shadow,48);
  for(let j=0;j<4;j++){
    const a=Math.PI/4+j*TAU/4+(sign>0?.054:-.021);
    const f=bay([X,Y],[X+Math.cos(a)*(R-.031),Y+Math.sin(a)*(R-.031)]);
    f.front(.061,R-.057,-.007,z+.133,head-.192,clear);
    f.front(R-.057,.061,.009,z+.133,head-.192,pane);
    f.box(R-.071,-.038,z+.046,R-.029,.041,head-.148,black);
    f.box(R-.077,-.024,z+.048,R-.059,.026,head-.155,inox);
    f.box(.012,-.036,z+.054,R-.035,.035,z+.138,rubber);
    f.box(.017,-.029,head-.208,R-.036,.041,head-.157,steel);
    f.box(.071,-.062,z+.936,R-.097,-.029,z+.963,steel);
    f.box(.054,-.026,z+.943,.116,.008,z+.985,shell);
    const p=f.p(.736,-.241,head-.154);
    pole(p.x,p.y,head-.169,head-.142,.039,bulb,10);
  }
  for(const h of [-Math.PI*.5,Math.PI*.5]){
    const pos=t=>[X+R*Math.cos(t),Y+R*Math.sin(t)];
    for(let j=0;j<=16;j++){
      const a=h-.861+j*1.722/16,p=pos(a),b=pos(a+1.722/16);
      if(j===0||j===16){
        pole(...p,z+.024,head-.136,.031,inox,12);
        pole(...p,z+.037,z+.163,.041,rubber,10);
      }
      if(j===16)break;
      curtain(p,b,z+.051,head-.146,pane);
      curtain(b,p,z+.052,head-.146,clear);
      tube(v(...p,z+.089),v(...b,z+.089),.039,steel,7);
      tube(v(...p,head-.157),v(...b,head-.157),.018,steel,7);
      if(j%2===0)tube(v(...p,z+.99),v(...b,z+.99),.007,shell,5);
    }
  }
}
function service(sign){
  const outer=y+sign*sideHinge,inner=y+sign*jamb;
  for(const [i,t]of [outer,inner].entries()){
    const f=bay([x,t],[x-(i===0?1.071:.877),t+sign*(i===0?-.024:.017)]),w=f.n;
    f.box(0,-.036,z+.013,w,.041,z+.131,tin);
    f.box(.018,-.043,head-.164,w,.037,head-.067,inox);
    f.box(w-.051,-.027,z+.023,w,.025,head-.066,inox);
    f.box(-.016,-.037,z+.027,.041,.034,head-.067,tin);
    f.front(.029,w-.042,-.012,z+.126,head-.153,clear);
    f.front(w-.042,.029,.009,z+.133,head-.153,pane);
    f.box(.097,-.085,z+.941,w-.102,.078,z+.989,inox);
    f.box(w-.181,-.071,z+.86,w-.129,.058,z+1.146,steel);
    if(!i){
      f.box(.088,-.018,z+.681,.416,.017,z+.941,blue);
      f.box(.163,-.026,z+.643,.337,.023,z+.683,inox);
      f.box(.154,-.018,z+1.671,.491,.018,z+1.869,pool);
      // White circle, slanted back, seat and footrest on the push panel.
      const pp=(t,h)=>f.p(t,sign*.025,z+h);
      for(let k=0;k<14;k++){
        const x0=.223+.056*Math.cos(.617+k*.347),x1=.223+.056*Math.cos(.617+(k+1)*.347);
        tube(pp(x0,.759+.057*Math.sin(.617+k*.347)),pp(x1,.759+.057*Math.sin(.617+(k+1)*.347)),.008,white,5);
      }
      const line=[[.213,.898],[.234,.808],[.307,.807],[.342,.742],[.369,.76]];
      for(let k=1;k<line.length;k++)tube(pp(...line[k-1]),pp(...line[k]),.009,white,6);
      for(let k=0;k<24;k++){
        const p=a=>pp(.311+.095*Math.cos(a),1.224+.095*Math.sin(a));
        tri(pp(.311,1.224),p(k*TAU/24),p((k+1)*TAU/24),gold);
        tri(pp(.311,1.224),p((k+1)*TAU/24),p(k*TAU/24),gold);
      }
      f.box(.231,-.031,z+1.218,.391,.03,z+1.238,black);
    }
    B(x-.064,t-.052,z-.072,x+.075,t+.057,head+.117,shell);
    B(x-.098,t-.064,z+.024,x+.098,t+.061,z+.131,inox);
    B(x-.087,t-.037,head-.17,x+.23,t+.034,head-.089,steel);
  }
  for(const d of [3.108,3.183]){
    const t=y+d*sign;
    B(x-.058,t-.031,z-.027,x+.047,t+.038,head,shell);
    B(x-.08,t-.047,z+.939,x-.049,t+.047,z+1.026,blue);
  }
  B(x-.093,Math.min(outer,y+sign*4.61),z-.043,x+.19,Math.max(outer,y+sign*4.61),head,shell);
  B(x-.041,Math.min(outer,y+sign*3.17),z-.043,x+.087,Math.max(outer,y+sign*3.17),z+.012,steel);
}
function signs(){
  span([x,top],[x,bottom],w=>{
    B(0,-.19,head,w,.186,head+.211,tin);
    B(0,-.248,head+.207,w,.201,3.22,cyan);
    type('Welcome to the',w*.204,-.261,2.77,2.318,.225,pool,0,.022);
    type('CF',w*.387,-.272,2.739,.681,.414,pool,2,.033);
    type('PATIO',w*.576,-.264,2.749,2.288,.487,pool,0,.023);
    type('CF',w*.871,-.268,2.937,.337,.192,pool,2,.029);
    type('Meet you there',w*.872,-.268,2.611,1.719,.183,black,1,.018);
    B(0,-.151,3.217,w,.239,3.791,steel);
    B(w*.5-.169,-.217,head-.066,w*.5+.169,-.089,head+.089,black);
  });
  span([x+.306,bottom],[x+.306,top],w=>{
    B(0,-.118,head+.154,w,.15,3.688,shadow);
    type('James Street',w*.555,-.121,2.97,2.777,.232,white,0,.028);
    type('EXIT',w*.291,-.128,2.97,.605,.194,led,1,.024);
  });
  // The letters are fixed to the leading edge of the canopy, ahead
  // of the projecting triangular rafters.
  span([1485.474,top],[1485.474,bottom],w=>{
    B(.328,-.091,3.827,w-.296,.135,3.906,steel);
    B(.363,-.077,3.527,w-.318,.116,3.566,steel);
    type('CF',1.129,-.149,3.756,.654,.367,bulb,2,.053,steel);
    type('Toronto Eaton Centre',w*.567,-.151,3.751,7.079,.406,bulb,1,.069,shadow);
    for(let j=0;j<8;j++){
      const t=.377+j*1.197;
      B(t-.019,.061,3.504,t+.027,.104,4.079,inox);
      B(t-.047,.031,3.936,t+.054,.138,4.032,nickel);
    }
  });
  emitter(v(x-.814,y,3.532),4.78,5.671,0xeee0c4,4);
}
export function patioGates(){
  group('James Street • CF Patio pair of rotating doors and accessible leaves');
  for(const sign of [-1,1]){drum(sign);service(sign)}
  signs();
}
