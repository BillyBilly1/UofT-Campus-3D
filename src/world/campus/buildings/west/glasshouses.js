// Penthouse arrangement from U of T Growth Facilities' EarthSci.jpg
// and Earth-Science.jpg, cross checked against the city 2025 orthophoto.
// Mullion pitch and the arrangement of planting benches are estimates.
import { flue } from '../flues.js';
import { M,V,B,group,quad,wall,parapet,block,steel,frame,reveal,glazing,shopPane,grille,rod,rail,door } from './details.js';
import { fan } from './energy.js';
const alum=new M(0xb1b6b6,0.459), trim=new M(0xd8d9d2,0.28),
  graphite=new M(0x575855,0.211), shadow=new M(0x575c56,0.139),
  leaf=new M(0x546442,0.0217), soil=new M(0x49413a,0.0217),
  copper=new M(0x43645e,0.347), red=new M(0x904234,0.0215),
  rose=new M(0xac8076,0.0212);
const glass=glazing(shopPane);
const mix=(a,b,t)=>a.add(b.sub(a).scale(t));
function strut(a,b,r=0.04,m=alum){
  rod(a,b,r,m,4);
}

// One section between two surveyed cross cuts. Keeping the ends on those
// cuts avoids overlaps, even on the five changes of direction at Willcocks.
function house(a,b,c,d,z,top,ends,opaque=false){
  const e=top-1.688,span=d.sub(a).len(), n=Math.max(2,Math.round(b.sub(a).len()/1.285));
  const P=(x,y,h)=>mix(mix(a,b,x),mix(d,c,x),y).add(new V(0,0,h));
  const roof=(t,u)=>P(t,u,top-Math.abs(2*u-1)*(top-e));
  const siding=opaque?trim:glass;
  quad(P(0,0,z+0.037),P(1,0,z+0.037),P(1,1,z+0.037),P(0,1,z+0.037),shadow);
  // Open house interiors have long raised benches on either side of a
  // central aisle. The rows are visible through both roof slopes.
  for(const s of [0,1]){
    const diff=s?-1:1;
    quad(P(0,s,z),P(1,s,z),roof(1,s),roof(0,s),siding);
    quad(roof(0,s),roof(1,s),roof(1,0.5),roof(0,0.5),siding);
    strut(roof(0,s),roof(1,s),0.094);
    strut(P(0,s,z+0.156),P(1,s,z+0.156),0.164);
    strut(P(0,s,z+(e-z)*0.48),P(1,s,z+(e-z)*0.48));
    for(let j=1;j<=3;j++)strut(roof(0,s+diff*j/8),roof(1,s+diff*j/8),0.031);
    if(opaque)continue;
    for(const t of [0.074,0.196,0.298,0.38]){
      const u=s+diff*t;
      quad(P(0,u,z+0.821),P(1,u,z+0.821),P(1,u+diff*0.069,z+0.821),P(0,u+diff*0.069,z+0.821),soil);
      for(let k=0;k<n;k++){
        const q=u+diff*0.091;
        quad(P(k/n,u,z+0.87),P((k+1)/n,u,z+0.87),P((k+1)/n,q,z+1.146+0.127*(k%4)),P(k/n,q,z+1.18),k%4?leaf:shadow);
      }
    }
  }
  strut(roof(0,0.5),roof(1,0.5),0.098);
  for(let j=0;j<=n;j++){
    const t=j/n;
    for(const s of [0,1]){
      strut(P(t,s,z),roof(t,s),0.041);
      strut(roof(t,s),roof(t,0.5),0.048);
    }
    if(j%4===0||j===n)strut(roof(t,0),roof(t,1),0.061);
  }
  for(const i of ends){
    quad(P(i,0,z),P(i,1,z),roof(i,1),roof(i,0),siding);
    quad(roof(i,0),roof(i,1),roof(i,0.5),roof(i,0.5),siding);
    const k=Math.round(span/1.37);
    for(let j=1;j<k;j++)strut(P(i,j/k,z),roof(i,j/k),0.045);
  }
}

function penthouses(p){
  const north=p.id===138843,z=17.5;
  const start=north?-105.334:-173.364,end=north?-29.232:-109.134;
  const x=north?298.437:298.669;
  B(x-2.789,start,z-0.033,x+2.79,end,z+1.221,trim);
  B(x-1.944,start,z+1.218,x+1.837,end,z+2.448,graphite);
  B(x-2.081,start,z+2.439,x+1.994,end,z+2.596,alum);
  const n=north?8:6;
  for(let j=0;j<n;j++){
    const y=start+(j+0.51)*(end-start)/n;
    for(const s of [-1,1]){
      const u=x+s*1.238;
      B(u-0.427,y-0.716,20.078,u+0.427,y+0.716,20.646,alum);
      for(const v of [-0.336,0.336]){
        const h=21.221+(north?2.76:1.246)+(j%3)*0.313;
        flue(u,y+v,20.64,h-20.557,0.18,{metal:true,material:alum,rim:trim,sides:8});
      }
    }
  }
  // Huron inspection grating and two clusters of narrow stacks
  // higher than the growing ranges (#166, 216–243 s).
  const cat=wall(308.747,end,308.747,start);
  cat.ledge(0,cat.width,17.211,17.362,-1.34,0.068,graphite);
  for(let i=0;i<cat.width;i+=0.206)cat.ledge(i,i+0.037,17.358,17.42,-1.251,0.089,alum);
  rail(cat,0,cat.width,17.381,17.381,0.036,alum,Math.ceil(cat.width/2.14));
  if(north){
    for(const y of [-79.551,-50.351]){
      B(297.859,y-1.551,20.069,299.142,y+1.56,21.179,alum);
      for(let i=-3;i<=3;i++){
        const b=y+i*0.433,t=26.175+(i%2)*0.319;
        flue(298.836,b,21.173,t-21.157,0.143,{metal:true,material:trim,rim:alum,sides:8});
      }
    }
    const straight=(x,u,y,v,opaque)=>house(new V(x,y),new V(x,v),new V(u,v),new V(u,y),17.545,22.121,[0,1],opaque);
    straight(301.278,307.488,-107.064,-37.779,false);
    straight(301.278,307.488,-37.779,-29.568,true);
    straight(288.04,295.77,-89.097,-41.604,false);
    straight(292.715,295.77,-41.61,-35.475,false);
  }else{
    B(301.647,-173.105,17.511,304.662,-109.621,17.765,trim);
    for(let j=0;j<17;j++)B(301.69,-172.751+j*3.916,17.756,304.617,-172.699+j*3.916,17.796,alum);
  }
}

function courtyard(f,z,h,n,doorway=false){
  const w=f.width,k=Math.max(1,Math.round((h-z)/4.32));
  for(let j=0;j<k;j++){
    const l=z+j*(h-z)/k,t=z+(j+1)*(h-z)/k;
    for(let i=0;i<n;i++){
      const a=i*w/n,b=(i+1)*w/n,rem=(b-a)*0.137;
      const gate=i===0&&j===0&&doorway;
      const u=gate?0.144:l+0.935,v=t-0.762;
      f.panel(a,a+rem,l,t,0,red);f.panel(b-rem,b,l,t,0,red);
      f.panel(a+rem,b-rem,l,u,0,!j?rose:red);
      if(gate){
        const x=(a+b)*0.5;
        f.panel(a+rem,x-1.082,u,v,0,rose);f.panel(x+1.082,b-rem,u,v,0,rose);
        door(f,x,u,v,1.082,copper);
      }else reveal(f,a+rem,b-rem,u,v,{frame:copper,transom:0.724,divisions:w/n>3.99?3:2,depth:1.412});
      f.panel(a+rem,b-rem,v,t,0,red);
      f.ledge(a+rem-0.027,b-rem+0.027,v,v+0.105,-0.141,0.051,rose);
    }
    f.panel(0,w,t-0.373,t-0.3,0.011,rose);
  }
  parapet(f,h,red,0.062);
}

export function growthSide(f,id,i,z,h){
  if(id!==138840)return;
  if(i>=4||i===0||z>h-3.543||f.width<1.65){
    f.panel(0,f.width,z,h,0,red);return;
  }
  courtyard(f,z,h,Math.round(f.width/3.902),i===1);
}

export function growthRoof(p,site,cap){
  if(p.id===138843||p.id===138844){penthouses(p);return;}
  if(p.id===138840){
    cap(p.p.map(p=>p.clone()),p.height,graphite);
    house(new V(227.895,-62.69),new V(227.895,-33.828),new V(234.162,-33.828),new V(234.162,-62.69),13.59,17.592,[0,1]);
    return;
  }
  if(p.id===138845){
    // Enclose the rear of the independent north service building over
    // the loading court without covering the two north entrance reveals.
    const ring=site.find(t=>t.id===138838).p;
    cap(ring.map(t=>t.clone()),17.495,graphite);
    cap(p.p.map(t=>t.clone()),17.495,graphite);
    const start=ring.findIndex(t=>t.x===285.13&&t.y===-35.93);
    const stop=ring.findIndex(t=>t.x===235.26&&t.y===-41.17);
    if(start<0||stop<start)throw Error('Earth Sciences north court outline');
    for(let i=start;i<stop;i++){
      const a=ring[i],b=ring[i+1];
      const f=wall(a.x,a.y,b.x,b.y);
      if(f.width>1.81)courtyard(f,0,17.5,Math.max(1,Math.round(f.width/3.188)),i===start);
      else f.panel(0,f.width,0,17.507,0,red);
    }
    B(282.828,-37.119,0.182,285.154,-35.114,17.503,red);
    B(223.23,-33.51,3.825,223.293,-16.516,17.493,red);
    B(223.219,-33.563,0.114,235.091,-33.488,17.441,red);
    B(247.157,-22.89,3.683,247.303,-16.537,17.492,red);
    B(247.249,-22.962,3.661,252.111,-22.779,17.49,red);
    // Narrow raised monitor and paired banks of flues over the labs.
    B(247.57,-24.026,17.701,289.993,-21.212,19.48,alum);
    for(let i=0;i<52;i++){
      const x=247.581+i*0.811;
      B(x,-24.051,19.44,x+0.054,-21.171,19.531,trim);
    }
    for(const x of [250.681,254.073,258.616,261.316,266.735,270.811,274.566,279.695,282.071,287.68]){
      const y=x%1>0.5?-20.783:-24.411;
      B(x-0.667,y-0.525,17.665,x+0.668,y+0.527,19.647,trim);
      for(let j=-1;j<=1;j++){
        const a=x+j*0.423,t=23.184+(j+1)*0.353;
        flue(a,y,19.636,t-19.479,0.182,{metal:true,material:alum,rim:graphite,sides:8,phase:0});
      }
    }
    for(const x of [225.06,229.052,232.937])fan(x,-30.862,17.477,1.164);
    for(const y of [-20.272,-23.262]){
      B(224.046,y-1.148,17.491,237.623,y+1.146,17.999,trim);
      for(let j=0;j<10;j++){
        const u=224.224+1.318*j;
        B(u,y-0.974,17.989,u+1.138,y+0.961,18.031,j%4?leaf:soil);
      }
    }
    return;
  }
  // Each outer chord of 138846 pairs with an inner chord of different
  // length. The roof bends without changing the eave or the ridge level.
  const v=p.p;
  for(let i=0;i<5;i++)house(v[i],v[i+1],v[10-i],v[11-i],17.569,22.6,[0,1]);
}
