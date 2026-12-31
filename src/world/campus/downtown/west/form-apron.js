// FORM · the three skew-ended timber seat beds and independent
// double flat luminaires are visible from both sides of Stephanie.
import {M,B,X,Y,Z,v,div,pi,tau,mix,rod,rodZ,quad,tri,frame,
       plate,slab,rim,place,group,text,beam,tube,emitter} from './craft.js';
import {formOrigin,formAxis,formLanterns,treeBeds10,retailRail,eastBoxes} from './form-plan.js';
import * as c from './form-materials.js';
import {leaflet} from './shrubs.js';
const spruce=new M(0x946949,.0218),ash=new M(0x996b53,.0218),
  end=new M(0x7a5438,.0218),sienna=new M(0xa87d63,.0218),
  cut=new M(0x907155,.0218),grey=new M(0x8f7462,.0218),
  steel=new M(0x858182,.38),umber=new M(0x494440,.0218),
  mat=new M(0x2a2e34,.373),soil=new M(0x896348,.0217),
  dark=new M(0x272a2d,.324),wax=new M(0xe4e2d9,.356),
  strip=new M(0xc3bcb0,.0213),damp=new M(0x695b4f,.0213),
  paving=new M(0x837772,.0212),band=new M(0x8c8783,.0213);
const grains=[spruce,ash,sienna,cut,ash,grey,end];
function seat(l,u,y,t,z,across){
  B(l+.014,y+.014,.204,u-.013,t-.012,z-.098,c.walk);
  B(l+.026,y+.027,z-.103,u-.026,t-.028,z-.059,umber);
  const n=Math.max(1,Math.round((across?u-l:t-y)/.129));
  for(let i=0;i<n;i++){
    const x=across?div(i,n,l,u):l,right=across?div(i+1,n,l,u):u,
      a=across?y:div(i,n,y,t),b=across?t:div(i+1,n,y,t);
    B(x+.003,a+.003,z-.083,right-.004,b-.004,z,grains[(i*11+3)%grains.length]);
    if(i%3===0){
      const px=across?(x+right)*.5:l+.077,py=across?y+.089:(a+b)*.5;
      rodZ(px,py,z-.002,z+.002,.006,steel,5);
    }
  }
}
function planter(ring,id){
  const lo=ring[0][0],hi=ring[3][0],end=ring[4][1];
  const low=[.512,.538,.56][id];
  const p=ring.map(([x,y])=>[x*.938+(lo+hi)*.031,y*.953+.061]);
  slab(ring,.179,low,steel,c.sill);
  plate(p,low+.005,soil);
  rim(ring,low-.021,low+.024,.032,steel);
  for(let j=0;j<43;j++){
    const s=Math.sin(j*12.638+id),x=div((j*13)%43,44,lo+.362,hi-.304),y=.001+(j%7)/7*(end-.66)+.072*s;
    const q=v(x,y,low+.009),a=v(.04,.018*s,.003),b=v(.01,.014,.001);
    tri(q.sub(a),q.add(a),q.add(b),j%3?damp:cut);
  }
  // The metal end cap wraps under the wooden return. Keep the front
  // metre low enough for the diagonal route past the bicycle hoops.
  const z=.735+.019*id;
  seat(lo-.017,hi+.016,end-.471,end+.013,z,true);
  seat(lo-.012,lo+.438,.814,end-.466,z,false);
  seat(hi-.438,hi+.01,.932,end-.467,z,false);
  for(let x of [lo+.178,hi-.228]){
    B(x-.067,end+.007,z-.326,x+.072,end+.027,z-.171,c.edge);
    B(x-.048,end+.019,z-.297,x+.056,end+.033,z-.197,c.paper);
  }
}
function lamp(x,y,i){
  const h=2.903+(i%2)*.023;
  B(x-.084,y-.081,.185,x+.084,y+.079,.263,c.base);
  B(x-.054,y-.058,.251,x+.054,y+.058,h,mat);
  B(x-.056,y-.059,h-.029,x+.056,y+.061,h+.019,c.graphite);
  for(let s of [-1,1]){
    const p=(a,b,z)=>v(x+a*s,y+b*s,z);
    const a=p(.124,-.111,h-.139),b=p(.621,-.166,h-.139),
      d=p(.124,.111,h-.139),e=p(.621,.166,h-.139),
      peak=p(.353,0,h-.042);
    B(Math.min(x,x+s*.281),y-.033,h-.101,Math.max(x,x+s*.281),y+.033,h-.046,c.black);
    quad(d,e,b,a,mat);
    for(let [u,t]of [[a,b],[b,e],[e,d],[d,a]])tri(u,t,peak,c.graphite);
    const z=h-.143;
    quad(p(.18,.088,z),p(.553,.116,z),p(.553,-.116,z),p(.18,-.088,z),c.led);
  }
  emitter(v(x,y,h-.225),2.843,.634,0xffe7c9);
}
function sign(){
  const [l,s,u,n]=retailRail[0];
  const mid=(l+u)*.5;
  B(l,s,.189,u,n,.268,c.sill);
  B(l+.053,s+.043,.242,u-.067,n-.055,.303,c.grille);
  B(l+.046,s+.033,.298,u-.072,n-.036,.337,c.cap);
  B(l+.069,s+.066,.334,u-.089,n-.055,2.757,blackSign);
  B(l+.065,s+.061,2.733,u-.094,n-.047,2.787,wax);
  const face=()=>{
    const a=l+.062,b=u-.078;
    quad(v(a,s+.057,.371),v(b,s+.057,.371),v(b,s+.057,.46),v(a,s+.057,1.029),wax);
    quad(v(a,s+.054,2.552),v(b,s+.054,2.027),v(b,s+.054,2.759),v(a,s+.054,2.759),wax);
    text('FORM',mid,s+.039,2.616,.258,.055,c.black);
    text('P',mid,s+.039,1.871,.11,.146,c.paper);
    for(let i=0;i<5;i++){
      const z=1.299+.094*i;
      B(mid-.123,s+.045,z,mid+.127-(i%2)*.061,s+.072,z+.013,c.paper);
    }
    for(let j=0;j<2;j++)rod(v(mid-.089,s+.038,1.133),v(mid+.03,s+.038,1.133+(j?1:-1)*.051),.012,c.paper,6);
  };
  face();
  place(v(l+.06,n-.044),v(0,-1),()=>{
    B(.018,-.013,.377,n-s-.081,.011,2.73,mat);
    const w=n-s-.082;
    quad(v(.045,-.016,.379),v(w,-.016,.379),v(w,-.016,.519),v(.045,-.016,1.169),c.paper);
    quad(v(.045,-.017,2.494),v(w,-.017,1.868),v(w,-.017,2.71),v(.045,-.017,2.71),c.paper);
    text('FORM',.718,-.033,2.537,.373,.094,c.black);
    text('P',.523,-.037,1.731,.242,.258,c.paper);
  });
  for(let x of [mid]){
    B(x-.083,n-.066,.886,x+.118,n-.051,1.366,c.edge);
    B(x-.072,n-.054,1.188,x+.102,n-.042,1.289,mat);
  }
}
const blackSign=new M(0x191b20,.391);
function hoop([x,y,u,t]){
  const mid=(x+u)*.5,r=.126,h=1.079;
  const path=[v(mid,y,.176)];
  for(let i=0;i<=6;i++){
    const a=pi*.5*i/6;
    path.push(v(mid,y+r-r*Math.cos(a),h-r+r*Math.sin(a)));
  }
  for(let i=0;i<=6;i++){
    const a=pi*.5*i/6;
    path.push(v(mid,t-r+r*Math.sin(a),h-r+r*Math.cos(a)));
  }
  path.push(v(mid,t,.178));
  tube(path,.025,c.steel,8);
  for(let at of [t,y])rodZ(mid,at,.192,.233,.073,c.grille,9);
}
function drain(x,y,l,t){
  B(x,y,.199,l,t,.218,mat);
  frameTop(x,y,l,t,.224);
  const n=Math.ceil((l-x)/.117);
  for(let i=0;i<n;i++){
    const a=div(i,n,x+.038,l-.038);
    B(a,y+.039,.214,a+.029,t-.036,.222,c.grille);
  }
  for(let a=y+.11;a<t-.077;a+=.178)B(x+.049,a,.216,l-.053,a+.018,.223,c.edge);
}
function frameTop(x,y,l,t,z){
  for(let u of [x,l-.029])B(u,y,.207,u+.032,t,z,c.base);
  for(let u of [y,t-.027])B(x+.027,u,.207,l-.022,u+.027,z,c.base);
}
function streetJoints(){
  // Paired sets of drains and mortar joints follow the measured lot.
  for(let x of [1.056,5.399,8.139,12.341,15.261,19.271])
    B(x,2.96,.207,x+.014,8.125,.219,band);
  for(let i=0;i<17;i++){
    const y=4.441+i*.207;
    B(.146,y,.199,21.068,y+.009,.215,paving);
    for(let j=0;j<30;j++){
      const x=.129+j*.681+(i%2)*.338;
      B(x,y+.013,.207,x+.009,y+.2,.216,strip);
    }
  }
  for(let x of [6.653,13.633])for(let i=0;i<19;i++){
    const y=.121+i*.209;
    B(x-1.081,y,.209,x+1.289,y+.009,.217,paving);
  }
  for(let x of [.217,1.689]){
    rodZ(x,2.733,.199,.218,.187,c.base,17);
    rodZ(x,2.733,.215,.22,.172,c.grille,17);
    for(let j=0;j<6;j++)B(x-.098,2.628+.037*j,.215,x+.11,2.646+.037*j,.224,mat);
  }
  drain(21.348,9.303,21.92,9.792);
}
const olive=new M(0x787238,.228),straw=new M(0x968455,.265),
  bloom=new M(0x7e7948,.231),ear=new M(0x9d944e,.231);
function sedges(){
  for(let [l,t,r,n]of eastBoxes){
    for(let y=t+.242,j=0;y<n-.159;y+=.476,j++)for(let i=0;i<3;i++){
      const k=i+j*3;
      const x=div(i+.5,3,l,r)+.055*Math.sin(3.89*k);
      const p=v(x,y+.141*Math.cos(k*2.841),.471);
      for(let m=0;m<7;m++){
        const a=k*1.112+m*2.3997;
        const d=v(Math.cos(a),Math.sin(a)),u=Z.cross(d);
        const b=p.add(Z.scale(.086+.042*Math.sin(12.15*k+m))).add(d.scale(.16+.041*Math.sin(k*2.29)));
        leaflet(p,b,u.scale(.028),Z.scale(.079+.06*Math.sin(m*4.429)),m%3?olive:ear,m%2?bloom:straw);
      }
    }
  }
}
export function apron(){
  group('10 Stephanie · timber seats, steel beds and folded pedestrian lights');
  place(v(...formOrigin),v(...formAxis),()=>{
    treeBeds10.forEach(planter);
    formLanterns.forEach(([x,y],i)=>lamp(x,y,i));
    sign(); retailRail.slice(1).forEach(hoop); streetJoints(); sedges();
  });
  drain(664.84,-1226.82,668.891,-1225.041);
  drain(667.061,-1286.116,672.714,-1284.542);
}

