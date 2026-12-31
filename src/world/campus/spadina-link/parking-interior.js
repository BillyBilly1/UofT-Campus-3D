// City of Toronto, Green P signage and wayfinding, p. 12 (existing photo).
// A yellow clearance bar and bollards, a round sign against the brick
// pier and a white-framed tariff board. Interior striping is interpreted.
import {B,rod,v,span,pipe,rail,under,quad,cream,stone,ash,lead,iron,ink,zinc,
  panel,ellipse,line,casing,paint,wall,glow,lit,satin,concrete} from './detail.js';
import {ramp,columns,cores} from './parking-plan.js';
// The round sign hangs off a steel bracket, perpendicular to the
// brick pier. Keep the front lettering separate from both disc faces.
function roundBlade(x,h){
  const y=-.881,z=h+.757;
  B(x-.116,-.282,z-.189,x+.131,-.147,z+.183,satin);
  for(const t of [z-.117,z+.104])
    rod(v(x,-.236,t),v(x,y,t),.037,iron,8);
  rod(v(x-.098,y,z),v(x+.098,y,z),.484,satin,30);
  for(const s of [-1,1]){
    const u=x+s*.102;
    span([u,y],[u,y+s],()=>{
      ellipse(0,0,z,.922,.922,paint.green,36);
      ellipse(0,-.005,z,.832,.832,cream,32);
      ellipse(0,-.011,z,.724,.724,paint.green,32);
      line('P',0,-.019,z+.022,.403,.444,lit.white,2,.014);
      for(const d of [-.164,-.078,0,.078,.164])
        ellipse(d,-.018,z-.244,.024,.024,cream,6);
    });
  }
}
export function southPortal(a,b,h){
  const x=(a+b)/2;
  roundBlade(b,h);
  B(b-.186,-.19,.094,b+.191,.519,h+1.776,wall.rust);
  for(let k=0;k<10;k++)
    B(b-.192,-.211,.29+k*.381,b+.193,-.152,.311+k*.381,wall.ox);
  B(a-.12,-.278,h-.612,b-.193,.132,h-.056,paint.green);
  casing(a-.083,b-.209,-.284,h-.581,h-.089,paint.ivory,.021);
  ellipse(a+.253,-.296,h-.332,.391,.391,cream,22);
  ellipse(a+.253,-.302,h-.332,.327,.327,paint.green,22);
  line('P',a+.253,-.313,h-.329,.183,.218,lit.white,1);
  line('Entrance',x-.269,-.291,h-.321,(b-a)*.516,.297,lit.white,1);
  line('Kensington',b-1.023,-.299,h-.202,.803,.091,cream);
  line('Market Garage',b-1.023,-.299,h-.324,.894,.091,cream);
  line('68',b-.654,-.294,h-.36,.401,.193,cream,0);
  line('20',b,-.218,2.149,.291,.131,cream,1);
  for(const p of [a+.911,b-.941])
    pipe(p,-.132,h-.878,h-.577,.013,iron,5);
  B(a+.704,-.218,h-.872,b-.71,-.093,h-.752,paint.yellow);
  for(const p of [a+.762,a+.922,b-1.132,b-.972])
    quad(v(p,-.222,h-.869),v(p+.073,-.222,h-.869),v(p+.154,-.222,h-.754),v(p+.081,-.222,h-.754),ink);
  // The wall beside the opening has a rates panel, not another entrance.
  const l=a-3.039,r=a-.414;
  panel(l,r,-.103,.141,2.278,cream);
  B(l+.087,-.243,.876,r-.103,-.096,2.122,paint.green);
  casing(l+.114,r-.131,-.248,.902,2.09,satin,.027);
  line('Rates',(l+r)*.5,-.257,1.886,1.198,.193,cream);
  for(const z of [1.666,1.479,1.292,1.105]){
    panel(r-.657,r-.323,-.256,z,z+.052,cream);
  }
  for(const [k,text] of ['Each half hour','Day maximum','Evening maximum','Weekend flat rate'].entries()){
    const z=1.69-.187*k;
    panel(l+.217,r-.794,-.261,z-.048,z+.076,paint.green);
    line(text,l+.91,-.267,z,1.311,.091,cream);
  }
  line('MAXIMUM CLEARANCE',x,-.227,h-.808,1.627,.079,ink,1);
  const u=a+.484;
  B(u-.172,1.123,.122,u+.19,1.644,1.234,paint.yellow);
  panel(u-.158,u+.174,1.117,.61,1.189,ink);
  panel(u-.09,u+.095,1.113,.872,1.021,lit.mint);
  B(u-.101,1.076,.735,u+.149,1.132,.821,lead);
  B(u-.196,1.069,1.191,u+.207,1.683,1.269,iron);
  for(const s of [-1,1])for(const k of [1.709,3.414,5.12])
    under(x+s*1.537-.043,x+s*1.537+.043,k,k+1.083,.152,paint.yellow);
}
function lobby(a,y,w){
  const x=a+w*.5;
  B(a+.184,y-.038,.116,a+w-.181,y+.052,2.529,paint.green);
  B(x-.562,y-.079,.159,x+.561,y+.021,2.275,satin);
  panel(x-.387,x+.387,y-.083,.917,2.033,ink);
  for(let k=0;k<6;k++)panel(x-.307,x+.336,y-.086,1.172+.126*k,1.201+.126*k,lead);
  line('STAIRS',x,y-.095,2.392,1.238,.134,cream);
  B(x+.406,y-.171,.987,x+.472,y-.064,1.382,iron);
  B(x-1.397,y-.061,1.321,x-.971,y+.028,1.978,ink);
  line('1',x-1.19,y-.077,1.661,.263,.41,lit.white);
}
export function insideParking(h){
  for(const [x,y] of columns){
    for(const t of [.273,.652])B(x-.246,y-.232,t,x+.243,y+.249,t+.124,paint.yellow);
    if(y> -748||x<48){
      B(x-.254,y-.245,1.572,x+.251,y+.263,1.964,paint.green);
      line('1',x,y-.252,1.781,.303,.24,cream);
    }
  }
  for(const [a,b,u,t] of cores){
    B(a,b,0,u,t,h+3.11,concrete);
    B(a-.101,b-.137,h+3.093,u+.085,t+.137,h+3.236,lead);
    lobby(a,b,u-a);
  }
  // Painted bays at the side walls leave a continuous centre aisle.
  for(const [x,u,sections] of [
    [36.77,41.548,[[-751.68,-740.22],[-731.706,-724.211]]],
    [81.762,86.698,[[-750.968,-736.551],[-733.119,-722.32]]],
    [31.419,36.073,[[-783.804,-755.045]]],
    [60.623,65.391,[[-774.889,-755.914]]],
  ])for(const [a,b] of sections){
    const n=Math.round((b-a)/2.609);
    for(let i=0;i<=n;i++){
      const y=a+(b-a)*i/n;
      under(x,u,y,y+.083,.151,cream);
    }
  }
  const [x,y,u,t]=ramp;
  // The vehicle ramp is physically gated at the first deck. No ground
  // collision fills the open car aisles on either side.
  for(const p of [x,u]){
    B(p-.141,y,.037,p+.144,t,.688,ash);
    B(p-.148,t-.228,.154,p+.147,t+.018,1.281,iron);
    for(const z of [.39,.661,1.114])B(p-.153,t-.237,z,p+.151,t+.023,z+.108,paint.yellow);
    for(let v=y+.178;v<t-.183;v+=2.28)pipe(p,v,.661,1.138,.029,zinc,5);
    B(p-.032,y,1.071,p+.033,t,1.13,iron);
    const side=[v(p,y,.094),v(p,t,.094),v(p,t,.143),v(p,y,h/4-.094)];
    if(p===x)side.reverse();
    quad(...side,stone);
  }
  B(x,y-.021,.064,u,y+.092,h/4-.045,ash);
  B(x,t-.106,.91,u,t+.012,1.093,cream);
  for(let p=x+.23;p<u-.27;p+=.52)B(p,t-.111,.91,p+.238,t+.016,1.092,paint.red);
  for(const y of [-722.14,-731.51,-742.461,-749.577,-764.201,-773.216,-782.443]){
    for(const x of y> -752?[45.91,60.193,68.811,76.255]:[43.629,57.717]){
      B(x-.812,y-.127,h/4-.274,x+.812,y+.09,h/4-.175,lead);
      under(x-.753,x+.752,y-.102,y+.078,h/4-.279,glow,true);
    }
  }
}
