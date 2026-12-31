// 47 load-bearing glulam radials, a separate secondary mullion grid, five
// glazing courses and the lower continuous skirt. The two cantilevers are
// open to the air and do not generate wall or overhead passage collisions.
import {
  M, B, X, Y, Z, v, group, quad, face, panel, beam, swept, rod, tube, mix,
  maple, cedar, pine, walnut, lead, ice, alloy, snow, zinc, black, clear,
  shield, highGlass, blueGlass, lamp, emitter, shell, soot, umber, woodLight,
  div, rect, slab, pi,
} from './craft.js';
import { lobbyX } from './gallery-plan.js';

const fir = new M(0xb87b45, .0218), glulam = new M(0xe1b279,.0218),
  seal = new M(0x354349,.33), fascia = new M(0x70787b,.49),
  weather = new M(0x948779,.0218), warm = new M(0xd8a65d,1.62),
  walk = new M(0xc49e72,.0218);
export const west=525.3, east=656.02;
const bay = i => i < 20 ? div(i,20,west,lobbyX) : div(i-20,26,lobbyX,east);
// X cuts at the centre and the two end returns. y is measured at the
// glazing surface, not at the back of the radial. Curvature and the
// distance separating the glulam and curtain wall vary up the section.
const sections=[
  [-977.17,6.49],[-976.78,9.94],[-977.1,13.07],[-978.09,16.08],
  [-979.79,18.77],[-982.71,20.99],
];
const Xbend=x=>x<lobbyX?(x-lobbyX)/57.22:(x-lobbyX)/73.5;
function skin(x,t,offset=0) {
  const s=Xbend(x),k=Math.min(4,Math.max(0,Math.floor(t))),f=t-k;
  const [y,z]=sections[k], [y2,z2]=sections[k+1];
  const bias=s<0?-1.046*s*s:2.019*s*s;
  const warp=-.000442*(x-591)*(x-591)+bias*(1-.607*t/5)-.186*s*(1-t/5);
  const tilt=(.84*s*s-.07*s)*(.42+.58*t/5);
  return v(x,div(f,1,y,y2)+warp-offset,div(f,1,z,z2)-tilt);
}
const strip=(x,top)=>skin(x,0).add(v(0,top?.78:-.33,top?.86:-2.94));
const panelCount=92;
function curtain() {
  for(let i=0;i<=panelCount;i++){
    const x=div(i,panelCount,west,east),next=div(i+1,panelCount,west,east);
    const pts=Array.from({length:6},(_,j)=>skin(x,j,.126));
    swept(pts,.107,.223,i%7===2?pine:fir);
    // Narrow pressure cap at the outer pane, standing off the wood.
    swept(pts.map(a=>a.add(v(0,.143,-.009))),.049,.035,seal);
    if(i===panelCount)continue;
    for(let k=0;k<5;k++){
      const a=skin(x,k),b=skin(x,k+1),c=skin(next,k+1),d=skin(next,k);
      quad(a,b,c,d,k>3?clear:highGlass);
      const p=b.add(v(0,-.062,-.041)),q=c.add(v(0,-.062,-.041));
      beam(p,q,.107,.125,k===4?ice:fir,Z);
      beam(b.add(v(0,.02,0)),c.add(v(0,.02,0)),.036,.041,seal,Z);
    }
    const a=skin(x,5),b=skin(next,5),c=v(x,-986.1,18.51),d=v(next,-986.1,18.51);
    quad(a,c,d,b,highGlass);
    beam(a,c,.089,.11,alloy,X);
    // A high-level strip of glazing feeds daylight to the gallery behind.
    const end1=skin(x,0,.04),end2=skin(next,0,.04);
    quad(end1,end2,v(next,-986.07,6.217),v(x,-986.07,6.22),walk);
    beam(end1,end2,.239,.197,lead,Z);
  }
}
function radial(i,t) {
  const root=bay(i),s=Xbend(root);
  const x=root+(5.68*t/5-2.67)*s;
  return skin(x,t,.513+.13*Math.sin(pi*t/5)).add(v(0,0,-.337*t/5));
}
function inner() {
  for(let i=0;i<=46;i++){
    const pts=Array.from({length:16},(_,j)=>radial(i,j/3));
    swept(pts,.211,.407,glulam,X);
    for(const offset of [-.09,.09]){
      swept(pts.map(p=>p.add(v(offset,.201,0))),.023,.022,maple,X);
    }
    if(i===46)continue;
    for(const t of [1,2,3,4]){
      const a=radial(i,t),b=radial(i+1,t);
      // Outer zones carry the shorter shaded crossbars.
      if(t===4 && i>7 && i<38)continue;
      beam(a,b,.165,.193,cedar,Z);
      for(const p of [mix(a,b,.061),mix(a,b,.94)]) {
        B(p.x-.055,p.y-.119,p.z-.11,p.x+.055,p.y+.123,p.z+.104,fascia);
        rod(p.add(v(0,.117,0)),p.add(v(0,.162,0)),.037,ice,6);
      }
      if(t!==3||i%5!==0)continue;
      beam(a.add(v(.27,-.09,-.112)),b.add(v(-.27,-.09,-.112)),.046,.155,warm,Z);
    }
    const base=pts[0];
    beam(base,v(base.x,-985.8,6.26),.174,.189,cedar,X);
    const high=pts[15];
    beam(high,v(high.x,-986.09,18.33),.187,.311,cedar,X);
  }
}
// Open wings at Beverley and McCaul. A varying twist peels the inner
// timber truss away from the narrow lower edge and frees both tips.
function tear(sign){
  const left=sign<0,n=left?9:20;
  const at=(t,j,back=0)=>{
    const part=t*(1-t),f=j/5,join=left?west:east;
    const x=join+sign*t*(left?13.67:32.11)+sign*part*f*(left?3.4:4.6);
    const base=skin(join,j);
    const lip=left?-982.36:-985.231;
    const head=left?-986.69:-991.621;
    const y=(1-f)*lip+f*head;
    const z=(left?5.64:4.98)+f*(left?15.6:12.77);
    return v(x,base.y*(1-t)+y*t-back+part*(left?-.58:9.282*(1-f)),
      base.z*(1-t)+z*t+part*(left?3.7:4.65)*f);
  };
  for(let i=0;i<=n;i++){
    const a=i/n,b=(i+1)/n;
    const p=Array.from({length:6},(_,k)=>at(a,k,.098));
    if(i>0) {
      swept(p,.152,.21,weather);
      swept(p.map(q=>q.add(v(0,.143,0))),.059,.052,lead);
    }
    if(i===n)continue;
    for(let k=0;k<5;k++){
      const q=at(a,k),r=at(a,k+1),s=at(b,k+1),t=at(b,k);
      if(left)quad(t,s,r,q,shield);else quad(q,r,s,t,shield);
      beam(r,s,k===4?.201:.057,k===4?.25:.09,k===4?alloy:lead,Z);
      if(k>0 && (k+i)%2===0) {
        beam(at(a,k,.27),at(b,k+1,.27),.16,.21,weather,X);
        beam(at(b,k,.33),at(a,k+1,.33),.161,.19,pine,X);
      }
    }
    if(i%3===1) {
      const top=at(a,4.9,.25);
      const root=left?v(519.1,-987.13,12.3):v(Math.min(677,top.x-3.4),-999.17,12.24);
      beam(top,root,.233,.263,ice,X);
      beam(at(a,2,.221),root,.224,.203,zinc,X);
    }
    beam(at(a,0),at(b,0),.229,.253,alloy,Z);
  }
  // Short glazed ends seal the enclosed room independently of the wing.
  const x=left?west:east;
  for(let i=0;i<5;i++){
    const a=skin(x,i),b=skin(x,i+1),c=v(x,-986.6,b.z),d=v(x,-986.6,a.z);
    quad(a,b,c,d,clear);
    beam(a,d,.154,.208,cedar,X);
  }
}
function skirt(){
  const n=123;
  function at(i,upper) {
    const x=div(i,n,511.73,688.08);
    if(x>=west&&x<=east)return strip(x,upper);
    const join=x<west?west:east,from=strip(join,upper);
    const f=(x-join)/((x<west?511.73:688.08)-join);
    const tipY=x<west?-981.96:-980.314;
    return v(x,from.y*(1-f)+f*tipY+(upper?.42:-.53)*f + .85*Math.sin(pi*f),
      from.z*(1-f)+(upper?5.6:3.58)*f);
  }
  for(let i=0;i<n;i++){
    const a=at(i,false),b=at(i,true),c=at(i+1,true),d=at(i+1,false);
    quad(a,b,c,d,blueGlass);
    const h=mix(a,b,.54),k=mix(d,c,.54);
    beam(a,b,.076,.109,zinc,X);
    beam(h,k,.038,.047,lead,Z);
    beam(a,d,.126,.173,fascia,Z);
    beam(b,c,.131,.172,alloy,Z);
    if(i%2===0) {
      const bracket=h.add(v(0,-1.324,.233));
      beam(h,bracket,.113,.129,alloy,X);
      beam(b.add(v(0,-.052,-.1)),bracket,.093,.09,fascia,X);
    }
    const j=a.add(v(0,-.514,.131)),l=d.add(v(0,-.514,.131));
    quad(a,d,l,j,lead);
    if(i<n-2&&a.x>515.83&&d.x<678.3) {
      const y=-986.489;
      quad(j,l,v(l.x,y,4.52),v(j.x,y,4.52),i%4===1?cedar:maple);
      beam(j,v(j.x,y,4.51),.044,.028,walnut,X);
      if(i%2===1){
        const u=mix(j,v(j.x,y,4.52),.63);
        B(u.x+.348,u.y-.04,u.z-.137,u.x+1.07,u.y+.048,u.z-.048,lamp);
      }
    }
  }
}
function rooms() {
  for(let i=0;i<12;i++){
    const a=div(i,12,west,east), b=div(i+1,12,west,east);
    B(a,-992,6.16,b,-977.72-.00044*(a-591)**2,6.236,walk);
    B(a,-991,6.23,b,-990.74,18.84,i%3===0?pine:shell);
    if(i%2===0) {
      B(a,-986.83,6.222,a+3.14,-986.57,18.424,shell);
      B(a+5.97,-986.83,6.222,b,-986.57,18.424,shell);
      B(a+3.14,-986.83,10.82,a+5.97,-986.57,18.424,shell);
      frameAround(a+3.13,a+6.02,10.82);
    }else{
      B(a,-986.78,6.224,b,-986.56,18.442,shell);
      for(let j=0;j<3;j++){
        const k=a+2.53+j*2.83;
        B(k-.973,-986.54,7.59,k+.973,-986.45,10.56,walnut);
        B(k-.894,-986.447,7.65,k+.894,-986.438,10.49,j===1?weather:pine);
      }
    }
    B(a,-986.88,18.19,b,-984.94,18.37,cedar);
    B(a+.611,-986.42,16.179,b-.615,-986.335,16.423,warm);
    if(i%3===0)emitter(v(a+4.41,-984.09,10.28),8.89,1.21,0xffcb85);
    B(a+2.75,-981.92,6.69,b-2.33,-981.28,6.814,maple);
    for(const x of [a+3.05,b-2.62])B(x-.066,-981.86,6.18,x+.066,-981.33,6.69,black);
  }
}
function frameAround(a,b,h) {
  for(const x of [a,b])B(x-.113,-986.61,6.23,x+.108,-986.31,h+.151,cedar);
  B(a,-986.62,h,b,-986.22,h+.152,fir);
}
export function galleria() {
  group('AGO / Galleria Italia · radial glulam arches and five courses');
  curtain();
  inner();
  rooms();
  group('AGO / Beverley glass wing and McCaul tear');
  tear(-1);
  tear(1);
  group('AGO / suspended glass skirt and timber soffit');
  skirt();
}
