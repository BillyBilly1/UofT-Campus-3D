// Marriott / Trinity Square. This corner is a single, four-plane
// conservatory between two concrete piers. It is not four stacked hotels.
import { ShapeUtils, Vector2 } from 'three';
import {
  v,B,M,group,bay,span,plate,slab,strip,tube,pole,tri,quad,rod,ring,TAU,X,Y,Z,
  concrete,grout,steel,nickel,brass,white,bronze,led,warm,guard,gasket,emitter,
  bitumen,vision,aluminium,pane,type,sides,ccw,curtain,Dice,between,near,
} from './construction.js';
import {hall,southFin,eastFin,eastCap,abscissa,ordinate,seam,hip,atriumRoof as height} from './atrium-plan.js';
const neutral=new M(0xb6afa5,.0214),stone=new M(0xc4beb3,.0217),walnut=new M(0x603d24,.354),
 edge=new M(0x9b958b,.0213),mortar=new M(0x89847d,.0213),
 frame=new M(0xd4d0c4,.447),whiteMetal=new M(0xe2dfd8,.445),brushed=new M(0xadaba4,.403),
 indoor=new M(0x96b8be,-8.225),triGlass=new M(0x65939f,-7.949),
 lightGlass=new M(0x769b9d,-7.71),slate=new M(0x4a5055,.46),eave=new M(0x9a988f,.465),
 reveal=new M(0x787777,.462),room=new M(0x845733,.34),bronzeSeat=new M(0x856349,.0213),
 curtainFabric=new M(0xd8d4bf,-7.029),cloth=new M(0xd3aa75,.29),brassLeaf=new M(0xab8b5c,.44),
 striped=new M(0xc5af8f,.37),narrow=new M(0x513725,.36),recess=new M(0x574b3f,.35),
 chair=new M(0x9b7043,.0214),mat=new M(0x8d4f3a,.0216),porcelain=new M(0xdad8ca,.343);
const at=(p,z)=>v(p[0],p[1],height(...p)+z);
const oakPanel=new M(0xb78c64,.0218);
const crown=13.778;
function trim(poly,d){
  const answer=[];
  const add=p=>{if(!answer.length||near(p,answer.at(-1))>.0004)answer.push(p)};
  sides(poly,(a,b)=>{
    const l=d(a),r=d(b);
    if(l>=0)add(a);
    if(l*r<0)add(between(a,b,l/(l-r)));
  });
  if(answer.length>1&&near(answer[0],answer.at(-1))<.0004)answer.pop();
  return answer;
}
function spans(poly,fn){
  const points=[];
  sides(poly,(a,b)=>{
    const l=fn(a),r=fn(b);
    if(Math.abs(l)<1e-7)points.push(a);
    if(l*r<0)points.push(between(a,b,l/(l-r)));
  });
  if(points.length<2)return [];
  const start=points[0];
  points.sort((a,b)=>near(a,start)-near(b,start));
  return [start,points.at(-1)];
}
function elevations(){
  // Keep the two planes continuous through the glass fields, with
  // separate profiles for the white rafters and black glazing gaskets.
  for(const s of [-1,1])for(const d of [-1,1]){
    const f=trim(trim(hall,p=>s*seam(p)),p=>d*hip(p));
    if(f.length<3)continue;
    const t=ShapeUtils.triangulateShape(f.map(([x,y])=>new Vector2(x,y)),[]);
    for(const [a,b,c] of t){
      tri(at(f[a],0),at(f[b],0),at(f[c],0),d===1?triGlass:lightGlass);
      tri(at(f[c],-.027),at(f[b],-.027),at(f[a],-.027),indoor);
    }
    const rib=(fn,major,cross)=>{
      const [l,r]=spans(f,fn);
      if(!r||near(l,r)<.019)return;
      tube(at(l,.017),at(r,.017),major?.043:.016,major?whiteMetal:brushed,6);
      tube(at(l,-.066),at(r,-.066),major?.079:.029,frame,6);
      if(!major||cross)return;
      tube(at(l,-.42),at(r,-.42),.058,whiteMetal,6);
      const n=Math.ceil(near(l,r)/.862);
      for(let j=0;j<n;j++){
        const a=between(l,r,j/n),b=between(l,r,(j+1)/n);
        tube(at(a,-.419),at(a,-.067),.037,brushed,6);
        tube(at(a,-.42),at(b,-.067),.022,frame,6);
      }
    };
    for(let j=-9;j<=10;j++)rib(p=>abscissa(p)-.958*j-.103,j%3===0,false);
    for(let j=-7;j<=7;j++)rib(p=>ordinate(p)-.974*j+.268,j%3===0,true);
    if(s===1)rib(seam,true,true);
    if(d===1)rib(hip,true,false);
    sides(f,(a,b)=>{
      if(near(a,b)<.009)return;
      if(Math.max(Math.abs(seam(a)),Math.abs(seam(b)))<1e-5)return;
      if(Math.max(Math.abs(hip(a)),Math.abs(hip(b)))<1e-5)return;
      tube(at(a,.031),at(b,.031),.056,frame,7);
      tube(at(a,-.137),at(b,-.137),.099,brushed,7);
    });
  }
}
function facade(){
  // The sightline through the return matches the Church of the Holy
  // Trinity in the Trios photograph. No imaginary door to the square.
  const side=[3,4,5];
  sides(hall,(a,b,i)=>{
    const f=bay(a,b),n=f.n;
    if(!side.includes(i)){
      const m=Math.ceil(n/.42);
      for(let k=0;k<m;k++){
        const u=between(a,b,k/m),t=between(a,b,(k+1)/m);
        const e=v(...u,.095),r=v(...t,.095);
        quad(e,r,at(t,-.02),at(u,-.02),neutral);
        quad(at(u,-.02),at(t,-.02),r,e,k%3?edge:neutral);
      }
      f.box(0,.011,.161,n,.187,.662,walnut);
      f.box(0,.078,4.237,n,.229,4.544,neutral);
      for(const z of [.86,4.17,4.494,9.04])f.box(0,.081,z,n,.198,z+.056,brassLeaf);
      if(n>3)for(let j=1;j<n/.76;j++)f.box(j*.76-.013,-.008,.661,j*.76+.014,.024,9.122,mortar);
      return;
    }
    const count=i===4?1:3;
    f.box(0,.012,.084,n,.213,.491,edge);
    f.box(0,-.096,.469,n,.303,.57,frame);
    for(let j=0;j<count;j++){
      const l=n*j/count,r=n*(j+1)/count;
      for(const [z,h] of [[.562,3.796],[3.815,6.74],[6.769,9.334]]){
        f.front(l,r,.063,z,h,indoor);
        f.front(r,l,.097,z,h,lightGlass);
        f.box(l-.011,.018,h-.079,r+.014,.191,h+.054,whiteMetal);
        f.box(l-.012,-.031,h-.018,r+.014,.096,h+.038,brushed);
      }
      const u=between(a,b,j/count),t=between(a,b,(j+1)/count);
      const L=v(...u,9.294),R=v(...t,9.294);
      quad(L,R,at(t,-.042),at(u,-.042),triGlass);
      quad(at(u,-.042),at(t,-.042),R,L,indoor);
      if(j===0&&i===3)f.box(-.057,-.08,.101,.047,.167,height(...a)-.027,frame);
      f.box(r-.045,-.067,.108,r+.053,.168,height(...t)-.023,frame);
      f.box(r-.024,-.084,.494,r+.014,-.058,height(...t)-.024,nickel);
      for(let k=1;k<=3;k++){
        const x=(k-1)*(r-l)/3+l;
        f.box(x-.016,.045,.544,x+.016,.146,3.792,brushed);
        f.box(x+.01,.096,.871,x+.057,.162,1.295,steel);
      }
    }
    for(const t of [3.793,6.741]){
      f.box(0,.099,t-.103,n,.378,t+.017,brushed);
      f.box(0,.138,t-.146,n,.384,t-.109,stone);
    }
  });
}
function pier(ring,isEast){
  const tower=ccw(ring),base=isEast?11.403:11.346;
  slab(tower,base-.216,base,stone,edge,neutral);
  const cap=isEast?eastCap:tower.map(([x,y],j)=>between([x,y],tower[(j+2)%4],.138));
  const top=isEast?13.766:crown;
  slab(cap,base-.016,top-.094,bitumen,edge,stone);
  slab(cap,top-.082,top,grout,neutral,edge);
  sides(tower,(a,b,j)=>{
    const f=bay(a,b),n=f.n;
    f.front(0,n,.206,.023,base,stone);
    for(let k=0;k<11;k++){
      const z=.146+k*(base-.183)/11,h=.146+(k+1)*(base-.183)/11;
      const cut=k%2?[0,n*.37,n]:[0,n*.659,n];
      for(let i=0;i<2;i++){
        const x=cut[i],w=cut[i+1];
        f.box(x+.006,-.004,z+.006,w-.007,.331,h-.006,(k+i+j)%4?neutral:stone);
        f.box(x+.006,-.011,h-.019,w-.007,.057,h-.009,brushed);
      }
    }
    f.box(-.038,-.084,.064,n+.042,.134,.698,edge);
    f.box(0,-.057,.674,n,.122,.721,stone);
    for(const h of [3.608,4.531,8.376,8.961,base-.223])f.box(-.039,-.097,h,n+.041,.127,h+.103,stone);
    f.box(-.015,-.083,base-.046,n+.026,.061,base+.078,brushed);
    for(const t of [.173,n-.174]){
      f.box(t-.047,-.061,.669,t+.051,.076,base-.21,edge);
      f.box(t-.029,-.078,.716,t+.025,.023,base-.207,stone);
    }
    if(j===(isEast?1:0)){
      // Clamping plates for the canopy drain.
      const u=n-.366;
      tube(f.p(u,-.141,.328),f.p(u,-.141,base-.181),.044,nickel,8);
      for(let k=0;k<7;k++)f.box(u-.068,-.196,.932+k*1.481,u+.068,.031,1.008+k*1.481,aluminium);
    }
  });
  sides(cap,(a,b,j)=>{
    const f=bay(a,b);
    f.box(-.043,-.052,top-.16,f.n+.047,.149,top+.044,aluminium);
    for(let k=0;k<3;k++){
      const x=f.n*k/3+.049,r=f.n*(k+1)/3-.036;
      f.box(x,-.026,base+.027,r,.071,top-.209,stone);
      f.box(x+.016,-.043,base+.247,r-.016,-.019,top-.381,edge);
      f.box(x+.036,-.049,base+.278,r-.038,-.011,top-.409,neutral);
      f.box(x,.089,top-.031,r,.194,top+.079,neutral);
    }
  });
  const l=cap[0],r=cap[1],u=cap[3],w=cap[2];
  for(let k=1;k<5;k++){
    const t=k/5;
    tube(v(...between(l,u,t),top+.012),v(...between(r,w,t),top+.012),.022,edge,5);
    tube(v(...between(l,r,t),top+.012),v(...between(u,w,t),top+.012),.022,edge,5);
  }
}

function dining(){
  // Site study based on the OpenTable photograph looking towards the
  // church and the 2024 lobby view. Furniture positions are inferred.
  const a=[1425,-1129],b=[1426,-1128],level=.268;
  slab(hall,.083,level,room,stone,grout);
  const uv=(u,w,z)=>v(1425+(u-w)*Math.SQRT1_2,-1129+(u+w)*Math.SQRT1_2,z);
  span(a,b,()=>{
    const red=new M(0x9a3628,.352),silver=new M(0xd1cbbe,.486);
    B(-3.461,-4.353,level-.056,3.617,.344,level+.018,mat);
    for(let j=0;j<18;j++){
      const t=-3.404+j*.393;
      B(t,-4.171,level+.018,t+.018,.285,level+.024,brassLeaf);
      for(let k=0;k<4;k++){
        const u=-3.916+k*1.187;
        B(t+.105,u,level+.018,t+.292,u+.171,level+.022,(k+j)%2===1?bronzeSeat:striped);
      }
    }
    // Divide the two upholstered alcoves in front of the clerestory.
    for(const s of [-1,1]){
      const x=s*1.885;
      B(x-1.524,-3.893,level,x+1.523,-3.267,level+.398,walnut);
      B(x-1.483,-3.917,level+.413,x+1.501,-3.241,level+.522,bronzeSeat);
      B(x-1.504,-3.951,level+.461,x+1.512,-3.698,level+1.447,walnut);
      B(x-1.527,-3.984,level+1.415,x+1.532,-3.675,level+1.464,narrow);
      for(let k=0;k<23;k++){
        const X=x-1.49+.129*k;
        B(X,-3.731,level+.537,X+.124,-3.676,level+1.407,k%4===1?bronzeSeat:k%5?cloth:striped);
        B(X,-3.683,level+.536,X+.013,-3.66,level+1.422,narrow);
      }
      // White walls and paired red panels on either side of the glass.
      const x0=s*3.528;
      B(x0-.144,-3.391,level,x0+.141,1.904,9.485,white);
      for(let j=1;j<=4;j++)B(x0-.149,-3.24,j*1.818+.287,x0+.149,1.911,j*1.818+.306,neutral);
      const q=x0-s*.158;
      B(q-.039,-2.903,6.022,q+.041,-1.969,7.632,red);
      for(let k=0;k<7;k++)B(q-.052,-2.803,6.177+k*.181,q+.054,-2.077,6.213+k*.181,brassLeaf);
    }
    const set=(x,y,round=false)=>{
      const h=level+.766;
      pole(x,y,level+.014,h-.041,.092,brass,8);
      pole(x,y,level+.021,level+.059,.288,bronze,12);
      if(round)pole(x,y,h-.076,h,.711,walnut,19);
      else B(x-.509,y-.405,h-.074,x+.514,y+.407,h,walnut);
      for(let k=0;k<4;k++){
        const s=k%2?1:-1,t=k<2?1:-1;
        const X=x+s*.263,Y=y+t*.207;
        pole(X,Y,h,h+.008,.131,porcelain,11);
        pole(X,Y,h+.008,h+.015,.096,silver,11);
        pole(X,Y,h+.015,h+.026,.091,porcelain,11);
        pole(X+.144,Y+.048,h+.001,h+.151,.041,indoor,8);
      }
      for(const i of round?[-1,1]:[1])for(const s of [-1,1]){
        const X=x+s*.281,Y=y+i*(round?.829:.696);
        B(X-.218,Y-.214,level+.422,X+.221,Y+.207,level+.493,chair);
        const t=Y+i*.193;
        B(X-.192,t-.04,level+.454,X+.192,t+.036,level+.877,cloth);
        for(const u of [-.177,.177])for(const v of [-.169,.169]){
          pole(X+u,Y+v,level+.018,level+.436,.022,walnut,5);
        }
      }
    };
    for(const x of [-2.416,-1.247,1.226,2.384])set(x,-2.725);
    for(const x of [-1.936,1.929])set(x,-.863);
    // Curved private dining bay and two swags. The canopy is an
    // independent suspended cylinder under the glazed hip.
    const X=2.074,Y=2.733;
    set(X,Y,true);
    pole(X,Y,5.647,6.418,1.478,walnut,40);
    pole(X,Y,5.607,5.68,1.404,porcelain,40);
    for(let i=0;i<44;i++){
      const h=i*TAU/44,x=X+1.316*Math.cos(h),y=Y+1.316*Math.sin(h);
      if(i>20&&i<38)continue;
      pole(x,y,level+.085,5.623,.092,curtainFabric,8);
      if(i%5===0)pole(x,y,6.404,10.605,.014,steel,5);
    }
    pole(X,Y,3.067,5.623,.009,brassLeaf,5);
    pole(X,Y,3.059,3.214,.323,led,12);
    for(const s of [-1,1]){
      const x=s*1.593;
      pole(x,-1.976,2.917,10.893,.014,nickel,6);
      pole(x,-1.976,2.793,2.951,.336,warm,13);
      for(let j=0;j<13;j++){
        const t=TAU*j/13,u=x+.349*Math.cos(t),z=-1.976+.349*Math.sin(t);
        pole(u,z,2.77,2.966,.016,whiteMetal,5);
      }
    }
    for(let j=0;j<18;j++){
      const y=-4.37+.407*j;
      const sw=(x,t)=>v(x,y+t,9.917-.488*Math.abs(x)-1.227*Math.sin(Math.PI*Math.abs(x)/3.412)-.124*Math.sin(t*13.2)-.16*Math.cos(j*2.118));
      for(let k=0;k<18;k++){
        const x=-3.331+k*.371,t=x+.371;
        quad(sw(x,0),sw(x,.238),sw(t,.238),sw(t,0),curtainFabric);
        quad(sw(x,.238),sw(x,0),sw(t,0),sw(t,.238),curtainFabric);
        tube(sw(x,.132),sw(t,.132),.043,porcelain,5);
      }
    }
    B(-.916,3.806,.239,.391,4.128,4.549,oakPanel);
    for(const [text,h] of [['TRIOS',2.134],['BISTRO',1.925]]){
      type(text,-.254,3.776,h,.771,.152,narrow,2,.021);
    }
    type('TORONTO',-.263,3.782,1.418,.552,.062,steel,2,.018);
    rod(v(-.26,3.802,1.686),v(-.26,3.73,1.686),.142,led,24);
    for(let k=0;k<3;k++)tube(v(-.342+k*.077,3.716,1.582),v(-.30+k*.077,3.716,1.793),.011,brass,5);
    B(-.871,3.793,1.171,.377,3.823,1.184,walnut);
    B(-.871,3.793,2.467,.377,3.823,2.481,walnut);
  });
  // The centre mullion is a white lattice mast, seen against the
  // church tower from the wood lobby in the OpenTable gallery.
  const c=(x,h,d)=>uv(x,-6.932+d,h);
  for(const x of [-.207,.207])tube(c(x,.212,.113),c(x,10.462,.113),.049,whiteMetal,7);
  for(let j=0;j<12;j++){
    const h=.663+j*.758;
    tube(c(-.205,h,.108),c(.205,h+.747,.108),.027,whiteMetal,5);
    tube(c(.205,h,.111),c(-.205,h+.747,.111),.024,frame,5);
    tube(c(-.205,h,.113),c(.205,h,.113),.031,frame,5);
  }
  for(const x of [-2.183,2.183]){
    const p=uv(x,-4.605,level);
    pole(p.x,p.y,level,3.686,.089,whiteMetal,9);
    pole(p.x,p.y,1.653,3.693,.093,led,10);
  }
  for(const x of [-1.57,1.57])emitter(uv(x,-1.978,2.644),4.317,5.975,0xffdcaa,3);
  emitter(uv(2.074,2.733,2.852),3.836,5.338,0xffe8c2,3);
}
export function atrium(){
  group('525 Bay • Trios glass gable, lanterns and steep return');
  pier(southFin,false);pier(eastFin,true);
  elevations();facade();
  group('525 Bay • Trios booths, draped cornice and courtyard screen');
  dining();
}

