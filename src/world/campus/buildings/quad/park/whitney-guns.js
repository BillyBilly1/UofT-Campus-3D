// The two historic iron pieces outside the west door are static street
// fixtures. Their stepped carriages and chocks are on the stone apron.
import { block } from '../../../../../engine/geometry/context.js';
import { B,M,v,rod,quad,segment,group,emitter } from '../../park-east/common.js';
import { edge,bed,cap,lead } from './whitney-stone.js';
const iron=new M(0x302f31,.33),paint=new M(0x29282b,.35),
  wear=new M(0x4b4948,.44),black=new M(0x161717,.39),
  paver=new M(0xb2a999,.0216),opal=new M(0xe5dfce,1.34);
function cannon(x,y){
  block(x-1.538,y-.656,x+1.173,y+.655);
  B(x-1.284,y-.759,.104,x+1.147,y+.759,.239,bed);
  B(x-1.229,y-.72,.237,x+1.103,y+.72,.287,cap);
  for(const s of [-1,1]){
    const a=y+s*.331;
    for(const [u,h] of [[1.029,.935],[.76,1.119],[.418,1.211],[.034,1.353],[-.298,1.434]]){
      B(x-.791,a-.113,h-.218,x+u,a+.113,h,paint);
      B(x-.811,a-.119,h-.036,x+u+.023,a+.12,h+.019,iron);
    }
    for(const k of [-.549,.741]){
      const c=x+k,h=.542;
      rod(v(c,y,h),v(c,y+s*.628,h),.104,iron,10);
      rod(v(c,y+s*.411,h),v(c,y+s*.576,h),.258,paint,14);
      rod(v(c,y+s*.568,h),v(c,y+s*.598,h),.228,iron,14);
      rod(v(c,y+s*.59,h),v(c,y+s*.665,h),.082,wear,10);
      const u=c+Math.sign(k)*.267;
      B(u-.167,a-.278,.271,u+.167,a+.274,.392,iron);
    }
  }
  const at=t=>v(x+t,y,1.524-.073*t);
  const profile=[[-1.638,.112],[-1.602,.127],[-1.531,.129],[-1.414,.101],
    [-.391,.137],[-.193,.151],[.527,.187],[.579,.201],[.732,.193],[.848,.151]];
  for(let j=1;j<profile.length;j++){
    const [a,r]=profile[j-1],[b,s]=profile[j];
    rod(at(a),at(b),r,j===2||j===7?wear:iron,16,s);
  }
  rod(at(-1.648),at(-1.638),.073,black,16);
  rod(v(x-.286,y-.533,1.506),v(x-.286,y+.533,1.506),.085,wear,10);
  for(const s of [-1,1]){
    const at=i=>v(x-.286+.119*Math.cos(i*Math.PI/8),y+s*.479,1.504+.123*Math.sin(i*Math.PI/8));
    for(let i=0;i<8;i++)rod(at(i),at(i+1),.026,paint,6);
  }
}
function lantern(x,y){
  const at=z=>v(x,y,z);
  for(const [z,h,r,k] of [[.172,.275,.256,.193],[.267,.534,.189,.132],[.524,.783,.132,.071],
    [.779,3.321,.073,.056],[3.314,3.649,.067,.091],[3.633,3.699,.083,.147],
    [3.714,3.927,.152,.211],[3.921,4.039,.212,.188],[4.031,4.113,.233,.139],[4.113,4.226,.123,.017]]){
    rod(at(z),at(h),r,z===3.714||z===3.921?opal:iron,10,k);
  }
  for(const s of [-1,1]){
    const a=v(x,y+s*.267,3.922);
    rod(at(3.54),a,.027,iron,5);
    rod(a,at(4.101),.019,iron,5);
  }
  emitter(at(3.978),5.163,35,0xffe1b7);
  block(x-.174,y-.174,x+.174,y+.174);
}
export function westCourt(){
  group('惠特尼楼西门台地和礼炮 · Queen’s Park guns and west apron');
  B(1061.84,-58.697,.063,1075.575,-46.373,.175,paver);
  for(let i=0;i<=12;i++){
    const y=-58.697+1.027*i;
    B(1061.917,y-.007,.171,1074.576,y+.007,.181,bed);
    for(let j=0;j<9;j++){
      const x=1062.107+j*1.576+(i%2)*.775;
      B(x-.006,y,.171,x+.006,y+1.025,.181,bed);
    }
  }
  for(const s of [-1,1]){
    cannon(1069.744,-52.535+s*4.562);
    lantern(1066.779,-52.535+s*5.655);
  }
}
