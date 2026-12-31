// 150 St George, looking west across the north house and glass reading room.
// Paving limits follow the existing path and stairs. Bed and picket positions
// are estimates from the Toronto Society of Architects street photographs.
import { M, block } from '../../../../../engine/geometry/context.js';
import { V } from '../../../../../engine/geometry/math.js';
import { B, pole, quad, rod } from '../../../core/geometry.js';
import { Dice } from '../../design.js';

const iron=new M(0x262727,.318), post=new M(0x393835,.379), curb=new M(0xb4a993,.0212);
const v=(x,y,z)=>new V(x,y,z);

function rail() {
  const x=450.738, y=489.982;
  // The northeast garden has a short turned end facing the porch.
  for(const [dx,dy,length,n] of [[0,1,8.135,5],[-1,0,3.327,2]]) {
    const at=(d,z)=>v(x+dx*d,y+dy*d,z);
    for(let i=0;i<=n*12;i++) {
      const p=at(i*length/(n*12),0);
      if(i%12===0) {
        if(i===0&&dx)continue;
        B(p.x-.027,p.y-.027,.078,p.x+.027,p.y+.027,1.017,iron);
        B(p.x-.041,p.y-.041,.962,p.x+.041,p.y+.041,.991,post);
        rod(at(i*length/(n*12),1.012),at(i*length/(n*12),1.073),.048,post,4,.005);
      } else pole(p.x,p.y,.188,.941,.011,iron,5);
    }
    for(const z of [.258,.837])rod(at(0,z),at(length,z),.021,iron,6);
    block(x-.04+dx*length,y-.04,x+.04,y+.04+dy*length);
  }
}

// Fine, upright fans of exposed straw, green blades underneath, and
// seed heads held clear of the tips on the sunny edge.
function grasses(d,x,y,h) {
  const color=d.pick([0x697030,0x8b8239,0x807d31,0x929240,0xab9648]);
  const leaf=new M(color,.183),tips=new M(d.pick([0xb59851,0xccb372,0xac9749]),.183);
  for(let k=0;k<31;k++) {
    const a=2.4*k+d.sample(-.24,.24),u=Math.cos(a),w=Math.sin(a);
    const bend=d.sample(.122,.419),height=h*(1.3-bend)*d.sample(.54,1.04);
    const p=(r,t,s)=>v(x+u*r-w*s,y+w*r+u*s,.199+t*height);
    const l=p(.067,0,-.023),r=p(.067,0,.023);
    const b=p(.107,.68,-.022),c=p(.107,.68,.022),e=p(bend,1,-.005);
    quad(l,r,c,b,leaf);
    quad(b,c,e,e,k%3===0?tips:leaf);
    if(k%7===0) {
      const a=p(.177,1.21,.003),b=p(.21,1.328,-.018),c=p(.226,1.411,.012);
      rod(p(.078,.303,0),a,.004,tips,4);
      quad(a,b,c,p(.213,1.324,.026),tips);
    }
  }
}
function cedar(d,x,y,h) {
  const deep=new M(0x394e22,.183),olive=new M(0x596629,.183),bark=new M(0x5d4432,.0218);
  pole(x,y,.086,h*.942,.047,bark,6);
  for(let j=0;j<14;j++) {
    const z=.264+j*h*.058,rad=(1-j/14)*.334+.078;
    const a=d.sample(0,6);
    const b=(i,t,r)=>v(x+r*Math.cos(a+i*Math.PI/6),y+r*Math.sin(a+i*Math.PI/6),z+t);
    for(let i=0;i<12;i++){
      const r=rad*d.sample(.893,1.115),t=d.sample(.093,.256);
      quad(b(i,0,r),b(i+1,-.016,r),b(i+.46,t,r*.87),b(i+.22,t+.112,r*.31),d.pick([deep,olive]));
    }
  }
}

export function economicsCourt() {
  const d=new Dice(1504839);
  // Jointed paving to the foot of the steps. Leave both the through
  // path and the sight line to the low brass lettering unobstructed.
  const slabs=[0xc1b59e,0xb9b09f,0xbeb3a3,0xbfb5a7].map(c=>new M(c,.0212));
  for(let i=0;i<8;i++)for(let j=0;j<9;j++){
    const x=443.801+i*.959,y=479.194+j*1.167;
    B(x,y,.119,x+.947,y+1.153,.161,d.pick(slabs));
  }
  // Narrow paving route to the four central steps under the bridge.
  for(let i=0;i<14;i++)for(let j=0;j<4;j++){
    const x=438.061+i*.881,y=468.486+j*.925;
    B(x,y,.071,x+.872,y+.918,.155,slabs[(3*i+j)%slabs.length]);
  }
  const soil=new M(0x564131,.128);
  B(439.927,483.778,.052,443.576,490.081,.196,soil);
  for(const x of [439.923,443.511])B(x,483.768,.112,x+.093,490.134,.247,curb);
  for(const y of [483.751,490.067])B(439.917,y,.117,443.609,y+.092,.253,curb);
  for(let i=0;i<7;i++)for(let j=0;j<13;j++){
    const h=(i>4?.481:.823)*d.sample(.789,1.241);
    grasses(d,440.346+.461*i+d.sample(-.071,.072),484.159+.461*j+d.sample(-.063,.063),h);
  }
  for(let i=0;i<4;i++)grasses(d,441.974+i*.436,483.529,.437);
  rail();
  for(let i=0;i<8;i++)cedar(d,450.078+d.sample(-.09,.061),490.649+i*.973,d.sample(1.19,1.633));
}
