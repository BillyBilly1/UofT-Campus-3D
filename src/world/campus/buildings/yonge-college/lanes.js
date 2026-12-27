// Each parcel has its own service run, taken from its surveyed front edge.
// Positions of equipment, ducts, shutters and service wiring are estimates.
import {v,B,rod,span,brass,chalk,oak,pewter,lead,lamp,ink,clay,cream,wine,stone,iron,concrete,ash,zinc,pair,glazing,pane,plant,grille,panel,door} from '../axis-north/fabric.js';
// usable depth (m), delivery width, stair entrance on right, roof equipment
// (compressors, stairs, hoods, skylights and chimneys).
const plantings={
 games:[18.07,3.48,true,'SHVGC'],fus:[22,1.89,false,'GHC'],stewart:[27.6,2.46,true,'CVCGG'],gerrard:[30.2,3.1,false,'SVGHH'],
 montreal:[30,1.54,true,'GGCS'],eater:[12.71,2.26,true,'VH'],ramen:[17.21,1.65,false,'VHC'],walton:[18.17,2.1,true,'HCVH'],
 gift:[25.13,1.8,false,'GVC'],shawarma:[25.75,2.21,true,'HHCV'],kodak:[25.62,2.69,false,'GVCG'],
 congee:[30.3,3.41,true,'SHHVHC'],mac:[30.1,3.27,false,'VVHHS'],salad:[33.86,3.17,true,'SCVHHSG'],
 mart:[52.48,2.88,true,'SVVGGCH'],warehouse:[54.4,2.64,false,'CGHHSGV'],jolly:[61.27,2.37,true,'HGCVVSHH'],escape:[61.12,2.73,false,'SCGSVG'],
 baklava:[19.51,1.42,false,'CHV'],daves:[19.7,1.72,true,'HCVH'],planet:[20.13,3.26,false,'VSVV'],
 bbq:[39.43,2.33,true,'HCHHSV'],spirit:[39.15,1.9,false,'SCVVC'],shaw:[38.62,1.68,true,'HHGCV'],pita:[31.31,2.1,false,'HVHGS'],
 snail:[36.54,3.62,true,'SVVHHSC'],bmv:[29.81,3.26,false,'GGVSC'],books:[19.4,2.39,true,'CHHG'],
};
export function mechanical(id,p,f,z){
 const [depth,,,parts]=plantings[id];
 span(p[f],p[(f+1)%p.length],w=>{
   const step=(depth-3.354)/parts.length;
   const centroids=[.313,.694,.524,.28,.612,.34,.596,.691];
   for(const [i,k] of [...parts].entries()){
     const x=w*centroids[i],y=3.028+(i+.5)*step;
     if(k==='S'){
       const a=Math.min(2.06,w*.21);
       B(x-a,y-1.371,z,x+a,y+1.322,z+2.27,concrete);
       B(x-a-.087,y-1.448,z+2.27,x+a+.088,y+1.38,z+2.406,lead);
       B(x-.543,y-1.404,z,x+.546,y-1.369,z+1.991,iron);
       B(x+.38,y-1.481,z+.921,x+.439,y-1.37,z+1.084,zinc);
       for(let j=-2;j<=2;j++)B(x-a+.14,y-1.412,z+1.417+j*.099,x-.67,y-1.363,z+1.467+j*.099,ash);
     }else if(k==='V'){
       const a=Math.min(w*.459,5.378);
       plant(x-a/2,y-1.021,z,a,2.102,1.111+(i%3)*.291,i%2?zinc:concrete);
       for(const u of pair)rod(v(x+u*.149,y-1.037,z+.462),v(x+u*.149,y-1.565,z+.067),.062,lead,7);
     }else if(k==='H'){
       const n=i%2+1,r=n===1?.424:.297,q=x+(x<w*.5?1:-1)*Math.min(.39*w,3.81);
       B(Math.min(x,q)-.293,y-.327,z+.155,Math.max(x,q)+.28,y+.327,z+.809,zinc);
       for(let j=0;j<n;j++){
         const u=q+.836*(j-(n-1)/2);
         rod(v(u,y,z),v(u,y,z+1.059),r,iron,10);
         rod(v(u,y,z+1.031),v(u,y,z+1.351),r,zinc,10,r*1.531);
         rod(v(u,y,z+1.351),v(u,y,z+1.469),r*1.536,lead,10);
         rod(v(u,y,z+1.471),v(u,y,z+1.581),r*.741,pewter,8);
       }
     }else if(k==='C'){
       for(let j=0;j<2;j++){
         const u=x+.623*j;
         B(u-.27,y-.29,z,u+.27,y+.29,z+1.489,clay);
         B(u-.314,y-.343,z+1.488,u+.314,y+.344,z+1.606,stone);
         rod(v(u,y,z+1.604),v(u,y,z+1.884+j*.243),.18,ash,8);
       }
     }else{
       B(x-1.061,y-1.381,z,x+1.061,y+1.381,z+.301,lead);
       B(x-1.031,y-1.368,z+.298,x+1.031,y+1.368,z+.342,glazing());
       for(let j=-2;j<=2;j++)B(x+.5*j-.031,y-1.366,z+.329,x+.5*j+.033,y+1.366,z+.396,pewter);
     }
   }
   for(let t=1.23;t<depth-1.01;t+=2.19)B(.311,t,z,w-.317,t+.037,z+.014,lead);
 });
}
export function service(id,w,z,h,l,m){
 const [,loading,right]=plantings[id],x=right?.274:w-.274-loading;
 const n=Math.max(1,Math.round(w/(right?2.69:3.14))),dy=(h-z)/l;
 for(let i=0;i<l;i++){
   const base=z+i*dy;
   for(let j=0;j<n;j++){
     const u=w*(j+.5)/n,a=u-.609,b=u+.609;
     if((j===n-1&&!right||j===0&&right)&&l===2&&i===0){
       grille(a,b,-.238,base+.711,base+dy-.795,lead);
     }else{
       pane(a,b,base+.692,base+dy-.614,j%3===1?3:2,iron,-.412,i,.383);
       B(a-.074,-.462,base+.592,b+.072,.011,base+.696,stone);
       B(a-.08,-.461,base+dy-.651,b+.073,.01,base+dy-.489,i?m:lead);
     }
   }
 }
 B(x,-.152,.15,x+loading,.021,2.806,iron);
 for(let j=0;j<15;j++)B(x+.077,-.184,.221+j*.159,x+loading-.071,-.135,.363+j*.159,right?ash:zinc);
 B(x-.076,-.326,2.667,x+loading+.069,-.036,2.872,lead);
 const p=right?w-1.353:1.353;
 B(p-.523,-.244,.193,p+.517,.012,2.349,lead);
 B(p-.389,-.258,1.46,p+.393,-.234,2.069,iron);
 B(p+.346,-.308,1.083,p+.403,-.226,1.247,brass);
 B(p-.228,-.311,2.469,p+.237,-.19,2.586,lamp);
 for(const s of [w-.151,.171]){
   rod(v(s,-.172,.371),v(s,-.172,h+.073),.058,zinc,7);
   for(let t=.573;t<h;t+=2.531)B(s-.091,-.248,t,s+.093,.011,t+.073,iron);
 }
 const q=right?p-1.052:p+1.052;
 B(q-.244,-.224,1.271,q+.241,.013,1.898,ash);
 rod(v(q,-.174,1.89),v(q,-.174,3.051),.03,ink,5);
 for(const t of [3.067,3.183])rod(v(0,-.109,t),v(w,-.109,t),.027,iron,5);
 if(w>10.1){
   const c=w/2;
   grille(c-1.108,c+1.106,-.243,.506,2.106);
   B(c-1.231,-.772,2.596,c+1.214,-.081,2.703,lead);
   for(const u of pair)rod(v(c+u,-.738,2.676),v(c+u,-.021,3.281),.026,zinc,5);
 }
}
