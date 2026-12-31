// College north at Robert. Heritage photographs in College Street Urban
// Design Guidelines (2020), PDF p.59. Roof divisions as seen in 2025 ortho.
// 138884 joined several houses. The east theatre's long projection is a
// suspended sign. The clipped west corner is the three-storey Grant building.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,quad,rod,pole } from '../../core/geometry.js';
import { place } from '../design.js';
import { cut,entry,wall,guard,sign,intake,downlight } from '../robarts/huron-detail.js';
import { cityscapeRoof } from '../context.js';

const p=(x,y,z=0)=>new V(x,y,z);
const red=new M(0xad5039,.0215),brown=new M(0x8a523e,.0215),cream=new M(0xe7d9bb,.0212);
const buff=new M(0xad8b68,.0215), grey=new M(0x555255,.0215),black=new M(0x272a2c,.32);
const maroon=new M(0x562d32,.24),gold=new M(0xe5b952,.32),zinc=new M(0x888681,.378);
const concrete=new M(0xaea79e,.0214),sage=new M(0x566552,.28),white=new M(0xf4eedc,.23);
const orange=new M(0xc04b2e,.0218),hh=new M(0xb22022,.235),cobalt=new M(0x283f80,.28);
const v=(x,w,z,h,opt)=>cut(x,w,z,h,{trim:black,depth:.142,room:1.272,...opt});
const door=(x,w,opt)=>entry(x,w,.157,2.843,{trim:black,room:2.09,...opt});
function moulding(a,b,z,d,m){
  B(a,-d,z,b,.103,z+.119,m);
  B(a-.024,-d-.057,z+.117,b+.022,.131,z+.174,m);
}
function grant(a,b,holes) {
  wall(a,b,-.14,10.491,red,holes,302);
  for(const z of [3.597,6.743,9.849])moulding(a,b,z,z>9?.246:.099,cream);
  B(a-.034,-.143,10.449,b+.033,.133,10.583,concrete);
  B(a,-.098,.024,b,.071,.139,base);
}
const base=new M(0x877763,.0214);
function pizza(w,i){
  const holes=[];
  if(i===5)holes.push(door(w/2,1.702,{count:2,trim:sage,split:2.317}));
  else holes.push(v(w/2,w-.374,.494,2.844,{count:i===4?2:3,trim:sage,split:2.291}));
  if(i===5){
    B(.091,-.14,4.282,w-.094,.013,6.281,white);
    sign('PIZZA',w/2,-.154,5.411,w-.554,.423,cobalt);
    sign('FRESCA',w/2,-.154,4.743,w-.426,.354,hh);
  }else{
    holes.push(v(w/2,w*.557,4.318,6.13,{count:2,split:5.532,rise:.168,arch:cream}));
    for(const s of [-1,1])holes.push(v(w/2+s*w*.224,Math.min(w*.287,.88),7.347,9.433,{split:8.341,head:cream}));
  }
  grant(0,w,holes);
  B(-.031,-.289,2.87,w+.037,.013,3.418,sage);
  B(.048,-.301,2.913,w-.053,-.269,3.349,white);
  sign(i===5?'302':i===4?'PIZZA':'FRESCA PIZZA',w/2,-.318,2.993,w*.783,.249,hh);
  moulding(0,w,3.421,.341,sage);
}
function robertStreet(w){
  // North to south, facing the school and curb on Robert.
  const a=w-23.418,holes=[];
  for(const x of [a+1.282,a+3.418,a+7.129,a+9.158,a+15.627,a+17.773,a+21.376]){
    holes.push(v(x,.908,4.476,6.387,{head:cream,split:5.651}),v(x,.926,7.423,9.443,{head:cream,split:8.391}));
  }
  holes.push(door(a+1.121,1.119,{wood:true}),door(a+6.261,1.103,{wood:true}),door(a+10.837,1.123,{wood:true}));
  for(const x of [a+3.589,a+8.453,a+13.421])holes.push(v(x,1.754,.808,2.812,{count:2,split:2.378}));
  holes.push(v(w-1.683,2.837,.481,2.836,{count:3,trim:sage}));
  grant(a,w,holes);
  for(const [x,label] of [[a+1.121,'5'],[a+6.261,'3'],[a+10.837,'1']]){
    B(x-.31,-.097,2.895,x+.299,.024,3.329,black);
    sign(label,x,-.115,2.975,.247,.258,cream);
    downlight(x,-.167,3.619,2.159,1.625);
  }
  const u=a+12.173;
  for(const z of [4.094,7.147]){
    B(u-1.101,-1.083,z-.113,u+1.043,.078,z,black);
    guard(u-1.071,u+1.013,-1.049,z,.911,black,.161);
  }
  for(const s of [-.194,-.913]){
    rod(p(u+1.034,s,4.049),p(u+5.158,s,7.146),.064,black,6);
    rod(p(u+1.034,s,5.033),p(u+5.158,s,8.127),.037,black,6);
    for(let j=0;j<=14;j++) {
      const x=u+1.034+.2945*j,z=4.074+j*.218;
      pole(x,s,z,z+.989,.017,black,6);
      if(s<-.7)B(x-.144,-.956,z-.048,x+.156,-.131,z,black);
    }
  }
  B(u+5.043,-1.087,7.012,u+6.931,.079,7.157,black);
  guard(u+5.144,u+6.888,-1.039,7.153,.969,black);
  pole(a+19.823,-.116,.151,10.253,.062,zinc,8);
  B(w-3.352,-.339,2.817,w+.009,.106,3.477,sage);
  wall(0,a,-.14,6.83,brown,[v(1.848,1.231,4.211,6.138,{count:2})],5);
  B(0,-.103,6.764,a,.149,6.994,base);
}
function clay(a,b,z){
  quad(p(a,-.521,z),p(b,-.521,z),p(b,.053,z+.729),p(a,.053,z+.729),orange);
  for(let x=a+.082;x<b;x+=.189)rod(p(x,-.518,z),p(x,.046,z+.733),.042,brown,6);
  B(a,-.526,z-.121,b,.058,z,cream);
  B(a,-.051,z,b,.151,z+.728,brown);
}
function southRow(w){
  const g=4.398,bar=9.684,food=14.611;
  pizza(g,6);
  // 300 College, separate arcade bar, black sign and fluted lower panels.
  wall(g,bar,-.14,7.079,maroon,[door(g+.944,1.236,{wood:true}),
    v(g+3.346,2.92,.809,2.915,{count:3,split:2.409}),
    v(g+1.567,1.736,4.221,6.242,{count:2}),v(g+3.874,1.736,4.221,6.242,{count:2})],300);
  B(g,-.191,2.943,bar,.172,4.057,black);
  for(let j=0;j<6;j++)B(g+.187+j*.741,-.208,3.031,g+.831+j*.741,-.187,3.091,[hh,orange,gold,sage,cobalt,maroon][j]);
  sign('FREEPLAY',(g+bar)/2,-.213,3.247,3.943,.527,cream);
  for(let j=0;j<13;j++)B(g+2+j*.218,-.079,.186,g+2.047+j*.218,.065,.693,black);
  clay(g,bar,6.658);
  // 298, narrow takeaway with twin casements and a low transom.
  wall(bar,food,-.14,6.879,buff,[door(food-.897,1.244),v(bar+1.823,2.837,.443,2.939,{count:2,split:2.362}),
    v(bar+1.404,1.531,4.284,6.13,{count:2}),v(food-1.344,1.538,4.284,6.13,{count:2})],298);
  B(bar,-.144,2.979,food,.083,3.921,cream);
  sign('BAUZZA BAUZZA',(bar+food)*.5,-.163,3.212,4.213,.436,maroon);
  moulding(bar,food,6.827,.227,concrete);
  // Paired 296 and 294. Recessed glazed doors are on opposite sides of
  // the centre pier. The clerestory and tiled eave run across both units.
  const l=food,r=w,m=(l+r)/2;
  const holes=[v(l+1.901,2.978,.535,2.981,{count:2,split:2.649}),
    door(m-.811,1.137,{depth:.568}),door(m+.831,1.134,{depth:.563}),v(r-1.916,2.916,.551,2.918,{count:2,split:2.61})];
  for(let j=0;j<4;j++)holes.push(v(l+(j+.5)*(r-l)/4,1.813,4.316,6.206,{count:2,split:0}));
  wall(l,r,-.14,7.187,grey,holes,294);
  for(const [x,name,no] of [[(l+m)*.5,'ITECH MOBILE','296'],[(m+r)*.5,'VRPLAYIN','294']]){
    B(x-2.282,-.148,3.042,x+2.271,.09,3.991,black);
    sign(name,x,-.162,3.343,3.782,.391,white);
    sign(no,x,-.162,3.105,.571,.117,gold);
  }
  clay(l,r,6.673);
  for(const x of [g,bar,food,w-.135])pole(x,-.114,.172,6.609,.059,black,7);
  for(const x of [g+.926,food-.885,m-.827,m+.873])downlight(x,-.098,3.036,2.416,2.097);
}
function theatre(w){
  // Recessed face behind the hardware marquee. Straight across the back
  // of the projection, two upper windows remain visible over the canopy.
  const holes=[v(1.359,1.089,.518,3.027,{split:2.327}),
    door(w*.5,2.074,{count:2}),v(w-1.357,1.071,.523,3.025,{split:2.34})];
  wall(0,w,-.14,4.461,concrete,holes,290,2.815);
  wall(0,w,4.461,8.817,brown,[v(w*.303,1.238,4.609,7.723,{head:cream}),
    v(w*.694,1.237,4.609,7.723,{head:cream})],290,2.815);
  B(-.383,-.423,.024,w+.385,2.892,.115,concrete);
  B(-.046,-.042,4.224,w+.052,2.827,6.817,zinc);
  B(-.077,-.134,4.337,w+.084,.072,6.864,hh);
  for(let j=0;j<13;j++)B(-.051,-.164,4.368+j*.192,w+.071,-.13,4.395+j*.192,maroon);
  sign('HOME',w*.583,-.197,5.427,4.224,.986,white);
  sign('HARDWARE',w*.586,-.197,4.598,4.041,.537,gold);
  B(.161,-.192,4.837,1.246,-.139,6.201,gold);
  B(.219,-.208,4.906,1.173,-.189,6.127,hh);
  sign('HH',.696,-.216,5.231,.814,.579,white);
  for(const x of [.646,w-.653]){
    rod(p(x,.271,6.842),p(x,2.757,8.107),.032,black,7);
    downlight(x,1.107,4.22,3.401,3.882);
  }
  place(p(0,2.815),p(1,0),()=>theatreCornice(w));
  B(0,2.821,8.436,w,3.336,8.848,brown);
}
function theatreCornice(w) {
  moulding(0,w,8.151,.213,cream);
  moulding(0,w,8.649,.365,concrete);
  for(let i=.214;i<w;i+=.539)B(i-.099,-.262,8.318,i+.096,.039,8.644,base);
}
function computers(w){
  const m=w/2;
  const holes=[v(3.511,6.427,.368,3.017,{count:4,trim:zinc,split:2.583}),door(m,2.093,{count:2,depth:.591}),
    v(w-4.176,5.151,.368,3.017,{count:3,trim:zinc,split:2.58}),door(w-.842,1.198,{trim:zinc})];
  for(let j=0;j<3;j++)holes.push(v((j+.5)*w/3,w/3-.442,4.652,5.908,{count:3,trim:zinc,split:0}));
  wall(0,w,-.14,6.831,concrete,holes,288);
  wall(0,w,6.831,9.173,buff,[],288);
  B(0,-.128,3.098,w,.115,4.503,base);
  B(.834,-.216,3.302,w-.913,-.102,4.438,cobalt);
  sign('CANADA COMPUTERS',m,-.232,3.491,11.436,.731,gold);
  moulding(0,w,6.104,.096,white);
  for(const x of [5.513,10.801])B(x-.136,-.108,4.462,x+.136,.094,6.799,cream);
  for(const x of [.368,3.051,12.932,w-.347]){
    B(x-.172,-.114,7.92,x+.169,.066,9.424,cream);
    B(x-.266,-.143,8.719,x+.261,.038,9.084,concrete);
  }
  for(let i=0;i<26;i++)B(.596+i*.587,-.052,8.296,.899+i*.587,.061,8.596,base);
  moulding(0,w,9.114,.193,cream);
  B(0,.022,6.83,w,.469,9.161,buff);
  downlight(m,-.071,3.088,3.264,3.281);
}
function otherEdge(w,i){
  const holes=[];
  if(i===0||i===18||i===20||i===22){
    const doorX=i===18?w-.961:1.215;
    holes.push(door(doorX,1.176,{wood:true}));
    if(i===18)holes.push(v(4.567,5.326,.216,3.157,{count:6,grid:3}));
    const xs=i===0?[1.328,4.329]:i===20?[2.071,4.023,8.366]:i===18?[1.681,9.714,12.047]:[1.577,4.259,7.218,9.724];
    for(const x of xs)holes.push(v(x,1.157,4.131,5.914,{split:5.262,head:concrete}));
    intake(i===18?w-3.211:w-1.316,0,2.019,1.264,.939,zinc);
    downlight(doorX,-.169,3.232,2.616,1.831);
  }
  if(i===1||i===24||i===26){
    holes.push(v(w/2,1.656,4.267,5.893,{count:2,split:5.367}));
    if(i===1)holes.push(door(w*.667,1.197,{wood:true}));
  }
  const paint=i===15||i===17?buff:i===1||i===0?red:i===22?grey:brown;
  wall(0,w,-.14,6.853,paint,holes,70+i);
  B(0,-.073,6.781,w,.082,6.99,base);
  if(w>4.171) {
    pole(w-.245,-.08,.114,6.964,.067,zinc,7);
    B(0,-.05,.107,w,.058,.162,concrete);
  }
  if(i===15){
    for(const x of [4.326,12.016,19.588])B(x-.162,-.091,.133,x+.162,.167,6.772,brown);
    intake(3.134,0,2.081,1.676,1.128,zinc);
  }
}
// Unique starting coordinate of each original UTW4 edge in metres.
// Front.u runs opposite to wall()'s street-facing local x.
const starts=[[15.84,-326.19],[9.61,-326.09],[9.48,-333.84],[10.17,-333.83],[9.8,-361.88],[9.98,-364.37],
 [11.39,-366.05],[36,-366.58],[36.01,-365.83],[38.88,-365.88],[38.83,-368.99],[45.01,-369.1],
 [45.06,-366.36],[47.34,-366.4],[47.35,-365.61],[63.58,-365.89],[63.64,-341.19],[63.19,-341.19],
 [63.29,-335.36],[47.07,-335.08],[47.22,-326.31],[36.67,-326.13],[36.65,-327.41],[25.18,-327.15],
 [25.27,-326.02],[21,-325.9],[20.99,-328.28],[15.81,-328.19]];
export function robertCollege(f,z,h,points,id){
  const o=f.at(f.width,0),w=f.width;
  const i=starts.findIndex(([x,y])=>Math.hypot(o.x-x,o.y-y)<.016);
  if(i<0)throw Error('Unknown College frontage '+id+' at '+o.x+','+o.y);
  place(o,f.u.scale(-1),()=>{
    if(i===3)robertStreet(w);
    else if(i===4||i===5)pizza(w,i);
    else if(i===6)southRow(w);
    else if(i===10)theatre(w);
    else if(i===8||i===12){
      wall(0,w,-.14,4.461,concrete,[door(w*.5,1.089,{wood:true})],292);
      wall(0,w,4.461,8.821,brown,[v(w*.5,1.217,4.614,7.712,{head:cream})],292);
      theatreCornice(w);
    }else if(i===9||i===11){
      B(0,-.064,4.324,w,.083,6.857,hh);
      for(let j=0;j<13;j++)B(0,-.085,4.364+j*.191,w,.024,4.394+j*.191,maroon);
      B(w*.5-.629,-.107,4.864,w*.5+.631,-.071,6.327,gold);
      B(w*.5-.571,-.122,4.937,w*.5+.569,-.082,6.257,hh);
      sign('HH',w*.5,-.138,5.218,.981,.73,white);
    }else if(i===14)computers(w);
    else otherEdge(w,i);
  });
}
function air(x,y,w,t) {
  B(x-w,y-t,6.837,x+w,y+t,7.491,zinc);
  B(x-w-.054,y-t-.048,7.488,x+w+.046,y+t+.044,7.552,concrete);
  pole(x,y,7.552,7.633,Math.min(w,t)*.726,black,12);
  for(let j=-2;j<=2;j++)B(x-w*.687,y+j*.094,7.627,x+w*.653,y+j*.094+.022,7.646,zinc);
}
export function robertRoof(){
  // Keep the continuous municipal 6.83 m deck. The third floor on the
  // corner has a separate cap and two party walls above its neighbours.
  const ring=[[10.109,-338.464],[9.8,-361.88],[9.98,-364.37],[11.39,-366.05],[15.787,-366.145],[16.092,-338.556]];
  cityscapeRoof(ring.map(t=>p(...t)),10.462,base);
  for(const i of [4,5]){
    const a=p(...ring[i]),d=p(...ring[(i+1)%6]).sub(a);
    place(a,d.unit(),()=>{
      wall(0,d.len(),6.83,10.517,brown);
      B(0,-.08,10.474,d.len(),.094,10.591,base);
    });
  }
  B(11.172,-354.813,10.424,14.877,-348.571,11.412,brown);
  B(11.118,-354.866,11.407,14.941,-348.517,11.519,base);
  for(let j=0;j<19;j++)B(11.142,-354.731+j*.321,11.515,14.919,-354.694+j*.321,11.576,red);
  for(const x of [15.973,21.099,25.842,36.348,47.163])B(x-.089,-365.486,6.828,x+.083,-327.701,7.038,base);
  for(const [x,y,a,b] of [[17.52,-355.381,.299,.438],[17.418,-350.416,.32,.406],[24.32,-362.713,.518,.658],[31.26,-356.32,1.312,.612],[32.031,-331.878,1.321,.657],[44.217,-359.956,.742,.732],[59.293,-337.387,.553,.681],[57.738,-337.389,.586,.674]])air(x,y,a,b);
  for(const [x,y] of [[30.193,-337.118],[55.21,-337.516],[23.77,-334.338]]){
    B(x-.869,y-1.179,6.832,x+.867,y+1.172,7.063,zinc);
    B(x-.804,y-1.093,7.061,x+.801,y+1.091,7.116,new M(0x93acb2,-7));
    for(let i=-3;i<=3;i++)B(x-.831,y+i*.329,7.107,x+.832,y+i*.329+.037,7.129,black);
  }
  // The disused theatre has a framed service deck and north plant room.
  B(37.2,-335.647,6.832,46.788,-326.762,8.015,concrete);
  B(37.12,-335.722,8.013,46.868,-326.719,8.141,base);
  for(const x of [40.375,43.242])B(x-1.028,-332.781,8.128,x+1.044,-330.145,8.983,zinc);
  B(37.908,-357.08,6.839,46.267,-342.318,7.082,base);
  for(const x of [37.949,41.686,46.245])B(x-.059,-357.08,7.084,x+.062,-342.316,7.958,zinc);
  for(let j=0;j<8;j++)B(37.91,-356.873+j*2.024,7.862,46.278,-356.756+j*2.024,8.009,zinc);
}
