// The survey resolves circulation and store access, but no fixture
// plans. Fittings below are illustrative. Do not imply additional tenants.
import {M,rod,quad,steel,iron,ink,black,white,zinc} from '../geometry.js';
import {ceramic,led,wire,satin,clear,light,lettering,louvre} from './parts.js';
import {recess,slate,brushed,parapet,limestone,ceiling,fin} from './rogers-site.js';

const wood=new M(0x9f6946,.241),ash=new M(0xcead85,.241),copper=new M(0xa8633b,.442),
  board=new M(0x59362c,.227),scarlet=new M(0xb83321,.25),leaf=new M(0x377169,.341),
  sky=new M(0x598abc,1.266),night=new M(0x203045,.32),gold=new M(0xe2ae49,.32),
  quartz=new M(0xb9aea3,.0214),pearl=new M(0xe8e3db,.0212),ruby=new M(0xa42535,.178);
function back(f,a,b,z,t,mat){
  f.rail(a,b,.022,1.977,z-.022,t+.02,mat);
  f.box(a,.004,z,b,.191,z+.148,wire);
}
function room(f,a,b,z,t,count,trim,top){
  f.wall(a,b,1.933,z-.014,t,trim);
  f.cap(a,b,.008,1.963,z+.003,quartz);
  f.cap(b,a,.01,1.975,t-.055,ceiling);
  f.box(a,.021,z,b,.27,z+.163,iron);
  f.box(a,-.087,t-.536,b,.526,t-.017,top);
  f.box(a,-.093,t-.593,b,.721,t-.535,trim);
  light(f,a+.102,b-.108,.157,t-.636);
  for(let i=0;i<count;i++){
    const l=a+(b-a)*i/count,r=a+(b-a)*(i+1)/count;
    f.wall(l,r,.005,z+.132,t-.565,clear);
    f.box(l-.017,-.053,z,l+.017,.105,t-.557,brushed);
    if(!(i%2))f.box(l+.125,.618,t-.111,r-.127,.867,t-.049,led);
  }
  f.box(b-.017,-.053,z,b+.017,.105,t-.557,brushed);
  // Full returns. Leaving the ends off opens a diagonal sight line into
  // the service void when approaching the turn by the parking lift.
  for(const x of [a,b])f.box(x-.025,.061,z,x+.025,1.961,t-.017,trim);
}
function slats(f,l,r,z,t,tone){
  back(f,l,r,z,t,board);
  const count=Math.ceil((r-l)/.147);
  for(let j=0;j<count;j++){
    const a=l+(r-l)*j/count;
    f.rail(a+.016,a+(r-l)/count-.016,-.051,.026,z+.173,t-.021,tone);
  }
}
function screen(f,x,d,z,w,h,id){
  const l=x-w/2,b=x+w/2;
  f.box(l-.024,d,z-.021,b+.024,d+.059,z+h+.032,black);
  f.wall(l,b,d-.007,z,z+h,id%2?night:sky);
  // A continuous folded horizon across the displays. No baked artwork.
  const line=(p,u,y)=>f.p(l+w*p,d-y,z+h*u);
  for(const [k,tone] of [id%2?sky:night,id===2?gold:leaf,led].entries()){
    const s=.52-.134*k;
    quad(line(0,0,.013+k*.004),line(1,0,.013+k*.004),
      line(1,s+(id%2?.242:-.155),.013+k*.004),line(0,s,.013+k*.004),tone);
  }
  f.rail(x-.034,x+.041,d+.016,d+.063,z-.117,z,iron);
  f.box(x-.217,d-.047,z-.139,x+.216,d+.19,z-.113,slate);
}
function electronics(f,l,r,z,t){
  const mid=(l+r)/2;
  room(f,l,r,z,t,Math.round((r-l)/1.764),ink,night);
  f.box(l+.19,.592,z+.134,r-.187,1.772,z+.791,ink);
  f.box(l+.178,.565,z+.788,r-.174,1.784,z+.849,ash);
  f.box(l+.347,1.366,z+.853,r-.361,1.855,z+2.323,slate);
  for(let j=0;j<3;j++){
    const x=l+.352+(r-l-.704)*(j+.5)/3;
    const w=Math.min((r-l-.93)/3,1.92);
    screen(f,x,1.101,z+.99,w,w*.5625,j);
    f.box(x-.183,.53,z+.735,x+.167,.607,z+.823,ceramic);
    f.box(x-.164,.523,z+.763,x+.008,.534,z+.787,wire);
  }
  f.rail(mid-.826,mid+.829,-.099,-.082,t-.404,t-.135,sky);
  f.rail(mid-.353,mid+.19,-.108,-.097,t-.409,t-.129,gold);
}
function counter(f,l,r,z,t,palette){
  room(f,l,r,z,t,Math.ceil((r-l)/1.741),palette,wood);
  const mid=(l+r)/2;
  for(let j=0;j<3;j++){
    const a=l+(r-l)*j/3+.148,b=l+(r-l)*(j+1)/3-.154;
    const h=z+[.958,.724,.496][j];
    f.box(a,.458,z+.142,b,1.418,h-.037,j===1?quartz:pearl);
    f.box(a-.034,.427,h-.048,b+.027,1.436,h,satin);
    for(let k=0;k<3;k++){
      const x=a+(b-a)*(k+.5)/3,hi=h+.254+((k+2*j)%4)*.116;
      const mat=[scarlet,leaf,night,ash,copper,ink,slate][j+k*2];
      f.box(x-.125,.68,h+.004,x+.125,1.014,hi,mat);
      f.box(x-.139,.669,hi-.045,x+.139,1.036,hi,white);
      f.rail(x-.083,x+.083,.657,.689,h+.063,h+.109,ceramic);
    }
  }
  f.rail(mid-1,mid+1,1.681,1.887,z+1.953,z+2.575,board);
  for(let i=-3;i<=3;i++)
    f.box(mid+.228*i-.059,1.641,z+2.061,mid+.228*i+.059,1.69,z+2.443,i%2?gold:ash);
}
function casewall(f,l,r,z,t){
  room(f,l,r,z,t,Math.round((r-l)/1.48),fin,slate);
  f.box(l+.084,.441,z+.093,r-.085,1.497,z+.264,wire);
  for(let j=0;j<4;j++){
    const h=z+.265+j*.448;
    f.box(l+.071,.467,h,r-.074,1.482,h+.041,zinc);
    const n=[12,9,14,17][j];
    for(let k=0;k<n;k++){
      const x=l+.112+(r-l-.224)*k/n,w=(r-l-.224)/n-.035;
      const top=h+.31+.027*((k+1)%3);
      const tone=[pearl,ruby,wood,slate,black,gold][(j*3+Math.floor(k/4))%6];
      f.box(x,.61,h+.047,x+w,1.033,top,tone);
      f.box(x+.035,.594,h+.087,x+w-.034,.622,h+.144,j===0?scarlet:ceramic);
    }
  }
}
function guide(f,l,r,z,t,sign,lower=false){
  const x=(l+r)/2;
  back(f,l,r,z,t,pearl);
  f.box(x-.689,-.101,z+.489,x+.689,.067,z+2.613,ink);
  f.wall(x-.638,x+.638,-.107,z+.577,z+2.537,night);
  lettering(f,sign,x,-.122,z+2.21,1.121,.109,led);
  for(const [j,m] of [gold,sky,quartz,leaf].entries()){
    const h=z+1.941-j*.295;
    f.rail(x-.516,x-.372,-.128,-.103,h-.115,h+.056,m);
    f.wall(x-.288,x+.411-j*.055,-.119,h,h+.031,ceramic);
    f.wall(x-.285,x+.291-j*.055,-.119,h-.067,h-.046,brushed);
  }
  const p=(u,v)=>f.p(x+u,-.133,z+.749+v),s=lower?-1:1;
  quad(p(-.193*s,-.024),p(.089*s,-.024),p(.089*s,.025),p(-.193*s,.025),white);
  for(const j of [-1,1])quad(p(.047*s,.087*j),p(.086*s,.108*j),p(.204*s,0),p(.135*s,0),white);
}
function service(f,l,r,z,t){
  back(f,l,r,z,t,quartz);
  const x=(l+r)/2;
  f.rail(x-1.162,x+1.162,-.044,.074,z,z+2.433,iron);
  for(const s of [-1,1]){
    const c=x+s*.556;
    f.rail(c-.537,c+.537,-.066,-.028,z+.022,z+2.384,brushed);
    louvre(f,c-.396,c+.397,-.077,z+.235,z+.673,.047,fin);
    f.box(x+s*.123-.037,-.146,z+.956,x+s*.123+.037,-.058,z+1.147,steel);
    f.rail(c-.096,c+.097,-.081,-.057,z+1.571,z+1.944,black);
  }
}
function cladding(f,l,r,z,t){
  back(f,l,r,z,t,slate);
  const n=Math.round((r-l)/1.484);
  for(let i=0;i<n;i++){
    const a=l+i*(r-l)/n,b=l+(i+1)*(r-l)/n;
    f.rail(a+.008,b-.008,-.013,.03,z+.147,t-.105,i%4?limestone:parapet);
    f.rail(a+.009,b-.009,-.061,.021,z+.81,z+.937,satin);
  }
}
function woodwork(f,l,r,z,t){slats(f,l,r,z,t,wood)}
function pale(f,l,r,z,t){slats(f,l,r,z,t,ash)}
function mall(f,l,r,z,t){guide(f,l,r,z,t,'EATON CENTRE')}
function bay(f,l,r,z,t){guide(f,l,r,z,t,'BAY ST',true)}
function plinths(f,l,r,z,t){counter(f,l,r,z,t,copper)}
// Each chain is measured from one corner of the walk, never from its
// window pitch. The mall connection itself is open at the eastern end.
const plan={
  4:[2.31,bay,8.33,casewall,10.05,pale,15.49,plinths,19.23,service,0,cladding],
  5:[3.54,woodwork,10.15,plinths,12.48,mall,0,pale],
  6:[2.75,cladding,9.13,electronics,11.441,woodwork,16.522,plinths,0,cladding],
  7:[2.19,mall,9.383,cladding,12.67,service,16.987,pale,0,cladding],
  9:[5.601,cladding,8.841,pale,14.981,plinths,0,bay],
  10:[0,cladding],
  17:[6.718,electronics,8.56,woodwork,13.194,cladding,15.67,bay,
      21.342,casewall,25.109,service,27.323,pale,0,plinths],
  101:[2.412,pale,8.473,casewall,10.303,woodwork,15.719,plinths,0,pale],
  111:[0,casewall],132:[6.922,electronics,0,woodwork],
  134:[3.15,woodwork,10.02,electronics,13.057,mall,16.731,cladding,0,plinths],
  136:[1.913,pale,4.24,mall,0,cladding]
};
export function fittings(f,z,t,k){
  const schedule=plan[k];
  if(!schedule)return false;
  let left=0;
  for(let i=0;i<schedule.length;i+=2){
    const end=schedule[i]||f.width;
    if(end<=left||end>f.width+.000001)throw Error('TRSM display '+k+' '+end);
    schedule[i+1](f,left,end,z,t);
    left=end;
  }
  return true;
}
