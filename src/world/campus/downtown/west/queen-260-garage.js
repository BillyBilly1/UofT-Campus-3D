// The publicly photographed part of the 11 Beverley garage. The ramp
// channel, the return wall, visible bays and lift landing fit below the
// loading dock. The unseen remainder of the parking floor is not assumed.
import {M,B,X,Y,Z,v,div,quad,tri,rod,rodZ,place,span,beam,text,panel,face,
  frame,slab,emitter,ivory,iron,ash,zinc,lead,snow,alloy,cream,onyx} from './craft.js';
import {southParked} from '../../buildings/assets.js';
import {paleLight,whiteMetal,glassLight} from './queen-joinery.js';
import {garage as g,parkadeZ,bays260,lifts260,columns260,pharmacyAxis,at260} from './queen-260-plan.js';
import {raised} from './queen-260-signs.js';
import {contour} from './queen-type.js';

const bin=new M(0x273d5c,.319),yellow=new M(0xf7bd29,.271), paid=new M(0x9d232e,.282),
  yellowGlow=new M(0xffd653,1.505),red=new M(0xc42932,.312),
  steel=new M(0x575860,.46),oil=new M(0x4a4642,.0214),
  kerb=new M(0x2a292a,.0214),warm=new M(0xbeb7aa,.0214),
  block=new M(0x908d86,.0214),masonry=new M(0xbebbb0,.0212),
  cylinder=new M(0x585c63,.431),paint=new M(0x1c6f63,.0214),
  moss=new M(0x266861,.417),pale=new M(0xd7d4c7,.0214),
  concrete=new M(0x737070,.0213),patch=new M(0x625e5c,.0214),
  aluminium=new M(0xd0ceca,.427),cloud=new M(0xbecad4,-7.64);
const {south,north,entry,lintel,base,turn,landing,end,branch}=g;
function disk(x,y,z,r,m,n=22,thick=.015) {
  rod(v(x,y,z),v(x,y-thick,z),r,m,n);
}
function parkMark(x,y,z,r,slant=false){
  disk(x,y,z,r,yellowGlow);disk(x,y-.014,z,r*.964,red,24,.008);
  disk(x,y-.021,z,r*.889,yellowGlow,24,.007);disk(x,y-.027,z,r*.86,red,24,.006);
  const rot=slant?-.092:.006;
  const p=(a,b)=>v(x+r*(a-rot*b),y-.036,z+r*(b+rot*a));
  contour(p,[[-.327,-.602],[-.327,.512],[.221,.512],[.584,.51,.58,.201],[.579,-.088,.194,-.083],[-.327,-.083]],r*.167,.011,yellowGlow);
  if(slant){
    contour(p,[[.515,-.377],[-.037,-.377]],r*.086,.01,yellowGlow);
    contour(p,[[.157,-.182],[-.041,-.377],[.157,-.585]],r*.086,.01,yellowGlow);
  }
}
export function parkBlade(x,y,h,w=.79) {
  const z=h-w*.5;
  for(const a of [z+.046,z+w-.065]){
    B(x-.049,y-w-.064,a-.043,x+.049,y+.201,a+.043,steel);
    B(x-.102,y-.014,a-.087,x+.102,y+.074,a+.087,lead);
  }
  B(x-.071,y-w-.164,z,x+.071,y-.164,z+w,zinc);
  for(let k of [-1,1])place(v(x+k*.071,y-w*.5-.164),Y.scale(k),()=>{
    B(-w*.497,-.032,z+.008,w*.497,.028,z+w-.008,aluminium);
    panel(-w*.461,w*.461,-.034,z+.03,z+w-.031,yellow);
    parkMark(0,-.034,h,w*.446,true);
  });
}
function arrow(x,y,z,r=1,turn=-1){
  const p=(u,h)=>turn===0?v(x+r*u,y,z+r*h):v(x-h*r*turn,y,z+u*r*turn);
  const q=p(0,-.149);
  quad(p(-.041,-.018),p(.041,-.018),p(.041,.115),p(-.041,.115),paid);
  tri(p(-.097,-.013),q,p(.097,-.013),paid);
}
function swivel(x,y,z,rot){
  place(v(x,y),v(Math.cos(rot),Math.sin(rot)),()=>{
    rod(v(0,.22,z),v(0,0,z),.035,lead,7);
    disk(0,0,z,.311,kerb,20,.065);disk(0,-.065,z,.288,steel,20,.018);
    rod(v(0,-.082,z),v(0,-.118,z),.266,new M(0x65727c,.85),18,.144);
    disk(.116,-.109,z+.122,.038,new M(0xe2edd8,.641),10,.024);
  });
}
function parkingHead(w){
  frame(0,w,-.149,lintel,4.347,.064,.251,aluminium);
  B(.041,-.134,lintel+.037,w-.041,.087,4.304,yellowGlow);
  parkMark(.485,-.136,3.892,.297);
  raised('PUBLIC PARKING',w*.531,-.141,4.049,w*.587,.242,paid,.013,red);
  B(1.277,-.163,3.628,w-.897,-.134,3.815,paid);
  for(let k=0;k<3;k++){
    const y=-.173-k*.005;
    disk(w-1.251,y,3.718,.071-.017*k,k%2?red:yellowGlow,14,.006);
  }
  for(const [x,name]of [[.984,'EXIT'],[w-.431,'ENTER']]){
    text(name,x,-.158,4.148,name==='EXIT'?.302:.484,.109,paid);
    arrow(x,-.158,3.847,1.453,0);
  }
  for(const [x,k]of [[-.154,-1],[w+.166,1]]){
    B(x-.114,-.048,1.062,x+.118,.024,2.169,yellow);
    parkMark(x,-.048,2.034,.095);
    for(let j=0;j<4;j++)text('PARK'[j],x,-.056,1.854-.172*j,.127,.119,paid);
    arrow(x,-.064,1.169,.782,k);
    swivel(x-k*.282,.459,2.748,-k*.851);
  }
  // Portable sign stands against the north jamb, outside the track.
  B(.023,.162,.223,.642,.621,.314,steel);
  B(.082,.331,.303,.527,.397,1.272,iron);
  panel(.089,.513,.323,.463,1.254,yellow);
  text('PUBLIC',.302,.309,.937,.372,.074,paid);
  text('PARKING',.3,.308,.839,.372,.077,paid);
  parkMark(.302,.323,1.127,.106);arrow(.293,.308,.636,1.014,1);
  // Internal rates are time dependent. Only the heading is fixed.
  place(v(.009,.81),Y,()=>{
    B(0,-.037,1.691,1.934,.036,2.611,yellow);
    text('PUBLIC PARKING',.967,-.052,2.492,1.706,.127,red);
    for(const x of [.639,1.27])B(x,-.049,1.789,x+.016,-.038,2.378,red);
    for(let j=0;j<3;j++)for(let i=0;i<6;i++){
      const d=.572-.047*((i*91+j*123)%5),a=.322+.642*j;
      B(a-d/2,-.047,1.835+i*.091,a+d/2,-.037,1.854+i*.091,paid);
    }
  });
  for(const d of [-.019,.078])B(0,d,.219,w,d+.071,.228,steel);
  for(let x=.029;x<w-.03;x+=.064)B(x,-.029,.227,x+.027,.171,.235,kerb);
}
function surface(pts,m) {
  quad(...pts.map(([u,y,h=0])=>v(u,y,parkadeZ(u)+h)),m);
}
function grade() {
  const stops=[entry-.139,entry+.196,1.84,g.threshold];
  for(let i=1;i<=6;i++)stops.push(g.threshold+i/6);
  for(let j=0;j<=9;j++)stops.push(landing-1.3+j*1.3/9);
  for(let i=1;i<stops.length;i++){
    const a=stops[i-1],b=stops[i];
    surface([[a,south-.045],[b,south-.045],[b,north+.045],[a,north+.045]],i===2?patch:concrete);
    // Dark skirting follows the downward fall on both sides of the drive.
    for(const side of [-1,1]){
      const y=side>0?north:south,at=(x,h,d)=>v(x,y-d*side,parkadeZ(x)+h);
      const l=side>0?a:b,r=side>0?b:a;
      quad(at(l,-.153,0),at(r,-.153,0),at(r,.529,0),at(l,.529,0),kerb);
      quad(at(l,.529,0),at(r,.529,0),at(r,.572,.011),at(l,.572,.011),lead);
      const p=at(l,.572,.011),q=at(r,.572,.011);
      quad(p,q,v(q.x,q.y,3.557),v(p.x,p.y,3.557),i>=9?warm:block);
    }
  }
  for(const side of [north,south]){
    const d=side===north?-1:1;
    for(let h=-2.219;h<3.51;h+=.197){
      if(h<.774&&h<base+.587)continue;
      let a=entry;
      while(a<landing&&parkadeZ(a)+.645>h)a+=.109;
      if(landing-a<.136)continue;
      B(a,side+d*.014,h,landing,side+d*.019,h+.006,new M(0x918e87,.0214));
    }
    for(let j=0;j<20;j++){
      let x=entry+.53+(landing-entry-.736)*j/20;
      const h=parkadeZ(x)+.597;
      B(x,side+.017*d,h,x+.017,side-.018*d,h+.287,ash);
    }
  }
  B(landing-.004,branch-.121,base-.244,end+.134,north+.092,base,concrete);
}
function shutter(){
  // Raised roller-door assembly, guide tracks, lift carriage and short
  // return panel clear the player and the underside of the ceiling.
  const edge=g.threshold;
  B(entry,south,3.457,landing,north,3.711,block);
  B(entry+.29,south,3.249,entry+.557,north,3.478,pale);
  B(edge-.174,south,2.593,edge+.279,north,3.469,steel);
  for(let j=0;j<6;j++){
    const z=2.604+j*.106;
    B(edge-.226,south+.042,z,edge-.172,north-.042,z+.09,alloy);
  }
  for(let j=0;j<4;j++){
    const u=edge+.279+j*.646;
    B(u,south+.079,2.971,u+.634,north-.074,3.061,aluminium);
    for(let k=1;k<5;k++){
      B(u,south+.891*k,2.904,u+.635,south+.891*k+.054,2.98,zinc);
    }
  }
  for(const s of [north-.096,south+.096]){
    B(edge-.208,s,.201,edge+.092,s+.05,2.696,steel);
    B(edge-.164,s-.053,.212,edge+.122,s+.143,2.623,zinc);
    B(edge-.224,s-.018,.221,edge+.132,s+.111,2.511,kerb);
    rod(v(entry+.416,s,3.288),v(turn,s,3.288),.046,ivory,8);
  }
  const y=(north+south)/2;
  rod(v(1.671,y,3.361),v(8.923,y,3.361),.031,iron,7);
  for(const x of [2.468,8.936])B(x-.164,y-.129,3.119,x+.137,y+.121,3.451,steel);
  for(let [i,x]of [2.67,5.44,10.972,16.491].entries()){
    for(let k of [-1,1]){
      const t=k<0?south:north,z=i<2?2.781:2.447;
      B(x-.123,t-.047*k,z-.186,x+.129,t-.214*k,z+.095,zinc);
      B(x-.121,t-.061*k,z-.188,x+.119,t-.254*k,z-.018,paleLight);
      B(x-.109,t-.188*k,z-.129,x+.101,t-.274*k,z-.047,glassLight);
      beam(v(x-.079,t,z+.039),v(x-.079,t-.246*k,z+.109),.043,.06,alloy,X);
      emitter(v(x,t-.511*k,z-.126),3.789,.691,0xfff4dc);
    }
  }
  for(const x of [2.1,11.553,15.23,18.073]){
    B(x-.062,south,3.207,x+.112,north,3.477,warm);
    B(x-.101,south+.026,3.161,x+.126,north-.061,3.242,steel);
    for(let s of [-1,1]){
      const at=y+s*1.568;
      B(x-.229,at-.105,3.125,x+.228,at+.129,3.414,lead);
      for(let j=0;j<3;j++){
        const a=x-.112+j*.11;
        rodZ(a,at,3.109,3.139,.022,zinc,6);
      }
    }
  }
  for(let s of [-1,1]){
    const a=y+s*2.113;
    rod(v(3.672,a,3.127),v(turn,a,3.127),.026,zinc,7);
    rod(v(3.672,a+.111,3.139),v(turn,a+.111,3.139),.021,steel,7);
  }
  B(9.341,y-.131,2.869,9.554,y+.215,3.464,steel);
  B(9.337,y-.102,2.489,9.371,y-.046,3.092,yellow);
  rod(v(9.496,y,3.129),v(turn+.031,y,3.129),.023,iron,6);
  // The hanging wall at the lower landing is separate from the soffit
  // over the first visible bays. Its raise must clear at least 2.2 m.
  B(turn,south,-.071,landing,north,3.636,pale);
  B(turn-.087,south+.03,-.072,turn+.066,north-.04,.017,lead);
  B(turn-.039,south,.658,turn+.083,north,.729,alloy);
  B(turn+.17,south,-.236,end,north,-.149,block);
  rod(v(turn-.161,y,3.538),v(turn-.161,y,-.046),.028,zinc,8);
  place(v(turn-.117,y-.762),Y.scale(-1),()=>{
    disk(0,0,.356,.283,aluminium,8);
    disk(0,-.014,.356,.257,red,8);
    text('STOP',0,-.039,.353,.377,.125,snow);
  });
  B(landing-.318,south+.069,base,landing-.092,south+.278,-1.176,yellow);
}
function basement(){
  for(const [x,y]of bays260){
    B(x+2.024,y-.778,base,x+2.211,y+.792,base+.135,kerb);
    for(const t of [y-1.261,y+1.261])B(x-2.517,t,base-.022,x+2.299,t+.037,base+.008,ivory);
  }
  B(landing,branch,-.218,end,south,-.124,block);
  B(landing,north,base,end+.051,north+.183,-.158,masonry);
  B(end,branch,base,end+.158,north,-.123,pale);
  B(landing,branch-.122,base,end,branch,-.136,warm);
  B(landing-.128,branch,base,landing,south,-.146,warm);
  for(const x of [end,landing]){
    const y=x===end?north:south;
    B(x-.051,branch,base,x+.041,y,base+.414,kerb);
  }
  B(landing,north-.057,base,end,north,base+.414,kerb);
  B(landing,branch,base,end,branch+.035,base+.414,kerb);
  for(let [x,y]of columns260){
    B(x-.235,y-.268,base,x+.235,y+.268,-.118,ivory);
    B(x-.251,y-.18,base+1.039,x-.225,y+.169,base+1.463,yellow);
    place(v(x-.256,y),Y.scale(-1),()=>{
      text('CAUTION',0,-.012,base+1.346,.302,.052,paid);
      B(-.12,-.016,base+1.275,.108,-.009,base+1.301,red);
    });
    B(x-.241,y-.277,base,x+.24,y+.274,base+.447,kerb);
    B(x-.263,y-.291,base+1.199,x+.252,y+.276,base+1.593,yellow);
  }
  for(let [i,[l,y,r,t]]of lifts260.entries()){
    B(l,y,base,r,t,-.129,warm);
    const a=(l+r)/2;
    place(v(a,t),X.scale(-1),()=>{
      if(!i){
        B(-(r-l)*.5,-.015,base,(r-l)*.5,.084,-.131,paint);
        B(-(r-l)*.5-.031,-.013,base,-(r-l)*.5+.09,t-y,-.129,paint);
        B((r-l)*.5-.071,-.013,base,(r-l)*.5+.051,t-y,-.131,paint);
        B(.535,-.033,base+.955,.628,.011,base+1.231,zinc);
        for(let z of [base+1.013,base+1.083])rod(v(.581,-.023,z),v(.581,-.052,z),.022,red,7);
      }
      frame(-.501,.503,-.076,base,base+2.149,.069,.122,i?iron:steel);
      B(-.446,-.053,base,.449,.107,base+2.102,i?aluminium:moss);
      if(!i){
        B(-.42,-.059,base+.062,.417,-.047,base+.262,steel);
        B(.287,-.088,base+1.017,.362,-.049,base+1.211,aluminium);
        B(-.301,-.109,base+1.963,.103,-.048,base+2.047,steel);
        for(let h of [.218,1.782])rodZ(-.443,-.086,base+h,base+h+.137,.016,zinc,6);
      }
      B(-.316,-.103,base+.977,.417,-.031,base+1.039,zinc);
      if(i)B(-.01,-.045,base+.016,.009,-.021,base+2.064,steel);
      B(-.197,-.099,base+2.123,.197,.031,base+2.32,red);
      text('EXIT',0,-.113,base+2.211,.29,.107,glassLight);
    });
  }
  for(let [x,y]of [[21.331,20.089],[27.308,17.633]]){
    rodZ(x,y,base,base+.063,.271,kerb,11);
    for(let i=0;i<7;i++)rodZ(x,y,base+.055+i*.121,base+.178+i*.121,.163,i%2?new M(0xe77632,.27):kerb,12);
  }
  for(let [x,y]of [[22.39,27.794],[26.53,21.78],[30.686,27.21],[32.926,21.347]]){
    B(x-.657,y-.117,-.376,x+.651,y+.117,-.196,lead);
    for(let k of [-1,1])rod(v(x-.612,y+.044*k,-.388),v(x+.607,y+.044*k,-.388),.029,paleLight,7);
    emitter(v(x,y,-.577),3.556,.518,0xffeacb);
  }
  for(let y of [20.235,23.76,28.802,29.106])rod(v(landing,y,-.339),v(end,y,-.339),.061,steel,9);
  for(let x of [22.731,25.477,29.505,31.994]){
    B(x-.126,branch,-.299,x+.096,north,-.172,warm);
    rod(v(x-.206,branch,-.357),v(x-.206,north,-.357),.029,steel,8);
    for(let y of [18.934,22.245,26.772,29.491]){
      rod(v(x-.246,y,-.407),v(x+.117,y,-.407),.018,zinc,6);
      rodZ(x+.098,y,-.399,-.155,.012,zinc,6);
    }
  }
  // Pipe guarding on the service corner outside the lift lobby.
  B(30.711,branch+.031,base,34.331,branch+.241,base+.413,kerb);
  for(let n=0;n<4;n++){
    const x=31.01+n*.846;
    rodZ(x,branch+.336,base+.33,-.135,.063,steel,7);
    rod(v(x,branch+.346,base+1.191),v(x,branch+.662,base+1.191),.083,lead,9);
    rod(v(x,branch+.673,base+1.198),v(x,branch+.731,base+1.198),.141,red,8);
  }
  for(let h of [base+.361,base+1.45,base+2.014]){
    rod(v(30.88,branch+.297,h),v(34.067,branch+.297,h),.054,steel,8);
  }
  for(let i=0;i<=36;i++){
    const x=30.513+i*.104;
    B(x,branch+.82,base,x+(i%12?.008:.05),branch+.829,-.222,lead);
  }
  for(let i=0;i<=20;i++){
    const z=base+.118*i;
    B(30.515,branch+.816,z,34.31,branch+.832,z+(i%10?.009:.046),lead);
  }
  for(let i=0;i<4;i++){
    const x=24.527+i*.93,m=i===1?steel:i===3?paint:bin;
    B(x,branch+.017,base+.072,x+.754,branch+.677,base+.921,m);
    B(x-.027,branch+.007,base+.887,x+.791,branch+.727,base+.976,lead);
    for(let h of [x+.111,x+.66])rod(v(h,branch+.313,base+.1),v(h+.05,branch+.32,base+.1),.113,kerb,8);
    B(x+.118,branch+.684,base+.49,x+.621,branch+.691,base+.672,ivory);
  }
}
// The fleet registry accepts world coordinates. Keep the static glass in
// this group but the opaque exteriors and running gear in shared prototypes.
export function vehicles260(){
  const yaw=Math.atan2(pharmacyAxis[1],pharmacyAxis[0])+Math.PI;
  for(const [x,y,c]of bays260)southParked(v(...at260(x,y),base),yaw,c,44);
}
export function garage260(){
  grade();shutter();basement();
  place(v(entry,north),Y.scale(-1),()=>parkingHead(north-south));
}
