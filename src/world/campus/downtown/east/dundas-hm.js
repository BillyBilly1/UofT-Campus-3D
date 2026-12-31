// H&M corner opposite 10 Dundas. Moving campaign artwork is replaced by
// a simple original display. The door, braces and plates around the sign
// follow the centre's leasing photography, including the set-back corner.
import {
 M,v,B,TAU,span,type,tri,quad,tube,pole,bay,sides,near,between,inset,strip,plate,slab,group,
 steel,nickel,white,teak,led,aluminium,brass,gasket,
}from './construction.js';
import {shellHM as P}from './dundas-entry-plan.js';
const ash=new M(0xc3c1b8,.022),gold=new M(0x917558,.478),red=new M(0xcc1129,.73),lip=new M(0x6f1f24,.438),
  cap=new M(0xcbccc4,.483),prism=new M(0xced7d3,.746),light=new M(0xfff8df,.926),
  tint=new M(0x95abad,-8.191),dark=new M(0x302c2a,.383),neutral=new M(0x8b8681,.396),
  frame=new M(0x585e5f,.431),floor=new M(0xbab2a9,.0214),shoulder=new M(0xb8afa7,.38),
  stone=new M(0xccc6ba,.0214),soft=new M(0xc0a081,.41),sage=new M(0x585844,.359),
  tan=new M(0xd1bc9e,.382),black=new M(0x282628,.374),leather=new M(0x775643,.409),
  robe=new M(0x493632,.328),lavender=new M(0x787193,.371),chrome=new M(0xb2b5b6,.564),
  powder=new M(0x564941,.415),sun=new M(0xffdabc,1.495),cream=new M(0xffead9,.849);
const h=10.642,z=.215,w=3.721;
function hand(x,y,b,k){
  const paths=[
   [[0,0],[.289,.974]],[[.438,-.032],[.712,1.025]],
   [[-.014,.45],[.38,.516],[.724,.507]],[[.966,-.02],[1.323,.941],[1.294,.129],[1.992,.974],[1.646,-.012]],
  ];
  const stick=(path,r)=>{
    for(let i=0;i<path.length-1;i++){
      const p=path[i],q=path[i+1],u=q[0]-p[0],t=q[1]-p[1],s=Math.hypot(u,t);
      const point=(v,f,a=0,d=0)=>[x+(v[0]-f*r*t/s+a*u/s)*k,y+d*k,b+(v[1]+f*r*u/s+a*t/s)*k];
      const a=point(p,-1,-.017),c=point(q,-1,.019),d=point(q,1,.007),e=point(p,1,-.009);
      const to=(a,d)=>v(a[0],a[1]+d*k,a[2]);
      quad(to(a,0),to(c,0),to(d,0),to(e,0),red);
      const ps=[a,c,d,e];
      for(let j=0;j<4;j++){
        const m=ps[j],n=ps[(j+1)%4];
        quad(to(n,0),to(m,0),to(m,.097),to(n,.097),lip);
      }
      y-=.0013;
    }
  };
  for(const p of paths)stick(p,.057);
  type('&',x+.789*k,y-.07*k,b+.342*k,.326*k,.408*k,red,0,.081*k,lip,.15);
}
function display(f,l,r,z,h){
  const y=-.136,n=r-l;
  f.box(l,y,z,r,.138,h,black);
  f.front(l+.066,r-.066,y-.016,z+.064,h-.064,powder);
  const tone=[lavender,leather,gold,shoulder,soft,neutral,sage,cream,tan,robe];
  // Geometric folds of fabric avoid reproducing a time-specific ad.
  for(let k=0;k<10;k++){
    const x=l+n*(.12+.076*k),b=z+.253+.083*(k%4);
    let prev=null;
    for(let j=0;j<18;j++){
      const t=j/17,X=x+Math.sin(t*4.67-k*.225)*n*.092;
      const row=[f.p(X,y-.034-k*.013,b+(h-b-.355)*t),
        f.p(X+n*(.056+.023*Math.sin(t*3)),y-.034-k*.013,b+(h-b-.355)*t)];
      if(prev)quad(prev[0],prev[1],row[1],row[0],tone[k]);
      prev=row;
    }
  }
  hand(r-1.944,-.379,z+.277,.807);
}
function southPrism(f,l,r,n,b=w){
  const t=[b,b+(h-b)*.333,b+(h-b)*.648,h];
  for(let k=0;k<n;k++){
    const x=l+(r-l)*k/n,d=l+(r-l)*(k+1)/n;
    for(let j=0;j<3;j++){
      f.front(x,d,.019,t[j],t[j+1],prism);
      f.box(x,-.014,t[j],d,.071,t[j]+.038,frame);
    }
    f.box(x-.012,-.041,b,x+.016,.074,h,steel);
  }
  f.box(l,-.069,h-.026,r,.604,h+.122,cap);
  f.box(l,-.027,w-.101,r,.294,w+.067,frame);
}
function fashion(f,x,y,b,c,k){
  // Garments hang from a fixed black rail. No mannequin or figure is used.
  const hook=(a,u,t,r,h)=>tube(f.p(x+a,y,b+u),f.p(x+t,y,b+r),.011,h,6);
  hook(0,.227,0,.067,chrome);
  for(const s of [-1,1])hook(0,.107,.251*s,-.051,silver);
  const p=(a,d,t)=>f.p(x+a,y+d,b+t);
  const bot=k===0?-.788:k===1?-1.137:-.517;
  const a=p(-.231,-.049,-.014),u=p(.229,-.048,-.02),c1=p(-.248,-.083,bot),d=p(.254,-.084,bot);
  quad(c1,d,u,a,c);
  quad(d,p(.207,.129,bot),p(.209,.122,-.021),u,c);
  quad(p(-.219,.115,bot),c1,a,p(-.196,.11,-.022),c);
  quad(a,u,p(.209,.122,-.021),p(-.196,.11,-.022),c);
  for(const s of [-1,1]){
    const dx=.211*s;
    const h=k===2?-.24:-.58;
    const a=p(dx,-.039,0),u=p(dx+.144*s,-.031,-.149),
      b=p(dx+.187*s,-.09,h),z=p(dx+.009*s,-.107,h);
    if(s===1)quad(z,b,u,a,c);else quad(b,z,a,u,c);
  }
  if(k!==2)quad(p(-.012,-.093,bot),p(.013,-.093,bot),p(.012,-.061,-.056),p(-.013,-.061,-.056),powder);
}
const silver=new M(0xb6b6ad,.493);
function shelf(f,l,r,sku,pale=false){
  const c=[robe,lavender,sage,tan,stone,black,leather,slate];
  const n=Math.max(1,Math.round((r-l)/2.249));
  for(let j=0;j<n;j++){
    const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n;
    f.box(a,-.013,z,b,.87,.488,black);
    f.front(a,b,.042,.488,w-.043,tint);
    f.front(b,a,.054,.488,w-.043,tint);
    f.box(a-.017,-.014,.437,a+.019,.189,w-.062,frame);
    f.box(a,.086,3.067,b,.136,3.109,shoulder);
    const i=sku+j,L=b-a;
    f.box(a+.117,.589,.483,b-.087,1.955,pale?.779:.628,pale?satin:slate);
    for(let k=0;k<2;k++){
      const x=a+L*(.328+k*.422);
      f.box(x-.222,.533,.623,x+.264,1.631,.738+(i+k)%3*.124,c[(i+1+k)%8]);
    }
    f.box(a+.106,.875,2.384,b-.117,.938,2.428,chrome);
    for(const u of [a+.213,b-.21])f.box(u-.027,.877,2.416,u+.034,.946,3.631,gasket);
    if(i%3===1){
      f.box(a+.269,.764,.747,b-.29,1.172,2.287,pale?white:powder);
      f.box(a+.52,.722,.963,b-.518,.824,2.097,pale?soft:c[i%8]);
    }else{
      for(let k=0;k<2;k++){
        fashion(f,a+L*(k?.701:.291),.896,2.193,c[(i*2+k+1)%8],(i+k)%3);
      }
    }
    for(const x of [a+.186,b-.271]){
      const a=f.p(x,.533,w-.226);
      pole(a.x,a.y,a.z,a.z+.089,.067,powder,9);
      pole(a.x,a.y,a.z-.014,a.z+.006,.049,sun,9);
    }
  }
  f.box(l,.103,w-.163,r,2.827,w+.042,powder);
  f.box(l,1.809,.226,r,1.936,w-.103,pale?linen:slate);
}
const linen=new M(0xe2dacf,.27),satin=new M(0xd8d6cf,.463),slate=new M(0x4f5151,.464);
function storefront(){
  group('H&M • rounded corner, glass entrance and luminous panels over Dundas');
  span(P[0],P[1],n=>{
    const f=bay([0,0],[n,0]);
    southPrism(f,0,n,6);
    display(f,.693,n-2.317,4.527,9.812);
    shelf(f,.112,n-2.596,0,true);
    f.box(n-2.583,-.023,z,n-1.717,.881,w,ash);
    f.front(n-1.722,n,.037,z,w,tint);
    f.box(-.024,-.183,z,.141,.842,h+.071,ash);
  });
  for(let k=1;k<7;k++){
    const f=bay(P[k],P[k+1]),n=f.n;
    southPrism(f,0,n,1);
    f.front(0,n,.016,z,w,tint);
    f.front(n,0,.03,z,w,tint);
    f.box(0,-.028,z,.052,.081,w,chrome);
    f.box(.002,-.076,z,n,.072,z+.082,slate);
    f.box(0,-.058,2.654,n,.092,2.718,chrome);
    for(const z of [1.242,1.289])f.box(.014,-.039,z,n,.083,z+.025,white);
  }
  span(P[7],P[8],n=>{
    const f=bay([0,0],[n,0]);
    southPrism(f,0,n,20);
    display(f,4.575,16.221,4.329,9.974);
    for(const [a,b]of [[.002,5.269],[12.229,16.662],[26.229,n-.212]]){
      f.front(a,b,.043,z,w,prism);
      for(let j=0;j<=Math.floor((b-a)/1.899);j++){
        const x=a+j*1.899;
        f.box(x-.029,-.038,z,x+.018,.074,w,frame);
      }
      f.box(a,.027,z,b,.061,z+.146,cap);
    }
    shelf(f,5.267,12.23,7);
    shelf(f,16.656,26.234,10,true);
    hand(n-5.421,-.296,6.271,1.592);
  });
  for(const k of [8,9]){
    const f=bay(P[k],P[k+1]);
    f.box(0,.011,z,f.n,.453,h,stone);
    f.box(0,-.035,z,f.n,.283,1.127,shadow);
    if(k===8){
      f.box(.328,-.11,z+.007,2.409,.231,2.817,powder);
      f.box(.473,-.129,z+.147,2.289,-.067,2.771,grey);
      f.box(1.321,-.151,z+.157,1.365,-.08,2.711,powder);
    }
  }
  // The end sign is fastened at both curves: a small shopfront wordmark
  // below a larger set of channel letters on the independent steel frame.
  const a=[1561.199,-1011.749],b=[1557.045,-1007.556];
  span(a,b,n=>{
    const t=bay([0,0],[n,0]);
    hand(1.32,-.182,w+.062,1.124);
    B(.793,.887,10.626,n-1.282,1.139,10.82,steel);
    for(const x of [1.042,2.081,3.131,4.304])
      B(x-.043,.632,10.697,x+.056,1.033,12.223,steel);
    B(.866,.556,10.907,4.502,.711,11.003,aluminium);
    B(.967,.612,11.628,4.639,.678,11.713,steel);
    hand(1.134,.417,11.017,1.704);
  });
  const g=bay([1560.743,-1012.782],[1555.425,-1007.411]);
  g.box(.234,.047,2.743,g.n-.391,.147,3.069,chrome);
  g.front(.379,g.n-.556,.03,z+.132,2.717,tint);
  g.box(.402,.151,.236,g.n-.263,4.216,.285,graphite);
  for(let i=0;i<=4;i++){
    const x=.381+(g.n-.971)*i/4;
    g.box(x-.024,-.038,z+.039,x+.026,.069,2.769,satin);
  }
  for(const u of [g.n/2-.264,g.n/2+.143])g.box(u-.024,-.105,.936,u+.023,.086,1.481,aluminium);
}
const shadow=new M(0x635e55,.423),grey=new M(0x797b7c,.482),graphite=new M(0x43474a,.422);
export function hmNorth(){
  storefront();
  plant();
}


function condenser(a,b,h,n){
  const l=1.626,r=n===3?2.856:1.712;
  B(a,b,7.734,a+l,b+r,h-.148,frame);
  B(a-.024,b-.032,h-.239,a+l+.026,b+r+.024,h-.117,cap);
  for(const t of [b+.064,b+r-.035])for(let k=0;k<7;k++){
    const z=7.993+.164*k;
    B(a+.082,t-.097,z,a+l-.132,t+.012,z+.039,chrome);
  }
  for(let i=0;i<n;i++)for(const j of [0,1]){
    const x=a+.403+j*.819,y=b+r*(i+.5)/n;
    pole(x,y,h-.134,h-.033,.316,steel,15);
    pole(x,y,h-.07,h-.035,.279,dark,16);
    pole(x,y,h-.046,h,.071,aluminium,8);
    for(let k=0;k<5;k++){
      const a=TAU*k/5,c=v(x+.274*Math.cos(a),y+.274*Math.sin(a),h-.017);
      const p=v(x+.249*Math.cos(a+.452),y+.249*Math.sin(a+.452),h-.013);
      tri(v(x,y,h-.022),c,p,chrome);
    }
  }
  for(const x of [a+.137,a+l-.229])B(x-.088,b+.036,7.435,x+.092,b+r-.027,7.871,nickel);
}
function curb(l,b,r,t,H){
  B(l-.024,b-.024,7.444,r+.034,t+.037,7.687,frame);
  B(l+.061,b+.093,7.662,r-.03,t-.062,H-.041,cap);
  B(l,b,H-.187,r,t,H,stone);
  for(const y of [b,t-.085]){
    B(l,y,7.988,r,y+.041,8.451,powder);
    for(let k=0;k<4;k++){
      const h=7.989+k*.113;
      B(l-.01,y-.013,h,r+.009,y+.07,h+.038,chrome);
    }
    for(let k=0;k<7;k++){
      const x=l+(r-l)*k/7;
      B(x-.016,y+.017,8.46,x+.027,y+.099,H-.14,neutral);
    }
  }
  for(const x of [l+.142,r-.172])B(x-.037,b+.012,H,x+.027,t-.004,H+.038,aluminium);
}
function plant(){
  group('H&M • Dundas light wall, paired condensers and roof returns');
  const edge=P.slice(0,9);
  // Below the light wall the two different levels of casing and roof
  // remain visible from the tower. The tall diagonal roof is separate.
  const lowRoof=[...edge,[1518.409,-1009.262],[1525.663,-1016.424],
    [1530.721,-1012.068],[1546.614,-1028.026],[1555.993,-1028.086],[1556.103,-1023.566]];
  slab(lowRoof,6.37,7.463,neutral,stone,shoulder);
  strip(edge,1.304,.179,7.409,10.444,chrome,neutral,dark);
  strip(inset(edge,1.34),.031,-.073,9.421,10.497,cap,chrome);
  for(const x of [1529.047,1531.176,1533.305,1535.436,1537.571,1539.712,1541.821,1543.939,1546.012,1548.067,1550.168,1552.224,1554.285]){
    B(x-.073,-1009.566,7.418,x+.091,-1008.863,10.553,chrome);
    tube(v(x,-1009.267,10.416),v(x,-1010.549,7.528),.066,silver,6);
  }
  curb(1540.947,-1014.124,1549.686,-1010.697,10.805);
  curb(1544.254,-1021.314,1552.526,-1017.697,10.804);
  curb(1550.85,-1014.224,1557.026,-1011.642,10.469);
  condenser(1535.061,-1014.29,10.83,2);
  condenser(1539.629,-1020.133,11.214,2);
  condenser(1553.545,-1020.943,10.425,3);
  for(const h of [7.899,8.169]){
    tube(v(1536.626,-1013.049,h),v(1541.313,-1013.049,h),.063,cap);
    tube(v(1540.487,-1018.789,h),v(1553.562,-1018.789,h),.074,cap);
  }
  for(const [a,b]of [[[1550.255,-1014.058],[1550.229,-1017.657]],[[1556.529,-1014.196],[1556.529,-1022.132]]]){
    const f=bay(a,b);
    f.box(.015,-.499,8.108,f.n,.454,8.652,cap);
    for(let n=0;n<3;n++){
      const x=.441+n*(f.n-.896)*.5;
      f.box(x-.043,-.515,8.186,x+.046,.495,8.719,chrome);
      f.box(x-.072,-.298,7.432,x+.071,.31,8.13,frame);
    }
  }
}
