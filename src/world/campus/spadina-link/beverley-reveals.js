// Interpreted joinery within the measured portals. Door stops, pull
// locations, stair runs and handrail envelopes stay on beverley-plan.
// A common original construction survives on several semi-detached
// pairs. Distinguish repairs, leadwork and the rooms behind the glass.
import {v,B,quad,side,under,rod,pipe,arc,ellipse,panel,wall,paint,ash,stone,slate,brass,
  iron,cream,zinc,limestone,maple,glow,fir,glass} from './detail.js';

const {bottle,ivory,indigo,maroon,spruce}=paint;
const profiles={
  // Paired openings and single broad upper door lights at 145/147
  // follow K. Taylor's April 2015 photograph. Interiors are inferred.
  141293:{147:['arches',maroon],145:['arches',maroon]},
  141271:{52:['arches',ivory],50:['arches',ivory]},
  // South side of D'Arcy. The middle light at 71 has cut-glass corners.
  141294:{69:['shed',bottle],71:['stone',maroon],73:['gable',ivory]},
  140966:{37:['lintel',indigo],39:['shed',fir]},
  140947:{46:['lintel',spruce]},
  // Beverley. Deep fanlights face one another at the shared stoops.
  141020:{151:['arches',bottle],149:['lintel',maple]},
  141019:{155:['gable',fir],153:['stone',ivory]},
  140911:{161:['lintel',maroon],163:['stone',spruce]},
  141112:{176:['arches',maroon]},
  140967:{82:['shed',indigo],80:['gable',indigo]},
  141227:{70:['stone',ivory]},
  141034:{178:['arches',indigo],180:['stone',fir]},
  // Baldwin, both sides of the lane.
  141268:{95:['gable',spruce],97:['lintel',maroon]},
  141265:{87:['stone',iron],89:['shed',bottle],91:['gable',slate],93:['stone',fir]},
  141043:{83:['arches',cream],85:['lintel',indigo]},
  141266:{75:['shed',ivory],77:['arches',ivory],79:['stone',fir],81:['shed',ivory]},
  141025:{65:['shed',maroon],67:['lintel',iron]},
  140924:{90:['lintel',slate],88:['shed',ivory],86:['stone',bottle],84:['gable',maroon]},
  141226:{78:['stone',spruce],76:['gable',fir]},
  141228:{74:['lintel',maroon],72:['lintel',maroon]},
};
export const revealAt=p=>profiles[p.id]?.[p.no];
// Inner vestibules are interpretations. Stay behind the existing entrance
// line, including the paired panic bars on the school doors.
function lobby({id,l,r,s:x,h,d},top){
  const school=id===141233, church=id===141273, condo=id===140885;
  const y=d+(school?1.245:church?1.111:condo?1.284:1.186);
  const finish=school?indigo:church?fir:condo?slate:spruce;
  const half=school?.958:church?1.025:condo?.839:.479;
  const a=x-half,b=x+half;
  // The glazed inner leaf has a vestibule beyond, including a threshold,
  // opaque kickplate, transom soffit, an offset pull and a smaller sidelight.
  const cap=Math.min(top-.097,h+2.227);
  if(school){
    // The visible back was just 35 cm beyond the second glass leaf.
    // Extend the lobby within 141233. Cabinetry is interpretive and
    // there is no invented opacity or emblem on either glazed door.
    const back=d+4.026;
    under(l,r,-.007,back,h-.011,ash);
    under(l,r,-.007,back,top,cream,true);
    side(l,-.007,back,h-.011,top,wall.sand);
    side(r,-.007,back,h-.011,top,paint.ivory,true);
    panel(l,r,back,h-.011,top,wall.rust);
    B(x-.736,back-.183,h-.012,x+.447,back,top-.551,indigo);
    panel(x-.641,x+.354,back-.189,h+.947,top-.709,slate);
    B(x-.609,back-.235,h+.996,x+.352,back-.188,h+1.054,zinc);
    for(const k of [0,1,2]){
      const u=r-.306-.294*k;
      B(u,back-.451,h,u+.279,back-.034,h+1.964,k===1?bottle:spruce);
      B(u+.041,back-.483,h+.896,u+.069,back-.444,h+1.013,zinc);
      for(let j=0;j<4;j++)panel(u+.046,u+.232,back-.458,h+1.642+j*.046,h+1.656+j*.046,slate);
    }
    B(l+.034,y+.571,h,l+.456,back-.192,h+.434,maple);
    B(l+.018,y+.521,h+.411,l+.531,back-.127,h+.509,fir);
    for(const k of [y+.385,y+1.603])B(l+.226,k,top-.077,r-.217,k+.146,top,glow);
  }else if(church){
    // Fit the community hall behind the second pair of glazed doors.
    // Room depth and furnishings are estimates, not a survey of the church.
    const back=d+4.438;
    under(l,r,-.002,back,h-.007,stone);
    under(l,r,-.002,back,top,ivory,true);
    side(l,-.002,back,h-.008,top,wall.cream);
    side(r,-.002,back,h-.008,top,limestone,true);
    panel(l,r,back,h-.008,top,wall.pale);
    // Timber doors beyond the vestibule. A lower panel catches the floor
    // light while the upper side panels and head remain a contrasting oak.
    const p=x-.558,q=x+1.116;
    for(const u of [p,(p+q)/2]){
      B(u,back-.136,h,u+.829,back-.015,h+2.189,fir);
      for(const z of [.126,1.087])panel(u+.081,u+.748,back-.142,h+z,h+z+.871,maple);
      B(u+.091,back-.196,h+.902,u+.722,back-.128,h+.972,brass);
    }
    for(const u of [p-.098,q-.007])B(u,back-.151,h,u+.105,back-.015,h+2.291,iron);
    B(p-.097,back-.149,h+2.19,q+.097,back-.019,h+2.291,iron);
    for(let j=0;j<3;j++)B(l+.076,y+.181+j*.93,h,l+.558,y+.949+j*.93,h+.43,maple);
    B(l+.037,y+.129,h+.411,l+.631,back-.309,h+.511,spruce);
    for(const u of [x-.841,x+.871]){
      B(u-.06,y+.814,top-.113,u+.063,back-.296,top-.046,brass);
      B(u-.047,y+.843,top-.133,u+.053,back-.327,top-.104,glow);
    }
    for(let j=0;j<4;j++){
      const v=y+.278+j*.671;
      under(l+.729,r-.583,v,v+.653,h-.002,j%2?ash:limestone);
    }
  }else panel(l+.037,r-.037,d+1.593,h+.032,top-.024,limestone);
  B(l,y-.081,h,r,y+.057,h+.045,ash);
  B(l,y,h+.039,r,y+.063,h+.326,finish);
  B(l,y,cap-.053,r,y+.083,top,finish);
  panel(l+.046,r-.046,y+.046,h+.317,cap-.044,glass);
  for(const u of [l+.04,a,...(half>.8?[x]:[]),b,r-.04])
    B(u-.039,y-.024,h+.162,u+.039,y+.083,cap,finish);
  for(const [u,v] of half>.8?[[a,x],[x,b]]:[[a,b]]){
    B(u,y-.026,h+.867,v,y+.043,h+.94,zinc);
    const q=u===x?u+.133:v-.133;
    pipe(q,y-.092,h+.837,h+1.301,.017,brass,7);
    for(const z of [h+.902,h+1.238])B(q-.017,y-.093,z-.021,q+.017,y+.042,z+.022,brass);
  }
  for(const q of [l,r-.047])B(q,d+.057,h,q+.047,y,h+.145,finish);
  if(church){
    B(l+.064,y-.119,h+.926,a-.052,y+.018,h+1.846,maple);
    panel(l+.086,a-.076,y-.126,h+.958,h+1.812,fir);
    for(const [u,z,w,t,m]of [[l+.128,1.451,.191,.301,cream],[l+.368,1.354,.153,.337,paint.ivory],[l+.217,1.075,.242,.241,ash]])
      panel(u,u+w,y-.134,h+z,h+z+t,m);
    for(const u of [l+.367,r-.367]){
      pipe(u,d+.521,top-.468,top,.012,brass,6);
      pipe(u,d+.521,top-.569,top-.416,.123,glow,9);
      pipe(u,d+.521,top-.424,top-.39,.139,brass,9);
    }
  }else if(school){
    for(const u of [x-.729,x+.729]){
      B(u-.499,d+.088,h+.934,u+.499,d+.146,h+1.028,zinc);
      for(const q of [u-.467,u+.467])B(q-.042,d-.026,h+.849,q+.042,d+.135,h+1.036,iron);
      B(u-.614,d+.421,top-.085,u+.614,d+.844,top-.027,glow);
      B(u-.645,d+.391,top-.054,u+.645,d+.878,top,zinc);
    }
    B(r-.267,d-.064,h+1.079,r-.146,d+.091,h+1.308,brass);
  }else if(condo){
    B(r-.173,d+.098,h,r,y-.046,h+1.476,slate);
    B(r-.208,d+.076,h+1.149,r-.035,d+.152,h+1.462,zinc);
    panel(r-.191,r-.048,d+.072,h+1.342,h+1.43,glow);
    for(const u of [r-.162,r-.12,r-.078]) for(const z of [1.193,1.246,1.299])
      B(u-.012,d+.061,h+z-.012,u+.012,d+.08,h+z+.012,iron);
    for(const u of [x-.706,x,x+.706])pipe(u,d+.619,top-.086,top,.141,glow,10);
    B(l+.038,d+.166,h-.004,r-.212,y-.104,h+.018,slate);
  }else{
    for(const q of [l+.105,r-.105]){
      B(q-.071,d+.086,h,q+.071,y,h+.817,stone);
      B(q-.08,d+.065,h+.784,q+.08,y,h+.857,limestone);
    }
    for(const p of [.112,.492,.867]) B(l+.216,d+p,top-.059,r-.216,d+p+.116,top,glow);
    B(a+.107,y-.062,h+.351,b-.107,y,h+.809,maple);
  }
}
function pair157({no,l,r,s:x,h,d},top){
  const first=no==='157A',m=first?maple:brass;
  const y=d-.105;
  // Preserve the original dark finish, cut back the shadow with raised
  // beads on 157A and a narrow central letter slot and lock plate on 157.
  if(first){
    for(const q of [l+.148,l+.539,r-.143])B(q-.017,y,h+.235,q+.017,d-.076,h+1.034,maple);
    for(const z of [.217,1.017])B(l+.128,y,h+z,r-.128,d-.076,h+z+.032,maple);
    for(const z of [1.326,1.672,2.012])B(l+.127,d-.079,h+z,r-.129,d-.001,h+z+.024,cream);
    B(r-.313,d+.877,h,r,d+1.606,h+1.818,fir);
    for(const z of [1.12,1.36,1.56]) B(r-.276,d+.849,h+z,r-.045,d+.877,h+z+.025,brass);
  }else{
    B(x-.138,y,h+.669,x+.178,d-.078,h+.771,brass);
    panel(x-.112,x+.155,y-.005,h+.699,h+.739,slate);
    B(l+.287,y,h+.778,l+.399,d-.078,h+1.258,iron);
    ellipse(l+.342,y-.005,h+.901,.036,.036,brass,9);
    for(const z of [1.155,2.097])B(l+.09,y,h+z,r-.097,d-.032,h+z+.039,maple);
    for(let i=0;i<6;i++) {
      const q=l+.086+i*.151;
      B(q,d+1.219+i%2*.041,h+1.03,q+.154,d+1.347,top-.023,i%2?limestone:cream);
    }
    B(l+.061,d+1.296,top-.064,r-.061,d+1.606,top,fir);
  }
  for(const q of [l+.038,r-.046])B(q-.017,-.056,h,q+.017,d-.027,top,m);
  B(l+.053,d+1.575,h+.618,r-.043,d+1.601,top-.053,first?limestone:ash);
  B(x-.128,d+.566,top-.107,x+.128,d+.727,top,glow);
}
export function entryDetail(p,head){
  if(p.id===141011)return pair157(p,head);
  if(!p.panelled)return lobby(p,head);
  const {id,no,s:x,l,r,h,d,landing,n}=p;
  const profile=revealAt(p);
  if(!profile)return;
  const [,finish]=profile;
  const y=d-.032;
  const a=h+1.151,b=head-.273;
  const bar=(x0,z0,x1,z1,m=brass)=>rod(v(x0,y,z0),v(x1,y,z1),.012,m,5);
  function diamond(t,z,u,w,m){
    const pts=[[t-u,z],[t,z+w],[t+u,z],[t,z-w],[t-u,z]];
    for(let i=0;i<4;i++)bar(...pts[i],...pts[i+1],m);
    ellipse(t,y-.007,z,.074,.092,m,8);
  }
  function fan(radius,rise,m,count){
    const z=b-rise-.046;
    arc(x,y,z,radius,rise,.017,m,14);
    for(let i=1;i<count;i++){
      const t=i*Math.PI/count;
      bar(x,z,x+radius*Math.cos(t),z+rise*Math.sin(t),m);
    }
    bar(x-radius,z,x+radius,z,m);
  }
  function course(z,m,depth){
    B(l-.093,-depth,z,r+.091,.037,z+.081,m);
    for(const u of [l-.054,r+.057])B(u-.064,-depth-.042,z-.087,u+.065,-.008,z+.053,m);
  }
  function clock(m){
    const z=h+1.718;
    B(x-.187,d+1.371,z-.547,x+.179,d+1.591,z+.39,m);
    ellipse(x,d+1.36,z+.184,.276,.276,ivory,14);
    rod(v(x,d+1.34,z+.181),v(x-.061,d+1.34,z+.252),.011,iron,4);
    rod(v(x,d+1.34,z+.181),v(x+.081,d+1.34,z+.172),.008,iron,4);
    panel(x-.086,x+.086,d+1.352,z-.49,z-.008,ash);
    pipe(x,d+1.326,z-.402,z-.021,.008,brass,5);
    ellipse(x,d+1.316,z-.387,.077,.089,brass,9);
  }
  function shade(u,z,m){
    pipe(u,d+.794,h+.045,z,.022,brass,6);
    rod(v(u,d+.794,z-.114),v(u,d+.794,z+.161),.176,m,10,.096);
    pipe(u,d+.794,z-.12,z-.093,.163,glow,9);
  }
  function bookcase(x0,w,levels,m){
    B(x0,d+1.317,h+.029,x0+w,d+1.589,h+1.183+.353*levels,m);
    for(let j=0;j<levels;j++){
      const z=h+1.176+j*.351;
      B(x0,d+1.03,z,x0+w,d+1.331,z+.033,maple);
      for(let i=0;i<6;i++){
        const k=x0+.031+(w-.081)*i/6;
        B(k,d+1.074+(i%2)*.025,z+.034,k+w*.119,d+1.311,z+[.253,.301,.198,.266,.212,.306][(i+2*j)%6],
          [wall.ox,cream,indigo,bottle,ash,fir][(i+j)%6]);
      }
    }
  }
  function lantern(u,z,m){
    B(u-.051,-.102,z-.125,u+.053,.032,z+.142,m);
    rod(v(u,-.031,z+.091),v(u,-.247,z+.194),.019,m,6);
    pipe(u,-.241,z-.098,z+.121,.081,glow,6);
    for(const q of [-.123,.119])pipe(u,-.241,z+q,z+q+.039,.106,m,6);
    rod(v(u,-.241,z+.147),v(u,-.241,z+.236),.117,m,6,.013);
  }
  // The rail inserts sit within the occupied 76 mm handrail strip.
  function scroll(dx,count,m){
    const u=x+dx*((r-l)/2+.105);
    for(let j=0;j<count;j++){
      const q=-landing*(j+.5)/count,t=h+.502;
      const at=k=>v(u,q+(.367*landing/count)*Math.cos(k),t+.21*Math.sin(k));
      for(let k=0;k<12;k++)rod(at(k*Math.PI/6),at((k+1)*Math.PI/6),.011,m,4);
      rod(v(u,q,t-.348),v(u,q,t+.389),.012,m,5);
    }
  }
  function copperHood(z,run){
    for(let j=0;j<7;j++){
      const at=(u,k)=>v(u,-.042-run*Math.cos(k*.195),z+.227*Math.sin(k*.195));
      quad(at(l-.161,j),at(r+.161,j),at(r+.161,j+1),at(l-.161,j+1),spruce);
      if(j%2===0)rod(at(l-.16,j),at(r+.16,j),.013,zinc,5);
    }
  }
  // Traverse the inclined portions along the same string as the
  // structural rail. The wrought inserts do not widen the stop.
  function string(off,pattern,m){
    if(n<2)return;
    const u=x+off*((r-l)/2+.105),lead=-p.out+.052;
    const at=(q,k)=>v(u,lead+q*(-landing-lead),.294+(h-.294)*q+k);
    const count=pattern==='turned'?2*n:n;
    for(let j=0;j<count;j++){
      const a=j/count,b=(j+1)/count,c=(a+b)/2;
      if(pattern==='cross'){
        rod(at(a,.193),at(b,.847),.012,m,5);
        rod(at(a,.847),at(b,.193),.012,m,5);
      }else if(pattern==='diamond'){
        for(const q of [a,b]){
          rod(at(q,.533),at(c,.207),.014,m,5);
          rod(at(q,.533),at(c,.816),.014,m,5);
        }
      }else{
        rod(at(c,.177),at(c,.876),.016,m,6);
        for(const k of [.33,.719])rod(at(c,k),at(c,k+.047),.032,m,6);
      }
    }
  }
  if(id===141294){
    if(no==='69')string(-1,'turned',bottle);
    if(no==='71')for(const s of [-1,1])string(s,'diamond',iron);
    if(no==='73')for(const s of [-1,1])string(s,'cross',ivory);
  }
  if(id===140966&&no==='39')string(1,'turned',fir);
  if(id===141034&&no==='180')for(const s of [-1,1])string(s,'diamond',iron);
  if(id===141043&&no==='83')for(const s of [-1,1])string(s,'turned',maroon);
  if(id===141265){
    if(no==='91')string(-1,'diamond',brass);
    if(no==='87')string(1,'turned',iron);
    if(no==='89')for(const s of [-1,1])string(s,'cross',bottle);
  }
  if(id===141025&&no==='67')string(1,'cross',ivory);
  if(id===141226&&no==='78')string(1,'turned',spruce);
  if(id===140924){
    if(no==='84'){
      string(-1,'diamond',maroon);string(1,'diamond',maroon);
      for(const q of [l-.164,r+.164]){
        B(q-.065,-.106,head-.238,q+.065,.041,head+.091,maroon);
        B(q-.111,-.146,head-.117,q+.111,.042,head+.053,ivory);
      }
    }
    if(no==='86')string(-1,'cross',iron);
    if(no==='90')string(1,'turned',iron);
  }
  switch(id){
    case 141293:{
      if(no==='147'){
        // The Toronto Historical Board plaque is on the north half.
        // Keep the leaf and pull clear of the wall-mounted plate.
        const u=l-.367;
        B(u-.174,-.082,h+1.096,u+.172,.027,h+1.61,iron);
        panel(u-.153,u+.151,-.086,h+1.117,h+1.588,brass);
        panel(u-.136,u+.134,-.089,h+1.132,h+1.572,fir);
        ellipse(u,-.094,h+1.491,.036,.048,brass,9);
        for(let k=0;k<8;k++)panel(u-.101,u+(k%3?.099:.043),-.096,h+1.402-k*.029,h+1.41-k*.029,brass);
        bookcase(x-.277,.647,3,maple);
        B(l+.102,d+.326,head-.096,r-.102,d+.511,head,glow);
      }else{
        // The south light has net curtains set behind the unbroken glass.
        for(const dir of [-1,1])for(let j=0;j<4;j++){
          const u=x+dir*(.478-.058*j),v0=d+.291+(j%2)*.037;
          B(u-.032,v0,h+1.058,u+.033,v0+.048,head-.029,ivory);
        }
        B(l+.084,d+.257,head-.053,r-.087,d+.37,head,brass);
        shade(x+.037,h+1.757,wall.honey);
      }
      break;
    }
    case 141271:{
      // Preserve the two surviving arches, widths, landing and rails.
      if(no==='50'){
        const u=x+.247;
        for(let j=0;j<5;j++){
          const z=h+1.836+j*.069;
          B(l+.102,d+.155,z,r-.106,d+.239,z+.032,ivory);
        }
        for(const a of [l+.171,r-.174])pipe(a,d+.189,h+1.691,head,.007,maple,5);
        B(u-.138,d-.091,h+.518,u+.144,d-.071,h+.594,brass);
        panel(u-.113,u+.116,d-.092,h+.536,h+.578,iron);
        bookcase(l+.157,.664,2,fir);
        lantern(r+.216,h+1.924,iron);
      }else{
        for(const q of [-.263,0,.263])diamond(x+q,h+1.741,.115,.195,brass);
        B(x-.249,d+1.397,h+.003,x+.242,d+1.576,h+1.041,maple);
        shade(x-.077,h+1.666,cream);
      }
      break;
    }
    case 141294:
      if(no==='69'){lantern(r+.227,h+1.913,iron);bookcase(l+.17,.661,3,fir);scroll(1,3,iron);}
      if(no==='71'){
        for(const s of [-1,1])diamond(x+s*.277,b-.194,.097,.144,bottle);
        shade(x+.153,h+1.719,ivory);
        for(const dx of [-1,1])scroll(dx,2,brass);
      }
      if(no==='73'){fan(.398,.273,brass,5);clock(fir);lantern(l-.211,h+1.887,brass);}
      break;
    case 140966:
      if(no==='37'){string(-1,'diamond',iron);copperHood(head+.103,1.123);diamond(x,a+.477,.239,.358,brass);shade(x-.119,h+1.674,cream);}
      else {fan(.414,.17,cream,7);course(head+.011,limestone,.138);bookcase(l+.309,.652,2,fir);scroll(-1,4,iron);}
      break;
    case 140947:
      fan(.391,.288,iron,7);lantern(r+.197,h+1.802,brass);clock(maple);break;
    case 141020:
      if(no==='151'){fan(.427,.249,cream,7);bookcase(l+.136,.615,3,fir);lantern(l-.224,h+1.986,iron);}
      else{course(head+.178,wall.rust,.181);diamond(x,b-.377,.321,.277,bottle);shade(x+.139,h+1.705,wall.honey);}
      break;
    case 141019:
      if(no==='155'){clock(fir);lantern(l-.17,h+1.875,brass);}
      else{shade(x-.135,h+1.856,ivory);fan(.384,.237,brass,4);scroll(1,1,iron);}
      break;
    case 140911:
      if(no==='163'){
        fan(.47,.235,maple,5);
        for(const s of [-1,1])string(s,'turned',iron);
        shade(x-.169,h+1.69,wall.sand);
      }else {copperHood(head+.218,.909);bookcase(x-.196,.566,3,maple);}
      break;
    case 141112:
      // Scaled to the three existing treads. All exterior trim is
      // held inside the two side jambs or above standing height.
      for(const u of [x-.153,x+.153]){
        bar(u,a+.083,u,b-.153,cream);diamond(u,b-.31,.127,.203,brass);
      }
      lantern(l-.241,h+1.824,iron);string(-1,'turned',iron);
      bookcase(l+.265,.716,2,fir);break;
    case 140967:
      if(no==='82'){
        for(const u of [x-.322,x,x+.322])diamond(u,b-.245,.132,.174,ivory);
        for(const i of [-1,1])string(i,'cross',iron);
        shade(x+.217,h+1.63,wall.honey);
        for(let i=0;i<4;i++){
          const p=l+.086+i*.197;
          B(p,-landing-.113,head+.161,p+.017,-.041,head+.204,iron);
        }
      }else{
        fan(.379,.312,spruce,8);string(1,'turned',spruce);
        bookcase(l+.141,.56,2,maple);lantern(r+.223,h+1.681,brass);
      }
      break;
    case 141227:
      for(let j=0;j<4;j++){
        const t=h+1.551+.11*j;
        B(l+.118,d+.212,t,r-.129,d+.243,t+.061,maple);
      }
      course(head+.111,fir,.218);
      clock(fir);string(1,'cross',spruce);break;
    case 141034:
      if(no==='178'){string(-1,'cross',iron);scroll(-1,4,iron);diamond(x,b-.403,.318,.297,indigo);shade(x,h+1.71,ivory);}
      else {for(let j=0;j<3;j++)bar(x-.446,b-.112-j*.117,x+.459,b-.112-j*.117,cream);scroll(1,3,iron);lantern(r+.212,h+1.957,iron);clock(maple);fan(.346,.236,brass,6);}
      break;
    case 141268:
      if(no==='95'){diamond(x,a+.416,.26,.294,cream);lantern(l-.177,h+1.786,iron);clock(fir);}
      else {course(head+.165,wall.sand,.132);bookcase(l+.271,.706,2,maple);scroll(1,3,iron);}
      break;
    case 141265:
      if(no==='87'){scroll(-1,2,iron);bookcase(l+.113,.507,3,maple);diamond(x,b-.293,.183,.233,brass);}
      if(no==='89'){shade(x-.097,h+1.809,wall.gold);lantern(r+.18,h+1.948,iron);}
      if(no==='91'){fan(.358,.289,cream,6);clock(fir);scroll(1,2,brass);}
      if(no==='93'){course(head-.023,cream,.216);shade(x+.211,h+1.641,spruce);}
      break;
    case 141043:
      if(no==='83'){fan(.447,.311,ivory,7);scroll(-1,3,iron);shade(x+.177,h+1.817,cream);}
      else {copperHood(head+.209,1.115);bookcase(l+.193,.814,2,maple);scroll(1,4,iron);}
      break;
    case 141266:
      if(no==='75'){
        string(-1,'turned',bottle);lantern(r+.195,h+1.816,iron);
        bookcase(l+.278,.638,2,maple);
        for(let j=0;j<3;j++)bar(x-.332+.331*j,a+.031,x-.332+.331*j,b-.021,spruce);
        bar(x-.458,h+1.669,x+.458,h+1.669,spruce);
      }else if(no==='77'){
        fan(.377,.299,fir,9);string(-1,'diamond',fir);
        shade(x-.193,h+1.601,wall.rose);scroll(1,2,iron);
        B(r-.344,d+.943,h+.026,r-.074,d+1.367,h+1.178,fir);
        B(r-.388,d+.891,h+1.131,r-.027,d+1.404,h+1.205,maple);
      }else if(no==='79'){lantern(l-.18,h+1.976,iron);diamond(x,b-.416,.214,.387,ivory);clock(maple);}
      else {bookcase(x-.347,.571,3,fir);scroll(1,2,iron);}
      break;
    case 141025:
      if(no==='65'){shade(x+.167,h+1.921,cream);scroll(-1,3,iron);lantern(l-.19,h+1.827,brass);}
      else {course(head+.204,wall.sand,.165);fan(.391,.26,maroon,4);bookcase(x-.391,.773,2,fir);}
      break;
    case 140924:
      if(no==='90'){copperHood(head+.134,.897);clock(maple);lantern(l-.19,h+1.864,iron);}
      if(no==='88'){bookcase(l+.225,.779,3,fir);scroll(1,3,iron);}
      if(no==='86'){fan(.437,.215,bottle,6);shade(x-.158,h+1.849,ivory);scroll(-1,2,iron);}
      if(no==='84'){diamond(x,b-.353,.257,.309,brass);bookcase(x-.183,.526,2,maple);}
      break;
    case 141226:
      if(no==='78'){scroll(-1,3,iron);clock(maple);lantern(l-.221,h+1.909,iron);}
      else {scroll(1,2,iron);shade(x+.159,h+1.763,ivory);fan(.386,.271,brass,5);}
      break;
    case 141228:
      if(no==='74'){
        string(1,'turned',maroon);
        copperHood(head+.201,.616);
        for(const q of [-.182,.182])diamond(x+q,b-.469,.147,.338,ivory);
        clock(maple);
      }else {course(head+.199,wall.cream,.179);bookcase(x-.31,.618,3,fir);lantern(r+.196,h+1.761,brass);}
      break;
  }
}
