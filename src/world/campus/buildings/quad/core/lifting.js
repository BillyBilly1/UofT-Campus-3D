// Woodsworth, May 2026. The crane over the hoarding has a concrete
// plinth, square lattice mast and triangular, low-profile main jib.
import { B, M, v, rod, place, segment, faces } from '../../park-east/common.js';
import { iron, lead, sides, zinc } from './joinery.js';
import { fit } from './fittings.js';
const concrete=new M(0xb9b9b1,.0214), galvanized=new M(0xa0a29e,.43),
  ivory=new M(0xedeadd,.41),dark=new M(0x303940,.43),yellow=new M(0xd1962a,.31),
  cable=new M(0x302e2d,.26);
function square(fine) {
  const r=.842;
  for(const i of sides)for(const j of sides){
    const x=r*i,y=r*j;
    B(x-.082,y-.082,0,x+.082,y+.082,3.234,lead);
    if(fine){
      B(x-.125,y-.125,-.057,x+.125,y+.125,.056,iron);
      for(const s of sides)rod(v(x+s*.079,y,-.131),v(x+s*.079,y,.131),.029,zinc,5);
    }
    const a=v(x,y),b=v(y,-x),u=b.add(v(0,0,3.234));
    rod(a,b,.062,lead,fine?6:4);
    rod(a,u,.059,lead,fine?6:4);
    if(fine){
      const c=a.add(b).scale(.5).add(v(0,0,1.617));
      rod(b,c,.036,zinc,5);rod(c,a.add(v(0,0,3.234)),.036,zinc,5);
    }
  }
  if(!fine)return;
  for(const y of [-.221,.221])rod(v(.019,y,0),v(.019,y,3.244),.018,zinc,4);
  for(let j=0;j<11;j++){
    const z=.083+j*.294;
    rod(v(.019,-.237,z),v(.019,.237,z),.016,galvanized,4);
  }
  B(-.762,-.774,-.044,-.147,.771,.029,galvanized);
}
function truss(fine) {
  for(const i of sides) {
    const a=v(0,i*.692,0),b=v(2.682,i*.692,0);
    rod(a,b,.074,ivory,fine?7:4);
    rod(a,v(1.341,0,1.29),.043,ivory,fine?6:4);
    rod(b,v(1.341,0,1.29),.043,ivory,fine?6:4);
    if(fine){
      rod(a,v(0,0,1.29),.04,galvanized,5);
      rod(a,v(1.341,i*-.692,0),.039,galvanized,5);
    }
  }
  rod(v(0,0,1.29),v(2.682,0,1.29),.06,ivory,6);
  rod(v(0,-.693,0),v(0,.693,0),.044,ivory,5);
}
function guard(a,b,z){
  const f=segment(a,b),n=Math.ceil(f.width/1.365);
  for(let j=0;j<=n;j++)rod(f.at(j*f.width/n,z),f.at(j*f.width/n,z+1.089),.027,ivory,5);
  for(const t of [.488,1.077])rod(f.at(0,z+t),f.at(f.width,z+t),.025,ivory,5);
}
export function lift(){
  const cx=490.642,cy=481.567,base=10.018,angle=.297;
  const p=[[489.21,480.13],[489.21,483.004],[492.074,483.004],[492.074,480.13]];
  B(488.932,479.848,.067,492.366,483.298,.787,concrete);
  B(489.21,480.13,.741,492.074,483.004,base,concrete);
  faces(p,f=>{
    for(const t of [2.927,5.235,7.552,9.937]){
      f.ledge(0,f.width,t-.033,t-.007,-.017,.017,zinc);
      for(const x of [.392,1.087,1.783,2.477])for(const z of [t-.318,t-1.975]){
        rod(f.at(x,z,-.004),f.at(x,z,.011),.029,lead,6);
      }
    }
  });
  const yaw=Math.PI*.5+angle;
  for(let j=0;j<12;j++)fit(square,v(cx,cy,base+j*3.234),yaw,1,1,93);
  const head=base+12*3.234;
  const o=v(cx,cy,head),d=v(Math.cos(angle),Math.sin(angle));
  for(let j=0;j<16;j++)fit(truss,o.add(d.scale(1.36+2.682*j)).add(v(0,0,2.08)),angle,1,1,116);
  place(o,d,()=>{
    rod(v(0,0,-.061),v(0,0,.421),1.346,dark,24);
    rod(v(0,0,.415),v(0,0,.63),1.394,galvanized,24);
    B(-1.514,-2.124,.625,1.435,2.129,.842,ivory);
    B(-1.231,-1.067,.839,1.257,1.063,2.184,ivory);
    B(-.843,-2.048,.841,1.294,-1.079,1.324,ivory);
    B(-.781,-1.978,1.319,1.258,-1.131,2.996,new M(0x3f5359,.59));
    B(-.841,-2.047,2.988,1.379,-1.069,3.104,ivory);
    for(const a of [-.8,.637,1.221])B(a-.046,-2.047,1.243,a+.046,-1.82,3.046,iron);
    B(-.881,-1.127,2.131,1.433,1.126,3.421,ivory);
    B(-11.084,-.972,1.893,-.84,.968,2.194,ivory);
    for(const i of sides){
      B(-10.73,i*.884-.108,1.54,-.941,i*.884+.105,1.952,galvanized);
      guard([-10.722,i*.906],[-1.192,i*.906],2.195);
      rod(v(-8.691,i*.894,2.068),v(-1.37,i*.899,3.425),.068,ivory,7);
      rod(v(1.255,i*.768,2.173),v(1.42,0,3.369),.089,ivory,7);
    }
    for(let j=0;j<6;j++){
      const x=-11.239+j*.602;
      B(x,-.811,.453,x+.571,.811,2.862,concrete);
      B(x+.187,-.691,2.857,x+.397,.691,2.934,iron);
    }
    for(const u of [-4.883,-3.219]){
      B(u-.712,-.57,2.19,u+.713,.57,2.474,lead);
      rod(v(u,-.49,2.813),v(u,.49,2.813),.398,cable,13);
      for(const i of sides)rod(v(u,i*.455,2.813),v(u,i*.521,2.813),.492,ivory,16);
    }
    const tip=1.36+16*2.682;
    for(const i of sides){
      rod(v(tip,i*.692,2.079),v(tip,0,3.371),.045,ivory,6);
      rod(v(-3.375,i*.418,3.021),v(tip,i*.482,2.016),.021,cable,5);
    }
    // Hoist over the eastern formwork. The unloaded block sits well
    // above the deck and outside the counterweight sweep of the next site.
    const x=29.912,z=-10.973;
    B(x-.421,-.829,1.884,x+.439,.831,2.078,lead);
    for(const i of sides) {
      rod(v(x+.38*i,0,1.923),v(x+.206*i,0,z),.022,cable,5);
      rod(v(x+.186*i,-.12,z),v(x+.186*i,.11,z),.262,yellow,11);
    }
    B(x-.346,-.146,z-.411,x+.351,.147,z-.138,lead);
    B(x-.254,-.157,z-.307,x+.258,.158,z-.207,yellow);
    let last=v(x,0,z-.342);
    for(let i=0;i<=7;i++){
      const t=2.692-i*.577,p=v(x+.185+.172*Math.cos(t),0,z-.66-.19*Math.sin(t));
      rod(last,p,.052,iron,7);last=p;
    }
  });
}
