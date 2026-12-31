
// St George the Martyr. The roofs of the chapel, hall and the older
// house are measured at different heights in Planning 2954. Preserve the
// recessed western court. English-bond buff brick for the chapel, darker
// Victorian masonry and a truncated hip for the north house.
import {
  M,B,X,Y,Z,v,pi,tau,quad,tri,face,panel,place,group,span,emitter,
  rod,rodZ,beam,plate,slab,rim,frame,rect,div,mix,text,flasher,rainpipe,
  tube,onyx,highGlass,black,clear,zinc,lead,alloy,ash,stone,shell,cream,sill,
  iron,brass,snow,ivory,warmWall,lamp,rubber,oak,cedar,walnut,pine,granite,
} from './craft.js';
import {naveRoof,hallRoof,houseRoof} from './george-roofs.js';
import {courtyard,porch} from './george-court.js';
import {chapel,parish,rectory,parishPosts} from './george-plan.js';
const buff=new M(0xb8a482,.0215),limestone=new M(0xb5ad9a,.0212),
  whiteBrick=new M(0xc0ae94,.0215),brown=new M(0x966948,.0215),
  weather=new M(0x978265,.0215),cap=new M(0xbdb29f,.0212),
  slate=new M(0x616060,.0213),blackTin=new M(0x474644,.416),
  green=new M(0x34443d,.0218),pale=new M(0xe0d8c9,.0218),
  crimson=new M(0x7e3230,.0218),bronze=new M(0x5b4631,.491),
  timber=new M(0x9e5227,.0218),warm=new M(0xba7238,.0218),
  tint=new M(0x80949c,-8),dark=new M(0x393235,.37922),dusk=new M(0x645342,.37918),
  bed=new M(0x383940,.0213),lip=new M(0xb6afa5,.438),rust=new M(0xad462d,.41),
  beige=new M(0xd3b982,.0212),teal=new M(0x46676c,-7),red=new M(0x914444,-7),
  paleGlass=new M(0xae9f7e,-8),wood=new M(0x845132,.0218),
  cant=new M(0x977f65,.0212),aged=new M(0x946848,.0215),coal=new M(0x434138,.387);
function sides(a,b,z,h,m=buff,d=.458){
  if(b-a>.001&&h-z>.001)B(a,m===buff?.021:m===aged?.041:.032,z,b,d,h,m);
}
function mullioned(a,b,z,h,kind,j=0){
  const m=kind===0?crimson:kind===1?pale:green;
  B(a-.072,-.138,z-.111,b+.067,.151,z,cap);
  B(a-.056,-.037,h,b+.073,.153,h+.071,weather);
  frame(a,b,.088,z,h,.059,.115,m);
  const n=kind===0?1:2,t=kind===0?6:kind===1?5:4;
  for(let k=0;k<n;k++){
    const x=div(k,n,a+.052,b-.054),u=div(k+1,n,a+.052,b-.054);
    if(k)B(x-.027,.096,z+.041,x+.029,.193,h-.047,m);
    for(let l=0;l<t;l++){
      const y=div(l,t,z+.057,h-.048),p=div(l+1,t,z+.056,h-.051);
      const s=kind===0?[red,tint,paleGlass,teal,tint][(k+l+j)%5]:kind===1?tint:highGlass;
      panel(x,u,.157,y,p,s);
      if(l)B(x,.112,y-.021,u,.173,y+.018,m);
    }
  }
  panel(a,b,1.073,z,h,j%3?dark:dusk);
  B(a,.234,z,b,1.184,z+.027,stone);
  for(let x of [a,b])face(v(x,.178,z),Y.scale(.922),Z.scale(h-z),limestone);
  if(kind===2)B(a+.082,.217,h-.717,b-.075,.243,h-.077,cream);
  else if(j%2===0)B(a+.083,.789,h-.442,b-.083,.812,h-.38,lamp);
}
function ogive(x,r,z,h,tier=0){
  const y=.076,base=h-r*1.387;
  const pt=(s,u,w,d)=>v(x+s*((1.468*r+w)*Math.cos(u*Math.acos(.468*r/(1.468*r+w)))-.468*r),d,
    base+(1.468*r+w)*Math.sin(u*Math.acos(.468*r/(1.468*r+w))));
  for(let side of [-1,1]){
    let a=x+side*r,b=a+side*.131;
    B(Math.min(a,b)-.011,-.084,z-.012,Math.max(a,b)+.011,.137,base+.023,weather);
    const mark=side>0?x+r-.07:x-r+.02;
    B(mark,.062,z,mark+.053,.197,base+.041,tier===0?crimson:green);
    for(let i=0;i<9;i++){
      const s=i/9,t=(i+1)/9,p=pt(side,s,0,y),q=pt(side,t,0,y),a=pt(side,s,.161,-.082),b=pt(side,t,.161,-.082);
      const c=pt(side,s,0,-.082),d=pt(side,t,0,-.082);
      if(side>0){quad(c,a,b,d,i%2?weather:limestone);quad(p,c,d,q,cap);tri(v(x,y,base),p,q,tint);}
      else{quad(c,d,b,a,i%2?weather:limestone);quad(q,d,c,p,cap);tri(v(x,y,base),q,p,tint);}
      const u=side>0?b:a,v0=side>0?a:b;
      quad(u,v0,v(v0.x,-.082,h+.244),v(u.x,-.082,h+.244),buff);
      beam(p,q,.037,.041,tier===0?crimson:green,Y);
    }
  }
  panel(x-r,x+r,.152,z,base,teal);
  B(x-.032,.069,z,x+.031,.193,h-.035,crimson);
  for(let k=1;k<5;k++){
    const s=div(k,5,z,base);
    B(x-r,.069,s-.022,x+r,.168,s+.024,crimson);
  }
  B(x-r-.092,-.15,z-.146,x+r+.091,.196,z,cap);
  panel(x-r,x+r,1.186,z,h,dark);
  B(x-.21,.404,z+.103,x+.22,.739,z+.213,oak);
}
function chapelLong(w,side){
  const n=side===1?7:w<6?2:3;
  const margin=side===1?1.423:1.112;
  sides(0,w,.154,1.034,buff);sides(0,w,4.444,5.282,whiteBrick);
  B(-.031,-.11,.222,w+.042,.278,.493,limestone);
  sides(0,margin,1.032,4.452);sides(w-margin,w,1.032,4.461);
  for(let j=0;j<n;j++){
    const a=div(j,n,margin,w-margin),b=div(j+1,n,margin,w-margin),x=(a+b)*.5;
    if(!side&&j>0&&j<5){sides(a,b,1.021,4.454);continue;}
    const m=j%3,r=m===0?.467:.412;
    sides(a,x-r,1.029,4.472);sides(x+r,b,1.029,4.467);
    if(j%3===1){
      sides(x-r,x+r,1.024,1.649);sides(x-r,x+r,3.943,4.479);
      mullioned(x-r,x+r,1.644,3.943,0,j);
    }else{
      ogive(x,r,1.032,4.187,j%2);
      sides(x-r,x+r,4.182,4.459);
    }
    B(a-.136,-.163,.29,a+.132,.036,4.982,buff);
    B(a-.164,-.217,4.938,a+.162,.025,5.017,limestone);
    B(a-.174,-.252,.399,a+.173,.057,.541,cap);
    if(j===0||j===n-1)rainpipe(a+.224,-.144,.286,5.227,.048,blackTin);
  }
  B(-.11,-.185,5.023,w+.128,.274,5.273,pale);
  B(-.151,-.322,5.157,w+.169,.193,5.291,blackTin);
}
function gable(w,z,h,m,main=false){
  const y=.014;
  tri(v(0,y,z),v(w,y,z),v(w/2,y,h),m);
  for(let side of [-1,1]){
    const q=v((side+1)*w*.5,-.143,z),p=v(w*.5,-.143,h);
    beam(q,p,.237,.15,pale,Y);
    beam(q.add(v(side*.03,-.04,.109)),p.add(v(0,-.039,.125)),.191,.082,slate,Y);
  }
  if(main){
    B(w/2-.087,-.199,z+.44,w/2+.087,.037,h-.759,rust);
    B(w/2-.824,-.202,h-1.767,w/2+.831,.031,h-1.592,rust);
    B(w/2-.028,-.214,z+.467,w/2+.033,-.182,h-.796,crimson);
  }
}
function westEnd(w){
  const x=w-1.914,r=.641;
  sides(0,w,.108,1.319);sides(0,w,4.469,5.287,buff);
  sides(0,x-r,1.312,4.471);sides(x+r,w,1.313,4.477);
  ogive(x,r,1.31,4.463,1);
  for(let u of [.468,w-.473]){
    B(u-.119,-.227,.099,u+.122,.186,5.238,buff);
    rainpipe(u+.183,-.207,.35,5.228,.046,lead);
  }
  gable(w,5.193,9.2,buff,true);
}
function chapelWing(){
  const [a,b,c,d,e,f,g,h]=chapel;
  span(a,b,w=>chapelLong(w,1));
  span(b,c,w=>{
    sides(0,w,.147,1.381);
    for(let j=0;j<3;j++){
      const a=div(j,3,0,w),b=div(j+1,3,0,w),x=(a+b)*.5;
      sides(a,x-.425,1.363,4.329);sides(x+.425,b,1.363,4.329);
      mullioned(x-.425,x+.425,1.38,4.312,0,j);
    }
    sides(0,w,4.309,5.282);
    B(-.126,-.213,5.119,w+.135,.216,5.302,pale);
  });
  span(c,d,w=>chapelLong(w,0));
  span(g,h,w=>chapelLong(w,0));
  span(h,a,westEnd);
  span(d,e,w=>service(w,5.241,1));
  span(e,f,w=>service(w,5.231,3));
  span(f,g,w=>service(w,5.225,1));
  B(642.343,-1286.492,.142,665.131,-1275.278,5.141,dark);
  B(649.751,-1276.082,.162,659.601,-1270.071,5.102,dusk);
  B(648.604,-1274.649,5.029,660.554,-1268.817,5.198,slate);
  rim([d,e,f,g],5.148,5.336,.117,lip);
  naveRoof();
}
function service(w,h,n){
  const top=Math.min(h-.521,3.984);
  sides(0,w,.14,1.063);sides(0,w,top,h);
  if(!n||w/n<1.06)sides(0,w,1.058,top);
  else for(let j=0;j<n;j++){
    const a=div(j,n,0,w),b=div(j+1,n,0,w),c=(a+b)/2;
    sides(a,c-.431,1.058,top);sides(c+.431,b,1.057,top);
    mullioned(c-.433,c+.433,1.071,top,1,j);
  }
  B(-.076,-.167,h-.148,w+.064,.257,h+.039,pale);
  B(-.106,-.226,h-.074,w+.087,.247,h+.071,slate);
}
function parishHall(){
  const high=[[620.566,-1265.643],[632.56,-1265.672],[632.53,-1279.702],
    [641.082,-1279.715],[641.119,-1257.488],[620.578,-1257.438]];
  for(let [i,a]of parish.entries()){
    const b=parish[(i+1)%parish.length];
    span(a,b,w=>{
      if(i===17)porch(w);
      else if([16,18].includes(i))service(w,3.719,i===16?4:0);
      else if(w>2.33&&![0,6,10,11,12,13,14].includes(i))service(w,2.831,Math.floor(w/2.617));
      else sides(0,w,.142,2.838,buff);
    });
  }
  for(let [x,y]of parishPosts){
    B(x-.103,y-.114,.183,x+.119,y+.107,3.447,pale);
    B(x-.211,y-.173,.129,x+.198,y+.218,.372,limestone);
    B(x-.142,y-.161,3.279,x+.171,y+.146,3.547,cap);
  }
  slab([...parish.slice(0,17),[641.092,-1279.708],parish.at(-1)],2.68,2.844,whiteBrick,slate);
  // Recessed ground-floor galleries follow the measured lower plan.
  // Upper west wall overhangs the arcade. Keep the central court open.
  const westWalk=[[634.119,-1279.701],[634.146,-1264.074]];
  const northWalk=[[622.461,-1264.046],[626.761,-1264.059],[626.761,-1262.76],[632.557,-1262.772]];
  for(const run of [westWalk,northWalk]){
    for(let i=1;i<run.length;i++){
      const p=run[i-1],q=run[i];
      span(i===1&&run===westWalk?q:p,i===1&&run===westWalk?p:q,w=>{
        if(w<2.21)return;
        const n=Math.max(2,Math.round(w/2.217)),z=.592,h=2.519;
        B(0,-.103,.269,w,.093,z,limestone);
        B(0,-.184,h,w,.122,2.771,cap);
        for(let i=0;i<n;i++){
          const a=i*w/n+.221,b=(i+1)*w/n-.211;
          B(a-.11,-.163,z-.018,b+.114,-.047,h+.046,weather);
          frame(a,b,-.243,z,h,.047,.121,pale);
          for(let j=0;j<3;j++){
            const x=div(j,3,a+.043,b-.042),t=div(j+1,3,a+.043,b-.042);
            panel(x,t,-.194,z+.041,h-.038,j%2?teal:tint);
            B(x-.017,-.233,z+.02,x+.018,-.144,h-.036,pale);
          }
          B(a,-.228,1.903,b,-.144,1.943,pale);
          B(a-.161,-.337,.529,b+.163,-.119,.601,limestone);
          const x=i*w/n;
          B(x-.109,-.286,.186,x+.111,.055,2.667,buff);
        }
      });
    }
  }
  for(let [a,b,n] of [[high[0],high[1],5],[high[1],high[2],6],[high[5],high[0],3]]){
    span(a,b,w=>{
      B(-.013,.012,2.561,w+.015,1.921,2.742,cap);
      B(-.029,-.071,2.52,w+.049,.186,2.624,weather);
      for(let j=0;j<=n;j++){
        const x=div(j,n,.146,w-.153);
        B(x-.136,-.031,.118,x+.139,.291,2.562,buff);
        B(x-.158,-.085,.154,x+.182,.322,.457,limestone);
        B(x-.176,-.097,2.318,x+.184,.333,2.517,cap);
      }
    });
  }
  // Keep the shallow arcade over the entrances open instead of
  // extending the wall of the upper hall into the side yard.
  B(620.624,-1265.322,.136,622.411,-1264.912,.442,limestone);
  B(622.594,-1261.167,.168,629.811,-1258.826,2.612,dusk);
  B(635.591,-1279.143,.197,640.663,-1264.451,2.622,dusk);
  B(635.771,-1283.886,.192,640.784,-1280.071,3.451,dark);
  for(let [i,a]of high.entries()){
    const b=high[(i+1)%high.length];
    span(a,b,w=>{
      const n=[5,5,3,7,6,2][i];
      sides(0,w,2.643,3.051,whiteBrick);
      sides(0,w,5.02,5.574,whiteBrick);
      for(let j=0;j<n;j++){
        const x=div(j,n,0,w),u=div(j+1,n,0,w),c=(x+u)*.5;
        if((i===1&&j%2===1)||i===4&&j<4){sides(x,u,3.041,5.069,whiteBrick);continue;}
        sides(x,c-.341,3.041,5.054,whiteBrick);sides(c+.342,u,3.041,5.047,whiteBrick);
        mullioned(c-.342,c+.342,3.044,5.027,1,j);
        B(c-.389,-.046,5.017,c+.397,.066,5.149,cap);
      }
      {
        B(-.081,-.094,5.381,w+.089,.412,5.562,pale);
        B(-.106,-.169,5.463,w+.103,.434,5.611,blackTin);
      }
    });
  }
  for(let p of [[620.581,-1265.719,632.583,-1257.417],[632.564,-1279.728,641.099,-1257.472]]){
    B(p[0]+.768,p[1]+.719,2.714,p[2]-.743,p[3]-.723,5.404,dark);
  }
  hallRoof(high);
  courtyard();
  // A freestanding directory marks the route. The older Music Gallery
  // sign is not current evidence and has deliberately not been written.
  place(v(629.116,-1286.441),v(.9936,.1127),()=>{
    for(let x of [-.798,.797])B(x-.039,-.055,.114,x+.038,.061,1.599,wood);
    B(-.914,-.102,.717,.905,.037,1.597,whiteBrick);
    frame(-.913,.912,-.139,.721,1.596,.051,.057,brown);
    text('ST GEORGE',0,-.118,1.337,1.388,.208,coal);
    text('BY THE GRANGE',0,-.12,1.068,1.479,.171,coal);
  });
}
function rectoryWing(){
  for(let [i,a]of rectory.entries()){
    const b=rectory[(i+1)%rectory.length];
    span(a,b,w=>{
      const n=[2,0,3,3,2,1,7,3][i];
      if(n){
        for(const [x,t]of i===2?[[0,w*.5-.831],[w*.5+.831,w]]:[[0,w]]){
          sides(x,t,.162,1.103,brown);
          B(x,-.127,.874,t,.047,1.1,cant);
        }
        for(let j=0;j<n;j++){
          const a=div(j,n,0,w),b=div(j+1,n,0,w),c=(a+b)*.5;
          const front=i===2&&j===1;
          const r=front?.83:.576;
          sides(a,c-r,1.076,7.871,aged);
          sides(c+r,b,1.076,7.871,brown);
          if(front){
            B(c-r,.074,.318,c+r,.271,3.338,green);
            frame(c-r,c+r,-.05,.323,3.341,.098,.174,pale);
            panel(c-.512,c+.518,.014,1.843,3.127,tint);
            B(c-.027,-.038,1.837,c+.033,.056,3.197,green);
            B(c-.52,-.019,2.433,c+.523,.067,2.496,green);
            for(let x of [c-.406,c+.412])frame(x-.262,x+.253,-.034,.587,1.635,.061,.049,wood);
            B(c-1.129,-.776,3.179,c+1.122,.213,3.364,slate);
            sides(c-r,c+r,3.324,4.812,brown);
          }else {
            sides(c-r,c+r,1.027,1.623,brown);
            mullioned(c-r,c+r,1.626,3.931,2,i+j);
            sides(c-r,c+r,3.917,4.857,aged);
          }
          sides(c-r,c+r,4.803,5.126,brown);
          mullioned(c-r,c+r,5.103,7.051,2,i+3);
          sides(c-r,c+r,7.033,7.912,brown);
          for(let z of [3.913,7.033]){
            if(front&&z<4)continue;
            for(let k=0;k<9;k++){
              const x=div(k,9,c-r-.097,c+r+.097);
              B(x,-.083,z-.011,x+(2*r+.184)/9,.074,z+.213+.091*Math.cos((k-4)*.359),k===4?cap:weather);
            }
          }
        }
      }else sides(0,w,.117,7.91,brown);
      B(-.126,-.166,7.693,w+.125,.224,7.923,limestone);
      B(-.211,-.259,7.869,w+.19,.312,8.043,slate);
      if(w>5.29){
        rainpipe(.132,-.172,.211,8.044,.048,lead);
        for(let x=.221;x<w-.176;x+=.449)B(x-.067,-.218,7.538,x+.069,.025,7.792,cap);
      }

    });
  }
  B(617.719,-1253.261,.142,630.113,-1244.846,7.853,dark);
  slab(rectory,7.824,8.003,brown,slate);
  houseRoof();
}
export function stGeorge(){
  group('St George / new nave and pointed west gable');
  chapelWing();
  group('St George / hall, worship doors and recessed porch');
  parishHall();
  group('St George / brick house and truncated hip');
  rectoryWing();
}
