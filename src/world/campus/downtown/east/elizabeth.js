// Elizabeth and Hagerman. Distinct outside walls, not an extrusion of the
// 2025 shell. Absolute roof levels and outlines are in elizabeth-sky.js.
import {
 M, B, v, tri, quad, bay, group, span, type, tube, pole, plate, slab,
 strip, brass, bronze, steel, aluminium, white, warm, nickel, gasket,
 concrete, sand, grout, bitumen, teak, between, TAU, sides
} from './construction.js';
import {office,western,landing,ramp75,shoulder} from './elizabeth-plan.js';
import {skyElizabeth} from './elizabeth-sky.js';
const ash=new M(0xbdb7a8,.0214), coquina=new M(0xc1b69f,.0214),
 pale=new M(0xd3cbbb,.0214), silty=new M(0xa49885,.0214),
 fill=new M(0xb1a893,.0214), cement=new M(0x887f74,.0214),
 mortar=new M(0x867a6c,.0214), stone=new M(0xbbb09b,.0216),
 worn=new M(0xc5c0b5,.0217), olive=new M(0x595846,.43),
 milk=new M(0xe0ddd3,.0214), blind=new M(0xbdae98,.0214),
 frame=new M(0x302b27,.383), rail=new M(0xa59f97,.49), paint=new M(0x4f453b,.39),
 tap=new M(0x393330,.0214), inner=new M(0x544b42,.0214), innerLight=new M(0x8a7660,.0214),
 light=new M(0xf8ce8b,1.36), buff=new M(0xd4a944,.378),
 window=new M(0x8e8783,-7.85), shop=new M(0x84796b,-8.416),
 vent=new M(0x262227,.421), plum=new M(0x44342e,.0214),
 vine=new M(0x493730,.0213), runner=new M(0x6b4c36,.0215),
 branches=[0x445936,0x535d37,0x314830,0x75834a,0x677f47,0x475931,0x385535].map(c=>new M(c,.0217));
const [nw,breakN,ne,turn,turnEnd,breakE,joint,baseA,baseB,se,sw,breakW]=office;
const capWest=8.177, capSouth=7.617, capN=11.579;
const seed = i=>Math.abs(Math.sin(i*158.794+23.01)*15877)%1;
const tubeAt=(f,a,b,r,m,k=6)=>tube(f.p(...a),f.p(...b),r,m,k);
function conduit(f,p,r,m,n=6){
 for(let i=1;i<p.length;i++)tubeAt(f,p[i-1],p[i],r,m,n);
}
// Windows and doorways are true openings through the front skin.
// Wall reveals also close the ends of the neighbouring shadow boxes.
function free(u,t,cuts,z,h){
 let intervals=[[u,t]];
 for(const [x0,x1,a,b] of cuts){
   if(a>=h||b<=z)continue;
   intervals=intervals.flatMap(([i,j])=>j<=x0||x1<=i?[[i,j]]:[[i,Math.max(i,x0)],[Math.min(x1,j),j]]);
 }
 return intervals.filter(([i,j])=>j-i>.0001);
}
function skin(f,lo,hi,cuts,finish,start=0,end=f.n,depth=0){
 const beds=[...new Set([lo,hi,...cuts.flatMap(c=>c.slice(2,4)).filter(z=>z>lo&&z<hi)])].sort((a,b)=>a-b);
 for(let i=1;i<beds.length;i++){
   const z=beds[i-1],h=beds[i];
   for(const [l,r]of free(start,end,cuts,z,h))f.front(l,r,depth,z,h,finish);
 }
}
function reveal(f,[l,r,z,h],d,m=cement){
 f.bed(l,r,-.001,d,z,m);
 f.bed(l,r,d,-.001,h,m);
 f.jamb(l,-.001,d,z,h,m);
 f.jamb(r,d,-.001,z,h,m);
}
function sash(f,s,id,mode='office',count=1){
 const [l,r,z,h]=s,w=r-l,d=mode==='entry'?.228:mode==='bars'?.162:.131,
   m=mode==='office'?paint:mode==='shop'?rail:frame;
 const up=mode==='bars'||mode==='street';
 reveal(f,s,d+.07);
 const sill=up?.174:.086;
 f.box(l-.032,-.089,z-sill,r+.032,d+.01,z+.016,up?mortar:mode==='shop'?fill:silty);
 f.box(l-.056,-.108,z-.048,r+.056,d+.023,z+.006,up?silty:rail);
 const layers=mode==='shop'?2.328:mode==='bars'?.466:1.652;
 const bright=mode==='office'&&[2,4,11,12,23].includes(id);
 f.front(l,r,layers,z,h,bright?innerLight:tap);
 f.bed(l,r,d,layers,z+.015,inner);
 f.bed(l,r,layers,d,h-.012,mode==='shop'?innerLight:inner);
 f.jamb(l,d,layers,z,h,inner);
 f.jamb(r,layers,d,z,h,innerLight);
 for(let i=0;i<=count;i++){
   const x=l+i*w/count,t=count>1?.032:.046;
   f.box(Math.max(l,x-t),d-.059,z,Math.min(r,x+t),d+.069,h,m);
   if(count>1)f.front(Math.max(l,x-t),Math.min(r,x+t),d-.063,z+.038,h-.014,steel);
 }
 f.box(l,d-.064,h-.067,r,d+.037,h,m);
 f.box(l,d-.061,z+.009,r,d+.064,z+.059,m);
 f.front(l+.031,r-.031,d,z+.034,h-.034,mode==='shop'?shop:window);
 if(mode==='bars'){
   f.box(l,d-.059,h-.213,r,d+.057,h-.158,paint);
   for(let i=0;i<4;i++)tubeAt(f,[l+(.5+i)*w/4,-.017,z],[l+(.5+i)*w/4,-.017,h],.012,frame,5);
   for(let t of [.17,.665])f.box(l,-.036,z+(h-z)*t,r,-.003,z+(h-z)*t+.023,frame);
   return;
 }
 const blindHeights=[.97,.25,.72,.16,.53,.85,.97,.98,.19,.96,.93,.59,.38,.057,.88,.62,.44,.074,.94,.85,.58,.12];
 const ratio=mode==='street'?(.18+.704*seed(id)):blindHeights[id%blindHeights.length];
 const t=h-(h-z)*ratio,b=d+.193;
 if(mode==='shop'){
   // Vertical, individually hung blinds seen in the lower NW openings.
   const n=Math.round(w/.127);
   for(let j=0;j<n;j++){
     const x=l+j*w/n;
     if(id%3!==0||j>n*.38)quad(f.p(x,b+.047,z+.13),f.p(x+w/n,b,z+.13),
       f.p(x+w/n,b,h-.088),f.p(x,b+.047,h-.088),j%3===0?blind:milk);
   }
   f.box(l,b-.021,h-.143,r,b+.093,h-.057,aluminium);
   if(id%3===0){
     f.box(l+.091,.448,z+.266,r-.217,.879,z+.363,teak);
     f.box(l+.16,.481,z,r-.277,.95,z+.265,innerLight);
   }
 } else {
   f.front(l+.027,r-.027,b,t,h-.064,id%4?blind:worn);
   f.box(l+.038,b-.031,t-.016,r-.038,b+.007,t+.025,mode==='street'?bronze:paint);
   if(bright)f.bed(l+.27,r-.28,layers-.275,b+.224,h-.096,light);
   if(id%5===2)f.box(l+.046,d+.135,z+.054,l+.268,d+.289,z+.248,interiorFile);
   if(ratio<.8&&w>.98){
     f.box(l+.064,.634,z+.176,r-.146,1.047,z+.214,coquina);
     f.box(l+.21,.858,z+.212,l+.743,.948,z+.514,frame);
     f.box(l+.257,.842,z+.26,l+.697,.865,z+.473,steel);
   }
 }
}
const interiorFile=new M(0x887954,.0217);
function entrance(f,o,id){
 const [l,r,z,h]=o,w=r-l;
 reveal(f,o,.592,fill);
 const d=.496;
 f.box(l-.027,-.113,z-.04,r+.015,d+.094,z+.011,nickel);
 for(const u of [l,r-.062])f.box(u,d-.022,z,u+.062,d+.121,h,steel);
 f.box(l,d-.017,h-.094,r,d+.124,h,nickel);
 f.front(l+.036,r-.043,d+.017,z+.012,h-.071,teak);
 const n=w>1.7?2:1;
 for(let i=0;i<n;i++){
   const x=l+.074+(w-.14)*i/n,end=x+(w-.14)/n;
   const leaf=i?new M(0xb39e8a,.0218):new M(0xb7a38f,.0218);
   f.box(x+.007,d-.034,z+.041,end-.012,d+.009,h-.117,leaf);
   for(const k of [x+.007,end-.032])f.front(k,k+.019,d-.041,z+.04,h-.112,plum);
   for(const y of [z+.059,h-.123])f.front(x+.012,end-.02,d-.043,y-.014,y,frame);
   if(n>1&&i===0)f.front(end-.017,end+.014,d-.045,z+.027,h-.082,vent);
   for(let k=0;k<7;k++)f.front(x+.018+k*(end-x-.036)/7,x+.026+k*(end-x-.036)/7,d-.04,z+.048,h-.132,silty);
   const c=i>0?x+.107:end-.117;
   f.box(c-.028,d-.066,z+.786,c+.026,d-.033,z+1.093,steel);
   tubeAt(f,[c,d-.103,z+.826],[c,d-.103,z+1.045],.015,aluminium,7);
   for(let b of [.836,1.034])tubeAt(f,[c,d-.034,z+b],[c,d-.102,z+b],.016,steel,6);
 }
 f.box(l+.06,.119,h-.055,r-.05,.45,h-.016,inner);
 f.bed(l+.25,r-.245,.365,.193,h-.061,light);
 if(id!==null){
   const x=l+.205;
   f.box(x-.165,d-.062,z+1.398,x+.158,d-.024,z+1.572,paint);
   span([f.p(0,0,0).x,f.p(0,0,0).y],[f.p(f.n,0,0).x,f.p(f.n,0,0).y],
     ()=>type(id,x,d-.072,z+1.485,.196,.117,white,1,.008));
 }
}
function wallLamp(f,x,z){
 f.box(x-.079,-.064,z-.073,x+.085,.018,z+.074,nickel);
 tubeAt(f,[x,-.033,z],[x,-.196,z+.091],.022,steel,8);
 f.box(x-.119,-.24,z+.001,x+.116,-.129,z+.119,grout);
 f.front(x-.1,x+.096,-.244,z+.018,z+.088,warm);
}
function ramp(f){
 const l=landing.map(([d])=>[f.p(d,0,0).x,f.p(d,0,0).y]);
 strip(l,.014,shoulder-.037,.126,landing.map(q=>q[1]),sand,fill);
 for(let j=0;j<3;j++){
   const [a,z]=landing[j],[b,h]=landing[j+1];
   tubeAt(f,[a,shoulder,z+.921],[b,shoulder,h+.921],.027,aluminium,9);
   tubeAt(f,[a,shoulder,z+.143],[b,shoulder,h+.143],.021,nickel,7);
   for(let k=0;k<20;k++){
     const t=k/20,u=a+t*(b-a),r=z+t*(h-z);
     if(k%10===0){
       f.box(u-.019,shoulder-.019,r-.031,u+.019,shoulder+.019,r+.924,rail);
       f.box(u-.061,shoulder-.053,r-.009,u+.061,shoulder+.053,r+.023,nickel);
     }else f.box(u-.009,shoulder-.009,r+.141,u+.009,shoulder+.009,r+.921,nickel);
   }
   for(let u=a+.988;u<b-.212;u+=1.032)f.bed(u-.004,u+.004,shoulder+.042,-.063,ramp75(u)+.006,grout);
 }
 f.box(8.952,shoulder-.029,.207,8.994,shoulder+.029,1.139,aluminium);
}
// A local trace of woody vine leaders. No copied texture. Keep occasional
// fine stalks at the jambs but do not form a mesh across the open glass.
function ivy(f,bases,top,cuts,thick=false){
 let key=41;
 for(const [x0,n,dx]of bases){
   for(let k=0;k<n;k++){
     let x=x0,z=.231,y=-.032-seed(key++)*.021;
     let bias=(k-(n-1)*.5)*.066;
     for(let j=0;j<49&&z<top;j++){
       const co=seed(key++),length=.236+seed(key++)*.335;
       let h=Math.min(top,z+length),u=Math.max(.036,Math.min(f.n-.044,
         x+Math.sin(z*2+co*1.811)*.138+dx+bias+(co-.5)*.384));
       for(const [l,r,b,t]of cuts)if(h>b&&z<t&&u>l-.086&&u<r+.086){
         u=(x<.5*(l+r)?l-.088:r+.089);if(z<b&&h>=b)h=b-.036;
       }
       if(h-z<.042)h=Math.min(z+.172,top);
       if(h-z<.007)break;
       u=Math.max(.046,Math.min(f.n-.046,u));
       const rad=.019-.011*z/top;
       tubeAt(f,[x,y,z],[u,y,h],rad,k===0?vine:runner,4);
       const arm=Math.max(.032,Math.min(f.n-.032,u+(seed(key++)-.5)*.834));
       const tip=Math.min(top+.078,h+.087+seed(key++)*.289);
       tubeAt(f,[u,y,h],[arm,y-.018,tip],.0075,vine,4);
       if(thick||seed(key++)<.623){
         for(let l=0;l<(thick?10:3);l++){
           // Flex each blade around a rib. Restrict low vines at both
           // ends of the wall so the leaves cannot occupy the ramp.
           const a=seed(key++)*TAU,w=Math.min(f.n*.27,.042+seed(key++)*(thick?.151:.086)),
             xx=Math.max(w,Math.min(f.n-w,arm+(seed(key++)-.5)*.369)),
             t=Math.min(top,tip+(seed(key++)-.5)*.381),
             depth=y-.025-seed(key++)*(t<2.58?.025:.101);
           const pt=(s,k,d)=>f.p(xx+w*(Math.cos(a)*s-Math.sin(a)*k),depth+d,t+w*(Math.sin(a)*s+Math.cos(a)*k));
           const green=branches[Math.floor(seed(key++)*branches.length)];
           const V=pt(0,.925,.009),L=pt(-.432,-.071,.024),R=pt(.416,-.079,.028),
             stem=pt(0,-.585,.013),mid=pt(.013,.083,-.014);
           quad(stem,pt(.352,-.471,.004),R,mid,green);
           quad(mid,R,pt(.561,.357,.014),V,green);
           quad(mid,V,pt(-.493,.214,.016),L,green);
           quad(stem,mid,L,pt(-.336,-.572,.017),green);
           if(l===0||l===3)tube(f.p(arm,y-.018,tip),stem,.0045,runner,3);
         }
       }
       x=u; z=h;
     }
   }
 }
}

// The six upper openings in the garden view project to about
// 2.63, 7.09, 11.35, 16.08, 20.45 and 24.79 m from the northeast corner.
function north(){
 const east=bay(ne,breakN),west=bay(breakN,nw);
 for(const [f,centres,head,ea]of [[east,[2.63,7.09],capN,true],
   [west,[11.35,16.08,20.45,24.79].map(x=>x-east.n),capWest,false]]){
   const top=centres.map(c=>[c-.944,c+.944,4.324,6.348]),
      base=centres.map(c=>[c-.926,c+.926,.891,2.661]),
      cuts=[...base,...top];
   skin(f,.038,head,cuts,ea?coquina:ash);
   for(const [j,c]of cuts.entries())sash(f,c,j+(ea?2:8));
   for(let i=0;i<centres.length-1;i++){
     const x=(centres[i]+centres[i+1])/2;
     f.front(x-.014,x+.014,-.005,.237,head-.076,mortar);
   }
   const leader=ea?[4.677]:[3.85,8.12];
   for(const x of leader){
     f.box(x-.044,-.091,.301,x+.053,-.007,head-.041,paint);
     f.box(x-.029,-.098,.356,x+.026,-.088,head-.104,steel);
     for(let h=.425;h<head-.255;h+=2.144)f.box(x-.066,-.118,h,x+.069,.003,h+.032,aluminium);
     conduit(f,[[x,-.047,.365],[x,-.081,.293],[x,-.214,.265]],.041,paint);
   }
   f.box(0,-.037,head-.147,f.n,.169,head,steel);
   f.box(.004,-.049,head-.024,f.n,.177,head+.012,aluminium);
   if(ea)ivy(f,[[.316,3,.058],[1.03,2,-.028],[5.928,1,-.027],[9.66,3,-.062]],head-.143,cuts);
   else ivy(f,[[.209,4,.099],[2.548,3,-.048],[3.648,2,.024],[4.64,2,-.026],
     [7.942,4,.045],[12.779,3,-.026],[16.448,5,-.059],[17.114,2,-.066]],head-.135,cuts);
 }
}
function west(){
 const f=bay(...western);
 const top=[1.632,3.951,6.127,8.31,10.649,12.864,15.032,17.113,19.293,21.429,23.43]
    .map((x,i)=>[x-(i<5?.761:.689),x+(i<5?.761:.689),4.473,6.551]);
 const glass=[
   [.612,2.671,.458,2.656,3],[4.861,7.197,.432,2.656,3],
   [9.792,12.28,.361,2.661,4],[14.499,16.852,.319,2.645,3],
   [17.407,20.718,.313,2.645,4],[22.829,24.042,.367,2.641,2]];
 const doors=[[2.692,4.831,.412,2.656],[7.87,8.938,.237,2.654],
   [12.729,13.992,.215,2.662],[21.1,22.404,.215,2.641]];
 const cuts=[...top,...glass,...doors];
 skin(f,.033,capWest,cuts,pale);
 for(const [i,c]of top.entries())sash(f,c,i+14);
 for(const [i,c]of glass.entries())sash(f,c,i+21,'shop',c[4]);
 for(const [i,c]of doors.entries())entrance(f,c,[null,null,'77','75'][i]);
 for(const x of [7.497,9.457,12.351,14.249,17.137,20.947,22.608]){
   skin(f,.314,capWest-.098,cuts,silty,x-.009,x+.009,-.004);
 }
 for(const x of [3.69,13.332,21.717])f.front(x-.016,x+.017,-.006,2.654,4.453,coquina);
 f.box(0,-.04,capWest-.097,f.n,.237,capWest,nickel);
 f.box(0,-.051,capWest-.023,f.n,.24,capWest+.012,white);
 // The municipal cables gather at one metal saddle. Utility lines
 // terminate here, below the independent utility pole on the sidewalk.
 f.box(.074,-.114,5.637,.241,.012,5.888,steel);
 f.box(.056,-.164,5.716,.526,-.044,5.807,plum);
 f.box(.195,-.172,5.419,.259,.043,6.014,nickel);
 f.box(.024,-.315,5.544,.46,-.097,5.687,tap);
 for(let j=0;j<2;j++){
    const x=.318+.092*j;
    let prev;
    for(let k=0;k<=23;k++){
      const a=k*TAU/23;
      const p=[x+.199*Math.cos(a),-.241-.218*Math.sin(a),5.59+.244*Math.sin(a)];
      if(prev)tubeAt(f,prev,p,.0195,tap,5);
      prev=p;
    }
 }
 for(let j=0;j<4;j++){
    const l=.112+j*.071;
    conduit(f,[[l,-.14,5.782],[l+.033,-.393,5.84+j*.013],[l+.054,-.484,5.761],
      [l+.085,-.557,5.451+j*.032],[l+.023,-.448,5.289+j*.032],
      [l-.061,-.384,5.48],[l-.081,-.298,5.64]],.0147,j===1?steel:plum,6);
 }
 for(let i=0;i<3;i++){
   const x=.066+i*.138;
   tubeAt(f,[x,-.061,5.81],[x+.134,-.327,5.827],.054,steel);
   tubeAt(f,[x+.134,-.327,5.827],[x+.194,-.394,5.68],.036,frame);
 }
 for(const [dx,h]of [[.21,5.816],[.074,5.713],[.233,5.768]]){
   const pts=Array.from({length:9},(_,i)=>[dx-.36*i/8,-.081-i*.015,
     h-.694*i/8+.184*Math.sin(i*Math.PI/8)]);
   conduit(f,pts,.014,gasket,5);
 }
 ivy(f,[[.378,3,.062],[4.828,2,-.024],[7.625,2,.041],[9.353,1,-.069],[12.593,1,.029]],capWest-.071,cuts);
 ramp(f);
}
// Ten upper panes along Hagerman. The two vents do not share a module
// with the windows, and the western parapet steps up into Elizabeth.
function hagerman(){
 const f=bay(sw,se);
 const upper=[2.031,4.743,7.24,9.527,11.703,14.594,17.226,19.738,22.408,24.982].map((x,i)=>
    [x-(i===3?.453:.514),x+(i===3?.453:.514),4.329,5.825]);
 const fans=[[1.675,2.422,1.043,3.019],[13.213,14.356,.388,2.775],[23.908,25.18,.298,2.664]];
 const cuts=[...upper,...fans];
 const turn=3.931;
 skin(f,.027,capSouth,cuts,coquina);
 skin(f,capSouth,capWest,[],coquina,0,turn);
 for(const [i,r]of upper.entries())sash(f,r,25+i,'street');
 for(const [i,c]of fans.entries()){
   reveal(f,c,.168);
   const [l,r,z,h]=c;
   f.front(l,r,.156,z,h,vent);
   for(let d=z+.075;d<h;d+=.081)quad(f.p(l,-.003,d-.026),f.p(r,-.003,d-.026),
     f.p(r,.081,d+.007),f.p(l,.081,d+.007),plum);
   for(const x of [l,r-.039])f.box(x,-.028,z,x+.039,.109,h,frame);
   f.box(l-.014,-.037,z-.028,r+.013,.122,z+.022,frame);
   f.box(l-.014,-.039,h-.021,r+.013,.124,h+.025,frame);
   f.box(l,-.041,z+(h-z)*.473,r,.115,z+(h-z)*.492,steel);
   if(i) {
     const x=(l+r)/2;
     f.box(x-.156,-.091,2.977,x+.154,.016,3.414,nickel);
     conduit(f,[[x-.041,-.112,h],[x-.047,-.151,2.907],[x-.042,-.11,3.224]],.021,steel);
     wallLamp(f,x+.079,3.183);
   }
 }
 for(const [l,r]of [[2.461,8.009],[14.402,18.713],[21.877,23.842]]){
   f.front(l,r,-.003,.173,2.722,l>10?fill:stone);
   for(let i=0;i<8;i++){
     const x=l+(r-l-.09)*seed(i+.17*l);
     f.front(x,x+.067,-.005,.178,.631+seed(i*.166+l)*1.817,ash);
   }
 }
 for(let x=turn;x<f.n-.016;x+=2.518){
   for(const [l,r]of free(x-.01,x+.01,cuts,.331,6.826))f.front(l,r,-.006,.216,7.528,silty);
   for(let j=0;j<4;j++){
     const u=Math.min(f.n-.031,x+.177*(seed(j*x)-.5));
     for(const [z,h] of [[5.864+seed(x+j)*.582,7.493],[.234,1.288+seed(x*.197+j)*1.336]])
       f.front(u-.014,u+.013,-.007,z,h,j%2?fill:silty);
   }
 }
 for(const z of [3.154,4.284,5.86])f.front(.028,f.n-.024,-.009,z,z+.01,silty);
 tubeAt(f,[13.839,-.063,3.182],[f.n,-.063,3.182],.019,steel,6);
 for(let x=14.62;x<f.n-.108;x+=1.673)f.box(x-.015,-.09,3.15,x+.018,.011,3.209,aluminium);
 conduit(f,[[f.n-.282,-.077,7.313],[f.n-.213,-.109,7.227],
   [f.n-.214,-.109,1.186],[f.n-.206,-.012,1.09]],.044,nickel,8);
 for(const h of [1.455,3.134,5.621,7.105])f.box(f.n-.269,-.157,h,f.n-.151,0,h+.032,nickel);
 for(const [a,b,h] of [[0,turn,capWest],[turn,f.n,capSouth]]){
   f.box(a,-.034,h-.081,b,.193,h,steel);
   f.box(a,-.046,h-.017,b,.198,h+.016,aluminium);
 }
 f.box(turn-.043,-.031,capSouth,turn+.042,.188,capWest-.034,steel);
}
const clayFace=[0xb6a78e,0xb4a58e,0xb0a38b,0xb3a58e,0xb8aa92,0xb5a690,0xb7a88e].map(h=>new M(h,.0216));
const oldPaint=[0xd5d1c6,0xd3cfc5,0xd4d1c9,0xcec9c1].map(h=>new M(h,.0217));
function stoneWork(f,cuts){
 // Preserve the overpaint and the mortar of the service yard. The patch at
 // the south corner steps in and out of the coats of whitewash.
 for(let j=0;j<38;j++){
   const z=.183+j*.194,h=z+.194;
   for(const [l,r] of free(0,f.n,cuts,z,h)){
     let x=l;
     while(x<r-.001){
       const u=Math.min(r,x+(.344+.092*seed(x*2.57+j))*((x===l&&j%2)?.512:1));
       const whitewashed=z<3.05&&x>1.245+seed(j*.226)*.58-.38*(j%4===0)&&x<f.n-.73;
       const grey=z<1.324-.06*x-.105*(j%3)&&x<3.915&&x>1.64+seed(j*.6)*1.108;
       const col=seed(j+x*4.327);
       const m=whitewashed?(grey?new M(0xaaa494,.0217):oldPaint[Math.floor(col*4)]):
          clayFace[Math.floor(col*clayFace.length)];
       if(u-x>.005)f.front(x+.0017,u-.0017,-.011-.003*col,z+.0025,h-.002,m);
       // Hand-listed eroded patches around the pipework and paint line.
       // Draw irregular, connected flakes instead of alternating stones.
       if(whitewashed&&(x<2.04||Math.abs(x-5.953)<.611||j>11||grey)){
         const count=j>12||x<1.92?6:2;
         for(let t=0;t<count;t++){
           const key=x*31.41+j*19.17+t*.3314;
           const w0=Math.min((u-x)*.276,.017+.059*seed(key));
           const y0=.021+.028*seed(key+.332);
           if(w0<.006)continue;
           const c=x+w0+(u-x-2*w0)*seed(key+15.258);
           const d=z+y0+(.192-2*y0)*seed(key-.447);
           const l=seed(key+.622),k=.75+.25*l;
           const pt=(a,b)=>f.p(c+w0*a,-.016-.0007*t,d+y0*b);
           const shade=grey?oldPaint[2]:clayFace[Math.floor(l*clayFace.length)];
           quad(pt(-k,-.442),pt(.28,-.82),pt(k,.051),pt(-.445,.667),shade);
           tri(pt(-.445,.667),pt(k,.051),pt(.348,.857),shade);
         }
       }
       x=u;
     }
   }
 }
}
function rear(){
 const f=bay(se,breakE);
 const windows=[[3.632,4.335,1.526,2.739],[6.714,7.584,.824,2.692],[8.83,9.632,.816,2.642],
   [4.523,5.325,4.588,6.089]];
 const doors=[[4.821,5.813,.227,2.49],[10.249,11.047,.215,2.611],[11.447,12.318,.215,2.475]];
 const cuts=[...windows,...doors];
 skin(f,.029,capSouth,cuts,cement);
 stoneWork(f,cuts);
 windows.forEach((o,i)=>sash(f,o,i+32,i===3?'street':'bars'));
 for(const [i,c]of doors.entries()){
   const [l,r,z,h]=c;
   reveal(f,c,.417,silty);
   f.box(l,.295,z,r,.412,h,i===0?fill:paint);
   f.box(l-.049,-.026,z-.01,r+.042,.334,z+.026,cement);
   f.box(l+.094,.201,z+.822,l+.124,.305,z+.974,bronze);
 }
 f.box(9.781,-.033,1.675,10.081,-.004,2.109,milk);
 for(let i=0;i<4;i++)f.front(9.807,10.053-i*.021,-.04,1.989-i*.056,2.021-i*.056,nickel);
 f.box(0,-.048,capSouth-.11,f.n,.159,capSouth,steel);
 f.box(0,-.055,capSouth-.028,f.n,.168,capSouth+.011,nickel);
 f.front(.009,9.9,-.021,6.198,6.31,ash);
 for(let j=0;j<18;j++){
   const x=6.215+j*.297;
   f.front(x,x+.287,-.023,7.194,7.347,j%3===0?cement:j%3===1?grout:ash);
 }
 conduit(f,[[0,-.079,3.179],[5.15,-.11,3.179],[9.198,-.099,2.984],[11.96,-.112,2.981]],.036,steel);
 conduit(f,[[6.119,-.156,.226],[6.119,-.156,7.934],[6.177,.342,7.986]],.062,buff,9);
 for(const z of [1.743,3.266,6.563])f.box(6.046,-.234,z,6.194,.007,z+.032,bronze);
 conduit(f,[[6.292,-.102,3.075],[6.691,-.15,4.247],
   [7.213,-.14,4.894],[7.224,-.117,6.473],[11.216,-.117,6.376],[11.216,.118,6.376]],.049,plum);
 tubeAt(f,[8.137,-.113,4.372],[11.353,-.11,4.321],.021,frame);
 for(const [x,z]of [[8.223,4.884],[9.894,5.067]])f.box(x-.343,-.109,z,x+.351,0,z+.145,cement);
 for(let i=0;i<5;i++)f.box(4.934+i*.367,-.117,7.619,4.983+i*.367,.099,7.902,plum);
 f.box(4.921,-.092,7.861,6.462,.044,7.896,plum);
 wallLamp(f,5.216,3.119);
 wallLamp(f,11.429,3.07);
 ivy(f,[[12.076,3,-.046]],7.181,cuts,true);
 // The blank party wall is softened by the vine mass and the change in
 // elevation. Exact eastern window count is not visible behind the trees.
 const b=bay(breakE,turnEnd),c=bay(turnEnd,turn),g=bay(turn,ne);
 for(const o of [b,c,g]){
   const hinge=o===g;
   const voids=hinge?[[1.212,2.088,4.665,6.106],[4.953,5.824,4.665,6.106],
     [1.198,2.129,.336,2.509]]:[];
   skin(o,.054,capN,voids,stone);
   if(hinge){
     sash(o,voids[0],40,'street');sash(o,voids[1],41,'street');
     entrance(o,voids[2],null);
   }
   if(o.n>1)ivy(o,[[.308,4,.043],[o.n-.305,3,-.127]],capN-.119,voids,true);
   o.box(0,-.028,capN-.088,o.n,.17,capN,nickel);
 }
}
export function elizabeth(){
 group('75–81 Elizabeth • garden elevation and stepped north wall');
 north();
 group('75–81 Elizabeth • silver ramp, recessed entries and two glazing systems');
 west();
 group('14 Hagerman • high sills, vent grilles and mechanical chase');
 hagerman();
 group('8 Hagerman • service yard and whitewashed return');
 rear();
 skyElizabeth();
}
