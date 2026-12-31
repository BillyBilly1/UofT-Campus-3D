// 500–510 Spadina in its red-brick, pre-redevelopment state.
// OID 137813 has three separately surveyed changes of bearing at the
// entrance and the north stair. Do not substitute the development render.
import {B,v,M,panel,rod,paint,wall,ink,lead,glow,door,pane,cream,stone,oak,brass,glass,zinc,
  span,line,ash,grille,curtain,concrete,iron,lit} from '../spadina-link/detail.js';
import {furnish} from '../spadina-north/room-fittings.js';

const porcelain=new M(0xd8d4c7,.27), brown=new M(0x7f4939,.0215), buff=new M(0xb59066,.0216);

function medal(x,z){
  const disk=(y,r,m)=>rod(v(x,y+.086,z),v(x,y,z),r,m,36);
  disk(-.136,1.647,ink); disk(-.195,1.531,paint.indigo);disk(-.213,1.287,porcelain);
  for(let j=0;j<24;j++){
    const angle=j*Math.PI/12;
    const at=r=>v(x+r*Math.cos(angle),-.238,z+r*Math.sin(angle));
    rod(at(1.371),at(1.456),.019,porcelain,4);
  }
  // Shallow metal relief. Fine heraldic detail isn't legible in the
  // historical street photographs.
  B(x-.12,-.258,z-.67,x+.12,-.217,z+.927,paint.wine);
  B(x-.639,-.284,z+.214,x+.639,-.222,z+.478,paint.wine);
  for(const s of [-1,1]){
    const a=v(x+s*.138,-.29,z-.736);
    rod(a,v(x+s*.806,-.29,z-.58),.083,brass,6);
    rod(v(x+s*.806,-.29,z-.58),v(x+s*.979,-.29,z-.215),.071,brass,6);
  }
}
function windows(w,i,h,top){
  const lo=top?6.935:3.303,hi=top?h:6.935, z=lo+.826,head=z+1.774;
  const n=i===20?top?2:5:i===21?4:14;
  const len=i===20?top?w-9.02:w-2.218:w;
  const pitch=len/n;
  for(let j=0;j<n;j++){
    const x=pitch*(j+.5),a=x-pitch*.416,b=x+pitch*.416;
    panel(j*pitch,a,0,lo,hi,brown);panel(b,(j+1)*pitch,0,lo,hi,brown);
    panel(a,b,0,lo,z,brown);panel(a,b,0,head,hi,brown);
    pane(a,b,z,head,j===1&&i===21?1:2,porcelain,.014,j,1.53,.329);
    const schedule=({20:['BNSTL','LV'],21:['LHNC','SBLR'],23:['CTVLSNHBRSLNVT','NRSLBRHVSCLRVH']})[i];
    if(schedule&&b-a>.77)furnish(schedule[+!!top][j],a,b,.014,z,head,Math.min(1.53,.63*(b-a)+.32));
    B(a-.009,-.029,head-.059,b+.009,.246,head+.031,porcelain);
    for(const u of [a,b])B(u-.037,-.013,z,u+.036,.235,head,porcelain);
    B(a-.074,-.129,z-.085,b+.071,.182,z+.014,porcelain);
    // Preserve the measured masonry rhythm. The light wells are behind
    // the glass at .168, with separate slats and small framed shelves.
    const counts=i===23?(top?[0,3,7,0,0,5,0,0,0,1,0,0,8,4]:[3,0,0,0,6,0,9,2,0,0,0,5,0,0]):
      i===21?(top?[8,0,0,3]:[3,0,5,0]):top?[0,4]:[0,2,6,0,0];
    if(counts[j]){
      for(let k=0;k<counts[j];k++)B(a+.069,.221,head-.148-k*.119,b-.038,.257,head-.054-k*.119,cream);
      B(b-.091,.204,head-.142-counts[j]*.119,b-.073,.23,head-.049,oak);
    }else if(i===23&&(top?[3,6,10]:[2,5,8,12]).includes(j)){
      const q=j%2?a+.081:b-.567;
      B(q,.408,z,q+.461,.718,z+.372,oak);
      B(q-.023,.389,z+.372,q+.481,.741,z+.408,stone);
      if(j!==6)for(let n=0;n<5;n++){
        const u=q+.047+n*.069;
        B(u,.421,z+.408,u+.058,.604,z+.589+(n%3)*.034,n===2?brown:cream);
      }
      else B(q+.063,.448,z+.408,q+.413,.667,z+.529,lead);
    }else if(i===23&&(top?j===8:j===3||j===9)){
      B(a+.084,-.338,z+.026,x-.042,.261,z+.407,cream);
      grille(a+.159,x-.076,-.34,z+.064,z+.354,lead);
    }
  }
  panel(len,w,0,lo,hi,brown);
}
function reception(a,b,z){
  const x=(a+b)*.5;
  B(a,.998,.174,b,1.098,z,oak);
  for(let j=0;j<5;j++){
    const p=a+.191+j*(b-a-.2)/5;
    B(p,.878,.288,p+.059,1.022,z-.339,ink);
  }
  B(a+.051,.679,.607,b-.067,.901,1.434,cream);
  line('WELCOME',x,.654,1.13,b-a-.26,.164,paint.indigo);
  for(const s of [-1,1])B(x-.368,.641,.861+s*.038,x+.368,.668,.89+s*.038,ink);
}
export function mission(f,i,h) {
  if(![19,20,21,22,23].includes(i))return false;
  const a=f.at(f.width,0),b=f.at(0,0);
  span([a.x,a.y],[b.x,b.y],w=>{
    if(i===19&&w>=2.2){
      // The oblique north reveal terminates at the stair return.
      // Close the deep reveal on both sides at this change of bearing.
      B(-.042,1.386,.149,w+.036,1.482,h-.051,lead);
      B(.031,-.061,.162,.239,1.449,h-.034,brown);
      for (const [z,t] of [[.1,1.034],[2.76,4.129],[5.903,7.761],[9.535,h]])panel(0,w,0,z,t,brown);
      for(const [z,t] of [[1.034,2.76],[4.129,5.903],[7.761,9.535]]){
        B(0,-.016,z,.409,1.393,t,brown);B(w-.411,-.016,z,w,1.393,t,brown);
        pane(.408,w-.409,z,t,2,porcelain,.019,0,1.096,.736);
        B(.337,-.101,z-.086,w-.334,.16,z+.021,porcelain);
        B(.383,-.041,t-.056,w-.41,.166,t+.016,porcelain);
      }
      return;
    }
    if(i===22||w<1.6){panel(0,w,0,.057,h,brown);return;}
    const z=3.303, center=w-4.83;
    if(i===20){
      B(w-1.929,-.021,.109,w+.009,1.499,z,brown);
      B(w-9.023,0,h-.024,w,.37,h+.161,brown);
      medal(w-5.108,8.027);
    }
    const end=i===20?w-1.912:w;
    const n=i===23?13:i===20?5:3;
    const pitch=end/n;
    for(let j=0;j<n;j++){
      const l=j*pitch,r=l+pitch,x=(l+r)*.5;
      if(i===23&&j===10){
        B(l,.064,.139,r,2.059,.191,ash);
        B(l,.11,2.746,r,2.086,z,ink);
        B(l,.363,2.666,r,.512,2.767,lit.white);
        door(x,.253,.184,r-l-.116,2.544,lead);
        panel(l,r,1.976,.18,2.831,oak);
        B(x+.199,1.873,.191,r-.112,1.961,2.426,lead);
        panel(x+.262,r-.183,1.861,.48,2.329,glass);
        B(x+.289,1.808,1.166,r-.161,1.895,1.234,brass);
        B(x+.177,1.698,2.356,r-.098,1.958,2.443,glow);
        B(l+.317,1.327,1.209,l+.658,1.549,1.299,ink);
        for(const u of [l,r]) B(u-.072,.079,.169,u+.072,2.046,2.793,buff);
        B(l+.152,1.19,.193,x+.147,1.963,1.165,buff);
        B(l+.12,1.162,1.16,x+.182,1.914,1.213,cream);
        line('502',x,.051,2.981,.552,.203,porcelain);
      }else{
        B(l,-.084,.098,r,.513,.813,concrete);
        B(l,-.147,.778,r,.511,.871,porcelain);
        pane(l+.059,r-.059,.865,3.229,2,porcelain,.027,j,1.647,.699);
        // The curved entry joints turn through each light and reach
        // the bottom rail, ceiling and brass mullions.
        for(const u of [l,r])B(u-.064,.058,.839,u+.064,1.818,3.233,ink);
        B(l,.111,.852,r,1.789,.886,buff);
        B(l,.111,3.187,r,1.774,3.226,buff);
        if(i===23&&j===9)reception(l+.052,r-.052,2.721);
        else if(i===23&&j===11){
          // Return service hatch by 502. Consult the original
          // brick wall, not the proposed redevelopment storefront.
          B(l+.107,.715,.878,r-.114,1.218,1.352,oak);
          B(l+.088,.629,1.337,r-.096,1.264,1.408,stone);
          for(const t of [l+.132,x+.334,r-.171])B(t,.91,1.406,t+.046,1.017,2.79,brass);
          B(l+.118,.921,2.728,r-.116,1.137,2.827,ink);
          panel(l+.142,r-.124,.943,1.716,2.725,glass);
          B(l+.119,1.28,3.104,r-.092,1.611,3.195,glow);
          B(l+.334,.766,1.405,l+.745,.935,1.521,buff);
        }else if(i===23&&[1,2,4,5,7].includes(j)){
          const low=j===1||j===2;
          B(l+.083,.852,.873,r-.098,1.322,low?1.219:1.417,low?brown:oak);
          B(l+.096,.747,low?1.197:1.394,r-.121,1.376,low?1.269:1.465,porcelain);
          if(low){
            B(l+.111,1.217,1.244,r-.121,1.391,1.778,paint.indigo);
            B(l+.251,.538,3.091,r-.313,.833,3.198,glow);
          }else{
            const u=j===5?x-.497:x+.216;
            B(u,1.07,1.461,u+.231,1.122,1.823,zinc);
            B(u-.243,1.036,1.76,u+.491,1.141,2.188,ink);
            panel(u-.218,u+.46,1.029,1.787,2.142,paint.indigo);
            for(let n=0;n<5;n++)B(u-.169,1.019,1.841+n*.054,u+.246-(n%2)*.171,1.03,1.857+n*.054,stone);
            if(j===7)B(l+.161,.991,.882,l+.252,1.473,3.204,cream);
          }
        }
        else {
          for(let k=0;k<5;k++){
            const u=l+.159+(r-l-.261)*k/5;
            B(u,.219,.913,u+.03,.293,2.39,zinc);
          }
          B(l+.056,.211,2.366,r-.053,.309,2.425,stone);
          if(i===20||j===3)B(x-.417,.364,.94,x+.428,.456,1.63,paper);
        }
      }
      if((j%2===1&&i!==23)||i===23&&[0,2,4,6,8,10,11].includes(j)){
        B(l-.106,-.193,.137,l+.109,.216,3.247,stone);
        B(l-.118,-.218,.137,l+.13,.227,.44,lead);
      }
    }
    B(0,-.179,3.195,w,.163,z+.039,lead);
    if(i===23) {
      line('THE SCOTT MISSION',center,-.187,3.685,10.618,.432,porcelain,1,.056);
      for(let j=-2;j<=2;j++)B(center+2.219*j-.137,-.227,3.211,center+2.219*j+.138,-.113,3.263,glow);
      B(center-1.481,-.692,3.058,center+1.044,.173,3.209,lead);
      B(center-1.39,-.634,3.029,center+.963,-.512,3.08,glow);
    }
    windows(w,i,h,false);windows(w,i,h,true);
    B(0,-.111,h-.173,w,.318,h+.018,brown);
    B(0,-.127,h-.041,w,.324,h+.061,zinc);
  });
  return true;
}
const paper=new M(0xe1d9bb);

// 486–500 connection, a narrow, recessed, non-retail service entry.
export function passage(f){
  const a=f.at(f.width,0),b=f.at(0,0);
  span([a.x,a.y],[b.x,b.y],w=>{
    B(0,.048,.108,w,1.41,.211,stone);
    B(.004,.036,2.851,w-.002,1.419,4.65,concrete);
    for(const x of [.081,w-.081])B(x-.081,-.032,.163,x+.081,1.409,4.65,stone);
    // The service leaf and its kick plate finish on the same narrow
    // threshold. Keep a real service closet behind the barred light.
    B(.149,.201,.196,w-.152,.338,1.304,ink);
    B(.234,.112,.21,w-.239,.222,1.293,lead);
    B(.261,.092,.224,w-.266,.126,.346,zinc);
    B(.149,.141,2.504,w-.152,.332,2.861,lead);
    for(const [l,r] of [[.147,.347],[w-.354,w-.152]])B(l,.121,1.272,r,.294,2.567,lead);
    B(.299,.073,1.268,w-.319,.144,1.319,ink);
    B(.299,.073,2.487,w-.319,.144,2.555,ink);
    for(const u of [.314,w-.342])B(u,.073,1.283,u+.043,.134,2.537,ink);
    panel(.136,w-.136,1.344,.176,2.911,iron);
    for(const z of [1.51,1.911,2.32])B(.168,1.071,z,w-.17,1.376,z+.037,ash);
    B(.318,.627,2.804,w-.318,.83,2.889,glow);
    panel(.346,w-.353,.061,1.317,2.503,glass);
    for(let j=0;j<6;j++)B(.344,.033,1.373+j*.197,w-.352,.078,1.398+j*.197,zinc);
    rod(v(w-.305,-.018,.947),v(w-.305,-.018,1.349),.027,brass,6);
    for(const z of [.968,1.329])rod(v(w-.305,-.018,z),v(w-.305,.141,z),.021,brass,6);
    B(.044,-.475,2.873,w-.035,.224,2.994,iron);
    B(.231,-.389,2.839,w-.217,-.256,2.877,glow);
    grille(.25,w-.25,-.034,3.322,4.151,zinc);
    for(const x of [.055,w-.102])B(x,-.147,.181,x+.051,-.051,4.643,zinc);
  });
}
