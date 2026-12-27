// Sections shared by the timber and masonry trades on St George.
// Distances along a Front increase to the viewer's left, in metres.
// Each house supplies its actual openings, courses and roof intersections.
import { openPot } from '../../flues.js';
import { B, M, v, Z, quad, tri, mix, rod, reveal } from '../../park-east/common.js';
import { splitFace, roofSlate, faceBrick } from '../../../../../engine/materials/masonry.js';

export const cut = new M(0xa9826c,.0212), shadow = new M(0x574039,.0212),
  joint = new M(0x65514a,.0212), warm = new M(0x966f5e,.0212),
  walnut = new M(0x4a2b1d,.0218), teak = new M(0x794c34,.0218),
  ivory = new M(0xd3c6ab,.0218), iron = new M(0x303236,.43), zinc = new M(0x71777a,.51),
  brick = new M(0xa34d37,faceBrick), darkBrick = new M(0x854132,faceBrick),
  slate = new M(0x434953,roofSlate), lead = new M(0x424047,.38),
  base = new M(0x827671,.0212), brass = new M(0xc49854,.5),
  hearth = new M(0x3e3530,.19), sides = [-1,1];
const heads = [0x956e5e,0x9b7767,0x8f6a5c,0x866253,0x997064,0x886356,0x947265].map(c=>new M(c,splitFace));
// Broken courses bond around openings. Cut the real voids out of a plane
// once, so stucco, ashlar, framing and scalloped shakes all meet the jamb.
export function cutWall(f, left, right, low, high, holes, m) {
  const levels = [...new Set([low,high,...holes.flatMap(h=>h.slice(2,4).filter(z=>z>low && z<high))])].sort((a,b)=>a-b);
  for(let j=1;j<levels.length;j++){
    const b=levels[j-1], t=levels[j];
    runs(left,right,b,t,holes,(l,r)=>f.panel(l,r,b,t,0,m));
  }
}
export function runs(left,right,b,t,holes,draw){
  let x=left;
  for(const [a,c] of holes.filter(([l,r,z,h])=>l<right && r>left && z<t-1e-4 && h>b+1e-4).sort((q,p)=>q[0]-p[0])){
    if(a>x+.006) draw(x,a);
    x=Math.max(x,c);
  }
  if(right>x+.006) draw(x,right);
}
// Projecting quarry faces have a recessed arris and an angled split front.
// The bed joints continue across openings. Only the stones abutting jambs
// are cut short. The ashlar shader is reserved for dressed sills and trim.
const bond = [.79,.61,.93,.44,.72,.58,.92,.63,.49,.81,.57,.97,.72];
export function rock(f,l,r,z,h,holes=[],course=.255) {
  cutWall(f,l,r,z,h,holes,joint);
  const rows=Math.ceil((h-z)/course);
  for(let i=0;i<rows;i++){
    const b=z+(h-z)*i/rows+.006, t=z+(h-z)*(i+1)/rows-.007;
    let k=i*4;
    runs(l,r,b,t,holes,(a,c)=>{
      for(let x=a;x<c-.047;k++){
        let end=Math.min(c,x+bond[k%bond.length]*(x===l&&i%2?.58:1));
        if(c-end<.22)end=c;
        const L=x+.005,R=end-.005, w=R-L;
        const mat=heads[(k+3*i+Math.floor(k/4))%heads.length];
        const d=.052+(.023*(k%3))+.014*(i%2);
        const p=f.at(L,b), q=f.at(R,b), s=f.at(R,t), u=f.at(L,t);
        const A=f.at(L+w*.039,b+.018,d), C=f.at(R-w*.05,b+.026,d*.94),
          D=f.at(R-w*.038,t-.022,d*.81), E=f.at(L+w*.062,t-.017,d*1.12);
        quad(C,A,E,D,mat);
        quad(q,p,A,C,warm);quad(A,p,u,E,mat);quad(E,u,s,D,mat);quad(C,D,s,q,mat);
        x=end;
      }
    });
  }
}
export function rail(f,a,z,b,h,d,r,m,n=5) { rod(f.at(a,z,d),f.at(b,h,d),r,m,n); }
// Separate inner and outer leaves, stop bead, horns, meeting rail and a
// rail in the room for the shade. No masonry runs behind the glass.
export function doubleHung(f,[a,b,z,h],m=walnut,n=1,meeting=.49,depth=1.8,light=false) {
  const mid=z+(h-z)*meeting;
  reveal(f,a,b,z,h,{frame:m,depth,plane:-.184,divisions:n,sill:false,blind:false,tint:light?0x9d866d:0x403e38});
  for (const [x1,x2,t,d] of [[a,b,z,.002],[a,b,h-.078,.008],[a+.012,b-.012,mid,.004]]) {
    f.ledge(x1,x2,t,t+.079,-.211,d,m);
    f.ledge(x1,x2,t-.009,t+.009,-.023,d+.017,teak);
  }
  for(let j=0;j<=n;j++) {
    const x=a+(b-a)*j/n;
    f.ledge(Math.max(a,x-.055),Math.min(b,x+.055),z,h,-.21,-.012,m);
    f.ledge(x-.016,x+.016,z,h,-.042,.013,m);
  }
  const r=(b-a)*.13;
  f.panel(a+.049,b-.049,h-(h-z)*.145,h-.048,-.333,new M(0x807a6c,.0218));
  f.ledge(a+r,b-r,z+.039,z+.087,-.78,-.36,teak);
  if(light)f.ledge(a+.17,b-.17,h-.23,h-.16,-1.21,-1.11,new M(0xffdfad,1.3));
}
export function sill(f,a,b,z,m=cut,d=.2) {
  f.ledge(a-.085,b+.085,z-.159,z-.066,-.06,d-.045,m);
  f.ledge(a-.117,b+.117,z-.068,z+.005,-.1,d,m);
}
export function lintel(f,a,b,z,m=cut,d=.13) {
  f.ledge(a-.115,b+.115,z,z+.2,-.036,d,m);
  f.ledge(a-.141,b+.141,z+.2,z+.242,-.014,d+.023,m);
}
export function string(f,a,b,z,m=cut){
  for(const [l,h,d] of [[-.195,-.158,.17],[-.158,-.063,.135],[-.063,-.025,.19],[-.025,0,.212]]) {
    f.ledge(a,b,z+l,z+h,-.044,d,m);
  }
}
export function pipe(f,x,base,h,d=.167,m=zinc){
  const p=(z,w=d)=>f.at(x,z,w);
  rod(p(base),p(h),.061,m,9);
  for(let z=base+.64;z<h;z+=2.53){
    rod(p(z),p(z+.048),.075,lead,9);
    rod(p(z+.023,.015),p(z+.023),.034,iron,6);
  }
  rod(p(h),p(h+.32,d+.27),.063,m,9);
  rod(p(base),p(base-.22,d+.196),.063,m,9);
}
export function stack(x,y,w,t,z,h,m=brick,n=2) {
  const block=(a,b,d,material)=>B(x-w/2-d,y-t/2-d,a,x+w/2+d,y+t/2+d,b,material);
  block(z,h-.27,0,m);
  for(const [b,u,d] of [[-.64,-.58,.042],[-.43,-.31,.064],[-.31,-.195,.097],[-.195,-.075,.042],[-.075,0,.096]])
    block(h+b,h+u,d,u===0?base:m);
  for(let i=0;i<n;i++){
    const a=x+(w>=t?w*((i+.5)/n-.5):0),b=y+(t>w?t*((i+.5)/n-.5):0);
    openPot(a,b,h-.004,.185,.145,.145,darkBrick,hearth);
  }
}
export function roofFace(a,b,c,d,m=slate,pitch=.273) {
  if(b.sub(a).cross(d.sub(a)).z<0) [a,b,c,d]=[b,a,d,c];
  quad(a,b,c,d,m);
  quad(d.sub(Z.scale(.101)),c.sub(Z.scale(.101)),b.sub(Z.scale(.101)),a.sub(Z.scale(.101)),lead);
  quad(a.sub(Z.scale(.101)),b.sub(Z.scale(.101)),b,a,lead);
  const k=Math.ceil((d.sub(a).len()+c.sub(b).len())*.5/pitch);
  for(let i=1;i<k;i++){
    const t=i/k, j=t-.016/k;
    quad(mix(a,d,j),mix(b,c,j),mix(b,c,t).add(Z.scale(.016)),mix(a,d,t).add(Z.scale(.016)),lead);
  }
}
// The gable ridge projects along -f.n. The eaves overlap the wall and the
// valley end runs into the adjacent pitch. Verge boards return under slate.
export function rake(f,l,r,b,h,project,back,m=slate,fascia=lead) {
  const c=(l+r)*.5;
  for(const s of [l,r]){
    const x=f.at(s,b,project), y=f.at(c,h,project);
    roofFace(x,f.at(s,b,-back),f.at(c,h,-back),y,m);
    const q=f.at(s,b-.183,project-.036), p=f.at(c,h-.183,project-.036);
    if(s===l)quad(x,y,p,q,fascia);else quad(y,x,q,p,fascia);
    rail(f,s,b-.146,c,h-.146,project+.006,.047,fascia);
    rail(f,s,b,c,h,project+.057,.063,lead);
  }
  rod(f.at(c,h+.03,project+.03),f.at(c,h+.03,-back),.082,lead,8);
}
export function hip(x,y,u,t,b,ridgeX,y0,y1,h,m=slate) {
  const a=v(x,y,b),d=v(x,t,b),e=v(u,t,b),p=v(u,y,b),l=v(ridgeX,y0,h),r=v(ridgeX,y1,h);
  roofFace(a,d,r,l,m);roofFace(e,p,l,r,m);
  roofFace(d,e,r,r,m);roofFace(p,a,l,l,m);
  for (const [s,w] of [[a,l],[p,l],[d,r],[e,r],[l,r]])if(s.sub(w).len()>.01)rod(s,w,.069,lead,6);
}
export function compass(f,x,z,r,h,t,d,m=warm,n=19) {
  const at=(i,j,off)=>f.at(x+(r+j)*Math.cos(Math.PI*i/n),z+(h+j)*Math.sin(Math.PI*i/n),off);
  for(let i=0;i<n;i++){
    const w=i===(n>>1)?d+.048:d;
    const a=at(i,0,w),b=at(i+1,0,w),c=at(i+1,t,w),e=at(i,t,w);
    quad(b,c,e,a,m);
    quad(a,at(i,0,-.053),at(i+1,0,-.053),b,shadow);
    quad(e,c,at(i+1,t,-.031),at(i,t,-.031),m);
    quad(a,e,at(i+.043,t,w+.003),at(i+.043,0,w+.003),joint);
  }
}

// Window-mounted packaged unit. The case projects past the masonry,
// with a return to the sash, side vent fins and an inset grille.
export function windowUnit(f,c,z,w=.78,h=.461,d=.433){
  const casework=new M(0xbcb4a1,.32);
  const a=c-w/2,b=c+w/2;
  f.ledge(a,b,z,z+h,-.22,d,casework);
  f.panel(a+.034,b-.034,z+.043,z+h-.043,d+.004,iron);
  for(let j=1;j<9;j++){
    const t=z+.034+(h-.06)*j/9;
    f.ledge(a+.041,b-.041,t,t+.01,d+.004,d+.019,zinc);
  }
  for(const x of [a+w*.24,c,b-w*.24])f.ledge(x-.006,x+.006,z+.038,z+h-.038,d+.008,d+.025,zinc);
  for(const s of sides)for(let j=0;j<6;j++){
    const x=c+s*w/2,d0=d-.08-.042*j;
    f.ledge(x-.007,x+.007,z+.074,z+h-.094,d0,d0+.012,iron);
  }
}
export function tympanum(f,l,r,z,h,holes,m) {
  if(h<=z)return;
  const levels=[...new Set([z,h,...holes.flatMap(a=>a.slice(2,4).filter(w=>w>z&&w<h))])].sort((a,b)=>a-b);
  const bevel=w=>(w-z)*(r-l)/((h-z)*2);
  for(let j=1;j<levels.length;j++){
    const t=levels[j],b=levels[j-1],a=l+bevel(b),c=r-bevel(b);
    runs(a,c,b,t,holes,(x,y)=>{
      const u=Math.max(x,l+bevel(t)),v=Math.min(y,r-bevel(t));
      if(v+1e-7>=u)quad(f.at(y,b),f.at(x,b),f.at(u,t),f.at(v,t),m);
      else if(x<(r+l)*.5)tri(f.at(y,b),f.at(x,b),f.at(y,z+(y-l)*2*(h-z)/(r-l)),m);
      else tri(f.at(y,b),f.at(x,b),f.at(x,z+(r-x)*2*(h-z)/(r-l)),m);
    });
  }
}
export function scales(f,l,r,z,e,h,holes,materials){
  cutWall(f,l,r,z,e,holes,materials[0]);
  tympanum(f,l,r,e,h,holes,materials[0]);
  const w=.207,rows=Math.ceil((h-z)/.144),ph=(h-z)/rows;
  for(let j=0;j<rows;j++){
    const b=z+j*ph,t=b+ph,v=(h===e||t<=e)?0:(r-l)*.5*((t-e)/(h-e));
    const left=l+v,right=r-v;
    runs(left,right,b,t,holes,(a,c)=>{
      for(let x=l-w*(j%2)*.5;x<c;x+=w) {
        const lo=Math.max(x+.003,a),hi=Math.min(x+w-.003,c);
        if(hi-lo<.016)continue;
        const d=(hi-lo)*.17;
        const m=materials[1+j%2];
        const A=f.at(lo,b+.031,.055),B=f.at(hi,b+.031,.055);
        quad(B,A,f.at(lo,t,.012),f.at(hi,t,.012),m);
        quad(f.at(hi-d,b-.012,.061),f.at(lo+d,b-.012,.061),A,B,m);
        tri(f.at(hi-d,b-.012,.061),f.at((hi+lo)*.5,b-.026,.062),f.at(lo+d,b-.012,.061),m);
      }
    });
  }
}
// The arch spandrel and soffit end at the same vertices as the radial
// units. A second wall is not placed over the fanlight or portico opening.
export function archivolt(f,x,z,w,h,t,top,depth,field,trim,d=.15,n=21) {
  const pt=(j,back=0)=>f.at(x+w*Math.cos(j*Math.PI/n),z+h*Math.sin(j*Math.PI/n),back);
  for(let i=0;i<n;i++){
    const a=pt(i),b=pt(i+1),u=pt(i,-depth),v=pt(i+1,-depth);
    quad(a,b,f.at(x+w*Math.cos((i+1)*Math.PI/n),top),f.at(x+w*Math.cos(i*Math.PI/n),top),field);
    quad(b,a,u,v,shadow);
  }
  compass(f,x,z,w,h,t,d,trim,n);
}
export function stGeorgeFence(a,b,x,h,posts,light=false) {
  const cope=new M(0x957865,.0212),black=new M(0x29272b,.425);
  B(x-.104,a,.073,x+.104,b,.268,base);
  for(const z of [.32,h-.143])B(x-.024,a,z,x+.024,b,z+.035,black);
  const n=Math.round((b-a)/.159);
  for(let j=0;j<=n;j++){
    const u=a+j*(b-a)/n;
    rod(v(x,u,.26),v(x,u,h),.016,black,5);
    if(light){
      rod(v(x,u,h-.062),v(x,u,h+.058),.038,black,5,.005);
      rod(v(x,u,h),v(x,u+(b-a)/(2*n),h-.095),.013,black,4);
      rod(v(x,u,h),v(x,u-(b-a)/(2*n),h-.095),.013,black,4);
    }else{
      const crest=j%6===0;
      rod(v(x,u,h-.057),v(x,u,h+(crest?.197:.072)),crest?.064:.034,black,6,.005);
      if(crest){
        rod(v(x,u,.287),v(x,u,h+.045),.036,black,6);
        for(const s of sides) {
          let last=v(x,u,h-.062);
          for(let k=1;k<=15;k++){
            const r=.16*(1-.047*k),q=v(x,u+s*(.164+r*Math.cos(Math.PI+k*.435)),h-.062+r*Math.sin(Math.PI+k*.435));
            rod(last,q,.015,black,4);last=q;
          }
        }
      }
    }
  }
  for(const y of posts){
    const r=light?.138:.241;
    B(x-r,y-r,.119,x+r,y+r,h+.058,cope);
    for(const [u,q,d] of [[.031,.117,.032],[.117,.172,.05],[.172,.241,.013]])B(x-r-d,y-r-d,h+u,x+r+d,y+r+d,h+q,cut);
    if(!light) {
      for(let j=0;j<4;j++){
        const V=i=>v(x+r*1.48*Math.cos(Math.PI*(i+.5)*.5),y+r*1.48*Math.sin(Math.PI*(i+.5)*.5),h+.24);
        tri(V(j),V(j+1),v(x,y,h+.393),warm);
      }
    }
  }
}
export function flight(h,stone,cheek) {
  const {start,centre,run,step,count,half,grade,back}=h;
  const y=centre-half,u=centre+half,top=grade+step*count;
  const end=start+count*run;
  for(let j=0;j<count;j++){
    const z=grade+step*(j+1),x=start+j*run;
    B(x,y,.126,x+run+.003,u,z-.038,stone);
    B(x-.02,y,z-.038,x+run+.003,u,z,cheek);
    for(const s of sides){
      const a=centre+s*half;
      B(x,a,.113,x+run+.003,a+s*.238,z+.215,stone);
      B(x-.035,a-s*.02,z+.215,x+run,a+s*.263,z+.27,cheek);
    }
  }
  B(end,y,.124,back,u,top,stone);
  for(let x=start-1.082;x+1.073>471.267;x-=1.082) B(Math.max(x,471.256),y,.107,x+1.07,u,grade,new M(0xc3bba9,.0214));
}
