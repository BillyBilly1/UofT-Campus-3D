// One Address 810714, 2809710, 12623421–25, 7796085–6 and City orthos.
// Positions identify the households, not the exact door axes. Front joinery,
// lanterns, room fittings and the service closures on Oxford are inferred.
import { B, v, rod, quad, panel, rail, stile, pipe, ellipse, arc, line, wall,
  paint, cream, brass, iron, zinc, ink, ash, slate, lead, deep, enamel,
  glass, shadow, satin, limestone, glow, lights, side, casing, under,
  stone, oak, fir, pull } from './detail.js';

const bronze = paint.bronze;
function stoneJamb(x,z,t,width,material,depth){
  const n = Math.ceil((t-z)/.332);
  for(let j=0;j<n;j++){
    const h=z+(t-z)*j/n;
    B(x-width,-depth,h,x+width,.038,h+(t-z)/n-.009,material);
    rail(x-width-.011,-depth-.017,h+.008,x+width+.011,.03,h+.032,material);
  }
  B(x-width-.032,-depth-.046,t-.081,x+width+.032,.03,t+.025,limestone);
  B(x-width-.051,-depth-.058,z,x+width+.051,.03,z+.176,stone);
}
function dentils(a,b,y,t,n,wood){
  const d=(b-a)/n;
  for(let k=0;k<n;k++){
    const x=a+d*(k+.5);
    B(x-.06,y,t-.12,x+.06,.032,t,wood);
    B(x-.046,y+.026,t-.163,x+.046,.031,t-.113,wood);
  }
}
function lantern(x,z,hook){
  B(x-.062,-.063,z-.163,x+.062,.026,z+.17,hook);
  rod(v(x,-.043,z+.138),v(x,-.218,z+.23),.016,hook,6);
  pipe(x,-.216,z-.122,z+.174,.081,glow,6);
  for(const h of [z-.149,z+.157])pipe(x,-.216,h,h+.041,.098,hook,6);
  for(const s of [-1,1])pipe(x+s*.061,-.269,z-.126,z+.181,.009,hook,5);
  pipe(x,-.216,z+.197,z+.236,.051,hook,6);
}
function slab(l,r,y,z,t,m,bevel){
  B(l,y,z,r,y+.087,t,m);
  casing(l+.048,r-.048,y-.003,z+.061,t-.055,bevel,.022);
  B(l+.083,y-.014,z+.103,r-.083,y+.004,t-.104,m);
}
function woodArch(x,z,r,wood){
  arc(x,-.123,z,r,.257,.051,wood,17);
  arc(x,-.125,z,r-.09,.204,.014,cream,15);
  for(const d of [-.61,-.32,0,.32,.61])
    rod(v(x,-.109,z),v(x+r*d,-.109,z+.206*Math.sqrt(1-d*d)),.012,wood,5);
}
// Each entrance has its own leaf section. All doors stay on the same jamb
// line as the plan. No false panes over a filled wall.
export function courtDoor(id,i,j,a,b,t,m,colour,no,porch){
  const glasgow=id===141101,coach=id===141166,low=id===141260,terrace=id===141162;
  if(!glasgow&&!coach&&!low&&!terrace)return false;
  const paneled=glasgow&&no==='26', fan=low&&no==='102', bay=terrace&&no==='146';
  const x=(a+b)*.5, r=Math.min((b-a)*.383,coach?.557:fan?.574:.533);
  const l=x-r,u=x+r, z=porch?.711:.309, top=Math.min(t-.272,z+(coach?2.648:fan?2.616:paneled?2.514:2.41));
  const d=porch?.328:.269,head=top-(fan?.422:coach?.511:paneled?.339:.304);
  panel(a,l,0,.027,t,m);panel(u,b,0,.027,t,m);
  panel(l,u,0,top,t,m);panel(l,u,0,.027,z,m);
  for(const p of [l,u])side(p,0,d+.09,z,top,coach?wall.brown:limestone, p === u);
  under(l,u,0,d+.11,top,limestone, true);
  B(l-.069,-.169,.073,u+.068,d+.13,z,stone);
  B(l-.083,-.197,z-.049,u+.084,d+.134,z+.008,limestone);
  rail(l-.072,-.208,z-.053,u+.071,-.139,z-.039,lead);
  for(const p of [l,u]){
    stile(p-.057,d-.081,z,p+.058,d+.096,top,colour);
    stile(p-.033,d-.098,z,p+.034,d-.042,top,coach?brass:colour);
  }
  const over=glasgow&&!paneled?1:coach?4:bay?3:2;
  lights(l+.023,u-.023,head,top,over,colour,d,.571);
  rail(l,d-.065,head-.056,u,d+.093,head+.041,colour);
  if(fan||coach){
    woodArch(x,head+.062,r-.043,coach?paint.ivory:bronze);
    for(const p of [l-.084,u+.084])stoneJamb(p,z,top,.081,coach?wall.rust:limestone,.114);
    B(l-.221,-.226,top,u+.221,.059,top+.139,limestone);
    B(l-.168,-.156,top+.138,u+.168,.034,top+.205,stone);
    if(coach)dentils(l-.093,u+.092,-.192,top+.017,7,cream);
  }else if(glasgow&&!paneled){
    for(const p of [l-.061,u+.061])stile(p-.051,-.082,z,p+.051,.012,top,paint.ivory);
    rail(l-.199,-.412,top-.015,u+.195,.02,top+.072,lead);
    for(const p of [l-.052,u+.052])rod(v(p,-.082,top-.321),v(p,-.371,top),.024,iron,6);
  }else{
    B(l-.12,-.127,top,u+.12,.033,top+.124,terrace?wall.brown:limestone);
    if(!porch)for(let k=0;k<11;k++){
      const p=l-.111+k*(u-l+.222)/11;
      rail(p,-.139,top+.012,p+(u-l+.222)/11-.008,-.067,top+.132,paneled?wall.rust:wall.honey);
    }
  }
  const left=l+.04,right=u-.04;
  const sill=z+(coach?.824:fan?1.03:paneled?1.322:bay?.46:.738);
  const tall=glasgow&&!paneled;
  if(tall||coach||bay)slab(left,right,d,z+.011,sill,colour,coach?brass:cream);
  else for(const k of [left,x])slab(k,k+r-.04,d,z+.011,sill,colour,fan?brass:bronze);
  const count=tall?1:paneled?3:fan?2:bay?1:2;
  lights(left,right,sill,head,count,colour,d,.727);
  rail(left,d-.034,sill-.034,right,d+.088,sill+.048,colour);
  if(coach||tall||bay){
    const n=coach?3:tall?4:2;
    for(let k=1;k<n;k++){
      const h=sill+(head-sill)*k/n;
      rail(left,d-.026,h-.019,right,d+.064,h+.017,colour);
    }
  }
  if(fan){
    arc(x,d-.047,(sill+head)/2,.241,.327,.013,brass,22,0,2*Math.PI);
    ellipse(x,d-.051,(sill+head)/2,.091,.142,brass,10);
  }
  if(bay||tall){
    for(const k of [left+.04,x+.041]){
      B(k,d+.271,z+.531,k+.343,d+.311,head-.188,ash);
      for(let h=sill+.101;h<head-.231;h+=.103)panel(k,k+.343,d+.263,h,h+.044,cream);
    }
  }
  rail(left,d-.017,z+.024,right,d+.024,z+.105,tall?zinc:brass);
  const lever=tall||coach?l+.088:u-.088;
  B(lever-.041,d-.055,z+.874,lever+.042,d+.029,z+1.164,coach?iron:brass);
  pull(lever,d-.052,z+.969,tall?zinc:brass,tall?.457:.176);
  ellipse(lever,d-.057,z+.931,.033,.033,ink,8);
  if(no){
    const transom=porch||paneled||bay, ax=transom?x:a+(l-a)*.478, y=transom?d-.111:-.056,h=transom?top-.158:1.69;
    const w=transom?.207:Math.min(.21,(l-a)*.354);
    B(ax-w,y,h-.113,ax+w,y+.064,h+.111,tall?paint.ivory:ink);
    line(no,ax,y-.009,h,2*w-.042,.132,tall?ink:cream);
    for(const p of [ax-w+.016,ax+w-.016])ellipse(p,y-.007,h,.014,.014,brass,5);
  }
  if(coach||paneled||low)lantern(u+.199,2.086,coach?iron:bronze);
  else if(!porch){
    const f=u+(b-u)*.52;
    B(f-.132,-.146,1.012,f+.132,.031,1.31,colour);
    B(f-.151,-.174,1.289,f+.151,.029,1.344,lead);
    panel(f-.092,f+.092,-.147,1.207,1.237,ink);
    B(f-.039,-.085,1.55,f+.039,.026,1.671,brass);
    ellipse(f,-.089,1.619,.034,.034,ink,9);
  }
  return true;
}

// East-facing side of Glasgow is flat-roofed. On Huron the 144–148
// roof and the two short projecting returns read as separate houses.
export function courtCourses(id,i,w,h){
  if(id===141101&&i===2){
    const split=w*.5;
    rail(0,-.145,h-.379,w,-.009,h-.244,wall.brown);
    rail(0,-.203,h-.244,w,.032,h-.171,stone);
    dentils(.084,w-.084,-.158,h-.377,24,wall.ox);
    for(const p of [.136,w-.157]){
      B(p-.074,-.114,.104,p+.073,.018,h-.153,wall.brown);
      B(p-.102,-.151,.119,p+.102,.038,.591,stone);
    }
    // Two blind parapet panels, deliberately below the roof flashing.
    for(const [a,b] of [[.391,split-.179],[split+.174,w-.393]]){
      panel(a,b,-.012,h-1.158,h-.627,wall.rust);
      casing(a,b,-.026,h-1.158,h-.627,wall.brown,.044);
      for(const y of [h-1.221,h-.637])B(a-.071,-.115,y,b+.059,.014,y+.083,wall.ox);
    }
  }else if(id===141166&&i===0){
    const y=h*.5+.109;
    // Do not run the foundation through the door opening.
    for(const [a,b] of [[.028,w*.3-.719],[w*.3+.719,w-.041]]){
      rail(a,-.135,.084,b,.017,.466,wall.brown);
      for(let p=a+.014;p<b-.034;p+=.49)B(p,-.151,.167,Math.min(p+.481,b),-.077,.42,wall.ox);
      rail(a,-.168,.419,b,.017,.493,wall.rust);
      rail(a,-.205,.481,b,.012,.562,stone);
      for(let x=a+.097;x<b-.089;x+=.151)B(x-.06,-.134,.559,x+.06,.025,.721,wall.rust);
    }
    for(const [a,b] of [[0,w*.801],[w*.801,w]]){
      rail(a,-.115,y-.115,b,.017,y-.036,wall.ox);
      rail(a,-.154,y-.038,b,.01,y+.039,stone);
      rail(a,-.101,y+.039,b,.014,y+.083,wall.brown);
    }
    for(const x of [.087,w*.401,w-.128]){
      B(x-.094,-.164,.518,x+.094,.016,h-.451,wall.ox);
      for(const k of [1.197,2.024,3.247,y+.183,h-.874])
        B(x-.113,-.193,k,x+.113,.023,k+.086,wall.rust);
    }
    for(const s of [-1,1])rod(v(3.486+s*3.307,-.186,h-.529),v(3.486,-.186,h+2.174),.066,cream,6);
  }else if(id===141162&&i===24){
    const p=w/8,y=h*.5+.109;
    for(const x of [3*p,5*p]){
      B(x-.127,-.167,.097,x+.127,.028,h-.084,wall.brown);
      for(const z of [.157,.36,y-.162,y+.053,h-.44])rail(x-.152,-.213,z,x+.152,.03,z+.11,limestone);
    }
    // Each head is returned to the brick division. No shared cap or
    // cornice spans the differently set back north end of the terrace.
    rail(0,-.161,y-.096,3*p,.015,y+.031,paint.ivory);
    dentils(.073,3*p-.069,-.129,y-.099,22,wall.ox);
    rail(3*p,-.145,y-.054,5*p,.018,y+.104,wall.brown);
    rail(5*p,-.114,y-.142,w,.016,y-.082,wall.sand);
    rail(5*p,-.162,y-.085,w,.016,y+.018,wall.rust);
    for(const [a,b,z,depth,trim] of [[0,3*p,h-.284,.254,wall.ox],[3*p,5*p,h-.375,.391,paint.ivory],[5*p,w,h-.253,.21,lead]]){
      rail(a,-depth,z,b,.174,z+.104,trim);
      rail(a,-depth-.031,z+.087,b,.144,z+.132,lead);
      for(let x=a+.253;x<b-.21;x+=.595){
        B(x-.062,-depth+.037,z-.121,x+.062,.016,z,trim);
        rod(v(x,-.024,z-.248),v(x,-depth+.097,z-.069),.042,trim,5);
      }
    }
  }else if(id===141260&&i===2){
    const half=w*.5;
    B(half-.123,-.141,.079,half+.113,.033,h-.088,wall.cream);
    for(const t of [.319,3.188,3.443,h-.461])
      rail(half-.158,-.196,t,half+.158,.03,t+.117,limestone);
    rail(0,-.143,h-.339,half,.022,h-.189,wall.sand);
    rail(half,-.311,h-.287,w,.012,h-.171,paint.spruce);
    dentils(half+.141,w-.141,-.254,h-.279,15,cream);
    // Splayed head and deep limestone base to 102. The second house has a
    // sash group and a stair under a hipped shelter.
    const x=half*.75;
    B(x-.887,-.13,.129,x+.888,.019,.48,wall.sand);
    B(x-.935,-.222,.469,x+.934,.019,.558,limestone);
    for(const q of [x-.856,x+.856])stoneJamb(q,.543,2.673,.059,wall.sand,.094);
    rail(x-.959,-.161,2.679,x+.957,.012,2.792,stone);
  }
}

export function courtBay(id,i,j,m,frame,form){
  if(id===141262)return i===7?[wall.pale,paint.black,j?'t':'w']:[wall.warm,cream,form];
  if(id===140880){
    if(i===59)return [wall.ox,paint.indigo,'t'];
    if(i===61||i===63)return [wall.warm,paint.ivory,form];
    if(i===55||i===51)return [wall.brick,paint.spruce,form];
  }
  // Changes of plot on Huron follow the wall returns. The individual
  // sashes and brick arches above the porches are interpretations.
  if(id===141238){
    if(i===10)return [m,j===1?paint.bottle:cream,j===1?'a':'t'];
    if(i===12)return [wall.clay,j?paint.bronze:cream,j?'w':'a'];
    if(i===16)return [j<2?wall.ox:wall.honey,j<2?cream:paint.spruce,['a','t','w','a'][j]];
  }
  if(id===141164&&i===7)return [m,frame,j?'a':'w'];
  if(id===141021&&i===4)return [m,frame,j?'w':'t'];
  if(id===140895){
    // The masonry steps change at the projecting party walls.
    // Land addresses do not establish paint or window subdivisions.
    if(i===18)return [j<2?wall.ox:wall.red,j<2?paint.bottle:cream,j<2?'a':'w'];
    if(i===20||i===22)return [wall.clay,i===20?oak:paint.ivory,i===20?'w':'t'];
    if(i===24)return [m,paint.indigo,'a'];
    if(i===26)return [wall.ox,j?cream:paint.charcoal,j===1?'t':'w'];
    if(i===30||i===32)return [wall.brown,paint.ivory,i===30?'t':'a'];
    if(i===34||i===36)return [wall.rust,i===34?paint.spruce:cream,i===34?'a':'w'];
  }
  if(id===141162){
    if(i===24){
      const finish=j<3?wall.rust:j<5?wall.sand:wall.brown;
      const trim=[paint.bottle,cream,paint.bronze,paint.maroon,paint.ivory,paint.ivory,paint.indigo,paint.indigo][j];
      return [finish,trim,['a','t','w','a','a','t','w','t'][j]];
    }
    if(i===30||i===26)return [wall.rose,paint.charcoal,'a'];
    if(i===32)return [wall.honey,paint.wine,'t'];
  }else if(id===141101)return [j===2?wall.brown:wall.clay,j===2?paint.ivory:j?iron:oak,form];
  else if(id===141260)return j<2?[wall.sand,j?oak:paint.maroon,'a']:[wall.ox,paint.spruce,j===2?'t':'w'];
  else if(id===141166)return [m,j===1?oak:paint.charcoal,j===1?'a':form];
  return [m,frame,form];
}

// Both Oxford insets are entirely surrounded except on the north. The
// orthophoto shows a continuous dark roof over the three abutting volumes.
// Model maintenance access, without claiming two independent street shops.
export function workshopWall(id,i,w,h){
  if(id===140469&&i===3){
    const x=w*.5;
    panel(0,w,0,.019,h,wall.grey);
    B(.082,-.159,.148,w-.083,.024,2.841,lead);
    for(const s of [-1,1]){
      const k=x+s*.548;
      B(k-.539,-.181,.199,k+.539,-.133,2.698,satin);
      panel(k-.417,k+.417,-.187,.696,2.398,deep);
      for(let j=0;j<21;j++){
        const z=.703+j*.078;
        quad(v(k-.417,-.222,z),v(k+.417,-.222,z),v(k+.417,-.188,z+.068),v(k-.417,-.188,z+.068),zinc);
      }
      B(k-.437,-.223,.618,k+.437,-.156,.692,iron);
      for(const j of [.387,1.416,2.401])pipe(k+s*.51,-.191,j,j+.139,.029,iron);
      pull(k-s*.479,-.19,1.054,iron,.254);
    }
    // A drained sill, not a covered shop window. Maintain a flat
    // approach across the grating in the paved service strip.
    under(.092,w-.093,-1.411,-.182,.159,stone);
    under(.213,w-.205,-1.337,-1.141,.163,ink);
    for(let k=0;k<21;k++){
      const u=.224+(w-.47)*k/21;
      under(u,u+.041,-1.333,-1.146,.166,zinc);
    }
    for(const u of [.12,w-.117])pipe(u,-.158,.171,2.766,.053,zinc,8);
    rail(.032,-.268,2.778,w-.034,.02,2.877,zinc);
    B(x-.264,-.153,3.017,x+.263,.013,3.187,ink);
    B(x-.214,-.157,3.056,x+.213,-.143,3.136,glow);
    rail(0,-.092,h-.12,w,.013,h,lead);
    return true;
  }
  if(id===140476&&i===9){
    panel(0,w,0,.01,.223,wall.brown);
    panel(0,w,0,2.846,h*.5,wall.ox);
    const edge=[0,.378,1.602,1.963,w-.434,w];
    for(const j of [0,2,4])panel(edge[j],edge[j+1],0,.222,2.848,wall.ox);
    for(const [a,b] of [[edge[1],edge[2]],[edge[3],edge[4]]]){
      for(const p of [a,b])side(p,0,.282,.223,2.846,wall.rust, p === b);
      under(a,b,0,.311,2.846,stone, true);
      rail(a-.037,-.077,.159,b+.027,.357,.257,stone);
      if(a<1){
        slab(a,b,.132,.256,1.076,paint.bronze,brass);
        lights(a,b,1.079,2.848,2,paint.bronze,.132,.73);
        rail(a,.072,2.324,b,.199,2.407,paint.bronze);
        pull(b-.108,.092,1.171,zinc,.441);
      }else{
        B(a,.117,.239,b,.238,.787,wall.brown);
        lights(a,b,.786,2.846,5,iron,.092,1.569);
        rail(a,.043,2.171,b,.163,2.236,iron);
        B(a+.224,.441,.762,b-.201,.989,1.112,oak);
        const c=(a+b)/2;
        // Offset drawing board, brush pots and stacked frames.
        for(const u of [c-.316,c+.316])rod(v(u,.553,1.113),v(u,.856,2.026),.023,oak,5);
        B(c-.471,.485,1.269,c+.466,.822,1.323,oak);
        quad(v(c-.357,.529,1.319),v(c+.365,.529,1.319),v(c+.365,.704,1.886),v(c-.357,.704,1.886),cream);
        for(const x of [a+.421,a+.81]){
          pipe(x,.637,1.112,1.29,.127,x-a>.63?lead:wall.sand,9);
          for(const n of [-1,0,1]){
            const z=1.553-.064*n;
            rod(v(x,.627,1.222),v(x+n*.124,.624,z),.014,oak,5);
            pipe(x+n*.124,.624,z-.013,z+.061,.023,wall.ox,6);
          }
        }
        for(let n=0;n<4;n++)B(b-1.079+n*.035,.538,1.113+n*.071,b-.271,.973,1.175+n*.071,n%2?oak:cream);
      }
    }
    rail(.014,-.538,2.879,w-.017,.087,3.016,lead);
    for(const p of [.322,1.78,w-.537])rod(v(p,-.46,2.983),v(p,-.013,3.512),.026,zinc,5);
    rail(0,-.106,h*.5-.102,w,.071,h*.5+.031,wall.brown);
    panel(0,w,0,h*.5,4.803,wall.ox);panel(0,w,0,6.96,h,wall.ox);
    for(const [a,b] of [[0,.556],[2.98,3.612],[w-.51,w]])panel(a,b,0,4.803,6.96,wall.ox);
    for(const [a,b] of [[.556,2.98],[3.612,w-.51]]){
      lights(a,b,4.803,6.96,3,iron,.014,.913);
      rail(a-.131,-.145,4.705,b+.139,.103,4.827,limestone);
      rail(a,.025,6.36,b,.129,6.422,iron);
      if(a<1){
        B(a+.147,.319,4.847,b-.13,.825,5.138,oak);
        for(let k=0;k<8;k++){
          const x=a+.233+k*.214;
          B(x,.378,5.139,x+.104,.527,5.429+.097*(k%3),[cream,slate,wall.rust][k%3]);
        }
      }else{
        for(let k=0;k<7;k++){
          const x=b-.126-k*.119;
          panel(x-.121,x,.413+.034*(k%2),4.874,6.901,k%2?cream:ash);
        }
        B(a+.329,.387,4.849,a+1.162,.813,5.141,iron);
        pipe(a+.609,.556,5.142,5.711,.027,brass,6);
        pipe(a+.609,.556,5.657,5.824,.167,glow,9);
      }
    }
    rail(0,-.134,h-.181,w,.09,h,lead);
    return true;
  }
  return false;
}
