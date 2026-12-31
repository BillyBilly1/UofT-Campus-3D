// Dundas / Spadina south row, film #164 (146–164 s). H030–032 are
// distinct storefronts under one long three-storey brick envelope.
// They must not create three square roof caps or a fourth rear building.
import {block,scene} from '../../../engine/geometry/context.js';
import {M,v,B,quad,section,rod,pole,panel,roundel,letters,iron,zinc,tin,glass,cream,daylight,lamp} from '../spadina-south/kit.js';
import {Room} from '../buildings/interiors.js';
import {brick,concrete} from '../buildings/china-blocks.js';
import {bankXY,bankRise,retailDoors,fences,annexDepth,eastLimit as A,westLimit as B0,width as W} from './bank-plan.js';
import {bankEnvelope} from './bank-roof.js';
import {bankWindows} from './bank-windows.js';
import {coffeeSigns,pharmacySigns,smallBankSign,upperBankSign} from './bank-signs.js';

const bond=brick(0x824035),trim=brick(0x884138),sill=concrete(0xa99a86),cement=concrete(0x837970),
  gold=new M(0x9c8e77,.38),merlot=new M(0x87152d,.188),frame=new M(0x483836,.335),
  silver=new M(0xbab9ae,.457),metal=new M(0x858579,.476),white=new M(0xf3eddb,.177),
  dark=new M(0x231f20,.31),cocoa=new M(0x533228,.228),frost=new M(0xb9c7bc,.421),
  blue=new M(0x40536b,.461),pale=new M(0xccc1a5,.251),matte=new M(0x524f4a,.214),
  off=new M(0x5d5b5a,.301),char=new M(0x322c2a,.344),rubber=new M(0x343333,.091);
// The bake accepts rectangles. Keep the hundredth-radian skew by
// subdividing long walls, rather than obstructing a door with an AABB.
function barrier(l,d,r,t){
  const n=Math.max(1,Math.ceil((r-l)/2.4)),m=Math.max(1,Math.ceil((t-d)/4.3));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=l+i*(r-l)/n,b=l+(i+1)*(r-l)/n,s=d+j*(t-d)/m,h=d+(j+1)*(t-d)/m;
    const [x]=bankXY(b,h),[u]=bankXY(a,s),[,y]=bankXY(a,h),[,w]=bankXY(b,s);
    block(x,y,u,w);
  }
}
function ground(l,r,bank=false){
  const bottom=.102;
  const p=(x,y,z=bankRise(x))=>v(x,y,z);
  // Distinct east and west steps; the bank's ramp is continuous
  // and has a separate two-rise public stair near the west entrance.
  const panels=bank?[l,15.311,16.233,17.896,19.528,20.558,21.294,23.919,r]:[l,r];
  const edge=x=>bank&&x<20.558?bankRise(x):bank? .392:bankRise((l+r)*.5);
  for(let i=1;i<panels.length;i++){
    const a=panels[i-1],b=panels[i],z=edge(a),h=edge(b);
    const stair=bank&&a===21.294;
    const d=stair?-.998:bank?-1.468:-1.159;
    const top=(x,k)=>p(x,k,x===a?z:h);
    quad(top(a,d),top(b,d),top(b,1.06),top(a,1.06),sill);
    quad(p(a,d,bottom),p(b,d,bottom),top(b,d),top(a,d),cement);
    quad(top(a,d).add(v(0,0,.002)),top(b,d).add(v(0,0,.002)),
      top(b,d+.068).add(v(0,0,.002)),top(a,d+.068).add(v(0,0,.002)),metal);
    for(const x of [a,b]){
      const q=[p(x,d,bottom),top(x,d),top(x,1.074),p(x,1.074,bottom)];
      if(x===l||x===r||stair||bank&&(a===23.919||b===21.294))
        quad(...(x===a?q:q.reverse()),cement);
    }
    if(stair){
      B(a,-1.468,.096,b,d,.269,sill);
      B(a,-1.469,.248,b,-1.399,.273,gold);
      for(let k=0;k<4;k++)B(a+.013,-1.317+.039*k,.267,b-.014,-1.302+.039*k,.273,cement);
    }
    const n=Math.ceil((b-a)/1.199);
    for(let j=0;j<n;j++){
      const x=a+(b-a)*(j+.083)/n,k=edge(x);
      B(x,d+.074,k-.021,x+.012,.04,k+.002,cement);
    }
  }
}
function fence(a,b,d){
  const n=Math.ceil((b-a)/1.333),h=x=>bankRise(x);
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n,z=h(x);
    B(x-.086,d-.073,z-.014,x+.086,d+.073,z+.026,metal);
    pole(x,d,z+.018,z+1.018,.027,silver,9);
    pole(x,d,z+.027,z+.084,.046,tin,9);
  }
  for(const q of [.509,.938,1.026]){
    rod(v(a,d,h(a)+q),v(b,d,h(b)+q),q>1?.034:.021,silver,9);
    if(q>1)for(const x of [a,b]){
      rod(v(x,d,h(x)+q),v(x,d+.108,h(x)+q-.097),.032,silver,8);
      rod(v(x,d+.108,h(x)+q-.097),v(x,d+.108,h(x)+q-.377),.029,silver,8);
    }
  }
  barrier(a-.023,d-.027,b+.023,d+.055);
}
function pane(l,r,n,z,d,rail,obscure=false){
  B(l,d-.072,.036,r,d+.48,z,bond);
  B(l,d-.133,z-.022,r,d+.172,z+.048,iron);
  B(l,d-.063,3.041,r,d+.427,3.119,frame);
  for(let i=0;i<=n;i++){
    const x=l+(r-l)*i/n;
    B(x-.042,d-.046,z,x+.039,d+.097,3.068,iron);
    B(x-.019,d-.059,z+.034,x+.011,d-.045,3.034,metal);
    if(i===0)continue;
    const a=x-(r-l)/n+.037,b=x-.031;
    panel(a,b,d+.037,z+.035,3.054,glass);
    if(rail)B(a,d-.016,2.393,b,d+.049,2.44,frame);
    if(obscure){
      panel(a,b,d+.193,z+.052,2.477,frost);
      B(a,d+.059,1.218,b,d+.166,1.239,silver);
    }
  }
}
function entry([u,w,d,z,k],id){
  const l=u-w*.5,r=u+w*.5;
  const double=w>1.63,n=double?2:1;
  // The short returns are glazed and recessed, not solid posts drawn
  // over the operable leaves. Keep the three public treads uncovered.
  for(const x of [l,r]){
    B(x-.028,.027,z,x+.031,d+.14,3.133,dark);
    B(x-.034,.018,z,x+.038,.082,3.122,metal);
    B(x-.046,d-.05,z,x+.046,d+.14,3.091,frame);
    B(x-.021,.177,z+.106,x+.027,d-.082,2.386,off);
  }
  for(let i=0;i<n;i++){
    const a=l+i*w/n+.044,b=l+(i+1)*w/n-.044;
    panel(a,b,d,z+.062,2.592,glass);
    for(const x of [a,b])B(x-.041,d-.023,z,x+.043,d+.069,2.651,iron);
    B(a,d-.019,z,b,d+.026,z+.238,metal);
    B(a,d-.021,2.529,b,d+.046,2.611,frame);
    const x=i===0?b-.126:a+.126;
    rod(v(x,d-.104,z+.783),v(x,d-.104,z+1.307),.02,silver,9);
    for(const h of [.824,1.273])rod(v(x,d-.103,z+h),v(x,d+.012,z+h),.019,silver,8);
    B(a+.013,d-.012,z+1.051,b-.013,d+.006,z+1.088,cream);
    if(k==='ankang'||i===0){
      B(a+.089,d+.052,1.497,a+.327,d+.094,1.786,white);
      for(let j=0;j<5;j++)B(a+.107,d+.046,1.549+j*.037,a+.289-j*.014,d+.061,1.561+j*.037,blue);
    }
  }
  B(l,.019,3.002,r,d+.12,3.099,frame);
  B(l,d-.055,2.591,r,d+.115,3.039,dark);
  B(l,.024,2.76,r,.108,3.038,char);
  letters(id,u,.017,2.825,.421,.119,cream,1,.011);
  B(l,d-.191,z-.015,r,d+.053,z+.011,silver);
  for(let i=0;i<4;i++)B(l+.05,d-.111-.038*i,z+.003,r-.051,d-.096-.038*i,z+.013,iron);
  B(l+.171,.36,2.981,r-.17,.51,3.005,daylight);
  lamp(u,.45,2.867,2.31,1.798,0xffe4ce);
  barrier(l-.047,d-.012,r+.048,1.37);
}
function terminal(l,r,n){
  const x=(l+r)*.5,t=n?.412:.393;
  B(l,.083,t,r,.571,2.911,off);
  B(l+.038,.061,t+.061,r-.039,.089,2.873,silver);
  B(l+.093,.027,t+.339,r-.087,.06,2.267,dark);
  B(l+.081,.017,2.336,r-.077,.062,2.761,n?merlot:metal);
  if(n)smallBankSign(x-.124,-.005,2.429);
  B(l+.117,-.087,1.133,r-.111,.05,1.196,zinc);
  B(x-.217,-.07,1.554,x+.218,.034,1.912,blue);
  for(const s of [-1,1])for(let j=0;j<4;j++){
    const a=x+s*.257,b=1.574+j*.089;
    B(a-.02,-.034,b,a+.02,.02,b+.028,cream);
  }
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const a=x-.071+k*.063,b=1.28+j*.048;
    B(a,-.019,b,a+.039,.034,b+.026,k===2&&j===0?merlot:metal);
  }
}
function counter(){
  ground(B0,W-.038,true);
  new Room(B0+.148,W-.249,.887,1,.392).furnish('cibc');
  for(const [l,r] of [[B0,14.651],[19.66,20.128],[24.926,25.218]])B(l,0,.029,r,1.312,3.744,bond);
  B(B0,0,3.081,W,.37,3.74,trim);
  B(14.633,-.076,3.076,19.669,.105,3.742,merlot);
  B(20.109,-.081,3.076,24.946,.102,3.742,merlot);
  pane(14.658,15.277,1,.571,.121,false);
  terminal(15.287,16.498,0);
  pane(16.517,17.649,1,.563,.135,true);
  terminal(17.664,19.037,1);
  pane(19.065,19.64,1,.569,.143,false);
  pane(20.151,21.584,1,.584,.101,true);
  entry(retailDoors[3],'483');
  pane(23.648,24.91,1,.563,.103,true);
  pane(25.249,W-.059,1,.451,.121,false,true);
  section(v(W,0),v(W,3.251),w=>{
    B(0,-.105,3.666,w,.145,3.758,cream);
    B(.029,-.056,3.027,w,.158,3.688,merlot);
    pane(.014,2.664,2,.478,.107,false,true);
    B(2.673,0,.052,w,.441,3.066,bond);
    smallBankSign(.894,-.071,3.224);
    letters('Banking Centre',2.334,-.075,3.301,.852,.081,cream,1,.009);
    letters('483',2.901,-.006,1.722,.169,.087,cream,1,.009);
  });
  for(const x of [14.244,19.764,24.994]){
    B(x,-.054,1.084,x+.153,.014,1.424,pale);
    roundel(x+.078,-.062,1.258,.051,blue,14);
  }
  for(const [l,r] of [[B0,21.571],[23.659,26.691]])barrier(l,.031,r,1.32);
  upperBankSign();
}
// 159 s. The sheets, price panels and the lidded dispenser are
// recognizable at the right end of the coffee shop. Sizes are estimated
// from the brick piers. No fabricated prices, services or numbers.
function sheet(x,d,z,w,h,ink,heading=merlot,paper=white){
  B(x-w*.5,d,z,x+w*.5,d+.009,z+h,paper);
  B(x-w*.416,d-.004,z+h*.806,x+w*.436,d+.001,z+h*.924,heading);
  for(let j=0;j<7;j++){
    const left=x-w*.397,r=x+w*[.309,.241,.376,.287,.329,.266,.199][j];
    B(left,d-.004,z+h*(.699-.095*j),r,d+.002,z+h*(.725-.095*j),ink);
  }
}
function retailNotices(){
  // Pharmacy. The right sheet sits in front of the glazing on a wire
  // easel. Keep the assembly behind the outside rail, off the door centre.
  B(11.008,.112,.548,11.58,.147,2.288,pale);
  sheet(11.298,.094,1.66,.512,.553,blue,merlot);
  sheet(11.296,.096,1.073,.518,.541,blue,blue);
  B(11.041,.093,.789,11.563,.104,.973,blue);
  B(11.087,.089,.854,11.458,.097,.89,cream);
  for(const a of [13.533,13.902]){
    rod(v(a,-.69,.286),v(a,-.421,1.537),.014,silver,7);
    rod(v(a,-.226,.287),v(a,-.43,1.489),.014,silver,7);
  }
  B(13.445,-.541,.745,13.984,-.467,1.493,dark);
  sheet(13.714,-.55,.794,.483,.665,blue,blue);
  B(13.422,-.606,.716,14.013,-.398,.752,silver);
  barrier(13.446,-.686,13.984,-.223);
  // 479. Two distinct notices on the glass, below the illuminated strip.
  sheet(9.354,.744,1.136,.441,.937,dark,blue);
  sheet(9.879,.749,1.59,.442,.673,dark,merlot);
  sheet(9.852,.749,.72,.337,.765,merlot,blue,new M(0xd1797a,.38));
  B(10.454,-.081,1.072,10.684,.041,1.534,tin);
  B(10.477,-.096,1.112,10.65,-.079,1.319,white);
  roundel(10.566,-.109,1.413,.067,blue,12);
  // A-frame sign at the shop edge. Both feet make contact with the step.
  const plate=(d,z)=>v(7.782,d,z);
  for(const a of [7.489,8.073]){
    for(const end of [-.99,-.388])
      rod(v(a,end,.263),v(a,-.64,1.614),.026,silver,8);
    rod(v(a,-.817,.893),v(a,-.487,.893),.019,metal,6);
    B(a-.032,-1.018,.259,a+.033,-.964,.298,dark);
    B(a-.032,-.418,.26,a+.033,-.359,.298,dark);
  }
  B(7.484,-.686,1.577,8.081,-.59,1.626,silver);
  section(plate(-.702,0).add(v(-.281,0)),plate(-.702,0).add(v(.281,0)),w=>{
    B(0,-.082,.574,w,-.016,1.563,metal);
    sheet(w*.5,-.094,.599,w-.042,.928,dark,merlot);
  });
  B(8.213,-.654,.262,8.68,-.241,1.06,off);
  B(8.176,-.684,.971,8.709,-.235,1.11,merlot);
  B(8.236,-.666,.523,8.646,-.641,.942,white);
  B(8.247,-.672,.859,8.622,-.663,.91,merlot);
  barrier(7.479,-1.02,8.711,-.237);
}
function care(){
  ground(A,B0);
  new Room(10.874,14.066,.894,1,.283).furnish('ankang');
  B(A,0,.038,9.008,1.025,3.745,bond);
  B(10.274,0,.044,10.974,1.08,3.745,trim);
  B(13.957,0,.049,B0,1.034,3.745,bond);
  B(9.008,.713,3.051,13.973,.975,3.744,trim);
  B(10.209,.827,.143,10.487,7.73,3.326,dark);
  B(8.694,1.096,.068,9.11,7.73,3.477,cement);
  B(8.88,1.02,3.254,10.479,7.742,3.767,cream);
  for(let i=0;i<10;i++){
    B(9.017,1.702+i*.295,.095,10.232,1.998+i*.295,.412+i*.159,cement);
    B(9.022,1.701+i*.295,.394+i*.159,10.237,1.741+i*.295,.416+i*.159,zinc);
  }
  entry(retailDoors[1],'479');entry(retailDoors[2],'481');
  pane(10.98,11.619,1,.484,.18,true);
  pane(13.303,13.938,1,.434,.181,true);
  retailNotices();
  pharmacySigns();
  for(const [l,r] of [[A,9.013],[10.263,11.616],[13.31,B0]])barrier(l,.038,r,1.37);
}
function cafe(){
  ground(.055,A);
  new Room(.201,A-.084,.87,1,.263).furnish('tim');
  B(0,0,.016,.273,3.263,3.773,bond);
  B(.265,.081,3.046,A,.603,3.744,bond);
  B(4.661,0,.022,5.047,1.032,3.744,bond);
  B(8.184,0,.018,A,1.242,3.744,bond);
  B(.213,.021,3.397,2.632,3.28,3.799,bond);
  entry(retailDoors[0],'477');
  pane(.26,1.664,1,.474,.145,false,true);
  pane(3.624,4.651,1,.441,.188,true);
  pane(5.061,8.171,3,.454,.132,true);
  // Window vinyl, breakfast cards and the narrow number panel beside
  // the entrance. Short-lived promotional text is not reconstructed.
  letters('475',.951,.119,2.015,.334,.128,iron,1,.009);
  for(const [x,z,r] of [[4.119,2.201,.333],[6.458,1.894,.428]]){
    roundel(x,.091,z,r,pale,22);
    roundel(x,.085,z+.032,r*.613,cocoa,20);
    roundel(x-.037,.082,z+.099,r*.41,new M(0xb77d49,.223),20);
    for(let i=0;i<4;i++)roundel(x-r*.277+.052*i,.079,z+.14-.061*(i%2),.021,cream,7);
  }
  // Counter, recessed base and display tray behind the three panes.
  B(5.113,.754,.312,8.167,1.218,.689,cocoa);
  B(5.099,.644,.667,8.17,1.224,.722,metal);
  B(5.091,.625,.668,8.17,.651,.717,dark);
  for(const [l,r] of [[5.271,5.936],[6.298,6.93],[7.34,7.964]]){
    B(l,.747,.722,r,1.118,.747,tin);
    B(l,.733,.731,r,.769,.776,silver);
    B(l,.751,.742,l+.02,1.12,.774,silver);
    B(r-.021,.752,.742,r,1.121,.774,silver);
    const x=(l+r)/2;
    rod(v(x,.91,.746),v(x,.91,.932),.052,merlot,14,.077);
    pole(x,.91,.932,.953,.081,white,14);
    pole(x,.91,.952,.967,.066,cream,14);
    B(x-.038,.842,.827,x+.039,.857,.847,cream);
  }
  coffeeSigns();
  barrier(0,.014,1.678,1.375);
  barrier(3.626,.032,A,1.375);
}
export function bankParcel(k){
  const from=bankXY(0,0),to=bankXY(W,0),first=scene.v.length;
  section(v(...from),v(...to),()=>{
    if(k==='cibc'){
      bankEnvelope();bankWindows();counter();
      barrier(.041,1.197,W-.032,annexDepth-.018);
    }else if(k==='ankang')care();
    else cafe();
    for(const [l,r,d] of fences)if((l<A?'tim':l<B0?'ankang':'cibc')===k)fence(l,r,d);
  });
  // Each pointed leaf in the counter interiors terminates in a fan.
  // Keep its triangles and remove only the collapsed half of the final quads.
  let next=first;
  for(let i=first;i<scene.v.length;i+=3){
    const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
    if(b.sub(a).cross(c.sub(a)).len()===0)continue;
    if(i!==next)for(let j=0;j<3;j++)scene.v[next+j]=scene.v.at(i+j);
    next+=3;
  }
  scene.v.length=next;
  // Original tags draw one trim plus five, two and three blind
  // variations respectively on each floor. Preserve following lots.
  for(let i=0;i<({cibc:12,ankang:6,tim:8})[k];i++)scene.gen.sample();
}
