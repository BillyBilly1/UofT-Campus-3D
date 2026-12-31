// 455 Dundas West, upper N.B. salon. The northerly wall has the
// existing projecting sign and upper MASSAGE light in core/city.js.
// Place the folding grille on the east, viewer left. The lower door
// is closed at grade; no lower-storey depth was surveyed.
import {B,front,pole,rod,tile} from '../core/geometry.js';
import {M,block} from '../../../engine/geometry/context.js';
import {V} from '../../../engine/geometry/math.js';
import {section} from './china-blocks.js';
import {Room,glazing} from './interiors.js';
import {dundasFixtures} from './dundas-fixtures.js';
import {letters} from '../spadina-south/kit.js';
import {salonFlight,nbDoor,nbGate} from '../../../simulation/chinatown/thresholds.js';
const navy=new M(0x182134,.25),shale=new M(0x343f51,.37),milk=new M(0xe1ded4,.22),
  blue=new M(0x41526a,.376),edge=new M(0x232126,.36),steel=new M(0x939797,.42),
  clay=new M(0x8f4231,.0214),brick=new M(0x73322a,.0215),mortar=new M(0x4f433c,.0214),
  wood=new M(0x815842,.0218),glow=new M(0xffedcd,1.48);
const [l,r,toe,door,count,run,base,rise]=salonFlight;
const top=nbDoor.z,ceiling=4.077;
function steps(){
  for(let i=0;i<count;i++){
    const y=toe-run*i,z=base+(i+1)*rise,end=i===count-1?door:y-run;
    B(l,end,.111,r,y,z-.035,brick);
    B(l,end,z-.035,r,y,z,mortar);
    const n=i===count-1?4:1;
    for(let j=0;j<10;j++){
      const u=l+(r-l)*j/10,v=u+(r-l)/10;
      for(let k=0;k<n;k++){
        const d=y-(y-end)*k/n;
        B(u+.003,d-(y-end)/n+.004,z-.022,v-.003,d-.003,z,clay);
      }
      B(u+.005,y-.012,z-rise+.018,v-.005,y+.002,z-.041,clay);
    }
    B(l+.016,y-.038,z-.016,r-.016,y+.003,z+.003,steel);
  }
  for(const x of [l+.069,r-.069]){
    const start=toe-.092,finish=start-(count-1)*run;
    for(let j=0;j<count;j++){
      const z=base+(j+1)*rise,d=start-run*j;
      pole(x,d,z,z+.923,j%4?.019:.034,blue,7);
      if(j%4===0)pole(x,d,z,z+.037,.067,steel,8);
      if(j)rod(new V(x,d,z+.145),new V(x,d+run,z+.145-rise),.014,blue,6);
    }
    for(const h of [.548,.924]){
      rod(new V(x,start,base+rise+h),new V(x,finish,top+h),h>.8?.034:.022,blue,8);
      rod(new V(x,finish,top+h),new V(x,door+.098,top+h),h>.8?.034:.022,blue,8);
    }
    for(const d of [finish-.421,door+.097])pole(x,d,top,top+.926,.029,blue,7);
    block(x-.036,door,x+.036,toe-.029);
  }
}
function folding(){
  const a=125.93,b=127.512,grille=nbGate.y;
  B(r,-18.46,.112,a,-15.221,2.475,brick);
  B(b,-18.46,.112,127.8,-15.219,ceiling,brick);
  B(a,-18.477,.073,b,-16.235,2.444,edge);
  B(a,-16.241,.073,b,-15.216,.15,mortar);
  B(a,-18.47,2.411,b,-15.221,2.584,shale);
  const mid=(a+b)*.5;
  front(mid,-16.191,.198,b-a-.054,2.118,glazing(),-1);
  for(const x of [a+.052,b-.052,mid+.088])
    B(x-.051,-16.233,.153,x+.051,-16.123,2.402,blue);
  for(const z of [.241,1.327,2.198])
    B(a,-16.219,z,b,-16.111,z+.064,blue);
  for(const x of [a+.061,b-.061])B(x-.039,-16.148,.161,x+.039,-15.246,2.418,edge);
  for(let i=0;i<=10;i++){
    const x=a+.073+i*(b-a-.146)/10;
    pole(x,grille,.163,2.356,.012,steel,5);
    if(i===10)continue;
    for(let k=0;k<4;k++){
      const z=.171+.541*k,u=x+(b-a-.146)/10;
      rod(new V(x,grille+.017,z),new V(u,grille+.017,z+.539),.009,shale,5);
      rod(new V(u,grille+.022,z),new V(x,grille+.022,z+.539),.009,shale,5);
    }
  }
  B(mid-.043,grille-.035,.166,mid+.037,grille+.049,2.351,shale);
  B(mid-.062,grille+.016,1.181,mid+.069,grille+.063,1.254,steel);
  B(a-.011,-15.922,2.345,b+.024,-15.753,2.421,blue);
  B(mid-.31,-15.656,2.342,mid+.309,-15.506,2.422,glow);
  for(const p of [a-.067,b+.068])B(p-.051,-15.341,2.576,p+.051,-15.217,ceiling,shale);
  front(mid,-15.316,2.582,b-a+.118,1.452,glazing(),-1);
  B(a-.079,-15.324,2.592,b+.08,-15.21,2.648,steel);
  B(mid-.034,-15.319,2.598,mid+.034,-15.228,ceiling,blue);
  block(r,-18.46,a,-15.222);
  block(a,-18.46,b,grille);
  block(b,-18.46,127.8,-15.217);
}
export function salon455(a,b,y){
  const x=nbDoor.x,w=nbDoor.w;
  // The entire shop floor is raised behind the street stairs.
  B(a,y-18,.001,b,door-6.57,4.099,brick);
  B(a,door-6.571,.076,b,door,top,wood);
  B(a,door-6.57,ceiling,b,y,4.497,brick);
  for(const p of [a,b-.174])B(p,door-6.568,top,p+.174,door,ceiling,brick);
  B(a,door-6.574,top,b,door-6.407,ceiling,milk);
  B(a,door,.121,l,y,ceiling,brick);
  B(r,door,top,127.63,door+.045,2.56,shale);
  B(a+.157,door-6.405,ceiling-.057,b-.166,door,ceiling,milk);
  dundasFixtures(new Room(a,b,door,-1,top),'matNB',ceiling-top-.053);
  steps();folding();
  for(const [p,q]of [[l,x-w*.5],[x-w*.5,x],[x,x+w*.5],[x+w*.5,r],[r,b-.174]]){
    const entry=p>=x-w*.5&&q<=x+w*.5,s=p===r?2.546:top;
    front((p+q)*.5,door,s,q-p-.01,ceiling-s,glazing(),-1);
    for(const z of [s,3.628,ceiling-.071])B(p,door-.081,z,q,door+.041,z+.074,blue);
    B(p-.024,door-.035,s,p+.026,door+.052,ceiling,entry?steel:blue);
    if(!entry)continue;
    const u=q===x?x-.099:x+.099;
    pole(u,door+.154,top+.781,top+1.288,.019,steel,7);
    for(const z of [.817,1.242])rod(new V(u,door+.034,top+z),new V(u,door+.166,top+z),.016,steel,6);
  }
  B(x-.392,door-.038,3.716,x+.393,door+.069,4.016,navy);
  section(new V(x+.36,door+.083,0),new V(x-.36,door+.083,0),w=>letters('455',w*.5,0,3.866,.524,.212,milk,0,.018));
  for(const p of [123.137,125.114,126.673]){
    B(p-.253,door+.635,3.992,p+.26,door+.995,4.082,edge);
    B(p-.218,door+.691,3.968,p+.221,door+.952,3.994,glow);
  }
  B(a+.026,y-.22,3.278,b-.025,y+.187,4.311,navy);
  front((a+b)*.5,y+.193,3.306,b-a-.17,.957,tile('matNB'),-1);
  for(const z of [3.238,4.297])B(a+.012,y-.19,z,b-.015,y+.202,z+.053,steel);
  B(a+.083,y-.419,4.413,b-.084,y+.07,4.556,clay);
  B(a+.143,y-.152,5.101,b-.179,y+.149,5.204,shale);
  for(const p of [122.822,126.482])B(p-.059,y-.051,5.102,p+.061,y+.236,5.863,shale);
  block(a,door-17,l,y);
  block(l,door-17,r,door);
  block(r,door-17,b,door);
}
