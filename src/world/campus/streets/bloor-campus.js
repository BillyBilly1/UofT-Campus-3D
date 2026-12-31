// Local clips 170 (895 s) and 171 (5–82 s), with the March view from the
// museum side for returns. Temporary works vary. Keep both door paths open.
import { B,M,v,X,Y,Z,pair,place,group,inscription,quad,rod,span,panel,zinc,lead,charcoal,ash,cream,brick } from '../buildings/bloor/detail.js';
import { hydrant } from './curbside.js';
const red=new M(0xb62626,.253), blue=new M(0x233a55,.321), white=new M(0xe3e3df,.176),
  chrome=new M(0xbdbdb8,.561), rubber=new M(0x29282b,.168), concrete=new M(0xa59d94,.0214);
function fence(a,b,fabric){
  span(a,b,w=>{
    const n=Math.ceil(w/2.35);
    for(let i=0;i<n;i++){
      const x=w*i/n,u=w*(i+1)/n;
      B(x-.037,-.064,.153,x+.038,.061,2.241,zinc);
      B(x-.254,-.211,.125,x+.251,.212,.297,concrete);
      if(fabric){
        B(x,-.045,.195,u,.032,2.197,i%4===1?blue:ash);
        B(x,-.058,.309,u,.051,.464,charcoal);
        if(i%4===1)inscription('ROM',x+.26,-.049,.938,u-x-.52,.484,white);
        else for(const z of [.73,1.48,1.961])B(x,-.055,z,u,.044,z+.034,cream);
      }else {
        B(x,-.043,.277,u,.045,.326,lead);
        B(x,-.043,2.143,u,.045,2.197,zinc);
        for(let j=1;j<19;j++){
          const sx=x+j*(u-x)/19;
          B(sx-.005,-.008,.292,sx+.005,.007,2.17,zinc);
        }
        for(let j=0;j<10;j++){
          const z=.448+j*.167;
          B(x,-.008,z,u,.008,z+.01,zinc);
        }
      }
    }
  });
}
function lift(){
  const deck=new M(0x4e4441,.294),cream=new M(0xc6bd99,.214);
  B(-1.62,-.91,.478,1.62,.91,.967,deck);
  for(const x of [-1.18,1.18])for(const s of pair){
    rod(v(x,s*.71,.667),v(x,s*1.084,.667),.47,rubber,16);
    rod(v(x,s*1.082,.667),v(x,s*1.121,.667),.257,chrome,12);
    rod(v(x,s*1.119,.667),v(x,s*1.158,.667),.129,red,10);
  }
  B(-1.737,-.863,.956,.451,.867,1.861,red);
  for(let k=0;k<7;k++)B(-1.573+.091*k,-.884,1.052,-1.526+.091*k,-.862,1.639,charcoal);
  B(.461,-.859,.94,1.618,.856,1.604,cream);
  for(const x of [.53,1.563])B(x-.029,-.774,1.47,x+.028,.768,2.518,charcoal);
  B(.48,-.826,2.49,1.643,.83,2.604,cream);
  const hinge=v(-.97,0,1.648),end=v(7.539,0,4.89);
  rod(hinge,end,.393,red,4,.278);
  rod(v(-.221,0,.87),v(3.64,0,3.212),.139,lead,7);
  rod(v(2.127,0,2.473),v(4.284,0,3.577),.094,chrome);
  rod(end,v(10.26,0,5.931),.171,charcoal,4);
  B(9.731,-.84,5.806,11.128,.842,5.948,red);
  for(const a of pair){
    for(const x of [9.766,10.44,11.085])rod(v(x,.806*a,5.94),v(x,.806*a,7.02),.028,red);
    for(const z of [6.471,7.02]){
      rod(v(9.766,.806*a,z),v(11.086,.806*a,z),.027,red);
      rod(v(10.42+a*.665,-.806,z),v(10.42+a*.665,.806,z),.027,red);
    }
  }
}
function flags(x,y,k){
  rod(v(x,y,.135),v(x,y,13.51),.109,chrome,10,.048);
  rod(v(x,y,13.52),v(x,y,13.66),.071,cream);
  const p=(i,h)=>v(x-3.69*i,y+.16*Math.sin(i*12+k),13.34-i*.44-h*1.84+.13*Math.sin(i*9+h));
  for(let j=0;j<20;j++){
    const a=j/20,b=(j+1)/20;
    quad(p(a,0),p(b,0),p(b,1),p(a,1),k===1?blue:!k&&(j<5||j>=15)?red:white);
  }
  const color=k===1?white:k===2?blue:red;
  const pattern=k?['10001','10001','10001','10001','01110']:['0001000','0101010','0111110','1111111','0111110','0001000'];
  for(let j=0;j<pattern.length;j++)for(let i=0;i<pattern[j].length;i++)if(pattern[j][i]==='1'){
    const r=.5+(i-pattern[j].length/2)*.05,a=.148+j*.12;
    for(const s of pair){
      const q=(x,h)=>p(x,h).add(Y.scale(s*.022));
      quad(q(r,a),q(r+.05,a),q(r+.05,a+.121),q(r,a+.121),color);
    }
  }
}
export function campusFrontage(){
  group('Bloor / ROM, spring construction hoarding and telescopic lift');
  for(const pts of [[[812,609],[818,614.3],[837,614.3]],[[871,614.5],[897.73,614.5],[913,610.8],[921.22,599.46],[921.62,566.57]]])
    for(let i=1;i<pts.length;i++)fence(pts[i],pts[i-1],true);
  fence([837,614.3],[850.14,614.3],false);
  fence([862,614.5],[871,614.5],false);
  place(v(879.17,607.78),X.scale(-1),lift);
  hydrant(782.94,621.02,Math.PI,false,.177);
  for(let i=0;i<4;i++){
    const p=v(776.62+5.21*i,623.26,.145);
    rod(p,p.add(Z.scale(.77)),.044,white,8);
    for(const z of [.421,.593])rod(p.add(Z.scale(z)),p.add(Z.scale(z+.057)),.046,zinc);
  }
  group('Varsity Centre / Bedford flags, boundary masonry and scoreboard bracing');
  const buff=new M(0x8e6655,.0215);
  B(646.62,615.53,.124,669.73,615.989,.503,concrete);
  B(646.7,615.578,.501,669.641,615.943,2.779,brick);
  B(646.61,615.51,2.765,669.74,616.041,2.901,concrete);
  for(let k=0;k<6;k++){
    const x=646.791+k*4.534;
    B(x-.165,615.443,.443,x+.164,616.09,2.88,buff);
    B(x-.192,615.391,2.847,x+.191,616.134,2.994,cream);
  }
  // #170, seconds 875–896. Masonry continues below the screen.
  // Its concealed bracing is built together with the new cabinet.
  for(let i=0;i<3;i++)flags(652.481+i*3.666,614.32,i);
  B(619.29,615.555,.113,646.634,615.993,.498,concrete);
  B(619.346,615.572,.47,646.727,615.947,2.781,brick);
  B(619.269,615.512,2.758,646.649,616.014,2.907,concrete);
  for(let i=0;i<6;i++){
    const x=619.52+4.531*i;
    B(x-.183,615.467,.438,x+.169,616.063,2.833,buff);
    B(x-.194,615.403,2.798,x+.18,616.094,2.946,cream);
  }
  place(v(642.496,616.031,1.692),X.scale(-1),()=>{
    B(-.226,-.021,0,.226,.083,.643,white);
    B(-.213,-.025,.43,.209,-.018,.615,blue);
    inscription('VARSITY',-.182,-.03,.481,.367,.071,white);
    inscription('CENTRE',-.183,-.029,.334,.369,.083,blue);
  });
  // Stop the fence on the Varsity side of the Devonshire sidewalk.
  for(const [a,b] of [[591.84,613.8],[669.81,672.158]]){
    const n=Math.ceil((b-a)/2);
    for(let i=0;i<=n;i++) {
      const x=a+(b-a)*i/n;
      B(x-.042,615.68,.134,x+.042,615.763,2.129,charcoal);
      if(i<n)for(let j=1;j<13;j++){
        const u=x+j*(b-a)/n/13;
        B(u-.012,615.7,.178,u+.012,615.73,2.036,lead);
      }
    }
    for(const z of [.365,1.917,2.03])B(a,615.692,z,b,615.753,z+.041,charcoal);
  }
}
