
// George A. Reid Wing. Toronto Heritage Report 3.3 specifies the number
// of bays, transoms, sash counts, pilasters, balcony and pediment types.
// Cornice profiles, remaining upper shutters, portico doors and chimney
// dimensions are interpreted. Heights follow 2692 sections.
import {
  M,B,v,X,Y,Z,pi,tau,quad,face,panel,tri,rod,rodZ,beam,rim,slab,plate,
  span,group,place,frame,rainpipe,text,div,mix,emitter,tube,
  snow,ash,stone,lead,brass,iron,onyx,clear,highGlass,warmWall,lamp,
  ivory,oak,zinc,sill,shell,black,rubber,tile,cream,alloy,
} from './craft.js';
import {reidPlan} from './sharp-plan.js';
import {reidDoors,entryColumns} from './reid-plan.js';
const wall=new M(0x824538,.0215),burnt=new M(0x713c32,.0215),pale=new M(0x95523d,.0215),
  brick=new M(0x8d4836,.0215),lintel=new M(0x713429,.0215),
  surround=new M(0xb7ad9c,.0212),sand=new M(0xaea18c,.0212),cap=new M(0xd1c9b9,.0212),
  shutter=new M(0x2d3833,.0218),slat=new M(0x27312b,.0218),putty=new M(0xc7c3ae,.31),
  wood=new M(0xded7bf,.0218),bronze=new M(0x74553a,.473),floor=new M(0x453f39,.37917),
  room=new M(0x584837,.37919),recess=new M(0x26262a,.3792),vision=new M(0x799297,-8),
  roof=new M(0x474747,.0213),seam=new M(0x5c5d5c,.374),timber=new M(0x37352c,.0218),
  blackIron=new M(0x313438,.391),rail=new M(0x544e47,.42);
function heads(a,b,z){
  const c=(a+b)*.5,r=(b-a)*.5,f=(i,h)=>v(c+(i-6.5)*(r+.026+h*.158)/6.5,-.052-.042*h,z+h*.327);
  for(let i=0;i<13;i++){
    const p=f(i+.041,0),q=f(i+.969,0),s=f(i+.969,1),t=f(i+.041,1);
    const m=i===6?surround:[brick,lintel,pale,burnt][i%4];
    quad(p,q,s,t,m);
    for(let [u,l] of [[p,q],[q,s],[s,t],[t,p]])quad(l,u,u.add(Y.scale(.119)),l.add(Y.scale(.119)),m);
  }
  B(c-.086,-.119,z+.316,c+.093,.017,z+.378,cap);
  B(c-.054,-.133,z-.025,c+.062,-.071,z+.031,cap);
}
function shutterLeaf(a,b,z,h,side){
  const c=(a+b)*.5;
  B(a+.017,-.124,z+.021,b-.017,-.034,h-.021,shutter);
  frame(a,b,-.184,z,h,.05,.08,slat);
  B(a,-.164,(z+h)*.5-.031,b,-.088,(z+h)*.5+.031,slat);
  const n=Math.floor((h-z)/.09);
  for(let i=0;i<n;i++){
    const y=div(i+.31,n,z,h);
    if(y<z+.055||y>h-.054||Math.abs(y-(z+h)*.5)<.054)continue;
    quad(v(a+.045,-.19,y),v(b-.045,-.19,y),v(b-.045,-.126,y+.063),v(a+.045,-.126,y+.063),shutter);
  }
  for(let q of [z+.182,h-.18]){
    const x=side===0?b:a;
    rodZ(x,-.178,q-.068,q+.073,.018,blackIron,6);
    B(Math.min(x,c),-.186,q-.023,Math.max(x,c),-.164,q+.023,rail);
  }
}
function sash(a,b,z,h,courses,shutters,index){
  const r=(b+a)*.5,mid=(z+h)*.5;
  B(a-.127,-.207,z-.151,b+.134,.298,z+.017,cap);
  B(a-.114,-.176,z-.202,b+.117,.026,z-.142,surround);
  frame(a,b,.046,z,h,.093,.193,wood);
  for(let i of [0,1]){
    const y=i?.129:.183,t=i?mid-.014:z+.064,u=i?h-.076:mid+.041;
    frame(a+.069,b-.068,y,t,u,.056,.094,putty);
    panel(a+.12,b-.119,y+.054,t+.054,u-.051,index%3?vision:highGlass);
    for(let k=1;k<4;k++){
      const x=div(k,4,a+.097,b-.102);
      B(x-.013,y+.016,t+.043,x+.013,y+.077,u-.048,wood);
    }
    for(let k=1;k<courses;k++){
      const h=div(k,courses,t+.034,u-.045);
      B(a+.094,y+.018,h-.014,b-.091,y+.083,h+.014,wood);
    }
  }
  B(a+.076,.097,mid-.033,b-.079,.228,mid+.043,putty);
  heads(a,b,h);
  if(shutters){
    const d=(b-a)*.465;
    shutterLeaf(a-d-.034,a-.035,z,h,0);
    shutterLeaf(b+.035,b+d+.034,z,h,1);
  }
  const dir=index%2?1:-1;
  B(r-.051,1.561,z+.054,r+.064,1.949,z+.813,timber);
  B(a+.054,1.522,z+.804,b-.051,1.992,z+.888,oak);
  B(r-.25,1.663,z+.889,r+.228,1.691,z+1.474,index%2?cream:tile);
  if(index%3===1)B(a+.078,.443,mid+.478,b-.077,.501,h-.031,cream);
  if(index%3===2)B(r+dir*.369,1.035,h-.443,r+dir*.418,1.468,h-.231,lamp);
}
function juliet(a,b,z,h){
  frame(a,b,.092,z,h,.083,.191,wood);
  const t=h-.548,c=(a+b)*.5;
  for(let i=0;i<2;i++){
    const l=i?c:a+.077,r=i?b-.073:c;
    frame(l,r,.131,z+.017,t,.056,.089,putty);
    panel(l+.042,r-.036,.186,z+.069,t-.026,vision);
    for(let j=1;j<6;j++){
      const s=div(j,6,z+.024,t);
      B(l,.119,s-.019,r,.193,s+.017,putty);
    }
    B((l+r)*.5-.013,.117,z+.041,(l+r)*.5+.014,.177,t-.069,putty);
    rodZ(i?l+.081:r-.076,.05,z+1.079,z+1.268,.022,bronze,8);
  }
  frame(a+.07,b-.077,.111,t,h-.074,.05,.116,putty);
  panel(a+.104,b-.122,.182,t+.049,h-.109,vision);
  for(let i=1;i<4;i++){
    const x=div(i,4,a+.083,b-.073);
    B(x-.016,.107,t,x+.018,.201,h-.048,putty);
  }
  heads(a,b,h);
  B(a-.204,-.478,z-.156,b+.204,.383,z,cap);
  B(a-.157,-.437,z-.219,b+.158,-.079,z-.141,sand);
  for(let h of [.141,.741,.931])rod(v(a-.119,-.389,z+h),v(b+.118,-.389,z+h),.024,blackIron,8);
  for(let x of [a-.114,b+.116]){
    rodZ(x,-.391,z-.027,z+1.001,.031,rail,8);
    for(let h of [.143,.925])rod(v(x,-.389,z+h),v(x,.07,z+h),.023,blackIron,6);
  }
  for(let k=0;k<16;k++){
    const x=div(k+.5,16,a-.118,b+.12);
    B(x-.014,-.403,z+.128,x+.014,-.371,z+.913,blackIron);
    if(k%2)rod(v(x-.057,-.391,z+.747),v(x+.068,-.391,z+.917),.012,rail,5);
    else rod(v(x+.057,-.391,z+.747),v(x-.069,-.391,z+.917),.012,rail,5);
  }
}
function oldEntry(a,b,z,h,main){
  frame(a,b,.051,z,h,.088,.193,putty);
  const n=main?2:1,t=h-(main?.537:.601);
  for(let j=0;j<n;j++){
    const x=div(j,n,a+.077,b-.074),y=div(j+1,n,a+.077,b-.074);
    frame(x,y,.121,z+.028,t,.09,.101,shutter);
    panel(x+.079,y-.087,.173,z+.867,t-.078,clear);
    B(x+.072,.135,z+.082,y-.068,.263,z+.887,shutter);
    frame(x+.139,y-.144,.084,z+.153,z+.783,.039,.063,slat);
    B(x+.182,.083,z+.211,y-.189,.122,z+.737,timber);
    const p=j?x+.16:y-.163;
    rodZ(p,-.009,z+.923,z+1.31,.022,brass,8);
    for(let q of [.946,1.288])rod(v(p,-.013,z+q),v(p,.154,z+q),.017,bronze,7);
  }
  frame(a+.067,b-.064,.081,t,h-.077,.068,.141,wood);
  panel(a+.119,b-.126,.172,t+.071,h-.122,vision);
  const l=main?6:4;
  for(let j=1;j<l;j++){
    const x=div(j,l,a+.089,b-.086);
    B(x-.017,.084,t,x+.013,.155,h-.067,putty);
  }
  B(a-.086,-.169,z-.091,b+.096,.429,z+.024,cap);
  if(main){
    B(a-.42,-.197,h-.022,b+.42,.063,h+.371,cap);
    frame(a-.344,b+.342,-.223,h+.037,h+.316,.018,.029,sand);
    text('ONTARIO COLLEGE OF ART',(a+b)*.5,-.225,h+.179,b-a+.392,.135,graphite);
  } else heads(a,b,h);
}
const graphite=new M(0x393733,.406);
function cornice(w,gable){
  for(let [z,h,d,m] of [[8.057,8.139,.108,cap],[8.139,8.312,.141,surround],
      [8.317,8.381,.268,cap],[8.38,8.489,.362,sand],[8.491,8.574,.392,cap],[8.574,8.633,.417,seam]])
    B(-d,-d,z,w+d,.422,h,m);
  const n=Math.floor(w/.314);
  for(let i=0;i<n;i++){
    const x=(i+.5)*w/n;
    B(x-.074,-.265,8.207,x+.073,-.107,8.334,cap);
  }
  if(!gable)return;
  const r=w*.5;
  tri(v(0,-.025,8.564),v(w,-.025,8.564),v(r,-.025,11.803),wall);
  for(let s of [-1,1]){
    for(let [z,d,u,q,m] of [[8.456,-.162,.166,.247,sand],[8.562,-.236,.143,.236,cap],[8.691,-.283,.111,.16,seam]])
      beam(v(r+s*(r+.131),d,z),v(r,d,z+3.152),u,q,m,Y);
  }
  const h=9.751;
  rod(v(r,.023,h),v(r,-.081,h),.636,vision,36);
  rod(v(r,.021,h),v(r,-.064,h),.72,room,36);
  for(let i=0;i<28;i++){
    const at=(j,d,y)=>v(r+d*Math.cos(j*tau/28),y,h+d*Math.sin(j*tau/28));
    const p=at(i+.035,.654,-.167),q=at(i+.963,.654,-.167),s=at(i+.963,.889,-.167),t=at(i+.035,.889,-.167);
    quad(p,t,s,q,i%7?[brick,burnt,lintel][i%3]:cap);
    quad(p,q,q.add(Y.scale(.163)),p.add(Y.scale(.163)),stone);
  }
  for(let i=0;i<28;i++){
    const t=i*tau/28,u=(i+1)*tau/28;
    beam(v(r+.598*Math.cos(t),-.166,h+.598*Math.sin(t)),v(r+.598*Math.cos(u),-.166,h+.598*Math.sin(u)),.142,.084,wood,Y);
  }
  for(let side of [-.239,.239]){
    B(r-.538,-.128,h+side-.016,r+.538,-.096,h+side+.016,putty);
    B(r+side-.016,-.128,h-.539,r+side+.016,-.092,h+.539,putty);
  }
}
function elevation(w,side){
  const centre=side===1,west=side===3,rear=side===4,n=rear?9:3;
  B(0,.004,.081,w,.457,1.057,wall);
  B(0,-.021,4.227,w,.447,5.308,wall);
  B(0,-.018,7.548,w,.449,8.192,wall);
  B(-.054,-.095,1.021,w+.052,.364,1.16,cap);
  B(-.071,-.071,1.161,w+.069,.345,1.239,surround);
  B(side===0||west?2.431:0,2.327,.127,w-(rear||west?2.434:0),2.542,8.536,rear?floor:room);
  for(let i=0;i<n;i++){
    const left=i*w/n,right=(i+1)*w/n,cx=(left+right)*.5;
    const french=centre,main=west&&i===1,minor=side===0&&i===1;
    let a=cx-(main?1.05:minor?.672:rear?1.223:french?.864:.797),b=2*cx-a;
    if(!west&&!centre&&!rear&&i!==1){const t=i===0?.331:-.329;a+=t;b+=t;}
    B(left,.005,1.208,a,.459,4.26,brick);
    B(b,.004,1.205,right,.453,4.26,brick);
    if(!main&&!minor){
      panel(a+.075,b-.086,-.014,.327,.947,recess);
      frame(a+.032,b-.037,-.097,.262,.956,.047,.121,surround);
      for(let j=1;j<5;j++){
        const x=div(j,5,a+.066,b-.068);
        B(x-.019,-.114,.327,x+.017,-.043,.905,blackIron);
      }
    }
    if(main||minor)oldEntry(a,b,1.245,4.247,main);
    else if(french)juliet(a,b,1.237,4.247);
    else {
      B(a,.004,1.206,b,.458,1.607,wall);
      sash(a,b,1.607,4.247,3,!rear,i+side);
    }
    const r=rear?1.081:centre?.831:.763;
    const c=(a+b)*.5;
    B(left,.004,5.302,c-r,.464,7.594,wall);
    B(c+r,.003,5.303,right,.46,7.593,wall);
    sash(c-r,c+r,5.309,7.574,2,!centre&&!rear,side+i+3);
  }
  if(centre){
    for(let x of [.261,w/3,w*2/3,w-.261]){
      B(x-.212,-.231,1.465,x+.213,.081,7.857,brick);
      for(let [z,h,d,r,m] of [[1.211,1.336,.372,.331,sand],[1.33,1.501,.318,.264,cap],
        [7.539,7.701,.274,.247,surround],[7.698,7.966,.378,.293,cap],[7.957,8.103,.403,.375,surround]])
        B(x-r,-d,z,x+r,.028,h,m);
    }
  }
  if(!rear)for(let x of [centre?.062:w-.216])rainpipe(x,-.296,.31,8.671,.045,seam);
  cornice(w,west||centre);
}

function stairs(d,main){
  const {cx:x,w,pad,n}=d;
  for(let i=0;i<n;i++){
    const y=-pad-(i+1)*.327,z=1.245-i*.172;
    B(x-w-.061,y,.145,x+w+.061,y+.339,z,sand);
    B(x-w-.094,y-.032,z-.046,x+w+.094,y+.057,z+.006,cap);
  }
  if(!main)B(x-w-.061,-pad,.129,x+w+.061,.209,1.245,surround);
  for(let dir of [-1,1]){
    const u=x+dir*w;
    for(let y of [-.189,-pad-.109,-pad-1.895]){
      const z=y< -pad-.4?.385:1.247;
      rodZ(u,y,z-.011,z+.891,.028,blackIron,8);
      rodZ(u,y,z-.013,z+.073,.067,rail,8);
    }
    for(let h of [.159,.886])tube([v(u,-.091,1.245+h),v(u,-pad-.113,1.245+h),v(u,-pad-1.896,.385+h),v(u,-pad-2.051,.385+h)],.028,rail,8);
    const n=Math.round((pad+1.793)/.152);
    for(let j=0;j<n;j++){
      const y=div(j+.5,n,-.204,-pad-1.897),z=1.245+Math.min(0,(y+pad+.113)*.482);
      rodZ(u,y,z+.151,z+.882,.012,blackIron,5);
    }
  }
  if(!main)return;
  const arc=r=>Array.from({length:29},(_,i)=>[x-r*Math.cos(pi*i/28),-r*Math.sin(pi*i/28)]);
  slab(arc(2.541),.113,1.249,sand,cap);
  for(let [z,h,r,m] of [[4.624,4.765,2.548,cap],[4.765,4.949,2.614,surround],
    [4.948,5.027,2.72,cap],[5.03,5.116,2.733,seam]])slab(arc(r),z,h,m);
  for(let [u,t] of entryColumns){
    B(u-.231,t-.231,1.23,u+.231,t+.231,1.366,surround);
    for(let [z,h,r,s,m] of [[1.36,1.448,.241,.232,cap],[1.44,1.562,.189,.153,stone],
      [1.563,4.307,.159,.137,wood],[4.302,4.358,.158,.173,putty],[4.354,4.417,.171,.169,stone],
      [4.419,4.54,.16,.226,putty]])rodZ(u,t,z,h,r,m,16,s);
    B(u-.232,t-.231,4.539,u+.232,t+.232,4.638,cap);
  }
  for(let u of [x-2.217,x+2.219]){
    B(u-.182,-.234,1.291,u+.182,.035,4.639,wood);
    B(u-.246,-.288,4.42,u+.243,.039,4.635,putty);
  }
  rodZ(x,-1.434,4.119,4.635,.023,blackIron,7);
  rodZ(x,-1.434,3.79,4.116,.157,lamp,8,.119);
  rodZ(x,-1.434,4.101,4.226,.201,rail,8,.063);
  rodZ(x,-1.434,3.728,3.795,.097,rail,8,.183);
  emitter(v(x,-1.531,3.939),3.879,.642,0xf7d2a4);
}
function gables(){
  const origin=[610.732,-1081.113];
  place(v(...origin),v(.99994,.01092),()=>{
    const w=39.197,k=19.829,l=14.272,r=25.407,s=6.331;
    const roofPoint=(x,y)=>v(x,y,11.803-Math.abs(y-s)*.49);
    const p=roofPoint(-.272,s),q=roofPoint(w+.03,s),t=roofPoint(k,s);
    const a=roofPoint(-.272,-.243),b=roofPoint(w+.032,-.243);
    const u=roofPoint(l,-.243),v1=roofPoint(r,-.243);
    const e=roofPoint(-.272,12.921),g=roofPoint(w+.035,12.921);
    quad(a,u,t,p,roof);quad(v1,b,q,t,roof);quad(p,q,g,e,roof);
    const c=v(k,-1.004,11.803),i=v(l,-1.004,u.z),j=v(r,-1.004,u.z);
    quad(i,c,t,u,roof);quad(c,j,v1,t,roof);
    beam(t,u,.092,.124,seam,Z);beam(v1,t,.091,.124,seam,Z);
    beam(q,p,.162,.213,seam,Z);beam(c,t,.131,.183,seam,Z);
    for(let n=0;n<31;n++){
      const x=div(n+.5,31,-.209,w);
      const y=x>l&&x<r?s-(x<k?(k-x)/(k-l):(x-k)/(r-k))*(s+.247):-.239;
      beam(roofPoint(x,y),roofPoint(x,s),.024,.031,seam,Z);
      beam(roofPoint(x,s),roofPoint(x,12.911),.024,.03,seam,Z);
    }
    for(let x of [14.313,25.271])B(x-.062,-.777,.114,x+.033,.111,8.517,wall);
    for(let x of [14.312,25.275])B(x-.069,-1.063,7.964,x+.121,.306,8.528,surround);
    B(37.025,11.599,8.147,38.139,12.509,10.699,brick);
    B(36.963,11.552,10.623,38.218,12.59,10.811,cap);
    B(37.082,11.641,10.814,38.107,12.477,10.986,burnt);
    for(let x of [37.354,37.86]){
      rodZ(x,12.103,10.958,11.327,.166,pale,10,.134);
      rodZ(x,12.103,11.301,11.355,.167,lintel,10);
    }
  });
}
export function reidWing(){
  group('OCAD / George Reid · park doors, shutters and bull’s-eyes');
  for(let [j,[a,b]] of [[0,1],[2,3],[4,5],[7,0],[6,7]].entries())span(reidPlan[a],reidPlan[b],w=>elevation(w,j));
  group('OCAD / George Reid · original west portico and cross-gable');
  for(let k=0;k<2;k++){
    const d=reidDoors[k];
    place(v(...d.o),v(...d.a),()=>stairs(d,k===0));
  }
  gables();
}
