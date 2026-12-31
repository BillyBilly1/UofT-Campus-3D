// The shops on the Augusta return have different uses. HCD vol. 2 p.16
// shows white timber, two coloured shirts at 145 and the adjacent inward
// facing blinds at 147. Dimensions are bounded by the existing three lights.
import { B, v, panel, quad, roundel, rod, pole, tin, slate, iron, oak, cream, glass, daylight, letters } from './kit.js';
import {rowDoors} from './market-row-site.js';
import { paint, brass, redOak } from './joinery.js';

const amber=paint(0xe7ac31), cherry=paint(0xb72b32), ivory=paint(0xf3ead6),
  navy=paint(0x223d64), bottle=paint(0x0a5c43), green=paint(0x638a53), plum=paint(0x8e507a);

function pullover(x,y,h,col,edge,number){
  const p=(u,z,d=0)=>v(x+u,y+d,h-z);
  for(const s of [-1,1]){
    rod(p(0,.092),p(s*.227,.162),.014,oak,5);
    rod(p(s*.204,.18),p(s*.36,.347),.103,col,8,.097);
    rod(p(s*.36,.347),p(s*.381,.37),.098,edge,8,.096);
  }
  rod(p(0,-.017),p(0,.112),.009,tin,5);
  // Soft shoulders and an oval collar. The ribbed hem hangs free of the shelf.
  const loop=(j,drop,w,d)=>p(w*Math.cos(j*Math.PI/6),drop,d*Math.sin(j*Math.PI/6));
  for(let i=0;i<12;i++){
    for(const [a,b,wa,wb,da,db,m] of [
      [.075,.109,.083,.092,.051,.061,edge],[.109,.185,.092,.257,.061,.087,col],
      [.185,.701,.257,.211,.087,.063,col],[.701,.739,.211,.217,.063,.062,edge]
    ])quad(loop(i+1,a,wa,da),loop(i,a,wa,da),loop(i,b,wb,db),loop(i+1,b,wb,db),m);
  }
  if(number) letters(number,x,y-.092,h-.411,.269,.221,edge,1,.014);
  else if(col===cherry){
    for(const s of [-1,1]){
      rod(p(s*.12,.215),p(s*.22,.32),.012,edge,6);
      rod(p(s*.22,.32),p(s*.259,.388),.012,edge,6);
    }
    panel(x-.104,x+.108,y-.097,h-.385,h-.355,edge);
    panel(x-.103,x+.037,y-.096,h-.428,h-.398,amber);
    roundel(x+.075,y-.095,h-.438,.033,ivory,7);
  }else {
    roundel(x,y-.095,h-.376,.089,edge,11);
    panel(x-.119,x+.119,y-.092,h-.522,h-.503,edge);
  }
}

function cameras(l,r){
  // Retro Heads. Move one lens up above the counter on a tripod.
  const mid=(l+r)/2;
  B(l+.064,1.33,.482,r-.043,1.783,1.164,redOak);
  B(l+.052,1.319,1.164,r-.036,1.789,1.208,oak);
  rod(v(l+.011,1.087,2.226),v(r-.011,1.087,2.226),.021,tin,6);
  for(const x of [l+.112,r-.117])pole(x,1.087,.482,2.246,.019,iron,6);
  pullover(mid-.493,1.087,2.226,navy,ivory,'93');
  // Two side stock bays at different heights. The shirts are hung from
  // the original rail, away from the right-hand tripod.
  if(mid-l>1.331) pullover(l+.499,1.087,2.226,cherry,cream);
  for(const p of [l+.164,r-.172]){
    B(p-.049,1.31,1.208,p+.046,1.79,2.52,redOak);
    B(p-.054,1.248,2.455,p+.054,1.786,2.519,iron);
    rod(v(p,1.271,2.484),v(p,.887,2.371),.043,iron,8,.074);
    rod(v(p,.889,2.374),v(p,.861,2.361),.061,daylight,8);
  }
  for(const [j,u]of [[0,l+.221],[1,r-.654]]){
    const h=j?2.118:1.729;
    B(u-.019,1.331,h,u+.451,1.782,h+.039,oak);
    for(const i of [0,1]){
      const x=u+.089+.213*i,t=h+.179+.059*(j!==i);
      pole(x,1.471,h+.039,t,.081,iron,10);
      pole(x,1.471,t-.037,t-.02,.086,j?tin:brass,10);
      pole(x,1.471,t,t+.017,.078,slate,10);
    }
  }
  const tripod=mid+.712;
  for(const [u,y] of [[-.246,1.341],[.249,1.345],[.082,1.753]])
    rod(v(tripod+u,y,1.208),v(tripod,1.493,1.75),.019,tin,6);
  pole(tripod,1.493,1.714,1.833,.063,iron,8);
  B(tripod-.162,1.387,1.814,tripod+.158,1.596,2.011,bottle);
  B(tripod-.066,1.427,2.006,tripod+.061,1.534,2.072,slate);
  rod(v(tripod,1.398,1.912),v(tripod,1.222,1.912),.091,iron,11);
  roundel(tripod,1.218,1.912,.078,tin,12);
  roundel(tripod,1.215,1.912,.064,navy,12);
  roundel(tripod-.022,1.211,1.938,.014,cream,7);
  // The rear stock is carried by the wood counter.
  for(const [x,y,w,h,m] of [[mid-.326,1.418,.297,.277,bottle],
    [mid+.023,1.407,.358,.19,navy],[mid+.034,1.408,.283,.329,plum]]){
    const z=m===plum?1.398:1.208;
    B(x,y,z,x+w,y+.273,z+h,m);
    B(x-.009,y-.014,z+h-.041,x+w+.009,y+.277,z+h,cream);
  }
  B(l+.096,.348,.482,r-.086,.861,.816,iron);
  B(l+.077,.321,.816,r-.052,.894,.86,tin);
  for(const [x,m,len] of [[l+.399,cream,.12],[mid,iron,.203],[r-.429,oak,.067]]){
    B(x-.152,.587,.86,x+.152,.755,1.027,m);
    B(x-.067,.601,1.013,x+.042,.749,1.078,iron);
    pole(x+.108,.658,1.025,1.055,.031,tin,7);
    rod(v(x,.588,.943),v(x,.588-len,.943),.078,iron,11);
    roundel(x,.585-len,.943,.069,tin,12);
    roundel(x,.581-len,.943,.055,navy,12);
    roundel(x+.017,.577-len,.972,.012,cream,7);
  }
  panel(l+.108,r-.097,.296,.866,1.161,glass);
  B(mid-.632,1.749,2.266,mid+.631,1.82,2.574,navy);
  letters('RETRO HEADS',mid,1.739,2.422,1.152,.119,cream,1,.007);
}
function cards(l,r){
  const x=(l+r)*.5;
  B(l+.023,.505,.482,r-.021,1.185,.888,ivory);
  for(const a of [l+.246,r-.247])pole(a,.81,.883,2.119,.019,brass,7);
  rod(v(l+.151,.81,2.108),v(r-.148,.81,2.108),.023,brass,8);
  pullover(x-.887,.81,2.108,amber,ivory);
  pullover(x+.862,.81,2.108,cherry,ivory);
  // Cards on three inclined tiers, prints hung at the back and a canvas
  // tote. Abstract patterns are drawn independently of the shop's artwork.
  for(let j=0;j<3;j++){
    const y=.443+j*.124,z=.888+j*.118;
    B(x-.454,y,z-.028,x+.441,y+.145,z+.032,oak);
    for(let k=0;k<5;k++){
      const u=x-.34+.169*k,m=[cherry,navy,green,amber,plum][(k+j*2)%5];
      B(u-.074,y+.031,z,u+.073,y+.069,z+.193,cream);
      panel(u-.062,u+.062,y+.025,z+.057,z+.179,m);
      roundel(u-.017,y+.02,z+.136,.026,ivory,7);
    }
  }
  B(x-.042,.692,.887,x+.045,.846,1.121,oak);
  for(const [a,m] of [[l+.502,bottle],[x,amber],[r-.493,plum]]){
    B(a-.361,1.792,1.319,a+.36,1.834,2.441,oak);
    panel(a-.327,a+.326,1.787,1.355,2.401,ivory);
    panel(a-.271,a+.275,1.782,1.429,2.328,m);
    if(m===bottle)roundel(a+.07,1.776,2.137,.128,cream,12);
    else if(m===plum){
      for(let j=0;j<3;j++)panel(a-.16+j*.07,a+.027+j*.067,1.776,1.621+.196*j,1.741+.196*j,ivory);
    }else{
      roundel(a-.074,1.776,1.871,.182,navy,10);
      roundel(a+.074,1.774,2.011,.134,ivory,11);
    }
  }
  B(x-.197,.864,1.413,x+.198,.941,1.872,ivory);
  for(const s of [-1,1])rod(v(x+.137*s,.901,1.864),v(x,.81,2.112),.017,oak,5);
  for(const [dx,dz] of [[-.071,1.723],[.057,1.611],[-.048,1.543]]){
    roundel(x+dx,.859,dz,.049,cherry,9);
    roundel(x+dx+.019,.854,dz+.046,.017,bottle,6,.032);
  }
}
function blinds(l,r){
  // Tenant uncertain. Keep the HCD's mismatched blinds and low display.
  const step=(r-l)/3;
  for(const [i,drop,m] of [[0,.673,amber],[1,1.35,ivory],[2,.307,oak]]){
    const x=l+step*i;
    B(x+.021,.315,2.074,x+step-.022,.398,2.124,slate);
    for(let j=0;j<Math.floor(drop/.077);j++){
      const z=2.09-j*.077;
      quad(v(x+.036,.321,z-.074),v(x+step-.042,.321,z-.074),
        v(x+step-.042,.377,z),v(x+.036,.377,z),m);
    }
    for(const u of [x+.166,x+step-.166])pole(u,.349,2.114-drop,2.103,.007,cream,4);
    const rail=2.09-Math.floor(drop/.077)*.077;
    B(x+.031,.31,rail-.017,x+step-.021,.394,rail+.029,oak);
    B(x+.064,1.133,2.184,x+step-.072,1.276,2.227,iron);
    pole(x+step*.5,1.193,2.224,2.786,.018,tin,6);
    B(x+.081,1.149,2.171,x+step-.09,1.259,2.191,daylight);
  }
  // Keep the central blind closed as photographed. The case fronts
  // and unlabelled display pieces are inferred through the two gaps.
  B(l+.077,1.18,.482,r-.077,1.764,1.166,oak);
  for(const [a,b]of [[l+.128,l+step-.081],[l+step+.073,l+2*step-.072],[l+2*step+.094,r-.126]]){
    for(const z of [.579,.856]){
      B(a,1.122,z,b,1.209,z+.251,redOak);
      B((a+b)*.5-.087,1.083,z+.176,(a+b)*.5+.087,1.143,z+.197,brass);
    }
  }
  B(l+.147,.588,.482,l+.917,1.179,.741,slate);
  for(const [x,y,h,m]of [[.316,.732,.255,cream],[.692,.869,.337,bottle],[.53,.943,.186,amber]]){
    pole(l+x,y,.738,.741+h,.089,m,9);
    pole(l+x,y,.739+h,.774+h,.082,brass,9);
  }
  // Side reveal at 147, with a raised display and a desk lamp.
  const u=r-.987;
  B(u-.123,1.274,1.212,u+.138,1.721,1.854,redOak);
  for(const [j,k]of [1.274,1.518,1.799].entries()){
    B(u-.052,1.292,k,u+.779,1.754,k+.047,oak);
    if(j<2){
      for(const [x,w,m]of [[.24,.302,j?plum:green],[.593,.299,j?slate:cream]]){
        B(u+x-w/2,1.343,k+.047,u+x+w/2,1.685,k+.196,m);
        B(u+x-w/2-.003,1.337,k+.184,u+x+w/2+.003,1.694,k+.209,brass);
        B(u+x-.048,1.335,k+.09,u+x+.048,1.348,k+.149,ivory);
      }
    }
    B(u+.74,1.292,k-.062,u+.782,1.755,k+.011,oak);
  }
  B(u+.741,1.329,1.212,u+.789,1.753,1.854,redOak);
  const x=l+.782;
  pole(x,1.612,1.212,1.247,.121,slate,9);
  rod(v(x,1.61,1.241),v(x-.234,1.369,1.673),.014,brass,6);
  rod(v(x-.234,1.369,1.673),v(x+.044,1.12,1.748),.014,brass,6);
  rod(v(x+.044,1.12,1.748),v(x+.074,1.051,1.635),.042,bottle,9,.139);
  pole(x+.074,1.051,1.603,1.658,.061,daylight,9);
  B(r-.978,.673,.482,r-.167,1.115,.608,oak);
  for(const [x,z,w,m]of [[.351,.608,.342,ivory],[.358,.661,.315,slate],[.362,.718,.327,green],[.779,.608,.264,cream]]){
    B(r-x-w*.5,.798,z,r-x+w*.5,1.077,z+.052,m);
  }
  B(l+.063,1.162,1.166,r-.058,1.77,1.212,redOak);
  for(const [x,h,m] of [[l+.355,.264,amber],[l+step+.31,.287,green],[l+step+.569,.457,iron]]){
    rod(v(x,1.395,1.212),v(x,1.395,1.212+h),.103,m,8,.06);
    pole(x,1.395,1.21+h,1.254+h,.052,brass,8);
  }
}
// Keep the inner door visible from the street. A shallow cassette on one
// side wall is supported by its reveal and inside the existing vestibule.
export function augustaReturn(no){
  const {u,d,w,z}=rowDoors[no],camera=no==='143';
  const wall=u+w*(camera?.5:-.5),sign=camera?-1:1;
  const edge=wall+sign*.172,mid=wall+sign*.084;
  const l=Math.min(wall,edge),r=Math.max(wall,edge);
  for(const y of [d+.315,d+1.226])B(l,y,z+.007,r,y+.043,z+1.884,camera?oak:slate);
  for(const [i,k] of [.673,1.095,1.472,1.844].entries()){
    const b=z+k;
    B(l,d+.321,b,r,d+1.261,b+.037,camera?redOak:oak);
    B(l+.022,d+.379,b-.017,r-.021,d+1.197,b,daylight);
    if(i===3)break;
    if(camera){
      for(const [j,t]of [.456,.658,1.101].entries()){
        const y=d+t,h=b+.17+((i+j)%3)*.063;
        pole(mid,y,b+.037,h,.062,iron,9);
        pole(mid,y,h-.043,h-.019,.066,tin,9);
        pole(mid,y,h,h+.019,.061,j===i?navy:slate,10);
      }
    }else{
      const a=d+.42+i*.045;
      B(l+.025,a,b+.037,r-.015,a+.317,b+.174,i===0?bottle:plum);
      B(l+.023,a-.011,b+.17,r-.012,a+.325,b+.209,ivory);
      pole(mid,d+1.051,b+.037,b+.296-.048*i,.071,i===2?amber:green,9);
      pole(mid,d+1.051,b+.296-.048*i,b+.321-.048*i,.069,brass,9);
    }
  }
  const panelX=u+(camera?-.118:.111);
  // Surface-mounted strip on the front of the inner lintel. Stop at
  // its leading plane (1.467), above the inner leaf, not in the door.
  B(panelX-.197,d+1.389,z+2.016,panelX+.197,d+1.467,z+2.058,iron);
  B(panelX-.172,d+1.391,z+1.996,panelX+.172,d+1.454,z+2.016,daylight);
}
export function augustaDisplay(no,p,q){
  const l=p+.118,r=q-.118;
  if(no==='143') cameras(l,r);
  else if(no==='145') cards(l,r);
  else if(no==='147') blinds(l,r);
  B(l+.12,.477,2.714,r-.114,.579,2.803,daylight);
}
export function augustaCase(no,p,q){
  if(no==='143'||no==='147')augustaReturn(no);
  augustaDisplay(no,p,q);
}
