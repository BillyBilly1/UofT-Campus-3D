// Burton Tower. The city survey combines the roof and the highest point
// of the observatories. Plan centres come from the aligned 2025 image.
// The diameters, closed shutter angle and plant heights are estimates.
import { M,V,B,rod,pole,quad,wall,grille,steel,frame,gravel,group } from './details.js';
import { fan } from './energy.js';

const seam=new M(0x4c7876,0.42), deck=new M(0x999790,0.0213),
  rim=new M(0xd9d7c8,0.345), copper=[0x85b6ac,0x8ab4aa,0x8fb9b0,0x93bcb0].map(c=>new M(c,0.29)),
  green=new M(0x699492,0.41), ventilator=new M(0x777c7a,0.43);

function telescope(y,angle){
  const x=340.229,z=60.215,r=3.152;
  pole(x,y,59.486,z-0.075,r-0.069,deck,40);
  pole(x,y,z-0.162,z+0.054,r+0.042,seam,40);
  const point=(a,b,shift=0)=>new V(x+(r+shift)*Math.cos(a)*Math.cos(b),
    y+(r+shift)*Math.sin(a)*Math.cos(b),z+(r+shift)*Math.sin(b));
  for(let j=0;j<40;j++){
    const a=j*Math.PI/20,b=(j+1)*Math.PI/20;
    for(let k=0;k<10;k++){
      const p=k*Math.PI/20,q=(k+1)*Math.PI/20;
      quad(point(a,p),point(b,p),point(b,q),point(a,q),copper[(j*3+(j>>2))%4]);
      if(j%2===0)quad(point(a,p,0.011),point(a+0.009,p,0.011),point(a+0.009,q,0.011),point(a,q,0.011),green);
    }
  }
  // The shutter has parallel tracks. It retains a finite width as it
  // goes over the crown, unlike the tapering courses of the dome itself.
  const u=new V(Math.cos(angle),Math.sin(angle),0),v=new V(-u.y,u.x,0);
  function track(t,d,lift){
    const s=Math.sqrt((r+lift)**2-d*d);
    return new V(x,y,z+s*Math.sin(t)).add(u.scale(s*Math.cos(t))).add(v.scale(d));
  }
  for(let k=0;k<24;k++){
    const a=k*Math.PI/24,b=(k+1)*Math.PI/24;
    for(const d of [-0.719,0]){
      quad(track(a,d,0.083),track(a,d+0.718,0.083),track(b,d+0.718,0.083),track(b,d,0.083),copper[3]);
      rod(track(a,d,0.091),track(b,d,0.091),d?0.045:0.02,seam,5);
    }
    rod(track(a,0.719,0.091),track(b,0.719,0.091),0.046,seam,5);
    if(k%6===0)rod(track(a,-0.719,0.086),track(a,0.719,0.086),0.022,green,5);
  }
  for(let k=0;k<12;k++){
    const a=Math.PI*(0.715+k*0.047),b=a+Math.PI*0.047;
    const p=(a,r,h)=>new V(x+r*Math.cos(a),y+r*Math.sin(a),h);
    quad(p(a,3.81,59.504),p(b,3.81,59.504),p(b,3.81,60.76),p(a,3.81,60.76),rim);
    rod(p(a,3.81,60.74),p(b,3.81,60.74),0.057,steel,6);
  }
}

export function rooftop(){
  group('Burton Tower / paired rooftop observatories');
  B(336.584,-161.561,59.482,344.187,-141.452,59.539,deck);
  telescope(-146.483,0.196);
  telescope(-156.665,1.334);
  const h=59.518;
  B(346.922,-161.417,h,353.876,-141.424,h+0.021,deck);
  B(347.049,-160.18,h,347.17,-142.94,60.507,steel);
  for(const [x,y,u,v] of [[347.61,-147.606,350.162,-143.114],[350.12,-148.77,353.54,-146.634],
    [348.266,-160.817,352.603,-158.345],[349.56,-155.734,351.66,-153.655]]){
    B(x,y,h,u,v,60.056,ventilator);
    B(x-0.041,y-0.041,60.02,u+0.041,v+0.041,60.174,rim);
  }
  fan(350.18,-144.94,60.176,0.858);
  for(const x of [349.16,351.38])for(const y of [-148.41,-151.646,-159.326]){
    pole(x,y,h,61.798,0.043,steel);
    pole(x,y,61.48,61.57,0.189,rim);
  }
  for(let j=0;j<3;j++)
    B(345.183, -155.51+j*4.45,56.087,346.012,-153.4+j*4.45,56.733,ventilator);
}

export function physicsEquipment(){
  rooftop();
  group('McLennan / recessed cooling plant and fan deck');
  // The exposed top is the podium roof at 13.04. Four returns form
  // the service well. No continuous slab through the cooling plant.
  const h=14.931;
  for(const [x,y,u,v] of [[347.094,-101.127,374.266,-83.777],[368.352,-115.034,374.242,-101.127],
    [347.263,-121.713,374.19,-115.034],[347.213,-115.034,348.228,-101.127]]){
    B(x,y,13.038,u,v,h,gravel);
    for(let j=y+2.47;j<v;j+=2.47)B(x,j,h,u,j+0.019,h+0.011,ventilator);
  }
  for(const y of [-101.18,-114.981])B(348.207,y-0.109,14.73,368.468,y+0.109,15.099,rim);
  for(const x of [348.216,368.376])B(x-0.113,-115.062,14.73,x+0.113,-101.067,15.099,rim);
  const h0=13.823;
  for(const x of [350.033,353.845]){
    B(x-1.614,-107.363,13.016,x+1.607,-101.912,h0,rim);
    for(const s of [-1,1])for(let i=0;i<3;i++)fan(x+s*0.78,-102.884-i*1.71,h0,0.676);
  }
  B(359.14,-113.044,13.011,367.782,-110.482,h0,ventilator);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)fan(360.106+1.51*i,-111.219-1.245*j,h0,0.557);
  B(357.673,-109.141,13.029,367.657,-103.622,14.184,ventilator);
  B(358.721,-108.774,14.174,367.479,-104.813,14.443,green);
  grille(wall(367.501,-109.165,357.746,-109.165),0.011,9.741,13.217,14.087,0.011,steel);
  for(let k=0;k<3;k++){
    const x=351.33+k*1.437;
    B(x,-113.336,13.032,x+1.251,-109.413,14.547,rim);
    rod(new V(x+0.62,-113.19,14.158),new V(x+0.62,-115.469,14.158),0.295,steel);
  }
  for(const y of [-112.881,-109.118,-102.663]){
    rod(new V(355.315,y,14.152),new V(357.78,y,14.152),0.147,steel);
  }
  B(364.655,-96.927,h,367.318,-89.069,15.26,deck);
  for(const [x,y] of [[362.67,-74.38],[364.59,-73.63],[376.82,-88.09],[341.94,-79.13],[375.51,-84.37]]){
    fan(x,y,13.039,0.883);
  }
  for(const [x,y,u,v] of [[374.46,-97.94,375.744,-90.54],[374.812,-82.344,379.77,-80.359],
    [343.268,-76.791,350.331,-76.222],[350.155,-82.114,351.067,-76.222]]){
    B(x,y,13.039,u,v,13.964,ventilator);
    B(x,y,13.943,u,v,14.045,rim);
  }
}
