// Snøhetta / ZAS. Each glass elevation meets a different cut plane.
// The frit, oblique corner seam, folded coffers, two inclined supports
// and bleacher stair are geometry. No bitmaps or per-panel draw calls.
import {B,M,v,quad,tri,face,X,Y,Z,rod,place,span,pair,group,emitter,panel,curtain,glazing,door,plant,plate,perimeter,crown,rail,label,brass,ice,ink,charcoal,ash,lead,zinc,pewter,chalk,linen,lamp,oak,fern,concrete} from '../axis-north/fabric.js';
import {blocks,feet,riser,steps,depth,foot,rect} from './plan.js';
const blues=[0x184c9b,0x2764ae,0x3984bd,0x203968,0x3879a6,0x183a7e,0x3476c4,0x36598c].map(c=>new M(c,.466)),
  frits=[0xe9eeec,0xdae4e6,0xc8d6d5,0xedece5,0xb8cbcf].map(c=>new M(c,.348)),
  clear=glazing(-7),veil=new M(0x74919e,.44),glow=new M(0xa1dbfe,1.57),frost=new M(0xe1e0d8,.0212);
const a=[1586.34,-808.36],b=[1590.34,-849.08],c=[1625.91,-849.64],peak=[1590.34,-849.08,29.76],tip=[1595.48,-854.26,16.34];
const along=(u,vv,f)=>u.map((t,i)=>t+(vv[i]-t)*f);
const patch=(a,b,c,d,mat)=>quad(v(...a),v(...b),v(...c),v(...d),mat);
function folded(p,q,r,n,m){
  const at=(i,j)=>p.map((x,k)=>x+(q[k]-x)*i/n+(r[k]-x)*j/n),
    u=v(...q).sub(v(...p)),w=v(...r).sub(v(...p)),normal=u.cross(w).unit().scale(.083);
  const cell=(a,b,c,i)=>{
    const mid=a.add(b).add(c).scale(1/3).add(normal);
    tri(a,b,mid,blues[i%8]);tri(b,c,mid,blues[(i+1)%8]);tri(c,a,mid,blues[(i+3)%8]);
  };
  for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
    const p=v(...at(i,j)),q=v(...at(i+1,j)),r=v(...at(i,j+1));
    cell(p,q,r,m+(i+3*j)%3);
    if(i+j<n-1)cell(q,v(...at(i+1,j+1)),r,m+(i+4*j+2)%3);
  }
}
function glass(p,q,n,low,high){
 span(p,q,w=>{
   const bottom=x=>low+(high-low)*x/w;
   for(let i=0;i<n;i++){
     const x=i*w/n,u=(i+1)*w/n,z=bottom(x),k=bottom(u);
     quad(v(x,.031,z),v(u,.031,k),v(u,.031,50.41),v(x,.031,50.41),clear);
     B(x-.032,-.047,z,x+.032,.172,50.41,zinc);
     rod(v(x,-.028,z),v(u,-.028,k),.082,pewter,5);
     if(i%3===0)B(x+.064,1.1,Math.max(z+2.13,12.6),x+.464,1.688,50.37,linen);
     for(let j=0;j<18;j++){
       const t=7.2+2.39*j;
       if(t>z&&t>k)B(x,-.047,t,u,.161,t+.058,zinc);
       // Non-repeating triangular ceramic print with clipped circular islands.
       const t0=Math.max(t+.069,z+.062,k+.062),t1=t+2.35;
       if(t1-t0<.335)continue;
       // Shared bands of denser print alternate with outlook openings.
       // A skewed aperture within each tile is bounded by the four
       // printed corners. Varying the edge lengths breaks the old grid
       // of equal-sized rings while keeping the mullions continuous.
       const noise=Math.sin(i*.417+j*.226)+.61*Math.sin(i*.277-j*.645);
       const seed=i*109+j*83+17, phase=.671*seed;
       const d=.5*(u-x),h=.5*(t1-t0),cx=x+d,cz=t0+h;
       const hole=Math.min(.98,Math.max(.12,.39+.318*noise+(seed%7)*.062));
       if(noise>1.15&&seed%3===0)continue;
       const fx=.33*Math.sin(phase+j*.41),fy=.28*Math.cos(phase-i*.7);
       const out=[[0,0],[.38+.211*fy,0],[1,0],[1,.57+.59*fx],[1,1],[.62-.71*fy,1],[0,1],[0,.43-.71*fx]];
       const edge=s=>v(x+2*d*out[s%8][0],-.006,t0+2*h*out[s%8][1]);
       const tip=s=>{
          s%=8;
          const [a,b]=out[s],r=hole*(.74+.213*Math.cos(phase+s*1.73));
          return v(cx+d*((2*a-1)*r+fx*(1-r)),-.006,cz+h*((2*b-1)*r+fy*(1-r)));
       };
       for(let s=0;s<8;s++){
         if((seed+s)%11===0||(noise>.53&&(s+seed)%3))continue;
         if((seed+s)%5===0)tri(edge(s),edge(s+1),tip(s),frits[(seed+s)%5]);
         else quad(edge(s),edge(s+1),tip(s+1),tip(s),frits[(seed+s)%5]);
       }
       if(seed%4===2)tri(tip(1),tip(3),tip(6),frits[seed%5]);
     }
   }
   for(let j=0;j<8;j++){
     const z=11+j*4.86, l=high>low?0:Math.max(0,(low-z)/(low-high)*w+5.36),r=high>low?Math.min(w,(z-low)/(high-low)*w-5.36):w;
     if(r-l<.13)continue;
     B(l,1.88,z,r,4,z+.17,pewter);
     panel(l,r,4.27,z,z+4.82,new M([0x706c65,0x4f686e,0x505b62,0x64767d][j%4],.37911+j*.000065));
     for(let x=l+.667;x<r-2;x+=3.99){
       B(x,1.74,z+4.11,x+2.04,1.85,z+4.184,j%3?lamp:glow);
       B(x,2.28,z+.77,x+1.7,3.58,z+.859,oak);
       for(const u of [x+.13,x+1.58])B(u,2.39,z,u+.079,3.41,z+.77,lead);
     }
   }
   B(0,-.087,50.331,w,.641,50.899,pewter);
 });
}
function stair(){
 const x=1588.46,t=1617.92;
 for(let k=0;k<steps;k++){
   const y=foot+k*depth,z=.19+riser*(k+1);
   B(x,y,.111,t,y+depth+.001,z,k%3===1?linen:frost);
   B(x,y-.013,z-.039,t,y+.036,z+.002,pewter);
   for(let j=x+1.09;j<t;j+=1.54)B(j,y+.008,z-.015,j+.012,y+depth,z+.004,ash);
   if(k%3===2)for(const [a,b] of [[1597.63,1600.4],[1603.72,1612.13],[1615,1617.37]]){
     B(a,y-depth*1.9,z-.34,b,y+depth,z+.019,frost);
     B(a,y-depth*1.905,z-.193,b,y-depth*1.861,z-.144,lamp);
   }
 }
 const z=.19+riser*steps,y=foot+steps*depth;
 B(x,y,.136,t,-840.31,z,linen);
 for(let i=x+1.7;i<t;i+=1.7)B(i,y,z-.01,i+.014,-840.33,z+.006,ash);
 for(let j of [1591.56,1595.23]){
   for(let i=0;i<steps;i+=4){
     const h=.19+riser*(i+1),k=foot+(i+.5)*depth;
     rod(v(j,k,h-.03),v(j,k,h+1.054),.031,zinc,8);
   }
   for(const h of [.69,1.065])rod(v(j,foot-.17,h+.19),v(j,y+.03,h+z),.033,pewter,8);
 }
 for(let j of [1588.35,1617.55]){
   B(j,foot,.123,j+.31,-840.31,z+.69,concrete);
   B(j-.02,foot,z+.69,j+.35,-840.25,z+.78,pewter);
 }
 const l=v(1588.57,foot,z+.68),r=v(1588.57,-837.32,11.01);
 const corner=v(1588.57,-837.32,z+.68),shift=X.scale(-.285);
 tri(l,r,corner,fern);
 tri(l.add(shift),corner.add(shift),r.add(shift),fern);
 quad(l,l.add(shift),r.add(shift),r,pewter);
 quad(r,r.add(shift),corner.add(shift),corner,concrete);
 rod(l,r,.13,pewter,6);
}
export function learning(){
 group('341 Yonge • TMU Sheldon & Tracy Levy Student Learning Centre');
 stair();
 span([1586.11,-804.31],[1586.85,-835.99],w=>{
    curtain(0,w,.014,.083,6.67,16,1,[2,6,12],6.26);
    B(0,-.27,4.41,w,.21,6.498,ink);
    label('BASIL BOX',6.03,-.314,4.911,8.61,.746,lamp);
    label('BOX & BREW',17.07,-.321,5.12,7.41,.549,chalk);
    label('345',27.3,-.314,5.019,2.28,.82,pewter);
    for(let i=0;i<7;i++){
      const x=1.5+3.57*i;
      B(x,1.69,.24,x+2.41,2.22,1.122,oak);
      B(x,1.621,1.09,x+2.41,2.292,1.184,linen);
      rod(v(x+1,1.35,3.66),v(x+1,1.35,2.56),.022,ink,6);
      rod(v(x+1,1.35,2.56),v(x+1,1.35,2.32),.077,lamp,8,.227);
    }
    emitter(v(12,-1.25,4.48),9.4,46,0xeed9b4);
 });
 span([1586.85,-835.99],[1591.14,-840.34],w=>curtain(0,w,.03,.07,7.82,4,1));
 span([1591.14,-840.34],[1617.92,-840.34],w=>{
   curtain(0,w,.03,3.066,11.762,14,2,[1,2,3,4],8.88);
   B(.53,-1.67,6.27,10.438,.2,6.89,pewter);
   label('STUDENT LEARNING CENTRE',5.407,-1.71,6.379,9.153,.391,ink);
   B(11.67,.317,3.208,17.668,2.18,4.282,oak);
   label('STARBUCKS',15.31,-.18,5.927,6.76,.5,lamp);
   for(let h of [1.29,5.16,9.29,18.01])emitter(v(h,-.52,6.39),8.01,72,0xffe7b9);
 });
 span([1617.92,-840.34],[1617.92,-849.59],w=>curtain(0,w,.02,.08,8.481,5,1));
 span([1617.92,-849.59],c,w=>curtain(0,w,.02,.08,7.39,5,1,[2]));
 const start=[...a,7.04],end=[...c,7.04],valley=[1593.34,-838.19,8.09],east=[1617.79,-840.3,7.17];
 glass(a,b,23,7.04,29.76);
 glass(b,c,21,29.76,7.04);
 folded(peak,start,tip,26,1);
 folded(peak,tip,end,22,0);
 folded(start,valley,tip,24,3);
 folded(valley,east,tip,23,2);
 folded(east,end,tip,20,1);
 for(let k=0;k<3;k++){
   const [x,y]=feet[k],p=v(x,y,k===2?2.423:2.114),q=[v(1595.87,-852.13,16.317),v(1603,-848.23,13.61),v(1614.12,-849.38,10.02)][k];
   rod(p,q,.762,frost,4,.891);
   rod(p,p.add(v(0,0,.29)),.812,pewter,4);
 }
 for(let j=0;j<7;j++)emitter(v(1590+4.266*j,-846,7.08),8,31,0xb5d6ff);
 const top=[a,b,c,[1625.3,-804.26],[1586.11,-804.31]];
 perimeter(top,(w,i)=>{
   if(i<2)return;
   curtain(0,w,.016,.097,50.723,Math.max(2,Math.round(w/2.16)),9,[],2.03);
   for(let t=0;t<9;t++)B(-.02,-.109,t*5.625,w,.224,t*5.625+.625,pewter);
 });
 crown(top,50.833,pewter,.53);
 for(let j=0;j<7;j++){
   const z=15.4+4.854*j;
   plate([[1591.66,-811.1],[1594.34,-842.77],[1622.66,-845.84],[1622.66,-807.73],[1590.5,-807.87]],z,linen);
 }
 const mech=[[1600.54,-804.42],[1601.05,-829.55],[1611.44,-838.98],[1624.78,-838.84],[1625.25,-804.35]];
 perimeter(mech,w=>{
   B(0,0,50.81,w,.29,55.74,pewter);
   for(let z=51.47;z<55.34;z+=.253)B(0,-.096,z,w,.01,z+.132,zinc);
 });
 crown(mech,55.81);
 for(let j=0;j<4;j++)plant(1592.56,-835.16+j*6.07,50.83,5,4.32,2.28);
}
