// Tucked under the north end of the bleachers, the brick wicket predates
// the separate, stainless-clad box office with two sets of raised letters.
import { M, B, v, X, Y, Z, pair, panel, quad, rod, place, inscription, emitter } from './bloor/detail.js';
import { plate } from './park-east/common.js';
import { varsityLetters } from './bloor/arena-type.js';
import { brick, clay, white, zinc, silver, stainless, guard, alloy, bronze, paving, glass, window,
  black, night, navy, tube, liner, varsityMark, beam } from './varsity-materials.js';
export function ticketOffice(){
  forecourt();
  delivery();
  entry();
  B(692.768,601.976,.042,710.121,610.23,.169,paving);
  B(703.076,601.741,.099,709.394,603.305,3.431,brick);
  B(701.887,601.969,2.528,709.465,603.327,3.479,clay);
  B(701.822,601.905,3.452,709.544,603.439,3.546,silver);
  place(v(709.109,603.352,2.73),X.scale(-1),()=>{
    inscription('VARSITY CENTRE',0,0,.063,6.619,.431,white);
    inscription('299 BLOOR STREET WEST',4.257,0,-.149,2.386,.093,white);
  });
}

const pearl=new M(0xc7cbc6,.49),grey=new M(0x747a77,.463),milky=new M(0xe1e7dd,-6),
  slate=new M(0x292d31,.343),rubber=new M(0x2f3432,.28);
function boothFront(width,entry){
  // Brushed steel returns, glazed transaction windows and a recessed
  // pass-through tray protected by the small counter glass.
  const n=entry?2:1,opening=entry?2.132:1.094,start=(width-opening)*.5;
  B(0,-.018,.137,width,.213,.319,grey);
  B(0,.024,.277,width,.185,.865,liner);
  B(0,-.034,2.506,width,.121,2.797,alloy);
  for(const side of pair){
    const left=side===-1?0:width-start,right=left+start;
    B(left,0,.303,right,.162,2.551,silver);
    for(const f of [.398,.726]){
      const x=left+start*f;
      B(x,-.012,.314,x+.012,.009,2.534,grey);
    }
    const m=left+start/2;
    if(side===-1||!entry){
      const p=v(m,-.029,1.879);
      rod(p,v(m,-.068,1.879),.364,pearl,24);
      rod(p.add(v(0,-.034,0)),p.add(v(0,-.055,0)),.34,white,24);
      varsityMark(v(m,-.087,1.643),X,.47);
    }else{
      B(m-.327,-.082,.429,m+.369,.026,2.377,grey);
      panel(m-.299,m+.327,-.088,.463,2.349,milky);
      B(m-.307,-.103,1.33,m+.332,-.061,1.368,pearl);
    }
  }
  for(let j=0;j<n;j++){
    const a=start+opening*j/n,b=a+opening/n,m=(a+b)/2;
    B(a,-.086,.294,b,.076,1.057,pearl);
    B(a+.029,-.116,.347,b-.032,-.069,.426,grey);
    for(const x of [a,b-.047])B(x,-.078,.296,x+.047,.169,2.546,stainless);
    panel(a+.038,b-.038,.071,1.089,2.509,window);
    B(a,-.082,2.097,b,.093,2.157,alloy);
    B(a,-.241,1.039,b,.277,1.114,stainless);
    B(m-.238,-.184,1.113,m+.238,.218,1.119,rubber);
    B(m-.207,-.15,1.118,m+.207,.141,1.127,alloy);
    for(const y of [-.102,.248])B(m-.203,y,1.118,m+.203,y+.022,1.155,grey);
    rod(v(m,.084,1.61),v(m,-.027,1.61),.091,grey,16);
    for(let j=0;j<5;j++)B(m-.061,-.032,1.571+j*.019,m+.061,-.027,1.58+j*.019,black);
    B(m-.174,.487,1.143,m+.174,.591,1.409,slate);
    B(m-.131,.412,.697,m+.133,.622,1.177,grey);
  }
}
function delivery(){
  B(703.378,603.368,.125,708.747,608.287,.223,slate);
  B(703.461,603.554,.215,708.793,603.679,2.775,liner);
  B(703.487,603.643,.22,703.607,608.386,2.722,grey);
  for(let i=0;i<5;i++){
    const y=603.681+i*.929;
    B(703.429,y,.245,703.501,y+.923,2.615,i===2?alloy:pearl);
    if(i===2){
      B(703.387,y+.015,.224,703.478,y+.914,.473,bronze);
      B(703.391,y+.664,1.014,703.449,y+.821,1.17,silver);
      B(703.342,y+.668,1.117,703.421,y+.807,1.151,black);
    }
  }
  place(v(708.812,608.291),X.scale(-1),()=>boothFront(5.346,true));
  place(v(708.796,603.647),Y,()=>boothFront(4.617,false));
  for(const x of [704.71,707.041]){
    B(x-.482,604.025,.218,x+.449,604.546,2.277,alloy);
    for(const z of [.442,.791,1.142,1.692])B(x-.472,604.372,z,x+.446,604.653,z+.052,pearl);
    B(x-.192,605.714,.663,x+.205,606.114,.762,black);
    rod(v(x,605.916,.22),v(x,605.916,.686),.041,guard,6);
  }
  // The 2026 oblique view #170 shows letters above both fascia returns.
  B(702.622,603.27,2.634,709.359,609.456,3.129,silver);
  B(702.628,603.334,2.63,709.342,609.438,2.715,slate);
  B(702.663,603.412,3.119,709.322,609.425,3.211,grey);
  for(const x of [702.608,709.281])B(x,603.232,3.086,x+.093,609.471,3.272,alloy);
  for(const y of [603.29,609.389])B(702.687,y,3.057,709.286,y+.095,3.281,pearl);
  for(const x of [702.591,709.349])for(let j=0;j<6;j++)
    B(x,603.347+j*1.016,2.694,x+.037,604.351+j*1.016,3.119,pearl);
  for(let i=0;i<6;i++){
    const x=702.583+1.133*i;
    B(x,609.438,2.65,x+1.122,609.492,3.131,pearl);
    B(x+.31,608.829,2.609,x+.667,608.986,2.633,tube);
  }
  for(let j=0;j<3;j++)emitter(v(703.543+j*2.324,608.919,2.583),4.289,9.217,0xffebcc,3);
  for(const [at,axis] of [[v(705.941,609.179),X.scale(-1)],[v(709.136,606.197),Y]]){
    place(at,axis,()=>{
      B(-2.292,-.051,3.294,2.292,.023,3.361,guard);
      for(const x of [-2.111,-.969,.267,1.462,2.06])B(x-.021,-.066,3.198,x+.026,.053,3.439,bronze);
      varsityLetters(0,'VARSITY',3.323,.901,.092,white);
    });
  }
  for(const x of [706.971,708.339]){
    B(x-.422,604.234,3.211,x+.41,605.221,3.307,bronze);
    B(x-.389,604.261,3.302,x+.382,605.206,3.531,pearl);
    for(let j=0;j<7;j++)B(x-.327,604.267,3.334+j*.027,x+.295,604.243,3.343+j*.027,grey);
    rod(v(x,604.744,3.524),v(x,604.744,3.541),.29,guard,14);
    rod(v(x,604.744,3.538),v(x,604.744,3.553),.082,silver,9);
  }
}
function gate(a,b,y) {
  const n=Math.round((b-a)/.128);
  for(const x of [a,b])B(x-.057,y-.077,.096,x+.057,y+.077,2.302,black);
  for(const z of [.296,1.99])B(a,y-.049,z,b,y+.048,z+.069,black);
  for(let j=1;j<n;j++){
    const x=a+(b-a)*j/n;
    B(x-.013,y-.016,.245,x+.014,y+.017,2.168,black);
  }
}
function entry(){
  for(let j=0;j<6;j++){
    const y=602.341+j*1.294;
    B(692.933,y,.164,710.109,y+.013,.173,grey);
  }
  for(const x of [693.611,695.862,698.122,700.38,702.631,704.889,707.146,709.403])
    B(x,601.989,.163,x+.014,610.228,.175,grey);
  gate(693.787,695.12,602.269);gate(701.729,703.187,602.269);
  // Open central leaves are folded back along the walls of the passage.
  for(const x of [695.098,701.739]){
    place(v(x,602.27),Y.scale(-1),()=>gate(0,1.421,0));
    B(x-.09,602.09,.132,x+.071,602.237,2.518,black);
    for(const z of [.533,1.028,1.734])rod(v(x,602.248,z),v(x,602.248,z+.121),.041,alloy,6);
  }
  B(695.02,602.124,2.211,703.128,602.306,2.461,black);
  B(696.606,602.14,2.389,701.699,602.285,3.413,night);
  for(const x of [697.327,699.094,700.843]){
    B(x-.654,602.267,2.433,x+.658,602.304,3.374,white);
    if(x===699.094)varsityMark(v(x,602.311,2.532),X.scale(-1),.683);
    else place(v(x,602.332,2.529),X.scale(-1),()=>{
      B(-.612,.006,.24,.622,.015,.556,navy);
      inscription(x<699?'VARSITY':'CENTRE',-.543,0,.29,1.086,.16,white);
      inscription('TORONTO',-.53,0,-.023,1.01,.149,navy);
    });
    for(const dx of pair)B(x+dx*.489-.022,602.124,3.371,x+dx*.489+.022,602.264,4.237,guard);
  }
}

// North corner of the track, from the 2025 aerial and the approach to
// the double-sided sign. A dogleg in the railing encloses the blue apron.
function forecourt(){
  const path=[[672.158,615.708],[674.399,612.481],[678.254,609.602],[681.924,605.508],
    [685.447,600.525],[690.826,603.899],[694.218,603.919],[694.194,602.275]];
  const blue=new M(0x5e7fa2,.198),pale=new M(0xc6bfb3,.0214);
  // Follow the outside of the curved track up to the gate. Keep the
  // 200 m start and its lane paint proud of this infill.
  plate([[602.87,567.194],[689.033,567.151],[689.06,598.943],...path.slice(0,5).reverse(),
    [670.104,615.415],[615.164,615.414],[603.175,595.116]],.136,blue);
  plate([[690.955,615.988],[672.019,615.984],...path,[709.997,602.27],[710.112,616.227]],.158,paving);
  for(let i=0;i<path.length-1;i++){
    const a=v(...path[i]),d=v(...path[i+1]).sub(a);
    place(a,d.unit(),()=>{
      const len=d.len(),n=Math.ceil(len/1.93);
      B(0,-.11,.124,len,.134,.237,grey);
      for(let j=0;j<=n;j++){
        const x=len*j/n;
        B(x-.041,-.047,.137,x+.041,.053,2.245,black);
        B(x-.067,-.071,2.194,x+.066,.07,2.27,grey);
        if(j===n)break;
        for(let k=1;k<13;k++){
          const p=x+.083333*k*len/n;
          B(p-.012,-.017,.255,p+.012,.021,2.303,slate);
        }
      }
      for(const z of [.299,.613,2.051,2.146])B(0,-.024,z,len,.038,z+.05,black);
    });
  }
  // Concrete seat wall shown beyond the corner in the Bloor photographs.
  for(const [a,b] of [[[685.422,602.234],[688.766,604.24]],[[689.207,604.511],[690.364,605.235]],
    [[690.738,605.367],[694.131,605.432]]]){
    const origin=v(...a),d=v(...b).sub(origin);
    place(origin,d.unit(),()=>{
      B(.117,-.152,.133,d.len()-.114,.163,.406,paving);
      B(0,-.296,.401,d.len(),.298,.661,pale);
      B(.012,-.301,.629,d.len()-.01,.306,.653,pearl);
    });
  }
  for(let j=0;j<12;j++){
    const x=684.534+2.275*j;
    B(x,x<690?605.448:610.233,.154,x+.014,616.067,.162,grey);
  }
  for(let j=0;j<4;j++)B(678.156,610.211+j*1.439,.153,709.998,610.225+j*1.439,.164,grey);
}
