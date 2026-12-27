import {B,v,Y,place,panel,rod,zinc,lead,brass,glazing} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,maple,lemon,wine,jade,luminous,cool,paints,bar,disc,globe,loop,frame} from './shop-millwork.js';
import {card,bottle,counter,register} from './shop-room.js';

const blue=colour(0x00559d,.3),rose=colour(0xe28295,.31),pearl=colour(0xffefda,.77),red=colour(0xcb102c,.46);
const shades=[paints[4],rose,paints[1],paints[5],red,wine,paints[8],colour(0x55223e)];
function label(text,x,y,z,w,h,m){
  type(text,x,y,z,w,h,m,1,0);
}
// 360A, store 0806. Departments and brands from store directory.
// The window campaigns, gondola positions and tester layouts are inferred.
function casework(a,b,y,rows,m,seed=0,drinks=false,makeup=false){
  const n=Math.floor((b-a)/.15),h=.715+rows*.36;
  B(a,y,.19,b,y+.421,.621,metal);
  B(a,y+.362,.61,b,y+.427,h,bone);
  for(const x of [a,b-.049])B(x,y,.603,x+.049,y+.421,h,zinc);
  for(let i=0;i<rows;i++){
    const z=.658+i*.36;
    B(a,y-.017,z-.042,b,y+.378,z,bone);
    B(a,y-.023,z-.041,b,y,z-.027,m);
    const c=makeup?[m,pearl,m,ebony,brass,rose,shades[7]]:[m,paints[10],wine,lemon,blue,paints[4],paints[8]];
    for(let j=0;j<n;j++){
      const x=a+(b-a)*(j+.5)/n;
      const k=Math.floor(j/3)+seed+i*2,col=c[k%7],t=.191+k%3*.039;
      if(drinks)bottle(x,y+.14,z,t,col,bone);
      else if(makeup&&i%2===0&&j%6<4){
        B(x-.045,y+.073,z,x+.045,y+.193,z+.155,col);
        B(x-.029,y+.082,z+.155,x+.029,y+.179,z+.236,ebony);
        panel(x-.024,x+.024,y+.068,z+.031,z+.124,pearl);
      }else if((rows<5||seed%3===1)&&k%3===1){
        bar(x,y+.112,z,.17,.055,col,6);
        bar(x,y+.112,z+.17,.042,.046,bone,6);
        panel(x-.034,x+.034,y+.056,z+.048,z+.129,bone);
      }else{
        B(x-.059,y+.068,z,x+.059,y+.231,z+t,k%2?bone:col);
        panel(x-.056,x+.056,y+.063,z+t*.57,z+t*.85,k%2?col:bone);
        panel(x-.042,x+.026,y+.062,z+t*.32,z+t*.39,k%2?metal:pearl);
      }
      if(j%4===1)panel(x-.043,x+.043,y-.026,z-.047,z+.011,j%8===1?lemon:bone);
    }
  }
  B(a,y-.026,h-.106,b,y+.387,h,m);
  B(a+.053,y-.018,h-.115,b-.053,y+.19,h-.096,cool);
}
function campaign(x,text,sub,paper,ink,tone,kind){
  // Printed product silhouette and atomiser relief in a lit poster box.
  B(x-.584,.291,.542,x+.584,.433,2.701,ebony);
  panel(x-.559,x+.559,.284,.569,2.673,paper);
  label(text,x,.254,2.421,.95,.142,ink);
  label(sub,x,.254,.788,.82,.091,ink);
  disc(x,.278,1.584,.507,tone,24);
  loop(x,.274,1.584,.456,.007,ink,26);
  if(kind===1){
    panel(x-.163,x+.163,.262,1.186,1.971,bone);
    panel(x-.162,x+.162,.258,1.187,1.361,blue);
    panel(x-.103,x+.103,.259,1.968,2.078,blue);
    panel(x-.107,x+.107,.257,1.611,1.802,blue);
    label('SPF 50',x,.251,1.484,.227,.064,blue);
  }else if(kind===2){
    for(let i=0;i<4;i++){
      const u=x-.258+.171*i;
      panel(u-.076,u+.076,.259,1.151,1.641,ebony);
      panel(u-.062,u+.062,.256,1.64,1.752,brass);
      panel(u-.053,u+.053,.254,1.751,1.862+i*.074,shades[2+i]);
    }
  }else{
    panel(x-.284,x+.284,.262,1.191,1.778,brass);
    panel(x-.262,x+.262,.256,1.212,1.762,pearl);
    panel(x-.164,x+.164,.246,1.383,1.614,paper);
    panel(x-.085,x+.085,.263,1.772,1.938,brass);
    panel(x-.172,x+.172,.261,1.899,2.051,ebony);
    label('EAU',x,.239,1.5,.21,.063,ink);
  }
}
// Different fixtures for lipsticks, skin care, face colour and perfume.
function sampling(a,b,y,name,m,mode){
  const c=(a+b)/2;
  counter(a,b,y,1.078,mode===1?bone:ebony,mode===1?bone:metal,'light');
  label(name,c,y-.052,.797,Math.min((b-a)*.766,1.876,name.length*.206),.145,mode===1?m:pearl);
  for(let j=0;j<3;j++){
    const z=1.125+.106*j,t=y+.039+.178*j,n=Math.floor((b-a-.18)/(mode===2?.178:.136));
    B(a+.031,t,1.077,b-.031,t+.178,z,mode===1?bone:ebony);
    panel(a+.036,b-.036,t-.007,z-.028,z-.014,j===0?luminous:m);
    for(let i=0;i<n;i++){
      const x=a+.09+(i+.5)*(b-a-.18)/n;
      const tint=shades[(i+j)%8];
      if(!mode){
        bar(x,t+.085,z,.102,.037,ebony,6);
        bar(x,t+.085,z+.102,.033,.031,brass,6);
        bar(x,t+.085,z+.135,.059,.023,tint,6);
      }else if(mode===1){
        const h=.171+(i%4)*.032;
        bar(x,t+.094,z,h,.051,i%3?bone:m,6,.041);
        bar(x,t+.094,z+h,.037,.026,zinc,5);
        B(x-.022,t+.038,z+h+.034,x+.023,t+.122,z+h+.053,m);
        panel(x-.034,x+.034,t+.041,z+.042,z+.105,i%3?m:bone);
      }else if(mode===2){
        disc(x,t+.096,z+.077,.082,brass,12);
        disc(x,t+.093,z+.077,.071,tint,12);
        bar(x,t+.061,z,.028,.061,metal,9);
      }else if(mode===4){
        const h=.076+j*.018+(i%3)*.033;
        bar(x,t+.082,z,h,.054,i%3?red:pearl,8,.044);
        bar(x,t+.082,z+h,.021,.047,brass);
        bar(x,t+.082,z+h+.021,.032,.044,i%3?pearl:red,7);
        panel(x-.031,x+.031,t+.031,z+.024,z+h-.014,i%3?bone:red);
      }else{
        const h=.126+(i%3)*.022;
        B(x-.048,t+.037,z,x+.048,t+.133,z+h,i%2?rose:brass);
        panel(x-.032,x+.032,t+.032,z+.034,z+.096,pearl);
        bar(x,t+.087,z+h,.053,.026,ebony);
      }
    }
  }
  card(a+.169,y-.026,1.078);
  if(mode===2){
    bar(c,y+.702,.191,1.843,.031,brass);
    disc(c,y+.661,1.945,.37,zinc,28);
    loop(c,y+.642,1.945,.361,.031,luminous,28);
  }
}
export function walmer(p){
  const [[l,r,n],[u,t]]=p.windows,span=(r-l)/n;
  const bays=[
    ['CHECKOUT',red],['CANADA POST',red],['PASSPORT PHOTOS',blue],
    ['VITAMINS',paints[10]],['FIRST AID',jade],['SUN CARE',blue],
    ['PHARMACY',blue],['BIODERMA',rose],['LA ROCHE POSAY',blue],
    ['REVLON',red],['PIXI',jade],['SHISEIDO',wine],['FRAGRANCE',brass]
  ];
  casework(u+.14,(u+t)/2,.424,5,jade,1,true);
  for(let i=0;i<3;i++){
    const a=u+.145+i*((t-u)/2-.15)/3,b=a+((t-u)/2-.15)/3;
    frame(a,b,.389,.623,2.526,.029,metal);
    panel(a+.032,b-.032,.407,.671,2.474,glazing(-7));
    B(b-.078,.341,1.127,b-.051,.396,1.668,lead);
  }
  label('FRESH',(u+t)/2-(t-u)/4,.363,2.479,.95,.173,luminous);
  casework((u+t)/2+.084,t-.12,.447,4,red,3);
  casework(u+.216,t-.116,7.419,5,jade);
  for(let i=0;i<n;i++){
    const a=l+span*i+.144,b=a+span-.288,c=(a+b)/2,[name,m]=bays[i];
    const y=i<3?4.829:i===6?6.6:i===12?1.293:i%2?4.392:5.36;
    const service=[0,1,2,6].includes(i);
    if(service){
      B(a,y+.279,.185,b,y+.459,2.599,i===1?metal:bone);
      for(let j=0;j<5;j++){
        const z=.749+j*.341;
        B(a,y,z-.033,b,y+.391,z,zinc);
        for(let k=0;k<7;k++){
          const x=a+.062+k*(b-a-.083)/7,w=(b-a-.083)/7-.029;
          if(i===1){
            const h=.156+((j+k)%3)*.064;
            B(x,y+.019,z,x+w,y+.3,z+h,(k+j)%2?maple:paints[6]);
            panel(x+.092,x+.127,y+.011,z,z+h,lemon);
            panel(x+.161,x+.261,y+.012,z+.039,z+.119,bone);
          }else{
            B(x,y+.01,z,x+w,y+.307,z+.292,bone);
            B(x+.083,y-.009,z+.175,x+w-.077,y+.016,z+.202,lead);
            panel(x+.063,x+.131,y+.004,z+.063,z+.13,(j+k)%3?m:zinc);
          }
        }
      }
    }else casework(a,b,y,5,m,i,false,i>=7);
    B(a,y-.073,2.473,b,y+.417,2.873,i>=9?ebony:m);
    label(name,i===12?b-.625:c,y-.098,2.671,i===12?1.074:Math.min(b-a-.224,name.length*.182),i===12?.119:.211,luminous);
    if(i>=7){
      for(const x of [a+.035,b-.065]){
        B(x,y-.035,.197,x+.037,y+.026,2.479,ebony);
        B(x+.009,y-.049,.422,x+.028,y-.034,2.428,luminous);
      }
    }
    if(i%2&&i!==11&&i!==3){
      B(a-.116,6.103,.204,a+.598,8.629,1.311,bone);
      casework(a-.117,a+.598,5.703,3,m,i);
    }
    if(service){
      counter(a,b,2.139,1.117,i===1?red:bone,maple,'panel');
      register(a+.489,2.237,1.117);
      if(i===1){
        for(let j=0;j<3;j++){
          const x=c+.218*j,z=1.117+.231*j;
          B(x-.293,2.184,z,x+.293,2.52,z+.23,maple);
          panel(x-.041,x+.041,2.18,z,z+.229,pearl);
        }
      }
      if(i===0)casework(a,b-.517,.341,3,red,2);
      if(i===2){
        B(c-.529,.317,.59,c+.529,.464,2.54,blue);
        disc(c,.29,1.872,.316,bone);
        disc(c,.282,1.872,.241,ebony);
        disc(c,.274,1.872,.162,paints[10]);
        label('PASSPORT',c,.27,1.251,.91,.145,bone);
        label('PHOTOS',c,.27,1.012,.69,.131,bone);
      }
      if(i===6){
        B(c-.424,.491,1.944,c+.424,.61,2.215,blue);
        B(c-.131,.484,1.656,c+.131,.62,2.507,blue);
        for(const x of [c-.088,c+.088])bar(x,.547,2.491,.749,.008,metal);
        label('Rx',c,.471,2.084,.247,.143,bone);
        casework(a,b,.697,2,m,5);
      }
    }else if(i===3||i===4)casework(a,b,i===3?.452:1.193,i===3?4:3,m,i);
    else if(i===5||i===9||i===12){
      if(i===5)campaign(a+.594,'SUN CARE','PROTECTION',bone,blue,lemon,1);
      if(i===9)campaign(a+.594,'REVLON','LIP COLOUR',ebony,pearl,rose,2);
      if(i===12)campaign(a+.594,'NUXE','PARIS',wine,pearl,rose,3);
      sampling(a+1.287,b,.431,i===12?'NUXE':name,m,i===5?1:i===9?0:3);
    }else sampling(a,b,i===10?.699:.361,name,m,i===10?2:i===11?4:1);
  }
}

// The Bloor service photo shows violet slotwall, tyre coils, small packs,
// CATEYE cartons and a computer behind the service bench.
export function repairWall({a,b,deep:d,w,windows}){
  const purple=colour(0x57407e),violet=colour(0x372750),cobalt=colour(0x197ecd);
  const y=d-.081;
  B(a+.101,y,.907,b-.102,d-.009,2.894,violet);
  for(let i=0;i<16;i++){
    const z=.921+i*.121;
    B(a+.112,y-.017,z,b-.113,y,z+.112,purple);
  }
  for(let i=0;i<4;i++){
    const x=a+.358+i*.36;
    rod(v(x,y,1.948),v(x,y-.135,1.948),.011,zinc,5);
    loop(x,y-.085,1.646,.311,.041,ebony,25);
    loop(x,y-.092,1.646,.301,.005,lead,25);
    panel(x-.043,x+.043,y-.099,1.903,2.017,i%2?red:lemon);
  }
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
    const x=a+1.954+i*.328,z=1.426+j*.398;
    const m=[red,cobalt,lemon,bone,paints[10]][(i+j)%5];
    rod(v(x,y,z+.131),v(x,y-.176,z+.131),.011,zinc,4);
    B(x-.102,y-.124,z-.137,x+.102,y-.093,z+.14,ebony);
    panel(x-.099,x+.099,y-.128,z+.061,z+.138,m);
    if((i+j)%2)loop(x,y-.131,z-.049,.071,.021,zinc,11);
    else{
      B(x-.025,y-.18,z-.116,x+.025,y-.124,z+.043,m);
      B(x-.019,y-.165,z+.043,x+.019,y-.124,z+.069,lead);
    }
  }
  register(b-1.117,d-.93,.918);
  for(let i=0;i<4;i++)bottle(b-.333-i*.113,d-.723,.919,.297,i%2?red:cobalt);
  // Clamped frame stand under the existing bike.
  const x=a+w*.52-.143;
  bar(x,3.647,.198,1.117,.036,zinc);
  bar(x,3.647,.198,.576,.057,cobalt);
  rod(v(x,3.647,1.305),v(x,3.351,1.305),.046,metal,6);
  for(const s of [-1,1])rod(v(x,3.647,.512),v(x+.446*s,3.343,.208),.029,ebony,6);
  place(v(b-.123,1.034),Y.scale(-1),()=>{
    // Local -Y faces west, so the run extends back from its far end.
    B(-3.76,0,.303,0,.049,2.486,violet);
    for(let j=0;j<18;j++)panel(-3.74,-.017,-.006,.322+j*.119,.432+j*.119,purple);
    for(let j=0;j<3;j++){
      const z=.698+j*.521;
      B(-3.734,-.389,z-.052,-.029,-.009,z,metal);
      for(let i=0;i<7;i++){
        const x=-.323-i*.512,m=[red,cobalt,lemon,bone][(i+j)%4];
        if(j===0){
          B(x-.215,-.349,z,x+.215,-.022,z+.279,ebony);
          label('CATEYE',x,-.355,z+.129,.362,.064,bone);
        }else if(j===1){
          globe(x,-.202,z+.108,.152,m,10,.735);
          for(let k=-1;k<=1;k++)disc(x+.059*k,-.354,z+.131,.016,ebony,7,1.72);
          bar(x,-.202,z+.017,.049,.144,ebony,9);
        }else for(let k=0;k<3;k++)bottle(x-.12+k*.119,-.24,z,.303,m);
      }
    }
  });
  // Floor pumps and hose loops next to the work stand, plus bench task light.
  for(let i=0;i<5;i++){
    const x=a+.362,t=1.918+i*.477,z=.851+(i%2)*.194;
    B(x-.137,t-.055,.184,x+.137,t+.055,.243,ebony);
    bar(x,t,.221,z-.233,.041,i%2?red:cobalt,8);
    bar(x,t,z-.028,.361,.021,zinc,6);
    B(x-.028,t-.116,z+.333,x+.028,t+.119,z+.374,metal);
    rod(v(x+.062,t,.259),v(x+.138,t,z),.011,ebony,5);
    rod(v(x+.138,t,z),v(x,t,z+.048),.011,ebony,5);
    disc(x,t-.05,z-.098,.046,bone,10);
  }
  for(const x of [a+.681,b-.67])bar(x,d-.913,2.517,.472,.011,zinc);
  B(a+.296,d-1.018,2.48,b-.296,d-.827,2.542,metal);
  B(a+.317,d-1.003,2.461,b-.317,d-.841,2.489,cool);
  const [[l]]=windows;
  // The Bloor photograph shows a clear window. The service lettering is
  // on the pavement easel, which sits just outside the window jamb.
  const cap=2.962;
  for(const x of [l+.119,b-.233])B(x-.017,.153,cap-.103,x+.017,1.984,cap-.034,metal);
  for(let j=0;j<11;j++){
    const t=.253+j*.153;
    B(l+.036,t,cap-.08,b-.203,t+.129,cap-.039,bone);
  }
  // Folding scooter next to the main cycle in the window.
  const t=l+.612;
  for(const u of [t-.417,t+.417]){
    disc(u,.928,.616,.117,ebony,16);
    disc(u,.919,.616,.062,zinc,12);
    disc(u,.912,.616,.032,metal,9);
    B(u-.073,.902,.188,u+.073,1.139,.499,metal);
  }
  B(t-.416,.931,.605,t+.432,1.074,.663,metal);
  rod(v(t+.413,.998,.623),v(t+.28,.998,1.477),.039,cobalt,7);
  rod(v(t+.28,.783,1.477),v(t+.28,1.173,1.477),.024,ebony,7);
}
