// Evergreen leaves form a folded blade on both sides of a midrib.
// Stagger the wood and the leaf pairs. The base of the end plants
// closes the caps of the larger clipped hedges beside 50 Stephanie.
import {M,X,Y,Z,v,pi,tau,quad,tri,rod,mix} from './craft.js';
const pine=new M(0x365535,.233),sprout=new M(0x557038,.229),
  holly=new M(0x2e4b30,.251),fern=new M(0x47713c,.262),
  stem=new M(0x433c2c,.0218),dark=new M(0x273b28,.236),
  dry=new M(0x6b7540,.232),needle=new M(0x577442,.23);
const leaves=[pine,fern,holly,sprout,dark,needle,sprout,pine,dry];
export function leaflet(a,b,s,h,front,back){
  const p=mix(a,b,.48),r=p.add(h);
  const u=p.add(s),l=p.sub(s);
  tri(a,u,r,front);tri(u,b,r,back);tri(r,b,l,front);tri(a,r,l,back);
  tri(a,l,b,back);tri(a,b,u,front);
}
export function ends(p,theta,w,h,seed){
  const d=v(Math.cos(theta),Math.sin(theta)),l=Z.cross(d);
  for(let i=0;i<11;i++){
    for(let j=0;j<7;j++){
      const t=i*7+j+seed,a=theta+(i/10-.5)*1.513+.453*Math.sin(t*1.733);
      const e=v(Math.cos(a),Math.sin(a)),s=Z.cross(e);
      const q=p.add(l.scale((i/10-.5)*w*.939)).add(Z.scale((j+.9)/7.91*h));
      const c=q.add(d.scale(.04+.072*Math.cos(i+j))).add(l.scale(.048*Math.cos(1.679*j)));
      for(let k of [-1,1]){
        const b=c.add(e.scale(.074+.086*Math.sin(2.682*t+k))).add(s.scale(.086*k));
        const tip=b.add(Z.scale(.099+.083*Math.sin(k*t)));
        leaflet(c,tip,s.scale(.063),e.scale(.028),leaves[t%9],leaves[(t+2)%9]);
      }
    }
  }
}
export function clipping(w,baseY,z,h,seed){
  const n=Math.ceil(w/.242);
  for(let j=0;j<n;j++){
    const a=j+seed,root=v(w*(j+.5)/n,baseY,z-.083);
    const high=h+.058*Math.sin(a*2.738);
    const end=root.add(v(.053*Math.cos(a*4.2),.038*Math.sin(a*1.673),high));
    rod(root,end,.021,stem,4,.011);
    const outer=[];
    for(let k=0;k<6;k++){
      const r=tau*k/6+.393*j;
      const d=v(Math.cos(r),Math.sin(r)),s=Z.cross(d);
      const c=mix(root,end,.63+.18*Math.sin(k+a));
      const p=c.add(d.scale(.147)).add(Z.scale(.049+.069*Math.cos(1.926*a+k)));
      outer.push(p);
      for(let t of [-1,1]){
        const u=c.add(d.scale(.086)).add(s.scale(t*.038));
        const b=p.add(d.scale(.079)).add(s.scale(.075*t)).add(Z.scale(.067+.099*Math.cos(k+2*a+t)));
        leaflet(u,b,s.scale(.081),Z.scale(.021),leaves[(a+k+3*t+9)%9],leaves[(k*3+a)%9]);
      }
      if(k%2)leaflet(c,end.add(d.scale(.111)).add(Z.scale(.043)),s.scale(.086),d.scale(.044),sprout,fern);
    }
    for(let i=0;i<6;i++){
      const k=(i+1)%6;
      tri(outer[i],outer[k],end,i%2?pine:holly);
      tri(root,outer[k],outer[i],dark);
    }
  }
}
