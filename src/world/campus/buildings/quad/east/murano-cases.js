// Retail stations measured from the two five-column returns. The
// historic coffee shop in the northern wedge has closed. Its bevelled
// curtain wall survives and now returns around the optician.
import { B,M,v,X,Y,Z,face,quad,rod,panel,span,group,ash,zinc,cream,iron,lead,oak,emitter } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { mounted } from './grenville-letters.js';
import { elevation } from './assembly.js';
import { cashier,pendant,stool } from './bay-interiors.js';
import { bayStreet,shopDoors,doorway37 } from './murano-site.js';
import { pearl,white,black,dark,glass,lit,chalk,steel,silver,glassArt,glassLine,retailDoor,awning } from './murano-skin.js';
const sienna=new M(0x94442c,.417),orange=new M(0xff6015,1.081),brass=new M(0xa48353,.459);
const maple=new M(0xaf8053,.0218),ply=new M(0xc4a378,.0218),mica=new M(0x444341,.431);
const red=new M(0xc61825,1.258),scarlet=new M(0xb42f37,.426),warm=new M(0xffefcb,1.173);
const cement=new M(0x8b8173,.0214),beige=new M(0xb7a991,.0212),silverblue=new M(0x5d8199,.42);
const oakFloor=new M(0xb09273,.0218),creamTile=new M(0xc4beb4,.0216),panelGrey=new M(0x494742,.418);
const cord=new M(0x4c4c50,.429),pin=new M(0xafaba3,.424),fabric=new M(0xb5bac1,.0212);
const blue=new M(0x43617f,.411),whiteCotton=new M(0xe1dace,.0212),burgundy=new M(0x843939,.42);
const purple=new M(0x65558d,.416),lime=new M(0x96b099,.418);
export function glazing(l,r,door,n,m,number,single=false,frame=pearl){
  const [a,b]=door;
  for(const [u,v,k] of [[l,a,n],[b,r,m]]){
    glassLine(u,v,k,.286,3.911,.018,frame);
    B(u,-.009,.117,v,.219,.277,steel);
    B(u,-.024,2.637,v,.126,2.707,frame);
  }
  retailDoor(door,number,single,frame);
}
function glasses(fine){
  panel(-.111,.104,.067,.017,.046,dark);
  if(!fine)return;
  for(const x of [-.047,.049]){
    rod(v(x,.028,.036),v(x,.037,.036),.033,dark,8);
    rod(v(x,.027,.036),v(x,.021,.036),.026,silverblue,8);
    rod(v(x*1.528,.024,.042),v(x*1.731,.151,.021),.006,dark,5);
  }
  B(-.036,.014,.039,.031,.05,.051,brass);
}
function showcase(fit,x,y,w,high){
  B(x,y,.174,x+w,y+.737,.866,ply);
  B(x-.053,y-.039,.819,x+w+.057,y+.744,.878,chalk);
  B(x,y+.664,.862,x+w,y+.732,high,beige);
  panel(x,x+w,y+.022,.884,high,glass);
  B(x-.034,y-.011,high,x+w+.027,y+.741,high+.096,pearl);
  B(x+.117,y+.129,high-.024,x+w-.104,y+.255,high,lit);
  for(const u of [x,x+w]){
    B(u-.012,y,.872,u+.021,y+.703,high,steel);
    B(u-.031,y-.01,.183,u+.026,y+.117,.851,maple);
  }
  for(let i=0;i<4;i++){
    const z=.881+(high-.872)*i/4;
    B(x+.028,y+.087,z,x+w-.031,y+.652,z+.024,pearl);
    for(let j=0;j<5;j++)fit(glasses,x+w*(j+.5)/5,y+.159,z+.021,1.148,1.143,17);
  }
}
function retailLights(xs,y,z){
  for(const x of xs){
    B(x-.209,y-.222,z-.059,x+.209,y+.238,z+.065,cream);
    B(x-.147,y-.188,z-.083,x+.155,y+.181,z-.048,lit);
  }
}
function optical(fit){
  const d=13.495;
  glazing(0,d,shopDoors.hakim,4,3,'863');
  awning(4.986,10.384,3.896,1.437,[6.375,7.728,9.095]);
  // The return glass cuts the northwest corner on a diagonal.
  for(const z of [.211,4.918,5.358]){
    quad(v(.043,.036,z),v(d,.036,z),v(d,7.151,z),v(1.886,7.151,z),z<1?creamTile:white);
  }
  B(1.907,.118,4.926,d-.077,7.154,5.341,white);
  B(.097,.066,4.916,1.909,.227,5.37,white);
  B(d-.076,.092,.093,d+.051,7.194,5.173,mica);
  B(1.91,7.027,.143,d,7.169,5.142,beige);
  B(6.583,3.698,.16,d-.119,3.946,5.063,white);
  B(4.016,6.997,.43,6.981,7.085,3.832,dark);
  mounted('HAKIM OPTICAL',7.599,-.196,3.311,4.623,.431,orange,.138,.269,.085,dark);
  label('CONTACT LENSES',7.608,-.196,3.131,3.093,.117,ivory);
  B(6.775,-.178,3.088,8.448,-.149,3.284,dark);
  for(const x of [5.492,7.623,9.657])B(x-.041,-.138,3.096,x+.04,.064,3.786,iron);
  B(2.04,6.381,.211,4.786,6.828,3.547,white);
  for(let j=0;j<7;j++){
    const z=.731+j*.364;
    B(2.113,6.077,z,4.726,6.415,z+.039,ply);
    B(2.145,6.127,z-.014,4.691,6.172,z+.017,warm);
    for(let k=0;k<7;k++)fit(glasses,2.36+.35*k,6.186,z+.046,1.28,1.157,17);
  }
  showcase(fit,1.321,.621,2.254,1.727);
  showcase(fit,4.073,.644,1.46,1.719);
  showcase(fit,10.173,.742,2.523,1.618);
  B(9.665,2.057,.183,12.802,2.87,1.1,maple);
  B(9.593,1.971,1.096,12.875,2.934,1.17,white);
  cashier(11.123,2.223,1.177);
  stool(10.215,1.51,.795,mica,true);
  B(7.618,3.668,1.524,10.873,3.708,3.156,mica);
  label('EYE EXAMS',9.249,3.64,2.363,2.483,.302,warm);
  B(7.752,3.628,2.153,10.74,3.657,2.195,orange);
  retailLights([1.368,3.245,5.049,6.881,8.713,10.58,12.621],1.447,4.801);
  for(const x of [3.156,7.358,11.817])pendant(x,2.682,3.348,4.9,pearl);
  emitter(v(7.381,.822,2.98),7.91,41,0xffeadb,2);
}
function opticalReturn(){
  const c=[1371.49,-224.4];
  elevation(c,bayStreet[0],(w,fit)=>{
    glassLine(0,w,5,.219,3.915,.013);
    B(0,-.044,.116,w,.199,.27,steel);
    B(0,-.012,2.588,w,.153,2.664,pearl);
    glassLine(0,w,5,3.908,6.387,.013);
    glassArt(fit,0,w,'51204','11021');
    B(.012,-.032,11.617,w,.253,11.789,pearl);
    for(const x of [1.773,3.963,6.056]){
      B(x-.669,.532,.159,x+.681,1.114,.49,ply);
      B(x-.61,.617,.527,x+.612,.684,1.627,white);
      for(const z of [.82,1.221,1.553]){
        B(x-.639,.291,z,x+.627,.617,z+.049,pearl);
        fit(glasses,x-.212,.388,z+.049,1.451,1.277,22);
        fit(glasses,x+.217,.388,z+.049,1.451,1.277,22);
      }
    }
  });
  elevation(doorway37[1],c,(w,fit)=>{
    glassLine(0,w,2,.196,3.913,.018);
    glassLine(0,w,2,3.905,6.391,.016);
    glassArt(fit,0,w,'20','12');
  });
}
function mattress(fine){
  B(-.817,-.97,.163,.818,.966,.56,panelGrey);
  B(-.841,-.983,.551,.84,.991,.861,whiteCotton);
  B(-.844,-.983,.803,.845,-.979,.859,silverblue);
  B(-.794,-.96,.855,.792,-.253,.947,fabric);
  B(-.781,.948,.219,.778,1.036,1.332,blue);
  if(!fine)return;
  for(const x of [-.383,.384]){
    B(x-.309,.569,.864,x+.308,.912,.996,white);
    B(x-.263,.367,.889,x+.261,.711,1.052,whiteCotton);
  }
  B(-.831,-.82,.902,.837,-.721,.961,blue);
  B(.238,-1.024,.493,.765,-.989,.881,white);
  panel(.259,.738,-1.029,.76,.853,scarlet);
  for(let i=0;i<3;i++)panel(.362,.654,-1.029,.538+i*.062,.554+i*.062,dark);
  for(const x of [-.682,.685])for(const y of [-.83,.833])B(x-.033,y-.057,.03,x+.032,y+.068,.194,lead);
}
function sleepCountry(fit){
  const a=13.495,b=46.126;
  glazing(a,b,shopDoors.sleep,3,17,'851');
  awning(16.814,21.563,3.9,1.463,[18.051,19.218,20.396]);
  B(a,.044,.146,b,12.411,.223,oakFloor);
  B(a,.071,5.011,b,12.418,5.441,creamTile);
  B(a,12.269,.211,b,12.416,5.061,beige);
  B(b-.091,.046,.146,b+.067,12.412,5.102,white);
  B(a+.064,.123,.179,a+.193,11.948,5.014,panelGrey);
  B(16.936,-.119,3.012,21.496,-.03,3.797,black);
  mounted('Sleep Country',19.218,-.187,3.156,4.124,.487,red,.129,.237,.056,pearl);
  label('SLEEP COUNTRY',32.49,11.995,2.811,6.887,.671,scarlet);
  for(const x of [14.931,20.974,23.728,26.443,29.22,31.951,34.666,37.522,40.46,43.264]){
    fit(mattress,x,2.139,.222,1.089,.989,29);
    B(x-.032,1.329,4.914,x+.034,9.768,5.049,steel);
    for(const y of [1.454,3.621,6.076,8.211]){
      B(x-.087,y-.079,4.731,x+.092,y+.089,4.977,dark);
      B(x-.076,y-.062,4.698,x+.081,y+.078,4.746,warm);
    }
  }
  for(const x of [17.069,20.12,23.407,26.428,29.641,33.786,36.697,39.692,42.621])fit(mattress,x,8.115,.223,1.16,1.078,26);
  for(const x of [16.309,22.383,33.261,42.21]){
    B(x-.644,.407,1.65,x+.672,.441,3.011,scarlet);
    label('SALE',x,.389,2.453,1.044,.274,white);
    B(x-.451,.392,1.917,x+.448,.409,2.164,white);
    for(const u of [x-.611,x+.62])rod(v(u,.424,3.002),v(u,.424,5.043),.009,zinc,5);
  }
  B(20.074,4.183,.223,24.291,4.964,1.061,panelGrey);
  B(19.971,4.127,1.018,24.357,5.022,1.167,maple);
  cashier(21.148,4.412,1.172);
  for(const x of [18.427,31.984,43.253])emitter(v(x,1.092,3.216),8.631,23,0xffecd5,2);
}
function cleaners(fit){
  const a=46.126,b=55.289;
  glazing(a,b,shopDoors.platis,3,3,'835',true);
  awning(48.459,52.888,3.885,1.379,[49.926,51.394]);
  B(a,.122,.11,b,10.712,.215,creamTile);
  B(a,.072,5.047,b,10.717,5.433,white);
  B(a+.056,10.56,.139,b,10.772,5.099,pin);
  B(b-.083,.049,.171,b+.033,10.669,5.143,beige);
  B(47.482,-.128,3.002,53.888,-.016,3.817,blue);
  mounted('Platis Cleaners',50.694,-.191,3.155,5.531,.492,white,.119,.294,.05,pearl);
  B(50.699,3.253,.198,54.988,4.113,1.168,ply);
  B(50.606,3.195,1.112,55.058,4.173,1.198,white);
  B(51.133,3.212,.442,54.653,3.271,.78,blue);
  label('PLATIS',52.811,3.176,.47,1.697,.248,ivory);
  cashier(51.783,3.468,1.2);
  for(const x of [46.57,54.54])B(x-.071,5.276,.205,x+.071,5.389,2.73,dark);
  rod(v(46.492,5.333,2.678),v(54.741,5.333,2.678),.083,pearl,10);
  B(46.493,5.243,2.71,54.745,5.429,2.964,mica);
  for(const [x,finish]of [[46.943,fabric],[47.551,blue],[48.062,pin],[48.57,purple],[49.077,linen],
    [49.588,fabric],[50.094,blue],[50.61,linen],[51.12,lime],[51.643,pin],[52.158,purple],
    [52.666,linen],[53.184,blue],[53.7,fabric],[54.14,pin]]){
    rod(v(x,5.331,2.67),v(x,5.328,2.484),.021,zinc,6);
    B(x-.217,5.238,1.009,x+.214,5.418,2.318,finish);
    quad(v(x-.218,5.23,2.31),v(x+.219,5.231,2.31),v(x+.086,5.233,2.473),v(x-.087,5.233,2.473),finish);
    B(x-.163,5.214,2.071,x-.05,5.244,2.19,cream);
  }
  B(46.481,.678,.189,47.922,1.284,2.571,white);
  B(46.537,.633,.37,47.87,.697,2.441,blue);
  label('CLEANING',47.191,.618,2.15,1.08,.142,ivory);
  label('PRESSING',47.191,.622,1.721,1.027,.138,ivory);
  label('REPAIRS',47.191,.618,1.258,1.046,.144,ivory);
  for(const y of [1.522,3.443,5.482])B(46.805,y,4.961,54.695,y+.229,5.077,lit);
  emitter(v(50.441,1.119,3.171),6.248,29,0xfff5eb,2);
}
const linen=new M(0xd9d2c3,.0212);
export function muranoCases(){
  group('眼镜店斜角橱窗 · Hakim Optical at 863 Bay');
  elevation(...bayStreet,(w,fit)=>optical(fit));
  opticalReturn();
  group('海湾街床垫展厅 · Sleep Country at 851 Bay');
  elevation(...bayStreet,(w,fit)=>sleepCountry(fit));
  group('海湾街干洗店 · Platis Cleaners at 835 Bay');
  elevation(...bayStreet,(w,fit)=>cleaners(fit));
}
