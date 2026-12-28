// 474 Yonge. The left end of the turquoise nameboard, glass and
// turquoise seats are visible in the adjoining shop photograph.
// Interior references show fretted cylindrical pendants suspended
// above the long communal table and the black and white tiled runner.
import { B,M,v,X,Y,Z,rod,quad,tri,plate,face,place,span,panel,group,glazing,emitter,oak,cream,ash,lead,zinc,iron } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { mounted,trace } from './grenville-letters.js';
import { village,leases } from './grenville-site.js';
const aqua=new M(0x55bdb2,1.203),sea=new M(0x327570,.426),cyan=new M(0x349893,.414);
const pale=new M(0xe2dcc6,.433),brick=new M(0xab7650,.0231),ink=new M(0x1d252a,.393);
const tungsten=new M(0xfde9b4,1.414),red=new M(0xc73931,1.192),blue=new M(0x405a63,.413);
const fin=new M(0x433d38,.436),charcoal=new M(0x2f3033,.437),ashlar=new M(0x716a61,.0214);
const veneer=new M(0xcca074,.0218),oakDark=new M(0x654632,.0218),marble=new M(0xcfc5ac,.0216);
const glass=glazing(-8),ginger=new M(0xde672b,1.58),lemon=new M(0xf9c949,1.611);
const magenta=new M(0xa43725,.415),orange=new M(0xe45a28,.422),pine=new M(0x6b6049,.0217);
function pendant(diffuser){
  return fine=>{
    rod(v(0,0,.136),v(0,0,1.249),.009,ink,5);
    rod(v(0,0,-.347),v(0,0,.337),.164,diffuser,fine?18:10);
    rod(v(0,0,-.422),v(0,0,-.349),.167,ink,12);
    rod(v(0,0,.332),v(0,0,.382),.169,ink,12);
    if(!fine)return;
    const p=(j,h)=>v(.173*Math.cos(j*Math.PI/8),.173*Math.sin(j*Math.PI/8),h);
    for(let j=0;j<16;j++){
      rod(p(j,-.408),p(j,.373),.006,fin,4);
      for(const h of [-.359,-.019,.341])
        rod(p(j,h),p(j+1,h),.007,ink,4);
      rod(p(j,-.398),p(j+1,-.363),.006,veneer,4);
      rod(p(j,-.361),p(j+1,-.404),.006,veneer,4);
    }
  };
}
const orangeLamp=pendant(ginger),yellowLamp=pendant(lemon);
function chair(material){
  return fine=>{
    B(-.197,-.224,.421,.193,.189,.488,material);
    B(-.167,.168,.612,.166,.213,.876,material);
    for(const x of [-.173,.169]){
      rod(v(x,.172,.211),v(x,.202,.881),.017,material,5);
      rod(v(x*1.116,.199,.013),v(x,.168,.457),.019,oakDark,5);
      rod(v(x*1.123,-.192,.013),v(x,-.16,.429),.022,oakDark,5);
    }
    if(fine){
      B(-.151,-.189,.482,.149,.139,.499,fin);
      rod(v(-.168,.17,.743),v(.168,.17,.743),.038,material,7);
      rod(v(-.173,-.161,.293),v(.169,-.161,.293),.014,material,5);
    }
  };
}
const booth=chair(cyan),side=chair(oakDark);
function entranceScreen(x,y){
  const r=x+1.799;
  B(x,y,.172,r,y+.143,1.037,ink);
  panel(x,r,y+.037,1.037,2.873,glass);
  for(const a of [x,x+.539,x+1.334,r])B(a-.027,y-.041,1.01,a+.026,y+.078,2.871,sea);
  for(const z of [1.046,1.443,2.231,2.803])B(x,y-.046,z,r,y+.087,z+.043,cyan);
  for(const [a,b,z,h,m]of [[x+.015,x+.518,1.053,1.44,pale],[x+.024,x+.516,2.262,2.772,pine],
    [x+1.348,r-.015,1.47,2.221,marble],[x+.579,x+1.311,2.256,2.842,blue]]){
    B(a,y+.049,z,b,y+.093,h,m);
    for(let j=0;j<6;j++)B(a+j*(b-a)/6,y+.032,z,a+j*(b-a)/6+.013,y+.077,h,fin);
  }
}
function table(x,y,w,d){
  B(x-w*.5,y-d*.5,.913,x+w*.5,y+d*.5,1.008,veneer);
  for(const t of [-1,1]){
    const s=y+t*(d*.5-.164);
    for(const k of [-1,1]){
      rod(v(x-.38*w*k,s,.239),v(x+k*.368*w,s,.941),.047,fin,4);
      rod(v(x+k*.363*w,s-.094,.24),v(x+k*.353*w,s+.104,.24),.038,ink,4);
    }
    if(d>2){
      B(x-.126,s-.147,1.003,x+.114,s+.131,1.176,steel);
      for(let j=0;j<4;j++)B(x-.074+j*.036,s-.048,1.162,x-.054+j*.036,s+.018,1.214,pale);
    }
  }
}
const steel=new M(0x959591,.446);
function dining(fit,w){
  B(.128,.047,.117,w-.019,12.778,.228,ashlar);
  B(.034,.064,3.276,w-.041,12.78,3.451,ink);
  B(.056,.071,.159,.198,12.732,4.479,brick);
  B(w-.144,.053,.122,w-.054,12.619,4.475,brick);
  B(.141,12.336,.222,w-.081,12.522,3.336,cyan);
  B(3.34,12.281,1.469,w-.438,12.347,3.078,sea);
  mounted('四四南村',4.737,12.215,2.14,2.207,.518,pale,.067,.316,.016);
  label('TAIPEI BEEF NOODLES',4.817,12.21,1.693,2.221,.193,cream);
  B(3.17,10.738,.228,w-.19,11.827,1.274,fin);
  B(3.02,10.705,1.239,w-.138,11.87,1.346,marble);
  B(3.732,11.088,1.333,4.412,11.455,1.756,ink);
  B(3.667,11.003,1.527,4.534,11.228,1.954,charcoal);
  // Square ceramic runner beneath the long communal table.
  B(2.246,2.799,.221,5.789,10.373,.237,marble);
  for(let i=0;i<10;i++){
    const x=2.323+i*.341;
    for(let j=0;j<22;j++){
      const y=2.878+j*.336;
      face(v(x,y,.241),X.scale(.287),Y.scale(.286),ink);
      face(v(x+.049,y+.049,.245),X.scale(.192),Y.scale(.194),marble);
    }
  }
  table(4.036,6.531,1.223,5.368);
  for(const x of [2.989,5.036])for(let j=0;j<7;j++)fit(side,x,4.241+j*.726,.233,1,1,37);
  for(const y of [1.033,3.195,5.513,7.732,9.882]){
    table(1.193,y,.796,.725);
    for(const s of [-1,1])fit(booth,1.137,y+s*.683,.223,1,1,37);
  }
  place(v(.32,4.198,0),Y,()=>entranceScreen(0,0));
  entranceScreen(1.668,1.947);
  B(2.188,.129,.237,4.011,1.71,.644,ink);
  B(2.149,.188,.618,4.071,1.76,.739,oak);
  B(2.347,.787,.733,3.92,1.38,.851,sea);
  B(2.626,.302,.74,3.207,.652,.783,marble);
  B(2.761,.311,.779,3.181,.63,.795,magenta);
  B(3.498,.42,.749,3.714,.628,.914,fin);
  for(let j=0;j<5;j++){
    const x=3.527+j*.033;
    B(x,.516,.904,x+.023,.621,.967,pale);
  }
  for(const y of [2.682,4.628,6.573]){
    B(w-.199,y,1.211,w-.136,y+1.426,2.829,ink);
    for(const h of [1.295,2.048])for(const a of [y+.073,y+.751]){
      B(w-.212,a,h,w-.18,a+.594,h+.583,pale);
      const u=a+.292;
      for(const z of [h+.094,h+.486])B(w-.227,a+.036,z,w-.197,a+.534,z+.027,blue);
      rod(v(w-.214,u,h+.287),v(w-.232,u,h+.287),.139,blue,8);
      rod(v(w-.225,u,h+.287),v(w-.241,u,h+.287),.078,pale,8);
    }
  }
  const positions=[[3.83,3.79,2.618],[4.344,4.279,2.38],[3.799,5.167,2.51],[4.238,5.956,2.321],
    [3.879,6.638,2.513],[4.211,7.479,2.424],[3.851,8.231,2.694],[4.273,9.119,2.337]];
  for(const [j,[x,y,z]]of positions.entries())fit(j%2===0?yellowLamp:orangeLamp,x,y,z,1,1,32);
  for(const [x,y]of [[2.216,1.654],[4.02,4.141],[4.095,8.181],[2.277,10.481]])
    emitter(v(x,y,2.292),3.074,24,0xffb55c,1);
  for(const x of [.978,5.727]){
    B(x,.119,3.126,x+.057,11.203,3.291,black);
    for(let i=0;i<8;i++){
      const y=.57+i*1.424;
      rod(v(x,y,2.977),v(x,y,3.163),.045,ink,7);
      rod(v(x,y,2.964),v(x,y,2.989),.043,tungsten,7);
    }
  }
  rod(v(2.166,1.685,3.066),v(2.168,11.686,3.066),.154,fin,11);
  for(let j=0;j<5;j++){
    const y=1.686+j*1.963;
    B(.204,y,1.309,.243,y+1.158,2.73,oakDark);
    B(.237,y+.041,1.362,.263,y+1.119,2.694,pale);
    for(let i=0;i<5;i++){
      const h=1.681+i*.169;
      B(.239,y+.163,h,.278,y+.919,h+.023,blue);
    }
    rod(v(2.166,y,3.066),v(2.168,y+.049,3.066),.172,edge,11);
  }
}
const black=new M(0x222525,.421),edge=new M(0x525051,.425);
function board(w){
  const l=.288,r=w-.173,u=l+.887,t=u+.887;
  B(.009,-.099,3.234,w,.229,5.073,ink);
  B(l-.044,-.197,3.732,r+.044,-.047,4.804,charcoal);
  B(l,-.241,3.741,u,-.113,4.823,cyan);
  B(u,-.241,3.741,t+.918,-.084,4.823,ink);
  for(const h of [3.746,4.761])B(l,-.261,h,t+.921,-.152,h+.048,aqua);
  for(const x of [l,u,t,t+.913])B(x-.023,-.266,3.737,x+.024,-.13,4.825,aqua);
  for(const z of [3.851,4.329])mounted('四',l+.469,-.284,z,.383,.407,cream,.084,.193,.034);
  mounted('南',u+.448,-.281,3.887,.613,.788,aqua,.066,.193,.032);
  mounted('村',t+.444,-.281,3.887,.659,.788,aqua,.066,.193,.032);
  const c=(r+t+.911)*.5;
  for(const [j,ch]of [...'台北牛肉麵'].entries()){
    const x=c-.991+j*.489;
    rod(v(x,-.196,4.386),v(x,-.269,4.386),.231,red,16);
    mounted(ch,x,-.287,4.231,.313,.324,ink,.059,.228,.013);
  }
  label('FOUR FOUR SOUTH VILLAGE',c,-.254,3.896,2.966,.133,aqua);
  label('TAIPEI BEEF NOODLES',c+.191,-.253,3.802,2.132,.081,red);
  B(.016,-.109,4.99,w+.011,.181,5.066,edge);
  B(.011,-.149,3.222,w-.011,.081,3.311,black);
}
function frontage(w,fit){
  const [l,r,d]=leases.noodles;
  dining(fit,w);
  board(w);
  B(.016,-.019,.148,.128,.433,3.321,ink);
  B(w-.524,-.041,.176,w+.035,.411,3.282,brick);
  for(const x of [.159,1.622,3.107,l,r,w-.529]){
    B(x-.039,-.044,.18,x+.038,.134,3.303,black);
    B(x-.013,-.059,.226,x+.018,.037,3.283,fin);
  }
  for(const [a,b]of [[.177,1.612],[1.631,3.097],[3.119,l-.019],[r+.028,w-.533]]){
    panel(a,b,.044,.292,3.242,glass);
    B(a,-.033,.216,b,.129,.342,black);
    B(a,-.027,2.566,b,.141,2.616,black);
  }
  panel(l,r,.056,2.448,3.294,glass);
  for(const x of [l,r]){
    B(x-.031,.041,.173,x+.044,d+.125,2.489,ink);
    B(x-.046,d-.064,.21,x+.052,d+.048,2.388,fin);
  }
  B(l,.023,2.394,r,d+.053,2.527,black);
  B(l,d-.059,.198,r,d+.063,.334,black);
  panel(l,r,d,.273,2.428,glass);
  B(l,d-.087,2.239,r,d+.058,2.402,black);
  rod(v(l+.127,d-.142,.859),v(l+.127,d-.142,1.692),.022,zinc,7);
  for(const h of [.876,1.669])rod(v(l+.127,d-.14,h),v(l+.127,d+.013,h),.022,zinc,7);
  label('474',(l+r)/2,-.036,2.75,.523,.186,pale);
  B(r-.456,d-.083,1.557,r-.18,d+.012,1.956,white);
  label('OPEN',r-.311,d-.101,1.828,.213,.066,red);
  for(let i=0;i<5;i++)B(r-.421,d-.089,1.612+i*.043,r-.214,d-.046,1.628+i*.043,sea);
}
const white=new M(0xdfd6c7,.459);
export function grenvilleVillage(){
  group('四四南村长桌和灯笼 · Four Four South Village 474');
  elevation(...village,frontage);
}
