// Four attached town houses. The ground-floor recesses have deep
// segmental archways. The ridge sits between two distinct slopes on
// each side. The separate rear dormers do not line up with every front.
import {B,M,v,X,Y,Z,quad,tri,span,place,div,rodZ,rod,beam,tube,frame,panel,rect,slab,plate,pi,
  zinc,alloy,ivory,ash,lead,black,brass,snow,text,mix} from './craft.js';
import * as k from './square-kit.js';
import {arches,gardenLines,sqBed} from './square-plan.js';
const blush=new M(0xbc8269,.0215),rose=new M(0xb67d67,.0215),course=new M(0xbb886c,.0215);
const brown=new M(0x785241,.0218),yellow=new M(0xdbb97f,.0212),
 cream=new M(0xe3cc9d,.0212),clay=new M(0xcfaa79,.0212),stone=new M(0xbfb1a6,.0213),
 white=new M(0xd5d1bf,.37),tan=new M(0xba9a76,.0218),brassLock=new M(0xa58a54,.49),
 wire=new M(0x3d3430,.4),storm=new M(0x968674,.0218),sunset=new M(0x996e46,.0215);
const buff=[yellow,cream,k.tan,clay,k.trim];
const brickZ=5.818;
const flats=[
  // left edge of upper pair, main light width, kitchen light, dormer,
  // painted front sash, curtain treatment, sill and roof ridge location
  {num:19,x0:-17.277,x1:-15.254,w:.826,kitchen:-15.545,dorm:-15.81,bay:-15.693,paint:white,shades:['curtain','curtain','blind'],base:.196,chair:false},
  {num:17,x0:-12.693,x1:-10.648,w:.839,kitchen:-10.98,dorm:-11.33,bay:-11.175,paint:tan,shades:['glass','blind','grid'],base:.212,chair:true},
  {num:15,x0:-8.148,x1:-6.139,w:.81,kitchen:-6.342,dorm:-6.809,bay:-6.637,paint:white,shades:['curtain','sheer','blind'],base:.224,chair:false},
  {num:13,x0:-3.542,x1:-1.552,w:.863,kitchen:-1.788,dorm:-2.328,bay:-2.202,paint:white,shades:['curtain','curtain','grid'],base:.245,chair:true}
];
function arch(l,r,y,base,rise,d,up,h,n,seed){
  // A true circular extrados. Each wedge has a separate radial reveal,
  // a face in warm buff and narrow mortar in the gap. The space below
  // remains open across its whole thickness including the soffit.
  const x=(l+r)/2,s=(r-l)/2,R=(s*s+rise*rise)/(2*rise),alpha=Math.asin(s/R),ctr=base+rise-R;
  const p=(f,radius,t)=>v(x+(R+radius)*Math.sin(alpha*f),t,ctr+(R+radius)*Math.cos(alpha*f));
  for(let i=0;i<n;i++){
    const a=div(i,n,-1,1),b=div(i+1,n,-1,1),k0=.052/n;
    const u=p(a,0,y),q=p(b,0,y),j=p(a,0,y+d),m=p(b,0,y+d);
    const to=(point,z)=>v(point.x,point.y,z);
    quad(u,q,to(q,h),to(u,h),k.pink);
    quad(m,j,to(j,h),to(m,h),course);
    quad(j,m,q,u,k.creamBrick);
    const A=a+k0,B=b-k0;
    const l=p(A,0,y-.018),r=p(B,0,y-.018),x=p(A,up,y-.021),w=p(B,up,y-.021);
    const colour=buff[(i*11+seed*7+i*i)%5];
    quad(l,r,w,x,colour);
    quad(l,x,p(A,up,y+.017),p(A,0,y+.017),k.trim);
    quad(x,w,p(B,up,y+.012),p(A,up,y+.012),yellow);
    quad(p(A,0,y+d),p(B,0,y+d),r.sub(Z.scale(.003)),l.sub(Z.scale(.003)),colour);
  }
}
function soldiers(l,r,y,z,h,n,seed){
  panel(l,r,y+.006,z,h,k.trim);
  for(let i=0;i<n;i++){
    const x=div(i,n,l,r),b=div(i+1,n,l,r);
    B(x+.003,y,z,b-.003,y+.031,h,buff[(i*3+Math.floor(i/5)+seed)%5]);
  }
}
function porch(row,f,index){
  const {l,r,a,b,t,back,step}=row,z=sqBed+step;
  const h=2.387,side=.228;
  k.masonry(l,r,t,t+.238,.074,2.882,index%2?rose:blush,[[a,b,.061,h+.5],[f.kitchen,f.kitchen+.788,1.227,2.237]]);
  B(a-.015,t+.211,z-.028,a+.003,back+.155,h+.044,k.pink);
  B(a-.19,t+.194,.144,a-.003,back+.136,h+.038,blush);
  const j=b+.219;
  // Tiny side light in the recessed right reveal. On the narrowest
  // house only part of this opening can be seen from the square.
  span([b,back+.038],[b,t+.186],w=>{
    k.masonry(0,w,0,.193,z,h,course,[[.144,w-.114,1.267,2.082]]);
    k.sash(.144,w-.114,.059,1.267,2.082,f.paint,18+index,0,1,'glass',.274);
  });
  arch(a,b,t,h,.274,back-t,.224,2.893,27,index);
  const k0=div(.5,1,a,b),doorL=k0-.478,doorR=k0+.474;
  k.masonry(a,b,back,back+.215,.163,2.875,course,[[doorL,doorR,z,2.428]]);
  k.panelDoor(doorL,doorR,back-.013,z,2.428,index===2?k.umber:k.reed,index===1?k.stem:white,index===0||index===3,'screen');
  B(a-.013,t-.313,z-.107,b+.014,back+.164,z,stone);
  B(a-.034,t-.312,sqBed-.017,b+.037,t+.093,z-.105,k.chert);
  B(a,t-.289,z-.004,b,t-.267,z+.006,k.pale);
  B(a+.047,t+.207,2.524,b-.044,back+.064,2.818,k.creamBrick);
  // Recessed utility and small plaque clear of the walking line.
  const x=a+.201;
  B(a+.014,back-.149,1.204,a+.309,back+.003,1.41,k.blue);
  text(row.id,x-.017,back-.154,1.324,.114,.071,ivory);
  B(a+.037,back-.117,1.72,a+.234,back+.016,1.814,black);
  rodZ(x+.239,back-.313,2.473,2.536,.066,brassLock,9);
  rodZ(x+.239,back-.313,2.451,2.494,.05,k.opal,9);
  soldiers(l+.003,a-.106,t-.021,h,h+.214,4,index);
  soldiers(b+.109,r-.003,t-.021,h,h+.214,Math.ceil((r-b)*13),index+1);
  soldiers(l,a,t-.012,f.base,f.base+.22,5,index+1);
  soldiers(b,r,t-.014,f.base,f.base+.218,Math.ceil((r-b)*12),index);
  k.sash(f.kitchen,f.kitchen+.788,t+.06,1.227,2.237,f.paint,38+index,0,2,f.shades[2],.519);
  B(f.kitchen-.056,t-.054,1.153,f.kitchen+.843,t+.127,1.219,k.chert);
  const vent=r-.291;
  B(vent-.12,t-.041,2.52,vent+.119,t+.037,2.792,tan);
  B(vent-.091,t-.058,2.546,vent+.091,t,2.77,k.charcoal);
  for(let j=0;j<4;j++)B(vent-.084,t-.061,2.569+j*.052,vent+.086,t-.053,2.578+j*.052,lead);
}
function upper(row,f,i){
  const t=row.t,z=3.192,h=5.223;
  const holes=[[f.x0,f.x0+f.w,z,h+.116],[f.x1,f.x1+f.w,z,h+.116]];
  k.masonry(row.l,row.r,t,t+.241,2.874,brickZ,[blush,course,k.pink,blush][i],holes);
  for(const [j,[a,b]] of holes.entries()){
    const y=t+.061;
    k.sash(a,b,y,z,h+.026,f.paint,i*4+j,.348,1,f.shades[j]);
    B(a+.053,y-.017,z+.044+(h-z)*.041,a+.073,y+.042,z+.73,f.paint);
    B((a+b)*.5-.012,y+.003,z+.043,(a+b)*.5+.014,y+.054,z+.72,f.paint);
    k.masonry(a,b,y+.116,y+.123,h-.013,h+.141,storm,[]);
    arch(a,b,t,h,.067,.178,.237,h+.138,13,i+j);
    soldiers(a-.043,b+.047,t-.023,2.82,z-.081,13,j+i);
  }
  for(const [a,b]of [[row.l,f.x0-.04],[f.x0+f.w+.05,f.x1-.04],[f.x1+f.w+.05,row.r]]){
    soldiers(a,b,t-.018,2.9,3.114,Math.round((b-a)*13),i);
  }
  soldiers(row.l,row.r,t-.017,5.488,5.786,Math.round((row.r-row.l)*13),i);
  B(row.l,t-.074,5.699,row.r,t+.149,5.834,tan);
  B(row.l,t-.177,5.803,row.r,t+.024,5.871,k.zincTop);
  B(row.l,t-.176,5.772,row.r,t-.126,5.852,lead);
  const u=row.l+.18;
  rodZ(u,t-.057,2.949,5.821,.026,white,8);
  for(const g of [3.041,4.616,5.677])B(u-.03,t-.091,g,u+.029,t+.083,g+.059,k.flash);
  tube([v(u,t-.048,2.966),v(u,t-.069,2.834),v(u,t+.106,2.799)],.028,white,7);
  tube([v(u-.014,t-.089,5.731),v(u+.131,t-.125,5.641),v(u+.174,t-.167,5.381),
    v(u+.038,t-.141,5.307),v(u+.072,t-.127,5.548),v(u+.204,t-.067,5.674)],.014,wire,6);
}
function terraceRoof(){
  const l=-18.381,r=.012;
  // Front rake 1.7294, ridge rake +0.3299 / -0.3391, rear -2.445.
  const contour=[[.211,5.804],[1.93,8.775],[5.151,9.818],[8.465,8.695],[9.596,5.93]];
  for(let j=1;j<contour.length;j++){
    const [t,z]=contour[j-1],[d,h]=contour[j],n=Math.round(Math.hypot(d-t,h-z)/.141);
    const pt=(x,f)=>v(x,div(f,1,t,d),div(f,1,z,h));
    const beta=v(0,-(h-z),d-t).unit();
    const p=pt(l,0),q=pt(r,0),u=pt(r,1),w=pt(l,1),shift=beta.scale(.103);
    quad(p,q,u,w,k.raisin);
    quad(p.sub(shift),w.sub(shift),u.sub(shift),q.sub(shift),k.tar);
    quad(p,p.sub(shift),q.sub(shift),q,k.mortar);
    quad(w,u,u.sub(shift),w.sub(shift),k.mortar);
    for(let i=0;i<n;i++){
      // Individual courses overlap in relief. The slopes and the stagger
      // in the laps continue across the party lines as seen in 2025.
      const a=pt(l,i/n).add(beta.scale(h>z?.026:.007)),b=pt(l,(i+1)/n).add(beta.scale(h>z?.007:.026));
      const right=X.scale(r-l);
      quad(a,a.add(right),b.add(right),b,k.shingle[(i*j+6)%8]);
      const e=h>z?a:b;
      quad(e.sub(beta.scale(.025)),e.add(right).sub(beta.scale(.025)),e.add(right),e,k.shingle[(i*7+3)%8]);
      if(j===1||j===4)for(let x=l+(i%2?.144:.009);x<r-.026;x+=.298){
        const f=X.scale(x-l),k0=X.scale(x-l+.007),n=beta.scale(.002);
        quad(a.add(f).add(n),a.add(k0).add(n),b.add(k0).add(n),b.add(f).add(n),k.tar);
      }
    }
    for(const x of [l,r]){
      const left=x<0;
      const a=pt(x,0),b=pt(x,1);
      const down=p=>v(p.x,p.y,5.672);
      if(left)quad(a,b,down(b),down(a),k.creamBrick);
      else quad(down(a),down(b),b,a,k.creamBrick);
      beam(a,b,.091,.072,k.flash,X);
    }
  }
  B(l,-.079,5.807,r,.252,5.879,k.rake);
  B(l,9.452,5.845,r,9.709,5.927,k.flash);
  B(l,5.061,9.796,r,5.248,9.88,k.shingle[6]);
  for(let i=0;i<9;i++){
    const x=-17.319+i*2.077;
    B(x-.116,5.529,9.664,x+.123,5.788,9.791,k.zincTop);
    B(x-.145,5.51,9.782,x+.141,5.819,9.832,k.pale);
  }
  for(const u of [-16.797,-12.687,-7.931,-3.643]){
    B(u-.094,7.213,8.992,u+.091,7.413,9.112,k.rake);
    rodZ(u,7.315,9.104,9.335,.057,lead,8);
  }
}
function dormer(x,y,flip,blind){
  // Top chord +8.75 / +8.39 on the square. Returns intersect the roof
  // below the small bargeboards and let the cheek windows sit in shadow.
  place(v(x,y),flip?X.scale(-1):X,()=>{
    const l=-.751,r=.753,base=6.87,head=8.318,peak=8.681;
    const h=flip?1.147:1.429;
    k.masonry(l,r,0,.129,base,head,ivory,[[-.553,.548,6.984,8.203]]);
    k.sash(-.553,.548,.018,6.984,8.203,white,12+blind,0,2,blind%2?'blind':'curtain',.652);
    tri(v(l,0,head),v(r,0,head),v(0,0,peak),tan);
    for(let j=0;j<4;j++){
      const s=div(j,4,0,.646);
      B(l+s,-.033,head+.077*j,r-s,.031,head+.072+j*.077,white);
    }
    for(const u of [l,r]){
      const a=v(u,-.111,head),b=v(0,-.111,peak),d=Y.scale(h+.182);
      const p=v(u,.019,base-.031),q=v(u,h,head);
      if(u>0)quad(a,a.add(d),b.add(d),b,k.shingle[3]);
      else quad(b,b.add(d),a.add(d),a,k.shingle[3]);
      beam(a,b,.119,.113,k.bone,Y);
      beam(a.add(Z.scale(.066)),b.add(Z.scale(.066)),.179,.027,k.rake,Y);
      for(let j=0;j<15;j++){
        const t=div(j,15,0,h),s=div(j+1,15,0,h),z0=div(j,15,base,head-.029),z1=div(j+1,15,base,head-.029);
        const pt=(d,z)=>v(u,d,z);
        const cover=u<0?k.linen:white;
        if(j<14){
          if(u>0)quad(pt(t,z0),pt(s,z1),pt(s,head),pt(t,head),cover);
          else quad(pt(t,head),pt(s,head),pt(s,z1),pt(t,z0),cover);
        }
        beam(pt(t,z0),pt(t,head),.017,.013,white,X);
      }
      beam(v(u,-.067,head),v(u,h+.043,head),.119,.081,k.flash,X);
      B(u-.043,-.042,base-.025,u+.037,.094,head+.018,white);
    }
  });
}
function rear(row,f,i){
  const {l,r}=row;
  span([r,9.516],[l,9.516],w=>{
    const lights=[[.356,1.344,.235,2.461],[1.729,3.608,1.113,2.504],
      [.472,1.786,3.303,5.132],[2.594,3.825,3.298,5.117]];
    k.masonry(0,w,.001,.271,.081,5.951,[course,rose,blush,k.pink][i],lights);
    k.panelDoor(.356,1.344,.096,.235,2.461,i%2?k.reed:k.charcoal,white,false,'light');
    for(let j=1;j<4;j++){
      const [a,b,z,h]=lights[j];
      k.sash(a,b,.057,z,h,f.paint,j+i,.556,2,f.shades[(i+j)%3]);
    }
    B(.211,-.083,2.563,1.501,.163,2.67,stone);
    B(.06,-.161,5.792,w,.142,5.894,k.rake);
    k.drain(w-.211,-.064,.139,5.847,white);
    B(.247,-.006,.083,1.391,.193,.234,k.chert);
  });
}
export function gardenFences(){
  for(const [j,[x,y,r,t]]of gardenLines.entries())span([x,y],[r,t],w=>{
    const n=Math.ceil(w/1.77),h=j===0?1.837:j===8?1.555:j<4?1.914:1.668;
    for(let i=0;i<=n;i++){
      const a=w*i/n;
      B(a-.038,-.038,.102,a+.043,.042,h+.079,k.umber);
      B(a-.044,-.046,h+.077,a+.048,.049,h+.102,k.rake);
    }
    for(const z of [.336,h-.148])B(.012,-.034,z,w-.012,.023,z+.087,k.stem);
    const k0=Math.ceil(w/.147);
    for(let m=0;m<k0;m++){
      const p=w*m/k0,q=w*(m+1)/k0;
      B(p+.003,-.049,.206,q-.003,-.023,h+(m%3)*.004,[k.umber,k.stem,k.chert,k.shingle[7]][(m+j*3)%4]);
    }
    if(j===8){
      for(const height of [.858,1.106])B(.934,-.089,height,1.297,.036,height+.041,lead);
      beam(v(.062,-.057,.25),v(1.364,-.057,h-.086),.051,.051,k.stem,Y);
    }
  });
}
export function squareMiddle(){
  for(let j=0;j<4;j++){
    const row=arches[j],f=flats[j];
    k.section(row.id+' · vaulted porch and the paired dormers',()=>{
      porch(row,f,j);upper(row,f,j);rear(row,f,j);
      dormer(f.dorm,.642,false,j);
      dormer(f.bay,8.962,true,j+7);
      B(row.l+.017,.24,2.811,row.r-.017,9.376,2.924,k.shadow);
      B(row.l+.017,.24,5.647,row.r-.017,9.376,5.807,k.shadow);
      if(j>0)B(row.l-.099,.183,.118,row.l+.089,9.369,6.172,k.pink);
      if(j===0)B(row.l,.196,.105,row.l+.173,9.437,6.131,blush);
      if(j===3)B(row.r-.236,.189,.109,row.r,9.556,6.248,k.pink);
    });
  }
  k.section('13–19 · four roof pitches, ridge vents and rear garden gates',()=>{
    terraceRoof();gardenFences();
  });
}

