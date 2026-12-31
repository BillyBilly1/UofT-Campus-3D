// John Street. The older piers carry a band of dressed stone, four fabric
// awnings, two recessed entrances and a separate valve pillar. The lobby
// operator's metal sign and the cafe face read at pedestrian eye height.
import {M,v,X,Y,Z,B,quad,tri,tube,rod,rodZ,beam,frame,div,panel,group,place,
  emitter,text,pi,tau,mix} from './craft.js';
import {loftOrigin,loftAxis,joint,end,bays180,threshold180,archJambs172} from './john-loft-plan.js';
import * as c from './john-loft-fabric.js';
const rust=new M(0x7c4835,.0215),cream=new M(0xc7b7a0,.0212),dust=new M(0xc8baa7,.0212),
  metal=new M(0xa69e8f,.627),black=new M(0x292627,.33),cotton=new M(0x312e2d,.214),
  chalk=new M(0xe2d6ca,.0219),ginger=new M(0xae7755,.0218),plaque=new M(0x5c3926,.452),
  yellow=new M(0xe2b040,.219),rose=new M(0xe67e73,.23),blue=new M(0x36768e,.371),
  glaze=new M(0x35464b,-8.355),grey=new M(0x59666a,-8.338),pewter=new M(0x999387,.447),
  bright=new M(0xd2cfc4,.594),mat=new M(0x484343,.0213),rubber=new M(0x312e2e,.308);
const limestone=[c.cream,cream,c.sill,dust,cream,new M(0xbcad95,.0216)];
const lower=.215,lip=4.519;
function spans(l,r,y,z,h,k=0){
  if(r<=l+.007)return;
  B(l,y+.022,z,r,y+.338,h,c.stone);
  const n=Math.max(1,Math.round((h-z)/.382));
  for(let i=0;i<n;i++){
    const p=div(i,n,z,h),q=div(i+1,n,z,h);
    const s=Math.max(1,Math.round((r-l)/1.17));
    for(let j=0;j<s;j++){
      const a=div(j,s,l,r),b=div(j+1,s,l,r);
      B(a+.002,y+.003*Math.cos(i*2.5),p+.004,b-.003,y+.087,q-.004,limestone[(k+i*5+j*2)%6]);
    }
  }
}
function hood(x,u,k){
  const l=x-.039,r=u+.042,y0=.027,t=-.951,z=3.421,h=4.102,depth=.233;
  const A=v(l,y0,h),D=v(l,t,z),R=v(r,t,z),H=v(r,y0,h),L=v(l,t-.045,z-depth),P=v(r,t-.045,z-depth);
  quad(D,R,H,A,c.cloth);quad(A,H,R,D,cotton);
  quad(L,P,R,D,c.cloth);quad(D,R,P,L,cotton);
  const edge=k%2?black:c.iron;
  for(let [a,b]of [[A,H],[D,R],[L,P],[A,D],[H,R]])beam(a,b,.024,.027,edge);
  for(let q of [l+.061,r-.061]){
    const p=v(q,t+.019,z-.034);
    rod(p,v(q,y0+.216,z-.023),.014,c.iron,6);
    rod(p,v(q,y0+.186,h-.049),.018,c.gun,6);
    B(q-.037,y0+.115,z-.112,q+.038,.39,z+.085,c.iron);
  }
  for(let j=0;j<15;j++){
    const p=div(j+.5,15,l,r);
    beam(v(p,t-.045,z-depth+.021),v(p,t-.003,z-.005),.006,.008,black,X);
  }
}
function arch172(){
  const u=1.772,y=.077,spring=3.105,h=4.361;
  B(.144,.281,.113,.671,.531,3.431,rust);
  B(2.897,.262,.113,3.727,.571,3.467,rust);
  for(let x of archJambs172){
    B(x-.179,y,.121,x+.168,.397,spring+.146,c.sill);
    B(x-.197,y-.037,.167,x+.194,.411,.591,cream);
    B(x-.216,y-.085,spring-.109,x+.235,.478,spring+.144,cream);
    B(x-.234,y-.128,spring+.021,x+.245,.502,spring+.086,dust);
  }
  B(.652,.197,spring-.153,2.941,.494,spring+.258,dust);
  const p=v(u,.131,spring+.093);
  for(let i=0;i<26;i++){
    const pt=(j,r,d)=>v(u-Math.cos(pi*j/26)*r,d,spring+.09+Math.sin(pi*j/26)*r*.91);
    const a=pt(i,1.151,.068),b=pt(i+1,1.151,.068);
    const g=pt(i,1.363,.068),q=pt(i+1,1.363,.068);
    tri(p,b,a,cream);
    quad(a,b,q,g,limestone[(i+1)%6]);
    quad(q,b,b.add(Y.scale(.296)),q.add(Y.scale(.296)),c.stone);
    quad(g,q,q.add(Y.scale(.323)),g.add(Y.scale(.323)),c.sill);
    beam(g,q,.069,.041,dust,Y);
    beam(a,b,.041,.032,cream,Y);
  }
  B(1.693,.034,spring+.349,1.841,.149,spring+.542,c.iron);
  rod(v(u,.078,spring+.477),v(u,-.051,spring+.477),.041,black,7);
  B(.536,.152,2.761,2.971,.517,3.144,dust);
  text('172',u,.128,2.949,.361,.147,c.iron);
  for(let [a,b]of [[0,.475],[2.988,3.471]]){
    B(a,.246,.147,b,.431,4.837,c.kiln);
    B(a,.161,2.817,b,.389,3.199,c.sill);
  }
  B(.446,.326,3.17,3.436,.693,4.862,c.burnt);
}
function foyer(index,depth,h,m,glass){
  const [l,r,d]=threshold180[index];
  const w=r-l,mid=(l+r)/2;
  const sur=index===3?c.kiln:index===2?rust:index?c.wall:c.sill;
  const start=.231;
  B(l,d-.015,.099,r,depth+.293,.224,c.pavement);
  B(l+.077,depth-.103,.216,r-.074,depth+.18,.243,c.steel);
  for(let [a,b]of [[l-.008,l+.142],[r-.152,r+.007]])B(a,d+.019,.215,b,depth+.288,h+.018,sur);
  B(l,d+.062,h-.197,r,depth+.152,h,index<2?c.sill:c.iron);
  B(l+.044,d+.018,h-.199,r-.039,depth+.094,h-.187,index===3?c.gun:c.pewter);
  const q=(d+depth)*.5;
  rodZ(mid,q,h-.223,h-.183,.121,c.iron,9);
  rodZ(mid,q,h-.241,h-.222,.082,c.lamp,10);
  if(index===3){
    B(l+.364,d+.078,.223,r-.346,depth-.108,.237,mat);
    for(let i=0;i<23;i++)B(l+.419+i*.075,d+.106,.233,l+.427+i*.075,depth-.118,.241,rubber);
  }
  const t=depth;
  const z1=index===0?2.679:index===1?2.902:index===2?2.891:3.574;
  frame(l+.117,r-.139,t-.066,start,z1,.077,.119,m);
  if(z1<h-.329){
    frame(l+.109,r-.106,t-.079,z1-.023,h-.168,.057,.114,m);
    panel(l+.121,r-.113,t+.019,z1+.028,h-.187,glass);
    B(mid-.023,t-.061,z1-.021,mid+.023,t+.07,h-.203,m);
  }
  for(let j of [-1,1]){
    const a=j<0?l+.135:mid+.006,b=j<0?mid-.006:r-.147;
    frame(a,b,t-.062,.246,z1-.051,.041,.11,m);
    panel(a+.03,b-.033,t+.007,.283,z1-.062,glass);
    B(a+.032,t-.068,.256,b-.047,t+.041,.347,m);
    if(index>=2){
      const p=mid+j*.091;
      tube([v(p,t-.049,z1-.179),v(p,t-.155,z1-.19),v(p,t-.155,1.569),
        v(p+.012*j,t-.154,1.481),v(p+.045*j,t-.154,1.426),v(p+.095*j,t-.153,1.373),
        v(p+.164*j,t-.152,1.359),v(p+j*(b-a-.248),t-.152,1.36),v(p+j*(b-a-.246),t-.048,1.36)],
        .023,bright,8);
      B(mid+.019*j-.017,t-.083,.249,mid+.019*j+.017,t+.034,z1-.026,c.steel);
    }else{
      const x=mid+.087*j;
      rodZ(x,t-.106,.93,1.7,.019,m,7);
      for(let z of [.956,1.667])rod(v(x,t-.113,z),v(x,t+.018,z),.017,m,7);
    }
  }
  if(index===3){
    const a=mid+.49;
    B(a-.158,t-.031,1.443,a+.166,t-.023,1.867,rose);
    text('THOR',a,t-.041,1.798,.204,.042,black);
    for(let j=0;j<8;j++){
      const lo=1.479+j*.032;
      B(a-.132,t-.037,lo,a+.113-.065*Math.cos(j*5)**2,t-.022,lo+.009,plaque);
    }
    rod(v(a,t-.009,2.056),v(a,t-.044,2.056),.108,yellow,17);
    text('CAUTION',a,t-.05,2.059,.189,.029,black);
    const x=l-.383;
    B(x-.132,.056,1.633,x+.125,.108,1.799,plaque);
    text('ALLIED',x,.044,1.712,.199,.043,cream);
    B(l+.084,.336,1.161,l+.194,.409,1.348,c.iron);
    B(l+.077,.348,1.279,l+.203,.394,1.29,c.pewter);
    for(let z of [.535,.991]){
      B(r+.122,-.017,z,r+.937,.104,z+.363,c.pewter);
      for(let x of [r+.315,r+.712]){
        const p=v(x,-.021,z+.161);
        rod(p.add(Y.scale(.044)),p.sub(Y.scale(.061)),.111,c.steel,10);
        rod(p.sub(Y.scale(.057)),p.sub(Y.scale(.078)),.079,rose,9);
      }
    }
  }
  if(index!==3){
    B(l,t+.951,.21,r,t+1.041,z1+.01,c.warm);
    B(l,t+.036,.199,r,t+1.033,.263,c.pavement);
    B(l+.036,t+.673,.648,r-.029,t+.716,.716,c.iron);
    B(mid-.226,t+.869,z1-.19,mid+.244,t+.995,z1-.133,c.lamp);
  }
}

function windows(){
  let x0=joint;
  for(let [k,[l,r]]of bays180.entries()){
    spans(x0,l,.073,.129,4.223,k);
    B(x0-.005,.044,.174,l+.011,.154,.319,c.sill);
    if(k===0||k===4)foyer(k===0?2:3,k===0?.882:1.136,4.229,c.iron,glaze);
    else{
      spans(l,r,.072,.125,1.203,k);
      B(l-.041,.023,1.119,r+.057,.366,1.221,c.sill);
      frame(l-.009,r+.009,.179,1.223,4.167,.073,.139,c.iron);
      for(let cut of [.244,.761]){
        const x=div(cut,1,l,r);
        B(x-.036,.181,1.228,x+.028,.367,4.146,c.iron);
      }
      B(l,.162,3.24,r,.344,3.299,c.iron);
      panel(l+.035,r-.028,.289,1.264,3.273,k<3?grey:glaze);
      panel(l+.031,r-.027,.277,3.294,4.115,glaze);
      B(l,.074,1.228,l+.067,.42,4.218,c.stone);
      B(r-.055,.075,1.228,r,.445,4.218,c.stone);
      if(k===5)for(let j=0;j<13;j++)for(let u=0;u<16;u++){
        const x=div(j+.5,13,l+.087,r-.091),z=div(u+.5,16,1.316,3.169);
        B(x-.006,.274,z-.007,x+.005,.294,z+.006,c.cream);
      }
    }
    if(k<4)hood(l,r,k);
    x0=r;
  }
  spans(x0,end,.073,.133,4.219,9);
  spans(joint,end,.066,4.194,4.503,1);
  for(let [y,z,h,m]of [[.034,4.077,4.134,c.sill],[-.047,4.155,4.221,c.cream],
    [-.081,4.419,4.489,c.stone],[-.171,4.49,4.587,c.sill],[-.253,4.567,4.683,c.steel],
    [-.315,4.634,4.826,c.jointMetal],[-.35,4.791,4.877,c.gun]]){
    B(joint-.107,y,z,end+.062,.285,h,m);
  }
  for(let x of [18.694,22.252]){
    rod(v(x,.147,3.584),v(x,-.021,3.584),.118,black,10);
    rod(v(x,.004,3.589),v(x,-.053,3.589),.036,c.iron,9);
  }
  // Pair of city notices at the far north bay. Individual letters
  // cannot be read at the available distance.
  const x=32.742;
  B(x-.208,.047,1.458,x+.223,.108,1.746,c.steel);
  B(x-.179,.034,1.473,x+.182,.071,1.712,c.chalk);
  rod(v(x,.033,1.652),v(x,.018,1.652),.044,rust,12);
  for(let i=0;i<4;i++)B(x-.148,.019,1.489+i*.021,x+.156,.038,1.498+i*.021,c.iron);
}
function cafe(){
  // Thor's polished facets are folded sheet solids with warm plywood
  // above. Locations behind the corner glass are estimated from photos.
  const left=14.461,right=26.312;
  B(left,.309,.112,right,6.738,.244,c.pavement);
  B(left,.327,4.123,right,6.793,4.342,c.birch);
  for(let i=0;i<82;i++){
    const x=div(i,82,left,right);
    B(x,.329,4.092,x+.055,6.449,4.149,i%4?c.pine:c.grain);
  }
  B(left,.287,.227,left+.114,6.731,4.131,rust);
  B(right-.179,2.773,.223,right,6.716,4.124,black);
  B(left+.081,6.412,.239,right+.016,6.557,4.203,c.warm);
  for(let x of [17.11,21.148,25.117]){
    B(x-.131,.304,3.733,x+.155,6.474,4.11,c.husk);
    B(x+.217,1.195,.213,x+.469,1.489,4.192,c.pine);
    B(x+.214,1.193,.227,x+.476,1.492,.519,c.gun);
  }
  for(let y of [1.467,4.409]){
    B(left+.287,y-.028,3.513,right-.192,y+.026,3.643,black);
    for(let i=0;i<7;i++){
      const x=div(i+.5,7,left+.22,right-.269);
      rodZ(x,y,3.34,3.571,.067,c.iron,8);
      rodZ(x,y,3.326,3.365,.053,c.lamp,8);
      if(i%3===1)rodZ(x,y,3.603,4.139,.017,c.iron,6);
    }
  }
  B(15.256,4.531,.237,24.863,5.687,2.919,c.iron);
  B(16.261,4.36,.293,23.47,4.721,1.232,c.gun);
  B(16.156,4.278,1.201,23.519,4.751,1.303,c.steel);
  for(let i=0;i<5;i++){
    const x=div(i+.5,5,16.251,22.127);
    B(x-.128,4.314,1.299,x+.114,4.551,1.565,c.iron);
    rodZ(x,4.421,1.561,1.938,.124,c.steel,9,.091);
    rodZ(x,4.423,1.926,1.985,.112,black,8);
  }
  for(let [x,s]of [[15.121,1],[24.513,-1]]){
    for(let j=0;j<2;j++){
      const l=x+s*.564*j,u=l+s*.564;
      const a=v(l,4.211,.279),b=v(u,4.213,.279),d=v(l,4.232,2.921),e=v(u,4.173,2.921);
      const f=v((l+u)*.5,3.78,j===0?1.024:2.38);
      const q=s>0?[a,b,e,d]:[b,a,d,e];
      for(let i=0;i<4;i++)tri(q[i],q[(i+1)%4],f,[c.steel,bright,metal,pewter][i]);
    }
  }
  B(17.114,2.652,.246,22.117,3.282,1.237,black);
  B(17.059,2.638,1.234,22.209,3.298,1.29,metal);
  for(let x of [18.273,18.497,19.996,20.274,20.479,20.784]){
    rodZ(x,2.864,1.279,1.444,.05,pewter,7,.077);
    rodZ(x,2.863,1.432,1.451,.073,black,8);
  }
}
function lounge(){
  const l=26.264,r=end;
  B(l,.324,.063,r,8.119,.231,c.pavement);
  B(l,.313,4.064,r,8.261,4.312,c.warm);
  B(r-.203,.288,.145,r,8.108,4.047,c.kiln);
  B(l,8.014,.168,r,8.182,4.182,c.warm);
  for(let i=0;i<11;i++){
    const y=div(i,11,1.242,7.849);
    B(l+.033,y,.228,r-.07,y+.015,.237,c.pewter);
  }
  for(let j=0;j<3;j++){
    const x=27.342+j*2.277;
    B(x-.026,1.116,3.971,x+.027,7.894,4.081,c.bronze);
    B(x-.022,1.137,3.963,x+.024,7.851,3.996,c.lamp);
  }
  B(l-.322,3.032,.229,l+.073,8.083,4.156,c.kiln);
  B(l-.092,1.274,.194,l+.183,2.019,4.138,c.iron);
  B(l+.077,1.435,1.196,l+.214,1.953,2.866,c.alloy);
  place(v(l+.201,1.511),Y,()=>{
    text('THOR',.196,-.026,1.769,.301,.069,c.iron);
    text('ESPRESSO',.204,-.027,1.676,.326,.043,black);
    for(let j=0;j<6;j++){
      const u=j*.042;
      beam(v(.043+u,-.019,1.934),v(.317,-.021,2.271+u*.17),.012,.019,c.iron,Y);
    }
  });
  B(29.804,4.778,.218,32.861,5.829,1.193,c.ash);
  B(29.758,4.744,1.172,32.926,5.857,1.246,c.birch);
  B(30.984,5.223,1.223,31.108,5.339,1.648,c.pewter);
  B(30.577,5.218,1.468,31.601,5.272,1.956,c.iron);
  B(29.764,7.896,1.043,32.587,8.073,2.416,c.husk);
  for(let i=0;i<6;i++){
    const x=div(i,6,29.863,32.571);
    B(x,7.864,1.158,x+.348,7.924,2.286,i%2?c.pine:c.grain);
  }
  emitter(v(28.279,2.141,3.375),4.63,.963,0xffddad);
  emitter(v(20.129,2.834,3.071),5.22,.858,0xffdba2);
}
function corner(){
  arch172();foyer(0,.862,2.932,c.gun,grey);
  B(3.396,.259,3.225,3.632,.492,4.606,c.kiln);
  B(3.489,.218,3.372,3.593,.431,4.648,c.wall);
  const m=c.alloy;
  for(let [a,b]of [[3.581,4.521],[7.019,8.433],[8.973,11.149]]){
    c.inset(a,b,.081,.232,3.517,m,c.glass,.969,[0,1],17,1);
    c.inset(a,b,.079,3.517,5.637,m,c.grey,.982,[0,1],16,1);
  }
  foyer(1,.772,3.438,m,c.glass);
  B(4.51,.396,3.19,7.074,.815,3.511,c.alloy);
  c.inset(4.512,7.041,.123,3.409,5.637,m,c.tint,.978,[0,.703,1],1,1);
  B(8.383,.114,.128,9.012,.457,5.884,rust);
  B(11.101,.144,.112,joint,.398,5.732,c.wall);
  B(8.374,.083,2.868,9.015,.481,3.341,c.sill);
  B(8.396,.052,2.956,8.981,.087,3.217,c.bronze);
  B(8.403,.041,3.109,8.967,.068,3.177,c.lamp);
  text('172',8.694,.083,1.488,.379,.148,c.birch);
  for(let [u,t]of [[3.519,4.043],[8.098,8.796],[11.024,11.467]]){
    B(u,.014,5.641,t,.212,5.806,c.alloy);
    tri(v(u,.014,5.639),v(u+.137,.052,4.538),v(t,.073,5.641),c.steel);
  }
}
export function johnLobby(){
  group('172–180 John · public entrances, Thor and stone plinth');
  place(v(...loftOrigin),v(...loftAxis),()=>{windows();foyerLights();corner();lounge();cafe()});
}
function foyerLights(){
  for(let x of [13.551,27.713])emitter(v(x,.46,3.818),2.033,.468,0xffe7c9);
}
