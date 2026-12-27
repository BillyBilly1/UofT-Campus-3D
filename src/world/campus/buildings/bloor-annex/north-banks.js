// Survey 360118 and the U of T / listing photographs in bloor-north-evidence.md.
// +Y is the shop depth. Bathurst is on the negative X side of 532.
import {B, X,Y,Z, v, rod, panel, face, quad, tri, place, zinc, brass, ash, cream, lead, emitter, glazing} from '../bloor/detail.js';
import {colour,metal,ebony,bone,walnut,maple,leaf,luminous,cool,bar,disc,frame,globe} from './shop-millwork.js';
import {plant,register,counter} from './shop-room.js';
import {typeLine as type} from './shop-type.js';
import {rooftopFittings} from './roofscape.js';
const terra=colour(0xa05540,.0215),dark=colour(0x753b31,.0215),tile=colour(0x99523d,.0215),
  buff=colour(0xd5c5ab,.0212),pale=colour(0xccc1ad,.0214),steel=colour(0xa59f95,.487),
  rubber=colour(0x242529,.28),smoke=colour(0x484040,.34),plaster=colour(0xe3dbcc,.0214),
  red=colour(0x9a1632),green=colour(0x147b42),lime=colour(0x20a54a),glass=glazing(-6),
  silver=colour(0xc5c6c2,.454),dusk=colour(0x65625e,.0218);

function profile(l,r,y,s,t,m,splits=1,upper=false){
  frame(l,r,y,s,t,.047,m,.111);
  frame(l+.046,r-.046,y+.046,s+.045,t-.045,.016,rubber,.026);
  panel(l+.057,r-.057,y+.068,s+.051,t-.057,upper?glazing(-7):glass);
  for(let j=1;j<splits;j++){
    const x=l+j*(r-l)/splits;
    B(x-.024,y+.004,s+.034,x+.024,y+.102,t-.034,m);
    B(x-.012,y-.001,s+.034,x+.012,y+.005,t-.034,steel);
  }
}
function access(x,y,w,number,m){
  const s=.182,h=2.344;
  for(const k of [-1,1]){
    const a=x+(k<0?-w*.5:0),b=a+.5*w;
    profile(a,b,y-.031,s,h,m);
    B(a+.008,y-.041,.217,b-.008,y+.081,.364,m);
    B(a+.046,y+.069,1.069,b-.046,y+.111,1.141,steel);
    const u=x+k*.146;
    for(const t of [.979,1.472])rod(v(u,y-.016,t),v(u,y-.127,t),.016,steel,7);
    bar(u,y-.127,.904,.656,.016,steel,8);
    const hinge=x+k*(w*.5-.046);
    for(const z of [.354,1.158,2.031])bar(hinge,y-.033,z,.113,.014,steel);
    B(hinge-.064-k*.107,y+.091,h-.093,hinge+.064-k*.107,y+.167,h-.013,metal);
    rod(v(hinge-k*.13,y+.146,h-.074),v(hinge-k*.381,y+.177,h+.044),.012,metal,5);
    for(const z of [1.566,1.727]){
      const u=hinge-.255*k;
      panel(u-.085,u+.085,y+.013,z,z+.132,bone);
      for(let j=0;j<3;j++)panel(u-.055,u+.064-j*.014,y+.009,z+.028+j*.032,z+.039+j*.032,zinc);
    }
  }
  B(x-w/2,y-.181,.158,x+w/2,y+.159,.189,steel);
  B(x-w/2-.024,y-.048,h,x+w/2+.024,y+.168,h+.244,m);
  type(number,x,y-.073,h+.115,.453,.154,number==='532'?buff:bone,0,.028);
}
function terminal(x,y,td){
  const paint=td?green:red;
  B(x-.563,y,.368,x+.563,y+.339,2.202,td?green:steel);
  B(x-.496,y-.022,.498,x+.493,y+.046,1.853,metal);
  B(x-.438,y-.038,.893,x+.429,y+.008,1.669,silver);
  B(x-.392,y-.079,1.119,x+.104,y+.021,1.569,rubber);
  panel(x-.363,x+.075,y-.086,1.162,1.528,cool);
  for(let i=0;i<4;i++){
    B(x-.379,y-.081,.639+.036*i,x+.349,y-.023,.659+.036*i,lead);
    for(let k=0;k<3;k++)disc(x+.186+k*.057,y-.048,1.151+.079*i,.017,metal,7);
    B(x-.122,y-.162,.969+.024*i,x+.129,y-.094,.987+.024*i,metal);
  }
  B(x-.433,y-.177,.882,x+.441,y-.037,1.026,ebony);
  B(x-.248,y-.189,.907,x+.24,y-.134,.941,steel);
  B(x+.149,y-.102,1.502,x+.363,y-.023,1.579,green);
  B(x+.181,y-.112,1.527,x+.323,y-.082,1.55,ebony);
  for(const t of [-1,1]){
    B(x+t*.466-.022,y-.146,.629,x+t*.466+.022,y-.001,1.791,steel);
    B(x+t*.441-.028,y-.18,.873,x+t*.441+.029,y-.051,1.098,silver);
  }
  B(x-.552,y-.147,1.804,x+.556,y+.029,2.183,paint);
  B(x-.482,y-.142,1.78,x+.482,y-.032,1.809,luminous);
  type(td?'TD':'CIBC',x,y-.169,1.998,td?.324:.469,.186,bone,0,.025);
}
function bankRoom(a,b,d,td){
  const trim=td?green:red,mid=(a+b)*.5;
  B(a,d-.152,.182,b,d,3.636,plaster);
  B(a+.374,d-.192,1.019,b-.382,d-.136,2.933,trim);
  type(td?'TD':'CIBC',mid,d-.244,2.188,td?.912:1.732,.487,bone,0,.052);
  const n=td?2:3;
  for(let i=0;i<n;i++){
    const x=a+.78+(b-a-1.56)*(i+.5)/n,y=d-2.311;
    counter(x-.877,x+.842,y,1.118,td?silver:maple,cream,td?'strip':'panel');
    register(x-.31,y+.085,1.118);
    B(x+.62,y+.111,1.118,x+.661,y+.576,1.826,silver);
    quad(v(x+.631,y,1.22),v(x+.631,y+.911,1.22),v(x+.631,y+.911,1.86),v(x+.631,y,1.86),glazing(-8));
    disc(x-.626,y-.066,.663,.109,trim);
    type(''+(i+1),x-.624,y-.081,.662,.065,.11,bone,1,.016);
  }
  for(let i=0;i<3;i++){
    const x=mid-1.582+i*1.58,y=d-3.372;
    bar(x,y,.187,.043,.181,metal,10);
    bar(x,y,.224,.985,.026,steel,7);
    bar(x,y,1.121,.112,.048,ebony,8);
    if(i<2)B(x,y-.008,1.131,x+1.584,y+.009,1.19,trim);
  }
  plant(b-.352,d-.763,.188,1.816,metal);
}
function wallCourses(l,r,s,t,y,m){
  if(r-l<.06)return;
  B(l,y,s,r,y+.218,t,m);
  for(let j=1;j<(t-s)/.087-1;j++){
    const z=s+.087*j;
    panel(l+.002,r-.002,y-.004,z,z+.004,dark);
    for(let u=l+(j%2?.129:.241);u+.12<r;u+=.258){
      if((Math.floor(u*7)+j*3)%7===1)panel(u-.12,u+.12,y-.007,z+.005,z+.085,tile);
      else if(j%3===0)panel(u-.005,u,y-.006,z+.004,z+.083,dark);
    }
  }
}
// A segmental brick jack arch with splayed soldier joints and an actual soffit.
function segment(l,r,height,rise,spring){
  const x=(l+r)/2,rad=(r-l)*.5,ext=.246,depth=.555;
  const p=(i,vv,y)=>{const f=i/18-1;return v(x+f*(rad+vv*.032),y,spring+rise*(1-f*f)+ext*vv)};
  for(let i=0;i<36;i++){
    const a=p(i,0,-.033),b=p(i+1,0,-.033),c=p(i+1,1,-.033),d=p(i,1,-.033);
    quad(d,c,v(c.x,c.y,height),v(d.x,d.y,height),terra);
    quad(a,b,c,d,i%5===0?tile:terra);
    quad(a,p(i,0,depth),p(i+1,0,depth),b,dark);
    rod(a,d,.004,dark,4);
    quad(v(a.x,depth,spring),v(b.x,depth,spring),p(i+1,0,depth),p(i,0,depth),glazing(-6));
  }
  for(const u of [l-.411,r-.033])B(u,-.069,spring-.165,u+.444,.613,spring+.013,buff);
  // Back closure above the reveal keeps the ceiling from showing at a low angle.
  for(let i=0;i<36;i++){
    const a=p(i,0,.553),b=p(i+1,0,.553);
    quad(a,b,v(b.x,b.y,height),v(a.x,a.y,height),dark);
  }
  for(const u of [l-.031,r-.016])B(u,-.019,spring,u+.056,.513,height,terra);
  for(const u of [l-.132,r-.026])B(u,-.002,spring+.005,u+.156,.407,height,terra);
}
function returnArch(x,w,i){
  const l=x-w*.5,r=x+w*.5,s=.959,t=2.592;
  B(l,.013,.135,r,.441,s,terra);
  B(l,-.116,s-.071,r,.504,s+.034,pale);
  for(const u of [l,r-.148])B(u,-.031,s,u+.148,.572,t,terra);
  profile(l+.104,r-.106,.435,s,t+.023,smoke,3);
  segment(l+.106,r-.106,3.383,.414,t);
  for(let j=0;j<8;j++){
    const u=l+.257+j*(w-.506)/8;
    B(u,.672,t-.64,u+(w-.526)/8,.697,t-.023,i%2?blueGlass:dusk);
  }
  // Enclose the offices past the front hall, with an interior desk and leaflets.
  if(i>0){
    B(l+.048,.462,.183,r-.058,3.116,.966,dusk);
    B(l+.056,3.066,.937,r-.06,3.131,3.371,cream);
    B(l+.065,.586,3.039,r-.06,3.091,3.342,plaster);
    for(const u of [l+.061,r-.118])B(u,.48,s,u+.066,3.112,3.117,cream);
    if(i===3){
      // End office has pulled venetians and a deep filing unit.
      for(let j=0;j<13;j++)B(l+.191,.559,1.279+j*.053,r-.193,.67,1.313+j*.053,steel);
      for(const u of [l+.243,r-.255])bar(u,.516,1.073,1.431,.008,smoke);
      B(l+.258,1.25,.966,r-.217,2.436,1.626,metal);
      for(let j=0;j<5;j++){
        const u=l+.283+.857*j;
        B(u,1.227,.995,u+.827,1.322,1.57,steel);
        B(u+.338,1.195,1.419,u+.484,1.249,1.456,lead);
      }
      return;
    }
    if(i===2){
      for(const u of [l+.471,l+1.231,r-1.473,r-.713]){
        B(u,1.221,.976,u+.643,1.819,1.221,smoke);
        B(u,1.742,1.193,u+.653,1.911,1.732,red);
      }
      plant(x,1.369,.982,1.424,zinc);
      B(l+.311,2.998,1.422,r-.311,3.111,2.681,dusk);
      for(let j=0;j<3;j++)panel(l+.391+j*1.39,l+1.761+j*1.39,2.986,1.462,2.637,[buff,red,blueGlass][j]);
      return;
    }
    B(l+.311,1.305,.935,r-.289,1.947,1.148,walnut);
    B(x-.682,1.428,1.151,x-.624,1.622,1.543,lead);
    B(x-.942,1.469,1.334,x-.361,1.53,1.682,ebony);
    panel(x-.907,x-.394,1.459,1.368,1.649,blueGlass);
    for(let j=0;j<3;j++)panel(x-.857,x-.477-.087*j,1.451,1.571-.064*j,1.588-.064*j,steel);
    B(x+.461,2.362,1.037,x+1.134,2.497,1.681,i===1?red:metal);
    bar(x+.232,1.852,1.135,.553,.016,steel);
    bar(x+.232,1.852,1.681,.136,.136,luminous,9,.061);
    plant(r-.476,2.552,.978,.843,cream);
    for(const u of [l+.306,r-.296])B(u-.026,.643,s,u+.029,.683,2.643,smoke);
    B(x+.441,1.316,1.148,x+.876,1.513,1.245,buff);
    panel(x-.483,x+.521,3.034,1.616,2.54,i===2?red:ash);
    for(let k=0;k<4;k++)panel(x-.281,x+.323-.066*(k%2),3.02,1.841+.107*k,1.885+.107*k,bone);
  }
}
const blueGlass=colour(0x444b50,.402);
function bankLights(w,h,first,last,n,breaks){
  const s=h-2.424,t=h-1.002;
  wallCourses(0,w,3.383,s-.078,.002,terra);
  B(0,-.061,s-.079,w,.265,s+.029,buff);
  B(0,-.114,t-.029,w,.241,t+.137,buff);
  B(0,-.129,t+.02,w,.218,t+.054,cream);
  wallCourses(0,w,t+.138,h,.001,terra);
  B(0,-.063,h-.127,w,.243,h+.027,lead);
  B(0,.014,s-.001,w,.142,s+.04,buff);
  B(0,.016,s,first,.248,t,terra);
  B(last,.016,s,w,.248,t,terra);
  const gap=breaks.reduce((a,b)=>a+b[1],0),pitch=(last-first-gap)/n;
  let x=first;
  for(let i=0;i<n;i++){
    const band=breaks.find(q=>q[0]===i)?.[1]||0;
    if(band){B(x,0,s,x+band,.335,t,terra);x+=band;}
    B(x-.026,.014,s,x+.067,.253,t,dark);
    B(x+.021,.005,s,x+.093,.204,t,terra);
    profile(x+.072,x+pitch-.017,.105,s+.041,t-.031,smoke,1,true);
    B(x+.08,1.614,s,x+pitch,1.652,t+.023,i%4===1?dusk:blueGlass);
    B(x+.08,.12,s,x+pitch,1.656,s+.051,walnut);
    B(x+.08,.12,t-.058,x+pitch,1.656,t,lead);
    B(x+.035,.189,s,x+.082,1.656,t,blueGlass);
    if(i%3===0)for(let j=0;j<7;j++)B(x+.141,.322,t-.103-.074*j,x+pitch-.053,.378,t-.082-.074*j,metal);
    x+=pitch;
  }
}
function bankingCentre(x,z,w){
  B(x-w*.5,-.17,z-.492,x+w*.5,.043,z+.492,ebony);
  B(x-w*.5+.041,-.208,z-.456,x+w*.5-.041,-.123,z+.451,red);
  const factor=Math.min(w/6.3,1.232),c=x-2.059*factor;
  type('CIBC',c,-.281,z,.967*factor,.308,luminous,0,.074);
  for(const a of [-1,1])for(const b of [-1,1]){
    const xx=c+.842*factor;
    rod(v(xx+.239*a,-.27,z),v(xx,-.27,z+.213*b),.045,luminous,4);
  }
  type('Banking Centre',x+.816*factor,-.269,z,3.386*factor,.294,bone,1,.068);
  B(x-w*.5+.06,-.225,z-.449,x+w*.5-.062,-.167,z-.422,steel);
}
function bevel(a,b,h){
  const dir=b.sub(a),w=dir.len();
  place(a,dir.scale(1/w),()=>{
    wallCourses(0,w,.114,h,-.001,terra);
    B(0,-.071,.131,w,.119,.295,pale);
    B(0,-.099,h-.991,w,.157,h-.855,buff);
    B(0,-.117,h-.928,w,.142,h-.89,cream);
    B(0,-.067,h-.111,w,.183,h+.026,lead);
  });
}
function hall532(w,d,h){
  // Clip the floor and roof at both measured corners. Keep the recessed
  // neighbour at the eastern end, including the short wall returning to 526.
  const perimeter=[v(0,1.425),v(1.407,0),v(10.271,0),v(11.854,1.5),v(w,1.5),v(w,d),v(0,d)];
  for(const [z,m] of [[.184,pale],[3.336,plaster],[h,colour(0x80817b,.0214)]]){
    const origin=v(6.432,3.31,z);
    for(let i=0;i<perimeter.length;i++){
      const a=perimeter[i].add(Z.scale(z)),b=perimeter[(i+1)%perimeter.length].add(Z.scale(z));
      if(z>2&&z<h)tri(origin,b,a,m);else tri(origin,a,b,m);
    }
  }
  bevel(perimeter[0],perimeter[1],h);bevel(perimeter[2],perimeter[3],h);bevel(perimeter[3],perimeter[4],h);
  B(w-.071,1.5,.161,w,d,h,terra);
  B(.008,d-.173,h-.013,w,d,h+.094,lead);
  B(w-.134,1.54,h-.014,w,d,h+.131,terra);
  rooftopFittings(w,d,h,532);
  const x=5.91,l=x-1.211,r=x+1.211;
  for(const [a,b]of [[1.407,2.864],[4.247,l],[r,7.607],[9.132,10.271]]){
    wallCourses(a,b,.176,3.389,-.001,terra);
    B(a,-.059,.155,b,.371,.307,buff);
  }
  B(2.863,0,.171,4.249,.242,1.307,terra);
  B(2.82,-.124,1.267,4.291,.352,1.335,buff);
  profile(2.859,4.248,.067,1.321,2.574,metal);
  for(let j=0;j<12;j++)B(2.931,.231,1.899+.052*j,4.181,.244,1.924+.052*j,ash);
  wallCourses(2.858,4.25,2.569,3.394,-.004,terra);
  B(7.606,.084,.187,9.137,.329,2.587,steel);
  wallCourses(7.601,9.139,2.574,3.393,-.003,terra);
  B(7.612,.051,2.318,9.138,.201,2.565,metal);
  terminal(8.373,.026,false);
  B(8.136,-.128,2.755,8.606,.086,2.962,metal);
  panel(8.167,8.578,-.132,2.794,2.916,luminous);
  segment(l,r,3.393,.214,2.635);
  for(const a of [l-.371,r]){
    B(a,-.022,.23,a+.37,.856,2.526,terra);
    B(a-.018,-.067,.173,a+.386,.867,.302,buff);
  }
  access(x,.739,2.344,'532',ebony);
  profile(l,r,.718,2.579,2.751,metal);
  for(const u of [l+.005,r-.071])B(u,.571,.188,u+.068,.837,2.639,metal);
  B(l,.637,2.741,r,.872,2.848,ebony);
  panel(l+.137,l+.572,.697,1.523,2.096,red);
  for(let i=0;i<4;i++)panel(l+.185,l+.497-.021*i,.69,1.923-.068*i,1.941-.068*i,bone);
  disc(l+.369,.693,1.343,.068,brass,12);
  B(x-.092,.563,2.665,x+.081,.689,2.762,metal);
  panel(x-.068,x+.061,.552,2.692,2.74,blueGlass);
  B(8.993,.037,.22,9.143,.176,2.317,metal);
  B(7.681,.036,.435,7.806,.167,1.319,lead);
  B(2.147,-.097,1.032,2.573,.18,1.651,lead);
  frame(2.15,2.575,-.132,1.021,1.654,.039,steel);
  for(let i=0;i<5;i++)panel(2.219,2.501,-.12,1.124+.085*i,1.148+.085*i,steel);
  bankingCentre(5.977,3.938,6.379);
  place(v(1.407,0),X,()=>bankLights(8.864,h,.489,8.374,8,[[4,.326]]));
  // The continuous west elevation faces Bathurst. Separate the shallow
  // clerestory into banks of four, as seen past 558 in the corner photo.
  place(v(0,d),Y.scale(-1),()=>{
    const end=d-1.425;
    bankLights(end,h,2.986,end-1.406,20,[[4,.482],[8,.481],[12,.48],[16,.481]]);
    wallCourses(.001,1.269,.183,3.389,.005,terra);
    B(1.267,.068,.187,2.473,.316,2.526,metal);
    frame(1.266,2.481,-.025,.175,2.529,.063,lead);
    B(1.234,-.447,2.522,2.521,.231,2.619,ash);
    wallCourses(1.269,2.473,2.52,3.395,.004,terra);
    const pitch=5.632,span=4.998;
    let base=2.473;
    for(let j=0;j<4;j++){
      const u=end-3.271-(3-j)*pitch;
      wallCourses(base,u-span/2,.156,3.392,.003,terra);
      returnArch(u,span,3-j);
      base=u+span/2;
    }
    wallCourses(base,end,.169,3.391,.004,terra);
    bankingCentre(end-13.953,3.946,7.731);
    for(const x of [1.004,5.001,10.61,16.279,21.875]){
      B(x-.112,-.098,2.816,x+.113,.015,3.032,lead);
      panel(x-.082,x+.083,-.104,2.859,2.975,luminous);
    }
  });
  bankRoom(1.041,w-1.579,8.511,false);
  B(11.078,1.779,.181,11.572,8.442,3.315,cream);
  B(3.209,8.447,.181,3.381,d-.397,3.123,cream);
  for(const u of [2.231,5.816,9.304])for(const y of [2.207,4.717,6.583]){
    B(u-.526,y-.134,3.277,u+.527,y+.19,3.339,steel);
    B(u-.493,y-.104,3.261,u+.498,y+.161,3.281,luminous);
  }
  for(const u of [2.56,8.614])emitter(v(u,2.128,2.691),5.1,5.9,0xffe9cc,2);
  for(const u of [1.021,1.892]){
    B(u,.172+2.54,.513,u+.673,3.468,.632,red);
    B(u,3.419,.604,u+.671,3.552,1.213,red);
    for(const x of [u+.059,u+.549])for(const y of [2.815,3.383])bar(x,y,.181,.343,.021,steel,5);
  }
  plant(1.757,1.718,.187,1.472,ash);
}
export {hall532};

// 574 is the eastern neighbour of the corner market in C12906744.
// The small panel on the fascia is over the west doors, unlike the
// high square sign, which straddles the centre of the upper elevation.
function tdPanel(x,y,z,size){
  const r=size*.5;
  B(x-r,y,z-r,x+r,y+.146,z+r,green);
  B(x-r+.017,y-.025,z-r+.018,x+r-.018,y+.02,z+r-.018,lime);
  type('TD',x,y-.057,z,size*.76,size*.601,luminous,0,.035);
}
export function trust574(w,d,h){
  const sand=colour(0xb3a38c,.0214),joint=colour(0x766958,.0214);
  B(.018,.001,.139,w-.021,6.809,.181,pale);
  B(.018,.117,3.104,w-.024,6.803,3.231,plaster);
  for(const u of [0,w-.156])B(u,.001,.154,u+.156,d,h,sand);
  for(const [x,b] of [[.156,.238],[w-.251,w-.156]])B(x,.214,.174,b,6.723,3.169,cream);
  B(.229,.976,.166,.844,1.321,1.194,metal);
  for(let i=0;i<3;i++){
    const z=1.021+i*.211;
    for(let k=0;k<3;k++){
      const x=.259+k*.178;
      B(x,.927+i*.092,z,x+.139,.996+i*.092,z+.214,[green,buff,silver][(i+k)%3]);
      for(let j=0;j<4;j++)panel(x+.021,x+.107-j*.006,.921+i*.092,z+.111+j*.022,z+.123+j*.022,k===i?cream:metal);
    }
    B(.239,.911+i*.091,z-.022,.834,1.318,z+.029,lead);
  }
  B(.002,.022,3.012,w-.002,.353,4.308,joint);
  B(.002,.022,6.244,w-.002,.353,h,joint);
  for(let i=0;i<6;i++){
    const a=i*w/6,b=a+w/6;
    for(const [s,t] of [[3.611,4.312],[6.243,7.117],[7.117,h]])
      B(a+.006,-.029,s+.006,b-.005,.113,t-.006,(i===1&&t>7)?pale:sand);
  }
  B(.001,-.058,h-.043,w-.001,.152,h+.053,steel);
  let last=.017;
  for(let i=0;i<3;i++){
    const x=(i+.5)*w/3,l=x-1.079,r=x+1.079,s=4.302,t=6.261;
    B(last,.013,s,l,.303,t,joint);
    B(last+.009,-.028,s+.011,l-.006,.134,t-.01,sand);
    B(l-.034,-.091,s-.042,r+.033,.277,s+.038,steel);
    profile(l,r,.079,s,t,silver,2,true);
    B(l+.048,.064,s+.906,r-.041,.183,s+.956,silver);
    B(l+.021,2.437,s,r-.022,2.578,t,i===0?dusk:blueGlass);
    for(const u of [l,r-.051])B(u,.216,s,u+.051,2.498,t,dusk);
    B(l,.232,s,r,2.486,s+.05,dusk);
    B(l,.221,t-.042,r,2.447,t,lead);
    for(let j=0;j<2;j++){
      const u=l+.063+1.064*j;
      for(let k=0;k<[11,11,16,10,5,17][i*2+j];k++)
        B(u,.293,t-.13-k*.071,u+.973,.352,t-.078-k*.071,i===1?dusk:steel);
      bar(u+.938,.267,5.128,1.069,.006,steel,4);
    }
    B(l+.101,1.061,s+.561,r-.104,1.714,s+.623,walnut);
    for(const u of [l+.119,r-.246])B(u,1.101,s,u+.128,1.684,s+.563,metal);
    if(i===2)plant(x+.446,1.352,s+.626,.826,cream);
    else B(x-.478,1.456,s+.627,x+.091,1.603,s+1.002,lead);
    last=r;
  }
  B(last,-.029,4.311,w,.29,6.246,sand);
  tdPanel(w/2,-.202,7.031,1.613);
  B(.012,-.181,2.877,w-.013,.295,3.787,green);
  B(.024,-.219,2.898,w-.023,-.157,3.763,lime);
  B(.018,-.236,3.764,w-.016,.279,3.819,metal);
  tdPanel(1.347,-.241,3.336,.821);
  for(const z of [3.011,3.483])B(w-.295,-.461,z,w-.223,-.219,z+.056,metal);
  place(v(w-.219,-.883),Y,()=>tdPanel(0,-.018,3.215,.965));
  place(v(w-.339,-.883),Y.scale(-1),()=>tdPanel(0,-.018,3.215,.965));
  const x=2.07;
  for(const a of [x-.999,x+.94]){
    B(a,.015,.181,a+.061,.693,2.637,silver);
    B(a-.035,.067,.184,a+.072,.602,.276,lead);
  }
  B(x-.986,.021,2.568,x+.992,.72,2.633,steel);
  access(x,.621,1.88,'574',smoke);
  profile(x-.999,x+.999,.044,2.625,2.902,silver,2);
  for(const [l,r,n] of [[.153,x-.991,1],[x+.993,7.292,3]]){
    B(l,.014,.128,r,.212,.276,lead);
    profile(l,r,.033,.261,2.893,silver,n);
    B(l,.027,2.364,r,.183,2.419,silver);
    B(l,.032,1.086,r,.116,1.119,steel);
  }
  B(7.288,.089,.174,w-.156,.403,2.923,green);
  frame(7.293,w-.161,.029,.171,2.915,.053,silver);
  terminal(8.887,.021,true);
  frame(7.449,8.144,.034,.906,2.199,.029,metal);
  panel(7.467,8.126,.039,.929,2.177,dusk);
  for(let k=0;k<6;k++)panel(7.535,8.058-.051*(k%3),.031,1.897-.131*k,1.933-.131*k,steel);
  bankRoom(.181,w-.18,6.717,true);
  for(const u of [1.733,4.792,7.941]){
    B(u-.511,1.715,3.063,u+.494,1.881,3.107,steel);
    B(u-.502,1.728,3.046,u+.481,1.856,3.076,luminous);
  }
  for(const u of [4.272,5.008,5.744]){
    B(u,1.21,.181,u+.623,1.683,.553,metal);
    B(u-.012,1.171,.552,u+.634,1.749,.692,green);
    B(u,1.691,.587,u+.627,1.788,1.191,green);
  }
  plant(6.979,.912,.182,1.817,metal);
  emitter(v(3.036,1.931,2.617),5.4,5.7,0xffeacc,2);
}
