// 22 Wellesley E. Toronto Test Sites, site 14, gives a 4.8 m lobby,
// transparent frontage and no retail. Survey 170410 is a stack of open
// decks adjoining 170413. All three heights use the same local ground
// (130.1 m). The panel rhythm and unphotographed rooms are estimates.
import {B,v,quad,rod,panel,cream,iron,glazing,ash,pale,stone,lead,zinc,
  perimeter,crown,label,enamel,condenser,curtain,plate,M} from './finishes.js';
import {corners} from './plan.js';

const shade=new M(0x435055,.37911), sage=new M(0x819693,-7);
// Close the surveyed 34 mm seam at the shared slab line. Keep the
// outside rim exactly on 170410. The facade origin is at the glass.
const bearing=y=>1669-.4*(y-25.8)/28.4-.018*Math.hypot(1,.4/28.4);
const edge=[[1666.1,29.2],[bearing(29.2),29.2],[bearing(50.8),50.8],[1665.9,50.7]];
const top=[[1671,29.4],[1688.6,29.6],[1688.3,51.1],[1670.7,50.9]];
function balconies(){
  // The west rim is open below the first cantilever. Avoid putting a
  // pedestrian barrier or a second wall on its projection.
  for(let k=0;k<=20;k++){
    const z=4.8+2.9*k;
    plate(edge,z,lead,true);
    plate(edge,z+.187,ash);
    perimeter(edge,(w,i)=>{
      if(i===1)return;
      panel(0,w,0,z,z+.187,pale);
      if(k===20)return;
      const n=i===3?16:2;
      panel(.022,w-.022,.039,z+.227,z+1.232,sage);
      B(0,.008,z+1.224,w,.092,z+1.279,iron);
      for(let a=0;a<=n;a++){
        const x=.034+(w-.068)*a/n;
        B(x-.019,.019,z+.187,x+.019,.096,z+1.242,zinc);
      }
      if(i!==3)return;
      for(const x of [5.373,10.763,16.142]){
        const p=(d,h)=>v(x,d,z+h);
        quad(p(.076,.209),p(2.711,.209),p(2.711,2.021),p(.076,2.021),glazing(-8));
        rod(p(.075,.185),p(.075,2.042),.033,iron,6);
        rod(p(.075,2.033),p(2.732,2.033),.028,zinc,5);
      }
      if([1,4,6,11,17].includes(k)){
        const x=k===6||k===17?12.07:2.28;
        rod(v(x,1.132,z+.19),v(x,1.132,z+.874),.054,iron,7);
        rod(v(x,1.132,z+.862),v(x,1.132,z+.906),.398,stone,14);
        for(const u of [x-.728,x+.728]){
          B(u-.202,.898,z+.607,u+.208,1.367,z+.683,cream);
          for(const a of [u-.176,u+.176])for(const b of [.929,1.339])
            rod(v(a,b,z+.188),v(a,b,z+.622),.021,zinc,5);
        }
      }
    });
  }
}
export function wellesley22(){
  const body=corners.wellesleyEast;
  perimeter(body,(w,i)=>{
    const front=i===0, west=i===7;
    if(w<2.1){
      B(0,0,.13,w,.18,66,lead);
      return;
    }
    const count=front?9:Math.ceil(w/1.94);
    curtain(0,w,.008,.142,4.8,count,1,front?[4]:[],front?4.31:1.76);
    if(front){
      B(w*.5-2.783,-1.66,3.144,w*.5+2.785,.043,3.289,iron);
      B(1.21,-.158,.152,2.977,.181,4.801,lead);
      label('22',2.081,-.197,1.934,1.287,.956,enamel.red);
      B(11.593,2.086,.231,15.577,3.05,1.138,stone);
      B(11.516,2.017,1.131,15.631,3.117,1.222,cream);
      for(let j=0;j<18;j++)B(3.671+j*.239,3.942,.237,3.728+j*.239,4.129,4.417,pale);
      for(let j=0;j<10;j++)B(.317+j*1.794,-4.66,.109,.343+j*1.794,-.009,.146,zinc);
    }
    const bays=west?16:Math.max(2,Math.round(w/1.54));
    for(let k=0;k<21;k++){
      const z=4.8+2.9*k,t=k===20?66:z+2.9;
      panel(0,w,1.51,z,t,shade);
      panel(0,w,.011,z+.189,t,glazing(-7));
      B(0,-.018,z,w,1.518,z+.193,ash);
      panel(0,w,-.016,t-.473,t-.407,iron);
      for(let j=1+(i+k)%3;j<bays;j+=4){
        const x=j*w/bays,u=(j+1)*w/bays;
        const sill=(2*j+3*k+i)%5;
        panel(x+.072,u-.061,.218,z+.578+.311*sill,t-.139,sill%2?cream:lead);
        if(sill===1)B(x+.083,.751,z+.199,u-.097,1.369,z+.576,stone);
      }
    }
    for(let j=0;j<=bays;j++){
      const x=j*w/bays;
      B(x-.032,-.069,.139,x+.032,.128,66,west&&j%4===0?pale:iron);
    }
  });
  crown(body,66,zinc,.21);
  balconies();
  // Only the overhanging strip has a soffit. Inside the perimeter
  // the penthouse bears directly on the main roof.
  const east=y=>1688.1-.3*(y-27.6)/25.3;
  plate([[east(29.6),29.6],top[1],top[2],[east(51.1),51.1]],66,lead,true);
  perimeter(top,(w,i)=>{
    const bays=Math.round(w/1.482);
    panel(0,w,.963,66,69.132,shade);
    panel(0,w,0,66,69.132,sage);
    for(let j=0;j<=bays;j++)B(j*w/bays-.044,-.073,66,j*w/bays+.048,.146,69.261,iron);
    B(0,0,69.132,w,.301,72,lead);
    for(let j=0;j<11;j++)B(.046,-.078,69.331+j*.226,w-.062,.063,69.394+j*.226,i===1?ash:zinc);
  });
  crown(top,72,iron);
  condenser(1673.67,43.74,72,1.981);
  condenser(1679.39,37.201,72,1.593);
}
