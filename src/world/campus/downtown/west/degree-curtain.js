// 12 Degrees. Individual frame schedules counted on the straight west
// elevation and the two high obliques. South corner pocket dimensions
// and deck extents come from municipal faces 3039–57, 3571/79, 3952/62.
// Layouts on the return to Cayley are a reconstruction awaiting street views.
import {M,B,v,X,Y,Z,span,panel,quad,div,beam,rodZ,plate,slab,rect,rim,alloy,pi} from './craft.js';
import {pivotPlate,rotatedPlate,ninthPlate,tenthPlate,skyPlate} from './degree-plan.js';
import * as c from './degree-kit.js';
const cobalt=new M(0x566574,.38),gasket=new M(0x29262a,.52),cobaltGlass=new M(0x617075,-7.374),
 vent=new M(0x797374,.39),balconyStone=new M(0xb3afa9,.0213),fascia=new M(0x574e51,.45);
// g clear, h operable hopper, v half vent, x spandrel, l louvre, d door.
// Interior shade heights are visual fits; a panel division stays the same
// where the fabric is drawn across adjacent bays in the reference.
const west=[
  'ggdghxggvhhgggggxggdghggvg',
  'gglggggghgggghgxggghggvgghggg',
  'gghggggghgggghgxggghggvgghggg',
  'gghggggghgggghgxggghggvgghggg',
  'ggdgggxggggghghggghhgxgggggg',
  'ggghxgggghhggggghhggxgggg',
  'gggghgxghggghhvxggggg',
];
const south=[
  'ggdggxgghgggghggxghdgg',
  'ggggghgxggdghggxggghgg',
  'ggggghgxggghhggxggghgg',
  'ggggghgxggghhggxggghgg',
  'ggdggggghggxhgggvggdgh',
  'ggdggggghggxhgggvggdgh',
  'gggggxgghgghggggdhggxggggghhggg',
];
const east=[
  'gghggdghggxgggggghggxgghg',
  'gggghhggxggghghggggxgghggggg',
  'gggghhggxggghghggggxgghggggg',
  'gggghhggxggghghggggxgghggggg',
  'ggggghghxgggdhgggghgxggghgg',
  'ggghghxgggghghgghgxggghgg',
  'gggdgggghxggggghggggg',
];
const north=[
  'ggghggdggxgggghgvgghggg',
  'ggghhhggggxggdgvgghggg',
  'ggghhhggggxggggvgghggg',
  'ggghhhggggxggggvgghggg',
  'ggddggghghgxghgghggggg',
  'gghdggghghgxghgghggggg',
  'gggggdhggghggggxhgggghghghggggg',
];
const drapes=[
  '.---s....b....cs..bbb..s.-',
  'd...c--.bb.b...sd-.x..---bb..',
  '...b--bbcs..ss...--b..scd....',
  '.c.bbb.bcb....s....b.b.....bc',
  '..bss...d...-.bbbb....sb..b.',
  '..bc...bb....bbbb...b.--c',
  '.......--...bb.....bb',
];
const glazed=[pivotPlate,rotatedPlate,rotatedPlate,rotatedPlate,ninthPlate,tenthPlate,skyPlate];
const topOf=[12.15,15.30,18.30,21.30,24.45,27.45,30.60,34.15];
const outer=[
  pivotPlate,
  [[6.518,0],[11.102,0],[36.537,4.946],[31.705,29.819],[1.839,24.001]],
];
const island=(points,start,end,z1,z2)=>{
  for(let i=start;i<end;i++){
    const p=points[i],q=points[(i+1)%points.length];
    c.rail(p,q,z1,z2);
  }
};
function drape(a,b,y,z,h,kind){
  if(!kind||kind==='.')return;
  const amt={b:.92,s:.381,d:.627,'-':.107,c:.778}[kind];
  if(amt)c.blind(a,b,y,h,(h-z-.115)*amt,kind==='s'?c.tint:c.white);
  if(kind==='c')for(let i=1;i<7;i++){
    const x=div(i,7,a,b);
    panel(x-.011,x+.011,y+.171,h-(h-z-.117)*.778,h,c.tint);
  }
}
function operable(a,b,z,h,y,opened){
  const low=z+.046,high=low+Math.min((h-z)*.45,.899);
  c.crossBar(a,b,y,high,c.jamb);
  const x=a+.031,r=b-.031;
  frameSet(x,r,low,high,y);
  if(!opened)return;
  // Top-hung vent projected into the reveal, including the two short stays.
  const left=v(x,y+.031,high),right=v(r,y+.031,high);
  const b0=v(x,y-.128,low),b1=v(r,y-.128,low);
  quad(b0,b1,right,left,cobaltGlass);
  beam(left,b0,.027,.044,c.graphite,X);beam(right,b1,.027,.044,c.graphite,X);
  beam(b0,b1,.046,.031,c.jamb,Z);
  for(const u of [x+.013,r-.013]){
    beam(v(u,y+.041,low+.123),v(u,y-.071,low+.316),.012,.014,alloy,X);
  }
}
function frameSet(x,r,z,h,y){
  B(x,y-.014,z,x+.028,y+.039,h,gasket);
  B(r-.028,y-.014,z,r,y+.039,h,gasket);
  B(x+.025,y-.008,z,r-.025,y+.032,z+.044,c.oxide);
}
function slider(a,b,y,z,h){
  frameSet(a+.057,b-.061,z+.052,h-.196,y+.01);
  const x=b-.112;
  B(x-.013,y-.043,z+.817,x+.016,y+.029,z+1.198,alloy);
  const g=z+.058;
  B(a,y-.016,g,b,y+.219,g+.027,alloy);
}
function inside(w,n,k,z,h,side,index){
  // Narrow backing ends keep the visible glass-to-glass corner open.
  const start=1.714,stop=w-1.714;
  if(stop-start<1.103)return;
  const width=w/n,scale=side*31+index*7;
  let a=start,j=0;
  while(a<stop-.08){
    const b=Math.min(stop,a+width*[2.2,3.6,3.6,3.03,4.2,2.98][(j+scale)%6]);
    const warm=k!==0&&((j*11+scale+k*13)%9<4);
    const t=1.604-.097*((j+scale+k)%4);
    panel(a,b,t,z+.057,h-.101,warm?c.roomLit:c.room);
    for(const x of [a,b]){
      const corner=x===start||x===stop;
      if(x===a&&!corner)continue;
      B(x-.02,corner?1.171:.115,z-.004,x+.021,1.809,h-.093,c.room);
    }
    if(b-a>1.383){
      if(warm){
        const x=(a+b)*.5;
        B(x-.354,.77,h-.214,x+.354,.892,h-.161,c.bevel);
        B(x-.335,.794,h-.221,x+.337,.875,h-.209,c.point);
      }
      const t0=1.039,k0=(j*5+k*3+index)%5;
      if(k0===0||k0===2){
        const e=Math.min(a+1.711,b-.113);
        B(a+.092,t0-.263,z+.048,e,t0+.071,z+.522,c.oxide);
        B(a+.072,t0-.293,z+.512,e+.027,t0+.093,z+.581,k0===0?c.white:c.tint);
      }else if(k0===3){
        for(let i=0;i<3;i++){
          const u=a+.325+.361*i;
          B(u-.061,.962,z+.084,u+.051,1.173,z+1.571+.183*i,i===1?c.tint:c.doorSkin);
        }
      }
    }
    a=b;j++;
  }
}
export function ribbon(w,z,h,sequence,layer,side,index=0,curtains='',edge=true){
  const n=sequence.length,pitch=w/n,foot=z+.104,head=h-.175,transom=head-.219;
  const high=head-.032;
  inside(w,n,layer,z,h,side,index);
  B(.009,.002,foot-.106,w-.008,.124,foot+.003,fascia);
  B(.013,.007,head-.002,w-.012,.118,h-.007,c.oxide);
  c.crossBar(.008,w-.009,-.001,foot);
  c.crossBar(.006,w-.006,-.001,high);
  c.crossBar(.006,w-.008,-.003,transom);
  for(let i=0;i<n;i++){
    const a=i*pitch,b=(i+1)*pitch;
    const mode=sequence[i],code=i*37+layer*23+side*11+index;
    const deep=mode==='x'||mode==='l';
    if(i||edge)c.mullion(a,.008,z-.01,h-.009,i?.025:.036);
    if(deep){
      B(a+.019,.021,foot,b-.018,.101,high,mode==='l'?gasket:code%2?c.jamb:cobalt);
      if(mode==='l')for(let j=0;j<19;j++){
        const v=div(j,19,foot+.092,high-.243);
        B(a+.032,-.016,v,b-.032,.047,v+.054,vent);
      }
    }else {
      const vented=mode==='h'||mode==='v';
      const open=vented&&(i+layer*3+index+side)%7===1;
      const rise=open?Math.min((high-foot)*.45,.899)+.046:0;
      panel(a,b,.067,foot+rise,transom,c.glass[(code%11+3*index)%7]);
      panel(a,b,.071,transom,high,code%7===0?c.oxide:c.transom);
      if(vented)operable(a,b,foot,high,.017,open);
      if(mode==='d')slider(a,b,0,z,h);
      if(mode==='v')c.crossBar(a,b,.003,foot+1.49);
      const pattern=curtains||'.b--ds...s.b.b...c...--.b';
      const char=curtains?curtains[i]:pattern[(code+Math.floor(i/2))%pattern.length];
      if(mode!=='d')drape(a,b,.053,foot,high,char);
    }
  }
  if(edge)c.mullion(w,.007,z-.009,h-.008,.034);
}
function screen(p,k,z,h){
  const schedules=[west,south,east,north];
  for(let j=0;j<p.length;j++){
    const a=p[j],b=p[(j+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],w=Math.hypot(dx,dy);
    if(w<.065)continue;
    const s=Math.abs(dx)>Math.abs(dy)?dx>0?0:2:dy>0?1:3;
    const schedule=w>13.7?schedules[s][k]:w>1.978?(j%3?'gd':'gg'):'g';
    span(a,b,w=>ribbon(w,z,h,schedule,k+3,s,j,s===0&&w>13.7?drapes[k]:'',false));
    B(a[0]-.039,a[1]-.039,z-.017,a[0]+.039,a[1]+.039,h+.002,c.graphite);
  }
  // Opaque interior volume, deliberately kept clear of the corner glass.
  // The three rotated floor plans have a different shaft alignment.
  if(k<4)span([8,4.76],[27.21,8.492],()=>B(.075,.01,z-.01,21.014,16.133,h-.168,c.room));
  else if(k<6)B(k===4?7.09:9.57,4.81,z-.01,32.137,24.58,h-.167,c.room);
  else B(13.954,2.039,z-.017,30.201,27.923,h-.179,c.room);
}
function setback(wall,p,a,b,z){
  for(let j=a;j<b;j++){
    const l=p[j],r=p[(j+1)%p.length];
    span(l,r,w=>{
      for(let i=0;i<w-.014;i+=1.32){
        const end=Math.min(w,i+1.32);
        panel(i+.003,end-.003,-.004,z-.179,z-.021,(i*.38)%2>1?c.oxide:fascia);
        panel(end-.008,end,-.009,z-.182,z-.008,c.shadow);
      }
    });
  }
}
function pocket(k,z){
  const ab=outer[1],p=rotatedPlate;
  const rails=[[p[0],ab[0],p[2]],[p[4],ab[2],p[6]],[p[7],ab[3],p[9]],[p[10],ab[4],p[12]]];
  for(const [j,r]of rails.entries()){
    island(r,0,2,z,1.082);
    if(k===2&&j===3)c.chair(3.152,23.267,z,-1.38);
    if(k===3&&j===1)c.gardenBox(34.722,5.833,z,35.64,6.121,6);
  }
}
// In the City's F735 the four cut-outs appear empty. They are separate
// little loggias: F3489,3495,3501,3530 for floors, F3268–90 for their
// tall enclosing glass screens and F3541,3547,3553,3585 for the returns.
function loggias(k,z){
  const high=topOf[k+1]-.189;
  for(const [x,l,r] of (k===4?[[5.486,5.389,7.531],[33.826,31.781,33.924]]:[[33.826,31.781,33.924]])){
    for(const [t,step,end] of [[2.171,1,4.166],[27.225,-1,25.232]]){
      const m=l+(r-l)*(step>0?.501:.49);
      for(const a of [l,m,r])B(a-.045,t-.072,z,a+.047,t+.071,high,c.graphite);
      for(const [a,b]of [[l,m],[m,r]]){
        panel(a+.016,b-.015,t,z+.024,high-.046,c.glass[step>0?5:1]);
        B(a,t-.057,z,b,t+.059,z+.092,c.oxide);
        B(a,t-.064,high-.085,b,t+.061,high,c.jamb);
      }
      c.rail([x,t+step*.04],[x,end],z,1.01,2);
    }
  }
}
function apron(k,z){
  if(k===0)return;
  if(k<4){pocket(k,z);return;}
  if(k===4){
    const p=[[6.112,2.098],[6.517,.015],[11.102,.015],[21.9,2.099]];
    const q=[[34.003,4.449],[36.536,4.948],[34.006,18.009]];
    island(p,0,3,z,1.06);island(q,0,2,z,1.06);
    const r=[[5.311,24.675],[1.841,23.993],[5.311,6.18]];
    island(r,0,2,z,1.06);
    loggias(k,z);
    const e=[[31.78,27.298],[31.289,29.688],[18.838,27.298]];
    island(e,0,2,z,1.05);
    c.chair(35.216,6.518,z,.921);c.chair(34.85,8.113,z,1.38);
    c.gardenBox(6.955,1.29,z,8.016,1.811,7);
    c.table(4.22,19.03,z,.34);
    return;
  }
  if(k===5){
    island([[10.031,2.116],[5.334,2.116],[5.334,27.267],[10.031,27.267]],0,3,z,1.061);
    loggias(k,z);
    c.chair(6.649,4.142,z,.667);c.chair(6.542,5.947,z,1.937);
    c.gardenBox(5.631,13.315,z,6.131,16.728,10);
  }else{
    island([[12,2.111],[7.879,2.111],[7.879,27.292],[12,27.292]],0,3,z,1.104);
    island([[32,2.133],[33.976,2.133],[33.976,27.268],[32,27.268]],0,3,z,1.104);
    c.chair(10.631,6.193,z,-2.95);c.table(10.255,5.38,z);c.chair(9.685,4.747,z,.59);
    c.gardenBox(8.277,15.12,z,9.033,17.02,8);
    for(let j=0;j<3;j++)c.chair(32.845,3.69+j*.824,z,pi*.5);
    c.table(32.835,7.148,z,.347);
    // Furled light fabric umbrella beside the projecting top deck.
    rodZ(32.943,8.612,z,z+.066,.243,c.oxide,12);
    rodZ(32.943,8.612,z+.054,z+2.245,.019,alloy);
    rodZ(32.943,8.612,z+.983,z+2.216,.164,c.white,14,.047);
  }
}
function degreeLevel(k){
  const z=topOf[k],h=topOf[k+1];
  let deck=k===0?outer[0]:k<4?outer[1]:
    k===4?[[6.518,0],[11.102,0],[21.902,2.098],[34.003,2.098],[34.003,4.449],
       [36.537,4.946],[34.003,18.009],[34.003,27.298],[31.781,27.298],[31.289,29.688],
       [18.838,27.298],[5.311,27.298],[5.311,24.675],[1.839,24.001],[5.311,6.18],[5.311,2.098],[6.114,2.098]]:
    k===5?rect(5.311,2.098,34.003,27.298):
      [[7.811,2.098],[12,2.098],[12,.098],[31.999,.098],[31.999,2.098],[34.003,2.098],
        [34.003,27.298],[31.999,27.298],[31.999,29.759],[12,29.759],[12,27.298],[7.811,27.298]];
  if(k)slab(deck,z-.192,z,fascia,balconyStone,c.graphite);
  if(k)setback(glazed[k],deck,0,deck.length,z);
  screen(glazed[k],k,z,h);
  apron(k,z);
  // Each overhang has an independent soffit and sheet-metal reveals.
  if(k===1||k===6){
    const u=k===6?12.067:8.737,r=k===6?31.913:34.25;
    const t=x=>k===6?.121:Math.max(.067,(x-11.102)*.194+.039);
    const depth=k===6?1.88:.843;
    for(let i=0;i<=17;i++){
      const x=div(i,17,u,r);
      B(x-.006,t(x),z-.198,x+.006,t(x)+depth,z-.187,gasket);
    }
  }
}
export function towerSkin(){
  c.degreeGroup('pivot and north projection',()=>{degreeLevel(0);degreeLevel(1);});
  c.degreeGroup('three offset floors, projecting vents and balconies',()=>{degreeLevel(2);degreeLevel(3);});
  c.degreeGroup('two returning floors and cantilevered crown',()=>{degreeLevel(4);degreeLevel(5);degreeLevel(6);});
}
