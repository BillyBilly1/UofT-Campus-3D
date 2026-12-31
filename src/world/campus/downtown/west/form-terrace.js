// Outdoor spaces at the stepped north end. Two white slatted pergolas
// measured on MP2693 (2023) were still there in the 2025 city ortho.
import {M,B,X,Y,Z,v,div,frame,panel,quad,tri,rod,rodZ,beam,span,place,group,slab,rect,tau} from './craft.js';
import * as c from './form-materials.js';
import {formOrigin,formAxis,formWidth as w} from './form-plan.js';
import {leaflet} from './shrubs.js';
const cool=new M(0x888f89,.0213),birch=new M(0xb8a280,.0218),
  spruce=new M(0x526345,.244),aqua=new M(0x537755,.25),
  lime=new M(0x819245,.243),snow=new M(0xe1ded4,.0219),
  lemon=new M(0xb7884a,.0218),stone=new M(0x9d9180,.0213),
  slate=new M(0x65605f,.0213),red=new M(0x994136,.0219),
  linen=new M(0x9b9b90,.0219);
function guard(a,b,z,h,n,dense=false){
  span(a,b,w=>{
    B(0,-.061,z-.055,w,.062,z+.083,c.graphite);
    B(-.033,-.038,h-.054,w+.041,.04,h,c.steel);
    for(let i=0;i<=n;i++){
      const x=div(i,n,0,w);
      B(x-.021,-.026,z,x+.023,.023,h-.035,c.bead);
      if(i<n)panel(x+.018,x+w/n-.019,-.009,z+.075,h-.043,dense?c.smoke:c.balcony);
    }
  });
}
function canopy(l,t,r,n,z,h,m,white){
  for(let x of [l+.093,r-.092]){
    for(let i=0;i<=2;i++){
      const y=div(i,2,t+.146,n-.141);
      B(x-.126,y-.123,z-.008,x+.124,y+.124,z+.096,c.graphite);
      B(x-.073,y-.074,z+.075,x+.074,y+.071,h-.088,white?c.pearl:c.timber);
      B(x-.095,y-.089,h-.437,x+.09,y+.093,h-.051,m);
    }
    B(x-.102,t-.037,h-.287,x+.103,n+.023,h-.116,m);
  }
  for(let y of [t+.124,n-.124,(t+n)*.5])B(l+.058,y-.079,h-.253,r-.058,y+.074,h-.129,m);
  for(let j=0;j<4;j++){
    const x=div(j+.5,4,l,r);
    B(x-.031,t+.129,h-.162,x+.036,n-.101,h-.061,white?c.metal:c.timber);
  }
  for(let j=0,count=Math.round((n-t)/(white?.298:.181));j<count;j++){
    const y=div(j+.5,count,t,n);
    B(l-.022,y-.057,h-.129,r+.038,y+.068,h,m);
  }
  for(let y of [t-.027,n+.046])
    B(l-.027,y-.036,h-.228,r+.052,y+.026,h+.024,m);
}
function shrubs(l,t,r,n,z,h,seed){
  B(l,t,z-.037,r,n,z+.399,c.concrete);
  B(l+.051,t+.048,z+.397,r-.044,n-.049,z+.422,c.loam);
  const count=Math.ceil((n-t)*(r-l)*3.8);
  for(let i=0;i<count;i++){
    const k=i+seed;
    const x=l+.111+((k*93)%391)/390*(r-l-.229),y=t+.119+((k*596)%887)/886*(n-t-.236);
    const p=v(x,y,z+.411),height=h*(.41+.218*Math.sin(k*4.907));
    const central=p.add(v(.046*Math.cos(k),.069*Math.sin(k),height));
    rod(p,central,.021,c.timber,4,.008);
    for(let j=0;j<7;j++){
      const theta=tau*j/7+.713*k,d=v(Math.cos(theta),Math.sin(theta),0);
      const low=p.add(Z.scale(height*j/12)),b=low.add(d.scale(.132+.057*Math.cos(j*k)));
      const tip=b.add(Z.scale(.141+.188*Math.abs(Math.sin(k+j))));
      leaflet(low,tip,Z.cross(d).scale(.115),d.scale(.044),j%3===1?lime:aqua,spruce);
    }
  }
}
function tiles(l,t,r,n,z,s=.621){
  B(l,t,z-.048,r,n,z,c.flag);
  for(let x=l+s;x<r;x+=s)B(x-.006,t,z-.004,x+.006,n,z+.004,c.cut);
  for(let y=t+s;y<n;y+=s)B(l,y-.006,z-.003,r,y+.006,z+.005,c.cut);
}
function chair(x,t,z,m,ang){
  place(v(x,t,z),v(Math.cos(ang),Math.sin(ang)),()=>{
    for(let x of [-.312,.312]){
      for(let t of [-.259,.314]){
        B(x-.029,t-.045,-.009,x+.03,t+.048,.055,rail);
        B(x-.035,t-.047,-.008,x+.034,t+.051,.009,c.mat);
      }
      B(x-.017,-.334,.042,x+.023,.373,.076,c.steel);
      B(x-.02,-.252,.045,x+.026,-.199,.632,c.bead);
      B(x-.023,.308,.044,x+.021,.359,.669,c.bead);
      B(x-.029,-.281,.599,x+.033,.361,.653,c.cap);
    }
    B(-.31,-.351,.308,.312,.321,.422,m);
    B(-.327,.252,.397,.334,.349,.828,m);
  });
}
function north(){
  const z=37.578;
  B(.045,40.529,37.437,w-.041,53.015,z-.059,slate);
  tiles(.241,40.541,w-.209,52.836,z);
  for(let x of [1.307,14.967]){
    const y=42.178;
    // Shadow gaps under timber boards. The outer seating area has
    // a slatted shade, including its three independent post pairs.
    B(x-.129,y-.126,z,x+5.144,y+8.939,z+.012,slate);
    for(let j=0;j<28;j++){
      const a=x-.098+j*.184;
      B(a,y-.088,z+.006,a+.177,y+8.892,z+.056,j%3===1?birch:c.maple);
    }
    canopy(x,y,x+4.985,y+8.782,z+.026,39.772,c.chalk,true);
    for(let k of [0,1]){
      const t=y+2.146+3.448*k;
      B(x+1.471,t-.52,z+.767,x+3.619,t+.534,z+.832,c.paver);
      for(let i of [0,1])for(let j of [0,1]){
        const u=x+1.654+1.839*i,b=t-.454+j*.88;
        B(u-.038,b-.041,z+.038,u+.041,b+.046,z+.783,c.metal);
      }
      for(let dir of [-1,1]){
        B(x+1.408,t+.937*dir-.227,z+.482,x+3.717,t+.937*dir+.221,z+.551,c.timber);
        for(let a of [x+1.611,x+3.463])
          B(a-.061,t+.949*dir-.172,z+.034,a+.052,t+.949*dir+.162,z+.49,c.edge);
      }
    }
  }
  const l=8.926,r=11.143,n=46.626;
  B(l,40.502,z-.083,r,n,40.107,c.pearl);
  B(l-.064,40.483,40.043,r+.063,n+.052,40.231,c.soffit);
  B(l-.048,40.561,40.22,r+.039,n-.046,40.289,c.paper);
  for(let t=41.207;t<46.59;t+=.834){
    B(l-.092,t,z+.011,l-.023,t+.032,40.142,c.cap);
    B(r-.019,t-.022,z+.02,r+.034,t+.024,40.106,c.cap);
  }
  B(l-.066,40.618,z-.01,l+.052,46.666,z+.088,c.sill);
  place(v(r,41.193),Y,()=>{
    frame(0,1.364,-.11,z,39.901,.059,.134,c.metal);
    B(.052,-.051,z+.025,1.308,-.005,39.812,c.graphite);
    B(.094,-.062,z+.201,1.255,.007,39.729,c.tint);
    B(.073,-.095,z+.046,1.284,-.037,z+.228,c.steel);
    B(1.174,-.147,z+.817,1.208,-.039,z+1.391,c.bead);
    B(1.664,-.122,z+.914,1.782,-.023,z+1.179,c.edge);
    B(1.541,-.164,39.492,1.906,-.031,39.694,c.lamp);
  });
  shrubs(.355,41.115,1.032,51.989,z,1.843,731);
  shrubs(20.307,41.681,20.872,52.313,z,1.856,63);
  shrubs(11.437,50.158,14.212,52.606,z,2.817,75);
  shrubs(7.289,45.214,8.598,49.168,z,1.331,11);
  shrubs(8.62,47.215,11.213,49.172,z,.984,1);
  for(let k=0;k<3;k++)chair(6.975+k*1.485,50.38,z,snow,-.031+.05*k);
  for(let x of [.125,w-.121]){
    const rev=x>.5;
    guard([x,rev?40.652:52.898],[x,rev?52.898:40.652],z-.092,z+1.168,11);
  }
  guard([w-.122,52.931],[.121,52.931],z-.091,z+1.181,17);
  for(let u of [2.674,7.435,12.977,16.472]){
    B(u-.045,40.612,z+.01,u+.047,40.823,40.232,c.metal);
    B(u-.126,40.798,39.756,u+.134,40.904,39.866,c.led);
  }
  const level=34.286;
  tiles(.162,53.064,20.998,58.298,level,.688);
  guard([w-.087,58.286],[.083,58.286],level-.069,level+1.096,17,true);
  guard([.084,58.309],[.084,53.117],level-.068,level+1.094,5);
  guard([w-.091,53.114],[w-.091,58.288],level-.067,level+1.095,5);
  for(let x of [8.632,11.741]){
    B(x-.046,53.141,level-.037,x+.047,58.163,level+1.634,c.metal);
    B(x-.058,53.136,level+1.6,x+.057,58.164,level+1.657,c.bead);
    for(let t=53.24;t<58.153;t+=.177)B(x-.077,t,level+.079,x+.077,t+.052,level+1.592,birch);
  }
  for(let j=0;j<25;j++){
    const x=11.996+j*.336;
    B(x,53.846,level+.005,x+.327,57.874,level+.052,j%4?c.cedar:c.timber);
  }
  shrubs(17.473,54.653,20.742,57.961,level+.025,.91,23);
  chair(13.71,56.248,level+.051,linen,-.88);
  chair(14.857,55.162,level+.051,linen,-.9);
  rodZ(13.966,55.224,level,level+.612,.068,rail,8);
  rodZ(13.966,55.224,level+.569,level+.631,.387,stone,13);
}
const rail=new M(0x383d43,.409);
function west(){
  const z=3.275;
  const p=[[-3.165,25.943],[.094,25.943],[.094,57.687],[-4.057,57.687],[-4.057,46.253],[-3.165,46.253]];
  slab(p,3.049,z-.016,c.graphite,c.slate,c.cut);
  tiles(-3.094,26.175,.037,46.263,z);
  tiles(-3.974,46.269,.078,57.536,z,.498);
  guard([-3.073,25.998],[.029,25.998],z-.07,4.312,3);
  guard([-3.082,46.289],[-3.082,26.026],z-.07,4.307,16);
  guard([-3.967,46.318],[-3.052,46.318],z-.069,4.311,1);
  guard([-3.968,57.536],[-3.968,46.332],z-.07,4.318,9);
  guard([.041,57.547],[-3.979,57.547],z-.069,4.302,4);
  canopy(-3.008,33.097,-.27,42.527,z+.013,5.554,c.maple,false);
  for(let j=0;j<14;j++){
    const x=-3.003+j*.202;
    B(x,33.118,z-.006,x+.193,42.547,z+.044,j%4?birch:c.timber);
  }
  for(let k=0;k<3;k++){
    const t=34.121+k*3.184;
    chair(-1.55,t,z+.05,c.graphite,Math.PI*.45);
    rodZ(-2.082,t+.797,z+.033,z+.466,.048,c.edge,8);
    rodZ(-2.082,t+.797,z+.458,z+.552,.323,c.cream,11);
  }
  shrubs(-3.791,46.774,-3.091,56.893,z,1.433,189);
  shrubs(-2.797,26.244,-.571,26.993,z,1.176,209);
  for(let y of [27.296,45.076,54.483]){
    B(-2.713,y,z-.015,-.122,y+.437,z+.382,c.concrete);
    for(let j=0;j<5;j++)B(-2.772,y+.092*j,z+.377,-.086,y+.092*j+.081,z+.416,lemon);
  }
}
export function terraces(){
  group('FORM · double pergolas, roof deck and north penthouse terraces');
  place(v(...formOrigin),v(...formAxis),north);
  group('FORM · stepped podium terrace above western loading court');
  place(v(...formOrigin),v(...formAxis),west);
}
