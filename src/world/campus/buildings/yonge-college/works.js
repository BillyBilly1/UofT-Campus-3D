// Spring construction status. City massing contains the completed Concord
// envelope. Use only its plan. The exposed pours, cladding and cranework
// interpolate the February and June UrbanToronto site photographs.
import {v,B,M,X,Y,Z,rod,span,place,group,tri,quad,face,brass,chalk,oak,pewter,lead,lamp,ink,red,clay,cream,wine,ice,stone,iron,concrete,linen,ash,slate,fern,zinc,pair,room,awning,canopy,label,glazing,emitter,pane,plant,crown,perimeter,grille,panel,door,curtain,plate,rail} from '../axis-north/fabric.js';
import {blocks,rect} from './plan.js';
import {historic} from './fronts.js';
const amber=new M(0xe5a234,.357),copper=new M(0xb06c4c,.426),navy=new M(0x1f3c56,.421),mesh=new M(0x306656,.378),cool=new M(0x598391,.453);
function crane(x,y,h,axis,col){
 place(v(x,y,0),axis,()=>{
   const top=h+22;
   for(let i of pair)for(let j of pair){
     const p=v(i*1.11,j*1.11,h-17);
     rod(p,v(p.x,p.y,top),.131,col,6);
     for(let z=h-17;z<top-2.2;z+=2.22){
       const a=v(p.x,p.y,z),b=v(-p.x,p.y,z);
       rod(a,b,.068,col,5);
       if(j===1)rod(a,v(p.x,-p.y,z),.067,col,5);
       if(i<0)rod(a,v(-p.x,p.y,z+2.22),.078,col,5);
       if(j<0)rod(a,v(p.x,-p.y,z+2.22),.075,col,5);
     }
   }
   B(-1.52,-1.58,top-1.32,1.522,1.54,top,navy);
   B(1.06,-1.966,top-2.57,3.14,.427,top+.043,col);
   B(1.07,-1.991,top-2,3.17,.43,top-.26,cool);
   B(-14.15,-1.44,top-.47,-9.19,1.44,top+1.16,concrete);
   for(let i of pair){
     rod(v(-14,i*.76,top),v(38,i*.76,top),.141,col,6);
     rod(v(0,i*.67,top),v(0,0,top+6.31),.129,col,6);
     for(let j of [-13,21,36])rod(v(0,0,top+6.25),v(j,i*.76,top),.036,iron,5);
     for(let k=-14;k<38;k+=2)for(let j of [-1,1])rod(v(k+1,0,top+1.52),v(k+1+j,.76*i,top),.065,col,5);
   }
   rod(v(-13,0,top+1.52),v(37,0,top+1.52),.141,col,6);
   B(24,-.81,top-.42,25.45,.81,top,lead);
   for(let j of pair)rod(v(24.63+j*.35,0,top),v(24.63+j*.35,0,top-16.3),.031,iron,5);
   B(24.16,-.22,top-16.774,25.11,.22,top-16.12,amber);
 });
}
function shore(a,b,h){
 span(a,b,w=>{
   for(let k=0;k<w;k+=2.186){
     const u=Math.min(k+2.182,w);
     B(k,-.004,.18,u,.152,2.64,navy);
     B(k,-.058,.147,k+.068,.121,2.787,zinc);
     B(k,-.021,2.39,u,.057,2.48,amber);
     if(k%11<1.6){
       B(k+.114,-.067,.938,k+1.281,.019,1.859,linen);
       label('CAUTION',k+.717,-.084,1.504,1.013,.217,ink);
       for(let j=0;j<3;j++)panel(k+.277,k+1.081,-.08,1.107+j*.112,1.155+j*.112,red);
     }
   }
   B(0,-.636,2.634,w,1.381,2.847,lead);
   for(let k=0;k<w-4.34;k+=4.311){
     for(let z=2.77;z<h-.6;z+=3.817){
       for(let j of pair)rod(v(k+2.15+j*2.15,-.51,z),v(k+2.15-j*2.15,-.51,z+3.819),.091,lead,5);
       B(k,-.62,z,k+4.32,-.34,z+.229,zinc);
     }
     B(k,-.674,2.681,k+.232,-.281,h+.715,iron);
   }
 });
}
function frame(r,z,h,n,finish,east){
 const d=(h-z)/n;
 for(let j=0;j<n;j++){
   const t=z+d*j;
   const back=j>=finish;
   const shape=east&&j>9?r.map(([x,y])=>[x+Math.sign(1606-x)*1.827,y+Math.sign(-726-y)*1.375]):r;
   plate(shape,t,concrete);plate(shape,t+.241,linen);
   perimeter(shape,(w,i)=>{
     B(0,0,t,w,.46,t+.245,concrete);
     const count=Math.max(1,Math.round(w/4.79));
     for(let k=0;k<count;k++){
       const x=k*w/count;
       if(back){
         B(x+.119,.212,t+.239,x+.653,.844,t+d,linen);
         B(x,-.052,t+1.175,x+w/count,.1,t+1.266,amber);
         B(x,-.045,t,x+.055,.07,t+1.199,amber);
       }else{
         pane(x,x+w/count,t+.244,t+d,3,ink,.009,j+k,1.392,.785);
         B(x,-.116,t+.261,x+.27,.289,t+d,east?steel:copper);
         B(x,-.109,t+.247,x+w/count,.121,t+.843,east?cool:j%5===0?copper:navy);
       }
     }
     if(!east&&i===1&&j<finish){
       B(0,-1.267,t,w,.12,t+.117,linen);
       panel(0,w,-1.17,t+.123,t+1.15,glazing(-7));
       B(0,-1.24,t+1.141,w,-1.103,t+1.209,ink);
     }
     if(j===n-1){
       B(0,-1.082,t+d-.221,w,1,t+d+.056,amber);
       for(let a=.533;a<w;a+=.826)B(a,-.12,t+d,a+.076,.116,t+d+1.88,lead);
       if((i===1||i===3)&&back){
         B(w*.24,-1.284,t-2*d,w*.66,-.987,t+d+.143,mesh);
         for(let x=.24*w;x<.66*w;x+=1.633)B(x,-1.348,t-2*d,x+.071,-.912,t+d+.282,lead);
         for(let y=t-2*d;y<t+d;y+=1.824)B(w*.24,-1.328,y,w*.66,-1.004,y+.057,iron);
       }
     }
   });
 }
 plate(r,h,concrete);
 const x=(r[0][0]+r[2][0])/2,y=(r[0][1]+r[2][1])/2;
 B(x-3.51,y-4.61,z,x+3.86,y+4.478,h+2.8,ash);
}
const steel=pewter;
export function works(){
 group('391–363 Yonge • Concord Sky construction and retained masonry');
 const r=blocks.concord;
 span(r[0],r[1],w=>{
   for(const [a,b,h,n,m,k] of [[0,33.68,11.977,12,clay,'flat'],[33.68,42.09,9.53,3,wine,'flat'],[42.09,63.87,17.49,8,clay,'round'],[63.87,72.44,12.039,3,stone,'flat'],[72.44,78.79,12.82,2,cream,'flat'],[78.79,w,17.47,6,honey,'round']]){
     place(v(a,0,0),X,()=>{
       B(0,.1,.142,b-a,.584,4.145,m);
       historic(b-a,h,4.14,h>14?3:h<10?1:2,n,m,cream,k);
     });
   }
 });
 span(r[3],r[0],w=>{B(0,0,.14,w,.489,4.17,clay);historic(w,11.97,4.16,2,13,clay,cream,'flat')});
 shore(r[0],r[1],12.14);shore(r[3],r[0],11.961);
 frame(rect(1595.1,-772.55,1623.16,-686.41),.1,42.1,10,10,true);
 frame(rect(1595.48,-760.82,1616.73,-689.58),42.1,96.28,17,7,true);
 // Keep the mast, truss and cab together when the skyline switches LOD.
 group('Yonge crane / Concord Sky north');
 crane(1605,-709.39,96.28,Y,steel);
 group('Yonge crane / Concord Sky south');
 crane(1606,-746.05,96.28,Y.scale(-1),amber);
 group('348–354A Yonge • 8 Elm retained corner and copper cladding');
 const u=blocks.elm;
 span(u[1],u[2],w=>{
   for(const [a,b,m,t,k] of [[0,10.15,clay,11.61,'round'],[10.15,17.27,cream,8.56,'flat'],[17.27,w,honey,8.83,'flat']]){
     place(v(a,0),X,()=>{B(0,.018,.166,b-a,.66,3.917,m);historic(b-a,t,3.91,t>9?2:1,3,m,cream,k)});
   }
 });
 span(u[0],u[1],w=>{B(0,0,.181,w,.524,4.108,clay);historic(w,11.48,4.1,2,14,clay,cream,'round')});
 shore(u[1],u[2],4.661);shore(u[0],u[1],5.04);
 frame(rect(1518.78,-796.64,1563.9,-774.31),.174,18.601,4,4,false);
 frame(rect(1524.73,-795.31,1557.41,-775.18),18.601,148.173,42,29,false);
 group('Yonge crane / 8 Elm');
 crane(1538.51,-783.41,148.173,X,amber);
}
const honey=new M(0xb5784f,.0215);
