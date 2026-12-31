// Planter platforms, beds, memorial plinth and the staggered construction
// yard adjoining the gardens. Assembly marks use the City 2025 ortho.
// The planted species mix and perforations on the signs are interpretation.
import {
 M,B,plate,curtain,quad,tri,slab,strip,bay,span,tube,pole,v,sides,ccw,between,group,
 steel,grout,bitumen,aluminium,white,concrete,brass,nickel,soffit,gasket,TAU,teak,
 sand,near,elm,type,led,warm,bronze,stations,disk
} from './construction.js';
import {inscription} from './strokes.js';
import {ring,inside,closeTo} from './navigation.js';
import {office,elizabethBounds,chargeStem,greenKiosk,guards75} from './elizabeth-plan.js';
import {
  hard,soil,lane,terrace,diversity,courtyard,seftonMain,seftonUpper,seftonCorner,
  parkBed,memorial,anniversary,northWood,stoneBenches,trunk75,beds,stripSeats,
  springChairs,plaque,urns,littleHouse,herbFrame,lamps,boards,enclosure,tools75,work75
} from './elizabeth-courts.js';
const loam=new M(0x705741,.0217),mulch=new M(0x776557,.0216),walk=new M(0xbcae9e,.0214),
 beige=new M(0xc2b5a3,.0214),turf=new M(0x6f7d48,.0217),under=new M(0x58653d,.0217),
 timber=new M(0x8b6f52,.0218),grain=new M(0x6d563e,.0218),bark=new M(0x493b2d,.0218),
 pale=new M(0xb59979,.0218),peeled=new M(0xa2815f,.0218),sapwood=new M(0xc1a586,.0218),
 red=new M(0xb02635,.0218),indigo=new M(0x324652,.0218),yellow=new M(0xd0a839,.0218),
 mahogany=new M(0x613637,.0218),navy=new M(0x16365c,.371), letter=new M(0xdbc594,.418),
 heritage=new M(0x174362,.413), ochre=new M(0x916832,.421),
 planter=new M(0x4a4c4c,.319),faint=new M(0x938065,.0214),
 granite=new M(0x918b82,.0216),quartz=new M(0xaba599,.0216),pebble=new M(0x796e64,.0216),
 umber=new M(0x432f2c,.367),oxide=new M(0x5e4541,.411),patina=new M(0x715350,.45),
 iron=new M(0x392e2b,.42),coral=new M(0x855941,.38),plateDark=new M(0x4b4136,.362),
 reed=new M(0x544a35,.0218),pink=new M(0xdc9897,.022), tar=new M(0x554d48,.0215),
 vine=[0x586536,0x4d602e,0x728448,0x74833c,0x6b7442,0x3b562f,0x43482a,0x465a2c,0x657f37].map(x=>new M(x,.0217));
const random=q=>Math.abs(8519.41317*Math.cos(q*.45667+.339))%1;
const world=(x,y,angle,u,t)=>[x+Math.cos(angle)*u-Math.sin(angle)*t,y+Math.cos(angle)*t+Math.sin(angle)*u];
const row=(x,y,a,d)=>[world(x,y,a,-d/2,0),world(x,y,a,d/2,0)];
function plant(x,y,z,h,r,id,flower=false){
 const stem=v(x,y,z-.024),m=8+(id%5);
 for(let i=0;i<m;i++){
   const a=i*2.399963+id*4.481,k=1-i/(m+1),s=Math.pow(k,.59)*r,
     tip=v(x+Math.cos(a)*s*.664,y+Math.sin(a)*s*.664,
       z+h*(.76-.489*k+.197*random(i+id))),
     mid=between([x,y],[tip.x,tip.y],.47);
   const base=v(...mid,z+(tip.z-z)*.36);
   const leaf=(t,az,p)=>{
     const dx=Math.cos(az),dy=Math.sin(az),length=r*t;
     const left=p.add(v(.491*dx-.243*dy,.491*dy+.243*dx,.268).scale(length));
     const right=p.add(v(.597*dx+.221*dy,.597*dy-.221*dx,.281).scale(length));
     const apex=p.add(v(dx*.987,dy*.987,.027+random(id+i)*.412).scale(length));
     const ridge=p.add(v(.53*dx,.53*dy,.408).scale(length));
     const m=vine[Math.floor(random(id+i+az)*vine.length)],n=vine[Math.floor(random(id+3*i+az)*vine.length)];
     tri(p,right,ridge,m);tri(right,apex,ridge,m);tri(p,ridge,left,n);tri(left,ridge,apex,n);

   };
   if(i<6){
     tube(stem,tip,Math.min(.013,r*.028),reed,3);
   }else{
     const t=v((tip.x-x)*.05,(tip.y-y)*.074,.0121);
     tri(stem,tip,tip.add(t),reed);
   }
   leaf(.517,a,tip);
   leaf(.423,a-1.616,tip);
   if(i%2===0)leaf(.501,a+.781,tip.add(stem).scale(.5));
   if(flower&&i%3===0){
     for(let j=0;j<5;j++){
       const b=j*TAU/5+(i%2)*.239;
       const pt=(n,w,t)=>tip.add(v(n*Math.cos(b)-w*Math.sin(b),n*Math.sin(b)+w*Math.cos(b),t));
       quad(tip,pt(.023,-.02,.013),pt(.043,0,.026),pt(.024,.018,.016),id%3?pink:white);
     }
   }
 }
}
function orchard(r,z,n,size,seed,flowers=false){
 const [l,b,a,t]=r;
 for(let i=0;i<n;i++){
   const d=size*(.625+.398*random(i+seed));
   const h=Math.min(d*.92,(a-l)*.437),v0=Math.min(d*.92,(t-b)*.437);
   const x=l+h+random(i*13.63+seed)*(a-l-2*h),y=b+v0+random(i*9.29+seed*.18)*(t-b-2*v0);
   plant(x,y,z,d*1.091,d*.693,i+seed,flowers&&i%4===0);
 }
}
function boxBed(region,soilTop,wood=true){
 const [x,b,r,y]=region,p=ring(region);
 B(x+.07,b+.07,hard-.005,r-.07,y-.07,soilTop-.058,loam);
 for(const [i,[u,t]]of p.entries()){
   const [x0,y0]=p[(i+1)%p.length],f=bay([u,t],[x0,y0]);
   const count=wood?Math.max(1,Math.round((soilTop-hard)/.14)):1;
   for(let k=0;k<count;k++){
     const z=hard+(soilTop-hard)*k/count;
     const trim=k%2?i%2:1-i%2;
     f.box(trim?.099:0,0,z+.003,f.n-(trim?.1:0),.099,z+(soilTop-hard)/count-.002,
       wood?[timber,pale,peeled,sapwood][(i*2+k)%4]:granite);
     if(wood)for(const a of [.156,f.n-.157]){
       const h=z+(soilTop-hard)/count*.5;
       tube(f.p(a,-.008,h),f.p(a,.009,h),.011,nickel,6);
     }
   }
   f.box(.002,-.007,soilTop,f.n-.003,.113,soilTop+.023,wood?pale:quartz);
 }
}
function chair(x,y,a,m){
 const f=bay(...row(x,y,a,.889)),p=(s,t,z)=>f.p(.445+s,t,hard+z);
 for(const x0 of [-.316,.316]){
   const d=x0+.445;
   f.box(d-.037,-.327,hard,d+.036,-.258,hard+.632,m);
   f.box(d-.061,-.375,hard+.61,d+.079,.374,hard+.662,m);
   tube(p(x0,-.287,.42),p(x0,.452,.046),.048,m,5);
   tube(p(x0,.18,.33),p(x0,.398,.918),.027,m,6);
 }
 for(let j=0;j<6;j++){
   const s=-.299+j*.101;
   f.box(.106,s,hard+.401-j*.021,.787,s+.092,hard+.44-j*.021,m);
 }
 for(let j=0;j<7;j++){
   const l=-.31+.089*j,r=l+.081,h=.914+.094*Math.sin(Math.PI*j/6);
   const s=p(l,.213,.262),t=p(r,.213,.262),u=p(r,.431,h),v1=p(l,.431,h);
   quad(s,t,u,v1,m);
   const delta=v(.026*Math.sin(a),-.026*Math.cos(a),0);
   quad(t.add(delta),s.add(delta),v1.add(delta),u.add(delta),m);
   quad(u,v1,v1.add(delta),u.add(delta),m);
 }
 tube(p(-.337,.344,.601),p(.337,.344,.601),.029,timber,5);
}
function emptySeat([l,b,r,t],m){
 const wide=r-l>t-b;
 const f=wide?bay([l,b],[r+.001,b]):bay([r,b],[r,t+.001]);
 const d=wide?t-b:r-l;
 for(let j=0;j<4;j++)f.box(0,j*d/4,hard+.391,f.n,(j+1)*d/4-.006,hard+.448,m);
 for(const x of [.083,f.n-.142]){
   for(const u of [.025,d-.085])f.box(x,u,hard-.015,x+.074,u+.062,hard+.391,m);
   f.box(x-.019,.025,hard+.336,x+.079,d-.022,hard+.399,m);
 }
 f.box(.038,.067,hard+.31,f.n-.034,.092,hard+.372,m);
}
// Low-relief silhouettes on the OHT roundel. The provincial shield,
 // supporters, scroll and antler positions follow the CreateTO photograph.
 // Fine heraldic charges are intentionally not claimed as a facsimile.
function armorial(f,x,z){
 const point=(u,v1,y=-.074)=>f.p(x+u,y,z+v1);
 const arm=(q,m,width=.0027)=>{
   for(let k=0;k<q.length-1;k++)tube(point(...q[k]),point(...q[k+1]),width,m,5);
 };
 const shield=[[-.035,.035],[.035,.035],[.03,-.011],[.019,-.029],[0,-.049],[-.019,-.029],[-.03,-.011],[-.035,.035]];
 arm(shield,letter,.0036);arm([[-.034,.009],[.034,.009]],letter);
 arm([[-.032,.022],[.034,.022]],letter);arm([[0,.036],[0,.009]],letter);
 for(let s of [-1,1]){
   arm([[0,-.035],[.017*s,-.012],[.02*s,-.003]],letter);
   arm([[.014*s,-.013],[.005*s,-.009]],letter);
   arm([[.066*s,.047],[.055*s,.029],[.07*s,-.009],[.078*s,-.026]],letter,.0061);
   arm([[.066*s,.019],[.034*s,.041]],letter,.0046);
   arm([[.059*s,.018],[.038*s,.014]],letter,.0037);
   arm([[.066*s,-.009],[.051*s,-.025],[.065*s,-.049]],letter,.0041);
   arm([[.069*s,-.009],[.087*s,-.031],[.083*s,-.055]],letter,.0035);
   arm([[.054*s,.052],[.043*s,.069],[.044*s,.081]],letter);
   arm([[.064*s,.045],[.087*s,.065],[.086*s,.076]],letter);
   arm([[.065*s,.046],[.067*s,.082]],letter);
   arm([[.024*s,.036],[.028*s,.053],[.018*s,.046],[.011*s,.059],[0,.045]],letter,.0044);
   arm([[.091*s,-.058],[.056*s,-.051],[.021*s,-.067],[0,-.069]],letter,.0041);
 }
}
function roundel(f,x,z,r){
 for(let i=0;i<32;i++){
   const k=i*TAU/32,b=(i+1)*TAU/32;
   const pt=(a,w)=>f.p(x+r*w*Math.cos(a),-.069,z+r*w*.833*Math.sin(a));
   quad(pt(k,.909),pt(k,1),pt(b,1),pt(b,.909),letter);
 }
 armorial(f,x,z);
}
function castRelief(f,x,y,z){
 // A shallow bronze silhouette occupies the inset on the granite base.
 // This is a graphic indication of the casting, not a portrait asset.
 const contour=[[-.076,-.068],[-.072,-.044],[-.05,-.032],[-.054,-.009],[-.064,.01],
   [-.063,.036],[-.057,.053],[-.034,.067],[-.007,.074],[.016,.072],[.037,.063],
   [.049,.045],[.051,.019],[.047,.006],[.056,-.021],[.08,-.031],[.08,-.068]];
 const mid=f.p(x-.008,y-.015,z+.003);
 const at=(u,t)=>f.p(x+u,y,z+t);
 for(let i=0;i<contour.length;i++){
   const j=(i+1)%contour.length;
   tri(mid,at(...contour[j]),at(...contour[i]),i<7?brass:plateDark);
 }
 for(const [a,b,c,d]of [[-.054,.052,-.018,.065],[-.018,.065,.039,.049],
   [-.067,-.055,-.037,-.044],[-.037,-.044,-.011,-.062],[.043,-.027,.054,-.061]]){
   tube(f.p(x+a,y-.007,z+b),f.p(x+c,y-.008,z+d),.0041,brass,5);
 }
}
// Only the historical subject and the two dates are set in full. The rows
// give paragraph layout at this scale, not a transcription of the plaque.
function lines(f,x,y,z0,w,count,pitch,colour){
 // Interrupted baselines record the present layout in relief. Avoid an
 // invented text, large continuous bars or unlicensed plaque copy.
 for(let j=0;j<count;j++){
   const z=z0-j*pitch;
   let t=x-w*.5+(j===0?.013:0);
   const r=t+(j===count-1?w*.718:w);
   let k=0;
   while(t<r-.001){
     const u=Math.min(t+pitch*(.91+2.7*random(j+t*17.989)),r);
     for(let a=t;a<u-.001;){
       const f0=random(k*13.913+j), t1=Math.min(u,a+pitch*(.126+f0*.252));
       if(t1-a>.001){
         const base=z-.069*pitch*random(j*5.28+k);
         f.front(a,t1,y,base,base+pitch*(.21+.221*random(k+j)),colour);
         if(k%3===0)f.front(a+.0002,Math.min(t1+.0001,a+.0024),y-.0011,
           base+.124*pitch,base+pitch*.503,colour);
       }
       a=t1+pitch*.053;k++;
     }
     t=u+pitch*.306;
   }
 }
}
function lumb(){
 const [x,y]=plaque;
 pole(x,y,hard-.01,1.192,.053,navy,10);
 pole(x,y,1.04,1.179,.071,brass,12);
 pole(x,y,hard-.011,hard+.059,.125,bronze,10);
 for(const sign of [-1,1]){
   const a=[x,y-.659*sign],b=[x,y+.659*sign];
   const f=bay(a,b);
   for(let j=0;j<2;j++){
     const z=1.974,m=j?heritage:letter,d=j?-.064:-.058,r=j?.143:.167;
     const run=[[.026+j*.018,1.141+j*.012],[1.292-j*.018,1.141+j*.012],
        [1.292-j*.018,z-j*.012],[.939,z-j*.012]];
     for(let i=0;i<=20;i++){
       const q=i*Math.PI/20;
       run.push([.659+r*Math.cos(q),z+r*Math.sin(q)*.881+.062]);
     }
     run.splice(4,0,[.884,z+.009-j*.011],[.839,z+.036-j*.009]);
     run.push([.479,z+.036-j*.009],[.434,z+.009-j*.011],
       [.367,z-j*.012],[.053+j*.019,z-j*.012],[.026+j*.018,z-.026-j*.012]);
     const o=f.p(.659,d,1.614);
     for(let i=0;i<run.length;i++){
       const [l,h]=run[i],[r,t]=run[(i+1)%run.length];
       tri(o,f.p(l,d,h),f.p(r,d,t),m);
       if(j===0)quad(f.p(l,d,h),f.p(l,0,h),f.p(r,0,t),f.p(r,d,t),brass);
     }
   }
   roundel(f,.659,2.044,.149);
   span(a,b,()=>type('JEAN LUMB, C.M., 1919-2002',.659,-.071,1.877,.937,.047,letter,0,.005));
   lines(f,.659,-.073,1.816,1.133,16,.0341,letter);
   lines(f,.659,-.071,1.202,.938,1,.035,letter);
 }
}
function shed(){
 const [x,b,r,t]=littleHouse;
 const top=hard+1.794;
 const q=ring(littleHouse);
 for(let i=0;i<4;i++){
   const a=q[i],e=q[(i+1)%4],f=bay(a,e);
   const count=Math.round(f.n/.131);
   for(let j=0;j<count;j++)f.box(j*f.n/count,.005,hard,(j+1)*f.n/count-.007,.116,top,j%3?timber:peeled);
   if(i===2){
     for(let k=0;k<2;k++){
       const l=.323+.979*k;
       f.box(l,-.034,hard+.035,l+.967,.008,top-.049,grain);
       for(let i=0;i<7;i++)f.box(l+.008+i*.137,-.055,hard+.091,l+.139+i*.137,-.029,top-.12,timber);
       f.box(l+.098,-.07,1.048,l+.39,-.051,1.439,white);
       lines(f,l+.246,-.075,1.37,.231,7,.027,steel);
       f.box(l+(k===0?.863:.083),-.096,1.028,l+(k===0?.888:.111),-.042,1.154,nickel);
     }
   }
   if(i%2===1){
     tri(f.p(0,0,top),f.p(f.n,0,top),f.p(f.n/2,0,top+.383),timber);
   }
 }
 const m=(b+t)/2;
 strip([[x-.082,m],[x-.082,b-.112]],r-x+.17,0,[top+.316,top-.093],[top+.411,top+.003],steel);
 strip([[x-.088,t+.108],[x-.088,m]],r-x+.173,0,[top-.084,top+.319],[top+.006,top+.414],grout);
 tube(v(x-.095,m,top+.429),v(r+.093,m,top+.429),.033,nickel,7);
}
function gardenSign(){
 const [l,b,r,t]=herbFrame,h=1.789;
 const a=[r,b],e=[r,t],f=bay(a,e);
 for(const u of [.083,f.n-.078]){
   f.box(u-.057,-.078,hard,u+.054,.078,h+.147,elm);
   f.box(u-.084,-.103,h+.131,u+.079,.113,h+.174,sapwood);
 }
 f.box(.114,-.025,.756,f.n-.113,.066,h+.043,teak);
 f.front(.157,f.n-.151,-.033,.844,h,milkPaint);
 span(a,e,()=>type('Welcome to Diversity Garden',f.n*.5,-.041,h-.108,f.n-.469,.084,red,1,.007));
 for(let k=0;k<4;k++){
   const x=.267+k*.365;
   f.front(x,x+.275,-.038,1.138,1.411,k%2?navy:under);
   lines(f,x+.131,-.038,1.069,.253,5,.027,steel);
 }
}
const milkPaint=new M(0xe6dfcc,.0213);
function chargePoint(){
 const shell=new M(0x13548c,.421),box=new M(0x11604d,.413),
   source=new M(0x7eb0cc,.482),ironwork=new M(0x303538,.384);
 const [x,y]=chargeStem;
 pole(x,y,hard-.022,hard+.043,.209,steel,13);
 pole(x,y,hard+.012,hard+3.169,.103,aluminium,17);
 pole(x,y,hard+2.943,hard+3.259,.153,white,13);
 for(const [a,b]of guards75){
   pole(a,b,hard-.009,hard+.048,.071,brass,9);
   pole(a,b,hard+.027,hard+1.091,.0535,yellow,12);
   pole(a,b,hard+1.084,hard+1.117,.054,yellow,12,.036);
   pole(a,b,hard+1.117,hard+1.126,.036,yellow,10,.011);
   pole(a,b,hard+.954,hard+.976,.0542,ironwork,12);
 }
 for(const s of [-1,1]){
   const h=y+s*.144;
   B(x-.137,h-.059,.724,x+.047,h+.059,1.646,shell);
   B(x-.115,h-.048,.669,x+.029,h+.051,.731,ironwork);
   B(x-.157,h-.044,1.122,x-.125,h+.043,1.413,ironwork);
   B(x-.161,h-.031,1.288,x-.156,h+.032,1.397,source);
   B(x-.139,h-.057,1.653,x+.047,h+.051,1.689,steel);
   for(const t of [.849,1.057,1.449])tube(v(x-.143,h+.059*s,t),v(x-.088,h+.09*s,t),.017,aluminium,6);
   const loop=[
    [x-.044,h,.679],[x-.109,h+.022*s,.381],[x-.145,h+.062*s,.271],
    [x-.221,h+.076*s,.293],[x-.194,h+.074*s,.411],[x-.203,h+.058*s,.773],
    [x-.158,h+.051*s,1.099],[x-.199,h+.042*s,1.128],[x-.204,h+.047*s,.88],
    [x-.167,h+.067*s,.451],[x-.131,h+.081*s,.247],[x-.083,h+.056*s,.263],
    [x-.014,h+.061*s,.415],[x+.056,h+.114*s,1.445],[x+.023,h+.089*s,1.656],
    [x-.075,h+.078*s,1.704],[x-.115,h+.071*s,1.643],
   ];
   for(let i=1;i<loop.length;i++)tube(v(...loop[i-1]),v(...loop[i]),.011,ironwork,6);
   const t=hard+3.002;
   for(const u of [-.028,.023])B(x-.17,y+u,s>0?t:t+.148,x-.14,y+u+.016,s>0?t+.091:t+.184,shell);
 }
 const [a,b]=greenKiosk;
 B(a-.173,b-.252,.19,a+.172,b+.251,.425,steel);
 B(a-.203,b-.257,.411,a+.195,b+.254,1.384,box);
 B(a-.211,b-.272,1.372,a+.209,b+.271,1.432,ironwork);
 B(a-.205,b-.266,1.431,a+.205,b+.263,1.47,box);
 B(a-.219,b-.132,1.221,a-.193,b+.142,1.266,ironwork);
 B(a-.214,b-.068,.813,a-.201,b+.081,.972,white);
 for(let j=0;j<4;j++)B(a-.219,b-.051,.829+j*.029,a-.208,b+.061,.839+j*.029,navy);
 B(a-.217,b+.113,.913,a-.195,b+.182,.989,ironwork);
}
function garden(){
 slab(diversity,hard-.015,soil,turf,under,null);
 slab(terrace,hard-.013,soil,mulch,loam,null);
 for(const [i,rect]of beds.entries()){
   boxBed(rect,soil+rect[4],true);
   orchard(rect,soil+rect[4]-.061,i===0?49:i>=5?22:14,i>=5?.487:.356,i*71,true);
 }
 for(const [i,r]of stripSeats.entries())emptySeat(r,i===7?indigo:red);
 for(const [i,p]of springChairs.entries())chair(...p,[red,yellow,red,mahogany,mahogany,mahogany,red,yellow][i]);
 for(const [j,[x,y,r]]of urns.entries()){
   const n=16,t=hard+.781;
   for(let k=0;k<n;k++){
     const p=(i,w,z)=>v(x+Math.cos(TAU*i/n)*r*w,y+Math.sin(TAU*i/n)*r*w,z);
     quad(p(k,.644,hard-.005),p(k+1,.644,hard-.005),p(k+1,1,t),p(k,1,t),planter);
   }
   pole(x,y,t-.031,t+.017,r+.011,steel,16);
   pole(x,y,t+.013,t+.021,r-.027,loam,16);
   plant(x,y,t+.017,.34,r*.779,j+118,true);
 }
 lumb();shed();gardenSign();
 for(let j=0;j<4;j++){
   const x=1231.773+j*2.291;
   B(x,-1107.865,soil,x+.567,-1107.586,.486,concrete);
   B(x-.063,-1107.935,.481,x+.619,-1107.504,.554,sand);
 }
}

// The memorial yard faces south. Its 16 structural members are modelled
// as I-sections, with cut tops, rather than painted on the planting wall.
// Independent roof returns constrain the slope. Internal spacing is inferred.
function monument(){
 const rock=new M(0x9b978e,.0216);
 slab(parkBed,hard-.013,hard+.68,pebble,granite);
 strip(parkBed,.069,-.048,.751,.79,quartz,rock,null,true);
 const bed=[
   [1317.192,-1137.258],[1321.963,-1137.225],[1324.338,-1131.382],
   [1317.271,-1131.366]
 ];
 const chipped=new M(0x767672,.0216), raw=new M(0x70706d,.0216);
 const f=bay(bed[0],bed[1]);
 for(let i=1;i<4;i++)curtain(bed[i],bed[(i+1)%4],.887,1.355,chipped);
 plate(bed,1.355,granite);plate(bed,.887,granite,true);
 const recess=[.331,.926,1.164,1.323];
 f.front(0,f.n,0,.887,recess[1],raw);
 f.front(0,f.n,0,recess[3],1.355,chipped);
 f.front(0,recess[0],0,recess[1],recess[3],raw);
 f.front(recess[2],f.n,0,recess[1],recess[3],chipped);
 f.jamb(recess[0],0,.089,recess[1],recess[3],quartz);
 f.jamb(recess[2],.089,0,recess[1],recess[3],granite);
 f.bed(recess[0],recess[2],0,.087,recess[1],granite);
 f.bed(recess[0],recess[2],.087,0,recess[3],quartz);
 f.front(recess[0],recess[2],.077,recess[1],recess[3],iron);
 const salt=[0x55504a,0x4f4942,0x676159,0xbbb4aa,0xc1bbb5,0x797671].map(h=>new M(h,.0216));
 const chisel=(frame,l,r,z,h,n)=>{
   for(let j=0;j<n;j++){
     const d=.004+.017*random(2*j+r),x=l+d+random(j+1.427)*(r-l-2*d);
     const y=z+d+random(j*1.312+.231)*(h-z-2*d);
     if(frame===f&&x>recess[0]-d&&x<recess[2]+d&&y>recess[1]-d&&y<recess[3]+d)continue;
     const rock=salt[Math.floor(random(j*2.046)*salt.length)];
     tri(frame.p(x-d,-.003,y-d*.37),frame.p(x+.91*d,-.004,y-.56*d),frame.p(x+.52*d,-.005,y+d*.66),rock);
   }
 };
 chisel(f,.019,2.074,.889,1.349,1376);
 const curb=bay(parkBed[0],parkBed[1]);
 chisel(curb,.053,2.327,.252,.743,841);
 strip(bed,.114,-.015,1.327,1.388,granite,chipped,null,true);
 const inner=[[1317.479,-1137.016],[1321.793,-1137.002],[1323.914,-1131.58],[1317.469,-1131.591]];
 plate(inner,1.35,loam);
 for(let j=0;j<67;j++){
   const x=1317.565+random(j*3.12)*6.371,y=-1136.969+random(j*17.134)*5.189;
   if(inside(x,y,inner))plant(x,y,1.338,.339+.194*random(j*2.212),.288,j+311,j%9===0);
 }
 const [a,b,c,d]=memorial;
 const h0=hard+.14,h1=1.223,head=1.277;
 const mark=(p,h)=>v(...p,h);
 const A=mark(a,h0),D=mark(d,h1),C=mark(c,h1),P=mark(b,h0);
 for(const [l,r,q,u]of [[a,b,A,P],[b,c,P,C],[c,d,C,D],[d,a,D,A]])
    quad(mark(l,hard-.007),mark(r,hard-.007),u,q,granite);
 const r1=[a,b,c,d].map((p,i)=>mark(p,i<2?h0+.041:head));
 quad(...r1,oxide);
 for(const [j,p]of [A,P,C,D].entries())quad(p,[P,C,D,A][j],r1[(j+1)%4],r1[j],iron);
 const edgeOfSteel=new M(0x836f64,.389);
 const tarnish=[0x5a4133,0x654539,0x4b3531,0x422f2e,0x53403d].map(h=>new M(h,.402));
 function beam(x,y,s,w,top,seed){
   // Top wedges lean towards Hagerman. Both flanges terminate on
   // the same sloping plane as the web.
   const f=[umber,oxide,iron,oxide,plateDark][seed%5];
   function piece(l,b,r,t,coat){
     const p=ring([l,b,r,t]),base=u=>h0+.013+(u-a[1])*(head-h0-.041)/(d[1]-a[1]);
     const low=p.map(([u,v1])=>v(u,v1,base(v1)));
     const high=p.map(([u,v1])=>v(u,v1,top+.952*(v1-y)));
     for(let i=0;i<4;i++)quad(low[i],low[(i+1)%4],high[(i+1)%4].add(v(0,0,-.012)),high[i].add(v(0,0,-.012)),i%2===0?coat:f);
     quad(...high,patina);
     for(let i=0;i<4;i++){
       const A=high[i],D=high[(i+1)%4];
       quad(A.add(v(0,0,-.012)),D.add(v(0,0,-.012)),D.add(v(0,0,.004)),A.add(v(0,0,.004)),edgeOfSteel);
     }
   }
   piece(x-w/2,y-s/2,x+w/2,y-s/2+.021,f);
   const steelFace=bay([x-w/2,y-s/2],[x+w/2,y-s/2]);
   for(let i=0;i<30;i++){
     const k=seed*38.291+i,b=random(k+1.782),
       h0=.094+.861*random(k+.178),L=.032+.19*random(k*2.123),
       pos=.017+b*(w-.034),d=.003+.009*random(k+.621);
     const q=.461+.533*(y-a[1]),r=top-.477*s;
     const u=q+(r-q)*h0, tip=Math.min(r-.023,u+L);
     if(tip<=u+.025)continue;
     tri(steelFace.p(pos-d,-.002,u),steelFace.p(pos,-.003,u-.021),
       steelFace.p(pos+d,-.002,tip),tarnish[i%tarnish.length]);
   }
   piece(x-w/2,y+s/2-.021,x+w/2,y+s/2,oxide);
   piece(x-.008,y-s/2+.021,x+.008,y+s/2-.021,iron);
 }
 for(const [i,[u,t,w,s,h]]of [
   [.203,.206,.296,.321,2.105],[.871,.206,.31,.33,2.113],[1.47,.206,.31,.334,2.124],
   [.164,.624,.199,.205,2.413],[.524,.639,.189,.382,2.438],
   [1.053,.651,.187,.312,2.464],[1.655,.643,.207,.485,2.572],
   [.33,1.077,.209,.191,2.709],[.793,1.073,.251,.473,2.803],[1.591,1.164,.329,.483,2.886],
   [.153,1.563,.27,.439,3.126],[.536,1.604,.286,.309,3.198],[.91,1.562,.18,.337,3.148],
   [1.231,1.539,.208,.503,3.128],[1.807,1.564,.263,.418,3.182],
   [2.217,1.592,.168,.36,3.181]
 ].entries())beam(a[0]+u,a[1]+t,s,w,h,i);
 // Recessed slate and plated bronze. Align the memorial heading over
 // the left two thirds of the casting. The many smaller rows are a
 // layout treatment; the source paragraph is not engraved as a copy.
 const matte=new M(0x423f39,.0216), edge=new M(0x7e7665,.483);
 f.box(.343,.026,.939,1.149,.062,1.317,matte);
 f.box(.363,.019,.957,1.129,.027,1.299,plateDark);
 for(const x of [.353,1.124])f.box(x,.014,.953,x+.011,.054,1.303,edge);
 for(const z of [.944,1.302])f.box(.353,.014,z,1.135,.054,z+.009,edge);
 const dim=new M(0xb4ad96,.424);
 span(bed[0],bed[1],()=>{
   type('LARRY SEFTON PARK',.672,.009,1.269,.344,.024,dim,0,.005);

 });
 inscription(f,'IN MEMORY OF THEIR GREAT FRIEND',.672,.012,1.238,.448,.019,dim,.072);
 lines(f,.667,.01,1.213,.533,13,.017,dim);
 castRelief(f,1.037,.01,1.156);
 for(const x of [.381,1.11])for(const z of [.977,1.282]){
   tube(f.p(x,.011,z),f.p(x,.025,z),.007,iron,8);
   tube(f.p(x-.006,.01,z+.002),f.p(x+.006,.01,z-.002),.0014,dim,4);
 }
}
function lantern(x,y,i){
 const h=i?3.219:6.863,z=i===1||i===2?1.312:hard-.002;
 const ironwork=new M(0x444545,.461);
 pole(x,y,z-.01,z+.136,.137,ironwork,9);
 pole(x,y,z+.128,z+.411,.084,ironwork,8);
 pole(x,y,z+.334,h-.291,i?.042:.067,ironwork,8);
 if(!i){
   tube(v(x,y,h-.392),v(x+.376,y-.055,h-.099),.047,ironwork,7);
   pole(x+.476,y-.066,h-.167,h-.08,.211,steel,9);
   pole(x+.476,y-.066,h-.188,h-.161,.177,warm,9);
   return;
 }
 for(let j=0;j<3;j++){
   const a=j*TAU/3;
   tube(v(x,y,h-.406),v(x+Math.cos(a)*.164,y+Math.sin(a)*.164,h-.173),.013,ironwork,5);
 }
 pole(x,y,h-.285,h-.166,.069,led,11);
 pole(x,y,h-.166,h-.139,.188,ironwork,12);
}
function olderYard(){
 // Low seat walls visible through the tree breaks in the west of the park.
 const [l,b,r,t]=anniversary;
 slab(ring(anniversary),hard-.027,.706,quartz,granite);
 B(l+.579,b+.652,.696,r-.416,t-.392,1.006,granite);
 B(l+.853,b+.887,1.002,r-.738,t-.688,1.021,loam);
 orchard([l+.983,b+.937,r-.768,t-.795],1.02,29,.437,222,true);
 for(const [i,a] of [seftonCorner].entries()){
   slab(a,hard-.008,.775,granite,granite);
   strip(a,.228,-.007,.774,.829,quartz,granite,null,true);
   for(let j=0;j<43;j++){
     const x=1321.968+5.55*random(j*4.369),y=-1145.085+6.313*random(j*.782);
     if(inside(x,y,a)&&!closeTo(x,y,a,.417))plant(x,y,.768,.478,.336,264+j,false);
   }
 }
 boxBed(northWood,.725,false);
 orchard(northWood,.653,59,.419,354,true);
 for(const [j,[x,y,w,d]]of stoneBenches.entries()){
   const f=bay(...row(x,y,0,w));
   for(const u of [.094,w-.186]){
     f.box(u,-.136,hard-.015,u+.097,.119,.598,steel);
     f.box(u-.031,-.199,.559,u+.128,.191,.604,steel);
   }
   for(let i=0;i<5;i++)f.box(.001,-d/2+i*d/5,.602,w-.001,-d/2+(i+.898)*d/5,.651,j>1?timber:grain);
 }
}
function sefton(){
 slab(seftonMain,hard-.009,.239,under,turf,null);
 slab(seftonUpper,hard-.007,.241,turf,under,null);
 const paths=[
  [[1298.201,-1124.054],[1306.387,-1124.041]],
  [[1298.805,-1136.077],[1312.113,-1138.381]],
  [[1315.886,-1130.109],[1315.963,-1145.403]],
  [[1317.622,-1139.693],[1328.151,-1139.791]]];
 for(let i=0;i<4;i++){
   const [a,b]=paths[i],f=bay(a,b);
   f.bed(0,f.n,-.037,.037,.223,grout);
   for(let x=.036;x<f.n-.025;x+=.957)f.bed(x-.013,x+.013,-.994,.991,.224,grout);
 }
 for(let j=0;j<8;j++){
   const y=-1144.943+j*3.051;
   B(1316.087,y,hard-.004,1328.199,y+.009,hard+.004,soffit);
 }
 for(let j=0;j<5;j++){
   const x=1316.343+j*2.819;
   B(x,-1145.528,hard-.004,x+.011,-1121.557,hard+.005,soffit);
 }
 olderYard();monument();
 lamps.forEach((q,i)=>lantern(...q,i));
}


// Construction staging is represented at the date of the municipal ortho.
// No interior of the neighbouring utility property is represented here.
const signal=new M(0xdb953e,.34), rub=new M(0x302e29,.025),
 brown=new M(0x564d45,.427), blue=new M(0x456687,.46), orange=new M(0xa2613b,.413),
 asphalt=new M(0x807870,.0214), line=new M(0xcebda1,.0214),
 security=new M(0x757675,.387), fence=new M(0x656d69,.342),
 darkGlass=new M(0x495355,-7.81), lamp=new M(0xe49a35,1.186);
function mesh(line){
 for(let j=0;j<line.length-1;j++){
   const a=line[j],b=line[j+1],n=Math.max(1,Math.round(near(a,b)/2.971));
   const f=bay(a,b);
   for(let k=j===0?0:1;k<=n;k++){
     const x=f.n*k/n;
     const p=f.p(x,0,hard);
     pole(p.x,p.y,hard-.026,2.422,.034,fence,7);
     f.box(x-.134,-.079,hard-.023,x+.131,.077,.364,steel);
     f.box(x-.044,-.055,2.298,x+.043,.057,2.36,nickel);
   }
   for(const z of [.411,2.316])tube(f.p(0,0,z),f.p(f.n,0,z),.026,nickel,6);
   // Diagonal weave. Keep the corner joint at each turn.
   const h=2.316-.408;
   for(let i=-h;i<f.n;i+=.285){
     const l=Math.max(0,i),r=Math.min(f.n,i+h);
     if(r-l<.028)continue;
     for(const side of [0,1]){
       const u=(side?2.316:.408)+(l-i)*(side?-1:1);
       const v=(side?2.316:.408)+(r-i)*(side?-1:1);
       const t=(side?-.006:.006);
       const a=f.p(l,t,u-.006),b=f.p(r,t,v-.006),c=f.p(r,t,v+.006),d=f.p(l,t,u+.006);
       quad(a,b,c,d,security);
       quad(f.p(l,t+.003,u+.006),f.p(r,t+.003,v+.006),f.p(r,t+.003,v-.006),f.p(l,t+.003,u-.006),fence);
     }
   }
 }
}
function jersey([x,b,r,t]){
 const cx=(x+r)/2,d=(r-x)*.5;
 const p=[[-d,hard],[-d,.327],[-d*.472,.594],[-.064,1.064],[.064,1.064],[d*.472,.594],[d,.327],[d,hard]];
 for(let j=1;j<p.length;j++){
   const [l,h]=p[j-1],[e,z]=p[j];
   quad(v(cx+l,b,h),v(cx+e,b,z),v(cx+e,t,z),v(cx+l,t,h),j===3?sand:concrete);
   for(const y of [b,t]){
     const pts=[v(cx,y,.532),v(cx+e,y,z),v(cx+l,y,h)];
     if(y===t)pts.reverse();
     tri(...pts,concrete);
   }
 }
 for(const y of [b+.161,t-.278])B(cx+.068,y,.764,cx+.083,y+.092,.841,signal);
}
function crate(s,paint){
 const [l,b,r,t]=s,n=Math.ceil((t-b)/.166);
 B(l,b,hard-.014,r,t,2.449,paint);
 B(l-.019,b-.031,2.43,r+.017,t+.022,2.522,steel);
 for(let i=0;i<n;i++){
   const y=b+(t-b)*(i+.5)/n;
   B(l-.024,y-.042,.357,r+.021,y+.042,2.42,paint);
   B(l+.047,y-.041,2.51,r-.052,y+.041,2.544,paint);
 }
 for(const y of [b,t])for(const x of [l+.084,(l+r)*.5-.161,(l+r)*.5+.159,r-.079]){
    pole(x,y,.361,2.345,.019,aluminium,6);
    for(const h of [.394,1.088,2.281])B(x-.043,y-.032,h,x+.048,y+.034,h+.053,nickel);
 }
 B(r-.527,t+.008,1.731,r-.154,t+.042,2.088,line);
}
// An uncapped pipe has no visible sidewall from the aisle. Sweep the
// actual section all the way back to the axle, including the inner rim.
function yardWheel(x,y,z,side){
 const rubber=new M(0x272523,.0217),edge=new M(0x383631,.0215);
 const section=[[-.217,0,brown],[-.211,.263,brown],[-.203,.389,rubber],[-.183,.533,rubber],
  [-.151,.601,rub],[.149,.601,rubber],[.181,.584,rubber],[.207,.541,edge],
  [.218,.479,rubber],[.218,.39,rubber],[.211,.369,rubber],[.214,.332,rubber],
  [.219,.319,signal],[.242,.298,orange],[.239,.286,signal],[.209,.256,signal],
  [.218,.172,signal],[.246,.154,orange],[.26,.131,signal],[.282,.119,brown],[.286,0,steel]];
 const N=28;
 const pt=(d,r,a)=>v(x+side*d,y+Math.cos(a)*r,z+Math.sin(a)*r);
 for(let j=0;j<N;j++){
   const a=TAU*j/N,t=a+TAU/N;
   for(let i=1;i<section.length;i++){
     const [d,r,m]=section[i-1],[e,s]=section[i];
     const face=[pt(d,r,a),pt(d,r,t),pt(e,s,t),pt(e,s,a)];
     if(r===0)face.shift();if(s===0)face.pop();
     if(side===-1)face.reverse();
     if(face.length===3)tri(...face,m);else quad(...face,m);
   }
   for(const s of [-1,1])tube(pt(.149*s,.595,a),pt(.012*s,.595,a+.098),.024,edge,5);
   if(j%4===0)tube(pt(.219,.197,a),pt(.25,.197,a),.019,brown,6);
 }
}
function loader(){
 // Scale of blade, wheelbase and cabin from the overhead frame.
 const [l,b,r,t]=work75,x=(l+r)/2,y=b+1.778;
 B(x-.796,b+.136,.727,x+.788,y+1.868,1.276,brown);
 B(x-.811,b+.093,1.097,x+.806,y-.441,1.851,signal);
 B(x-.701,b+.16,1.853,x+.695,y-.491,1.897,orange);
 for(let i=0;i<9;i++)B(x-.495,b+.078,1.192+i*.068,x+.494,b+.091,1.231+i*.068,steel);
 for(const s of [-1,1]){
   for(const h of [y-1.052,y+1.314]){
     const hub=x+s*.923,d=.615;
     yardWheel(hub,h,hard+d,s);
     tube(v(x,h,hard+d),v(hub,h,hard+d),.134,steel,8);
   }
   const u=x+s*.656;
   tube(v(u,y+.761,1.317),v(u,y+1.917,.651),.12,signal,6);
   tube(v(u,y+.483,1.319),v(u,t-.197,.673),.053,nickel,7);
   tube(v(u,y+1.865,.646),v(u,t-.191,.573),.101,signal,6);
   for(const q of [y-.475,y+.917])B(u-.041,q-.042,1.342,u+.04,q+.042,2.733,brown);
   const f=bay([u,y-.478],[u,y+.922]);
   f.front(s===1?0:1.397,s===1?1.397:0,0,1.368,2.66,darkGlass);
   B(u-.083,y-.166,1.241,u+.078,y+.916,1.412,signal);
 }
 for(const m of [y-.446,y+.906]){
   const f=bay([x-.66,m],[x+.66,m]);f.front(m<y?0:1.315,m<y?1.315:0,0,1.418,2.661,darkGlass);
 }
 B(x-.809,y-.575,2.652,x+.812,y+1.015,2.792,signal);
 B(x-.763,y-.535,2.792,x+.745,y+.957,2.829,line);
 B(x-.393,y-.404,1.356,x+.401,y+.154,1.484,rub);
 B(x-.412,y-.445,1.442,x+.421,y-.278,1.996,rub);
 B(x-.671,y+.712,1.382,x+.684,y+.896,1.712,steel);
 B(x-.671,y+.696,1.681,x+.684,y+.928,1.717,rub);
 for(const a of [-1,1]){
    const u=x+.704*a;
    tube(v(u,y+.86,1.444),v(u,y+.82,2.362),.019,brown,6);
    B(u-.052,y+.566,1.893,u+.057,y+.647,2.106,nickel);
    tube(v(u,y+.622,1.996),v(u,y+.927,1.938),.014,steel,6);
    B(x+.849*a-.101,y-.225,.509,x+.849*a+.101,y+.444,.579,signal);
    B(x+.777*a-.078,y-.225,.772,x+.777*a+.078,y+.446,.817,brown);
    tube(v(u,y+.447,.531),v(u,y+.44,1.415),.034,steel,6);
    B(u-.102,y+.948,2.617,u+.109,y+1.015,2.742,brown);
    B(u-.086,y+1.012,2.63,u+.094,y+1.032,2.728,white);
 }
 B(x-.729,b+.037,.624,x+.739,b+.353,.823,steel);
 for(const s of [-1,1])B(x+s*.624-.112,b+.028,1.328,x+s*.624+.106,b+.105,1.442,orange);
 tube(v(x-.143,y+.781,1.55),v(x-.143,y+.466,1.784),.046,steel,8);
 for(let i=0;i<16;i++){
   const p=t=>v(x-.143+.222*Math.cos(t),y+.476+.126*Math.sin(t),1.78+.181*Math.sin(t));
   tube(p(i*TAU/16),p((i+1)*TAU/16),.019,rub,5);
 }
 pole(x+.514,b+.696,1.841,2.359,.063,rub,9);
 pole(x+.514,b+.696,2.261,2.497,.047,brown,8);
 pole(x+.492,y+.684,2.829,2.977,.058,lamp,8);
 const f=bay([l+.018,t],[r-.015,t]);
 f.box(0,-.429,.272,f.n,-.041,.32,steel);
 f.box(.011,-.479,.315,f.n-.009,-.413,.912,orange);
 f.box(.014,-.481,.865,f.n-.002,-.37,.932,brown);
 for(const u of [0,f.n-.047])f.box(u,-.467,.295,u+.046,-.06,.792,signal);
 for(let i=0;i<6;i++)f.box(.114+i*.481,-.114,.254,.291+i*.481,.001,.323,steel);
}
function yard(){
 // The southern vehicle crossing falls from the yard instead of exposing
 // a slab over an open slot in the sidewalk.
 const topA=[1273.25,-1141.813],topB=[1276.9,-1141.813];
 const trim=elizabethBounds.map(p=>p.slice());
 trim[2]=topA;trim[3]=topB;
 plate(trim,hard,walk);
 slab(lane,.042,.132,asphalt,grout,null);
 // A short kerb return on both sides of the access.
 for(const x of [1273.22,1276.932]){
   B(x-.039,-1145.578,.118,x+.039,-1141.812,.223,concrete);
 }
 slab(courtyard,hard-.027,hard+.006,asphalt,grout,null);
 for(const [i,r]of boards.entries())jersey(r);
 for(const p of enclosure)mesh(p);
 tools75.forEach((r,i)=>crate(r,i?orange:blue));
 loader();
 // Paving joints on the street side of the garden and the west forecourt.
 for(let i=0;i<18;i++){
   const y=-1145.93+i*1.351;
   B(1228.48,y,hard-.014,1229.984,y+.012,hard+.005,grout);
 }
 for(let j=0;j<17;j++){
   const x=1230.842+j*1.533;
   B(x,-1098.251,hard-.016,x+.012,-1097.647,hard+.004,grout);
 }
 for(let i=0;i<9;i++)B(1257.691,-1145.112+i*2.456,hard+.001,1261.923,-1145.074+i*2.456,hard+.009,line);
}
export function elizabethGardens(){
 group('1 Foster and 8–10 Hagerman • temporary work yard, return lane, screens');
 yard();
 group('85–91 Elizabeth • Downtown Diversity Garden and Jean Lumb plaque');
 garden();
 group('Elizabeth • curbside electricity meter, blue charge head and four guards');
 chargePoint();
 group('500 Bay • Larry Sefton Park, seat walls and memorial');
 sefton();
}
