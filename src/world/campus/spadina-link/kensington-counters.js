import {refill,naturals} from './kensington-essence.js';
import {tibet,workroom} from './kensington-parlours.js';
import {cheeseCase,tofu,tacos,bulkFood,variety} from './kensington-food.js';
import {usato,lostGen,lost,lolaRoom,butterflyStock,vintageStock,noSpot,depot,exileRack} from './kensington-vintage.js';
import {chef,locker,grocer} from './baldwin-displays.js';
// Fixtures are estimated behind the glass. DineSafe and the City's
// licences identify 185, 46, 48, 56, 64 and the combined 74–76 shop.
// Keep individual fixtures behind the window reveal and away from doors.
import {B,v,quad,pipe,rod,panel,line,ellipse,cream,paint,wall,maple,fir,iron,
  brass,zinc,satin,glass,shadow,lit,ash,tar} from './market-joinery.js';
export function showroom(kind,l,r,z,t){
  const w=r-l,c=(l+r)*.5;
  switch(kind){
    case 'usato':return usato(l,r,z);
    case 'lostGen':return lostGen(l,r,z);
    case 'takeaway':return; // Fitted across the return in shopApron.
    case 'tibet':return tibet(l,r,z);
    case 'atelier':return workroom(l,r,z);
    case 'depot':return depot(l,r,z);
    case 'exile':return exileRack(l,r,z);
    case 'noSpot':return noSpot(l,r,z);
    case 'variety':return variety(l,r,z);
    case 'tacos':return tacos(l,r,z);
    case 'cutting':case 'wheels':return cheeseCase(l,r,z,kind==='cutting');
    case 'fruit':return bulkFood(l,r,z);
    case 'lost':return lost(l,r,z);
    case 'lola':return lolaRoom(l,r,z);
    case 'butterfly':return butterflyStock(l,r,z);
    case 'vintage':return vintageStock(l,r,z);
    case 'chef':return chef(l,r,z,t);
    case 'locker':return locker(l,r,z,t);
    case 'grocer':return grocer(l,r,z,t);
    case 'sausages':{
      // Raised order shelf, steel prep rail and split warmer. One of
      // the bays belongs to the service kitchen, not a separate shop.
      B(l+.031,.371,z,r-.031,.967,z+.48,paint.red);
      B(l+.021,.318,z+.469,r-.021,1.069,z+.547,satin);
      if(w<1.04)return;
      const k=c-.221;
      B(k-.273,.514,z+.55,k+.274,.976,z+.591,iron);
      for(let j=0;j<5;j++){
        const a=k-.216+.106*j;
        rod(v(a,.54,z+.628),v(a,.904,z+.628),.047,j===3?wall.honey:wall.scarlet,8);
      }
      for(let u of [k-.28,k+.28])B(u-.017,.462,z+.535,u+.017,.509,z+.972,zinc);
      B(k-.327,.416,z+.956,k+.314,.994,z+.984,glass);
      for(const [dx,m] of [[.112,paint.red],[.244,paint.gold],[.371,cream]]){
        pipe(c+dx,.624,z+.547,z+.761,.054,m);
        rod(v(c+dx,.624,z+.761),v(c+dx,.624,z+.827),.043,m,6,.011);
      }
      for(const u of [l+.37,r-.37]){
        pipe(u,.86,t-.521,t-.061,.016,tar);
        rod(v(u,.86,t-.648),v(u,.86,t-.498),.142,paint.red,9,.051);
        pipe(u,.86,t-.667,t-.648,.11,lit.gold);
      }
      return;
    }
    case 'cooler':{
      const n=Math.max(1,Math.floor(w/.651));
      for(let j=0;j<n;j++){
        const a=l+.038+j*(w-.069)/n,b=l+.023+(j+1)*(w-.069)/n;
        B(a,.665,z,b,.966,t-.297,j?paint.black:paint.blue);
        panel(a+.024,b-.023,.611,t-.613,t-.324,cream);
        ellipse((a+b)/2,.601,t-.466,.201,.216,j?paint.red:paint.green,10);
        for(let u=z+.167;u<t-.887;u+=.339){
          B(a,.258,u,b,.667,u+.041,zinc);
          let k=0;
          for(let x=a+.076;x<b-.047;x+=.122){
            const m=[paint.aqua,paint.wine,paint.orange,paint.green][(k+++j)%4];
            pipe(x,.401,u+.041,u+.202,.045,m,6);
            pipe(x,.401,u+.202,u+.274,.021,m,5);
          }
        }
        panel(a,b,.226,z+.117,t-.615,glass);
      }
      return;
    }
    case 'tofu':return tofu(l,r,z,t);
    case 'bulk':{
      const n=Math.max(1,Math.floor(w/.519));
      B(l+.024,.317,z,r-.023,1.127,z+.478,fir);
      for(let i=0;i<n;i++){
        const a=l+.038+i*(w-.078)/n,b=l+.023+(i+1)*(w-.078)/n;
        B(a,.354,z+.478,b,1.017,z+.566,cream);
        for(const dx of [a,b])B(dx-.009,.369,z+.532,dx+.009,.994,z+.834,maple);
        const food=[wall.gold,wall.rust,wall.cream,wall.brown,paint.green][i%5];
        quad(v(a,.395,z+.602),v(b,.395,z+.602),v(b,.916,z+.829),v(a,.916,z+.829),food);
        panel(a,b,.363,z+.557,z+.684,glass);
        B(a+.035,.344,z+.503,b-.062,.359,z+.597,cream);
      }
      if(w>1.076){
        for(const x of [l+.091,r-.171])B(x,1.895,z,x+.069,2.212,t-.163,maple);
        for(const [k,q]of [[.908,3],[1.407,5],[1.952,4]]){
          B(l+.102,1.898,k,r-.103,2.297,k+.044,fir);
          for(let i=0;i<q;i++){
            const u=l+.233+(w-.466)*i/(q-1),t=k+.271+(i%2)*.113;
            if(k<1.5){
              rod(v(u,2.047,k+.042),v(u,2.047,t),.093,i%2?paint.gold:cream,8,.119);
              pipe(u,2.047,t-.007,t+.046,.121,maple,7);
              panel(u-.075,u+.043,1.932,k+.133,k+.194,wall.rust);
            }else{
              B(u-.111,2.018,k+.042,u+.113,2.219,t,paint.ivory);
              B(u-.125,1.996,t-.019,u+.124,2.02,t+.016,paint.spruce);
            }
          }
        }
      }
      return;
    }
    case 'crystal':{
      // 60 is a multi-unit address. Different viewing cases lead into
      // separate side bays. Keep the display name independent of the
      // street number and do not infer a tenant from an interior licence.
      const left=w>1.14;
      B(l+.056,.365,z,r-.061,.961,.639,paint.violet);
      B(l+.043,.334,.636,r-.046,.983,.684,brass);
      for(const [i,f] of (left?[.27,.691]:[.478]).entries()){
        const x=l+f*w,h=left?(i?.899:.758):.827;
        pipe(x,.683,.684,h,i?.159:.201,paint.charcoal,10);
        const n=left?(i?2:4):3;
        for(let k=0;k<n;k++){
          const dx=(k-(n-1)*.5)*.084,dy=.606+.096*(k%2);
          const tip=h+[.276,.486,.328,.23][(i+k+(left?0:2))%4];
          const m=[paint.sky,paint.violet,cream,paint.rose][(i+k)%4];
          const a=v(x+dx,dy,h),b=v(x+dx*1.42,dy+.062,tip-.102);
          rod(a,b,.061,m,5,.047);
          rod(b,v(x+dx*1.571,dy+.073,tip),.047,m,5,.004);
        }
      }
      B(l+.062,1.743,z,r-.047,2.496,1.022,fir);
      B(l+.036,1.721,1.016,r-.026,2.532,1.094,maple);
      if(left){
        for(const y of [1.822,2.189]){
          B(c-.349,y,1.094,c+.359,y+.27,1.13,paint.bronze);
          for(let j=0;j<4;j++)pipe(c-.251+j*.165,y+.128,1.127,1.204,.069,j%2?paint.indigo:paint.leaf,6);
        }
        for(const h of [1.632,1.982]){
          B(l+.114,2.189,h,r-.119,2.588,h+.034,maple);
          for(const p of [c-.221,c+.172])pipe(p,2.389,h+.034,h+.186,.109,p>c?brass:paint.sky,8);
        }
      }else{
        B(c-.229,1.843,1.089,c+.186,2.206,1.259,paint.charcoal);
        B(c-.219,1.81,1.237,c+.178,1.888,1.519,iron);
        panel(c-.177,c+.131,1.798,1.305,1.487,paint.sky);
        for(let j=0;j<7;j++){
          const u=l+.075+j*.139;
          B(u,2.394+.043*(j%2),1.107,u+.137,2.521,t-.203,j%2?paint.violet:paint.indigo);
        }
      }
      pipe(c,.876,2.052,t-.036,.014,brass,5);
      rod(v(c,.876,1.883),v(c,.876,2.08),.176,paint.violet,8,.066);
      pipe(c,.876,1.874,1.889,.134,lit.gold,9);
      return;
    }
    case 'craft':{
      // Bazaar. A pair of handled jugs, a tall carafe and a low bowl
      // share an uneven display with the hanging shades above them.
      B(l+.061,.392,z,r-.061,.891,z+.326,fir);
      const ledge=z+.326;
      if(w>1.689){
        B(l+.156,.606,ledge,l+w*.44,.881,ledge+.174,maple);
        B(l+.107,1.543,z,r-.104,1.893,z+.152,fir);
        B(l+.179,1.711,z+.151,l+.241,1.887,t-.097,fir);
        B(r-.223,1.715,z+.148,r-.173,1.883,t-.091,fir);
        for(const k of [1.397,2.042]){
          B(l+.153,1.523,k,r-.154,1.89,k+.044,maple);
          for(let j=0;j<5;j++){
            if(j===1&&k<2)continue;
            const x=l+.338+j*(w-.676)*.25,y=1.654;
            rod(v(x,y,k+.043),v(x,y,k+.147+j*.014),.07,j%2?cream:paint.wine,8,.128);
          }
        }
      }
      for(const [f,y,h,d,form,m]of [[.105,.716,.211,.109,1,wall.gold],[.273,.759,.327,.072,0,paint.aqua],[.458,.526,.144,.153,2,wall.cream],[.647,.581,.414,.117,0,paint.bottle],[.83,.626,.264,.137,1,wall.rust],[.944,.454,.158,.069,2,cream]]){
        const x=l+w*f,q=ledge+(f<.4&&w>1.689?.173:0);
        if(d>w*f-.041||d>w*(1-f)-.042||w<1.689&&form!==0)continue;
        rod(v(x,y,q),v(x,y,q+h*.64),d*.64,m,9,d);
        rod(v(x,y,q+h*.64-.009),v(x,y,q+h),d*1.029,m,9,d*(form===2?1.103:.439));
        if(form!==2)pipe(x,y,q+h-.009,q+h+(form?.051:.137),d*.389,m,8);
        if(form===1){
          rod(v(x+d*.391,y,q+h),v(x+d*1.491,y,q+h*.848),.018,m,6);
          rod(v(x+d*1.491,y,q+h*.848),v(x+d*.697,y,q+h*.311),.018,m,6);
        }
        if(form===2)pipe(x,y,q+h-.004,q+h+.003,d*.897,fir,8);
      }
      if(w>1.5)for(const [f,h,d]of [[.216,.729,.126],[.59,.927,.196],[.883,.64,.148]]){
        const x=l+w*f;
        pipe(x,.69,t-h,t-.041,.012,brass,5);
        rod(v(x,.69,t-h-.187),v(x,.69,t-h+.005),d,paint.gold,8,.057);
        pipe(x,.69,t-h-.198,t-h-.182,d*.749,lit.gold,8);
      }
      return;
    }
    case 'care':return refill(l,r,z,t);
    case 'naturals':return naturals(l,r,z,t);
    case 'corner':{
      // 54. The HCD view shows a dark case at the corner with narrow
      // coloured goods and an illuminated sign. No assumed brand name.
      B(l+.11,.687,z,r-.103,1.117,.691,paint.charcoal);
      for(const x of [l+.116,c+.257,r-.112]) B(x-.018,.526,.682,x+.018,1.103,2.134,iron);
      for(const [j,h]of [.687,1.129,1.584,2.071].entries()){
        B(l+.089,.519,h,r-.093,1.136,h+.042,iron);
        B(l+.158,.56,h-.013,r-.171,.622,h,lit.white);
        if(j===3)break;
        const shelf=h+.042;
        for(const [i,[d,p,r,fill,m]] of [
          [[.21,.713,.053,.194,paint.green],[.397,.788,.093,.271,paint.sky],[.633,.873,.061,.248,paint.gold],[1.213,.706,.078,.273,paint.rose]],
          [[.403,.876,.096,.305,paint.bottle],[.724,.713,.119,.177,paint.sky],[.97,.796,.071,.228,paint.rose]],
          [[.197,.731,.061,.237,paint.gold],[.437,.803,.084,.261,paint.rose],[1.27,.734,.113,.297,paint.green]]][j].entries()){
          const x=l+d;
          pipe(x,p,shelf,shelf+.021,r,cream,7);
          rod(v(x,p,shelf+.02),v(x-.019,p,shelf+fill*.691),r,m,8,r*.583);
          pipe(x-.019,p,shelf+fill*.682,shelf+fill,r*.41,m,7);
          pipe(x-.019,p,shelf+fill-.008,shelf+fill+.018,r*.526,i===1?brass:cream,7);
        }
        for(const [d,q,w,t,m] of [
          [[.201,.861,.147,.219,paint.ink],[.445,.759,.128,.249,paint.sky],[.681,.786,.227,.124,paint.orange]],
          [[.269,.831,.212,.308,paint.violet],[.584,.782,.156,.337,paint.gold]],
          [[.181,.691,.117,.31,paint.rose],[.364,.691,.149,.261,paint.bottle],[.729,.824,.188,.186,cream]]][j]){
          const u=r-d;
          B(u-w*.5,q,shelf,u+w*.5,q+.154,shelf+t,m);
          panel(u-w*.33,u+w*.33,q-.004,shelf+t*.19,shelf+t*.531,paint.ivory);
        }
      }
      panel(l+.122,r-.112,.482,.746,2.068,glass);
      B(l+.127,.236,z,l+.778,.473,.674,paint.black);
      B(l+.097,.201,.672,l+.792,.493,.733,zinc);
      for(const [x,r,t,m]of [[.224,.067,.118,paint.gold],[.409,.102,.087,paint.rose],[.64,.087,.171,paint.spruce]]){
        pipe(l+x,.349,.732,.75+t,r,m,9);
        pipe(l+x,.349,.746+t,.775+t,r+.009,brass,9);
      }
      // Dark cabinet turns down the right side. A separate lit worktop
      // at the rear breaks the old flat strip running across the sill.
      B(r-.416,1.247,z,r-.074,2.509,.982,paint.charcoal);
      for(const h of [.982,1.394,1.826,2.26]){
        B(r-.461,1.219,h,r-.09,2.561,h+.047,maple);
        if(h>2)continue;
        for(let i=0;i<3;i++){
          const d=1.391+i*.417;
          B(r-.392,d,h+.048,r-.182,d+.189,h+.228+.043*i,[paint.blue,paint.bronze,paint.maroon][i]);
          panel(r-.346,r-.221,d-.006,h+.103,h+.179,cream);
        }
      }
      B(l+.106,1.89,z,r-.513,2.523,1.063,fir);
      B(l+.078,1.861,1.062,r-.492,2.553,1.131,satin);
      B(l+.233,2.172,1.131,l+.668,2.408,1.428,iron);
      for(const p of [c-.126,c+.252]){
        pipe(p,2.237,1.127,1.369,.107,paint.bottle,9);
        pipe(p,2.237,1.367,1.448,.047,brass,7);
      }
      for(const p of [l+.263,c+.089]){
        pipe(p,1.546,2.363,t-.054,.009,zinc,5);
        pipe(p,1.546,2.239,2.369,.114,iron,9);
        pipe(p,1.546,2.217,2.239,.091,lit.gold,8);
      }
      B(l+.188,.367,2.195,r-.108,.418,2.389,paint.ink);
      line('OPEN',c,.362,2.287,.677,.128,lit.red,1,.012);
      return;
    }
    case 'counter':{
      // 78. The narrow right case is the till. The left one has
      // stepped kraft cartons, forward edge labels and wrapping rolls.
      B(l+.047,.57,z,r-.045,1.133,z+.592,fir);
      B(l+.042,.499,z+.58,r-.042,1.168,z+.653,maple);
      if(w<1){
        B(c-.218,.602,z+.651,c+.206,.956,z+.793,iron);
        B(c-.133,.746,z+.788,c+.13,.871,z+1.014,paint.charcoal);
        B(c-.205,.64,z+.991,c+.201,.705,z+1.203,shadow);
        panel(c-.176,c+.174,.633,z+1.027,z+1.167,lit.mint);
        B(c+.138,.591,z+.798,c+.217,.686,z+.881,paint.ivory);
        B(l+.046,2.482,z,r-.046,2.596,2.427,paint.bottle);
        for(const h of [1.432,1.786,2.076]){
          B(l+.063,2.147,h,r-.059,2.52,h+.038,maple);
          for(let i=0;i<3;i++){
            const x=l+.164+i*.202;
            B(x-.079,2.196,h+.039,x+.08,2.446,h+.164+.044*((i+1)%3),i===1?wall.cream:wall.honey);
            B(x-.026,2.191,h+.039,x+.014,2.202,h+.164+.044*((i+1)%3),cream);
          }
        }
      }else{
        for(let j=0;j<2;j++){
          const y=.537+j*.288,h=z+.654+j*.125;
          if(j)B(l+.112,y,z+.653,r-.117,y+.267,h,wall.brown);
          for(let i=0;i<4-j;i++){
            const x=l+.205+i*.239+.099*j,t=h+.169+.058*(i%3);
            if(i===j+1){
              pipe(x,y+.108,h,t+.032,.087,wall.honey,9);
              pipe(x,y+.108,t+.031,t+.053,.093,brass,9);
              continue;
            }
            B(x-.093,y,h,x+.092,y+.2,t,j?wall.sand:paint.ivory);
            panel(x-.064,x+.072,y-.007,h+.071,h+.123,i%2?paint.green:paint.wine);
          }
        }
        B(l+.064,1.749,z,r-.054,2.341,1.163,paint.bronze);
        for(let i=0;i<3;i++){
          const p=l+.226+i*.35;
          pipe(p,2.039,1.163,1.552+.134*(i%2),.122,cream,8);
          pipe(p,2.039,1.547+.134*(i%2),1.564+.134*(i%2),.072,fir,8);
        }
        B(l+.084,2.408,1.753,r-.074,2.559,2.27,paint.charcoal);
        for(let i=0;i<3;i++)panel(l+.186,r-.143-.106*i,2.401,2.137-.116*i,2.161-.116*i,cream);
      }
      pipe(c,1.326,2.057,t-.026,.016,iron,6);
      rod(v(c,1.326,1.975),v(c,1.326,2.147),.153,paint.bottle,8,.056);
      pipe(c,1.326,1.953,1.975,.119,lit.gold,7);
      return;
    }
    case 'seating':{
      for(let x=l+.429;x<r-.263;x+=1.029){
        pipe(x,.782,.171,.891,.043,iron);
        pipe(x,.782,.881,.949,.311,maple,12);
        for(const d of [-.298,.298]){
          pipe(x+d,.492,.161,.553,.042,iron,6);
          pipe(x+d,.492,.546,.604,.159,paint.bottle,9);
        }
      }
      return;
    }
    default: throw Error('unknown Kensington display '+kind);
  }
}
