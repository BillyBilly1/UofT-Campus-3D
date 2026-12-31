// Heydon Park Secondary School. ACO exterior record 11158, City massing
// 141269/141270 and Toronto ortho 2025. The window proportions, stair core
// and canopy are reconstructed; exact bay spacing and mural are estimates.
import {B,pipe,rod,v,quad,wall,paint,iron,cream,lead,zinc,maple,limestone,glass,
  panel,sash,ledge,gable,stack,shadow,ash,under,side,tar,casing,door,line,lit,ellipse} from './market-joinery.js';
const buff=wall.sand, brick=wall.brown;
// Three addresses on two surveyed buildings. The metal fittings and
// vestibules are interpretations. Keep the glass clear above each rail.
function entrance(e,top){
  const {a,b,x,d,no}=e,main=no==='70',west=no==='2';
  const finish=main?zinc:west?cream:lead,trim=main?iron:west?paint.wine:wall.brown;
  const face=d-.082;
  // Recessed astragal, kick plates and the pair of surface closers.
  B(x-.024,face-.008,.204,x+.018,d+.024,2.392,trim);
  B(x-.006,face-.012,.212,x+.002,face-.007,2.371,finish);
  for(const [u,t]of [[a+.092,x-.049],[x+.043,b-.098]]){
    B(u,face-.013,.215,t,face+.004,main?.399:.333,finish);
    B(u,face-.017,1.194,t,face+.014,1.244,finish);
    const k=(u+t)*.5,dir=k<x?-1:1;
    B(k-.127,d+.028,2.237,k+.134,d+.152,2.337,trim);
    rod(v(k,d+.147,2.289),v(k+dir*.192,d+.197,2.373),.017,zinc,6);
    for(const p of [u+.033,t-.033])for(const z of [.239,main?.379:.313])
      ellipse(p,face-.016,z,.014,.014,iron,7);
  }
  // A separate inner frame and a darker return viewed through the lights.
  const back=d+(main?1.263:west?1.026:1.412);
  B(a+.034,back,.125,b-.037,back+.089,.843,trim);
  for(const u of [a+.076,x,b-.079])B(u-.036,back-.021,.133,u+.035,back+.104,2.389,finish);
  B(a+.036,back-.022,2.294,b-.042,back+.061,2.391,trim);
  panel(a+.085,b-.089,back+.059,.857,2.299,glass);
  B(a+.04,back-.006,.809,b-.041,back+.086,.892,finish);
  for(const u of [a+.083,b-.081]){
    B(u-.028,d+.061,1.017,u+.027,back+.019,1.105,trim);
    B(u-.026,d+.061,.132,u+.024,back+.011,.287,finish);
  }
  B(a+.061,d+.13,.119,b-.058,back-.127,.144,main?lead:ash);
  if(main){
    for(const u of [a-.156,b+.156]){
      B(u-.066,-.139,1.727,u+.066,-.079,2.211,lead);
      B(u-.041,-.147,1.766,u+.041,-.137,2.159,lit.white);
    }
    for(const u of [x-.387,x+.387]){
      B(u-.289,back+.201,1.256,u+.293,back+.256,2.202,paint.blue);
      for(let j=0;j<4;j++)B(u-.214,back+.183,1.382+.171*j,u+.128+.032*j,back+.207,1.414+.171*j,cream);
    }
  }else if(west){
    for(let j=0;j<3;j++){
      const u=a+.149+j*.574;
      B(u,back+.268,.372,u+.542,back+.423,2.187,paint.bottle);
      for(let i=0;i<4;i++)B(u+.144,back+.257,1.951-.057*i,u+.406,back+.268,1.968-.057*i,iron);
      B(u+.065,back+.228,1.318,u+.091,back+.288,1.576,zinc);
    }
  }else{
    for(const z of [1.38,1.836,2.124])B(a+.094,back-.284,z,b-.094,back-.24,z+.034,lead);
    for(const u of [a+.11,b-.108])B(u-.019,back-.271,1.193,u+.019,back-.216,2.281,trim);
  }
  const y=d+.534;
  B(x-.439,y,top-.077,x+.446,y+.173,top,lead);
  B(x-.389,y+.023,top-.098,x+.398,y+.15,top-.074,main?lit.white:lit.gold);
}
// The barred lights around the west vestibule have enough depth for
// an unobstructed view of the classroom. Furniture and storage are
// illustrations of the use, not an assertion about a school floor plan.
function lowerRoom(a,b,s,t,kind,back){
  const x=(a+b)/2;
  under(a,b,.129,back,.134,ash);
  side(a,.118,back,.131,s,cream);
  side(b,.118,back,.131,s,cream,true);
  panel(a,b,back,.129,s,wall.cream);
  B(a+.211,.997,t-.089,b-.194,1.146,t,lead);
  B(a+.239,1.011,t-.111,b-.219,1.131,t-.087,lit.white);
  if(kind==='cupboard'||kind==='drawers'){
    const tall=kind==='cupboard',d=back-.614;
    B(a+.096,d,.133,b-.091,back,t-.211,maple);
    const step=(b-a-.281)/(tall?3:2);
    for(let k=0;k<(tall?3:2);k++){
      const u=a+.142+k*step,v0=u+step-.024;
      if(tall){
        B(u,d-.034,.204,v0,d+.012,t-.282,k===2?paint.spruce:paint.ivory);
        B(v0-.076,d-.069,1.266,v0-.045,d-.019,1.418,zinc);
        for(let j=0;j<3;j++)B(u+.061,d-.038,t-.536+j*.044,v0-.061,d-.033,t-.512+j*.044,lead);
      }else{
        for(const z of [.857,1.157,1.457]){
          B(u,d-.075,z,v0,d,z+.281,cream);
          B(u+.096,d-.099,z+.164,v0-.105,d-.065,z+.192,iron);
        }
        B(u,d-.131,1.744,v0,d,1.799,limestone);
        for(const [i,col]of (k?[paint.blue,paint.wine]:[paint.bottle,cream,wall.brown]).entries())
          B(u+.047+i*.147,d-.119,1.799,u+.176+i*.147,d,1.977+.073*i,col);
      }
    }
    return;
  }
  const y=kind==='bench'?.868:1.49;
  for(const u of [a+.185,b-.186])for(const d of [y,y+.537])pipe(u,d,.134,.928,.032,iron,6);
  B(a+.103,y-.043,.917,b-.096,y+.596,.984,maple);
  if(kind==='bench'){
    for(const d of [-.289,.287]){
      pipe(x+d,y+.373,.984,1.256,.075,paint.bottle,10);
      for(const q of [-.041,.018,.053])
        rod(v(x+d,y+.373,1.239),v(x+d+q,y+.372+q,1.427+q),.009,wall.honey,5);
    }
    B(a+.101,back-.056,1.211,b-.112,back,2.139,paint.spruce);
    B(a+.121,back-.147,1.189,b-.123,back,1.233,cream);
  }else{
    B(x-.419,y+.108,.984,x+.152,y+.479,1.031,lead);
    B(x-.211,y+.206,1.029,x-.157,y+.318,1.382,iron);
    B(x-.518,y+.187,1.211,x+.207,y+.251,1.656,iron);
    B(x+.273,y+.169,.984,x+.414,y+.416,1.198,paint.blue);
    B(a+.124,back-.082,1.194,b-.098,back,2.033,wall.honey);
    for(const [dx,h,m]of [[-.413,1.429,paint.white],[-.117,1.321,paint.sky],[.156,1.527,cream]])
      B(x+dx,back-.103,h,x+dx+.241,back-.081,h+.348,m);
  }
}
function schoolWindow(l,r,z,h,bars,m,kind){
  const u=(l+r)/2;
  const w=(r-l)*.384,a=u-w,b=u+w,s=z+.843,t=h-.467;
  panel(l,r,0,z,s,m);
  panel(l,r,0,t,h,m);
  for(const [p,q] of [[l,a],[b,r]])panel(p,q,0,s,t,m);
  const back=kind?(kind==='desk'?3.239:2.622):.886;
  panel(a,b,back,s,t,kind?wall.cream:shadow);
  under(a,b,-.031,kind?.319:.894,s,limestone);
  under(a,b,-.018,back+.005,t,limestone,true);
  side(a,-.011,back+.006,s,t,cream);
  side(b,-.011,back+.006,s,t,cream,true);
  if(kind)lowerRoom(a,b,s,t,kind,back);
  panel(a,b,.124,s,t,glass);
  casing(a,b,.044,s,t,iron,.063);
  for(const j of [1,2]){
    const x=a+(b-a)*j/3;
    B(x-.023,.037,s,x+.023,.166,t,zinc);
  }
  B(a,.031,t-.374,b,.142,t-.341,iron);
  B(a-.107,-.123,s-.1,b+.107,.183,s+.014,limestone);
  if(bars){
    for(let x=a+.048;x<b;x+=.114)pipe(x,-.071,s+.041,t-.027,.013,iron,5);
    for(const d of [s+.103,t-.141])B(a-.021,-.093,d,b+.019,-.045,d+.042,iron);
  }else for(const k of [0,1,2,3,4])B(a+.011,.287,t-.117-k*.078,b-.019,.339,t-.069-k*.078,cream);
}
function schoolWing(l,r,h,n,floors,returnWall=false,rooms=[]){
  const m=returnWall?buff:brick;
  for(let j=0;j<n;j++){
    const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n;
    for(let s=0;s<floors;s++){
      const z=h*s/floors,t=h*(s+1)/floors;
      if(!s&&returnWall&&j===0){
        panel(a,b,0,z,t,m);
        B(a+.241,-.084,.612,b-.242,.01,1.429,lead);
        for(let k=0;k<11;k++)B(a+.289,-.112,.673+k*.062,b-.29,-.064,.698+k*.062,iron);
      }else schoolWindow(a,b,z,t,!s,m,!s&&rooms[j]);
    }
    if(j!==0)B(a-.091,-.063,.126,a+.091,.031,h-.116,m);
  }
  ledge(l,r,.122,h-.104,.172,zinc);
}
export function heydon(id,i,w,h,e){
  const west=id===141269;
  if(e){
    entrance(e,i===1?2.72:2.683);
    if(i!==1){
      const floors=west?3:2,z=h/floors;
      const l=e.a-.37,r=e.b+.37;
      const count=west?7:4;
      schoolWing(0,l,h,Math.max(1,Math.round(l/w*count)),floors,!west,west?['drawers','desk']:[]);
      schoolWing(r,w,h,Math.max(1,Math.round((w-r)/w*count)),floors,!west,west?['cupboard','bench','desk','drawers']:[]);
      for(let j=1;j<floors;j++)schoolWindow(l,r,j*z,(j+1)*z,false,brick);
      panel(l,e.a,0,0,z,brick);panel(e.b,r,0,0,z,brick);
      panel(e.a,e.b,0,2.683,z,brick);
      door(e,2.683,paint.red,true,paint.wine);
      for(const x of [l+.12,r-.11])pipe(x,-.446,.124,1.209,.086,paint.yellow,9);
      B(l-.279,-.954,2.781,r+.279,.076,2.932,lead);
    }else{
      door(e,2.72,paint.red,true,paint.red);
      for(const [l,r] of [[0,e.a],[e.b,w]]){
        panel(l,r,0,0,2.722,brick);
        B(l+.007,-.081,.138,r-.009,.042,2.705,iron);
      }
      panel(0,w,0,2.72,h,brick);
      B(-1.636,-2.204,2.801,w+1.633,.091,3.178,zinc);
      for(const x of [-.882,w+.878])pipe(x,-1.943,.113,2.855,.084,iron,8);
      for(const y of [-1.839,-.623])B(.539,y,2.778,w-.541,y+.09,2.819,lit.white);
      for(const x of [.612,1.687,2.735]){
        B(x-.408,-.101,3.343,x+.408,.031,8.346,iron);
        for(let j=0;j<4;j++)panel(x-.35,x+.35,-.113,3.412+j*1.202,4.551+j*1.202,j===0?paint.blue:shadow);
      }
      B(w+.21,-.244,3.196,w+1.117,-.106,7.316,paint.violet);
      for(const [j,s] of ['BUILD','ON','EDUCATION'].entries())line(s,w+.66,-.26,6.717-j*.376,.793,.139,cream,2);
    }
    return;
  }
  if(w<2.012){panel(0,w,0,0,h,west?brick:buff);return}
  if(west&&i===2){
    const a=8.833;
    panel(0,a,0,0,h,brick);
    for(let k=0;k<3;k++){
      const t=k*2.42;
      B(1.605+t,-.093,.371,2.48+t,.042,4.857,iron);
      for(let j=0;j<3;j++)panel(1.682+t,2.409+t,-.1,.472+j*1.441,1.82+j*1.441,shadow);
    }
    for(const [s,z] of [['HEYDON PARK',7.364],['SECONDARY SCHOOL',6.501]])
      line(s,a/2,-.077,z,a-.663,.575,paint.black,2,.051);
    for(let j=0;j<9;j++)B(a-.381,-.167,1.273+j*.363,a-.072,.013,1.627+j*.363,[paint.spruce,paint.sky,paint.red][j%3]);
    schoolWing(a,w,h,5,3);
  }else if(!west&&i===3){
    panel(0,w,0,0,h,buff);
    for(let j=0;j<6;j++){
      const x=3.52+j*2.706;
      B(x-.288,-.075,.553,x+.291,.021,h-.547,iron);
      for(let n=0;n<4;n++)panel(x-.226,x+.223,-.08,.646+n*1.303,1.818+n*1.303,shadow);
    }
    ledge(0,w,.108,h-.127,.191,lead);
  }else schoolWing(0,w,h,Math.max(1,Math.round(w/3.471)),west?3:2,true);
}
export function campusRoof(id,h){
  if(id===141269){
    for(const x of [429.34,442.241,456.897])B(x,-828.83,h,x+.046,-811.423,h+.055,limestone);
    B(442.601,-821.892,h,453.331,-819.436,h+1.078,zinc);
    for(const x of [442.869,452.613]){
      B(x-.489,-821.174,h+.821,x+.566,-817.441,h+1.591,cream);
      pipe(x,-818.24,h+1.482,h+1.654,.389,iron);
    }
    stack(419.717,-815.502,h,3.946,brick);
  }else{
    B(473.217,-821.893,h,478.422,-818.751,h+1.079,zinc);
    for(let k=0;k<9;k++)B(473.721,-821.972,h+.09+k*.102,477.995,-821.884,h+.145+k*.102,iron);
  }
}
