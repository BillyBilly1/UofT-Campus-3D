// Inferred shop interiors. The cafe's trade and location are supported.
// The neighbouring workroom carries no supposed tenant name.
import {B,v,quad,rod,pipe,panel,ellipse,lit,wall,cream,iron,fir,brass,maple,paint} from './detail.js';
export function tibet(l,r,z){
  if(r-l<1.77)return;
  const c=(l+r)/2;
  B(l+.048,1.864,z,r-.048,2.433,.939,paint.maroon);
  B(l+.036,1.823,.927,r-.036,2.499,.998,maple);
  for(const h of [1.136,1.607,2.073]){
    B(l+.142,2.215,h,r-.108,2.596,h+.048,fir);
    let j=0;
    for(let u=l+.264;u<r-.178;u+=.204,j++){
      if(h>2&&u>c+.185)break;
      if(h>1.5&&h<2&&j%4===0)continue;
      if(h<1.5&&u<c){
        for(let i=0;i<1+j%3;i++){
          const z0=h+.048+.068*i;
          rod(v(u,2.339,z0),v(u,2.339,z0+.071),.044,cream,9,.092);
        }
      }else{
        const color=j%2===0?paint.bottle:u<c?wall.ox:paint.indigo;
        const top=h+.23+.028*(j%3), d=2.327+.079*(j%2);
        pipe(u,d,h+.048,top,.062,color,8);
        rod(v(u,d,top),v(u,d,top+.043),.062,color,7,.023);
        pipe(u,d,top+.04,top+.104,.025,color,7);
        pipe(u,d,h+.093,h+.187,.064,paint.ivory,8);
      }
    }
  }
  for(const x of [c-.709,c+.702]){
    pipe(x,.973,z,1.013,.047,iron);
    pipe(x,.973,.954,1.029,.432,maple,14);
    pipe(x,.973,1.029,1.061,.204,cream,14);
    for(let k=0;k<6;k++){
      const a=k*Math.PI/3,u=x+.121*Math.cos(a),d=.973+.115*Math.sin(a);
      rod(v(u,d,1.061),v(u+.011,d,1.146),.054,paint.ivory,7,.019);
    }
    pipe(x,.973,1.053,1.108,.052,paint.maroon,9);
    for(const u of [x-.259,x+.257]){
      pipe(u,1.194,1.028,1.157,.052,cream,8);
      for(const a of [u-.161,u+.161]){
        B(a-.018,1.289,z,a+.022,1.338,.907,fir);
        B(a-.018,1.618,z,a+.022,1.665,1.354,fir);
      }
      B(u-.21,1.253,.863,u+.207,1.677,.943,paint.maroon);
      B(u-.184,1.604,1.008,u+.189,1.659,1.239,paint.maroon);
      B(u-.201,1.581,1.229,u+.203,1.679,1.355,fir);
    }
    pipe(x,.973,1.962,2.577,.012,iron);
    rod(v(x,.973,1.885),v(x,.973,2.126),.164,paint.maroon,9,.092);
    pipe(x,.973,1.851,1.912,.121,lit.gold,9);
    pipe(x,.973,1.812,1.858,.045,brass,7);
  }
}
export function workroom(l,r,z){
  const c=(l+r)/2;
  if(r-l<1.271)return;
  // Neutral atelier for 53. The municipal record places this bay
  // under a different mass than the address point in the tall building.
  B(l+.106,1.152,z,r-.117,1.905,.968,fir);
  B(l+.072,1.117,.964,r-.087,1.937,1.046,maple);
  // Forward-leaning drawing board on feet. No identity inferred.
  for(const [dx,w,h,m]of [[.478,.547,.712,paint.indigo],[1.212,.384,.481,paint.rose]]){
    const x=l+dx,b=1.064,t=b+h;
    for(const s of [-1,1]){
      const u=x+s*w*.39;
      rod(v(u,1.222,1.043),v(u,1.49,t+.033),.018,fir,5);
      rod(v(u,1.79,1.046),v(u,1.49,t+.033),.019,maple,5);
    }
    const p=(x,k,d=0)=>v(x,1.196+k*.262+d,b+k*h);
    const a=x-w*.5,e=x+w*.5;
    quad(p(a,0),p(e,0),p(e,1),p(a,1),paint.bronze);
    quad(p(a+.029,.046,-.004),p(e-.029,.046,-.004),p(e-.029,.954,-.004),p(a+.029,.954,-.004),cream);
    quad(p(x,.24,-.009),p(e-.073,.45,-.009),p(x,.81,-.009),p(a+.073,.45,-.009),m);
    B(a-.019,1.154,b-.019,e+.021,1.239,b+.021,fir);
  }
  const u=r-.631;
  pipe(u,1.398,1.045,1.217,.099,paint.bottle,9);
  for(let j=0;j<5;j++)rod(v(u,1.398,1.17),v(u-.116+j*.051,1.347+.029*(j%3),1.368+.036*(j%3)),.012,maple,5);
  for(const [k,h]of [1.286,1.724,2.101].entries()){
    B(l+.113,2.074,h,r-.128,2.573,h+.049,maple);
    for(let j=0;j<4-k;j++){
      const p=l+.37+j*.41+.218*k;
      const b=h+.049,t=b+.146+.04*((k+j)%3);
      if(j===0||k===2){
        for(let i=0;i<=k+1;i++){
          const q=b+i*.045;
          B(p-.113,2.172+.014*i,q,p+.127,2.427,q+.045,i%2?paint.maroon:cream);
        }
        continue;
      }
      pipe(p,2.314,b,t,.106,k===1?paint.indigo:wall.sand,8);
      rod(v(p,2.314,t),v(p,2.314,t+.067),.106,k===1?cream:wall.ox,8,.047);
    }
  }
  for(const u of [l+.15,r-.173])B(u-.032,2.162,z,u+.033,2.558,2.31,fir);
  for(const u of [c-.664,c+.591]){
    pipe(u,1.182,2.189,2.689,.015,iron,5);
    rod(v(u,1.182,2.049),v(u,1.182,2.229),.162,paint.bottle,9,.06);
    pipe(u,1.182,2.036,2.052,.136,lit.gold,9);
  }
}

// Pearl Harbor Gift Shop, 24. Photograph on p.112 of the HCD plan shows
// gold decals on black, a high pressed-metal head and a dark street light.
// The artwork and the workbench are interpretive, not reproduced designs.
export function pearl(l,r,z,t){
  const c=(l+r)/2;
  B(l+.065,.682,z,c+.219,1.338,.965,paint.ink);
  B(l+.037,.633,.952,c+.242,1.369,1.044,wall.honey);
  for(let j=0;j<9;j++){
    const a=l+.098+.147*j;
    B(a,.648,z+.039,a+.119,.692,.927,j%3?wall.brown:paint.bronze);
  }
  // Brass-framed flash pieces at three different depths.
  for(const [dx,y,h,w,m,k] of [[.446,.829,1.816,.546,paint.wine,0],[1.123,1.162,1.594,.451,paint.indigo,1],[1.669,2.422,2.311,.709,paint.bottle,2]]){
    const x=l+dx,b=k===2?1.318:1.046,mid=(h+b)*.5;
    B(x-w/2,y,b,x+w/2,y+.06,h,paint.charcoal);
    B(x-w/2+.033,y-.012,b+.033,x+w/2-.033,y,h-.033,brass);
    panel(x-w/2+.044,x+w/2-.044,y-.019,b+.044,h-.044,paint.ivory);
    if(k===1){
      for(const d of [-1,1])rod(v(x,y-.032,b+.16),v(x+d*.118,y-.032,h-.116),.019,m,5);
      ellipse(x,y-.047,mid,.111,.141,paint.gold,8);
    }else{
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3;
        ellipse(x+Math.cos(a)*w*.179,y-.029-.001*i,mid+.15*Math.sin(a),.122,.14,m,8);
      }
      ellipse(x,y-.038,mid,.117,.162,paint.gold,8);
    }
  }
  // Side partition, framed mirror, side table and adjustable brass lamp.
  B(r-.106,.933,z,r-.067,2.576,2.443,wall.brown);
  B(r-.189,1.327,1.113,r-.104,2.229,2.203,brass);
  B(r-.193,1.372,1.17,r-.187,2.183,2.142,paint.gray);
  B(c+.496,1.555,z,r-.123,2.411,1.011,paint.charcoal);
  B(c+.473,1.539,1.01,r-.091,2.422,1.061,cream);
  for(const h of [.586,.769,.946])B(c+.612,1.525,h,r-.228,1.58,h+.021,brass);
  pipe(r-.34,1.934,1.054,1.681,.018,brass,6);
  rod(v(r-.34,1.934,1.681),v(r-.621,1.658,1.874),.019,brass,6);
  rod(v(r-.621,1.658,1.874),v(r-.621,1.658,1.731),.047,paint.green,9,.129);
  pipe(r-.621,1.658,1.713,1.731,.115,lit.gold,9);
  for(const x of [l+.344,l+.737,l+1.344]){
    pipe(x,.648,t-.573,t-.027,.011,paint.charcoal,6);
    pipe(x,.648,t-.643,t-.569,.067,paint.bronze,8);
    pipe(x,.648,t-.658,t-.641,.061,lit.white,8);
  }
}

// Visible inner rooms only. Start beyond the existing fixed glazing and
// keep the entire public approach and the shop's hinged-leaf reveal free.
export function shopEntry({no,a,b,d,x},ceiling){
  const w=b-a;
  const settings={
    14:[paint.blue,.756,paint.gold],24:[paint.charcoal,.711,brass],
    40:[wall.brown,.969,paint.wine],46:[paint.bronze,.824,paint.ivory],
    53:[paint.green,.762,wall.honey],54:[paint.ink,.812,paint.red],
    60:[paint.indigo,.991,paint.violet],72:[wall.ox,.897,paint.cream],
    74:[paint.wine,.822,cream],76:[paint.red,.849,paint.bronze],
    78:[paint.bottle,.862,paint.gold],80:[wall.brown,.804,paint.ivory]
  }[no];
  if(!settings)return;
  const [trim,width,accent]=settings,food=['46','72','74','76','80'].includes(no);
  const f=no==='80'?1.164:d+1.463,left=x-width*.5,right=x+width*.5;
  // The architrave stands off a darker rear reveal. Open light over
  // a solid lower rail, with either a blind, folding grille or passage.
  for(const p of [left,right]){
    B(p-.034,f,.126,p+.031,f+.129,2.258,trim);
    B(p-.041,f-.012,.126,p+.038,f+.076,.294,accent);
  }
  B(left-.054,f-.021,2.19,right+.046,f+.137,2.284,trim);
  B(left+.029,f+.072,.143,right-.029,f+.133,.764,trim);
  B(left+.024,f+.038,.727,right-.024,f+.085,.802,accent);
  if(no==='60'||no==='24'){
    for(let j=0;j<7;j++){
      const u=left+.032+(width-.064)*j/7;
      B(u,f+.043+(j%2)*.043,.791,u+(width-.064)/7,f+.121,2.163,j%2?trim:accent);
    }
  }else if(food){
    B(left+.034,f+.076,1.728,right-.034,f+.114,1.774,trim);
    for(let j=0;j<3;j++){
      const p=left+.103+j*.141;
      B(p,f+.051,.799,p+.096,f+.123,.979+j*.058,j%2?paint.bronze:paint.cream);
    }
    B(left+.042,f+.055,1.712,right-.033,f+.105,1.728,lit.gold);
  }else{
    for(const p of [left+.157,right-.157])B(p-.016,f+.061,.802,p+.016,f+.104,2.189,trim);
    B(left+.027,f+.059,1.591,right-.024,f+.109,1.636,trim);
  }
  // Tangible scuff rails and a low mat behind the door, not on the step.
  const y=d+.212;
  B(a+.099,y,.117,b-.098,f-.113,.129,trim);
  for(const p of [a+.034,b-.034])B(p-.022,d+.073,.121,p+.022,f,.221,trim);
  for(const k of [0,1])B(a+.126,y+.053+k*.039,.129,b-.125,y+.069+k*.039,.135,accent);
  const m=(d+f)*.5;
  B(x-w*.231,m-.072,2.321,x+w*.231,m+.068,2.394,trim);
  B(x-w*.207,m-.057,2.31,x+w*.207,m+.047,2.321,food?lit.white:lit.gold);
  for(const p of [x-w*.172,x+w*.172])pipe(p,m,2.378,ceiling,.012,iron,5);
}
