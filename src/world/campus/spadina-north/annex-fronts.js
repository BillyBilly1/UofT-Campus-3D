// Madison and Walmer, street-side survey checks 2019–26. The ground run,
// sill and stair edges are measured against the existing parcel axes.
// Private rooms, joinery, relief, reveal and porch depths are interpreted.
import {B,rod,quad,v,panel,sash,stone,cream,sill,iron,bronze,timber,ash,oak,lead,band,redbrick,
  span,plate,inscription,white,brass,archCourse,moss,buff} from './parts.js';
import {pairDoors,fanlight,quoin} from './joinery.js';
import {railing} from './verandah.js';
import {furnish} from './room-fittings.js';

function rubble(l,r,z,t,n) {
  const height=(t-z)/n;
  for(let i=0;i<n;i++){
    const count=Math.max(1,Math.round((r-l)/.598)+(i%2));
    for(let k=0;k<count;k++){
      const u=l+(r-l)*k/count, w=(r-l)/count;
      const a=z+height*i, y=-.154-.011*((k*3+i)%5);
      B(u+.008,y,a+.008,u+w-.008,.012,a+height-.008,(k+i*2)%5===2?band:stone);
      panel(u+.027,u+w-.026,y-.003,a+.012,a+.039,sill);
    }
  }
}

// Real openings in place of one or two of the small regular sashes.
export function largeHead(id,r,b,z,d,m) {
  const p=r.ordinal,c=r.w/r.cells.length,l=b*c;
  if(id===357275&&p===2){
    const w=r.w,a=.217,q=w-.218;
    B(.003,-.066,.123,a,.406,z+d,m);
    B(q,-.066,.123,w,.406,z+d,m);
    B(a,-.064,2.636,q,.408,z+d,m);
    B(a,.302,.164,q,.4,2.639,iron);
    for(let i=0;i<5;i++){
      const u=.178+i*.491;
      B(a+.028,.255,u+.004,q-.026,.314,u+.477,lead);
      for(let j=0;j<4;j++){
        const v=a+.094+j*(q-a-.076)*.25;
        panel(v,v+(q-a)*.208,.251,u+.068,u+.408,ash);
      }
    }
    for(const x of [a,q]) B(x-.034,.019,.137,x+.037,.393,2.66,iron);
    B(.154,-.112,.118,w-.14,.388,.171,stone);
    B(-.042,-1.172,2.944,w+.028,.066,3.128,band);
    B(-.04,-1.19,3.113,w+.036,.08,3.158,ash);
    railing(.036,w-.036,-1.136,3.148,iron);
    for(const x of [.081,w-.071]){
      rod(v(x,-.042,2.584),v(x,-.819,2.991),.063,iron,4);
      for(const h of [3.298,4.021])B(x-.032,-1.14,h,x+.032,.011,h+.048,iron);
      for(let i=0;i<8;i++)B(x-.014,-1.04+i*.13,3.319,x+.014,-1.017+i*.13,4.028,iron);
    }
    return true;
  }
  const a=id===359828&&p===2&&b===1, k=id===357518&&p===0&&b>=2;
  const south=id===359830&&p===1&&b===1;
  if(!a&&!k&&!south)return false;
  if(k&&b===3)return true;
  const u=l+c*(k?2:1),x=(l+u)/2;
  const radius=k?1.637:a?1.017:.961,rise=k?1.117:radius;
  const t=z+(k?2.011:a?2.481:1.936),s=z+(k?.428:a?.588:.544);
  const left=x-radius,right=x+radius,trim=a?timber:k?bronze:cream;
  panel(l,left,0,z,z+d,m); panel(right,u,0,z,z+d,m);
  panel(left,right,0,z,s,m);
  sash(left,right,0,s,t,k?4:3,trim,true,1.838);
  furnish(k?'B':a?'R':'T',left,right,0,s,t,1.838);
  fanlight(x,radius,t,rise,z+d,m,trim,.129,k?8:6);
  archCourse(x,-.151,t,radius+.023,rise+.021,k?.163:.146,k?redbrick:a?stone:band,16);
  if(k||a){
    rubble(l,u,.154,s-.154,k?5:6);
    for(const q of [left-.081,right+.081])quoin(q-.078,q+.078,-.03,s-.127,t,stone,6,.167);
    if(a){
      // The narrow stone mullion is shared by the recessed entry.
      B(l-.214,-.318,z-.021,left+.019,.058,t,stone);
      B(l-.245,-.364,t-.161,left+.048,.06,t+.038,sill);
    }
  } else for(let j=0;j<13;j++){
    const y=l+.036+j*.241;
    B(y,-.173,z+d-.304,y+.212,-.044,z+d-.117,redbrick);
  }
  return true;
}

export function cellar(l,r,z){
  const x=(l+r)*.5, left=x-.587,right=x+.587;
  B(l,-.103,.121,left,.066,z,stone);B(right,-.103,.121,r,.066,z,stone);
  B(left,-.09,.121,right,.082,.396,stone);
  B(left,-.114,1.041,right,.08,z,band);
  sash(left,right,0,.396,1.041,2,iron,true,1.037);
  B(left-.098,-.185,1.064,right+.09,.04,1.169,stone);
}

export function brickEntry(x,width,z,h,no){
  pairDoors(x,width,z,h,.616,iron,timber);
  for(const s of [-1,1]){
    const q=x+s*(width*.5+.119);
    B(q-.108,-.154,z,q+.108,.168,z+h,redbrick);
    B(q-.127,-.211,z+h-.157,q+.12,.183,z+h+.026,band);
  }
  archCourse(x,-.147,z+h,width*.5+.032,.313,.143,redbrick,13);
  B(x-.234,.449,z+h-.418,x+.234,.579,z+h-.139,iron);
  inscription(no,x-.156,.439,z+h-.357,.311,.156,brass);
}

// 88 Madison has an open two-level gallery on the south side. Its
// rounded corners return to the wall inside the stair's left rail.
function gallery(z,d,obstacle) {
  const outline=[[.117,.025],[.117,-1.039],[.262,-1.378],[.645,-1.57],[2.412,-1.57],
     [2.788,-1.397],[2.951,-1.061],[2.951,.025]];
  for(const [x,y] of [outline[1],outline[3],outline[4],outline[6]]){
    B(x-.115,y-.111,.103,x+.116,y+.118,z+.132,stone);
    for(const h of [z,z+d]){
      B(x-.077,y-.075,h+.072,x+.077,y+.076,h+d-.163,white);
      B(x-.115,y-.114,h+d-.224,x+.116,y+.118,h+d-.095,cream);
      B(x-.108,y-.105,h+.046,x+.11,y+.106,h+.258,white);
    }
    obstacle(x-.113,y-.111,x+.116,y+.119);
  }
  for(const h of [z,z+d,z+2*d]){
    plate(outline,h-.141,cream,true);plate(outline,h+.051,h===z+2*d?lead:oak);
    for(let i=1;i<outline.length;i++)span(outline[i-1],outline[i],w=>{
      B(0,-.031,h-.152,w,.041,h+.054,white);
      if(h===z+2*d)return;
      for(const u of [.171,.972])B(0,-.028,h+u,w,.035,h+u+.054,white);
      const n=Math.ceil(w/.142);
      for(let j=0;j<n;j++){
        const q=(j+.5)*w/n;
        B(q-.021,-.017,h+.194,q+.021,.021,h+.976,cream);
      }
      if(h===z){
        B(0,.036,.111,w,.132,z-.119,band);
      }
    });
  }
  obstacle(.111,-1.073,2.961,0);
  obstacle(.283,-1.366,2.764,-1.047);
  obstacle(.611,-1.556,2.451,-1.36);
}

export function localPorch(id,r,z,d,obstacle){
  const w=r.w,p=r.ordinal;
  if(id===356967&&p===0){
    // Keep the two surveyed thresholds separate. The forked frame
    // abuts the projecting corner of the southern half only.
    const x=w*.75,h=z+2.578;
    for(const side of [-1,1]){
      const u=x+side*1.143;
      B(u-.146,-1.281,.162,u+.146,-.993,z+.376,stone);
      B(u-.096,-1.224,z+.353,u+.096,-1.062,h-.052,buff);
      for(const branch of [-1,1]){
        const end=u+branch*.561;
        rod(v(u,-1.141,h-.714),v(end,-1.141,h-.105),.088,buff,4);
        rod(v(u,-1.144,h-.529),v(end,-1.144,h-.091),.042,cream,4);
      }
      rod(v(u,-1.137,h-.739),v(u,-.143,h-.095),.081,buff,4);
      B(u-.139,-1.27,h-.251,u+.139,-1.007,h-.042,cream);
      obstacle(u-.152,-1.282,u+.152,-.99);
    }
    B(x-1.724,-1.312,h-.149,x+1.72,.03,h+.003,buff);
    B(x-1.763,-1.359,h-.013,x+1.75,.014,h+.054,cream);
    B(x-1.789,-1.388,h+.046,x+1.765,.042,h+.114,lead);
  }
  if(id===357819&&p===1){
    // Lowther, north face. The streetside view shows a dark spindle
    // rail, stone end pier and a veranda. Retain both surveyed door axes.
    B(.167,-1.187,z-.186,3.636,.021,z,oak);
    B(.191,-1.203,z-.162,3.619,-1.136,z-.015,moss);
    for(let i=0;i<29;i++){
      const q=.249+i*.115;
      B(q-.032,-1.129,.19,q+.032,-1.058,z-.169,timber);
    }
    for(const h of [.111,.861]) B(.279,-1.225,z+h,3.526,-1.098,z+h+.078,moss);
    for(let i=1;i<=21;i++){
      const q=.277+i*.146;
      B(q-.021,-1.192,z+.178,q+.021,-1.128,z+.89,moss);
    }
    for(const q of [.293,3.514,5.997]){
      B(q-.17,-1.266,.168,q+.17,-.926,z+.587,stone);
      B(q-.205,-1.307,z+.574,q+.205,-.886,z+.691,band);
      B(q-.083,-1.187,z+.689,q+.083,-1.015,z+d-.243,moss);
      B(q-.129,-1.219,z+d-.416,q+.129,-.983,z+d-.242,cream);
      obstacle(q-.175,-1.269,q+.175,-.925);
    }
    obstacle(.165,-1.216,3.62,-.006);
    B(.065,-1.32,z+d-.263,w-.031,.036,z+d-.113,timber);
    B(.031,-1.354,z+d-.127,w-.007,.028,z+d-.07,lead);
    B(.056,-1.341,z+d-.245,w-.02,-1.286,z+d-.116,moss);
  }
  if(id===359831){
    gallery(z,d,obstacle);
    rubble(w*2/3+.026,w-.039,.152,z+d*.178,6);
  }
  if(id===359898&&p===1){
    B(.069,-.229,z+1.133,1.099,.028,z+1.786,bronze);
    B(.101,-.243,z+1.166,1.067,-.221,z+1.749,cream);
    inscription('ATELIER',.157,-.257,z+1.495,.851,.142,iron);
    inscription('KIDS',.291,-.257,z+1.243,.571,.166,timber);
  }
  if(id===357337&&p===0){
    for(const s of [-1,1]){
      const q=w*.25+s*.978;
      B(q-.022,-1.124,z+.857,q+.022,.03,z+.91,iron);
      B(q-.024,-1.118,z+.127,q+.024,.013,z+.167,iron);
      const u=q+s*.69;
      for(const v of [z+.152,z+.882])B(Math.min(q,u),-1.127,v,Math.max(q,u),-1.08,v+.043,iron);
      for(let j=1;j<=5;j++) {
        const t=q+s*.137*j;
        B(t-.017,-1.124,z+.155,t+.017,-1.089,z+.885,iron);
      }
      B(Math.min(q,u),-1.117,.117,Math.max(q,u),.011,z+.151,stone);
      obstacle(Math.min(q,u),-1.117,Math.max(q,u),.011);
    }
  }
  if(id===359824&&p){
    const depth=p===1?2.397:1.578, end=p===1?w:w*.694;
    const head=z+2.786;
    B(0,-depth,head-.146,end,.06,head+.018,timber);
    B(0,-depth-.095,head,end,.073,head+.121,lead);
    for(const u of (p===1?[.133,w-.139]:[2.572,end-.193])){
      B(u-.109,-depth+.036,.105,u+.109,-depth+.258,z+.419,redbrick);
      B(u-.127,-depth+.018,z+.387,u+.127,-depth+.268,z+.505,sill);
      B(u-.071,-depth+.083,z+.49,u+.071,-depth+.215,head-.109,timber);
      rod(v(u,-depth+.144,head-.731),v(u,-depth+.842,head-.139),.059,oak,4);
      obstacle(u-.112,-depth+.029,u+.112,-depth+.269);
    }
    if(p===2){
      B(2.518,-depth+.036,.126,end-.073,.007,z,band);
      railing(2.57,end-.182,-depth+.098,z,timber);
      obstacle(2.516,-depth+.035,end-.062,0);
    }
  }
  if(id===357675){
    const head=z+2.772;
    B(-.023,-1.593,head-.112,2.184,.041,head+.039,timber);
    B(-.061,-1.627,head+.022,2.226,.063,head+.135,lead);
    for(const q of [.106,1.928]){
      B(q-.088,-1.534,.108,q+.088,-1.358,z+.152,band);
      rod(v(q,-1.445,z+.151),v(q,-1.445,head-.187),.086,white,9,.075);
      B(q-.116,-1.557,head-.233,q+.116,-1.329,head-.094,cream);
      obstacle(q-.107,-1.546,q+.107,-1.338);
    }
  }
  if(id===359853&&!p){
    const x=w*.375-.951;
    B(x-.214,-.224,z+1.291,x+.214,.018,z+1.69,iron);
    for(const s of [-1,1])B(x-.183,-.232,z+1.487+s*.165,x+.181,-.224,z+1.503+s*.165,brass);
    inscription('47',x-.127,-.242,z+1.411,.257,.157,brass);
  }
}
