import {fitRoom} from './parcel-interiors.js';
// Kensington Market HCD, Appendix D pp.164–165. Opening positions
// interpreted from the two street views, City roof breaks and the six
// address points. No.22 and the back of No.17 are less well documented.
import {B,M,v,rod,arc,quad,tri,panel,lights,casing,line,cream,limestone,lead,
  iron,ink,zinc,stone,oak,brass,glow,paint,wall,slate,ash,pipe,pair,side} from './detail.js';
import {gable} from './market-houses.js';
import {sash} from './upper.js';

const ox=new M(0x9c4236,.0215), course=new M(0x7f3227,.0215),
  putty=new M(0xc3b5a0,.0214), moss=new M(0xb6ac81,.0214),
  plaster=new M(0xefe3cb,.0214), tile=new M(0xa34435,.26);

// Each reveal has a separate head, sill and inner storm sash. The low
// rail is deliberately behind the glass, unlike the porch fretwork.
function casement(a,b,z,h,m,t,style,blind){
  const x=(a+b)*.5;
  sash(a,b,z,h,m,style,t,limestone);
  const r=Math.min((b-a)*(style==='t'?.379:.291),style==='t'?1.118:.761);
  const lo=z+(h-z)*.218,hi=h-(h-z)*.162-(style==='a'?.216:0);
  B(x-r-.068,-.116,lo-.151,x+r+.068,.032,lo-.088,stone);
  if(blind){
    for(let k=0;k<blind;k++)B(x-r+.036,.228,hi-.132-.086*k,x+r-.036,.271,hi-.067-.086*k,putty);
  }else{
    for(const s of pair)for(let k=0;k<3;k++){
      const a=x+s*(r-.078-.044*k);
      B(a-.028,.236+.029*(k%2),lo+.062,a+.028,.291+.029*(k%2),hi-.071,plaster);
    }
  }
  if(style==='a'){
    arc(x,-.062,hi,r+.074,.294,.049,course,15);
    for(let j=-5;j<=5;j++){
      const ang=j*.258,at=f=>v(x+Math.sin(ang)*(r+.031+f),-.094,hi+Math.cos(ang)*(.243+f));
      rod(at(.01),at(.153),.018,putty,4);
    }
  }
}
function post(x,y,z,h,t){
  B(x-.077,y-.077,z,x+.077,y+.077,h,t);
  for(const q of [z+.077,z+.379,h-.266,h-.154,h-.092])
    B(x-.112,y-.109,q,x+.109,y+.107,q+.053,t);
  for(const s of pair)rod(v(x,y,h-.496),v(x+s*.394,y,h-.087),.044,t,6);
}
function canopy(l,r,h,d,t,cap,spacing=.243){
  B(l,-d,h,r,.022,h+.151,cap);
  B(l,-d-.027,h-.134,r,-d+.117,h+.021,t);
  B(l-.041,-d-.079,h+.023,r+.051,-d+.012,h+.076,lead);
  for(let x=l+.108;x<r-.1;x+=spacing)B(x-.039,-d-.058,h-.189,x+.042,-d+.026,h-.089,t);
}
function verge(x,z,r,rise,d,t){
  for(const s of pair){
    const at=(k,y)=>v(x+s*r*k,-d,z+rise*(1-k)-y);
    rod(at(.019,.103),at(.99,.116),.056,t,6);
    for(let j=0;j<6;j++){
      const k=.148+j*.097;
      rod(at(k,.113),at(k+.046,.208),.018,t,5);
      rod(at(k+.046,.208),at(k+.091,.114),.018,t,5);
    }
  }
  rod(v(x,-d,z+rise-.41),v(x,-d,z+rise+.144),.036,t,7);
}
function porchLight(x,d,t){
  B(x-.073,-d,t-.076,x+.073,.024,t+.083,ink);
  B(x-.047,-d-.066,t-.052,x+.045,-d,t+.059,glow);
}
function paired(i,w,h,door){
  const mid=h*.509;
  if(i===21||i===5){
    const x=w*.5;
    // The outer gables, not the central porch roof, carry the attic lights.
    for(const z of [.033,mid]){
      const hi=z<1?mid:h;
      casement(.043,w-.043,z,hi,ox,cream,z<1?'w':'a',i===21?(z<1?5:9):0);
      for(const a of [0,w-.165]){
        B(a,-.127,z,a+.162,.061,hi,course);
        for(let j=1;j<7;j++)B(a-.023,-.157,z+j*.474,a+.194,-.058,z+j*.474+.092,ox);
      }
      B(0,-.149,hi-.16,w,.029,hi-.071,course);
      for(let p=.177;p<w-.045;p+=.269)B(p-.042,-.181,hi-.26,p+.072,.022,hi-.144,ox);
    }
    const e=h-.332,r=w*.5+.056;
    gable(x,e,r,2.299,4.656,-.153,ox,cream,slate,.259,true);
    verge(x,e,r,2.299,.322,cream);
    B(0,-.221,.039,w,.074,.493,stone);
    if(i===21){
      B(.031,-.402,.052,w-.012,-.183,.664,putty);
      for(let x=.117;x<w-.064;x+=.161)B(x,-.394,.661,x+.028,-.351,1.407,cream);
      B(.102,-.419,1.354,w-.051,-.312,1.437,cream);
    }else for(let j=0;j<5;j++)B(x-.411,-.279,.087+j*.059,x+.434,-.224,.119+j*.059,lead);
    return true;
  }
  if(i>=1&&i<=4){
    if(i===2||i===3){
      const t=i===2?paint.cream:paint.wine;
      door(0,w,.031,mid,ox,t,i===2?'20':'18','d');
      casement(0,w,mid,h,ox,cream,'a',i===2?7:0);
      arc(w*.5,-.101,2.682,.61,.239,.046,course,15);
      porchLight(i===2?.219:w-.182,.144,2.327);
      for(const k of pair)B(w*.5+k*.584-.046,-.128,.356,w*.5+k*.584+.048,.021,2.68,course);
      B(w*.5-.541,-.331,.019,w*.5+.54,-.141,.167,stone);
    }else{
      panel(0,w,0,.034,mid,ox);
      casement(.016,w-.016,mid,h,ox,cream,'w',0);
    }
    canopy(0,w,3.06,.791,cream,lead);
    for(let x=.112;x<w-.057;x+=.126)B(x,-.774,2.692,x+.024,-.743,2.954,cream);
    B(0,-.786,2.66,w,-.727,2.714,cream);
    if(i!==3)post(i===1?.164:w-.166,-.687,.155,2.916,cream);
    if(i===4)pipe(w-.083,-.164,.137,h,.048,lead,7);
    return true;
  }
  return false;
}
function single(i,w,h,door){
  const mid=h*.478;
  if(i>=1&&i<=5){
    if(i===1){
      door(0,w,.029,mid,course,cream,'22','d');
      canopy(.021,w,2.969,.779,cream,lead);
      B(.029,-.104,1.043,.209,.013,1.363,ink);
      for(let k=0;k<4;k++)B(.062,-.117,1.177+k*.043,.184,-.104,1.187+k*.043,brass);
      porchLight(w-.138,.117,2.146);
    }else casement(0,w,.027,mid,course,cream,i===3?'t':'w',i===3?7:0);
    casement(0,w,mid,h,course,cream,i===3?'a':'w',i===2?6:0);
    B(0,-.052,mid-.242,w,.067,mid-.133,limestone);
    B(0,-.095,h-.296,w,.098,h-.156,cream);
    if(i===3){
      gable(w*.5,h-.226,1.842,1.812,4.393,-.167,course,plaster,slate,.268);
      verge(w*.5,h-.226,1.842,1.812,.309,cream);
      B(.032,-.22,.117,w-.023,-.041,.446,stone);
    }
    if(i===5)pipe(w-.154,-.178,.17,h,.052,zinc,8);
    return true;
  }
  if(i===0||i===6){
    const cuts=i===0?[0,4.004,6.166,9.882,12.344,w]:[0,3.281,5.006,8.734,10.77,13.008,w];
    for(let j=1;j<cuts.length;j++){
      const a=cuts[j-1],b=cuts[j];
      if(j===2||j===4||i===6&&j===5){
        casement(a,b,.03,mid,course,cream,'w',6);
        casement(a,b,mid,h,course,cream,'a',0);
      }else panel(a,b,0,.03,h,course);
      B(a,-.071,.065,b,.091,.478,stone);
      B(a,-.146,h-.188,b,.054,h-.044,cream);
    }
    const x=i===6?1.311:w-1.317;
    pipe(x,-.095,.172,h,.048,lead,7);
    for(let z=.574;z<h;z+=1.398)B(x-.096,-.169,z,x+.094,.028,z+.049,zinc);
    return true;
  }
  return false;
}
function row(i,w,h,door){
  if(![0,2,4,44].includes(i))return false;
  const bays=i===44?[
    [0,5.393,'7',plaster,ink,false],[5.393,10.523,'9',moss,iron,false],[10.523,w,'11',plaster,cream,true]
  ]:i===4?[[0,5.448,'15',ox,cream,true],[5.448,w,'17',course,paint.wine,false]]:
    [[0,w,'13',wall.rust,paint.bottle,false]];
  if(i===2){
    casement(.007,w-.007,.04,2.918,wall.rust,cream,'w',4);
    casement(.007,w-.007,2.918,h,wall.rust,cream,'w',0);
    return true;
  }
  for(const [a,b,no,m,t,rev] of bays){
    const base=2.879,cut=(a+b)*.5;
    const l=rev?cut:a,r=rev?b:cut,p=rev?a:cut,q=rev?cut:b;
    const trim=no==='9'?plaster:t;
    door(l,r,.027,base,no==='7'?putty:m,t,no,'d');
    casement(p,q,.027,base,no==='9'?ox:m,trim,no==='13'?'w':'t',no==='7'?0:no==='15'?8:4);
    const size=no==='13'?Math.min((q-p)*.291,.761):Math.min((q-p)*.379,1.118);
    fitRoom(({'7':'P','9':'B','11':'S','13':'L','15':'D','17':'C'})[no],
      (p+q)/2-size,(p+q)/2+size,.027+(base-.027)*.218,base-(base-.027)*.162,Math.min(1.33,size*1.51),no==='11'||no==='15');
    if(no==='7'||no==='11'||no==='9'){
      const c=(p+q)*.5;
      casement(l,r,base,h,m,t,no==='9'?'a':'w',no==='11'?5:0);
      casement(p,q,base,h,m,t,no==='11'?'w':'a',no==='9'?3:0);
      gable(c,h-.198,1.589,1.874,3.623,-.136,m,t,slate,.146);
      if(no==='9')verge(c,h-.198,1.589,1.874,.301,plaster);
    }else{
      casement(a,b,base,h,m,trim,no==='15'?'a':'t',no==='13'?7:0);
      if(no!=='13'){
        gable((a+b)*.5,h-.224,1.679,no==='15'?2.01:1.741,3.431,-.213,m,cream,no==='17'?tile:slate,.237,true);
        if(no==='15')verge((a+b)*.5,h-.224,1.679,2.01,.388,plaster);
      }
    }
    const d=no==='7'?1.201:no==='9'?.987:no==='13'?.712:.881;
    canopy(a,b,base,d,trim,no==='17'?tile:lead,no==='9'?.386:no==='11'?.527:.243);
    if(no==='11'||no==='17'){
      for(const s of pair){
        const u=s<0?a+.151:b-.151;
        rod(v(u,.109-d,base-.754),v(u+s*-.562,.109-d,base-.156),.037,trim,6);
        rod(v(u,.109-d,base-.632),v(u,-.051,base-.15),.034,trim,6);
      }
    }
    for(const u of [a+.148,b-.148])post(u,.103-d,.151,base-.103,no==='9'?moss:trim);
    if(no==='7'){
      for(let u=a+.036;u<b;u+=.137)B(u,-d,base+.147,u+.027,-d+.034,base+1.076,iron);
      for(const z of [base+.223,base+1.025])B(a,-d-.039,z,b,-d+.062,z+.059,cream);
    }
    if(no==='9'||no==='11'){
      for(let u=a+.43;u<b-.236;u+=.359)arc(u,.04-d,base-.287,.163,.112,.022,plaster,7);
      B(a+.235,-d,base-.317,b-.21,.089-d,base-.266,cream);
    }
    if(no==='15')for(const x of [a+.31,b-.319])
      for(let j=0;j<14;j++)B(x-.114,-.099,base+j*.152,x+.114,.018,base+.071+j*.152,wall.sand);
    if(no==='17')pipe(b-.204,-.153,.162,h,.048,zinc,8);
  }
  return true;
}
export function oxfordWall(id,i,w,h,door){
  if(id===140196)return paired(i,w,h,door);
  if(id===140460)return single(i,w,h,door);
  if(id===140124)return row(i,w,h,door);
  return false;
}
