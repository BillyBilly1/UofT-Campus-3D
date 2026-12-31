// Toronto Kensington Market HCD volume 2, pages 113 and 116. Restored
// offsets follow the city survey, with separate frontage additions at
// 33 and 35, and a true residential parlour at 31. Individual stock,
// setbacks above the additions, pitch and stair dimensions are estimates.
import {vintageDoors as doors} from '../../../simulation/kensington-heritage.js';
import {block} from '../../../engine/geometry/context.js';
import {M,B,v,panel,quad,pole,rod,letters,iron,oak,cream,cast,zinc,slate,red,
  tin,daylight,glass,windowGlass,roundel} from './kit.js';
import {chamber,surround,curved,springDoor,redOak} from './joinery.js';
import {portal} from './display.js';
import {displayGoods} from './vintage-goods.js';

const brick=new M(0x954432,.0215), weather=new M(0xa86044,.0215),
  snow=new M(0xebe6d9,.0215), green=new M(0x259052,.19),
  blue=new M(0x639aab,.0215), teal=new M(0x78bacd,.217),
  lime=new M(0x299745,.0215), spruce=new M(0x175f38,.19),
  ochre=new M(0xe2ac3c,.173), shade=new M(0x28282e,.17),
  bark=new M(0x9d7855,.0218), paper=new M(0xedeae0,.15);
function stop(no,l,r,a,b){
  const {x0,y0,c,s}=doors[no];
  block(x0+c*l-s*a,y0+s*r+c*a,x0+c*r-s*b,y0+s*l+c*b);
}
function step(no){
  const {u,w,d,z,n,rise,tread,pad}=doors[no];
  if(!n)return;
  const l=u-w*.5-.082,r=u+w*.5+.082,side=no===29||no===31?paper:no===27?shade:iron;
  const top=no===31||no===33?cast:no===27?cast:slate;
  for(let i=0;i<n;i++){
    const a=-pad-(n-1-i)*tread,b=i+1===n?d+.027:a+tread;
    const h=.145+rise*(i+1);
    B(l,a,.121,r,b,h-.028,no===27?teal:cast);
    B(l-.014,a-.019,h-.031,r+.014,b,h,top);
  }
  const front=-pad-(n-1)*tread;
  for(const x of [l,r]){
    // 33 returns run inside the deeply recessed entrance, with no rail
    // projecting into the display. Keep both jambs behind the top riser.
    if(no===33){
      B(x-.046,-.1,.14,x+.046,d,z+.078,cast);
      continue;
    }
    const toe=front+.026,head=-pad+.038,y=-.017;
    for(const p of [toe,head,y]){
      const a=p===toe?.145+rise:z;
      B(x-.049,p-.041,a-.027,x+.049,p+.045,a+.921,side);
      B(x-.065,p-.059,a+.919,x+.065,p+.058,a+.967,side);
    }
    rod(v(x,toe,1.018+rise),v(x,head,z+.873),.034,side,7);
    B(x-.035,head,z+.837,x+.035,y,z+.901,side);
    for(let i=0;i<n-1;i++)for(let j=0;j<2;j++){
      const p=front+(i+.33+.46*j)*tread;
      const a=.145+(i+1)*rise,b=1.018+rise+(z-.145-rise)*(p-toe)/(head-toe);
      B(x-.015,p-.015,a-.015,x+.015,p+.016,b-.009,side);
      if(no===29){
        B(x-.021,p-.039,b-.017,x+.021,p+.04,b+.106,paper);
        rod(v(x,p,b+.094),v(x,p,b+.206),.043,paper,4,.002);
      }
    }
    for(let p=head+.132;p<y-.064;p+=.137)B(x-.017,p-.017,z-.01,x+.017,p+.017,z+.856,side);
    stop(no,x-.047,x+.047,toe-.044,y+.05);
  }
}
function room(no,l,r,y,s,t,finish){
  const w=r-l,x=(l+r)*.5;
  chamber(l,r,s,t,y,y+1.148,oak,finish,cream,cream);
  panel(l,r,y+.11,s,t,windowGlass);
  surround(l+.023,r-.023,s+.025,t-.025,y+.024,y+.156,paper,.046);
  B(l,y+.019,s+(t-s)*.562,r,y+.146,s+(t-s)*.562+.052,paper);
  if(w>1.124)B(x-.027,y+.03,s,x+.027,y+.137,t,paper);
  for(const a of [l+.049,r-.152])B(a,y+.317,s+.074,a+.104,y+.436,t-.005,finish===cream?slate:cream);
  B(l-.078,y-.176,s-.061,r+.078,y+.22,s+.028,cast);
  if(no!==35&&no!==37)curved(l-.061,r+.061,t-.011,.169,y-.101,y+.048,.133,weather,cream,9);
  else B(l-.061,y-.136,t-.016,r+.061,y+.044,t+.089,cream);
  B(l+.194,y+.602,s,r-.172,y+1.014,s+.393,oak);
  const p=x+w*.13;
  pole(p,y+.77,s+.39,s+.743,.016,zinc,6);
  rod(v(p,y+.77,s+.662),v(p,y+.77,s+.827),.128,daylight,7,.072);
}
function house31(r) {
  const {u,w,d,z}=doors[31],a=u-w/2,b=u+w/2;
  B(0,-.016,.11,a,.144,z,brick);
  panel(0,.974,0,z,3.603,brick);
  panel(2.432,a,0,z,3.603,brick);
  panel(.974,2.432,0,3.083,3.603,brick);
  // Projecting three-sided bay. Cut the background away at the glazing
  // rather than placing the glass against the street-facing wall.
  B(.797,-.634,.144,2.632,.019,1.074,brick);
  B(.797,-.613,1.072,.983,.063,3.34,brick);
  B(2.418,-.613,1.072,2.632,.063,3.34,brick);
  for(const [s,t]of [[1.069,1.132],[3.207,3.433]])B(.712,-.697,s,2.731,.101,t,cream);
  room(31,.963,2.441,-.598,1.117,3.087,cream);
  for(const [p,q]of [[.797,.303],[2.632,3.126]]){
    B(q-.074,-.032,.161,q+.074,.09,3.363,brick);
    if(p<q)quad(v(p,-.624,.144),v(q,-.021,.144),v(q,-.021,3.32),v(p,-.624,3.32),brick);
    else quad(v(q,-.021,.144),v(p,-.624,.144),v(p,-.624,3.32),v(q,-.021,3.32),brick);
    rod(v(p,-.655,3.33),v(q,-.075,3.33),.116,cream,5);
  }
  panel(a,b,0,z+2.295,3.611,brick);
  panel(b,r,0,.124,3.611,brick);
  chamber(a,b,z,z+2.301,0,d+1.767,oak,cream,brick);
  B(a+.022,d-.047,z,b-.023,d+.04,z+.812,redOak);
  for(const p of [a+.012,b-.129])B(p,d-.047,z+.81,p+.116,d+.04,z+2.12,redOak);
  B(a+.116,d-.047,z+1.943,b-.112,d+.04,z+2.12,redOak);
  panel(a+.119,b-.118,d-.052,z+.788,z+1.963,windowGlass);
  for(const j of [a+.123,a+.548])B(j,d-.086,z+.154,j+.329,d-.04,z+.654,oak);
  B(b-.213,d-.136,z+.944,b-.123,d-.046,z+1.027,tin);
  surround(a,b,z,z+2.266,-.041,.17,cream,.059);
  panel(a,b,d,z+2.122,z+2.27,glass);
  letters('31',u,d-.016,z+2.202,.236,.109,paper,1,.008);
  B(.141,-.888,3.46,r-.143,.136,3.689,shade);
  for(let p=.248;p<r-.123;p+=1.04)rod(v(p,-.837,3.522),v(p,0,3.12),.039,iron,6);
  // Low cedar rails leave the right-hand route clear.
  for(const [l,h] of [[.038,a-.254],[b+.219,r-.037]]){
    B(l,-2.883,.12,h,-2.517,.481,bark);
    for(let p=l+.044;p<h-.046;p+=.097)B(p-.04,-2.908,.219,p+.04,-2.856,.915+(p%3)*.008,oak);
    for(const u of [l,h])B(u-.042,-2.931,.141,u+.042,-2.821,.973,bark);
    B(l-.061,-2.952,.875,h+.062,-2.829,.948,bark);
    stop(31,l,h,-2.923,-2.534);
  }
}
function vintage33(r){
  const {u,d,z,w}=doors[33],l=u-w*.5,h=u+w*.5;
  const end=3.908;
  B(.019,-.017,.113,.443,.212,3.181,snow);
  B(.418,-.018,.13,end,.264,1.067,snow);
  B(.422,-.025,2.865,end,.273,3.15,snow);
  B(end-.025,-.037,.114,l,.173,3.177,snow);
  B(h,-.035,.121,r-.004,.227,3.185,snow);
  chamber(.431,end,1.063,2.907,.024,2.107,oak,cream,snow);
  panel(.423,end,.062,1.071,2.903,glass);
  surround(.44,end-.018,1.082,2.895,-.05,.188,tin,.038);
  for(const u of [1.592,2.746])B(u-.024,-.041,1.056,u+.025,.157,2.906,tin);
  B(.327,-.153,.988,end+.093,.033,1.071,snow);
  displayGoods(33,.437,end,1.065);
  chamber(l,h,z,3.139,-.024,d+1.422,cast,snow,snow);
  springDoor(l+.019,h-.013,d,z,3.139,iron,'33');
  B(l,-.018,.118,h,d,z-.013,snow);
  B(l+.138,d+.184,z+.071,h-.107,d+.991,z+.088,slate);
  B(0,-.209,3.058,r,.07,3.934,shade);
  B(0,-.233,3.899,r,.063,3.984,iron);
  letters('UNCLE VINTAGE CO.',r/2,-.229,3.624,r-.356,.316,cream,1,.017);
  letters('QUALITY    GARMENTS',r/2,-.231,3.257,3.17,.164,cream,1,.013);
  roundel(r/2,-.241,3.251,.037,paper,7);
  for(const p of [.223,.538]){
    pole(p,-.168,.108,.733,.043,tin,7);
    rod(v(p,-.164,.675),v(p,.023,.675),.034,iron,6);
  }
  const x=r-.454;
  pole(x,-3.631,.145,.791,.142,ochre,10);
  for(const s of [.263,.678,.786])pole(x,-3.631,s,s+.047,.166,ochre,10);
  rod(v(x,-3.631,.793),v(x,-3.631,.933),.164,ochre,10,.064);
  rod(v(x-.228,-3.631,.537),v(x+.228,-3.631,.537),.081,iron,8);
  stop(33,x-.203,x+.203,-3.777,-3.485);
}
function store(no,l,r){
  const {u,w,d,z}=doors[no],a=u-w/2,b=u+w/2;
  const paint=no===27?teal:no===37?lime:shade;
  const frame=no===35?slate:no===29?iron:no===37?spruce:green;
  const t=no===35?3.206:3.374,y=d-.419;
  const start=no===35||no===37?l+.138:b+.077;
  const end=no===35||no===37?a-.088:r-.143;
  chamber(l+.086,r-.107,z,t,.008,2.107,oak,cream,paint);
  B(l,-.103,.071,l+.143,y+.172,t,paint);
  B(r-.139,-.116,.111,r,y+.117,t,paint);
  if(z>.146){
    B(l+.052,-.073,.096,r-.048,y-.012,z,paint);
    if(no===27)for(let j=0;j<3;j++)B(b+.119,-.104,.156+j*.152,end,-.087,.181+j*.152,blue);
  }
  portal(l+.123,r-.136,z,t,a,b,y,frame,no===35?null:no,no===35?.232:z+.168);
  B(l+.113,1.116,t-.166,r-.11,1.464,t-.118,daylight);
  B(l+.13,1.07,t-.12,r-.13,1.536,t-.047,iron);
  displayGoods(no,start,end,z);
  if(no===35){
    stop(35,end-1.05,end-.054,-.841,-.349);
    stop(35,start+.091,start+1.503,-.799,-.309);
    for(let j=1;j<=3;j++)B(start,.009,.254+j*.621,end,.082,.311+j*.621,tin);
    for(let j=1;j<=3;j++){
      const p=start+j*(end-start)*.25;
      B(p-.027,.009,.259,p+.027,.07,t-.299,tin);
    }
    B(l,-.189,t,r,.168,3.779,iron);
    B(r-.604,-.203,t+.049,r-.111,-.146,3.72,shade);
    letters('35',r-.354,-.224,3.51,.384,.217,paper,1,.016);
  }else if(no===37){
    B(l+.019,-.562,3.362,r-.011,.471,3.607,lime);
    // Wrap the two returns and front panel in green. Keep the high
    // display rail clear of the window and tie it into the masonry.
    B(l+.04,-.579,3.432,r-.023,-.484,3.491,spruce);
    for(const p of [l+.17,r-.267]){
      B(p,-.378,3.546,p+.041,.162,3.67,spruce);
      rod(v(p,-.357,3.618),v(p,.051,3.935),.019,spruce,6);
    }
    B(l+.139,-.096,z-.23,a-.042,.287,z+.135,lime);
    for(const p of [l+.138,a-.117]){
      B(p,-.115,z+.071,p+.087,y+.026,t,spruce);
      B(p+.018,-.133,z+.214,p+.065,.028,t-.081,lime);
    }
    B(l+.121,-.138,t-.147,r-.15,y-.066,t-.008,spruce);
    for(const p of [l+.041,r-.174]){
      B(p,-.522,.123,p+.101,-.37,3.482,green);
      rod(v(p,-.406,2.941),v(p+.046,.17,3.472),.039,green,6);
      stop(no,p,p+.106,-.508,-.371);
    }
    B(l-.008,-.196,.142,l+.126,.163,3.468,green);
    stop(no,start+.105,end-.048,-1.731,-1.213);
    stop(no,start+.194,end-.103,-.774,-.228);
    B(l+.058,1.336,z+.038,a-.182,1.887,z+.654,redOak);
    for(const [i,m]of [cream,green,blue,ochre].entries())
      B(start+.176,1.432,z+.655+i*.078,a-.413,1.823,z+.731+i*.078,m);
  }else{
    const sign=no===29?new M(0xd5b875,.141):teal;
    B(l+.003,-.178,t,r-.005,.124,4.19,sign);
    if(no===29){
      letters('KING OF KENSINGTON',u+1.196,-.194,3.951,r-l-.264,.214,iron,1,.012);
      B(l+.412,-.203,3.454,r-.388,-.162,3.735,red);
      for(let j=0;j<3;j++)B(l+.594+j*.983,-.214,3.548,l+1.498+j*.983,-.203,3.635,cream);
    }else{
      // The 27 sign is light blue and has green and yellow lettering.
      B(.174,-.204,3.495,2.157,-.171,4.038,spruce);
      letters('Fashion',1.143,-.228,3.799,1.831,.277,ochre,0,.029);
      letters('OLD & NEW',3.956,-.221,3.817,3.497,.384,spruce,1,.047);
      for(const x of [.104,r-.113])for(const z of [3.483,4.064])
        roundel(x,-.192,z,.017,tin,7);
    }
    // Sloping black hoods stay above the upper landing.
    const lip=no===29?-1.766:-1.52;
    quad(v(l+.017,lip,3.064),v(r-.029,lip,3.064),v(r-.029,-.151,3.403),v(l+.017,-.151,3.403),shade);
    quad(v(l+.017,-.151,3.399),v(r-.029,-.151,3.399),v(r-.029,lip,3.06),v(l+.017,lip,3.06),iron);
    B(l+.016,lip-.023,2.981,r-.027,lip+.044,3.073,iron);
    for(const p of [l+.128,r-.138]){
      rod(v(p,-.031,2.728),v(p,lip+.071,3.027),.024,slate,6);
      rod(v(p,lip+.006,3.044),v(p,-.074,3.377),.021,tin,6);
    }
    if(no===29){
      B(l,-.921,4.154,r,.02,4.251,iron);
      B(l,-.895,5.031,r,-.833,5.106,iron);
      for(let p=l+.077;p<r-.064;p+=.139)B(p-.013,-.884,4.241,p+.013,-.842,5.067,iron);
      for(const p of [l+.06,r-.07])B(p-.022,-.915,5.032,p+.024,.147,5.115,iron);
    }
  }
}
function top(no,l,r,h){
  const p=no===37||no===35;
  const y=no===33?2.394:no===35?1.67:no===37?.465:0;
  const base=no===33?3.672:no===35?3.586:no===31||no===37?3.586:4.141;
  const e=p?6.946:6.774;
  const m=no===27||no===29?blue:no===37?lime:brick;
  const x=l+(r-l)*({27:.602,29:.614,31:.334,33:.397,35:.664,37:.311}[no]);
  const half=no===33?.659:no===37?.524:.636;
  const w=Math.min(1.047,Math.min(x-l,r-x)-.28);
  if(y>0.01){
    const z=no===33?3.867:no===35?3.729:3.577;
    B(l+.002,-.008,z-.143,r-.003,y+.051,z,slate);
    B(l+.006,.007,base-.668,l+.112,y+.091,z,brick);
    B(r-.105,.007,base-.66,r-.005,y+.061,z,brick);
  }
  // The two forward masonry jambs shoulder the vertical bay. The return
  // wall lives behind it, with an actual opening for its secondary sash.
  const depth=y-(no===33?.537:.326),s=base+.409,t=e-.391;
  const partner=x>(r+l)/2?(l+x-w)/2:(x+w+r)/2;
  const pw=Math.min(.473,(Math.abs(partner-x)-w)-.223);
  const flank=(a,b)=>{
    if(pw>.28&&partner>a&&partner<b){
      const u=partner-pw,v=partner+pw;
      panel(a,u,y,base,e,m);panel(v,b,y,base,e,m);
      panel(u,v,y,base,s+.116,m);panel(u,v,y,t-.056,e,m);
      room(no,u,v,y,s+.116,t-.056,slate);
    }else panel(a,b,y,base,e,m);
  };
  flank(l,x-w);flank(x+w,r);
  for(const [a,b] of [[x-w,x-half],[x+half,x+w]])B(a,depth,base,b,y+.033,e,m);
  B(x-half,depth,base,x+half,y+.029,s,m);
  B(x-half,depth,t,x+half,y+.027,e,m);
  room(no,x-half,x+half,depth,s,t,no===33?redOak:cream);
  if(no===27||no===29){
    // Small discontinuous patches of exposed courses below weathered paint.
    for(const [i,j] of [[0,0],[0,1],[1,0],[2,3],[3,3],[4,5],[4,6],[0,7]]){
      const u=x-w+.03+.081*i;
      panel(u,u+.114,depth-.007,base+.061+.11*j,base+.162+.11*j,i%2===0?brick:weather);
    }
  }
  // Tie the dormers into the lower, common roof over the service rooms.
  const rear=7.044, ridge=y+2.951, high=e+(p?2.392:1.857);
  for(const u of [l+.048,r-.051])B(u-.041,y+.018,base-.063,u+.041,rear,e,m);
  B(l+.005,y+.043,e-.074,r-.008,rear,e,m);
  const left=v(l,y-.155,e),right=v(r,y-.155,e),a=v(l,ridge,high-.286),b=v(r,ridge,high-.286);
  quad(left,right,b,a,slate);
  quad(a,b,v(r,rear,e),v(l,rear,e),shade);
  for(const u of [l,r]){
    const edge=u===l?l+.003:r-.003;
    const p=v(edge,y-.151,e),q=v(edge,ridge,high-.286),t=v(edge,rear,e);
    if(u===l)quad(p,q,t,t,brick);else quad(t,q,p,p,brick);
  }
  B(l,y-.191,e-.122,r,y+.007,e+.038,iron);
  B(l+.001,rear-.111,h-.029,r-.001,rear+.027,e,brick);
  const u=x-w-.166,q=x+w+.166,g=depth-.139;
  const apex=v(x,g,high),a0=v(u,g,e-.069),b0=v(q,g,e-.069);
  quad(a0,b0,apex,apex,m);
  quad(a0,apex,v(x,ridge,high),v(u,ridge,e-.07),slate);
  quad(apex,b0,v(q,ridge,e-.07),v(x,ridge,high),slate);
  // Rear cap where the little cross-gable stands proud of the shared
  // roof. The main slopes conceal its lower part, leaving the tip exposed.
  const back=v(x,ridge,high);
  quad(v(q,ridge,e-.07),v(u,ridge,e-.07),back,back,brick);
  for(const [side,sgn]of [[a0,1],[b0,-1]]){
    rod(side,apex,.078,no===33?iron:cream,6);
    for(let j=0;j<4;j++){
      const t=.14+j*.169;
      B(side.x+(x-side.x)*t-.046,g-.114,e+(high-e)*t-.197,side.x+(x-side.x)*t+.05,g+.126,e+(high-e)*t-.073,no===33?oak:cream);
    }
    if(no===33||p){
      const px=side.x+sgn*.187;
      rod(v(px,g-.052,e+.069),v(px,g-.052,e-.612),.045,oak,5);
      rod(v(px,g-.052,e-.51),v(px+sgn*.391,g-.052,e+.217),.048,oak,5);
      rod(v(px,g-.052,e+.068),v(px+sgn*.527,g-.052,e+.068),.04,oak,5);
    }
  }
  const halfWidth=no===33?.224:.309;
  B(x-halfWidth-.055,g-.046,e+.031,x+halfWidth+.055,g+.072,e+1.088,no===33?redOak:cream);
  panel(x-halfWidth,x+halfWidth,g-.051,e+.086,e+1.036,no===33?shade:slate);
  if(no===33)for(let j=0;j<3;j++)B(x-.211+.144*j,g-.089,e+.098,x-.075+.144*j,g-.04,e+1.013,j===1?iron:shade);
  else B(x-.021,g-.081,e+.064,x+.021,g-.035,e+1.04,cream);
}
// Gate between the projecting shops. Its swing and the scuffs are
// interpretations. Keep the alley open down the south side of the leaf.
function alleyGate(r){
  const u=r+.093;
  B(r-.044,.042,.127,r+.13,.224,2.27,bark);
  B(r-.057,.034,2.266,r+.146,.239,2.327,iron);
  const point=(d,h,o=0)=>v(u+.29*d+o,.195+d,h);
  for(let i=0;i<13;i++){
    const a=.009+i*.131,b=a+.126,top=2.134+.016*Math.sin(8*i);
    const col=i===0||i===3||i===11?redOak:bark;
    const l=point(a,.209),q=point(b,.209),m=point(a,top),n=point(b,top);
    quad(l,q,n,m,col);
    quad(point(b,.209,-.059),point(a,.209,-.059),point(a,top,-.059),point(b,top,-.059),col);
    quad(m,n,point(b,top,-.059),point(a,top,-.059),col);
    quad(l,m,point(a,top,-.059),point(a,.209,-.059),col);
    quad(n,q,point(b,.209,-.059),point(b,top,-.059),col);
  }
  for(const z of [.437,1.977]){
    pole(u-.018,.199,z-.076,z+.088,.039,iron,7);
    rod(point(0,z,-.074),point(1.678,z,-.074),.046,iron,5);
    for(const d of [.068,.346,1.636])rod(point(d,z),point(d,z,.017),.019,iron,6);
  }
  rod(point(.034,.477,-.099),point(1.638,1.932,-.099),.043,bark,4);
  // Original chalk marks at varying levels on the outer timber.
  for(const [n,row]of [
    [[.16,.968],[.42,1.492],[.618,.862],[.752,1.41],[1.012,1.057],[1.307,1.538],[1.498,1.292]],
    [[.133,.716],[.338,.644],[.818,.813],[.954,.774],[1.067,.913]],
    [[.27,1.604],[.45,1.731],[.808,1.56],[1.113,1.677]]
  ].entries()){
    for(let j=1;j<row.length;j++)
      rod(point(...row[j-1],.008),point(...row[j],.008),n===0?.026:.014,n===0?shade:paper,4);
  }
  stop(35,r-.034,r+.127,.04,.22);
  for(let i=0;i<5;i++){
    const f=.342*i;
    stop(35,u+.29*f-.142,u+.29*(f+.342)+.028,.195+f,.537+f);
  }
}
export function vintageRow(no,l,r,h){
  // The campus street supplies its own higher paving. Give the separate
  // district a support just beneath it up to the same sidewalk alignment.
  if(no===35){
    alleyGate(r);
    const {x0,y0,c,s}=doors[no];
    function p(x,y,z) {return v((x-x0)*c+(y-y0)*s,(y-y0)*c-(x-x0)*s,z);}
    const ring=[[-152.45,76],[-142.1,76],[-142.1,108.8],[-152.45,108.8]];
    quad(...ring.map(([x,y])=>p(x,y,.134)),cast);
    for(const [i,[x,y]]of ring.entries()){
      const [u,t]=ring[(i+1)%4];
      quad(p(x,y,-.03),p(u,t,-.03),p(u,t,.134),p(x,y,.134),cast);
    }
  }
  if(no===31)house31(r);
  else if(no===33)vintage33(r);
  else store(no,l,r);
  step(no);top(no,l,r,h);
}
