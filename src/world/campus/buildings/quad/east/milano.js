// 502A and 504. The broad three-track panel to the south is a
// roll-aside shop window, not four bays of brick. The passage at 502½
// serves the upstairs. The salon at 504 is listed on its own website.
// Interior colour and seating are reconstructed from current trade.
import { B,M,v,X,Y,Z,rod,face,panel,quad,place,span,glazing,group,lead,iron,
  zinc,ash,oak,brass,cream,emitter } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { cashier } from './bay-interiors.js';
import { milanoEnds,leaseEntry,suiteEntry,milanoEntry } from './grosvenor-site.js';
const soot=new M(0x383030,.0231),slate=new M(0x474349,.0216),wax=new M(0x605350,.34);
const ink=new M(0x231e23,.341),board=new M(0x3b2f2a,.0218),pale=new M(0xd1cab9,.0216);
const sand=new M(0xc2afa1,.0214),frost=new M(0xd5cfbe,.0212),glass=glazing(-8);
const grey=new M(0x948a84,.0214),chrome=new M(0xb7bcc2,.453),white=new M(0xe5e1d8,.348);
const blush=new M(0xc3918d,.0212),berry=new M(0x952d55,.337),pink=new M(0xf08994,.335);
const red=new M(0xb72229,.374),vermillion=new M(0xd84a31,.352),soft=new M(0xf9a5a2,1.209);
const violet=new M(0x836396,.399),teal=new M(0x458686,.443),marigold=new M(0xe3ac49,.344);
const pearl=new M(0xefdaa3,1.331),gold=new M(0xd0a967,.429),leather=new M(0x603b38,.331);
function handle(u,d){
  for(const t of [.971,1.473])rod(v(u,d,t),v(u,d-.123,t),.018,chrome,6);
  rod(v(u,d-.123,.951),v(u,d-.123,1.503),.023,brass,8);
}
function vacant(){
  const [[l],[,d],[r]]=leaseEntry;
  B(.09,.04,.112,3.599,8.871,.218,grey);
  B(.05,.121,.209,.362,8.893,3.128,sand);
  B(3.461,.169,.146,3.677,8.924,3.206,grey);
  B(.137,.113,3.065,3.579,8.899,3.274,frost);
  B(.137,8.73,.208,3.619,8.931,3.286,grey);
  for(const t of [1.383,3.661,6.152])B(.803,t,2.967,3.006,t+.207,3.128,chrome);
  B(.007,-.029,.153,l+.052,.173,3.966,soot);
  B(l-.053,-.053,.129,r+.033,d+.081,.263,pale);
  B(l-.021,d-.067,.233,r-.008,d+.112,2.286,chrome);
  B(l+.103,d-.096,.609,r-.102,d+.004,2.146,ink);
  B(l+.144,d-.105,.657,r-.146,d-.078,2.119,sand);
  panel(l+.131,r-.132,d-.12,.679,2.128,glass);
  panel(l+.046,r-.069,d-.018,2.289,2.781,frost);
  B(l-.023,d-.063,2.277,r+.033,d+.103,2.362,white);
  handle(l+.098,d-.09);
  B(r-.051,.098,.233,r+.034,d+.028,2.771,aluminium);
  face(v(r-.046,.138,.549),Z.scale(2.069),Y.scale(.948),glass);
  B(r-.107,.012,.221,r+.012,.189,2.844,chrome);
  B(3.307,-.117,.197,3.538,.193,3.01,wax);
  B(1.34,-.109,2.611,3.358,.16,2.899,slate);
  B(1.331,-.08,.181,3.419,.146,.437,chrome);
  for(let j=0;j<3;j++){
    const a=1.341+j*.658,b=a+.683,y=.068+j*.044;
    panel(a,b,y,.441,2.614,glass);
    B(a-.027,y-.034,.433,a+.024,y+.058,2.648,aluminium);
    B(b-.032,y-.036,.412,b+.024,y+.061,2.632,aluminium);
    B(a-.024,-.082+j*.062,2.627,b+.041,-.034+j*.062,2.739,chrome);
    if(j!==1)B(a+.023,y+.043,.554,b-.023,y+.062,2.513,frost);
    else B(a+.019,y+.044,.532,b-.019,y+.073,1.363,grey);
  }
  for(const x of [1.392,2.738])B(x,.193,2.019,x+.438,.228,2.396,white);
  B(.156,-.155,2.809,4.634,.223,3.962,pale);
  B(.217,-.177,2.869,1.287,-.142,3.896,red);
  label('RETAIL',.738,-.192,3.479,.822,.188,white,.038);
  label('FOR LEASE',2.954,-.181,3.281,2.184,.272,ink);
  label('502A',2.918,-.178,3.036,.612,.13,grey);
  B(2.662,-.193,2.816,4.378,.127,2.927,slate);
  for(let j=0;j<5;j++)B(2.848,-.233,2.83+j*.037,4.229,-.179,2.848+j*.037,lead);
}
const aluminium=new M(0xb8b0a2,.451);
function staircase(){
  const [l,r,d]=suiteEntry;
  B(l-.039,-.037,.134,r+.068,d+.36,.224,slate);
  for(const u of [l,r])B(u-.068,-.036,.201,u+.062,d+.318,2.956,grey);
  B(l,d,.239,r,d+.189,2.324,board);
  B(l+.051,d-.016,2.311,r-.058,d+.143,2.871,ink);
  B(l+.076,d-.043,.318,r-.07,d+.042,.521,lead);
  panel(l+.168,r-.17,d-.027,1.183,2.034,glass);
  B(l+.144,d-.062,1.046,r-.144,d-.027,1.322,chrome);
  handle(r-.14,d-.047);
  B(l-.101,-.107,2.436,r+.076,.14,2.786,ink);
  label('502',l+.404,-.127,2.546,.448,.145,ivory);
  label('1',r-.389,-.127,2.629,.089,.103,ivory);
  rod(v(r-.378,-.119,2.487),v(r-.172,-.119,2.734),.012,ivory,5);
  label('2',r-.166,-.127,2.498,.094,.101,ivory);
}
function polish(fine){
  // A rack panel is a single LOD component, placed at each of the
  // real counters. Shade order runs from pale pink to bright red.
  B(-.606,0,0,.611,.091,1.184,board);
  const lines=[[frost,white,soft,pink,berry,red],[pink,berry,vermillion,red,marigold,white],
    [white,chrome,brass,marigold,pink,berry],[pink,violet,teal,teal,violet,berry],
    [leather,claret,berry,vermillion,red,board]];
  for(const [i,row]of lines.entries()){
    const z=.031+i*.226;
    panel(-.572,.574,-.116,z,z+.038,gold);
    for(const [j,m]of row.entries()){
      const u=-.463+j*.184;
      if(!fine){panel(u-.078,u+.078,-.034,z+.056,z+.161,m);continue;}
      for(const r of [u-.043,u+.042]){
        panel(r-.031,r+.032,-.088,z+.037,z+.138,m);
        panel(r-.024,r+.026,-.084,z+.129,z+.197,ink);
      }
    }
    if(fine)face(v(-.58,-.117,z+.041),X.scale(1.173),Y.scale(.123),aluminium);
  }
}
const claret=new M(0x702b3e,.333);
function manicure(x,y){
  B(x-.481,y-.356,1.007,x+.49,y+.373,1.083,pale);
  B(x-.447,y-.307,.216,x-.21,y+.301,1.026,blush);
  for(let i=0;i<4;i++){
    const z=.319+i*.172;
    B(x-.431,y-.322,z,x-.23,y-.29,z+.126,sand);
    B(x-.388,y-.334,z+.081,x-.273,y-.298,z+.096,brass);
  }
  for(const t of [y-.259,y+.292])rod(v(x+.381,t,.218),v(x+.381,t,1.014),.028,gold,6);
  rod(v(x+.316,y+.136,1.064),v(x+.316,y+.176,1.516),.017,chrome,6);
  rod(v(x+.316,y+.176,1.506),v(x+.084,y+.051,1.682),.017,gold,6);
  rod(v(x+.102,y+.045,1.681),v(x-.034,y+.019,1.582),.047,brush,9,.093);
  B(x-.261,y-.243,1.08,x+.174,y+.026,1.111,frost);
  B(x-.264,y-.214,1.109,x+.18,y-.094,1.19,white);
  for(const [j,m]of [berry,pink,red].entries()){
    const u=x-.347+j*.089;
    rod(v(u,y+.187,1.083),v(u,y+.186,1.19),.034,m,7);
    rod(v(u,y+.19,1.176),v(u,y+.189,1.237),.024,ink,6);
  }
  for(const t of [-1,1]){
    const c=y+.638*t;
    rod(v(x,c,.224),v(x,c,.277),.241,chrome,9);
    rod(v(x,c,.259),v(x,c,.659),.044,chrome,7);
    rod(v(x,c,.647),v(x,c,.728),.227,blush,10);
    B(x-.201,c+t*.211,.664,x+.211,c+t*.211+.059,1.176,blush);
    B(x-.224,c+t*.211,1.122,x+.227,c+t*.211+.066,1.193,brush);
  }
}
const brush=new M(0xcbab86,.444);
function salon(w,fit){
  const [[l],[,d],[x],[r]]=milanoEntry;
  B(4.619,.112,.094,w-.064,8.891,.217,pale);
  B(4.667,1.214,.213,4.762,8.896,3.086,blush);
  B(w-.182,.067,.204,w-.037,8.913,3.127,sand);
  B(4.652,8.729,.164,w-.089,8.898,3.119,grey);
  B(4.691,.113,3.057,w-.032,8.941,3.254,white);
  B(4.839,6.457,.214,7.121,7.456,1.253,claret);
  B(4.856,6.396,1.172,7.178,7.482,1.313,cream);
  cashier(5.953,6.732,1.309);
  B(5.384,8.613,1.431,7.306,8.732,2.783,wood);
  label('MILANO',6.325,8.512,2.168,1.704,.291,gold);
  for(const t of [1.498,3.754,5.948])manicure(7.629,t);
  for(const t of [1.571,3.725,5.89]){
    B(w-.242,t-.649,1.344,w-.18,t+.648,2.63,ink);
    // Inside the north wall, rotate the bottle display into the room.
    place(v(w-.261,t,1.394),Y.scale(-1),()=>polish(true));
    rod(v(6.168,t,2.806),v(6.168,t,3.079),.019,brass,6);
    rod(v(6.168,t,2.561),v(6.168,t,2.871),.188,pearl,11,.057);
  }
  B(l-.058,-.036,.138,r+.115,d+.075,.244,grey);
  B(l-.061,-.039,.203,l+.021,d+.206,2.949,soot);
  B(l-.061,-.069,2.704,r+.081,d+.18,2.894,sand);
  for(const q of [l+.059,x-.021])B(q-.046,d-.09,.218,q+.041,d+.079,2.716,chrome);
  B(l+.037,d-.077,.22,x-.013,d+.031,.397,zinc);
  panel(l+.104,x-.059,d,.389,2.71,glass);
  handle(x-.119,d-.072);
  span([x,d],[r,0],u=>{
    B(0,-.031,.209,u,.088,.418,chrome);
    panel(0,u,.051,.411,2.684,glass);
    B(0,-.026,2.652,u,.093,2.791,chrome);
  });
  panel(r,w-.238,.091,.396,2.768,glass);
  B(r-.082,-.066,.134,w-.156,.201,.427,ink);
  B(r-.097,-.089,.405,w-.099,.124,.467,gold);
  for(const u of [r,7.498,w-.212])B(u-.034,-.017,.238,u+.04,.161,2.861,chrome);
  B(w-.206,-.099,.163,w,.258,3.175,slate);
  B(4.657,-.142,2.811,w-.037,.218,3.972,ink);
  B(4.751,-.171,2.871,w-.136,-.134,3.923,board);
  for(const z of [2.906,3.871])B(4.818,-.194,z,w-.199,-.139,z+.021,gold);
  label('MILANO',6.834,-.201,3.351,2.722,.373,ivory,.074);
  label('NAILS AND SPA',6.786,-.197,3.019,2.293,.184,brush);
  B(l+.213,.117,2.279,l+.674,.262,2.692,ink);
  label('504',l+.451,.077,2.414,.338,.129,pearl);
  for(const u of [6.503,8.238])fit(polish,u,.392,.481,.489,.492,34);
  emitter(v(7.53,1.018,2.586),3.914,38,0xffdcc3,2);
  emitter(v(6.444,4.538,2.653),4.331,34,0xffead6,2);
}
const wood=new M(0x695143,.0218);
export function milano(){
  group('央街美甲铺与滑轨橱窗 · Milano Nails and the rolling window at 502A');
  elevation(...milanoEnds,(w,fit)=>{
    vacant();staircase();salon(w,fit);
    B(.035,-.171,3.927,w-.026,.237,4.122,soot);
    B(-.012,-.263,4.044,w+.008,.234,4.107,charcoal);
    for(const x of [.112,4.615,w-.132]){
      B(x-.097,-.166,2.795,x+.092,.138,4.283,soot);
      B(x-.121,-.197,3.829,x+.139,.182,4.153,slate);
    }
  });
}
const charcoal=new M(0x373437,.362);
