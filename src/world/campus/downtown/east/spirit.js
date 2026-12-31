import {
  M, v, B, group, slab, plate, ccw, sides, strip, beam, tube, rod, pole, ring, bay, span,
  quad, tri, between, disk, TAU, aluminium, nickel, steel, concrete, sand, bitumen, grout,
  porcelain, warm, white, brass, bronze, teak, elm, guard, vision, led,
} from './construction.js';
import { plaza } from './civic-plan.js';
import { spirit, planting, turtlePond, memorials, canoe } from './garden-plan.js';
import { shallowPool, plantBed, hull, pebbles, slate, granite, gravel, black, water, soil, dark } from './garden-kit.js';
import { teachingLodge } from './lodge.js';

const pale=new M(0xdbd5c7,.0214), shell=[0xc8c5b9,0xc6c2b5,0xd0c9be,0xc7c0b5].map(k=>new M(k,.0212)),
  weathered=new M(0xa8a397,.0216), stoneEdge=new M(0xada799,.0212), line=new M(0x72657c,.0214),
  buff=new M(0xc1a77f,.0212), metal=new M(0xb1bbbb,.53), gold=new M(0xaf783a,.49),
  darkMetal=new M(0x533e2b,.43), blue=new M(0x364f89,.31), teal=new M(0x28818c,.34),
  rose=new M(0xaf4360,.35), yellow=new M(0xd0a637,.31), grass=new M(0x558044,.33);
const pad=plaza+.068;
function wampum() {
  slab(spirit,plaza+.002,pad,pebbles,gravel,null);
  // Twin purple ribbons in precast pavers. The path follows the landward
  // side of the pool in a straight line west of the north-pointing turtle.
  const path=[[1169.69,-1338.119],[1169.75,-1353.35],[1169.782,-1384.88]];
  strip(path,1.284,-1.284,pad,pad+.044,pale,grout,null);
  for(const s of [-1,1])strip(path,s*.431+.118,s*.431-.118,pad+.043,pad+.053,line);
  for(const [i,p] of planting.entries())plantBed(p,pad+.104,7017+i*218,2.119,i%3===1,true);
  const outline=[[1178.11,-1389.39],[1183.33,-1390.43],[1186.73,-1376.43],[1180.52,-1374.91]];
  slab(outline,pad+.01,pad+.101,pale,concrete,null);
  const [a,b]=canoe;
  span(a,b,n=>{
    for(const s of [-1,1]){
      const l=s*1.594;
      for(let j=0;j<19;j++) {
        const u=n*j/19,t=n*(j+1)/19;
        const y=x=>l+Math.sin(TAU*x/n)*.247;
        quad(v(u,y(u)-.059,pad+.112),v(t,y(t)-.059,pad+.112),v(t,y(t)+.059,pad+.112),v(u,y(u)+.059,pad+.112),line);
      }
    }
  });
}
function turtle() {
  group('Spirit Garden • limestone turtle and reflecting pool');
  shallowPool(turtlePond,pad+.121);
  const p=turtlePond;
  const a=p[0],b=p[1],{n,box,front}=bay(a,b);
  box(-.035,-.122,pad,n+.032,.129,pad+.774,black);
  box(-.052,-.144,pad+.768,n+.049,.157,pad+.815,slate);
  // Individual metal nameplates. Source wording and ordering still need
  // a face-on reading, so no invented transcription is engraved here.
  for(let j=0;j<18;j++) {
    const col=j%3,row=Math.floor(j/3);
    const x=.118+col*(n-.127)/3,z=pad+.259+row*.083;
    front(x,x+1.848,-.129,z,z+.047,nickel);
    front(x+.041,x+1.696,-.133,z+.006,z+.014,aluminium);
  }
  // Magnetic north is about 10° west of true north. The Campus +Y
  // axis is 16.16° west of true north, so the head points slightly
  // east of +Y in this projection. The precise installed yaw is pending.
  span([1175.838,-1351.31],[1176.8325,-1351.4152],()=>{
    const z=pad+.447;
    pole(0,0,pad+.059,z,1.273,black,40);
    for(let j=0;j<26;j++){
      const a=TAU*j/26;
      pole(1.274*Math.cos(a),1.274*Math.sin(a),pad+.118,z,.01,slate,5);
    }
    pole(0,0,z-.033,z+.054,1.241,slate,40);
    hull([[0,0,z,.83,1.12],[0,-.031,z+.21,.969,1.329],[.033,.015,z+.391,.966,1.299],[.049,-.034,z+.565,.904,1.134]],shell,17,.047);
    hull([[0,-.133,z+.474,.901,1.156],[-.026,-.169,z+.653,1.017,1.31],[-.024,-.206,z+.832,.998,1.21],
      [-.033,-.303,z+1.027,.842,1.002],[-.041,-.317,z+1.202,.619,.811],[0,-.326,z+1.278,.402,.571],
      [.012,-.366,z+1.319,.129,.252]],shell,18,.041);
    for(let i=0;i<13;i++) {
      const a=TAU*i/13;
      const edge=v(Math.cos(a)*.968,Math.sin(a)*1.171-.209,z+.898);
      const mid=v(Math.cos(a)*.733,Math.sin(a)*.944-.276,z+1.113);
      const end=v(Math.cos(a)*.436,Math.sin(a)*.64-.297,z+1.274);
      tube(edge,mid,.013,stoneEdge,5);tube(mid,end,.012,stoneEdge,5);
      const t=TAU*(i+1)/13;
      tube(end,v(Math.cos(t)*.436,Math.sin(t)*.64-.297,z+1.274),.011,weathered,5);
    }
    for(const side of [-1,1]){
      for(const s of [-1,1]){
        const y=s*.729;
        hull([[side*.94,y,z+.181,.243,.295],[side*1.012,y,z+.355,.342,.451],
          [side*.863,y+.037,z+.59,.261,.322],[side*.768,y-.013,z+.734,.167,.217]],shell,9,.068);
      }
    }
    hull([[0,.736,z+.334,.524,.422],[0,.815,z+.551,.478,.471],
      [.035,.924,z+.811,.387,.438],[.041,1.028,z+.983,.356,.348],
      [.053,1.192,z+1.244,.308,.329],[.061,1.316,z+1.326,.311,.353],
      [.058,1.429,z+1.446,.336,.428],[.031,1.461,z+1.537,.311,.427],
      [.021,1.399,z+1.631,.265,.362],[.017,1.341,z+1.681,.209,.272],
      [.018,1.327,z+1.716,.093,.123]],shell,23,.013);
    for(let i=0;i<19;i++){
      const a=TAU*i/19,b=TAU*(i+1)/19;
      const joint=t=>v(.031+Math.cos(t)*.318,1.437+Math.sin(t)*.432,z+1.477-.022*Math.sin(t));
      tube(joint(a),joint(b),.009,weathered,5);
    }
    for(const side of [-1,1]){
      for(let i=0;i<6;i++){
        const a=(i-2.5)*.207;
        const p=v(side*.68,Math.sin(a)*.85+.233,z+1.126-.207*a*a);
        const t=v(side*1.008,Math.sin(a)*1.194+.176,z+.817-.235*a*a);
        tube(p,t,.009,weathered,5);
      }
    }
    for(const s of [-1,1]){
      rod(v(.034+s*.291,1.557,z+1.547),v(.03+s*.334,1.563,z+1.563),.042,weathered,8);
    }
  });
}
function spiritCanoe(){
  group('Spirit Garden • stainless-steel Spirit Canoe');
  span(...canoe,n=>{
    const z=pad+.123;
    const profile=(t,j,side,offset=0)=>{
      const a=t/n*2-1,s=Math.max(0,1-a*a),flare=Math.pow(Math.abs(a),10.1),tip=Math.max(0,1-s*3.31);
      return v(t+a*tip*(.279*Math.sin(Math.PI*(.098+.833*j))-.212*(1-j)),side*((.018+.868*Math.pow(s,.751))*(.786+.213*j)+offset),z+.199*flare+j*(.642+.684*flare));
    };
    for(const side of [-1,1]){
      for(let i=0;i<52;i++){
        const l=i*n/52,r=(i+1)*n/52;
        const P=(x,h,d=0)=>profile(x,h,side,d);
        if(side<0&&i>22&&i<29)continue;
        for(let j=0;j<3;j++){
          const y=j/3,t=(j+1)/3;
          const p=P(l,y),q=P(r,y),c=P(r,t),d=P(l,t);
          if(side<0)quad(p,q,c,d,metal);else quad(q,p,d,c,metal);
          if(side<0)quad(d,c,q,p,aluminium);else quad(c,d,p,q,aluminium);
        }
        tube(P(l,1),P(r,1),.019,nickel,6);
        const h=x=>.595+.113*Math.sin(11*x/n+.68);
        const ribbon=(t,dy)=>P(t,.377+.094*Math.sin(18*t/n)+.062*Math.sin(11*t/n+.68)+dy,.026);
        for(const [b,d,m] of [[.117,.167,teal],[.177,.202,blue],[-.025,.008,grass]]){
          const R=[ribbon(l,b),ribbon(r,b),ribbon(r,d),ribbon(l,d)];
          if(side>0)R.reverse();
          quad(...R,m);
        }
        if(i%3===0)for(const t of [l,l+.082]){
          const start=P(t,.188,.023),end=P(t+.118,.311,.023),leaf=P(t-.032,.274,.024);
          if(side>0)tri(start,leaf,end,grass);else tri(start,end,leaf,grass);
        }
        const h0=h(l),h1=h(r);
        const paint=i%11<6?blue:teal;
        const s0=P(l,h0,.013),s1=P(r,h1,.013),s2=P(r,h1+.079,.013),s3=P(l,h0+.079,.013);
        if(side<0)quad(s0,s1,s2,s3,paint);else quad(s1,s0,s3,s2,paint);
        if(i%7===1||i===49||i===46||i===4){
          const x=(l+r)/2;
          for(let k=0;k<8;k++){
            const a=TAU*k/8,b=TAU*(k+1)/8;
            const radial=(u,d)=>P(x+Math.cos(u)*d,.304+Math.sin(u)*d/.61,.018);
            const A=radial(a,.117),B=radial(b,.117),C=P(x,.304,.019),
              T=radial((a+b)/2,.179);
            if(side>0){tri(C,B,A,yellow);tri(B,T,A,k%2?yellow:rose)}
            else{tri(C,A,B,yellow);tri(A,T,B,k%2?yellow:rose)}
            tube(radial(a,.075),radial(b,.077),.009,teal,4);
          }
        }
      }
      for(const u of [.061,n-.061]){
        const q=profile(u,1,side);
        tube(q,q.add(v((u<n/2?.126:-.126),0,.012)),.032,nickel,7);
      }
    }
    for(let i=0;i<52;i++) {
      const l=n*i/52,r=n*(i+1)/52;
      quad(profile(l,0,-1),profile(r,0,-1),profile(r,0,1),profile(l,0,1),metal);
    }
    for(const u of [1.698,2.511,3.362,7.581,8.449,9.267]){
      const y=profile(u,.637,1).y;
      B(u-.116,-y,z+.348,u+.116,y,z+.416,aluminium);
    }
  });
}
function inuksuk(){
  const x=1186.91,y=-1358.117,z=pad+.42;
  B(x-.557,y-.566,pad,x+.541,y+.553,z,slate);
  const block=(u,t,h,r,w,H,angle,m)=>{
    hull([[x+u,y+t,z+h,r*.89,w*.799,angle],[x+u+.012,y+t,z+h+H*.231,r,w,angle],
      [x+u-.011,y+t+.017,z+h+H*.82,r*.931,w*.95,angle-.031],
      [x+u+.01,y+t,z+h+H,r*.749,w*.75,angle+.065]],m,7,.046);
  };
  block(.012,0,0,.53,.402,.171,-.22,granite);
  for(const q of [-1,1]){
    block(q*.246,q*.055,.164,.206,.168,.241,-.13,slate);
    block(q*.224,q*.044,.391,.188,.176,.209,.457,weathered);
  }
  block(-.042,0,.582,.52,.183,.149,-.381,slate);
  block(.033,.011,.714,.284,.172,.25,-.167,granite);
  block(.002,.009,.946,.637,.203,.153,.292,slate);
  block(.028,-.003,1.082,.211,.217,.139,.683,weathered);
  block(.031,-.019,1.204,.213,.188,.307,.143,granite);
}
function circleStage(){
  const centre=[1165.24,-1373.52],z=pad+.083;
  const arc=(r,a,b)=>Array.from({length:29},(_,i)=>{
    const t=TAU*(a+(b-a)*i/28);
    return [centre[0]+Math.cos(t)*r,centre[1]+Math.sin(t)*r];
  });
  const outline=arc(3.689,.313,.841);
  slab(outline,pad,z,pale,concrete,null);
  for(let i=0;i<3;i++){
    const bottom=z+i*.177,p=arc(3.786+.427*i,.317,.849);
    strip(p,.238,-.215,pad,bottom+.182,pebbles,granite,slate);
    if(i===2){
      for(let j=0;j<4;j++)strip(p,.092*j-.073,.092*j-.155,bottom+.183,bottom+.258,j%2?elm:teak);
    }
  }
  const bed=[[1163.7,-1368.49],[1165.43,-1362.99],[1164.01,-1359.93],[1162.14,-1360.54],[1161.93,-1368.0]];
  plantBed(bed,pad+.352,138787,1.91,true);
  for(let i=0;i<11;i++){
    const a=TAU*(.048+.435*i/10),x=1163.15+1.31*Math.cos(a),y=-1361.75+1.434*Math.sin(a),h=pad+1.049+.641*Math.sin(a);
    pole(x,y,pad+.083,h,.119,i%2?gold:darkMetal,9);
    pole(x,y,h,h+.043,.12,brass,9);
  }
}
export function spiritGarden(){
  group('Spirit Garden • Two Row Wampum walkway and planting');
  wampum();
  teachingLodge();
  turtle();
  spiritCanoe();
  group('Spirit Garden • Inuksuk, amphitheatre and Three Sisters bed');
  inuksuk();circleStage();
}
