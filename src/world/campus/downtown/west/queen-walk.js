// North walk from 294 to 284. The paint is an original abstraction of
// the warm and cool coloured paving, not a copy of the sidewalk artwork.
// Each of the existing city trees keeps its supplied trunk and crown.
import {streetSurface} from '../../../../simulation/campus/downtown/surfaces.js';
import {M,B,v,X,Y,Z,pi,tau,div,group,span,place,frame,rod,rodZ,face,panel,
  quad,tri,beam,slab,text,alloy,ash,iron,zinc,onyx,snow,lead,walnut,ivory} from './craft.js';
import {meter,steelGuard} from './soho-plan.js';
import {inscription} from './letter.js';

const clay=new M(0xc47e5d,.0214),peach=new M(0xe09e7d,.0214),
  apricot=new M(0xe4ad82,.0214),yellow=new M(0xf3c979,.0214),sand=new M(0xe6b475,.0214),
  verdigris=new M(0x55a49b,.0214),mint=new M(0x7cc9b3,.0214),deep=new M(0x294451,.0214),
  pool=new M(0x315766,.0214),sea=new M(0x427a87,.0214),coral=new M(0xeb9473,.0214),
  joint=new M(0x736762,.0214),crack=new M(0x574c48,.0214),granite=new M(0x8c827d,.0214),
  lip=new M(0xaa9e93,.0213),dust=new M(0xafaaa4,.0212),rubble=new M(0x554739,.0213),
  stone=new M(0x8a8583,.0212),asphalt=new M(0x333335,.0213),flake=new M(0x826047,.0218),
  cover=new M(0x696663,.381),bark=new M(0x5e4435,.0218),leaf=new M(0x5e583d,.0217),
  sack=new M(0x30623d,.261),sackDark=new M(0x1f3427,.262),
  rust=new M(0x894d35,.376),corten=new M(0x643d2d,.431),cloth=new M(0x25526e,.26),
  midnight=new M(0x35476c,.29),sunset=new M(0x844977,.23),black=new M(0x191a1d,.384),
  green=new M(0x31814a,.32),glow=new M(0xb7e6aa,1.513),opaque=new M(0x424a54,.349);
const paintTop=(x,y)=>streetSurface(x,y)??.215;
const mid=x=>-1439.748-.0134*(x-421.044);
const plan=(x,r,h)=>v(x,mid(x)+r,paintTop(x,mid(x)+r)+h);
function line(x,y,r,w,z,m){
  const a=plan(x,r,z),b=plan(y,r,z);
  quad(a,b,plan(y,r+w,z),plan(x,r+w,z),m);
}
function cut(x,d,m){
  quad(plan(x,-.627,.020),plan(x+d,-.627,.020),plan(x+d,.627,.020),plan(x,.627,.020),m);
}
function wave(x){
  return .025+.139*Math.sin(.836*x-.819)+.071*Math.sin(x*1.99)+.021*Math.cos(x*4.054);
}
function fin(x,y,r,m,sign=1){
  // Simple tapered river shapes with offset tail and eye. Siting follows
  // the three interrupted strips between mulch and utility covers.
  const p=(i,t,z=.015)=>plan(x+sign*i*r,y+sign*t*r,z);
  const path=[[-.72,.176],[-.37,.08],[-.147,.185],[.218,.228],[.433,.165],
    [.719,.003],[.442,-.136],[.134,-.198],[-.142,-.171],[-.37,-.073],[-.692,-.209],[-.548,-.021]];
  const f=p(-.335,0);
  for(let j=0;j<path.length;j++)tri(f,p(...path[(j+1)%path.length]),p(...path[j]),m);
  tri(p(.226,.009,.017),p(-.122,.102,.017),p(-.245,.017,.017),apricot);
  tri(p(-.056,.173,.017),p(.132,.219,.017),p(-.223,.309,.017),peach);
  bubble(x+sign*r*.423,y+sign*r*.039,.026*r,deep,.018);
}
function bubble(x,y,r,m,z=.014){
  const a=(t,u)=>plan(x+r*u*Math.cos(t),y+r*u*Math.sin(t),z);
  for(let j=0;j<12;j++){
    const f=j*pi/6,g=(j+1)*pi/6;
    quad(a(f,.568),a(f,1),a(g,1),a(g,.568),m);
  }
}
function stroke(x,w,y,r,f,thick,m){
  const p=(s,q)=>plan(x+w*s,y+r*Math.sin(s*f)+q*thick*Math.pow(Math.sin((s*.994+.003)*pi),.521),.014);
  const n=Math.max(8,Math.round(w*8));
  for(let j=0;j<n;j++){
    const a=j/n,b=(j+1)/n;
    quad(p(a,-1),p(b,-1),p(b,1),p(a,1),m);
  }
}
function current(x,t,index){
  // Along X the grade varies where the Campus and Spadina ground meet.
  const n=Math.ceil((t-x)*8.77);
  const stripe=(p,d,z=.009)=>plan(p,d===0?-.627:d===5?.627:wave(p)+[-1,-.043,.008,.061,.092][d],z);
  for(let i=0;i<n;i++){
    const a=div(i,n,x,t),b=div(i+1,n,x,t);
    for(let k=0;k<5;k++){
      const m=k===0?(index===1?pool:deep):k===1?verdigris:k===2?yellow:k===3?sand:index===3?clay:peach;
      quad(stripe(a,k),stripe(b,k),stripe(b,k+1),stripe(a,k+1),m);
    }
    for(let k of [-1,1])line(a,b,k*.645-.017,.034,.012,joint);
  }
  const nc=Math.round((t-x)/1.189);
  for(let i=0;i<=nc;i++)cut(div(i,nc,x,t),.01,crack);
  for(let i=0;i<nc;i++){
    const a=div(i,nc,x,t),b=div(i+1,nc,x,t);
    for(let r of [-.231,.218])line(a,b,r,.009,.018,joint);
    const y=.357+Math.cos(i*1.73+index)*.055;
    if((i+index)%3!==2)stroke(a+.118,.899,y,.096,4.698,.024,yellow);
    if((i+index)%2===0)stroke(a+.406,.492,y+.073,.121,2.557,.018,apricot);
    if(i%3===1){
      bubble(b-.315,-.371,.068,mint);
      bubble(b-.14,-.441,.035,mint);
      bubble(b-.051,-.347,.022,mint);
    }else if(i%3===2)stroke(a+.131,.986,-.304,.109,3.48,.022,mint);
  }
}
function artwork(){
  const strips=[[421.152,428.177],[429.826,436.239],[438.11,446.326],[448.057,453.534]];
  for(let [i,[x,t]]of strips.entries())current(x,t,i);
  for(let [x,r,s]of [[421.854,.741,1],[425.291,.603,-1],[430.443,.595,1],
    [434.318,.658,-1],[438.812,.737,-1],[442.382,.596,1],[445.623,.618,-1],[448.689,.696,1],[452.315,.574,-1]])
    fin(x,-.389,r,coral,s);
  for(let [x,y]of [[424.132,.399],[427.553,-.267],[435.512,.489],[443.143,.396],[449.752,.472],[451.464,.404]]){
    const d=(u,k)=>plan(x+.117*u,y+.089*k,.017);
    quad(d(-.904,-.5),d(.42,-.78),d(.944,.64),d(-.385,.77),pool);
  }
  const plates=[[428.298,429.699,3,4],[431.754,431.858,1,1],[452.166,452.341,1,1]];
  for(let [x,t,n,l]of plates){
    const y=mid(x),r=l>1?.647:.085;
    B(x,y-r,.182,t,y+r,.241,cover);
    for(let j=0;j<n;j++)for(let i=0;i<l;i++){
      const a=div(j,n,x+.013,t-.013),b=div(i,l,y-r+.013,y+r-.013);
      B(a+.006,b+.006,.239,div(j+1,n,x+.013,t-.013)-.006,div(i+1,l,y-r+.013,y+r-.013)-.006,.245,l>1?stone:asphalt);
    }
    if(l===1)rodZ((x+t)*.5,y,.243,.249,.018,alloy,8);
  }
  // Faded survey paint and a repair strip in the otherwise clear walk.
  for(let x of [434.29,436.008]){
    const z=paintTop(x,-1438.29)+.008;
    B(x-.136,-1438.311,z-.01,x+.123,-1438.271,z,sand);
    B(x-.017,-1438.442,z-.01,x+.021,-1438.159,z+.003,sand);
  }
  for(let j=0;j<3;j++)B(440.311+j*.205,-1436.898,.211,440.502+j*.205,-1436.759,.226,dust);
}
function planting(x,y,w,h,small,cone=true){
  const z=paintTop(x,y)+.009,a=x-w/2,b=x+w/2,c=y-h/2,t=y+h/2;
  B(a-.066,c-.051,z-.031,b+.072,t+.051,z,lip);
  B(a,c,z-.01,b,t,z+.01,rubble);
  for(let m of [a,b])B(m-.016,c,z,m+.015,t,z+.015,joint);
  for(let m of [c,t])B(a,m-.012,z,b,m+.011,z+.014,joint);
  for(let j=1;j<=171;j++){
    const u=a+.054+((j*37.422)%1)*(w-.108),l=c+.043+((j*59.717)%1)*(h-.094);
    const d=.022+.031*(j%7)/7,r=.012+.008*(j%5)/5;
    const p=v(u,l,z+.012),axis=v(Math.cos(j)*d,Math.sin(j)*d),side=Z.cross(axis).unit().scale(r);
    const m=[flake,leaf,bark,ash,walnut,bark,flake,walnut][j%8];
    const h0=p.sub(axis),h1=p.add(axis),k=p.add(Z.scale(.008));
    tri(h0,p.sub(side),k,m);tri(h1,p.add(side),k,m);
    tri(h0,k,p.add(side),m);tri(h1,k,p.sub(side),m);
  }
  if(small){
    const at=(i,k,r)=>v(x+Math.cos(i)*r,y+Math.sin(i)*r,z+k);
    for(let j=0;j<17;j++){
      const a=tau*j/17,b=tau*(j+1)/17;
      const f=t=>at(t,.792+.053*Math.cos(t*4),.105);
      const m=t=>at(t,.334+.061*Math.sin(t*6),.191+.044*Math.cos(t*3));
      const e=t=>at(t,.036,.244+.014*Math.sin(t*4));
      quad(e(a),e(b),m(b),m(a),j%4?sack:sackDark);
      quad(m(a),m(b),f(b),f(a),j%3?sack:sackDark);
    }
    for(let i=0;i<11;i++){
      const a=i*tau/11;
      rod(at(a,.703,.118),at(a,1.69,.12),.006,iron,4);
    }
    for(let j=0;j<13;j++)rodZ(x,y,z+.82+j*.065,z+.845+j*.065,.127,sackDark,12,.12);
    if(!cone)return;
    // Temporary portable cone, lying beside the irrigation bag.
    const u=x-.367,t=y+.246;
    const orange=new M(0xe64a25,.363);
    B(u-.279,t-.142,z+.043,u-.254,t+.151,z+.311,black);
    rod(v(u-.255,t,z+.179),v(u+.028,t,z+.064),.153,orange,11,.041);
    rod(v(u-.111,t,z+.119),v(u-.063,t,z+.099),.101,ivory,11,.084);
  }
}
function paving(){
  for(let [x,y,w,h,s]of [[437.163,-1440.1,1.522,1.333,true],[447.169,-1440.186,1.527,1.351,false],[454.409,-1439.904,1.553,1.38,false]])planting(x,y,w,h,s);
  for(let [x,y]of [[428.198,-1441.016],[436.361,-1440.879],[446.436,-1440.989],[453.634,-1440.714]]){
    const width=1.492,d=-1443.667,n=6,m=Math.round((y-d)/.353);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const u=div(i,n,x,x+width),t=div(j,m,d,y),z=paintTop(u,t)+.008;
      B(u+.006,t+.006,z-.016,div(i+1,n,x,x+width)-.006,div(j+1,m,d,y)-.006,z,[stone,granite,stone,dust,stone][(i*2+j)%5]);
    }
  }
  place(v(...steelGuard),v(0,-1),()=>{
    const p=[[-.108,.217],[-.089,.248],[-.07,.809],[-.146,.962],[-.378,1.133]];
    for(let i=0;i+1<p.length;i++){
      const [y,z]=p[i],[r,t]=p[i+1];
      const a=v(-.203,y,z),b=v(.203,y,z),c=v(.203,r,t),d=v(-.203,r,t);
      const normal=b.sub(a).cross(d.sub(a)).unit().scale(.019);
      quad(a,b,c,d,corten);
      quad(b.add(normal),a.add(normal),d.add(normal),c.add(normal),rust);
      quad(a,a.add(normal),b.add(normal),b,rust);
      quad(c,c.add(normal),d.add(normal),d,rust);
    }
    B(-.212,-.127,.217,.217,.157,.247,rust);
    for(let x of [-.176,.176])rodZ(x,.111,.234,.271,.025,lead,6);
  });
}
function payStation(position=meter,axis=X.scale(-1)){
  const z=paintTop(...position);
  place(v(...position,z),axis,()=>{
    B(-.269,-.189,-.013,.272,.172,.078,asphalt);
    B(-.238,-.161,.066,.237,.141,1.691,black);
    B(-.187,-.199,.721,.194,-.139,1.535,cover);
    B(-.161,-.213,1.191,.168,-.192,1.469,onyx);
    B(-.129,-.219,1.225,.133,-.212,1.446,glow);
    for(let i=0;i<4;i++)B(-.079,-.225,1.252+i*.059,.086,-.213,1.269+i*.059,asphalt);
    B(-.191,-.253,1.481,.191,-.133,1.541,black);
    B(-.151,-.216,.792,.009,-.193,1.125,asphalt);
    for(let i=0;i<3;i++)for(let j=0;j<4;j++){
      const x=-.134+i*.045,y=.859+j*.068;
      B(x,-.229,y,x+.033,-.212,y+.034,alloy);
    }
    B(.047,-.233,1.032,.162,-.186,1.119,onyx);
    B(.061,-.241,1.062,.147,-.221,1.079,alloy);
    B(.041,-.222,.783,.164,-.192,.977,white);
    B(-.248,-.175,1.675,.248,.161,1.899,green);
    for(let sign of [-1,1]){
      const axis=sign<0?X:X.scale(-1);
      inscription('P',v(0,.189*sign,1.791),axis,Z,.123,.167,snow);
    }
    B(-.279,-.217,1.879,.286,.213,1.927,black);
    const p=(x,y)=>v(x,y,1.977+.209*y);
    quad(p(-.283,-.216),p(.281,-.216),p(.281,.226),p(-.283,.226),opaque);
    for(let j=0;j<4;j++){
      const x=-.28+.186*j;
      beam(p(x,-.219),p(x,.23),.021,.022,zinc,X);
    }
  });
}
const white=new M(0xf1f1ef,.397);
function banner(){
  // The lamp and its pole belong to stations.js. The banner is attached
  // north-south to the actual pole, with both faces legible down Queen.
  const x=452.347,y=-1441.373,lo=3.219,hi=5.462;
  for(let z of [lo,hi]){
    rodZ(x,y,z-.071,z+.074,.132,zinc,14);
    rod(v(x,y,z),v(x,y-1.027,z),.022,alloy,8);
    rod(v(x,y-.974,z),v(x,y-1.038,z),.031,zinc,8);
  }
  for(let s of [-1,1])place(v(x+s*.011,y-.582),Y.scale(s),()=>{
    for(let j=0;j<9;j++){
      const z=div(j,9,lo,hi),t=div(j+1,9,lo,hi),m=j<2?sunset:j<5?midnight:cloth;
      panel(-.393,.393,-.018,z,t,m);
    }
    for(let [u,z,w,h]of [['CHEERS',4.979,.607,.171],['TO',4.689,.269,.158],
      ['QUEEN',4.382,.511,.161],['WEST',4.107,.472,.156],['QUEEN ST W',5.301,.52,.081]])
      text(u,0,-.029,z,w,h,white);
    for(let u of [-.164,.164]){
      rod(v(u,-.018,3.626),v(u,-.031,3.626),.117,white,12);
      rod(v(u,-.03,3.626),v(u,-.036,3.626),.089,midnight,12);
    }
  });
}
function grates(){
  // Two dark transverse bands seen in 2024 and 2025. They stop at the
  // curb. The very low 2023 objects above them are unconfirmed today.
  for(let [x,y,t]of [[495.277,-1421.261,497.367],[495.056,-1415.329,497.298]]){
    const d=.456,z=paintTop(x+.303,y)+.009;
    B(x,y,z-.019,t,y+d,z,asphalt);
    for(let l of [y+.017,y+d-.029])B(x+.009,l,z-.008,t-.007,l+.018,z+.011,cover);
    for(let i=0;i<=40;i++){
      const u=div(i,40,x+.018,t-.022);
      B(u,y+.017,z-.006,u+.018,y+d-.017,z+.009,cover);
    }
    for(let i=0;i<5;i++){
      const l=div(i,4,x+.044,t-.051);
      for(let q of [y+.026,y+d-.029])rodZ(l,q,z+.005,z+.017,.011,zinc,5);
    }
  }
  B(495.039,-1413.124,.182,497.286,-1411.298,.223,dust);
}
export function queenWalk(){
  group('Queen W / 294–284 coloured paving and tree pockets');
  artwork();paving();payStation();banner();
  group('Beverley / corner of Queen · flush transverse strips');
  grates();
}

const granitePlaque=new M(0x4e4f54,.0212),brass=new M(0xa58262,.422),
  metalPlate=new M(0x646268,.551),gold=new M(0xf8cf66,.317),
  berry=new M(0xae6c61,.227),plum=new M(0x76424c,.228);
function dedication(x,y,size,kind){
  // Several flush circular medallions break the dark fields. Their
  // very small decorative relief is schematic pending a close survey.
  const z=paintTop(x,y)+.009;
  const square=(u,w,t,d,m,i)=>{
    const p=(j,k)=>v(j,k,paintTop(j,k)+.009+i);
    quad(p(u,w),p(t,w),p(t,d),p(u,d),m);
  };
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const a=x-size*.5+.25*j*size,b=y-.57+.38*k;
    square(a+.004,b+.005,a+.25*size-.007,b+.373,(k*4+j)%5?granitePlaque:stone,0);
  }
  const r=kind?.21:.34;
  rodZ(x,y,z-.009,z+.006,r+.023,metalPlate,20);
  rodZ(x,y,z+.006,z+.011,r,kind?brass:granitePlaque,20);
  const p=(q,d,h=.019)=>v(x+r*d*Math.cos(q),y+r*d*Math.sin(q),z+h);
  for(let i=0;i<20;i++){
    const a=tau*i/20,b=tau*(i+1)/20;
    quad(p(a,.819),p(a,.902),p(b,.902),p(b,.819),kind?metalPlate:brass);
  }
  for(let k=0;k<5;k++){
    const a=k*tau/5;
    quad(p(a-.199,.161),p(a,.712),p(a+.448,.406),p(a+.623,.243),kind?metalPlate:brass);
  }
  if(kind===2)for(let u of [-1,1]){
    const a=x+.636*u;
    square(a-.081,y-.081,a+.081,y+.081,brass,.007);
  }
}
function westWardBanner() {
  const x=548.115,y=-1444.238,h=5.487,z=3.197;
  // The supporting lamppost already belongs to the street inventory.
  for(let t of [z,h]){
    rodZ(x,y,t-.066,t+.067,.13,zinc,13);
    rod(v(x,y,t),v(x,y+1.02,t),.025,alloy,8);
  }
  for(let k of [-1,1])place(v(x+k*.017,y+.553),Y.scale(k),()=>{
    for(let j=0;j<8;j++)panel(-.376,.376,-.012,div(j,8,z,h),div(j+1,8,z,h),j<2?plum:j<6?berry:clay);
    for(let [a,t,w,r]of [['LONG',5.006,.519,.137],['LIVE',4.752,.497,.165],
      ['QUEEN',4.449,.566,.16],['WEST',4.167,.534,.156],
      ['QUEEN WEST',3.458,.582,.057],['QUEEN ST W',5.32,.549,.059]])text(a,0,-.021,t,w,r,white);
    for(let u of [-.126,.138]){
      rod(v(u,-.014,3.716),v(u,-.027,3.716),.077,white,10);
      rod(v(u,-.021,3.716),v(u,-.035,3.716),.046,plum,10);
    }
  });
  // The pole itself is an existing city light. A band of yellow
  // hardware stickers circles its black lower jacket.
  rodZ(x,y,.311,1.539,.132,black,16,.128);
  rodZ(x,y,1.534,2.628,.129,midnight,16,.119);
  for(let j=0;j<10;j++)for(let k=0;k<6;k++){
    const a=k*tau/6+j*.37,t=.391+.102*j;
    const d=v(Math.cos(a),Math.sin(a)),u=Z.cross(d);
    const p=v(x,y,t).add(d.scale(.123));
    rod(p,p.add(d.scale(.013)),.043,yellow,7);
    rod(p.add(d.scale(.012)),p.add(d.scale(.015)),.023,black,6);
    beam(p.add(u.scale(-.031)).add(d.scale(.017)),p.add(u.scale(.031)).add(d.scale(.017)),.011,.012,gold,Z);
  }
}
export function queen260Walk(pos) {
  group('Queen W / 260 tree pockets, pay station and inlaid paving');
  for(let [x,y,w,h,s]of [[519.891,-1444.251,1.521,1.12,false],[527.922,-1444.45,1.575,1.142,false],
     [535.914,-1443.948,1.509,1.085,true],[544.617,-1444.783,1.503,.979,true]])
    planting(x,y,w,h,s,false);
  dedication(517.936,-1444.202,1.824,0);
  dedication(524.683,-1444.281,1.924,2);
  dedication(532.238,-1444.195,2.126,1);
  const a=537.389,b=543.749;
  for(let j=0;j<24;j++)for(let k=0;k<5;k++){
    const x=div(j,24,a,b),u=div(j+1,24,a,b),y=-1444.983+.286*k;
    const h=paintTop(x,y)+.009;
    B(x+.003,y+.007,h-.021,u-.007,y+.278,h,[dust,lip,stone,lip,dust][(k+7*j)%5]);
  }
  payStation(pos,Y.scale(-1));
  westWardBanner();
}
