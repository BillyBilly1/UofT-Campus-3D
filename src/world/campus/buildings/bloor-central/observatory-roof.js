// 315 Bloor. The two half-hips and five intersecting gables follow the
// 2015 and 2024 aerials. The west ridge terminates at the raised rooflight.
// Coordinates are in the municipal frame rather than the tilted facade.
import { M,B,v,rod,tri,quad,group,place,glazing,plate,perimeter,X,Y,lead,zinc } from './fittings.js';
import { flue } from '../flues.js';
import { boxSection } from '../quad/core/sport.js';
const bed=new M(0x663b2d,.0212),tile=new M(0x92503b,.27),bead=new M(0xad6042,.26),
  cap=new M(0xbfb7a6,.36),sand=new M(0xb49f7d,.0227),shell=new M(0x9d896d,.0212),
  tin=new M(0xd6d6cd,.34),copper=new M(0x618479,.43),dark=new M(0x644e40,.36),
  seam=new M(0x5d3a2c,.27),orange=new M(0xbb7649,.0212),stone=new M(0xb8a989,.0212),
  iron=new M(0x424143,.44),felt=new M(0x948e83,.0213),wood=new M(0x977c5b,.0218),glazingBar=glazing(-6);
const x0=542.569,x1=570.86,y0=584.477,y1=603.971,z0=11.804,H=15.466;
const mid=594.2,l=551.894,r=561.467;
const face=(a,b,c,d,m)=>b.sub(a).cross(c.sub(a)).z>0?quad(a,b,c,d,m):quad(d,c,b,a,m);
const interp=(a,b,t)=>a.add(b.sub(a).scale(t));
function tiles(a,b,c,d,n,w){
  // Tile rows follow each full pitch. In the hips two roll courses
  // terminate on a diagonal cap instead of crossing the next pitch.
  if(c.sub(d).len()<.002)tri(a,b,c,tile);
  else face(a,b,c,d,tile);
  if(w===0)return;
  for(let j=0;j<n;j++){
    const t=(j+.116)/n;
    const p=interp(a,d,t).add(v(0,0,.014)),q=interp(b,c,t).add(v(0,0,.014));
    if(q.sub(p).len()>.081)rod(p,q,.024,bed,4);
  }
  const s=b.sub(a).unit();
  const along=q=>(q.x-a.x)*s.x+(q.y-a.y)*s.y+(q.z-a.z)*s.z;
  const A=along(d),B0=b.sub(a).len(),C=along(c);
  const pairs=Math.round(B0/w);
  for(let k=0;k<pairs;k++){
    const u=B0*(k+.5)/pairs;
    const t=u<A?u/A:u>C?(B0-u)/(B0-C):1;
    const top=interp(a,d,t);
    const p=a.add(s.scale(u)).add(v(0,0,.018)),q=top.add(s.scale(u-t*A)).add(v(0,0,.018));
    if(q.sub(p).len()>.066)rod(p,q,.036,bead,5);
  }
}
function ridge(p,q,hip=false){
  boxSection(p,q,.075,.153,hip?bed:dark);
  const n=Math.ceil(q.sub(p).len()/.324);
  for(let j=0;j<n;j++)rod(interp(p,q,j/n),interp(p,q,(j+1.04)/n),.089,hip?bead:tile,8,.071);
}
function sky(){
  const outer=(mid-y0),a=552.059,b=561.242,t=mid-1.559;
  // The sloping glass replaces the strip directly south of the ridge.
  // The raised curb has six paired lights, a central crossbar and a
  // clear well down to the ceiling of the conference space below.
  const z=y=>H-(mid-y)*(H-z0)/outer;
  const k=(x,y,d)=>v(x,y,z(y)+d);
  const g=[a,a+(b-a)/6,a+2*(b-a)/6,(a+b)/2,a+4*(b-a)/6,a+5*(b-a)/6,b];
  for(const x of g){
    boxSection(k(x,t,.139),k(x,mid,.139),.226,.073,tin);
    boxSection(k(x,t,.281),k(x,mid,.281),.051,.119,cap);
    if(x!==a&&x!==b)boxSection(k(x,t,-.038),k(x,mid,-.038),.139,.048,dark);
  }
  const p=[t,t+.471,t+.978,mid];
  for(const y of p){
    const heavy=y===t||y===mid;
    boxSection(k(a-.048,y,heavy?.123:.221),k(b+.05,y,heavy?.123:.221),heavy?.317:.061,heavy?.139:.047,heavy?tin:zinc);
  }
  for(let j=0;j<6;j++)for(let i=0;i<3;i++){
    const x=g[j],y=p[i],s=g[j+1],u=p[i+1];
    quad(k(x,y,.212),k(s,y,.212),k(s,u,.212),k(x,u,.212),glazingBar);
  }
  for(const x of [a,b]){
    B(x-.054,t,13.154,x+.064,mid,14.917,sand);
    quad(k(x,mid,.061),k(x,t,.061),v(x,t,14.699),v(x,mid,14.701),wood);
    quad(k(x,t,.061),k(x,mid,.061),v(x,mid,14.701),v(x,t,14.699),wood);
  }
  B(a,t-.142,12.116,b,t,14.983,shell);
  B(a,mid,12.051,b,mid+.139,15.425,sand);
  for(let j=0;j<6;j++){
    const x=(g[j]+g[j+1])/2;
    B(x-.657,t+.064,11.74,x+.657,mid-.063,11.942,wood);
  }
  const h=z(t),u=(t-y0)/outer;
  const xL=x0+(l-x0)*u,xR=x1+(r-x1)*u;
  tiles(v(x0,y0,z0),v(x1,y0,z0),v(xR,t,h),v(xL,t,h),35,.202);
  tiles(v(xL,t,h),v(a,t,h),v(a,mid,H),v(l,mid,H),7,.209);
  tiles(v(b,t,h),v(xR,t,h),v(r,mid,H),v(b,mid,H),7,.209);
}
function cross(x,y,w,z,h,to,stoneFace,shut=false){
  const point=(x0,y0,z0)=>v(x+x0,y+y0,z0);
  const p=point(0,0,h),q=point(0,to,h);
  const e=stoneFace?1.485:.363;
  for(const s of [-1,1]){
    const a=point(s*w,0,z),b=point(s*w,e,z);
    const c=point(0,to,h);
    // Draw the triangular cheek back to the intersection, not a vertical
    // slab stretching through the roof farther down the slope.
    const k=point(s*w,e,11.742),m=point(s*w,0,11.742);
    quad(m,k,b,a,sand);quad(a,b,k,m,sand);
    tiles(a,b,c,p,Math.ceil(w/.19),0);
    const n=Math.ceil(w/.21);
    for(let j=0;j<n;j++){
      const t=(j+.22)/n;
      const u=interp(a,p,t).add(v(0,0,.015)),v0=interp(b,q,t).add(v(0,0,.015));
      rod(u,v0,.025,bed,4);
    }
    for(let j=0;j<Math.floor(to/.197);j++){
      const along=.11+j*.197,k=Math.max(0,(along-e)/(to-e));
      const a0=point((1-k)*w*s,along,z+(h-z)*k+.019);
      rod(a0,point(0,along,h+.019),.033,tile,5);
    }
    boxSection(b.add(v(0,0,.045)),c.add(v(0,0,.045)),.074,.269,copper);
    boxSection(a.add(v(0,0,.025)),p.add(v(0,0,.025)),.089,.16,stoneFace?dark:lead);
  }
  ridge(p,q);
  if(stoneFace)return;
  const m=point(-w,0,z),n=point(w,0,z);
  tri(m,n,p,sand);
  B(x-w,y-.011,11.798,x+w,y+.193,z+.02,stone);
  const W=w*.691;
  B(x-W,y-.053,11.896,x+W,y+.046,z+.149,dark);
  for(let u=11.942;u<z+.152;u+=.099)B(x-W,y-.082,u,x+W,y-.027,u+.029,shut?lead:shell);
  for(const u of [-W,0,W])B(x+u-.036,y-.101,11.887,x+u+.031,y-.006,z+.19,shut?zinc:stone);
  B(x-W-.121,y-.142,11.833,x+W+.121,y+.162,11.934,lead);
}
function chimney(x,y,z,angle,wide){
  place(v(x,y),v(Math.cos(angle),Math.sin(angle)),()=>{
    const w=wide?.855:.766,h=wide?.471:.517;
    B(-w,-h,12.765,w,h,z-.063,shell);
    for(let j=0;j<14;j++){
      const b=z-2.326+.161*j;
      for(const t of [-1,1]){
        B(-w-.021,t*(h-.034),b,w+.022,t*(h+.038),b+.149,j%3?stone:sand);
        B(t*(w-.015),-h,b,t*(w+.037),h,b+.149,j%3?stone:shell);
        B((j%2?-.29:.141),t*(h+.042),b,(j%2?-.273:.156),t*(h+.031),b+.149,dark);
      }
    }
    B(-w-.092,-h-.091,z-.216,w+.09,h+.092,z-.131,stone);
    for(let j=0;j<6;j++)for(const s of [-1,1]){
      const u=(j-2.5)*w*.354;
      B(u-.059,s*h,z-.126,u+.061,s*(h+.134),z+.032,shell);
    }
    B(-w-.134,-h-.137,z-.014,w+.134,h+.137,z+.122,sand);
    B(-w-.103,-h-.118,z+.118,w+.104,h+.116,z+.164,lead);
    for(const u of wide?[-.526,0,.526]:[-.391,.391]){
      flue(u,.033,z+.154,wide?.535:.467,.161,{material:bed,rim:orange,sides:10});
    }
  });
}
export function roof(){
  group('气象局陶瓦顶、采光带与烟道 · Meteorological office clay roofs, rooflight and flues');
  const a=v(x0,y0,z0),b=v(x1,y0,z0),c=v(x1,y1,z0),d=v(x0,y1,z0);
  const p=v(l,mid,H),q=v(r,mid,H);
  sky();
  tiles(b,c,q,q,39,.206);tiles(d,a,p,p,39,.205);
  const east=interp(c,q,.061),west=interp(d,p,.061);
  const cut=(x,t)=>v(x,t?east.y:y1,t?east.z:z0);
  tiles(c,cut(559.521,false),cut(559.521,true),east,3,.203);
  tiles(cut(553.833,false),d,west,cut(553.833,true),3,.203);
  tiles(east,west,p,q,39,.203);
  for(const [m,n] of [[a,p],[b,q],[c,q],[d,p]])ridge(m,n,true);
  ridge(p,q);
  place(v(556.69,603.677),v(-1,0),()=>cross(0,0,2.961,12.445,14.914,8.153,true));
  place(v(542.938,594.209),v(0,-1),()=>cross(0,0,2.054,12.038,13.366,3.631,false,true));
  cross(549.733,584.915,1.163,12.162,13.129,3.233,false,true);
  cross(556.811,584.893,2.64,12.219,13.649,4.618,false);
  cross(564.584,584.694,1.204,12.113,13.022,3.206,false,true);
  chimney(558.493,589.264,15.734,Math.PI/2,true);
  chimney(564.741,595.715,16.205,0,true);
  for(const [x,y,h] of [[545.407,596.825,12.981],[557.964,595.879,15.008],[557.913,591.781,14.731]]){
    B(x-.157,y-.151,h-.287,x+.164,y+.176,h+.109,lead);
    flue(x,y,h+.086,.261,.09,{metal:true});
  }
  // Short, white service connector separates the east hip from the
  // circular observatory. Western service run meets Wood Tower's throat.
  for(const [x,y,b,d,h] of [[564.521,592.768,568.349,595.618,14.802],[551.028,584.684,552.955,590.282,14.88]]){
    B(x,y,12.062,b,d,h,cap);
    B(x-.106,y-.104,h-.182,b+.108,d+.106,h+.009,zinc);
    B(x-.038,y-.052,h+.004,b+.052,d+.047,h+.059,tin);
    for(let u=y+.862;u<d-.067;u+=.872)B(x+.011,u,h+.049,b-.013,u+.012,h+.068,cap);
  }
}
