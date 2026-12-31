// Former Victoria Hospital for Sick Children, 67 College. The city's
// 142038 union encloses 11 other records, many of which run to grade.
// One outside wall follows the 2024 roof trace in a College-aligned frame.
// HPS 2019 fig. 37 (report 155514) for the arches, oriels, attic and west
// return. East and service windows, interior and roof pitches inferred.
import {group,span,v,rod,B,M,plate,panel,glazing,quad,tri,arch,opening,iron,zinc,lead,ash,brass,cream,slate} from '../axis-north/fabric.js';
const red=new M(0x994435,.0215), ox=new M(0x80372d,.0215), clay=new M(0xb45135,.0215);
const terra=new M(0xb16752,.0216), brown=new M(0x90604f,.0216), rock=new M(0x8a6f61,.0216);
const grey=new M(0x554947,.0216), dark=new M(0x282e35,.32), copper=new M(0x508783,.415);
const attic=new M(0x3d414a,.338), paint=new M(0xd1bf9f,.167), glass=glazing(-7);
const width=45.78, middle=width*.5, turret=7.64, porch=6.82, eave=19.92;
const two=[-1,1];
function course(a,b,z,m=terra,deep=.123,t=.115){
  B(a,-deep,z,b,.033,z+t,m);
}
function sill(w){
  for(const z of [2.9,7.41,12.02,15.85])course(-.022,w+.022,z,brown,.112,.153);
  course(-.06,w+.06,15.654,terra,.176,.143);
  course(-.041,w+.041,eave-.562,ox,.121,.29);
  course(-.11,w+.11,eave-.289,terra,.18,.265);
  for(let i=.17;i<w;i+=.336)B(i-.072,-.164,eave-.714,i+.072,.017,eave-.489,red);
}
// Per-band stations run from the left return, not a continuous spacing
// across the three offset wings. A five-value entry is an arched sash.
function band(w,lo,hi,openings,mat=red){
  let edge=0;
  for(const [x,d,z,t,r,n=1] of openings){
    const a=x-d/2,b=x+d/2;
    if(a<edge-.001 || b>w+.001 || t>hi || z<lo)throw Error('Victoria sash '+[w,lo,hi,x,d,z,t]);
    panel(edge,a,0,lo,hi,mat);
    panel(a,b,0,lo,z,mat);
    opening(x,0,z,t,d,hi,mat,r?terra:brown,!!r,n,Math.round(31*x+44*z));
    edge=b;
  }
  panel(edge,w,0,lo,hi,mat);
}
function rustication(w,z=2.96){
  for(let h=.34;h<z-.28;h+=.391){
    course(0,w,h,grey,.04,.027);
  }
}
function atticArcade(w,n,lit){
  const holes=[];
  for(let i=0;i<n;i++){
    const x=.57+(w-1.14)*(i+.5)/n;
    if(lit.includes(i))holes.push([x,.813,16.49,18.95,1]);
    else {
      panel(x-.401,x+.401,-.064,16.43,18.551,ox);
      arch(x,0,18.55,.401,.117,.112,ox,9);
      for(const s of two)B(x+s*.449-.067,-.113,16.43,x+s*.449+.067,.029,18.58,ox);
    }
  }
  band(w,15.98,eave,holes);
}
function oriel(x){
  // Canted timber bay, including the two projecting cheeks.
  const rim=[[x-1.49,0],[x-1.173,-.652],[x+1.173,-.652],[x+1.49,0]];
  panel(x-1.49,x+1.49,.901,7.56,12.02,lead);
  for(let j=0;j<3;j++)span(rim[j],rim[j+1],w=>{
    const n=j===1?2:1;
    panel(0,w,0,8.057,11.832,glass);
    for(let i=0;i<=n;i++)B(w*i/n-.047,-.056,8.05,w*i/n+.047,.092,11.85,paint);
    for(const z of [8.15,9.745,10.944,11.7])course(0,w,z,paint,.059,.086);
    course(0,w,7.551,grey,.065,.58);
    course(0,w,11.8,paint,.097,.296);
    course(-.03,w+.03,7.49,dark,.112,.114);
    for(let i=.126;i<w;i+=.251)B(i-.054,-.09,7.744,i+.054,.013,7.932,iron);
  });
  plate(rim,7.56,lead,true);
  plate(rim,12.079,zinc);
  for(const s of two)rod(v(x+s*1.1,0,6.955),v(x+s*1.1,-.59,7.543),.116,grey,7);
}
function towerFront(w){
  const c=w*.5;
  band(w,-.5,3.04,[[c-.94,.924,.823,2.562],[c+.94,.924,.823,2.562]],rock);
  band(w,3.04,7.55,[[c,2.536,3.432,6.94,1,2]]);
  panel(0,c-1.49,0,7.55,12.02,red);panel(c+1.49,w,0,7.55,12.02,red);
  oriel(c);
  band(w,12.02,15.98,[[c-1.244,1.132,12.56,14.94],[c+1.244,1.132,12.56,14.94]]);
  atticArcade(w,6,[1,4]);sill(w);
  for(const x of [.261,w-.261]){
    B(x-.201,-.224,10.308,x+.201,.012,21.159,red);
    for(const z of [10.51,10.84,12,15.72,19.58,20.96])
      B(x-.258,-.289,z,x+.258,.113,z+.189,terra);
  }
}
function mainArch(){
  const R=2.65,spring=3.4,N=28;
  const at=(i,y,r=R)=>v(r*Math.cos(i*Math.PI/N),y,spring+r*Math.sin(i*Math.PI/N));
  for(let i=0;i<N;i++){
    const a=at(i,0), b=at(i+1,0);
    quad(b,a,v(a.x,0,7.55),v(b.x,0,7.55),red);
    quad(a,b,at(i+1,2.629),at(i,2.629),brown);
    tri(v(0,2.627,spring),at(i,2.627),at(i+1,2.627),glass);
    if(i%3===2)rod(v(0,2.59,spring),at(i,2.592),.032,brass,6);
  }
  arch(0,0,spring,R,.222,.133,terra,N);
  arch(0,0,spring,R+.249,.279,.178,brown,N);
  for(const s of two){
    const x=s*R;
    B(x-.084,-.052,.34,x+.084,2.65,spring,rock);
    for(let j=0;j<7;j++)B(x-.299,-.281,.33+j*.437,x+.299,.174,.754+j*.437,brown);
    for(const d of [.269,.873,1.422]){
      rod(v(x-s*.112,d,.423),v(x-s*.112,d,3.23),.135,grey,10);
      B(x-.277,d-.199,3.134,x+.277,d+.199,3.412,terra);
    }
  }
  panel(-R,R,3.63,.35,6.114,lead);
  panel(-R,R,2.624,.35,spring,glass);
  B(-R,.006,.285,R,3.667,.376,rock);
  for(const x of [-2.57,-1.173,0,1.173,2.57])B(x-.053,2.512,.372,x+.053,2.688,spring,dark);
  for(const z of [.374,2.683,3.327])B(-R,2.514,z,R,2.683,z+.102,iron);
  for(const x of [-.17,.17])B(x-.034,2.416,1.257,x+.034,2.53,1.812,brass);
}
function centre(w){
  const c=w*.5;
  span([c,0],[c+1,0],mainArch);
  for(const s of two){
    const x=s<0?0:c+2.65,d=c-2.65;
    span([x,0],[x+d,0],()=>{
      panel(0,d,0,-.5,3.04,rock);rustication(d);
      band(d,3.04,7.55,[[d*.5,2.06,3.432,7.056,1,2]]);
    });
  }
  band(w,7.55,12.02,[2.006,c,w-2.006].map(x=>[x,1.454,8.16,11.524,0,2]));
  band(w,12.02,15.98,Array.from({length:7},(_,i)=>[1.41+i*(w-2.82)/6,1.086,12.72,15.002]));
  band(w,15.98,eave,[2.02,c,w-2.02].map(x=>[x,1.225,16.68,19.024,1]));
  for(const x of [.296,w-.296]){
    B(x-.202,-.33,3.15,x+.202,.112,19.9,red);
    for(const z of [3,7.52,12.03,15.81,19.77])B(x-.28,-.41,z,x+.28,.165,z+.176,terra);
  }
  for(const z of [7.417,11.99,15.648,15.883,19.463])course(0,w,z,terra,.181,.175);
  B(c-1.853,-.307,6.569,c+1.853,.02,7.173,brown);
  for(let j=-6;j<=6;j++)rod(v(c+j*.259,-.328,6.858),v(c+j*.259,-.347,6.858),.092,terra,6);
}
function link(w){
  const stations=[w*.226,w*.77];
  band(w,-.5,3.04,stations.map(x=>[x,1.271,.801,2.483]),rock);
  band(w,3.04,7.55,stations.map(x=>[x,1.912,3.432,6.827,1,2]));
  band(w,7.55,12.02,stations.map(x=>[x,1.129,8.21,11.434]));
  band(w,12.02,15.98,stations.map(x=>[x,1.203,12.56,14.934]));
  band(w,15.98,eave,stations.map(x=>[x,1.456,16.44,18.533,0,2]));
  sill(w);
}
function flank(w){
  const stations=[2.16,5.492,9.147,12.38,15.724,19.05,22.46,25.8,29.4,32.46];
  band(w,-.5,3.04,[3.37,15.724,29.4].map(x=>[x,2.135,.446,2.842,1,3]),rock);
  band(w,3.04,7.55,stations.map(x=>[x,1.104,3.646,6.692]));
  band(w,7.55,12.02,stations.map(x=>[x,1.068,8.117,11.331]));
  band(w,12.02,16.58,stations.map(x=>[x,1.57,12.64,15.243,1,2]));
  for(const z of [3.044,7.415,11.908,15.682,16.08])course(-.02,w+.04,z,brown,.141,.19);
  for(const x of [1.421,7.325,13.981,20.715,27.672,w-.248])B(x-.218,-.194,.324,x+.218,.029,16.469,ox);
  // The grey slate cheeks butt onto a high, recessed equipment screen.
  quad(v(0,-.138,16.58),v(w,-.138,16.58),v(w,4.062,21.905),v(0,4.062,21.905),slate);
  for(let i=.1;i<w;i+=.946)rod(v(i,-.149,16.59),v(i,4.063,21.917),.043,zinc,5);
  for(const x of [1.84,5.16,8.48,11.8,15.12,18.44,21.76,25.08,28.4,31.72]){
    const p=v(x,.377,18.877);
    tri(v(x-.991,.377,17.101),v(x+.991,.377,17.101),p,lead);
    const q=v(x,1.712,18.922);
    quad(v(x-.991,.377,17.101),p,q,v(x-.991,.491,17.101),zinc);
    quad(p,v(x+.991,.377,17.101),v(x+.991,.491,17.101),q,zinc);
    panel(x-.394,x+.394,.352,17.304,18.076,glass);
  }
  panel(0,w,4.06,21.903,28.922,attic);
  for(const x of [1.122,10.768,20.414]){
    panel(x,x+8.35,4.052,24.026,28.22,dark);
    for(let z=24.127;z<28.21;z+=.193)B(x,3.999,z,x+8.35,4.066,z+.058,iron);
  }
  B(0,3.832,28.596,w,4.159,28.925,zinc);
}
function hip(x,y,r,d,h,t,m){
  const p=v(x,y,t);
  const a=[v(x-r,y-d,h),v(x+r,y-d,h),v(x+r,y+d,h),v(x-r,y+d,h)];
  for(let i=0;i<4;i++){
    tri(a[i],a[(i+1)%4],p,m);
    rod(a[i],p,.061,m===clay?terra:zinc,6);
  }
}
function roof(){
  for(const c of [turret*.5,width-turret*.5]){
    hip(c,3.83,3.931,3.968,eave,24.966,clay);
    rod(v(c,3.83,24.922),v(c,3.83,25.561),.066,iron,7);
  }
  // Two lower wings step back on either side of the entrance pavilion.
  for(const [a,b,y,h,t] of [[turret,middle-porch,2.14,eave,24.115],
      [middle-porch,middle+porch,0,eave,26.056],[middle+porch,width-turret,2.14,eave,24.115]]){
    quad(v(a,y-.097,h),v(b,y-.097,h),v(b,5.916,t),v(a,5.916,t),clay);
    quad(v(a,5.916,t),v(b,5.916,t),v(b,7.803,eave),v(a,7.803,eave),ox);
    for(const [x,s] of [[a,1],[b,-1]]){
      const p=v(x,y-.097,h),q=v(x,7.803,eave);
      tri(s===1?q:p,s===1?p:q,v(x,5.916,t),red);
    }
    for(let x=a+.211;x<b;x+=.428)rod(v(x,y-.097,h+.01),v(x,5.916,t+.021),.026,terra,4);
  }
  for(const x of [9.51,13.691,middle-4.8,middle,middle+4.8,width-13.691,width-9.51]){
    const pavilion=Math.abs(x-middle)<porch;
    const y=pavilion?-.031:2.125;
    B(x-.897,y,19.834,x+.897,y+1.622,21.572,red);
    panel(x-.615,x+.615,y-.012,20.041,21.292,glass);
    for(const dx of [-.618,0,.618])B(x+dx-.046,y-.091,19.95,x+dx+.046,y,21.328,paint);
    hip(x,y+.735,1.066,.981,21.548,22.944,clay);
  }
  for(const x of [turret+.441,middle-porch-.465,middle+porch+.465,width-turret-.441]){
    B(x-.408,2.529,19.806,x+.408,3.916,24.349,ox);
    B(x-.491,2.48,24.188,x+.491,3.963,24.38,brown);
    for(const y of [2.927,3.511])B(x-.182,y-.2,24.38,x+.182,y+.2,24.759,terra);
  }
  // Metal lantern and paired verdigris pinnacles.
  for(const x of [middle-5.874,middle+5.874]){
    B(x-.291,1.376,21.114,x+.291,1.965,23.503,brown);
    hip(x,1.673,.433,.441,23.49,24.672,copper);
  }
  const at=(i,r,h)=>v(middle+r*Math.cos(i*Math.PI/6),4.451+r*Math.sin(i*Math.PI/6),h);
  for(let i=0;i<12;i++){
    quad(at(i,1.248,23.149),at(i+1,1.248,23.149),at(i+1,1.248,27.959),at(i,1.248,27.959),dark);
    rod(at(i,1.244,24.261),at(i,1.244,27.972),.084,copper,6);
    quad(at(i,1.529,27.933),at(i+1,1.529,27.933),at(i+1,.997,28.541),at(i,.997,28.541),copper);
    tri(at(i,.997,28.541),at(i+1,.997,28.541),at(0,0,28.917),copper);
  }
  rod(at(0,0,28.79),at(0,0,29.92),.043,brass,6);
}
function plant(){
  // The high rear addition is continuous behind the historic roof. Leave a
  // shaft beneath the sixteen glazed pyramids on the central light court.
  const l=4.06,r=width-l,y=7.781,b=42.01,z=28.922;
  panel(l,r,y,19.845,z,attic);
  for(let k=l+.855;k<r;k+=2.354)B(k-.056,y-.102,19.87,k+.056,y+.012,z,zinc);
  for(const x of [0,width-4.06]){
    panel(x,x+4.06,y,16.552,21.905,ox);
    plate([[x,y],[x+4.06,y],[x+4.06,y+.146],[x,y+.146]],21.905,lead);
  }
  const j=middle-5.05,k=middle+5.05;
  for(const [a,c,u,d] of [[l,r,y,17.56],[l,j,17.56,27.66],[k,r,17.56,27.66],[l,r,27.66,b]])
    B(a,u,z-.2,c,d,z,ash);
  B(j,17.56,z-1.254,k,27.66,z-.144,lead);
  for(let i=0;i<4;i++)for(let h=0;h<4;h++){
    const x=j+(i+.5)*2.525, t=17.56+(h+.5)*2.525;
    hip(x,t,1.2625,1.2625,z,z+.831,new M(0x738e94,.521));
  }
  for(const x of [8.326,width-8.326])for(let i=0;i<7;i++){
    const t=14.423+i*1.476;
    B(x-.593,t-.381,z-.01,x+.593,t+.381,z+.403,zinc);
    B(x-.522,t-.325,z+.403,x+.522,t+.325,z+.433,dark);
  }
  B(5.814,29.01,28.824,16.54,41.96,33.338,attic);
  for(const x of [6.201,9.638,13.076])B(x,31.52,33.294,x+2.992,39.67,33.512,ash);
  for(const x of [17.45,20.73,24.01,27.29,30.57]){
    B(x,36.45,z-.03,x+3.122,40.01,31.143,zinc);
    for(let a=0;a<13;a++)B(x+.048+a*.236,36.578,31.141,x+.16+a*.236,39.971,31.186,lead);
  }
}
export function victoriaHospital(){
  group('Victoria Hospital for Sick Children / 67 College, lantern, oriels and courtyard');
  span([1261.09,-408.324],[1215.312,-408.71],()=>{
    const a=middle-porch,b=middle+porch,c=width-turret;
    span([0,0],[turret,0],towerFront);span([c,0],[width,0],towerFront);
    span([turret,2.14],[a,2.14],link);span([b,2.14],[c,2.14],link);
    span([a,0],[b,0],centre);
    for(const x of [turret,b])span([x,0],[x,2.14],w=>panel(0,w,0,-.54,eave,red));
    for(const x of [a,c])span([x,2.14],[x,0],w=>panel(0,w,0,-.54,eave,red));
    for(const s of two){
      const x=s<0?0:width, end=s<0?42.01:7.781, start=s<0?7.781:42.01;
      span([x,s<0?7.781:0],[x,s<0?0:7.781],w=>{
        band(w,-.54,3.04,[[w/2,2.77,.417,2.88,1,3]],rock);
        for(const [z,t,l,h] of [[3.04,7.55,3.63,6.807],[7.55,12.02,8.1,11.523],[12.02,15.98,12.512,14.92]])
          band(w,z,t,[1.861,w-1.861].map(u=>[u,1.11,l,h]));
        atticArcade(w,6,[1,4]);sill(w);
      });
      span([x,end],[x,start],flank);
    }
    span([width,42.01],[0,42.01],w=>{
      for(const [lo,hi,n] of [[-.5,4.976,3],[4.976,9.013,9],[9.013,13.32,9],[13.32,16.58,9]])
        band(w,lo,hi,Array.from({length:n},(_,i)=>[(i+.5)*w/n,n===3?4.33:1.874,lo+(n===3?.87:.771),hi-.491,0,n===3?4:2]),ox);
      quad(v(0,0,16.58),v(w,0,16.58),v(w-4.06,0,21.905),v(4.06,0,21.905),red);
      panel(4.06,w-4.06,0,21.905,28.922,attic);
    });
    roof();plant();
  });
}
