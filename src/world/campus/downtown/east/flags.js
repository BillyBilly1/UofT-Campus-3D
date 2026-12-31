// Pole locations are mapped, while the drape and minor heraldic details
// are studies. No source photograph or derivative texture is embedded.
import { M,v,quad,tri,group,TAU,pole,tube,rod,aluminium,nickel,bronze,brass,concrete,steel } from './construction.js';
import { flags } from './sites.js';
import { flag,plaza,terrace,concourse } from './civic-plan.js';
const color=c=>new M(c,.246);
const red=color(0xdc2a36),white=color(0xf2efda),blue=color(0x244687),cobalt=color(0x2356ba),green=color(0x247249),
  black=color(0x242635),purple=color(0x542d73),yellow=color(0xe3ba44),teal=color(0x278d9b),signal=color(0xe67241);
const rubyHotel=color(0x922a36);
function cloth(origin,F,R,D,name,w,h,seed) {
  function at(x,y,flap=0){
    const d=Math.sin(6.63*x+y*.423+seed)*x*.123;
    return origin.add(F.scale(x*w*(1-.061*x))).add(R.scale(w*d+flap))
      .add(D.scale(y*h+x*w*(.086+.179*x)+h*.076*Math.sin(x*8.18+seed)));
  }
  const both=(q,m)=>{quad(...q,m);quad(...q.reverse(),m)};
  function band(l,t,r,b,m,z=0,n=Math.ceil((r-l)*13)){
    for(let i=0;i<n;i++){
      const a=l+(r-l)*i/n,c=l+(r-l)*(i+1)/n;
      if(!z)both([at(a,t),at(c,t),at(c,b),at(a,b)],m);
      else for(const s of [-z,z])both([at(a,t,s),at(c,t,s),at(c,b,s),at(a,b,s)],m);
    }
  }
  function link(x,y,u,t,m,sz=.04){
    const n=Math.max(1,Math.ceil(Math.hypot(u-x,t-y)*9));
    let a=at(x,y,.004);
    for(let i=1;i<=n;i++){
      const q=at(x+(u-x)*i/n,y+(t-y)*i/n,.004);
      tube(a,q,sz*h,m,4);a=q;
    }
  }
  function maple(x,y,r,m){
    const half=[[0,-.402],[.049,-.267],[.103,-.322],[.071,-.058],[.121,-.174],[.144,-.122],[.22,-.146],[.194,-.036],[.231,.006],[.101,.156],[.117,.227],[.017,.204],[.017,.381],[0,.381]];
    for(const side of [-1,1]) {
      for(let i=1;i<half.length;i++){
        const [a,b]=half[i-1],[c,d]=half[i];
        for(const s of [-.019,.019]){
          const A=at(x,y+.036,s),B=at(x+side*r*a,y+r*b,s),C=at(x+side*r*c,y+r*d,s);
          tri(A,B,C,m);tri(A,C,B,m);
        }
      }
    }
  }
  function union(){
    band(0,0,.5,.5,blue,.017);
    link(.018,.018,.486,.483,white,.044);link(.476,.019,.021,.492,white,.044);
    band(0,.214,.5,.298,white,.056);
    band(.212,0,.285,.5,white,.056);
    band(.229,0,.268,.5,red,.066);
    band(0,.231,.5,.281,red,.066);
  }
  switch(name){
    case 'United States':{
      for(let i=0;i<13;i++)band(0,i/13,1,(i+1)/13,i%2?white:red);
      band(0,0,.399,7/13,blue,.013);
      for(let j=0;j<9;j++){
        const n=j%2?5:6;
        for(let i=0;i<n;i++){
          const x=.0333+(j%2?.032:0)+i*.066,y=.031+j*.0594;
          band(x-.009,y-.017,x+.009,y+.017,white,.026,1);
        }
      }
      break;
    }
    case 'Marriott':{
      band(0,0,1,1,white);
      for(const [x,y,u,w]of [[.146,.768,.243,.236],[.209,.246,.298,.764],[.289,.476,.351,.224],[.334,.223,.439,.764]])
        link(x,y,u,w,rubyHotel,.077);
      for(let j=0;j<5;j++)link(.464+j*.089,.718,.494+j*.089,.338+j%2*.129,black,.057);
      break;
    }
    case 'Canada':
      band(0,0,.25,1,red);band(.25,0,.75,1,white);band(.75,0,1,1,red);maple(.5,.52,.92,red);break;
    case 'Ontario':case 'Manitoba':
      band(0,0,1,1,red);union();band(.627,.394,.833,.818,green,.013);
      band(.627,.393,.833,.522,white,.023);
      band(.703,.393,.743,.522,red,.031);band(.627,.44,.833,.485,red,.033);
      link(.67,.692,.779,.681,name==='Ontario'?yellow:black,.069);
      break;
    case 'Québec':
      band(0,0,1,1,blue);band(0,.424,1,.56,white,.023);band(.462,0,.535,1,white,.023);
      for(const x of [.239,.761])for(const y of [.21,.79]){
        link(x,y-.113,x,y+.109,white,.026);
        link(x-.059,y-.033,x+.059,y+.042,white,.023);
        link(x+.059,y-.033,x-.059,y+.042,white,.023);
      }
      break;
    case 'Nova Scotia':
      band(0,0,1,1,white);link(.013,.037,.993,.953,cobalt,.059);
      link(.017,.956,.988,.037,cobalt,.059);band(.418,.348,.588,.657,yellow,.068);break;
    case 'New Brunswick':
      band(0,0,1,.324,red);band(0,.324,1,1,yellow);band(0,.868,1,.931,cobalt,.018);
      link(.18,.785,.811,.787,black,.046);link(.51,.787,.51,.417,black,.025);
      link(.31,.181,.698,.149,yellow,.063);break;
    case 'Alberta':
      band(0,0,1,1,cobalt);band(.351,.191,.649,.794,white,.017);
      band(.351,.246,.649,.293,red,.03);band(.48,.192,.52,.36,red,.032);
      band(.351,.574,.649,.794,green,.026);band(.351,.697,.649,.794,yellow,.035);break;
    case 'British Columbia':
      band(0,0,1,.5,blue);band(0,.5,1,1,white);link(.027,.032,.986,.423,white,.043);link(.062,.42,.942,.026,white,.043);
      band(.461,0,.547,.493,red,.021);band(0,.192,1,.284,red,.021);
      for(const y of [.499,.651,.798])band(0,y,1,y+.068,blue,.017);
      band(.373,.77,.655,.999,yellow,.026);break;
    case 'Saskatchewan':
      band(0,0,1,.5,green);band(0,.5,1,1,yellow);band(.083,.069,.266,.393,yellow,.021);link(.722,.498,.818,.514,red,.094);break;
    case 'Prince Edward Island':
      band(0,0,1,.279,red);band(0,.279,1,1,white);band(0,.862,1,1,green,.016);link(.685,.866,.69,.482,green,.071);
      for(const x of [.204,.318,.426])link(x,.832,x,.724,green,.041);
      break;
    case 'Newfoundland and Labrador':
      band(0,0,1,1,white);
      for(const t of [.062,.932]){link(.033,t,.41,.451,cobalt,.072);link(.547,.483,.916,t,red,.041)}
      link(.559,.493,.974,.495,yellow,.034);break;
    case 'Toronto':
      band(0,0,1,1,cobalt);for(const x of [.354,.646]){link(x,.078,x,.47,white,.052);link(x,.47,x<.5?.169:.854,.893,white,.066)}
      maple(.5,.718,.631,red);break;
    case 'Nunavut':
      band(0,0,.5,1,yellow);band(.5,0,1,1,white);link(.459,.824,.518,.21,red,.049);link(.338,.339,.677,.323,red,.043);break;
    case 'Yukon':case 'Northwest Territories':
      band(0,0,.304,1,name==='Yukon'?green:blue);band(.304,0,.697,1,white);band(.697,0,1,1,blue);
      band(.418,.319,.591,.682,green,.013);band(.418,.34,.591,.411,red,.02);break;
    case 'Haudenosaunee Confederacy':
      band(0,0,1,1,purple);band(0,.479,1,.536,white,.023);
      for(const x of [.169,.32,.68,.831])band(x-.056,.393,x+.056,.64,white,.032);
      link(.462,.579,.511,.332,white,.067);break;
    case 'Métis (blue variant)':
      band(0,0,1,1,cobalt);
      for(let j=0;j<34;j++){
        const a=j*TAU/34,b=(j+1)*TAU/34;
        link(.5+.27*Math.sin(a),.5+.18*Math.sin(2*a),.5+.27*Math.sin(b),.5+.18*Math.sin(2*b),white,.041);
      }break;
    default:{
      band(0,0,1,1,white);
      // The small seals have yet to be individually photographed.
      const c=name.startsWith('Huron')?red:name.startsWith('Inuit')?teal:green;
      for(let j=0;j<18;j++){
        const a=j*TAU/18,b=(j+1)*TAU/18;
        link(.5+.137*Math.sin(a),.5+.266*Math.cos(a),.5+.137*Math.sin(b),.5+.266*Math.cos(b),c,.027);
      }
    }
  }
}
export function poleFlag(x,y,b,h,w,name,i){
  const z=b+h,r=h>16?.171:.078;
  pole(x,y,b-.022,b+.173,r*2.1,concrete,10);
  pole(x,y,b+.165,b+.371,r*1.56,nickel,12);
  pole(x,y,b+.37,z-.086,r,aluminium,10);
  pole(x,y,z-.083,z+.054,r*1.164,brass,9);
  const u=1.211+i*.113,dx=-.25-.106*Math.sin(u),dy=-Math.sqrt(1-dx*dx);
  const t=-.038*w;
  tube(v(x-r*1.28,y,b+.428),v(x-r*1.28,y,z-.077),.005,nickel,4);
  cloth(v(x+r*dx,y+r*dy,z+t),v(dx,dy,0),v(-dy,dx,0),v(0,0,-1),name,w,w*.5,u);
}
export function civicFlags() {
  group('Nathan Phillips Square • ceremonial mast and Bay Street standards');
  poleFlag(...flag,plaza,21.13,6.312,'Canada',11);
  for(const [i,[x,y,name,z]] of flags.entries()){
    if(x>1325)poleFlag(x,y,z,7.431+(x-1327)*.154,1.508,name,i*.49);
    else if(z===terrace)poleFlag(x,y,z,12.43,2.977,'Toronto',4);
  }
  group('Nathan Phillips Square • five flags on the east walkway');
  const poles=flags.filter(([x])=>x>1314&&x<1317);
  // 2025 imagery shows these cantilevered over the piazza. OSM places
  // them on the west edge of the concrete parapet, not at grade.
  for(const [i,[,y,name]] of poles.entries()){
    const t=[-1358.171,-1362.284,-1366.592,-1370.728,-1375.164][i];
    const x=1316.45+(t+1375)*-.00353;
    const p=v(x,t,concourse-.217),q=v(x-4.28,t+.339,concourse+2.547);
    tube(p,q,.044,nickel,7);
    tube(p,p.add(v(.18,0,0)),.147,steel,12);
    const u=p.sub(q).unit();
    cloth(q,v(.466,-.126,-.873),v(.024,1,.081),u,name,1.956,.948,.573+i*.611);
  }
}
