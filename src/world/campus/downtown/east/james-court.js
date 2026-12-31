// Public court, 184 at 23m41s–24m06s, City orthophoto 2025. Keep the
// two bow-shaped beds distinct. The blue picnic units are movable.
import {
  v,B,M,group,quad,plate,slab,tube,ring,bay,steel,gasket,strip,near,
  between,pole,led,white,span,type,nickel,aluminium,TAU,tri,disk,emitter,
} from './construction.js';
import {courtSteps} from './patio-stone.js';
import {lowCourt,highCourt,rampLevel,patioSurface} from './patio-grade.js';
import {cross,westDoor,westApron,pavement} from './south-plan.js';
import {petals,seats,patioLights,pots,postBox,channel} from './james-plan.js';
const score=new M(0x6f6661,.354),pebble=new M(0x9c9793,.0214),
  chips=new M(0xadaba4,.0217),cream=new M(0xc7bdb1,.0214),granite=new M(0xb1a99e,.0214),
  rubber=new M(0x212429,.344),tile=new M(0x9e9b97,.0214),edge=new M(0x8a8177,.0214),
  zinc=new M(0x5e6060,.481),dirt=new M(0x3b322b,.292),mast=new M(0xf1eee5,.428),
  rust=new M(0x815848,.432),poBlue=new M(0x0b649f,.399),poTrim=new M(0x10518c,.471),
  mail=new M(0x9f2225,.409),band=new M(0x292c44,.393),
  bark=new M(0x74593d,.318),sprig=new M(0x496038,.343),pale=new M(0x6c8547,.334),
  deep=new M(0x304826,.316),pine=new M(0x3d572c,.349);
const z=pavement;
const segmented=(x,y,a,b,r,n)=>Array.from({length:n+1},(_,i)=>{
  const t=(a+(b-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+r*Math.sin(t)];
});
// Shaped evergreen topiary with an irregular contour and a clipped base.
function orb(x,y,c,r,k){
  const stop=21,at=(i,j)=>{
    const a=(i+k*.817)*TAU/stop,t=(j-3.38)*.349;
    const p=r*(1+.039*Math.sin(i*7.39+j*3.751+k*2.129));
    return v(x+Math.cos(a)*p*Math.cos(t),y+Math.sin(a)*p*Math.cos(t),c+p*Math.sin(t));
  };
  for(let j=0;j<146;j++){
    const u=2.399942*j+k*.517,t=Math.acos((j+.5)*1.843/146-.862);
    const R=r*(1.006+.024*Math.sin(u*3.298));
    const p=(a,h,b)=>v(x+Math.cos(u)*Math.sin(t+h)*(R+b)-Math.sin(u)*a,
      y+Math.sin(u)*Math.sin(t+h)*(R+b)+Math.cos(u)*a,c+Math.cos(t+h)*(R+b));
    const A=p(-.017,.058,0),C=p(.018,.048,.001),U=p(.006,-.079,.019);
    tri(A,C,U,j%11===1?pale:j%3?sprig:pine);
    tri(C,A,U,j%4?pine:deep);
  }
  for(let i=0;i<stop;i++)for(let j=0;j<8;j++){
    const m=(i*3+j*7+k)%8;
    const tint=(m===0&&j>=5)?pale:m<3&&j>=2?sprig:j<3?deep:pine;
    if(j===7)tri(at(i,j),at(i+1,j),v(x,y,c+r),tint);
    else quad(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),tint);
  }
}
function bed(line,i){
  const z=lowCourt;
  const sign=i===0?1:-1;
  strip(line,.399,-.399,z-.388,z+.837,granite,pebble,pebble);
  strip(line,.421,-.421,z+.824,z+.948,cream,granite,pebble);
  strip(line,.31,-.316,z+.948,z+.973,dirt,edge,null);
  const lo=sign===1?.369:-.772;
  strip(line,lo+.403,lo,z+.019,z+.361,edge,granite,pebble);
  strip(line,lo+.434,lo-.031,z+.345,z+.451,pebble,cream,edge);
  const n=i===0?18:10;
  for(let k=1;k<n;k++){
    const q=(line.length-1)*k/n,j=Math.floor(q);
    const [x,y]=between(line[j],line[j+1],q-j);
    const r=.317+.036*Math.sin(k*7.428+i*.43),h=z+1.337+.024*Math.sin(k*.621);
    pole(x,y,z+.959,h,.046,bark,7);
    orb(x,y,h,r,k);
    if(k%3===0){
      const a=line[j],b=line[j+1],f=bay(a,b);
      f.box(.041,lo-.061,z+.398,.116,lo+.281,z+.494,nickel);
    }
  }
}
function mastLight([x,y]){
  const z=x<1476?lowCourt+.337:lowCourt;
  pole(x,y,lowCourt-.167,z+.392,.734,granite,20);
  pole(x,y,z+.387,z+.46,.779,cream,20);
  B(x-.229,y-.234,z+.456,x+.233,y+.231,z+.582,mast);
  pole(x,y,z+.581,z+.81,.193,mast,12);
  pole(x,y,z+.808,z+3.357,.093,mast,10);
  for(const h of [.829,3.267,3.319])pole(x,y,z+h,z+h+.038,.125,mast,12);
  for(let i=0;i<5;i++){
    const a=i*TAU/5;
    const p=(r,h)=>v(x+Math.cos(a)*r,y+Math.sin(a)*r,z+h);
    tube(p(.074,3.312),p(.217,3.503),.015,mast,5);
    tube(p(.217,3.503),p(.216,3.641),.015,mast,5);
    tube(p(.216,3.641),p(.093,3.792),.016,mast,5);
  }
  pole(x,y,z+3.462,z+3.713,.143,led,12);
  pole(x,y,z+3.741,z+3.811,.177,mast,14);
  pole(x,y,z+3.811,z+3.889,.041,mast,10);
  emitter(v(x,y,z+3.602),5.317,4.727,0xffebd4,3);
}
function picnic([x,y],k){
  const z=lowCourt;
  pole(x,y,z+.716,z+.781,.591,poBlue,28);
  pole(x,y,z+.691,z+.721,.587,poTrim,28);
  pole(x,y,z+.773,z+.788,.049,poTrim,12);
  for(let j=0;j<4;j++){
    const a=j*Math.PI*.5+k*.417+.067;
    const line=segmented(x,y,(a-.401)*180/Math.PI,(a+.401)*180/Math.PI,.878,11);
    strip(line,.171,-.157,z+.421,z+.473,poBlue,poTrim,poTrim);
    for(let m=1;m<10;m++){
      const u=between(line[m],line[m+1],.45);
      pole(...u,z+.473,z+.476,.013,poTrim,5);
    }
    for(const s of [-1,1]){
      const d=a+s*.227,pt=(r,h)=>v(x+Math.cos(d)*r,y+Math.sin(d)*r,z+h);
      const bends=[[.394,.705],[.394,.151],[.448,.046],[.521,.034],[.791,.034],[.878,.076],[.91,.138],[.91,.438]];
      for(let t=1;t<bends.length;t++)tube(pt(...bends[t-1]),pt(...bends[t]),.028,rubber,6);
      tube(pt(.351,.677),pt(.886,.403),.022,rubber,6);
    }
  }
}
function planter(x,y){
  const z=lowCourt;
  for(let i=0;i<4;i++){
    const p=(j,h,r)=>v(x+r*Math.cos((j+.5)*Math.PI*.5),y+r*Math.sin((j+.5)*Math.PI*.5),z+h);
    quad(p(i,0,.311),p(i+1,0,.311),p(i+1,.866,.413),p(i,.866,.413),rubber);
  }
  B(x-.293,y-.293,z+.812,x+.293,y+.293,z+.887,gasket);
  B(x-.261,y-.261,z+.881,x+.261,y+.261,z+.891,dirt);
  for(let j=0;j<25;j++){
    const a=j*2.399,r=.103+j*.013;
    const h=z+1.299+.662*(1-j/26);
    const p=(u,d,t)=>v(x+u*Math.cos(a)-d*Math.sin(a),y+u*Math.sin(a)+d*Math.cos(a),t);
    const l=p(r*.22,-.027,z+.89),b=p(r*.22,.027,z+.89);
    const q=p(r*.54,-.046,h-.182),t=p(r*.54,.046,h-.182);
    quad(l,b,t,q,j%3?pine:deep);quad(q,t,b,l,sprig);
    tri(q,t,p(r,0,h),sprig);tri(t,q,p(r,0,h),j%2?pine:pale);
  }
}
function mailDrop(){
  const [x,y]=postBox;
  span([x-.391,y-.389],[x+.391,y-.389],w=>{
    B(0,0,z,w,.704,z+.57,zinc);
    for(let i=1;i<8;i++)B(.015,-.012,z+i*.066,w-.015,.015,z+i*.066+.008,steel);
    B(.014,.008,z+.543,w-.014,.69,z+1.29,mail);
    B(0,.011,z+1.285,w,.691,z+1.348,mail);
    B(.061,-.037,z+1.051,w-.061,.017,z+1.15,gasket);
    B(.057,-.067,z+1.132,w-.057,.022,z+1.189,band);
    B(.104,-.009,z+.799,w-.104,.017,z+.958,white);
    B(.137,-.023,z+.664,w-.137,.016,z+.748,band);
    for(const s of [.093,w-.093]) B(s-.018,-.017,z+.582,s+.018,.019,z+.704,zinc);
  });
}
export function jamesCourt(){
  group('James Street • CF patio and two bowed stone beds');
  courtSteps();petals.forEach(bed);patioLights.forEach(mastLight);
  seats.forEach(picnic);for(const p of pots)planter(...p);mailDrop();
}

