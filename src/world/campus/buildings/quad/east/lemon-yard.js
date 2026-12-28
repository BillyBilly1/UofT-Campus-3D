// T139481, T139480 and T139478. Three roof levels, an inset
// equipment court on the south and the long west return. The blind
// party wall overlooking 512 is visible in the city's photo 20.
// Fenestration of the rear apartments is inferred.
import { B,M,v,rod,quad,tri,panel,span,group,grille,lead,zinc,iron,ash } from '../../axis-north/fabric.js';
import { elevation,cooler,exhaust } from './assembly.js';
import { slats,studio,dining,centuryFlat } from './suites.js';
import { narrow,hopper,broad,workshop,lowerSash,hood,rainPipe,steelDoor,services,
  roofMembrane,conduit,duct } from './st-luke-craft.js';
import { effiSouth,jambPoint } from './kitchen-site.js';
import { lemonEnds,lemonWest } from './lemon-site.js';
const brick=new M(0x8e5442,.0231),fade=new M(0x986858,.0231),patch=new M(0x9d6c57,.0231);
const band=new M(0x794936,.0231),mottled=new M(0x906b5b,.0231),cement=new M(0x8f7f72,.0214);
const cap=new M(0xc7b6a3,.0216),tread=new M(0xa59d92,.0214),ironstone=new M(0x573e31,.0216);
const bitumen=new M(0x625d5c,.0219),tar=new M(0x585154,.0219),timber=new M(0x987255,.0218);
const flint=new M(0x584846,.376),dark=new M(0x313337,.337),aluminium=new M(0xceccc2,.401);
const rear=10.707,patio=7.633,street=11.246;
const courtEnd=[1543.15,-144.8];
function coping(w,t,m,z=.237){
  B(.006,-.053,t-.127,w+.005,.136,t+z,m);
  B(-.023,-.114,t+z-.039,w+.029,.187,t+z+.028,cap);
  B(-.031,-.128,t+z+.014,w+.035,.198,t+z+.076,lead);
}
function bay(fit,x,z,t,r,frame,contents,arch,m){
  const l=x-r,b=x+r;
  lowerSash(fit,x,r*2,z,t,frame,cement,contents);
  if(arch){
    B(l-.064,-.064,t,b+.077,.123,t+.108,band);
    hood(x,r+.05,t,.126,m,.062,.18,11);
  }else B(l-.137,-.086,t,b+.126,.224,t+.184,cap);
}
function backWall(w,fit){
  // West lane. A glazed return to the stair shares the masonry plinth
  // with a recessed exit, infilled doorway and two transfer grilles.
  B(.003,.018,.105,w,.227,3.696,fade);
  B(.014,-.048,.121,w,.141,.662,cement);
  steelDoor(1.237,1.082,2.497,.253,dark,true);
  B(.512,-.548,2.883,2.016,.093,3.017,lead);
  B(.483,-.612,2.821,2.043,-.536,2.927,zinc);
  for(const x of [.634,1.941])rod(v(x,-.516,2.952),v(x,-.063,3.393),.024,iron,5);
  grille(2.662,4.017,-.088,2.293,3.041,iron);
  B(4.435,-.061,.598,6.014,.059,2.867,patch);
  B(4.33,-.091,2.772,6.109,.048,2.935,band);
  services(6.584,1.431,.419);
  B(7.228,-.081,1.089,8.387,.114,2.63,ironstone);
  grille(7.296,8.326,-.119,1.152,2.561,zinc);
  let a=0;
  for(const [x,r,s] of [[1.507,.611,true],[4.007,.807,false],[6.547,.731,false],[8.153,.336,true]]){
    const l=x-r,b=x+r;
    panel(a,l,0,3.681,rear,fade);
    panel(l,b,0,3.681,4.337,fade);
    bay(fit,x,4.337,6.317,r,s?narrow:hopper,s?slats:dining,true,brick);
    panel(l,b,0,6.317,7.515,fade);
    bay(fit,x,7.515,9.641,r,s?narrow:broad,s?dining:centuryFlat,true,brick);
    panel(l,b,0,9.641,rear,fade);a=b;
  }
  panel(a,w,0,3.681,rear,fade);
  for(const x of [.187,2.852,w-.141])B(x-.107,-.099,.084,x+.114,.125,rear+.066,brick);
  B(0,-.113,3.491,w,.132,3.623,band);
  B(-.026,-.152,rear-.328,w+.022,.114,rear-.104,brick);
  B(-.062,-.186,rear-.163,w+.058,.22,rear-.047,band);
  coping(w,rear,brick);
  rainPipe(2.571,.459,rear);
  rainPipe(w-.472,.531,rear);
}
function rearReturn(w,fit){
  B(.018,.027,.116,w,.216,3.641,mottled);
  steelDoor(5.39,1.253,2.632,.257,iron,true);
  B(4.661,-.293,2.952,6.114,.167,3.095,cap);
  B(.603,-.059,.631,2.805,.023,2.844,patch);
  grille(.884,2.581,-.13,1.94,2.639,iron);
  services(3.694,1.327);
  for(const [x,z,t,r] of [[1.489,4.36,6.183,.62],[5.496,4.437,6.261,.802],
    [1.48,7.428,9.656,.632],[5.467,7.509,9.619,.745]]){
    const side=x<3;
    const a=side?0:3.384,b=side?3.384:w,h=z<7?6.946:rear,l=z<7?3.631:6.946;
    panel(a,x-r,0,l,h,mottled);panel(x+r,b,0,l,h,mottled);
    panel(x-r,x+r,0,l,z,mottled);panel(x-r,x+r,0,t,h,mottled);
    bay(fit,x,z,t,r,side?broad:workshop,z<7?slats:studio,false,patch);
  }
  B(3.082,-.089,.133,3.29,.158,rear+.114,band);
  B(.008,-.091,3.487,w+.051,.132,3.623,band);
  B(.006,-.089,6.809,w+.048,.173,6.919,brick);
  rainPipe(3.451,.422,rear);
  coping(w,rear,mottled);
}
function screenedRoof(a,b,z,t,m){
  span(a,b,w=>{
    panel(0,w,0,z,t,m);coping(w,t,m);
  });
}
function wells(a,b,m,front){
  elevation(a,b,(w,fit)=>{
    const high=front?street:rear;
    const l=front?.975:2.566,b=front?2.259:4.017;
    panel(0,l,0,patio-.076,high,m);
    panel(l,b,0,patio-.078,8.293,m);
    lowerSash(fit,(l+b)*.5,b-l,8.291,9.978,broad,cement,front?studio:slats);
    panel(l,b,0,9.977,high,m);panel(b,w,0,patio-.077,high,m);
    if(front){
      B(4.456,-.034,8.117,5.524,.063,10.323,mottled);
      grille(4.581,5.391,-.124,9.064,9.936,lead);
      rainPipe(w-.577,patio+.287,street);
    }else{
      B(5.876,-.106,patio+.113,7.027,.129,9.881,lead);
      B(5.937,-.128,patio+.172,6.965,.1,9.786,flint);
      B(6.728,-.164,patio+1.061,6.869,-.115,patio+1.309,zinc);
      rainPipe(.383,patio+.311,rear);
    }
    coping(w,high,m);
  });
}
function southGable(a,b,end){
  // Exposed southwest return above the former low diner. The lead
  // flashing follows the actual change of rake at the front eaves.
  const base=.167,head=11.258;
  const coat=new M(0xb8a994,.0231),chalk=new M(0xc4b6a6,.0231);
  span(a,b,w=>{
    panel(0,w,0,base,head,fade);
    panel(.109,w-.149,-.006,4.559,head-.283,coat);
    // Roof-line ghost of an earlier neighbour, whitewash surviving at
    // the east end. A metal tie and patches of red masonry show through.
    for(const [a,b,z,t]of [[.192,2.78,9.966,10.606],[2.338,5.63,5.108,8.089],
      [5.717,8.32,5.316,9.97],[8.254,9.412,7.836,9.967],[8.396,w-.126,5.136,6.891]])
      panel(a,b,-.018,z,t,chalk);
    for(const [a,b,z,t]of [[8.776,9.596,7.239,7.986],[8.387,9.22,7.789,8.285],
      [8.555,8.857,8.272,8.564],[8.783,9.852,7.056,7.287],[7.016,7.586,8.978,9.312],
      [.353,.673,9.745,10.124],[5.258,5.762,5.119,6.326],[7.35,8.124,10.451,10.713]])
      panel(a,b,-.028,z,t,z>8?brick:patch);
    rod(v(6.334,-.089,5.06),v(6.293,-.081,10.867),.029,lead,6);
    B(.067,-.048,head-.272,w-.016,.118,head-.041,brick);
    B(.035,-.084,head-.109,w+.018,.145,head+.033,cap);
    B(.19,-.071,4.668,w-.292,.103,4.829,band);
    for(const x of [1.782,3.765]){
      B(x-.582,-.027,7.914,x+.583,.086,9.716,patch);
      B(x-.621,-.041,9.581,x+.615,.127,9.744,brick);
    }
    B(w-.937,-.029,6.633,w-.921,.032,head-.291,band);
  });
  span(b,end,w=>{
    panel(0,w,0,base,7.761,fade);
    tri(v(0,0,7.757),v(w,0,7.76),v(0,0,head+.017),fade);
    quad(v(.003,-.067,head-.105),v(w,-.076,7.556),v(w,-.077,7.817),v(0,-.067,head+.024),cap);
  });
}
function roofFace(){
  const [,a,b,c]=effiSouth;
  const [m,n,p,u,t,q,r,f,e]=lemonWest;
  const k=jambPoint(lemonEnds,.025,1.049),l=jambPoint(lemonEnds,8.924,1.049);
  roofMembrane([k,l,courtEnd,r,f],street,bitumen);
  roofMembrane([courtEnd,c,q,r],patio,tread);
  roofMembrane([c,b,a,m,n,p,u,t,q],rear,tar);
  elevation(a,m,backWall);
  elevation(m,n,rearReturn);
  screenedRoof(n,u,.137,rear,fade);
  elevation(u,t,(w,fit)=>{
    panel(0,w,.081,.171,4.209,fade);
    panel(0,.978,0,4.131,rear,fade);
    panel(.978,2.671,0,4.137,7.78,fade);
    lowerSash(fit,1.823,1.69,7.778,9.373,workshop,ironstone,slats);
    panel(.978,2.674,0,9.372,rear,fade);panel(2.667,w,0,4.131,rear,fade);
    B(3.314,-.064,5.636,5.911,.012,8.271,patch);
    grille(3.691,5.359,-.132,7.402,8.038,lead);
    coping(w,rear,brick);
  });
  screenedRoof(t,q,.157,rear,fade);
  screenedRoof(q,r,.149,patio,fade);
  screenedRoof(r,f,.151,street,brick);
  southGable(f,k,e);
  wells(q,c,brick,false);wells(courtEnd,r,fade,true);
  screenedRoof(c,b,patio-.127,rear,brick);
  screenedRoof(l,courtEnd,10.794,street,brick);
  // 2024 ortho shows a pale, angular screen with short returns.
  const screens=[[1535.41,-152.861],[1537.05,-151.875],[1540.825,-151.866],[1543.15,-152.721]];
  for(let i=0;i<3;i++)span(screens[i],screens[i+1],w=>{
    B(0,-.022,patio,w,.089,patio+.783,lead);
    const n=Math.ceil(w/.211);
    for(let j=0;j<n;j++)B(w*j/n+.008,-.038,patio+.023,w*(j+1)/n-.006,.062,patio+.765,timber);
    B(-.014,-.071,patio+.734,w+.013,.137,patio+.837,aluminium);
  });
  for(let x=1535.631;x<1542.98;x+=.555)B(x,-152.784,patio,x+.021,-145.117,patio+.019,ash);
  conduit(1537.649,-150.617,1537.659,-147.408,patio+.146,.087);
  duct([[1536.647,-149.934],[1536.647,-146.521],[1539.544,-146.521]],patio+.102,.294,.233);
  exhaust(1536.776,-150.619,patio,.213,.557);
  exhaust(1538.409,-150.791,patio,.163,.281);
  cooler(1537.154,-148.229,patio,.962,1.693,.611,1);
  cooler(1521.977,-151.695,rear,1.216,2.371,.863,2);
  cooler(1532.677,-148.174,rear,1.991,1.204,.691,1);
  exhaust(1534.107,-147.472,rear,.294,.636);
  conduit(1522.113,-151.793,1522.073,-153.211,rear+.148,.083);
  for(const x of [1525.037,1529.218,1533.25])B(x,-153.677,rear,x+.03,-145.227,rear+.023,lead);
  // Two pale rectangular rooflights, sitting proud of the roof field.
  for(const [x,y] of [[1547.51,-152.156],[1548.514,-149.556]]){
    B(x,y,street,x+1.061,y+1.043,street+.217,lead);
    B(x+.045,y+.036,street+.182,x+1.012,y+1.002,street+.297,aluminium);
    B(x+.126,y+.111,street+.284,x+.943,y+.912,street+.312,tread);
    B(x+.506,y+.102,street+.295,x+.566,y+.973,street+.356,zinc);
  }
  for(const y of [-151.678,-149.451,-147.089])
    B(1543.348,y,street,1552.953,y+.047,street+.027,lead);
  B(1543.776,-153.449,street,1543.933,-144.974,street+.193,cap);
}
export function lemonYard(){
  group('央街旧宅西楼与露台 · 514–516 Yonge rear apartments and roof well');
  roofFace();
}
