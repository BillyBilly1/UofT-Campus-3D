// Furnish the existing shop wells along the Dundas strip. Room.pos uses
// opposite depth signs on each side of the tracks. These counters and
// interior partitions are indicative; address points can be shared.
import {M} from '../../../engine/geometry/context.js';
import {rod} from '../core/geometry.js';
const steel=new M(0x94998f,.38),black=new M(0x282724,.33),cream=new M(0xe6d6bb),
  rose=new M(0x9d3930),oak=new M(0x986642,.23),sage=new M(0x416150),brass=new M(0xb89858,.38),
  blue=new M(0x426684,.41),glow=new M(0xffedc5,1.54),seat=new M(0x513032,.19);
export function dundasFixtures(room,kind,top){
  if(kind==='trade'&&room.s<0)return false;
  if(!['hair','matNB','brothers','hey','trade','laon'].includes(kind))return false;
  const {a,b}=room,w=b-a,mid=(a+b)/2;
  const box=(x,y,z,width,depth,height,mat)=>room.item(x,y,z,width,depth,height,mat);
  const post=(x,y,z,h,r,m,end=r)=>rod(room.pos(x,y,z),room.pos(x,y,z+h),r,m,7,end);
  function chair(x,y,m){
    post(x,y,.008,.076,.242,steel);
    post(x,y,.079,.347,.065,black);
    box(x,y-.217,.416,.523,.454,.129,m);
    box(x,y-.236,.516,.503,.097,.578,m);
    box(x,y-.23,1.074,.323,.102,.121,m);
    for(const dir of [-1,1]){
      const p=x+dir*.277;
      post(p,y,.431,.288,.021,steel);
      box(p,y-.209,.704,.066,.422,.063,m);
    }
    box(x,y+.293,.174,.373,.152,.039,steel);
    box(x,y+.061,.178,.061,.291,.051,steel);
  }
  function station(x,y,m){
    box(x,y,.017,1.082,.153,top-.019,m);
    box(x,y-.046,.819,.906,.059,1.39,black);
    box(x,y-.052,.869,.822,.016,1.289,blue);
    for(const d of [-1,1])box(x+d*.481,y-.058,.823,.046,.078,1.388,glow);
    box(x,y-.342,.746,1.09,.438,.083,oak);
    for(const d of [-.375,.227,.341]){
      post(x+d,y-.183,.83,d<0?.16:.237,.048,d===.341?sage:cream);
      post(x+d,y-.183,.83+(d<0?.16:.237),.037,.029,steel);
    }
  }
  function till(x,y,z){
    box(x,y,z,.07,.162,.298,black);
    box(x,y-.041,z+.17,.404,.092,.257,black);
    box(x,y-.049,z+.196,.346,.014,.199,blue);
  }
  function table(x,y,len,depth,m){
    box(x,y,.028,len,depth,.943,m);
    box(x,y-.027,.945,len+.047,depth+.053,.091,cream);
  }
  if(kind==='trade'){
    // The gridded optical frontage belongs to the adjoining 'eyes'
    // parcel. Keep this shop a clinic counter as on its existing blade.
    table(a+.964,2.471,1.377,.596,oak);
    till(a+1.19,2.813,1.037);
    box(a+.363,3.072,0,.343,2.416,2.238,sage);
    box(a+.965,5.434,0,1.662,.419,top,sage);
    for(const z of [.683,1.052,1.434,1.973]){
      box(a+.962,5.171,z,1.523,.452,.047,oak);
      for(let j=0;j<(z>1.9?3:6);j++){
        const p=a+.423+j*.217;
        post(p,5.329,z+.048,j===2?.237:.204,.073,j<3?cream:brass);
        post(p,5.329,z+(j===2?.285:.252),.043,.075,black);
      }
    }
    box(b-.737,4.677,.001,1.111,.122,top-.014,oak);
    box(b-.716,4.664,.135,.881,.041,1.886,blue);
    box(b-.374,4.606,.903,.144,.088,.052,brass);
    box(mid,2.595,top-.096,1.963,.242,.089,glow);
  }else if(kind==='hey'){
    const p=b-.548;
    table(p,2.338,.709,.699,oak);
    till(p,2.541,1.036);
    // Pickup worktop and ticket rail to the right of the clear aisle.
    for(const d of [-.274,.274]){
      post(p+d,2.837,1.036,1.214,.019,steel);
      rod(room.pos(p+d,2.835,2.136),room.pos(p+d,2.473,2.136),.016,steel,6);
    }
    box(p,2.461,2.08,.706,.424,.062,oak);
    box(p,2.459,2.037,.684,.13,.047,glow);
    box(p,2.714,1.839,.63,.127,.053,black);
    for(const [u,z] of [[-.212,1.582],[-.056,1.524],[.187,1.63]]){
      box(p+u,2.706,z,.132,.011,1.859-z,cream);
      box(p+u,2.696,1.727,.113,.011,.047,rose);
    }
    for(const u of [-.117,.117]){
      for(let j=0;j<(u<0?4:2);j++){
        const z=1.036+.061*j;
        post(p+u,2.872,z,.054,.088,cream,.113);
        post(p+u,2.872,z+.054,.007,.116,u<0?rose:steel);
      }
    }
    box(a+.186,1.334,.019,.116,2.162,top-.041,oak);
    for(let j=0;j<11;j++)box(a+.252,1.352+.193*j,.047,.022,.102,1.136,seat);
    box(a+.278,1.461,1.307,.046,1.899,.938,black);
    for(let j=0;j<3;j++){
      const y=1.492+.615*j;
      box(a+.308,y,1.343,.029,.582,.853,cream);
      box(a+.324,y,1.931,.034,.582,.265,j===0?rose:j===1?sage:brass);
      for(let k=0;k<4;k++)box(a+.327,y+.06,1.415+.102*k,.027,.412-.028*k,.024,sage);
    }
    box(a+.331,1.47,2.257,.212,1.892,.054,glow);
    box(p,2.314,.136,.671,.027,.711,seat);
    for(let i=0;i<6;i++)box(p-.277+i*.111,2.297,.166,.041,.024,.65,oak);
    box(p,3.038,.049,.707,.783,.417,rose);
    box(a+.431,4.207,0,.486,1.512,.455,seat);
    box(a+.201,4.182,.455,.107,1.557,.63,rose);
    box(a+1.09,4.386,.839,.709,1.177,.062,oak);
    post(a+1.09,4.916,.009,.83,.061,steel);
    for(const y of [4.647,5.263]){
      post(a+1.101,y,.901,.112,.084,cream,.141);
      rod(room.pos(a+1.193,y,.981),room.pos(a+1.272,y+.197,1.168),.008,black,4);
    }
    box(b-.191,4.321,.034,.129,1.737,top-.044,oak);
    box(mid,6.083,.003,w-.302,.332,2.393,rose);
    for(const z of [.476,.522,1.026,2.273])box(mid,6.067,z,w-.356,.029,.022,brass);
    box(mid,5.877,2.304,w-.403,.276,.067,glow);
  }else if(kind==='laon'){
    // West-facing end of the counter seen through the broad left pane.
    // In this Room the customer faces south. The left pane is at b.
    const p=b-1.286;
    table(p,2.446,1.982,.848,oak);
    box(p,2.743,1.036,1.077,.461,.114,black);
    box(p,3.035,1.144,1.063,.177,.473,steel);
    box(p,2.627,1.437,1.141,.61,.251,rose);
    box(p,2.616,1.421,.903,.132,.027,glow);
    for(const d of [-.293,.274]){
      post(p+d,2.827,1.384,.093,.064,steel);
      rod(room.pos(p+d,2.821,1.392),room.pos(p+d+.07,2.57,1.392),.023,black,6);
      post(p+d,2.831,1.151,.123,.063,cream,.09);
    }
    for(const d of [-.224,-.014,.191])post(p+d,2.947,1.688,.107,.081,cream);
    box(p-.782,2.707,1.037,.318,.426,.313,steel);
    post(p-.782,2.892,1.35,.331,.128,seat,.164);
    post(p-.782,2.892,1.681,.037,.171,black);
    table(p-1.879,2.527,1.626,.644,seat);
    till(p-1.678,2.763,1.036);
    for(const x of [p-2.411,p-2.209,p-1.993]){
      post(x,2.804,1.036,.249,.069,x<p-2.23?cream:rose);
      post(x,2.804,1.285,.036,.073,black);
    }
    table(a+.886,2.756,1.234,.823,oak);
    box(a+.886,2.823,1.038,1.161,.033,.587,new M(0xdbe9ec,-6));
    for(const x of [a+.331,a+1.452])box(x,2.789,1.037,.039,.747,.636,brass);
    box(a+.886,2.775,1.632,1.187,.787,.067,steel);
    for(const x of [a+.553,a+.871,a+1.251]){
      post(x,3.048,1.037,.037,.142,cream);
      post(x,3.048,1.074,x<a+.6?.091:.142,.117,x<a+.93?seat:oak);
    }
    box(mid,5.981,.018,w-.431,.401,top-.019,seat);
    for(const z of [.982,1.421,1.938]){
      box(mid+.438,5.656,z,w*.588,.432,.049,oak);
      for(let j=0;j<(z>1.9?5:7);j++){
        const x=mid-1.123+j*.428;
        box(x,5.75,z+.049,.241,.198,j===2?.32:.234,[cream,steel,sage][j%3]);
      }
    }
    box(mid+.441,5.701,2.493,w*.587,.311,.049,glow);
  }else if(kind==='brothers'){
    table(a+1.393,2.319,1.79,.808,rose);
    box(a+1.393,2.363,1.045,1.71,.041,.913,new M(0xdbe9ec,-6));
    for(const p of [a+.546,a+2.221])box(p,2.332,1.036,.046,.802,1.014,steel);
    box(a+1.392,2.302,1.994,1.794,.819,.152,steel);
    box(a+1.392,2.396,1.951,1.613,.142,.046,glow);
    // The existing blade says skewers. Give the glazed counter a grill
    // tray, skewered pieces and a rear rack, clear of both door pulls.
    box(a+1.399,2.467,1.04,1.496,.556,.093,black);
    for(let j=0;j<10;j++)box(a+.743+j*.144,2.493,1.13,.018,.497,.02,steel);
    box(a+1.397,3.002,1.166,1.658,.075,.714,seat);
    box(a+1.398,2.859,1.823,1.662,.194,.057,brass);
    for(const [offset,z,len,n] of [[.818,1.27,.543,4],[1.086,1.285,.509,3],[1.435,1.16,.696,5],[1.742,1.337,.475,3],[1.978,1.211,.601,4]]){
      const x=a+offset,y=2.712+.072*Math.sin(offset*7);
      rod(room.pos(x,2.986,1.844),room.pos(x,y,1.844),.013,steel,6);
      post(x,y,z-.037,1.888-z,.013,brass);
      for(let k=0;k<n;k++){
        const r=.064+.021*Math.sin(k*4+offset),m=k===2&&offset>1.2?sage:k===3?rose:new M(k%2?0xb84221:0xcb7534);
        post(x+.011*Math.sin(k),y,z+len*k/n,.839*len/n,r,m,r*.747);
      }
    }
    for(const [u,d] of [[a+.867,2.536],[a+1.367,2.691],[a+1.921,2.494]]){
      rod(room.pos(u-.214,d,1.194),room.pos(u+.219,d+.166,1.183),.012,oak,5);
      for(let i=-1;i<2;i++)post(u+i*.096,d+.083+i*.044,1.153,.094,.051,i?rose:cream);
    }
    box(a+1.379,2.117,1.974,2.013,1.077,.122,steel);
    box(a+1.379,2.078,2.033,2.085,.124,.057,brass);
    for(const x of [a+.791,a+1.939])box(x,2.696,2.087,.418,.369,top-2.087,steel);
    box(a+1.558,4.211,.024,2.445,.722,.98,steel);
    box(a+1.558,4.179,.982,2.515,.782,.083,black);
    for(const x of [a+.779,a+1.389,a+2.057]){
      post(x,4.461,1.065,.274,.196,x<a+1?steel:rose);
      post(x,4.461,1.338,.044,.211,black);
      post(x,4.461,1.382,.045,.037,brass);
    }
    table(b-1.541,3.244,1.884,.732,seat);
    till(b-1.326,3.487,1.036);
    for(const p of [a+1.128,a+2.957,b-1.117]){
      box(p,5.332,1.658,1.471,.134,.943,seat);
      box(p,5.307,1.711,1.353,.031,.83,cream);
      for(let n=0;n<5;n++)box(p-.066,5.299,1.831+n*.13,n===2?.627:1.08,.019,.033,n===4?rose:black);
      box(p,5.338,2.56,.049,.119,top-2.559,steel);
    }
    box(mid,5.709,.053,w-.34,.548,1.242,oak);
  }else if(kind==='hair'){
    // BIA directory, Annie Hair Studio, 478 Dundas West, second floor.
    // The recessed glazed door and striped external return stay as surveyed.
    // The first flight turns behind a timber cheek. Do not stage a salon
    // at sidewalk level or run a seat across the stair.
    const cx=a+.884;
    for(let j=0;j<9;j++){
      const y=2.317+j*.275,h=.171*(j+1);
      box(cx,y,0,1.121,.274,h,seat);
      box(cx,y-.008,h-.016,1.132,.289,.038,oak);
      box(cx,y-.018,h-.021,1.137,.016,.031,brass);
    }
    box(mid,4.797,0,w-.292,1.233,1.562,seat);
    box(cx+.643,1.965,0,.137,2.753,top-.011,cream);
    box(cx-.641,2.129,0,.143,2.751,top-.011,oak);
    box(cx,6.051,1.563,1.293,.121,top-1.578,rose);
    box(cx,6.039,1.969,.738,.048,.616,cream);
    for(const side of [-1,1]){
      const x=cx+side*.482;
      rod(room.pos(x,1.849,.898),room.pos(x,2.342,1.016),.023,brass,7);
      rod(room.pos(x,2.342,1.016),room.pos(x,4.814,2.549),.026,brass,7);
      for(const y of [2.468,3.383,4.456]){
        const z=1.016+(y-2.342)*.62;
        rod(room.pos(x,y,z),room.pos(x+side*.131,y,z-.063),.014,steel,6);
      }
    }
    box(cx,1.66,top-.079,1.107,.291,.072,glow);
    box(cx-.566,2.347,1.537,.076,1.012,.65,black);
    box(cx-.514,2.388,1.589,.042,.927,.534,cream);
  }else{
    // N.B.'s wider light is east of its recessed entry. Keep the door
    // clear and turn the low seat along the side of the first mirror.
    // Workstations and dimensions inferred within existing mullions.
    const ledge=b-2.346;
    box(ledge,.633,.006,.365,1.303,.357,oak);
    box(ledge,.597,.346,.406,1.376,.12,seat);
    box(ledge-.212,.612,.452,.087,1.368,.418,seat);
    for(const y of [.624,1.921]){
      box(ledge+.148,y,.089,.04,.041,.526,steel);
      box(ledge-.03,y-.032,.601,.448,.083,.072,oak);
    }
    for(const [p,d,m] of [[a+.794,2.663,blue],[b-.939,1.287,black]]){
      chair(p,d,m);
      station(p,d+.886,m);
      // Raised mirror frame, a pair of task lamps and a chair on a
      // pedestal. The right side of the double door stays unobstructed.
      for(const side of [-1,1]){
        box(p+side*.419,d+.796,.916,.034,.061,1.263,brass);
        post(p+side*.369,d+.677,1.852,.348,.026,glow);
        box(p+side*.369,d+.673,2.142,.073,.266,.077,steel);
        box(p+side*.369,d+.671,1.842,.073,.258,.063,steel);
        box(p+side*.277,d-.029,.641,.071,.08,.118,steel);
      }
      box(p,d+.804,2.155,.936,.109,.06,steel);
      box(p,d+.797,.863,.916,.116,.058,steel);
      if(m===black){
        box(p-.618,d+.132,.01,.389,.385,.861,sage);
        for(const h of [.192,.36,.541,.714]){
          box(p-.619,d+.109,h,.361,.049,.141,black);
          box(p-.649,d+.084,h+.073,.154,.05,.027,steel);
        }
        post(p-.569,d+.267,.866,.184,.059,cream);
        post(p-.569,d+.267,1.047,.062,.024,steel);
      }
      if(m===blue){
        box(p,d-.245,.676,.415,.025,.296,cream);
        box(p,d-.249,.731,.425,.013,.026,steel);
        box(p,d-.256,.988,.433,.022,.044,steel);
      }
    }
    table(mid+.492,5.094,1.537,.642,oak);
    till(mid+.619,5.271,1.036);
    box(mid+.042,4.319,top-.118,2.628,.291,.117,glow);
    // Shallow shelf beside the east jamb. Its end grain and profiles
    // replace the old full-height board across the oblique sightline.
    box(b-.206,.873,.012,.081,1.128,1.591,oak);
    for(const z of [.773,1.134,1.498]){
      box(b-.276,.879,z,.203,1.132,.035,oak);
      for(const [i,y]of [1.018,1.269,1.488,1.843].entries()){
        const h=[.244,.213,.166,.197][i];
        post(b-.301,y,z+.034,h,.047,i===2?rose:i%2?sage:cream);
        post(b-.301,y,z+.033+h,.032,.023,steel);
      }
    }
    const x=b-.939;
    box(x,2.084,.914,.791,.017,1.214,new M(0x9fb7bc,.64));
    for(const u of [x-.434,x+.434]){
      box(u,2.079,.928,.043,.038,1.186,glow);
      for(const z of [.99,1.379,1.973])post(u,2.064,z,.066,.034,cream);
    }
    box(x,1.776,top-.099,1.18,.303,.094,glow);
    for(const side of [-1,1]){
      rod(room.pos(x+side*.246,1.057,.523),room.pos(x+side*.236,1.047,1.124),.018,steel,6);
      rod(room.pos(x+side*.223,1.082,.637),room.pos(x+side*.183,1.071,.987),.014,seat,6);
    }
  }
  return true;
}
