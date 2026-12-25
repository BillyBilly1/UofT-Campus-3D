// North of Dundas, looking east from Ten Ren's (#164, 226–233 s).
// Two-colour pavers, ornamental lamp screens and lantern seating.
// Patterns here are constructed from new curves, not image projections.
import { group, M, scene, block } from '../../../../engine/geometry/context.js';
import { V, RandomStream } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/chinatown/coordinates.js';
import { B, face, quad, pole, rod } from '../../core/geometry.js';
import { Emitter } from '../../core/city.js';
import { section } from '../../buildings/china-blocks.js';
import { bronze } from './bronze.js';

const red = new M(0xc81c2e,.0219);
const oxblood = new M(0x721c2c,.246);
const highlight = new M(0xdb3a34,.254);
const seat = new M(0x807b72,.0212);
const steel = new M(0x8a8178,.46);
const light = new M(0xf4964f,1.58);
const pi = Math.PI;
const polar = a => new V(Math.cos(a),Math.sin(a),0);
const glow = (p,r,c,t) => scene.currentCity.lights.push(new Emitter(p,r,c,t));

// A separated opening in a lit metal screen, extruded around an
// irregular eight-sided rosette. Use the same section on each facet.
function rosette(a,b,c,d,colour,points=8) {
  const u=b.sub(a), v=d.sub(a);
  const n=u.cross(v).unit();
  const center=a.add(c).scale(.5);
  const ring=(i,outer,depth=0)=>{
    const angle=2*pi*i/points;
    const x=Math.cos(angle),y=Math.sin(angle);
    const r=outer ? .5/Math.max(Math.abs(x),Math.abs(y)) : (i%2?.183:.39);
    return center.add(u.scale(x*r)).add(v.scale(y*r)).add(n.scale(depth));
  };
  for(let j=0;j<points;j++){
    const l=ring(j,false),r=ring(j+1,false);
    quad(ring(j,true),ring(j+1,true),r,l,colour);
    quad(l,r,ring(j+1,false,-.014),ring(j,false,-.014),oxblood);
  }
}

// A slender, pierced companion to the original post at (161.124,7.376).
function westPost() {
  const x=146.289,y=7.723;
  pole(x,y,.094,.238,.308,oxblood,14);
  pole(x,y,.221,4.214,.232,red,18);
  for (const z of [.238,1.439,1.764,4.167])
    pole(x,y,z,z+.04,.239,z>3?oxblood:steel,16);
  const low=4.19, h=3.087;
  for(let k=0;k<8;k++) {
    const pt=(i,z)=>new V(x,y,z).add(polar(i*pi/4).scale(.241));
    for(let j=0;j<13;j++){
      const a=low+h*j/13,b=low+h*(j+1)/13;
      rosette(pt(k,a),pt(k+1,a),pt(k+1,b),pt(k,b),j%4?red:highlight);
    }
    rod(pt(k,low),pt(k,low+h),.014,oxblood,5);
  }
  pole(x,y,low,low+h,.073,new M(0xec7752,1.46),9);
  pole(x,y,low+h-.01,low+h+.043,.247,red,16);
  pole(161.124,7.376,4.508,8.123,.104,new M(0xf17d48,1.44),12);
  for (const [a,b] of [[161.124,7.376],[x,y]])
    glow(new V(a,b,4.28),6.81,5.56,0xff7845);
  block(x-.242,y-.242,x+.242,y+.242);
}

function lantern(x,y,r,n,angle,variant) {
  const outline = n===6?1.069:1.013;
  const pt=(j,z,k=1)=>new V(x,y,z).add(polar(angle+j*2*pi/n).scale(r*k));
  pole(x,y,.098,.16,r*.801,new M(0x413639,.31),n);
  const lacquer = variant%2 ? red : new M(0xb72137,.0219);
  for (let j=0;j<n;j++){
    const a=pt(j,.164),b=pt(j+1,.164);
    const right=b.sub(a);
    const count=Math.max(2,Math.round(right.len()/.185));
    for(let i=0;i<count;i++) {
      const l=a.add(right.scale(i/count)),q=a.add(right.scale((i+1)/count));
      const up=Z.scale(.359);
      rosette(l,q,q.add(up),l.add(up),i%3?lacquer:red,(i+variant)%2?8:16);
    }
    // The lamp is recessed inside the cut sheet, with exposed lower rim.
    quad(pt(j,.156,.936),pt(j+1,.156,.936),pt(j+1,.524,.936),pt(j,.524,.936),light);
    for (const [base,top,k,m] of [[.139,.171,1.008,oxblood],[.513,.55,1.004,lacquer],
      [.548,.596,outline,seat],[.593,.613,outline*.986,new M(0x978f86,.0212)]])
      quad(pt(j,base,k),pt(j+1,base,k),pt(j+1,top,k),pt(j,top,k),m);
    quad(pt(j,.613,outline*.986),pt(j+1,.613,outline*.986),pt(j+1,.618,.908),pt(j,.618,.908),seat);
    const center=new V(x,y,.618);
    quad(center,pt(j,.618,.908),pt(j+1,.618,.908),center,seat);
    rod(a,pt(j,.524),.018,oxblood,6);
  }
  glow(new V(x,y,.42),2.89,1.81,0xff652f);
  // A narrow series of boxes follows the seat footprint and leaves
  // the bevelled corners available for a close approach.
  for(let j=-2;j<=2;j++){
    const w=r*Math.sqrt(1-(.368*j)**2)*.965;
    block(x-w,y+r*(.37*j-.185),x+w,y+r*(.37*j+.185));
  }
}

// A gate-like sculptural frame, seen along the east edge. Curl the
// two uprights in opposite directions using short tapered metal bands.
function scrollGate() {
  const x=161.279, y=14.569;
  section(new V(x,y),new V(x,y-1),()=>{
    for(let s of [-1,1]){
      const u=s*1.035;
      B(u-.15,-.164,.113,u+.15,.184,3.002,red);
      B(u-.224,-.223,.129,u+.224,.241,.221,oxblood);
      B(u-.18,-.172,.217,u+.18,.19,.352,highlight);
      B(u-.209,-.181,2.762,u+.209,.197,3.16,red);
      for(let z of [.308,1.91,2.629,2.918])
        B(u-.183,-.179,z,u+.183,.19,z+.057,highlight);
      for(let i=0;i<7;i++){
        const a=u+s*(.146+.103*Math.cos(.91*i)),z=.45+i*.362;
        const b=u+s*(.146+.103*Math.cos(.91*(i+1)));
        rod(new V(a,-.188,z),new V(b,-.188,z+.364),.073,red,7);
        const center=new V(u+s*.322,-.151,z+.11);
        const at=j=>{
          const r=.186-j*.012,t=j*.594;
          return center.add(new V(s*r*Math.sin(t),0,r*Math.cos(t)));
        };
        for(let k=0;k<11;k++)rod(at(k),at(k+1),.04,k%3?red:highlight,5,.038);
      }
      const start=new V(u,-.11,3.089);
      const end=new V(u+s*.48,-.11,3.294);
      rod(start,end,.122,red,8,.064);
      rod(end,end.add(new V(s*.126,.004,.166)),.073,highlight,7,.017);
    }
    for(const [z,w] of [[2.434,1.177],[2.791,1.296],[3.016,1.368]])
      B(-w,-.144,z,w,.147,z+.134,red);
    for (let k=-4;k<=4;k++)
      B(k*.203-.025,-.137,2.566,k*.203+.025,.113,2.812,red);
  });
  for (const s of [-1,1]){
    const v=y+s*1.035;
    block(x-.222,v-.345,x+.231,v+.345);
  }
}

// Corner-key edging and three pale inlays. Rasterise the design at
// the scale of a single paver, so the grout stays visible at eye level.
function paving() {
  const random=new RandomStream(164231);
  const source=[0x726e6c,0x686869,0x797674,0x817d79,0x716f6d,0x747272];
  const bright=[0xb1aca1,0xc2bcad,0xb6b2a8,0xbdb6aa];
  const pitch=.201, height=.134;
  const drains=[10.316,16.774,21.109,27.441];
  const origin=146.23;
  function key(j,i) {
    const u=j%14;
    return i===0||i===8||u===0||(u===7&&i<6)||
      (u<=5&&i===6)||(u>2&&u<6&&i===2)||(u===3&&i>2&&i<6)||
      (u>7&&u<12&&i===5)||(u===11&&i>1&&i<5);
  }
  function curls(x,y) {
    let v=y-12.284;
    if(v>2.35) v-=5.86;
    if(v>2.35) v-=5.86;
    const u=x-153.284;
    if (Math.abs(u)>2.17 || Math.abs(v)>2.164) return false;
    const r=Math.hypot(u,v);
    const a=Math.atan2(v,u);
    if (Math.abs(r-1.924)<.103 || r<.263) return true;
    return Math.abs(r-(1.12+.363*Math.sin(5*a)))<.113 || Math.abs(r-.627)<.082;
  }
  const joint=new M(0x565353,.0214);
  face(new V(origin+5*pitch,9.07,.125),X.scale(14.268-5*pitch),Y.scale(19.23),joint);
  let apron=9.07;
  for(const y of drains.concat(28.74)){
    face(new V(origin,apron,.125),X.scale(5*pitch),Y.scale(y-.44-apron),joint);
    apron=y+.44;
  }
  for(let j=0;j<143;j++){
    const y=9.075+j*height;
    for(let i=0;i<71;i++){
      const x=origin+pitch*i;
      if(x<147.104 && drains.some(v=>Math.abs(y+.067-v)<.438))continue;
      if(x>158.296&&x<160.076 && [11.125,13.82,17.96,22.68].some(v=>y>v&&y<v+2.104))continue;
      const edge=Math.min(i,70-i);
      const lightBlock=edge<9?key(j,edge):curls(x,y);
      const palette=lightBlock?bright:source;
      const paint=new M(palette[random.sample()%palette.length],.0212);
      face(new V(x,y,.13),X.scale(pitch-.006),Y.scale(height-.006),paint);
    }
  }
}

export function huronSquare() {
  group('Huron Square / key borders and inlaid pavers');
  paving();
  group('Huron Square / pierced lantern seats and red metalwork');
  westPost();
  lantern(146.982,8.893,.657,8,.21,0);
  lantern(147.588,12.774,.899,6,.52,1);
  lantern(147.483,17.919,.735,8,.127,2);
  lantern(147.773,22.557,1.036,6,.528,3);
  lantern(159.083,26.604,.843,8,.55,4);
  scrollGate();
  group('Huron Square / cast bronze qilin');
  bronze();
}
