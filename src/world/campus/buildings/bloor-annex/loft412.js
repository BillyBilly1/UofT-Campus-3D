// Bloor W 410–412, photographed together in MLS C14165822. The north
// street wall runs east in local +X, inward in +Y. See bloor-loft412.md.
import {B,v,X,Y,pair,place,span,panel,quad,tri,rod,glazing,lead,zinc,ash,oak,brass} from '../bloor/detail.js';
import {colour,metal,ebony,bone,walnut,maple,jade,luminous,bar,disc,frame,loop,globe} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {schedule} from './shop-plans.js';
import {shell,plant} from './shop-room.js';
import {dining} from './shop-dining.js';
import {retail} from './shop-displays.js';
import {rooftopFittings} from './roofscape.js';

const red=colour(0x944b36,.0215),terracotta=colour(0xb76a4c,.0215),
  buff=colour(0xb88964,.0215),browns=colour(0x784335,.0215),clay=colour(0xa25a42,.0215),
  stone=colour(0xb39d84,.0216),lintel=colour(0xd1baa2,.0216),
  iron=colour(0x373132,.442),plum=colour(0x532e2b,.431),felt=colour(0x4f4948,.0214),
  bronze=colour(0x6b5b4e,.412),ochre=colour(0x978168,.452),grey=colour(0x746e66,.437),
  steel=colour(0x858074,.44),trim=colour(0xc6bfb1,.447),alloy=colour(0xb7aa91,.462),
  slat=colour(0xbeb29e,.408),beige=colour(0xc7bba6,.39),
  dark=colour(0x252327,.386),sand=colour(0xd1c5ad,.0216),cast=colour(0x56483d,.431),
  ashlar=colour(0xded7c8,.0216),blind=colour(0xdcd8cf,.0219),ivory=colour(0xebe6d9,.0219),
  cedar=colour(0x915939,.0218),pale=colour(0xe6d9c7,.0218),
  chalk=colour(0xb4b2ab,.0214),crema=colour(0xece4d8,.0214),blackBrick=colour(0x343233,.0215),
  whiteBrick=colour(0xddd8cb,.0215),harbour=colour(0x3c5367,.387),seat=colour(0x425260,.394),
  back=colour(0x50463a,.37917),office=colour(0x514d45,.37921),shadow=colour(0x333439,.37929),
  pane=glazing(-7),clear=glazing(-6),returnWidth=1.334,setback=4.83;

// 410. The brick wall stops above the side entrance. The metal roof edging
// follows the notch, leaving the brick return visible from upper Bloor.
export function loftRoof(w,d,h,m){
  B(returnWidth,.011,h-.119,w,d,h,felt);
  B(.003,setback,h-.119,returnWidth,d,h,felt);
  for(const [x,y]of [[w-.155,.002],[.008,setback],[returnWidth+.002,.006]]){
    const e=x===returnWidth+.002?setback+.102:d;
    B(x,y,h-.093,x+.147,e,h+.195,m);
    B(x-.007,y,h+.183,x+.154,e,h+.243,zinc);
  }
  B(0,setback,h-.075,returnWidth,setback+.161,h+.184,m);
  B(0,setback-.011,h+.179,returnWidth,setback+.177,h+.233,zinc);
  for(let y=1.04;y<d-.33;y+=1.213)B(y<setback?returnWidth+.167:.169,y,h,w-.172,y+.019,h+.008,lead);
  B(.003,d-.193,h,w-.004,d,h+.114,lead);
  rooftopFittings(w,d,h,410);
  // The 2024 roof image distinguishes a solid dark rectangle here
  // from the divided lights on the neighbouring silver roof.
  B(5.962,6.108,h,7.459,8.609,h+.114,lead);
  B(6.051,6.188,h+.11,7.373,8.517,h+.139,iron);
  for(const y of [6.579,7.997])B(5.936,y,h+.104,6.117,y+.108,h+.162,zinc);
  // Pale metal run up the east side, with a short return to the west.
  for(const y of [16.18,18.079,21.419,22.283])B(6.91,y,h,7.763,y+.098,h+.211,lead);
  B(7.038,16.083,h+.18,7.672,22.579,h+.713,trim);
  B(4.712,21.932,h+.18,7.052,22.578,h+.712,trim);
  B(4.749,22.006,h+.006,5.403,22.524,h+.671,grey);
  for(let j=0;j<7;j++){
    const y=16.138+j*.903;
    B(7.024,y,h+.169,7.686,y+.032,h+.729,zinc);
  }
  // Keep the existing western flue and its paired pots.
  const x=.436,y=d*.757;
  B(x-.234,y-.51,h,x+.234,y+.51,h+.891,clay);
  B(x-.269,y-.564,h+.819,x+.269,y+.564,h+.896,red);
  B(x-.306,y-.536,h+.894,x+.306,y+.536,h+.991,sand);
  for(const a of [-.248,.248]){
    bar(x,y+a,h+.92,.297,.129,red,8);
    bar(x,y+a,h+1.217,.046,.159,lintel,8);
  }
}
function returnWall(w,z,h,m){
  // Behind the entrance header, not an empty high window.
  panel(0,returnWidth,setback,z,h,m);
  B(.001,.007,z-.088,returnWidth+.061,setback,z+.045,felt);
  for(let u=.031;u<setback-.183;u+=.474)B(.051,u,z+.044,returnWidth,u+.028,z+.061,lead);
  place(v(returnWidth,setback),Y.scale(-1),()=>{
    panel(0,setback,0,z,h,m);
    B(.001,-.021,z,setback-.538,.067,z+1.847,clay);
    B(1.004,-.043,z+.011,3.011,.026,z+1.324,red);
    B(3.028,-.09,z,3.082,.052,h-.671,bronze);
    for(let j=0;j<6;j++){
      const a=z+.144+j*1.411;
      B(2.999,-.105,a,3.111,.061,a+.042,grey);
    }
    B(.049,-.043,h-.281,setback,.151,h-.134,browns);
  });
  // Tall parapet ends and the dark layered timber cornice.
  const l=returnWidth,r=w-.012;
  for(const x of [l,r-.453]){
    B(x,-.093,z+.034,x+.453,.245,h+.453,m);
    B(x-.009,-.126,h+.284,x+.46,.291,h+.431,red);
    B(x-.015,-.144,h+.431,x+.465,.293,h+.478,stone);
    B(x-.029,-.151,h+.47,x+.474,.303,h+.516,lead);
    for(let j=0;j<6;j++){
      const t=z+.547+j*1.17;
      B(x+.009,-.103,t,x+.441,.031,t+.045,clay);
    }
  }
  B(l+.452,-.018,h-.016,r-.458,.164,h+.103,m);
  B(l+.458,-.068,h+.092,r-.454,.233,h+.148,lead);
  B(l+.451,-.118,h-1.004,r-.451,.036,h-.93,clay);
  B(l+.407,-.155,h-.944,r-.407,.041,h-.852,bronze);
  B(l+.411,-.153,h-.854,r-.417,.065,h-.676,iron);
  const n=53;
  for(let j=0;j<n;j++){
    const x=l+.453+(r-l-.892)*j/n;
    B(x,-.222,h-.839,x+.068,.011,h-.706,cast);
    B(x-.011,-.258,h-.757,x+.077,.036,h-.685,bronze);
  }
  B(l+.246,-.287,h-.692,r-.241,.117,h-.602,iron);
  B(l+.22,-.347,h-.613,r-.224,.113,h-.499,bronze);
  B(l+.211,-.393,h-.517,r-.201,.137,h-.468,grey);
  B(l+.161,-.406,h-.482,r-.162,.123,h-.319,plum);
  B(l+.147,-.446,h-.337,r-.148,.211,h-.272,iron);
  B(l+.112,-.505,h-.28,r-.121,.269,h-.216,cast);
  B(l+.076,-.511,h-.22,r-.112,.314,h-.165,lead);
}
function halfLight(l,r,s,t,m,drop,index){
  const c=(l+r)*.5,split=s+.421*(t-s);
  // Upper full-width light, two short sliding lights below.
  panel(l,r,.138,s,t,pane);
  frame(l,r,.048,s,t,.058,bronze,.101);
  frame(l+.039,r-.039,.064,s+.031,t-.035,.046,trim,.102);
  B(l+.043,.051,split-.034,r-.045,.151,split+.046,trim);
  B(c-.029,.056,s+.039,c+.029,.149,split,alloy);
  B(c-.095,.029,split-.011,c+.085,.077,split+.012,iron);
  B(l,.003,s-.027,r,1.261,s+.021,stone);
  B(l,.003,t-.022,r,1.261,t+.035,browns);
  for(const x of [l,r])B(x-.017,.005,s,x+.017,1.263,t,red);
  panel(l,r,1.255,s,t,index%2?shadow:back);
  const b=t-drop*(t-s);
  B(l+.076,.236,b,r-.071,.275,t-.071,index===3?chalk:blind);
  for(let z=b+.061;z<t-.094;z+=.057)panel(l+.082,r-.078,.232,z,z+.007,ivory);
  B(l+.063,.21,b-.026,r-.064,.273,b+.013,trim);
  if(index===3){
    B(c+.021,.291,s+.096,r-.072,.361,split-.021,blind);
    rod(v(c-.062,.214,s+.083),v(c-.061,.214,split-.012),.006,brass,5);
  }else if(index===2){
    for(let x=l+.247;x<r-.195;x+=.082)B(x,.441,s+.061,x+.069,.543,s+.236,blind);
  }else if(index===1){
    B(l+.069,.47,s+.09,r-.081,.938,s+.172,walnut);
    plant(c,.732,s+.181,.247,clay);
  }else{
    for(let j=0;j<6;j++){
      const x=l+.084+j*.084;
      B(x,.721,s+.033,x+.072,1.018,s+.235+(j%3)*.057,[cedar,slateBlue,red,sand][j%4]);
    }
  }
  B(l-.083,-.114,s-.151,r+.077,.14,s-.026,stone);
  B(l-.096,-.147,s-.073,r+.097,.159,s+.011,lintel);
  const n=Math.ceil((r-l)/.113);
  for(let j=0;j<n;j++){
    const x=l+(r-l)*j/n;
    B(x,-.041,t,x+(r-l)/n-.009,.033,t+.139,j%3?m:terracotta);
  }
  B(l-.089,-.056,t+.127,r+.091,.055,t+.156,buff);
}
const slateBlue=colour(0x525751,.0219);
function warehouse(w,z,h,m){
  returnWall(w,z,h,m);
  const cut=returnWidth,a=cut+.883,b=a+1.781,c=w-2.113,d=w-1.082;
  for(const j of [0,1]){
    const low=j?7.625:z,high=j?h:7.625,s=j?8.214:4.894,t=j?10.027:6.737;
    panel(cut,w,0,low,s,m);panel(cut,w,0,t,high,m);
    for(const [l,r]of [[cut,a],[b,c],[d,w]])panel(l,r,0,s,t,m);
    halfLight(a,b,s,t,m,j?.896:.335,j*2);
    halfLight(c,d,s,t,m,j?.584:.461,j*2+1);
  }
  // A later brick infill beside the third-floor double light. The change
  // in brick size and the broken edges are visible in the realtor's image.
  B(b+.049,-.008,8.123,b+1.621,.017,10.153,clay);
  for(let j=0;j<21;j++){
    const z=8.128+j*.096;
    for(let i=0;i<7;i++){
      const x=b+.057+i*.198+(j%2)*.072;
      B(x,-.018,z,x+.184,.014,z+.084,(i*7+j*9)%5===1?terracotta:clay);
    }
  }
  for(const a of [7.113,7.298])B(cut+.563,-.022,a,b+.891,.034,a+.033,buff);
  B(a-.114,-.031,6.768,b+.238,.018,6.823,terracotta);
  B(c-.106,-.038,6.824,d+.073,.022,6.89,buff);
}
export function loftUpper(no,w,z,h,m){
  if(no===410)warehouse(w,z,h,m);
  else cycleLoft(w,z,h);
}
export function loftFront(no,w,z,unit){
  if(no===410)tavern(w,z,unit);
  else bikeShop(w,z,unit);
}

// 412. Two long bands, each with nine separate panes. The second and
// eighth leaves open outward on the top floor. Only the east leaf of the
// lower band is shown open. The inner wall still has three punched windows.
function spandrel(w,s,t,level){
  B(.097,.004,s,w-.098,.161,t,slat);
  const n=116,d=(w-.293)/n;
  for(let i=0;i<n;i++){
    const x=.145+i*d;
    const changed=level===2&&i>19&&i<28;
    const y=(i%9===0?-.027:-.019);
    panel(x,x+d-.003,y,s,t,changed?trim:(i%27<13?beige:slat));
    B(x-.003,y-.008,s,x+.006,.011,t,changed?ashlar:alloy);
  }
  for(const x of [.028,w-.207]){
    B(x,-.051,s,x+.178,.143,t,grey);
    B(x+.018,-.067,s,x+.139,.044,t,steel);
  }
}
function ribbon(w,s,t,high){
  const l=.203,r=w-.203,d=(r-l)/9;
  B(.024,-.053,s,l+.013,.276,t,steel);
  B(r-.012,-.053,s,w-.027,.276,t,steel);
  B(l-.009,-.112,s-.061,r+.01,.475,s+.034,bronze);
  B(l-.023,-.119,s-.011,r+.027,.471,s+.027,trim);
  B(l-.019,-.061,t-.046,r+.017,.479,t+.013,alloy);
  for(const x of [l,r])B(x-.034,-.043,s,x+.023,.46,t,grey);
  for(let j=0;j<9;j++){
    const x=l+j*d,angle=j===7?(high?.562:.434):high&&j===1?.284:0;
    B(x-.027,-.057,s,x+.027,.081,t,alloy);
    B(x-.013,-.067,s,x+.006,.068,t,trim);
    if(angle){
      const a=x+.023,b=a+(d-.062)*Math.cos(angle),y=-(d-.062)*Math.sin(angle);
      span([a,-.034],[b,y-.034],u=>{
        panel(.004,u-.004,.021,s+.03,t-.045,pane);
        frame(0,u,-.041,s+.025,t-.03,.045,trim,.077);
        B(u-.063,-.054,s+.566,u-.033,-.036,s+.713,bronze);
      });
      for(const z of [s+.125,t-.144]){
        B(x-.019,-.106,z-.044,x+.053,-.024,z+.043,grey);
        rod(v(x+d-.067,.026,z),v(b-.153,y*.729,z),.011,alloy,5);
      }
    }else{
      panel(x+.021,x+d-.024,.037,s+.027,t-.023,pane);
      if(j===1)frame(x+.022,x+d-.022,-.043,s+.029,t-.033,.033,trim,.069);
    }
  }
}
function desk(x,y,z,right){
  const x0=x-.698,x1=x+.694;
  B(x0,y-.336,z+.747,x1,y+.33,z+.795,bone);
  for(const u of [x-.515,x+.512]){
    B(u-.036,y-.053,z,u+.036,y+.054,z+.758,trim);
    B(u-.044,y-.297,z,u+.044,y+.31,z+.047,steel);
  }
  B(x-.143,y-.216,z+.792,x+.142,y+.012,z+.822,slateBlue);
  B(x-.042,y-.113,z+.811,x+.039,y-.064,z+1.114,slateBlue);
  B(x-.302,y-.129,z+.948,x+.311,y-.069,z+1.349,metal);
  B(x-.26,y+.081,z+.795,x+.23,y+.226,z+.82,ivory);
  const a=x+(right?.205:-.177),b=y+.579;
  bar(a,b,z+.053,.362,.036,steel,6);
  for(let i=0;i<5;i++){
    const u=a+.266*Math.cos(i*Math.PI*.4),v1=b+.266*Math.sin(i*Math.PI*.4);
    rod(v(a,b,z+.131),v(u,v1,z+.054),.016,slateBlue,5);
    bar(u,v1,z+.007,.064,.033,metal,6);
  }
  B(a-.222,b-.218,z+.409,a+.219,b+.217,z+.497,seat);
  B(a-.202,b+.173,z+.462,a+.201,b+.244,z+.966,seat);
}
function innerOffice(w,s,t){
  const z=s-.789,d=.477,end=5.7;
  B(.089,d+.021,z-.038,w-.067,end,z,maple);
  B(.086,d+.009,t+.244,w-.077,end,t+.309,bone);
  B(.081,end,z,w-.074,end+.067,t+.277,crema);
  B(.114,d,z,.179,end,t+.258,buff);
  B(w-.187,d,z,w-.101,end,t+.258,crema);
  const xs=[w*.185,w*.50,w*.818];
  let a=.14;
  for(const [j,c]of xs.entries()){
    const l=c-.578,r=c+.578;
    B(a,d,z,l,d+.125,t+.275,crema);
    B(l,d,z,r,d+.125,s+.069,crema);
    B(l,d,t-.069,r,d+.125,t+.275,crema);
    frame(l,r,d+.019,s+.063,t-.058,.046,bone,.081);
    if(j===1){
      for(const x of [c-.261,c+.262])B(x-.013,d+.021,s+.059,x+.014,d+.086,t-.065,bone);
      for(const u of [s+.428,s+.811])B(l,d+.012,u,r,d+.092,u+.022,bone);
    }else B(l,d-.013,s+.739,r,d+.075,s+.773,bone);
    B(l+.013,d+.169,t-.226-j*.043,r-.017,d+.216,t-.032,ashlar);
    desk(c,1.436,z,j%2);
    a=r;
  }
  B(a,d,z,w-.147,d+.126,t+.275,crema);
  // Exposed brick, conduit and small display on the west wall.
  for(const y of [1.213,3.284,4.937])B(.17,y,z+.198,.238,y+.105,z+.299,zinc);
  rod(v(.209,d+.01,z+.374),v(.209,end,z+.376),.016,steel,5);
  B(.169,2.82,z+1.13,.239,4.163,z+1.962,ebony);
  B(w-.872,3.077,z,w-.11,5.02,z+.461,grey);
  B(w-.269,3.078,z+.376,w-.099,5.014,z+.873,seat);
  for(let k=0;k<4;k++)B(.144,1.163+k*.977,z,w-.18,1.181+k*.977,z+.009,oak);
}
function signFrame(w,h){
  const xs=[.488,w*.447,w-.549],y=.476,b=h+.025,t=h+1.453;
  for(const x of xs){
    B(x-.204,.311,h,x+.203,.643,b+.085,lead);
    B(x-.043,y-.038,b,x+.043,y+.046,t,bronze);
    B(x-.057,y-.048,b,x-.038,y+.042,t,grey);
    B(x-.133,3.553,h,x+.138,3.86,b+.086,lead);
    rod(v(x,y+.036,t-.138),v(x,3.719,b+.077),.041,iron,4);
    for(const sign of pair)if(!(x===xs[0]&&sign<0||x===xs[2]&&sign>0)){
      rod(v(x,y-.014,t-.286),v(x+sign*.298,y-.014,t-.038),.034,bronze,4);
      for(const u of [.052,.182])rod(v(x,y-.07,t-u),v(x,y-.037,t-u),.016,zinc,6);
    }
  }
  for(const u of [b+.104,t])B(xs[0]-.047,y-.056,u-.038,xs[2]+.043,y+.048,u+.037,bronze);
  B(xs[0]-.062,y-.062,t+.026,xs[2]+.059,y+.046,t+.053,grey);
}
function cycleLoft(w,z,h){
  const s=4.949,t=6.367,u=7.639,v=9.057;
  spandrel(w,z,s,0);spandrel(w,t,u,1);spandrel(w,v,h,2);
  ribbon(w,s,t,false);ribbon(w,u,v,true);
  innerOffice(w,u,v);
  // Downstairs studio. Return a shallow floor and white blinds behind
  // the outer glazing so that the opening leaf shows its frame in profile.
  B(.116,.28,s-.278,w-.117,3.01,s-.187,oak);
  B(.139,.226,t+.126,w-.176,3.093,t+.177,bone);
  for(const x of [.149,w-.204])B(x,.181,s-.215,x+.053,3.12,t+.161,grey);
  panel(.116,w-.12,3.007,s-.21,t+.156,office);
  for(let j=0;j<9;j++){
    const x=.257+(w-.419)*j/9,z1=t-[.666,.242,.32,.197,.529,.48,.609,.178,.437][j];
    B(x,.421,z1,x+.631,.458,t-.014,j%3?ashlar:chalk);
    B(x-.005,.403,z1-.022,x+.638,.433,z1+.018,trim);
  }
  B(.267,2.23,s+.073,w-.492,2.869,s+.141,walnut);
  for(const x of [.696,1.103,4.78,5.519])plant(x,2.512,s+.14,.4+.057*x,jade);
  B(.014,-.091,h-.139,w-.018,.184,h+.041,grey);
  B(.006,-.128,h+.028,w-.008,.237,h+.092,steel);
  signFrame(w,h);
  // The light-coloured grid on the west edge of the silver roof.
  B(.337,6.088,h,1.664,8.18,h+.202,zinc);
  B(.407,6.15,h+.195,1.596,8.112,h+.216,harbour);
  B(.961,6.108,h+.192,1.021,8.135,h+.247,ashlar);
  for(const y of [6.757,7.441])B(.375,y,h+.193,1.617,y+.062,h+.242,ashlar);
}

// Ground floor counter and cycle workshop keep the existing specialty
// interiors. Their street openings below are specific to this photograph.
function roomPlan(no,w,z,unit){
  const bar=no===410,p=schedule(0,w,unit,no,z);
  return {...p,sign:bar?ebony:jade,sash:bar?bronze:metal,shell:bar?blackBrick:grey,
    letter:luminous,joinery:false,head:bar?2.881:3.28,sill:bar?1.052:.35,
    axis:bar?.72:2.02,l:bar?.195:1.447,r:bar?1.245:2.593,d:bar?.757:.96,
    windows:bar?[[2.073,w-1.682]]:[[3.267,w-1.273],[w-1.167,w-.453]]};
}
function pull(x,y,z){
  bar(x,y-.147,z,.396,.016,steel,7);
  for(const t of [z+.044,z+.349])rod(v(x,y-.145,t),v(x,y+.011,t),.014,trim,6);
}
function notice(x,y,z,w,h,m){
  B(x-w/2,y,z,x+w/2,y+.012,z+h,m);
  for(let j=0;j<6;j++){
    const u=z+h*(j*.131+.115);
    panel(x-w*.363,x+w*(j===3?.174:.381),y-.006,u,u+.011,j===5?red:grey);
  }
}
function arm(x,z){
  // Bent iron conduit and downward shade above the marquee.
  const p=i=>v(x,-.364+.391*Math.cos(i*Math.PI/10),z+.372*Math.sin(i*Math.PI/10));
  for(let j=0;j<10;j++)rod(p(j),p(j+1),.014,iron,5);
  B(x-.048,-.039,z-.078,x+.052,.046,z+.035,metal);
  bar(x,-.755,z-.078,.094,.053,metal,9,.027);
  bar(x,-.755,z-.15,.089,.137,iron,10,.044);
  bar(x,-.755,z-.17,.022,.105,luminous,10);
}
const bulbPatterns={
  E:['1111','1000','1110','1000','1111'],L:['1000','1000','1000','1000','1111'],
  F:['1111','1000','1110','1000','1000'],U:['1001','1001','1001','1001','0110'],
  R:['1110','1001','1110','1010','1001'],N:['1001','1101','1111','1011','1001'],
  I:['111','010','010','010','111'],T:['11111','00100','00100','00100','00100']
};
function marquee(w,z){
  const left=1.544,right=w-.337,h=3.473;
  B(.019,-.314,2.891,w-.011,.143,z,metal);
  B(.016,-.378,2.865,w-.006,.094,2.933,ebony);
  B(.017,-.404,z-.073,w-.008,.131,z+.014,iron);
  B(.024,-.434,z-.037,w-.006,.092,z+.024,zinc);
  for(let x=.047;x<w-.031;x+=.071)B(x,-.331,2.939,x+.012,-.312,z-.098,iron);
  B(left,-.381,h-.331,right,-.304,h+.302,dark);
  const run='EL FURNITURE',step=(right-left-.41)/run.length;
  const gold=colour(0xd4a05d,.427),bulb=colour(0xffcf69,1.674);
  for(const [k,c]of [...run].entries()){
    if(c===' ')continue;
    const x=left+.204+(k+.5)*step,pattern=bulbPatterns[c];
    type(c,x,-.414,h,step*.797,.421,plum,1,.052,iron);
    for(let j=0;j<5;j++)for(let i=0;i<pattern[j].length;i++){
      if(pattern[j][i]==='0')continue;
      const a=x+step*.658*(i/(pattern[j].length-1)-.5),b=h+.163-j*.0815;
      disc(a,-.433,b,.033,gold,8);
      disc(a,-.442,b,.024,bulb,8);
    }
  }
  for(let j=0;j<6;j++)arm(1.872+1.163*j,z+.156);
  B(1.923,-.321,2.652,w-1.527,.083,2.818,ebony);
  type('THE ANNEX',w*.516,-.335,2.731,1.186,.088,bone,1,.012);
  // Separate circular projecting badge and small EAT + DRINK blade.
  const c=.808;
  for(const t of [3.126,3.572])B(c-.042,-.789,t,c+.042,.121,t+.051,iron);
  rod(v(c-.081,-.878,3.461),v(c+.081,-.878,3.461),.396,ebony,24);
  B(c-.076,-1.416,2.792,c+.076,-.367,3.041,metal);
  for(const side of pair){
    place(v(c,-.878,3.461),Y.scale(side),()=>{
      loop(0,-.088,0,.366,.014,grey,25);
      // Line emblem, simplified at street scale.
      B(-.134,-.096,-.079,.13,-.084,.078,bone);
      for(const s of [-1,1])rod(v(.076*s,-.101,.044),v(.152*s,-.101,.196),.031,bone,5);
      for(let j=0;j<3;j++)B(-.079+j*.069,-.107,-.035,-.063+j*.069,-.092,.043,metal);
      panel(-.503,.51,-.082,-.645,-.442,ivory);
      type('EAT + DRINK',0,-.097,-.541,.916,.123,ebony,1,.012);
    });
  }
}
function tavern(w,z,unit){
  const p=roomPlan(410,w,z,unit),{l,r,d,head:t,sill:s,windows:[[a,b]]}=p;
  shell(p);
  dining(p);
  const side=w-1.462,end=w-.679;
  for(const [u,vv]of [[0,l],[r,a],[b,side],[end,w]]){
    B(u,-.008,.13,vv,.279,1.132,blackBrick);
    B(u,-.006,1.128,vv,.258,t+.08,whiteBrick);
  }
  // Closing leaf inside the narrow west entrance. An adjacent recessed
  // door leads upstairs at the east end, with the violet kick panel.
  B(l,.013,.134,r,d+.104,.266,ash);
  for(const u of [l,r]){
    B(u-.044,.013,.246,u+.047,d+.103,t,blackBrick);
    B(u-.019,-.076,.243,u+.047,.025,t,metal);
  }
  B(l,.011,2.409,r,d+.102,t,ebony);
  panel(l,r,d,.266,2.451,clear);
  frame(l,r,d-.092,.266,2.421,.094,metal,.128);
  for(let i=1;i<7;i++){
    const x=l+(r-l)*i/7;
    B(x-.009,d-.062,.351,x+.009,d+.023,1.183,iron);
  }
  B(l,d-.084,1.126,r,d+.024,1.194,iron);
  notice(.544,d-.041,1.388,.213,.357,blind);
  pull(r-.172,d-.037,1.102);
  type('410',p.axis,-.023,2.601,.419,.156,lintel,1,.023);
  bar(.352,.193,2.214,.193,.023,iron,7);
  globe(.352,.193,2.143,.081,luminous,8);
  panel(side,end,.191,.18,t,clear);
  frame(side,end,.074,.175,t,.07,iron,.156);
  B(side+.027,.071,.23,end-.019,.144,.981,colour(0x46417d));
  B(side+.052,.016,.929,end-.055,.162,1.061,walnut);
  B(side+.168,-.014,.792,end-.163,.127,.868,brass);
  B(side,.042,2.139,end,.158,2.189,iron);
  B(side,.306,.176,end,1.691,.27,oak);
  for(let j=0;j<11;j++){
    const k=.579+j*.264,h=.278+j*.159;
    B(side,k,.188,end,k+.267,h,oak);
    B(side,k-.014,h-.031,end,k+.263,h+.006,bronze);
  }
  B(a,-.011,.132,b,.143,s,blackBrick);
  B(a-.031,-.083,s-.094,b+.048,.148,s+.036,stone);
  panel(a,b,.078,s,t,clear);
  frame(a,b,.017,s,t,.047,iron,.083);
  for(const x of [a+.069,b-.076]){
    B(x-.026,-.035,s,x+.031,.066,t,metal);
    for(let j=0;j<6;j++)B(x-.028,-.043,s+.087+j*.259,x+.035,-.016,s+.134+j*.259,steel);
  }
  rod(v(a+.054,-.164,1.443),v(b-.031,-.164,1.443),.017,brass,7);
  for(let i=0;i<5;i++){
    const x=a+.103+(b-a-.191)*i/4;
    bar(x,-.161,1.049,.396,.015,brass,6);
  }
  B(r+.028,-.156,1.247,a-.06,-.018,2.086,metal);
  notice((r+a)/2,-.171,1.298,.49,.446,bone);
  type('MENU',(r+a)/2,-.175,1.936,.358,.102,trim,1,.013);
  rod(v(a+.242,.018,.766),v(a+.242,-.183,.766),.131,red,12);
  disc(a+.242,-.186,.766,.079,brass,12);
  B(l,.018,t-.006,r,.177,t+.149,ebony);
  marquee(w,z);
}

// Curbside Cycle. Use the open-shop reference to see the merchandise.
// The office source has the roller shutter down, so retain the cassette,
// guides and the patterned folding panel at the return.
const bottleGreen=colour(0x12584d,.413),greenBlack=colour(0x173b3b,.401),
  leaf=colour(0x658436),frost=colour(0xa3b9aa,.291),ink=colour(0x173650);
function cycleFascia(w,z){
  const s=3.28,l=.187,r=w-.179,c=w*.696,y=-.239,h=(s+z)*.5;
  B(.021,-.117,s-.067,w-.024,.172,z,ebony);
  B(l,y,s,r,.093,z-.013,bottleGreen);
  frame(l+.031,r-.032,y-.026,s+.043,z-.061,.021,luminous,.043);
  B(l,-.284,s-.067,r,.021,s+.014,iron);
  B(l,-.293,z-.051,r,.16,z+.011,slateBlue);
  for(const [label,x,width]of [['CURBSIDE',c-1.383,2.002],['CYCLE',c+.922,1.042]])
    type(label,x,y-.049,h,width,.288,luminous,1,.051,greenBlack);
  for(const [i,label]of ['412','Bloor St W','416.920.4933'].entries())
    type(label,.869,y-.039,h+.119-i*.115,[.195,.561,.8][i],.079,bone,1,.021,greenBlack,.114);
  loop(c,y-.042,h,.221,.018,luminous,20);
  for(const j of pair)loop(c+j*.081,y-.047,h-.022,.054,.01,bone,14);
  for(const [a,b,d,e]of [[-.083,-.021,-.014,-.041],[-.014,-.041,-.036,.063],[-.036,.063,-.084,-.019],[-.036,.063,.052,.063],[.052,.063,-.008,-.041],[.081,-.02,.037,.122],[-.011,-.095,-.011,-.162]])
    rod(v(c+a,y-.051,h+b),v(c+d,y-.051,h+e),.007,bone,5);
  tri(v(c-.044,y-.051,h-.143),v(c-.012,y-.051,h-.187),v(c+.023,y-.051,h-.143),bone);
}
function sideDoor(a,b,d,t){
  frame(a,b,d-.091,.182,t,.074,bronze,.125);
  panel(a,b,d,.181,t,clear);
  B(a+.026,d-.083,2.432,b-.021,d+.058,2.515,ochre);
  B(a+.069,d-.107,.241,b-.07,d+.018,1.15,ink);
  B(a+.064,d-.092,1.181,b-.065,d-.064,2.423,pale);
  for(const [j,label]of ['ATELIER','PILATES'].entries())
    type(label,(b+a)*.5,d-.113,1.913-.103*j,.461,.071,iron,1,.016);
  for(let j=0;j<5;j++)panel(a+.269,b-.219-.038*(j%3),d-.122,.524+j*.073,.536+j*.073,trim);
  pull(b-.118,d-.084,1.056);
  for(let i=0;i<12;i++){
    const y=d+.32+i*.266,z=.244+i*.165;
    B(a,y,.139,b,y+.268,z,maple);
    B(a,y-.021,z-.046,b,y+.272,z+.003,oak);
  }
  B(a-.029,d+.011,.172,a+.037,4.913,t,ashlar);
  B(b-.054,d+.023,.158,b+.033,4.937,t,crema);
  rod(v(b-.152,d+.454,1.167),v(b-.149,4.164,2.986),.024,metal,8);
  B(a,d+.451,t-.114,b,d+.552,t+.011,luminous);
}
function entry412(p){
  const {l,r,d,head:t}=p;
  B(.01,-.071,.129,.301,d+.113,t,slateBlue);
  B(.312,.033,.127,r,d+.128,.197,ash);
  B(.303,.023,t-.054,r+.064,d+.079,t+.042,iron);
  sideDoor(.353,l-.043,d,t-.052);
  panel(l,r,d,.196,t,clear);
  frame(l,r,d-.087,.187,t,.071,bronze,.134);
  B(l,d-.109,2.508,r,d+.059,2.598,ochre);
  B(l,d-.106,1.131,r,d+.041,1.413,grey);
  B(l+.043,d-.116,1.11,r-.039,d-.093,1.157,bronze);
  B(l+.042,d-.116,1.397,r-.042,d-.092,1.443,bronze);
  type('412',p.axis,d-.146,2.901,.849,.446,ashlar,1,.032,grey);
  pull(l+.119,d-.078,.912);
  notice(p.axis-.081,d-.035,1.771,.307,.37,harbour);
  notice(p.axis+.278,d-.034,1.789,.153,.243,ashlar);
  for(const x of [l+.138,r-.141]){
    disc(x,d-.071,1.599,.078,bone,13);
    loop(x,d-.077,1.602,.054,.009,bottleGreen,14);
  }
  B(.302,.079,.281,.349,d,2.477,metal);
  place(v(.352,0),Y,()=>{
    type('INTRO',.479,-.009,1.943,.586,.119,ashlar,1,.011);
    for(let j=0;j<4;j++)panel(.184,.755-(j%3)*.098,-.009,1.613-j*.061,1.631-j*.061,trim);
    loop(.475,-.012,1.181,.113,.012,trim,18);
  });
  B(.118,-.134,1.397,.244,-.059,1.632,ebony);
  for(let j=0;j<4;j++)disc(.198,-.142,1.434+j*.033,.009,trim,6);
  // Angled leaf beside the entry. A narrow strip retains the green-blue
  // chain motif on the outer face of the rolled grille.
  span([r,d-.062],[3.267,0],u=>{
    B(0,-.029,.135,u,.136,.356,clay);
    panel(0,u,.037,.353,t-.131,clear);
    frame(0,u,-.063,.332,t-.142,.06,iron,.137);
    B(.072,-.034,.379,.217,.021,3.061,greenBlack);
    for(let j=0;j<8;j++){
      const h=.536+.335*j;
      loop(.143,-.043,h,.073,.021,j%2?frost:leaf,12,1.837);
    }
    B(0,-.071,t-.147,u,.127,t+.013,ebony);
  });
}
function decal(l,r,s){
  // Partial tree silhouettes on the glass leave the baskets visible.
  const col=colour(0xd0d2b8,.29);
  for(const [x,d]of [[l+.251,1],[r-.337,-1]]){
    const p=(a,h)=>v(x+a*d,.041,h);
    quad(p(-.041,s+.137),p(.044,s+.154),p(.012,3.102),p(-.024,3.102),col);
    for(const [z,dx,dz]of [[2.414,.425,.463],[2.672,-.178,.241],[2.874,.19,.239]]){
      const a=p(0,z),b=p(dx,dz+z),c=p(dx*.545,z+dz*.679);
      rod(a,c,.024,col,5,.019);rod(c,b,.019,col,5,.012);
      rod(c,p(dx*.399,z+dz*.957),.013,col,4,.006);
    }
    for(let j=0;j<9;j++){
      const u=x+(j-4)*.047;
      tri(v(u-.033,.028,s+.096),v(u+.036,.028,s+.096),v(u+.073,.028,s+.196+.055*(j%4)),frost);
    }
  }
}
function bikeShop(w,z,unit){
  const p=roomPlan(412,w,z,unit),{sill:s,head:t,windows:[[l,r],[a,b]]}=p;
  shell(p);
  // Existing stock and basket bicycles remain, set inside the new angled
  // reveal. Keep the service wall clear of the independent office stair.
  const stock={...p,a:2.418,r:3.267,deep:p.deep-.693,windows:[[3.269,r],[a,b]]};
  place(v(0,.679),X,()=>retail(stock));
  cycleFascia(w,z);
  entry412(p);
  B(l,.011,.119,r,.173,s+.052,blackBrick);
  B(r,-.051,.14,w,.207,1.17,blackBrick);
  B(b,-.051,1.126,w,.112,t,blackBrick);
  for(const u of [l,r,a,b])B(u-.043,-.068,s,u+.044,.157,t,metal);
  panel(l,r,.064,s,t-.118,clear);
  frame(l,r,-.051,s,t-.163,.074,metal,.138);
  panel(a,b,.081,1.123,t-.203,clear);
  frame(a,b,-.026,1.094,t-.176,.069,iron,.112);
  const c=(l+r)*.5;
  B(c-.011,.049,s+.034,c+.013,.089,t-.073,alloy);
  B(l-.071,-.164,t-.187,b+.124,.206,t+.004,iron);
  for(let j=0;j<4;j++)B(l-.031,-.175,t-.166+j*.037,b+.083,-.128,t-.152+j*.037,grey);
  decal(l,r,s);
  B(l+.027,.17,s+.018,r-.038,.974,s+.096,walnut);
  for(const [x,m]of [[l+.392,red],[r-.417,seat]]){
    B(x-.112,.319,s+.104,x+.103,.588,s+.386,m);
    B(x-.117,.307,s+.336,x+.108,.552,s+.367,ebony);
    for(const u of [x-.092,x+.071])B(u,.29,s+.239,u+.019,.321,s+.352,brass);
    loop(x,.289,s+.239,.05,.009,ivory,12);
  }
  // Narrow meter between 410 and 412.
  for(const u of [w-.312,w-.087]){
    bar(u,-.199,.177,.443,.028,steel,7);
    rod(v(u,-.201,.607),v(u,.058,.607),.032,zinc,7);
  }
  rod(v(w-.363,-.201,.613),v(w-.047,-.198,.613),.038,steel,7);
  rod(v(w-.21,-.272,.539),v(w-.21,-.102,.539),.099,steel,12);
  disc(w-.21,-.274,.539,.065,trim,14);
  rod(v(a+.236,-.169,.755),v(a+.236,.014,.755),.069,iron,9);
  disc(a+.236,-.172,.755,.066,clay,11);
}
