// Local axes are +X north along Spadina, +Y behind the glazing.
// Bank and tower occupy different recessed planes. The rooms are
// modelled as visible display depths, not navigable interiors.
import {B,v,rod,ink,cream,brass,stone,lead,wall,ash,panel,zinc,paint,glow,span,line,concrete}
  from '../spadina-link/detail.js';
import {M} from '../../../engine/geometry/context.js';
const ruby=new M(0xa32135),lemon=new M(0xecbc5e),pale=new M(0xe1d9cd);
const lamp=new M(0xffdda1,1.53),walnut=new M(0x684534),steel=new M(0x686a6b,.48);
function workstation(x,y,z,back=ink){
  B(x-.43,y,z,x+.43,y+.52,z+.061,walnut);
  for(const u of [x-.389,x+.351])B(u,y+.057,.336,u+.039,y+.48,z,steel);
  B(x-.144,y+.28,z+.065,x+.144,y+.46,z+.092,ink);
  B(x-.026,y+.307,z+.066,x+.026,y+.345,z+.42,steel);
  B(x-.291,y+.264,z+.24,x+.291,y+.311,z+.664,back);
  panel(x-.254,x+.255,y+.253,z+.269,z+.634,lead);
  B(x-.181,y+.039,z+.062,x+.179,y+.162,z+.088,slate);
}
const slate=new M(0x3d4141);
function drums(x,y,z,ceiling=z+.786){
  rod(v(x,y,z),v(x,y,ceiling),.015,steel,5);
  rod(v(x,y,z),v(x,y,z+.222),.216,lamp,12);
  rod(v(x,y,z+.198),v(x,y,z+.236),.227,ink,12);
}
function facing(f,draw){
  const a=f.at(f.width,0),b=f.at(0,0);
  span([a.x,a.y],[b.x,b.y],draw);
}
export function branch268(f){
  facing(f,w=>{
    const gap=w/Math.round(w/3.117);
    const door=w-1.5*gap;
    B(door-gap*.458,-.482,3.221,door+gap*.354,.056,3.38,slate);
    B(door-gap*.438,-.421,3.19,door+gap*.338,-.31,3.239,lamp);
    line('268',door,-.024,2.923,.675,.21,cream);
    B(door-gap*.5,-.17,1.029,door-gap*.5+.264,.066,1.541,steel);
    for(const h of [1.172,1.239,1.306])panel(door-gap*.5+.041,door-gap*.5+.212,-.186,h,h+.028,ink);
    for(const x of [1.14,2.29]){
      B(x-.451,.624,.52,x+.451,1.312,2.216,ruby);
      B(x-.374,.537,.699,x+.374,.64,1.763,stone);
      B(x-.269,.513,1.207,x+.269,.542,1.599,ink);
      panel(x-.226,x+.231,.502,1.239,1.561,slate);
      B(x-.194,.452,1.029,x+.201,.536,1.093,iron);
      B(x-.178,.471,.814,x+.18,.519,.886,ink);
      line('CIBC',x,.596,1.969,.55,.135,cream);
    }
    // ATM enclosures open onto the first window. Keep the queue
    // between these and the counter rather than behind a poster.
    B(.258,1.292,.506,gap-.395,1.487,2.423,slate);
    B(.278,.58,2.222,gap-.449,1.481,2.366,iron);
    B(.42,.602,2.191,gap-.621,.732,2.261,lamp);
    for(const x of [1.14,2.29]){
      B(x+.226,.446,1.005,x+.31,.534,1.148,slate);
      panel(x+.24,x+.3,.44,1.069,1.106,lemon);
      B(x-.213,.441,1.073,x+.178,.53,1.112,steel);
    }
    // Existing stone fins divide the six lights. The red posters sit
    // against the two end reveals of the work area, off the desk axis.
    for(const [x,y] of [[gap*1.62,.794],[gap*3.52,.917]]){
      B(x-.573,.904,.509,x+.557,1.481,1.092,walnut);
      B(x-.604,.874,1.069,x+.581,1.484,1.131,stone);
      workstation(x,y,1.137);
      drums(x,y,2.983,4.016);
    }
    B(gap*2+.109,1.036,.508,gap*3-.613,1.579,.821,slate);
    B(gap*2+.086,.983,.784,gap*3-.584,1.533,.943,ruby);
    B(gap*2+.119,1.411,.907,gap*3-.612,1.553,1.395,ruby);
    for(const x of [gap*1.19,gap*3.147]){
      B(x-.314,.485,1.279,x+.343,.532,2.474,ruby);
      line('CIBC',x,.468,2.169,.504,.133,pale);
      for(let j=0;j<3;j++)panel(x-.245,x+.203-j*.084,.476,1.592+j*.105,1.624+j*.105,pale);
      B(x-.01,.489,2.466,x+.01,.52,4.015,steel);
    }
    // Existing recessed glass at bay five is unobstructed. Close the
    // back with a glass partition before the 2.816 m backing plane.
    B(gap*4+.03,1.553,.147,gap*5-.369,2.799,.191,stone);
    const post=gap*4+.071;
    B(post,2.378,.162,post+gap-.527,2.47,2.616,steel);
    panel(post+.063,post+gap-.614,2.372,.358,2.457,slate);
    B(post+gap*.375,2.324,.167,post+gap*.402,2.413,2.562,steel);
    B(post+.033,2.116,2.548,post+gap-.568,2.409,2.635,lamp);
    B(w-gap+.116,1.142,.514,w-.694,1.583,1.448,walnut);
    B(w-gap+.108,1.037,1.421,w-.62,1.598,1.491,cream);
    B(w-1.369,1.236,1.467,w-.937,1.433,1.754,iron);
    for(let j=0;j<Math.round(w/3.117);j++){
      const x=j*gap;
      B(x,-.104,5.382,x+.076,.14,8.831,zinc);
      B(x+.071,.126,6.443,x+gap,.191,6.523,steel);
      for(let k=0;k<5;k++)B(x+gap-.606,.476,7.886+k*.122,x+gap-.388,.535,7.914+k*.122,pale);
      B(x+.151,-.188,.491,x+gap-.362,.173,.568,stone);
    }
  });
}
const iron=new M(0x373535,.37);
function grillePanel(l,r){
  for(let k=0;k<5;k++)B(l+.131,.471,1.257+k*.125,r-.128,.555,1.301+k*.125,zinc);
}
// Ground-floor interior survey. The street wall of 139580 is only
// 2.90 m from its western return. Its two middle offices face glazing on
// the opposite side of the building; leave a masonry core at that point.
// On 139582 the southern return starts 0.83 m into the curved street bay.
const limestonePanel=new M(0xb4ab98,.0214);
function streetRoom(w,n,id,y){
  const pitch=w/n;
  const recess=(a,b,back,m)=>{
    if(b-a<.055)return;
    panel(a,b,back,.507,4.466,m);
    B(a,.768,.487,b,back+.013,.509,slate);
    B(a,.977,4.459,b,back+.013,4.479,pale);
    for(const u of [a+.015,b-.015])B(u-.014,.914,.507,u+.014,back+.006,4.465,m);
  };
  if(id===139582){
    const inner=y< -342.8?2.607:y< -340?2.079:2.42;
    const start=y< -342.8?.924:0;
    if(start) recess(0,start,1.154,slate);
    recess(start,w,inner,y< -340?limestonePanel:pale);
    if(y< -342.8){
      const a=start+.103;
      B(a,1.917,.509,w-.267,inner,1.282,lead);
      B(a-.043,1.862,1.248,w-.211,inner,1.337,stone);
      B(a+.136,2.046,1.329,a+.56,2.452,1.761,steel);
      for(const u of [a+.119,w-.477])B(u,1.952,1.331,u+.062,2.149,3.827,walnut);
      B(a+.071,1.883,2.518,w-.361,2.295,2.603,oak);
      B(a+.104,1.917,2.479,w-.389,2.047,2.53,lamp);
      // Support the front timber valance from the soffit.
      for(const p of [.29,w-.332])B(p,1.071,2.73,p+.041,1.137,3.841,steel);
    }else if(y< -340){
      B(.137,inner-.299,.507,w-.29,inner,3.043,olive);
      panel(.168,w-.321,inner-.308,1.953,2.933,slate);
      B(.203,inner-.369,2.054,.27,inner-.287,2.534,brass);
    }else{
      B(.259,1.79,.504,w-.338,2.306,1.037,oak);
      B(.243,1.759,1.011,w-.319,2.346,1.136,olive);
      B(.373,2.278,1.382,w-.419,2.446,2.483,walnut);
      panel(.416,w-.46,2.264,1.436,2.437,pale);
      panel(.477,w-.531,2.253,1.621,1.972,claret);
    }
    return;
  }
  for(let i=0;i<n;i++){
    const l=i*pitch,r=l+pitch;
    // First bay meets the south plinth, fourth and fifth face the
    // intervening 2.05 m west window, last meets the north entrance.
    const a=l+(i===0?1.303:0),back=[2.27,2.398,2.212,1.554,1.56,2.137][i]||1.51;
    if(i===0)recess(l,a,1.154,lead);
    recess(a,r,back,i===1||i===4?limestonePanel:pale);
    B(a+.087,back-.292,3.743,r-.116,back,3.841,ash);
    B(a+.132,back-.278,3.701,r-.171,back-.129,3.756,lamp);
    if(i===0||i===1){
      const c=(a+r)*.5;
      B(a+.114,back-.562,.509,r-.177,back-.081,1.017,walnut);
      B(a+.096,back-.617,1.003,r-.149,back-.047,1.119,i?olive:claret);
      const width=i?.858:.47;
      B(c-width,back-.119,1.609,c+width,back+.009,2.738,lead);
      panel(c-width+.044,c+width-.042,back-.131,1.654,2.687,i?slate:limestonePanel);
      panel(c-width*.724,c+width*.726,back-.14,1.822,2.167,i?olive:walnut);
      if(i)B(c-.222,back-.18,2.184,c+.178,back-.095,2.561,brass);
    }else if(i===2){
      for(const x of [a+.18,r-.617])B(x,back-.426,.512,x+.328,back,2.474,steel);
      B(a+.133,back-.461,2.449,r-.237,back+.01,2.573,walnut);
      B(a+.597,back-.369,.512,r-.686,back-.035,1.21,oak);
      B(a+.563,back-.409,1.197,r-.653,back,1.296,stone);
      B(a+.877,back-.268,1.295,a+1.206,back-.061,1.893,lead);
      for(const p of [l+.278,r-.397])B(p,1.063,3.001,p+.049,1.128,3.837,steel);
    }else if(i===4){
      for(const p of [l+.201,r-.431])B(p,1.237,.505,p+.161,1.557,3.623,walnut);
      B(l+.235,1.359,2.472,r-.31,1.566,3.163,slate);
    }
  }
}
export function collegeRooms(f,id){
  facing(f,w=>{
    const n=Math.max(1,Math.round(w/3.18)),pitch=w/n;
    if(id===139580||id===139582)streetRoom(w,n,id,f.at(w*.5,0).y);
    for(let i=0;i<n;i++){
      const l=i*pitch,r=l+pitch-.231,c=(l+r)*.5;
      if(r-l<.62)continue;
      B(l,-.098,.512,r,.459,.584,stone);
      B(l,.04,4.275,r,.425,4.363,zinc);
      B(l,.489,3.81,r,1.111,3.92,pale);
      B(l+.089,.478,3.737,r-.093,.537,3.789,lamp);
      B(c-.027,.345,2.716,c+.034,.464,4.382,iron);
      if(id===139582){
        // The winding return has three separate street-facing spans,
        // each with i=0. Key their contents to the surveyed endpoints.
        const y=f.at(w*.5,0).y;
        if(y<-342.8){
          B(l+.161,.616,1.069,r-.12,1.099,1.173,stone);
          B(l+.167,.733,1.169,l+.985,1.063,1.689,steel);
          panel(l+.196,l+.91,.721,1.256,1.514,ink);
          B(l+.259,.619,1.38,l+.831,.761,1.45,brass);
          for(const x of [l+.42,l+.626])B(x,.64,1.188,x+.109,.742,1.319,cream);
          B(c+.218,.818,1.161,c+.274,.893,1.57,steel);
          B(c+.017,.799,1.482,c+.494,.943,1.835,ink);
          B(r-.491,.7,1.17,r-.281,.985,1.397,walnut);
          B(r-.447,.763,1.394,r-.309,.954,1.667,slate);
          B(l+.124,1.097,2.042,r-.138,1.15,2.774,oak);
          B(l+.176,.936,2.046,r-.166,1.133,2.141,lamp);
        }else if(y<-340){
          for(const x of [l+.146,r-.294])B(x,.677,1.077,x+.079,1.116,2.482,walnut);
          for(const z of [1.396,1.926,2.394])B(l+.164,.677,z,r-.226,1.101,z+.054,oak);
          for(const [u,z,k,h] of [[.332,1.45,claret,.288],[.544,1.45,pale,.311],[.916,1.45,olive,.201],
            [.646,1.98,iron,.243],[.869,1.98,lemon,.217]])B(l+u,.748,z,l+u+.166,.994,z+h,k);
        }else{
          B(l+.107,.63,1.083,r-.135,1.037,1.184,walnut);
          B(l+.218,.823,1.18,r-.234,1.081,1.526,olive);
          B(c-.026,.819,2.424,c+.026,.862,3.874,iron);
          B(c-.221,.643,2.336,c+.212,1.043,2.528,lamp);
        }
      }else if(id===139580){
        // The original glazing is 438 mm inside the masonry. Keep
        // the front worktops beside the existing low stone sills.
        B(l+.098,.957,1.063,l+.218,1.137,3.794,pale);
        if(i===0||i===1){
          B(l+.127,.704,1.064,r-.149,1.133,1.227,walnut);
          B(l+.144,.912,1.209,r-.173,1.104,1.676,i===1?olive:claret);
          const u=i?c+.388:c-.294;
          B(u-.019,.733,2.119,u+.019,.783,3.849,steel);
          B(u-.204,.573,2.006,u+.219,.92,2.224,lamp);
        }else if(i===2){
          B(l+.172,.629,1.056,r-.198,1.072,1.215,brass);
          B(l+.226,.777,1.194,c+.12,1.073,1.722,steel);
          panel(l+.324,c+.016,.768,1.273,1.54,slate);
          B(c+.338,.769,1.212,c+.892,.983,1.279,walnut);
          for(const z of [1.28,1.437])B(c+.631,.795,z,c+.836,.964,z+.151,cream);
          B(l+.191,.976,2.413,r-.177,1.147,3.048,slate);
          B(l+.257,.956,2.389,r-.249,1.121,2.444,lamp);
        }else if(i===3||i===5){
          const d=i===3?1.257:1.773,u=i===3?l+.345:r-1.56;
          B(l+.189,d+.132,.511,r-.155,d+.293,3.661,i===3?walnut:lead);
          B(u,d,.511,u+1.191,d+.189,2.921,steel);
          panel(u+.084,u+1.123,d-.011,.622,2.831,i===3?slate:pale);
          B(u+.972,d-.081,1.688,u+1.016,d+.038,2.103,brass);
          B(u-.058,d-.112,2.911,u+1.221,d+.228,3.077,lamp);
        }else{
          B(l+.181,.932,1.061,r-.109,1.138,2.291,walnut);
          for(const z of [1.328,1.772,2.262])B(l+.223,.667,z,r-.154,.984,z+.049,oak);
          for(const [u,z,m] of [[.329,1.378,claret],[.595,1.378,cream],[1.595,1.823,olive],[1.853,1.823,pale]])
            B(l+u,.703,z,l+u+.191,.94,z+.279,m);
        }
      }else if(id===139579){
        for(let j=0;j<6;j++){
          const u=l+.144+j*(r-l-.31)/6;
          B(u,.623,.641,u+.036,1.124,3.77,walnut);
        }
        B(l+.098,.509,1.173,r-.094,.534,1.968,ink);
        grillePanel(l,r);
      }else{
        for(const u of [l+.041,r-.241]){
          B(u,.781,1.036,u+.192,1.016,3.673,pale);
          B(u+.051,.749,1.042,u+.076,.829,3.687,ash);
        }
        if(i===0||i===3||i===5){
          workstation(c-.19,.594,1.091);
          drums(c-.143,.817,2.971);
          B(c+.482,.596,1.123,c+.742,.756,1.512,wall.ox);
          B(c+.469,.58,1.514,c+.756,.766,1.56,brass);
        }else{
          B(l+.158,1.045,.726,r-.119,1.129,3.612,walnut);
          for(let j=0;j<4;j++){
            const z=1.088+j*.473;
            B(l+.173,.818,z,r-.114,1.097,z+.057,oak);
            for(const [k,t] of [olive,pale,claret,ink,ash,lemon].entries()){
              const u=l+.241+k*.107;
              B(u,.849,z+.061,u+.092,1.03,z+.371+(k%3)*.031,t);
            }
          }
        }
      }
    }
  });
}
const oak=new M(0xb4845e),olive=new M(0x6f795b),claret=new M(0x804439);
export function leasing(a,b,base){
  const width=(b-a)/15;
  const u=i=>a+width*i;
  for(const j of [2,5,8,12]){
    B(u(j)-.061,.528,.28,u(j)+.06,3.872,base-.34,stone);
    for(let k=0;k<4;k++)B(u(j)+.171+k*.133,.651,.386,u(j)+.22+k*.133,.726,3.332,walnut);
  }
  // 666 and 139105 share this ground floor. The western elevator
  // core begins behind the first bank of windows. Keep all joinery
  // on the street side and the two entry bays clear.
  for(const j of [2.87,12.791]){
    const x=u(j);
    B(x-.742,.936,.268,x+.737,1.839,1.032,walnut);
    B(x-.796,.91,1.025,x+.792,1.875,1.094,cream);
    workstation(x,1.081,1.096);
    drums(x,1.317,base-1.19,base-.319);
  }
  for(const j of [6.59,7.442]){
    const x=u(j);
    B(x-.788,1.137,.268,x+.776,1.756,.657,lead);
    B(x-.802,1.013,.639,x+.787,1.787,.798,olive);
    B(x-.793,1.732,.741,x+.783,1.897,1.314,olive);
  }
  B(u(8.701),2.733,.266,u(11.438),2.836,3.682,pale);
  for(const j of [9.32,10.035]){
    const x=u(j);
    B(x,2.609,.266,x+1.411,2.741,2.784,steel);
    panel(x+.071,x+1.349,2.597,.462,2.631,slate);
    B(x+.682,2.535,.287,x+.728,2.621,2.73,pale);
    B(x+.133,2.391,2.711,x+1.189,2.786,2.841,lamp);
  }
  B(u(8.63),1.48,.264,u(8.716),2.892,3.711,walnut);
  B(u(11.396),1.511,.264,u(11.463),2.894,3.697,steel);
  B(u(14),1.213,.269,u(14.872),1.795,.693,walnut);
  B(u(14),1.689,.693,u(14.872),1.843,1.228,olive);
  for(const j of [9.5,10.5]){
    const x=u(j);
    B(x-.713,.367,.384,x+.712,.44,.473,lead);
    line('666',x,.251,2.978,.751,.22,cream);
  }
}
export function directory(c,a,b,no){
  const x=a-.339;
  B(x-.169,-.291,1.081,x+.169,-.043,1.712,zinc);
  panel(x-.134,x+.133,-.293,1.484,1.669,ink);
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const u=x-.102+.069*k,z=1.173+.068*j;
    B(u,-.308,z,u+.048,-.29,z+.043,stone);
  }
  if(no==='710'){
    B(b+.103,-.132,1.835,b+1.145,.052,2.586,brass);
    panel(b+.156,b+1.094,-.151,1.882,2.546,lead);
    for(let i=0;i<5;i++)B(b+.211,-.175,1.963+.099*i,b+.826,-.148,1.982+.099*i,stone);
    line('710',c,-1.578,base710,1.291,.264,cream);
    for(const s of [-1,1])B(c+s*1.813-.092,-.395,2.36,c+s*1.813+.091,-.089,2.764,lamp);
  }
}
const base710=3.225;
