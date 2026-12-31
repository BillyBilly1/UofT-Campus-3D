// Four separate, surveyed tree sites and two house axes meet on a
// shallow saddle. The blind crossing at the northwest corner belongs to
// the city sidewalk, so the same six-point perimeter drives both surfaces.
import {M,B,Z,v,pi,tau,mix,tri,quad,div,rod,rodZ,beam,group,place,span} from './craft.js';
import {Tree} from '../../landscape/grove.js';
import {Plane,Linden,Oak} from '../../landscape/tree-sites.js';
import {brownOrigin,brownAxis,brownGround,brownLot,brownSites,toBrown,fromBrown,
  pairAxis,pairPoint,pairInBrown,gate45,rowFence,pairFence,rowBins,pairBins} from './brown-plan.js';
import {iron,gun,coal,lead,steel,teak} from './brown-joinery.js';

const fore=new M(0xaaa59b,.0214),pavement=new M(0x9d998f,.0214),pavers=new M(0x9f988a,.0212),
  joints=new M(0x6b655e,.0213),seam=new M(0x7d756d,.0214),pea=new M(0xa79c86,.0213),
  chalk=new M(0xbab6aa,.0213),court=new M(0x807e77,.0213),
  deck=new M(0x847971,.0213),loose=new M(0x74634a,.0213),dark=new M(0x554635,.0213),
  herb=new M(0x727543,.0217),cast=new M(0x272626,.32),wood=new M(0x805f4b,.0218);
const rocks=[0x978a78,0xbeb29e,0xada297,0x8f8a80,0x988d7c,0xc1b5a6,0x847a70].map(k=>new M(k,.0212));
const crown=[0x556238,0x505937,0x7f8643,0x68753c,0x707c3c].map(k=>new M(k,.0217));
const red=[0x592a29,0x703635,0x642b31,0x6a3030,0x632e36].map(k=>new M(k,.0217));
const ground=(u,t,d=0)=>v(u,t,brownGround(u,t)+d);
const inside=brownLot.map(p=>toBrown(...p));
function clip(poly,axis,edge,dir){
  const out=[];
  for(let j=0;j<poly.length;j++){
    const p=poly[j],q=poly[(j+1)%poly.length];
    const a=(p[axis]-edge)*dir,b=(q[axis]-edge)*dir;
    if(a>=-1e-8)out.push(p);
    if(a*b<0&&Math.abs(a)>1e-8&&Math.abs(b)>1e-8)
      out.push([div(a,a-b,p[0],q[0]),div(a,a-b,p[1],q[1])]);
  }
  return out;
}
const spanGrid=arr=>{
  const out=[];
  for(let i=1;i<arr.length;i++){
    const p=arr[i-1],q=arr[i],n=Math.ceil((q-p)/.947);
    for(let j=0;j<n;j++)out.push([div(j,n,p,q),div(j+1,n,p,q)]);
  }
  return out;
};
function palette(u,t){
  if(t<=.229)return u<0?pea:u>30?fore:pavement;
  if(u<.593){
    if(t<1.107||u<-.979)return fore;
    if(t>16.385)return pavers;
    return t>9&&t<13?loose:pea;
  }
  if(t>22.346&&u<1.316){
    if(u< -1.147)return fore;
    if(t<25.517||t>27.878)return chalk;
    return pavement;
  }
  if(t>30.161)return court;
  if(t>22.09&&u>18.5)return u>22.233?deck:pavement;
  if(t>19.011&&t<22.344&&u<13.35)return loose;
  if(t>16.517&&t<19.027)return u<10.313?pavers:court;
  if(t>18)return deck;
  if(t>9.996)return u>19.997?pavers:court;
  return pavement;
}
function base(){
  const gx=spanGrid([-1.659,-1.132,-.954,inside[1][0],.529,2.512,3.808,5.053,8.33,10.02,12.091,
    14.219,17.18,18.524,20.177,21.316,21.892,22.099,24.678,27.917,29.208,30.063,31.124,31.378]);
  const gy=spanGrid([-1.649,-.641,.228,1.112,2.98,6.35,9.981,13.372,16.378,16.602,18.661,19.017,19.182,
    21.884,22.338,24.125,25.495,26.321,27.837,29.115,29.307,30.157,31.061,31.543]);
  for(let [a,b]of gx)for(let [l,r]of gy){
    let p=clip(clip(inside,0,a,1),0,b,-1);
    p=clip(clip(p,1,l,1),1,r,-1);
    if(p.length<3)continue;
    const mat=palette((a+b)*.5,(l+r)*.5);
    const A=ground(...p[0]);
    for(let i=2;i<p.length;i++){
      const b=ground(...p[i-1]),c=ground(...p[i]);
      if(b.sub(A).cross(c.sub(A)).z>1e-7)tri(A,b,c,mat);
    }
  }
  const seamAt=(x,t,u,h,width=.015,m=seam)=>{
    const n=Math.ceil(Math.max(Math.abs(u-x),Math.abs(h-t))/.32);
    for(let i=0;i<n;i++){
      const p=j=>ground(div(j,n,x,u),div(j,n,t,h),.005);
      beam(p(i),p(i+1),.006,width,m,Z);
    }
  };
  for(let j=0;j<=25;j++){
    const u=div(j,25,.008,31.184);
    seamAt(u,-1.462,u,.218,.018);
  }
  seamAt(.217,-1.237,30.729,-1.237);
  for(let i=0;i<24;i++){
    const t=div(i,24,1.076,30.933);
    seamAt(-1.511,t,-.952,t,.011);
  }
  seamAt(-.975,.339,-.975,31.244,.031,joints);
  for(let i=0;i<17;i++){
    const u=div(i,17,.119,10.101);
    seamAt(u,16.463,u,19.078);
  }
  for(let i of [16.932,17.407,17.89,18.384,18.808])seamAt(.012,i,10.112,i);
  for(let t of [30.22,30.814])seamAt(.039,t,1.983,t,.017);
  for(let i=0;i<17;i++){
    const u=div(i,17,18.676,21.979);
    seamAt(u,26.523,u,30.171);
  }
}
function paleStone(x,t,d,i){
  const m=rocks[i%7],z=brownGround(x,t);
  const apex=v(x+.01,t+.02,z+d*.613);
  for(let j=0;j<5;j++){
    const p=k=>ground(x+.956*d*Math.cos(k*1.256637+i),t+d*.736*Math.sin(k*1.256637+i),-.012);
    tri(p(j),p(j+1),apex,m);
  }
}
function herbBed(x,t,scale,density,mats){
  for(let j=0;j<density;j++){
    const r=scale*(.21+.78*Math.sin(j*1.0176)**2),a=2.396*j;
    const p=ground(x+r*Math.cos(a),t+r*Math.sin(a),-.016);
    for(let k=0;k<4;k++){
      const f=a+k*1.571,d=v(.067*Math.cos(f),.067*Math.sin(f),0),u=Z.cross(d).scale(.304);
      const q=p.add(Z.scale(.143+.103*Math.sin(j*63.7)**2)).add(d),end=q.add(d.scale(1.774)).sub(Z.scale(.04));
      const left=q.sub(u),right=q.add(u),m=mats[(j+k)%mats.length];
      tri(p,left,q.add(Z.scale(.014)),m);tri(p,q.add(Z.scale(.014)),right,m);
      tri(left,end,q.add(Z.scale(.014)),m);tri(q.add(Z.scale(.014)),end,right,m);
    }
  }
}
function gardens(){
  for(let [i,[x,y]]of brownSites.entries()){
    const [u,t]=toBrown(x,y);
    const R=.516+(i>1?.188:0),p=ground(u,t,.019);
    for(let j=0;j<13;j++){
      const q=k=>ground(u+Math.cos(tau*k/13)*R,t+Math.sin(tau*k/13)*R,.009);
      tri(p,q(j),q(j+1),i%2?dark:loose);
    }
    if(i>=2)herbBed(u,t,R,14,crown);
  }
  for(let i=0;i<192;i++){
    const t=div((i*31)%193,193,1.241,16.321);
    const x=-.838+.598*(1+Math.cos(i*26.113));
    paleStone(x,t,.036+.067*Math.cos(i*.376)**2,i);
  }
  for(let i=0;i<74;i++){
    const t=i%2?div((i*57)%83,83,23.311,25.023):div((i*57)%83,83,28.343,30.764);
    const x=-.907+.829*(1+Math.sin(i*231.27));
    paleStone(x,t,.033+.051*Math.cos(i*2.348)**2,i);
  }
  for(let i of [1.796,5.399,9.061,14.186,16.191])herbBed(.009,i,.269,11,crown);
  for(let t of [23.347,24.997,29.471,30.259])herbBed(-.79,t,.19,6,crown);
  herbBed(20.55,29.784,.343,21,crown);
  // Small burgundy-leaved tree at the first tread of 39.
  const o=ground(-.127,2.719,-.034),fork=o.add(v(.017,.047,1.149));
  rod(o,fork,.043,wood,7,.025);
  for(let j=0;j<11;j++){
    const a=j*2.4,d=v(Math.cos(a),Math.sin(a),0);
    const q=fork.add(d.scale(.37)).add(Z.scale(j*.061+.226));
    rod(fork,q,.022,wood,5,.009);
    for(let i=0;i<11;i++){
      const l=d.scale(.083),t=Z.cross(l),e=t.scale(Math.cos(i*2.49)*3.14);
      const b=q.add(e).add(d.scale(i*.021)).add(Z.scale(.068+.118*Math.sin(i)));
      rod(q,b,.006,wood,4);
      for(let k=0;k<6;k++){
        const u=t.scale(Math.cos(k)).add(l.scale(Math.sin(k))),s=Z.cross(u).scale(.511);
        const tip=b.add(u.scale(2.421)).sub(Z.scale(.069));
        const left=b.add(u).sub(s),right=b.add(u).add(s);
        tri(b,left,tip,red[(j+k)%5]);tri(b,tip,right,red[(j+i+k)%5]);
      }
    }
  }
}
function fence(line,base,phase){
  for(let [[x,t],[u,h]]of line){
    const count=Math.ceil(Math.hypot(x-u,t-h)/.123);
    const from=phase===0?.891:1.059;
    for(let j=0;j<=count;j++){
      const a=div(j,count,x,u),b=div(j,count,t,h),s=base(a,b);
      const end=j===0||j===count||j%13===0;
      rodZ(a,b,s+(end?-.044:.089),s+from+(end?.07:0),end?.022:.009,cast,5);
      if(end){
        rodZ(a,b,s+.005,s+.077,.039,gun,6);
        rodZ(a,b,s+from+.025,s+from+.085,.027,iron,6,.017);
      }
    }
    for(let top of [.103,from-.216]){
      const at=j=>{
        const a=div(j,5,x,u),b=div(j,5,t,h);
        return v(a,b,base(a,b)+top);
      };
      for(let k=0;k<5;k++)beam(at(k),at(k+1),.021,.027,cast,Z);
    }
  }
}
const rubber=new M(0x222326,.189),bins=[0xb1b0a3,0x474243,0x345540].map(c=>new M(c,.29));
function wheeledBins(data,base){
  for(let [x,t,w,d,h,j] of data){
    const m=bins[j],z=base(x,t),p=x-w*.5,a=t-d*.5;
    B(p+.036,a+.009,z+.07,x+w*.5-.027,t+d*.5-.043,z+h-.13,m);
    B(p+.007,a-.009,z+h-.175,p+w-.011,a+d+.013,z+h-.104,m);
    B(p-.008,a-.021,z+h-.106,p+w+.03,a+d+.033,z+h-.059,j?m:gun);
    B(p+.029,a+.024,z+h-.069,p+w-.031,a+d-.093,z+h-.014,m);
    for(let i of [-1,1]){
      const k=x+i*(w*.5-.044);
      rod(v(k-.044,a+d-.092,z+.066),v(k+.038,a+d-.092,z+.066),.077,rubber,8);
      B(k-.022,a-.004,z+.217,k+.024,a+.051,z+h-.129,m);
      rodZ(k,a+d+.016,z+h-.173,z+h+.003,.019,m,6);
    }
    rod(v(p,a+d+.028,z+h-.01),v(p+w,a+d+.028,z+h-.01),.022,m,6);
    B(x-.062,a-.007,z+h-.321,x+.063,a+.027,z+h-.254,j?steel:lead);
  }
}
export function brownCourt(){
  group('Beverley and Stephanie · limestone beds, courtyard and laneway apron');
  place(v(...brownOrigin),v(...brownAxis),()=>{
    base();gardens();fence(rowFence,brownGround,0);wheeledBins(rowBins,brownGround);
  });
  const local=(x,t)=>brownGround(...pairInBrown(x,t));
  place(v(...pairPoint(0,0)),v(...pairAxis),()=>{
    fence(pairFence,local,1);
    for(let [x,t,u]of gate45){
      // Two light gates are folded flat towards the public side of
      // the railings. Their lockplates end up on the outer pickets.
      const z=local(x,t),a=Math.min(x,u),b=Math.max(x,u);
      for(let p of [x,u])B(p-.017,t-.019,z+.087,p+.018,t+.016,z+1.071,iron);
      for(let h of [.113,.226,.811,.983])B(a-.012,t-.015,z+h,b+.016,t+.013,z+h+.026,cast);
      for(let i=1;i<9;i++){
        const p=div(i,9,a,b);
        rodZ(p,t,z+.098,z+1.052,.011,gun,5);
        rodZ(p,t,z+1.036,z+1.091,.018,cast,5,.004);
      }
      for(let h of [.199,.874]){
        B(x-.017,t-.007,z+h-.023,x+.022,-2.237,z+h+.018,iron);
        rodZ(x,t+.034,z+h-.071,z+h+.062,.023,gun,7);
      }
      B(u-.041,t-.026,z+.724,u+.042,t+.02,z+.821,steel);
    }
    wheeledBins(pairBins,local);
  });
}
export function brownTrees(grove){
  for(let [i,[x,y,h]]of brownSites.entries()){
    const [type,nominal,scale]=[[Plane,15.1,.733],[Oak,15.5,.721],[Linden,14.6,.57],[Plane,15.1,.594]][i];
    const root=brownGround(...toBrown(x,y));
    grove.placements.push(new Tree(type,v(x,y,root-.025),1.007+i*2.394,scale,h/nominal,57));
  }
}
