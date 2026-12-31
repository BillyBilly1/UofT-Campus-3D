// The municipal model resolves two street faces at 8C/D and the series
// of short projecting bedroom windows in the back court of 14. The doors,
// interior finishes and mail slots are inferred. No extra dwelling units
// are inserted on the 48 m side elevation.
import {M,quad,tri,B,v,rod,panel,glass,door,ink,brass,wall,cream,stone,oak,glow,paint,
  grille,line,pane,lead,ash,iron,zinc,pair,concrete,curtain} from '../spadina-link/detail.js';
import {furnish,volumes} from '../spadina-north/room-fittings.js';

function closer(c,z,y) {
  B(c-.192,y-.129,z-.171,c+.201,y,z-.064,lead);
  rod(v(c+.136,y-.11,z-.078),v(c+.448,y-.21,z-.065),.018,zinc,5);
  rod(v(c+.448,y-.21,z-.065),v(c+.57,y,z+.038),.015,zinc,5);
}
function lamp(c,y,z){
  B(c-.088,y,z,c+.088,y+.107,z+.307,ink);
  B(c-.074,y-.068,z+.033,c+.074,y,z+.269,glow);
  B(c-.108,y-.103,z+.273,c+.108,y+.153,z+.314,lead);
}
// Paired front seen in the W Group 8D listing, March 2022. The two
// planes differ by 0.70 m. Mirror only the layout, not the survey edge.
function town(w,h,unit) {
  const left=unit==='8C', c=left?w-1.332:1.449, x=left?1.949:w-1.945;
  const l=c-.839,r=c+.839, stonework=new M(0x938e87,.0216),
        trim=new M(0xf0e9dd,.0216), slate=new M(0x393842,.0213);
  const end=h-2.793;
  function light(m,width,z,t,d,k){
    const a=m-width*.5,b=m+width*.5;
    pane(a,b,z,t,k,cream,d,.4,.97,.748);
    for(const u of [a,b])B(u-.058,d-.084,z-.067,u+.059,d+.117,t+.067,trim);
    for(const y of [z,t])B(a-.084,d-.081,y-.054,b+.076,d+.121,y+.06,trim);
    B(a-.122,d-.138,z-.136,b+.109,d+.143,z-.053,stone);
    for(let j=0;j<8;j++)B(a+.068,d+.213,t-.079-.061*j,b-.061,d+.236,t-.046-.061*j,cream);
  }
  function band(a,b,z,t,cuts){
    let p=a;
    for(const [l,r,lo,hi] of cuts.sort((a,b)=>a[0]-b[0])){
      panel(p,l,0,z,t,stonework);
      panel(l,r,0,z,lo,stonework);panel(l,r,0,hi,t,stonework);p=r;
    }
    panel(p,b,0,z,t,stonework);
  }
  band(0,w,.112,3.111,[[l,r,.549,2.911],[x-1.042,x+1.042,.891,2.607]]);
  light(x,2.084,.891,2.607,.028,3);
  // Two differently furnished inset ledges behind the existing three lights.
  B(x-.996,.241,.89,x+.994,.832,.989,oak);
  if(left){
    B(x-.94,.547,.985,x+.916,.843,1.504,paint.indigo);
    B(x-.926,.449,1.448,x+.938,.871,1.509,cream);
    const u=x+.491;
    B(u-.079,.588,1.507,u+.08,.743,1.953,brass);
    B(u-.219,.458,1.852,u+.216,.87,2.093,glow);
  }else{
    B(x-.921,.543,.987,x+.892,.864,1.323,lead);
    for(const r of [-.49,.31])B(x+r-.314,.439,1.238,x+r+.341,.921,1.482,cream);
    B(x-.837,.827,1.445,x+.834,.956,1.839,paint.spruce);
  }
  B(l,-.206,.137,r,.481,.556,ash);
  for(let j=0;j<3;j++){
    const y=-1.041+j*.295;
    B(l,y,.125,r,y+.299,.283+.133*j,concrete);
    B(l-.079,y-.042,.237+.133*j,r+.079,y+.027,.283+.133*j,stone);
  }
  for(const u of [l,r]){
    B(u-.091,-.217,.178,u+.086,.066,2.972,trim);
    rod(v(u,-1,1.191),v(u,-.063,1.583),.024,iron,7);
    for(let k=0;k<7;k++)B(u-.015,-1+k*.132,.249+k*.042,u+.013,-.966+k*.132,1.18+k*.056,iron);
  }
  // Do not run the timber lining across the two sidelights or the
  // fanlight. A continuous inner hall is visible through all three.
  B(l,.254,.532,l+.146,.36,2.909,ink);
  B(r-.159,.254,.532,r,.36,2.909,ink);
  B(l,.079,.533,c-.5,.358,.781,ink);
  B(c+.5,.079,.533,r,.358,.781,ink);
  B(l,.071,2.539,r,.366,2.909,ink);
  const inner=left?1.896:1.583;
  B(l,.289,.545,l+.104,inner,2.802,stonework);
  B(r-.111,.283,.545,r,inner,2.801,stonework);
  B(l+.09,.354,.516,r-.097,inner,.562,oak);
  B(l+.086,.34,2.652,r-.095,inner,2.746,trim);
  B(l+.084,inner-.072,.555,r-.088,inner,2.703,left?slate:paint.spruce);
  const recess=left?c-.127:c+.104;
  B(recess-.457,inner-.128,.556,recess+.458,inner-.047,2.446,oak);
  panel(recess-.411,recess+.41,inner-.133,.611,2.381,left?stonework:trim);
  B(recess+.261,inner-.219,1.402,recess+.331,inner-.127,1.485,brass);
  B(c-.199,.813,2.562,c+.191,1.248,2.671,glow);
  for(const u of [c-.524,c+.511])B(u-.033,.049,.674,u+.033,.311,2.633,ink);
  const leaf=left?new M(0x29272f,.0218):new M(0x211f23,.0218);
  B(c-.509,.143,.608,c+.498,.267,1.977,leaf);
  B(c-.507,.143,2.466,c+.496,.267,2.591,leaf);
  for(const u of [c-.458,c+.458])B(u-.042,.143,1.963,u+.042,.268,2.472,leaf);
  for(const sign of pair){
    const u=c+sign*.627;
    panel(u-.103,u+.099,.081,.77,2.556,glass);
    for(const h of [1.037,2.185])B(u-.117,.047,h,u+.123,.132,h+.027,ink);
    B(u-.132,.035,.657,u-.096,.193,2.585,ink);
    B(u+.089,.043,.657,u+.137,.179,2.586,ink);
  }
  // Glazed fan and the two narrow rails beneath the recessed panels.
  panel(c-.423,c+.423,.059,1.969,2.471,glass);
  for(const d of [-.423,-.211,0,.211,.423])B(c+d-.016,.013,1.968,c+d+.016,.074,2.472,leaf);
  B(c-.437,.009,2.194,c+.443,.08,2.234,leaf);
  for(const z of [.774,1.143,1.577,1.938]){
    B(c-.434,.091,z,c+.432,.156,z+.073,left?zinc:lead);
    B(c-.419,.078,z+.011,c+.425,.111,z+.059,leaf);
  }
  B(c+.387,.049,1.331,c+.456,.154,1.681,ink);
  rod(v(c+.401,.026,1.382),v(c+.401,.026,1.622),.017,brass,7);
  for(const z of [1.404,1.601])B(c+.392,.019,z,c+.412,.09,z+.022,brass);
  B(c-.164,.042,1.247,c+.163,.097,1.309,brass);
  panel(c-.133,c+.132,.038,1.263,1.291,ink);
  B(l,-.099,2.575,r,.421,2.927,ink);
  line(unit,c,-.121,2.751,.569,.193,cream);
  const fixture=c+(left?-1:1)*1.117;
  lamp(fixture,-.174,2.247);
  // Hipped bay cap and side returns beneath the eaves.
  band(0,w,3.111,6.097,[[x-1.079,x+1.079,3.722,5.574],[c-.352,c+.352,4.171,5.113]]);
  light(x,2.158,3.722,5.574,-.233,3);
  for(const s of pair)B(x+s*1.099-.052,-.277,3.598,x+s*1.099+.051,.032,5.624,trim);
  B(x-1.226,-.437,5.586,x+1.223,.132,5.687,lead);
  quad(v(x-1.266,-.452,5.686),v(x+1.266,-.452,5.686),v(x+.799,.054,5.955),v(x-.794,.054,5.955),slate);
  const at=(i,t,y)=>v(c+(.321+t)*Math.cos(i*Math.PI/12),y,4.642+(.447+t)*Math.sin(i*Math.PI/12));
  // Return the oval reveal into the rectangular opening. Close all four
  // corners behind the keystones, including the offset above the sill.
  const square=i=>{
    const a=i*Math.PI/12,x=Math.cos(a),z=Math.sin(a);
    const d=Math.max(Math.abs(x),Math.abs(z));
    return v(c+.355*x/d,-.004,4.642+.475*z/d);
  };
  for(let j=0;j<24;j++){
    const p=at(j,0,-.087),q=at(j+1,0,-.087);
    quad(p,at(j,.099,-.089),at(j+1,.099,-.089),q,trim);
    quad(at(j,.099,-.089),at(j,.099,.003),at(j+1,.099,.003),at(j+1,.099,-.089),stone);
    quad(at(j,0,-.006),square(j),square(j+1),at(j+1,0,-.006),stonework);
    if(j%3===0)rod(at(j,0,-.092),at(j,.098,-.094),.006,zinc,4);
    tri(v(c,.033,4.642),at(j,0,.032),at(j+1,0,.032),glass);
    quad(p,q,at(j+1,0,.063),at(j,0,.063),zinc);
  }
  panel(c-.366,c+.366,.14,4.144,5.119,lead);
  // The fan of the bay roof is hipped on both side elevations.
  for(const s of pair){
    tri(v(x+s*1.266,-.452,5.686),v(x+s*1.266,.054,5.686),v(x+s*.799,.054,5.955),slate);
    B(x+s*1.052-.049,-.321,3.684,x+s*1.052+.047,-.049,5.59,trim);
    rod(v(x+s*1.266,-.452,5.686),v(x+s*.799,.054,5.955),.022,lead,5);
  }
  const u=c+(left?-.422:.422);
  band(0,w,6.097,end,[[x-1.025,x+1.025,6.73,8.289],[u-.691,u+.691,6.73,8.289]]);
  light(x,2.05,6.73,8.289,0,2);
  light(u,1.382,6.73,8.289,.021,2);
  for(const z of [3.012,6.091,end-.218])B(0,-.127,z,w,.112,z+.141,stonework);
  B(0,-.336,end-.16,w,.206,end+.046,ink);
  // Split the mansard at the dormer cheeks. A single sloping plane
  // here would conceal the rooms from an overhead viewpoint.
  let prev=0;
  for(const p of [x,u].sort((a,b)=>a-b)){
    const a=p-1.113,b=p+1.113;
    quad(v(prev,-.338,end),v(a,-.338,end),v(a,1.021,h),v(prev,1.021,h),slate);
    const outer=p===x;
    panel(a,b,-.087,end,end+.281,trim);
    panel(a,p-.771,-.087,end+.268,h-.799,trim);panel(p+.771,b,-.087,end+.268,h-.799,trim);
    light(p,1.542,end+.282,h-.991,-.066,outer?2:3);
    panel(p-.771,p+.771,-.083,h-.991,h-.789,trim);
    tri(v(a,-.089,h-.8),v(b,-.089,h-.8),v(p,-.091,h+.029),cream);
    for(const q of [a,b]){
      tri(v(q,-.097,end),v(q,-.097,h-.774),v(q,.984,h-.803),trim);
      quad(v(q,-.294,h-.814),v(p,-.277,h+.09),v(p,1.088,h+.09),v(q,1.056,h-.814),slate);
      rod(v(q,-.286,h-.836),v(p,-.286,h+.046),.061,lead,5);
    }
    if(outer){
      B(a,-.484,end,b,.081,end+.166,lead);
      for(let k=0;k<14;k++)B(a+.127+k*.152,-.462,end+.146,a+.154+k*.152,-.423,end+1.059,iron);
      B(a+.088,-.474,end+1.047,b-.085,-.398,end+1.095,iron);
    }
    prev=b;
  }
  quad(v(prev,-.338,end),v(w,-.338,end),v(w,1.021,h),v(prev,1.021,h),slate);
  for(const k of [0,w]){
    tri(v(k,-.338,end),v(k,1.021,h),v(k,-.338,h),slate);
    // Rainwater leader and clips on the two outer corners.
    if(k===(left?0:w)){
      const px=k+(left?.119:-.119);
      rod(v(px,-.107,.413),v(px,-.107,end-.192),.053,lead,8);
      for(const z of [.675,3.42,5.721,8.276])B(px-.067,-.172,z,px+.071,-.012,z+.043,zinc);
      rod(v(px,-.107,.443),v(px,-.312,.273),.054,lead,8);
    }
  }
  // Pocket gardens are divided by the gate, lined up with each leaf.
  // The low strip and the pickets share one footprint with stairGrade.
  const ironwork=new M(0x242421,.32),green=new M(0x42522c,.0217),tip=new M(0x556339,.0217);
  for(const [a,b] of [[.061,l-.116],[r+.114,w-.061]]){
    if(b-a<.18)continue;
    const y=-2.344;
    B(a,y+.024,.114,b,y+.598,.263,wall.brown);
    B(a,y+.064,.235,b,y+.561,.838,green);
    const count=Math.ceil((b-a)/.39);
    for(let i=0;i<count;i++){
      const u=a+(b-a)*(i+.5)/count;
      const z=[.929,1.047,.968,.907,1.071,.978][i%6];
      rod(v(u,y+.382,.724),v(u,y+.341,z),.202,i%3===0?tip:green,6);
    }
    for(const p of [a,b])B(p-.026,y-.027,.148,p+.026,y+.028,1.239,ironwork);
    for(const z of [.281,1.082])B(a,y-.014,z,b,y+.017,z+.029,ironwork);
    for(let p=a+.125;p<b-.051;p+=.135)B(p-.009,y-.014,.209,p+.01,y+.013,1.143,ironwork);
  }
}
export function terrace(id,i,w,h) {
  if(id===357468&&(i===9||i===11)){
    town(w,h,i===9?'8C':'8D');
    return true;
  }
  if(id!==358053||i<37||w<2.13)return false;
  if(i===57){
    // Shared with the three-storey addition. Do not put a glazed lobby or
    // a second front door through the separating wall.
    panel(0,w,0,.11,h,wall.brown);
    return true;
  }
  // The long ground-floor vestibule belongs to the north end, not
  // to each of the inset sections between the bay windows.
  const z=3.167;
  const lobby=i===55;
  if(lobby){
    curtain(0,w,.145,.147,z,6,1,[2],2.706);
    const c=w*2.5/6;
    // Door 2 of 6 faces a return behind the mail wall. Keep the way
    // to the inner opening clear of the radiator and the waiting bench.
    B(.231,1.182,.263,2.241,1.384,2.814,oak);
    B(2.137,1.299,.264,2.239,2.749,2.829,cream);
    for(const t of [2.239,3.487])B(t,2.131,.261,t+.071,2.333,2.706,brass);
    B(2.239,2.201,.274,3.511,2.239,2.614,glass);
    B(2.222,2.119,2.546,3.568,2.36,2.673,oak);
    B(2.297,2.143,1.195,3.532,2.216,1.283,zinc);
    B(2.14,1.942,2.759,3.664,2.227,2.874,glow);
    B(4.032,2.283,.26,w-.126,2.682,2.869,cream);
    B(4.107,1.018,.269,w-.432,1.474,.652,oak);
    B(4.073,.963,.641,w-.394,1.486,.783,paint.spruce);
    B(4.108,1.408,.719,w-.416,1.537,1.238,paint.spruce);
    B(4.547,2.213,1.355,w-.579,2.297,2.363,lead);
    panel(4.639,w-.691,2.203,1.454,2.248,stone);
    B(4.504,2.064,2.361,w-.533,2.297,2.43,glow);
    B(c-1.82,-.982,2.884,c+1.821,.133,3.082,ink);
    closer(c,2.721,.181);
    B(c-1.484,-.041,1.091,c-1.224,.079,1.637,zinc);
    for(let j=0;j<4;j++)for(let k=0;k<3;k++)B(c-1.45+.069*k,-.065,1.146+.083*j,c-1.418+.069*k,-.035,1.197+.083*j,ink);
    for(const x of [c-1.506,c+1.506])lamp(x,-.113,2.323);
    for(let j=0;j<4;j++)for(let k=0;k<6;k++){
      const a=.329+k*.314,b=.993+j*.293;
      B(a,1.04,b,a+.312,1.333,b+.287,zinc);
      B(a+.048,1.004,b+.161,a+.264,1.063,b+.214,ink);
      B(a+.213,.998,b+.067,a+.259,1.044,b+.11,brass);
    }
  }else {
    const half=w*.34;
    panel(0,w,0,.112,.947,wall.brown);panel(0,w,0,2.749,z,wall.brown);
    panel(0,w*.5-half,0,.947,2.749,wall.brown);panel(w*.5+half,w,0,.947,2.749,wall.brown);
    const run=({37:'B',39:'L',41:'N',42:'S',44:'R',46:'C',48:'H',50:'B',52:'T',54:'V'})[i];
    const reach=run?Math.min(1.919,1.26*half+.32):1.235;
    pane(w*.5-half,w*.5+half,.947,2.749,w>4?3:2,cream,.047,i,reach,.34);
    if(run)furnish(run,w*.5-half,w*.5+half,.047,.947,2.749,reach);
    B(w*.5-half-.073,-.121,.817,w*.5+half+.073,.18,.953,stone);
    if(i===41||i===49||i===53){
      grille(w*.5-.367,w*.5+.367,-.047,.37,.715,lead);
      for(const k of pair)B(w*.5+k*.427-.044,-.114,.386,w*.5+k*.427+.044,.047,.706,stone);
    }
    if(i===47||i===51){
      const x=w-.164;
      rod(v(x,-.095,.378),v(x,-.095,h-.264),.047,zinc,6);
      for(const z of [.936,3.248,6.446,9.86,12.91,15.91])B(x-.078,-.152,z,x+.077,.084,z+.055,iron);
    }
    if(i===51||i===45||i===53){
      B(.537,.29,.945,w-.472,.658,1.448,oak);
      if(i===53){
        B(.614,.368,1.448,w-.61,.818,1.62,paint.cream);
        B(.594,.79,1.56,w-.595,.951,1.957,paint.bottle);
      }else for(const s of pair)rod(v(w*.5+.412*s,.499,1.421),v(w*.5+.412*s,.499,1.81),.161,paint.spruce,8);
    }else if(i===49||i===47||i===43){
      const x=w*.5;
      B(x-.727,.481,.949,x+.717,.937,1.416,i===49?oak:lead);
      B(x-.757,.44,1.414,x+.738,.964,1.479,cream);
      if(i===49){
        B(x-.532,.613,1.476,x-.468,.679,1.951,brass);
        B(x-.702,.484,1.882,x-.308,.822,2.111,glow);
      }else B(x-.495,.702,1.473,x+.236,.772,1.906,i===47?brass:oak);
    }
  }
  for(let j=0;j<4;j++){
    const a=z+j*(h-z)/4,b=a+(h-z)/4,count=Math.max(1,Math.round(w/2.87));
    for(let k=0;k<count;k++){
      const l=w*k/count,r=l+w/count;
      panel(l,r,0,a,a+.819,wall.brown);panel(l,r,0,b-.419,b,wall.brown);
      panel(l,l+.314,0,a+.819,b-.419,wall.brown);
      panel(r-.291,r,0,a+.819,b-.419,wall.brown);
      const trim=i===55?zinc:cream;
      const types=({37:'LVRS',39:'NHLV',41:'VSRH',43:'SNVL',47:'BRHS',51:'TSRV',55:'SRHL'})[i];
      const d=types?Math.min(1.663,.63*(r-l-.605)+.32):1.174;
      pane(l+.314,r-.291,a+.819,b-.419,i===55?3:2,trim,.059,j,d,.36);
      if(types)furnish(types[(j+k)%4],l+.314,r-.291,.059,a+.819,b-.419,d);
      // Roller shades and radiator covers inside occupied residential bays.
      if(i===45||i===49||i===53){
        const drop=(i===45?[.22,.51,.15,.67]:i===49?[.32,.07,.45,.12]:[.43,.56,.31,.11])[j];
        B(l+.328,.402,b-.417-drop,r-.303,.431,b-.419,j===2?ash:cream);
        B(l+.332,.367,b-.433-drop,r-.303,.448,b-.411-drop,zinc);
        B(l+.348,.337,a+.809,r-.331,.555,a+1.021,ash);
        for(let x=l+.39;x<r-.422;x+=.133)B(x,.321,a+.876,x+.061,.341,a+.986,lead);
      }
      B(l+.235,-.127,a+.719,r-.212,.087,a+.82,stone);
    }
  }
  return true;
}

// Side of 334 Bloor, before redevelopment. See May 2021 public workshop
// pp. 5, 46, 48 for the white corner, sash lights and the depth of the return.
export function sevenSide(a,b,m){
  // The three corner panes share the convenience shop's sales floor
  // with Bloor. A recessed fridge and its side returns stop the sight
  // line through both facades without disturbing the diagonal doorway.
  const rackStart=a-3.427;
  B(rackStart,2.464,.219,a-.163,2.614,2.988,iron);
  for(const x of [rackStart,a-.214])B(x,.219,.315,x+.064,2.599,3.064,lead);
  B(rackStart,.187,2.947,a-.186,2.614,3.093,stone);
  B(rackStart,.221,.214,a-.184,2.644,.383,stone);
  for(const z of [.542,.943,1.34,1.743,2.126]){
    B(rackStart,1.823,z,a-.202,2.492,z+.061,cream);
    for(const [u,m] of [[.179,paint.green],[.937,paint.wine],[1.701,cream],[2.437,paint.orange]]){
      B(rackStart+u,1.931,z+.061,rackStart+u+.604,2.363,z+.321,m);
      panel(rackStart+u,rackStart+u+.604,1.924,z+.131,z+.153,paint.white);
    }
  }
  B(rackStart+.086,1.633,2.822,a-.312,1.819,2.964,glow);
  const c=a+5.973;
  const r=c+1.037,l=c-1.037;
  // The corner photograph shows the cream return, two poster lights
  // below the striped canopy and unglazed stucco beside the stair door.
  const start=a+.389,end=a+2.84;
  panel(a,l,0,.132,.882,cream);
  panel(a,l,0,2.937,3.83,cream);
  panel(a,start,0,.882,2.937,cream);
  panel(end,l,0,.882,2.937,cream);
  for(const x of [start,(start+end)*.5,end])B(x-.062,-.065,.851,x+.063,.223,3.036,ink);
  B(start-.091,-.127,.798,end+.09,.219,.898,stone);
  panel(start,end,.079,.865,2.979,glass);
  panel(start,end,1.345,.875,2.972,ink);
  for(const u of [start,end]) B(u-.052,.117,.867,u+.052,1.382,2.977,lead);
  for(const z of [.874,2.952]) B(start,.088,z-.023,end,1.364,z+.024,lead);
  for(let j=0;j<2;j++){
    const x=start+.613+j*1.226;
    B(x-.481,.243,1.312,x+.481,.311,2.721,lead);
    panel(x-.453,x+.453,.238,1.348,2.683,j?paint.red:paint.green);
    B(x-.337,.226,1.469,x+.339,.257,1.548,cream);
    panel(x-.216,x+.239,.224,1.596,1.749,cream);
    // Product silhouette on the inset counter.
    rod(v(x,.179,1.755),v(x,.179,2.16),.145,j?paint.orange:cream,8,.177);
    rod(v(x,.179,2.143),v(x,.179,2.213),.19,cream,8);
    line('7',x,.127,2.451,.257,.307,cream);
  }
  B(a,-.221,3.017,l,.202,3.845,cream);
  B(a,-.243,3.819,l,.207,3.931,lead);
  const logo=a-3.325;
  B(logo-.673,-.286,2.991,logo+.677,-.093,3.838,cream);
  B(logo-.384,-.33,3.616,logo+.38,-.283,3.783,paint.orange);
  quad(v(logo+.139,-.332,3.628),v(logo+.34,-.332,3.628),v(logo+.044,-.332,3.058),v(logo-.167,-.332,3.058),paint.red);
  line('ELEVEN',logo,-.359,3.358,.981,.174,paint.green);
  panel(l,r,0,2.745,3.83,m);
  for(const x of [l,r]){
    B(x-.217,-.261,.148,x+.218,.317,3.532,m);
    B(x-.274,-.292,.144,x+.278,.345,.519,stone);
    B(x-.256,-.311,2.75,x+.253,.241,2.908,stone);
    lamp(x,-.323,2.344);
  }
  B(l-.371,-.624,3.037,r+.371,.143,3.207,stone);
  B(l-.39,-.652,3.203,r+.395,.152,3.28,lead);
  B(l+.068,.018,.155,r-.068,1.079,.192,stone);
  door(c,.226,.193,1.659,2.56,ink);
  panel(l,r,2.329,.191,2.817,cream);
  // The glass looks into the staircase. Its two cheek walls previously
  // stopped at the outside piers rather than reaching the first flight.
  for (const u of [l+.182,r-.182]) B(u-.052,.224,.178,u+.052,2.361,2.794,cream);
  B(l,.331,.139,r,2.398,.196,stone);
  for(let k=0;k<5;k++){
    const y=.834+.293*k;
    B(l+.131,y,.184,r-.138,2.351,.352+k*.166,wall.brown);
    B(l+.129,y-.024,.322+k*.166,r-.133,y+.273,.379+k*.166,stone);
  }
  for(const x of [l+.229,r-.228]){
    rod(v(x,.722,1.247),v(x,2.154,2.024),.028,brass,7);
    rod(v(x,.773,.253),v(x,.773,1.26),.025,ink,6);
  }
  B(l+.081,.261,2.776,r-.078,2.351,2.873,ash);
  B(c-.221,.641,2.749,c+.221,.893,2.785,glow);
  closer(c,2.702,.206);
  B(r+.139,-.129,1.091,r+.44,.103,1.611,zinc);
  for(let j=0;j<5;j++)B(r+.176,-.143,1.162+j*.07,r+.387,-.118,1.188+j*.07,ink);
  B(a,-.213,.161,l,.149,.437,wall.brown);
  for(let i=0;i<3;i++)B(a,-.245,3.141+i*.203,l,-.202,3.319+i*.203,[paint.green,paint.red,paint.orange][i]);
  const n=5,dx=(b-r)/n;
  for(let i=0;i<n;i++){
    const x=r+(i+.5)*dx;
    const half=i===1||i===3?.57:.808;
    const L=x-half,R=x+half;
    panel(x-.5*dx,L,0,.13,3.83,m);panel(R,x+.5*dx,0,.13,3.83,m);
    panel(L,R,0,.132,1.236,m);panel(L,R,0,3.139,3.83,m);
    for(const u of [L,R])B(u-.034,.054,1.225,u+.034,1.977,3.163,cream);
    B(L,.072,3.084,R,2.019,3.161,stone);
    pane(L,R,1.236,3.139,half<.6?1:2,cream,.065,i,1.829,.729);
    // Retain the five transom grilles. Behind them the return steps
    // from cold storage to a high sash with a roller shade at the rear.
    for(let j=1;j<6;j++)B(L+j*half/3-.014,.06,2.626,L+j*half/3+.014,.133,3.124,cream);
    B(L,.243,1.232,R,.761,1.303,lead);
    if(i===0||i===2){
      B(L+.08,.779,1.279,R-.072,1.061,2.692,i?stone:iron);
      for(const z of i?[1.397,1.842]:[1.48,1.948,2.27]){
        B(L+.085,.473,z,R-.085,.814,z+.042,zinc);
        B(L+.137,.519,z+.042,x+.081,.766,z+(i?.296:.234),i?oak:paint.bottle);
        B(x+.147,.569,z+.043,R-.153,.735,z+.192,cream);
      }
    }else{
      const drop=[0,2.419,0,1.933,1.609][i];
      B(L+.025,.321,drop,R-.027,.348,3.115,i===1?paint.gray:cream);
      B(L+.017,.303,drop-.037,R-.012,.37,drop,brass);
      // Shelving behind the shaded service panes stays within the
      // shallower of each pair of vertical jamb returns.
      const depth=half<.6?.994:1.362;
      B(L+.082,depth-.134,1.247,R-.083,depth,drop-.07,oak);
      B(L+.067,.452,1.289,R-.063,depth,1.348,zinc);
      if(i===1){
        volumes(L+.114,.511,1.348,.488);
        B(L+.089,.47,1.799,R-.083,depth,1.838,oak);
        for(let k=0;k<3;k++)B(L+.114+k*.272,.522,1.838,L+.345+k*.272,.774,2.196-k*.061,k===1?stone:lead);
      }else if(i===3){
        B(L+.14,.566,1.348,x+.051,.773,1.781,iron);
        panel(L+.169,x+.021,.558,1.386,1.681,zinc);
      }else for(const q of [x-.392,x+.351])B(q,.721,1.348,q+.231,1.043,1.496,lead);
    }
    B(L-.102,-.164,1.132,R+.101,.069,1.243,stone);
    B(L-.108,-.134,3.133,R+.107,.096,3.276,wall.brown);
    if(i===4)grille(L-.062,R+.092,-.1,.41,.928,iron);
  }
}

// 334 Bloor, only the two rows over the Spadina return. Restrict
// the secondary reveals to the measured sash widths of this wall.
export function sevenUpper(l,r,sill,head,i,j){
  if(r-l>.904&&[0,1,3,5,6,8,9].includes(i)){
    const q=i===1||i===6?l+.135:r-.488;
    // Bloor opening() places its glass at .26, unlike the .154
    // Spadina shop kit. Keep all cabinets and books behind the sash.
    B(q,.517,sill,q+.308,.862,sill+.259,oak);
    if(j===1&&[1,5,8].includes(i))volumes(q+.014,.521,sill+.259,.241);
    else B(q-.031,.506,sill+.253,q+.342,.876,sill+.294,stone);
    if(i===9||i===3||i===0){
      const x=l+.098;
      B(x,.609,sill,x+.247,1.073,sill+.691,lead);
      for(const z of [.161,.384,.594])B(x-.018,.562,sill+z,x+.266,1.089,sill+z+.041,oak);
      B(x+.051,.543,sill+.442,x+.197,.608,sill+.554,cream);
    }
  }
  const drops=j===0?[.42,.23,0,1.101,0,.271,.66,0,.72,.19]:[0,.692,.225,0,.31,.9,0,.599,.145,0];
  if(drops[i]){
    const h=head-drops[i];
    if(i===3||i===5||i===8){
      for(let z=head-.084;z>h+.017;z-=.096)
        B(l+.034,.405,z-.029,r-.039,.489,z+.028,i===3?oak:stone);
    }else panel(l+.032,r-.031,.414,h,head-.012,j?stone:paint.ivory);
    B(l+.031,.401,h-.024,r-.029,.442,h+.019,lead);
  }
  if(i===2||i===4||i===7){
    const a=j?l+.134:r-.413;
    B(a,.356,sill,a+.279,.45,head,j?paint.gray:cream);
    B(a+.032,.327,sill,a+.076,.371,head,j?lead:stone);
  }
}
