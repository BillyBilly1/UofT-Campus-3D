// 468 Bloor St W. Room layout anchored to the shop's own photographs.
// See docs/bloor-468.md for the main-floor evidence and estimated returns.
import {B,v,Y,place,quad,panel,rod,emitter,glazing,pair} from '../bloor/detail.js';
import {colour,bar,disc,globe,loop,frame,metal,ebony} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {bottle,plant} from './shop-room.js';

const leather=colour(0x242226,.386),hide=colour(0x353438,.417),seam=colour(0x151419,.36);
const chrome=colour(0xc4c3bc,.454),steel=colour(0x797873,.441),rim=colour(0x424348,.412);
const plaster=colour(0x9d9286,.0214),stone=colour(0xa08e7b,.0214),mortar=colour(0x64584b,.0214);
const ivory=colour(0xf9eeda,.26),warm=colour(0xffebc5,1.79),white=colour(0xf7faf8,1.43);
const paint=colour(0x1f2023,.37),navy=colour(0x273d6a),red=colour(0xb5362a),green=colour(0x2b5142);
const blackGlass=colour(0x161a20,.438),blueGlass=colour(0x283543,.43),mirror=colour(0xb6b6ae,.463);
const labels=[ivory,green,navy,colour(0xd39b29),colour(0x396379),ivory,red];

// Ribbed cushions have a rolled leading edge and a continuous stitched pad.
// Local +Y is the chair back. A cast rail rises from either side of the base.
function pad(width,profile,back){
  for(let j=0;j<profile.length-1;j++){
    const [a,b,c]=profile[j],[d,e,f]=profile[j+1];
    const at=(x,y,z,t)=>v(x,t?y-.003*back:y,t?z+.003*(1-back):z);
    const p=at(-width*c,a,b),q=at(width*c,a,b),r=at(width*f,d,e),s=at(-width*f,d,e);
    quad(p,q,r,s,j===0?seam:leather);
    for(const side of pair){
      const start=side>0?q:s,end=side>0?r:p;
      const root=v(side*width*.76,back?.269:.012,back?.949:.721);
      quad(start,root,end,end,hide);
    }
    if(j<4)for(let k=-4;k<=4;k++){
      const x=k*width*.181;
      quad(at(x-.002,a,b,1),at(x+.002,a,b,1),at(x+.002,d,e,1),at(x-.002,d,e,1),seam);
    }
  }
}
function hydraulic(){
  bar(0,0,.186,.029,.322,seam,18);
  bar(0,0,.215,.043,.305,chrome,18,.246);
  bar(0,0,.258,.031,.241,steel,16,.129);
  bar(0,0,.289,.298,.109,chrome,12);
  bar(0,0,.588,.063,.119,steel,12,.163);
  for(const d of pair){
    rod(v(.092*d,-.004,.343),v(.121*d,.325,.27),.014,chrome,6);
    rod(v(.237*d,-.126,.63),v(.246*d,-.365,.321),.031,chrome,5);
    const x=d*.289;
    B(x-.025,-.168,.607,x+.025,.176,.673,steel);
    rod(v(x,.123,.645),v(x,.269,.731),.038,chrome,6);
    rod(v(x,.269,.731),v(x,.272,.953),.029,chrome,6);
    rod(v(x,.267,.961),v(x,-.181,.961),.027,chrome,6);
    B(x-.043,-.184,.964,x+.043,.243,1.018,leather);
    rod(v(x-.043,-.183,.992),v(x+.043,-.183,.992),.027,chrome,7);
    rod(v(x,.209,.909),v(x+d*.038,.209,.909),.036,chrome,8);
    rod(v(x,.217,1.116),v(x,.218,1.227),.011,chrome,6);
    rod(v(x,.217,1.116),v(x*.848,.217,1.116),.016,chrome,6);
  }
  rod(v(-.13,.326,.27),v(.13,.326,.27),.021,steel,6);
  B(-.239,-.356,.351,.239,-.319,.598,leather);
  B(-.251,-.531,.279,.251,-.323,.324,chrome);
  for(let j=-10;j<=10;j++)B(.022*j-.004,-.506,.324,.022*j+.004,-.346,.331,steel);
  pad(.266,[[-.262,.657,.873],[-.312,.71,.957],[-.29,.782,.982],[-.217,.802,1],[.212,.785,.986],[.26,.651,.918],[-.262,.657,.873]],0);
  pad(.269,[[.221,.781,.899],[.169,.834,.951],[.214,1.139,.997],[.241,1.211,.948],[.304,1.226,.87],[.344,1.175,.919],[.313,.813,.953],[.221,.781,.899]],1);
  // Centre hinge cover and paired screws.
  B(-.196,.316,.867,.196,.345,.913,metal);
  for(const d of pair)rod(v(.17*d,.345,.891),v(.17*d,.355,.891),.009,chrome,6);
}

function mirrorBay(y,hand){
  const side=hand>0?4.513:(y<5.979?1.075:.115);
  place(v(side,y),Y.scale(-hand),()=>{
    // Rectangular black-framed full-height mirrors. The reflected ceiling,
    // highlights and opposite casework are represented without figures.
    B(-.488,-.036,.243,.444,.018,2.382,ebony);
    panel(-.446,.402,-.041,.285,2.341,mirror);
    frame(-.459,.414,-.053,.271,2.354,.011,steel,.02);
    panel(-.435,.396,-.049,.326,.84,steel);
    panel(-.435,.396,-.049,2.152,2.332,rim);
    panel(-.434,.395,-.053,.865,.887,paint);
    quad(v(-.182,-.054,.92),v(-.146,-.054,.92),v(.352,-.054,2.11),v(.316,-.054,2.11),chrome);
    for(const t of [-.249,.175])disc(t,-.057,2.207,.027,warm,10,.43);
    // Free-standing drawer unit between stations and hinged monitor arm.
    B(.457,-.403,.213,1.023,-.015,1.063,rim);
    B(.438,-.427,1.062,1.042,.006,1.108,metal);
    for(const z of [.317,.558,.801]){
      panel(.476,1.011,-.409,z,z+.224,metal);
      B(.666,-.436,z+.168,.827,-.402,z+.185,chrome);
    }
    rod(v(.735,-.083,1.107),v(.735,-.083,1.716),.021,steel,6);
    rod(v(.735,-.083,1.717),v(.669,-.265,1.74),.019,steel,5);
    place(v(.682,-.224,1.746),v(.965926,.258819),()=>{
      B(-.292,-.09,-.18,.292,-.026,.181,paint);
      panel(-.274,.274,-.094,-.162,.161,y<3?blueGlass:blackGlass);
      disc(.208,-.098,-.169,.004,white,5);
    });
    for(let j=0;j<4;j++){
      const q=.516+j*.138,h=[.21,.266,.152,.189][j],m=labels[(j+Math.round(y))%7];
      bottle(q,-.314,1.109,h,m,j%2?ivory:steel);
      if(j===0||j===3){
        bar(q,-.314,1.111+h,.029,.01,blackGlass,5);
        B(q-.012,-.326,1.137+h,q+.043,-.302,1.15+h,chrome);
      }
    }
    // One chair rotated towards the entry as in the published pictures.
    const angle=y<2.8?(hand>0?1.948:-2.01):Math.PI;
    place(v(-.036,-.904),v(Math.cos(angle),Math.sin(angle)),hydraulic);
  });
}
function wash(){
  // Gloss black shampoo basins with a concave bowl, short faucet, drain
  // and three slimmer, four-legged seats.
  for(const y of [8.351,9.361,10.371])place(v(4.147,y),Y.scale(-1),()=>{
    bar(0,0,.185,.107,.22,paint,10,.136);
    bar(0,0,.292,.677,.123,blackGlass,10,.144);
    const sections=[[.141,.969],[.243,1.064],[.309,1.259],[.285,1.282],[.231,1.112],[.096,1.047],[.029,1.043]];
    for(let j=0;j<sections.length-1;j++)for(let k=0;k<15;k++){
      const at=(q,i)=>{
        const [r,z]=sections[q],t=i*2*Math.PI/15;
        return v(r*Math.cos(t),r*.887*Math.sin(t),z-(Math.sin(t)<-.94&&q===3?.039:0));
      };
      quad(at(j,k),at(j,k+1),at(j+1,k+1),at(j+1,k),j===2?rim:blackGlass);
    }
    bar(0,0,1.033,.01,.034,chrome,8);
    bar(.117,.212,1.237,.139,.014,steel);
    rod(v(.117,.212,1.376),v(.079,.062,1.376),.013,chrome,6);
    B(-.246,-.844,.592,.246,-.359,.658,leather);
    B(-.243,-.394,.642,.243,-.328,1.101,hide);
    for(const d of pair){
      const q=.236*d;
      for(const y of [-.808,-.414])bar(q,y,.184,.698,.013,chrome,5);
      B(q-.029,-.824,.873,q+.029,-.413,.916,leather);
    }
  });
  B(4.237,8.056,2.075,4.53,10.703,2.116,chrome);
  for(let i=0;i<13;i++)for(let j=0;j<(i<7?2:1);j++){
    const y=8.21+i*.188+j*.061,z=2.19+j*.146;
    rod(v(4.261,y,z),v(4.48,y,z),.078,i<8?paint:steel,9);
    rod(v(4.253,y,z),v(4.264,y,z),.046,i<8?rim:chrome,10);
  }
  for(const y of [8.87,9.897]){
    B(4.326,y-.126,1.552,4.537,y+.126,1.589,chrome);
    for(const d of pair)bottle(4.432,y+d*.056,1.589,.211,green,ivory);
  }
}

function rearBar(w){
  B(.072,12.96,.182,w-.077,13.114,3.151,mortar);
  for(let i=0;i<23;i++){
    const z=.22+i*.127;
    for(let x=1.17+(i%2)*.118;x<w-.149;x+=.269)
      B(x,12.928,z,Math.min(w-.123,x+.261),12.963,z+.117,i%3?stone:colour(0xb6a490,.0214));
  }
  B(.127,12.862,.186,1.197,12.947,3.13,paint);
  frame(.196,1.126,12.798,.191,2.53,.038,rim);
  B(.442,12.815,2.684,.912,12.859,2.901,colour(0x247070,.897));
  type('EXIT',.676,12.805,2.789,.344,.107,white,1,0);
  B(2.412,12.783,1.455,4.044,12.927,2.341,paint);
  panel(2.448,4.009,12.771,1.494,2.307,blackGlass);
  B(1.288,12.109,.189,4.38,12.928,1.223,mortar);
  for(let i=0;i<8;i++)B(1.284,12.072,.21+i*.121,4.38,12.109,.324+i*.121,stone);
  B(1.183,11.967,1.173,4.438,12.898,1.237,chrome);
  for(const z of [1.582,1.989]){
    B(1.238,12.601,z,2.302,12.927,z+.036,rim);
    for(let j=0;j<7;j++)bottle(1.334+j*.14,12.747,z+.036,.277,labels[j]);
  }
  for(const x of [1.437,1.767,2.097]){
    bar(x,12.451,2.24,.927,.007,metal,5);
    globe(x,12.451,2.199,.056,warm,8,1.41);
  }
  for(let i=0;i<3;i++){
    const x=1.749+i*.72;
    for(const d of pair)for(const s of pair)rod(v(x+.209*d,11.623+.19*s,.182),v(x+.132*d,11.623+.14*s,.915),.018,steel,4);
    B(x-.173,11.459,.911,x+.173,11.787,.95,metal);
    rod(v(x-.171,11.481,.482),v(x+.171,11.481,.482),.013,chrome,6);
  }
  plant(4.041,11.366,.182,1.894,paint);
}

function room(w,z){
  // On the street side a separate stair takes up just under a metre.
  // Behind its landing the salon widens back out to both party walls.
  B(0,.047,.103,w,13.095,.181,mortar);
  for(let j=0;j<16;j++)for(let i=0;i<6;i++){
    const x=.064+i*(w-.123)/6,y=.149+j*.798;
    B(x,y,.181,x+(w-.123)/6-.008,y+.79,.19,stone);
  }
  B(.011,.106,z,w-.021,13.108,z+.084,paint);
  for(const [x,start,stop]of [[.064,.024,12.96],[w-.063,.059,12.965],[1.011,.03,6.498]]){
    B(x-.042,start,.174,x+.041,stop,z+.002,plaster);
    B(x-.056,start,.183,x+.054,stop,.304,rim);
    for(let j=0;j<15;j++){
      const y=start+.318+j*.798;
      if(y>stop-.365)break;
      B(x-.047,y,.324,x+.045,y+.019,z-.02,colour(0x877e75,.0214));
    }
  }
  B(.086,6.425,.181,1.041,6.501,z+.067,plaster);
  for(let i=0;i<18;i++){
    const y=.768+i*.259,h=.189+(i+1)*.168;
    B(.094,y,.174,.982,y+.262,h,mortar);
    B(.109,y-.021,h-.031,.975,y+.015,h+.005,chrome);
  }
  rod(v(.202,.74,1.029),v(.202,4.01,3.139),.021,chrome,8);
  for(let i=0;i<4;i++)rod(v(.113,.875+i*.913,1.115+i*.589),v(.202,.875+i*.913,1.115+i*.589),.017,steel,6);
  B(.198,.613,z-.107,.885,.928,z,warm);
  // Duct couplings and individually aimed fixtures on black ceiling tracks.
  const center=2.673;
  rod(v(center,.192,z-.184),v(center,12.954,z-.184),.164,rim,14);
  for(let j=0;j<16;j++){
    const y=.387+j*.813;
    rod(v(center,y,z-.184),v(center,y+.021,z-.184),.175,metal,14);
    if(j%3===0)for(const d of pair)bar(center+.149*d,y,z-.212,.216,.011,steel,4);
  }
  for(const [x,start]of [[1.45,.707],[.565,5.88],[2.169,.421],[3.293,.421],[4.173,.707]]){
    B(x-.019,start,z-.043,x+.02,12.65,z+.009,ebony);
    for(let y=start+.118;y<12.5;y+=1.157){
      const a=v(x,y,z-.026),b=v(x+(x<center?-.039:.039),y-.022,z-.144);
      rod(a,b,.046,ebony,7);
      rod(b,b.add(v(0,0,-.014)),.041,warm,8);
    }
  }
  emitter(v(2.631,1.684,2.53),4.064,7.16,0xffe8c8,2);
  emitter(v(2.315,6.822,2.49),4.949,5.614,0xffe3c7,2);
  emitter(v(2.61,10.337,2.388),3.968,4.889,0xffd2a4,2);
  // Narrow front section opens onto a wider double bank of stations.
  for(const y of [2.139,3.783,5.427,7.071,8.715,10.359])mirrorBay(y,-1);
  for(const y of [1.918,3.578,5.238,6.898])mirrorBay(y,1);
  wash();
  rearBar(w);
}

function door(a,b,y,label,upper){
  const x=(a+b)/2,stop=2.496;
  B(a,.021,.122,b,y+.093,.189,steel);
  B(a+.043,y-.176,.173,b-.045,y+.022,.196,chrome);
  frame(a,b,y,.194,stop,.068,paint,.087);
  frame(a+.078,b-.078,y+.006,.249,stop-.078,.028,rim,.046);
  panel(a+.102,b-.102,y+.029,.284,stop-.109,glazing(-7));
  B(a+.054,y-.008,.192,b-.054,y+.068,upper?.882:.367,paint);
  if(upper){
    frame(a+.102,b-.101,y-.024,.316,.773,.021,steel,.035);
    B(a+.186,y-.036,.553,b-.175,y-.006,.609,blackGlass);
    rod(v(b-.163,y-.068,1.132),v(b-.163,y+.017,1.132),.023,chrome,6);
    rod(v(b-.286,y-.069,1.132),v(b-.154,y-.069,1.132),.014,chrome,5);
    for(const z of [1.289,1.315])B(a+.068,y-.009,z,b-.068,y+.032,z+.011,rim);
  }else{
    const q=a+.192;
    for(const h of [1.016,1.691])rod(v(q,y+.014,h),v(q,y-.088,h),.016,chrome,7);
    bar(q,y-.088,.976,.764,.018,chrome);
    rod(v(b-.152,y-.032,1.123),v(b-.152,y+.022,1.123),.035,chrome,9);
    panel(b-.292,b-.104,y-.014,.79,.98,ivory);
    panel(b-.285,b-.111,y-.023,.917,.971,green);
    for(let j=0;j<3;j++)panel(b-.276,b-.139,y-.025,.829+.027*j,.836+.027*j,metal);
  }
  for(const t of [a,b-.048])B(t,-.024,.184,t+.048,y+.063,2.956,paint);
  B(a,-.002,2.486,b,y+.051,2.545,rim);
  panel(a+.04,b-.041,y+.024,2.546,2.905,glazing(-7));
  B(a+.055,y+.026,2.548,b-.052,y+.047,2.905,paint);
  type(label,x,y-.018,2.718,.437,.139,white,1,.021);
  B(a,-.024,2.918,b,y+.069,3.002,metal);
}

function cylinder(x,y){
  for(const z of [2.252,2.89]){
    rod(v(x,.011,z),v(x,y,z),.031,metal,7);
    bar(x,y,z-.052,.097,.108,chrome,13);
    bar(x,y,z-.023,.021,.111,rim,13);
  }
  // Diagonal bands follow the physical cylinder around the corner.
  const colors=[red,white,navy,white],step=Math.PI/8;
  for(let j=0;j<24;j++)for(let k=0;k<16;k++){
    const at=(a,b)=>v(x+.086*Math.cos(step*(a+b*.5)),y+.086*Math.sin(step*(a+b*.5)),2.286+.0239*b);
    quad(at(k,j),at(k+1,j),at(k+1,j+1),at(k,j+1),colors[k>>2]);
  }
  globe(x,y,2.98,.092,white,11,.875);
}
function fascia(l,r,h){
  const x=(l+r)/2;
  B(l,-.246,2.966,r,.318,h,paint);
  for(const z of [2.966,h-.042])B(l-.013,-.275,z,r+.012,.327,z+.042,rim);
  for(const u of [l+.021,r-.058])B(u,-.267,3.013,u+.037,.205,h-.042,metal);
  // White scissor handles inside the enlarged X, followed by the lean
  // of the BOW lettering and a straight razor under the small lettering.
  const q=x-1.15;
  for(const d of pair){
    const u=q+.189*d;
    loop(u,-.303,3.318,.067,.017,white,18);
    rod(v(u,-.31,3.371),v(q-.216*d,-.31,3.756+.021*d),.026,white,5,.006);
    rod(v(u+.074*d,-.29,3.279),v(q-.239*d,-.29,3.726+.013*d),.037,ivory,5);
  }
  for(const d of pair){
    disc(q+.189*d,-.337,3.318,.061,paint,17);
    loop(q+.189*d,-.34,3.318,.061,.014,white,17);
  }
  disc(q,-.343,3.538,.031,chrome,12);
  disc(q,-.347,3.538,.014,ebony,9);
  type('BOW',q+.839,-.324,3.564,1.123,.343,white,0,.075,rim,.116);
  B(q+.414,-.291,3.178,r-.162,-.25,3.361,ivory);
  type('BARBERS LOUNGE',(q+.414+r-.162)/2,-.313,3.268,r-q-.704,.127,ebony,1,.018);
  rod(v(q-.234,-.297,3.107),v(q+.412,-.297,3.271),.032,ivory,6,.025);
  rod(v(q-.058,-.302,3.161),v(q+1.708,-.302,3.062),.032,chrome,6,.044);
  disc(q+1.706,-.342,3.063,.017,ebony,10);
  for(const u of [q+.22,x+.315,x+1.276]){
    B(u-.064,-.244,2.926,u+.061,-.061,2.963,rim);
    B(u-.053,-.216,2.91,u+.052,-.093,2.929,warm);
  }
}

export function xbowBarbers(p){
  const {w,h,axis,head,d}=p;
  const split=1.016,left=axis-.515,right=axis+.515,end=w-.135;
  room(w,head);
  B(.003,-.018,2.937,split,.32,h,metal);
  B(.02,-.092,3.051,split-.029,.002,h-.055,paint);
  for(let i=0;i<10;i++)B(.084,-.102,3.091+i*.062,split-.093,-.039,3.114+i*.062,rim);
  for(const [l,r]of [[.001,.107],[.956,left],[right,right+.082],[end,w-.004]]){
    B(l,-.069,.116,r,.572,2.976,rim);
    B(l,-.11,.121,r,.282,.274,metal);
    B(l+.01,-.086,.271,r-.01,.122,2.954,paint);
  }
  door(.106,.955,.366,'470',true);
  door(left,right,d,'468',false);
  const a=right+.082,b=end;
  B(a,-.014,.119,b,.233,.433,rim);
  B(a-.014,-.076,.429,b+.011,.227,.478,chrome);
  frame(a,b,.022,.477,2.971,.052,metal,.107);
  panel(a+.047,b-.046,.106,.516,2.912,glazing(-7));
  B(a+.048,.034,2.528,b-.048,.127,2.572,metal);
  for(const t of [a+.081,b-.083])B(t-.008,.084,.593,t+.008,.108,2.422,steel);
  // Short product rail clears the front chair's footrest and door reveal.
  B(a+.124,.358,.689,b-.109,.659,.756,paint);
  B(a+.14,.358,.674,b-.131,.42,.69,warm);
  for(const u of [a+.19,b-.167])bar(u,.467,.19,.506,.02,steel,6);
  for(let j=0;j<6;j++){
    const q=a+.214+j*.147;
    const h=[.246,.205,.179,.215,.251,.226][j];
    const m=labels[j];
    bar(q,.527,.756,h-.048,.047,m,10);
    bar(q,.527,.756+h-.048,.024,.047,m,10,.023);
    bar(q,.527,.756+h-.024,.035,.023,blackGlass,7);
    B(q-.019,.495,.766+h,q+.042,.529,.782+h,rim);
    panel(q-.036,q+.036,.479,.8,.812+h*.323,j%2?ivory:green);
    for(const z of [.834,.846])panel(q-.026,q+.027,.476,z,z+.005,j%2?rim:ivory);
  }
  for(let i=0;i<4;i++)for(let j=0;j<1+(i%3);j++){
    const q=b-.243-i*.167;
    bar(q,.509,.756+j*.073,.059,.073,i%2?rim:green,10);
    bar(q,.509,.815+j*.073,.014,.076,chrome,10);
  }
  plant(a+1.17,.548,.756,.446,metal);
  fascia(split,w-.004,h);
  cylinder(w-.193,-.254);
}
