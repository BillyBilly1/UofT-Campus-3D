// 2 Howland, against the east wall of 442 Bloor. The Victory Cafe deck
// is on the other side of the street. No master random stream consumed.
import {B,v,quad,rod,tri,lead,zinc,ash} from '../bloor/detail.js';
import {colour,bar} from './shop-millwork.js';
import {howlandDeck as deck} from '../../../../simulation/campus/howland-park.js';

const rock=[0x3b3839,0x4a4041,0x463f42,0x554b4d,0x393537,0x514648].map(c=>colour(c,.0216));
const honed=colour(0x726b6a,.0216),stoneTop=colour(0x887d78,.0216),earth=colour(0x504035,.0219);
const board=[0x927866,0x8b7363,0x927c6d,0x867060,0x796459].map(c=>colour(c,.0218));
const tiles=[0x837e79,0x787572,0x999189,0xb5aa97,0x90887f].map(c=>colour(c,.0214));
const foliage=[0x537040,0x66783b,0x7c8b47,0x859040,0x395a34,0x6b7d38].map(c=>colour(c,.0219));
const petals=[0xdfab3a,0xd4c5b4,0xbd7498,0xc09bbe].map(c=>colour(c,.0219));
const disk=colour(0x93502c), joint=colour(0x453d37,.0218);
const hash=i=>.5+.5*Math.sin(i*14.717+1.925*Math.cos(i*8.17));

// Cut each outer hexagon at the paving edge and the existing cast grille.
function paving(){
  const {left:l,right:r,start:s,wood:t,grate:[a,,b,c]}=deck;
  B(l,s,.112,a,c,.201,joint);B(b,s,.112,r,c,.201,joint);
  B(l,c,.112,r,t,.201,joint);
  function clip(points,k,limit,sign){
    const poly=[];
    for(let i=0;i<points.length;i++){
      const p=points[i],q=points[(i+1)%points.length];
      const inside=(p[k]-limit)*sign>=0,other=(q[k]-limit)*sign>=0;
      if(inside)poly.push(p);
      if(inside!==other){
        const f=(limit-p[k])/(q[k]-p[k]);
        poly.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]);
      }
    }
    return poly;
  }
  for(let i=0;i<32;i++)for(let j=-1;j<12;j++){
    const x=l+.016+i*.1695,y=s+.042+.19572*(j+(i%2)*.5);
    const hex=Array.from({length:6},(_,k)=>[x+.1107*Math.cos(k*Math.PI/3),y+.1107*Math.sin(k*Math.PI/3)]);
    const m=tiles[(i*37+j*13+57+i*j)%5];
    for(const [u,w,q,h] of [[l,a,s,c],[b,r,s,c],[l,r,c,t]]){
      if(x<u-.112||x>w+.112||y<q-.097||y>h+.097)continue;
      let poly=clip(clip(clip(clip(hex,0,u,1),0,w,-1),1,q,1),1,h,-1);
      if(poly.length<3)continue;
      const p=poly.map(([a,b])=>v(a,b,.209));
      for(let k=1;k<p.length-1;k++){
        if(p[k].sub(p[0]).cross(p[k+1].sub(p[0])).len()>1e-7)tri(p[0],p[k],p[k+1],m);
      }
    }
  }
}

// Survey photo shows a single carved block with an angled, smooth seat.
// Underface, rough cheeks and outboard arm rests catch the grazing light.
function granite(){
  const {seat:[x,y],angle:a}=deck;
  const p=(u,d,z)=>v(x+Math.sin(a)*u+Math.cos(a)*d,y+Math.cos(a)*u-Math.sin(a)*d,z);
  // Surface traversed from east lower edge up and over the seat to the
  // west lower edge. The two solid ends are separate from the recess.
  const sections=[[-1.116,.82,1.038],[-1.006,.97,1.098],[-.866,1.04,1.114],
    [-.728,1,1.119],[.031,1,1.149],[.727,1,1.127],[.884,.99,1.138],[1.014,.94,1.104],[1.098,.74,1.034]];
  const cuts=sections.map(([u,f,h],i)=>{
    const arm=i<3||i>5,d=f*.47;
    return [p(u,d*.7,.218),p(u,d*(.9+.12*hash(i)),.411+hash(i)*.071),
      p(u,d,.606+.012*hash(i)),p(u,d-.037,arm?h-.138:.656),
      p(u,-.135,arm?h-.062:.646),p(u,-.282,h-.054),
      p(u,-.351,h),p(u,-d,h-.108),p(u,-d*.94,.503+.079*hash(i)),p(u,-d*.75,.218)];
  });
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i];
    for(let j=0;j<a.length;j++){
      const k=(j+1)%a.length,smooth=i>=3&&i<=6&&j>=3&&j<=5;
      const m=smooth?(j===3?stoneTop:honed):rock[(j*3+i)%6];
      tri(a[j],b[j],b[k],m);
      tri(a[j],b[k],a[k],smooth?m:rock[(j+3*i)%6]);
    }
  }
  for(const i of [0,8]){
    const cap=cuts[i],mid=p(sections[i][0],-.052,.593);
    for(let j=0;j<cap.length;j++){
      const k=(j+1)%cap.length;
      tri(mid,cap[i? k:j],cap[i? j:k],rock[(i+j)%6]);
    }
  }
  // Short irregular mineral flecks on the exposed toe, kept flush to
  // the corresponding face by interpolation between its three corners.
  for(let i=1;i<cuts.length;i++)for(let j=0;j<11;j++){
    const base=cuts[i-1][1],b=cuts[i][1].sub(base),c=cuts[i][2].sub(base);
    const u=.052+hash(i*11+j)*.52,w=.04+hash(j*7+i)*(.73-u);
    const q=base.add(b.scale(u)).add(c.scale(w)).add(v(.0019,-.0003,0));
    tri(q,q.add(b.scale(.035)),q.add(c.scale(.043)),rock[(j+i)%6]);
  }
}

function terrace(){
  const {left,right,wood,end,bed}=deck;
  B(left,wood,.117,right,end,.207,joint);
  // Run the long planks along Howland. End joints are staggered. Clip
  // each run at the planted opening, leaving the through walk at the wall.
  for(let i=0;i<39;i++){
    const l=left+(right-left)*i/39+.002,r=left+(right-left)*(i+1)/39-.002,x=(l+r)/2;
    const limits=[];
    for(let j=0;j<bed.length;j++){
      const [a,b]=bed[j],[c,d]=bed[(j+1)%bed.length];
      if((x>=a)!==(x>=c))limits.push(b+(x-a)*(d-b)/(c-a));
    }
    limits.sort((a,b)=>a-b);
    for(const [s,t]of limits.length?[[wood,limits[0]],[limits[1],end]]:[[wood,end]]){
      let y=s;
      for(let j=0;y<t-.01;j++){
        const z=Math.min(t,y+2.846+.439*((3*i+j)%4)+hash(i+j)*.554);
        B(l,y,.2,r,z-.003,.218,board[(i+j*3)%5]);
        if(z-y>.238)for(const h of [y+.048,z-.051]){
          B(l+.026,h,.218,l+.033,h+.007,.219,lead);
          B(r-.032,h,.218,r-.025,h+.007,.219,lead);
        }
        y=z;
      }
    }
  }
  for(const y of [wood+.016,end-.017])B(left,y-.014,.205,right,y+.015,.223,zinc);
  B(right-.044,wood,.171,right,end,.223,lead);
  for(let j=0;j<bed.length;j++){
    const [a,b]=bed[j],[c,d]=bed[(j+1)%bed.length];
    tri(v(-288.5,651,.232),v(a,b,.232),v(c,d,.232),earth);
    rod(v(a,b,.234),v(c,d,.234),.035,lead,6);
  }
  // A flush recessed pathway light near the approach to the stone.
  bar(-286.508,643.982,.214,.016,.096,zinc,14);
  bar(-286.508,643.982,.229,.004,.074,ash,14);
}

function tuft(x,y,z,k){
  const pt=(d,a,h)=>v(x+d*Math.cos(a),y+d*Math.sin(a),.229+h);
  const t=hash(k)*6.28;
  for(let i=0;i<12;i++){
    const a=t+i*2.4,m=foliage[(k+i)%6],h=z*(.58+hash(i+k*7)*.33);
    const u=pt(.032,a,.002),b=pt(.086,a-.215,h*.572),c=pt(.086,a+.215,h*.572);
    const tip=pt(.161+.132*hash(k*11+i),a,h*(i%2?.79:1.03));
    const mid=pt(.072,a,h*.671);
    tri(u,b,mid,m);tri(u,mid,c,foliage[(k+i+1)%6]);
    tri(mid,b,tip,m);tri(mid,tip,c,foliage[(k+i+1)%6]);
  }
  if(k%3===1)return;
  const tip=pt(.065,t,z);
  rod(pt(.013,t,.001),tip,.004,foliage[k%6],4);
  const m=petals[Math.floor(k/9)%4];
  for(let j=0;j<8;j++){
    const a=t+j*.785398;
    const p=(d,s,h)=>tip.add(v(d*Math.cos(a+s),d*Math.sin(a+s),h));
    quad(tip,p(.035,-.286,.013),p(.052,0,.008),p(.035,.286,.013),m);
  }
  rod(tip,tip.add(v(0,0,.022)),.017,disk,6,.008);
}
function planting(){
  for(let i=0;i<24;i++)for(let j=0;j<5;j++){
    const k=i*5+j,x=-289.329+j*.345+.087*hash(k+369),y=646.21+i*.419+.269*hash(k*2);
    if(x> -288.5&&y<646.602)continue;
    const h=.239+.24*hash(k*7)+(j===2?.311:j===3?.204:.023);
    tuft(x,y,h,k);
  }
}

export function howlandPark(){
  paving();
  terrace();
  granite();
  planting();
}
