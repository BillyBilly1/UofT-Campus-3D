// Golden arches at Yonge and Grenville. The contemporary straight-on
// photograph shows a recessed south portal, a narrow bay at the north
// end, one continuous raised dining window and a pair of suspended
// rails. The earlier rounded entrance survives inside the recess.
import { B,M,v,X,Y,Z,quad,tri,rod,panel,face,place,group,glazing,emitter,ash,lead,zinc,iron,cream,oak,brass } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { mounted } from './grenville-letters.js';
import { elevation } from './assembly.js';
import { arches,turn,leases } from './grenville-site.js';
const steel=new M(0xb8b9b5,.46),brushed=new M(0x888581,.451),espresso=new M(0x413733,.418);
const gold=new M(0xf7c522,1.416),scarlet=new M(0xc02224,.439),cherry=new M(0x982726,.0218);
const crimson=new M(0xab201f,.439),edge=new M(0x29292d,.436),post=new M(0x3d3e40,.426);
const creamLine=new M(0xe4e0d5,.42),white=new M(0xf3f3e3,1.176),backlit=new M(0xffedbc,1.524);
const lid=new M(0x656468,.442),granite=new M(0x94776c,.0216),sand=new M(0xb89884,.0216);
const grey=new M(0x71655b,.0214),mat=new M(0x373633,.0217),oakDark=new M(0x513f35,.0218);
const wood=new M(0xb69a70,.0218),birch=new M(0xc4ae89,.0218),tile=new M(0x8f816e,.0216);
const clear=glazing(-8),glass=glazing(-7),frit=new M(0xb6c0b1,.444),ice=new M(0x83aaae,.413);
const ochre=new M(0xd18e3c,.462),leaf=new M(0x982321,1.176),green=new M(0x477045,.422);
function logo(x,y,z,k){
  // The inner curve rises above the outside feet. The two arcs
  // converge directly above the little red maple leaf.
  const point=(s,i,d,t=0)=>{
    const a=i*Math.PI/24;
    const r=(.384-.143*d)*Math.cos(a);
    const h=.045+(1.364-.133*d)*Math.sin(a);
    return v(x+s*(.348+r)*k,y+t,z+k*h);
  };
  for(const s of [-1,1])for(let i=0;i<24;i++){
    const a=point(s,i,0),b=point(s,i,1),d=point(s,i+1,1),c=point(s,i+1,0);
    if(s>0)quad(a,c,d,b,gold);else quad(a,b,d,c,gold);
    quad(a,point(s,i,0,.097),point(s,i+1,0,.097),c,ochre);
    quad(b,d,point(s,i+1,1,.097),point(s,i,1,.097),gold);
  }
  const p=v(x,y-.049,z+.606*k);
  const loop=[[-.027,.474],[.029,.474],[.016,.563],[.107,.539],[.099,.574],[.18,.652],[.136,.657],
    [.147,.724],[.087,.677],[.074,.714],[.058,.653],[.067,.779],[.026,.741],[0,.822],
    [-.034,.736],[-.066,.777],[-.059,.661],[-.109,.706],[-.105,.687],[-.168,.723],
    [-.147,.658],[-.179,.641],[-.103,.578],[-.121,.539],[-.012,.553],[-.027,.474]];
  for(let j=1;j<loop.length;j++){
    const q=k0=>v(x+loop[k0][0]*k,y-.048,z+loop[k0][1]*k);
    tri(p,q(j-1),q(j),leaf);
  }
}
function seat(fine){
  B(-.227,-.196,.389,.219,.209,.457,espresso);
  B(-.212,.188,.469,.216,.248,.86,oakDark);
  for(const s of [-1,1])for(const k of [-1,1]){
    rod(v(s*.172,k*.19,.01),v(s*.161,k*.158,.431),.026,brushed,5);
  }
  if(fine){
    B(-.183,.165,.553,.185,.195,.818,cherry);
    for(const y of [-.161,.181])rod(v(-.161,y,.213),v(.157,y,.213),.017,brushed,4);
  }
}
function sandwich(fine){
  // Small moulded model in the menu and window light boxes.
  const plate=(r,z,m)=>{
    const p=j=>v(r*Math.cos(j*Math.PI/9),-.027,z+.028*Math.sin(j*Math.PI/9));
    for(let i=0;i<18;i++)tri(v(0,-.027,z),p(i),p(i+1),m);
  };
  plate(.16,-.092,ochre);plate(.159,-.031,espresso);plate(.17,.016,green);
  B(-.163,-.035,.027,.158,-.007,.069,scarlet);
  plate(.137,.073,birch);
  for(let i=0;i<15;i++){
    const p=j=>v(.164*Math.cos(j*Math.PI/15),-.038,.081+.113*Math.sin(j*Math.PI/15));
    tri(v(0,-.039,.081),p(i),p(i+1),ochre);
  }
  if(fine)for(const [x,z]of [[-.072,.129],[.046,.157],[.099,.117],[-.013,.134]])
    rod(v(x,-.042,z),v(x+.026,-.043,z+.008),.006,creamLine,4);
}
function counter(fit){
  B(.937,14.37,.189,9.86,15.503,1.181,espresso);
  B(.846,14.211,1.117,9.931,15.534,1.231,creamLine);
  for(let i=0;i<15;i++){
    const x=1.117+i*.567;
    B(x,14.311,.239,x+.49,14.424,1.113,wood);
  }
  B(1.224,14.205,.421,4.233,14.337,.867,espresso);
  label('PICK UP HERE',2.714,14.173,.536,2.426,.193,white);
  for(const x of [5.221,6.908,8.835]){
    B(x-.16,14.677,1.197,x+.23,14.899,1.567,steel);
    B(x-.373,14.533,1.502,x+.372,14.639,1.886,edge);
    B(x-.336,14.507,1.544,x+.331,14.55,1.813,lid);
  }
  for(const [i,name]of ['MEALS','BURGERS','FRIES','CAFE','DRINKS'].entries()){
    const x=1.114+i*1.562;
    B(x,15.37,2.182,x+1.531,15.498,3.198,edge);
    B(x+.04,15.331,2.221,x+1.489,15.404,3.159,white);
    B(x+.079,15.314,2.839,x+1.463,15.391,3.101,i===3?espresso:crimson);
    label(name,x+.71,15.283,2.886,1.114,.147,white);
    fit(sandwich,x+.422,15.295,2.503,1.23,1.14,38);
    for(let j=0;j<4;j++){
      const h=2.309+.124*j;
      B(x+.784,15.301,h,x+1.366,15.319,h+.023,espresso);
    }
  }
  B(1.188,13.217,.221,2.647,14.299,1.159,lead);
  B(1.188,13.179,1.138,2.694,14.308,1.246,steel);
  for(let j=0;j<3;j++){
    const z=1.258+.192*j;
    B(1.2,13.231,z,2.673,14.099,z+.044,brushed);
    for(let k=0;k<5;k++){
      const x=1.389+k*.244;
      rod(v(x,13.414,z+.059),v(x,13.414,z+.127),.094,j===1?oak:ochre,9,.069);
    }
  }
  panel(1.221,2.681,13.213,1.267,1.83,glass);
  B(1.188,13.175,1.816,2.712,14.307,1.921,espresso);
  label('McCAFE',1.918,13.191,.726,1.078,.19,creamLine);
  for(const x of [1.439,3.183,6.021,7.472,9.017]){
    B(x-.514,17.031,.213,x+.532,18.263,2.218,brushed);
    B(x-.481,16.972,.393,x+.489,17.098,1.827,steel);
    B(x-.428,16.903,1.214,x-.38,17.087,1.678,edge);
  }
}
function furniture(w,fit){
  B(.144,2.199,.098,w-.198,21.542,.235,tile);
  B(3.257,.063,.118,9.823,3.637,.233,tile);
  B(.099,.171,3.099,w-.133,21.338,3.365,espresso);
  B(.122,19.412,.196,w-.186,20.146,3.229,post);
  B(w-.338,.014,.189,w,20.264,3.524,wood);
  B(9.317,1.044,.123,9.49,20.362,3.132,oakDark);
  B(9.264,2.732,1.213,9.339,13.962,2.907,brick);
  B(9.213,2.114,2.88,9.386,14.076,3.064,creamLine);
  for(const y of [2.776,3.817,4.937,6.061,7.193,8.295,9.436,10.459,11.589]){
    B(8.152,y,.216,9.184,y+.987,.723,espresso);
    B(8.728,y,.664,9.173,y+.979,1.234,cherry);
    B(8.117,y,.695,8.83,y+.984,.798,cherry);
    B(6.908,y+.087,.914,7.91,y+.892,1.038,wood);
    B(7.313,y+.407,.226,7.52,y+.577,.91,iron);
    fit(seat,6.513,y+.451,.231,1,1,36);
  }
  for(const y of [5.788,8.091,10.311,12.616]){
    B(.619,y-.461,.911,1.926,y+.463,1.022,birch);
    B(1.191,y-.118,.227,1.398,y+.114,.92,steel);
    for(const s of [-1,1])for(const x of [.947,1.632])fit(seat,x,y+s*.691,.232,1,1,38);
  }
  for(const x of [4.087,5.366,6.644,7.922]){
    B(x-.433,.656,.851,x+.404,1.403,.927,wood);
    B(x-.104,.946,.229,x+.103,1.081,.868,brushed);
    fit(seat,x,1.644,.234,1.117,1.012,36);
  }
  // Order kiosks and perforated return panels.
  for(const y of [6.341,9.172]){
    B(4.538,y,.234,5.054,y+.436,1.111,post);
    B(4.367,y-.061,1.066,5.173,y+.397,2.531,creamLine);
    B(4.424,y-.099,1.377,5.11,y+.04,2.474,edge);
    B(4.458,y-.143,1.407,5.051,y+.008,2.431,white);
    B(4.489,y-.159,2.196,5.032,y-.119,2.391,scarlet);
    fit(sandwich,4.773,y-.161,1.811,1.186,1.077,32);
  }
  for(const x of [1.067,2.347,3.781,5.794,7.641,8.854])for(let j=0;j<9;j++){
    const y=1.027+j*1.829;
    rod(v(x,y,3.036),v(x,y,3.153),.081,lid,8);
    rod(v(x,y,3.018),v(x,y,3.059),.073,white,8);
  }
  for(const y of [2.861,6.476,10.828,14.213]){
    B(1.306,y,3.018,8.847,y+.069,3.166,light);
    emitter(v(4.203,y,2.636),4.933,47,0xffe1aa,1);
  }
  counter(fit);
}
const brick=new M(0x773d32,.0231),light=new M(0xf3daa2,1.344);
function portal(){
  const [a,b,d]=leases.mc,c=(a+b)/2;
  B(a,.007,.156,b,d+.152,.244,mat);
  B(.016,-.016,.141,a,.666,3.121,post);
  B(.007,-.041,.181,a-.047,.097,3.162,edge);
  for(const z of [.716,1.349,1.977,2.593])B(.007,-.053,z,a,.111,z+.018,lid);
  B(.044,.121,.176,a,d+.042,3.16,post);
  B(a,.041,.217,a+.084,d+.072,3.136,brushed);
  B(b,.021,.151,b+.632,.762,3.179,post);
  B(b+.023,.021,.147,b+.588,d+.091,3.077,sand);
  B(b-.076,-.008,.196,b+.039,d+.124,3.194,grey);
  for(const x of [a+.043,c,b-.044]){
    B(x-.043,d-.067,.218,x+.046,d+.08,2.65,black);
    B(x-.023,d-.103,.219,x+.031,d+.026,2.614,steel);
  }
  B(a,d-.069,.238,b,d+.041,.327,black);
  B(a,d-.034,2.369,b,d+.116,2.485,black);
  B(a,d-.041,2.469,b,d+.153,3.209,lid);
  panel(a+.061,b-.061,d,.313,2.371,clear);
  for(const s of [-1,1]){
    const x=c+s*.137;
    rod(v(x,d-.141,.871),v(x,d-.141,1.699),.028,brushed,8);
    for(const z of [.909,1.672])rod(v(x,d-.139,z),v(x,d+.026,z),.023,steel,7);
  }
  for(let i=0;i<20;i++){
    const p=k=>v(c+1.01*Math.cos(k*Math.PI/20),d-.048,2.313+.726*Math.sin(k*Math.PI/20));
    const u=p(i),r=p(i+1);
    tri(v(c,d-.048,2.316),u,r,glass);
    rod(u,r,.036,black,6);
  }
  B(a-.014,-.033,3.07,b+.018,d+.089,3.244,espresso);
  for(let j=0;j<7;j++){
    const y=.171+j*.263;
    B(a+.023,y,3.023,b-.022,y+.034,3.084,steel);
    B(a+.053,y,3.009,b-.065,y+.028,3.034,backlit);
  }
  label('470',c,d-.128,2.507,.598,.227,white);
  emitter(v(c,1.316,2.788),2.224,16,0xffdaa2,2);
}
const black=new M(0x1e2125,.411);
function northEntrance(w){
  const [l,r,d]=leases.north;
  B(l,.037,.154,r,d+.159,.201,mat);
  B(l,.041,2.509,r,d+.138,3.268,granite);
  for(const a of [l,r])B(a-.049,.039,.139,a+.071,d+.193,2.626,granite);
  B(l+.077,d-.076,.151,r-.061,d+.117,2.548,post);
  B(l+.161,d-.09,.292,r-.121,d+.063,2.312,black);
  B(r-.231,d-.162,1.084,r-.091,d-.048,1.188,brushed);
  B(r,-.066,.147,w,.709,3.263,granite);
  // Small projecting return has its own arches and fastenings.
  B(r+.073,-.62,2.056,r+.221,.132,2.776,espresso);
  B(r+.042,-.644,2.106,r+.226,-.051,2.727,scarlet);
  place(v(r+.021,-.061,0),Y.scale(-1),()=>logo(.284,-.009,2.219,.304));
  place(v(r+.245,-.63,0),Y,()=>logo(.281,-.009,2.219,.304));
}
function street(w,fit){
  furniture(w,fit);portal();northEntrance(w);
  const l=3.911,r=9.147;
  B(l,-.068,.162,r,.412,.839,granite);
  B(l,-.139,.771,r,.417,.881,sand);
  B(l,-.128,.136,r,.226,.341,edge);
  B(r,-.067,.136,9.854,.507,3.369,granite);
  for(const x of [l,l+1.676,l+3.402,r]){
    B(x-.019,.012,.786,x+.019,.092,3.191,brushed);
    B(x-.019,-.081,.373,x+.017,.041,.756,sand);
  }
  panel(l,r,.036,.876,3.192,clear);
  B(l,-.012,.876,r,.117,.963,post);
  for(const z of [1.556,2.611])B(l,-.003,z,r,.061,z+.017,frit);
  for(const [i,x] of [4.861,6.413,8.173].entries()){
    B(x-.334,.132,1.687,x+.357,.161,2.49,i===2?scarlet:creamLine);
    fit(sandwich,x,.122,2.01,1.334,1.37,31);
    label(['MEAL','COFFEE','FRIES'][i],x,.09,2.312,.503,.092,i===2?creamLine:espresso);
  }
  B(-.019,-.108,3.107,w+.018,.492,4.991,lid);
  B(-.016,-.146,3.159,3.842,.441,4.978,scarlet);
  B(3.846,-.143,3.146,w+.019,.452,4.967,post);
  for(const [a,b,m]of [[-.019,3.823,crimson],[3.862,w,edge]])B(a,-.176,3.553,b,.138,3.579,m);
  B(-.047,-.176,4.944,w+.027,.539,5.052,post);
  logo(1.852,-.289,3.536,.901);
  mounted("McDonald's",7.49,-.284,3.889,4.687,.551,creamLine,.169,.381,.113,edge);
  B(.017,-.749,3.021,9.286,.074,3.278,steel);
  B(-.037,-.754,3.218,9.327,.102,3.313,creamLine);
  B(.008,-.728,3.011,9.253,-.567,3.087,lid);
  for(let j=0;j<7;j++){
    const x=.471+j*1.304;
    B(x,-.696,2.991,x+.029,-.016,3.069,brushed);
  }
  // The feed to the channel letters is exposed above the narrow
  // passage at right, then turns down to the projecting symbol.
  const path=[[9.648,4.162],[10.832,4.162],[11.061,4.09],[11.163,3.903],[11.163,2.762]];
  for(let i=1;i<path.length;i++){
    const p=j=>v(path[j][0],-.169,path[j][1]);
    rod(p(i-1),p(i),.021,black,6);
  }
}
function grilleDoor(a,b){
  B(a,-.021,.178,b,.143,2.571,espresso);
  B(a+.091,-.024,.221,b-.086,.091,2.397,lid);
  B(a+.136,-.049,.298,b-.141,.083,.537,brushed);
  B(a+.121,-.071,1.064,a+.308,.01,1.134,steel);
  for(let j=0;j<9;j++){
    const z=1.261+j*.064;
    B(a+.176,-.061,z,b-.178,.039,z+.043,post);
  }
  B(a+.172,-.246,2.661,b-.211,-.039,2.789,post);
  B(a+.214,-.201,2.633,b-.226,-.046,2.677,backlit);
}
function side(w,fit){
  // Long Grenville elevation with the historical corner entrance
  // at the far east, a setback beside the seating and a service
  // wall to the west. Window divisions behind the trees are estimates.
  const p=12.073,q=21.487,r=26.812;
  B(.006,.017,.176,p,.412,4.912,wall);
  B(.022,-.043,.144,p,.177,.721,granite);
  B(.112,-.062,3.337,p,.268,3.441,sand);
  grilleDoor(1.687,2.893);
  for(const [a,b,h,k]of [[4.172,6.68,1.143,2.519],[7.744,10.486,2.199,2.833]]){
    B(a,-.072,h,b,.218,k,post);
    for(let j=0;j<13;j++){
      const z=h+.072+(k-h-.133)*j/13;
      B(a+.068,-.124,z,b-.066,.062,z+.028,lead);
    }
    B((a+b)*.5-.032,-.159,h,(a+b)*.5+.034,.09,k,espresso);
  }
  B(11.483,-.037,.198,11.936,.256,3.224,shade);
  rod(v(11.234,-.117,.188),v(11.234,-.117,3.321),.046,brushed,7);
  B(p,.033,.171,13.053,.216,3.349,granite);
  B(14.898,-.013,.196,15.562,.299,3.392,sand);
  B(q,.029,.137,q+.992,.438,3.317,granite);
  B(r,.021,.151,r+1.083,.337,3.374,post);
  B(w-.673,.014,.131,w,.51,3.191,post);
  for(const [a,b,n] of [[13.053,14.918,1],[15.565,q,4],[q+.973,r,3],[r+1.082,w-.676,1]]){
    B(a,-.051,.153,b,.464,.786,granite);
    B(a,-.121,.688,b,.227,.811,sand);
    B(a,-.103,.142,b,.203,.371,post);
    for(let i=0;i<n;i++){
      const x=a+(b-a)*i/n,u=a+(b-a)*(i+1)/n;
      panel(x,u,.035,.791,3.218,clear);
      B(x-.029,-.021,.772,x+.031,.187,3.239,black);
      B(u-.021,-.037,.781,u+.027,.138,3.238,black);
      for(const z of [1.304,2.568])B(x,-.013,z,u,.087,z+.026,frit);
      if(i===1){
        B(x+.169,.22,1.65,u-.18,.236,2.396,scarlet);
        fit(sandwich,(x+u)*.5,.191,1.887,1.46,1.27,33);
        label('McCAFE',(x+u)*.5,.172,2.171,.742,.123,creamLine);
      }
    }
  }
  B(p-.019,-.077,3.118,w,.291,5.013,post);
  B(0,-.123,4.931,w+.023,.317,5.078,edge);
  B(w-4.104,-.147,3.174,w+.013,.343,4.982,scarlet);
  B(p,-.109,3.493,w-4.106,.141,3.531,black);
  B(w-4.096,-.158,3.508,w,.123,3.539,crimson);
  for(const x of [w-13.004,w-9.139,w-4.079,w-.741])B(x,-.152,3.218,x+.016,.048,4.953,edge);
  logo(w-2.178,-.244,3.504,.862);
  mounted("McDonald's",w-7.883,-.242,3.877,4.72,.582,creamLine,.163,.366,.091,edge);
  B(q+.911,-.558,3.029,w+.112,.122,3.218,steel);
  B(q+.895,-.589,3.177,w+.117,.071,3.289,creamLine);
  for(const x of [17.187,20.414,23.862,26.487,28.741]){
    rod(v(x,-.301,3.029),v(x,-.301,3.113),.079,post,8);
    rod(v(x,-.3,3.019),v(x,-.3,3.057),.065,backlit,8);
  }
  emitter(v(1.914,-.319,2.432),1.855,8,0xffcd88,2);
}
const wall=new M(0x56413b,.0231),shade=new M(0x534445,.0216);
export function grenvilleArches(){
  group('央街格伦维尔街麦当劳 · McDonald’s at 470 Yonge');
  elevation(...arches,street);
  elevation(...turn,side);
}
