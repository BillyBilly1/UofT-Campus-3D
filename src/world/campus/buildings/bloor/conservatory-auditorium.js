// Koerner Hall. The machine rooms in the west rise above a faceted
// concert hall, which in turn rises above the glass lobby. These three
// levels share the Bloor sidewalk datum, not the falling ravine grade.
import { B,M,X,Y,Z,v,quad,span,panel,pair,rod,zinc,lead,ash,cream,charcoal,lamp,emitter } from './detail.js';
import { plate,segment } from '../park-east/common.js';
import { beam } from './conservatory-fabric.js';
import { fit } from '../quad/core/fittings.js';
import { shade } from '../quad/core/sport.js';
import { stripStone,boardForm } from '../../../../engine/materials/masonry.js';
const granite=new M(0x706e69,stripStone), still=new M(0x67645f,stripStone),
  blueStone=new M(0x505150,stripStone), glassMetal=new M(0x939791,.451),
  weather=new M(0x99958e,.0213),gravel=new M(0xab9f93,.0213),
  dark=new M(0x26282b,.32),gutter=new M(0x434648,.427),cap=new M(0xb4b4b2,.412),
  panelGrey=new M(0x9f9a91,boardForm),duct=new M(0x797b7a,.463),
  slab=new M(0x9d9b95,.0214), trim=new M(0xd0ceca,.475),
  guide=new M(0xcdb77a,.0212),flashing=new M(0xd0ccc5,.433);
const hall=23.442,tower=27.578;
const stoneRing=[[729.472,550.786],[731.61,574.167],[738.97,574.16],[759.62,572.45],
  [773.31,570.54],[771.303,548.357],[756.228,548.96],[738.182,550.073]];
const plant=[[716.851,548.521],[716.871,573.686],[731.575,573.662],[731.615,569.478],
  [730.84,569.432],[729.638,556.246],[734.217,556.171],[734.214,548.506]];
const north=[[716.872,573.652],[716.953,587.685],[721.773,587.658],[721.798,573.671]];
const bridge=[[721.725,573.663],[721.727,585.673],[726.332,585.677],[726.321,573.652]];
function capping(outline,z,surface,width=.317){
  plate(outline,z,surface);
  for(let j=0;j<outline.length;j++){
    const f=segment(outline[j],outline[(j+1)%outline.length]),w=f.width;
    f.ledge(-.07,w+.063,z-.268,z+.182,-width,.036,gutter);
    f.ledge(-.079,w+.087,z+.151,z+.259,-width-.041,.086,cap);
    f.ledge(.016,w-.014,z+.221,z+.277,.065,.102,flashing);
    const n=Math.ceil(w/2.432);
    for(let i=1;i<n;i++){
      const u=w*i/n;
      f.ledge(u-.016,u+.016,z+.187,z+.278,-width-.042,.097,zinc);
    }
  }
}
function shellFace(a,b,from,to,stone,joint=lead){
  // Sandblasted dimensional stone. The course offsets change at each
  // return, with a recessed kerf and a continuous termination below the cap.
  const f=segment(a,b),w=f.width,h=to-from;
  f.panel(0,w,from,to,-.043,stone);
  const n=Math.max(1,Math.round(h/.749));
  for(let j=0;j<n;j++){
    const z=from+j*h/n,t=from+(j+1)*h/n;
    f.panel(0,w,z,t-.012,.006,stone);
    f.panel(0,w,t-.013,t,-.017,joint);
    for(let u=j%2?1.321:2.649;u<w-.028;u+=2.657)
      f.panel(u-.008,u+.009,z+.004,t-.011,.011,joint);
  }
}
function housing(outline,base,z,m,surf,exclude=[]){
  for(let i=0;i<outline.length;i++){
    if(exclude.includes(i))continue;
    shellFace(outline[i],outline[(i+1)%outline.length],base,z,m);
  }
  plate(outline,base,slab,true);
  capping(outline,z,surf);
}
function landingDoor(x,y,width=1.246){
  B(x,y-.077,.091,x+width,y+.263,.193,slab);
  B(x,y+.064,.173,x+width,y+.171,2.733,charcoal);
  B(x+.062,y+.033,.217,x+width-.063,y+.117,2.658,gutter);
  B(x+.081,y+.019,.243,x+width-.083,y+.054,.454,duct);
  B(x+width-.199,y-.008,.978,x+width-.096,y+.043,1.207,zinc);
  rod(v(x+width-.146,y-.031,1.156),v(x+width-.318,y-.031,1.156),.021,cap,6);
  for(const z of [.368,1.277,2.416])B(x+.021,y-.016,z,x+.081,y+.084,z+.129,trim);
  B(x-.086,y-.121,2.747,x+width+.089,y+.111,2.842,lead);
  B(x-.018,y-.053,.156,x+.033,y+.193,2.803,charcoal);
  B(x+width-.037,y-.054,.162,x+width+.018,y+.194,2.804,charcoal);
}
function receiving(){
  // Loading lane from the ice arena to the stage lift. Glimpses from
  // adjacent aerials establish the lane and step-backs, not door details.
  const west=716.86,east=761.92,y=548.524;
  B(west,y+.313,.055,east,550.699,14.638,panelGrey);
  B(west,y,4.814,east,550.776,8.56,blueStone);
  B(west,y,8.561,east,550.846,14.201,granite);
  B(west,y-.073,4.541,east,y+.421,4.819,lead);
  for(const z of [6.081,7.366,9.016,10.011,11.004,12.001,13.013])B(west,y-.031,z,east,y+.042,z+.037,lead);
  for(const [l,r] of [[west,718.181],[719.417,733.337],[737.981,740.005],[744.812,747.907],[749.175,756.174],[757.441,east]]){
    B(l,y,.082,r,y+.385,4.547,blueStone);
    B(l,y-.021,.107,r,y+.167,.631,panelGrey);
    B(l,y-.037,.602,r,y+.146,.666,slab);
    for(let x=l+1.32;x<r-.053;x+=1.336)B(x-.011,y-.017,.689,x+.011,y+.015,4.542,lead);
  }
  for(const [x,w] of [[718.181,1.236],[747.907,1.268],[756.174,1.267]]){
    landingDoor(x,y,w);B(x,y,2.774,x+w,y+.315,4.655,blueStone);
    B(x-.071,y-.336,2.901,x+w+.123,y+.033,3.037,zinc);
    B(x+.283,y-.259,2.875,x+w-.283,y+.019,2.927,lamp);
  }
  for(const [l,r] of [[733.337,737.981],[740.005,744.812]]){
    B(l,y+.241,.111,r,y+.325,4.563,dark);
    B(l,y-.154,.111,r,y+.269,.191,slab);
    for(let j=0;j<23;j++){
      const z=.194+.183*j;
      B(l+.086,y+.108,z,r-.087,y+.241,z+.166,duct);
      B(l+.086,y+.094,z+.069,r-.089,y+.133,z+.085,glassMetal);
    }
    B(l-.139,y-.228,4.323,r+.142,y+.312,4.683,gutter);
    for(const x of [l,r]){
      B(x-.092,y-.072,.121,x+.096,y+.194,4.458,zinc);
      B(x-.111,y-.143,.139,x+.113,y+.015,1.091,dark);
      const px=x+(x===l?-.219:.219);
      rod(v(px,y-.486,.137),v(px,y-.486,1.143),.103,duct,10);
      for(const z of [.383,.583,.931])rod(v(px,y-.486,z),v(px,y-.486,z+.098),.108,guide,9);
    }
    B(l-.106,y-1.227,4.653,r+.103,y+.106,4.793,zinc);
    B(l-.127,y-1.262,4.757,r+.129,y+.114,4.851,cap);
    for(const x of [l+.178,r-.178])rod(v(x,y-1.167,4.844),v(x,y,5.953),.024,duct,7);
    B(l+1.033,y-1.117,4.589,r-1.012,y-.996,4.672,lamp);
    emitter(v((l+r)/2,y-.994,4.543),6.217,13.97,0xffe1b9,3);
  }
  for(const z of [14.14,14.23])B(west,548.454,z,east,550.901,z+.082,zinc);
  plate([[715.915,548.591],[763.627,548.702],[761.262,543.143],[754.571,542.085],
    [754.552,544.262],[715.904,544.453]],.16,slab);
  // Make the lower south return meet the oblique face exactly.
  for(let j=4;j<stoneRing.length;j++){
    const f=segment(stoneRing[j],stoneRing[(j+1)%stoneRing.length]);
    f.ledge(0,f.width,4.576,14.354,-.282,.007,still);
  }
}
function southLift(){
  const p=[[761.13,542.875],[761.13,546.37],[762.01,546.37],[762.02,549.476],[771.11,549.481],
    [771.11,546.364],[773.1,546.364],[773.09,542.854]];
  housing(p,.144,21.828,blueStone,weather,[7]);
  B(761.133,542.903,.14,773.094,543.153,21.851,gutter);
  for(let j=0;j<29;j++){
    const x=761.179+j*.417;
    B(x,542.743,.197,x+.128,542.954,21.748,lead);
    B(x+.025,542.717,.327,x+.057,542.758,21.649,zinc);
  }
  for(const z of [4.198,9.297,14.418,19.412])B(761.139,542.743,z,773.102,542.924,z+.119,iron);
  B(761.481,543.814,21.811,772.778,543.843,21.896,zinc);
  for(const x of [762.333,768.779,772.411]){
    rod(v(x,544.412,21.812),v(x,544.412,22.057),.127,duct,8);
    rod(v(x,544.412,22.021),v(x,544.412,22.101),.183,cap,9);
  }
}
const iron=new M(0x333239,.419);
function condensingCell(fine){
  const n=fine?18:10;
  B(-2.159,-1.52,0,2.153,1.536,1.788,duct);
  for(const s of pair){
    B(-2.144,s*1.53-.049,.078,2.136,s*1.53+.047,1.574,charcoal);
    for(let j=0;j<n;j++){
      const z=.146+j*1.367/n;
      B(-2.099,s*1.552-.029,z,2.091,s*1.552+.036,z+.979/n,zinc);
    }
    for(const x of [-2.092,0,2.089]){
      B(x-.047,s*1.569-.051,.037,x+.052,s*1.569+.06,1.742,cap);
      if(fine)for(const z of [.242,1.002,1.469]){
        const p=v(x,s*1.622,z);
        rod(p,p.add(Y.scale(.048*s)),.027,gutter,6);
      }
    }
    const x=s*.984;
    B(x-.964,-1.007,1.747,x+.964,1.023,1.882,glassMetal);
    rod(v(x,0,1.838),v(x,0,1.963),.793,lead,18);
    rod(v(x,0,1.963),v(x,0,1.992),.741,dark,16);
    rod(v(x,0,1.979),v(x,0,2.073),.103,duct,10);
    for(let i=0;i<7;i++){
      const q=(a,r,z)=>v(x+r*Math.cos(i*.8976+a),r*Math.sin(i*.8976+a),z);
      quad(q(-.153,.08,2.036),q(-.272,.632,2.053),q(.086,.703,2.026),q(.36,.109,2.017),glassMetal);
    }
    if(fine){
      for(const r of [.254,.485,.701]){
        const p=i=>v(x+r*Math.cos(Math.PI*i/10),r*Math.sin(Math.PI*i/10),2.086);
        for(let i=0;i<20;i++)rod(p(i),p(i+1),.012,cap,4);
      }
      for(let k=-2;k<=2;k++){
        const t=v(.761*Math.cos(k*Math.PI/5),.761*Math.sin(k*Math.PI/5));
        rod(v(x,0,2.098).sub(t),v(x,0,2.098).add(t),.014,zinc,5);
      }
    }
  }
  B(-2.165,-1.613,1.643,2.157,1.618,1.793,cap);
  for(const y of [-1.417,1.408]){
    B(-2.037,y-.086,1.762,2.033,y+.087,2.002,cap);
    B(-2.037,y-.069,1.989,2.033,y+.069,2.073,flashing);
  }
}
function servicePipe(points,r,m){
  for(let j=0;j<points.length-1;j++){
    const a=v(...points[j]),b=v(...points[j+1]),l=b.sub(a),u=l.unit();
    rod(a,b,r,m,9);
    for(const t of [.163,l.len()-.157]){
      const p=a.add(u.scale(t));
      rod(p,p.add(u.scale(.062)),r+.026,cap,9);
    }
    if(Math.abs(u.z)<.04){
      for(let k=.418;k<l.len();k+=2.472){
        const p=a.add(u.scale(k));
        B(p.x-.115,p.y-.113,p.z-.218,p.x+.113,p.y+.112,p.z-r,lead);
      }
    }
  }
}
function equipment(){
  for(const x of [720.003,725.407]){
    B(x-2.268,550.338,tower-.017,x+2.241,553.847,tower+.097,lead);
    for(const y of [550.512,553.596])B(x-2.12,y-.091,tower+.061,x+2.132,y+.084,tower+.309,cap);
    fit(condensingCell,v(x,552.091,tower+.263),0,1,1,66);
    B(x-2.264,550.122,27.861,x+2.231,550.251,28.302,glassMetal);
    for(const a of [x-1.897,x-.117,x+1.877])B(a-.057,550.18,27.814,a+.064,550.717,29.189,lead);
  }
  // Service trunk over the rear stage roof turns north at the far end.
  servicePipe([[722.192,550.261,28.907],[723.053,550.261,28.907],[723.053,552.047,28.907]],.124,duct);
  servicePipe([[719.934,553.237,28.154],[719.934,555.419,28.154],[728.932,555.419,28.154],
    [728.932,556.262,28.154],[728.932,556.262,27.553]],.081,cap);
  servicePipe([[729.122,555.944,27.591],[729.122,555.944,23.701],[770.782,555.944,23.701],
    [770.782,567.494,23.701],[770.782,567.494,23.39]],.061,cap);
  servicePipe([[719.58,579.649,27.639],[719.58,579.649,28.063],[720.486,579.649,28.063],
    [720.486,574.043,28.063],[720.486,574.043,27.843],[720.486,563.067,27.843],
    [723.659,563.067,27.843],[723.659,563.067,27.51]],.073,cap);
  for(const [x,y,z] of [[718.714,557.247,tower],[719.682,561.456,tower],[721.405,565.116,tower],
    [723.688,568.238,tower],[720.134,570.152,tower],[720.108,572.134,tower],
    [719.367,586.66,27.739],[723.065,581.413,24.411],[724.128,578.016,24.411],
    [725.705,574.143,24.411],[770.948,568.841,hall]]){
    B(x-.27,y-.264,z-.014,x+.267,y+.261,z+.082,duct);
    rod(v(x,y,z+.053),v(x,y,z+.361),.144,zinc,9);
    rod(v(x,y,z+.348),v(x,y,z+.429),.236,cap,9,.203);
  }
  for(const x of [727.143,729.492]){
    B(x-.151,569.109,tower-.019,x+.195,573.453,tower+.449,gutter);
    B(x-.187,569.071,tower+.424,x+.211,573.487,tower+.49,zinc);
  }
  B(727.491,569.282,27.546,731.14,573.47,27.755,glassMetal);
  B(729.62,570.456,27.742,731.101,572.951,28.766,cap);
  for(let j=0;j<12;j++)B(729.714,570.39,27.818+j*.068,730.97,570.455,27.85+j*.068,duct);
  B(729.67,570.485,28.736,731.103,572.862,28.824,flashing);
  for(let j=0;j<14;j++)B(727.816+j*.167,568.591,27.571,727.914+j*.167,569.104,27.63,slab);
}
function atriumSide(){
  // West-side tower steps down twice on the north side of the stage.
  // Open end of the galleria and the connecting skylight remain intact.
  housing(north,.157,27.739,blueStone,weather);
  housing(bridge,.151,24.411,still,weather);
  B(717.221,585.62,.136,726.113,591.223,16.979,blueStone);
  B(717.208,587.534,16.926,726.314,591.447,17.21,weather);
  B(721.759,585.555,17.027,726.254,587.547,17.235,duct);
  B(726.091,583.016,.088,728.77,595.631,13.766,still);
  B(726.088,582.956,13.684,728.854,595.53,13.927,cap);
  B(726.186,583.365,13.897,728.668,595.315,13.968,gravel);
  const glazing=new M(0xd1d6ce,-7);
  for(let k=0;k<4;k++){
    const x=726.56+k*.997;
    for(let l=0;l<4;l++){
      const y=582.314-l*1.018;
      quad(v(x,y,15.805),v(x+.983,y,15.805),v(x+.983,y+1.002,15.805),v(x,y+1.002,15.805),glazing);
      B(x-.032,y-.028,15.678,x+.029,y+1.014,15.841,cap);
      B(x,y-.023,15.687,x+1.01,y+.031,15.844,flashing);
    }
  }
  B(726.388,579.128,15.597,730.651,579.366,15.929,cap);
  B(726.383,583.182,15.551,730.65,583.411,15.916,cap);
  const f=segment([716.953,587.685],[716.872,573.652]);
  for(const z of [5.536,10.293,15.06,21.264]){
    for(const [l,r] of [[1.214,4.091],[4.873,7.782],[8.521,11.421]])
      shade(f,l,r,z,z+(z>17?2.433:3.089),.238);
    f.ledge(.019,f.width-.054,z-.148,z,-.116,.187,zinc);
  }
  for(const y of [574.108,587.075]){
    rod(v(716.751,y,.211),v(716.751,y,26.458),.094,zinc,9);
    for(const z of [1.741,5.66,10.433,15.317,21.728])B(716.622,y-.079,z,716.98,y+.088,z+.057,cap);
  }
}
export function stage(){
  // Below the sloping upper shell is the rectangular backstage and
  // loading floor. The high stone skin and glass foyer follow different axes.
  B(716.875,550.62,.143,762.127,573.643,14.183,still);
  B(760.726,549.429,.135,771.295,570.458,14.179,blueStone);
  B(770.599,548.854,.159,772.782,570.458,14.169,blueStone);
  B(733.898,550.699,14.113,747.758,573.018,16.213,still);
  housing(stoneRing,14.046,hall,granite,gravel);
  housing(plant,4.768,tower,still,weather,[7]);
  shellFace([734.21,548.498],[716.851,548.511],4.798,tower,still);
  B(716.841,548.562,4.855,734.223,548.889,tower-.241,blueStone);
  for(const y of [550.667,568.91]){
    B(716.681,y-.133,6.113,716.882,y+.134,27.551,duct);
    for(let j=0;j<6;j++)B(716.638,y-.201,5.931+j*4.206,716.914,y+.201,6.012+j*4.206,cap);
  }
  const f=segment([734.213,548.486],[716.85,548.503]);
  for(const x of [718.631,722.435,726.241]){
    const b=734.21-x;
    shade(f,b-3.13,b,10.132,20.28,.222);
    f.ledge(b-3.23,b+.083,10.049,10.169,.036,.286,duct);
    f.ledge(b-3.227,b+.08,20.249,20.357,-.011,.345,zinc);
  }
  for(const z of [7.517,10.126,14.982,20.358,23.213,26.457])
    B(716.84,548.417,z,734.18,548.602,z+.062,lead);
  receiving();southLift();atriumSide();equipment();
}
