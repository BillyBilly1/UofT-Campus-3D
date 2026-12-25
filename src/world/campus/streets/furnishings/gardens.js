// Spring planting at the western edge of Back Campus, in #170 at
// 445–519 s, and the smaller shade beds along Myhal (#200, 1065–1086 s).
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { Dice, place } from '../../buildings/design.js';
import { B, face, pole, quad, rod } from '../../core/geometry.js';

const green = [0x566327, 0x697735, 0x4d692a, 0x658334, 0x5b7233, 0x798842];
const forest = [0x344827, 0x30482d, 0x505c2b, 0x555e29, 0x4e693a];
const steel = new M(0x777b76,.37);
const soil = new M(0x463a2b, -.693);
const radial = angle => new V(Math.cos(angle),Math.sin(angle),0);

// Folded leaves with a bright edge, lifted midrib and drooping tips.
// The low leaves curl outwards and the centre leaves stand upright.
export function leaves(p, size, random, dark=false) {
  const phase=random.sample(0,Math.PI*2);
  const count=dark?9:12;
  for(let i=0;i<count;i++) {
    const t=i/count, dir=radial(phase+2.4*i);
    const length=size*(1-.59*t)*random.sample(.77,1.14);
    const h=size*(.37+.64*t)*random.sample(.75,1.12);
    const width=Z.cross(dir).scale(size*random.sample(.122,.216));
    const mid=p.add(dir.scale(length*.57)).add(Z.scale(h));
    const tip=p.add(dir.scale(length)).add(Z.scale(h*(.61+.47*t)));
    const side=mid.sub(Z.scale(.076*size)).sub(dir.scale(length*.061));
    const col=random.pick(dark?forest:green);
    quad(p,side.sub(width),tip,mid,new M(col,-.76));
    quad(p,mid,tip,side.add(width),new M(random.tint(col,.107),-.76));
    if(i%4===0) {
      const rib=mid.add(Z.scale(.006));
      quad(p,rib.sub(width.scale(.041)),tip,rib.add(width.scale(.041)),new M(0x879456,-.76));
    }
  }
}

export function flowers(p,size,r,colour=0xe5e1cd) {
  // Little clusters of five petals, in different planes on each stem.
  const axis=radial(r.sample(0,6.283));
  const tip=p.add(axis.scale(size*.338)).add(Z.scale(size));
  const spread=Z.cross(axis);
  const up=axis.scale(.71).add(Z.scale(.704));
  rod(p,tip,.007,new M(0x576523,-.76),4,.004);
  for(let k=0;k<3;k++) {
    const angle=2.0944*k;
    const f=spread.scale(Math.cos(angle)).add(up.scale(Math.sin(angle)));
    const c=tip.add(f.scale(.04));
    const base=tip.sub(Z.scale(.067));
    quad(base,c.add(f.scale(.008)),c,base,new M(0x708139,-.76));
    const white=new M(r.tint(colour,.061),-.76);
    const d=r.sample(.028,.042);
    for(let n=0;n<5;n++){
      const a=r.sample(.028,.147)+n*1.2566;
      const end=spread.scale(d*Math.cos(a)).add(up.scale(d*Math.sin(a))).add(Z.scale(.008));
      const tip=c.add(end);
      const w=spread.scale(-d*.394*Math.sin(a)).add(up.scale(d*.394*Math.cos(a)));
      quad(c,tip.sub(w).sub(end.scale(.3)),tip,tip.add(w).sub(end.scale(.25)),white);
    }
    quad(c.sub(spread.scale(.008)),c.add(Z.scale(.013)),c.add(spread.scale(.008)),c.sub(Z.scale(.008)),
      new M(0xdec65e,-.76));
  }
}

function mulch(p,r) {
  const dir=radial(r.sample(0,Math.PI*2)), w=r.sample(.006,.021);
  const tip=p.add(dir.scale(r.sample(.034,.102))).add(Z.scale(.005));
  const side=Z.cross(dir).scale(w);
  quad(p.sub(side),tip.sub(side.scale(.53)),tip.add(side),p.add(side.scale(.6)),
    new M(r.pick([0x523a30,0x47352a,0x6e4f37,0x87735b,0x493820]),.0218));
}

export function bed(x0,x1,y0,y1,z,seed) {
  const r=new Dice(seed), area=(x1-x0)*(y1-y0);
  const at=dz=>new V(r.sample(x0+.21,x1-.21),r.sample(y0+.16,y1-.16),z+dz);
  B(x0,y0,z-.066,x1,y1,z,soil);
  for(let i=0;i<area*4.8;i++)leaves(at(-.012),r.sample(.147,.315),r,true);
  for(let i=0;i<area*7.7;i++)mulch(at(.003),r);
}

// A dark grey two-bay receptacle at the end of the garden bench.
// The lid slopes away from the vents. Openings face the footpath.
function collectionPoint(x,y,z) {
  place(new V(x,y,z),Y,()=>{
    const metal=new M(0x4c4f4c,.0219),dark=new M(0x282b2a,.26);
    const sheet=new M(0x686b63,.0219);
    B(-.532,-.273,-.048,.532,.273,.061,new M(0x797369,.0214));
    B(-.486,-.23,.05,.486,.227,.177,dark);
    B(-.522,-.228,.128,.522,.236,1.047,metal);
    for(const u of [-.258,.258]){
      B(u-.25,-.249,.134,u+.25,-.226,.764,sheet);
      for(let i=-5;i<=5;i++)
        B(u+i*.041-.006,-.257,.182,u+i*.041+.004,-.247,.612,metal);
      B(u-.22,-.258,.789,u+.22,-.22,1.015,steel);
      B(u-.187,-.263,.833,u+.187,-.257,.982,dark);
      B(u-.182,-.294,.814,u+.182,-.24,.836,metal);
      B(u-.177,-.267,.663,u+.177,-.247,.74,new M(u<0?0x326199:0x31353a,.0219));
      for(let i=0;i<3;i++)face(new V(u-.128,-.271,.677+i*.017),X.scale(.213+.037*(i%2)),Z.scale(.009),0xbabbb2);
    }
    B(-.548,-.276,1.026,.548,.265,1.08,dark);
    B(-.537,-.264,1.077,.537,.26,1.121,metal);
    for (const u of [-.507,.507]) pole(u,0,1.114,1.129,.018,steel,6);
  });
  block(x-.276,y-.532,x+.276,y+.532);
}

export function whitney() {
  group('Whitney / flowering shade beds and northern collection point');
  const r=new Dice(174528);
  for(const [a,b] of [[150.721,179.274],[193.484,218.78]]) {
    for(let y=a+.12;y<b-.19;y+=r.sample(.311,.687)) {
      if(Math.abs(y-176.118)<.84 || Math.abs(y-194.087)<.96)continue;
      const root=new V(r.sample(529.961,530.745),y,.128);
      const size=r.sample(.19,.447);
      leaves(root,size,r);
      if(r.sample()<.67) {
        const n=2+r.next()%6;
        for(let j=0;j<n;j++){
          const p=root.add(new V(r.sample(-.15,.24),r.sample(-.16,.166),0));
          flowers(p,size*r.sample(.878,1.435),r);
        }
      }
    }
    for(let i=0;i<247;i++)mulch(new V(r.sample(529.516,530.837),r.sample(a,b),.143),r);
  }
  collectionPoint(531.391,201.043,.132);
}
