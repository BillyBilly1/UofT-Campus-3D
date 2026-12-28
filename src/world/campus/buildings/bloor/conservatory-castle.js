// West-facing doorway to Castle Memorial Hall. The three north lights
// and low pitched roof are distinct from the blocked arches of the hall.
import { B, M,v,X,Y,Z,quad,tri,face,panel,arch,pair,rod,glazing,place,span,brass,zinc,oak,emitter } from './detail.js';
import { castleFlight as f } from '../../../../simulation/campus/quad-conservatory.js';
import { beam,quarry,lead,iron,base,grey,red,terra,field,accent,cap,bevel,ashlar,foundation,roof,dark } from './conservatory-fabric.js';
const door=new M(0x9a4b2b,.0218),centre=new M(0xb46540,.0218),rail=new M(0x75341f,.0218);
const spring=3.455, top=f.n*f.step+f.ground;
function leaves(){
  const at=(k,r=1.023,d=.471)=>v(r*Math.cos(k*Math.PI/24),d,spring+r*Math.sin(k*Math.PI/24));
  for(let j=0;j<24;j++){
    const a=at(j,1.023,0),b=at(j+1,1.023,0);
    quad(b,a,v(a.x,0,5.348),v(b.x,0,5.348),field);
    quad(a,b,at(j+1),at(j),accent);
    tri(v(0,.474,spring),at(j,1.023,.474),at(j+1,1.023,.474),door);
  }
  for(const [r,w,d,m] of [[1.023,.127,.182,red],[1.155,.118,.105,terra],
    [1.285,.136,.159,red],[1.427,.077,.097,accent]])arch(0,0,spring,r,w,d,m,23);
  for(const side of pair){
    B(1.023*side,0,.118,2.18*side,.613,5.346,field);
    B(1.026*side,-.027,.168,2.188*side,.476,2.664,base);
    for(let k=0;k<3;k++){
      const u=1.023+.13*k;
      B(u*side,-.161+.035*k,2.635,(u+.125)*side,.086,spring,red);
    }
    for(let k=0;k<8;k++){
      const z=.196+.303*k;
      B(1.024*side,-.091,z,2.174*side,.043,z+.294,foundation);
      B(1.497*side,-.099,z,(1.497+(k%2?.669:-.436))*side,-.071,z+.286,base);
    }
    B(1.019*side,-.161,2.541,2.24*side,.037,2.707,ashlar);
    B(1.016*side,-.174,2.681,2.242*side,.052,2.739,bevel);
    const x=.516*side;
    B(x-.498,.471,top,x+.498,.55,spring+.012,door);
    B(1.017*side,.395,top,1.071*side,.552,spring,rail);
    for(let i=0;i<3;i++){
      const a=top+.147+.692*i;
      B(x-.391,.448,a,x+.388,.483,a+.569,rail);
      B(x-.356,.429,a+.033,x+.355,.45,a+.521,centre);
      B(x-.303,.408,a+.071,x+.313,.432,a+.493,door);
    }
    const a=.118*side;
    B(a-.029,.389,2.156,a+.031,.432,2.399,rail);
    rod(v(a,.37,2.197),v(a,.37,2.357),.021,brass,7);
    for(const h of [2.197,2.357])rod(v(a,.37,h),v(a,.427,h),.018,brass,7);
  }
  B(-.046,.381,top,.045,.521,spring+.912,rail);
  B(-1.054,.398,spring-.035,1.052,.461,spring+.045,rail);
  for(let k=-5;k<=5;k++){
    const x=.176*k;
    if(k)B(x-.012,.433,spring+.022,x+.013,.481,spring+Math.sqrt(1.03-x*x),centre);
  }
  arch(0,.46,spring,.881,.128,.07,rail,19);
}
function flight(){
  const y0=-f.landing-f.n*f.run;
  B(-f.half,-f.landing,.057,f.half,f.recess,top,ashlar);
  for(let j=0;j<f.n;j++){
    const y=y0+j*f.run,z=f.ground+f.step*(j+1);
    B(-f.half,y,.089,f.half,y+f.run,z-.027,base);
    B(-f.half,y-.02,z-.059,f.half,y+f.run,z,ashlar);
    B(-f.half+.03,y-.028,z-.055,f.half-.026,y+.022,z-.041,cap);
  }
  for(const s of pair){
    const x=(f.half+.107)*s;
    for(const m of pair){
      const u=x+m*.149;
      const a=v(u,y0,.165),b=v(u,-f.landing,.165),c=v(u,-f.landing,top+.287),d=v(u,y0,.581);
      if(m>0)quad(a,b,c,d,base);else quad(a,d,c,b,foundation);
    }
    B(x-.147,-f.landing-.039,.165,x+.148,.01,top+.364,base);
    B(x-.149,y0,.163,x+.15,y0+.189,.612,foundation);
    beam(v(x,y0-.018,.608),v(x,-f.landing,top+.332),.144,.351,ashlar);
    B(x-.18,-f.landing-.074,top+.297,x+.173,.016,top+.43,ashlar);
  }
  B(-1.211,.133,top-.031,1.199,.497,top+.014,bevel);
}
function link(w){
  const slots=[1.536,2.254,2.976];
  panel(0,w,0,.03,2.716,base);
  quarry(0,w,0,.071,2.645,[],true);
  B(-.043,-.114,2.567,w+.016,.122,2.713,bevel);
  let lo=0;
  for(const x of slots){
    const r=.197,z=4.282;
    panel(lo,x-r,0,2.698,5.439,field);
    panel(x-r,x+r,0,2.698,3.441,field);
    B(x-r-.021,-.107,3.3,x+r+.023,.162,3.448,cap);
    panel(x-r,x+r,.237,3.439,z,glazing(-6));
    B(x-.211,1.851,3.33,x+.214,1.89,4.551,dark);
    for(const s of pair){
      const a=x+s*r;
      B(a-.059,-.047,3.422,a+.046,.217,z,red);
      B(a-.083,-.127,z-.093,a+.082,.101,z+.021,bevel);
      B(a-.042,.238,3.398,a+.039,1.871,4.538,grey);
    }
    for(let i=0;i<10;i++){
      const p=(j,d)=>v(x+r*Math.cos(j*Math.PI/10),d,z+r*Math.sin(j*Math.PI/10));
      const a=p(i,0),b=p(i+1,0);
      quad(b,a,v(a.x,0,5.439),v(b.x,0,5.439),field);
      quad(a,b,p(i+1,.237),p(i,.237),accent);
      tri(v(x,.237,z),p(i,.237),p(i+1,.237),glazing(-6));
    }
    arch(x,0,z,r,.107,.097,red,13);
    lo=x+r;
  }
  panel(lo,w,0,2.693,5.461,field);
  quarry(0,w,-.002,2.688,5.433,[[1.151,3.294,3.214,4.614]],false,true);
  B(1.121,-.159,3.217,3.322,.093,3.354,bevel);
  B(-.023,-.121,5.234,w+.07,.074,5.357,accent);
  B(-.144,-.237,5.341,w+.037,.122,5.446,lead);
}
function porch(){
  leaves();flight();
  tri(v(-2.177,0,5.342),v(2.178,0,5.342),v(0,0,6.762),field);
  const tip=v(0,-.057,6.69),back=v(0,4.857,6.69);
  for(const s of pair){
    const a=v(2.316*s,-.057,5.338),b=v(2.316*s,4.857,5.338);
    if(s>0)quad(a,b,back,tip,roof);else quad(a,tip,back,b,roof);
    beam(a,tip,.166,.317,bevel);
    beam(a.add(v(0,.017,.119)),tip.add(v(0,.017,.119)),.064,.328,lead);
    beam(a,b,.101,.184,lead);
    for(let j=1;j<19;j++){
      const p=Y.scale(j*.261).add(Z.scale(.017));
      beam(a.add(p),tip.add(p),.017,.031,zinc);
    }
  }
  rod(tip,back,.066,zinc,7);
  B(-.186,-.238,6.537,.186,.076,6.824,ashlar);
  B(-.218,-.273,6.786,.217,.052,6.884,cap);
}
export function castleDoor(){
  place(v(f.face,f.centre),Y.scale(-1),porch);
  span([771.424,606.994],[766.703,606.994],link);
  span([766.712,602.734],[771.448,602.734],w=>{
    B(-.039,-.127,.119,w,.14,2.677,base);
    B(.017,-.04,2.676,w,.118,5.411,field);
    B(0,-.207,5.327,w,.174,5.439,lead);
  });
  // Only a gated maintenance recess behind the west-facing stair.
  B(767.923,596.994,.103,771.466,602.752,4.435,field);
  B(767.836,597.038,4.362,771.495,602.917,4.529,lead);
  for(let k=0;k<14;k++){
    const z=601.057+k*.128;
    B(767.679,z-.017,.101,767.721,z+.019,2.36,iron);
    rod(v(767.699,z,2.339),v(767.699,z,2.451),.035,iron,6,.007);
  }
  for(const z of [.244,2.217])B(767.641,601.017,z,767.744,602.926,z+.067,iron);
}
