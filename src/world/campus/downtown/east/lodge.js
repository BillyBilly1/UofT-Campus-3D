// Teaching Lodge. The city describes cedar over laminated ash. The design
// team's construction account and seven roof openings visible from above
// identify a separate Muntz metal weather skin and operable vents.
import { lodge } from './osm-civic.js';
import { plaza } from './civic-plan.js';
import {
  v, M, quad, tri, tube, rod, span, group, disk, slab, plate, sides, between, pole,
  B, TAU, aluminium, nickel, bronze, brass, steel, bitumen, warm, concrete, sand,
  guard, teak, white, led, gasket,
} from './construction.js';
const metal=[0x73472e,0x724529,0x794c31,0x7b5135,0x71482d,0x815337,0x774c31,0x724528].map(c=>new M(c,.548));
const cedar=[0xb88756,0xbc9466,0xbf976c,0xc29a69,0xb08a5b].map(c=>new M(c,.0218));
const ash=new M(0xc09a71,.0218), drape=new M(0x4d3e30,.0218), seam=new M(0x502b20,.42),
  lipped=new M(0x87552d,.438), smoked=new M(0x729292,-7.47), gleam=new M(0xc6d9dc,-7.47);
const ground=plaza+.151;
const power=t=>Math.sign(t)*Math.pow(Math.abs(t),.748);
function form(n) {
  const cross=x=>{
    const u=(x-n/2)/(n/2);
    const w=4.736-1.701*u*u-.031*u;
    const rise=4.291-.896*u*u;
    return [w,rise];
  };
  const point=(x,t,d=0)=>{
    const [w,r]=cross(x);
    return v(x,(w+d)*power(Math.sin(t)),ground+.092+(r+d)*power(Math.cos(t)));
  };
  const arch=(x,a,b,y,d,m)=>{
    const p=point(x,a,d),q=point(y,a,d),u=point(y,b,d),r=point(x,b,d);
    if(d<-.11)quad(p,r,u,q,m);else quad(p,q,u,r,m);
  };
  function tunnel(){
    const count=22;
    // The crown strip has seven holes instead of glass disks covering
    // an opaque roof. The reflection moves independently of the curb.
    const cut=.441;
    const theta=(x,h)=>Math.asin(Math.pow(cut/(cross(x)[0]+h),1/.748));
    for(let i=0;i<count;i++){
      const x=i*n/count,y=(i+1)*n/count;
      for(const side of [-1,1])for(let k=0;k<10;k++){
        const a=(u,j,d=0)=>side*(theta(u,d)+(Math.PI/2-theta(u,d))*j/10);
        function section(d,m,inside=false) {
          const p=point(x,a(x,k,d),d),q=point(y,a(y,k,d),d),
            r=point(y,a(y,k+1,d),d),t=point(x,a(x,k+1,d),d);
          if((side<0)!==inside)quad(t,r,q,p,m);else quad(p,q,r,t,m);
        }
        const id=(k*41+Math.floor((i+k%2)/3)*7+(side>0?1:0))%metal.length;
        section(.001,metal[id]);section(-.154,cedar[id%cedar.length],true);
        if(i%3===k%2){
          const l=point(x,a(x,k),.006),r=point(x,a(x,k+1),.006);
          tube(l,r,.0052,seam,4);
        }
        tube(point(x,a(x,k),.005),point(y,a(y,k),.005),.005,seam,4);
      }
    }
    for(const s of [-1,1]) {
      for(let i=0;i<count;i++){
        const x=i*n/count,y=(i+1)*n/count;
        const a=point(x,s*Math.PI/2),b=point(y,s*Math.PI/2);
        const c=v(y,b.y,plaza+.029),d=v(x,a.y,plaza+.029);
        if(s<0)quad(d,c,b,a,drape);else quad(c,d,a,b,drape);
      }
    }
    for(let i=1;i<11;i++) {
      const x=i*n/11;
      for(let j=0;j<22;j++){
        const a=TAU*(j/44-.25),b=TAU*((j+1)/44-.25);
        arch(x-.071,a,b,x+.071,-.273,ash);
        for(const q of [x-.071,x+.071])quad(point(q,a,-.153),point(q,a,-.273),point(q,b,-.273),point(q,b,-.153),cedar[4]);
      }
    }
    const skylights=Array.from({length:7},(_,i)=>n*.5+(i-3)*1.225);
    function cap(x,u) {
      const frame=d=>[point(x,-theta(x,d),d),point(u,-theta(u,d),d),point(u,theta(u,d),d),point(x,theta(x,d),d)];
      quad(...frame(0),metal[5]);
      quad(...frame(-.155).reverse(),cedar[2]);
    }
    let prev=0;
    for(const [i,x] of skylights.entries()){
      cap(prev,x-cut);
      const h=point(x,0).z;
      const curve=(x,y,d)=>v(x,y,ground+.092+cross(x)[1]+d-.034*(y/cut)**2);
      const P=(a,r,d)=>curve(x+r*Math.cos(a),r*Math.sin(a),d);
      const edge=(a,d)=>P(a,cut/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),d);
      const kernel=(a,r)=>v(x+r*Math.cos(a),r*Math.sin(a),h+.184+Math.cos(a)*.074);
      for(let j=0;j<24;j++){
        const a=j*TAU/24,b=(j+1)*TAU/24;
        quad(P(a,.331,.001),edge(a,.001),edge(b,.001),P(b,.331,.001),metal[4]);
        quad(P(a,.328,-.16),P(b,.328,-.16),edge(b,-.16),edge(a,-.16),cedar[0]);
        quad(P(a,.331,-.16),P(b,.331,-.16),kernel(b,.334),kernel(a,.334),bronze);
        quad(kernel(a,.334),kernel(b,.334),kernel(b,.295),kernel(a,.295),aluminium);
        quad(P(a,.292,-.156),kernel(a,.295),kernel(b,.295),P(b,.292,-.156),ash);
        tri(v(x,0,h+.226),kernel(a,.295),kernel(b,.295),i%2?gleam:smoked);
        tube(kernel(a,.329),kernel(b,.329),.018,nickel,5);
      }
      prev=x+cut;
    }
    cap(prev,n);
  }
  function vestibule(side) {
    const x=side===1?n:0,dx=-side;
    const y=p=>v(x+dx*p[0],p[1],p[2]);
    const section=(j,d=0)=>{
      const a=Math.PI*(j/32-.5);
      return point(x,a,d);
    };
    const gate=(j,u,rise,w)=>v(x+dx*u,w*Math.sin(Math.PI*(j/32-.5)),ground+.096+rise*Math.cos(Math.PI*(j/32-.5)));
    function facet(a,b,c,d,m) {if(side===1)quad(a,b,c,d,m);else quad(d,c,b,a,m)}
    for(let i=0;i<32;i++){
      const j=i+1;
      const a=section(i),b=section(j),c=gate(j,.421,2.79,2.12),d=gate(i,.421,2.79,2.12);
      facet(d,c,b,a,metal[(i>>2)%metal.length]);
      const u=gate(i,.917,2.67,1.98),t=gate(j,.917,2.67,1.98);
      facet(u,t,c,d,lipped);
      tube(a,b,.045,metal[5],6);tube(c,d,.029,seam,5);
      const floor=p=>v(p.x,p.y,ground);
      facet(floor(u),floor(t),t,u,cedar[(i>>1)%cedar.length]);
      if(i%4===0)tube(d,a,.009,seam,5);
    }
    // Paired wooden doors in opposite ends. Leave a framed panel above
    // and a deep reveal. The chamber is occupied only by built-in benches.
    const door=x+dx*.854;
    B(door-.034,-1.214,ground,door+.034,1.214,ground+2.267,drape);
    for(const s of [-1,1]){
      const X=door-dx*.079, h=ground+2.184;
      for(let i=0;i<9;i++) {
        const t=s*(.015+i*.123);
        B(X-.019,t,ground+.061,X+.019,t+s*.116,h,cedar[(i+(s>0?2:0))%5]);
      }
      B(X-.029,s*.014,ground+.009,X+.029,s*1.12,ground+.091,bronze);
      const u=X-dx*.068;
      for(const z of [ground+.824,ground+1.32])tube(v(u,s*.132,z),v(X,s*.132,z),.021,bronze,7);
      tube(v(u,s*.132,ground+.787),v(u,s*.132,ground+1.357),.027,brass,7);
      for(const z of [ground+.244,ground+1.086,ground+1.861])B(X-.034,s*.909,z,X+.034,s*1.178,z+.061,bronze);
    }
    B(door-.051,-1.23,ground+2.209,door+.051,1.23,ground+2.283,bronze);
    B(x+dx*.943,-1.131,ground+.003,x-dx*.422,1.131,ground+.022,concrete);
    for(const s of [-1,1]) {
      const p=v(x+dx*.296,s*1.197,ground+1.33);
      B(p.x-.027,p.y-.073,p.z-.102,p.x+.027,p.y+.073,p.z+.102,steel);
    }
  }
  function seats(){
    for(const side of [-1,1]){
      for(let i=1;i<15;i++){
        const a=i*n/16,b=(i+1)*n/16;
        const p=(u,t,h)=>v(u,side*(cross(u)[0]-t),ground+h);
        for(const [d,z] of [[.954,.697],[1.611,.378]]){
          quad(p(a,d,z),p(b,d,z),p(b,d+.467,z),p(a,d+.467,z),ash);
          quad(p(a,d+.467,z),p(b,d+.467,z),p(b,d+.467,0),p(a,d+.467,0),cedar[4]);
        }
        tube(p(a,.663,1.453),p(b,.663,1.453),.019,warm,5);
      }
    }
  }
  tunnel();vestibule(-1);vestibule(1);seats();
}
export function teachingLodge() {
  group('Spirit Garden • Teaching Lodge / ash frame, brass panels and seven skylights');
  const base=lodge[1373213222];
  slab(base,plaza,ground,concrete,bitumen,null);
  span([1154.804,-1345.745],[1167.633,-1349.116],form);
}
