// 658–662. The municipal 664 address point is west of the podium.
// Brick piers, two-storey set-backs and glazing follow the occupied
// building photograph, not the early render with a green corner.
// Finishes and furniture in private apartments are inferred.
import {B,v,M,rod,wall,paint,cream,brass,ink,zinc,stone,oak,lead,ash,glow,glass,
  pane,door,curtain,grille,panel,pair,line,rail,concrete} from '../spadina-link/detail.js';
const clay=new M(0x985c48,.0215), terracotta=new M(0x9f604a,.0215);
const pine=new M(0xae8260), pewter=new M(0x383e42,.42);
function railings(a,b,z,d) {
  for(const h of [z+.124,z+1.051])B(a,d-.051,h,b,d+.024,h+.046,pewter);
  for(const x of [a,(a+b)/2,b])B(x-.033,d-.044,z,x+.033,d+.037,z+1.114,pewter);
  panel(a,b,d+.017,z+.151,z+1.052,glass);
  for(const x of [a+.119,b-.14])for(const h of [.225,.932])
    B(x-.034,d-.056,z+h,x+.035,d+.041,z+h+.036,zinc);
}
function bench(x,d,z,shade){
  B(x-.841,d,z+.159,x+.836,d+.628,z+.408,shade);
  B(x-.834,d+.537,z+.391,x+.828,d+.712,z+.892,shade);
  for(const s of pair){
    const u=x+.766*s;
    B(u-.093,d-.027,z+.037,u+.11,d+.727,z+.59,oak);
    B(u-.064,d+.191,z,u+.064,d+.239,z+.206,pewter);
    const k=x+s*.319;
    B(k-.309,d-.044,z+.387,k+.301,d+.501,z+.507,shade);
  }
}
function cachepot(x,d,z,r){
  rod(v(x,d,z),v(x,d,z+1.47*r),r*.73,pewter,9,r);
  rod(v(x,d,z+1.46*r),v(x,d,z+1.57*r),r*1.04,ink,10);
  for(let j=0;j<7;j++){
    const p=j*2.4;
    rod(v(x,d,z+r),v(x+r*Math.cos(p),d+r*Math.sin(p),z+r*(2.92+(j%3)*.567)),r*.234,j%2?paint.bottle:paint.spruce,5,.023);
  }
}
function joinery(x,y,r) {
  B(x-r,y+.251,.183,x+r,y+.33,2.752,oak);
  for(let j=0;j<5;j++){
    const z=.493+j*.441;
    B(x-r,y,z,x+r,y+.413,z+.051,pine);
    for(let k=0;k<6;k++){
      const u=x-r+.092+k*.099;
      B(u,y+.06,z+.051,u+.083,y+.308,z+.312+(k%3)*.055,[cream,lead,pine,paint.blue,stone,oak][k]);
    }
    rod(v(x+r-.319,y+.167,z+.058),v(x+r-.319,y+.167,z+.257),.117,j%2?clay:cream,8);
  }
}
// Three private entrance halls behind recessed glass. Leave the nearest
// metre free for the leaf swing, then turn the sightline into the unit.
function hall(l,r,j){
  const x=(l+r)*.5,d=1.132;
  const panelColor=[new M(0xe9dfcf),new M(0x9baaa6),new M(0xd8c5b0)][j];
  B(l+.05,.88,.191,r-.05,2.387,.239,stone);
  B(l+.077,.981,3.144,r-.078,2.366,3.31,cream);
  B(l+.118,1.116,3.13,r-.119,1.318,3.153,glow);
  // Separate the coat return from the rear door. Its vertical light
  // reaches the floor, with a real transom above the timber head.
  const m=[x+.323,x-.386,x+.195][j];
  panel(l+.02,m-.463,2.209,.209,3.218,panelColor);
  panel(m+.463,r-.023,2.209,.209,3.218,panelColor);
  panel(m-.463,m+.463,2.209,2.52,3.227,cream);
  B(m-.463,2.216,.198,m+.463,2.309,2.521,j===1?ink:oak);
  for(const p of [m-.462,m+.462])B(p-.033,2.099,.203,p+.032,2.239,2.573,cream);
  B(m-.51,2.099,2.476,m+.51,2.281,2.588,cream);
  B(m-.326,2.169,.501,m+.104,2.239,2.417,lead);
  for(const k of [0,1,2,3,4])B(m-.296,2.128,.544+k*.373,m+.072,2.192,.863+k*.373,j===1?stone:cream);
  rod(v(m+.337,2.074,1.147),v(m+.337,2.226,1.147),.039,brass,8);
  rod(v(m+.177,2.058,1.147),v(m+.347,2.058,1.147),.026,brass,7);
  if(j===0){
    joinery(l+.533,1.463,.427);
    B(l+.144,1.395,1.687,l+.833,1.497,2.403,lead);
    B(l+.197,1.381,1.734,l+.791,1.428,2.339,paint.sky);
  }else if(j===1){
    const u=r-.517;
    B(u-.333,1.517,.224,u+.331,1.934,1.146,pine);
    B(u-.37,1.493,1.129,u+.362,1.977,1.214,stone);
    for(const z of [.574,.886])B(u-.212,1.453,z,u+.213,1.541,z+.038,pewter);
    cachepot(u,1.739,1.216,.214);
    rod(v(u,2.134,2.21),v(u,2.202,2.21),.413,brass,18);
    rod(v(u,2.119,2.21),v(u,2.14,2.21),.37,zinc,18);
  }else{
    B(l+.098,1.51,.274,l+.808,2.096,.681,pewter);
    B(l+.076,1.451,.671,l+.839,2.106,.769,pine);
    for(let k=0;k<7;k++)B(l+.123+.102*k,2.055,.741,l+.165+.102*k,2.142,2.544,oak);
    for(let k=0;k<3;k++)B(l+.171+.217*k,1.909,2.074,l+.198+.217*k,2.066,2.146,brass);
    B(l+.066,1.771,2.499,l+.894,2.158,2.547,pine);
  }
  // Inlaid runner at the vestibule, inside the closed entrance.
  B(x-.598,1.044,.239,x+.587,2.112,.255,j===0?paint.wine:j===1?paint.bottle:ink);
}
function returnWindow(a,b,z,h,d,m,n,serial){
  for(const u of [a,b])B(u-.042,-.041,z,u+.042,d+.242,h,m);
  pane(a,b,z,h,n,pewter,d,serial,1.42,.727);
  B(a,d-.124,z,b,d+.091,z+.067,zinc);
  for(const x of [a+.09,b-.096])for(let j=0;j<6;j++){
    const p=x+Math.sign((a+b)/2-x)*.062*j;
    B(p-.032,d+.318+.025*(j%2),z+.081,p+.027,d+.403,h-.021,serial===1?stone:cream);
  }
}
export function podium(w,h){
  const bays=[0,7.112,13.986,20.773,w];
  B(0,-.022,.044,w,2.44,.181,concrete);
  B(0,-.053,h-.164,w,2.37,h+.015,clay);
  B(0,-.091,h-.061,w,.276,h+.036,lead);
  for(let j=0;j<4;j++) {
    const a=bays[j]+.441,b=bays[j+1]-.451,x=(a+b)/2;
    const base=3.686;
    B(a,.019,base-.252,b,2.151,base+.066,clay);
    B(a,.303,base-.281,b,.557,base-.243,glow);
    const split=j===3?1:2;
    for(let k=0;k<split;k++){
      const l=a+k*(b-a)/split,r=a+(k+1)*(b-a)/split;
      const d=k===0&&j!==3?.748:.149;
      if(!k){
        B(l,.69,.132,r,1.713,.212,ash);
        door((l+r)/2,d+.18,.211,1.742,2.491,pewter);
        if(j!==3)hall(l,r,j);
        for(const [p,q] of [[l,(l+r)/2-.871],[(l+r)/2+.871,r]]) {
          panel(p,q,d+.19,.219,2.711,glass);
          B(p,d+.113,.196,p+.061,d+.283,2.733,pewter);
        }
        panel(l,r,d+.209,2.671,3.441,glass);
        B(l,d+.11,2.644,r,d+.254,2.73,pewter);
        if(j!==3)line(String(658+j*2),(l+r)/2,d+.089,3.024,.873,.173,cream);
        if(j===2){
          B(l+.103,d+.112,.309,l+.558,d+.211,.864,pine);
          for(let t=0;t<5;t++)B(l+.132,d+.073,.358+t*.092,l+.515,d+.124,.387+t*.092,oak);
          B(r-.333,d+.142,1.037,r-.061,d+.208,2.211,pewter);
          for(let t=0;t<7;t++)B(r-.314,d+.127,1.131+t*.14,r-.089,d+.159,1.166+t*.14,zinc);
        }
        B(l+.076,d+.037,1.126,l+.281,d+.13,1.556,ink);
        for(let k=0;k<3;k++)B(l+.11,d+.018,1.182+.077*k,l+.224,d+.058,1.221+.077*k,brass);
      }else returnWindow(l+.089,r-.099,.491,3.376,d,terracotta,2,j);
      B(l,.088,.166,l+.074,d+.328,3.464,clay);
      B(r-.079,.088,.173,r,d+.29,3.447,clay);
    }
    panel(a,b,2.347,.17,base,j===3?lead:cream);
    if(j===0){
      joinery(b-1.012,1.201,.872);
      B(x-.063,.639,.197,b-.185,.841,.891,oak);
    }
    if(j===1){
      bench(b-1.32,.971,.181,paint.bottle);
      cachepot(x+.473,.741,.18,.262);
      rod(v(b-.71,1.133,2.294),v(b-.71,1.133,3.428),.017,ink,5);
      rod(v(b-.71,1.133,2.214),v(b-.71,1.133,2.417),.219,glow,12);
    }
    if(j===2){
      // A desk at 662, visible behind the mullion. Preserve the matching
      // lintels of the built pair, but not a second copy of the 658 case.
      const u=b-1.478;
      B(u-.842,.613,.994,u+.835,1.273,1.069,pine);
      for(const p of [u-.769,u+.73])B(p,.683,.421,p+.061,1.186,.998,pewter);
      B(u-.316,.938,1.073,u+.195,1.149,1.103,pewter);
      B(u-.092,.963,1.092,u+.031,1.016,1.345,zinc);
      B(u-.531,.855,1.238,u+.342,.971,1.731,ink);
      B(u-.492,.841,1.273,u+.31,.856,1.704,paint.sky);
      B(u-.412,.669,1.073,u+.093,.813,1.092,lead);
      rod(v(u+.532,.983,1.076),v(u+.532,.983,1.76),.016,brass,6);
      rod(v(u+.532,.983,1.711),v(u+.532,.983,1.949),.169,glow,10,.099);
      for(let k=0;k<7;k++)B(x+.137,.377,3.172-k*.101,b-.203,.446,3.247-k*.101,cream);
      cachepot(a+.403,1.154,.243,.166);
      B(x+.121,.624,.134,b-.104,.836,.664,ash);
      for(let k=0;k<6;k++)B(x+.164+.404*k,.571,.222,x+.234+.404*k,.694,.619,lead);
    }
    if(j===3){
      for(let k=0;k<3;k++){
        const z=.739+k*.489;
        B(a+.194,1.25,z,a+1.764,1.477,z+.339,pewter);
        for(let j=0;j<6;j++)B(a+.244+j*.254,1.193,z+.184,a+.378+j*.254,1.268,z+.26,cream);
      }
      cachepot(b-.498,.391,.188,.317);
    }
    for(let k=0;k<2;k++){
      const z=base+(h-base)*k/2,t=z+(h-base)/2;
      const p=a+(b-a)*.39,q=p+.548,flip=j===3;
      const L=flip?b-(p-a):p,R=flip?L-.548:q;
      B(a,.004,z,b,2.254,z+.246,clay);
      B(a,.017,t-.443,b,2.231,t-.046,clay);
      B(Math.min(L,R),.004,z,Math.max(L,R),1.684,t,terracotta);
      returnWindow(flip?L:a,flip?b:p,z+.429,t-.41,.226,clay,2,j);
      const l=flip?a:q,r=flip?R:b;
      returnWindow(l,r,z+.242,t-.391,1.224,clay,3,k);
      railings(l,r,z+.231,.081);
      if(j===0||j===3&&k===1)cachepot(r-.348,.512,z+.251,.201);
      if(j===2&&!k)bench(l+1.146,.356,z+.239,ash);
    }
  }
  for(const x of bays){
    const l=Math.max(x-.454,0),r=Math.min(x+.444,w);
    B(l,-.082,.118,r,2.111,h-.083,clay);
    B(l,-.156,.141,r,.151,.531,stone);
    B(l,-.104,3.369,r,.133,3.701,terracotta);
    for(let z=3.83;z<h-.22;z+=.294)panel(l,r,-.084,z,z+.011,wall.brown);
  }
}
// A separate volume at 666. The entrance desks are set behind the
// glass, with the drop ceiling carried through the vestibule.
export function suite(a,b){
  const pitch=(b-a)/15,u=i=>a+pitch*i;
  for(const [j,k] of [[0,2],[3,5],[6,8],[12,15]]){
    B(u(j)+.235,.449,.188,u(k)-.204,.741,.354,pewter);
    B(u(j)+.199,.511,2.288,u(k)-.175,.711,2.358,lead);
    for(let i=j;i<k;i++){
      B(u(i)+.216,.448,2.243,u(i+1)-.176,.549,2.296,glow);
      if(i===0||i===4||i===12||i===14)cachepot(u(i+.53),.721,.346,.227);
    }
  }
  joinery(u(1.413),.96,.769);
  bench(u(4.025),.684,.348,paint.bottle);
  // Keep one book alcove. A partial blind and dropped light face
  // the green seating at the centre of the glazed lounge.
  B(u(5.286),.787,2.733,u(6.214),.839,3.808,cream);
  B(u(5.262),.734,2.691,u(6.227),.878,2.772,pewter);
  for(const j of [6.457,7.53]){
    const x=u(j);
    B(x-.016,1.188,2.141,x+.019,1.219,3.941,pewter);
    B(x-.211,1.023,2.044,x+.208,1.414,2.253,glow);
  }
  B(u(6.383),.586,.264,u(6.982),.901,.349,pewter);
  B(u(6.653),.692,.337,u(6.702),.799,.72,pine);
  B(u(6.348),.568,.717,u(7.018),.959,.791,pine);
  for(const i of [9,11]) {
    const x=u(i);
    B(x-.119,.072,.145,x+.126,.829,3.786,pewter);
    B(x-.146,.046,1.084,x+.143,.111,1.696,zinc);
    for(let j=0;j<5;j++)B(x-.108,.041,1.207+j*.074,x+.096,.058,1.244+j*.074,ink);
  }
  B(u(9)-.06,-.633,3.197,u(11)+.061,.814,3.57,pewter);
  line('666',u(10),-.687,3.377,.891,.235,cream);
  B(u(12)+.103,.15,.264,u(15)-.249,.222,.576,stone);
  B(u(12)+.408,.412,1.098,u(13)-.097,.483,2.119,pine);
  for(let i=0;i<4;i++)B(u(12)+.489,.39,1.363+.116*i,u(13)-.176,.442,1.409+.116*i,cream);
}
