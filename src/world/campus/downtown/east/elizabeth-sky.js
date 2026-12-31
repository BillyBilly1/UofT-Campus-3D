// Municipal 2026 multipatch gives the changes in plan. The 2023 single
// returns give the actual membranes, parapets and stack caps. Keep the
// taller eastern annex separate from the two lower sheets at the street.
import {
 M,B,plate,curtain,quad,slab,strip,bay,span,tube,pole,v,sides,ccw,near,between,group,
 steel,grout,bitumen,aluminium,white,concrete,brass,nickel,soffit,gasket,TAU
} from './construction.js';
import {office}from './elizabeth-plan.js';
import {ring} from './navigation.js';
const [nw,head,ne,turn,returnE,bE,mid,eA,eB,se,sw,bW]=office;
const p1=[1247.269,-1123.133],p2=[1247.621,-1123.12],
 p3=[1247.649,-1130.934],p4=[1245.75,-1130.925],p5=[1245.773,-1134.642],
 p6=[1241.969,-1134.714],p7=[1242.045,-1141.668],p8=[1248.343,-1141.563],
 p9=[1254.173,-1141.978],p10=[1254.158,-1144.472];
const south=[sw,se,eB,p10,p9,eA,mid,p8,p7,p6,bW],
 service=[p7,p8,mid,bE,p5,p6],
 returnRoof=[p10,eB,eA,p9],
 north=[bW,p6,p5,p4,p3,p2,p1,head,nw],
 high=[p5,bE,returnE,turn,ne,head,p1,p2,p3,p4],
 hatch=[[1247.742,-1139.603],[1252.314,-1139.673],[1252.288,-1135.427],[1247.715,-1135.456]];
const veneer=new M(0xc4b9a3,.0213), tarp=new M(0x917f6e,.0217),
 tar=new M(0x8c806e,.0213), repair=new M(0x807769,.0214),seal=new M(0x6b625a,.0213),
 pad=new M(0xbfb098,.0214),silt=new M(0xd8d6ca,.0213),
 clad=new M(0xded8cb,.26),cap=new M(0xa0a09b,.4),edging=new M(0x6a6968,.426),
 metal=new M(0xcebda8,.442),louvres=new M(0x504b47,.362),
 lined=new M(0x645a4c,.41),shade=new M(0x43423e,.361),
 masonry=[0xb1a281,0xa29273,0xcaac8e,0xc4af8b,0xaa936f].map(c=>new M(c,.0215));
const zS=6.731,zN=7.852,zH=11.476,zR=9.433,zM=7.432;
function parapet(a,b,z,h){
 const f=bay(a,b);
 f.box(.018,.033,z-.052,f.n-.011,.126,h-.064,seal);
 f.box(.009,.112,h-.147,f.n-.009,.143,h-.014,edging);
}
function joints(a,b,z,h,colour=seal){
 const f=bay(a,b);
 f.front(0,f.n,0,z,h,colour);
 f.box(.017,-.024,h-.068,f.n-.013,.093,h+.023,edging);
}
function clerestory(a,b,openings=[]){
 const f=bay(a,b);
 let x=0;
 const solid=(l,r,z,h)=>{
   if(r-l<.0001)return;
   f.front(l,r,0,z,h,clad);
   for(let j=0;j<28;j++){
     const t=zN+j*.136;
     if(t+.023>z&&t+.007<h)f.front(l,r,-.01,t,t+.016,cap);
   }
 };
 const ink=new M(0x423e38,.429),light=new M(0xfbd398,1.273);
 for(const [l,r,z,h,door] of openings){
   solid(x,l,zN-.049,11.567);
   solid(l,r,zN-.049,z);solid(l,r,h,11.567);
   f.front(l,r,.117,z,h,door?lined:shade);
   if(!door)f.front(l+.103,r-.089,.068,z+.065,h-.066,ink);
   for(const u of [l-.032,r-.033])f.box(u,-.038,z-.03,u+.064,.146,h+.041,metal);
   f.box(l-.051,-.064,z-.061,r+.04,.157,z+.022,metal);
   f.box(l-.044,-.043,h-.019,r+.034,.152,h+.04,ink);
   if(door){
     f.box(l+.149,.039,z+.998,l+.279,.129,z+1.018,nickel);
     if(r<f.n-.319){
       f.box(r+.119,-.118,h-.214,r+.226,.016,h+.041,cap);
       f.front(r+.122,r+.213,-.121,h-.173,h,light);
     }
   }
   x=r;
 }
 solid(x,f.n,zN-.049,11.567);
 f.box(0,-.036,11.459,f.n,.122,11.587,edging);
}
function stack(x,y,w,d,z,t,count){
 const outer=ring([x-w*.5,y-d*.5,x+w*.5,y+d*.5]);
 slab(outer,z-.087,t-.017,seal,seal,seal);
 sides(outer,(a,b,j)=>{
   const f=bay(a,b);
   for(let k=0;k<count;k++){
     const u=z+k*(t-z)/count;
     for(let i=k%2?0:-1;i*.317<f.n;i++){
       const l=Math.max(.001,(i+.5*(1-k%2))*.317),r=Math.min(f.n-.001,(i+1+.5*(1-k%2))*.317);
       if(r-l>.009)f.front(l+.004,r-.005,-.004,u+.007,u+(t-z)/count-.004,
         masonry[(k*17+i*13+j*47+18)%5]);
     }
   }
   f.box(0,-.031,z-.076,f.n,.084,z+.247,cap);
 });
 B(x-w*.5-.061,y-d*.5-.063,t-.089,x+w*.5+.073,y+d*.5+.054,t,concrete);
 for(let i=0;i<2;i++){
   const u=y+(i-.5)*d*.423;
   B(x-w*.243,u-.216,t,x+w*.243,u+.218,t+.048,louvres);
   B(x-w*.194,u-.168,t+.04,x+w*.194,u+.169,t+.051,gasket);
 }
}
function dome(x,y,w,d,z,h){
 // Four sloping faces, an aluminium rim on the inside and a raised crown.
 const S=ring([x-.5*w,y-.5*d,x+.5*w,y+.5*d]);
 B(x-.5*w-.074,y-.5*d-.082,z-.023,x+.5*w+.078,y+.5*d+.083,z+.057,edging);
 B(x-.5*w,y-.5*d,z+.057,x+.5*w,y+.5*d,z+.156,seal);
 B(x-.5*w-.032,y-.5*d-.032,z+.139,x+.5*w+.031,y+.5*d+.033,z+.183,aluminium);
 const glass=new M(0x9dabb9,.44);
 let last=S,H=z+.183;
 for(let i=1;i<6;i++){
   const k=.5*i*Math.PI/5.478;
   const A=S.map(a=>between([x,y],a,Math.cos(k))),Z=z+.183+h*Math.sin(k);
   sides(last,(a,b,id)=>{
     const left=v(...a,H),right=v(...b,H),next=v(...A[id],Z);
     quad(left,right,v(...A[(id+1)%4],Z),next,glass);
     if(id%2===1||w>1.459)tube(left,next,.009,nickel,4);
   });
   last=A;H=Z;
 }
 plate(last,H,metal);
}
function fan(x,y,z,r){
 pole(x,y,z-.021,z+.017,r,steel,22);
 pole(x,y,z+.012,z+.023,r-.044,gasket,22);
 for(let i=0;i<6;i++){
   const A=TAU*i/6,c=(s,d,h)=>v(x+s*Math.cos(A+d),y+s*Math.sin(A+d),z+h);
   quad(c(.051,0,.027),c(r-.054,.106,.024),c(r-.062,.59,.031),c(.066,.794,.036),louvres);
 }
 for(let i=0;i<3;i++){
   const a=TAU*i/6;
   tube(v(x-r*Math.cos(a),y-r*Math.sin(a),z+.044),v(x+r*Math.cos(a),y+r*Math.sin(a),z+.044),.009,nickel,5);
 }
 for(let s=1;s<=3;s++){
   let old=v(x+s*r*.323,y,z+.053);
   for(let i=1;i<=18;i++){
     const n=v(x+s*r*.323*Math.cos(TAU*i/18),y+s*r*.323*Math.sin(TAU*i/18),z+.053);
     tube(old,n,.0057,edging,4);old=n;
   }
 }
 pole(x,y,z+.041,z+.081,.081,metal,9);
}
function unit(l,b,r,t,z,h,rotors=[]){
 const q=ring([l,b,r,t]);
 for(const x of [l+.123,r-.12])B(x-.05,b-.071,z-.02,x+.05,t+.091,z+.197,louvres);
 slab(q,z+.142,h-.022,cap,metal,louvres);
 sides(q,(a,b,j)=>{
   const f=bay(a,b);
   const k=Math.ceil(f.n/.783);
   for(let i=0;i<k;i++){
     const x=f.n*i/k,d=f.n/k;
     f.front(x+.021,x+d-.02,-.012,z+.199,h-.121,j%2===1?silt:lined);
     f.box(x,-.028,z+.143,x+.022,.006,h-.012,cap);
     if(j%2===0)for(let u=z+.238;u<h-.11;u+=.084)
       f.box(x+.033,-.05,u,x+d-.028,-.009,u+.024,edging);
     else f.box(x+.074,-.04,z+.381,x+.096,-.017,z+.481,louvres);
   }
 });
 B(l-.025,b-.02,h-.047,r+.025,t+.025,h,silt);
 for(const [x,y,u]of rotors)fan(x,y,h,u);
}
function joints75(){
 // The southern field is over a metre below the front coping. Only
 // the north-south seams of the bitumen and actual repair strips are traced.
 plate(north,zN,tar);plate(south,zS,tarp);plate(service,zM,repair);
 plate(high,zH,silt);
 slab(hatch,zM-.012,9.024,clad,metal,cap);
 for(const [z,p]of [[zN,north],[zS,south],[zH,high],[zM,service]]){
   const r=Math.max(...p.map(v=>v[0]));
   for(let x=Math.min(...p.map(v=>v[0]))+.482;x<r;x+=1.076){
     const yy=[];
     sides(p,([a,b],[c,d])=>{if((a>x)!==(c>x))yy.push(b+(d-b)*(x-a)/(c-a))});
     yy.sort((a,b)=>a-b);
     for(let i=1;i<yy.length;i+=2)if(yy[i]-yy[i-1]>.103)
       B(x,yy[i-1]+.025,z-.017,x+.018,yy[i]-.029,z+.005,z===zH?cap:seal);
   }
 }
 const s=between(sw,se,3.931/near(sw,se));
 for(const [a,b,z,h]of [[sw,s,zS,8.175],[s,se,zS,7.617],[se,eB,zS,7.61],
   [eA,mid,zS,7.59],[mid,bE,zM,7.61],[bE,returnE,zH,11.579],
   [returnE,turn,zH,11.579],[turn,ne,zH,11.579],[ne,head,zH,11.579],
   [head,nw,zN,8.177],[nw,bW,zN,8.177],[bW,sw,zS,8.177]])
   parapet(a,b,z,h);
 joints(bW,p6,zS,zN);
 joints(p6,p5,zM,zN);
 joints(p6,p7,zS,zM);
 joints(p7,mid,zS,zM);
 // Enclosure around the southeast stair, next to the chimney.
 slab(returnRoof,zS-.074,zR,seal,veneer,veneer);
 strip(ccw(returnRoof),.054,-.064,zR-.038,zR+.069,metal,edging,null,true);
 // The 2025 photo and February CreateTO shot both show a white return
 // at the roof door. The east end of the high block is partly hidden.
 clerestory(head,p1);clerestory(p1,p2);
 clerestory(p2,p3,[[.492,1.521,zN+.073,zN+2.074,true],[2.113,2.746,8.774,10.726],
    [4.135,4.746,8.753,10.707],[6.155,6.726,8.733,10.657]]);
 clerestory(p3,p4);clerestory(p4,p5,[[.416,1.451,7.933,10.037,true],[2.31,2.724,8.734,10.042]]);
 const f=bay(p5,bE);
 f.front(0,f.n,0,zM-.057,zN+.013,seal);
 clerestory(p5,bE,[[2.524,3.464,8.913,10.729],[4.715,5.45,9.248,10.279]]);
 // Guard ladder and the return bends above the parapet.
 const g=bay(p2,p3);
 for(const x of [3.114,3.803]){
   tube(g.p(x,-.191,zN+.043),g.p(x,-.191,12.307),.022,steel,7);
   tube(g.p(x,-.191,12.307),g.p(x,.794,12.307),.022,steel,7);
   tube(g.p(x,.794,12.307),g.p(x,.794,zH),.022,steel,7);
   for(let u=zN+.14;u<11.399;u+=.671)tube(g.p(x,-.191,u),g.p(x,.012,u),.022,steel,7);
 }
 for(let z=zN+.142;z<11.47;z+=.295)tube(g.p(3.114,-.188,z),g.p(3.803,-.188,z),.016,nickel,6);
 stack(1256.193,-1140.754,1.373,1.729,zM,13.619,48);
 // Caps and flues inferred in the nadir shadow of the high return.
 unit(1255.921,-1130.874,1257.135,-1129.369,zH,13.021,[[1256.568,-1130.144,.413]]);
 unit(1249.469,-1128.126,1250.792,-1125.78,zH,12.438,[[1250.119,-1127.661,.358]]);
 B(1250.692,-1128.416,zH,1252.389,-1126.809,11.977,aluminium);
 unit(1252.718,-1126.897,1254.873,-1125.772,zH,12.493);
 B(1250.508,-1129.314,zH,1250.903,-1127.31,11.74,nickel);
 unit(1236.852,-1127.167,1238.264,-1124.923,zN,8.838,[[1237.453,-1125.269,.356]]);
 unit(1236.631,-1130.401,1239.417,-1128.869,zN,8.86,
    [[1237.253,-1129.24,.259],[1237.245,-1129.962,.258]]);
 B(1235.928,-1126.205,zN+.108,1236.918,-1125.24,8.428,clad);
 B(1237.185,-1131.894,zN+.086,1238.724,-1130.358,8.643,metal);
 for(let y=-1131.803;y< -1130.37;y+=.242)B(1237.165,y,zN+.087,1238.741,y+.033,8.663,aluminium);
 unit(1242.479,-1140.828,1244.71,-1139.082,zM,8.844,[[1244.083,-1140.201,.281],[1244.084,-1139.519,.278]]);
 unit(1252.992,-1138.224,1254.574,-1136.539,zM,8.438,[[1253.869,-1137.032,.303]]);
 unit(1239.243,-1142.88,1241.383,-1141.824,zS,7.728,[[1239.651,-1142.384,.33]]);
 B(1239.676,-1145.815,zS+.061,1240.62,-1142.845,7.507,cap);
 B(1238.462,-1141.3,zS+.071,1239.26,-1138.866,7.209,aluminium);
 B(1240.698,-1140.671,zS+.031,1241.147,-1138.846,7.166,silt);
 for(const y of [-1139.17,-1140.459,-1145.423,-1143.274])B(1238.413,y,zS,1241.239,y+.072,zS+.104,steel);
 for(const [x,y,w,d,z,h] of [[1242.427,-1127.427,1.431,1.429,zN,.28],
    [1242.461,-1133.364,1.452,1.471,zN,.305],[1237.223,-1133.287,1.817,1.743,zN,.404],
    [1240.87,-1144.01,1.139,1.287,zS,.108],[1245.55,-1143.984,1.124,1.304,zS,.126],
    [1250.954,-1144.017,1.253,1.293,zS,.189],[1235.794,-1144.234,.589,1.094,zS,.085]])
    dome(x,y,w,d,z,h);
 for(const [x,y,h]of [[1233.555,-1138.173,9.414],[1236.459,-1138.134,9.423],
  [1235.937,-1139.033,7.297],[1230.882,-1142.393,7.284]]){
    pole(x,y,zS,h,.079,louvres,9);
    pole(x,y,h-.061,h+.022,.11,metal,10);
    pole(x,y,zS+.016,zS+.101,.148,nickel,9);
 }
}
export function skyElizabeth(){
 group('75 Elizabeth • stepped return, chimney, rooftop access and seven glazed lights');
 joints75();
}
