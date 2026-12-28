// The low link occupies only one bay between the rear stacks. Its
// lower section ends at a brick upstand in front of the Library roof.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,rod,quad } from '../../core/geometry.js';
import { place } from '../design.js';
import { brown,trim,cut,lead,shadow,copper,sides,row,panel,elevation,cornice } from './stone.js';
const cap=new M(0x714f47,.0215), ballast=new M(0x8a685f,.0217), rib=new M(0x78928a,.43);
function side(a,b,h,n){
  const bay=(b-a)/n;
  row(a,b,0,-.13,3.394,n,1.422,.911,2.511,false,brown,2);
  row(a,b,0,3.394,8.166,n,1.727,4.124,7.472,false,brown,2);
  row(a,b,0,8.166,13.787,n,1.713,9.111,12.746,true,brown,2);
  if(h>15)row(a,b,0,13.787,h,n,1.635,14.431,16.903,false,brown,2);
  else panel(a,b,0,13.787,h,brown);
  for(let j=0;j<=n;j++){
    const x=a+j*bay;
    B(x-.165,-.147,.042,x+.169,.027,h-.434,trim);
    B(x-.23,-.189,3.135,x+.23,.063,3.412,cut);
    for(let z=3.681;z<h-.421;z+=.514)B(x-.163,-.151,z,x+.166,-.106,z+.022,shadow);
  }
  for(const z of [3.391,8.113,h-.294])cornice(a,b,0,z,.317);
}
function terrace(y,t,z,offset){
  B(-3.512,y,z-.317,3.149,t,z-.264,brown);
  B(-3.439,y+.022,z-.272,3.11,t,z-.198,ballast);
  const n=Math.ceil((t-y)/2.113);
  for(let i=1;i<n;i++){
    const k=y+(t-y)*i/n;
    B(-3.411,k-.02,z-.211,3.06,k+.021,z-.185,cap);
  }
  for(const s of sides){
    const x=3.316*s+offset;
    B(x-.416,y,z-.378,x+.41,t,z+.034,cap);
    const p=j=>new V(x+s*.422*j,y,z+.072-j*.183), d=new V(0,t-y,0);
    quad(p(-s),p(s),p(s).add(d),p(-s).add(d),copper);
    const k=Math.ceil((t-y)/.592);
    for(let j=0;j<=k;j++){
      const v=d.scale(j/k);
      rod(p(-1).add(v),p(1).add(v),.037,rib,5);
    }
    for(const j of [-1,1]){
      const p=x+s*j*.422;
      B(p-.019,y,z+.036-j*.183,p+.019,t,z+.108-j*.183,lead);
    }
  }
}
export function libraryLink(){
  for(const s of sides){
    const x=s<0?-3.498:3.136,dir=s<0?3:1;
    const a=new V(s<0?-7.507:7.316,s<0?52.703:52.447),b=new V(x,57.334);
    const [p,q]=s<0?[b,a]:[a,b],d=q.sub(p),len=d.len();
    place(p,d.unit(),()=>{
      side(0,len,14.391,2);
      B(-.191,-.331,14.152,len+.152,.217,14.352,lead);
    });
    const l=new V(x-.28*s,a.y,14.196),r=new V(a.x,a.y,14.196),u=new V(x,b.y,14.196);
    quad(...(s<0?[r,l,u,u]:[l,r,u,u]),ballast);
    elevation(x,s<0?74.261:57.334,dir,()=>side(0,16.927,17.913,5));
  }
  terrace(51.833,57.334,14.391,-.181);
  terrace(57.331,74.265,17.913,-.181);
  panel(-3.508,3.147,57.334,13.892,17.725,brown);
  cornice(-3.611,3.219,57.334,17.651,.32);
  for(const x of [-3.316,-1.827,1.445,2.891]){
    B(x-.089,57.239,14.275,x+.09,57.392,17.373,trim);
  }
  for(const y of [52.408,55.453,57.361]){
    B(-3.33,y-.067,14.178,3.286,y+.105,14.332,lead);
    for(let i=-2;i<=2;i++)B(i*1.5-.189,y-.054,14.328,i*1.5+.19,y+.093,14.396,cap);
  }
  B(1.515,59.339,17.695,1.914,60.043,17.779,rib);
}
