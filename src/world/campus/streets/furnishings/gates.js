// Threshold details seen in #171, 621–655 s and #201, 793–832 s.
// Keep the centre lines clear. Only the upright elements have colliders.
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { Dice, label, place } from '../../buildings/design.js';
import { B, face, quad, rod, pole } from '../../core/geometry.js';
import { flowers, leaves } from './gardens.js';

const black = new M(0x242425,.0219);
const rail = new M(0x242429,.32);
const alloy = new M(0xb2b1a7,.48);
const white = new M(0xd9d7cb,.15);
const stone = new M(0xa0988a,.0212);
const salt = new M(0xa49781,.0214);
const paint = new M(0xc3a068,.0219);
const blue = new M(0x427895,.0219);
const tower = new V(693.264,101.229,0);
const axis = new V(.999657,-.026177,0);

// Iron lattice flush with the upper face and iron-grey slots beneath.
function drain(x,y,w,z) {
  const grille = new M(0x615952,.354);
  const l=x-w*.5, b=y-w*.5;
  face(new V(l,b,z),X.scale(w),Y.scale(w),new M(0x2c2d2b,.17));
  for(let j=0;j<10;j++) {
    const p=w*j/10+.007;
    const t=(j===0?.026:.012);
    face(new V(l+p,b,z+.003),X.scale(t),Y.scale(w),grille);
    face(new V(l,b+p,z+.004),X.scale(w),Y.scale(t),grille);
  }
  face(new V(l+w-.021,b,z+.003),X.scale(.02),Y.scale(w),grille);
  face(new V(l,b+w-.021,z+.004),X.scale(w),Y.scale(.02),grille);
}

function gatePost(x,y) {
  const at=z=>new V(x,y,z);
  pole(x,y,.16,.198,.141,rail,12);
  rod(at(.196),at(.316),.132,black,10,.114);
  pole(x,y,.293,.344,.122,rail,10);
  rod(at(.341),at(.928),.107,black,10,.096);
  pole(x,y,.922,1.119,.099,rail,12);
  for(const h of [.954,1.031])pole(x,y,h,h+.032,.101,alloy,12);
  rod(at(1.116),at(1.173),.098,black,12,.076);
  rod(at(1.171),at(1.212),.076,black,12,.035);
  pole(x,y,1.207,1.218,.033,rail,10);
}

function memorial() {
  place(tower,axis,()=>{
    const r=new Dice(441081);
    // Salt and wear at the narrow strip of square granite in the vault.
    for(let j=0;j<27;j++){
      const v=-5.398+j*.399;
      for(let k=-5;k<5;k++){
        const a=k*.409;
        const tint=r.tint(r.pick([0x807d77,0x857d75,0x7e7a75,0x8d8882,0x9e9890]),.056);
        face(new V(a,v,.171),X.scale(.404),Y.scale(.394),new M(tint,.0212));
      }
    }
    for (let s of [-1,1]) {
      // Close the narrow strip next to each ledger stone and anchor the
      // return chain in front of the sandstone pier, clear of the base.
      B(s*2.036,-3.582,.113,s*2.403,3.582,.169,new M(0x777365,.0214));
      for(let k=0;k<18;k++) {
        const v=-3.581+.398*k;
        B(s*2.048,v,.163,s*2.41,v+.392,.174,new M(k%3?0x888276:0x837d71,.0212));
      }
      gatePost(s*.824,3.851);
      gatePost(s*.824,-3.851);
      // The old post and short return chain at the middle of the vault
      // are in trail-hart. Connect that post back towards the jambs.
      for(let d of [-1,1]){
        const post=new V(s*1.956,d*2.848,.958);
        const anchor=new V(s*1.728,0,.882);
        rod(post,post.sub(Z.scale(.799)),.032,rail,8);
        pole(post.x,post.y,.924,.977,.046,rail,8);
        pole(post.x,post.y,.972,.989,.038,alloy,8);
        pole(post.x,post.y,.165,.229,.067,rail,9);
        const path=t=>anchor.add(post.sub(anchor).scale(t)).sub(Z.scale(.216*Math.sin(Math.PI*t)));
        for(let i=0;i<27;i++){
          const a=path(i/27),b=path((i+1)/27);
          rod(a,b,.012,rail,5);
          if(i%2===0) rod(a,b.sub(Z.scale(.018)),.006,rail,4);
        }
      }
      // Evoke the depth and alignment of the carved lists. No invented
      // names. The 4 bays follow the actual arcading in trail-hart.
      for(let bay=0;bay<4;bay++){
        const a=-2.831+bay*1.541;
        for(let i=0;i<45;i++) {
          const z=.924+.0616*i;
          for(let column=0;column<3;column++){
            if(r.sample()<.085)continue;
            const y=a+column*.42;
            const w=r.sample(.17,.364);
            face(new V(s*2.387,s>0?y+w:y,z),Y.scale(-s*w),Z.scale(.011),
              new M(r.tint(0x756955,.077),.0212));
          }
        }
      }
    }
    for (const x of [-1.613,1.613]){
      drain(x,4.966,.576,.176);
      drain(x,-5.733,.429,.172);
    }
  });
  for (const s of [-1,1]) {
    const add=(x,y,w)=>{
      const p=tower.add(axis.scale(x)).add(Z.cross(axis).scale(y));
      block(p.x-w,p.y-w,p.x+w,p.y+w);
    };
    for (const d of [-1,1]){
      add(s*.824,d*3.851,.108);
      add(s*1.956,d*2.848,.041);
    }
    add(s*1.728,0,.082);
  }
}

// Horizontal strokes for a small painted accessibility pictogram.
function wheelchair(x,y) {
  const z=.186, paper=new M(0xcdcdc4,.17);
  const line=(a,b,w)=>{
    const A=new V(x+a[0],y+a[1],z),B=new V(x+b[0],y+b[1],z);
    const t=Z.cross(B.sub(A)).unit().scale(w*.5);
    quad(A.sub(t),B.sub(t),B.add(t),A.add(t),paper);
  };
  const point=t=>[-.126+.319*Math.cos(t),-.162+.319*Math.sin(t)];
  for (let i=0;i<18;i++)line(point(1.78+i*.27),point(1.78+(i+1)*.27),.066);
  pole(x-.161,y+.469,z-.002,z+.002,.097,paper,12);
  line([-.161,.347],[-.099,-.042],.084);
  line([-.124,.158],[.216,.158],.086);
  line([-.132,-.018],[.221,-.018],.093);
  line([.182,.018],[.323,-.372],.092);
  line([.293,-.34],[.486,-.293],.077);
}

function accessibleBay() {
  const r=new Dice(47354);
  B(685.413,110.713,.107,690.154,117.544,.163,salt);
  for (let j=0;j<12;j++) for (let k=0;k<16;k++){
    const x=685.416+j*.394, y=110.718+k*.426;
    face(new V(x,y,.169),X.scale(.388),Y.scale(.42),new M(r.tint(0x84807b,.074),.0212));
  }
  for (const x of [687.087,690.069])
    face(new V(x,110.764,.173),X.scale(.064),Y.scale(6.753),paint);
  face(new V(687.089,110.739,.174),X.scale(3.052),Y.scale(.071),paint);
  for (let i=0;i<5;i++){
    const y=110.829+i*1.203;
    face(new V(685.551,y,.174),new V(1.478,1.016,0),Y.scale(.464),paint);
  }
  face(new V(687.663,112.061,.177),X.scale(1.824),Y.scale(1.879),white);
  face(new V(687.741,112.134,.181),X.scale(1.669),Y.scale(1.733),blue);
  wheelchair(688.579,112.971);
  for(let i=0;i<57;i++) {
    const t=new V(r.sample(687.741,689.381),r.sample(112.18,113.827),.188);
    face(t,X.scale(r.sample(.011,.078)),Y.scale(r.sample(.009,.029)),salt);
  }
  // Sign on a slim white shaft clear of the turning space.
  const x=685.571,y=112.37;
  pole(x,y,.144,.228,.123,black,10);
  pole(x,y,.21,2.049,.026,white,7);
  B(x-.157,y-.041,1.687,x+.157,y+.015,2.124,white);
  face(new V(x+.125,y+.021,1.723),X.scale(-.25),Z.scale(.148),blue);
  for(let i=0;i<4;i++)
    face(new V(x+.108,y+.021,1.921+i*.041),X.scale(-.211),Z.scale(.014),rail);
  block(x-.034,y-.034,x+.034,y+.034);
}

// The metal and timber seat and sandwich board are east of the north
// entrance, on a narrow edge, as seen looking south at #171, 630 s.
function northBench() {
  const x=696.471,y=108.109;
  B(x-.43,y-1.204,.083,x+.4,y+1.204,.168,stone);
  place(new V(x,y,.164),Y.scale(-1),()=>{
    for(const u of [-.791,.791]){
      B(u-.064,-.198,0,u+.064,.214,.051,alloy);
      B(u-.033,-.182,.034,u+.033,-.123,.672,alloy);
      B(u-.033,.139,.033,u+.033,.198,.654,alloy);
      rod(new V(u,.165,.414),new V(u,.297,.92),.021,alloy,7);
      for(const z of [.41,.651]) B(u-.031,-.204,z,u+.031,.241,z+.044,alloy);
    }
    for(let j=0;j<6;j++){
      const t=-.234+j*.079;
      B(-.938,t,.447,.938,t+.068,.476,new M(j%2?0x85766c:0x796954,.0218));
    }
    for(let j=0;j<4;j++){
      const z=.553+j*.092,a=.159+j*.027;
      B(-.933,a,z,.933,a+.05,z+.078,new M(j%2?0x908374:0x7a7063,.0218));
    }
  });
  block(x-.214,y-.922,x+.296,y+.922);
  const u=696.583,v=110.695;
  B(u-.286,v-.361,.122,u+.286,v+.359,.231,rail);
  B(u-.048,v-.339,.229,u+.048,v+.339,1.368,rail);
  for(const s of [-1,1]) {
    const c=new V(u+s*.051,v,1.224);
    face(new V(c.x,v-s*.309,.334),Y.scale(s*.618),Z.scale(.934),white);
    face(new V(c.x+s*.003,v-s*.309,.536),Y.scale(s*.618),Z.scale(.707),new M(0x374853,.22));
    for(let j=0;j<7;j++){
      const p=new V(c.x+s*.006,v+s*(j-3)*.072,.573);
      face(p,Y.scale(s*.054),Z.scale(.191+.171*Math.cos(j*.665)),salt);
    }
    label('University of Toronto',c.add(X.scale(s*.009)).sub(Z.scale(.091)),Y.scale(s),.51,.061,.003,white);
  }
  block(u-.176,v-.346,u+.176,v+.346);
  const r=new Dice(4832);
  for(let j=0;j<18;j++) {
    const p=new V(696.92+r.sample(.116,.515),106.861+j*.235,.114);
    leaves(p,r.sample(.243,.452),r,true);
    if(j%2)flowers(p,.516,r);
  }
}

export function towerGate() {
  group('Soldiers’ Tower / memorial threshold, reflective cast posts and drains');
  memorial();
  group('Back Campus / accessible bay and north gate seating');
  accessibleBay();
  northBench();
}

// Two shallow rubber strips at the crossing of the longitudinal steps.
// No high rails run across the active path in the field view.
export function burwashGate() {
  group('Burwash / transverse speed strips and drain channels');
  const rubber=new M(0x353334,.19);
  const yellow=new M(0xd8a534,.0219);
  for (const x of [1116.621,1120.53]) {
    for(let i=0;i<9;i++){
      const y=367.043+i*.281;
      const mat=i%2?yellow:rubber;
      for(let j=0;j<6;j++){
        const at=k=>new V(x+(k-3)*.068,y,.167+.044*Math.sin(k*Math.PI/6));
        const a=at(j), b=at(j+1);
        quad(a,b,b.add(Y.scale(.279)),a.add(Y.scale(.279)),mat);
        if(i===0 || i===8) {
          const h=i===0?0:.279;
          const l=at(j).add(Y.scale(h)),r=at(j+1).add(Y.scale(h));
          const low=q=>new V(q.x,q.y,.165);
          if(i===0)quad(low(l),low(r),r,l,rubber);else quad(l,r,low(r),low(l),rubber);
        }
      }
      if(!(i%2))for(const d of [-1,1])pole(x+d*.105,y+.139,.19,.211,.011,alloy,6);
    }
  }
  for(const s of [-1,1]){
    const y=368.228+s*1.79;
    face(new V(1115.29,y-.075,.169),X.scale(18.717),Y.scale(.15),new M(0x654f41,.0214));
    for(let j=0;j<72;j++) {
      const x=1115.3+j*.259;
      face(new V(x,y-.067,.172),X.scale(.25),Y.scale(.134),new M(j%3?0x958674:0x8a7e70,.0212));
    }
    for (const x of [1123.45,1132.43])
      drain(x,y,.356,.175);
  }
}
