// South edge of 141451. City parcel widths from a cross-section five
// metres north of the footprint edge. The outer fragments overlap 64
// and 52 in projection; don't infer new front doors on that basis.
// 62–54: facade features follow the 2026 Sullivan observation. Opening
// sizes, finishes away from the frontage and living rooms are estimates.
import {block} from '../../../engine/geometry/context.js';
import {sullivanDoors as doors,sullivanPoint} from '../../../simulation/sullivan-entrances.js';
import {B,v,panel,quad,pole,rod,roofPanel,windowGlass,oak,tin,cream,cast,iron,slate,zinc} from './kit.js';
import {chamber,curved,surround,springDoor,sill,paint,utility,rail} from './joinery.js';
import {sullivanRoom,sullivanGarden} from './sullivan-south.js';
const red=paint(0x9e4d39,.0215),buff=paint(0xad6e50,.0215),coal=paint(0x534845,.0215),
  brick=paint(0x873c32,.0215),trim=paint(0xf1eade,.214),tile=paint(0x954538,.0213),
  porch=paint(0xded4be,.0218),lawn=paint(0x717d4b,.0217),timber=paint(0x785237,.0218);
function stop(a,b,l,r){
  const [x,y]=sullivanPoint(a,l),[u,w]=sullivanPoint(b,r);
  block(x-(r-l)*.0044,y,u+(r-l)*.0044,w);
}
function light(l,r,b,t,a,c,z,h,wall,frame,bars,n,arch=false){
  panel(l,r,0,b,z,wall);
  panel(l,a,0,z,t,wall);
  panel(c,r,0,z,t,wall);
  panel(a,c,0,h,t,wall);
  chamber(a,c,z,h,0,1.672,oak,cream,cast,slate);
  panel(a,c,.214,z,h,windowGlass);
  surround(a+.017,c-.018,z+.02,h-.018,.101,.233,frame,.055);
  for(const k of bars){
    const mid=a+k*(c-a);
    B(mid-.033,.128,z,mid+.032,.232,h,frame);
  }
  if(b||n===2||n===8){
    const p=z+(h-z)*(n===2?.497:n===8?.633:.581);
    B(a,.117,p,c,.236,p+.055,frame);
  }
  sill(a,c,z,frame===iron?cast:cream,n===6?.166:.128);
  if(arch)curved(a-.058,c+.058,h-.048,.124,-.08,.015,.117,brick,cast,11);
  else B(a-.055,-.061,h,c+.055,.027,h+.094,frame===iron?wall:frame);
  sullivanRoom(a,c,z,h,b>0,n);
}
function entrance(no,l,r,top,wall,colour){
  const {u,d,w,z,base,rise,count,toe,tread,pad}=doors[no],a=u-w/2,c=u+w/2;
  const h=z+(no===60?2.228:2.328);
  panel(l,a,0,0,top,wall);
  panel(c,r,0,0,top,wall);
  panel(a,c,0,h,top,wall);
  panel(a,c,0,0,z,cast);
  chamber(a,c,z,h,0,d+1.782,oak,cream,no===56?brick:wall,cast);
  springDoor(a,c,d,z,h,colour,null);
  surround(a-.039,c+.04,z+.018,h+.025,-.074,.063,no===56?iron:trim,.066);
  B(a+.052,d-.081,z+.089,c-.053,d+.005,z+.817,colour);
  B(a+.147,d-.1,z+.183,c-.147,d-.071,z+.696,no===58?porch:timber);
  B(a+.017,d+1.272,z,c-.013,d+1.743,z+.746,no===58?oak:timber);
  B(a+.013,d+1.231,z+.734,c-.019,d+1.771,z+.801,cast);
  B(a+.194,d+1.717,z+1.047,c-.117,d+1.769,z+1.612,colour);
  B(a+.236,d+1.708,z+1.089,c-.151,d+1.735,z+1.569,cream);
  if(no===60){
    // Closed security leaf in front of a second, deeper timber frame.
    // The envelope tracer retains the outermost leaf. Also close the
    // rear edge so an out-of-band spawn cannot stand between the two.
    stop(a+.016,c-.016,.121,d+.02);
    surround(a+.03,c-.034,z+.043,h-.067,.014,.084,trim,.047);
    for(let j=1;j<6;j++)B(a+j*w/6-.012,.017,z+.074,a+j*w/6+.013,.051,h-.102,trim);
    for(let j=1;j<8;j++)B(a+.042,.013,z+j*.263,c-.044,.047,z+j*.263+.022,trim);
    pole(c-.1,-.066,z+.89,z+1.109,.016,iron,6);
    for(const q of [.902,1.089])rod(v(c-.1,-.07,z+q),v(c-.1,.047,z+q),.014,iron,5);
  }
  for(let i=0;i<count;i++){
    const y=toe+i*tread,p=i+1===count?d+.049:y+tread,q=base+(i+1)*rise;
    B(a-.127,y,.104,c+.127,p,q-.032,cast);
    B(a-.139,y-.002,q-.032,c+.139,p,q,no===62?cream:slate);
  }
  if(no===60||no===62||no===56){
    const metal=no===62?trim:iron;
    for(const x of [a-.103,c+.103]){
      for(const [y,floor]of [[toe,base+rise],[-pad,z],[-.096,z]])
        pole(x,y,floor-.011,floor+.863,.023,metal,6);
      rod(v(x,toe,base+rise+.847),v(x,-pad,z+.847),.023,metal,7);
      rod(v(x,-pad,z+.847),v(x,-.097,z+.847),.023,metal,7);
      for(let p=-pad+.123;p<-.149;p+=.127)pole(x,p,z-.012,z+.857,.011,metal,5);
      stop(x-.026,x+.026,toe-.02,-.065);
    }
  }
  B(u-.671,-3.638,.088,u+.671,toe,.142,cast);
  for(let i=0;i<3;i++){
    const start=-3.638+(toe+3.638)*i/3;
    roofPanel(u-.658,u+.658,start+.012,start+(toe+3.638)/3-.012,.145,cast);
  }
}
function pitchedTrim(h){
  const x=12.397,y=-.328,b=h-.073,peak=h+1.673,r=1.676;
  const mid=v(x,y,peak),rear=v(x,3.97,peak);
  quad(v(x-r,y,b),v(x+r,y,b),mid,mid,trim);
  quad(v(x+r,3.97,b),v(x-r,3.97,b),rear,rear,brick);
  for(const s of [-1,1]){
    const p=v(x+s*r,y,b),q=v(x+s*r,3.97,b);
    if(s<0)quad(p,mid,rear,q,tile);else quad(mid,p,q,rear,tile);
    rod(p,mid,.074,trim,6);
    rod(v(p.x,y-.041,p.z-.16),v(x,y-.041,peak-.16),.037,trim,6);
    for(let i=1;i<13;i++){
      const t=i/13,u=x+s*r*t,z=peak-(peak-b)*t;
      rod(v(u,y-.043,z-.035),v(u,y-.044,z-.154),.031,trim,5);
      rod(v(u,y-.039,z-.147),v(u,y-.039,z-.26),.046,trim,5,.007);
    }
  }
  B(x-.296,y-.069,b+.136,x+.297,y+.045,b+.859,slate);
  surround(x-.34,x+.34,b+.095,b+.902,y-.105,y+.019,trim,.047);
  for(let i=0;i<9;i++){
    const z=b+.147+i*.078;
    quad(v(x-.291,y-.113,z),v(x+.291,y-.113,z),v(x+.291,y-.066,z+.065),v(x-.291,y-.066,z+.065),trim);
  }
}
export function sullivanFront(w,h){
  const top=2.967;
  B(0,-3.638,.01,w,.015,.134,cast);
  // The slight difference between the map joins and frontage returns
  // is kept on the end lights, with no fabricated end addresses.
  light(0,2.53,0,top,.387,2.189,.724,2.453,buff,iron,[.31,.717],0);
  light(2.53,5.95,0,top,2.902,5.569,.815,2.448,red,iron,[.263,.746],4);
  entrance(62,5.95,8.21,top,red,trim);
  light(8.21,10.49,0,top,8.618,10.093,.883,2.407,buff,trim,[],2);
  entrance(60,10.49,12.37,top,buff,iron);
  entrance(58,12.37,13.962,top,porch,trim);
  light(13.962,16.72,0,top,14.132,16.453,.967,2.421,porch,iron,[.31,.708],6);
  entrance(56,16.72,18.644,top,coal,iron);
  light(18.644,21.63,0,top,18.992,21.178,.746,2.488,coal,iron,[.583],8);
  light(21.63,24.237,0,top,21.892,23.79,.657,2.521,red,cream,[.5],10);
  entrance(54,24.237,26.029,top,red,timber);
  light(26.029,w,0,top,26.267,w-.253,.829,2.337,brick,iron,[],4);
  // Full enclosure of 58, with the boards broken at the door and lights.
  for(let i=0;i<17;i++){
    const z=.191+i*.157;
    const panels=z<.963||z>2.45?[[12.387,12.597],[13.772,16.677]]:
      [[12.387,12.597],[13.772,14.109],[16.479,16.677]];
    for(const [l,r]of panels)B(l,-.038,z,r,.003,z+.139,porch);
  }
  B(12.355,-.178,2.727,16.723,.047,2.849,trim);
  // Sloping porch roof over 60, independent of the taller shared gable.
  quad(v(8.242,-1.47,2.692),v(12.347,-1.47,2.692),v(12.347,.08,3.191),v(8.242,.08,3.191),tile);
  quad(v(8.242,.08,3.118),v(12.347,.08,3.118),v(12.347,-1.47,2.619),v(8.242,-1.47,2.619),cream);
  B(8.225,-1.517,2.583,12.35,-1.439,2.709,brick);
  for(const p of [8.267,12.308]){
    rod(v(p,-1.461,2.671),v(p,.047,3.155),.065,trim,6);
    pole(p,-1.416,.132,2.673,.035,iron,6);
    stop(p-.044,p+.044,-1.456,-1.372);
  }
  for(let i=1;i<13;i++){
    const p=8.246+i*.314;
    rod(v(p,-1.468,2.702),v(p,.035,3.186),.012,tile,4);
  }
  utility(10.472,-.212,.808,.837);
  for(const [a,c,l,r,z,t,n,mat]of [
    [0,2.53,.531,2.029,3.473,5.111,0,buff],[2.53,5.378,3.134,4.902,3.342,5.019,6,red],
    [5.378,8.21,5.947,7.174,3.349,5.041,1,red],[8.21,10.341,8.699,9.948,3.466,5.213,2,buff],
    [10.341,12.37,10.812,11.891,3.481,5.183,3,buff],[12.37,14.531,12.898,14.006,3.397,5.087,4,brick],
    [14.531,16.72,14.871,16.153,3.398,5.083,5,brick],[16.72,19.215,17.386,18.531,3.354,5.077,7,brick],
    [19.215,21.63,19.858,20.982,3.343,5.086,9,brick],[21.63,23.859,22.1,23.288,3.756,5.009,10,red],
    [23.859,26.029,24.379,25.524,3.76,5.025,8,red],[26.029,w,26.322,w-.261,3.677,5.017,3,buff]
  ])light(a,c,top,h,l,r,z,t,mat,n===6||n===9?iron:trim,n===6?[.497]:[],n,n===7||n===9);
  B(.002,-.17,h-.198,w-.006,.199,h+.037,timber);
  B(.003,-.232,h-.073,w-.004,.215,h+.076,slate);
  for(let i=.168;i<w-.044;i+=.347)B(i-.036,-.21,h-.311,i+.036,.017,h-.156,cream);
  pitchedTrim(h);
  for(const [l,r,n]of [[.074,2.451,0],[2.616,5.97,2],[8.36,10.44,4],[14.032,16.67,6],[18.645,21.562,8],[21.674,24.281,10]]){
    roofPanel(l,r,-3.628,-.018,.144,n===4?cast:lawn);
    sullivanGarden(l,r,n);
    if(n===2||n===8||n===10)stop(l+.181,r-.189,-3.241,-2.521);
  }
  rail(2.678,5.89,-1.276,.141,.851,trim,.147);
  stop(2.643,5.937,-1.314,-1.239);
  for(let p=21.782;p<24.182;p+=.138)B(p,-3.503,.155,p+.131,-3.452,1.093,timber);
  for(const z of [.288,.973])B(21.697,-3.461,z,24.179,-3.395,z+.061,oak);
  for(const p of [21.736,24.13])B(p-.039,-3.522,.101,p+.038,-3.391,1.147,timber);
  stop(21.697,24.216,-3.523,-3.389);
  for(const p of [18.862,20.198,21.47])pole(p,-3.572,.113,1.091,.024,zinc,6);
  for(const z of [.184,1.013])rod(v(18.862,-3.572,z),v(21.47,-3.572,z),.021,zinc,5);
  for(let i=0;i<29;i++)for(const d of [-1,1]){
    const a=18.87+i*.092,b=Math.min(a+.723,21.47);
    rod(v(a,-3.572+.004*d,.601-.412*d),v(b,-3.572+.004*d,.601-.412*d+(b-a)*1.141*d),.004,zinc,3);
    if(a<19.528)rod(v(18.862,-3.572+.004*d,.601+.412*d-(a-18.862)*1.141*d),v(a,-3.572+.004*d,.601+.412*d),.004,zinc,3);
  }
  stop(18.837,21.495,-3.597,-3.546);
}
