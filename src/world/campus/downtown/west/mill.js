// Malabar Building, 14 McCaul. The fourth and fifth eastern openings
// do not face the same tenants. The fire stair reverses towards the lane
// between two different flights, as seen in the 2023 classified returns.
import {v,X,Y,Z,M,B,span,place,group,div,beam,quad,tri,rod,rodZ,tube,pi,panel,text,frame,plate,
 ash,ivory,black,zinc,brass,snow,lead,alloy} from './craft.js';
import {masonry} from './square-kit.js';
import {millOrigin,millAxis,millBays,millLane,millRearT,southEnd,northEnd,frontEntries} from './mill-plan.js';
const brick=new M(0x9b7356,.0215),stack=new M(0x9d7b5c,.0215),dark=new M(0x755338,.0215),
 buff=new M(0xae895c,.0215),malt=new M(0xb8906b,.0215),patch=new M(0x966342,.0215),
 iron=new M(0x242422,.468),patina=new M(0x46443b,.488),wet=new M(0x3f3834,.528),
 cornice=new M(0xcebd9c,.0213),corbel=new M(0xb9a487,.0213),rock=new M(0x796959,.0213),
 beige=new M(0xd1bca1,.0213),cream=new M(0xe2d2b4,.0213),soot=new M(0x645a50,.0214),
 tubeWhite=new M(0xf8ebc0,1.83),gray=new M(0x77655f,.0218),basement=new M(0x3b3530,.37919),
 board=new M(0x404041,.318),aqua=new M(0x849296,-6.477),lit=new M(0xe2dacf,.37961),
 light=new M(0xd5c7b7,.37921),oak=new M(0x988068,.0218),vinyl=new M(0x675c51,.0218),
 hickory=new M(0xaca190,.0218),returnWall=new M(0xd2c3a8,.37914),rope=new M(0x37312c,.46),
 lime=new M(0xa28d66,.0214),brindle=new M(0x8d7252,.0215),moss=new M(0x535238,.0213),
 glass=[0x6c7882,0x748489,0x6e8182,0x859490,0x8b9491,0x7c898a].map(c=>new M(c,-7.335));
const coal=new M(0x2a2a29,.48),roof=new M(0x787573,.0213),flour=new M(0xb4aca0,.0213),
  gauge=new M(0x635a56,.463),tint=[buff,stack,dark,patch,malt,brick,brindle];
const floors=[[.33,1.137],[1.712,4.297],[5.157,7.796],[8.501,11.181]];
function section(title,fn){
  group('Malabar / '+title);
  place(v(...millOrigin),v(...millAxis),fn);
}
function roll(a,b,y,z,h,j=0){
  const n=Math.round((b-a)/.078);
  panel(a,b,y+.014,z,h,rock);
  for(let i=0;i<n;i++){
    const u=div(i,n,a,b)+.003,t=div(i+1,n,a,b)-.003;
    const d=y+.0027*((i+3*j)%3);
    quad(v(u,d,z),v(t,d,z),v(t,d,h),v(u,d,h),tint[(i*i+j*3+i*7)%7]);
  }
}
function casing(l,r,t,z,h,type,material,cols,shade,open=-1){
  // Full Chicago sash with the independently pivoted top lights in
  // #10. The lower three street bays are silver rather than blue-black.
  const full=type==='wide',tall=type==='loft',narrow=type==='lane';
  const cap=tall?h-.667:h-.484,m=material;
  const g=type==='low'?.034:tall?.066:.049;
  const step=div(1,cols,0,r-l-.089),solid=cols===4&&tall;
  const split=full||tall||narrow;
  const divisions=Array.from({length:cols+1},(_,j)=>l+.044+step*j);
  if(solid){divisions[1]-=.195;divisions[3]+=.195}
  frame(l-.016,r+.015,t,z-.017,h+.016,g,.117,m);
  B(l-.032,t-.129,z-.062,r+.029,t+.135,z+.008,type==='low'?soot:beige);
  B(l-.022,t-.125,z-.035,r+.017,t+.149,z-.007,corbel);
  for(let j=0;j<cols;j++){
    const a=divisions[j],b=divisions[j+1];
    if(j)B(a-g*.431,t+.009,z+.036,a+g*.519,t+.108,h-.036,m);
    const pane=type==='low'?glass[0]:glass[shade%glass.length],bar=.018;
    panel(a+bar,b-bar,t+.068,z+.023,split?cap-.012:h-.039,pane);
    if(split){
      B(a,t+.004,cap-.018,b,t+.126,cap+g,m);
      if(j!==open)panel(a+.019,b-.018,t+.085,cap+.009,h-.034,pane);
      else{
        panel(a+.031,b-.031,t+.206,cap+.022,h-.035,basement);
        const p=v(a+.024,t-.231,cap+.041),q=v(b-.024,t-.231,cap+.041);
        const x=v(a+.024,t+.032,h-.036),y=v(b-.024,t+.032,h-.036);
        beam(p,q,.061,.046,iron,Y);beam(x,p,.045,.043,iron,X);
        beam(y,q,.045,.043,iron,X);quad(p,q,y,x,glass[(shade+2)%6]);
        for(const u of [a+.062,b-.062])rod(v(u,t+.092,cap+.166),v(u,t-.197,cap+.093),.011,alloy,6);
      }
    }
  }
}
function pier(x,isEnd=false){
  const w=isEnd?.51:.43;
  B(x-w/2,.047,.103,x+w/2,.276,12.017,brick);
  B(x-w*.41,-.024,.137,x+w*.41,.071,11.925,stack);
  B(x-w*.481,-.039,.083,x+w*.481,.113,.503,dark);
  for(const z of [1.282,4.555,7.993,11.393]){
    B(x-w*.488,-.052,z,x+w*.488,.065,z+.117,brick);
    B(x-w*.46,-.064,z+.28,x+w*.466,.054,z+.356,z===4.555?stack:dark);
    B(x-w*.433,-.072,z+.118,x+w*.437,.032,z+.292,tint[z>7?0:6]);
    B(x-.051,-.091,z+.154,x+.051,-.066,z+.255,corbel);
  }
  for(const dx of [-.114,.114]){
    const ox=x+dx;
    B(ox-.047,-.117,11.322,ox+.047,.114,11.999,corbel);
    for(const [z,d,b,m]of [[11.295,.146,.067,corbel],[11.373,.198,.16,beige],[11.529,.231,.196,corbel],[11.681,.311,.11,cream],[11.771,.421,.17,corbel]]){
      B(ox-.068,-d,z,ox+.068,.059,z+b,m);
    }
    beam(v(ox,-.093,11.428),v(ox,-.427,11.985),.112,.087,corbel,X);
    rod(v(ox-.061,-.133,11.367),v(ox+.06,-.133,11.367),.081,cornice,9);
    rod(v(ox-.053,-.151,11.365),v(ox+.053,-.151,11.365),.044,soot,9);
  }
}
function georgianTop(){
  const l=southEnd-.039,r=northEnd+.023;
  for(const [y,z,h,m]of [[-.174,11.732,11.894,beige],[-.389,11.889,11.976,corbel],
   [-.313,11.966,12.071,beige],[-.522,12.051,12.126,cornice],
   [-.425,12.114,12.241,cream],[-.598,12.233,12.332,cornice],
   [-.454,12.302,12.394,corbel],[-.592,12.366,12.479,gauge]]){
    B(l,y,z,r,.377,h,m);
  }
  for(let i=0;i<137;i++){
    const a=div(i,137,l,r);
    B(a+.029,-.454,11.987,a+.166,-.299,12.063,corbel);
    if(i%3)B(a+.043,-.539,12.058,a+.194,-.484,12.081,tint[(3*i)%7]);
  }
}
function dryBasement(l,r,i){
  casing(l,r,.208,.32,1.134,'low',iron,4,i);
  panel(l,r,.541,.286,1.21,basement);
  B(l-.035,.297,.251,r+.042,1.302,.308,soot);
  B(l-.027,.295,1.134,r+.02,.681,1.211,patina);
  for(let x=l+.042;x<r;x+=.193)B(x,.141,.319,x+.012,.202,1.104,iron);
  for(const z of [.571,.919])B(l,.126,z,r,.157,z+.019,patina);
}
function kiosk(l,r,t,z,h,second){
  const a=(l+r)*.5;
  const night=new M(0x32404a,.36);
  panel(l+.069,r-.069,t,z+.011,h-.021,night);
  const w=(r-l)*.778;
  // Wide M, looped lower-case ascenders and a flared right-hand serif.
  const draw=(dx,...paths)=>{
    for(const p of paths){
      const pts=p.map(([u,s])=>v(a-w*.485+w*(dx+u)/7.22,t-.035,z+(h-z)*.55+s*.353));
      for(let j=1;j<pts.length;j++)beam(pts[j-1],pts[j],.039,.022,ivory,Y);
    }
  };
  draw(0,[[0,0],[0,1],[.548,.214],[1.112,1],[1.112,0]],[[0,1],[-.115,.834]],[[1.101,.982],[1.244,.954]]);
  for(const u of [1.363,3.024,5.284])draw(u,
    [[.068,.604],[.192,.72],[.449,.738],[.745,.61],[.746,.027],[.852,.13]],
    [[.741,.403],[.264,.447],[.096,.302],[.091,.142],[.232,.023],[.466,.023],[.734,.236]]);
  draw(2.433,[[.024,.914],[.253,1.062],[.252,.098],[.432,.02]]);
  draw(4.115,[[0,.927],[.158,1.06],[.158,.042],[.529,.029],[.819,.22],[.84,.493],[.729,.685],[.528,.701],[.171,.448]]);
  draw(6.294,[[0,.664],[.091,.733],[.155,.644],[.155,0]],[[.149,.422],[.417,.664],[.682,.685],[.739,.639]]);
  B(a-w*.43,t-.018,z+.942,a+w*.43,t+.011,z+.973,beige);
  if(second){
    for(const [x,u,k] of [[a-.554,1.741,.114],[a+.719,.459,.132],[a-.626,.609,.213]]){
      rod(v(x,t-.019,z+u),v(x,t-.031,z+u),k,ash,12);
      rod(v(x,t-.033,z+u),v(x,t-.043,z+u),k*.762,night,12);
    }
    for(let j=0;j<5;j++){
      const side=j%2?1:-1,x=a+side*(w/2-.297);
      beam(v(x,t-.038,z+.196+j*.113),v(x+side*.55,t-.041,z+.246+j*.118),.039,.018,beige,Y);
    }
  }else{
    const ring=[];
    for(let j=0;j<=24;j++){
      const p=pi*j/24;
      ring.push(v(a+w*.477*Math.cos(p),t-.091,z+.968+w*.469*Math.sin(p)));
    }
    tube(ring,.0217,ivory,6);
  }
}
function gateDoors(i){
  const {l,r,t,back:b}=frontEntries[i],top=4.297;
  B(l-.043,-.451,.115,r+.048,b+.284,.215,rock);
  B(l,-.377,.181,r,b+.268,.217,soot);
  B(l-.088,t-.049,.092,l+.019,b+.179,top+.015,brick);
  B(r-.019,t-.031,.093,r+.089,b+.183,top+.007,brick);
  B(l,t,top-.11,r,b+.275,top+.054,dark);
  // Keep the gates stowed hard to the jamb, allowing the real recess.
  for(const [x,sign]of [[l,1],[r,-1]]){
    const w=i?.075:.106;
    for(let j=0;j<5;j++){
      const y=t+.035+j*(b-t-.072)/5;
      rodZ(x+sign*w,y,.234,i?2.866:3.196,.017,coal,7);
      for(const z of [.29,1.162,i?2.736:3.132])B(x-w*.094+Math.min(0,w*sign),y-.052,z,
        x+w*.094+Math.max(0,w*sign),y+.053,z+.057,iron);
    }
    B(x-.064,b-.052,.181,x+.063,b+.044,top,iron);
  }
  const x=(l+r)/2,a=x-.727,c=x+.724;
  B(l-.036,b+.063,3.314,r+.033,b+.222,top+.052,iron);
  if(!i){
    B(l,b+.086,.219,a+.029,b+.223,3.417,patina);
    B(c-.023,b+.086,.211,r,b+.219,3.412,patina);
    for(let j=0;j<7;j++){
      const x=div(j,6,l+.073,a-.04);
      B(x-.034,b+.033,.223,x+.036,b+.122,3.247,iron);
      B(2*(l+r)/2-x-.03,b+.033,.224,2*(l+r)/2-x+.025,b+.121,3.237,iron);
    }
  }
  B(l,b+.388,.201,r,b+.493,3.416,basement);
  B(l,b+.071,.114,r,b+.403,.281,soot);
  for(const u of [l,r])B(u-.027,b+.034,.207,u+.032,b+.43,3.477,patina);
  frame(a-.024,c+.024,b+.014,.226,3.421,.079,.164,iron);
  for(const [u,d]of [[a,x],[x,c]]){
    frame(u,d,b-.011,.238,2.72,.054,.131,patina);
    panel(u+.024,d-.024,b+.057,.289,2.696,glass[2]);
    B(u,b-.019,.23,d,b+.09,.426,iron);
    const end=x+(u===a?-.116:.116);
    rodZ(end,b-.084,1.014,1.788,.024,alloy,8);
    for(const h of [1.083,1.704])rod(v(end,b-.076,h),v(end,b+.143,h),.016,alloy,7);
  }
  B(a,b-.018,2.693,c,b+.161,2.807,iron);
  panel(a+.042,c-.042,b+.043,2.828,3.383,glass[4]);
  B(l+.026,b-.207,1.171,l+.152,b-.112,1.449,coal);
  for(let j=0;j<5;j++)B(l+.053,b-.218,1.202+j*.038,l+.121,b-.196,1.217+j*.038,alloy);
  rodZ(x,(t+b)/2,top-.13,top-.077,.099,tubeWhite,13);
  if(i){
    B(l-1.566,.188,.093,l+.012,.445,1.701,stack);
    B(l-1.563,.283,1.649,l+.011,.435,4.326,light);
    B(l-1.591,.133,1.607,l+.043,.461,1.729,beige);
    B(l-1.558,.171,.272,l-.053,.288,1.091,iron);
    for(let j=0;j<4;j++)B(l-1.49+j*.354,.148,.303,l-1.187+j*.354,.182,1.047,basement);
    for(let j=0;j<13;j++)B(l-1.516+j*.112,.143,.298,l-1.508+j*.112,.156,1.058,patina);
    B(l-1.559,.142,1.054,l-.035,.161,1.122,dark);
    B(l-1.552,.139,1.419,l-.048,.161,1.522,dark);
    B(l-1.547,.143,1.744,l-1.533,.284,4.308,wet);
    for(let j=0;j<2;j++){
      const u=l-1.541+.762*j;
      for(let k=0;k<7;k++)B(u,.228,1.979+k*.324,u+.749,.288,2.289+k*.324,lit);
      B(u,.233,1.68,u+.751,.283,1.974,new M(0xd1a930,.317));
    }
    text('14',l-.401,.218,2.149,.153,.092,patch);
  }else text('14',x,b-.031,3.085,.286,.157,cream);
  for(const sx of [l-.246,r+.237]){
    B(sx-.073,.01,3.17,sx+.073,.117,3.413,iron);
    B(sx-.052,-.026,3.199,sx+.049,.031,3.218,tubeWhite);
  }
}
function eastern(){
  const holes=[];
  for(const [j,[l,r]]of millBays.entries())for(const [i,[z,h]]of floors.entries()){
    if((j===2||j===4)&&i<2){
      if(i===0)holes.push([l,r,.061,4.324]);
    }else holes.push([l,r,z,h]);
  }
  masonry(southEnd,northEnd,.118,.399,.061,12.388,brick,holes);
  for(const [j,[l,r]]of millBays.entries()){
    const isGate=j===2||j===4;
    if(isGate)gateDoors(Number(j===4));
    else dryBasement(l,r,j);
    for(let i=1;i<=3;i++){
      const [z,h]=floors[i];
      if(isGate&&i===1)continue;
      const silver=i===1&&j>=5;
      casing(l,r,.193,z,h,silver?'wide':'loft',silver?greyMetal:iron,4,i+j,
        i===3&&j===6?1:i===3&&j===7?2:-1);
      if(i===1&&(j===0||j===1))kiosk(l,r,.325,z,h,j===1);
      if(i===2&&j===7){
        B(l+1.149,.258,h-.626,r-1.168,.321,h-.056,iron);
        const yellow=new M(0xf9dc40,1.511),a=(l+r)/2;
        text('REFORMER',a,.252,h-.241,.914,.146,yellow);
        text('PILATES',a,.245,h-.458,.747,.158,yellow);
      }
    }
    for(const [i,z]of [1.252,4.341,7.855,11.233].entries()){
      if(isGate&&i===0)continue;
      roll(l-.033,r+.027,.083,z,z+.229,j+i);
      if(i!==3)B(l-.004,.081,z+.272,r+.008,.133,z+.378,dark);
      if(i===1)B(l+.163,.072,z+.259,r-.14,.095,z+.296,brindle);
    }
    for(let k=0;k<6;k++){
      const u=l+(r-l)*(k*.136+.071);
      B(u,.081,11.459,u+.346,.14,11.529,tint[(k+3*j)%7]);
    }
  }
  const xs=[-.362,3.721,7.769,11.928,15.939,19.999,24.438,28.697,32.878];
  for(let i=0;i<xs.length;i++)pier(xs[i],i===0||i===8);
  // The location of the larger split in the entablature is measured
  // from the roof. Do not carry it into a second opening in the lane.
  georgianTop();
}
const greyMetal=new M(0x857c72,.487);
function radiusTop(l,r,z,rise){
  const n=17;
  const a=(l+r)/2,w=(r-l)/2,R=(w*w+rise*rise)/(2*rise),theta=Math.asin(w/R);
  const p=(i,s,d)=>v(a+(R+s)*Math.sin(div(i,n,-theta,theta)),d,z+rise-R+(R+s)*Math.cos(div(i,n,-theta,theta)));
  const h=z+rise+.251;
  for(let j=0;j<n;j++){
    const u=p(j,0,.012),x=p(j+1,0,.012);
    quad(u,x,v(x.x,.012,h),v(u.x,.012,h),malt);
    quad(p(j,0,.172),p(j+1,0,.172),x,u,dark);
    quad(p(j+.025,0,-.029),p(j+.975,0,-.029),p(j+.975,.22,-.022),p(j+.025,.22,-.022),tint[(3*j+4)%7]);
    const t=p(j,.033,.103),k=p(j+1,.033,.103);
    quad(t.sub(Z.scale(.054)),k.sub(Z.scale(.054)),k,t,iron);
  }
}
function southFace(){
  span(millLane[0],[southEnd,.103],w=>{
    const holes=[],first=[[1.632,3.202],[4.198,5.717],[6.388,7.937],[8.677,10.115],[10.871,12.472]];
    const second=[[1.644,3.207],[4.238,5.683],[6.404,7.997],[8.686,10.148],[10.88,12.493]];
    const third=[[.572,1.379],[1.823,3.236],[4.219,5.686],[6.405,7.957],[8.65,10.165],[10.883,12.469]];
    for(const [i,bay]of [[[8.668,10.104],[10.884,12.466]],first,second,third].entries()){
      const [z,h]=floors[i],u=i?z+.143:z+.044,s=i?h-.243:h-.011;
      for(const [j,[l,r]]of bay.entries()){
        const curved=i!==3,frameTop=s+(curved?.066:.078);
        holes.push([l,r,u,s+(curved?.197:.078)]);
        casing(l,r,.073,u,frameTop,i?'lane':'low',iron,i===3&&j===0?1:2,j+i);
        if(curved)radiusTop(l,r,s,.112);
        else roll(l-.023,r+.033,-.022,s+.087,s+.327,i+j);
        if(i<2){
          panel(l+.019,r-.01,1.836,u-.029,s+.096,i?returnWall:basement);
          B(l-.014,.193,u-.021,r+.022,1.914,u+.013,ash);
        }
      }
    }
    masonry(0,13.054,.013,.262,.058,1.866,beige,holes);
    masonry(0,13.054,.009,.282,1.866,12.381,buff,holes);
    for(const [a,b]of [[.008,8.488],[10.127,10.809],[12.479,13.111]]){
      for(let i=0;i<6;i++)B(a,-.015,.209+i*.273,b,.024,.465+i*.273,i%2?cream:beige);
    }
    for(const [i,[z,h]]of floors.entries()){
      const ends=i?i===1?[13.34,w-.493]:[13.36,w-.497]:[13.505,w-.658];
      const [l,r]=ends;
      holes.push([l,r,z,h]);
      casing(l,r,.091,z,h,i?'wide':'low',iron,i===1?3:4,1+i);
      roll(l-.014,r+.019,-.023,h+.063,h+.297,i*7);
      if(!i)panel(l,r,.391,z,h,basement);
    }
    masonry(13.052,w,.007,.25,.089,12.442,stack,holes);
    B(12.988,-.047,.129,13.318,.133,12.646,brick);
    B(13.028,-.129,.113,13.223,.107,12.707,dark);
    B(13.022,-.107,11.342,13.344,.072,12.133,stoneTrim);
    B(0,-.067,11.419,13.13,.199,11.478,lime);
    for(const [z,d,h,m]of [[11.55,.074,.049,lime],[11.622,.114,.146,brindle],[11.738,.147,.074,beige],
     [11.799,.108,.126,cream],[11.918,.143,.058,corbel],[12.214,.129,.114,brindle],[12.396,.114,.07,rock]]){
      B(-.038,-d,z,w+.017,.086,z+h,m);
    }
    for(let j=0;j<34;j++){
      const x=.122+.386*j;
      B(x,-.152,11.691,x+.106,-.075,11.809,corbel);
    }
    // Corner leader to a square heel; the two courses of old paint
    // stop exactly at its left side.
    rodZ(13.235,-.155,.142,11.924,.039,patina,8);
    tube([v(13.235,-.155,11.721),v(13.234,-.189,11.94),v(13.225,-.014,12.126)],.042,patina,9);
    B(13.169,-.219,.116,13.336,.068,.368,iron);
    for(let j=0;j<6;j++)B(13.168,-.207,1.139+1.76*j,13.296,.017,1.167+1.76*j,iron);
    B(.009,-.044,.083,.191,.063,11.718,brindle);
    B(.211,-.077,2.551,.39,.034,2.879,ash);
    rod(v(.256,-.083,2.731),v(.404,-.113,2.625),.044,patina,9);
    for(let i=0;i<5;i++){
      const u=1.146+i*1.325;
      for(let j=0;j<16;j++){
        const x=u+.145*Math.cos(j),p=v(x,-.063,.127),q=p.add(v(.136*Math.sin(j),-.039,.126+.036*(j%5)));
        rod(p,q,.013,moss,5,.009);
        tri(q,q.add(v(.063,.011,.056)),q.add(v(.046,.062,.088)),j%3?green:ivy);
      }
    }
  });
}
const stoneTrim=new M(0xb39b7d,.0213),green=new M(0x647646,.0217),ivy=new M(0x385331,.0217);
function mainFloors(){
  // Full-height beams and exposed posts behind the vacant northern bays.
  // The southern first row has retained the opaque Malabar window film.
  for(const [j,[base,h]]of [[.968,4.63],[4.713,7.993],[8.103,11.332]].entries()){
    B(-.541,j?.447:1.067,base-.158,33.098,16.561,base,j?oak:hickory);
    if(!j)for(const [l,r]of [[-.54,8.138],[11.614,17.812],[19.602,33.106]])B(l,.412,base-.158,r,1.075,base,hickory);
    B(-.519,.415,h,33.037,16.57,h+.109,lit);
    for(const u of [3.664,7.812,11.917,15.947,20.108,24.446,28.721]){
      const m=j===1&&u>20?buff:light;
      B(u-.116,.342,h-.359,u+.116,16.53,h+.018,m);
      for(const t of [5.896,11.255]){
        B(u-.145,t-.161,base,u+.144,t+.154,h-.296,m);
        B(u-.239,t-.177,h-.414,u+.235,t+.188,h-.268,m);
      }
    }
    for(const [a,r]of [[.317,19.999],[20.257,32.879]]){
      const n=a<10?5:3;
      const m=a<10?returnWall:lit;
      B(a,9.744,base,r,9.81,h,m);
      for(let t=1;t<=8;t+=2){
        B(a,t-.009,h-.014,r,t+.011,h+.001,light);
        for(let i=0;i<n;i++){
          const u=div(i+.54,n,a,r);
          B(u-.57,t-.26,h-.051,u+.587,t+.241,h-.019,returnWall);
          B(u-.542,t-.236,h-.062,u+.559,t+.216,h-.047,j===0&&a<10&&i%2===0?ash:tubeWhite);
        }
      }
    }
    // Wall dividing the older southern range and its extension.
    B(19.883,.339,base,20.177,16.511,h,j===1?buff:light);
    // Open brick studio. Envelope and floor retained from the public
    // photographs. Locations of individual reformers are estimates.
    if(j===1)for(let m=0;m<12;m++){
      const u=21.027+1.855*(m%6),t=m<6?1.222:5.981;
      for(const x of [u-.334,u+.326]){
        B(x-.036,t,base+.257,x+.033,t+2.173,base+.35,alloy);
        for(const y of [t+.039,t+2.061])B(x-.027,y,base,x+.021,y+.08,base+.293,patina);
      }
      B(u-.313,t+.374,base+.314,u+.304,t+1.667,base+.418,iron);
      for(const x of [u-.203,u+.202])B(x-.049,t+.41,base+.403,x+.047,t+.585,base+.617,coal);
      tube([v(u-.324,t+2.042,base+.292),v(u-.322,t+1.946,base+.683),v(u+.32,t+1.946,base+.683),v(u+.329,t+2.042,base+.293)],.025,iron,7);
    }
    if(!j){
      // Preserve the reveal and the private interior stairs behind
      // the high sill. The public game threshold ends at the two gates.
      for(const [a,r]of [[8.129,11.627],[17.791,19.619]]){
        B(a,1.126,.204,r,1.226,1.051,iron);
        for(let i=0;i<5;i++)B(a+.014,1.232+.293*i,.887,r-.011,1.511+.293*i,1.041+.16*i,oak);
      }
      B(12.419,2.121,base,15.217,2.78,base+.735,gray);
      B(12.372,2.053,base+.708,15.267,2.861,base+.791,brindle);
    }
  }
}
function roofAndNorth(){
  // Main membrane falls gently to the rear. The north bays and the
  // south bays drain separately on either side of the tall party wall.
  const a=v(-.629,.228,11.948),b=v(20.083,.161,12.084),c=v(20.101,16.718,11.489),d=v(-.511,16.744,11.564);
  const e=v(33.198,.249,12.174),f=v(33.214,16.636,11.851);
  quad(a,b,c,d,roof);quad(b,e,f,c,flour);
  for(const [x,y]of [[a,b],[b,e],[c,d],[f,c]]){
    const p=y.sub(x);
    const n=Math.floor(p.len()/.982);
    for(let j=1;j<n;j++){
      const t=j/n;
      if(x===c||x===f)continue;
      const q=x.add(p.scale(t)),k=x===a?d.add(c.sub(d).scale(t)):c.add(f.sub(c).scale(t));
      beam(q.add(Z.scale(.006)),k.add(Z.scale(.006)),.032,.012,gauge,X);
    }
  }
  for(const x of [19.743,19.927]){
    B(x,.155,11.375,x+.208,16.667,12.433,brindle);
    B(x-.033,.144,12.412,x+.209,16.736,12.498,rock);
  }
  B(southEnd+.035,.117,12.301,-.354,16.699,12.513,stack);
  B(southEnd-.023,.167,12.497,-.329,16.736,12.564,gauge);
  B(32.941,.116,.061,33.202,16.728,12.534,brindle);
  B(32.989,.093,12.539,33.237,16.718,12.626,flour);
  B(-.504,8.09,12.473,-.161,9.169,12.914,dark);
  B(-.539,8.046,12.883,-.109,9.203,13.042,corbel);
  B(-.463,8.207,13.039,-.214,9.042,13.081,iron);
  // Ivy on the short northern return. Stems emerge from behind the
  // service cabinet, not in the narrow gap adjoining the apartment.
  B(32.911,-.287,.111,33.169,.058,1.414,alloy);
  B(32.921,-.302,1.369,33.18,.049,1.417,patina);
  const tones=[green,moss,ivy,new M(0x3d6437,.0217)];
  for(let i=0;i<21;i++){
    const phase=1.892*i;
    const start=v(33.164,-.047,.131),side=i>11;
    const dir=side?Y:X.scale(-1),front=side?X:Y.scale(-1);
    let p=start;
    for(let j=1;j<=35;j++){
      const depth=side?.177+.033*(i-11)*j*.297:.123+.049*i*j*.035;
      const q=start.add(dir.scale(depth+.102*Math.sin(phase+j*.579))).add(front.scale(.067+.024*Math.cos(phase+j))).add(Z.scale(j*.331));
      beam(p,q,.013,.011,green);
      for(let c=0;c<3;c++){
        const u=p.add(q.sub(p).scale(c/3)),h=(c===0?.053:-.033)*Math.sin(j+phase),r=.104+.041*Math.cos(phase+j*1.37);
        const s=u.add(dir.scale(r)).add(Z.scale(.087-h)),t=u.add(dir.scale(.097+h)).sub(Z.scale(.122)),z=u.add(dir.scale(r*.654)).add(front.scale(.047));
        tri(u,s,z,tones[(j+i+2*c)%4]);tri(u,z,t,tones[(j+i+c)%4]);
        tri(t,z,s,tones[(i+c)%4]);
      }
      p=q;
    }
  }
}

function fireStair(){
  const material=wet;
  function floor(a,b,y,d,h){
    B(a,y,h-.101,b,d,h-.043,patina);
    for(let x=a;x<b-.015;x+=.114)B(x,y,h-.053,Math.min(b,x+.106),d,h,wet);
    for(const t of [y,d])B(a,t-.037,h-.162,b,t+.031,h-.034,material);
  }
  function rail(a,b,t,z,h){
    if(Math.abs(a-b)<.011)return;
    const n=Math.ceil(Math.hypot(a-b,h-z)/.857);
    for(const q of [.461,.971])rod(v(a,t,z+q),v(b,t,h+q),.021,iron,7);
    for(let i=0;i<=n;i++){
      const u=div(i,n,a,b),s=div(i,n,z,h);
      B(u-.021,t-.019,s-.128,u+.018,t+.02,s+.981,iron);
    }
  }
  function flight(a,b,y,d,z,h,n){
    for(let j=0;j<n;j++){
      const u=div(j,n,a,b),s=div(j+1,n,a,b),f=div(j+1,n,z,h);
      B(Math.min(u,s)-.016,y,f-.043,Math.max(u,s)+.037,d,f,material);
      for(let i=1;i<5;i++){
        const p=div(i,5,u,s);
        B(p-.009,y+.012,f-.006,p+.01,d-.008,f+.008,alloy);
      }
    }
    for(const t of [y,d]){
      beam(v(a,t,z-.028),v(b,t,h-.034),.07,.162,patina,Y);
      rail(a,b,t,z+.052,h+.056);
    }
  }
  // First flight to the egress landing at u=12.7. Lower treads are
  // obscured in the aerial strips. Clear the service run under the
  // first overhead flight and protect the low return between stringers.
  floor(8.552,9.818,16.735,18.521,6.157);
  floor(12.73,14.193,16.667,18.591,3.556);
  floor(13.146,14.551,16.655,17.841,9.413);
  floor(8.477,9.771,16.71,17.597,3.243);
  flight(9.804,13.177,16.813,17.64,6.157,9.413,18);
  flight(12.746,9.762,17.733,18.547,3.556,6.157,15);
  // The lowest point cloud trace has a shallower rise. It confirms
  // a secondary landing, not an extra vertical flight to be guessed.
  beam(v(9.771,16.792,3.211),v(12.797,16.792,3.514),.147,.131,patina,Y);
  beam(v(9.771,17.542,3.211),v(12.797,17.542,3.514),.141,.131,patina,Y);
  for(let j=0;j<20;j++){
    const p=v(9.711+.1511*j,16.769,3.241+.01592*j);
    B(p.x,p.y,p.z-.067,p.x+.149,17.571,p.z,material);
  }
  for(const [l,r,t,h]of [[8.558,9.797,18.524,6.157],[12.73,14.195,18.593,3.556],[13.152,14.55,17.842,9.413],
   [8.486,9.769,17.599,3.243]])rail(l,r,t,h,h);
  rail(9.723,12.764,17.605,3.243,3.556);
  for(const [x,d,h]of [[8.562,18.504,6.158],[14.177,18.593,3.547],[14.547,17.839,9.395],[8.51,17.594,3.242]]){
    for(const f of [.45,.972])rod(v(x,16.764,h+f),v(x,d,h+f),.023,iron,8);
    for(let t=16.783;t<d-.083;t+=.639)rodZ(x,t,h-.065,h+.981,.022,iron,7);
    beam(v(x,16.561,h-1.225),v(x,d,h-.143),.084,.085,iron,X);
    beam(v(x,16.613,h-.12),v(x,d,h-.086),.078,.071,iron,X);
    B(x-.081,16.611,h-1.363,x+.102,16.834,h-.113,iron);
  }
}
function westFace(){
  const a=millLane[1],b=millLane[0];
  span(a,b,w=>{
    const holes=[],sills=[1.867,5.146,8.559];
    for(let j=0;j<8;j++)for(let i=0;i<3;i++){
      if([4,5].includes(j))continue;
      const x=w*(j+.5)/8;
      if(!i&&j===7){
        holes.push([x-1.186,x+1.19,.139,3.111]);
        frame(x-1.216,x+1.216,.041,.11,3.124,.106,.232,iron);
        B(x-1.154,.183,.104,x+1.152,.306,3.024,gauge);
        for(let g=0;g<23;g++)B(x-1.147,.153,.184+.119*g,x+1.149,.192,.216+.119*g,flour);
        B(x-1.327,-.121,3.204,x+1.416,.174,3.333,patina);
        continue;
      }
      for(const side of [-1,1]){
        const u=x+side*.877,l=u-.577,r=u+.578,z=sills[i],h=z+1.829;
        holes.push([l,r,z,h]);
        casing(l,r,.072,z,h,'lane',iron,2,j*3+i);
        roll(l-.018,r+.012,-.036,h+.005,h+.207,j);
      }
    }
    for(const [x,z]of [[9.178,6.157],[13.735,9.413],[13.361,3.556],[9.137,3.243]]){
      const u=33.2-x;
      holes.push([u-.47,u+.473,z,z+1.943]);
      B(u-.473,.12,z,u+.469,.338,z+1.943,patina);
      frame(u-.477,u+.476,.011,z-.017,z+1.956,.047,.151,iron);
      B(u-.202,.091,z+1.023,u+.244,.131,z+1.679,glass[4]);
      B(u-.347,.069,z+.832,u-.136,.145,z+.869,alloy);
      B(u-.513,-.11,z-.049,u+.518,.098,z+.016,wet);
    }
    masonry(0,w,.013,.249,.091,11.941,buff,holes);
    B(-.027,.047,11.816,w+.023,.304,12.057,stack);
    B(-.013,-.063,12.016,w+.048,.341,12.129,gauge);
  });
  for(const x of [4.737,23.689]){
    const y=millRearT(x)+.091;
    rodZ(x,y,.105,12.034,.063,wet,9);
    for(let i=0;i<6;i++)B(x-.077,y-.214,.646+i*1.803,x+.071,y+.079,.687+i*1.803,patina);
    rod(v(x,y,12.018),v(x,y-.392,12.082),.067,gauge,9);
  }
  fireStair();
}
export function mill(){
  section('14 McCaul · eight east bays, display windows and two gated entrances',eastern);
  section('south lane · segmental brick heads over the limestone basement',southFace);
  section('covered service doors and the outside steel fire escape',westFace);
  section('brick and beam storeys, party wall and raised parapet',()=>{mainFloors();roofAndNorth()});
}
