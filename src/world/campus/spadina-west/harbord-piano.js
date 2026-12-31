// 88 Harbord. The three arches do not share a plane of glass. The west
// one leads to a recessed, rectangular door below a circular fixed light.
// The flowers below are local vector geometry. No photographic texture.
import {M,v,B,span,rod,panel,line,paint,cream,glass,brass,oak,lead,ash,iron,
  ink,zinc,glow,pull,side,under,pipe,tri,quad,ring,ellipse,arch,wall,slate,
  tube} from '../spadina-link/detail.js';
const pink=new M(0xeac3c5,.0213),shadow=new M(0xc79c9c,.0213),rose=new M(0xd99ba7,.32),
  wine=new M(0xac5a70,.32),ivory=new M(0xffede0,.32),champagne=new M(0xf6d795,.32),
  ochre=new M(0xbf914a,.32),pearl=new M(0xf8d9d3,.32),fog=new M(0x9bc3c4,.32),
  teal=new M(0x578b96,.32),petal=new M(0xf2bcc4,.32),leaf=new M(0x637451,.32),
  black=new M(0x303039,.0215),coal=new M(0x292833,.0214),lamp=new M(0xffc374,1.13);
const pi=Math.PI;
// Each petal is a curled ribbon, with its pale lip folded back on the
// darker inner petal. The inner spiral and outer lobes taper separately.
function flower(x,z,r,turn,colour,dark,bright,open){
  let y=-.004;
  const at=(a,u)=>v(x+r*u*Math.cos(a),y,z+r*u*Math.sin(a));
  ellipse(x,y+.002,z,r*1.313,r*1.307,dark,11);
  for(const [n,k,phase] of [[7,1,turn],[5,.712,turn+1.41],[4,.467,turn+.65],[3,.246,turn+1.81]]){
    const d=pi/n;
    for(let j=0;j<n;j++){
      const a=j*2*d+phase+.091*Math.cos(j*2.533+turn),base=k*(open?.115:.432),f=k*(.933+.078*Math.cos(a*3.71));
      y-=.00052;
      const p=at(a+.551*d,base),q=at(a-.78*d,base);
      const l=at(a-1.132*d,k*.717),b=at(a-.622*d,f),c=at(a+.259*d,f*1.023),g=at(a+1.006*d,k*.853);
      const e=at(a-.453*d,f*.866),m=at(a+.173*d,f*.927);
      tri(p,q,l,dark);
      quad(l,e,m,p,colour);tri(m,g,p,colour);
      const u=at(a-.949*d,f*.917),w=at(a-.211*d,f*1.066),t=at(a+.717*d,f*.994);
      quad(l,u,b,e,bright);tri(b,w,e,bright);quad(w,c,m,e,bright);quad(c,t,g,m,bright);
    }
  }
  ellipse(x,y-.001,z,.188*r,.177*r,open?ochre:dark,7);
}
function petals(){
  for(const [a,b,c,d,m] of [[.154,3.625,.234,2.951,leaf],[.117,4.802,.617,5.056,leaf],
    [.745,5.343,.048,5.148,paint.spruce],[1.934,5.373,1.489,5.796,leaf],
    [2.029,5.042,2.957,5.423,paint.spruce],[2.036,5.202,2.898,5.592,rose],
    [2.496,4.622,3.371,4.387,wine],[3.097,4.421,2.912,3.848,leaf],
    [4.682,4.814,5.402,5.263,petal],[5.987,5.004,6.219,5.611,leaf],
    [5.826,4.848,6.883,5.281,paint.spruce],[5.887,4.715,6.771,5.042,teal],
    [5.813,4.306,5.419,3.984,leaf],[6.261,4.338,6.918,4.689,leaf],
    [6.606,4.074,6.098,3.661,petal],[7.938,4.164,8.856,4.633,rose],
    [8.741,4.112,8.973,3.763,leaf]]){
    const dx=c-a,dz=d-b;
    quad(v(a,-.001,b),v(a+.561*dx+.129*dz,-.001,b+.561*dz-.129*dx),v(c,-.001,d),
      v(a+.341*dx-.173*dz,-.001,b+.341*dz+.173*dx),m);
  }
  flower(.534,4.259,.522,-.55,rose,wine,pearl,false);
  flower(.893,5.246,.793,.31,petal,rose,ivory,false);
  flower(2.117,5.33,.561,.98,fog,teal,ivory,true);
  flower(1.798,4.894,.662,.658,champagne,ochre,ivory,true);
  flower(2.901,4.927,.319,.159,pearl,petal,ivory,true);
  flower(3.13,4.221,.354,.66,petal,rose,ivory,true);
  flower(4.19,5.024,.773,.91,petal,rose,ivory,false);
  flower(5.163,4.494,.287,.21,ivory,rose,pearl,true);
  flower(6.094,4.216,.547,.282,rose,wine,ivory,false);
  flower(5.871,4.96,.46,.773,fog,teal,ivory,true);
  flower(6.979,4.604,.338,1.872,pearl,rose,ivory,true);
  for(const [x,z] of [[.147,3.711],[3.088,3.023],[3.18,2.749],[5.973,3.118],[6.051,2.372],[8.695,4.019]])
    for(let i=0;i<5;i++)ellipse(x+.091*Math.cos(i*pi*.4),-.007,z+.091*Math.sin(i*pi*.4),.121,.125,petal,5);
}
function lamps(x){
  rod(v(x,-.024,3.14),v(x,-.089,3.14),.074,ink,9);
  const p=v(x,-.091,3.14),q=v(x,-.311,3.487),r=v(x,-.51,3.178);
  tube(p,q,.019,ink,6);tube(q,r,.018,ink,6);
  rod(v(x,-.51,3.217),v(x,-.51,3.077),.047,ink,9,.227);
  rod(v(x,-.51,3.061),v(x,-.51,3.081),.185,glow,9);
}
function interior(w){
  panel(.152,w-.17,4.731,.19,4.76,paint.bronze);
  under(.149,w-.144,.186,4.739,.211,oak);
  under(.149,w-.144,.181,4.739,4.731,lead,true);
  side(.152,.181,4.731,.194,4.736,lead);side(w-.166,.181,4.731,.194,4.736,lead,true);
  // Gold pendant cluster and back bar seen through the centre arch.
  for(const [x,y,z] of [[4.337,2.412,2.422],[4.702,2.83,2.547],[5.05,2.36,2.32]]){
    pipe(x,y,z,4.736,.012,lead,5);
    rod(v(x,y,z+.128),v(x,y,z-.059),.088,lamp,8,.182);
    rod(v(x,y,z-.059),v(x,y,z-.175),.182,lamp,8,.046);
    for(let j=0;j<7;j++){
      const a=2*pi*j/7;
      tube(v(x+.088*Math.cos(a),y+.088*Math.sin(a),z+.129),
        v(x+.19*Math.cos(a),y+.19*Math.sin(a),z-.059),.011,brass,4);
    }
  }
  B(2.228,3.367,.207,5.887,4.526,1.176,oak);
  for(const z of [1.271,1.738,2.211]){
    B(2.3,4.224,z-.047,5.987,4.713,z,lead);
    for(let j=0;j<16;j++){
      const x=2.484+j*.209,m=[paint.bottle,brass,paint.bronze,paint.wine,cream][j%5];
      B(x,4.308,z,x+.096,4.404,z+.249,m);B(x+.027,4.333,z+.248,x+.07,4.379,z+.333,m);
      panel(x+.012,x+.084,4.303,z+.081,z+.173,ivory);
    }
  }
  for(const x of [6.719,7.882]){
    B(x-.341,.978,.859,x+.342,1.826,.921,ivory);
    pipe(x,1.394,.202,.866,.063,lead);
    B(x-.191,1.875,.194,x+.19,2.093,1.219,wall.brown);
    B(x-.042,1.22,.908,x+.045,1.317,1.071,glow);
  }
  B(6.211,4.518,.216,8.615,4.695,3.982,paint.bottle);
  for(let j=0;j<8;j++)B(6.212+j*.339,4.384,.211,6.241+j*.339,4.57,3.994,brass);
}
function portal(l,r){
  const a=l+.046,b=r-.042,c=1.997;
  // Two distinct rolled returns around the vestibule, then a rectangular
  // opening cut through the setback wall, with its own round light above.
  for(const [x,u] of [[l,l+.075],[r-.075,r]])B(x,-.033,.146,u,.094,3.131,pearl);
  arch((l+r)*.5,.053,3.127,(r-l)*.5-.072,.083,.096,pearl,18);
  under(a,b,.025,1.136,.194,ash);
  B(l,-.247,.06,r,.416,.181,stoneBase);
  panel(a,c-.51,1.095,.18,4.347,pink);panel(c+.51,b,1.095,.18,4.347,pink);
  panel(c-.51,c+.51,1.095,2.457,4.347,pink);
  B(c-.526,1.028,.188,c+.524,1.132,.386,ink);
  for(const x of [c-.526,c+.413])B(x,1.02,.23,x+.111,1.151,2.461,ink);
  B(c-.526,1.032,2.212,c+.526,1.14,2.467,ink);
  panel(c-.451,c+.444,1.09,.342,2.271,glass);
  B(c+.351,.971,1.012,c+.431,1.066,1.459,ink);
  pull(c+.393,.955,1.028,brass,.369);
  ellipse(c,1.059,3.189,.901,.901,lead);
  ellipse(c,1.033,3.189,.839,.839,glass);
  ring(c,1.008,3.189,.466,.466,ink,.052,24);
  B(a+.116,.982,1.53,a+.297,1.114,1.663,ink);
  for(const x of [a+.19,b-.148]){
    rod(v(x,.466,.185),v(x,.466,.622),.116,ink,9,.174);
    for(const [offset,h,m] of [[-.042,.879,leaf],[.037,.712,paint.wine],[.069,.806,paint.spruce]]){
      rod(v(x,.465,.594),v(x+offset,.47,h),.037,m,5,.064);
      ellipse(x+offset,.442,h,.109,.102,rose,6);
    }
  }
}
const stoneBase=new M(0x4f4d4d,.0214);
function arcade(l,r,entrance){
  const c=(l+r)*.5,radius=(r-l)/2,depth=entrance?1.103:.223, spring=3.128;
  side(l,0,depth,.177,spring,pink);side(r,0,depth,.177,spring,shadow,true);
  const point=(i,y)=>v(c-radius*Math.cos(pi*i/18),y,spring+radius*Math.sin(pi*i/18));
  for(let i=0;i<18;i++){
    const a=point(i,0),b=point(i+1,0),u=point(i,depth),q=point(i+1,depth);
    quad(a,b,v(b.x,0,5.828),v(a.x,0,5.828),pink);
    quad(a,u,q,b,shadow);
    if(!entrance)tri(v(c,depth,spring),q,u,glass);
  }
  if(entrance){portal(l,r);return;}
  panel(l,r,.217,.86,spring,glass);
  for(const x of [l,r-.057])B(x,.108,.882,x+.057,.231,spring,ink);
  arch(c,.214,spring,radius-.054,.059,.105,ink,18);
  for(const z of [.902,2.831,3.108])B(l,.092,z-.043,r,.23,z+.031,ink);
  B(l,.166,1.274,r,.196,1.337,paint.white);
  for(let x=l+.063;x<r;x+=.094)panel(x,x+.017,.189,2.611,2.649,paint.white);
  B(l-.052,-.042,.863,r+.061,.242,.927,lead);
}
function base(a,b){
  B(a,-.037,.043,b,.271,.889,coal);
  for(let i=0;i<3;i++){
    const z=.144+i*.236;
    for(let j=a;j<b-.02;j+=.653){
      const u=Math.min(j+.646,b);
      B(j,-.068,z,u,.007,z+.221,i===1?black:coal);
    }
  }
}
function sign(){
  const x=8.336;
  B(x-.497,-.258,4.557,x+.492,.024,5.437,ink);
  panel(x-.47,x+.462,-.264,5.001,5.403,paint.white);
  line('PIANO',x,-.269,5.199,.796,.152,ink);
  line('PIANO',x,-.269,4.788,.789,.153,paint.white);
}
function terrace(w,d){
  // The upper pair of round-headed openings sit behind the terrace.
  // Neither is on the street plane with the three lower arches.
  under(0,w,0,d,5.918,ash);
  for(const [a,b] of [[0,4.158],[5.792,6.476],[8.191,w]])B(a,0,5.795,b,.186,6.644,pink);
  for(const [l,r] of [[4.158,5.792],[6.476,8.191]]){
    B(l,-.018,5.795,r,.231,5.903,lead);
    B(l,-.012,6.562,r,.186,6.652,iron);
    for(let x=l+.057;x<r;x+=.119)B(x,.047,5.883,x+.023,.081,6.611,iron);
    for(let h=6.021;h<6.649;h+=.147)B(l,.079,h,r,.117,h+.023,iron);
  }
  for(const x of [3.967,6.146,w-.376]){
    B(x-.306,.065,6.618,x+.286,.416,6.773,lead);
    for(let i=0;i<7;i++){
      const u=x-.185+i*.063;
      rod(v(u,.261,6.765),v(u+.09*Math.sin(i*2.66),.29,7.019+.125*Math.sin(i*4.364)),.012,oak,4,.006);
    }
  }
  for(const [a,b] of [[0,.743],[2.738,3.456]])B(a,-.006,6.618,b,.364,9.866,pink);
  B(0,-.167,9.811,3.734,d+.036,10.17,paint.spruce);
  B(-.026,-.214,10.132,3.772,d+.042,10.238,fog);
  for(const x of [.263,3.083])B(x-.087,.273,6.621,x+.088,d,9.914,pink);
  side(.008,0,d,5.821,10.043,shadow);side(w-.004,0,d,5.826,7.812,shadow,true);
  panel(0,w,d+2.44,5.818,10.081,lead);
  under(0,w,d,d+2.44,5.914,oak);under(0,w,d,d+2.44,9.965,lead,true);
  let edge=0;
  for(const x of [2.073,5.191]){
    const l=x-1.033,r=x+1.033,spring=8.061;
    panel(edge,l,d,5.824,10.03,pink);
    for(const u of [l,r]){
      side(u,d,d+2.443,5.869,spring,shadow,u===r);
      B(u-.038,d+.073,5.897,u+.038,d+.202,spring,ink);
    }
    const at=(i,y)=>v(x-1.033*Math.cos(i*pi/14),y,spring+1.033*Math.sin(i*pi/14));
    for(let i=0;i<14;i++){
      const a=at(i,d),b=at(i+1,d);
      quad(a,b,v(b.x,d,10.03),v(a.x,d,10.03),pink);
      quad(a,at(i,d+2.473),at(i+1,d+2.473),b,shadow);
      tri(v(x,d+.178,spring),at(i+1,d+.178),at(i,d+.178),glass);
    }
    panel(l,r,d+.178,5.916,spring,glass);
    B(l,d+.037,spring-.038,r,d+.197,spring+.022,ink);
    B(x-.029,d+.066,5.898,x+.029,d+.191,spring,ink);
    arch(x,d+.039,spring,1.022,.079,.117,iron,14);
    edge=r;
  }
  panel(edge,w,d,5.824,10.03,pink);
  B(0,d-.121,9.943,w,d+.135,10.047,ash);
  side(w-.017,d-.21,d,7.794,10.033,shadow,true);
  // East parapet returns at the party wall next to the bookstore.
  panel(w-.143,w,d-.21,7.799,10.021,pink);
  under(w-.144,w,d-.21,d,10.021,ash);
}
export function piano(w){
  interior(w);
  const bays=[[.532,2.791],[3.337,5.626],[6.204,8.469]];
  let left=0;
  for(const [l,r] of bays){
    panel(left,l,0,.081,5.828,pink);arcade(l,r,left===0);left=r;
  }
  panel(left,w,0,.072,5.828,pink);
  base(0,.532);base(2.781,w);
  for(const x of [.263,3.016,5.935,w-.247])lamps(x);
  petals();sign();terrace(w,4.157);
}
