// 90 and 100 Devonshire Place, 17 May 2026. A staging yard and a stack
// of narrow site offices share the west curb. The hall entrance between
// them stays open. The service route is behind the temporary mesh gates.
import { B, M, v, rod, quad, segment, group, letters, emitter, reveal } from '../../park-east/common.js';
import { iron, zinc, lead, sides, cutWall } from './joinery.js';
import { fit } from './fittings.js';
import { fenceRun } from './academic.js';
import { boxSection, black, nickel, graphite, silver, ivory, stone, ash, glass } from './sport.js';
const paint=new M(0xe3e4dd,.29), board=new M(0x184b74,.31), navy=new M(0x182e4c,.29),
  bin=new M(0x244d66,.33), red=new M(0xbe3828,.27), orange=new M(0xe2672f,.29),
  road=new M(0x73716c,.0213), sand=new M(0xb3a999,.0213), barrier=new M(0xc7beb2,.0214),
  wood=new M(0xb89a6d,.0218), steel=new M(0x873e29,.38),lamp=new M(0xffe1b3,1.33);
function mesh(fine){
  for(const z of [.067,1.981])B(0,-.024,z,2.347,.023,z+.046,nickel);
  B(-.024,-.026,.037,.032,.027,2.033,zinc);
  B(2.309,-.026,.037,2.365,.027,2.033,zinc);
  if(!fine)return;
  for(let i=1;i<20;i++)B(2.344*i/20-.008,-.006,.087,2.344*i/20+.008,.007,2.011,nickel);
  for(let i=1;i<13;i++)B(.016,-.008,.09+.146*i,2.34,.009,.105+.146*i,zinc);
}
function wire(f,a,b,d,z=.18){
  const n=Math.max(1,Math.round((b-a)/2.344)),w=(b-a)/n;
  for(let i=0;i<n;i++){
    fit(mesh,f.at(a+i*w,z,d),Math.atan2(f.u.y,f.u.x),w/2.344,1,34);
    f.ledge(a+i*w-.082,a+i*w+.092,z-.067,z+.126,d-.327,d+.288,lead);
  }
}
function pipeRack(fine){
  for(const i of sides){
    B(.014,i*.533-.046,.028,6.123,i*.533+.051,.213,steel);
    for(const x of [.241,5.838])B(x-.078,i*.533-.051,.022,x+.079,i*.533+.047,1.157,steel);
  }
  for(let k=0;k<4;k++){
    for(let j=0;j<5;j++) {
      const y=-.386+.194*j,z=.29+.193*k;
      rod(v(-.183,y,z),v(6.266,y,z),.091,zinc,fine?9:5);
      if(fine)for(const x of [-.184,6.267])rod(v(x-.008,y,z),v(x+.007,y,z),.069,iron,8);
    }
  }
}
function warning(f,a,b,d){
  f.ledge(a,b,1.279,2.216,d-.057,d,paint);
  f.ledge(a+.08,b-.08,1.952,2.149,d-.003,d+.019,red);
  const x=(a+b)*.5;
  letters(f,'DANGER',x,2.107,b-a-.329,.113,d+.032,paint);
  letters(f,'SITE ACCESS',x,1.806,b-a-.14,.113,d+.024,lead);
  letters(f,'GATE 1',x,1.564,b-a-.34,.144,d+.024,iron);
}
function loadingApron(){
  // The service driveway interrupts the west verge. The short concrete
  // ramp meets the road, with two small tree pockets outside the hoarding.
  const asphalt=new M(0x656466,.0213);
  B(573.917,465.204,.068,576.474,481.28,.167,ash);
  B(573.916,487.363,.066,576.466,492.977,.168,ash);
  B(573.915,496.003,.072,576.472,496.934,.169,ash);
  B(575.006,481.279,.078,576.472,487.377,.181,ash);
  for(const y of [470.136,475.062,478.133,481.271,484.384,487.36,490.204]){
    B(574.018,y-.007,.149,576.351,y+.009,y>481.26&&y<487.364?.187:.172,road);
  }
  B(576.358,465.211,.065,582.582,497.868,.176,asphalt);
  // Feather the temporary surface onto the existing southbound lane.
  quad(v(582.582,465.211,.176),v(584.931,465.211,.039),
    v(584.684,497.868,.039),v(582.582,497.868,.176),asphalt);
  B(575.469,496.899,.073,576.384,551.124,.174,ash);
  B(576.358,497.868,.074,580.426,551.123,.175,asphalt);
  for(const y of [468.293,471.503,474.611,477.777]){
    const x=576.942;
    rod(v(x,y,.169),v(x,y,.24),.228,black,8);
    rod(v(x,y,.24),v(x,y,.337),.095,red,8,.058);
    rod(v(x,y,.316),v(x,y,1.288),.047,red,8);
    for(const z of [.851,1.006])rod(v(x,y,z),v(x,y,z+.083),.05,paint,8);
  }
  for(const y of [491.973,493.858]){
    rod(v(577.053,y,.173),v(577.053,y,.236),.284,lead,8);
    rod(v(577.053,y,.236),v(577.053,y,1.184),.199,orange,9,.126);
    for(const [z,r] of [[.415,.191],[.693,.169],[.995,.144]])
      rod(v(577.053,y,z),v(577.053,y,z+.112),r,black,9,r-.008);
  }
}
function staging(){
  loadingApron();
  B(538.106,465.232,.065,573.932,496.721,.148,road);
  B(538.121,475.224,.135,573.895,496.709,.163,sand);
  B(538.128,481.282,.151,575.004,487.369,.183,ash);
  const west=segment([538.129,465.473],[538.129,496.744]);
  const street=segment([573.971,496.741],[573.971,465.416]);
  wire(west,0,15.55,0);
  wire(west,15.571,22.155,0);
  wire(west,22.191,west.width,0);
  wire(segment([573.977,465.412],[538.14,465.412]),0,35.772,0);
  fenceRun(segment([573.95,491.712],[573.95,487.233]),true,true);
  fenceRun(segment([573.95,481.314],[573.95,475.091]),true,true);
  for(const [a,b] of [[0,4.991],[9.526,15.394],[21.691,31.334]])wire(street,a,b,.025);
  for(const y of [481.342,487.248]){
    rod(v(573.902,y,.146),v(573.902,y,2.71),.082,zinc,7);
    B(573.728,y-.144,.153,574.112,y+.144,.381,lead);
    rod(v(573.968,y,2.532),v(571.863,y,.29),.049,zinc,6);
    B(573.763,y-.079,2.66,574.042,y+.084,2.828,orange);
  }
  for(const y of [487.999,490.632,475.802,478.968])rod(v(573.861,y,.211),v(573.861,y,2.409),.051,zinc,6);
  warning(street,7.903,9.217,.193);
  // Booth beside the locked leaf, with sliding windows and a task lamp.
  B(569.854,488.113,.16,572.315,490.476,.939,paint);
  B(569.852,488.106,2.212,572.319,490.481,2.759,paint);
  for(const x of [569.863,572.211])for(const y of [488.123,490.371])B(x,y,.928,x+.109,y+.111,2.225,ivory);
  for(const f of [segment([572.298,490.39],[572.298,488.171]),segment([572.279,488.101],[569.939,488.101])]){
    f.panel(0,f.width,.917,2.263,-.084,glass);
    f.ledge(f.width*.5-.021,f.width*.5+.022,.944,2.219,-.111,.012,zinc);
    f.ledge(.011,f.width-.011,.932,1.015,-.294,.121,lead);
  }
  B(569.77,488.017,2.741,572.401,490.561,2.894,metal);
  B(569.83,488.099,.917,569.92,490.402,2.296,board);
  B(569.879,490.322,.92,572.211,490.451,2.284,ivory);
  B(570.338,488.501,2.174,571.721,488.777,2.249,lamp);
  emitter(v(571.241,488.311,2.027),3.27,23,0xffe4ba);
  for(const [x,y] of [[546.318,470.612],[546.318,472.175],[553.848,477.328],[554.11,478.823]])fit(pipeRack,v(x,y,.159),0,1,1,46);
  for(const [x,y,n] of [[542.748,490.208,6],[551.502,490.11,9],[555.893,491.419,3],[550.863,493.359,5]]){
    for(let j=0;j<n;j++)B(x,y,.179+j*.135,x+3.373,y+1.426,.302+j*.135,wood);
    for(const u of [.416,2.917])B(x+u,y-.018,.162,x+u+.058,y+1.442,.201+n*.135,lead);
  }
  for(const x of [562.454,566.478]){
    B(x,466.779,.18,x+2.842,473.68,.508,lead);
    B(x,466.789,.494,x+2.843,473.692,2.741,bin);
    for(let i=0;i<25;i++)B(x-.043,466.883+i*.276,.54,x+2.88,466.956+i*.276,2.689,board);
    B(x-.069,466.748,2.736,x+2.896,473.728,2.858,zinc);
    for(const u of [.208,1.202,1.658,2.634])B(x+u,473.666,.464,x+u+.061,473.779,2.713,silver);
  }
}
const metal=new M(0x919494,.41);
function temporaryOffices(){
  const east=segment([573.844,542.431],[573.844,514.594]);
  const west=segment([570.913,514.594],[570.913,542.431]);
  const s=segment([573.842,514.594],[570.912,514.594]),n=segment([570.912,542.431],[573.842,542.431]);
  B(570.907,514.58,.158,573.864,542.468,.428,lead);
  for(const [k,z] of [.427,3.215].entries()) {
    const h=z+2.792;
    const panes=[[2.61,3.944],[8.179,9.491],[13.704,15.01],[19.273,20.596],[24.819,26.139]]
      .map(a=>[...a,z+.877,z+2.041]);
    const doors=k?[]:[[4.865,5.927,z+.037,z+2.166],[18.016,18.946,z+.021,z+2.128]];
    cutWall(east,0,east.width,z,h,[...panes,...doors],paint);
    for(const [a,b,l,t] of panes){
      reveal(east,a,b,l,t,{plane:-.124,frame:nickel,transom:.7,depth:1.935,divisions:2,tint:0x9fadb4,blind:false});
      east.ledge(a-.084,b+.086,l-.082,l+.038,-.13,.093,silver);
      east.ledge(a-.05,b+.051,t-.016,t+.064,-.11,.116,nickel);
      east.ledge(a+.077,b-.068,t-.596,t-.553,-1.793,-1.573,lamp);
      if(a===8.179||a===24.819)east.ledge(a+.03,b-.033,t-.62,t-.025,-.327,-.275,ivory);
    }
    for(const [a,b,l,t] of doors){
      east.ledge(a,b,l,t,-.198,-.046,lead);
      east.ledge(a+.06,b-.071,l+.051,t-.092,-.063,.025,ivory);
      east.ledge(a+.15,b-.134,l+1.289,t-.192,.022,.059,glass);
      east.ledge(b-.321,b-.096,l+.968,l+1.018,.014,.138,zinc);
    }
    for(const f of [s,n,west])f.panel(0,f.width,z,h,.007,paint);
    for(const f of [east,west,s,n]){
      f.ledge(-.028,f.width+.033,z,z+.121,-.22,.067,ivory);
      f.ledge(-.026,f.width+.031,h-.119,h,-.159,.058,nickel);
      f.ledge(-.042,.062,z,h,-.18,.074,ivory);
    }
    for(const x of [.821,4.288,6.343,9.911,12.732,15.918,20.87,23.813,27.161]){
      east.ledge(x-.016,x+.014,z+.119,h-.117,-.024,.047,ivory);
    }
    B(570.889,514.523,h-.12,573.896,542.485,h-.011,silver);
    if(k){
      s.ledge(.159,2.811,z+.289,z+2.491,.041,.182,board);
      letters(s,'POMERLEAU',1.481,z+1.757,2.417,.324,.198,paint);
      s.ledge(.35,2.593,z+1.286,z+1.34,.174,.21,paint);
    }
  }
  // Two small platforms and an exterior metal return stairs with tubular
  // guardrails. Restrict the wire fence to the construction side of the gate.
  B(571.217,511.969,2.986,573.997,514.584,3.159,nickel);
  for(const x of [571.277,573.905])for(const y of [512.067,514.412]){
    rod(v(x,y,.16),v(x,y,4.318),.061,zinc,7);
    B(x-.158,y-.14,.146,x+.151,y+.139,.251,lead);
  }
  for(const z of [3.733,4.283]){
    rod(v(571.275,512.054,z),v(573.909,512.054,z),.026,silver,7);
    rod(v(571.275,512.054,z),v(571.275,514.412,z),.027,silver,6);
  }
  for(let j=0;j<16;j++){
    const y=514.644+.277*j,z=3.159-.175*j;
    B(573.951,y,z-.06,574.919,y+.28,z,nickel);
    if(j%3===0)rod(v(574.853,y,z-.157),v(574.853,y,z+1.119),.032,silver,6);
  }
  for(const x of [574.02,574.867]){
    boxSection(v(x,514.639,3.051),v(x,519.103,.246),.192,.078,lead);
    rod(v(x,514.637,4.257),v(x,519.106,1.452),.029,silver,7);
  }
  const outer=segment([574.969,542.61],[574.977,511.894]);
  wire(outer,16.331,outer.width,.017,.908);
  for(let i=0;i<11;i++){
    const a=i*2.789,b=a+2.775;
    outer.ledge(a,b,.097,.322,-.43,.143,barrier);
    outer.ledge(a,b,.311,.948,-.374,.038,stone);
    for(const u of [a+.438,b-.467])outer.ledge(u-.073,u+.076,.158,.241,.137,.17,lead);
  }
  for(let i=0;i<5;i++){
    const a=.118+i*3.196,b=a+3.18;
    outer.ledge(a,b,.936,2.557,-.143,.057,i===2?board:navy);
    if(i===2){
      letters(outer,'POMERLEAU',(a+b)/2,1.945,2.809,.351,.071,paint);
      outer.ledge(a+.227,b-.238,1.391,1.436,.044,.089,paint);
    }else if(i===1||i===3){
      letters(outer,'UNIVERSITY OF',(a+b)/2,2.012,2.385,.18,.073,paint);
      letters(outer,'TORONTO',(a+b)/2,1.691,2.667,.313,.072,paint);
    }else{
      outer.ledge(a+.291,b-.277,1.234,2.31,.043,.083,ivory);
      for(let j=0;j<4;j++)outer.ledge(a+.383+.489*j,a+.655+.489*j,1.299,2.154,.065,.11,metal);
    }
  }
  // The long line returns to the narrow hoarding at 553.62 in schools.js.
  const turn=segment([572.95,553.684],[574.968,542.584]);
  for(let i=0;i<4;i++){
    const a=turn.width*i/4,b=turn.width*(i+1)/4;
    turn.ledge(a,b-.015,.16,.943,-.564,.029,barrier);
    turn.ledge(a,b-.02,.928,2.608,-.233,-.112,i%2?board:navy);
    turn.ledge(a-.038,a+.047,.231,2.663,-.331,-.07,lead);
    turn.ledge(a+.213,b-.236,1.307,1.341,-.117,-.062,silver);
    if(i%2)letters(turn,'TORONTO',(a+b)/2,1.984,2.32,.286,-.041,paint);
    else letters(turn,'ACADEMIC WOOD',(a+b)/2,1.963,2.341,.172,-.043,ivory);
  }
  const c=segment([574.979,511.891],[571.023,511.891]);
  wire(c,0,c.width,0);
  warning(c,.106,1.451,.076);
  for(const y of [512.422,513.344,518.647,528.26,536.275,543.848]){
    const x=y>543?574.981:575.411;
    rod(v(x,y,.164),v(x,y,.214),.266,lead,8);
    rod(v(x,y,.214),v(x,y,1.126),.184,orange,9,.116);
    for(const [h,r] of [[.449,.168],[.836,.14]])rod(v(x,y,h),v(x,y,h+.104),r,black,9);
  }
}
export function workYard(){
  group('德文郡街工料场和现场办公室 · Devonshire Place staging yard and site offices');
  staging();temporaryOffices();
}
