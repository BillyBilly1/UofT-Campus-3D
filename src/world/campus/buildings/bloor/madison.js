// The historic wing of KESKUS. Local +X points south along Madison.
// HouseSigma (before restoration) for the openings. No former temple sign
// or enclosed front addition. The site fence and porch are interpolated.
import {M,span,B,v,Y,rod,quad,tri,panel,arch,glazing,stone,cream,brass,iron,lead,pair} from '../charles/parts.js';
import {sash} from '../bloor-annex/upper-front.js';
import {roundel} from '../bloor-annex/counter.js';
const red=new M(0xa7543b,.0215), dark=new M(0x482e24,.0218),slate=new M(0x4a4948,.0213);
const limestone=new M(0xd2bca2,.0216), copper=new M(0x596761,.36), gravel=new M(0x867b6a,.0212);
function band(w,z){
  B(-.009,-.079,z,w+.009,.136,z+.196,dark);
  for(let i=.092;i<w-.06;i+=.181)roundel(i,-.082,z+.098,.056,limestone,10);
}
function pier(w,high,aperture,arched=false){
  B(0,-.065,.131,w,.178,.973,stone);
  B(0,-.096,.946,w,.185,1.037,limestone);
  for(let j=0;j<2;j++){
    const s=1.519+j*3.449,r=aperture*.5,l=w*.5-r,t=w*.5+r,h=s+2.04;
    const a=j?4.192:1.029,b=j?high:4.192;
    panel(0,l,0,a,b,red);panel(t,w,0,a,b,red);panel(l,t,0,a,s,red);
    sash(l,t,s,h,b,arched&&j?'f':'s',red,dark,limestone,j?'curtain':'home',118+j);
    B(l-.083,-.098,s-.126,t+.083,.227,s+.018,dark);
    B(l+.035,.119,s+1.283,t-.035,.23,s+1.329,dark);
    if(!arched||!j)band(w,h+.023);
    if(!j)B(-.008,-.061,b-.126,w+.008,.082,b+.016,limestone);
  }
}
function peak(w,h){
  const x=w/2,H=h+2.351,run=Y.scale(5.631),apex=v(x,-1.031,H);
  const l=v(-.133,-1.031,h-.082),r=v(w+.134,-1.031,h-.082);
  // The attic is an actual round-headed light in the gable.
  const y=-.824,z=h+.776,radius=.387;
  const e=(H-z)/(H-h)*w/2;
  for(const side of pair){
    const a=x+side*radius,b=x+side*w*.5,c=x+side*e;
    const [lo,hi]=side===1?[a,b]:[b,a];
    const [inner,outer]=side===1?[a,c]:[c,a];
    quad(v(lo,y,h-.025),v(hi,y,h-.025),v(outer,y,z),v(inner,y,z),red);
    for(let j=0;j<10;j++){
      const p=i=>v(x+side*radius*Math.cos(i*Math.PI/20),y,z+radius*Math.sin(i*Math.PI/20));
      const [l,r]=side===1?[p(j+1),p(j)]:[p(j),p(j+1)];
      tri(l,r,v(c,y,z),red);
      tri(r,l,v(x,y,z),glazing(-7));
    }
    const tip=v(x,y,z+radius),edge=v(c,y,z);
    tri(side===1?tip:edge,side===1?edge:tip,v(x,y,H),red);
    const toe=side===1?r:l;
    const [a0,a1]=side===1?[apex,toe]:[toe,apex];
    quad(a0,a1,a1.add(run),a0.add(run),slate);
    const lip=Y.scale(.237);
    quad(a0,a0.add(lip),a1.add(lip),a1,cream);
    for(let j=0;j<14;j++){
      const p=toe.add(apex.sub(toe).scale(j/14));
      rod(p,p.add(run),.018,lead,4);
    }
    rod(toe,apex,.123,cream,4);
    rod(toe.add(v(0,-.046,-.147)),apex.add(v(0,-.046,-.147)),.05,limestone,4);
    rod(toe,toe.add(run),.066,copper,6);
    const u=x+side*.277;
    B(u-.088,-.889,h-.022,u+.083,.033,h+.137,stone);
  }
  arch(x,y-.03,z,radius,.092,.167,limestone);
  panel(x-radius,x+radius,y,h-.02,z,glazing(-7));
  panel(x-radius-.032,x+radius+.032,y+.201,h-.04,z+radius+.062,dark);
  tri(r.add(run),l.add(run),apex.add(run),red);
  B(x-.02,y-.024,h-.016,x+.02,y+.112,z+radius,dark);
  B(x-radius-.094,y-.119,h-.065,x+radius+.094,y+.119,h+.048,limestone);
  rod(apex,apex.add(run),.089,lead,7);
}
function stair(w){
  const x=w*.492;
  for(let i=0;i<6;i++){
    const a=-2.727+i*.285;
    B(x-.952,a,.128,x+.952,-.021,.154+.151*(i+1),stone);
    B(x-.973,a-.031,.267+i*.151,x+.973,a+.26,.316+i*.151,limestone);
  }
  for(const s of pair){
    const u=x+s*.839;
    for(let j=0;j<=6;j++){
      const p=v(u,-2.624+j*.286,.298+j*.151);
      rod(p,p.add(v(0,0,.842)),.022,iron,7);
    }
    rod(v(u,-2.714,1.096),v(u,-.894,2.055),.033,iron,8);
    rod(v(u,-.894,2.055),v(u,-.041,2.055),.033,iron,8);
  }
  const oak=new M(0x684830,.0218);
  panel(0,w,0,1.032,4.194,red);
  B(x-.751,-.097,1.038,x+.751,.044,3.716,dark);
  for(const s of pair){
    const c=x+s*.308;
    B(c-.298,-.128,1.065,c+.298,-.083,3.185,oak);
    panel(c-.21,c+.21,-.136,1.745,3.047,glazing(-6));
    B(c-.217,-.153,1.229,c+.217,-.123,1.568,dark);
    rod(v(x+s*.114,-.197,1.865),v(x+s*.114,-.197,2.213),.024,brass,7);
  }
  panel(x-.629,x+.629,-.119,3.241,3.61,glazing(-6));
  B(-.002,-.193,3.786,w,.103,3.909,limestone);
  // Individual treads, rail and lintel replace the old sign over the porch.
}
export function heritageWing(i,w,h){
  if(i===5){
    const start=w-3.146;
    pier(start,h,.91,true);
    const edges=[[start,0],[start+.797,-.818],[w-.797,-.818],[w,0]];
    for(let n=0;n<3;n++)span(edges[n],edges[n+1],length=>pier(length,h,n===1?1.065:.663));
    span([start,0],[w,0],length=>peak(length,h));
    B(start,-.81,h-.11,w,.037,h,limestone);
    for(const x of [start-.092,w+.09]){
      rod(v(x,-.11,.33),v(x,-.11,h),.061,copper,8);
      for(const z of [.87,3.559,5.112,7.484])B(x-.08,-.195,z,x+.08,.012,z+.051,lead);
    }
    B(.216,3.724,h-.137,.818,4.316,h+2.037,red);
    B(.157,3.663,h+1.8,.879,4.371,h+1.887,limestone);
    B(.244,3.796,h+2.019,.736,4.238,h+2.197,lead);
    B(-2.894,-8.732,.067,w+3.216,-.048,.151,gravel);
    for(let j=0;j<6;j++)B(-2.831,-8.673+1.313*j,.148,-.033,-7.384+1.313*j,.178,stone);
    for(let j=0;j<=6;j++){
      const u=-2.836+j*1.674;
      B(u-.035,-8.351,.142,u+.035,-8.289,1.921,iron);
      if(j===6)continue;
      for(const z of [.287,1.697])B(u,-8.346,z,u+1.674,-8.298,z+.043,iron);
      for(let k=1;k<12;k++)B(u+k*.139-.012,-8.34,.194,u+k*.139+.012,-8.31,1.772,iron);
      if(j<2)rod(v(u,-8.344,.291),v(u+1.674,-8.344,1.728),.02,iron,5);
    }
    return true;
  }
  if(i===3){
    stair(w);
    panel(0,w,0,4.192,4.98,red);
    panel(0,.512,0,4.98,h,red);panel(w-.512,w,0,4.98,h,red);
    sash(.512,w-.512,4.98,7.205,h,'f',red,dark,limestone,'curtain',111);
    B(0,-.182,h-.296,w,.146,h-.186,cream);
    return true;
  }
  if(i===8){pier(w,h,.936);return true;}
  return false;
}
