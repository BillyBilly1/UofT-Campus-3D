// 23–29 Irwin Avenue. A street-facing and a straight-on 25 Irwin MLS
// photograph show the handedness of the stepped driveways and painted
// metal caps, stone eyebrow lintels, balcony fluting and pierced bargeboards.
import { gableFace,pitchedSkin } from './pitched-skin.js';
import { B,M,v,quad,tri,panel,rod,span,plate,Z,zinc,oak,brass } from '../../axis-north/fabric.js';
import { rainPipe } from './st-luke-craft.js';
import { cooler,exhaust } from './assembly.js';
import { westIrwin,westIrwinOutline } from './irwin-west-site.js';
import { brick,red,stone,ashlar,shadow,oxide,patina,marine,white,ink,warm,glass,lens,slate,drive,door,lamp } from './irwin-west-stairs.js';
const curtain=new M(0xc1b6a2,.36),dark=new M(0x53494b,.37943),paint=new M(0x53686c,.411);
const weathered=new M(0x537c76,.452),clad=new M(0x759898,.442),felt=new M(0x594f4d,.0216);
const pale=new M(0xd9d5c2,.023),finished=new M(0x845d47,.349),ember=new M(0xf7dca4,1.277);
function lintel(x,r,h,rise,width,m,y=-.136){
  const arc=(i,z,d)=>v(x+r*(i/6-1),d,h+z+rise*(1-(i/6-1)**2));
  for(let j=0;j<12;j++){
    const p=arc(j,0,y),q=arc(j+1,0,y),a=arc(j,width,y),b=arc(j+1,width,y);
    quad(p,q,b,a,m);
    quad(q,p,arc(j,0,.188),arc(j+1,0,.188),ashlar);
    quad(a,b,arc(j+1,width,.137),arc(j,width,.137),m);
    if(j%3===0)rod(p,a,.008,stone,5);
  }
  for(const i of [0,12])quad(arc(i,0,y),arc(i,width,y),arc(i,width,.187),arc(i,0,.187),m);
}
function chamber(l,r,z,t,variant,depth=2.415){
  const x=(l+r)*.5;
  B(l,.081,z-.069,r,depth,z+.017,stone);
  B(l,.137,t-.021,r,depth,t+.092,pale);
  for(const u of [l,r])B(u-.029,.103,z,u+.034,depth,t,ashlar);
  panel(l,r,depth-.066,z,t,variant%3===1?dark:shadow);
  if(t-z<.831)return;
  if(variant%3===0){
    for(let j=0;j<7;j++){
      const u=l+.027+(r-l-.071)*j/7;
      B(u,.596+.017*(j%2),z+.036,u+(r-l)*.117,.648+.017*(j%2),t-.102,curtain);
    }
  }else{
    B(l+.066,depth-.972,z+.109,r-.066,depth-.211,z+.408,oak);
    B(l+.051,depth-1.022,z+.392,r-.053,depth-.18,z+.482,curtain);
    if(variant%2){
      B(x-.173,depth-.79,z+.487,x+.179,depth-.537,z+.703,finished);
      for(let i=0;i<4;i++)rod(v(x-.129+i*.089,depth-.722,z+.683),v(x-.092+i*.082,depth-.704,z+.896),.021,brass,5);
    }else{
      rod(v(x,depth-.674,z+.485),v(x,depth-.674,z+.861),.031,brass,7);
      rod(v(x,depth-.674,z+.851),v(x,depth-.674,z+1.026),.153,curtain,8,.078);
    }
  }
  B(x-.171,1.136,t-.077,x+.181,1.493,t-.007,variant%2?warm:pale);
}
function sash(x,r,z,t,no,fan=false){
  const l=x-r,b=x+r;
  chamber(l,b,z,t,no);
  panel(l,b,.159,z,t,glass);
  for(const u of [l,b])B(u-.043,.041,z,u+.044,.252,t,white);
  for(const h of [z+.037,t-.023])B(l-.039,.034,h-.037,b+.041,.224,h+.038,white);
  if(t-z>1.141)B(l,.057,z+(t-z)*.579,b,.216,z+(t-z)*.579+.044,white);
  B(l-.096,-.128,z-.092,b+.089,.285,z+.019,ashlar);
  if(fan)return;
  lintel(x,r+.113,t-.045,.096,.147,stone);
}
function oriel(e){
  const {bay:x,no}=e,r=1.246,a=x-r,b=x+r,steel=no===25?patina:no===29?weathered:oxide;
  chamber(a,b,3.488,4.965,no,2.947);
  B(a+.036,.039,2.837,b-.036,.179,3.489,marine);
  B(a,-.236,4.963,b,.227,5.231,stone);
  const side=[[a,.037],[x-.726,-.752],[x+.726,-.752],[b,.037]];
  const apex=(i,h,d)=>v(x+(side[i][0]-x)*(1.128-.176*d),side[i][1]-.077+.651*d,h);
  for(let i=0;i<3;i++){
    span(side[i],side[i+1],w=>{
      B(-.034,.007,2.728,w+.042,.198,3.582,white);
      B(.054,-.071,2.802,w-.045,.078,3.471,pale);
      B(.115,-.087,2.866,w-.109,.039,3.407,steel);
      for(const u of [0,w]){
        B(u-.043,.018,3.489,u+.059,.246,4.975,white);
        B(u-.046,-.034,2.736,u+.059,.198,3.576,white);
      }
      for(const h of [2.731,3.502,4.917])B(-.065,-.061,h-.068,w+.064,.332,h+.057,white);
      B(-.082,-.062,4.943,w+.083,.344,5.059,steel);
      panel(.046,w-.035,.136,3.56,4.974,glass);
      for(const h of [2.716,3.487,5.044])
        quad(v(0,.018,h),v(w,.018,h),v(w,.879,h),v(0,.879,h),h===3.487?oak:pale);
    });
    const low=k=>apex(k,5.047,0),middle=k=>apex(k,5.313,.596),high=k=>apex(k,5.834,1);
    const l=low(i),m=middle(i),h=high(i);
    quad(l,low(i+1),middle(i+1),m,steel);
    quad(m,middle(i+1),high(i+1),h,steel);
    for(let j=0;j<4;j++){
      const point=(f,k)=>f(k).add(f(k+1).sub(f(k)).scale(j*.25));
      rod(point(low,i),point(middle,i),.012,marine,5);
      rod(point(middle,i),point(high,i),.012,marine,5);
    }
    rod(l,low(i+1),.027,marine,7);
  }
  B(a-.084,-.189,5.806,b+.096,.207,5.89,marine);
  // A central timber bay with two angled side lights.
  B(a-.189,-.125,2.574,b+.182,.303,2.751,brick);
  for(let j=0;j<13;j++){
    const u=a-.133+j*.222;
    B(u,-.174,2.594,u+.103,.052,2.731,red);
  }
}
function fan(x,r,z,t,m,no){
  const h=t-r+.033;
  sash(x,r,z,h,no,true);
  for(let i=0;i<15;i++){
    const p=(j,s,d)=>v(x-(r+s)*Math.cos(j*Math.PI/15),d,h+(r+s)*Math.sin(j*Math.PI/15));
    tri(v(x,.151,h-.036),p(i,0,.151),p(i+1,0,.151),lens);
    quad(p(i,0,-.048),p(i+1,0,-.048),p(i+1,.158,-.048),p(i,.158,-.048),ashlar);
    quad(p(i,0,-.048),p(i,0,.196),p(i+1,0,.196),p(i+1,0,-.048),white);
    rod(p(i,0,-.061),p(i+1,0,-.061),.031,white,6);
    quad(p(i,0,.015),p(i+1,0,.015),v(p(i+1,0,.015).x,.015,t+.181),v(p(i,0,.015).x,.015,t+.181),m);
  }
  panel(x-r,x+r,1.917,h,t+.214,shadow);
  B(x-r,.118,t+.033,x+r,1.938,t+.164,stone);
}
function gable(e,w){
  const {bay:x,cap,no}=e,r=1.437,peak=cap,shoulder=8.711,m=no===23?brick:red;
  // The arched attic light is set into the projected front gable.
  const l=x-r,b=x+r;
  const head=peak-(peak-shoulder)*.429/r;
  for(const side of [-1,1]){
    const p=x+side*r,u=x+side*.429;
    gableFace(-side,v(p,.014,8.35),v(u,.014,8.35),v(u,.014,head),v(p,.014,shoulder),m);
    gableFace(-side,v(p,.014,shoulder),v(u,.014,head),v(u,.291,head),v(p,.294,shoulder),m);
  }
  B(x-.429,.018,8.361,x+.429,.331,8.591,m);
  fan(x,.429,8.588,9.813,m,no);
  B(x-.429,.017,9.979,x+.429,.338,head+.006,m);
  tri(v(x-.429,.014,head),v(x+.429,.014,head),v(x,.014,peak),m);
  for(const s of [-1,1]){
    const p=x+s*r,u=x+s*1.528;
    B(p-.071,-.038,8.335,p+.067,.314,8.836,brick);
    pitchedSkin(v(x,-.319,peak+.042),v(u,-.319,shoulder),v(u,3.819,shoulder+.929),v(x,3.819,peak+.042),slate,marine);
    const a0=v(x,3.818,peak),a1=v(u,3.818,shoulder+.91),a2=v(x,3.818,shoulder+.912);
    if(s>0)tri(a0,a1,a2,m);
    else tri(a0,a2,a1,m);
    gableFace(s,v(u,-.324,shoulder),v(x,-.324,peak+.046),v(x,-.324,peak-.219),v(u,-.324,shoulder-.219),oxide);
    rod(v(u,-.352,shoulder+.048),v(x,-.352,peak+.088),.057,patina,7);
    rod(v(u,-.357,shoulder-.121),v(x,-.357,peak-.081),.036,marine,6);
    const a=v(x,-.271,peak-.427),b=v(u,-.271,shoulder-.396);
    rod(a,b,.036,white,7);
    for(let i=0;i<10;i++){
      const h=a.add(b.sub(a).scale(i*.1)),j=a.add(b.sub(a).scale((i+1)*.1));
      const mid=h.add(j.sub(h).scale(.5)).sub(Z.scale(.119+i%2*.046));
      rod(h,mid,.019,white,5);rod(mid,j,.019,white,5);
      if(i===1||i===3)rod(mid,mid.sub(Z.scale(.16)),.024,white,6);
    }
    B(p-.202,-.398,8.281,p+.198,.344,8.608,oxide);
    B(p-.236,-.429,8.534,p+.231,.376,8.696,marine);
    for(let i=0;i<3;i++)B(p-.158-i*.03,-.274-i*.037,7.993+i*.107,p+.158+i*.03,.178,8.095+i*.107,ashlar);
  }
  rod(v(x,-.292,peak-.428),v(x,-.292,peak-.896),.041,pale,8);
  rod(v(x,-.293,peak-.914),v(x,-.293,peak-.723),.069,white,8,.027);
}
function front(e){
  const {line,bay:x,door:u,no,rise,count,base}=e,top=base+count*rise;
  span(...line,w=>{
    const m=no===25||no===29?red:brick,cut=x+1.439;
    const wall=(l,r,z,t)=>{if(r-l>.003&&t-z>.003)B(l,.015,z,r,.357,t,m);};
    drive(e,w);door(e);
    wall(0,x-1.267,.118,2.751);wall(x+1.266,cut,.119,2.751);
    wall(0,x-1.234,2.716,5.852);wall(x+1.242,cut,2.714,5.851);
    wall(x-1.247,x+1.253,5.111,5.901);
    oriel(e);
    const a=u-.513,b=u+.518;
    wall(cut,a,.126,8.713);wall(b,w,.122,8.708);
    wall(a,b,.125,top);
    lintel(u,.674,top+2.327,.142,.191,stone);
    if(no===23){
      // The entrance of the eastern end house sits below its neighbours.
      // A second light fills the space above the short lower vestibule.
      wall(a,b,top+2.428,3.553);
      sash(u,.409,3.553,4.468,no);
      wall(a,u-.399,3.538,4.473);wall(u+.398,b,3.538,4.478);
      wall(a,b,4.458,6.084);
    }else wall(a,b,top+2.428,6.084);
    wall(0,cut,5.856,6.018);
    const panes=[x-.491,x+.491];
    wall(0,x-.859,6.012,8.496);
    wall(x-.108,x+.111,6.012,8.467);
    wall(x+.86,cut,6.012,8.479);
    for(const c of panes){
      sash(c,.374,6.025,7.686,no===25?25:no+1);
      wall(c-.384,c+.383,7.684,8.541);
      lintel(c,.521,7.693,.106,.163,ashlar);
    }
    // The narrow light over the door occupies the lower side of the slope.
    const q=.412;
    wall(a,u-q,6.074,7.464);wall(u+q,b,6.074,7.452);
    wall(a,b,7.445,8.627);
    sash(u,q,6.071,7.449,no);
    B(cut-.024,-.103,8.361,w+.034,.235,8.637,cornice);
    for(const s of [-1,1])B(x+s*1.378-.061,-.053,2.783,x+s*1.378+.057,.115,8.179,m);
    rainPipe(cut+.048,.219,8.694,-.128,.01,ink);
    const l=x-1.425,bay=x+1.422;
    wall(0,l,8.332,8.692);wall(bay,w,8.348,8.68);
    gable(e,w);
    quad(v(0,-.091,8.654),v(w,-.091,8.654),v(w,3.236,10.371),v(0,3.236,10.371),slate);
    B(0,3.116,9.903,w,3.372,10.456,paint);
    for(const p of [0,w])tri(v(p,.015,8.619),v(p,3.288,8.604),v(p,3.288,10.397),m);
  });
}
const cornice=new M(0x464847,.451);
function rear(e){
  const {back,no}=e;
  span(...back,w=>{
    const n=w>5.122?3:2;
    for(let j=0;j<3;j++){
      const z=.16+3.014*j;
      for(let i=0;i<n;i++){
        const a=i*w/n,b=(i+1)*w/n,x=(a+b)*.5;
        const r=Math.min(.556,(b-a)*.306);
        B(a,.015,z,x-r,.316,z+3.036,brick);
        B(x+r,.014,z,b,.339,z+3.045,brick);
        const base=z+(!j&&!i?.19:.822),head=z+2.633;
        B(x-r,.016,z,x+r,.336,base,brick);
        if(j===0&&i===0){
          chamber(x-r,x+r,base,head,2);
          B(x-r,.071,base,x+r,.242,base+.714,ink);
          panel(x-r,x+r,.141,base+.71,head,glass);
          for(const u of [x-r,x+r])B(u-.058,.076,base,u+.061,.198,head,oxide);
          B(x-r,.042,head-.074,x+r,.221,head+.091,oxide);
          B(x-r-.041,-.391,.153,x+r+.047,.197,base,stone);
        }else sash(x,r,base,head,no+i+j);
        B(x-r,.018,head,x+r,.331,z+3.046,red);
      }
    }
    B(0,.022,9.189,w,.362,10.156,brick);
    B(-.04,-.093,10.012,w+.021,.402,10.227,marine);
    rainPipe(.087,.293,10.044,-.149,.024,ink);
    for(const u of [w*.234,w*.814])for(const z of [3.162,6.192]){
      B(u-.277,-.204,z-.221,u+.284,-.042,z+.064,ink);
      for(let j=0;j<4;j++)B(u-.246,-.228,z-.178+j*.054,u+.239,-.172,z-.158+j*.054,paint);
    }
    if(no===25||no===23){
      B(.117,-.775,6.223,w-.078,-.023,6.362,paint);
      for(let j=0;j<21;j++){
        const u=.191+(w-.382)*j/20;
        rod(v(u,-.686,6.223),v(u,-.686,7.286),.015,marine,6);
      }
      rod(v(.142,-.686,7.274),v(w-.117,-.686,7.274),.035,marine,7);
    }
  });
}
// Only the short stepped and end returns pass through the municipal
// face iterator. All opening positions are specified by individual home.
export function irwinGables(f,z,h){
  if(Math.abs(f.n.x)<.85)return;
  f.ledge(-.021,f.width+.018,.07,8.693,-.292,.007,brick);
  const low=f.width>6?3.26:Math.min(3.011,f.width);
  if(f.width>4){
    // The front of each end wall is the more northerly endpoint,
    // regardless of how the survey segments were wound.
    const frontAtStart=f.at(0,0).y>f.at(f.width,0).y;
    const left=frontAtStart?low:0,right=frontAtStart?f.width:f.width-low;
    f.ledge(left,right,8.696,10.145,-.271,.014,brick);
    f.ledge(left-.024,right+.029,10.074,10.228,-.307,.104,marine);
    for(let j=1;j<5;j++)f.ledge(j*f.width/5-.127,j*f.width/5+.124,.167,8.127,-.058,.094,red);
  }
}
export function irwinCaps(){
  westIrwin.forEach(front);westIrwin.forEach(rear);
  const retreat=([x,y])=>[x+.051,y-3.116];
  const frontLine=westIrwin.slice().reverse().flatMap(({line:[a,b]})=>[retreat(b),retreat(a)]);
  plate([...frontLine,...westIrwinOutline.slice(8)],10.127,felt);
  // Exposed east return facing the narrow path to St Joseph.
  span([1458.59,202.07],[1458.41,213.14],w=>{
    B(.013,-.093,.121,w,.027,.708,stone);
    for(const u of [1.322,4.867,8.137]){
      B(u-.254,-.159,.86,u+.257,.083,1.201,ink);
      for(let j=0;j<5;j++)B(u-.213,-.196,.891+.056*j,u+.229,-.147,.917+.056*j,paint);
    }
    B(3.211,-.173,1.42,3.788,.051,2.129,paint);
    for(const u of [3.328,3.673])rod(v(u,-.115,.341),v(u,-.115,1.556),.036,zinc,6);
    rainPipe(w-.516,.161,8.528,-.144,.02,ink);
  });
  for(const [x,y]of [[1444.121,210.073],[1449.462,207.787],[1454.693,206.602]]){
    B(x-.916,y-.931,10.112,x+.942,y+.917,10.356,white);
    B(x-.824,y-.848,10.354,x+.839,y+.868,10.377,shadow);
    quad(v(x-.807,y-.823,10.387),v(x+.819,y-.823,10.387),v(x+.819,y+.822,10.439),v(x-.807,y+.822,10.439),glass);
    for(const u of [x-.851,x,x+.866])B(u-.028,y-.889,10.374,u+.024,y+.891,10.452,zinc);
  }
  for(const [x,y]of [[1446.225,211.63],[1450.307,205.044],[1456.875,207.612]])exhaust(x,y,10.113,.106,.451);
  cooler(1439.464,209.781,10.126,.884,.956,.731,1);
}
