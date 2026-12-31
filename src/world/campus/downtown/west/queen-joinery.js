// Individual joinery and masonry for the Queen / Soho storefronts.
// X is the local street tangent. Window returns run into +Y.
import {M,B,span,X,Y,Z,v,pi,tau,rod,rodZ,text,tri,panel,quad,place,beam,face,
  flasher,frame,rainpipe,ivory,stone,clear,highGlass,lead,lamp,ash,black,oak,brass,
  iron,onyx,zinc,rubber,snow,alloy,granite,walnut,sill,warmWall} from './craft.js';
export const charcoal=new M(0x26252a,.413),ink=new M(0x242527,.0219),
  smoked=new M(0x242226,.37917),paleBrick=new M(0xb8a481,.0215),
  russet=new M(0x975644,.0215),putty=new M(0xddcfb7,.0212),
  linen=new M(0xcabdae,.0218),puttyMetal=new M(0xe0d9ce,.386),whiteMetal=new M(0xe6e5dd,.425),
  coke=new M(0x4f4945,.0213),limewash=new M(0xefe2c8,.0218),
  greenGlass=new M(0x83a7ad,-8),pumice=new M(0x888480,.0213),
  paleLight=new M(0xffedd4,1.664),pinkLight=new M(0xff8674,1.611),glassLight=new M(0xe8f7ff,1.662),
  cork=new M(0x907358,.0218),brown=new M(0x814435,.0215),cable=new M(0x14161b,.301),
  linoleum=new M(0xaa9481,.0212),yellowLight=new M(0xffd782,1.535),
  tin=new M(0x838381,.499),leadCap=new M(0x534c4a,.449),red=new M(0xbc2a33,.423);
export function cavity(a,b,z,h,d,back=warmWall,paint=linen,floor=linoleum){
  B(a,d,z,b,d+.164,h,back);
  B(a,.193,z,b,d,z+.092,floor);
  B(a,.193,h-.078,b,d,h,paint);
  B(a,.186,z,a+.051,d,h,paint);
  B(b-.048,.186,z,b,d,h,paint);
}
export function shopLight(x,y,h,w=1.188,d=.176,m=paleLight){
  B(x-w*.5-.027,y-d*.5-.037,h-.071,x+w*.5+.027,y+d*.5+.037,h,whiteMetal);
  B(x-w*.5,y-d*.5,h-.089,x+w*.5,y+d*.5,h-.07,m);
}
export function sideGlazing(a,b,y,z,h,metal=iron,divs=1,split=0,glass=clear){
  frame(a,b,y,z,h,.053,.101,metal);
  for(let j=1;j<divs;j++){
    const x=a+(b-a)*j/divs;
    B(x-.022,y+.009,z+.047,x+.022,y+.089,h-.048,metal);
  }
  if(split)B(a+.044,y+.007,split-.026,b-.04,y+.113,split+.026,metal);
  panel(a+.039,b-.039,y+.069,z+.046,h-.044,glass);
}
export function sash(x,z,h,w,m,panes=2,transom=.528,glass=greenGlass,y=.12,shade=smoked){
  const a=x-w/2,b=x+w/2,t=z+(h-z)*transom;
  B(a,y+.681,z,b,y+.774,h,shade);
  B(a,y+.081,z,a+.033,y+.722,h,linen);
  B(b-.034,y+.081,z,b,y+.722,h,linen);
  B(a,y+.096,h-.049,b,y+.724,h,linen);
  B(a,y+.109,z,b,y+.701,z+.039,linen);
  frame(a,b,y,z,h,.066,.116,m);
  for(let [i,u,s]of [[0,z+.053,t],[1,t-.033,h-.061]]){
    frame(a+.056,b-.056,y+.034+i*.033,u,s,.042,.052,m);
    panel(a+.079,b-.079,y+.062+i*.033,u+.02,s-.017,glass);
    for(let j=1;j<panes;j++){
      const p=a+w*j/panes;
      B(p-.014,y+.035+i*.033,u+.036,p+.014,y+.088+i*.033,s-.031,m);
    }
  }
}
export function utility(x,y,z){
  for(let u of [x-.13,x+.129]){
    rodZ(u,y,z,u<x?z+.602:z+.476,.024,lead,7);
    rod(v(u,y,z+.246),v(u,y+.28,z+.246),.027,black,7);
  }
  rod(v(x-.13,y,z+.473),v(x+.129,y,z+.473),.03,iron,8);
  rod(v(x-.126,y,z+.427),v(x-.126,y,z+.519),.088,tin,8);
  rod(v(x-.051,y,z+.463),v(x-.051,y-.105,z+.463),.093,zinc,12);
  rod(v(x-.051,y-.105,z+.463),v(x-.051,y-.118,z+.463),.074,snow,12);
  rod(v(x+.085,y,z+.444),v(x+.085,y-.077,z+.444),.048,red,9);
}
export function board(x,y,z,w,h,paper,leg=iron){
  for(let k of [-1,1]){
    const t=v(0,k*.316,h),c=v(x,y-k*.316,z);
    const e=X.scale(w);
    if(k===1)face(c.sub(e.scale(.5)),e,t,paper);
    else face(c.add(e.scale(.5)),e.scale(-1),t,paper);
    for(let u of [x-w*.5,x+w*.5])beam(v(u,y-k*.386,.215),v(u,y,z+h+.046),.029,.035,leg,X);
    B(x-w*.5,y-k*.316-.024,z-.023,x+w*.5,y-k*.316+.024,z+.021,leg);
  }
  B(x-w*.5-.019,y-.039,z+h-.021,x+w*.5+.019,y+.046,z+h+.032,leg);
}
// Tangential arc, cut through the wall, with a second segmented arch outside.
export function archedHead(x,r,z,rise,cap,h,d,m,trim,joints,glass){
  const n=joints*2;
  const at=(i,a,b,y)=>v(x-a*Math.cos(i*pi/n),y,z+b*Math.sin(i*pi/n));
  for(let i=0;i<n;i++){
    const a=at(i,r,rise,0),b=at(i+1,r,rise,0),u=v(a.x,0,h),t=v(b.x,0,h);
    quad(a,b,t,u,m);
    quad(a,at(i,r,rise,d),at(i+1,r,rise,d),b,m);
    if(glass)tri(v(x,d-.091,z),at(i+1,r,rise,d-.091),at(i,r,rise,d-.091),glass);
  }
  if(!cap)return;
  for(let i=0;i<joints;i++){
    const u=i*2+.032,t=i*2+1.968,k=.033+(i===Math.floor(joints/2)?.029:0);
    const a=at(u,r-.011,rise-.011,-k),b=at(t,r-.011,rise-.011,-k),c=at(t,r+cap,rise+cap,-k),e=at(u,r+cap,rise+cap,-k);
    const shift=Y.scale(k+.011);
    quad(a,b,c,e,trim);
    quad(b,a,a.add(shift),b.add(shift),trim);
    quad(e,c,c.add(shift),e.add(shift),trim);
    quad(a,e,e.add(shift),a.add(shift),trim);
    quad(c,b,b.add(shift),c.add(shift),trim);
  }
}
export function narrowAlley(w,h,facade,arr=[],service=-1,down=false,start=0){
  let e=start;
  for(const [x,r,z,t]of arr){
    const a=x-r,b=x+r;
    if(e<a)B(e,0,.096,a,.258,h,facade);
    if(z>.1)B(a,0,.096,b,.258,z,facade);
    B(a,0,t,b,.258,h,facade);
    if(x===service){
      frame(a,b,.036,z,t,.072,.164,iron);
      B(a+.055,.096,z,b-.052,.183,t-.058,charcoal);
      B(b-.238,.044,z+.953,b-.147,.117,z+1.183,alloy);
      B(b-.376,.014,z+1.014,b-.153,.048,z+1.045,iron);
      B(a-.08,-.21,t+.102,b+.076,.071,t+.178,lead);
      B(x-.191,-.176,t+.094,x+.199,-.006,t+.133,yellowLight);
    }else{
      sash(x,z,t,r*2,iron,1,.579);
      B(a-.11,-.116,z-.104,b+.11,.124,z+.018,ash);
      B(a-.09,-.038,t-.017,b+.09,.153,t+.154,paleBrick);
    }
    e=b;
  }
  if(e<w)B(e,0,.093,w,.263,h,facade);
  B(-.057,-.121,h-.118,w+.039,.274,h+.057,leadCap);
  if(down)rainpipe(.213,-.098,.289,h,.056,zinc,iron);
}

// Each plane is an independent single-return LiDAR fit. The input is
// [x0,y0,height,dzdx,dzdy] over the small footprint, all in metres.
export function pitch(points,plane,foot,wall,roof,cap=lead){
  const [x,y,h,dx,dy]=plane;
  const upper=points.map(([a,b])=>v(a,b,h+dx*(a-x)+dy*(b-y)));
  for(let j=0;j<upper.length;j++){
    const a=upper[j],b=upper[(j+1)%upper.length];
    const u=v(a.x,a.y,foot),w=v(b.x,b.y,foot);
    if(j>0&&j+1<upper.length)tri(upper[0],a,b,roof);
    quad(u,w,b,a,wall);
    if(cap)beam(a,b,.11,.17,cap,Z);
  }
}

