// Lower entrance off Beverley. The OSM access line w407473807 enters
// from the west and A201.S places an existing parking ramp in the strip
// under w1041597846. Both the portal and the floor are individual meshes.
import {
  M,B,X,Y,Z,v,pi,tau,quad,tri,face,panel,place,group,span,emitter,
  rod,rodZ,beam,plate,slab,rim,frame,rect,div,mix,text,flasher,rainpipe,
  tube,onyx,highGlass,black,clear,zinc,lead,alloy,ash,stone,shell,cream,sill,
  iron,brass,snow,ivory,warmWall,lamp,rubber,oak,cedar,walnut,pine,
} from './craft.js';
import {galleryOfficeCut} from './beverley-cut.js';
import {leaflet,ends} from './shrubs.js';
import {hedge} from '../../buildings/design.js';
import {centre50,east50,ramp50,screen50,stepTreads,stepCentre,shoulder50,ramp50Floor} from './tower50-plan.js';

const sheet=new M(0xe4ded2,.28),salt=new M(0xe7e4d7,.0214),paint=new M(0xd9dad3,.344),
  rough=new M(0xb1aa9f,.0214),coal=new M(0x464342,.025),deep=new M(0x383736,.0213),
  grey=new M(0x807b70,.0212),wheel=new M(0x665f55,.0213),light=new M(0xd8d3c5,.0214),
  slab50=new M(0xc6bdae,.0212),road=new M(0x737073,.0213),sunflower=new M(0xe1b247,.28),
  fire=new M(0xb12f28,.276),orange=new M(0xe28435,.294),stripe=new M(0x6d6d64,.0213),
  lawn=new M(0x7c894c,.0217),soil=new M(0x584633,.0213),bush=new M(0x395328,.277),
  yellow=new M(0xb4a63a,.237),sage=new M(0x6f873e,.275),grass=new M(0x6a8135,.228),
  dark=new M(0x3a3828,.361),wood=new M(0x885630,.0218),fern=new M(0x799747,.263),
  lip=new M(0x98958e,.0214),olive=new M(0x7ba538,.347),edge=new M(0x454539,.316),
  blue=new M(0x387d9b,.352),poster=new M(0x537e94,.394);
const colour=[0xcb2943,0x9b1f39,0x40759f,0x2189b8,0x448ab1,0x52879f,0x89979e,0xcdb97c,0xe16f54,0xd54e33,0xe5765a].map(c=>new M(c,.382));

function crossing(){
  const edge=y=>509.53+(y+978.45)*3.45/(-313.37)-.025;
  const y0=-1272.036,y1=-1267.207;
  const positions=[ [edge(y0),edge(y1),.132],[516.219,516.219,.211],[518,518,.211] ];
  for(let i=1;i<positions.length;i++){
    const [a,b,t]=positions[i-1],[c,d,h]=positions[i];
    quad(v(a,y0,t),v(c,y0,h),v(d,y1,h),v(b,y1,t),road);
    for(const [x,u,y,k]of [[a,c,y0,-1],[b,d,y1,1]]){
      const p=v(x,y,t),q=v(u,y,h);
      const l=v(x,y,.241),r=v(u,y,.241);
      if(k<0)quad(q,p,l,r,rough);else quad(p,q,r,l,rough);
      beam(l,r,.044,.131,light,Z);
    }
  }
  for(let i=0;i<2;i++){
    const x=515.867+i*.156;
    const z=.132+(x-512.766)*.079/3.453;
    B(x,y0+.069,z-.031,x+.107,y1-.051,z+.018,lead);
    for(let j=0;j<33;j++){
      const y=y0+.121+.139*j;
      B(x-.004,y,z+.012,x+.119,y+.033,z+.03,zinc);
    }
  }
}
function ramp(){
  const [x,y,u,t]=ramp50;
  const z=ramp50Floor(530.719);
  const p=v(x,y,.211),q=v(530.719,y,z);
  quad(p,q,v(q.x,t,z),v(x,t,.211),road);
  for(let i=0;i<37;i++){
    const l=518.158+.336*i;
    const h=ramp50Floor(l);
    beam(v(l,y+.711,h+.006),v(l,t-.683,h+.006),.008,.049,i%7===2?stripe:wheel,Z);
  }
  B(530.712,y,z-.221,u,t,z,deep);
  // A continuous curb and retaining wall follow the ramp on each side.
  for(let s of [-1,1]){
    const m=s<0?y:t,inner=m-s*.43;
    const a=v(518,inner-s*.013,.211),b=v(530.76,inner-s*.013,z),c=v(530.76,inner-s*.013,.962),d=v(518,inner-s*.013,.962);
    if(s<0)quad(b,a,d,c,rough);else quad(a,b,c,d,rough);
    const shift=v(0,-s*.128,.116);
    beam(a.add(shift),b.add(shift),.238,.234,grey,Z);
    beam(a.add(shift).add(Z.scale(.131)),b.add(shift).add(Z.scale(.131)),.052,.24,sunflower,Z);
    beam(a.add(Z.scale(.891)),b.add(Z.scale(.891)),.141,.049,fire,Z);
    beam(a.add(Z.scale(.778)),b.add(Z.scale(.778)),.064,.051,paint,Z);
    const xl=517.553,xr=530.671;
    const y0=Math.min(m,inner),y1=Math.max(m,inner);
    B(xl,y0,-3.023,xr,y1,.992,rough);
    B(xl,y0-.027,.946,xr,y1+.032,1.069,light);
    B(xr,y0,-3.052,u+.029,y1,.234,rough);
    B(517.55,y0-.041,.159,518.128,y1+.044,3.084,salt);
    for(let i=0;i<4;i++){
      const x=518.441+i*3.734;
      B(x,y0,.918,x+.138,y1,2.97,paint);
      B(x-.063,y0-.049,.992,x+.211,y1+.039,1.153,lead);
    }
    for(let i=0;i<7;i++){
      const x=518.277+i*1.773;
      const h=ramp50Floor(x);
      const pp=v(x,inner-.019*s,h+.386),qq=v(x+.4,inner-.022*s,h+.247);
      beam(pp,qq,.061,.021,paint,Z);
    }
    // Galvanized mesh panels above the exposed concrete return.
    for(let j=0;j<28;j++){
      const x=517.95+j*.459;
      B(x,m-s*.192-.012,1.056,x+.026,m-s*.192+.012,2.799,ash);
    }
    for(let j=0;j<11;j++){
      const h=1.116+j*.164;
      B(xl,m-s*.182-.011,h,xr,m-s*.182+.011,h+.021,ash);
    }
    const mesh=m-s*.215;
    for(let j=0;j<7;j++){
      const l=div(j,7,517.916,530.565),r=div(j+1,7,517.916,530.565);
      B(l-.026,mesh-.041,1.037,l+.03,mesh+.04,2.837,zinc);
      for(let h of [1.08,2.777]){
        B(l-.018,mesh-.026,h-.032,r+.016,mesh+.025,h+.037,alloy);
        for(let x of [l+.081,r-.083])rod(v(x,mesh-.049,h),v(x,mesh+.051,h),.019,lead,6);
      }
      for(let d of [-1,1]){
        const at=(i,t)=>v(div(i,8,l+.011,r-.011),mesh+.011*d,1.108+1.628*t);
        for(let k=-7;k<8;k++){
          const a=Math.max(0,-k),b=Math.min(8,8-k);
          beam(at(a,d<0?1-(a+k)/8:(a+k)/8),at(b,d<0?1-(b+k)/8:(b+k)/8),.007,.011,d>0?zinc:ash,Y);
        }
      }
    }
    for(let j=0;j<3;j++){
      const x=518.613+4.627*j;
      const p=v(x,inner-s*.018,2.706);
      const q=p.add(v(.418,0,-.413));
      beam(p,q,.052,.057,ash,Y);
      B(x+.319,inner-.104,2.241,x+.472,inner+.083,2.486,lead);
      B(x+.333,inner-.089,2.193,x+.463,inner+.072,2.249,lamp);
    }
    rodZ(517.434,inner-.037*s,.193,1.158,.072,sunflower,9);
    rodZ(517.434,inner-.037*s,.876,.997,.074,coal,9);
  }
  B(530.689,y,-.09,u,t,.218,rough);
  face(v(530.763,y,.221),X.scale(u-530.763),Y.scale(t-y),lawn);
  // Dark closed security grille at the foot of the visible slope.
  place(v(530.929,-1269.562),v(0,-1),()=>{
    B(-2.962,-.017,z-.089,2.971,2.827,-.114,coal);
    B(-2.714,-.064,z,2.711,.083,z+2.428,onyx);
    for(let i=-26;i<=26;i++){
      const x=i*.094;
      B(x-.012,-.103,z,x+.014,-.049,z+2.276,lead);
    }
    for(let j=1;j<13;j++){
      const h=z+j*.17;
      B(-2.525,-.128,h,2.537,-.078,h+.031,lead);
    }
    B(-2.713,-.159,z+2.146,2.714,.132,z+2.574,rough);
    for(let x of [-2.571,2.574]){
      B(x-.102,-.118,z,x+.102,.162,z+2.284,ash);
      B(x-.107,-.167,z+.981,x+.111,-.109,z+1.456,sunflower);
    }
  });
}
export function parkade(){
  crossing();ramp();
  // The four transverse panels match the nearly white rectangular cap
  // in the aerial. The rear of the shell falls behind the vent slots.
  const y=-1272.711,t=-1266.409;
  B(517.587,y,2.838,530.689,t,3.014,paint);
  for(let i=0;i<4;i++){
    const a=div(i,4,517.6,530.678),b=div(i+1,4,517.6,530.678);
    B(a+.014,y+.024,2.981,b-.018,t-.042,3.037,i%2?salt:sheet);
    B(a,y+.098,2.701,a+.103,t-.095,2.868,lead);
    B(a-.012,y-.038,3.027,a+.041,t+.041,3.077,paint);
    for(let k=1;k<9;k++){
      const x=div(k,9,a,b);
      B(x-.008,y+.083,3.025,x+.009,t-.073,3.052,whiteMetal);
    }
    for(let s of [-1,1]){
      const m=s<0?y:t;
      B(a-.009,m-.056,2.769,b+.014,m+.054,3.058,sheet);
      B(a-.021,m-.089,2.75,b+.019,m+.09,2.791,alloy);
      B(a-.027,m-.074,3.026,b+.027,m+.072,3.081,whiteMetal);
      B(a-.015,m-.066,2.753,a+.023,m+.063,3.029,ash);
    }
  }
  B(530.514,y,.193,530.777,t,3.014,sheet);
  B(517.52,y-.046,2.621,517.817,t+.031,2.953,whiteMetal);
  place(v(517.517,-1269.561),v(0,-1),()=>{
    B(-1.347,-.024,2.692,1.337,.123,2.976,fire);
    text('PARKING',0,-.034,2.835,1.601,.174,whiteMetal);
    B(-2.54,-.017,2.488,2.54,.133,2.583,sunflower);
    for(let i=0;i<14;i++){
      const x=-2.51+i*.361;
      beam(v(x,-.026,2.503),v(x+.076,-.028,2.568),.057,.024,black,Y);
    }
  });
  for(let i=0;i<3;i++){
    const x=519.151+i*4.149;
    B(x,-1270.187,2.736,x+.246,-1268.884,2.88,alloy);
    B(x+.038,-1270.124,2.716,x+.211,-1268.957,2.762,lamp);
  }
  emitter(v(523.864,-1269.617,1.954),5.736,.723,0xffe9c8);
}
const whiteMetal=new M(0xe2e3dc,.337);


function screen(){
  // Sun shades on a continuous steel head. The short returns carry
  // alternating crimson, blue and orange accents behind the white face.
  const y=screen50[0][1],left=screen50[0][0],right=screen50.at(-1)[0];
  for(let [i,[x,y]]of screen50.entries()){
    const dir=i%2===0?.214:-.189;
    place(v(x,y),v(Math.cos(dir),Math.sin(dir)),()=>{
      B(-.123,-.127,.127,.123,.181,5.022,paint);
      B(-.116,-.146,.185,.106,-.128,4.961,whiteMetal);
      for(let side of [-1,1]){
        const t=side*.124;
        B(t-.012,-.091,.361,t+.011,.187,4.991,colour[i]);
        B(t-.015,-.11,.199,t+.016,.152,.317,alloy);
      }
      B(-.147,-.169,4.919,.139,.211,5.086,ash);
      B(-.158,-.162,.135,.161,.222,.324,rough);
      for(let s of [-.109,.111])rodZ(s,-.134,.322,.35,.018,lead,6);
    });
    if(i%3===2||i===0){
      B(x-.097,y-.288,5.073,x+.093,y-.127,5.19,ash);
      rod(v(x,y-.297,5.149),v(x,y-.313,5.062),.102,whiteMetal,9,.088);
      rod(v(x,y-.303,5.061),v(x,y-.311,5.054),.068,lamp,9);
    }
    if(i===screen50.length-1)continue;
    const u=screen50[i+1][0];
    B(x+.039,y-.081,4.789,u-.045,y+.173,4.869,colour[i]);
  }
  B(left-.219,y-.207,4.874,right+.245,y+.223,5.191,whiteMetal);
  B(left-.208,y-.216,4.932,right+.251,y-.201,5.102,lip);
  B(left-.239,y-.244,5.142,right+.263,y+.224,5.248,paint);
  B(left-.198,y-.153,5.233,right+.192,y+.17,5.267,zinc);
  for(let j=0;j<7;j++){
    const x=left+(right-left)*j/6;
    B(x-.022,y-.232,4.941,x+.021,y+.242,5.201,zinc);
  }
}
function steppedWalk(){
  for(const [a,b,z,h]of [...stepTreads.map(([a,b,z])=>[a,b,z,z]),[-1284.029,-1275.354,.619,.212]]){
    const x=stepCentre(a),u=stepCentre(b),r=.959;
    const p=v(x-r,a,z),q=v(x+r,a,z),l=v(u+r,b,h),k=v(u-r,b,h);
    quad(p,q,l,k,slab50);
    if(a<-1287){
      B(x-r,a,.18,x+r,a+.067,z-.013,rough);
      B(x-r-.021,a-.033,z-.038,x+r+.017,a+.134,z+.005,slab50);
      B(x-r+.007,a-.039,z-.051,x+r-.011,a-.026,z-.032,stripe);
    }
    for(let side of [-1,1]){
      // Fill the cheeks down to grade. Subdivide the grass in both
      // directions, sharing samples at all neighbouring risers.
      const aa=v(x+r*side,a,z),bb=v(u+r*side,b,h);
      const na=v(aa.x,a,.198),nb=v(bb.x,b,.198);
      if(side>0)quad(na,nb,bb,aa,rough);
      else quad(nb,na,aa,bb,rough);
      const count=Math.ceil((b-a)/.409);
      const point=(j,k)=>{
        const y=div(j,count,a,b),d=div(k,8,.959,2.771);
        return v(stepCentre(y)+side*d,y,shoulder50(d,y)+.004-.009*(1-k/8));
      };
      for(let j=0;j<count;j++)for(let k=0;k<8;k++){
        const a0=point(j,k),a1=point(j,k+1),b0=point(j+1,k),b1=point(j+1,k+1);
        if(side>0)quad(a0,a1,b1,b0,lawn);else quad(a1,a0,b0,b1,lawn);
      }
    }
    if(b-a>2.21)for(let j=1,n=Math.ceil((b-a)/1.26);j<n;j++){
      const f=j/n;
      beam(mix(p,k,f),mix(q,l,f),.009,.011,grey,Z);
    }
  }
}
function planters(){
  for(let [i,[x,y]]of [[539.108,-1276.719],[550.602,-1276.736]].entries()){
    place(v(x,y),X,()=>{
      B(-.484,-.471,.156,.478,.463,.468,slab50);
      B(-.428,-.428,.431,.422,.423,.675,rough);
      B(-.503,-.497,.657,.493,.488,.777,salt);
      rodZ(0,0,.772,.906,.339,rough,15);
      rodZ(0,0,.891,1.121,.313,stone,15,.621);
      rodZ(0,0,1.097,1.194,.611,light,16);
      rodZ(0,0,1.173,1.205,.559,soil,16);
      for(let k=0;k<16;k++){
        const a=2.399*k+i*.172,r=.067+.133*(k%4)/4+.054*Math.cos(k*3.21);
        const d=v(Math.cos(a),Math.sin(a)),s=Z.cross(d),start=d.scale(r).add(Z.scale(1.176));
        const spread=.371+.19*(k%4)/3+.072*Math.sin(k*1.322);
        const height=.498+.304*(1-(k%4)/4)+.084*Math.cos(k*4);
        const at=t=>start.add(d.scale(spread*t*t)).add(Z.scale(height*(1.376*t-.501*t*t-.501*t*t*t)));
        for(let j=0;j<5;j++)rod(at(j/5),at((j+1)/5),.011-j*.00113,grass,5,.0099-j*.00113);
        for(let j=0;j<10;j++){
          const t=.167+j*.078,drift=.13*Math.sin(pi*t);
          for(let side of [-1,1]){
            const p=at(t+.011*side);
            const l=p.add(d.scale(.078+.064*t)).add(s.scale(side*(.055+drift)));
            const top=l.add(Z.scale(.144*Math.cos(t*3.4)-.124*t));
            const u=d.scale(.017+.016*Math.sin(pi*t)).add(Z.scale(.014));
            leaflet(p,top,u,Z.scale(.012),j%2?green:sage,k%3?fern:bush);
          }
        }
        leaflet(at(.794),at(1.047),s.scale(.031),Z.scale(.018),green,fern);
      }
    });
  }
}
const green=new M(0x739145,.262);
// ERA 24. The south planting strip has tightly clipped broad foliage
// opposite the steps and an open-rooted row of small shrubs to the east.
function plantedFront(){
  hedge(v(530.929,-1283.28,.261),v(547.803,-1283.161,.264),1.069,.744,0x375433,98);
  hedge(v(530.936,-1283.457,.252),v(547.458,-1283.342,.251),.857,.693,0x3c542d,43);
  hedge(v(547.68,-1283.132,.239),v(550.665,-1285.009,.252),1.011,.765,0x35522f,81);
  // Keep the outermost twig under the measured bed. The grade along
  // the east shoulder is part of the approach to the front door.
  hedge(v(550.521,-1284.91,.335),v(551.465,-1285.466,.434),.849,.563,0x3a542c,99);
  ends(v(551.481,-1285.504,.408),-.633,.772,.539,36);
  ends(v(551.479,-1285.531,.413),-.756,.702,.428,61);
  ends(v(551.462,-1285.467,.436),-.594,.831,.586,91);
  ends(v(550.654,-1285.008,.236),-.589,1.068,.715,87);
  ends(v(530.901,-1283.338,.237),pi,1.061,.673,22);
  for(let i=0;i<8;i++){
    const a=v(557.264+.575*i,-1277.879+.039*Math.sin(1.8*i),.211);
    const t=a.add(v(.058*Math.cos(i),.013,.297+.059*Math.sin(1.571*i)));
    rod(a,t,.046,walnut,6,.027);
    for(let j=0;j<4;j++){
      const e=v(Math.cos(j*1.578+i),Math.sin(j*1.578+i));
      rod(t.sub(Z.scale(.052)),t.add(e.scale(.267)).add(Z.scale(.278)),.022,walnut,5,.008);
    }
  }
  hedge(v(557.096,-1277.916,.447),v(561.704,-1277.805,.474),1.111,.539,0x47693b,71);
}
function utilities(){
  // Separated green containers against the fence in the east of the lot.
  place(v(575.98,-1273.627),v(-.999975,-.007),()=>{
    B(-2.571,-.963,.157,2.573,.956,.236,rough);
    for(let i=0;i<3;i++){
      const x=-1.619+i*1.612;
      for(let s of [-1,1])for(let t of [-1,1]){
        const y=t*.427;
        rod(v(x+s*.57,y,.313),v(x+s*.57,y+.103,.313),.102,black,7);
      }
      B(x-.668,-.636,.384,x+.674,.649,1.316,olive);
      B(x-.718,-.694,1.302,x+.725,.686,1.418,bush);
      B(x-.62,-.591,1.409,x+.62,.598,1.476,edge);
      B(x-.168,-.651,.823,x+.171,-.633,1.171,paint);
      for(let s of [-1,1])B(x+s*.703-.079,-.693,.673,x+s*.704+.076,.628,.811,olive);
      for(let j=0;j<5;j++){
        const a=x-.412+j*.209;
        B(a,-.49,1.467,a+.046,.561,1.521,black);
      }
    }
  });
}
export function courtyard50(){
  // A single subbase under the drive and lawn. Adjacent survey slices
  // round to millimetres independently. The subbase closes hairline
  // splits, ending east of the parkade cut and at the street boundary.
  const [l,s,r,n]=galleryOfficeCut, left=534.068,right=578.853;
  const subbase=(x,y,u,t,q=y)=>quad(v(x,y,.181),v(u,q,.181),v(u,t,.181),v(x,t,.181),rough);
  const inset=x=>-1291.81+(x-512.98)*.89/184.5;
  subbase(left,inset(left),right,s,inset(right));
  subbase(left,s,l,n);
  subbase(r,s,right,n);
  subbase(left,n,right,-1255.933);
  place(v(...centre50),v(...east50),screen);
  steppedWalk();planters();utilities();
  plantedFront();
}

