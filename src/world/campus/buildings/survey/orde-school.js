// Orde Street Public School, 18 Orde. The tall open-air enclosure above
// the entry is visible on the pre-restoration elevation (CECA, fig. 1).
// Use the upper wings of 141673, only the rear and entrance projections
// of 141676 and no second wall at the contained gym volume 141674.
import { group, M, B, plate, segment, rod, v, letters, reveal, bronze, fence, pole } from '../park-east/common.js';
const brick=new M(0x9f4937,.0215), red=new M(0x843e31,.0215), stone=new M(0xd6c6aa,.0216);
const buff=new M(0xbda485,.0216), timber=new M(0xe0ded2,.236), roof=new M(0x676462,.18);
const enamel=new M(0x303535,.379), cream=new M(0xeee0c1,.0216);
const main=[[750.93,-483.63],[768.19,-483.53],[768.24,-491.49],[785.24,-491.89],[785.17,-483.44],[802.47,-483.34],
 [802.62,-505.1],[781.13,-505.03],[781.29,-510.69],[778.89,-510.68],[778.94,-514.22],[762,-514.44],[761.95,-510.5],
 [759.95,-510.49],[759.8,-504.98],[751.26,-505.16]];
const hall=[[778.46,-514.226],[778.62,-522.37],[777.93,-522.45],[777.99,-527.07],[773.67,-527.2],[773.72,-526.28],
 [767.4,-526.25],[767.3,-527.14],[763.11,-527.18],[762.98,-526.52],[758.26,-526.69],[758.22,-520.54],[762.65,-520.49],[762.59,-514.432]];
const court=[main[1],main[4],main[3],main[2]];
const datum=[-.157,3.43,7.558,11.741,15.81];
function classroom(f,n,top=15.81,mode='class') {
  const w=f.width, pier=mode==='stair'?.627:.979;
  for(let i=0;i<4;i++) {
    const z=datum[i],h=i===3?top:datum[i+1];
    if(!n){
      f.panel(0,w,z,h,0,brick);
      continue;
    }
    const run=(w-pier*2)/n;
    let t=0;
    for(let j=0;j<n;j++){
      const a=pier+j*run+.235,b=pier+(j+1)*run-.235;
      const door=i===0&&mode==='gate'&&j===Math.floor(n/2);
      const lo=door?.156:z+(i?.83:1.224),hi=h-(i===3?.936:.542);
      f.panel(t,a,z,h,0,brick);
      f.panel(a,b,z,lo,0,red);
      f.panel(a,b,hi,h,0,brick);
      const d=door?2:mode==='stair'?1:Math.max(1,Math.round((b-a)/.985));
      reveal(f,a,b,lo,hi,{plane:door?-.47:-.205,divisions:d,transom:.732,frame:door?bronze:timber,depth:1.67,blind:!door});
      for(let k=0;k<d;k++){
        const c=a+(k+.5)*(b-a)/d;
        f.panel(c-.016,c+.016,lo+.73*(hi-lo),hi,-.152,timber);
        if(!door)f.panel(c-.019,c+.019,lo,lo+.73*(hi-lo),-.158,timber);
      }
      if(!door)f.panel(a,b,lo+.347*(hi-lo),lo+.347*(hi-lo)+.038,-.147,timber);
      f.ledge(a-.124,b+.124,lo-.136,lo-.026,-.065,.143,stone);
      for(let k=0;k<7;k++) {
        const x=a-.096+k*(b-a+.192)/7;
        f.panel(x,x+(b-a+.192)/7-.008,hi+.02,hi+.281,.021,k%2?red:brick);
      }
      if(door){
        f.ledge(a-.434,b+.434,hi+.042,hi+.291,-.069,.998,stone);
        for(const x of [a-.181,b+.181]) {
          f.ledge(x-.133,x+.133,.132,hi+.124,-.048,.214,buff);
          f.ledge(x-.212,x+.212,hi-.245,hi,-.034,.305,cream);
        }
      }
      t=b;
    }
    f.panel(t,w,z,h,0,brick);
  }
  for(const z of [.598,3.432,11.741,top-.578])f.ledge(-.052,w+.052,z-.151,z+.064,-.09,.118,stone);
  for(const z of [3.645,11.47,top-.853])f.ledge(-.036,w+.036,z,z+.067,-.025,.078,buff);
  f.ledge(-.028,w+.028,top-.292,top+.183,-.203,.039,red);
  f.ledge(-.088,w+.088,top+.145,top+.276,-.275,.182,stone);
  for(const c of [.297,w-.297]){
    if(w<1.842)break;
    for(const z of [3.63,11.863,top-.333])f.ledge(c-.221,c+.221,z,z+.221,-.067,.081,cream);
    f.ledge(c-.17,c+.17,top-.094,top+.526,-.109,.218,stone);
  }
}
function crest(f) {
  const w=f.width;
  classroom(f,1,12.28,'stair');
  for(const x of [.188,w-.188]){
    f.ledge(x-.187,x+.187,.035,12.28,-.031,.143,red);
    for(const z of [.691,3.72,7.91,11.33])f.ledge(x-.222,x+.222,z,z+.298,-.082,.213,stone);
  }
  for(let j=0;j<4;j++){
    const r=2.236-j*.342;
    f.ledge(w/2-r,w/2+r,12.282+j*.238,12.538+j*.238,-.262,.197,j===3?cream:stone);
  }
  f.ledge(w/2-.661,w/2+.661,11.528,12.773,-.154,.28,buff);
  f.ledge(w/2-.474,w/2+.474,11.673,12.628,.271,.299,stone);
  letters(f,'1914',w/2,12.06,.826,.292,.328,enamel);
}
function entrance(f) {
  const w=f.width;
  for(const [z,h,n,lo,hi] of [[-.14,3.474,2,.152,2.931],[3.474,7.575,4,4.41,7.048],[7.575,12.048,4,7.941,10.375]]){
    let start=0;
    for(let j=0;j<n;j++){
      const a=.835+j*(w-1.67)/n,b=.835+(j+1)*(w-1.67)/n-.14;
      f.panel(start,a,z,h,0,brick);
      f.panel(a,b,z,lo,0,brick); f.panel(a,b,hi,h,0,brick);
      reveal(f,a,b,lo,hi,{plane:z<0?-.648:-.168,depth:1.614,divisions:z<0?2:1,frame:z<0?bronze:timber,transom:.72});
      if(z<0)for(const u of [a,b])f.ledge(u-.151,u+.151,.158,3.154,-.085,.237,buff);
      f.ledge(a-.09,b+.091,lo-.137,lo,-.038,.147,stone);
      start=b;
    }
    f.panel(start,w,z,h,0,brick);
  }
  f.ledge(.081,w-.081,2.98,3.31,-.071,1.441,stone);
  f.ledge(.032,w-.032,3.29,3.394,-.06,1.465,enamel);
  for(const z of [3.644,7.531,11.747])f.ledge(-.028,w+.028,z,z+.146,-.057,.142,stone);
  for(const [name,y,width] of [['ORDE STREET',11.159,3.954],['PUBLIC SCHOOL',10.666,4.868]]){
    for(const [d,mat] of [[.079,bronze],[.127,cream]])letters(f,name,w/2,y+(d>.1?.038:0),width,.342,d,mat);
  }
}
function terrace() {
  // The grillage is open to the sky. A clerestory or another full floor
  // here would occlude the air through the six south openings.
  const p=[[763.169,-515.061],[777.934,-515.061],[777.934,-525.973],[763.169,-525.973]];
  plate(p,12.036,roof);
  for(let i=0;i<4;i++){
    const f=segment(p[i],p[(i+1)%4]),w=f.width,n=i%2?4:6;
    if(i!==0){
      f.panel(0,w,12.031,14.388,0,brick);
      f.panel(0,w,12.036,14.386,-.304,red);
    }
    f.ledge(-.084,w+.084,14.244,14.451,-.397,.19,stone);
    for(let j=0;j<=n;j++) {
      const c=.566+(w-1.132)*j/n,r=j===0||j===n?.56:.241;
      f.ledge(c-r,c+r,14.412,17.018,-.439,.018,brick);
      f.panel(c-r,c+r,14.412,17.018,-.441,red);
      f.ledge(c-r-.043,c+r+.043,13.647,14.28,-.051,.088,buff);
      f.ledge(c-.189,c+.189,13.776,14.181,-.057,.128,stone);
      f.ledge(c-r-.062,c+r+.062,16.795,17.107,-.528,.073,stone);
      f.ledge(c-.135,c+.135,16.98,17.664,-.64,.264,enamel);
    }
    f.ledge(-.174,w+.174,17.113,17.47,-.663,.234,enamel);
    f.ledge(-.211,w+.211,17.469,17.55,-.742,.314,bronze);
    fence(f,.66,w-.66,14.33,15.383,-.285);
  }
  for(let j=0;j<7;j++)B(763.624+j*2.304,-526.22,17.362,763.748+j*2.304,-514.933,17.562,enamel);
}
export function ordeSchool(){
  group('Orde Street Public School / 1914 wings, stone crests and open-air roof terrace');
  const runs=[4,0,0,0,4,5,5,1,0,1,0,1,0,1,2,5];
  for(let i=0;i<main.length;i++){
    const f=segment(main[i],main[(i+1)%main.length]);
    if(i===10){
      classroom(segment(main[10],hall[0]),0);
      classroom(segment(hall.at(-1),main[11]),0);
      f.panel(.478,16.351,12.04,15.81,0,red);
    } else if(i>=1&&i<=3)f.panel(0,f.width,14.76,15.81,0,brick);
    else classroom(f,runs[i],15.81,[0,4,15].includes(i)?'gate':'class');
  }
  plate(main,15.81,roof);
  classroom(segment(court[0],court[1]),4,14.76,'gate');
  plate(court,14.76,roof);
  const counts=[2,0,1,0,0,0,0,0,1,0,1,1,1];
  for(let i=0;i<hall.length-1;i++){
    const f=segment(hall[i],hall[i+1]);
    if(i===3||i===7)crest(f);
    else if(i===5)entrance(f);
    else classroom(f,counts[i],12.041,i===10?'gate':'stair');
  }
  plate(hall,12.028,roof);
  terrace();
  // Brick stack stands above the west playground end.
  for(const [z,h,r,m] of [[15.774,19.647,.724,brick],[19.453,19.806,.879,red],[19.783,20.001,.908,buff]])
    pole(760.873,-499.672,z,h,r,m,12);
  for(let i=0;i<10;i++){
    const y=-503.14+i*1.934;
    B(752.06,y,15.801,801.491,y+.033,15.844,enamel);
    if(y> -492)break;
  }
  for(let x=768;x<792;x+=5.336){
    B(x,-497.518,15.805,x+2.697,-495.328,16.237,buff);
    for(let i=0;i<4;i++)B(x+.02+i*.663,-497.475,16.22,x+.647+i*.663,-495.362,16.28,bronze);
  }
}
