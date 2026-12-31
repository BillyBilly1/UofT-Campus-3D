import {
  M,v,B,quad,tri,span,group,rod,tube,pole,TAU,disk,plate,slab,strip,beam,
  led,warm,nickel,bronze,brass,white,concrete,emitter,type,
} from './construction.js';
import { ring } from './navigation.js';
import { level,podium,midway,openings,flights,railX,guards,plinth,cenotaph,gateLamps,stairLamps } from './old-plan.js';
import { ash,lead,pale,pink,slant,lip,end,front,bed,relief,boss,leaf,corbels,molded,tawny,ashlar,umber } from './old-stone.js';
const stair=new M(0x92857c,.0212),step=new M(0x9d877b,.0212),riser=new M(0x887066,.0216),
  rail=new M(0x353837,.421),stone=new M(0xada9a5,.0212),gray=new M(0x8a8581,.0216),
  plaque=new M(0x77736c,.47),halo=new M(0xf2ebd9,1.431),dark=new M(0x3d4140,.378),
  bright=new M(0xc7c2b3,.0212),gold=new M(0x917856,.48);
function climb([[x,b],[u,t],w,n,z,h],i){
  const pitch=(t-b)/n,rise=(h-z)/n,x0=x-w/2,x1=x+w/2;
  for(let j=0;j<n;j++){
    const y=b+j*pitch,q=y+pitch,H=z+(j+1)*rise;
    front(x0,x1,y,H-rise,H,riser);
    bed(x0,x1,y,q,H,j%3===0?step:stair);
    bed(x0,x1,y,y+.063,H+.003,stone);
    end(x0,q,y,level,H,stair);end(x1,y,q,level,H,stair);
    const columns=Math.ceil(w/2.106);
    for(let k=1;k<columns;k++){
      const l=x0+k*w/columns;
      bed(l-.006,l+.007,y+.031,q,H+.003,gray);
    }
  }
  for(const q of [x0-.214,x1+.218]){
    const a=v(q,b,z+.196),A=v(q,t,h+.241);
    B(q-.308,b,level-.066,q+.303,t,z+.126,gray);
    strip([[q,b],[q,t]],.225,-.226,z,[z+.219,h+.196],gray,stair,stone);
    strip([[q,b],[q,t]],.309,-.309,[z+.191,h+.153],[z+.261,h+.286],stone);
    B(q-.394,b-.077,level-.093,q+.366,b+.383,z+.413,gray);
    B(q-.41,b-.09,z+.401,q+.383,b+.395,z+.491,stone);
  }
  const handles=i===1?[x0+.243,x1-.246,...railX[i]]:railX[i];
  for(const q of handles) {
    const a=v(q,b-.044,z+.904),A=v(q,t+.087,h+.923);
    const count=i===1?3:2;
    for(let j=0;j<=count;j++){
      const y=b+(t-b)*j/count,Z=z+(h-z)*j/count;
      pole(q,y,Z-.065,Z+.939,.018,rail,7);
      pole(q,y,Z+.158,Z+.198,.056,dark,8);
    }
    tube(a,A,.029,rail,8);
    const k=v(q,t+.281,h+.918);
    tube(A,k,.028,rail,7);tube(k,k.sub(v(0,.012,.134)),.027,rail,7);
    const m=a.sub(v(0,i===1?.088:.193,.038));
    tube(a,m,.03,rail,7);tube(m,m.sub(v(0,.011,.141)),.026,rail,7);
  }
}
function globe(x,y,z,r){
  const curve=[[0,.363],[.257,.697],[.614,.942],[1,1],[1.437,.894],[1.787,.59],[1.971,.177]];
  for(let i=1;i<curve.length;i++){
    const [h,w]=curve[i-1],[u,t]=curve[i];
    rod(v(x,y,z+h*r),v(x,y,z+u*r),r*w,halo,11,r*t);
  }
}
function standard(x,y,z,index) {
  const top=z+4.052;
  pole(x,y,z,z+.087,.281,dark,10);
  pole(x,y,z+.088,z+.184,.225,rail,10);
  rod(v(x,y,z+.176),v(x,y,z+1.087),.211,dark,12,.127);
  pole(x,y,z+1.076,top,.083,rail,9);
  for(const t of [.247,.936,1.069,1.161,3.746,3.883,4.038])
    pole(x,y,z+t,z+t+.07,t<1.1?.168:.113,rail,12);
  for(let j=0;j<5;j++) {
    const a=(j+.046)*TAU/4,u=x+(j===4?0:.548*Math.cos(a)),t=y+(j===4?0:.548*Math.sin(a)),w=top+(j===4?.526:.118);
    const c=v(u,t,w);
    if(j<4) {
      const m=v(x+(u-x)*.717,y+(t-y)*.717,top-.105);
      tube(v(x,y,top-.093),m,.042,rail,7);
      tube(m,c,.038,rail,7);
      tube(v(x,y,top-.493),m,.026,rail,6);
    }
    pole(u,t,top-.017,w+.066,.047,dark,7);
    pole(u,t,w+.051,w+.149,.094,dark,9);
    globe(u,t,w+.131,j===4?.213:.186);
  }
  if(index%2===0)emitter(v(x,y,top+.577),7.87,2.866,0xffdfbb);
}
// Canadian Shield granite, tapered ashlar courses and four unequal faces.
// The Queen inscription and spray are opposite the cross and bronze
// dedication. The two side pairs of flag staffs can be bare, as in 184.
function monument(){
  const [u,t]=cenotaph,obelisk=new M(0x969395,.0216),sculpt=new M(0x86847e,.0212);
  span([u,t],[u+1,t+.014],()=>{
    const base=level+.148;
    for(const [i,[w,d,z,h]]of [
      [2.141,3.093,level-.067,base],[2.097,3.062,base,.551],[1.931,2.938,.549,.638],
      [1.553,2.734,.627,1.437],[1.487,2.696,1.431,1.565],[1.156,2.591,1.563,1.769],
      [1.443,2.153,1.751,2.196],[1.513,2.186,2.191,2.319],[1.469,2.157,2.309,2.407],
      [1.364,2.056,2.396,3.153],[1.407,2.104,3.147,3.231],[1.305,1.983,3.217,3.601],
      [1.31,2.009,3.596,3.696],[1.039,1.641,8.638,8.747],[1.087,1.687,8.729,9.293],
      [.954,1.557,9.291,9.478],
    ].entries())B(-w,-d,z,w,d,h,i%5===0?gray:i%3?obelisk:stone);
    for(const s of [-1,1]){
      const x=s*2.803;
      B(x-1.467,-1.216,level-.077,x+1.467,1.897,.391,gray);
      B(x-1.394,-1.127,.387,x+1.394,1.804,1.223,stone);
      B(x-1.441,-1.171,1.21,x+1.441,1.834,1.351,bright);
      B(x-1.116,-.946,1.346,x+1.117,1.682,1.942,obelisk);
      B(x-1.148,-1.018,1.937,x+1.156,1.729,2.017,stone);
      B(x-1.187,-1.066,2.006,x+1.195,1.785,2.149,gray);
      for(const h of [.413,1.182,1.467])front(x-1.395,x+1.399,h<1.4?-1.131:-.952,h,h+.011,gray);
      type('PEACEKEEPING',x,-1.137,.826,1.556,.132,rail,1,.009,gray);
      type(s===1?'1950 - 1953':'1939 - 1945',x,-.957,1.683,1.323,.143,rail,1,.009,gray);
      if(s>0)span([x,1.815],[x-1,1.815],()=>{
        type('AFGHANISTAN',0,-.018,1.751,1.669,.147,rail,1,0);
        type('2001 - 2014',0,-.018,1.542,1.328,.134,rail,1,0);
      });
    }
    B(-1.676,-1.032,.385,1.679,1.67,2.103,obelisk);
    B(-1.741,-1.079,1.981,1.743,1.759,2.158,stone);
    type('1914  -  1918',0,-2.163,1.932,1.413,.161,rail,1,.012,gray);
    for(let k=0;k<4;k++){
      B(-1.189+k*.596,-2.753,1.19,-.611+k*.596,-2.701,1.457,stone);
      boss(-.921+k*.605,-2.758,1.349,.128,sculpt,7);
    }
    for(let j=0;j<4;j++){
      const A=j*TAU/4;
      span([0,0],[Math.cos(A),Math.sin(A)],()=>{
        const side=j%2===1,right=j===1,north=j===2;
        const d=side?1.379:2.064,W=side?2.069:1.364,n=side?4:3;
        const dep=z=>(side?1.293:1.981)-(z-3.671)*(side?.237:.321)/4.983;
        const w=z=>(side?1.981:1.293)-(z-3.671)*(side?.321:.237)/4.983;
        const point=(z,s=1)=>v(s*w(z),-dep(z),z);
        for(let i=0;i<12;i++){
          const z=3.674+i*.414,t=z+.419;
          quad(point(z,-1),point(z),point(t),point(t,-1),i%4?stone:obelisk);
          const p=point(t,-1).add(v(0,-.006,0)),q=point(t).add(v(0,-.006,0));
          quad(p,q,q.add(v(0,0,.011)),p.add(v(0,0,.011)),sculpt);
          for(const s of [-1,1]){
            const a=w(z)-.389+(i%3===0?.111:0),x=s*a;
            tube(v(x,-dep(z)-.006,z),v(x,-dep(t)-.006,t),.008,sculpt,4);
          }
        }
        lip(-W*.761,W*.761,3.536,3.635,.124,stone,-d+.087);
        for(let k=0;k<=n;k++){
          const x=(k/n-.5)*(2*W-.151);
          rod(v(x,-d,3.024),v(x,-d-.171,3.024),.115,stone,11,.082);
          rod(v(x,-d-.166,3.024),v(x,-d-.222,3.024),.068,sculpt,12,.04);
          for(const s of [-1,1])tube(v(x+s*.034,-d-.13,2.99),v(x+s*.065,-d-.166,2.452),.036,sculpt,7);
        }
        for(let k=0;k<n;k++){
          const x=(k/n-.5)*(2*W-.151),pitch=(2*W-.151)/n;
          const curve=(j,b,h)=>v(x+pitch*j/14,-d-b,3.063-h*Math.sin(Math.PI*j/14));
          for(let i=0;i<14;i++){
            const a=curve(i,.089,.469),b=curve(i+1,.089,.469),
              c=curve(i+1,.084,.174),q=curve(i,.084,.174);
            quad(a,b,c,q,sculpt);
            tube(a,b,.024,stone,5);
            for(let l=0;l<3;l++){
              const j=i+.277+l%2*.288;
              const p=curve(j,.135,.22+l*.089);
              leaf(p.x,p.y,p.z,.082,.123,(i+l)%3?stone:bright,(j/14-.5)*2.672);
            }
          }
        }
        if(side){
          const names=right?['PASSCHENDAELE','AMIENS','ARRAS','CAMBRAI']:['YPRES','SOMME','MOUNT SORREL','VIMY'];
          for(let i=0;i<4;i++){
            const h=7.862-i*1.082;
            type(names[i],0,-dep(h)-.027,h,names[i].length*.171,.146,sculpt,1,0);
          }
          for(const s of [-1,1]){
            const P=v(s*.073,-1.613,1.958),Q=v(s*.449,-1.701,7.013);
            tube(P,Q,.031,rail,7);
            rod(Q,Q.add(v(0,0,.141)),.069,bronze,9,.006);
            for(const h of [2.222,3.014])tube(v(s*.088,-1.362,h),v(s*.119,-1.676,h),.046,rail,7);
            boss(s*.861,-1.096,8.987,.179,rail,9);
          }
        }else if(north){
          const pos=(x,h,d=.097)=>v(x,-dep(h)-d,h);
          const blade=pos(0,5.888),A=pos(-.062,8.258),Q=pos(.062,8.258),C=pos(0,8.286,.145);
          tri(blade,Q,C,rail);tri(blade,C,A,plaque);
          tube(A,Q,.043,bronze,8);
          tube(pos(-.291,8.288),pos(.292,8.288),.037,rail,8);
          for(const sign of [-1,1]){
            rod(pos(sign*.225,8.288),pos(sign*.302,8.288),.038,bronze,9,.06);
            tube(pos(sign*.113,8.288),pos(sign*.047,8.443),.027,rail,6);
          }
          tube(pos(0,8.337),pos(0,8.68),.031,plaque,8);
          for(let k=0;k<6;k++)tube(pos(0,8.346+k*.051),pos(0,8.369+k*.051),.036,rail,7);
          rod(pos(0,8.641),pos(0,8.741),.083,bronze,12,.033);
          type('ZEEBRUGGE',0,-dep(4.571)-.035,4.571,1.416,.152,rail,1,0);
          B(-.394,-2.247,2.147,.395,-2.032,3.571,gray);
          B(-.316,-2.304,2.263,.316,-2.236,3.411,plaque);
          boss(0,-2.315,3.101,.152,bronze,9);
          for(let k=0;k<10;k++)front(-.248,.248,-2.313,2.364+k*.052,2.376+k*.052,bronze);
        }else{
          // An upright palm spray passes through a suspended ring.
          const P=(x,h,b=.092)=>v(x,-dep(h)-b,h);
          for(let k=0;k<38;k++){
            const p=k=>P(.374*Math.cos(k*TAU/38),7.988+.404*Math.sin(k*TAU/38),.144);
            tube(p(k),p(k+1),.051,plaque,6);
            tube(p(k).add(v(0,-.043,.013)),p(k+1).add(v(0,-.043,.013)),.019,bronze,5);
          }
          tube(P(0,6.019),P(0,8.642),.029,bronze,7);
          for(const s of [-1,1])for(let j=0;j<8;j++){
            const a=6.277+j*.221,w=j>=6?.194:.249;
            const p=P(0,a),q=P(s*w*.627,a+.251,.159),r=P(s*w,a+.574,.129);
            tube(p,q,.027,plaque,6);tube(q,r,.019,bronze,6);
            leaf(q.x,q.y,q.z,.073,.242,plaque,-s*.467);
          }
          boss(0,-dep(4.309)-.043,4.309,.161,rail,9);
          for(const [s,h,w]of [['TO',5.732,.27],['OUR',5.418,.414],['GLORIOUS',5.114,1.087],['DEAD',4.82,.597]])
            type(s,0,-dep(h)-.027,h,w,.136,rail,1,.017,plaque);
        }
      });
    }
  });
}
function memorialBed(){
  const earth=new M(0x5d4a35,.0214),lawn=new M(0x657443,.023),
    sprout=new M(0x66733b,.023),poppy=new M(0x963a28,.236);
  const x=1401.107,y=-1428.617;
  B(x-1.565,y-2.958,.152,x+1.571,y+2.961,level+.114,gray);
  B(x-1.484,y-2.864,level+.105,x+1.486,y+2.87,level+.136,earth);
  B(x-1.311,y-2.573,level+.128,x+1.326,y+2.593,level+.148,lawn);
  for(const s of [-1,1]){
    const a=x+s*1.472;
    B(a-.099,y-2.956,level+.105,a+.091,y+2.956,level+.203,stone);
    const q=y+s*2.84;
    B(x-1.374,q-.116,level+.109,x+1.384,q+.116,level+.203,stone);
    const u=x+s*1.117;
    pole(u,-1425.619,level-.028,level+.611,.029,plaque,7);
  }
  tube(v(x-1.118,-1425.616,level+.603),v(x+1.127,-1425.616,level+.603),.034,plaque,8);
  for(let j=0;j<43;j++){
    const a=TAU*j/43,u=x+Math.sin(1.631*j)*.237+Math.cos(a)*1.098,t=y+Math.sin(a)*2.36;
    const h=level+.236+.081*Math.sin(a*21);
    tube(v(u,t,level+.139),v(u+.019,t+.013,h),.007,sprout,5);
    for(let i=0;i<3;i++)leaf(u,t,level+.149,.043,.08,sprout,a+i*1.181);
    if(j%5===3)pole(u+.02,t+.019,h-.018,h+.017,.039,poppy,6);
  }
}
export function oldSteps(){
  group('Old City Hall • double stair, bronze rails and clustered lamps');
  flights.forEach(climb);
  B(1387.316,-1415.144,level-.069,1414.606,-1413.492,midway,stair);
  B(1392.159,-1409.588,level-.071,1409.829,-1408.487,podium,step);
  for(const s of [-1,1]){
    const x=1400.975+s*12.442;
    B(x-1.231,-1417.333,level-.067,x+1.213,-1413.482,midway,gray);
    B(x-1.284,-1417.409,midway-.125,x+1.265,-1413.413,midway+.049,stone);
    const u=1400.972+s*8.484;
    B(u-.916,-1413.487,level-.074,u+.864,-1408.487,midway+.387,riser);
    strip([[u,-1413.485],[u,-1409.548]],.919,-.859,midway+.236,[midway+.416,podium+.317],step,stair);
    strip([[u,-1413.485],[u,-1409.548]],.931,-.873,[midway+.401,podium+.279],[midway+.526,podium+.413],stone);
    B(u-.919,-1409.564,midway+.186,u+.871,-1408.441,podium+.428,gray);
  }
  gateLamps.forEach(([x,y],i)=>standard(x,y,midway+.049,i));
  stairLamps.forEach(([x,y],i)=>standard(x,y,podium+.347,2+i));
  for(const [l,b,r,t] of guards){
    B(l,b,level-.067,r,t,level+.483,gray);
    B(l-.021,b-.039,level+.478,r+.033,t+.027,level+.546,stone);
    for(let i=0;i<9;i++){
      const x=l+i*(r-l)/9;
      front(x-.013,x+.011,b-.002,level+.021,level+.482,dark);
    }
  }
  group('Old City Hall • Queen Street cenotaph and garlands');
  monument();
  memorialBed();
}
