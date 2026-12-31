// Toronto Heritage Planning, 2026 report 284212, p.10. A is the front
// apartment house. Building B is the red house in the paved court and C
// is the smaller stable on Glasgow. 2025 massing edges are retained.
// Window bays, drains, west yard equipment and interior finishes estimated.
import {B,v,rod,panel,rail,stile,pipe,wall,paint,cream,iron,zinc,lead,glass,shadow,
  limestone,lights,side,casing,under,stone,slate,meter,glow,quad,oak} from './detail.js';
import {gable} from './market-houses.js';

function domesticWindow(x,r,s,t,n,trim,blind){
  const a=x-r,b=x+r;
  lights(a,b,s,t,n,trim,.052,1.446);
  casing(a,b,.039,s,t,trim,.063);
  B(a-.072,-.061,s-.092,b+.071,.133,s+.008,lead);
  B(a-.039,-.036,t-.017,b+.037,.13,t+.062,trim);
  for(const [p,q]of [[a-.022,a+.031],[b-.038,b+.021]])B(p,-.03,s,p+.053,.156,t+.006,trim);
  panel(a,b,.038,s+(t-s)*.455,s+(t-s)*.455+.049,trim);
  if(blind)for(let z=t-.121;z>s+.625;z-=.087)
    B(a+.065,.259,z,b-.059,.334,z+.061,cream);
  else{
    for(const p of [a+.068,b-.138])B(p,.284,s+.061,p+.083,.337,t-.038,wall.pale);
    B(a+.033,.689,s+.063,b-.042,.942,s+.116,oak);
    for(let k=0;k<4;k++)B(a+.072+.066*k,.711,s+.116,a+.132+.066*k,.845,s+.363+.03*(k%2),k===0?cream:wall.ox);
  }
  for(let k=-4;k<=4;k++){
    const p=x+k*r*.226,z=t+.09-.064*((k/4)**2);
    B(p-r*.11,-.065,z,p+r*.111,.017,z+.103,wall.ox);
  }
}
function windows(w,z,t,rows,trim){
  let left=0;
  for(const [x,r,s,h,n,blind]of rows){
    const a=x-r,b=x+r;
    panel(left,a,0,z,t,wall.brick);
    panel(a,b,0,z,s,wall.brick);
    panel(a,b,0,h,t,wall.brick);
    domesticWindow(x,r,s,h,n,trim,blind);
    left=b;
  }
  panel(left,w,0,z,t,wall.brick);
}
function serviceDoor(a,b){
  const x=(a+b)*.5;
  for(const u of [a,b]){
    side(u,0,.339,.205,2.762,cream,u===b);
    B(u-.039,-.037,.198,u+.041,.281,2.846,cream);
  }
  under(a,b,0,.348,2.762,limestone,true);
  B(a-.098,-.177,.101,b+.096,.322,.267,stone);
  B(a,.233,.261,b,.326,2.332,paint.ivory);
  for(const u of [a+.119,x+.052]){
    B(u,.196,.519,u+.336,.243,1.053,cream);
    B(u,.192,1.139,u+.336,.241,2.138,cream);
    panel(u+.035,u+.301,.19,1.18,2.098,wall.pale);
  }
  B(b-.144,.154,1.086,b-.078,.22,1.188,iron);
  B(a,-.019,2.277,b,.285,2.361,paint.ivory);
  lights(a,b,2.358,2.762,2,cream,.092,.766);
  B(a-.05,-.031,2.735,b+.058,.285,2.843,paint.ivory);
  for(const h of [1.376,2.037]){
    B(b+.128,-.059,h,b+.561,.015,h+.514,cream);
    for(let i=0;i<4;i++)panel(b+.159,b+.534,-.062,h+.109+i*.082,h+.136+i*.082,iron);
  }
}
export function huronB(i,w,h){
  if(i!==0&&i!==11)return false;
  const west=i===0,z=3.431;
  if(west){
    const x=1.305;
    panel(0,x-.557,0,.018,z,wall.brick);
    panel(x-.557,x+.557,0,2.762,z,wall.brick);
    panel(x-.557,x+.557,0,.026,.262,wall.brick);
    serviceDoor(x-.557,x+.557);
    const p=x+.557;
    // Brick piers separate the two windows. The south third is blank.
    for(const [a,b,l,r,s,e]of [[p,5.98,4.047,5.078,.945,2.592],[5.98,w,6.592,7.749,.893,2.593]]){
      panel(a,l,0,.029,z,wall.brick);panel(r,b,0,.029,z,wall.brick);
      panel(l,r,0,.029,s,wall.brick);panel(l,r,0,e,z,wall.brick);
      domesticWindow((l+r)/2,(r-l)/2,s,e,1,cream,a===p);
    }
    windows(w,z,h,[[4.384,.468,4.222,5.928,1,false],[6.836,.506,4.269,5.987,1,true],
      [8.896,.366,4.752,5.843,1,false]],cream);
    B(.027,-.093,z-.017,w-.022,.016,z+.083,iron);
    pipe(7.907,-.127,.17,h-.073,.049,iron,7);
    for(const h of [.353,1.134,2.415,3.713,5.553])B(7.827,-.181,h,7.994,-.02,h+.039,lead);
    B(10.851,-.178,z-.119,11.214,.021,z+.396,iron);
    meter(8.511,-.041,1.819);
    for(const x of [2.636,3.399,9.314])
      for(let k=0;k<3;k++){
        const p=x+(k%2)*.11;
        panel(p,p+.337,-.008,2.178+k*.082,2.254+k*.082,wall.rust);
      }
    gable(6.083,h+.521,1.044,1.343,4.689,1.667,wall.brown,cream,slate,.372,false);
  }else{
    const low=[[1.122,.438,1.033,2.572,1,true],[3.262,.45,1.069,2.63,1,false],
      [5.377,.423,1.018,2.592,1,true],[7.566,.434,1.046,2.586,1,true]];
    windows(w,.024,z,low,iron);
    windows(w,z,h,low.map(([x,r,s,e,n,b])=>[x,r,s+3.263,e+3.313,n,!b]),iron);
    rail(.004,-.092,z-.053,w-.009,.026,z+.074,iron);
    for(const x of [1.121,5.373]){
      B(x-.553,-.267,2.794,x+.547,.026,2.858,iron);
      B(x-.123,-.214,2.778,x+.115,-.119,2.796,glow);
    }
  }
  B(-.008,-.168,h-.125,w+.009,.032,h+.043,wall.brown);
  for(let x=.231;x<w-.057;x+=.417)B(x-.041,-.152,h-.226,x+.04,-.007,h-.112,wall.ox);
  return true;
}

export function westCourt(){
  // Existing lane is the northern limit of the parking apron.
  under(231.089,243.823,-527.012,-518.246,.156,lead);
  under(231.144,243.737,-521.074,-518.255,.164,stone);
  for(let i=0;i<7;i++){
    const x=231.181+i*1.783;
    under(x,x+1.763,-521.044,-518.269,.169,limestone);
  }
  for(const q of [-526.808,-524.096,-521.413])
    under(238.366,243.496,q,q+.056,.164,wall.pale);
  for(const x of [234.416,241.992]){
    B(x-.288,-520.675,.151,x+.271,-520.319,.181,iron);
    for(let k=-3;k<=3;k++)B(x+k*.068-.015,-520.656,.18,x+k*.068+.016,-520.338,.189,zinc);
  }
}

// The coach building backs onto a lower red boarded enclosure. From
// the north the gable is visible above its two narrow upper windows.
export function coachNorth(w,h){
  const a=3.111,b=4.759;
  panel(0,w,0,.022,3.201,wall.brick);
  windows(w,3.201,h,[[a,.361,3.503,5.039,1,true],[b,.347,3.522,5.026,1,false]],iron);
  for(const x of [.334,w-.21]){
    pipe(x,-.092,.148,h,.044,iron);
    for(const z of [.555,3.085,4.894])B(x-.078,-.139,z,x+.079,.008,z+.035,lead);
  }
  const l=w-4.551,r=w-.317;
  B(l,-2.067,.148,r,-.017,2.183,wall.ox);
  for(let j=0;j<31;j++){
    const x=l+.005+j*(r-l)/31;
    B(x,-2.101,.189,x+.126,-2.063,2.178,j%5===0?wall.rust:wall.red);
  }
  for(const z of [.171,2.103])B(l,-2.141,z,r,-2.067,z+.084,wall.brown);
  for(const x of [l+.032,l+1.997,r-.092])B(x,-2.155,.176,x+.079,-2.093,2.146,wall.brown);
  const x=l-.076,y=r+.076;
  quad(v(x,-2.258,2.183),v(y,-2.258,2.183),v(y,.008,2.559),v(x,.008,2.559),lead);
  for(const u of [x,y]){
    rod(v(u,-2.258,2.183),v(u,0,2.559),.058,iron,6);
    side(u,-2.067,-.021,2.183,2.208,wall.ox,u===x);
  }
  B(x,-2.28,2.087,y,-2.17,2.191,iron);
  for(const a of [1.431,2.744]){
    B(a,-.136,.371,a+.486,-.018,.764,lead);
    for(let k=0;k<5;k++)panel(a+.023,a+.466,-.139,.404+.066*k,.439+.066*k,iron);
  }
}
