// Kensington west, city plates 120 and 122, plus the historic EXILE
// shopfront. Positions within each lot and merchandise are interpretive.
import {B,v,rod,pipe,paint,iron,cream,maple,fir,brass,lit,wall,line,ellipse,panel,quad,zinc} from './detail.js';
import {outsideTops} from './kensington-vintage.js';

export function shopApron({no,l,r,a,b}){
  if(no==='46'){
    for(const x of [a-.074,b+.074]){
      // Solid courses return around each jamb. The thin glued-on bands
      // used to disappear on both side faces when seen down the street.
      B(x-.064,-.454,.135,x+.064,.012,2.762,paint.gray);
      for(let j=0;j<16;j++){
        const z=.141+j*.151,ends=j%2?[-.463,-.296,-.133,.02]:[-.463,-.221,.02];
        for(let i=1;i<ends.length;i++)B(x-.067,ends[i-1],z,x+.067,ends[i]-.007,z+.142,
          (i+j)%4?wall.brown:wall.rust);
      }
      B(x-.066,-.462,2.553,x+.066,.02,2.764,wall.brown);
    }
    B(l+.021,-.551,2.579,r-.055,.017,2.776,paint.ink);
    B(l+.021,-.596,2.736,r-.055,-.527,2.791,brass);
    line('46',a-.073,-.481,2.235,.111,.096,cream);
    for(const x of [b+.391,r-.338]){
      pipe(x,.782,1.872,2.776,.014,iron);
      rod(v(x,.782,1.817),v(x,.782,1.967),.177,lit.gold,8,.077);
    }
    // Two lit menu leaves on the photographed window. Keep a central
    // clear view of the trays. The narrow return has a recessed light.
    panel(l+.202,a-.178,.189,1.238,2.373,paint.bronze);
    panel(l+.231,a-.212,.172,1.283,2.331,paint.ivory);
    // Menu illustrations only. No guessed prices or product names.
    const cx=(l+.231+a-.212)/2;
    ellipse(cx,.158,2.072,.338,.187,paint.bronze,12);
    ellipse(cx,.15,2.103,.294,.148,paint.cream,14);
    for(const [dx,d,m] of [[-.073,.011,paint.gold],[.033,-.036,wall.brown],[.058,.037,wall.honey]])
      ellipse(cx+dx,.144,2.108+d,.074,.048,m,8);
    for(let j=0;j<3;j++){
      const k=1.477+.148*j;
      panel(l+.267,cx+.074,.161,k,k+.048,[paint.green,wall.honey,paint.wine][j]);
      panel(l+.268,cx+.052,.154,k-.033,k-.017,paint.bronze);
      ellipse(a-.282,.15,k+.012,.062,.054,j===1?paint.red:paint.gold,7);
    }
    B(l+.208,.192,.578,a-.183,.765,.962,maple);
    for(let i=0;i<3;i++){
      const u=l+.266+.147*i;
      pipe(u,.337,.962,1.086,.062,cream,7);
      pipe(u,.337,1.086,1.123,.065,paint.bottle,7);
    }
    B(l+.213,.217,2.391,a-.219,.697,2.438,lit.gold);
    const q=r-.609;
    panel(q-.272,q+.229,.139,1.54,2.295,paint.ivory);
    for(const [i,k] of [2.099,1.916,1.723].entries()){
      const m=[paint.green,paint.red,paint.bronze][i];
      panel(q-.039,q+.143,.126,k+.014,k+.047,m);
      panel(q-.039,q+.092,.125,k-.025,k-.012,paint.bronze);
      if(i===0){
        ellipse(q-.149,.121,k,.163,.084,paint.gold,11);
        for(const x of [q-.191,q-.143,q-.093])panel(x-.016,x+.016,.114,k,k+.041,cream);
      }else if(i===1){
        panel(q-.181,q-.112,.125,k-.049,k+.057,m);
        panel(q-.189,q-.105,.119,k+.053,k+.071,cream);
        ellipse(q-.143,.111,k-.003,.047,.038,cream,9);
      }else{
        for(const [x,y] of [[q-.182,k],[q-.117,k],[q-.148,k+.042]])
          ellipse(x,.121,y,.061,.047,wall.honey,9);
      }
    }
    // The short steep striped hood only shades the upstairs sash.
    for(let j=0;j<9;j++){
      const x=l+1.172+j*.186;
      quad(v(x,-.061,5.312),v(x,-.613,4.866),v(x+.186,-.613,4.866),v(x+.186,-.061,5.312),j%2?cream:paint.wine);
    }
  }
  if(no==='48'){
    // Pink slatted screen and a separate printed sandwich board.
    for(const x of [.121,2.174])B(x,-1.422,.143,x+.134,-1.162,1.393,paint.rose);
    for(const h of [.143,1.161])B(.122,-1.383,h,2.305,-1.208,h+.121,wall.ox);
    for(let i=0;i<10;i++){
      const x=.246+.193*i;
      B(x,-1.435,.164,x+.144,-1.379,1.391,paint.rose);
    }
    B(.213,-1.486,.201,1.083,-1.434,.999,paint.spruce);
    for(let j=0;j<5;j++)ellipse(.317+j*.158,-1.491,.46+.11*(j%3),.119,.133,j%2?paint.rose:paint.gold,7);
    line('NATURALS',.646,-1.497,.848,.784,.091,cream);
    // Two notices are attached to the glass. Keep the centre transparent.
    panel(.236,.672,.078,1.671,2.121,paint.sky);
    panel(.269,.634,.074,1.721,2.043,cream);
    panel(1.914,2.234,.078,1.847,2.054,paint.ivory);
  }
  if(no==='50'){
    const s=b+.371,t=r-.329;
    B(s,-1.169,.142,t,-.503,.781,maple);
    const pitch=(t-s-.038)/4;
    for(let j=0;j<4;j++){
      const x=s+.021+j*pitch, top=[.835,.89,.815,.857][j];
      B(x,-1.141,.781,x+pitch-.013,-.536,top,wall.honey);
      if(j===2){
        // Three wrapped bars lie flat beside a taller pouch with a
        // folded end. The other end holds a timber crate of brushes.
        const u=x+pitch*.517;
        for(let k=0;k<3;k++){
          const z=top+k*.068;
          B(u-.116,-1.061,z,u+.112,-.913,z+.066,k===1?paint.ivory:cream);
          B(u-.047,-1.066,z+.002,u+.021,-.91,z+.067,k===1?paint.sky:paint.green);
        }
        B(u-.117,-.778,top,u+.103,-.644,top+.274,paint.cream);
        B(u-.124,-.747,top+.272,u+.116,-.68,top+.303,paint.bottle);
        panel(u-.072,u+.071,-.781,top+.104,top+.217,paint.orange);
        continue;
      }
      if(j===0){
        B(x+.011,-1.107,top,x+pitch-.021,-.617,top+.118,fir);
        for(const y of [-1.014,-.881,-.729]){
          const u=x+pitch*.371;
          rod(v(u,y,top+.095),v(u+.083,y,top+.311),.025,maple,7);
          B(u+.047,y-.056,top+.263,u+.127,y+.062,top+.329,cream);
          for(let j=0;j<4;j++)B(u+.116,y-.046+.026*j,top+.276,u+.143,y-.031+.026*j,top+.32,paint.ivory);
        }
        panel(x+.062,x+.201,-1.172,.589,.726,cream);
        continue;
      }
      for(const [i,f]of [.297,.713].entries())for(const [k,y]of [-1.034,-.833,-.654].entries()){
        if(j===1&&i===1&&k!==1||j===3&&i===0&&k===2)continue;
        const u=x+f*pitch,a=[.061,.071,.064,.057][j],h=top+[.114,.164,.089,.207][j];
        const m=[paint.green,wall.rust,paint.ivory,paint.bottle][j],v0=y+.017*((i+j)%3-1);
        pipe(u,v0,top-.002,h,a,m,8);
        rod(v(u,v0,h-.008),v(u,v0,h+.038),a+.004,m,8,a*.453);
        pipe(u,v0,h+.029,h+.066,a*.478,cream,7);
        pipe(u,v0,h+.062,h+.082,a*.594,j===1?brass:paint.orange,8);
        if(j===3&&k===0)B(u-.033,v0-.067,h+.077,u+.013,v0+.011,h+.098,zinc);
        panel(u-a*.61,u+a*.714,v0-a-.002,top+.023,h-.017,cream);
      }
      if(j!==2)panel(x+.062,x+.201,-1.172,.589,.726,cream);
    }
    panel(b+.121,b+.469,.133,1.468,1.871,paint.gold);
  }
  if(no==='52'){
    const u=b+.236,t=r-.251;
    B(u,-.763,.144,t,-.194,.651,paint.spruce);
    B(u,-.751,.651,t,-.207,.697,maple);
    const d=t-u;
    for(const [f,y,s,m] of [[.083,-.542,.176,paint.ivory],[.256,-.467,.295,paint.gold],[.662,-.541,.227,paint.green],[.827,-.426,.256,wall.honey]]){
      const x=u+f*d;
      const z=.697+s;
      B(x-.102,y-.114,.694,x+.107,y+.114,z,m);
      for(const a of [-1,1]){
        quad(v(x-.102,y+a*.114,z),v(x+.107,y+a*.114,z),v(x+.081,y+a*.014,z+.067),v(x-.075,y+a*.014,z+.067),m);
        rod(v(x+a*.086,y-.104,z-.041),v(x+a*.079,y-.019,z+.048),.011,cream,5);
      }
      B(x-.079,y-.019,z+.049,x+.086,y+.022,z+.084,maple);
      panel(x-.057,x+.049,y-.116,z-.142,z-.033,m===paint.ivory?paint.green:cream);
    }
    for(const [f,y,h,m]of [[.413,-.461,.876,paint.bottle],[.513,-.632,.943,wall.brown],[.93,-.628,.837,cream]]){
      const x=u+f*d;
      pipe(x,y,.694,h,.082,m,9);
      rod(v(x,y,h-.009),v(x,y,h+.043),.084,m,9,.044);
      pipe(x,y,h+.04,h+.11,.037,brass,8);
      B(x-.019,y-.091,h+.102,x+.022,y+.025,h+.134,iron);
    }
  }
  if(no==='56B'){
    B(l+.037,-.074,2.775,r-.016,.013,2.891,iron);
    B(b+.061,.166,2.212,r-.174,.211,2.359,paint.ink);
    line('VINTAGE', (b+r)*.5,.155,2.281,1.231,.103,lit.gold);
  }
  if(no==='58'){
    for(const x of [a+.139,b-.143])for(let j=0;j<4;j++){
      const y=1.466+j*1.523;
      B(x-.091,y,.211,x+.091,y+.337,2.299,paint.bronze);
      B(x-.148,y-.061,2.111,x+.148,y+.378,2.234,cream);
      B(a+.302,y,2.258,b-.321,y+.086,2.311,lit.gold);
      panel(x-.076,x+.073,y-.004,1.161,1.921,j%2?paint.gold:paint.sky);
    }
    panel(a+.291,b-.289,8.386,.344,2.112,paint.spruce);
    B(a+.382,8.372,.775,b-.362,8.386,1.711,lit.gold);
    line('MARKET',(a+b)/2,1.049,2.192,1.124,.126,cream);
  }
  if(no==='80'){
    // Small take-out counter on the short return, no unverified brand.
    const x=b+.864;
    B(b+.241,.408,.596,r-.237,.948,1.008,wall.honey);
    B(b+.219,.393,1.004,r-.216,.968,1.054,cream);
    B(x-.188,.554,1.046,x+.087,.853,1.263,iron);
    panel(x-.157,x+.051,.55,1.131,1.227,lit.mint);
    // Stay inside the 1.256 m deep return to avoid the 185 Baldwin bay.
    const q=x+.319;
    pipe(q,.716,1.051,1.272,.064,paint.red,8);
    rod(v(q,.716,1.27),v(q,.716,1.361),.065,paint.red,7,.021);
    pipe(q,.716,1.357,1.382,.032,cream,6);
    B(x+.477,.542,1.054,x+.742,.812,1.191,paint.bronze);
    for(let j=0;j<5;j++){
      const u=x+.511+j*.043;
      B(u,.566,1.187,u+.032,.787,1.286+.016*(j%2),cream);
    }
    pipe(x-.357,.686,1.054,1.191,.078,paint.ivory,9);
    for(let j=0;j<4;j++){
      const y=.643+j*.028;
      rod(v(x-.35,y,1.166),v(x-.442+.037*j,y,1.343),.009,wall.honey,5);
    }
    B(b+.239,1.213,.6,r-.228,1.246,2.438,paint.ink);
    // The depth available here is only 1.256 m. Split the rear display
    // between a single menu, stacked cups and a counter-mounted urn.
    const u=b+.287;
    B(u,1.166,1.684,u+.684,1.217,2.224,paint.wine);
    ellipse(u+.344,1.161,2.035,.431,.177,cream,12);
    ellipse(u+.344,1.154,2.035,.326,.136,wall.rust,9);
    for(let i=0;i<3;i++)ellipse(u+.256+i*.091,1.146,2.026+.012*(i%2),.069,.053,i%2?cream:paint.green,7);
    panel(u+.109,u+.571,1.161,1.861,1.881,cream);
    panel(u+.123,u+.442,1.161,1.792,1.812,paint.gold);
    const urn=r-.619;
    B(b+.265,.974,1.55,r-.256,1.227,1.594,brass);
    B(urn-.192,.816,1.572,urn+.197,1.226,1.654,iron);
    pipe(urn,1.023,1.643,2.062,.167,zinc,12);
    pipe(urn,1.023,2.056,2.09,.176,iron,12);
    pipe(urn,1.023,2.085,2.148,.042,brass,8);
    rod(v(urn,.877,1.784),v(urn,.776,1.784),.034,iron,7);
    pipe(urn,.777,1.734,1.856,.024,brass,6);
    rod(v(urn,.774,1.848),v(urn+.078,.774,1.848),.016,paint.red,6);
    for(const s of [-1,1]){
      B(urn+s*.198-.048,.966,1.92,urn+s*.198+.042,1.082,1.969,iron);
    }
    for(const [j,n]of [5,2,4].entries()){
      const a=b+.429+j*.212;
      for(let k=0;k<n;k++){
        const h=1.233+k*.024;
        rod(v(a,1.092,h),v(a,1.092,h+.143),.054,j===1?paint.bottle:cream,10,.081);
        pipe(a,1.092,h+.138,h+.149,.084,paint.ivory,10);
      }
    }
    for(const [j,m]of [paint.bottle,paint.mango,wall.brown].entries()){
      const a=b+1.107+.189*j,t=1.373+.044*j;
      pipe(a,1.091,1.233,t+.002,.082,m,10);
      rod(v(a,1.091,t),v(a,1.091,t+.048),.082,m,10,.043);
      pipe(a,1.091,t+.045,t+.079,.047,brass,9);
    }
    B(b+.291,.982,1.191,r-.278,1.211,1.233,maple);
    B(b+.252,.811,2.285,r-.258,1.227,2.356,paint.bronze);
    B(b+.298,.834,2.254,r-.295,.963,2.285,lit.gold);
    for(const u of [b+.285,r-.29])B(u-.016,.872,1.053,u+.016,1.211,2.316,iron);
    B(b+.504,.791,2.244,r-.476,.816,2.414,paint.charcoal);
    line('MENU',(b+r)/2,.787,2.329,.607,.105,paint.ivory);
  }
  if(no==='EXILE'){
    outsideTops(b,r);
    B(.088,-.989,.143,1.12,-.362,.527,paint.yellow);
    B(b+.298,-.864,.143,r-.128,-.341,.493,paint.scarlet);
    B(.211,-.974,.521,.966,-.895,.997,paint.black);
    line('VINTAGE',.594,-.987,.779,.649,.096,cream);
    // Air intake, louvres and jet contrails below the mural.
    B(l+.662,-.106,5.482,l+1.396,-.016,5.963,iron);
    for(let j=0;j<7;j++)B(l+.689,-.146,5.53+j*.055,l+1.373,-.093,5.551+j*.055,zinc);
    for(const [x,h] of [[1.061,6.538],[1.279,7.899]])
      for(let j=0;j<3;j++)rod(v(x-.817,-.066,h-.409-.074*j),v(x,-.061,h-.104*j),.026,j===1?paint.scarlet:cream,5);
    B(r-.131,-.761,4.085,r-.058,.033,5.389,paint.yellow);
    for(let j=0;j<4;j++)B(r-.151,-.645,4.237+j*.284,r-.043,-.118,4.353+j*.284,paint.scarlet);
  }
}
