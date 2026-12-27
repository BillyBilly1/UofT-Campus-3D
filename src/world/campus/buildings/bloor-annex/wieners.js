// Wiener’s Home Hardware, 432–436 W. The 1998 extension kept a separate
// dark entry between the two shop windows. Compare the owner’s photo,
// not a generic double-door hardware layout. See docs/bloor-wieners.md.
import {B,v,quad,rod,panel,X,Y,place,glazing,cream,zinc,ash,lead,brass,oak,pair} from '../bloor/detail.js';
import {colour,metal,ebony,bone,walnut,lemon,luminous,bar,disc,loop,globe,frame} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {plant,card} from './shop-room.js';
const signal=colour(0xba2524),rib=colour(0xd83b34),red=colour(0x8e2629),brick=colour(0xad5360,.0215),
  rose=colour(0xcd7c91,.0214),ox=colour(0x722430,.32),glass=glazing(-7),navy=colour(0x184252),
  mustard=colour(0xf1b033),sage=colour(0x61784b),grey=colour(0xaba594),mint=colour(0xacc696);
function hh(x,y,z,r){
  B(x-r,y,z-r,x+r,y+.058,z+r,lemon);
  B(x-.904*r,y-.009,z-.904*r,x+.904*r,y+.014,z+.904*r,signal);
  for(const s of pair){
    const a=x+s*.169*r,b=x+s*.615*r;
    rod(v(a,y-.026,z-.521*r),v(a,y-.026,z+.548*r),r*.081,bone,6);
    rod(v(a,y-.025,z-.021*r),v(b,y-.025,z-.021*r),r*.076,bone,6);
    rod(v(b,y-.025,z-.021*r),v(b,y-.025,z-.519*r),r*.077,bone,6);
    rod(v(x+s*.044*r,y-.031,z+.663*r),v(x+s*.579*r,y-.031,z+.374*r),r*.082,bone,6);
  }
}
function blades(x,z,h,depth,flank){
  const y=-.306-depth*.5;
  for(const t of [z+.468,h-.477]){
    B(x-.116,-.27,t-.113,x+.116,.056,t+.122,ink);
    B(x-.043,y-depth*.45,t-.044,x+.041,-.199,t+.049,lead);
  }
  B(x-.108,y-depth*.5,z,x+.108,y+depth*.5,h,lead);
  for(const s of pair)place(v(x+s*.109,y),Y.scale(s),()=>{
    const b=depth*.5-.018,t=z+(flank?.727:0);
    B(-b,-.019,z+.034,b,.01,h-.041,red);
    for(let i=0;i<7;i++)type('WIENERS'[i],0,-.048,h-(i+.58)*(h-t)/7,b*1.015,(h-t)*.092,bone,3,.032);
    if(flank)hh(0,-.062,z+.397,.227);
  });
  // The front of the eastern sign is also lettered, unlike the flat
  // shadow line above the western entrance.
  if(flank){
    const u=y-depth*.5-.061;
    B(x-.281,u,z,x+.281,u+.117,h,ox);
    for(let i=0;i<7;i++)type('WIENERS'[i],x,u-.025,h-(i+.613)*(h-z-.721)/7,.345,.411,bone,3,.031);
    hh(x,u-.05,z+.371,.217);
  }
}
const ink=colour(0x202124,.38);
function marquee(w,z,h){
  B(.012,-.213,z-.032,w-.026,.233,h,red);
  for(let j=0;j<77;j++){
    const x=.049+j*(w-.13)/77;
    B(x,-.244,z+.016,x+.039,-.204,h-.037,rib);
  }
  B(.03,-.257,h-.046,w-.012,.028,h+.041,ox);
  B(.004,-.263,z-.047,w-.027,.076,z+.018,signal);
  const mid=(z+h)/2;
  hh(.669,-.332,mid,.359);
  type('Home',2.554,-.399,mid-.006,2.92,.675,luminous,0,.159,lead,0,-.033);
  type('hardware',6.148,-.388,mid-.021,4.295,.592,lemon,1,.165,red,0,-.053);
  B(8.577,-.27,z+.071,11.021,-.239,h-.071,signal);
  type('BeautiTone',9.796,-.328,mid+.07,2.035,.317,bone,5,.061);
  type('PAINT',9.384,-.306,mid-.179,.693,.096,lemon,1,.039);
  for(let j=0;j<6;j++)disc(9.973+.112*j,-.301,mid-.178,.042,[lemon,sage,navy,rose,mint,cream][j],9);
  blades(6.532,4.475,7.619,.927,false);blades(w-.735,4.25,9.161,.839,true);
}
function cooler(x,y,z,k){
  const body=k?bone:navy;
  bar(x,y,z,.048,.135,metal,10);
  bar(x,y,z+.045,.263,.121,body,12,.107);
  bar(x,y,z+.286,.049,.121,ash,10);
  bar(x,y,z+.328,.035,.109,body,10,.048);
  for(let i=0;i<6;i++)B(x-.052+i*.019,y-.117,z+.096,x-.043+i*.019,y-.099,z+.214,lead);
  rod(v(x+.101,y,z+.27),v(x+.171,y,z+.233),.014,metal,5);
  rod(v(x+.171,y,z+.233),v(x+.159,y,z+.127),.014,metal,5);
  rod(v(x+.159,y,z+.127),v(x+.09,y,z+.103),.014,metal,5);
}
function cartons(x,y,z,w,h,m,pattern){
  const a=x-w/2;
  B(a,y,z,x+w/2,y+w*.674,z+h,m);
  panel(a+.026,a+w-.024,y-.003,z+.038,z+h*.737,pattern%2?cream:grey);
  panel(a+.021,a+w*.64,y-.004,z+h*.843,z+h*.932,bone);
  if(pattern%2){
    disc(x,y-.008,z+h*.396,.229*w,metal,10);
    loop(x,y-.011,z+h*.396,.182*w,.018,zinc,12);
  }else{
    for(let i=0;i<3;i++)B(x-.26*w+.176*w*i,y-.013,z+h*.23,x-.154*w+.176*w*i,y,z+h*(.457+i*.076),[navy,red,sage][i]);
  }
}
function garden(){
  const frost=colour(0xd9e5ce);
  B(.472,.961,.282,3.637,1.036,2.796,frost);
  // White open shelving with mismatched risers and a separate upright.
  for(const [a,b,cuts]of [[.722,1.981,[.39,.97,1.497,2.041]],[1.983,2.521,[.395,.833,1.311,1.697,2.122,2.517]]]){
    for(const x of [a,b])B(x-.024,.306,.336,x+.026,.96,cuts.at(-1)+.025,bone);
    for(const z of cuts)B(a,.299,z-.028,b,.938,z+.009,bone);
  }
  plant(.551,.539,.358,.967,green);
  plant(3.171,.538,.356,1.181,grey);
  for(const [x,y,z,h,c]of [[1.362,.611,.986,.467,sage],[1.724,.51,1.513,.442,brick],[2.262,.562,.844,.35,mustard],[2.264,.509,1.321,.337,sage],[2.224,.512,2.13,.319,navy]])
    plant(x,y,z,h,c);
  cooler(.977,.581,.996,0);cooler(1.167,.55,1.51,1);
  for(let j=0;j<3;j++)cartons(.954+.381*j,.397,.411,.334,.244+j*.067,[navy,green,red][j],j);
  for(const [x,z]of [[2.263,.416],[1.771,.991],[2.248,1.711]])for(let i=0;i<3;i++){
    bar(x,.613,z+.061*i,.137,.096,brick,9,.131);
    bar(x,.613,z+.112+.061*i,.026,.14,ox,9);
  }
  card(1.489,.304,.992,.126,.066);card(.861,.318,1.522,.151,.072);
  B(2.571,.796,.37,3.611,.881,2.593,mint);
  for(let i=0;i<8;i++)panel(2.703,3.455-i%3*.068,.79,1.266+.073*i,1.295+.073*i,bone);
  panel(2.696,3.463,.783,1.984,2.446,navy);
  type('H',3.081,.769,2.216,.251,.356,bone,0,.016);
  panel(.562,1.919,.765,2.11,2.536,red);
  type('Home',1.233,.75,2.323,.94,.209,bone,0,.018);
}
const green=colour(0x3c6150);
function appliances(){
  const steel=colour(0x50636b,.414);
  B(9.118,.153,.369,11.081,.785,.473,ink);
  B(9.133,.177,1.261,11.078,.785,1.312,steel);
  for(const x of [9.163,10.091,11.038])B(x-.019,.179,.423,x+.019,.759,2.526,steel);
  for(let i=0;i<4;i++)cartons(9.38+i*.464,.23,.475,.443,[.681,.568,.588,.727][i],[sage,red,bone,navy][i],i+1);
  cooler(9.377,.491,1.314,0);cooler(9.829,.438,1.314,1);
  // A floor fan with an open cage, spindle, foot and bent blades.
  const x=10.568,z=1.903;
  B(x-.201,.24,1.316,x+.191,.619,1.355,ink);
  bar(x,.481,1.351,.565,.028,zinc);
  loop(x,.303,z,.355,.023,metal,23);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,q=v(x+.35*Math.cos(a),.297,z+.35*Math.sin(a));
    rod(v(x,.253,z),q,.006,ash,4);
    if(i%4===0){
      const p=(r,t)=>v(x+r*Math.cos(a+t),.366,z+r*Math.sin(a+t));
      quad(p(.036,0),p(.289,-.248),p(.323,.235),p(.078,.333),steel);
    }
  }
  disc(x,.24,z,.075,metal,12);
  for(let i=0;i<3;i++)loop(x,.286,z,.116+.083*i,.006,ash,19);
  B(9.179,.123,1.938,10.042,.163,2.611,mustard);
  type('NEBO',9.613,.099,2.489,.711,.143,bone,0,.026);
  type('HEAT',9.681,.102,2.163,.47,.116,signal,0,.021);
  loop(9.37,.085,2.197,.12,.032,ink,12,1.23);
  for(const u of [9.219,10.012])bar(u,.151,2.594,.376,.006,ash,4);
}
function entrance(a,b,d,store,top){
  const x=(a+b)/2,trim=store?bone:ox;
  for(const u of [a,b])B(u-.044,-.026,.145,u+.047,d+.13,top,trim);
  B(a,.002,.119,b,d+.068,.209,ash);
  B(a,-.021,top-.081,b,d+.105,top,trim);
  if(!store){
    B(a+.046,d-.038,.212,b-.05,d+.068,top,ink);
    B(a+.062,d-.069,.213,b-.072,d-.018,2.469,ebony);
    bar(b-.193,d-.103,1.076,.073,.034,brass);
    B(a+.069,d-.083,2.434,b-.061,d+.019,2.485,ox);
    return;
  }
  panel(a,b,d,.198,top,glass);
  for(const u of [a+.047,b-.047])B(u-.026,d-.061,.236,u+.023,d+.039,top-.068,trim);
  for(const u of [.261,1.327,2.342,top-.113])B(a,d-.092,u-.024,b,d+.076,u+.023,trim);
  B(b-.113,d-.161,1.13,b-.068,d-.04,1.594,zinc);
  panel(x-.143,x+.153,d-.037,1.782,2.068,bone);
  for(let i=0;i<4;i++)panel(x-.108,x+.105-i%2*.046,d-.043,1.829+i*.041,1.842+i*.041,ink);
}
function notice(){
  B(7.887,.083,.309,8.929,.727,2.86,ebony);
  panel(7.947,8.861,.056,.433,2.737,bone);
  panel(7.952,8.854,.04,1.994,2.449,signal);
  type('ENTRANCE',8.404,.032,2.608,.79,.111,ink,0,.021);
  type('OPEN',8.404,.021,2.289,.513,.114,bone,0,.022);
  for(const [j,s]of ['ORDER','ONLINE'].entries())type(s,8.407,.033,1.812-.168*j,.681,.141,red,0,.027);
  for(let i=0;i<12;i++)panel(8.061,8.761-.062*(i%4),.031,.724+.065*i,.747+.065*i,i===8?red:ink);
  B(7.914,.019,.473,8.96,.079,.534,ox);
}
export function hardware(p){
  const {w,head:z,h}=p;
  Object.assign(p,{axis:4.299,l:3.799,r:4.799,sign:signal,sash:red,joinery:false,windows:[]});
  marquee(w,z,h);
  B(0,-.03,.113,.347,.267,z,ash);
  B(w-.308,-.054,.122,w,.233,z,brick);
  B(5.253,-.065,.11,5.974,.787,z,rose);
  B(5.581,-.129,.145,6.097,.514,z,brick);
  B(5.576,-.121,.152,6.091,.531,.681,ox);
  B(5.895,-.187,1.076,6.236,-.036,1.71,grey);
  for(let i=0;i<3;i++)B(5.954,-.199,1.184+i*.118,6.153,-.176,1.253+i*.118,cream);
  B(7.26,-.112,.128,7.523,.304,z,ox);
  entrance(3.822,4.781,.489,true,z);
  entrance(6.142,7.221,1.384,false,z);
  panel(4.781,5.313,.124,.238,z,glass);
  B(4.851,.172,.292,5.299,.461,2.367,mustard);
  B(4.783,-.011,.141,5.31,.302,.251,ash);
  for(const [a,b,m]of [[.337,3.786,zinc],[7.514,w-.287,red]]){
    B(a,-.096,.122,b,.871,.337,m);
    B(a,-.116,.309,b,.217,.367,m);
    panel(a,b,.067,.365,z-.024,glass);
    for(const x of [a,b])B(x-.042,-.066,.329,x+.04,.172,z,m);
  }
  for(const x of [7.878,8.948,10.124])B(x-.022,.013,.321,x+.034,.145,z,ash);
  B(3.398,.168,1.378,3.743,.199,2.433,red);
  for(let i=0;i<8;i++)panel(3.439,3.697,.152,1.467+i*.079,1.495+i*.079,bone);
  for(const u of [5.342,5.419])bar(u,-.132,.148,.659,.021,metal);
  rod(v(5.191,-.182,.715),v(5.536,-.182,.715),.047,lead,7);
  garden();appliances();notice();
}
