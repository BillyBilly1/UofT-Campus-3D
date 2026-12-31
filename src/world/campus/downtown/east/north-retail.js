// Simons, on the north side of the Trinity Square approach, occupies
// three differently divided floors of the former department store.
// Individual collections change frequently. Fit-outs use the spatial
// treatment and colour families in LemayMichaud's 2026 project photos.
// The exact merchandise and placement of loose furniture are inferred.
import {
 M,v,B,tri,quad,tube,bay,span,pole,slab,plate,strip,group,type,curtain,sides,emitter,
 TAU,brass,nickel,steel,aluminium,led,teak,white,gasket,elm,concrete,
}from './construction.js';
import {
 shopFront,upperFloor,floorCases,salesRuns,salesLevels,upperCases,wellWidth,wellY,showColumns,boutiqueColumns,
}from './north-fit-plan.js';
import {ring}from './navigation.js';
import {riseOnMall,simonsWest,simonsEast,uniqloEdge,bmoEdge}from './north-plan.js';
const winter=new M(0xdddcca,.0218),cream=new M(0xe4d5c4,.0217),warm=new M(0xffdeab,1.339),
 rose=new M(0xd9a79e,.0216),scarlet=new M(0x8d3a39,.357),powder=new M(0xe6b1a8,.381),
 cherry=new M(0x591f28,.369),lip=new M(0xad4242,.399),hazel=new M(0x84422c,.0218),
 sea=new M(0x546573,.392),moss=new M(0x526052,.468),metal=new M(0x586164,.483),
 gold=new M(0xba895e,.467),suede=new M(0xb17855,.0218),fir=new M(0x445038,.482),
 storm=new M(0x35454e,.0216),blue=new M(0x154e98,.493),lacquer=new M(0x17305e,.471),
 light=new M(0xffefd6,1.269),halo=new M(0xffddba,1.611),stain=new M(0x282d32,.366),
 terracotta=new M(0xbb735e,.0218),stone=new M(0xb9a79a,.0215),bone=new M(0xd4cfc2,.404),
 mustard=new M(0xbba034,.452),denim=new M(0x617d92,.516),plaid=new M(0xbcaa8b,.497),
 steelGrey=new M(0xa2aaac,.478),glass=new M(0x9ab5b8,-8.178),mirror=new M(0x7092ac,-7.561),
 dark=new M(0x242422,.361),tan=new M(0xe1c4a4,.446),velvet=new M(0x512d46,.368);
const rect=(x,y,r,s)=>[[x,y],[r,y],[r,s],[x,s]];
export function endLoop(f,d,k,x,z,s,mat,height=.563){
 const p=(a,b)=>f.p(x+s*.386*Math.sin(a),d+b,z+height+.381*Math.cos(a));
 for(let j=0;j<15;j++){
    const a=j*Math.PI/15,t=(j+1)*Math.PI/15;
    const q=(a,h,b)=>f.p(x+s*(.386+h)*Math.sin(a),d+b,z+height+(.381+h)*Math.cos(a));
    const face=(u,t,w,r,m)=>s>0?quad(u,t,w,r,m):quad(r,w,t,u,m);
    const outer=(a,b)=>q(a,.041,b),inner=(a,b)=>q(a,-.041,b);
    face(outer(a,-.053),outer(t,-.053),inner(t,-.053),inner(a,-.053),mat);
    face(outer(t,.053),outer(a,.053),inner(a,.053),inner(t,.053),mat);
    face(outer(a,-.053),outer(a,.053),outer(t,.053),outer(t,-.053),mat);
    face(inner(t,-.053),inner(t,.053),inner(a,.053),inner(a,-.053),metal);
    const c=f.p(x,d,z+height);
    if(k*s>0)tri(c,p(t,0),p(a,0),glass);else tri(c,p(a,0),p(t,0),glass);
 }
}
function indoorFlight(run,i){
 const [a,b,w,n,z,h]=run,r=w*.5,f=bay(a,b),L=f.n;
 const line=[a,b],level=k=>[z+k,h+k];
 strip(line,r-.077,-r+.077,level(-.596),level(-.055),metal,steelGrey,winter);
 for(let j=0;j<n;j++){
    const x=L*j/n,u=L*(j+1)/n,s=z+(h-z)*(j+1)/n;
    f.box(x,-r+.091,s-.269,u+.0007,r-.092,s,metal);
    f.box(x-.002,-r+.093,s-.019,x+.021,r-.094,s+.007,nickel);
    for(const k of [1,-1]){
      const y=k*(r-.122);
      f.box(x,y-.02,s-.019,u,y+.02,s+.005,brass);
    }
    for(let t=0;t<8;t++){
      const y=-r+.231+t*.157;
      f.box(x+.04,y-.003,s-.039,u-.019,y+.004,s+.005,steelGrey);
    }
 }
 for(const k of [-1,1]){
    const d=(r-.043)*k;
    strip(line,d+.056,d-.056,level(-.43),level(.208),steelGrey,steel,nickel);
    strip(line,d+.012,d-.012,level(.165),level(.946),glass);
    strip(line,d+.047,d-.047,level(.831),level(.903),aluminium);
    strip(line,d+.056,d-.056,level(.899),level(.985),dark);
    for(const [x,s,t]of [[0,z,-1],[L,h,1]]){
      endLoop(f,d,k,x,s,t,dark);
      f.box(x-.079,d-.094,s+.087,x+.08,d+.091,s+.27,steelGrey);
      f.box(x-.051,d-.103,s+.185,x+.04,d+.103,s+.228,light);
    }
 }
 for(const [x,s,t]of [[0,z,-1],[L,h,1]]){
   const m=x+t*.526;
   f.box(Math.min(x,m),-r+.092,s-.029,Math.max(x,m),r-.094,s+.008,steelGrey);
   for(let j=0;j<5;j++){
     const y=x+t*(.034+.089*j);
     f.box(y-.011,-r+.103,s+.006,y+.011,r-.1,s+.013,metal);
   }
 }
}
function interiorStairs(){
  group('Simons • two offset pairs of inter-storey moving stair structures');
  const [u,t]=wellWidth,[b,h]=wellY,opening=rect(u,b,t,h);
  const upper=ring(upperFloor);
  for(let i=1;i<=2;i++){
    const level=salesLevels[i];
    slab(upper,level-.332,level,i===1?cream:winter,steelGrey,bone,[opening]);
    for(let j=0;j<2;j++){
       const x=j?t:u;
       const start=j?b:h,end=j?h:b;
       B(x-.029,b,level-.038,x+.029,h,level+.166,nickel);
       B(x-.013,b,level+.145,x+.013,h,level+.983,glass);
       B(x-.026,b,level+.969,x+.028,h,level+1.012,aluminium);
       for(let k=0;k<=6;k++)B(x-.022,b+(h-b)*k/6-.017,level+.077,x+.026,b+(h-b)*k/6+.017,level+.978,steelGrey);
       if(i===2){
         const p=j?u:landingsDivider,q=j?landingsDivider:t;
         B(p,end-.019,level+.034,q,end+.026,level+.981,glass);
         B(p,end-.032,level+.951,q,end+.034,level+1.013,nickel);
       }
       if(i===1){
         const p=j?u:landingsDivider,q=j?landingsDivider:t;
         B(p,start-.024,.818,q,start+.018,1.796,glass);
         B(p,start-.043,1.767,q,start+.041,1.83,nickel);
       }
    }
  }
  for(let j=0;j<4;j++)indoorFlight(salesRuns[j],j);
  // Slim screen between the crossing stairs prevents the view through
  // the backs of the carriages, leaving each landing open.
  B(landingsDivider-.024,b,.808,landingsDivider+.023,h,12.917,stone);
  for(let i=0;i<12;i++){
    const y=b+.154+i*.944;
    B(landingsDivider-.049,y,.813,landingsDivider+.057,y+.069,12.975,aluminium);
  }
  for(const z of [6.417,11.904]){
    B(landingsDivider-.053,b,z+.671,landingsDivider+.052,h,z+.833,rose);
    B(landingsDivider-.062,b,z+.823,landingsDivider+.054,h,z+.874,halo);
  }
  slab(upper,16.843,17.105,concrete,steelGrey,bone);
}
const landingsDivider=(wellWidth[0]+wellWidth[1])*.5;


function braid(x,y,z,w,h,m,d=.014){
 const p=t=>v(x+Math.cos(t)*w,y,z+Math.sin(t)*h);
 for(let j=0;j<18;j++)tube(p(j*TAU/18),p((j+1)*TAU/18),d,m,5);
}
function skirt(f,x,y,z,width,L,c,k){
 // Concentric hem, pleats and hanger. Vary width below the waist,
 // keeping the top of the garment at the actual hanger.
 const n=18,st=[0,.18,.54,.93,1];
 const cut=(a,t)=>{
   const r=width*(.382+.352*t+.056*Math.sin(8*a+k)*t);
   return f.p(x+Math.cos(a)*r,y+Math.sin(a)*r*.418,z-L*t+.014*Math.sin(5*a)*t);
 };
 for(let i=0;i<n;i++){
   const a=i*TAU/n,b=(i+1)*TAU/n;
   for(let j=0;j<4;j++){
     const p=st[j],q=st[j+1];
     quad(cut(a,p),cut(a,q),cut(b,q),cut(b,p),j===0?hazel:c);
   }
 }
 for(const u of [-1,1])tube(f.p(x,y,z+.121),f.p(x+u*width*.347,y,z-.015),.014,gold,6);
}
function garment(f,x,y,z,L,c,k,long=false){
 const b=long?.467:.342,drop=long?.549:.246;
 const shape=[[0,-.096],[.101,0],[.191,-.041],[b,-drop],[b-.118,-drop-.078],[.153,-.226],[.203,-L+.023],
  [.042,-L-.006],[.009,-L+.02],[-.186,-L],[-.164,-.219],[-b+.107,-drop-.09],[-b,-drop-.006],[-.203,-.023],[-.101,.01]];
 const q=(i,d)=>f.p(x+shape[i][0],y+d,z+shape[i][1]);
 for(let i=0;i<shape.length;i++){
   const j=(i+1)%shape.length;
   tri(f.p(x,y-.031,z-.197),q(j,0),q(i,0),c);
   tri(f.p(x,y+.101,z-.19),q(i,.093),q(j,.093),c);
   quad(q(i,0),q(j,0),q(j,.093),q(i,.093),c);
 }
 for(const d of [-1,1])tube(f.p(x,y+.046,z+.113),f.p(x+.206*d,y+.046,z-.051),.013,gold,6);
 if(k===0){
   for(let j=0;j<7;j++)f.box(x-.016+j*.046-.123,y-.04,z-L+.04,x-.125+j*.046,y+.003,z-.129,cream);
 }else if(k===2){
   f.box(x-.019,y-.041,z-L+.02,x+.017,y+.014,z-.106,metal);
   f.box(x+.07,y-.029,z-.331,x+.146,y+.009,z-.204,plaid);
 }else if(k===3||k===4){
   for(let j=0;j<5;j++)f.box(x-.168,y-.043,z-.221-j*.066,x+.172,y+.003,z-.205-j*.066,k===3?white:dark);
 }
}
function hung(f,x,y,z,H,m,k){
 // The hook reaches both the hanger and its tube. No floating rails.
 const h=z+H;
 tube(f.p(x,y+.046,h-.095),f.p(x,y+.046,h+.005),.011,brass,6);
 if(k===5)skirt(f,x,y+.048,h-.198,.559,.773,m,x);
 else garment(f,x,y,h-.198,k===0?.997:k===2?.889:.61+.051*k,m,k,k===0||k===2);
}
function garments(f,l,r,d,z,h,parts,metalTone=steelGrey){
 const x0=l+.061,x1=r-.064;
 for(const x of [x0,x1]){
   const p=f.p(x,d,.0);
   pole(p.x,p.y,z-.017,z+.056,.153,metalTone,9);
   pole(p.x,p.y,z+.042,z+h+.014,.023,metalTone,7);
 }
 tube(f.p(x0,d,z+h),f.p(x1,d,z+h),.023,metalTone,8);
 for(const [j,[m,k]]of parts.entries())hung(f,x0+(x1-x0)*(j+.5)/parts.length,d-.046,z,h,m,k);
}
function duffel(f,x,y,z,w,m,h){
 const s=w*.442,d=w*.289;
 f.box(x-s,y-d,z,x+s,y+d,z+h*.746,m);
 f.box(x-s*.944,y-d*.91,z+h*.731,x+s*.944,y+d*.886,z+h,m);
 f.box(x-s*.956,y-d-.009,z+h*.692,x+s*.99,y+d+.007,z+h*.736,hazel);
 for(const k of [-1,1]){
   const t=y+k*d*.935;
   for(const a of [-1,1])tube(f.p(x+s*a*.503,t,z+h-.018),f.p(x+s*a*.432,t,z+h+.129),.014,suede,6);
   tube(f.p(x-s*.432,t,z+h+.129),f.p(x+s*.432,t,z+h+.129),.015,suede,6);
 }
 f.box(x-.043,y-d-.019,z+h*.301,x+.037,y-d+.007,z+h*.483,gold);
}
function stack(f,x,d,z,w,items){
 for(const [j,m]of items.entries()){
   const a=x+.011*Math.sin(2.48*j),b=z+.081*j;
   f.box(a-w*.49,d,b,a+w*.479,d+w*.762,b+.069,m);
   f.box(a-w*.454,d-.018,b+.012,a+w*.44,d+.04,b+.062,m);
   if(j===items.length-1)f.box(a-w*.131,d+.027,b+.031,a+w*.149,d+.312,b+.076,cream);
 }
}
const circle=(x,y,r,n=28)=>Array.from({length:n},(_,j)=>[x+r*Math.cos(j*TAU/n),y+r*Math.sin(j*TAU/n)]);
function lightRing(x,y,z,t,r,yellow){
 const line=circle(x,y,r);
 strip(line,.031,-.024,z,z+.112,gold,brass,yellow?halo:light,true);
 strip(line,.014,-.037,z-.042,z+.008,light,yellow?halo:light,light,true);
 for(const k of [0,7,14,21])pole(...line[k],z+.051,t,.008,steel,6);
}
function cases(k){
 const rows=k===0?floorCases:upperCases[k-1];
 for(const [j,[l,b,r,t]]of rows.entries()){
   const w=r-l,d=t-b,along=w<d,a=along?[r,b]:[l,b],q=along?[r,t]:[r,b];
   const f=bay(a,q),u=Math.min(w,d),z=k?salesLevels[k]:riseOnMall((l+r)*.5,(t+b)*.5),n=f.n;
   const s=(j+2*k)%7,z0=z+.036;
   const c=k===1?[cherry,hazel,rose,suede][j%4]:k===2?[blue,sea,metal,denim][j%4]:[rose,scarlet,teak,cream][j%4];
   f.box(.053,.046,z-.077,n-.047,u-.075,z0,stain);
   if(s===0||s===4){
     f.box(.021,.018,z0,n-.046,u-.026,z+.34,c);
     garments(f,.044,n-.024,u*.576,z+.34,1.794,s?[[cream,1],[denim,2],[blue,3],[metal,1]]:[[scarlet,0],[cream,1]],brass);
     if(u>1.066)for(const a of [.26,.736])stack(f,a*n,.055,z+.34,.436,[c,cream,c,c]);
   }else if(s===1||s===5){
     const h=s===5?.715:1.069;
     f.box(.096,.074,z0,n-.086,u-.074,z+h,c);
     f.box(0,.004,z+h-.048,n,u,z+h+.006,s?bone:gold);
     const count=s===5?3:Math.max(3,Math.floor(n/.598));
     for(let i=0;i<count;i++){
       const x=n*(i+.5)/count;
       if(i%3===1)duffel(f,x,u*.501,z+h+.006,.506,s===5?stain:plaid,.316);
       else stack(f,x,u*.223,z+h+.006,.474,i%2?[teak,white,teak,denim]:[c,stain,c]);
     }
   }else if(s===2){
     f.box(.044,.027,z0,n-.062,u-.073,z+.684,c);
     f.box(.031,.022,z+.661,n-.031,u-.043,z+.721,cream);
     for(const a of [.05,n-.053])for(const b of [.042,u-.064])f.box(a-.019,b-.016,z+.701,a+.019,b+.029,z+1.324,gold);
     f.box(.028,.031,z+1.281,n-.023,u-.045,z+1.307,glass);
     for(const [i,m]of [dark,plaid,lip,suede].entries())duffel(f,n*(i+.5)/4,u*.5,z+.727,.401,m,.233);
   }else if(s===6){
     f.box(.026,u*.474,z0,n-.042,u*.523,z+1.736,c);
     for(let v=0;v<3;v++){
       const h=z+.201+.503*v;
       f.box(.021,.041,h,n-.031,u-.033,h+.059,teak);
       for(let i=0;i<4;i++){
         const x=n*(i+.5)/4;
         stack(f,x,.061,h+.062,.463,i%2?[stain,white,stain,stain]:[plaid,c,c]);
         if(u>1.05&&i!==1)duffel(f,x,u*.752,h+.062,.455,i===2?mustard:c,.248);
       }
     }
   }else{
     f.box(.022,.016,z0,n-.041,u-.04,z+.342,c);
     garments(f,.076,n-.054,u*.544,z+.342,1.618,[[k?blue:suede,3],[k?denim:rose,1]],metal);
   }
 }
}
function fittingRoomGlow(f,i){
 const x=f.n*(i+.5)/3;
 f.box(x-.912,1.666,1.604,x+.891,1.783,3.913,stain);
 f.box(x-.859,1.654,1.67,x+.861,1.689,3.842,mirror);
 for(const side of [1,-1]){
   f.box(x+side*.811-.014,1.611,1.766,x+side*.811+.017,1.657,3.788,light);
 }
}

function fitout(){
 group('Simons • main floor accessories, knitwear and Twik');
 const w=simonsWest,e=simonsEast;
 // The internal through-route follows the lease and the low ceiling
 // seen beyond the round white entrance pier in 185, second 23.
 const corridor=[[1524.787,-1158.042],[1548.241,-1158.042],[1548.246,-1085.571],
  [1520.934,-1085.571],[1518.931,-1144.929],[1524.794,-1148.913]];
 const shaft=ring([wellWidth[0]-.007,wellY[0]-.006,wellWidth[1]+.007,wellY[1]+.006]);
 slab(corridor,5.556,5.714,stone,hazel,cream,[shaft]);
 for(let i=0;i<39;i++){
   const y=-1157.312+i*.276;
   B(1530.243,y,5.438,1542.589,y+.153,5.603,i%3?hazel:teak);
 }
 for(const [j,list]of [w,e].entries()){
   for(let k=1;k<list.length;k++){
     const [a,b]=j?[list[k],list[k-1]]:[list[k-1],list[k]];
     const f=bay(a,b),L=f.n;
     const z=Math.max(riseOnMall(...a),riseOnMall(...b));
     const depth=(j===0&&k===3)?1.377:k<3?.369:j===1&&k===4?2.205:k===5&&j===1?2.11:k===6&&j===1?2.471:2.723;
     const red=j===0&&k>=5,twik=j===1&&k===7;
     const color=red?lip:twik?powder:k%3===2?cream:stone;
     f.box(-.038,depth,z-.249,L+.043,depth+.163,5.661,red?cherry:twik?rose:cream);
     f.box(-.039,.077,z-.216,L+.039,depth+.012,z+.112,color);
     // Join the backs at each turn, with a dark reveal rather than an
     // opaque full-length wall across the displays.
     for(const x of [0,L])f.box(x-.033,.081,z-.186,x+.032,depth+.089,5.584,color);
     f.box(-.064,.062,5.39,L+.045,depth+.029,5.608,color);
     if(k<=2||L<2.154){
       f.box(-.017,.05,z-.18,L+.017,.174,5.573,red?scarlet:color);
       for(let r=0;r<L-.103;r+=.304)f.box(r+.012,.031,z-.09,r+.06,.093,5.498,k===1?teak:metal);
       continue;
     }
     const room=j===0&&k===3;
     if(room){
       // Knitwear and apparel bays along the Nike partition.
       const n=8;
       for(let i=0;i<n;i++){
         const l=L*i/n,r=L*(i+1)/n;
         f.box(l+.03,.847,z+.146,r-.022,1.389,4.131,i===2||i===5?dark:cream);
         f.box(l+.038,.451,z+.119,r-.077,.893,z+.394,i%3?terracotta:teak);
         if(i%3===2){
           for(let j=0;j<5;j++){
             const h=z+.711+j*.457;
             f.box(l+.093,.476,h,r-.077,.929,h+.037,steelGrey);
             for(let k=0;k<5;k++)stack(f,l+.38+k*.649,.523,h+.038,.317,j===2?[cream,stain,rose]:[i===5?storm:lip,white,white]);
           }
         }else{
           const rack=[
             [[suede,2],[hazel,5],[winter,2],[denim,4]],
             [[stain,1],[denim,1],[white,3],[rose,5]],
             [[gold,3],[plaid,1],[moss,1]],
             [[suede,5],[cherry,0],[velvet,5]],
             [[cream,0],[moss,2],[teak,3],[denim,5]],
           ][i%5];
           garments(f,l+.048,r-.071,.592,z+.394,2.031,rack);
           f.box(l+.113,.358,z+2.77,r-.119,.823,z+2.808,teak);
           for(const [k,m]of [cream,gold,steelGrey].entries())duffel(f,l+.58+k*1.13,.536,z+2.811,.508,m,.327);
         }
         f.box(l+.108,.428,4.427,r-.094,1.138,4.559,white);
         f.box(l+.267,.733,4.403,r-.287,.779,4.435,halo);
       }
     }else if(twik){
       // Actual main-floor department, clay-coloured dropped shapes,
       // rounded portal and small warm pendants. No mannequin figures.
       const sign=L*.363;
       for(let i=0;i<22;i++){
         const x=L*(i+.5)/22;
         const h=i%4===1?3.73:i%4===3?4.491:4.072;
         f.box(x-.909,.056,h,x+.909,.327,5.531,i%3===1?powder:terracotta);
         tube(f.p(x,.055,h),f.p(x,.313,h),.861,i%3===1?powder:terracotta,20);
         for(const d of [.581,1.288,1.972]){
           const p=f.p(x,d,0),u=3.397+Math.sin(i*1.831+d)*.238;
           pole(p.x,p.y,u,5.449,.01,gold,6);
           pole(p.x,p.y,u-.072,u+.022,.074,light,10);
         }
       }
       f.box(sign-2.024,.023,4.163,sign+2.059,.173,5.451,terracotta);
       span(a,b,w=>type('twik',sign,-.011,4.805,3.314,.973,led,2,.076,scarlet,0,-.009));
       for(let n=0;n<10;n++){
         const l=L*n/10,r=L*(n+1)/10;
         const assortment=[
           [[cream,5],[rose,5],[powder,5],[winter,0]],
           [[lip,1],[rose,1],[denim,2],[gold,5]],
           [[velvet,0],[plaid,0],[lip,2]],
           [[denim,1],[cream,0],[winter,5],[powder,4]],
           [[moss,4],[teak,0],[terracotta,5]],
           [[suede,0],[rose,1],[velvet,0]],
           [[white,4],[blue,3],[denim,2],[plaid,1]],
           [[lip,1],[rose,5],[powder,0],[white,3]],
           [[cherry,0],[suede,3],[terracotta,2]],
           [[cream,4],[plaid,1],[velvet,5],[stain,3]],
         ][n];
         garments(f,l+.082,r-.173,1.613,z+.112,n%3===1?2.081:1.957,assortment,gold);
         if(n===3||n===7)continue;
         if(n===5||n===2){
           for(const k of [0,1,2]){
             const x=l+.559+(r-l-1.137)*k*.5,p=f.p(x,.664,z);
             const y=z+.463+.195*(n===5?k:2-k);
             pole(p.x,p.y,z+.103,y,.373,k===1?bone:terracotta,15);
             duffel(f,x,.566,y+.003,.495,k===2?lip:k===1?plaid:powder,.351);
           }
           continue;
         }
         f.box(l+.328,.193,z+.112,r-.429,.935,z+.784,terracotta);
         f.box(l+.292,.177,z+.772,r-.391,.945,z+.838,cream);
         for(let k=0;k<4;k++)stack(f,l+.782+.744*k,.356,z+.839,.532,k===n?[denim,white,denim]:[powder,cream,rose,white]);
       }
     }else if(red){
       // Textured pleated walls, scalloped lighting and suspended outfits.
       for(let n=0,U=Math.ceil(L/.13);n<U;n++){
         const x=L*(n+.5)/U;
         f.box(x-.041,depth-.061,z+.076,x+.046,depth+.096,5.442,n%3?lip:scarlet);
       }
       for(let n=0,N=Math.max(1,Math.floor(L/3.534));n<N;n++){
         const l=n*L/N,r=(n+1)*L/N,x=(l+r)/2;
         f.box(l+.029,.314,z+.112,r-.179,depth-.196,z+.238,cherry);
         garments(f,l+.195,r-.35,1.724,z+.239,2.367,[[[scarlet,0],[lip,0],[white,0]],[[velvet,5],[cream,0],[lip,0]],[[white,3],[teak,5],[cherry,1]],[[lip,4],[rose,1],[terracotta,2],[white,0]],[[winter,0],[stain,1],[powder,5]],[[mustard,2],[velvet,0],[cherry,0]]][n%6],gold);
         for(const d of [.244,1.116,1.941])for(let i=0;i<5;i++){
           const p=f.p(l+(r-l)*(i+.5)/5,d,4.842);
           pole(p.x,p.y,4.781,5.423,.015,gold,6);
           pole(p.x,p.y,4.689,4.804,.049,light,9);
         }
         const p=f.p(x,.873,z);
         pole(p.x,p.y,z+.222,z+.749,.467,hazel,16);
         pole(p.x,p.y,z+.741,z+.797,.551,bone,16);
         duffel(f,x,.753,z+.801,.632,n%2?mustard:velvet,.313);
       }
     }else{
       for(let i=0,n=Math.max(1,Math.floor(L/3.821));i<n;i++){
         const l=L*i/n,r=L*(i+1)/n;
         f.box(l+.176,.312,z+.112,r-.172,1.279,z+.676,i%2?stone:suede);
         f.box(l+.137,.271,z+.661,r-.113,1.303,z+.731,glass);
         for(let k=0;k<3;k++)duffel(f,l+(r-l)*(.21+.31*k),.697,z+.734,.532,[plaid,teak,lip][(i+k)%3],.347);
         f.box(l+.053,.059,3.806,r-.033,1.516,3.928,hazel);
         f.box(l+.136,.119,3.781,r-.174,.223,3.819,light);
       }
     }
   }
 }
 cases(0);
 for(const [x,y,r]of boutiqueColumns){
   const z=riseOnMall(x,y);
   pole(x,y,z-.03,5.591,r,winter,20);
   pole(x,y,z-.014,z+.177,r+.039,steelGrey,20);
   pole(x,y,5.248,5.344,r+.068,light,24);
 }
 for(const [x,y,r] of [[1534.311,-1142.651,1.166],[1536.728,-1122.868,.987],[1536.627,-1103.984,1.388],[1530.817,-1091.37,1.47]]){
   lightRing(x,y,4.628,5.594,r,true);
   emitter(v(x,y,4.302),6.48,3.31,0xffecda,4);
 }
}

function showrooms(){
 // Main aisle, clear frames and first layer of merchandise around the
 // escalator shaft. The public route ends at the low display plinths.
 const [l,b,r,t]=shopFront;
 const bays=[[[l,b],[l,t]],[[l,t],[r,t]],[[r,t],[r,b]],[[r,b],[l,b]]];
 for(let k=1;k<=2;k++){
   const z=salesLevels[k],H=k===1?salesLevels[2]-.331:16.848;
   group(k===1?'Simons • second level, small leather goods and fitting room':
     'Simons • upper level, DJAB, the blue lounge and linens');
   for(const [x,y,w]of showColumns){
     pole(x,y,z-.01,H+.014,w,k===2?stone:bone,24);
     pole(x,y,z-.004,z+.166,w+.039,metal,19);
     pole(x,y,H-.281,H-.156,w+.074,k===2?blue:halo,20);
   }
   cases(k);
   for(let j=0;j<4;j++){
     const [a,b]=bays[j],f=bay(a,b),L=f.n,z0=z+.062;
     const width=j%2?2.956:3.419;
     const c=k===1?[hazel,storm,lip,cream][j]:[steelGrey,blue,storm,stone][j];
     f.box(-.025,width-.077,z-.004,L+.054,width+.12,H+.038,c);
     f.box(-.042,.009,z+.001,L+.031,width+.022,z0,metal);
     f.box(-.034,.035,z0,L+.041,width+.036,z+.181,c);
     f.box(-.054,.011,H-.256,L+.054,width+.034,H+.012,c);
     // Enclose the previously open return at both ends, including the
     // upper corner beyond the last clothes rack and the blind panel.
     f.box(-.018,-.009,z-.033,.04,width+.042,H-.013,c);
     f.box(L-.053,-.024,z-.017,L+.033,width+.056,H-.018,c);
     const n=j%2?5:12;
     for(let i=0;i<n;i++){
       const x=i*L/n,u=(i+1)*L/n,m=(x+u)*.5,h=H-.666;
       f.box(x-.019,.139,z+.082,x+.061,width-.022,H-.085,c);
       f.box(x+.182,.733,h-.128,u-.093,.932,h-.038,dark);
       f.box(x+.213,.766,h-.164,u-.136,.891,h-.122,light);
       if(k===1&&j===1){
         // Fitting and pickup desk, puck lights and framed panes.
         f.box(x+.135,1.881,z+.164,u-.076,2.437,H-.819,stone);
         f.front(x+.216,u-.259,1.831,z+.237,H-1.024,mirror);
         for(const t of [x+.174,u-.228])f.box(t-.034,1.699,z+.274,t+.044,1.859,H-.932,i%2?brass:light);
         if(i===1||i===2){
           f.box(x+.041,.482,z+.167,u-.018,1.283,z+1.114,hazel);
           f.box(x+.012,.446,z+1.092,u+.016,1.322,z+1.191,stone);
           f.box(m-.384,.788,z+1.184,m+.191,.956,z+1.603,dark);
           f.front(m-.314,m+.137,.773,z+1.226,z+1.565,blue);
         }else{
           const point=f.p(m,1.02,z);
           pole(point.x,point.y,z+.177,z+.682,.577,suede,22);
           pole(point.x,point.y,z+.637,z+.729,.59,plaid,22);
         }
       }else if(k===2&&j===1){
         const s=f.p(m,1.039,H-.968);
         pole(s.x,s.y,H-1.064,H+.073,.026,nickel,7);
         pole(s.x,s.y,H-1.331,H-1.063,.134,light,12);
         f.box(x+.152,.381,z+.164,u-.13,1.957,z+.422,blue);
         garments(f,x+.216,u-.204,1.236,z+.426,2.042,[[[blue,3],[dark,1],[moss,2]],[[cream,1],[denim,4],[white,3]],[[moss,2],[mustard,0],[velvet,3],[stain,1]],[[storm,1],[gold,2],[teak,3]],[[plaid,0],[stain,4],[white,1]]][i],steelGrey);
         for(const [ii,mm]of [storm,denim,cream].entries())stack(f,x+.517+ii*1.071,.451,z+.422,.417,[mm,mm,mm]);
       }else if(k===2&&j===2&&i>6){
         // Dark service area. Low paired chairs, table and the small
         // desk give this end a distinct silhouette through the rails.
         const p=f.p(m,1.261,z+.184);
         pole(p.x,p.y,p.z,p.z+.449,.193,dark,10);
         pole(p.x,p.y,p.z+.448,p.z+.527,.546,elm,21);
         for(const a of [-1,1]){
           const u=m+1.174*a;
           f.box(u-.356,.82,z+.188,u+.363,1.617,z+.671,dark);
           f.box(u-.402,.678,z+.623,u+.419,1.673,z+.828,denim);
           f.box(u-.409,1.521,z+.761,u+.429,1.781,z+1.457,sea);
         }
         f.box(x+.233,2.327,z+.168,u-.39,2.713,H-.632,stain);
         f.box(x+.349,2.291,z+.562,u-.503,2.362,H-.841,steelGrey);
       }else if(k===2&&j===3){
         // Home assortment. Wood columns and stacks of towels.
         for(const v of [x+.237,u-.294])f.box(v-.062,.611,z+.144,v+.06,2.546,z+3.213,teak);
         for(let s=0;s<5;s++){
           const h=z+.277+s*.584;
           f.box(x+.241,.643,h,u-.245,2.412,h+.064,elm);
           for(let a=0;a<4;a++){
             const x0=x+.717+.672*a,m=[cream,denim,plaid,moss,rose][(3*i+s+a)%5];
             if((a+s)%3===1){
               const p=f.p(x0,1.338,h);
               tube(f.p(x0,1.512,h+.253),f.p(x0,.724,h+.253),.193,m,12);
               tube(f.p(x0,1.137,h+.253),f.p(x0,1.262,h+.253),.206,bone,12);
             }else stack(f,x0,.738,h+.065,.564,[m,m,cream,m]);
           }
         }
       }else if(i%3===2||j===2&&k===1&&i%4===0){
         f.box(x+.312,1.817,z+.152,u-.255,2.133,z+3.468,stain);
         for(let m=0;m<4;m++){
           const h=z+.43+m*.738;
           f.box(x+.358,1.109,h,u-.297,1.878,h+.069,k===2?metal:gold);
           for(let s=0;s<4;s++){
             const v=x+.773+.819*s;
             if(v+.347>u-.27)continue;
             if((2*i+m+s)%3===1){
               stack(f,v,1.314,h+.07,.47,[denim,white,moss]);
             }else{
               const colour=[plaid,dark,hazel,mustard,scarlet,velvet,lip][(2*i+m+2*s)%7];
               duffel(f,v,1.393,h+.069,.505+.087*((i+s)%3),colour,.216+.056*((m+s)%4));
             }
           }
         }
       }else{
         const p=i%4===1?[[denim,2],[dark,1],[storm,4],[metal,1]]:k===2?[[cream,1],[mustard,1],[moss,4],[dark,2]]:
            [[scarlet,0],[rose,5],[plaid,2],[velvet,0]];
         garments(f,x+.214,u-.263,1.735,z+.193,2.546,p,k===1?gold:metal);
         for(let j=0;j<2;j++){
           const v=m-.547+j*1.106;
           f.box(v-.417,.362,z+.171,v+.416,1.092,z+.872,j?c:teak);
           stack(f,v,.498,z+.873,.486,i%2?[cream,p[j][0],cream]:[suede,white,white,suede]);
         }
       }
     }
   }
   if(k===2){
     const a=bays[1];
     B(l+.246,t+.058,H-1.378,r-.303,t+.429,H-.129,blue);
     span(...a,n=>type('DJAB',n*.411,-.013,H-.775,3.309,.811,led,0,.087,steel,0,.081));
     for(let i=0;i<4;i++)for(let j=0;j<5;j++){
       const x=l+1.177+i*4.071,y=t-.978-j*1.433;
       pole(x,y,H-.122,H+.007,.316,dark,18);
       pole(x,y,H-.417,H-.062,.089,white,9);
       pole(x,y,H-.501,H-.249,.139,light,14);
     }
   }else{
     for(const [x,y]of [[1535.838,-1104.477],[1536.007,-1122.554],[1530.619,-1133.203]])lightRing(x,y,H-.966,H,1.717,false);
   }
   for(const x of [1526.418,1534.282,1541.341])for(let j=0;j<9;j++){
     const y=b+1.723+5.363*j;
     B(x-.094,y,H-.172,x+.091,y+2.11,H+.01,metal);
     B(x-.046,y+.053,H-.199,x+.047,y+2.067,H-.153,light);
     if((j%3===1||x===1534.282))emitter(v(x,y+.866,H-.52),6.604,3.183,0xffeadb,3);
   }
 }
}

const qrRed=new M(0xc82223,.778);
function brand(f,l,x,d,z,h,kanji){
 const point=(s,t)=>f.p(x+s*h,d,z+t*h);
 if(kanji){
   // Four squared-off kana in a 2 × 2 arrangement.
   const lines=[[[.14,.216],[.14,.63],[.836,.63],[.836,.216]],
      [[.14,.163],[.836,.163]],[[.347,.669],[.174,.514]],
      [[.593,.628],[.579,.342],[.49,.234]],[[.747,.644],[.747,.319],[.878,.411]]];
   for(const seq of lines)for(let j=1;j<seq.length;j++)
     tube(point(...seq[j-1]),point(...seq[j]),h*.029,led,7);
 }else{
   const a=f.p(x,d,z),b=f.p(x+h,d,z);
   span([a.x,a.y],[b.x,b.y],n=>{
     type('UNI',n*.49,-.016,z+.697*h,n*.718,h*.298,led,0,.037,white,0,.044);
     type('QLO',n*.491,-.016,z+.319*h,n*.722,h*.297,led,0,.037,white,0,.016);
   });
 }
}
function uni(){
 group('C301B • UNIQLO, inclined window line and two levels of apparel');
 const line=uniqloEdge;
 const z=riseOnMall;
 for(let i=1;i<line.length;i++){
   const a=line[i-1],b=line[i],f=bay(a,b),L=f.n;
   const h=Math.max(z(...a),z(...b));
   f.box(0,4.971,.16,L,5.158,9.913,winter);
   f.box(-.014,.053,.103,L+.015,5,h+.063,cream);
   f.box(.021,.058,4.784,L+.038,5.141,5.021,cream);
   f.box(-.023,.065,9.181,L+.029,5.173,9.476,white);
   for(const x of [0,L])f.box(x-.031,.079,.186,x+.033,5.126,9.467,cream);
   if(i===3){
     // Slanted 102 ft elevation on the L3 plan. Keep the double-sided
     // stair and dark soffit behind the actual glass display openings.
     const n=17;
     for(let j=0;j<n;j++){
       const l=j*L/n,r=(j+1)*L/n;
       f.box(l-.041,.047,h,l+.037,.224,9.169,steelGrey);
       f.front(l+.021,r-.022,.084,5.047,9.17,mirror);
       if(j<6||j>9)f.front(l+.01,r-.018,.085,h+.05,4.791,glass);
       f.box(l+.014,.049,h+.029,r-.011,.201,h+.118,aluminium);
       if(j%2===0)for(const t of [4.733,9.112]){
         f.box(l+.178,.681,t,r-.242,.841,t+.067,light);
       }
     }
     for(const K of [0,1]){
       const base=K?5.021:h+.065;
       for(let i=0;i<15;i++){
         const l=.271+i*2.089;
         for(let k=0;k<5;k++){
           const z=base+.314+.592*k;
           f.box(l,3.919,z,l+1.841,4.972,z+.038,bone);
           const pack=[rose,denim,stain,white,scarlet,blue,plaid,moss,winter,lip][(i+2*k+K*3)%10];
           for(let v=0;v<4;v++)stack(f,l+.233+v*.439,4.049,z+.038,.353,v%2?[pack,pack,pack,pack]:[cream,pack,pack]);
         }
       }
       for(let i=0;i<7;i++){
         const l=i*(L-3)/7+1.413;
         if(!K&&i>1&&i<5)continue;
         garments(f,l,l+3.151,1.444,base,2.277,i%2?
           [[scarlet,4],[white,1],[blue,1],[stain,1]]:[[denim,5],[plaid,2],[cream,0]],steel);
       }
     }
     f.box(.054,-.083,4.195,L-.039,.384,5.112,winter);
     for(const d of [0,1]){
       const x=12.657+1.656*d;
       f.box(x,-.163,3.984,x+1.586,.059,5.567,qrRed);
       brand(f,1,x,-.202,3.984,1.585,d===0);
     }
     for(let j=0;j<5;j++){
        const x=L*(j+.53)/5;
        f.box(x-.27,.348,4.166,x+.29,.431,4.269,light);
     }
   }else{
     f.box(.033,.112,4.926,L-.039,.448,9.165,plaid);
     f.front(.061,L-.062,.081,h+.038,4.718,glass);
     f.box(.072,.371,h,L-.063,2.491,h+.693,white);
     garments(f,.277,L-.283,1.539,h+.694,2.134,[[white,1],[blue,2],[stain,1]],steel);
   }
 }
}
function entranceBack(){
 group('H&M • station landing with recessed red mark and daywear');
 const line=[[1539.644,-1033.118],[1544.552,-1029.311],[1546.557,-1021.676],
  [1550.391,-1018.292],[1557.143,-1018.296],[1558.364,-1023.578],[1560.563,-1023.548]];
 for(let j=1;j<line.length;j++){
   const a=line[j-1],b=line[j],f=bay(a,b),u=f.n;
   // Taper the angled bay at the outside return, where its rectangular
   // stock wall would emerge into the curved public station landing.
   const rear=j===5?2.157:j===6?2.013:2.706;
   f.box(-.028,.031,.052,u+.032,rear,.262,winter);
   f.box(-.022,.073,4.118,u+.046,.493,6.544,winter);
   f.box(-.036,rear-.082,.186,u+.038,rear+.037,6.659,stone);
   f.box(.02,.311,4.181,u-.021,rear+.022,4.374,cream);
   f.box(-.094,.026,.149,.034,.321,4.141,aluminium);
   if(j!==2&&j!==6)f.front(.004,u-.018,.051,.264,4.174,glass);
   const n=Math.ceil(u/3.673);
   for(let i=0;i<n;i++){
     const l=.061+i*u/n,r=(i+1)*u/n-.069;
     garments(f,l+.032,r-.034,1.42,.264,2.091,j%2?[[cream,0],[rose,4],[velvet,5]]:[[stain,1],[white,3],[lip,1]],gold);
     f.box(l+.143,.514,4.159,r-.173,.588,4.204,light);
   }
   if(j===1||j===4){
     span(a,b,n=>type('H&M',n*.481,-.034,5.112,2.071,1.147,qrRed,2,.082,lip,.002));
   }
 }
}
function bankReturn(){
 // C302 internal turn opposite Uniqlo, with the actual 33' glass sales
 // front left to bankLobby(). Behind the upper glass, an illuminated blue
 // screen sits one member back, rather than on top of the window grid.
 for(let i=1;i<=3;i++){
   const f=bay(bmoEdge[i],bmoEdge[i-1]),h=riseOnMall(...bmoEdge[i-1]);
   f.box(0,.047,.116,f.n,3.922,h+.103,bone);
   f.box(.011,.031,4.593,f.n,.26,5.118,white);
   f.box(0,.093,5.103,f.n,.319,9.774,steelGrey);
   for(let k=0,n=Math.ceil(f.n/1.529);k<n;k++){
     const l=f.n*k/n,r=f.n*(k+1)/n;
     f.front(l,r,.076,h+.061,4.617,glass);
     f.box(l-.034,.029,h+.012,l+.017,.141,4.604,nickel);
     f.front(l,r,.011,5.339,9.654,mirror);
   }
   if(i===3)continue;
   f.box(0,3.684,h,f.n,3.812,4.669,blue);
   f.box(.009,.279,4.453,f.n,4.022,4.684,bone);
   for(let k=0,n=Math.floor(f.n/3.983);k<n;k++){
     const x=f.n*(k+.512)/n;
     f.box(x-.769,1.211,h+.093,x+.687,2.601,h+1.098,winter);
     f.box(x-.824,1.14,h+1.066,x+.741,2.569,h+1.18,teak);
     f.box(x+.031,1.879,h+1.16,x+.142,2.044,h+1.482,metal);
     f.box(x-.191,1.883,h+1.341,x+.347,1.956,h+1.708,stain);
     f.box(x-.175,1.864,h+1.36,x+.329,1.919,h+1.687,mirror);
   }
 }
}
export function northRetail(){
 interiorStairs();
 fitout();
 showrooms();
 uni();
 entranceBack();
 bankReturn();
}

export {garments,duffel,stack};
