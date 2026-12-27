// North of Bloor, west of the alley. The former restaurant photo at 388
// also records the three-storey adjoining wall at 390 and the west end
// of 386. Its lettering is not evidence of the current restaurant.
import {B,v,rod,panel,tri,quad,glazing,lead,zinc,ash,cream,brass,oak,pair} from '../bloor/detail.js';
import {colour,frame,bone,walnut,ebony,metal,lemon} from './shop-millwork.js';
import {typeLine} from './shop-type.js';
const sable=colour(0x5c4134,.0215), chocolate=colour(0x765038,.0215);
const buff=colour(0xbd813d,.0215), gold=colour(0xe4a950,.0215);
const red=colour(0x9e4d38,.0215), cap=colour(0x7e3727,.0215), slate=colour(0x453533,.42);
const pale=colour(0xdcccad,.0212), brown=colour(0x4d2d24,.0218);
const hung=colour(0xab9f89,.0219),blue=colour(0x173c80,.37);
function opening(l,r,z,t,no,i,k){
  const join=no===388?cream:brown,mid=(l+r)*.5;
  const ledge=z+(t-z)*.493;
  const useBlind=(no===390&&k===1)||i===1;
  panel(l,r,1.742,z,t,i===2?walnut:slate);
  B(l,.168,z,r,1.784,z+.037,oak);
  B(l,.166,t-.048,r,1.783,t,cream);
  for(const x of [l,r])B(x-.013,.058,z,x+.013,1.791,t,chocolate);
  if(useBlind){
    const n=(k===1&&no===390)?22:9+i*3;
    for(let j=0;j<n;j++){
      const a=t-.077-j*.062;
      B(l+.02,.323,a-.043,r-.025,.372,a,j%7?bone:hung);
    }
    for(const x of [l+.15,r-.15])B(x-.005,.307,t-.05-n*.062,x+.006,.339,t-.064,brown);
  }else{
    for(const s of pair)for(let j=0;j<5;j++){
      const x=mid+s*((r-l)*.45-.041*j),u=.291+j%2*.047;
      B(x-.035,u,z+.064,x+.036,u+.047,t-.039,j%2?hung:pale);
    }
    B(l+.071,.891,z+.186,r-.096,1.344,z+.239,oak);
    for(let j=0;j<5;j++)B(l+.194+j*.079,1.052,z+.243,l+.266+j*.079,1.346,z+.443+.037*(j%3),j%3?walnut:lead);
  }
  for(const [s,e,d]of [[z,ledge,.111],[ledge,t,.137]]){
    panel(l,r,d+.021,s,e,glazing(-7));
    frame(l,r,d-.078,s,e,.071,join,.118);
    frame(l+.069,r-.069,d-.054,s+.061,e-.063,.024,no===388?bone:walnut,.057);
  }
  B(l-.014,-.031,ledge-.033,r+.014,.188,ledge+.034,join);
  B(mid-.056,-.043,ledge+.016,mid+.063,.089,ledge+.066,brass);
  B(l-.069,-.119,z-.124,r+.069,.207,z+.011,slate);
  B(l-.083,-.136,z-.043,r+.083,.194,z+.021,no===388?pale:sable);
  for(let j=0;j<11;j++){
    const a=l-.059+(r-l+.118)*j/11;
    B(a,-.043,t,a+(r-l+.118)/11-.008,.069,t+.201,j%3?chocolate:sable);
  }
}
function diaper(l,r,z,h,outer){
  const x=(l+r)/2, n=18,dy=(h-z)/n,unit=Math.min(.098,(r-l)*.133);
  for(let j=0;j<n;j++){
    const offset=[2,1,0,1][j%4],y=z+dy*j;
    const radius=unit*(outer?1.23:1.074+offset*.68);
    B(x-radius,-.036,y,x+radius,.039,y+dy-.006,((3*j+1)%5)?buff:gold);
    B(x-unit*.477,-.046,y,x+unit*.489,.043,y+dy-.007,j%3?buff:chocolate);
  }
}
function tiledEave(w,h,no){
  const e=h-.211,span=Math.round(w/.178);
  B(-.006,-.473,e-.093,w+.006,.568,e+.076,slate);
  B(-.006,-.537,e+.014,w+.006,.088,e+.112,walnut);
  for(let j=0;j<4;j++){
    const a=w*(j+.5)/4;
    B(a-.074,-.408,e-.21,a+.071,.01,e-.096,brown);
    rod(v(a,-.083,e-.362),v(a,-.381,e-.159),.064,oak,6);
    B(a-.09,-.179,e-.397,a+.089,.008,e-.291,slate);
  }
  // Tile seams meet across the two properties.
  for(let i=0;i<span;i++){
    const a=w*i/span,b=w*(i+1)/span;
    for(let j=0;j<5;j++){
      const z=e+.087+j*.192,y=-.482+j*.139;
      quad(v(a,y,z),v(b,y,z),v(b,y+.147,z+.205),v(a,y+.147,z+.205),i%5===0?cap:red);
      rod(v(a,y,z),v(a,y+.144,z+.21),.022,cap,6);
      B(a,y-.019,z-.016,b,y+.042,z+.013,cap);
    }
  }
  B(-.006,.196,h-.022,w+.006,.372,e+1.061,chocolate);
  B(-.006,.138,e+1.037,w+.006,.419,e+1.102,lead);
  const u=no===388?w-.181:.181;
  B(u-.173,-.173,e-.199,u+.173,.536,e+1.22,sable);
  B(u-.191,-.206,e+1.204,u+.191,.576,e+1.281,pale);
  B(u-.221,-.216,e+1.261,u+.221,.582,e+1.351,slate);
  const edge=no===388?w:0;
  const p=v(edge,-.493,e+.025),q=v(edge,.291,e+.025),t=v(edge,.291,e+1.052);
  if(no===388)tri(p,q,t,red);else tri(q,p,t,red);
}
export function majorWest(no,w,z,h){
  if(no===378){
    // The east end of the photo of 380 shows the brick piers and two
    // tiers of sash on the adjacent restaurant. Right return inferred.
    const rose=colour(0xa55e50,.0215),jamb=colour(0xb56856,.0215);
    for(const [k,a,b]of [[0,z,6.98],[1,6.98,h]]){
      const y=a+.459,t=b-.863;
      for(let i=0;i<3;i++){
        const l=i*w/3,r=l+w/3,x=(l+r)/2,u=x-.565,d=x+.565;
        panel(l,u,0,a,b,rose);panel(d,r,0,a,b,rose);
        panel(u,d,0,a,y,rose);panel(u,d,0,t,b,rose);
        panel(u,d,1.37,y,t,chocolate);
        panel(u,d,.169,y,t,glazing(-7));
        for(const e of [u,d])B(e-.053,-.019,y,e+.053,.281,t,rose);
        for(const q of [y,t])B(u-.041,.001,q-.043,d+.052,1.393,q+.042,brown);
        frame(u,d,.066,y,t,.052,metal,.156);
        B(u,.038,y+.619,d,.158,y+.654,lead);
        B(u-.04,-.079,y-.075,d+.044,.125,y+.014,pale);
        const drop=[.923,1.139,1.093,.767,1.227,.831][i+3*k];
        for(let j=0;j<18;j++)B(u+.023,.314,t-(j+1)*drop/18,d-.017,.349,t-j*drop/18-.004,j%7===0?hung:cream);
        B(u+.136,.636,y+.143,d-.145,1.282,y+.226,oak);
        B(l-.021,-.093,a,l+.095,.027,b,jamb);
        B(l+.108,-.034,a,l+.214,.098,b,sable);
        B(l+.106,-.074,t,l+.239,.098,t+.087,jamb);
      }
      B(0,-.063,t+.251,w,.017,t+.342,jamb);
      B(0,-.067,b-.068,w,.113,b+.029,sable);
    }
    B(.016,-.516,h-.131,w,.184,h+.104,brown);
    B(-.054,-.554,h+.076,w+.024,.117,h+.189,pale);
    for(let i=0;i<6;i++){
      const x=w*(i+.5)/6;
      B(x-.041,-.509,h-.206,x+.042,.024,h-.122,oak);
      rod(v(x,-.106,h-.433),v(x,-.423,h-.142),.047,oak,5);
    }
    return true;
  }
  if(no===386){
    // The long sign over the western suite is distinct from the tall
    // east-end blade over the juice bar.
    B(.613,-.159,h-.425,3.906,.082,h+.205,blue);
    frame(.625,3.899,-.184,h-.42,h+.198,.029,cream);
    typeLine('ALEX CUTS',2.243,-.213,h-.105,2.693,.337,lemon,1,.046);
    return false;
  }
  if(no!==388&&no!==390)return false;
  for(let k=0;k<2;k++){
    const a=k?6.906:z,b=k?h:6.906,y=k?7.128:4.276,t=k?8.713:5.934;
    const pane=w*(no===388?.179:.181);
    const midpoints=no===388?[.203,.491,.767]:[.189,.485,.769];
    let edge=0;
    for(const [i,f] of midpoints.entries()){
      const l=f*w-pane*.5,r=l+pane;
      panel(edge,l,0,a,b,sable);
      panel(l,r,0,a,y,sable);
      panel(l,r,0,t,b,sable);
      diaper(edge,l,y,t,i===0);
      opening(l,r,y,t,no,i,k);
      edge=r;
    }
    panel(edge,w,0,a,b,sable);
    diaper(edge,w,y,t,true);
    for(const x of [.079,w-.082])B(x-.07,-.064,a,x+.07,.039,b,chocolate);
  }
  for(const [y,t] of [[6.152,6.917],[3.967,4.114],[8.923,9.055]]){
    B(.138,-.033,y,w-.138,.051,t,buff);
    for(let z=y;z<t-.014;z+=.078)panel(.138,w-.138,-.037,z,z+.007,chocolate);
    for(let x=.217;x<w-.21;x+=.241){
      let j=0;
      for(let z=y;z<t-.014;z+=.078){
        const a=x+(j++%2)*.119;
        panel(a,a+.004,-.039,z,Math.min(z+.078,t),chocolate);
      }
    }
    B(.11,-.087,y-.034,w-.11,.077,y+.02,slate);
  }
  if(no===388){
    const x=.053;
    rod(v(x,-.116,3.796),v(x,-.116,h-.37),.066,lead,8);
    for(const z of [4.191,5.774,7.483,8.875])B(x-.084,-.184,z,x+.084,.043,z+.047,slate);
  }
  tiledEave(w,h,no);
  return true;
}

// Commission on the west wall, about 14 feet square. Suggest its scale
// and palette with an original city-and-garden composition in relief.
export function lovelyAlley(d,h,m){
  const l=d-5.061,r=d-.794,s=.844;
  panel(0,d,0,.146,h,m);
  B(l-.054,-.032,s-.048,r+.054,.056,s+4.319,chocolate);
  const night=colour(0x254b77),aqua=colour(0x4094ac),mint=colour(0x70bba1);
  const grass=colour(0x97ba57),coral=colour(0xe57068);
  panel(l,r,-.037,s,s+4.267,aqua);
  for(let i=0;i<12;i++){
    const a=l+i*.35+.034,b=a+.313;
    const end=s+1.971+.547*Math.cos(i*4.142)+.404*Math.sin(i*.357);
    panel(a,b,-.042,s+.773,end,[pale,night,blue,mint][i%4]);
    for(let p=s+1.271;p<end-.112;p+=.184)
      for(const u of [.071,.184])panel(a+u,a+u+.061,-.048,p,p+.09,i%4===0?night:lemon);
    const y=s+.79+.31*Math.sin(i*.765);
    quad(v(a-.034,-.056,s),v(b+.003,-.056,s),v(b+.003,-.056,y+.278),v(a-.034,-.056,y),night);
  }
  for(let i=0;i<9;i++){
    const x=l+.28+.461*i,z=s+3.492+.33*Math.sin(i*1.312);
    rod(v(x,-.052,z-.719),v(x,-.055,z),.015,grass,4);
    for(let j=0;j<5;j++){
      const a=j*1.257;
      tri(v(x,-.061,z),v(x+.262*Math.cos(a),-.061,z+.262*Math.sin(a)),v(x+.197*Math.cos(a+.85),-.061,z+.197*Math.sin(a+.85)),j%2?mint:grass);
    }
    rod(v(x,-.074,z),v(x,-.053,z),.071,i%2?lemon:coral,8);
  }
  B(.61,-.066,.157,1.932,.146,2.441,metal);
  frame(.598,1.944,-.094,.139,2.464,.06,slate);
  B(.826,-.119,1.189,1.116,-.059,1.244,brass);
  for(const x of [2.17,l-.347]){
    rod(v(x,-.104,.128),v(x,-.104,h+.022),.055,lead,8);
    for(let z=.762;z<h;z+=2.07)B(x-.076,-.178,z,x+.075,.01,z+.059,zinc);
  }
}
