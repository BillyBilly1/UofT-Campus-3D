// Grenville's suspended ruby glass room and roof terrace. Its roof ends
// two panes below the parapet, as seen from the south. The ground storey
// turns behind it on a pale stone plinth, set back in both directions.
import {
  M,B,v,rod,rectangle,faces,segment,quad,ash,aluminium,metal,zinc,
  charcoal,slate,emitter,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { rubyFilm } from '../../../../../engine/materials/solar-control.js';
import { curtain, closers, stone, warm, clear, silver, lightbox, limestone, counter, lacquer, ceiling } from './wch-shell.js';
import { wordmark } from './wch-letters.js';
import { fit,atriumChair } from './manufactured.js';
const wine=new M(0x9b1453,rubyFilm),fuchsia=new M(0xea1d65,rubyFilm),
  garnet=new M(0x610d38,.51),ruby=new M(0xb21151,.54),
  panel=new M(0x841741,.37948),led=new M(0xff618b,-1.79),
  hearth=new M(0xb34866,.0214),soffit=new M(0x751936,.42),
  frit=new M(0xb8c4bc,.41),shadow=new M(0x3d5051,.37939),sill=new M(0xbdafa4,.0216),
  mulch=new M(0x685038,.0217),gravel=new M(0xa1998f,.0219);
const red=rectangle(1219.927,-302.97,1232.717,-290.277);
function rubyRoom() {
  const levels=[5.412,6.412,7.493,8.567,9.61,10.645,11.714,12.792,13.861,14.978];
  faces(red,(f,i)=>{
    const w=f.width,cols=i===0||i===2?5:4;
    const side=i===1||i===2;
    // North/east returns meet the low wing at the eighth transom.
    const begin=side?7:0;
    for(let j=begin;j<9;j++) {
      const z=levels[j],h=levels[j+1];
      f.panel(0,w,z,h,.016,j===1||j===6?fuchsia:wine);
      f.ledge(0,w,z-.027,z+.024,-.143,.057,garnet);
      if(j===1||j===6) {
        f.ledge(0,w,z+.02,h-.019,-.256,-.182,ruby);
        f.panel(0,w,h-.189,h-.136,-.126,led);
      }
      if(!side&&[0,2,5,8].includes(j))f.ledge(.293,w-.279,h-.189,h-.105,-.696,-.598,led);
    }
    for(let j=0;j<=cols;j++) {
      const u=w*j/cols;
      f.ledge(u-.049,u+.051,levels[begin],14.989,-.183,.065,garnet);
      if(!side)f.ledge(u-.041,u+.041,5.443,12.851,-.915,-.797,panel);
    }
    f.ledge(-.057,w+.058,14.941,15.007,-.233,.086,metal);
  });
  // Return the side lights at both projecting corners down to the soffit.
  curtain(segment([1219.927,-290.277],[1222.72,-290.277]),0,2.793,1,levels.slice(0,8),[],wine,garnet);
  curtain(segment([1232.717,-299.949],[1232.717,-302.97]),0,3.021,1,levels.slice(0,8),[],wine,garnet);
  B(1219.91,-303.004,5.271,1232.741,-290.252,5.418,soffit);
  B(1220.041,-302.849,6.607,1232.736,-290.284,6.916,hearth);
  B(1220.018,-302.878,12.151,1232.707,-290.266,12.852,panel);
  for(let x=1220.58;x<1232.484;x+=1.608)
    B(x,-302.789,5.242,x+.037,-290.288,5.274,garnet);
  for(const y of [-302.288,-301.22,-300.152])
    B(1220.046,y,5.237,1232.649,y+.054,5.274,panel);
  // Conference room behind two glass faces. The bent crimson light rails
  // are visible at dusk, including above the planted terrace.
  B(1220.196,-290.873,5.409,1232.71,-290.28,12.618,panel);
  B(1232.016,-302.579,5.409,1232.71,-290.35,12.466,panel);
  for(const z of [7.156,11.633,12.047]) {
    B(1221.147,-301.797,z,1232.049,-301.674,z+.116,led);
    B(1221.147,-301.672,z,1221.274,-290.839,z+.116,led);
  }
  for(const x of [1221.714,1227.408,1231.404]) {
    for(const y of [-301.18,-291.279])
      B(x,y,5.391,x+.263,y+.287,12.345,hearth);
    B(x,-301.18,11.637,x+.254,-290.866,12.17,hearth);
  }
  for(const y of [-300.894,-299.612,-298.275,-296.842,-295.535,-294.193,-292.811,-291.571])
    B(1221.226,y,11.906,1232.034,y+.083,12.182,garnet);
  B(1223.377,-298.299,7.632,1229.391,-295.91,7.792,hearth);
  B(1224.437,-297.958,6.888,1228.391,-296.279,7.652,garnet);
  emitter(v(1223.732,-299.544,10.618),8.48,27,0xf92265);
  B(1220.33,-302.515,12.857,1232.369,-290.581,12.933,gravel);
  for(const [x,y,u,t] of [[1220.91,-302.222,1231.861,-301.158],[1220.762,-300.795,1221.989,-291.05],
    [1223.03,-291.925,1231.936,-290.871]]) {
    B(x,y,12.917,u,t,13.291,sill);
    B(x+.081,y+.084,13.285,u-.079,t-.082,13.304,mulch);
  }
  for(const y of [-299.503,-297.963,-296.423,-294.883,-293.343])
    B(1222.16,y,12.925,1232.365,y+.023,12.95,ash);
  B(1220.465,-293.041,12.941,1222.159,-290.554,13.477,slate);
}
function ground() {
  const south=segment([1261.08,-299.949],[1222.72,-299.949]);
  const west=segment([1222.72,-299.949],[1222.72,-281.916]);
  const lo=[1.293,1.985,2.962,3.947,4.938,5.817];
  for(const [f,n] of [[south,18],[west,9]]) {
    const w=f.width;
    stone(f,0,w,.128,1.237,sill,2.132,1.08);
    f.ledge(0,w,1.235,1.303,-.201,.072,limestone);
    curtain(f,0,w,n,lo);
    f.panel(0,w,1.318,1.974,-.256,shadow);
  }
  closers(south,8.277,2.144,1.306,4.009,.113);
  wordmark(west,"WOMEN'S",6.954,2.238,12.444,1.786,.02,frit);
  wordmark(south,'COLLEGE HOSPITAL',24.631,2.236,25.919,1.777,.021,frit);
  B(1222.669,-299.961,1.146,1261.084,-281.422,1.294,sill);
  B(1222.768,-299.887,5.363,1261.074,-281.891,5.836,ceiling);
  B(1231.371,-294.02,1.182,1261.095,-290.26,5.541,shadow);
  B(1226.894,-294.562,2.088,1233.054,-294.029,4.511,shadow);
  B(1229.621,-291.132,1.18,1232.046,-281.911,5.471,shadow);
  B(1257.484,-299.883,1.234,1261.078,-293.717,5.537,sill);
  for(const x of [1224.367,1232.893,1241.416,1249.947,1258.468]) {
    B(x,-298.167,1.23,x+.344,-297.801,5.459,limestone);
    B(x+.419,-297.291,5.264,x+3.617,-297.102,5.372,lightbox);
  }
  for(const y of [-290.298,-282.854]) {
    B(1224.376,y,1.254,1224.704,y+.347,5.411,limestone);
    B(1225.027,y-4.26,5.286,1225.302,y-.71,5.381,lightbox);
  }
  for(const x of [1226.771,1230.453,1235.693,1239.431,1243.072,1246.779]) {
    B(x-.936,-296.889,2.006,x+.936,-296.095,2.103,counter);
    for(const u of [x-.805,x+.813])
      B(u-.031,-296.803,1.289,u+.044,-296.226,2.026,metal);
  }
  B(1249.873,-296.125,1.29,1255.296,-295.427,2.314,liningStone);
  B(1249.745,-296.21,2.31,1255.39,-295.193,2.391,warm);
  B(1249.976,-294.157,2.618,1255.624,-293.827,3.518,shadow);
  emitter(v(1225.861,-295.884,4.465),8.411,28,0xffddab);
  emitter(v(1238.357,-297.219,4.674),8.674,25,0xffdcad);
  // The patient wing is two continuous rows and a thin frosted fascia.
  for(const [f,a,b,n] of [[south,0,28.363,14],[west,9.672,18.033,4]]) {
    curtain(f,a,b,n,[5.821,6.873,7.919,8.918,9.936,10.943,11.977,12.912],[0,6],clear);
    f.ledge(a,b,12.912,13.047,-.296,.082,silver);
    for(const z of [6.853,9.948]) {
      f.panel(a,b,z,z+3.017,-3.739,shadow);
      f.ledge(a,b,z-.092,z,-3.806,-.128,liningStone);
      f.ledge(a,b,z+2.977,z+3.101,-3.734,-.081,ceiling);
      for(let i=1;i<n;i+=2) {
        const u=a+(b-a)*i/n;
        f.ledge(u-.109,u+.102,z,z+3.016,-3.744,-.629,limestone);
        f.ledge(u+.136,u+1.778,z+2.682,z+2.779,-2.891,-2.615,lightbox);
        f.ledge(u+.204,u+1.492,z+.772,z+.844,-1.854,-1.176,counter);
      }
    }
  }
  B(1222.731,-290.282,12.634,1232.718,-275.727,13.013,linedRoof);
  B(1232.715,-299.887,12.634,1261.129,-275.727,13.013,linedRoof);
  block(1222.744,-299.947,1261.069,-281.907);
  block(1221.097,-281.917,1261.128,-272.46);
}
const linedRoof=new M(0xc6c4b8,.0219),liningStone=new M(0xb9ada1,.0216);
export function pavilion() {
  ground();
  rubyRoom();
}
export function pavilionSeats() {
  for(const x of [1226.771,1230.453,1235.693,1239.431,1243.072,1246.779])
    for(const y of [-297.282,-295.68])for(const i of [-1,1])
      fit(atriumChair,v(x+i*.471,y,1.291),y< -297?Math.PI:0,.724,.934,33);
  for(const y of [-298.704,-295.479])
    for(const x of [1223.903,1225.153,1226.403,1227.653,1228.903])
      fit(atriumChair,v(x,y,6.917),y< -297?Math.PI:0,.838,1.031,43);
}
