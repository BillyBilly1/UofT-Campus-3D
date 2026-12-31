// Principal elevations. The balcony centres on Queen were measured at
// the slab edges in the 2023 Ontario cloud. The two runs which turn into
// John bridge the boundaries of the City Planning solids at 9.96, 25.05 m.
import {M,B,X,Y,Z,v,pi,div,group,place,span,rod,rodZ,tri,quad,beam,
  slab,frame,fittedDoor,panel,flasher,rainpipe,alloy,ash,iron,zinc,ivory,lead,snow,onyx,oak} from './craft.js';
import {manorAxis,manorOrigin,queenFace,bays168} from './manor-plan.js';
import {mid168,residence168 as high,ground168,drive168,stair168,piers168} from './manor-survey.js';
import {paleLight,linen,whiteMetal,smoked,puttyMetal} from './queen-joinery.js';

export const red=new M(0xa46953,.0215),chestnut=new M(0x925e4b,.0215),
  brown=new M(0x705043,.0215),south=new M(0xae725c,.0215),
  pale=new M(0xc5c2b5,.0214),sand=new M(0xb9ae9b,.0214),
  coarse=new M(0xb3a996,.0213),step=new M(0x827a71,.0214),
  silver=new M(0xb1b4b2,.44),tin=new M(0xa1a29e,.47),shade=new M(0x726f6a,.0214),
  grey=new M(0x57595a,.44),white=new M(0xd9dad6,.402),cool=new M(0xb9bfbe,.441),
  sash=new M(0x9b9e9b,.48),enamel=new M(0xdadad6,.0219),
  glazing=new M(0x80919a,-7.48),slate=new M(0x394048,.348);
const black=new M(0x211f23,.0219),mortar=new M(0x88634e,.0214),
  windowSill=new M(0xbcaca1,.0216),darkGlass=new M(0x788a8f,-7.54),
  paleGlass=new M(0xa0b0b1,-7.41),soffit=new M(0x958c7d,.0214),
  marble=new M(0xd1cabe,.0216),pitch=new M(0x77716a,.0212),
  green=new M(0x5d794c,.237),stalk=new M(0x373823,.214),
  wall=[0x393334,0x574336,0x5b5851,0x6a655c,0x464141,0x4a4c46,0x857568].map((x,i)=>new M(x,.37913+.000018*i)),
  blinds=[0xd4cbc2,0xdad8d4,0x9fa7aa,0xedebd8,0x90857a,0xadb1ad].map(x=>new M(x,.222));
export const floors168=[4.064,6.66,9.254,11.939,14.617,17.394,20.25];
const levels=floors168;

function air(x,s){
  B(x-.272,-.12,s+.011,x+.267,.127,s+.339,puttyMetal);
  B(x-.24,-.145,s+.043,x+.233,-.111,s+.296,grey);
  for(let j=0;j<8;j++){
    B(x-.231,-.157,s+.052+j*.031,x+.226,-.128,s+.064+j*.031,whiteMetal);
  }
  B(x+.108,-.166,s+.046,x+.204,-.137,s+.288,enamel);
  for(let u of [x-.186,x+.15]){
    beam(v(u,-.09,s-.013),v(u,.032,s-.194),.028,.027,tin,X);
  }
}
function opening(x,w,sill,lintel,k,detail=true){
  const l=x-w*.5,r=x+w*.5;
  const transom=sill+.551+(k%8===3?.046:0);
  const glass=k%5===3?darkGlass:k%7===1?paleGlass:glazing;
  // The outer concrete sill and lintel wrap around a recessed alloy
  // slider. The lower window is split. The upper light is uninterrupted.
  B(l-.061,-.064,sill-.047,r+.068,.278,sill+.012,windowSill);
  B(l-.028,-.014,lintel-.003,r+.032,.144,lintel+.041,shade);
  if(detail){
    B(l-.044,-.066,sill-.032,r+.046,-.039,sill-.012,grey);
    B(l+.024,.027,lintel-.029,r-.018,.111,lintel+.003,lead);
  }
  frame(l+.015,r-.018,.029,sill+.008,lintel-.007,.035,.069,black);
  // Keep the seal confined to the jambs, outside the transmission pane.
  frame(l,r,.057,sill+.003,lintel,.045,.109,sash);
  B(l+.04,.073,transom-.026,r-.039,.184,transom+.017,sash);
  B(x-.019,.081,sill+.048,x+.022,.15,transom-.026,sash);
  panel(l+.032,r-.032,.135,sill+.028,lintel-.033,glass);
  B(l,.185,sill,r,.712,sill+.054,linen);
  B(l,.173,lintel-.038,r,.709,lintel,shade);
  B(l,.151,sill,l+.039,.731,lintel,shade);
  B(r-.029,.151,sill,r,.731,lintel,shade);
  B(l+.017,.708,sill+.008,r-.019,.784,lintel-.012,wall[k%wall.length]);
  if(k%8===1||k%8===4){
    const h=k%8===1?transom+.03:sill+.101;
    B(l+.042,.212,h,r-.04,.27,lintel-.043,blinds[k%6]);
    const n=detail?14:7;
    for(let j=1;j<n;j++){
      const u=div(j,n,l+.018,r-.028);
      B(u-.009,.202,h,u+.011,.219,lintel-.038,blinds[(k+1)%6]);
    }
  }else if(k%4===2){
    const a=div(1+k%6,10,transom,lintel);
    B(l+.047,.203,a,r-.061,.211,lintel-.03,blinds[k%6]);
    B(l+.049,.183,a-.027,r-.059,.214,a+.013,ivory);
    if(detail)for(let j=0;j<7;j++){
      const z=div(j,7,a,lintel-.042);
      B(l+.062,.19,z,r-.053,.207,z+.023,blinds[(k+4)%6]);
    }
  }else{
    const h=k%4===3?.344:.126;
    B(l+.031,.251,sill+.071,l+h,.319,lintel-.048,blinds[k%6]);
    B(r-h,.301,sill+.073,r-.037,.364,lintel-.034,blinds[k%6]);
    if(detail&&k%5===0){
      B(x-.147,.318,sill+.05,x+.102,.539,sill+.239,oak);
      for(let j=-1;j<=1;j++){
        beam(v(x,.424,sill+.205),v(x+.156*j,.376,sill+.398+.102*Math.cos(k*j)),.084,.018,green,Y);
      }
    }
  }
  if(detail&&k%13===0)air(x-.17,sill+.022);
}
function masonry(x,w0,z,h,m,isStreet,left=false,right=false){
  if(w0<=.004)return;
  // A return in a different brick meets the exposed corner precisely.
  // Mitre the hidden end grain instead of capping the perpendicular face
  // on the same plane as the next window run.
  if(!left&&!right)B(x,0,z,x+w0,.261,h,m);
  else {
    const s=Math.min(.16,w0*.3),r=x+w0;
    const a=v(x,0,z),b=v(r,0,z),d=v(x+(left?s:0),.261,z),u=v(r-(right?s:0),.261,z);
    const step=Z.scale(h-z),e=a.add(step),f=b.add(step),g=u.add(step),k=d.add(step);
    quad(a,b,f,e,m);quad(b,u,g,f,m);quad(u,d,k,g,m);quad(d,a,e,k,m);
    quad(a,d,u,b,m);quad(e,f,g,k,m);
  }
  if(!isStreet)return;
  if(w0>1.1&&h-z>1.4){
    for(let i=0;i<9;i++){
      const u=x+.048+((i*7)%11)*w0/12;
      const t=z+((i*5)%13+.2)*(h-z)/14;
      B(u,-.0049,t,Math.min(x+w0,u+.172),.004,t+.053,i%3?chestnut:red);
    }
  }
}
function windowRun(w,bays,from,to,key,m,detail=true){
  const top=levels[to]-.079;
  for(let i=from;i<to;i++){
    const z=levels[i]-.073,h=i+1===to?top:levels[i+1]-.073;
    const s=z+.743,l=s+1.622;
    let a=0;
    for(let j=0;j<bays.length;j++){
      const [x,d=1.562]=bays[j];
      const lo=x-d/2,hi=x+d/2;
      masonry(a,lo-a,z,h,m,detail&&i<2,j===0);
      B(lo,0,z,hi,.263,s,m);
      B(lo,0,l,hi,.263,h,m);
      opening(x,d,s,l,key*13+i*11+j*17,detail);
      a=hi;
    }
    masonry(a,w-a,z,h,m,detail&&i<2,!bays.length,true);
  }
}
function screen(w,z,key,detail){
  const c=key%4?white:cool;
  const splits=w>2.37?3:2;
  for(let j=0;j<=splits;j++){
    const x=div(j,splits,.034,w-.034);
    B(x-.024,.048,z-.017,x+.024,.109,z+1.014,c);
  }
  B(.005,.035,z+.953,w-.007,.123,z+1.023,tin);
  B(.005,.043,z+.072,w-.007,.124,z+.129,cool);
  for(let j=0;j<splits;j++){
    const a=div(j,splits,.034,w-.034),b=div(j+1,splits,.034,w-.034);
    B(a+.024,.059,z+.126,b-.026,.092,z+.884,c);
    const n=detail?Math.round((b-a)/.084):4;
    for(let k=1;k<n;k++){
      const x=div(k,n,a+.008,b-.009);
      B(x-.011,.045,z+.144,x+.011,.066,z+.873,cool);
    }
  }
}
function balconyRun(w,from,to,key,detail=true){
  const z0=levels[from]-.113,z1=levels[to]-.079;
  const single=w<2.93,divider=w/2;
  B(.014,.537,z0,.112,1.89,z1,pale);
  B(w-.111,.542,z0,w-.014,1.89,z1,pale);
  if(!single)B(divider-.077,.024,z0,divider+.069,1.914,z1,pale);
  B(.029,1.883,z0,w-.028,2.067,z1,chestnut);
  for(let i=from;i<to;i++){
    const z=levels[i],h=levels[i+1];
    B(.021,.029,z-.127,w-.022,1.921,z+.009,coarse);
    B(.013,-.012,z-.128,w-.011,.05,z-.053,step);
    for(let j=0;j<(single?1:2);j++){
      const u=single?0:j*divider,d=single?w:divider;
      place(v(u,0),X,()=>screen(d,z,i+j+key,detail));
      const x=u+.167,r=u+d-.158;
      const door=j?x+.641:r-.642;
      B(x,1.405,z+.054,r,1.636,z+2.184,wall[(key+i*7+j*13)%7]);
      B(u+.113,1.082,z,u+d-.117,1.432,z+.115,slate);
      frame(x,r,1.177,z+.076,z+2.144,.052,.135,cool);
      B(door-.037,1.162,z+.129,door+.026,1.287,z+2.122,sash);
      panel(x+.034,r-.028,1.253,z+.108,z+2.093,darkGlass);
      B(u+.082,1.121,z+2.143,u+d-.071,1.898,h-.106,red);
      for(let [l,q]of [[u+.047,x],[r,u+d-.041]])B(l,1.119,z+.039,q,1.912,z+2.153,chestnut);
      if(detail&&i<3){
        const k=j?-1:1;
        B(door+.008*k,1.107,z+.876,door+.067*k,1.217,z+1.115,iron);
        rodZ(u+d*.523,.637,h-.174,h-.133,.108,tin,8);
        rodZ(u+d*.523,.637,h-.178,h-.172,.079,paleLight,8);
      }
      if((i*13+j*7+key)%7===2){
        const p=u+d*.55;
        B(p-.212,.545,z,p+.208,.853,z+.292,oak);
        B(p-.231,.528,z+.249,p+.231,.865,z+.318,shade);
        for(let n=0;n<7;n++){
          const a=n*tauLocal/7;
          beam(v(p,.69,z+.303),v(p+.22*Math.cos(a),.665+.118*Math.sin(a),z+.394+.148*Math.sin(2*a)),.074,.025,green,X);
        }
      }
    }
    for(let side of [0,1])place(v(side?w-.034:.034,side?0:.611),Y.scale(side?1:-1),
      ()=>screen(.609,z,key+i,false));
  }
}
const tauLocal=2*Math.PI;
function band(poly,z,h,m){
  for(let i=0;i<poly.length;i++){
    span(poly[i],poly[(i+1)%poly.length],w=>{
      B(-.003,-.003,z,w+.004,.187,h,m);
      B(-.008,-.027,h-.061,w+.007,.214,h+.023,silver);
    });
  }
}
function atEdge(p,index,fn){
  span(p[index],p[(index+1)%p.length],fn);
}
function double(w){return [[w*.246],[w*.743]]}
function run(p,index,arr,a,b,seed,m,detail=true){
  atEdge(p,index,w=>windowRun(w,typeof arr==='function'?arr(w):arr,a,b,seed,m,detail));
}
function guard(p,index,a,b,key,detail=true){
  atEdge(p,index,w=>balconyRun(w,a,b,key,detail));
}
function northResidences(){
  for(let i of [8,12,34,38,46,50,55,59])guard(high,i,0,6,i,i<15||i>51);
  for(let [j,openings]of [
    [0,[]],[1,[]],[2,[]],[3,[[1.629]]],[4,[]],[5,[[1.397]]],[6,[[1.628]]],
    [10,double],[14,double],[16,[]],[17,[]],[18,[[1.476],[4.443],[7.405],[10.076]]],
    [19,[]],[21,[]],[23,[]],[24,[]],[26,[]],[28,double],[29,[[2.764]]],[30,[]],
    [32,double],[36,double],[40,[[1.418]]],[41,[]],[42,[]],[43,[]],[44,[[1.686]]],
    [48,double],[52,[[1.42],[4.504],[7.609],[10.851]]],
    [53,[[1.43]]],[57,[[1.83],[5.677]]],[61,[[1.757]]],
  ])run(high,j,openings,0,6,j+19,j<18||j>52?red:chestnut,j<18||j>52);
  // Shared wall above the end of the five-storey wing, hidden below
  // the intermediate roof. The west face behind the terrace is blank
  // grey insulated cladding, visible in the leasing photographs.
  run(high,22,[[2.813],[5.917],[9.486],[12.698],[16.025]],4,6,26,red,false);
  atEdge(high,17,w=>{
    B(.141,-.12,4.012,w-.107,.078,20.134,tin);
    for(let z of levels)B(.118,-.167,z-.121,w-.094,-.106,z-.028,grey);
    for(let i=0;i<15;i++){
      const x=div(i,15,.146,w-.118);
      B(x,-.131,4.17,x+.024,-.114,20.066,silver);
    }
  });
}
function eastTower(){
  // Upper John entrance, read from the public housing portfolio photo.
  atEdge(high,27,w=>{
    windowRun(w-2.283,[[1.34],[3.841],[7.434]],0,6,35,chestnut);
    place(v(w-2.283,0),X,()=>balconyRun(2.283,0,6,51));
    B(5.214,-.114,4.077,6.114,.176,20.186,chestnut);
    for(let z of [4.257,6.992,9.601,12.281,14.859,17.669]){
      B(5.235,-.144,z,6.089,-.108,z+.112,step);
    }
    rainpipe(5.091,-.19,4.11,20.219,.047,silver,grey);
  });
  span([31.527,27.578],[31.535,40.493],w=>{
    balconyRun(3.488,0,6,36);
    place(v(3.488,0),X,()=>windowRun(w-7.004,double(w-7.004),0,6,35,red));
    place(v(w-3.516,0),X,()=>balconyRun(3.516,0,6,58));
  });
}
function upperJohn(){
  // Double-depth bays on the east return. Each hanging pair is a
  // single balcony, including those crossing the slab boundary.
  // On the first return the solid concrete panel ends at the narrow
  // balcony above Amico. Its right jamb is above Japan Taco's sign.
  span([31.51,-.297],[31.511,2.105],w=>windowRun(w,[],0,2,48,pale));
  span([31.511,2.105],[31.513,4.13],w=>balconyRun(w,0,2,12));
  span([31.513,4.13],[31.515,8.396],w=>windowRun(w,[[1.154,1.473],[3.295,1.467]],0,2,11,south));
  span([31.515,8.396],[31.517,12.503],w=>balconyRun(w,0,2,7));
  span([31.516,9.962],[31.517,12.503],w=>balconyRun(w,2,4,61));
  run(mid168,3,double,0,4,41,red);
  guard(mid168,5,0,4,12);
  run(mid168,7,[[1.496]],0,4,22,red);
  run(mid168,0,[[1.394],[4.619],[8.014],[11.612],[15.498],[18.384]],2,4,55,south);
  span([11.648,27.186],[11.645,23.075],w=>balconyRun(w,0,4,6));
  span([11.648,27.186],[11.646,25.063],w=>balconyRun(w,4,6,62));
  run(mid168,11,double,0,4,46,red);
  guard(mid168,13,0,4,33);
  run(mid168,15,[[1.47]],0,4,62,red);
  // North wall above the terrace and exposed south/return of the stair.
  span([12.244,9.974],[3.627,9.98],w=>windowRun(w,[[1.611],[4.313],[7.043]],0,2,39,red));
  span([3.627,9.98],[3.627,8.05],w=>windowRun(w,[],0,2,67,red));
  slab(stair168,3.79,11.972,shade,silver);
  for(let k=0;k<4;k++)atEdge(stair168,k,w=>{
    for(let j=0;j<w;j+=.317)B(j,-.023,4.046,j+.022,.062,11.933,cool);
    B(-.031,-.053,11.872,w+.025,.049,12.036,silver);
  });
}
function southWing(){
  run(queenFace,0,[[1.544]],0,2,3,south);
  run(queenFace,4,double,0,2,5,south);
  run(queenFace,8,double,0,2,34,south);
  run(queenFace,12,[[1.44]],0,2,15,south);
  run(queenFace,17,[],0,2,52,brown);
  for(let i of [2,6,10])guard(queenFace,i,0,2,17+i);
  // The photo shows a continuous straight ribbed metal parapet above
  // the projecting balconies. The plan of the accessible deck differs.
  B(.741,-.914,9.086,31.56,-.723,10.541,white);
  B(.762,-.831,9.046,31.536,-.156,9.261,soffit);
  for(let j=0;j<172;j++){
    const x=div(j,172,.761,31.548);
    B(x,-.929,9.106,x+.012,-.892,10.524,cool);
  }
  B(.747,-.957,10.506,31.564,-.679,10.589,silver);
}
// The plate survey is to the outside face of the brick. Split the wall
// from the edge of the suspended concrete deck along the inward bisector.
// These four rings wind counterclockwise and have no acute mitres.
function inset(poly,depth){
  const n=poly.length;
  const normal=poly.map(([x,y],j)=>{
    const [a,b]=poly[(j+1)%n],r=Math.hypot(b-y,a-x);
    return [(y-b)/r,(a-x)/r];
  });
  return poly.map(([x,y],j)=>{
    const [a,b]=normal[(j+n-1)%n],[u,t]=normal[j];
    const r=depth/(1+a*u+b*t);
    return [x+(u+a)*r,y+(t+b)*r];
  });
}
export function decks(){
  slab(inset(ground168,.033),3.494,3.992,sand,shade,soffit);
  for(let [poly,z]of [[queenFace,4.064],[mid168,4.057],[high,4.051]]){
    slab(inset(poly,.017),3.849,z,pale,sand,soffit);
  }
  slab(drive168,3.847,4.498,coarse,pitch,shade);
  for(let poly of piers168)slab(poly,.082,4.027,pale,step,shade);
  for(let [ring,count,last]of [[queenFace,2,9.441],[mid168,4,14.659],[high,6,20.25]]){
    for(let i=1;i<=count;i++){
      const z=i===count?last:levels[i];
      slab(inset(ring,.024),z-.188,z,step,i===count?pitch:coarse,soffit);
    }
  }
  band(mid168,14.604,14.806,tin);band(high,20.191,20.364,grey);
  B(.801,12.728,3.812,12.381,29.858,4.004,shade);
  B(3.621,9.969,3.779,12.312,12.803,4.011,shade);
  B(.812,-.316,3.436,31.498,.059,4.012,sand);
  B(.845,-.092,3.5,31.293,1.662,3.89,soffit);
  B(.79,-.274,3.269,31.439,.008,3.513,coarse);
  B(31.306,-.284,3.302,31.51,27.602,3.913,coarse);
  B(31.455,27.585,3.372,31.536,40.5,3.905,sand);
  B(31.52,40.373,3.307,34.035,40.511,4.098,coarse);
  B(34.009,40.413,3.288,34.061,51.538,4.109,pale);
  for(let x of [.865,5.915,10.916,16.014,21.098,26.123,31.407]){
    B(x,-.325,3.329,x+.031,-.294,4.015,shade);
  }
}
export function homes168(){
  const part=(name,fn)=>{
    group('Beverley Manor · '+name);
    place(v(...manorOrigin),v(...manorAxis),fn);
  };
  part('ground support and suspended decks',decks);
  part('two-level Queen frontage',southWing);
  part('John stepped return',upperJohn);
  part('porte-cochère and east wing',eastTower);
  part('seven-storey court, lane and Beverley elevations',northResidences);
}
