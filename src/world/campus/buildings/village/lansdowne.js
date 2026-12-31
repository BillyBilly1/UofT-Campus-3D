// Lord Lansdowne and da Vinci School, 33 Robert. In the measured polygon
// several short edges at the service link interrupt the sequence of folds.
// Choose the structural stations explicitly, not from the wall index modulo.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod, pole } from '../../core/geometry.js';
import { wall, cut, entry, intake, sign, downlight } from '../robarts/huron-detail.js';
import { place } from '../design.js';

const brick=new M(0x493d38,.0215), tan=new M(0xb59a73,.0215), buff=new M(0xc6b092,.0212);
const gold=new M(0xdab04f,.22), red=new M(0xbe4531,.23),blue=new M(0x456e88,.22);
const trim=new M(0xe4dfcf,.174),slab=new M(0xd0cabb,.0214),cap=new M(0x898883,.327);
const dark=new M(0x393331,.387), roof=new M(0xa8a49b,.201);
const v=(x,y,z=0)=>new V(x,y,z);
const light=(x,w,z,h,n,opt)=>cut(x,w,z,h,{trim:trim,bar:.054,count:n,room:1.381,split:z+.578,...opt});
const gate=(x,w)=>entry(x,w,.154,2.808,{trim,count:2,split:2.289,depth:.316});
const classBays=new Map([[1,gold],[4,gold],[5,gold],[8,blue],[9,blue],[12,red],[13,red],
  [16,red],[17,red],[20,blue],[21,blue],[24,gold],[25,gold],[28,blue],[30,blue],[33,red],[34,red],[37,red],[38,red]]);
function pavilion(w,i,z,h) {
  const holes=[],panel=classBays.get(i);
  const door=i===14||i===23||i===7;
  const stair=door||i===15||i===22;
  if(w>1.8){
    if(stair){
      if(door)holes.push(gate(w*.5,2.261));
      else holes.push(light(w*.5,w-.497,.396,2.876,3));
      holes.push(light(w*.5,w-.593,3.039,10.462,3,{grid:7,split:6.734,fine:true}));
    }else if(panel){
      const l=.123,r=w-.106;
      for(const [a,b] of [[.421,3.236],[4.677,6.793],[8.179,10.414]]){
        if(z>=b-.586)continue;
        holes.push(light((l+r)/2,r-l,Math.max(a,z+.082),b,3));
      }
      for(const [a,b] of [[3.251,4.657],[6.803,8.161]]){
        if(z>=b-.03)continue;
        B(l,-.014,Math.max(a,z),r,.078,b,panel);
        for(let j=0;j<4;j++){
          const x=l+j*(r-l)/3;
          B(x-.029,-.052,Math.max(a,z),x+.03,.041,b,trim);
        }
        B(l,-.044,b-.072,r,.055,b,trim);
      }
    }else if([2,3,6,10,11,18,19,26,27].includes(i)&&z<.31){
      holes.push(light(w/2,w-.521,.633,3.162,3));
    }
    if(door){
      B(w*.5-1.49,-.922,2.853,w*.5+1.48,.02,3.035,slab);
      downlight(w*.5,-.594,2.852,3.17,2.84);
    }
    if(i===6||i===18||i===27){
      B(.167,-.076,3.246,w-.176,.062,3.536,buff);
      sign('SCHOOL',w*.5,-.095,3.296,w-.946,.194,dark);
    }
  }
  wall(0,w,z-.036,h,brick,holes,133+i);
  B(0,-.104,10.497,w,.157,11.114,trim);
  if(z<.31)B(0,-.038,.011,w,.091,.224,slab);
}
// A folded concrete plate, with the fascia and the soffit on the same
// section. Keep the tips proud of the perimeter mullions.
const centre=v(47.014,-223.838);
function radial(q,r,h){
  const d=v(q.x-centre.x,q.y-centre.y).unit();
  return centre.add(d.scale(r)).add(v(0,0,h));
}
function crown(p){
  const tips=[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,33,35,37];
  const ring=p.p.filter((q,i)=>![29,30,32].includes(i));
  const top=ring.map(q=>{
    const tip=tips.includes(p.p.indexOf(q));
    return radial(q,tip?22.939:21.174,tip?12.811:11.371);
  });
  const disk=ring.map(q=>radial(q,10.258,11.426));
  for(let i=0;i<ring.length;i++){
    const j=(i+1)%ring.length,a=top[i],b=top[j],c=disk[j],d=disk[i],down=v(0,0,.187);
    quad(a,b,c,d,i%2?slab:roof);
    // Both skins of a twisted fold must use the same diagonal.
    quad(a.sub(down),d.sub(down),c.sub(down),b.sub(down),trim);
    quad(a,a.sub(down),b.sub(down),b,cap);
    quad(centre.add(v(0,0,11.424)),d,c,c,cap);
    const s=radial(a,19.917,10.93),t=radial(b,19.917,10.93);
    quad(s,t,b.sub(down),a.sub(down),trim);
    rod(a,d,.044,cap,5);
    if(i>0&&i%2===0&&i<=28){
      const foot=radial(a,21.907,.068),mid=radial(a,23.115,11.313),head=radial(a,23.456,15.416);
      rod(foot,mid,.226,trim,7,.157);
      rod(mid,head,.163,trim,7,.089);
      rod(radial(a,23.221,12.519),radial(a,21.337,12.583),.143,trim,5);
      rod(radial(a,21.667,10.989),radial(a,23.196,11.458),.137,trim,5);
    }
  }
  pole(centre.x,centre.y,11.398,11.847,2.638,dark,18);
  for(let i=0;i<18;i++){
    const q=k=>v(centre.x+2.616*Math.sin(k*Math.PI/9),centre.y+2.616*Math.cos(k*Math.PI/9),11.847+(k%2)*.32);
    const peak=v(centre.x,centre.y,12.302);
    quad(q(i),q(i+1),peak,peak,i%2?roof:cap);
    rod(q(i),peak,.038,cap,5);
  }
  // Freestanding striped flue, between the classroom ring and Robert.
  const x=20.674,y=-214.493;
  pole(x,y,.051,18.246,.688,tan,22);
  for(const [offset,m] of [[.28,blue],[.64,red],[1.306,gold]]){
    const helix=(k,d)=>v(x+.696*Math.cos(k*Math.PI/10),y+.696*Math.sin(k*Math.PI/10),offset+k*.094+d);
    for(let k=0;k<176;k++)quad(helix(k,0),helix(k+1,0),helix(k+1,.243),helix(k,.243),m);
  }
  pole(x,y,18.243,18.394,.751,cap,20);
  pole(x,y,18.391,18.406,.563,dark,20);
}
function link(w,i,z,h){
  const holes=[];
  if(i===20){
    for(const x of [1.882,5.314,8.742,12.183])holes.push(light(x,3.125,.721,3.734,3));
    B(.207,-.16,3.848,w-.166,.166,4.441,brick);
    sign('LORD LANSDOWNE PUBLIC SCHOOL',w/2,-.192,3.994,11.901,.298,trim);
  }else if(i===18){
    holes.push(gate(w*.5,3.049));
    B(-.191,-1.714,2.967,w+.209,.044,3.217,buff);
    for(const x of [.474,w-.473])pole(x,-1.412,.109,3.177,.071,trim,9);
    sign('33',w/2,-1.734,3.022,.359,.133,dark);
    downlight(w*.5,-.931,2.965,4.47,4.22);
  }else if(i===14){
    holes.push(light(1.683,2.906,.709,3.711,3),light(w-1.759,2.947,.707,3.709,3));
  }else if(i===0){
    holes.push(gate(1.827,2.527),light(w-3.228,5.824,.847,3.714,6));
  }else if(i===16)intake(w/2,0,1.682,1.273,1.313,cap);
  wall(0,w,z-.042,h,i===16?brick:tan,holes,441);
  B(0,-.159,h-.316,w,.107,h+.087,slab);
}
function gym(w,i,z,h) {
  const holes=[];
  if(i>=3&&i<=22&&z>8&&w>.86){
    holes.push(light(w*.5,w-.228,8.807,11.134,1,{split:10.764}));
  }else if(i===27){
    for(let j=0;j<10;j++){
      const x=1.371+j*3.041;
      B(x-.097,-.134,.127,x+.094,.129,h-.113,slab);
      if(j===0||j===9)holes.push(gate(x+1.252,1.858));
      else if(j===3||j===4)intake(x+1.26,0,1.893,1.136,.939,cap);
      holes.push(light(x+1.356,2.288,9.156,11.032,2));
    }
  }else if(i===25){
    holes.push(gate(2.081,2.512),light(w-3.423,5.936,8.627,10.811,5));
    intake(7.321,0,1.141,1.782,1.741,cap);
  }else if(i===1)holes.push(light(w*.5,5.447,8.799,10.846,5));
  wall(0,w,z-.033,h,i===27?tan:brick,holes,751);
  B(0,-.113,h-.26,w,.147,h,trim);
}
function gymRoof(){
  const u=15.241,r=33.573;
  for(let k=0;k<22;k++){
    const a=-279.139+k*1.455,b=a+1.455,lo=11.842,hi=12.537;
    const x=k%2?hi:lo,y=k%2?lo:hi;
    quad(v(u-.298,a,x),v(r+.263,a,x),v(r+.263,b,y),v(u-.298,b,y),k%2?roof:slab);
    for(const z of [u-.298,r+.263])quad(v(z,a,11.706),v(z,a,x),v(z,b,y),v(z,b,11.706),trim);
    rod(v(u-.299,a,x),v(r+.267,a,x),.044,cap,6);
  }
  for(const y of [-279.139,-247.129])B(u-.301,y-.04,11.676,r+.296,y+.047,11.847,cap);
}
function eastWing(w,i,z,h){
  const holes=[];
  if(i===6){
    for(const x of [2.343,6.358,10.397,14.451,18.511,22.526]){
      holes.push(light(x,3.406,.621,3.619,3),light(x,3.41,4.691,7.729,3));
      B(x-1.705,-.067,3.679,x+1.709,.044,4.643,blue);
    }
  }else if(i===7)holes.push(gate(w*.5,2.465),light(w*.5,4.825,4.816,7.398,4));
  else if(i===0)holes.push(light(w*.5,5.192,5.417,7.649,4));
  wall(0,w,z-.036,h,tan,holes,890);
  B(0,-.126,h-.313,w,.067,h+.157,slab);
}
export function schoolWall(id,w,i,z,h){
  switch(id){
    case 138885:pavilion(w,i,z,h);break;
    case 138886:link(w,i,z,h);break;
    case 138887:wall(0,w,z-.033,h,brick,[light(w/2,6.061,.853,5.582,5,{grid:5})],889);break;
    case 138888:eastWing(w,i,z,h);break;
    case 138889:gym(w,i,z,h);break;
  }
}
export function schoolRoof(p){
  if(p.id===138885)crown(p);
  if(p.id===138889)gymRoof();
  if(p.id===138888){
    for(const y of [-270.133,-255.217]){
      B(34.211,y-1.049,8.415,38.585,y+1.041,9.136,cap);
      for(let k=0;k<3;k++)pole(35.11+k*1.323,y,9.128,9.242,.468,dark,10);
    }
  }
}
