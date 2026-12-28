// 45–63 St Nicholas Street, 1884. Municipal T137708 captures the
// kitchen extensions and party walls as one polygon. The ten tree names
// survive on the gable stones. Avelo still occupies Hazel Cottage.
import { B,M,v,span,panel,plate,quad,tri,rod,Z,glazing,oak,cream,brass,zinc,ash,group,grille } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { mounted } from './grenville-letters.js';
import { steelDoor,rainPipe,conduit } from './st-luke-craft.js';
import { exhaust,cooler } from './assembly.js';
import { cottageFront,cottageBack,cottages,cottageStep } from './cottage-site.js';
import { terra,red,pale,black,white,slate,stone,bronze,coal,navy,green,steel,leaf,light,glass,paint,gable,opening,creeper } from './cottage-detail.js';
const {path,step,going,toe,post}=cottageStep;
const shade=new M(0x494850,.384),cloth=new M(0x173638,.39),iron=new M(0x383236,.45);
const paving=new M(0x857970,.0216),soil=new M(0x594335,.0214),herb=new M(0x536838,.406);
const wall=new M(0xa99b85,.37943),board=new M(0x684f44,.0218),clear=glazing(-8);
function awning(x){
  const radius=.753,start=3.464;
  const p=(j,d)=>v(x-radius*Math.cos(Math.PI*j/18),d,start+radius*Math.sin(Math.PI*j/18));
  for(let j=0;j<18;j++){
    const a=p(j,-1.287),b=p(j+1,-1.287);
    quad(a,b,p(j+1,-.016),p(j,-.016),cloth);
    tri(v(x,-1.287,start),a,b,cloth);
    if(j%3===0)rod(a,p(j,-.036),.017,steel,5);
  }
  B(x-.757,-1.314,3.303,x+.754,-1.272,3.483,cloth);
  mounted('avelo',x,-1.346,3.508,.971,.259,cream,.081,.448,.025);
  for(const s of [-1,1]){
    B(x+s*.597-.009,-1.333,3.477,x+s*.597+.01,-1.299,3.802,brass);
    rod(v(x+s*.596,-1.32,3.392),v(x+s*.596,-.041,2.936),.014,black,7);
  }
  for(const h of [3.475,3.804])B(x-.592,-1.334,h,x+.591,-1.301,h+.014,brass);
}
function entrance(e){
  const {i,l,r,x,no,top}=e,[brick,,metal,painted]=paint(i);
  const trim=i===7||i>7?bronze:white,left=x-.563,right=x+.557;
  const set=.246;
  B(left,-.148,.129,right,.782,top,stone);
  for(const a of [left,right])B(a-.047,.01,top,a+.042,set+.161,3.363,trim);
  for(const a of [x-.478,x+.478])B(a-.061,set,top,a+.072,set+.121,3.037,painted);
  for(const t of [top+.037,2.938,3.392])B(left,set-.038,t-.052,right,set+.128,t+.054,trim);
  panel(left,right,set+.059,3.02,3.38,clear);
  B(x-.453,set,top+.01,x+.449,set+.147,1.859,painted);
  B(x-.446,set,2.568,x+.447,set+.137,2.912,painted);
  if(i===6||i===0||i===5){
    panel(x-.445,x+.447,set+.061,1.853,2.579,glass);
    B(x-.421,set-.026,1.812,x+.429,set+.126,1.866,painted);
  }else{
    B(x-.477,set+.033,1.841,x+.472,set+.183,2.579,painted);
    B(x-.39,set+.006,1.897,x+.395,set+.047,2.516,i%2?painted:steel);
  }
  for(let j=0;j<3;j++){
    const a=x-.371+.263*j;
    B(a,set-.034,1.111,a+.217,set+.022,1.587,black);
    B(a+.016,set-.043,1.141,a+.201,set+.011,1.567,painted);
    B(a,set-.039,2.662,a+.213,set+.009,2.814,painted);
  }
  B(x-.418,set-.023,.896,x+.411,set+.012,1.012,brass);
  B(x-.204,set-.049,1.659,x+.214,set+.024,1.769,brass);
  B(x-.176,set-.061,1.707,x+.18,set-.037,1.741,black);
  const s=e.odd?1:-1;
  rod(v(x+s*.42,set,1.676),v(x+s*.42,set-.114,1.676),.046,brass,8,.059);
  if(i===6){
    awning(x);
    mounted('avelo',x,set+.012,2.196,.433,.093,cream,.131,.33,.015);
    B(x+.592,-.121,1.92,x+1.327,.025,2.226,stone);
    label('51 49',x+.961,-.168,2.014,.647,.152,black);
  }else{
    label(String(no),x,set-.081,2.677,.246,.116,brass);
    if(i<4||i===8){
      B(x+s*.732,-.133,1.614,x+s*.732+.233,.019,1.927,coal);
      B(x+s*.732,-.161,1.912,x+s*.732+.24,-.117,1.969,black);
    }
  }
  // Separate casing and a lit fixture beside each front door.
  const k=x-s*.696;
  B(k-.079,-.146,2.196,k+.081,.024,2.547,black);
  B(k-.062,-.223,2.246,k+.06,-.122,2.492,light);
  for(const side of [-1,1])B(k+side*.053-.011,-.239,2.239,k+side*.053+.011,-.218,2.491,black);
  B(k-.112,-.261,2.473,k+.124,.014,2.527,bronze);
  // Light behind the outer door and sidelight. A separate inner floor,
  // jambs and wall close the vestibule.
  B(left,set+.166,.751,right,3.987,top,sill);
  for(const u of [left,right])B(u-.036,.323,top,u+.036,4.041,3.416,wall);
  panel(left,right,3.921,top,3.489,shade);
  B(left,.341,3.447,right,4.059,3.494,white);
  B(x-.192,1.038,3.355,x+.199,1.471,3.457,light);
  for(let j=0;j<4;j++){
    const y=toe+j*going,z=path+(j+1)*step;
    B(x-post,y,z-.061,x+post,y+going+.022,z,i<4?stone:iron);
    if(i<4)B(x-post,y+.031,path,x+post,y+going+.027,z-.034,paving);
  }
  B(x-post,toe+4*going-.004,top-.081,x+post,.016,top,i<4?stone:iron);
  for(const side of [-1,1]){
    const t=x+side*post;
    const points=[v(t,toe,path+.903),v(t,toe+4*going,top+.903),v(t,-.024,top+.903)];
    for(const [u,d]of [[toe,path],[toe+4*going,top],[-.036,path]])
      B(t-.026,u-.024,d,t+.028,u+.026,u===toe?path+.926:top+.927,black);
    for(let j=1;j<=2;j++)rod(points[j-1],points[j],.028,black,6);
    rod(v(t,toe+.069,path+.114),v(t,-1.204,top-.031),.057,black,5);
    if(i===6)for(let j=1;j<4;j++){
      const y=toe+going*j;
      B(t-.021,y-.018,path+step*j,t+.022,y+.021,path+step*j+.893,black);
    }
  }
}
const sill=new M(0xb5aa98,.0216);
function front(e){
  const {i,l,r,x,bay:c,top,odd}=e,[brick,trim]=paint(i);
  const a=odd?l:c+1.591,b=odd?c-1.591:r;
  const lo=c-1.591,hi=c+1.591;
  const base=i===0?.882:1.213,h=3.364;
  B(l,.002,.07,r,.462,.847,stone);
  if(!odd)B(l,.011,.837,lo,.352,6.737,brick);
  else B(hi,.011,.837,r,.352,6.737,brick);
  B(a,.003,.784,x-.55,.369,3.592,brick);
  B(x+.547,.003,.789,b,.344,3.592,brick);
  B(x-.577,.003,3.384,x+.573,.32,3.592,brick);
  B(lo,-.926,.072,hi,.244,base,stone);
  B(lo,-.924,base,lo+.561,.226,h,brick);
  B(hi-.552,-.924,base,hi,.221,h,brick);
  B(c-.201,-.924,base,c+.198,.213,h,brick);
  B(lo,-.938,h,hi,.268,3.786,brick);
  if(i===0){
    B(c-.814,-.997,.296,c+.821,-.913,.633,black);
    for(let j=0;j<6;j++)B(c-.808+j*.312,-1.029,.309,c-.781+j*.312,-.968,.617,zinc);
  }
  for(const u of [c-.621,c+.621])opening(u,.849,-.925,base,h,e);
  for(const [z,d]of [[3.527,.989],[3.648,1.052],[3.772,1.134]])
    B(lo-.061,-d,z,hi+.074,.27,z+.129,trim);
  for(const u of [lo+.073,lo+.218,c-.138,c+.132,hi-.183,hi-.046])
    B(u-.048,-1.041,3.459,u+.044,-.899,3.666,trim);
  quad(v(lo-.071,-1.129,3.891),v(hi+.079,-1.129,3.891),v(hi,.024,4.244),v(lo,.024,4.244),i>6?bronze:slate);
  for(const u of [lo,hi])tri(v(u,-1.091,3.88),v(u,.034,3.871),v(u,.034,4.244),trim);
  if(i<6){
    B(a-.043,-.981,3.592,b+.047,.175,3.768,i===4?pale:trim);
    quad(v(a-.066,-.984,3.763),v(b+.074,-.984,3.763),v(b+.035,.067,4.064),v(a-.048,.067,4.064),slate);
    for(const k of [a+.168,b-.171])rod(v(k,-.064,3.121),v(k,-.786,3.616),.052,trim,6);
  }
  function upper(u,p,q,depth,h){
    B(p,depth,3.587,q,.278,4.401,brick);
    B(p,depth,4.398,u-.496,.294,h,brick);
    B(u+.496,depth,4.392,q,.289,h,brick);
    B(p,depth,h,q,.289,6.771,brick);
    opening(u,1.004,depth,4.408,h,e,true);
  }
  upper(c,lo-.008,hi+.008,-.064,6.267);
  upper(x,a,b,.009,6.192);
  entrance(e);gable(e);
  if(i===6||i===7){
    for(let j=0;j<(odd?5:3);j++)creeper(x+(odd?1:-1)*(.635+.314*j),-.096,.572,4.7+.508*(j%4),j);
    if(i===7)for(let j=0;j<6;j++)creeper(c-1.308+j*.49,-1.121,.552,2.762+.251*(j%2),j);
  }
}
function fence(l,r,d){
  const n=Math.ceil((r-l)/.153);
  for(let i=0;i<=n;i++){
    const x=l+(r-l)*i/n,w=i===0||i===n?.041:.014;
    B(x-w,d-.02,.197,x+w,d+.019,1.302,black);
  }
  for(const z of [.319,1.196])B(l,d-.032,z,r,d+.033,z+.06,black);
}
function garden(e){
  const {i,l,r,x,no,odd,bay:c}=e;
  B(l,-4.114,.091,r,.192,path,paving);
  for(let j=0;j<7;j++)B(l+.036,-3.877+j*.552,path-.014,r-.021,-3.863+j*.552,path+.003,stone);
  if(e.iron){
    fence(l,x-.823,-3.642);fence(x+.817,r,-3.642);
    for(const u of [x-.816,x+.817])B(u-.046,-3.677,.183,u+.041,-3.606,1.358,coal);
  }
  if(i!==0&&i!==9){
    const h=i===6?.473:.726;
    B(c-1.292,-3.353,.195,c+1.297,-2.282,h,i===6?oak:terra);
    B(c-1.326,-3.38,h-.06,c+1.316,-2.246,h+.031,i===6?board:sill);
    B(c-1.212,-3.239,h+.022,c+1.218,-2.382,h+.064,soil);
    for(let j=0;j<7;j++){
      const p=v(c-1.081+.347*j,-2.894+.132*Math.sin(j*2),h+.098);
      rod(p,p.add(Z.scale(i===6?.269:.531)),.257,j%3?leaf:herb,7,.193);
      if(i===6)rod(p.add(Z.scale(.219)),p.add(Z.scale(.362)),.138,j%3?red:pale,5,.064);
    }
  }
  if(i===9)B(r-.207,-3.675,.188,r,-.16,.913,terra);
  if(i===7){
    for(const u of [c-.816,c+.411])B(u-.029,-3.423,path,u+.026,-3.359,1.133,steel);
    B(c-.935,-3.494,.758,c+.534,-3.312,1.167,navy);
    mounted('KOSHY LAW',c-.21,-3.525,.894,1.256,.152,cream,.097,.433,.027);
  }
  if(i===0){
    B(c-1.114,-1.116,3.451,c+1.113,-.965,3.765,black);
    mounted('BRUNO MALFARA',c,-1.145,3.542,1.958,.139,white,.109,.382,.026);
  }
}
export function cottageRow(){
  span(...cottageFront,()=>{
    for(const e of cottages){front(e);garden(e);}
  });
}
function endWalls(){
  for(const [a,b,last] of [[cottageFront[1],cottageBack[0],false],[cottageBack.at(-1),cottageFront[0],true]]){
    span(a,b,w=>{
      const label=last?red:terra;
      B(-.053,-.019,.117,w+.043,.354,7.332,label);
      B(-.057,-.096,.093,w+.065,.337,.544,stone);
      B(-.047,-.071,7.25,w+.043,.354,7.454,stone);
      const t=last?w-3.684:3.684;
      tri(v(t-2.773,-.027,7.271),v(t+2.931,-.027,7.271),v(t,-.026,8.693),label);
      for(const k of [-1,1])rod(v(t,-.073,8.744),v(t+k*2.813,-.052,7.342),.081,stone,6);
      const x=last?.763:w-.852;
      B(x-.477,-.279,.239,x+.468,.191,8.734,terra);
      B(x-.501,-.329,8.66,x+.513,.232,8.884,bronze);
      for(const z of [1.284,2.334,4.086,5.381,6.569])B(x-.51,-.3,z,x+.514,.242,z+.063,terra);
    });
  }
}
function rear(){
  for(let j=1;j<cottageBack.length;j++){
    const a=cottageBack[j-1],b=cottageBack[j];
    span(a,b,w=>{
      const brick=j<10?terra:red;
      if(b[1]-a[1]>2.37&&w>2.56){
        const n=w>6.31?3:w>3.129?2:1;
        for(let i=0;i<n;i++){
          const l=w*i/n,r=w*(i+1)/n,u=(l+r)/2;
          const lo=u-.541,hi=u+.541;
          B(l-.012,.018,.029,lo,.227,7.349,brick);
          B(hi,.018,.029,r+.015,.227,7.349,brick);
          const e=cottages[Math.min(9,Math.max(0,Math.floor((307.74-(a[1]+b[1])*.5)/5.501)))];
          B(lo,.021,3.009,hi,.249,4.596,brick);
          B(lo,.021,6.257,hi,.249,7.343,brick);
          opening(u,1.086,.018,4.596,6.259,e,true);
          if(i===0){
            B(lo,.019,2.516,hi,.316,3.033,brick);
            steelDoor(u,1.063,2.501,.251,j%3?bronze:green,true);
          }else{
            B(lo,.017,.126,hi,.277,1.116,brick);
            opening(u,1.087,.019,1.122,3.013,e,true);
          }
        }
        rainPipe(.183,.319,7.229);
      }else{
        B(-.031,.007,.044,w+.037,.383,7.344,brick);
        if(w>3.106){
          grille(w*.39,w*.679,-.133,1.297,2.192,steel);
          rainPipe(w-.231,.369,7.278,-.17);
        }
      }
      B(-.065,-.079,7.308,w+.077,.198,7.485,stone);
      B(-.069,-.096,7.47,w+.082,.223,7.524,zinc);
    });
  }
}
function roofs(){
  const [a,b]=cottageFront;
  plate([a,b,...cottageBack],7.335,shade);
  span(a,b,w=>{
    // A shallow ridge spans the row. Each of ten smaller cross-gables
    // returns to the central ridge or the flashing behind its valley.
    quad(v(0,-.093,6.713),v(w,-.093,6.713),v(w,3.74,8.594),v(0,3.74,8.594),slate);
    quad(v(0,3.74,8.594),v(w,3.74,8.594),v(w,6.412,7.346),v(0,6.412,7.346),slate);
    rod(v(.072,3.74,8.619),v(w-.037,3.74,8.619),.067,steel,6);
    for(const e of cottages){
      const {bay:x,i,l,r}=e,p=i%2?x-1.847:x+1.854;
      B(l-.013,-.134,6.539,r+.013,.153,6.759,coal);
      rod(v(l,-.204,6.659),v(r,-.204,6.659),.061,steel,8);
      rainPipe(p,.37,6.626,-.139,0,bronze);
      if([0,1,3,4,6].includes(i)){
        const y=i===6?6.867:7.327;
        B(x-.446,y-.591,7.322,x+.449,y+.592,7.579,zinc);
        B(x-.393,y-.535,7.583,x+.39,y+.544,7.592,shade);
        B(x-.382,y-.521,7.597,x+.379,y+.522,7.612,glass);
        B(x-.026,y-.547,7.606,x+.029,y+.548,7.641,steel);
      }
      if(!i||i===9||i===6||i===4||i===2){
        const u=i===9?r-.483:l+.468;
        B(u-.386,4.344,7.29,u+.373,5.001,9.129,terra);
        B(u-.416,4.311,9.118,u+.417,5.032,9.271,bronze);
        for(const s of [-1,1]){
          rod(v(u+s*.19,4.661,9.247),v(u+s*.19,4.661,9.59),.136,red,8,.101);
          rod(v(u+s*.19,4.661,9.59),v(u+s*.19,4.661,9.656),.132,coal,8);
        }
      }
    }
  });
  // The square unit and exhaust sit above the rear wing at 51.
  cooler(1502.019,270.92,7.344,2.364,2.122,.957,1);
  conduit(1501.864,270.543,1506.198,270.543,7.642,.134);
  exhaust(1505.589,272.754,7.332,.336,1.338);
  for(const [x,y] of [[1503.251,301.617],[1504.118,292.118],[1504.593,258.062]])exhaust(x,y,7.338,.174,.431);
}
export function stNicholas(){
  group('圣尼古拉斯街四十五至六十三号 · St Nicholas cottages, Oak to Beech');
  cottageRow();
  group('圣尼古拉斯街后场与屋脊 · St Nicholas cottages, Cottage Lane');
  endWalls();rear();roofs();
}
