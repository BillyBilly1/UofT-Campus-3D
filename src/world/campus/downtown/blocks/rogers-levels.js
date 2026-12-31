// Two public levels at the north end of the Eaton Centre. The positions
// of the bank and steps are surveyed. Handrail transition lengths, tile
// pattern, shop fittings and visible services have been reconstructed.
import {M,plate,sides,frame,rod,quad,pole,v,steel,white,zinc,ink,iron,black} from '../geometry.js';
import {ceramic,clear,lettering,led,safety,light,wire,satin,door,vision,louvre} from './parts.js';
import {line,pt,box,footprint,slab,paving,acid,opal,recess,slate,
  parapet,concrete,ceiling,soffit,fin,brushed,limestone} from './rogers-site.js';
import {schoolUV,schoolXY,lowerSchool,bayService} from './rogers-plan.js';
import {westBreaks,apronY,openings,nwRun,midRun,district,showWalls,passage,entryZ,walkZ,
  lowerSoffit,schoolZ,span,tread,turn} from './rogers-walk.js';

import {fittings} from './rogers-cases.js';

const blackRubber=new M(0x242322,.204),gold=new M(0xd7a84d,.32),
  terrazzo=new M(0xd2c9b8,.0214),fleck=new M(0xb9b7b0,.0216),
  band=new M(0xb8ab93,.0214),darkFloor=new M(0x655e52,.0214),
  mat=new M(0x484344,.235),glow=new M(0xf7e8bb,1.34),
  trim=new M(0xb2b4b0,.519),hollow=new M(0x615956,.0218),
  oak=new M(0xa77850,.241),scarlet=new M(0xbd302c,.122),
  deepBlue=new M(0x194477,.319),pack=new M(0xb8a790,.283);
const comb=new M(0xd7b938,.36),treads=new M(0x6d7071,.42),gasket=new M(0x39393a,.332);

function stair(r){
  const pos=(u,d,z)=>pt(...turn(r,u,d),z);
  // Looking down, the positive local normal points to the east at
  // Canadian Tire and to the south along the escalator at Best Buy.
  const f=line(turn(r,r.a,r.p),turn(r,r.b,r.p)),w=r.w;
  const length=f.width,depth=length/r.n;
  for(let lane=0;lane<2;lane++){
    const q=w*lane,a=q-w/2+.089,b=q+w/2-.089;
    for(let j=0;j<=r.n;j++){
      const x=Math.max(0,(j-.5)*depth),u=Math.min(length,(j+.5)*depth),
        z=tread(j),back=tread(Math.max(0,j-1));
      f.cap(x,u,a,b,z,treads);
      if(j){
        quad(f.p(x,b,z),f.p(x,b,back),f.p(x,a,back),f.p(x,a,z),gasket);
        for(let d=a+.029;d<b-.04;d+=.062){
          quad(f.p(x+.005,d,z+.006),f.p(x+.005,d+.02,z+.006),
            f.p(x+.005,d+.02,back-.009),f.p(x+.005,d,back-.009),steel);
        }
      }
      for(let d=a+.048;d<b-.032;d+=.047)
        f.cap(x+.009,u-.009,d,d+.012,z+.0027,wire);
      for(const [l,t] of [[a,a+.043],[b-.043,b]])f.cap(x,u,l,t,z+.005,comb);
      f.cap(u-.018,u,a,b,z+.0055,j<3||j>24?comb:steel);
    }
    for(const [x,u,z] of [[-.287,0,entryZ],[length,length+.267,walkZ]]){
      f.cap(x,u,a,b,z+.007,trim);
      f.cap(x+.025,x+.05,a,b,z+.011,comb);
      for(let h=a+.046;h<b;h+=.076)f.cap(x,u,h,h+.013,z+.0114,gasket);
    }
  }
  const route=[[-.055,entryZ+.653],[.006,entryZ+.806],[.133,entryZ+.907],
    [.343,entryZ+.925],[length-.338,walkZ+1.003],[length-.098,walkZ+.966],
    [length+.021,walkZ+.85],[length+.047,walkZ+.72]];
  for(const d of [-w/2,w/2,w*1.5]){
    for(let j=1;j<route.length;j++){
      const [x,z]=route[j-1],[u,h]=route[j];
      rod(f.p(x,d,z),f.p(u,d,h),.046,blackRubber,10);
      const h0=t=>entryZ+(walkZ-entryZ)*Math.max(0,Math.min(1,t/length));
      const diag=(e,a,b,c,g,m)=>quad(f.p(x,e,a),f.p(u,e,b),f.p(u,e,c),f.p(x,e,g),m);
      diag(d,h0(x)+.117,h0(u)+.117,h-.043,z-.043,safety);
      for(const s of [-1,1]){
        diag(d+.071*s,h0(x)-.428,h0(u)-.428,h0(u)+.127,h0(x)+.127,trim);
        diag(d+.028*s,z-.083,h-.083,h-.043,z-.043,steel);
      }
      quad(f.p(x,d-.073,h0(x)+.13),f.p(u,d-.073,h0(u)+.13),
        f.p(u,d+.073,h0(u)+.13),f.p(x,d+.073,h0(x)+.13),satin);
    }
    for(const x of [.023,length-.038]){
      const z=x<1?entryZ:walkZ;
      f.box(x-.049,d-.069,z-.11,x+.045,d+.066,z+.722,brushed);
      f.box(x-.053,d-.046,z+.551,x+.049,d+.046,z+.636,black);
      f.box(x-.055,d-.03,z+.567,x+.051,d+.03,z+.619,d<0?glow:scarlet);
    }
  }
  // The underside drops through the ceiling at the edge of the shaft.
  quad(f.p(0,-w*.5,entryZ-.424),f.p(0,w*1.5,entryZ-.424),
    f.p(length,w*1.5,walkZ-.42),f.p(length,-w*.5,walkZ-.42),slate);
  for(const d of [-w/2,w*1.5]){
    for(const z of [.105,.97]){
      rod(f.p(.058,d,entryZ+z),f.p(length-.05,d,walkZ+z),.016,satin,7);
    }
    // Fixed guards above the sloping inner balustrades.
    const end=length-(r===nwRun?.23:.39);
    for(let j=0;j<5;j++){
      const x=.16+(end-.16)*j/5,b=.16+(end-.16)*(j+1)/5;
      f.wall(x+.009,b-.008,d+Math.sign(d)*.012,entryZ+.09,entryZ+1.053,safety);
      f.box(x-.026,d-.033,entryZ-.041,x+.026,d+.033,entryZ+1.096,fin);
    }
    f.box(0,d-.039,entryZ+1.04,end+.016,d+.039,entryZ+1.11,brushed);
  }
}
function stairLining(){
  for(const r of [nwRun,midRun]){
    stair(r);
    const f=line(turn(r,r.a,r.p),turn(r,r.b,r.p)),w=r.w;
    for(const d of [-w/2,w*1.5]){
      f.wall(0,f.width,d,lowerSoffit,entryZ,soffit);
      f.wall(f.width,0,d,lowerSoffit,entryZ,soffit);
      f.box(.01,d-.04,entryZ-.178,f.width-.01,d+.04,entryZ+.027,trim);
      f.box(.01,d-.019,lowerSoffit-.047,f.width-.01,d+.019,lowerSoffit+.067,trim);
    }
    for(const x of [0,f.width]){
      const a=x===0?x-.102:x;
      f.box(a,-w/2,lowerSoffit,a+.102,w*1.5,entryZ-.011,soffit);
    }
  }
}
function backWall(f,z,t,k){
  const w=f.width;
  f.wall(0,w,.001,z-.17,t+.05,soffit);
  f.rail(0,w,-.032,.027,z,z+.17,iron);
  f.rail(0,w,-.039,.039,t-.227,t,fin);
  const n=Math.ceil(w/1.61);
  for(let i=0;i<n;i++)f.rail(i*w/n+.01,(i+1)*w/n-.01,-.021,.003,z+.169,t-.228,
    [ceramic,ceiling,parapet,limestone][(k+Math.floor(i/3))%4]);
  if(w>3.12&&!(k===11&&z<0)){
    const a=.372*w;
    f.box(a-.054,-.062,z,a+1.163,.001,z+2.306,trim);
    f.rail(a,a+1.102,-.089,-.022,z+.033,z+2.244,hollow);
    f.rail(a+.074,a+1.028,-.092,-.037,z+.055,z+2.182,slate);
    f.box(a+.962,-.158,z+.948,a+1.015,-.059,z+1.144,satin);
  }
}
function directory(u,d,z,sign,w,sub,reverse=false){
  const f=line([u+w*.5,d],[u-w*.5,d]),back=line([u-w*.5,d],[u+w*.5,d]);
  f.box(0,-.092,z,w,.092,z+.456,ink);
  lettering(f,sign,w*.5,-.111,z+.17,w*.83,.184,white);
  if(sub)lettering(f,sub,w*.5,-.115,z+.036,w*.74,.085,ceramic);
  lettering(back,sign,w*.5,-.111,z+.17,w*.83,.184,white);
  if(sub)lettering(back,sub,w*.5,-.115,z+.036,w*.74,.085,ceramic);
  for(const x of [.24,w-.24])f.box(x,-.013,z+.445,x+.024,.023,z+.895,wire);
}
function lowerWalk(){
  const ring=passage.map(a=>schoolXY(...a));
  plate([ring],walkZ,terrazzo);
  for(let i=0;i<passage.length;i++){
    if(i===8)continue;
    const f=line(passage[i],passage[(i+1)%passage.length]);
    if(!fittings(f,walkZ,lowerSoffit,i))backWall(f,walkZ,lowerSoffit,i);
  }
  for(const [l,r,d] of [[23.24,60.1,4.3],[60.3,80.2,3.509],[80.5,101.51,4.15]]){
    const n=Math.ceil((r-l)/2.84);
    for(let i=0;i<n;i++){
      const x=l+(i+.5)*(r-l)/n;
      for(const s of [-1,1]){
        const y=d+s*.796;
        box(x-.638,y-.127,lowerSoffit-.067,x+.638,y+.127,lowerSoffit+.039,brushed);
        box(x-.604,y-.109,lowerSoffit-.077,x+.604,y+.109,lowerSoffit-.06,glow);
        if(i%3===0)box(x-.216,y+.31,lowerSoffit-.049,x+.214,y+.51,lowerSoffit+.051,fin);
      }
      paving(x-.034,d-1.51,x+.034,d+1.51,walkZ+.003,darkFloor);
    }
    for(const s of [-1,1])paving(l,d+1.53*s-.036,r,d+1.53*s+.036,walkZ+.0037,band);
  }
  for(const p of [[18.78,14.21],[24.41,12.737],[24.47,9.166],[24.42,6.032],[80.39,8.833]])
    box(p[0]-.68,p[1]-.15,lowerSoffit-.062,p[0]+.68,p[1]+.15,lowerSoffit+.001,glow);
  directory(24.85,8.81,-2.013,'CANADIAN TIRE',3.12,"MARK'S");
  directory(80.22,6.145,-2.019,'PARKING',2.641,'ELEVATOR');
  directory(18.667,14.632,-2.016,'DUNDAS ST W',2.109,'BAY ST');
  const f=line([82.89,10.316],[77.726,10.316]);
  // Parking lift at OSM 13298086117.
  f.rail(1.277,3.78,-.12,.105,walkZ,walkZ+2.677,brushed);
  for(const x of [1.482,2.533])f.rail(x,x+1.035,-.139,-.097,walkZ,walkZ+2.432,steel);
  f.rail(3.978,4.257,-.114,-.034,walkZ+1.015,walkZ+1.485,ink);
  lettering(f,'P',4.118,-.142,walkZ+1.248,.093,.132,white);
  f.rail(4.069,4.159,-.147,-.119,walkZ+1.076,walkZ+1.164,satin);
  f.rail(4.084,4.144,-.158,-.14,walkZ+1.091,walkZ+1.149,glow);
  f.rail(2.129,2.936,-.139,-.106,walkZ+2.466,walkZ+2.639,ink);
  lettering(f,'P',2.541,-.157,walkZ+2.489,.083,.115,glow);
  for(const x of [1.462,3.604])f.rail(x-.024,x+.024,-.152,-.128,walkZ+.038,walkZ+2.439,wire);
  for(const h of [.012,.053,.094])f.cap(1.472,3.599,-.19-h,-.166-h,walkZ+.008,brushed);
}
function upperWalk(){
  for(const [k,ring] of showWalls.entries()){
    for(let j=1;j<ring.length;j++){
      const f=line(ring[j],ring[j-1]);
      if(!fittings(f,entryZ,3.547,100+k*10+j))backWall(f,entryZ,3.547,j);
    }
  }
  for(const [l,r,d] of [[.55,27.641,4.289],[52.338,89.839,2.546],[90.55,99.94,6.51]]){
    const n=Math.ceil((r-l)/2.527);
    for(let i=0;i<n;i++){
      const a=l+(r-l)*i/n,b=l+(r-l)*(i+1)/n;
      box(a+.221,d-.07,3.487,b-.225,d+.07,3.581,steel);
      box(a+.253,d-.052,3.48,b-.251,d+.052,3.494,glow);
    }
  }
  directory(77.18,4.68,2.654,'CF TORONTO EATON CENTRE',4.808,'YONGE STREET');
  directory(18.134,3.661,2.637,'CANADIAN TIRE',3.711,"MARK'S");
  directory(95.306,8.96,2.63,'TED ROGERS',4.149,'SCHOOL OF MANAGEMENT');
  for(const [a,b,d] of [[.557,2.29,4.131],[15.164,19.33,1.69],[21.261,25.426,1.649],
    [51.917,56.336,1.44],[57.403,61.822,1.44],[71.271,81.957,1.512],[91.69,98.874,2.235]]){
    paving(a,d,b,d+1.401,entryZ+.008,mat);
    for(let x=a+.045;x<b-.016;x+=.085)paving(x,d,x+.015,d+1.401,entryZ+.0115,gasket);
  }
}
export function retailLevels(){
  const holes=openings.map(footprint);
  const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
  const deck=(p,m=terrazzo)=>plate([p],schoolZ,m,false,.00000012,true);
  plate([rect(1355.91,-1025,1453,-1007.52),...holes],entryZ,terrazzo);
  deck(rect(1377.41,-1082.46,1421.65,-1025));
  deck(rect(1421.65,-1082.49,1453,-1025));
  for(const [l,r] of [[1355.91,1377.09],[1377.09,1377.41]]){
    const knots=x=>[-1025,...westBreaks.map(h=>apronY(x,h)),-1082.46];
    const a=knots(l),b=knots(r);
    for(let j=0;j<a.length-1;j++)
      deck([[l,a[j]],[l,a[j+1]],[r,b[j+1]],[r,b[j]]],j===2?darkFloor:fleck);
  }
  for(const [a,b] of [[-1082.49,-1076.412],[-1076.412,-1015],[-1015,-1007.52]])deck(rect(1453,a,1457.72,b),concrete);
  plate([district,...holes],lowerSoffit,ceiling,true);
  plate([district],-5.711,slate);
  // Clear of the two escalator wells. The southern service tunnel
  // has a higher roof beam and is left open to the loading ramp.
  const outer=[[.018,.022],[100.604,0],[100.605,66.016],[.455,66.016]];
  plate([footprint(outer)],3.547,ceiling,true);
  lowerWalk();
  upperWalk();
  stairLining();
}

