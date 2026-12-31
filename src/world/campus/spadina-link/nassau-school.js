import {raisedPlanting} from "./garden-beds.js";
import {fitRoom} from './parcel-interiors.js';
// 21 Nassau. City HCD vol 2 p.142, Context conversion account, 2025
// orthophoto and the #310 tour. Window subdivisions away from the
// photographed east wing, private furnishings and garden layouts inferred.
import {M,B,v,rod,span,panel,pair,paint,iron,zinc,lead,brass,cream,glow,stone,
  ash,limestone,ink,glass,under,pane,lights,line,side,ellipse,tri} from './detail.js';
import {nassauLobby,nassauGardens} from './plan.js';
import {loftRoom} from './market-rooms.js';

const clay=new M(0x904b3b,.0215), buff=new M(0xc8b096,.0214),
  enamel=new M(0x364654,.39), frame=new M(0xa7a9a4,.48),
  course=new M(0xb27c64,.0215), path=new M(0xab957e,.0214);

export function lobby(){
  // Continuous canopy in the 2025 aerial and HCD vol. 2, p.142.
  // Sightlines through to the main entrance stay open.
  const shade=new M(0x61704a,.0217),loam=new M(0x5d452e,.0217);
  for(const [x,y,w]of [[17.431,-634.536,2.342],[31.832,-634.668,3.469],
     [50.423,-635.148,4.433],[66.983,-636.618,2.641],[81.025,-636.148,2.381]]){
    under(x-w,x+w,y-.885,y+.684,.152,shade);
    under(x-.612,x+.637,y-.622,y+.611,.164,loam);
    for(const s of [-1,1]){
      const a=s<0?x-w+.12:x+.728,b=s<0?x-.722:x+w-.103;
      under(a,b,y-.776,y+.104,.16,loam);
      raisedPlanting(a,b,.163,w>3?0:2,y+.519);
    }
  }
  const [x,y,w,d]=nassauLobby;
  span([x,y],[x-w,y],()=>{
    // A narrow glazed pivot door and two fixed lights. The image of the
    // lobby is seen through both the front screen and a second inner door.
    B(0,-.16,.047,w,d,.175,stone);
    // Enclose only the sides and back of the lobby. The glazing stays clear.
    for(const u of [.026,4.24]){
      side(u,0,d,.172,3.094,glass, u < 1);
      for(const t of [.026,1.237,2.443,d])B(u-.035,t-.034,.164,u+.035,t+.037,3.106,frame);
    }
    for(const [a,b] of [[.06,.507],[.546,1.604],[1.661,2.771],[2.818,3.871],[3.923,4.21]]){
      panel(a,b,.046,.187,3.055,glass);
      B(a,.004,.177,b,.103,.244,frame);
      B(a-.027,-.018,.179,a+.023,.081,3.133,frame);
    }
    B(.02,-.043,2.391,4.228,.086,2.471,frame);
    B(.498,-.053,.206,1.649,.087,.374,frame);
    B(1.529,-.117,.843,1.581,-.034,1.456,lead);
    B(1.529,-.037,.271,1.592,.031,2.402,frame);
    panel(.041,4.18,d-.012,.172,3.077,enamel);
    for(const a of [.221,1.322,2.423]){
      B(a,1.827,.176,a+.051,1.939,2.862,iron);
      panel(a+.038,a+1.081,1.914,.324,2.699,glass);
    }
    for(const t of [.663,2.53])B(.73,t,3.014,3.42,t+.158,3.055,glow);
    B(.012,-.081,3.054,4.27,d,3.185,ash);
    B(4.238,.174,.171,w,.323,3.147,clay);
    B(4.248,.109,1.889,w,.238,2.298,buff);
    B(4.51,.052,.173,5.051,.286,1.579,zinc);
    for(let j=0;j<5;j++)B(4.563,.038,.937+j*.091,4.91,.058,.969+j*.091,lead);
    B(4.766,-.617,.177,5.348,-.119,.896,paint.yellow);
    B(4.722,-.683,.874,5.369,-.089,.954,paint.yellow);
    for(let j=0;j<5;j++)B(4.8+j*.108,-.639,.22,4.814+j*.108,-.604,.831,paint.yellow);
    B(-.371,-1.286,3.123,w+.248,.179,3.787,enamel);
    B(-.414,-1.336,3.756,w+.29,.245,3.821,frame);
    B(-.347,-1.254,3.095,w+.218,.145,3.131,buff);
    for(let j=0;j<10;j++){
      const a=.673+j*.226;
      panel(a,a+.211,-1.302,3.416,3.658,cream);
      line('KENSINGTON'[j],a+.106,-1.312,3.537,.17,.197,enamel);
    }
    line('MARKET LOFTS',1.799,-1.313,3.299,2.134,.097,cream);
    line('21',4.368,-1.311,3.529,.426,.246,cream);
    line('NASSAU',4.367,-1.312,3.299,.559,.094,cream);
    rod(v(4.84,-1.397,3.87),v(4.84,-1.397,3.043),.052,zinc,8);
    rod(v(4.84,-1.397,3.043),v(5.387,-.179,2.811),.053,zinc,8);
    rod(v(5.387,-.179,2.811),v(5.387,-.179,.24),.053,zinc,8);
    B(-.16,-8.86,.036,w+.126,-.123,.164,path);
    for(let k=0;k<9;k++){
      const t=-.502-k*.977;
      B(-.16,t-.27,.162,w+.126,t,.17,course);
      for(let j=1;j<24;j++)B(-.16+j*.244,t-.266,.169,-.152+j*.244,t,.174,ash);
    }
  });
}

function garden(a,b,arrangement=0){
  B(a,-1.237,.126,b,-.433,.362,buff);
  B(a-.013,-1.255,.333,b+.016,-.411,.421,limestone);
  B(a+.069,-1.184,.419,b-.071,-.51,.435,lead);
  raisedPlanting(a,b,.436,arrangement);
  const n=Math.max(2,Math.ceil((b-a)/.57));
  for(let k=1;k<n;k++){
    const x=a+(b-a)*k/n;
    panel(x-.006,x+.006,-1.239,.137,.332,lead);
  }
}
function schoolLight(a,b,z,t,n,m,d,...rest){
  side(a,0,d,z,t,m);
  side(b,0,d,z,t,m,true);
  under(a,b,0,d,z,stone);
  under(a,b,0,d,t,lead,true);
  pane(a,b,z,t,n,m,d,...rest);
}
function classroom(a,b,z,t,j,f){
  const l=a+.394,r=b-.409,lo=z+(f===0?2.467:.623),hi=t-.483;
  panel(a,l,0,z,t,clay); panel(r,b,0,z,t,clay);
  panel(l,r,0,z,lo,clay); panel(l,r,0,hi,t,clay);
  const s=Math.min((r-l)*.278,1.011);
  // Narrow outer lights flank a broad, recessed middle pair.
  for(const [p,q,n] of [[l,l+s,1],[l+s+.205,r-s-.205,2],[r-s,r,1]]){
    if(q-p<.06)continue;
    schoolLight(p,q,lo,hi,n,frame,.044,j+3*f,1.611,n===1?.265:.806);
    if(n===1&&q-p>.612){
      const ledge=lo+(hi-lo)*(f===0?.256:.184);
      B(p+.04,.216,ledge-.054,q-.041,.741,ledge,buff);
      const variant=(j+f+(p===l?0:2))%4;
      if(variant===0||variant===2){
        for(let c=0;c<4;c++){
          const y=p+.119+c*.093;
          B(y,.295,ledge,y+.084,.502,ledge+.154+(c%3)*.059,[iron,cream,clay,lead][(c+variant)%4]);
        }
      }else{
        const x=(p+q)*.5;
        B(x-.117,.312,ledge,x+.122,.518,ledge+.123,iron);
        B(x-.012,.397,ledge+.119,x+.017,.429,ledge+.29,brass);
        B(x-.147,.298,ledge+.288,x+.149,.557,ledge+.427,variant===1?glow:ash);
      }
    }else if(q-p>.87)fitRoom(['CPLSDB','LDSBPC','BDPLSC','PSDCBL'][f%4][j%6],p,q,lo,hi,Math.min(1.58,(q-p)*.63+.32),j%2===0);
    B(p-.032,-.065,lo-.091,q+.043,.119,lo+.032,buff);
    if((j===1&&f===2||j===0&&f===1||j===3&&f===3)&&n===2){
      for(let k=0;k<6;k++)B(p+.067,.279,hi-.126-k*.127,q-.044,.298,hi-.018-k*.127,ash);
    }
  }
  for(const u of [l+s,r-s-.205]){
    B(u,-.012,lo,u+.205,.112,hi,clay);
    B(u-.019,-.045,lo-.085,u+.227,.137,lo+.036,buff);
  }
  if(!f)loftRoom(l,r,j);
}
export function nassauSchool(i,w,h,entrance) {
  if(i<12)return false;
  const front=[13,15,17,22].includes(i);
  const count=({12:3,13:3,15:1,17:4,18:1,19:1,20:1,21:1,22:5})[i]||1;
  const rim=h-1.32;
  const sill=[.028,3.853,7.242,10.613,rim];
  if(i===12){
    // HCD vol.2 p.142. Small stair windows turn onto the east elevation.
    // The old pane floated just ahead of a full sheet of masonry.
    let left=0;
    for(const x of [4.832,8.231,11.863]){
      const a=x-.362,b=x+.352;
      panel(left,a,0,.029,h,clay);
      let below=.029;
      for(const z of [5.167,8.669,11.927]){
        panel(a,b,0,below,z,clay);
        schoolLight(a,b,z,z+1.228,1,frame,.111,2,.898,.67);
        B(a-.055,-.111,z-.093,b+.056,.047,z+.023,buff);
        B(a-.033,-.052,z+1.193,b+.029,.071,z+1.288,course);
        B(a+.022,.328,z+.394,b-.024,.757,z+.469,enamel);
        for(const u of [a+.079,b-.146])B(u,.414,z+.46,u+.046,.482,z+.702,brass);
        below=z+1.228;
      }
      panel(a,b,0,below,h,clay);
      left=b;
    }
    panel(left,w,0,.029,h,clay);
    // The mortar bands wrap around the corner, as on the north face.
    for(const z of [3.808,7.19,10.547])B(.014,-.048,z,w,.037,z+.121,buff);
  }else if(w<3.36){
    panel(0,w,0,.029,h,clay);
  }else for(let j=0;j<count;j++){
    const a=w*j/count,b=w*(j+1)/count;
    const entry=nassauGardens[i]?.find(([bay])=>bay===j);
    for(let f=0;f<4;f++){
      if(!f&&entry){
        const door=entry[1]>0;
        const l=door?a:b-1.582,r=l+1.582;
        entrance(l,r,.027,sill[1],clay,door?enamel:iron,'','d');
        const p=door?r:a,q=door?b:l;
        panel(p,q,0,.026,.698,clay);panel(p,q,0,3.149,sill[1],clay);
        schoolLight(p+.146,q-.176,.691,3.151,2,frame,.066,4+j,1.9,.701);
        for(const x of [p,q-.176])panel(x,x+.177,0,.66,3.189,clay);
        loftRoom(p,q,j);
        // Unit numbers are not documented. Use a call button and
        // name slot with no invented suite identities.
        const jamb=door?r+.081:l-.089,buttonL=jamb-.064;
        B(buttonL,-.054,1.268,jamb+.064,.033,1.612,enamel);
        panel(buttonL+.014,jamb+.049,-.061,1.531,1.585,cream);
        ellipse(jamb,-.069,1.411,.047,.047,brass,11);
        for(let j=0;j<3;j++)panel(buttonL+.018,jamb+.047,-.064,1.306+j*.017,1.313+j*.017,lead);
        garden(p+.188,q-.206,(i===17?1:2)+j);
        const rail=door?p+.192:q-.175;
        B(rail-.037,-.124,2.073,rail+.033,.016,2.47,enamel);
        if(i===17&&j===3 || i===22&&j===2){
          for(const x of [l+.174,r-.167]){
            rod(v(x,0,3.397),v(x,-.628,3.12),.016,zinc,6);
            B(x-.042,-.667,3.105,x+.04,-.592,3.163,zinc);
          }
        }
        const u=(l+r)*.5;
        B(u-.173,-.512,2.963,u+.183,-.421,3.004,glow);
        B(l-.019,-.746,2.997,r+.022,.107,3.124,enamel);
        B(l+.142,-4.836,.037,r-.143,-.153,.156,path);
      }else classroom(a,b,sill[f],sill[f+1],j,f);
    }
    panel(a,b,0,rim,h,clay);
  }
  for(const [z,p,d,m] of [[1.92,.04,.174,buff],[7.157,.06,.103,buff],[rim,.093,.127,stone],
    [rim+.094,.199,.151,iron],[rim+.229,.232,.057,enamel],[h-.121,.097,.136,buff]]){
    if(z===1.92&&front)continue;
    B(0,-p,z,w,.032,z+d,m);
  }
  if(i===13){
    B(0,-.067,1.936,w,.03,2.324,buff);
    line('1924',.576,-.081,2.104,.82,.21,ash);
    garden(.641,4.251);
  }
  if(i===15){
    const x=w*.5;
    B(.042,-.089,h-.021,w-.041,.211,h+.433,clay);
    B(-.02,-.157,h+.412,w+.015,.232,h+.501,buff);
    ellipse(x,-.129,h-.249,.409,.409,buff,24);
    ellipse(x,-.136,h-.249,.338,.338,course,22);
    for(const s of pair)rod(v(x+.207*s,-.147,h-.249),v(x,-.148,h+.013),.033,buff,6);
  }
  return true;
}
