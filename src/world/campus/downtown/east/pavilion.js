// The two service kiosks do not connect at street level. The public
// passage on the north side of the lift continues under a single deck.
import {
  M, v, B, tri, quad, span, bay, plate, slab, group, tube, pole, rod, beam, curtain, strip, emitter,
  type, sides, between, ccw, steel, concrete, nickel, aluminium, warm, led, white, sand,
  bitumen, bronze, vision, guard, pane, teak, grout, gasket, brass, porcelain,
} from './construction.js';
import { rental, concession, plaza, penthouse, skateWell, sedum, concourse } from './civic-plan.js';
import { ring } from './navigation.js';
const soffit=concourse-1.05,
  board=[0x7c4735,0x75412f,0x754838,0x87523c,0x693e31,0x8c5841].map(c=>new M(c,.0218)),
  grey=new M(0x777b78,.0214), birch=new M(0xb97b50,.0218), ink=new M(0x2f3737,.29),
  logo=new M(0xa93330,.37), cream=new M(0xe9d8b9,.29), backing=new M(0x34393a,.39),
  panel=new M(0x455051,.32), roll=new M(0xb7bbb7,.45), glassScreen=new M(0xaac5c9,-7.47),
  seal=new M(0x262d30,.33), structure=new M(0xb2b2a9,.0214), label=new M(0xf1f1e5,1.62);
function cladding(a,b,lo=plaza,hi=soffit){
  const {n,box,front}=bay(a,b);
  const count=Math.ceil((hi-lo)/.145),h=(hi-lo)/count;
  front(0,n,.017,lo,hi,ink);
  for(let i=0;i<count;i++){
    const z=lo+h*i;
    const m=board[(i+Math.round(a[0]))%board.length];
    box(0,-.009,z+.004,n,.078,z+h-.004,m);
    const x=n*(.19+.61*((i*13)%11)/11);
    front(x-.007,x+.007,-.011,z,x<.01?z+.035:z+h,ink);
  }
  box(0,-.094,lo,n,.023,lo+.127,grey);
}
function booth(a,b,service){
  span(a,b,n=>{
    const l=.128,r=n-.138,z=plaza+.917,h=soffit-.326;
    B(-.03,.802,plaza,n+.032,1.911,z-.052,grey);
    B(-.02,.08,plaza,n+.021,.217,z,grey);
    B(-.023,-.396,z-.094,n+.031,.876,z,concrete);
    B(-.034,-.417,z,n+.048,.921,z+.034,nickel);
    for(let j=0;j<7;j++)B(l+j*(r-l)/7,-.422,z+.036,l+j*(r-l)/7+.018,.106,z+.039,steel);
    B(l,1.975,plaza+.011,r,2.09,soffit,backing);
    B(l-.089,.241,z,l+.003,1.991,soffit,panel);
    B(r-.011,.241,z,r+.104,1.991,soffit,panel);
    for(const x of [-.01,n/2,n-.041])B(x,-.051,z,x+.067,.098,soffit,aluminium);
    B(-.011,-.05,h,n+.018,.103,h+.078,aluminium);
    B(-.011,.051,h+.07,n+.011,.29,soffit,ink);
    for(let j=0;j<6;j++)B(l,-.043,h+.089+j*.032,r,.025,h+.109+j*.032,roll);
    const end=service?n*.239:n*.303;
    for(const [l,r] of [[.028,end],[n-end,n-.029]]) {
      curtain([l,.017],[r,.017],z+.04,h,glassScreen);
      B(r-.023,-.029,z,r+.021,.096,h,aluminium);
      B(l-.019,-.029,z,l+.023,.096,h,aluminium);
    }
    B(l,1.13,soffit-.083,r,1.371,soffit,warm);
    B(l,1.108,z+.109,r,1.727,z+.189,birch);
    B(l+.202,.253,z+.032,l+.811,.589,z+.108,steel);
    B(l+.351,.414,z+.089,l+.626,.487,z+.419,ink);
    B(l+.24,.374,z+.274,l+.757,.457,z+.612,backing);
    B(l+.31,.361,z+.317,l+.686,.368,z+.573,grey);
    const units=Math.max(2,Math.floor(n/1.07));
    if(service){
      for(let j=0;j<units;j++) {
        const x=l+j*(r-l)/units,t=x+(r-l)/units;
        B(x+.028,1.759,z+.288,t-.028,1.881,h-.031,cream);
        B(x+.034,1.735,h-.286,t-.033,1.774,h-.038,logo);
        for(let k=0;k<5;k++)B(x+.114,1.731,z+.403+k*.081,t-.125,1.753,z+.429+k*.081,ink);
        pole((x+t)/2,.942,z+.03,z+.328,.066,j%2?cream:logo,8);
      }
      B(n*.5-1.49,1.034,h-.033,n*.5+1.49,1.152,h+.207,logo);
      type('HERO CERTIFIED BURGERS',n*.5,.991,h+.081,2.563,.146,white,1,.018,nickel);
    } else {
      for(let j=1;j<4;j++){
        const t=z+.31+j*.295;
        B(l,1.383,t,r,1.949,t+.052,birch);
        for(let k=0;k<9;k++){
          const x=l+.29+k*(r-l-.31)/9;
          B(x-.081,1.58,t+.052,x+.118,1.771,t+.252,(j+k)%2?grey:ink);
          B(x-.079,1.548,t+.072,x+.113,1.584,t+.105,nickel);
        }
      }
    }
    for(let j=0;j<3;j++) {
      const x=j?l+j*.348:r-.509;
      B(x,-.067,z+.169,x+.287,-.058,z+.528,white);
      for(let k=0;k<5;k++)B(x+.034,-.073,z+.212+k*.049,x+.218,-.067,z+.229+k*.049,k===4?logo:ink);
    }
  });
}
function eastFace(a,b,name){
  const l=between(a,b,.045),r=between(a,b,.969);
  cladding(a,l);cladding(r,b);
  const d=name==='SNACKS'?.271:.868;
  const q=between(l,r,d);
  if(name==='SNACKS'){cladding(l,q);booth(q,r,true)}
  else {booth(l,q,false);cladding(q,r)}
}
function washroom(a,b,door=false){
  if(!door)return cladding(a,b);
  const l=between(a,b,.18),r=between(a,b,.779);
  cladding(a,l);cladding(r,b);
  span(l,r,n=>{
    B(0,.208,plaza,n,.391,soffit,ink);
    for(let j=0;j<3;j++)B(n*j/2-.039,-.078,plaza,n*j/2+.039,.279,soffit,aluminium);
    B(0,-.061,plaza+2.201,n,.031,plaza+2.31,nickel);
    curtain([0,.054],[n,.054],plaza+.121,plaza+2.211,pane);
    B(.124,-.109,plaza+2.338,n-.122,.009,plaza+2.709,backing);
    type('WASHROOMS',n/2,-.124,plaza+2.53,Math.min(1.4,n-.27),.153,white,1,.021);
    for(let j=0;j<2;j++){
      const u=n/2+(j===0?-.158:.158);
      rod(v(u,-.167,plaza+.742),v(u,-.167,plaza+1.44),.022,aluminium,6);
      for(const h of [plaza+.78,plaza+1.393])tube(v(u,.041,h),v(u,-.168,h),.018,nickel,5);
    }
  });
}
function kiosks(){
  for(const p of [rental,concession]){
    const q=ccw(p);
    sides(q,(a,b,i)=>{
      const n=bay(a,b).n;
      if(a[0]>1219&&b[0]>1219&&n>6)eastFace(a,b,p===rental?'SKATES':'SNACKS');
      else if(a[0]<1202.7&&b[0]<1202.7&&n>5)washroom(a,b,true);
      else if(p===rental&&a[1]>-1372&&b[1]>-1372&&n>5)washroom(a,b,true);
      else cladding(a,b);
    });
    plate(p,plaza+.018,grey);
  }
  // The east fascia follows the cantilever rather than the recessed
  // service counter. Both inscriptions are dimensional, not billboards.
  const fascia=[1221.47,-1382.56],returnFace=[1221.396,-1356.26];
  span(fascia,returnFace,n=>{
    B(0,-.056,soffit-.054,n,.017,concourse+.052,structure);
    type('SKATES',2.891,-.178,concourse-.504,4.928,.726,label,1,.106,metal());
    type('SNACKS',n-2.923,-.178,concourse-.504,5.281,.717,label,1,.106,metal());
    for(let j=0;j<18;j++){
      const u=.39+j*1.517;
      rod(v(u,-.053,concourse-.834),v(u,-.076,concourse-.834),.036,steel,7);
      B(u-.014,-.063,concourse-.985,u+.018,-.051,concourse-.912,grey);
    }
    for(const x of [.242,n-.268])B(x-.193,-.019,plaza,x+.193,.363,soffit,concrete);
  });
  const [l,b,r,t]=skateWell;
  // Concealed supply channels return to the two sides of the opening.
  // No beam, light strip or false reflection plane crosses the court.
  for(const y of [b+.637,t-.384]){
    for(const [x,X]of [[1202.92,l-.036],[r+.044,1220.91]]){
      B(x,y-.137,soffit-.073,X,y+.138,soffit+.011,grey);
      const n=Math.ceil((X-x)/3.277);
      for(let i=0;i<n;i++){
        const u=x+(X-x)*(i+.5)/n;
        B(u-.685,y-.076,soffit-.11,u+.681,y+.078,soffit-.065,led);
      }
    }
  }
  for(const [m,n]of [[l-.15,l-.028],[r+.037,r+.159]]){
    B(m,b-.035,soffit-.125,n,t+.173,concourse+.069,roll);
    emitter(v((m+n)*.5,(b+t)*.5,soffit-.192),5.141,1.932,0xffe9bf);
  }
  // The shallow overhang in the 2025 orthophoto is partly in shadow.
  // Place it against the north wall, clear of measured open sky.
  B(l-.122,t-.014,soffit-.189,r+.112,t+.292,soffit+.057,concrete);
  B(l-.145,t-.057,soffit-.121,r+.116,t+.327,soffit-.063,nickel);
}
function metal(){return nickel}
const whiteMetal=new M(0xd9d9ce,.451),haze=new M(0xc5c4b4,.381),
  iron=new M(0x3d4548,.446),strand=new M(0x8b8f80,.439),
  flashing=new M(0xa5acaa,.478),ceiling=new M(0xc3b7a1,.0213),
  sedge=[0x8f935e,0x97a461,0x777f54,0x798249,0x858c5b,0xa39674].map(c=>new M(c,.386));
function terraceBed(){
  const z=concourse;
  // The dark green return ends at the service parapet. It is separated
  // from the paved eastern overlook by a continuous drain.
  slab(sedum,z+.002,z+.061,new M(0x848151,.0233),grey);
  strip(sedum,.048,-.029,z-.016,z+.102,aluminium,nickel,ink,true);
  const gardens=[[1203.612,-1376.836,1204.841,-1366.219],
    [1203.688,-1381.723,1216.484,-1377.771],[1204.975,-1370.965,1205.343,-1366.348]];
  let count=0;
  for(const [l,b,r,t] of gardens){
    for(let y=b+.084;y<t;y+=.381)for(let x=l+.096;x<r;x+=.362){
      const n=count++,u=x+.072*Math.sin(n*17.673),w=y+.081*Math.cos(n*8.378);
      const h=z+.097+.044*(1+Math.sin(n*2.76));
      const m=sedge[Math.abs(Math.floor(Math.sin(n*2.073)*19))%6];
      const centre=v(u,w,h);
      for(let j=0;j<4;j++){
        const a=n*2.401+j*1.571;
        const rad=.183+.031*Math.sin(a+n*2.112);
        const bx=u+rad*Math.cos(a),by=w+rad*Math.sin(a);
        const cx=u+.166*Math.cos(a+1.571),cy=w+.166*Math.sin(a+1.571);
        tri(centre,v(bx,by,z+.062),v(cx,cy,z+.061),m);
        if(j%2===0){
          const p=v(bx,by,z+.079),q=v(cx,cy,z+.079),tip=v(u+Math.cos(a)*.193,w+Math.sin(a)*.192,h+.046);
          tri(p,q,tip,sedge[(n+j)%6]);tri(tip,q,p,sedge[(n+j)%6]);
        }
      }
    }
  }
  for(const [x,y]of [[1204.241,-1379.839],[1209.497,-1378.268],[1204.247,-1369.772]]){
    B(x-.156,y-.173,z+.077,x+.165,y+.157,z+.143,aluminium);
    pole(x,y,z+.121,z+.158,.109,iron,12);
    for(let i=-2;i<=2;i++)B(x-.095,y+.03*i,z+.147,x+.091,y+.03*i+.009,z+.183,flashing);
  }
}
function penthouseModel(){
  // Relative ground + 8.115 at the equipment deck. The raised centre
  // and the outer white lip are separately visible at +8.48.
  const z=concourse,[l,b,r,t]=penthouse,roof=plaza+8.115,curb=plaza+8.482;
  const low=roof-.964,header=low+.106;
  cladding([l,b],[r,b],z,header);
  cladding([l,t],[l,b],z,header);
  cladding([r,t],[l,t],z,header);
  cladding([r,b],[r,t-2.19],z,header);
  B(r-2.29,t-2.19,z,r-.241,t,header,backing);
  curtain([r,t-2.19],[r,t],z+.093,header,vision);
  for(const y of [t-2.19,t-1.095,t])B(r-.061,y-.041,z,r+.082,y+.041,header,aluminium);
  B(r-.056,t-2.19,z+2.143,r+.118,t,z+2.211,white);
  for(const y of [t-1.194,t-1.014]){
    tube(v(r+.109,y,z+.71),v(r+.109,y,z+1.378),.019,nickel,7);
    for(const h of [.757,1.32])tube(v(r+.109,y,z+h),v(r-.02,y,z+h),.019,nickel,6);
  }
  B(r-.511,t-2.151,header-.143,r-.122,t-.019,header,led);
  B(r-.195,b+.117,z+.189,r+.033,b+1.736,z+1.486,ink);
  for(let k=0;k<14;k++)B(r+.012,b+.149,z+.291+.08*k,r+.043,b+1.662,z+.327+.08*k,iron);
  const L=1205.051,R=1217.241,T=-1371.454,D=-1377.332;
  const cap=ring([L,D,R,T]);
  slab(cap,low,roof,ceiling,iron,concrete);
  strip(cap,.119,-.012,roof-.179,curb+.015,whiteMetal,haze,concrete,true);
  strip(cap,.147,-.043,curb-.041,curb+.041,aluminium,whiteMetal,nickel,true);
  strip(cap,.132,-.047,low-.124,low+.047,aluminium,whiteMetal,nickel,true);
  for(let k=0;k<4;k++){
    const a=cap[k],u=cap[(k+1)%4],f=bay(a,u);
    const n=k%2?4:8;
    for(let j=0;j<n;j++){
      const l=j*f.n/n,r=(j+1)*f.n/n;
      f.box(l-.027,-.061,low-.07,l+.038,.074,curb+.028,whiteMetal);
      f.front(l+.029,r-.03,-.023,low+.047,curb-.116,ink);
      for(let s=0;s<12;s++)f.box(l+.032,-.032,low+.096+s*.083,r-.028,.063,low+.121+s*.083,panel);
    }
  }
  // U-shaped higher white surface. Preserve the two rectangular
  // service trays instead of spreading HVAC fans across their recesses.
  const raised=[[L+.082,D+.069],[R-.084,D+.073],[R-.089,D+.876],
    [1212.357,D+.874],[1212.356,-1373.788],[1208.88,-1373.791],
    [1208.89,D+.872],[L+.828,D+.876],[L+.828,-1372.244],[R-.113,-1372.229],
    [R-.111,T-.122],[L+.083,T-.098]];
  slab(raised,roof-.044,curb-.009,whiteMetal,flashing,nickel);
  strip(raised,.027,-.034,curb-.063,curb+.034,aluminium,flashing,nickel,true);
  for(const [x,y,w,d]of [[1206.985,-1375.308,.591,.731],[1212.687,-1374.74,.793,.917],
    [1214.151,-1373.959,1.011,.442],[1215.943,-1374.437,.445,1.123]]){
    B(x-.057,y-.06,roof-.012,x+w+.052,y+d+.048,roof+.083,iron);
    B(x,y,roof+.037,x+w,y+d,roof+.163,flashing);
    for(let i=0;i<6;i++)B(x+.069,y+.038+i*d*.14,roof+.141,x+w-.097,y+.066+i*d*.14,roof+.196,strand);
  }
  for(const [x,y,h,r] of [[1207.885,-1375.114,.844,.107],[1206.588,-1373.648,.297,.141],
    [1215.778,-1375.644,.296,.084],[1216.667,-1372.928,1.428,.086],[1214.349,-1375.212,.244,.122]]){
    pole(x,y,roof,roof+h,r,flashing,11);
    pole(x,y,roof+h-.023,roof+h+.031,r*1.27,iron,12);
    pole(x,y,roof+h+.015,roof+h+.129,r*.777,nickel,10);
  }
  for(const y of [-1374.668,-1375.299]){
    const track=[[1213.138,y],[1215.213,y],[1215.734,y-.544],[1216.813,y-.551]];
    strip(track,.05,-.044,roof+.063,roof+.139,aluminium);
    for(const [x,q]of track)B(x-.053,q-.068,roof,x+.054,q+.066,roof+.077,iron);
  }
}
export function skatePavilion(){
  group('Nathan Phillips Square • Skates, Snacks and open court');
  kiosks();
  group('Nathan Phillips Square • skate pavilion planted roof return and lift');
  penthouseModel();terraceBed();
}
