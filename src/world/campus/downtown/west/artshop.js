
// 74 McCaul. Matching gables, stained transoms, Italianate panels and
// twin doors visible in the OCAD and local shop photographs. The older
// black banners and current orange signs are alternate dates, not layers.
import {M,B,X,Y,Z,v,pi,tau,quad,tri,face,panel,place,group,span,emitter,
  rod,rodZ,beam,plate,slab,rim,frame,rect,div,mix,text,flasher,rainpipe,
  tube,onyx,highGlass,black,clear,zinc,lead,alloy,ash,stone,shell,cream,sill,
  iron,brass,snow,ivory,warmWall,lamp,rubber,oak,cedar,walnut,pine,
} from './craft.js';
import {inscription} from './letter.js';
import {shop,shopAxis,steps} from './artshop-plan.js';
const sage=new M(0xa1aa94,.0215),mortar=new M(0x7f8577,.0215),
  light=new M(0xc58877,.0215),pink=new M(0xd89c8b,.0215),coral=new M(0xdb8875,.0215),
  lime=new M(0xa0ad40,.0218),chartreuse=new M(0xb6c661,.0218),olive=new M(0x6f7a28,.0218),
  navy=new M(0x313348,.0218),night=new M(0x282b41,.0218),metal=new M(0x4c5254,.429),
  dark=new M(0x302e32,.424),stoneBlue=new M(0x5f606e,.0212),carving=new M(0x45465a,.0212),
  matte=new M(0x6b7377,-8),linen=new M(0xc1b499,.0218),display=new M(0x403735,.37921),
  lining=new M(0x635343,.37914),leadLight=new M(0x948d7c,.434),rose=new M(0x4b4349,.431),
  tangerine=new M(0xe58132,.0219),flame=new M(0xe67428,.317),white=new M(0xf5f1dd,.29),
  shingle=new M(0x434647,.0213),graphite=new M(0x3d4248,.362),basement=new M(0x746f67,.0212);
function flags(x,y){
  const a=y-.241,b=y-1.172;
  for(let h of [4.693,7.55]){
    B(x-.067,y-.109,h-.131,x+.071,y+.057,h+.135,metal);
    rod(v(x,y-.064,h),v(x,b-.079,h),.029,dark,8);
    rod(v(x,y-.108,h+.106),v(x,a-.392,h),.021,metal,6);
  }
  B(x-.019,b,4.792,x+.023,a,7.562,flame);
  for(let h of [4.762,7.627]){
    rod(v(x,y-.131,h),v(x,b-.077,h),.031,metal,8);
    B(x-.051,y-.149,h-.107,x+.059,y-.047,h+.113,dark);
  }
  for(let s of [-1,1]){
    for(const [i,word] of ['ABOVE','GROUND'].entries()){
      const m=(a+b)*.5+s*(i===0?-.187:.171);
      for(let [k,z]of [[0,0],[1,.02],[2,.041],[3,.064]]){
        inscription(word,v(x+s*(.027+k*.0012),m,6.645+z),Z,Y.scale(-s),1.212,.303,white);
      }
    }
  }
}
function tracery(a,b,y,z,h){
  const x=(a+b)/2,r=(b-a)*.456,c=z+.023;
  panel(a,b,y+.106,z,h,rose);
  const at=(j,k)=>v(x+r*k*Math.cos(pi*j/16),y+.091,c+(h-c)*k*.904*Math.sin(pi*j/16));
  for(let i=0;i<16;i++){
    for(let u of [.42,.87])rod(at(i,u),at(i+1,u),.0083,leadLight,5);
    if(i%2===0)rod(at(i,.124),at(i,.996),.008,leadLight,5);
  }
  for(let i=0;i<5;i++){
    const x=div(i+.5,5,a,b);
    B(x-.027,y+.069,z+.023,x+.028,y+.096,z+.077,brass);
  }
}
function sillPanel(a,b,y,z){
  B(a,y-.064,z,b,y+.062,z+.39,stoneBlue);
  frame(a+.038,b-.047,y-.081,z+.038,z+.357,.026,.032,carving);
  const x=(a+b)*.5;
  for(let s of [-1,1]){
    const a=t=>v(x+s*(.107+.02*t)*Math.cos(t)+s*.208,y-.118,z+.19+(.03+.017*t)*Math.sin(t));
    for(let j=0;j<19;j++)rod(a(j*.331),a((j+1)*.331),.018,carving,5);
  }
  rod(v(x,y-.057,z+.191),v(x,y-.171,z+.191),.064,carving,9,.043);
}
function sash(a,b,y,z,h,i,attic=false,side=false){
  const x=(a+b)*.5;
  const colour=side?mortar:lime;
  const d=side?1.236:2.103;
  B(a-.089,y-.195,z-.094,b+.091,y+.288,z+.008,side?stone:lime);
  B(a-.04,y-.134,z-.164,b+.043,y+.114,z-.067,side?sill:olive);
  frame(a,b,y+.031,z,h,.06,.201,colour);
  const t=attic?h-.056:h-.483,mid=(z+t)*.489;
  for(let [l,u] of [[z+.05,mid],[mid,t]]){
    frame(a+.043,b-.044,y+.094,l,u,.032,.082,colour);
    panel(a+.062,b-.063,y+.158,l+.027,u-.023,i%2?matte:highGlass);
  }
  B(a+.068,y+.051,mid-.053,b-.067,y+.164,mid+.026,colour);
  if(!attic){
    B(a+.058,y+.063,t-.035,b-.069,y+.183,t+.044,colour);
    if(!side)tracery(a+.066,b-.063,y+.022,t+.044,h-.067);
    else panel(a+.063,b-.063,y+.14,t+.036,h-.045,matte);
    for(let xx of [a,b])B(xx-.105,y-.049,h-.621,xx+.107,y+.061,h+.149,side?mortar:coral);
    for(let j=0;j<9;j++){
      const x=div(j,9,a-.123,b+.122),u=div(j+1,9,a-.123,b+.122);
      B(x+.004,y-.079,h-.016,u-.003,y+.125,h+.237+.039*Math.cos((j-4)*.613),side?mortar:j%3?pink:light);
    }
  }
  panel(a,b,y+d,z,h,i%3?display:lining);
  B(a,y+.227,h-.042,b,y+d,h+.041,cream);
  B(a,y+.196,z-.054,b,y+d,z+.046,oak);
  for(let xx of [a,b])face(v(xx,y+.223,z),Y.scale(d-.221),Z.scale(h-z),side?ash:olive);
  if(attic||i%3===1)B(a+.072,y+.292,z+.214+(h-z)*.242,b-.063,y+.336,t,linen);
  else {
    const sticks=[pine,snow,flame,navy,coral,olive,rose,iron];
    for(let l=0;l<(side?1:2);l++){
      const p=y+.651+l*.315,z0=z+.65+l*.601;
      B(a,p,z0,b,p+.289,z0+.043,oak);
      for(let k=0;k<8;k++){
        const u=div(k,8,a+.029,b-.061),w=(b-a-.112)/8;
        B(u+.005,p+.053,z0+.049,u+w,p+.204,z0+.149+((i+k*7)%5)*.072,sticks[(k+i*2+l)%8]);
      }
    }
  }
}
function entrance(){
  const x0=4.78,x1=9.065,y=.902;
  for(let i=0;i<6;i++){
    const z=steps[i],d=-2.788+i*.331;
    B(x0,d,.172,x1,i===5?1.123:d+.344,z,basement);
    B(x0-.018,d-.03,z-.047,x1+.027,d+.077,z+.017,stone);
  }
  for(let x of [4.838,6.899,9.006]){
    const at=(u,h)=>v(x,u,h+1.171+Math.min(0,Math.max(-.791,(u+1.133)*.483)));
    for(let z of [.184,.949])tube([at(.682,z),at(-1.122,z),at(-2.78,z),at(-2.932,z)],.035,metal,8);
    for(let j=0;j<29;j++){
      const t=div(j,28,-2.847,.631);
      const q=at(t,.931);
      rodZ(x,t,q.z-(j%7?.742:1.06),q.z,.012+(j%7?0:.014),alloy,6);
    }
  }
  B(x0,y,.209,x1,2.882,1.173,basement);
  for(let j=0;j<2;j++){
    const p=div(j,2,x0,x1),q=div(j+1,2,x0,x1),x=(p+q)*.5;
    const a=x-.684,b=x+.682;
    B(p,y,1.17,a,2.882,3.985,sage);
    B(b,y,1.17,q,2.882,3.985,sage);
    frame(a,b,y-.113,1.171,3.945,.109,.224,night);
    frame(a+.098,b-.097,y-.036,1.22,3.528,.095,.153,navy);
    B(a+.156,y+.021,1.268,b-.156,y+.161,1.739,navy);
    frame(a+.233,b-.235,y-.011,1.381,1.681,.024,.083,night);
    panel(a+.165,b-.156,y+.049,1.713,3.471,clear);
    panel(a+.101,b-.106,y+.056,3.532,3.836,matte);
    B(a+.107,y-.041,3.443,b-.101,y+.134,3.541,night);
    const h=x+(j?-.406:.406);
    rodZ(h,y-.144,2.046,2.529,.024,brass,9);
    for(let z of [2.068,2.483])rod(v(h,y-.141,z),v(h,y+.117,z),.018,lead,6);
    B(x-.192,y+.017,2.391,x+.198,y+.044,2.817,flame);
    text('OPEN',x,y+.013,2.71,.328,.082,white);
    B(p,3.144,1.178,q,3.246,3.937,display);
    for(let k=0;k<4;k++){
      const z=1.482+k*.423;
      B(a,2.411,z,b,2.792,z+.077,cedar);
      for(let i=0;i<9;i++){
        const u=a+.081+i*.137;
        B(u,2.551,z+.079,u+.114,2.726,z+.303,[coral,navy,flame,sill,lime][(k+i)%5]);
      }
    }
  }
  B(x0,y,3.904,x1,3.054,4.869,sage);
  const p=v(x0-.093,y-.016,4.667),q=v(x1+.096,y-.016,4.667);
  const a=p.add(v(0,-1.244,-.681)),b=q.add(v(0,-1.244,-.681));
  quad(a,b,q,p,tangerine);
  const soffit=v(0,.006,-.047);
  quad(p.add(soffit),q.add(soffit),b.add(soffit),a.add(soffit),flame);
  quad(a,a.add(soffit),b.add(soffit),b,tangerine);
  quad(a,p,p.add(soffit),a.add(soffit),flame);
  quad(b,b.add(soffit),q.add(soffit),q,flame);
  for(let x of [x0+.126,6.036,7.806,x1-.188])beam(v(x,a.y,a.z-.052),v(x,p.y,p.z-.052),.026,.031,walnut,X);
  for(let x of [5.582,6.85,8.189]){
    B(x-.082,.634,4.824,x+.086,.886,5.038,metal);
    for(let s of [-1,1]){
      const l=v(x+s*.117,.493,4.927),q=v(x+s*.141,.357,4.773);
      rod(v(x,.718,4.92),l,.029,metal,7);
      rod(l,q,.076,dark,9,.107);
      rod(q,q.add(v(0,-.022,-.031)),.085,lamp,9);
    }
  }
  B(a.x,a.y-.016,3.778,b.x,a.y+.034,a.z,flame);
  for(let x of [a.x,b.x]){
    rod(v(x,a.y,a.z),v(x,p.y,p.z),.027,bronze,7);
    rod(v(x,a.y,a.z),v(x,p.y,a.z),.027,bronze,7);
  }
  text('ABOVEGROUNDARTSUPPLIES.COM',6.911,a.y-.031,3.883,3.613,.113,navy);
  // Letter faces run on the slanted fabric with a small outward bias.
  const glyphs={A:[14,17,17,31,17,17],B:[30,17,30,17,17,30],O:[14,17,17,17,17,14],
    V:[17,17,17,17,10,4],E:[31,16,30,16,16,31],G:[15,16,23,17,17,14],
    R:[30,17,30,20,18,17],U:[17,17,17,17,17,14],N:[17,25,21,19,17,17],D:[30,17,17,17,17,30]};
  for(let j=0;j<2;j++){
    const word=j?'GROUND':'ABOVE';
    const dx=j?.0433:.049,dy=.057;
    for(let c=0;c<word.length;c++){
      for(let [t,bits]of glyphs[word[c]].entries())for(let col=0;col<5;col++)if(bits&(1<<(4-col))){
        const h=(j?.461:.829)-t*dy;
        const point=(i,f)=>v(6.934+((c-word.length*.5)*6+i)*dx,a.y+1.244*f-.011,a.z+.681*f+.011);
        quad(point(col,h-dy),point(col+1,h-dy),point(col+1,h),point(col,h),white);
      }
    }
  }
  B(6.761,.678,4.753,7.002,.906,4.928,metal);
  B(6.798,.626,4.714,6.949,.705,4.759,lamp);
  emitter(v(6.932,.077,3.514),4.711,.695,0xffd591);
}
const bronze=new M(0x483929,.472);

function facades(){
  entrance();
  for(let [j,[a,b,d]] of [[0,4.781,0],[4.781,9.065,.902],[9.065,13.426,.319]].entries()){
    const centre=j===1,x=(a+b)/2;
    const c0=x-(centre?1.061:.784),c1=x+(centre?1.061:.784);
    const starts=centre?[5.058]:[1.368,5.058];
    if(!centre)B(a,d,.144,b,2.91,1.368,basement);
    for(let z of starts){
      const t=z+(z<3?2.693:2.596),w=centre?.817:.893;
      let p=a;
      for(let [n,c] of [c0,c1].entries()){
        const l=c-w*.5,r=c+w*.5;
        B(p,d,z,l,d+2.211,t,sage);
        sash(l,r,d,z,t,j*2+n+(z>3?2:0));
        p=r;
      }
      B(p,d,z,b,d+2.228,t,sage);
      for(let k of [0,1]){
        const u=z+(z<3?1.997:1.926)+.141*k;
        B(a,d-.059,u,c0-w*.5-.051,d+.201,u+.088,k?light:coral);
        B(c0+w*.5+.044,d-.054,u,c1-w*.5-.04,d+.214,u+.085,k?light:coral);
        B(c1+w*.5+.055,d-.054,u,b+.033,d+.212,u+.085,k?light:coral);
      }
      if(z<3){
        B(a,d,t,b,d+2.228,5.059,sage);
        for(let c of [c0,c1])sillPanel(c-w*.55,c+w*.55,d,4.331);
      }
    }
    if(centre){
      B(a,d,4.819,b,d+2.225,5.062,sage);
      B(a,d,7.648,b,d+2.316,8.47,sage);
      for(let c of [a+.128,b-.137])rainpipe(c,d-.169,.36,8.647,.056,metal);
      for(let c of [a,b])B(c-.179,.135,.214,c+.129,1.019,8.485,mortar);
    }else{
      B(a,d,7.644,b,d+2.345,8.479,sage);
      B(a,d,8.474,x-.406,d+2.213,9.966,sage);
      B(x+.406,d,8.472,b,d+2.209,9.967,sage);
      sash(x-.406,x+.406,d,8.485,9.925,2+j,true);
      B(x-.41,d,9.915,x+.409,d+1.854,9.971,sage);
      flags(x,d);
    }
    if(!centre)for(let x of [a+.118,b-.116]){
      B(x-.114,d-.079,.627,x+.112,d+.09,9.981,sage);
      rainpipe(x,d-.122,.303,9.842,.047,graphite);
    }
  }
}
function port(a,b,y,z,h,d){
  const x=(a+b)*.5;
  tri(v(a,y,z),v(b,y,z),v(x,y,h),sage);
  for(let side of [-1,1]){
    const left=x+side*((b-a)*.5+.174);
    for(let [s,t,w,g,m]of [[.091,-.218,.171,.201,navy],[.181,-.291,.173,.093,night],[.292,-.33,.086,.124,graphite]])
      beam(v(left,y+t,z+s),v(x,y+t,h+s),w,g,m,Y);
    const p=v(left,y-.353,z+.247),q=v(x,y-.353,h+.265);
    quad(p,q,q.add(Y.scale(d+.353)),p.add(Y.scale(d+.353)),shingle);
    tri(p,q.add(Y.scale(d+.353)),q,shingle);tri(p,p.add(Y.scale(d+.353)),q.add(Y.scale(d+.353)),shingle);
    for(let j=1;j<=10;j++){
      const l=mix(p,q,j/11);
      beam(l,l.add(Y.scale(d+.354)),.019,.031,dark,Z);
    }
    for(let j=0;j<6;j++){
      const t=(j+.15)/6;
      beam(v(x,y-.244,z+.24),v(x+side*(x-a-.139)*t,y-.244,h-.18-t*(h-z-.589)),.068,.081,chartreuse,Y);
    }
    const d0=left-side*.271;
    B(d0-.102,y-.343,z-.299,d0+.114,y+.031,z+.01,olive);
    rod(v(d0,y-.296,z-.197),v(d0,y-.364,z-.197),.086,lime,9);
  }
  B(a-.054,y-.209,z-.041,b+.043,y+.145,z+.168,lime);
  B(a-.06,y-.254,z+.08,b+.067,y+.134,z+.163,chartreuse);
  for(let i=0;i<15;i++){
    const x=div(i+.5,15,a+.113,b-.126);
    B(x-.057,y-.203,z-.197,x+.052,y-.023,z+.028,olive);
    B(x-.071,y-.232,z-.07,x+.075,y-.004,z-.014,lime);
  }
}
function roofs(){
  B(1.463,2.877,.127,11.986,6.187,8.435,mortar);
  B(.073,1.343,8.448,13.351,6.506,9.126,mortar);
  const front=[[0,4.781,0],[9.066,13.43,.32]];
  for(let [a,b,y]of front){
    B(a,y+.033,8.429,a+.106,4.429,9.99,sage);
    B(b-.117,y+.021,8.431,b,4.432,9.988,sage);
    B(a+.061,3.103,8.401,b-.052,4.428,9.986,mortar);
    port(a,b,y,9.952,12.087,4.438-y);
    tri(v(a,4.429,9.952),v(b,4.429,9.952),v((a+b)*.5,4.429,12.101),mortar);
  }
  port(5.393,8.453,1.045,10.007,11.304,2.659);
  for(let j=0;j<2;j++){
    const a=5.513+j*1.397;
    sash(a,a+1.277,1.109,8.528,10.013,1+j,true);
  }
  B(5.291,1.477,8.512,8.532,3.757,10.016,mortar);
  for(let a of [5.321,6.942,8.489])B(a-.089,1.041,8.468,a+.071,2.021,10.018,sage);
  B(5.329,.883,8.387,8.551,1.319,8.557,olive);
  for(let [a,b] of [[0,.303],[4.826,5.349],[8.511,9.002],[13.161,13.425]])B(a,.757,8.374,b,1.66,8.586,navy);
  const x=13.535;
  const e=(x,y,z)=>v(x,y,z);
  for(let [y,t,z,h]of [[.479,4.406,8.491,11.116],[4.406,8.203,11.116,8.468]]){
    quad(e(-.137,y,z),e(x,y,z),e(x,t,h),e(-.137,t,h),shingle);
    for(let i=0;i<19;i++){
      const p=e(-.122,div(i,19,y,t),div(i,19,z,h)+.009);
      beam(p,p.add(X.scale(13.661)),.016,.026,graphite,Z);
    }
  }
  beam(v(-.211,4.406,11.153),v(13.602,4.406,11.153),.146,.176,dark,Z);
  for(let xx of [-.013,13.417])tri(v(xx,.513,8.451),v(xx,8.222,8.47),v(xx,4.413,11.126),sage);
  B(3.536,4.621,9.972,4.258,5.333,11.961,mortar);
  B(3.489,4.592,11.796,4.304,5.382,12.005,sage);
  B(3.518,4.61,12.002,4.266,5.361,12.156,lead);
  flasher(3.893,4.958,12.141,12.445,.118,metal);
}
function returnBay(w,n,level,side){
  const d=level;
  B(0,.031,.119,w,1.271,.868,basement);
  if(!n)B(0,.037,.866,w,1.362,d,sage);
  else{
    const step=w/n;
    for(let i=0;i<n;i++){
      const x0=i*step,x1=x0+step,c=(x0+x1)*.5,l=c-.422,r=c+.422;
      B(x0,.029,.865,l,1.379,d,sage);B(r,.034,.862,x1,1.388,d,sage);
      for(let j=0;j<2;j++){
        const z=j?4.967:1.392,h=j?7.425:3.827;
        if(d<h){
          B(l,.037,4.966,r,1.237,d,mortar);
          break;
        }
        B(l,.031,j?3.822:.857,r,1.271,z,sage);
        sash(l,r,0,z,h,i+j,false,true);
        B(l,.029,h,r,1.268,j?d:4.967,sage);
      }
    }
  }
  for(let z of [3.481,6.926])if(z<d)for(let i=0;i<Math.max(1,n);i++){
    const p=n?w/n:0;
    if(!n)B(0,-.062,z,w,.061,z+.091,light);
    else {
      B(i*p,-.049,z,(i+.5)*p-.47,.079,z+.094,coral);
      B((i+.5)*p+.47,-.046,z,(i+1)*p,.069,z+.092,coral);
    }
  }
  B(-.068,-.121,d-.246,w+.063,.427,d-.094,mortar);
  B(-.082,-.216,d-.101,w+.087,.631,d+.069,navy);
  if(side)rainpipe(.213,-.157,.326,d+.041,.046,graphite);
}
export function artShop(){
  group('74 McCaul / Above Ground · twin gables, art glass and flags');
  place(v(...shop[9]),v(...shopAxis),()=>{facades();roofs();});
  group('74 McCaul / Grange Road and rear stockrooms');
  for(const [i,n] of [[9,1],[10,0],[11,2],[12,0],[13,0],[14,1],[15,0],[16,1],[17,0],[18,1],[19,1],[0,0],[1,1],[2,0],[3,2]]){
    const p=shop[(i+1)%shop.length],q=shop[i],rear=i>=11&&i!==19||i<3;
    span(p,q,w=>returnBay(w+(i===9?.052:0),n,rear?7.886:8.497,n>0));
  }
  const low=[[675.471,-1165.829],[675.535,-1171.371],[674.773,-1171.38],[674.841,-1177.242],
    [675.817,-1177.231],[675.85,-1180.181],[677.031,-1180.167],[677.04,-1180.967],[685.445,-1180.871],
    [685.43,-1179.623],[684.686,-1166.206],[685.441,-1166.194],[685.428,-1165.074],[680.886,-1165.126],
    [680.894,-1165.766]];
  slab(low,7.682,7.814,lead,shingle);
  rim(low,7.812,7.944,.163,metal);
  B(676.341,-1177.612,.14,683.849,-1167.183,7.661,display);
  B(683.512,-1179.583,.19,685.785,-1166.389,8.401,mortar);
  B(682.914,-1171.037,7.851,684.691,-1167.744,8.338,metal);
  B(682.811,-1171.091,8.315,684.792,-1167.674,8.432,lead);
  flasher(681.689,-1177.529,7.789,8.603,.143,zinc);
  flasher(679.922,-1166.57,7.783,8.504,.113,zinc);
}
