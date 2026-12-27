// Bloor W, north side between Howland and Albany. The Envision Realty
// photograph looks west. In these lot coordinates +x runs east, +y indoors.
// See docs/bloor-howland-row.md for the store sequence and survey limits.
import {B,v,pair,rod,quad,panel,glazing,lead,zinc,brass,oak} from '../bloor/detail.js';
import {colour,frame,walnut,bar} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {plant} from './shop-room.js';
import {evaUpper} from './brown-house.js';
import {albanyUpper} from './albany-profile.js';

const panes=glazing(-7),dark=colour(0x332f31,.406),bronze=colour(0x553c32,.413),
  saddle=colour(0x744c39,.0215),rust=colour(0x814836,.0215),oxide=colour(0x9e5b43,.0215),
  terra=colour(0x98563a,.0215),ochre=colour(0xb7754d,.0215),
  stone=colour(0xb69a7d,.0216),cream=colour(0xe1cca6,.0216),buff=colour(0xc9b38e,.0216),
  white=colour(0xe3dfd0,.0219),chalk=colour(0xc7c5b7,.0219),
  brick=colour(0x563632,.0215),wine=colour(0x66312c,.0215),glaze=colour(0x422528,.0215),
  brassWord=colour(0xd5b456,.302),felt=colour(0x424741,.402),steel=colour(0x696163,.42),
  shade=colour(0xb4ae9d),olive=colour(0x85816b),linen=colour(0xe0d7c8),
  browns=[saddle,terra,oxide,ochre],iron=[glaze,brick,wine,brick],
  back=[0x665249,0x434e54,0x605044,0x524944,0x4b413a,0x3d4d4b].map((c,i)=>colour(c,.37915+i*.00013));

// Rooms are estimates, set back from the window rather than opaque panes.
// A shallow masonry lining, closed room surfaces, shelves and a blind or
// folded curtain can be seen at different angles.
function room(l,r,s,t,i,drop){
  const d=1.38+(i%4)*.162,c=(l+r)/2;
  panel(l,r,d,s,t,back[i%6]);
  B(l,-.002,s-.038,r,d,s+.014,stone);
  B(l,.214,t-.016,r,d,t+.061,shade);
  for(const x of [l,r])B(x-.019,.002,s,x+.019,d,t,dark);
  if([15,16,17,24].includes(i)){
    const n=i===24?6:8,dx=(r-l-.11)/n;
    for(let j=0;j<n;j++){
      const a=l+.055+j*dx;
      if(i===17&&j<4)continue;
      quad(v(a,.323,s+.083),v(a+dx-.005,.261,s+.083),v(a+dx-.005,.261,t-.06),
        v(a,.323,t-.06),i===24?olive:j%2?shade:chalk);
    }
  }else if(drop){
    const b=t-drop*(t-s);
    const roller=i===3||i===6||(i>17&&i<22);
    B(l+.058,.279,b,r-.058,.314,t-.048,roller?olive:i%3?chalk:shade);
    if(!roller)for(let z=b+.054;z<t-.071;z+=.073)
      panel(l+.059,r-.058,.269,z,z+.009,i%2?white:linen);
    B(l+.057,.251,b-.028,r-.057,.302,b+.011,linen);
    rod(v(r-.105,.223,b-.307),v(r-.105,.225,t-.067),.007,buff,4);
  }else{
    for(const sign of pair){
      const x=sign<0?l+.047:r-.336;
      for(let j=0;j<9;j++){
        const a=x+.032*j,b=a+.033,u=.346+.044*(j%2),y=.39-.044*(j%2);
        quad(v(a,u,s+.066),v(b,y,s+.066),v(b,y,t-.04),v(a,u,t-.04),j%3===2?shade:linen);
      }
    }
  }
  if([1,7,13,23].includes(i)){
    B(l+.077,d-.67,s+.011,r-.069,d-.106,s+.347,walnut);
    B(l+.062,d-.714,s+.34,r-.054,d-.071,s+.381,oak);
    for(let j=0;j<4;j++){
      const x=l+.108+.086*j;
      B(x,d-.531,s+.381,x+.08,d-.309,s+.583+j*.033,[olive,shade,oxide,linen][j]);
      B(x,d-.537,s+.518,x+.08,d-.529,s+.533,cream);
    }
  }else if([2,11,22].includes(i)){
    B(l+.087,.631,s+.038,r-.066,1.137,s+.116,oak);
    const x=i===22?c-.094:c+.062,base=i===2?.548:.358;
    bar(x,.831,s+.117,base-.093,.024,brass);
    bar(x,.831,s+base,.199,.151,i%2?buff:cream,9,.111);
  }else if([5,9,18,19,26].includes(i)){
    const a=i===18?.169:.089;
    B(l+.065,.504,s+.023,r-.064,1.093,s+a,walnut);
    plant(c+(i%2?.107:-.074),.769,s+a,i===19?.284:i===26?.705:.431,i%2?oxide:chalk);
  }else if(i===10||i===20||i===25){
    const low=s+.054,high=s+(i===10?.492:.317);
    B(l+.091,.803,low,r-.089,1.327,high,shade);
    for(let j=0;j<2;j++){
      const a=low+(high-low)*j/2;
      B(l+.104,.779,a+.012,r-.104,.807,a+(high-low)*.472,white);
      B(c-.056,.757,a+.064,c+.056,.789,a+.081,steel);
    }
  }
}
function sash(l,r,s,t,m,i,drop,low=false){
  room(l,r,s,t,i,drop);
  panel(l+.012,r-.012,.16,s+.012,t-.012,panes);
  frame(l,r,.048,s,t,.058,m,.131);
  const rail=s+(t-s)*(low?.34:.48);
  B(l+.036,.053,rail-.034,r-.036,.191,rail+.039,m);
  B(l+.063,.039,rail-.022,r-.063,.062,rail-.008,steel);
  if(low){
    const x=(l+r)/2;
    B(x-.022,.041,s+.043,x+.022,.176,rail,m);
  }
  for(const x of [l+.052,r-.069])B(x,.082,s+.03,x+.017,.153,rail,steel);
}
function stoneSill(l,r,s){
  B(l-.085,-.087,s-.161,r+.085,.127,s-.048,stone);
  B(l-.124,-.164,s-.107,r+.124,.181,s-.028,buff);
  B(l-.137,-.176,s-.032,r+.137,.166,s+.006,cream);
  B(l-.07,-.119,s-.151,r+.07,-.091,s-.126,bronze);
}
function course(l,r,y,z,h,span,colours,seed){
  const n=Math.ceil((r-l)/span),step=(r-l)/n;
  for(let j=0;j<n;j++){
    const x=l+j*step;
    B(x+.005,y-.003*((j+seed)%3),z,x+step-.005,.044,h,colours[(j*j+j*2+seed)%colours.length]);
  }
}

// 450. Low segmental brick heads on both storeys. The front and the return
// share the same curve so that side views cannot see through the spandrel.
function segment(l,r,t,end,m,i){
  const c=(r+l)/2,w=r-l,n=13;
  const point=(j,y,d=0)=>{
    const a=j*2/n-1;
    return v(c+a*(w*.5+d*.251),y,t+.096*(1-a*a)+d);
  };
  for(let j=0;j<n;j++){
    const a=point(j,0),b=point(j+1,0),d=-.052-(j%3)*.002;
    quad(a,b,v(b.x,0,end),v(a.x,0,end),m);
    quad(a,point(j,.195),point(j+1,.195),b,bronze);
    const p=point(j,d),q=point(j+1,d),u=point(j+1,d,.203),f=point(j,d,.203);
    quad(p,q,u,f,browns[(j+i)%4]);
    quad(p,f,point(j,0,.203),a,stone);
    quad(q,p,a,b,rust);
    quad(f,u,point(j+1,0,.203),point(j,0,.203),rust);
    const e=point(j+.081,d-.002),g=point(j+.081,d-.002,.203);
    quad(point(j,d-.002),e,g,point(j,d-.002,.203),stone);
  }
}
function saigon(w,z,h,m){
  const mid=6.945;
  for(const i of [0,1]){
    const a=i?mid:z,b=i?h:mid,s=i?7.244:4.289,t=i?9.294:6.271;
    panel(0,w,0,a,s,m);
    let x=0;
    for(const [j,f]of [.312,.701].entries()){
      const c=w*f,l=c-.559,r=c+.559;
      panel(x,l,0,s,b,m);
      sash(l,r,s,t,dark,2*i+j,[.391,0,.568,.3][i*2+j]);
      // Back the curved head with the same dark paint as the top rail.
      panel(l,r,.039,t-.013,t+.11,dark);
      segment(l,r,t,b,m,i+j);
      stoneSill(l,r,s);
      x=r;
    }
    panel(x,w,0,s,b,m);
  }
  B(.003,-.099,mid-.213,w-.003,.043,mid-.17,rust);
  course(.008,w-.008,-.083,mid-.172,mid+.031,.195,[stone,buff,stone,stone],3);
  B(.003,-.127,mid+.023,w-.003,.083,mid+.074,bronze);
  // Raised seams in the folded brown metal above the new Saigon fascia.
  const l=.009,r=w-.008;
  quad(v(l,-.214,z-.027),v(r,-.214,z-.027),v(r,-.049,z+.27),v(l,-.049,z+.27),bronze);
  for(let x=.038;x<w-.095;x+=.218)rod(v(x,-.22,z-.023),v(x+.06,-.055,z+.269),.012,steel,4);
  B(l,-.228,z-.044,r,.021,z-.016,steel);
  B(l,-.088,z+.265,r,.034,z+.294,steel);
  B(.011,-.051,h-.293,w-.013,.04,h-.206,terra);
  course(.011,w-.013,-.073,h-.204,h-.089,.142,browns,1);
  B(.001,-.154,h-.083,w-.003,.205,h+.062,lead);
}

// 454 and 456. Preserve the individually modelled second-storey openings,
// vent grids, brass letters and glazed rooms. Redirect their former roof
// lips into the projecting stringcourse below the new upper window row.
function pairedShops(no,w,z,h,m){
  const eva=no===454,mid=eva?6.754:6.707,edge=eva?rust:saddle;
  if(eva)evaUpper(w,z,mid,m);
  else albanyUpper(no,w,z,mid,1,m);
  const s=mid+.319,t=eva?9.085:9.158;
  panel(0,w,0,mid,s,m);
  panel(0,w,0,t,h,m);
  const slots=eva?[[.181,.397],[.609,.816]]:[[.218,.438],[.601,.821]];
  let x=0;
  for(const [j,[a,b]]of slots.entries()){
    const l=w*a,r=w*b;
    panel(x,l,0,s,t,m);
    sash(l,r,s,t,eva?bronze:dark,4+j+(eva?0:2),eva?[.707,.522][j]:[.363,.774][j],!eva);
    B(l-.08,-.104,s-.129,r+.079,.141,s-.038,edge);
    B(l-.097,-.155,s-.046,r+.102,.149,s+.009,stone);
    course(l-.064,r+.066,-.058,t,t+.202,.101,eva?browns:[saddle,rust,saddle,bronze],j);
    x=r;
  }
  panel(x,w,0,s,t,m);
  for(const u of eva?[.046,w-.157]:[.114,w-.217]){
    B(u,-.101,mid+.044,u+.105,.026,h-.274,edge);
    for(let j=0;j<10;j++)B(u-.012,-.132,mid+.07+j*.314,u+.113,-.055,mid+.125+j*.314,m);
  }
  B(.008,-.086,mid-.252,w-.012,.029,mid-.179,edge);
  B(.014,-.108,mid-.179,w-.013,.043,mid-.143,m);
  B(.008,-.182,mid-.087,w-.011,.083,mid-.051,edge);
  B(.004,-.212,mid+.031,w-.004,.097,mid+.077,lead);
  // Two different cornice profiles. The red brick gives way to an
  // overhanging, pale cornice above Eva's, with a thin darker neck.
  const base=h-.674,n=eva?18:21;
  B(.012,-.096,base,w-.011,.135,base+.066,edge);
  for(let j=0;j<n;j++){
    const u=.136+j*(w-.272)/(n-1);
    B(u-.073,-.129,base+.065,u+.073,.045,base+.252,m);
    B(u-.079,-.198,base+.146,u+.079,.026,base+.269,edge);
    B(u-.092,-.251,base+.214,u+.092,.05,base+.281,m);
  }
  B(.003,-.248,h-.406,w-.002,.046,h-.329,edge);
  B(.003,-.283,h-.334,w-.002,.062,h-.265,eva?stone:bronze);
  B(.008,-.341,h-.264,w-.008,.112,h-.107,eva?buff:edge);
  B(.004,-.384,h-.106,w-.004,.169,h-.026,eva?cream:lead);
  B(.001,-.399,h-.033,w-.001,.241,h+.044,steel);
  if(eva){
    const c=w*.503;
    B(c-.408,-.046,z+.318,c+.408,.021,z+.81,felt);
    frame(c-.413,c+.413,-.067,z+.31,z+.817,.025,brassWord);
    type('UNDER',c,-.076,z+.694,.442,.073,brassWord,1,.012);
    type('NEW',c,-.076,z+.565,.327,.077,brassWord,1,.012);
    type('MANAGEMENT',c,-.076,z+.442,.702,.071,brassWord,1,.012);
    // Conduit and wall-mounted equipment to the left of the white sash.
    for(const u of [.144,w-.546]){
      rod(v(u,-.076,mid-.14),v(u,-.081,h-.425),.036,dark,7);
      for(const k of [mid+.266,h-.744])B(u-.071,-.115,k,u+.069,.055,k+.04,steel);
    }
    B(.347,-.19,z+.481,.663,.025,z+.87,dark);
    B(.394,-.205,z+.518,.604,-.182,z+.834,zinc);
    rod(v(.518,-.181,z+.558),v(.722,-.138,z+.304),.018,dark,6);
  }
}

// 460–468. Three stone-framed openings on each floor read as one continuous
// band from across Bloor. The checkerwork steps down into separate diamonds.
function diamond(x,y,z,w,h,m){
  const p=(i,d)=>v(x+Math.cos(i*Math.PI/2)*w,d,z+Math.sin(i*Math.PI/2)*h);
  quad(p(0,y),p(1,y),p(2,y),p(3,y),m);
  for(let j=0;j<4;j++)quad(p(j,y),p(j,.015),p(j+1,.015),p(j+1,y),buff);
}
function inset(x,h){
  const z=h-.851;
  diamond(x,-.054,z-.983,.193,.258,cream);
  for(let k=0;k<3;k++)for(let j=k-2;j<=2-k;j+=2){
    const u=x+j*.204,t=z-k*.184;
    B(u-.089,-.063,t-.081,u+.089,.076,t+.077,(k+j)%2?buff:cream);
    B(u-.086,-.079,t-.064,u+.086,-.054,t+.076,cream);
  }
}
function triple(l,r,s,t,i){
  const step=(r-l)/3;
  B(l-.149,-.069,s-.159,r+.149,.088,s-.058,buff);
  B(l-.169,-.121,s-.114,r+.169,.174,s+.036,cream);
  B(l-.131,-.082,t-.032,r+.131,.134,t+.145,cream);
  const drops=[[.728,.377,.245],[0,.609,0],[.834,.431,.497],
    [.121,.451,.553],[.723,.637,.46],[.409,.168,.26]][i];
  for(let j=0;j<3;j++){
    const a=l+j*step,b=a+step;
    sash(a,b,s,t,bronze,9+i*3+j,drops[j]);
    for(const k of [s-.074,t+.009]){
      B(a+.011,-.135,k,b-.006,-.052,k+.112,i%3===2?buff:cream);
    }
    if(j===0)continue;
    B(a-.058,-.081,s,a+.058,.141,t,buff);
    B(a-.044,-.098,s+.101,a+.044,.046,t-.11,cream);
  }
  for(const [j,x]of [l-.043,r+.043].entries()){
    B(x-.084,-.071,s-.055,x+.084,.145,t+.114,buff);
    for(let k=0;k<5;k++){
      const dz=(t-s+.201)/5,b=s-.086+k*dz;
      B(x-.081,-.103,b,x+.081,.042,b+dz-.012,k%3===j?buff:cream);
      if(k%2!==0)B(x-.117,-.089,b+.101,x+.117,.039,b+.237,cream);
    }
  }
}
function threeBays(no,w,z,h,m){
  // The old travel agency over 456 is outside this facade. At the west
  // end, the third bay faces the barber's shop and the stair at 470.
  const west=no===468,centres=west?[.478]:[.233,.731];
  for(let k=0;k<2;k++){
    const bottom=k?6.832:z,top=k?h:6.832,s=k?7.125:4.25,t=k?9.006:6.213;
    panel(0,w,0,bottom,s,m);
    panel(0,w,0,t,top,m);
    let x=0;
    for(const [j,f]of centres.entries()){
      const c=w*f,l=c-1.246,r=c+1.246;
      panel(x,l,0,s,t,m);
      triple(l,r,s,t,k*3+(west?0:j+1));
      x=r;
    }
    panel(x,w,0,s,t,m);
  }
  if(west){
    inset(.638,h);
    inset(w-.523,h);
  }else{
    inset(w*.482,h);
    inset(w-.581,h);
  }
  for(let i=0;i<centres.length;i++){
    const x=centres[i]*w;
    for(const u of [x-1.147,x-.741,x+.741,x+1.147])
      B(u-.082,-.042,h-.922,u+.082,.041,h-.762,buff);
    for(const u of [x-1.491,x+1.491]){
      B(u-.069,-.029,z,u+.069,.066,9.199,brick);
      for(let k=0;k<23;k++){
        const a=z+.039+k*.228;
        B(u-.061,-.045,a,u+.061,.039,a+.109,iron[(k+1)%4]);
      }
    }
  }
  // The end cheeks step out at the party walls, keeping the interior
  // seam between 468 and 460 clear of a spurious full-height pier.
  const edge=west?0:w-.194;
  B(edge,-.107,z,edge+.194,.103,h-.526,brick);
  for(let i=0;i<24;i++){
    const a=z+.119+i*.231;
    B(edge,-.132,a,edge+.194,.048,a+.104,iron[i%4]);
  }
  B(.006,-.093,h-.69,w-.006,.084,h-.583,glaze);
  course(.014,w-.014,-.123,h-.653,h-.556,.116,iron,2);
  B(.004,-.158,h-.561,w-.004,.067,h-.516,dark);
  // Pale band over the chequer. Metal edge, separate joints and a drip.
  const n=west?3:6;
  B(.003,-.088,h-.517,w-.003,.085,h-.078,stone);
  for(let i=0;i<n;i++){
    const a=w*i/n,r=a+w/n;
    B(a+.009,-.126,h-.512,r-.009,.104,h-.096,i===0&&west?stone:buff);
  }
  B(.001,-.155,h-.099,w-.001,.173,h-.023,cream);
  B(.001,-.178,h-.032,w-.001,.296,h+.063,lead);
}

export function howlandUpper(no,w,z,h,m){
  if(no===450)saigon(w,z,h,m);
  else if(no===454||no===456)pairedShops(no,w,z,h,m);
  else if(no===460||no===468)threeBays(no,w,z,h,m);
  else throw new Error('No Howland terrace elevation for Bloor '+no);
}
