// Brunswick, north of the Bloor crossing. For measured and
// inferred parts of both fronts see docs/bloor-north-side29.md.
import {M,B,v,span,plate,perimeter,quad,rod,tri,pair,panel,glazing,
  zinc,stone,brass,oak} from '../charles/parts.js';
import {bar,frame,disc,globe} from '../bloor-annex/shop-millwork.js';
import {court310,court313,lawnSeats,gardenZ,pathZ,stair313,top313}
  from '../../../../simulation/campus/north-side29.js';

const brick=new M(0xa56347,.0215),russet=new M(0x874e39,.0215),umber=new M(0x774d40,.0215),
  brown=new M(0x704639,.0218),wine=new M(0x503a36,.0218),pale=new M(0xd6cabc,.0216),
  limestone=new M(0xe5dfd1,.0216),iron=new M(0x2b2c32,.411),alloy=new M(0x474952,.401),
  trim=new M(0xe9e5dd,.0218),green=new M(0x426055,.0218),spruce=new M(0x23473d,.0218),
  graphite=new M(0x363d49,.36),soffit=new M(0x90928f,.361),roof=new M(0xe0ded4,.0213),
  slate=new M(0x484850,.0213),tile=new M(0x353c48,.0213),cotton=new M(0xe5ded0,.0219),
  drape=new M(0xbdb7ae,.0219),walnut=new M(0x744833,.0218),aqua=new M(0x5abaca,.0218),
  pad=new M(0xa2c9d8,.0219),grass=new M(0x72824b,.0212),paving=new M(0xc2b2a0,.0214),
  loam=new M(0x654736,.0214),pot=new M(0x373838,.368),rose=new M(0xc63a4b,.0219),
  shadow=new M(0x413936,.37916),plaster=new M(0x82756a,.3793),upper=glazing(-7),glass=glazing(-6);
const blue=[0x505865,0x495260,0x434e60,0x515c71,0x444d60].map(c=>new M(c,.0213));
const cedar=[0x415732,0x55703a,0x334827,0x64723c,0x495e2e].map(c=>new M(c,.0212));

// Hole through each wall. Back and reveal depths are independent of the
// glass setback. The projecting bays share an undivided room behind them.
function recess(a,b,z,t,back,m=plaster){
  panel(a,b,back,z,t,m);
  for(const x of [a,b])B(x-.019,.004,z,x+.019,back,t,trim);
  B(a,0,z-.024,b,back,z+.004,walnut);
  B(a,0,t-.007,b,back,t+.021,trim);
}
function sash(a,b,z,t,m,split=0,d=.102,inside=upper){
  frame(a,b,d-.101,z,t,.067,m,.135);
  frame(a+.059,b-.059,d-.066,z+.058,t-.058,.037,m,.095);
  panel(a+.051,b-.051,d,z+.048,t-.048,inside);
  if(split){
    const q=z+(t-z)*split;
    B(a+.041,d-.083,q-.028,b-.043,d+.009,q+.031,m);
    B(a+.053,d-.071,q-.045,b-.051,d-.021,q-.024,alloy);
  }
}
function screen(a,b,z,t,d){
  B(a,d,z,b,d+.038,t,cotton);
  for(let j=z+.017;j<t-.012;j+=.043)panel(a,b,d-.006,j,j+.011,drape);
}
function curtain(x,y,z,t,s){
  const u=x+s*.201,h=z+.37*(t-z);
  for(let i=0;i<6;i++){
    const p=x+s*(i*.059-.031),q=x+s*(i*.024-.035),r=u+s*(i*.026-.062);
    const d=y-.021*(i%2);
    quad(v(p,d,t),v(q,d,h),v(q+.069,d,h),v(p+.089,d,t),i%2?cotton:drape);
    quad(v(q,d,h),v(r,d,z),v(r+.073,d,z),v(q+.069,d,h),i%2?cotton:drape);
  }
  B(x-.124,y-.062,h-.029,x+.178,y+.029,h+.034,drape);
}
function ac(x,y,z,w=.577){
  B(x-w/2,y,z,x+w/2,y+.386,z+.331,trim);
  B(x-w*.428,y-.009,z+.038,x+w*.419,y,z+.296,alloy);
  for(let j=-5;j<=5;j++)B(x+j*w*.071-.009,y-.018,z+.046,x+j*w*.071+.01,y+.005,z+.283,soffit);
  for(const q of [.068,.17,.267])B(x-w*.408,y-.022,z+q,x+w*.413,y,z+q+.009,trim);
}
// Each angled cheek has a hung sash. The middle pane has no meeting
// rail. The lowest southern sash carries the box air conditioner.
function shingle(w,z,t){
  B(-.014,.009,z,w+.014,.148,t,tile);
  const rows=Math.max(1,Math.round((t-z)/.157)),n=Math.round(w/.195);
  for(let i=0;i<rows;i++){
    const s=z+i*(t-z)/rows,e=z+(i+1)*(t-z)/rows;
    for(let j=0;j<n+(i%2);j++){
      const a=Math.max(0,(j-.5*(i%2))*w/n)+.004,b=Math.min(w,(j+1-.5*(i%2))*w/n)-.004;
      const m=blue[(i+3*j+(i*j)%3)%5];
      quad(v(a,-.028,s),v(b,-.028,s),v(b,.006,e-.005),v(a,.006,e-.005),m);
      quad(v(a,-.028,s),v(a,.014,s),v(b,.014,s),v(b,-.028,s),graphite);
    }
  }
}
const levels=[[4.032,5.845],[7.043,8.739],[9.867,11.279]];
function foldedBay(x,side){
  const a=x-1.429,b=x+1.429;
  const trace=[[a,0],[x-.693,-.597],[x+.693,-.597],[b,0]];
  plate(trace,2.946,graphite,true);
  plate(trace,11.686,graphite);
  for(let j=0;j<3;j++)span(trace[j],trace[j+1],w=>{
    let low=2.946;
    for(const [k,[z,t]]of levels.entries()){
      shingle(w,low,z-.055);
      B(-.021,-.074,z-.094,w+.021,.152,z+.034,graphite);
      B(-.024,-.091,z-.038,w+.024,.071,z+.004,alloy);
      sash(-.018,w+.018,z,t,iron,j===1?0:.493);
      B(-.028,-.064,t-.026,w+.028,.126,t+.101,graphite);
      B(-.025,-.097,t+.057,w+.025,.094,t+.116,alloy);
      if(j===0&&side===-1&&k===0)ac(w/2,-.272,z+.042,.671);
      if((side===1&&j===1&&k===1)||(side===-1&&k===2))screen(.082,w-.08,z+.086,t-.063,.189);
      else if(j!==1&&k!==1)screen(.083,w-.083,(z+t)/2,t-.067,.179);
      if(k===1&&side===-1)for(const s of pair)curtain(s<0?.098:w-.121,.216,z+.029,t-.015,-s);
      low=t+.115;
    }
    shingle(w,low,11.666);
    B(-.024,-.062,11.63,w+.024,.105,11.7,graphite);
  });
  for(const [k,[z,t]]of levels.entries()){
    recess(a,b,z-.291,t+.271,2.026,k===0?shadow:plaster);
    for(const s of pair)B(x+s*1.433-.035,.025,z-.283,x+s*1.433+.035,2.018,t+.221,pale);
    if(k===1&&side===-1){
      for(let i=0;i<3;i++)B(b-.323,.144,z+.571+.372*i,b-.046,.921,z+.615+.372*i,oak);
      frame(x-.528,x+.657,1.843,z+.277,t-.371,.096,trim,.133);
      B(x-.689,1.771,z+1.032,x+.754,2.023,z+1.141,trim);
    }
  }
}
function bracket(x,z,y){
  B(x-.117,-.172,z-.683,x+.117,.104,z,alloy);
  B(x-.106,-y,z-.141,x+.106,.08,z,iron);
  for(const s of pair){
    const a=x+s*.087;
    rod(v(a,-.143,z-.608),v(a,-y+.04,z-.117),.046,alloy,6);
    for(const k of [.186,.48])disc(a,-.188,z-k,.018,zinc,8);
  }
  B(x-.127,-.22,z-.733,x+.127,.053,z-.636,graphite);
}
function balcony(x,z,round){
  const n=round?22:27,r=round?1.195:1.733;
  const loc=(i,h=0,inset=0)=>{
    const k=i*2/n-1;
    return v(x+k*(r-inset),-(round?.276+.687*(1-k*k):1.083)+inset,z+h);
  };
  const rail=round?.592:.472;
  for(let j=0;j<n;j++){
    const a=loc(j),b=loc(j+1),p=loc(j,-.187),q=loc(j+1,-.187);
    tri(v(x,0,z),a,b,alloy);tri(v(x,0,z-.187),q,p,iron);
    quad(p,q,b,a,graphite);
    for(const h of [.068,rail-.063,rail]){
      rod(loc(j,h,.075),loc(j+1,h,.075),h===rail?.024:.014,iron,5);
    }
  }
  for(let j=0;j<=n;j++){
    const q=loc(j,0,.075);
    bar(q.x,q.y,z,rail,j===0||j===n?.026:.012,iron,5);
  }
  for(const s of pair){
    const i=s<0?0:n,p=loc(i);
    const q=v(p.x,.024,z),a=v(p.x,.024,z-.187),b=loc(i,-.187);
    tri(v(x,0,z),...s<0?[q,p]:[p,q],alloy);
    tri(v(x,0,z-.187),...s<0?[b,a]:[a,b],iron);
    if(s<0)quad(a,b,p,q,graphite);else quad(b,a,q,p,graphite);
    const u=x+s*(r-.075);
    for(const h of [.068,rail])rod(v(u,p.y+.075,z+h),v(u,0,z+h),.019,iron,6);
    for(let d=p.y+.179;d<-.022;d+=.107)bar(u,d,z,rail,.013,iron,5);
    bracket(x+s*(round?.819:1.34),z-.182,round?.586:.996);
  }
}

export function northSide29(id,h,ring){
  if(id===357733)flat310(ring);
  else if(id===357860)brick313(ring);
  else return false;
  return true;
}

function flowers(x){
  bar(x,-.69,pathZ,.633,.176,pot,6,.254);
  for(let j=0;j<6;j++){
    const dx=.174*Math.cos(j),d=.174*Math.sin(j);
    globe(x+dx,-.69+d,.861,.128,cedar[j%5],5);
    globe(x+dx,-.69+d,.994+j%3*.042,.072,j%2?rose:trim,5);
  }
}
function hedge(a,b,y,short=false){
  B(a,y-.219,gardenZ,b,y+.219,short?.633:1.854,cedar[0]);
  const n=Math.ceil((b-a)/.347);
  for(let i=0;i<n;i++){
    const x=a+(b-a)*(i+.5)/n;
    for(let j=0;j<(short?1:4);j++)globe(x,y+.057*Math.sin(3*i+j),.566+j*.391,.29,cedar[(i+j*3)%5],5,1.34);
  }
}
function chair(x,d){
  const y=-d;
  for(const s of pair){
    const u=x+s*.342;
    B(u-.032,y-.248,gardenZ,u+.033,y-.18,.781,aqua);
    rod(v(u,y+.418,gardenZ),v(u,y-.39,.549),.056,aqua,5);
    B(u-.061,y-.344,.763,u+.063,y+.247,.81,aqua);
  }
  B(x-.326,y-.369,.497,x+.326,y+.172,.594,pad);
  for(let i=-3;i<=3;i++){
    const a=x+i*.086,b=x+i*.108,t=1.265-.01*i*i;
    quad(v(a-.04,y+.101,.55),v(a+.04,y+.101,.55),v(b+.051,y+.349,t),v(b-.051,y+.349,t),aqua);
    quad(v(b-.051,y+.349,t),v(b+.051,y+.349,t),v(a+.04,y+.101,.55),v(a-.04,y+.101,.55),aqua);
  }
}
function front310(w){
  const x=w/2,L=court310.length;
  B(.046,-L,.058,w-.046,0,gardenZ,grass);
  B(.5,-2.231,.125,w-.5,0,pathZ,paving);
  B(x-.831,-L,.135,x+.831,-2.231,pathZ,paving);
  B(x-.644,-1.539,pathZ,x+.644,-.677,pathZ+.022,iron);
  for(const item of lawnSeats)chair(...item);
  for(const s of pair){
    const a=x+s*4.813;
    span([a,-L],[a,0],u=>hedge(0,u,0));
    hedge(x+(s<0?-4.82:1.16),x+(s<0?-1.16:4.82),-6.567,true);
    flowers(x+s*1.637);
  }
  // Brick piers between the two stacked bays and the centre balcony stack.
  for(const side of pair){
    const c=x+side*3.265;
    B(c-1.429,0,0,c+1.429,.22,.891,brick);
    B(c-1.429,0,2.441,c+1.429,.22,2.95,brick);
    for(const s of pair){
      const p=c+s*1.17,q=c+s*1.429;
      B(p,0,.891,q,.224,2.441,brick);
      for(const t of [1.22,1.808,2.204,2.654])B(p,-.035,t,q,.081,t+.156,limestone);
    }
    B(c-1.36,-.135,.713,c+1.36,.152,.891,pale);
    B(c-1.38,-.089,2.441,c+1.38,.129,2.749,limestone);
    recess(c-1.17,c+1.17,.891,2.441,1.421,shadow);
    for(const s of pair){
      sash(c+s*.813-.354,c+s*.813+.354,.891,2.441,iron,.5,.122,glass);
      screen(c+s*.813-.287,c+s*.813+.287,1.661,2.385,.309);
    }
    sash(c-.493,c+.493,.891,2.441,iron,0,.123,glass);
    foldedBay(c,side);
  }
  for(const [a,b]of [[0,x-4.694],[x-1.836,x-1.16],[x+1.16,x+1.836],[x+4.694,w]]){
    B(a,0,0,b,.195,11.676,brick);
    for(const z of [1.22,1.808,2.204,2.654])B(a,-.036,z,b,.132,z+.156,limestone);
  }
  B(x-1.16,0,0,x+1.16,.31,pathZ,stone);
  recess(x-1.16,x+1.16,pathZ,2.956,2.47,shadow);
  sash(x-.578,x+.578,pathZ,2.956,iron,0,.24,glass);
  B(x-.549,.095,pathZ,x+.549,.263,.884,iron);
  B(x-.467,.073,2.684,x+.479,.258,2.956,iron);
  bar(x-.421,.043,1.188,.548,.024,brass);
  for(const s of pair){
    const c=x+s*.858;
    sash(c-.304,c+.304,pathZ,2.956,iron,0,.243,glass);
    B(c-.284,.008,pathZ,c+.284,.266,1.042,iron);
    for(let j=0;j<3;j++){
      const z=1.099+.365*j;
      B(c-.262,-.126,z,c+.262,.132,z+.345,iron);
      B(c-.208,-.143,z+.042,c+.206,-.125,z+.279,alloy);
      B(c-.139,-.15,z+.183,c+.138,-.144,z+.235,pale);
    }
  }
  B(x-1.587,-.063,2.956,x+1.587,.221,3.26,limestone);
  let p=2.956;
  for(const [i,[s,t]]of levels.entries()){
    const z=s-.233;
    B(x-1.16,0,p,x+1.16,.314,z,brick);
    B(x-1.16,0,z,x-.881,.23,t,brick);
    B(x+.881,0,z,x+1.16,.23,t,brick);
    recess(x-.881,x+.881,z,t,1.93);
    sash(x-.449,x+.449,z,t,iron);
    for(const side of pair){
      const c=x+side*.667;
      sash(c-.232,c+.232,z,t,iron,.535);
      for(let j=0;j<6;j++)B(x+side*.884,-.034,z+(t-z)*j/6,x+side*(j%2?1.172:1.039),.094,z+(t-z)*(j+1)/6,limestone);
    }
    B(x-1.076,-.058,t,x+1.076,.099,t+.238,limestone);
    balcony(x,z,i!==0);
    p=t;
  }
  B(x-1.16,0,p,x+1.16,.221,11.676,brick);
  B(-.292,-.833,11.64,w+.292,.17,11.798,soffit);
  for(let u=0;u<w;u+=.16)B(u,-.794,11.623,u+.012,.082,11.655,alloy);
  B(-.32,-.872,11.782,w+.32,.114,11.938,graphite);
}
function secondary(w,z,axes,m){
  let a=0;
  for(const c of axes){
    const l=c-.466,b=c+.466;
    B(a,0,0,l,.172,z,m);
    let p=0;
    const rows=z>9?[1.083,4.14,7.06,9.875]:[1.47,4.68];
    for(const s of rows){
      B(l,0,p,b,.173,s,m);
      const t=s+1.328;
      recess(l,b,s,t,.936,shadow);
      sash(l,b,s,t,z>9?iron:trim,.464,.13);
      B(l-.067,-.11,s-.113,b+.067,.157,s,stone);
      p=t;
    }
    B(l,0,p,b,.173,z,m);
    a=b;
  }
  B(a,0,0,w,.181,z,m);
}
function flat310(ring){
  perimeter(ring,(w,i)=>{
    if(i===1)front310(w);
    else secondary(w,11.74,i===3?[1.93,4.63,8.454]:i===0?[3.325,7.483,12.058]:[3.112,6.451,10.234,13.54],i===0?russet:brick);
    B(-.013,-.046,11.73,w+.013,.169,11.914,alloy);
    B(-.024,-.075,11.91,w+.024,.212,11.981,roof);
  });
  plate(ring,11.77,roof);
  for(const x of [-208.212,-203.792,-195.361])for(const y of [660.543,669.844]){
    B(x-.207,y-.209,11.758,x+.21,y+.216,11.892,zinc);
    bar(x,y,11.866,.554,.125,alloy);
    bar(x,y,12.387,.091,.179,soffit);
  }
  B(-195.39,664.677,11.769,-194.58,665.51,11.904,russet);
}
function front313(w){
  const s=stair313,t=top313,L=court313.length;
  B(.026,-L,.054,7.422,0,gardenZ,grass);
  B(s.x-s.half,-L,.088,s.x+s.half,0,pathZ,paving);
  B(s.x-s.half,-s.landing,.117,s.x+s.half,.108,t,brown);
  for(let j=0;j<s.n;j++){
    const d=s.landing+s.run*j,z=t-j*s.rise;
    B(s.x-s.half,-d-s.run,.129,s.x+s.half,-d,z-.051,spruce);
    B(s.x-s.half,-d-s.run-.034,z-.051,s.x+s.half,-d,z,green);
  }
  for(const d of pair){
    const x=s.x+d*.703;
    B(x-.058,-2.9,.184,x+.058,-2.781,1.285,green);
    rod(v(x,-2.863,1.237),v(x,-.741,t+.906),.042,iron,6);
    B(x-.054,-.757,t,x+.054,.092,t+.94,green);
  }
  span([7.176,-L],[7.176,-.31],u=>hedge(0,u,0));
  B(0,0,0,w,.234,t,umber);
  B(0,0,t,.479,.303,4.096,umber);
  B(.479,0,3.634,1.856,.311,4.096,green);
  B(.479,.167,t,1.856,.276,3.634,wine);
  frame(.479,1.856,.046,t,3.634,.109,trim,.15);
  panel(.733,1.58,.131,2.364,3.426,glass);
  disc(1.56,.095,t+.897,.046,brass);
  B(1.856,0,t,2.046,.276,4.096,trim);
  for(const [a,b,z,h]of [[2.046,w,t,4.096],[0,w,4.738,6.593]]){
    recess(a,b,z,h,1.023,shadow);
    const n=z>4?6:4;
    for(let j=0;j<n;j++)sash(a+j*(b-a)/n,a+(j+1)*(b-a)/n,z,h,trim,.509,.138,z>4?upper:glass);
  }
  B(0,0,4.096,w,.232,4.738,green);
  B(0,0,6.593,w,.25,6.873,umber);
  for(const z of [t,4.034,4.707,6.57])B(-.077,-.632,z-.113,w+.072,.171,z,trim);
  B(-.138,-.793,6.75,w+.138,.156,6.942,wine);
  for(const x of [.181,2.01,w-.154]){
    B(x-.095,-.567,t,x+.095,-.373,6.778,trim);
    B(x-.153,-.611,t,x+.153,-.327,t+.214,stone);
  }
  for(let x=2.113;x<w-.214;x+=.171){
    B(x,-.523,t+.146,x+.057,-.437,t+.832,trim);
    B(x-.029,-.55,t+.401,x+.088,-.41,t+.557,trim);
  }
  for(const z of [t+.099,t+.795])B(2,-.557,z,w,-.402,z+.093,trim);
  for(let j=0;j<12;j++)B(3.932,-.473,t+.915+j*.146,w-.091,-.41,t+.947+j*.146,trim);
  for(let j=0;j<8;j++)B(3.932+j*.142,-.47,t+.86,3.964+j*.142,-.407,4.02,trim);
  ac(w-.743,-.373,4.775);
}
function brick313(ring){
  perimeter(ring,(w,i)=>{
    if(i===1)front313(w);
    else if(i===3)secondary(w,6.847,[1.087],umber);
    else if(i===4)secondary(w,6.847,[11.386,14.667],umber);
    else if(i===5)secondary(w,6.847,[1.334,4.921],russet);
    else B(0,0,0,w,.194,6.847,umber);
    if(i!==1)B(-.056,-.147,6.773,w+.061,.234,6.923,wine);
    if(i===3)for(const z of [1.391,4.319,6.415])B(0,-.069,z,w,.159,z+.124,pale);
  });
  plate(ring,6.866,slate);
  const a=v(-166.598,670.981,6.91),b=v(-153.238,670.981,6.91),c=v(-153.238,679.344,6.91),d=v(-166.598,678.71,6.91);
  const l=v(-163.529,674.979,9.467),r=v(-156.383,674.979,9.467);
  quad(a,b,r,l,tile);tri(b,c,r,slate);quad(c,d,l,r,slate);tri(d,a,l,tile);
  for(const [u,p]of [[a,l],[b,r],[c,r],[d,l],[l,r]])rod(u,p,.084,graphite,5);
  const e=v(-168.317,673.271,6.94),f=v(-168.317,678.74,6.94),g=v(-166.314,676.012,8.676);
  tri(f,e,g,tile);quad(e,v(-162.898,673.271,6.94),v(-162.898,676.012,8.676),g,slate);
  quad(g,v(-162.898,676.012,8.676),v(-162.898,678.74,6.94),f,slate);
  B(-162.697,671.739,6.801,-161.977,672.16,9.633,russet);
  B(-162.766,671.668,9.591,-161.907,672.23,9.741,stone);
  B(-153.514,671.119,6.872,-149.91,677.772,7.014,slate);
  B(-152.71,673.498,7.014,-151.686,675.21,7.2,alloy);
  B(-152.62,673.592,7.2,-151.782,675.118,7.236,soffit);
}
