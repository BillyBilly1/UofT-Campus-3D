// Indoor spine. Bay intervals are matched to the measured north and
// south cores. Shopfronts and transoms are on separate reveal planes.
// An entry in this table is not a claim that an historic OSM lease is
// still occupied: boarded leases and unidentified displays remain plain.
import {
  v,B,M,group,tri,quad,slab,plate,strip,bay,span,disk,steel,aluminium,led,
  gasket,nickel,white,concrete,brass,vision,sides,curtain,ccw,pole,tube,near,
  between,inset,stations,emitter,type,TAU,teak,elm,
} from './construction.js';
import {cross,westDoor,deckAt,finish,crossArm,queenArm,north,queenEnd} from './south-plan.js';
const ivory=new M(0xe5e2d8,.391),snow=new M(0xf1ede3,.389),shadow=new M(0x29292e,.337),
  oak=new M(0x977052,.0218),black=new M(0x19191b,.361),wall=new M(0xd5cec5,.0213),
  peat=new M(0x815940,.0218),zinc=new M(0x969699,.461),opal=new M(0xcfc5b7,.342),
  glass=new M(0x9aaeb2,-8.453),steelGlass=new M(0x738c92,-7.634),clear=new M(0xb9c5c8,-8.5),
  amber=new M(0xc4985e,.447),gold=new M(0xdcc089,.483),pearl=new M(0xffe5c4,1.271),
  pink=new M(0xe6cdd7,.331),ink=new M(0x40273a,.318),blue=new M(0x1e2757,.354),
  pool=new M(0x0f5144,.328),frost=new M(0xd8c5a6,.39),red=new M(0x924040,.368),
  cherry=new M(0x9d2c3c,.39),napa=new M(0x695547,.321),silver=new M(0xc5c7c4,.44),
  grey=new M(0x696966,.391),cream=new M(0xbcae97,.334),offWhite=new M(0xede3d3,.369),
  brassDark=new M(0x7e5b33,.484),coral=new M(0xb57871,.364),navy=new M(0x25374a,.356),
  lilac=new M(0x756474,.389),ttl=new M(0x585853,.377),edge=new M(0x3b403f,.391);
const west=1509.553,east=1532.068;
function sheet(f,l,u,d,a,b,h,H,m){
  quad(f.p(l,d,a),f.p(u,d,b),f.p(u,d,H),f.p(l,d,h),m);
}
function lease(side,i,y,t,style){
  const x=side?east:west;
  const A=[x,side?t:y],C=[x,side?y:t],f=bay(A,C),w=f.n;
  const z=l=>deckAt(i,A[1]+(side?-l:l)),h=l=>i===2?z(l)+5.116:deckAt(i+1,A[1]+(side?-l:l))-.362;
  const low=Math.min(z(0),z(w)),high=Math.max(h(0),h(w));
  const dark=style==='vitrines'||style==='indigo'||style==='tech';
  const hoarding=style==='pink'||style==='reno';
  const c=style==='pink'?pink:style==='reno'?shadow:dark?black:style==='panel'?oak:ivory;
  const a=style==='indigo'?navy:style==='tech'?silver:style==='vitrines'?blue:style==='panel'?peat:opal;
  const count=Math.max(2,Math.round(w/(dark?1.67:1.537)));
  // Lower and upper sills follow the same changing grade as the walk.
  const reach=1.562;
  for(let j=0;j<count;j++){
    const l=w*j/count,b=w*(j+1)/count,k=(l+b)*.5,d=b-l;
    const L=z(l),R=z(b),T=h(l),Q=h(b),u=T-.759,r=Q-.759,g=z(k);
    sheet(f,l,b,1.496,L-.23,R-.23,T+.022,Q+.022,a);
    sheet(f,l,b,-.046,L-.258,R-.258,L+.097,R+.097,grey);
    sheet(f,l,b,-.043,u,r,T+.083,Q+.083,c);
    sheet(f,l,b,-.077,u+.034,r+.034,u+.06,r+.06,dark?silver:steel);
    if(hoarding){
      sheet(f,l,b,-.012,L+.083,R+.083,u+.029,r+.029,c);
      f.box(l-.008,-.019,L+.081,l+.008,.021,T-.107,style==='pink'?offWhite:steel);
      continue;
    }
    sheet(f,l,b,.013,L+.085,R+.085,u+.039,r+.039,style==='tech'?clear:glass);
    f.box(l-.023,-.039,L+.02,l+.027,.082,u+.061,dark?edge:zinc);
    f.box(l+.073,.297,h(k)-.945,b-.081,.447,h(k)-.864,dark?pearl:led);
    const q=f.p(k,.317,h(k)-.946);
    if(j%3===1)emitter(q,3.173,2.317,0xffe1ba,3);
    quad(f.p(l,0,L),f.p(b,0,R),f.p(b,reach,R),f.p(l,reach,L),wall);
    if(style==='indigo'){
      for(let s=0;s<6;s++){
        const H=g+.382+s*.434;
        f.box(l+.046,.562,H,b-.021,1.464,H+.047,oak);
        let U=l+.082;
        for(let n=0;n<12&&U<b-.186;n++){
          const R=Math.min(b-.054,U+.083+.049*((j+s*2+n*5)%4));
          f.box(U,.615,H+.047,R,1.096,H+.288+.03*((j+s+n)%5),
            [ink,silver,coral,cream,navy,gold,red,opal][(j*11+s*13+n*19)%8]);
          U=R+.012;
        }
      }
    }
    if(style==='vitrines'){
      f.box(l+.089,.48,g+.133,b-.125,1.241,g+.768,j%2?coal:peat);
      f.box(l+.063,.419,g+.731,b-.091,1.266,g+.816,amber);
      f.box(l+.128,.544,g+.82,b-.16,1.16,g+.938,snow);
      const v=f.p(k,.88,g+.906);
      pole(v.x,v.y,g+.918,g+1.302,j%3===1?.166:.238,ivory,13);
      pole(v.x,v.y,g+1.3,g+1.336,j%3===1?.173:.247,brassDark,13);
      if(j%3===2){
        f.box(l+.189,.705,g+1.338,b-.253,1.022,g+1.798,leather);
        const u=f.p(k,.887,g+1.796);
        for(let r=0;r<8;r++){
          const U=i=>f.p(k+.193*Math.cos(i*Math.PI/8),.887,g+1.764+.213*Math.sin(i*Math.PI/8));
          tube(U(r),U(r+1),.012,brassDark,5);
        }
      }
      f.box(l+.223,1.197,g+1.888,b-.209,1.441,g+3.326,j%2?pink:cream);
    }
    if(style==='tech'){
      if(j%2===0&&j+1<count){
        f.box(l+.27,.394,g+.805,b+d-.267,1.33,g+.868,oak);
        for(const r of [l+.284,b+d-.394])f.box(r,.456,g-.014,r+.078,1.26,g+.819,oak);
        for(let k=0;k<3;k++){
          const a=l+.497+k*.687;
          f.box(a,.58,g+.871,a+.329,.872,g+.902,silver);
          f.box(a,.831,g+.903,a+.329,.874,g+1.13,j%4?black:pool);
        }
      }
    }
    if(style==='panel'){
      const n=Math.max(4,Math.floor(d/.117));
      for(let j=0;j<n;j++){
        const p=l+d*j/n;
        f.box(p,1.044,g+.118,p+.068,1.405,g+3.17,j%4?elm:oak);
      }
      f.box(l+.098,.438,g+.115,b-.133,.998,g+.723,opal);
      if(j%3===1){
        f.box(l+.277,.517,g+.726,b-.335,.843,g+1.27,amber);
        f.box(l+.291,.535,g+1.268,b-.346,.852,g+1.395,cream);
      }
    }
    if(style==='food'){
      const C=j%3?wood:brassDark;
      f.box(l,.652,g-.032,b,1.417,g+1.011,C);
      f.box(l,.609,g+1,b,1.457,g+1.112,snow);
      f.box(l+.074,1.203,g+2.031,b-.139,1.381,g+2.875,black);
      for(let k=0;k<3;k++){
        const x=f.p(l+.267+k*.337,.863,g+1.112);
        pole(x.x,x.y,g+1.113,g+1.238+k*.037,k===1?.117:.132,j%2?cherry:opal,10);
        pole(x.x,x.y,g+1.232+k*.037,g+1.264+k*.037,k===1?.124:.139,white,11);
      }
      for(let q=0;q<5;q++){
        const a=l+.177+d*.368*(q%2);
        f.box(a,1.136,g+2.147+q*.112,a+.421,1.204,g+2.177+q*.112,q===1?gold:ivory);
      }
    }
    if(style==='fittings'){
      const tint=[pearl,wall,opal,grey,frost,steel,amber,teak];
      for(const h of [.271,.675,1.353,2.131,2.693]){
        const b1=h<1?.161:h<2?.242:.112;
        f.box(l+.017,.659,g+h,b-.019,1.431,g+h+.071,j%3?opal:wood);
        for(let t=0;t<4;t++){
          const p=l+.143+d*.201*t;
          f.box(p,.734,g+h+.071,p+.24,1.143,g+h+b1+.083,tint[(j*5+t+Math.round(h*10))%8]);
        }
      }
    }
    if(style==='open'){
      f.box(l+.041,.781,g+.128,b-.086,1.262,g+.247,wall);
      if(j%2===1){
        f.box(l+.197,.892,g+.242,b-.169,1.203,g+2.097,amber);
        f.box(l+.23,.845,g+.287,b-.194,.933,g+2.018,j%3?coral:ink);
      }
    }
    if(style==='shutter'){
      for(let k=0;k<23;k++){
        const H=g+.109+k*(h(w*.5)-z(w*.5)-.887)/23;
        f.box(l,.202,H,b,.49,H+.094,j%4?nickel:steel);
      }
    }
  }
  for(const j of [0,w]){
    const fz=z(j),t=h(j);
    f.box(j-.057,-.072,fz-.084,j+.061,1.529,t+.017,c);
    f.box(j-.075,-.085,fz+.013,j+.073,.211,t-.178,steel);
  }
  return {w,f,z,h,name(text,dim,L,m,index=0){
    const x=w*.5;
    span(A,C,u=>type(text,u*.5,-.136,h(x)-.352,Math.min(L,u-.281),dim,m,index,.048));
  }};
}
const wood=oak,coal=shadow,leather=napa;
function leftArcade(i){
  if(i===2){
    lease(false,i,-1241.743,north,'panel');
    lease(false,i,-1249.301,-1241.743,'open');
    lease(false,i,-1258.625,-1249.301,'vitrines');
    lease(false,i,-1270.335,-1258.625,'tech');
    const p=lease(false,i,-1297.38,-1270.335,'indigo');
    p.name('Indigo',.473,3.771,pearl,3);
    const s=lease(false,i,-1326.266,-1306.734,'open');
    s.name('lululemon',.396,4.177,shadow,0);
    lease(false,i,-1342.959,-1326.266,'vitrines');
    lease(false,i,-1355.126,-1342.959,'panel');
    lease(false,i,-1368.271,-1359.229,'fittings');
    lease(false,i,-1385.23,-1368.271,'tech');
    lease(false,i,-1392.981,-1385.23,'open');
    lease(false,i,-1409.671,-1392.981,'vitrines');
    lease(false,i,-1418.412,-1409.671,'panel');
  }else if(i===1){
    lease(false,i,-1253.353,north,'vitrines');
    lease(false,i,-1265.369,-1253.353,'panel');
    lease(false,i,-1278.18,-1265.369,'shutter');
    lease(false,i,-1297.38,-1278.18,'open');
    lease(false,i,-1399.171,-1381.986,'tech');
    lease(false,i,-1409.672,-1399.171,'fittings');
    lease(false,i,queenEnd,-1413.072,'vitrines');
  }else{
    lease(false,i,-1262.313,north,'fittings');
    lease(false,i,-1270.427,-1262.313,'panel');
    lease(false,i,-1287.429,-1270.427,'open');
    lease(false,i,-1297.481,-1287.429,'shutter');
    lease(false,i,-1319.381,-1300.941,'food');
    lease(false,i,-1334.41,-1319.381,'tech');
    lease(false,i,-1350.311,-1334.41,'fittings');
    lease(false,i,-1366.027,-1350.311,'panel');
    lease(false,i,-1384.31,-1366.027,'food').name('FRESHII',.41,3.103,pearl);
    lease(false,i,-1398.191,-1384.31,'shutter');
    lease(false,i,queenEnd,-1398.191,'food').name('QUEEN’S CROSS',.422,5.271,pool,2);
  }
}
function rightArcade(i){
  if(i===2){
    lease(true,i,-1250.926,north,'open');
    lease(true,i,-1258.635,-1250.926,'vitrines');
    lease(true,i,-1267.34,-1258.635,'panel');
    lease(true,i,-1279.206,-1267.34,'tech');
    lease(true,i,-1297.38,-1279.206,'fittings');
    lease(true,i,-1315.299,-1306.624,'vitrines').name('SEPHORA',.431,4.916,pearl,0);
    lease(true,i,-1324.422,-1315.299,'open');
    lease(true,i,-1343.713,-1324.422,'panel');
    lease(true,i,-1359.295,-1343.713,'vitrines');
    lease(true,i,-1369.553,-1359.295,'open');
    lease(true,i,-1384.733,-1369.553,'tech');
    lease(true,i,-1404.456,-1384.733,'fittings');
    lease(true,i,queenEnd,-1404.456,'panel');
  }else if(i===1){
    lease(true,i,-1253.683,north,'tech');
    lease(true,i,-1270.387,-1253.683,'panel');
    lease(true,i,-1282.998,-1270.387,'vitrines');
    lease(true,i,-1297.38,-1282.998,'reno');
    lease(true,i,-1394.013,-1379.937,'open');
    lease(true,i,-1410.483,-1394.013,'vitrines');
    lease(true,i,queenEnd,-1410.483,'tech');
  }else{
    lease(true,i,-1252.303,north,'open');
    lease(true,i,-1265.549,-1252.303,'tech');
    lease(true,i,-1278.847,-1265.549,'vitrines');
    lease(true,i,-1294.484,-1278.847,'fittings');
    lease(true,i,-1300.994,-1294.484,'shutter');
    lease(true,i,-1328.462,-1300.994,'open');
    lease(true,i,-1344.337,-1328.462,'food');
    lease(true,i,-1353.031,-1344.337,'panel').name('KERNELS',.374,3.011,ivory,2);
    lease(true,i,-1367.684,-1353.031,'food');
    lease(true,i,-1385.642,-1367.684,'tech');
    lease(true,i,-1403.861,-1385.642,'shutter');
    lease(true,i,queenEnd,-1403.861,'vitrines');
  }
}
function skylightWall(side){
  const A=[side?east:west,side?north:queenEnd],C=[side?east:west,side?queenEnd:north];
  const f=bay(A,C),h=x=>deckAt(2,f.p(x,0,0).y)+5.08;
  const n=39;
  for(let i=0;i<n;i++){
    const l=f.n*i/n,b=f.n*(i+1)/n,L=h(l),R=h(b),y=f.p((l+b)*.5,0,0).y;
    if(y>-1306.63&&y<-1297.38)continue;
    sheet(f,l,b,.24,L,R,22.91,22.91,wall);
    sheet(f,l,b,.158,L-.073,R-.073,L+.316,R+.316,grey);
    for(let k=0;k<3;k++){
      const x=l+(b-l)*k/3,u=x+(b-l)/3;
      sheet(f,x,u,-.016,h(x)+.288,h(u)+.288,13.822,13.822,steelGlass);
      f.box(x-.032,-.054,h(x)+.274,x+.034,.213,13.945,zinc);
      f.box(x,-.073,13.432,u,.141,13.525,white);
      if(k===1&&i%2===0)f.box(x+.212,.017,12.961,u-.179,.124,13.063,pearl);
    }
    f.box(l-.133,-.187,L-.081,l+.141,.263,14.104,snow);
    f.box(l,-.149,13.857,b,.287,14.232,ivory);
    for(const z of [14.273,15.365,16.425,17.494,18.563,19.632,20.701]) {
      sheet(f,l,b,.054,z,z,z+1.027,z+1.027,ice);
      f.box(l,-.041,z-.058,b,.172,z+.023,zinc);
    }
    for(let k=0;k<4;k++){
      const x=l+(b-l)*k/4;
      f.box(x-.032,-.023,14.234,x+.032,.271,21.888,silver);
    }
    f.box(l,-.148,21.811,b,.318,22.116,snow);
    // The curved roof and flat window register are not concentric.
    const xx=side?1531.273:1513.39;
    const l1=f.p(l,-.103,13.826),r1=f.p(b,-.097,13.826);
    const lo=v(xx,l1.y,13.701),hi=v(xx,r1.y,13.701);
    quad(l1,r1,hi,lo,ivory);quad(lo,hi,r1,l1,wall);
    if(i%2===0)tube(l1,v(xx,l1.y,21.412),.096,snow,7);
  }
}
const ice=new M(0x798f98,-7.505);
function arm([l,b,r,t],z){
  for(const y of [b,t]) B(l,y-.073,z-.07,r+.918,y+.052,z+3.932,panel);
  B(l,b,z,l+.117,t,z+4.018,steel);
  B(l,b,z+3.79,r,t,z+4.106,snow);
  for(let j=0;j<3;j++){
    const x=l+.244+(r-l-.488)*j/2;
    B(x-.067,b+.202,z+3.648,x+.067,t-.187,z+3.893,led);
  }
  const f=bay([l,b],[l,t]);
  for(let j=0;j<2;j++){
    f.box(j*f.n/2+.082,-.244,z+.048,(j+1)*f.n/2-.069,-.032,z+2.648,silver);
    f.box(j*f.n/2+.188,-.26,z+.247,(j+1)*f.n/2-.179,-.22,z+2.309,glass);
    f.box(f.n/2+(j===0?-.184:.113),-.327,z+.926,f.n/2+(j===0?-.137:.161),-.261,z+1.47,nickel);
  }
}
const panel=new M(0xada598,.0215);
function columns(){
  // White toe rings, individual shaft joints and ribbed cap plates.
  for(const x of [west,east])for(let i=0;i<20;i++){
    const y=north-2.536-i*9.29;
    if(Math.abs(y+1302)<5.736||Math.abs(y+1357.2)<2.9||Math.abs(y+1411.3)<2.443)continue;
    for(let j=0;j<3;j++){
      if(j===1&&y< -1306&&y> -1381.986)continue;
      const z=deckAt(j,y),h=j===2?13.966:deckAt(j+1,y)-.384;
      pole(x,y,z,h,.217,snow,16);
      pole(x,y,z+.012,z+.133,.235,steel,15);
      pole(x,y,h-.216,h-.071,.246,opal,15);
      pole(x,y,h-.085,h+.124,.299,ivory,16);
    }
  }
}
export function southGallery(){
  group('CF • west leases and lower PATH openings');
  for(let i=0;i<3;i++)leftArcade(i);
  group('CF • east leases and corner shutters');
  for(let i=0;i<3;i++)rightArcade(i);
  group('CF • upper reveal walls and perimeter row');
  skylightWall(false);skylightWall(true);columns();
  arm(queenArm,finish[1]);arm(crossArm,finish[2]);
  B(1508.82,queenEnd-.101,-5.478,1532.82,queenEnd-.018,.057,panel);
}

