// Two different garden courts. Use the City hardstand limits and retain
// the 44 Walmer pool route. Only the visible section of the southern
// driveway is modelled; no assumed underground portal or public road.
import {B,M,quad,rod,v,stone,sill,cream,white,band,bronze,iron,soil,gravel,lead} from './parts.js';
import {block}from '../../../engine/geometry/context.js';
import {species,shrub} from './gardens-detail.js';
import {walmerLane,laneLevel} from '../../../simulation/walmer-lane.js';

const scarlet=new M(0xb93826,.29),chain=new M(0x604335,.46),cardinal=new M(0x9e2c37,.22);
function siamese(x,y){
  B(x-.183,y-.254,.121,x+.184,y+.251,.203,stone);
  B(x-.149,y-.201,.196,x+.154,y+.207,.245,iron);
  rod(v(x,y,.238),v(x,y,.913),.092,scarlet,10);
  rod(v(x,y-.225,.867),v(x,y+.225,.867),.079,scarlet,9);
  for(const d of [-1,1]){
    const a=y+.195*d,u=y+.238*d;
    rod(v(x-.012,a,.867),v(x+.202,u,.867),.069,bronze,9);
    rod(v(x+.133,u,.867),v(x+.168,u,.867),.087,chain,10);
    rod(v(x+.177,u,.867),v(x+.24,u,.867),.081,scarlet,8);
    B(x+.231,u-.047,.841,x+.254,u+.048,.893,scarlet);
    for(let j=0;j<6;j++){
      const r=j/6,t=(j+1)/6,p=r=>v(x+.164*r,y+d*(.091+.144*r),.798-.099*Math.sin(r*3.14));
      rod(p(r),p(t),.006,chain,4);
    }
  }
  rod(v(x,y,.887),v(x,y,.964),.108,bronze,10);
  block(x-.1,y-.304,x+.24,y+.304);
}
function ironGate(x,y,t){
  const n=Math.ceil((t-y)/.143);
  for(const z of [.296,.896])B(x-.023,y,z,x+.025,t,z+.044,iron);
  for(let j=0;j<=n;j++){
    const a=y+(t-y)*j/n,r=j%9&&j!==n?.011:.027;
    B(x-r,a-r,r>.02?.143:.248,x+r,a+r,r>.02?1.066:.998,iron);
  }
  block(x-.027,y-.027,x+.027,t+.027);
}
export function walmer34(){
  // A pre-existing inventory stem (-63.1,849.7) is in the middle of
  // the surveyed rear apron. Split the asphalt around an actual well.
  const l=-63.996,r=-62.204,b=848.885,t=850.515;
  for(const [x,y,u,h]of [[-69.738,834.613,-56.982,b],[-69.738,t,-56.982,864.068],
    [-69.738,b,l,t],[r,b,-56.982,t]])B(x,y,.112,u,h,.166,gravel);
  B(l,b,.112,r,t,.169,soil);
  for(const x of [l,r-.126])B(x,b,.149,x+.126,t,.287,sill);
  for(const y of [b,t-.116])B(l+.124,y,.148,r-.126,y+.116,.287,stone);
  for(const [x,y,k]of [[l+.312,b+.34,'Hosta'],[r-.299,t-.364,'Sedge'],[r-.394,b+.336,'Lily']])
    shrub(x,y,species[k],.548,.631,.17,y*.11);
  // Eastern return, just inside the two driveway cuts.
  ironGate(-22.417,846.159,850.291);
  ironGate(-23.569,853.638,855.897);
  siamese(-23.463,846.864);
  B(-24.396,847.733,.141,-23.67,849.811,.263,stone);
  for(const y of [848.048,849.539])B(-24.021,y-.043,.242,-23.932,y+.043,1.265,iron);
  B(-24.051,847.872,.641,-23.837,849.726,1.366,lead);
  // Raised white numerals on the garden board. Local X points north.
  const number=(a,segs)=>{
    for(const j of segs){
      const z=j<3?.792+.223*j:j<5?.812:1.027;
      const y=j<3?a:j%2?a:a+.223;
      B(-23.842,y,z,-23.809,y+(j<3?.257:.034),z+(j<3?.034:.216),white);
    }
  };
  number(848.458,[0,1,2,4,6]);number(848.843,[1,4,5,6]);
  block(-24.051,847.872,-23.81,849.726);
}
export function walmer44(){
  const {low,high,west,east}=walmerLane;
  for(const y of [low,high]){
    for(const z of [.159,.619,1.024]){
      for(const [a,b]of [[west,-9.34],[-9.34,east]]){
        const l=laneLevel(a)+z,t=laneLevel(b)+z;
        const P=(x,h,d)=>v(x,y+d,h);
        quad(P(a,l,-.046),P(b,t,-.046),P(b,t+.056,-.046),P(a,l+.056,-.046),white);
        quad(P(b,t,.046),P(a,l,.046),P(a,l+.056,.046),P(b,t+.056,.046),white);
        quad(P(a,l+.056,-.046),P(b,t+.056,-.046),P(b,t+.056,.046),P(a,l+.056,.046),sill);
        quad(P(a,l,.046),P(b,t,.046),P(b,t,-.046),P(a,l,-.046),sill);
      }
    }
    const n=63;
    for(let j=0;j<=n;j++){
      const x=west+(east-west)*j/n,k=j%9===0?.057:.013,h=laneLevel(x);
      B(x-k,y-k,h-.031,x+k,y+k,h+(k>.03?1.123:1.052),white);
    }
    block(west-.057,y-.057,east+.057,y+.057);
  }
  const strips=[west,-16.217,-14.371,-12.446,-10.721,-9.34,-8.227,east];
  for(let i=1;i<strips.length;i++){
    const a=strips[i-1],b=strips[i];
    const p=(x,y,h=0)=>v(x,y,laneLevel(x)+h);
    quad(p(a,low),p(b,low),p(b,high),p(a,high),i===1?band:stone);
    for(const y of [low,high]){
      const l=y===low?a:b,r=y===low?b:a;
      quad(v(l,y,.134),v(r,y,.134),p(r,y),p(l,y),band);
    }
    if(i>1)quad(p(a,low,.003),p(a+.027,low,.003),p(a+.027,high,.003),p(a,high,.003),lead);
  }
  siamese(-6.678,948.544);
  for(const [x,y,w]of [[-16.391,962.267,1.857],[-13.882,962.58,2.461],[-9.761,960.275,2.057],[-7.533,959.573,1.76]]){
    B(x,y,.127,x+w,y+.606,.19,soil);
    for(let j=0;j<3;j++){
      const u=x+(j+.5)*w/3;
      shrub(u,y+.327,species.Spirea,.843,.912,.191,1.24*j);
      for(let i=0;i<7;i++){
        const p=u+.244*Math.sin(i*2.13),b=y+.299+.174*Math.cos(i*2.4),h=.654+.052*((i+j)%4);
        rod(v(p,b,.287),v(p+.034,b-.043,h),.014,lead,4,.007);
        for(let a=0;a<3;a++)rod(v(p+.034,b-.043,h-.039),v(p+.112*Math.sin(a*2.1),b+.081*Math.cos(a*2.1),h+.053),.031,cardinal,4,.072);
      }
    }
  }
}
const pale=new M(0xbeb4a3,.0214), warm=new M(0x967c64,.0216),basalt=new M(0x746e66,.0214);
const stones=[stone,band,pale,warm,basalt,cream];
// Raked joints follow the relief, not a grid drawn across the openings.
export function ashlar34(a,b,z,t,seed){
  if(b-a<.096||t-z<.061)return;
  const len=b-a,h=t-z,n=Math.ceil(h/.303),m=Math.ceil(len/.483);
  function corner(i,j){
    return [a+len*(i+(i&&i!==m?.243*Math.cos(i*1.58+j*2.41+seed):0))/m,
      z+h*(j+(j&&j!==n?.224*Math.sin(1.96*i+j*2.56+seed):0))/n];
  }
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){
    const k=(seed+i*2+j*3+(i*j)%5)%6,y=-.038-k*.005;
    const path=[corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1)];
    const dx=a+(i+.5)*len/m,dz=z+(j+.5)*h/n;
    const project=([x,p])=>v(dx+(x-dx)*.968,y,dz+(p-dz)*.952);
    quad(...path.map(project),stones[k]);
    for(let u=0;u<4;u++){
      const p=path[u],q=path[(u+1)%4];
      quad(project(q),project(p),v(p[0],.001,p[1]),v(q[0],.001,q[1]),k%2?basalt:warm);
    }
  }
}

// The green verge rail at the street end of the 50 Walmer walk.
// Clear the 2.42 m stone walk; do not bisect the pedestrian approach.
export function greenReturns(){
  const green=new M(0x295e42,.286);
  for(const [a,b]of [[983.66,987.847],[991.15,995.611]]){
    const x=-1.472;
    for(const z of [.312,.804])B(x-.025,a,z,x+.024,b,z+.041,green);
    const n=Math.ceil((b-a)/.163);
    for(let j=0;j<=n;j++){
      const y=a+(b-a)*j/n,post=!j||j===n||!(j%8);
      const r=post?.034:.012;
      B(x-r,y-r,post?.131:.298,x+r,y+r,post?.94:.817,green);
    }
    block(x-.034,a-.034,x+.034,b+.034);
  }
}
