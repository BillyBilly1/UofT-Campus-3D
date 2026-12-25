// Hart House Green, OSM 1370724361. #200 648–723 s, filmed westwards
// along the two rills, then through the north opening. See field-study.md.
// The pitched bronze panels, perforated column lights and low wooden seats
// follow that sequence. Exact panel seams and small incisions are inferred.
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, face, quad, rod, pole } from '../../core/geometry.js';
import { Dice, emitter, place } from '../../buildings/design.js';

const hub=new V(764.21,25.05);
const east=new V(26.58,-7.87).unit(), north=Z.cross(east);
const locate=p=>hub.add(east.scale(p.x)).add(north.scale(p.y));
const dark=new M(0x342b28,.459),bronze=new M(0x936c4e,.615);
const brass=new M(0xb18a62,.612),edge=new M(0x715239,.571);
const pale=new M(0xb9ad9b,.0212),gravel=new M(0x766654,.0214);
const concrete=new M(0xaca38e,.0214);
const lit=new M(0xffdfb1,1.899),wash=new M(0xf3d3a9,1.531);
const tau=2*Math.PI;
const ray=i=>new V(5.091*Math.cos(tau*(i-.5)/13),6.248*Math.sin(tau*(i-.5)/13));
const point=(i,r,z)=>ray(i).scale(r).add(Z.scale(z));

// The collision boxes in the engine are world-aligned. Follow the actual
// footprints in short pieces to leave the angled passages fully open.
function footprint(a,b,w) {
  const n=Math.ceil(b.sub(a).len()/.289);
  for(let i=0;i<n;i++) {
    const p=locate(a.add(b.sub(a).scale((i+.5)/n)));
    const dx=.5*Math.abs((b.x-a.x)*east.x+(b.y-a.y)*north.x)/n;
    const dy=.5*Math.abs((b.x-a.x)*east.y+(b.y-a.y)*north.y)/n;
    block(p.x-w-dx,p.y-w-dy,p.x+w+dx,p.y+w+dy);
  }
}

function soffit(i,rng) {
  const p=(u,z)=>point(i,u,z),q=(u,z)=>point(i+1,u,z);
  // The outside eave slopes inward into a broad folded ring. Keep the
  // central opening clear all the way up through its raised weather lip.
  const profile=[[1,3.828],[.727,3.984],[.552,3.857],[.429,3.951],
    [.367,4.269],[.218,4.471],[.218,4.743],[.419,4.682],
    [.492,4.199],[.748,4.228],[1,4.08],[1,3.828]];
  for(let j=0;j<profile.length-1;j++) {
    const [a,za]=profile[j],[b,zb]=profile[j+1];
    const tone=j<5?([0xac8668,0xa98061,0x8e674c,0x876046,0xa57a58][j]):
      (j===5?0x694b37:j===10?0x544135:0x4d4237);
    const col=new M(rng.tint(tone,.086),j<5?.577:.542);
    // Inward run on the underside faces downwards.
    quad(p(a,za),p(b,zb),q(b,zb),q(a,za),col);
    if(j<5)rod(p(a,za),p(b,zb),j===0?.014:.009,edge,5);
  }
  rod(p(.218,4.75),q(.218,4.75),.023,brass,6);
  rod(p(1,4.103),q(1,4.103),.025,edge,7);
  rod(p(.753,4.241),p(.998,4.095),.011,bronze,5);
  for(let j=0;j<13;j++) {
    const t=rng.sample(.048,.942),scale=rng.sample(.745,.957);
    const a=p(scale,3.819+(1-scale)*.571),b=q(scale,a.z);
    const pos=a.add(b.sub(a).scale(t)),u=b.sub(a).unit(),v=ray(i+.5).unit();
    const width=rng.sample(.01,.032);
    // Tiny engraved stars suggest the presence of the soffit etching.
    // They are original, with no attempt to transcribe cultural imagery.
    for(const dir of [u,v]) {
      const h=Z.cross(dir).scale(.0054),d=dir.scale(width);
      quad(pos.sub(d),pos.add(h),pos.add(d),pos.sub(h),edge);
    }
  }
  if(i===0||i===3){
    // Folded bronze rain spout over the slab joints.
    const a=p(1,4.071),b=q(1,4.071),m=a.add(b).scale(.5);
    const u=b.sub(a).unit().scale(.195),v=ray(i+.5).unit();
    const tip=m.add(v.scale(.385)).sub(Z.scale(.417));
    const lower=m.sub(Z.scale(.241));
    quad(m.sub(u),tip,m.add(u),m.add(u),edge);
    quad(m.sub(u),lower,tip,tip,dark);
    quad(tip,lower,m.add(u),m.add(u),dark);
    rod(m.sub(u),tip,.014,bronze,5);
    rod(m.add(u),tip,.014,bronze,5);
  }
}

function upright(i) {
  const center=point(i,.814,0),toward=ray(i).unit();
  const tangent=Z.cross(toward);
  place(center,tangent,()=>{
    B(-.109,.113,.154,.109,-.126,3.989,edge);
    B(-.112,.123,.182,.112,.108,3.907,bronze);
    B(-.109,-.129,.185,.109,-.125,3.875,bronze);
    for(const s of [-1,1]) {
      B(s*.101-.012,-.143,.178,s*.101+.012,.119,3.921,brass);
      B(s*.089-.005,-.146,.177,s*.089+.005,-.134,3.879,dark);
    }
    B(-.128,-.147,.169,.128,.144,.218,dark);
    for(const z of [.568,2.993,3.168]) {
      const pt=y=>new V(0,y,z);
      rod(pt(.119),pt(.136),.049,dark,9);
      rod(pt(.133),pt(.147),.039,brass,10,.033);
      rod(pt(.147),pt(.153),.027,lit,10);
      B(-.042,.126,z+.025,.042,.168,z+.044,bronze);
    }
    B(-.057,.109,3.657,.057,.168,3.704,dark);
    B(-.049,.132,3.691,.049,.169,3.722,wash);
  });
  // Nearby columns share the light budget. Bronze etchings remain
  // visible on the intervening members through the material response.
  if(i%2===0) {
    emitter(center.sub(toward.scale(.213)).add(Z.scale(2.952)),7.77,24.04,0xffedce,5);
    emitter(center.sub(toward.scale(.229)).add(Z.scale(3.731)),3.73,7.23,0xffdbac,0);
  }
  const p=locate(center);
  block(p.x-.114,p.y-.116,p.x+.114,p.y+.116);
}

function timber(i,rng) {
  const a=point(i,.771,0),b=point(i+1,.771,0),u=b.sub(a).unit();
  const root=a.add(b).scale(.5),len=b.sub(a).len()-.486;
  const half=len*.5;
  place(root,u,()=>{
    B(-half+.114,-.237,.172,half-.114,.221,.299,gravel);
    B(-half+.083,-.259,.257,half-.083,.243,.557,pale);
    B(-half+.031,-.298,.528,half-.031,.289,.578,dark);
    // #200 710s. Visible warm strip wraps the returns under the oak.
    const led=new M(0xffd6a3,2.081);
    for(const d of [-1,1]){
      B(-half+.049,.271*d,.462,half-.049,.285*d,.532,led);
      B((half-.089)*d,-.271,.462,(half-.049)*d,.271,.532,led);
    }
    const pieces=Math.ceil(len/.167),step=len/pieces;
    for(let j=0;j<pieces;j++){
      const x=j*step-half;
      const top=.666+rng.sample(-.004,.003);
      const wood=new M(rng.tint(0x946c4b,.164),.0218);
      B(x,-.319,.569,x+step-.006,.317,top,wood);
      for(const t of [-.232,.226])
        pole(x+step*.5,t,top-.003,top+.002,.009,dark,6);
    }
    for (const d of [-1,1]) for (const x of [-.468,.468])
      emitter(new V(x*half,d*.388,.449),1.491,4.418,0xffba81,0);
  });
  footprint(root.sub(u.scale(half-.216)),root.add(u.scale(half-.216)),.24);
}

function pavement(r) {
  for(let i=0;i<13;i++){
    // Control joints follow the thirteen facets of the roof.
    const a=point(i,1.228,.17),b=point(i+1,1.228,.17);
    quad(new V(0,0,.17),a,b,b,gravel);
    for(const [f,g] of [[0,.641],[.643,.983],[.985,1.226]]) {
      const mid=point(i+.5,.7,0),u=Z.cross(mid).unit().scale(.004);
      const aa=point(i,f,.175).add(u),bb=point(i+1,f,.175).sub(u);
      const cc=point(i+1,g,.175).sub(u),dd=point(i,g,.175).add(u);
      const m=new M(r.tint(0xb7ae9f,.033),.0214);
      if(f===0)quad(new V(0,0,.175),dd,cc,cc,m);
      else quad(aa,dd,cc,bb,m);
    }
  }
  // Dark coarse aggregate and a closed, cold hearth cover, almost
  // flush with the floor. No active flame or ceremonial depiction.
  const x=-.791,y=-.734;
  pole(x,y,.172,.179,.716,gravel,7);
  for(let i=0;i<95;i++){
    const a=r.sample(0,tau),t=r.sample(.374,.625);
    const c=new V(x+t*Math.cos(a),y+t*Math.sin(a),.181);
    const d=r.sample(.012,.033),m=new M(r.pick([0x765943,0x9d795b,0x6c574d,0x5c4740]),.0212);
    quad(c.sub(X.scale(d)),c.sub(Y.scale(d*.83)),c.add(X.scale(d)),c.add(Y.scale(d*.95)),m);
  }
  pole(x,y,.177,.202,.409,dark,12);
  pole(x,y,.201,.221,.38,edge,12);
  pole(x,y,.219,.222,.334,new M(0x614837,.433),12);
  for(const t of [-.163,.169]){
    for(const s of [-.071,.071])pole(x+s,y+t,.221,.251,.011,dark,5);
    rod(new V(x-.083,y+t,.254),new V(x+.083,y+t,.254),.011,dark,6);
  }
}

function shrub(x,y,rng) {
  const size=rng.sample(.411,.526);
  const position=(u,v)=>new V(x+size*Math.sin(u)*Math.cos(v),y+size*Math.sin(u)*Math.sin(v),
    .193+size*Math.cos(u)*1.076);
  for(let i=0;i<9;i++){
    const v=i*tau/9,w=(i+1)*tau/9;
    for(let j=0;j<3;j++){
      const a=j*.579,b=(j+1)*.579;
      const c=new M(rng.pick([0x465527,0x405627,0x475a2b,0x4b602e]),-.76);
      quad(position(a,v),position(b,v),position(b,w),position(a,w),c);
    }
  }
  for(let i=0;i<38;i++){
    const a=rng.sample(.185,1.654),b=rng.sample(0,tau);
    const p=position(a,b),d=new V(Math.cos(b),Math.sin(b));
    const t=p.add(d.scale(.024)).add(Z.scale(.042));
    const u=Z.cross(d).scale(.021);
    quad(p.sub(d.scale(.023)),p.sub(u),t,p.add(u),
      new M(rng.pick([0x5a6d34,0x3b5627,0x4a6734,0x4b612d]),-.76));
  }
}

function rills(rng) {
  const trench=new M(0x43372e,.341);
  const x=6.193,length=18.4;
  B(x,-1.069,.064,x+length,1.069,.17,gravel);
  for(let j=0;j<12;j++){
    const d=length/12;
    face(new V(x+j*d,-1.05,.174),X.scale(d-.01),Y.scale(2.1),new M(rng.tint(0xb4aa9b,.059),.0214));
  }
  for(const sign of [-1,1]){
    const pt=(x,y,z)=>new V(x,y*sign,z);
    for(let j=0;j<10;j++){
      const a=x+j*1.84,b=a+1.834;
      B(a,1.049*sign,.064,b,1.333*sign,.172,trench);
      B(a,1.036*sign,.151,b,1.064*sign,.193,brass);
      for(let i=0;i<31;i++){
        const h=a+.059*i;
        face(new V(h,sign>0?1.078:-1.307,.176),X.scale(.013),Y.scale(.229),edge);
      }
      const z0=.544-j*.021,z1=z0-.021;
      const wall=(u,v,z,w)=>{
        if(sign>0)quad(u,v,z,w,concrete);
        else quad(w,z,v,u,concrete);
      };
      const lo=pt(a,1.316,.079),hi=pt(b,1.316,.079);
      const l=pt(a,1.316,z0),h=pt(b,1.316,z1);
      const f=pt(a,1.889,z0+.188),g=pt(b,1.889,z1+.188);
      const aa=pt(a,1.889,.079),bb=pt(b,1.889,.079);
      wall(lo,hi,h,l);wall(l,h,g,f);wall(f,g,bb,aa);
      wall(aa,lo,l,f);wall(hi,bb,g,h);
    }
    // The raised end is a continuous seat edge. The far end tapers to
    // a low curb. No impenetrable collider beyond the visible masonry.
    footprint(pt(x+.201,1.616,0),pt(x+length-.208,1.616,0),.222);
    for(let i=0;i<12;i++) shrub(x+.279+.699*i,sign*2.253,rng);
  }
}

// The existing grade stays level beyond the north opening. Carry the
// handrails and stone planters along its sides. The three joints in
// the slab mark riser positions in the film without a false ledge.
function northReturn() {
  const stainless=new M(0xa8a8a0,.541);
  B(-1.995,7.71,.091,1.995,12.436,.17,concrete);
  for(let j=0;j<3;j++){
    const y=9.061+j*.324;
    B(-1.974,y,.169,1.974,y+.314,.176,pale);
    face(new V(-1.935,y+.017,.179),X.scale(3.87),Y.scale(.036),gravel);
  }
  for(const s of [-1,1]){
    const x=s*1.717;
    const at=(y,h)=>new V(x,y,h);
    for(const y of [8.534,10.435]){
      pole(x,y,.151,1.127,.026,stainless,7);
      pole(x,y,.167,.201,.079,edge,9);
    }
    for(const y of [8.32,10.624])rod(at(y,1.12),at(y,.899),.027,stainless,8);
    rod(at(8.322,1.121),at(10.625,1.121),.026,stainless,8);
    rod(at(8.327,.901),at(10.621,.901),.024,stainless,7);
    footprint(at(8.36,0),at(10.591,0),.028);
    const a=s*2.097,b=s*2.823;
    B(a,8.273,.071,b,10.748,.516,concrete);
    B(a-s*.059,8.236,.512,b+s*.057,10.802,.57,pale);
    B(a+s*.046,8.321,.557,b-s*.038,10.721,.579,gravel);
    for(let j=0;j<9;j++){
      const p=new V(s*(2.31+(j%2)*.263),8.49+j*.254,.565);
      for(let k=0;k<12;k++){
        const t=j*1.382+k*2.4,radial=new V(Math.cos(t),Math.sin(t));
        const v=Z.cross(radial).scale(.016);
        const mid=p.add(Z.scale(.182)).add(radial.scale(.046));
        const tip=p.add(Z.scale(.194+.032*(k%5))).add(radial.scale(.094+.036*(k%3)));
        quad(p,mid.sub(v),tip,mid.add(v),new M(k%3?0x55632f:0x938147,-.76));
      }
    }
    footprint(new V(s*2.45,8.588),new V(s*2.45,10.429),.342);
  }
}

export function ziibiing() {
  const rng=new Dice(725365);
  place(hub,east,()=>{
    group('Ziibiing / thirteen bronze columns, folded soffit and oculus');
    for(let i=0;i<13;i++){
      soffit(i,rng);
      upright(i);
    }
    group('Ziibiing / oak seats, jointed terrace and closed hearth');
    pavement(rng);
    for(const i of [1,4,6,8,11])timber(i,rng);
    group('Hart House Green / stone rills and clipped shrubs');
    rills(rng);
    northReturn();
  });
}
