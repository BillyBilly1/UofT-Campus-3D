import {augustaRoom} from './augusta-rooms.js';
import {queenVestibule,queenEastEnd} from './queen-east-end.js';
// Survey OIDs 137098, 140256, 140340 and 140268. The second run is
// beyond the Augusta play boundary. Both use the same city-axis transform
// as the rest of the Chinatown model, including the skew of the frontage.
import { group } from '../../../engine/geometry/context.js';
import { east, north } from '../../../simulation/spadina-origin.js';
import { v, B, quad, section, panel, letters, roofPanel, iron, tin, cream, slate, zinc, glass, daylight, pole, rod } from './kit.js';
import { chamber, springDoor, paint, scupper, brass, utility } from './joinery.js';
import { light, display, soot, warm, green, clay, white, stucco, night } from './market-row-detail.js';

export function queenReturn(){
  group('皇后西街 · Queen Street West / 365 · 137098');
  const a=v(418.059-east,-1462.102-north),b=v(404.724-east,-1462.121-north);
  section(a,b,(w)=>{
    // Three white surrounds on the red and charcoal upper face.
    // The black retail fascia and internal lighting use the leasing view.
    const coal=paint(0x262729,.23), red=paint(0x925246,.0215), h=15.431;
    const d=33.248;
    roofPanel(0,w,0,d,h,slate);
    B(0,3.986,.011,w,d,h-.014,red);
    for(const s of [0,w-.133])B(s,0,.015,s+.133,4.002,h,red);
    display(.107,4.585,3.524,.213,coal,coal,3,2.841,3.767,white);
    display(6.791,w-.077,3.524,.213,coal,coal,4,2.841,3.758,white);
    chamber(4.584,6.793,.144,3.519,-.002,3.765,slate,white,white,cream);
    springDoor(4.591,6.782,.316,.155,2.797,coal,'365',true);
    panel(4.583,6.798,.292,2.777,3.553,glass);
    queenVestibule(coal);
    // The leasing photograph establishes the two unequal window bays.
    // Tenant and product are unknown. Use sample stands, not brand text.
    for(const x of [.476,2.628,7.081,10.382]){
      for(const u of [x+.077,x+1.47])pole(u,.553,3.315,3.526,.013,tin,5);
      B(x+.013,.523,3.311,x+1.53,.593,3.344,daylight);
    }
    // Eastern window: stepped plinth and narrow hanging sample cards.
    for(const [x,y,h,m] of [[.497,.572,.864,coal],[1.557,.786,1.351,clay],[2.615,1.116,1.029,coal]]){
      B(x,y,.213,x+1.044,y+.719,h,m);
      B(x-.022,y-.013,h-.057,x+1.065,y+.732,h+.014,white);
      pole(x+.468,y+.345,h+.012,h+.068,.227,brass,10);
      rod(v(x+.468,y+.345,h+.065),v(x+.468,y+.345,h+.321),.142,stucco,10,.211);
      pole(x+.468,y+.345,h+.316,h+.341,.223,slate,10);
    }
    for(const [x,z] of [[.933,1.737],[2.751,2.018],[3.894,1.326]]){
      B(x-.368,2.716,z,x+.371,2.784,z+.869,coal);
      panel(x-.325,x+.325,2.708,z+.055,z+.807,cream);
      for(const s of [-1,1])pole(x+s*.261,2.752,z+.84,3.532,.009,tin,5);
      panel(x-.273,x+.036,2.696,z+.179,z+.634,x<2?green:clay);
    }
    // West: a floating shelf supported by a pair of folding frames
    // and a separate, much taller glazed side cabinet.
    for(const x of [7.571,9.152]){
      for(const d of [.727,1.272]){
        rod(v(x-.222,d,.211),v(x+.222,d,1.049),.033,brass,5);
        rod(v(x+.217,d,.211),v(x-.219,d,1.049),.031,brass,5);
      }
      B(x-.229,.689,1.018,x+.228,1.317,1.064,brass);
    }
    B(7.106,.541,1.052,9.628,1.431,1.117,soot);
    B(7.274,.736,1.117,8.412,1.192,1.265,clay);
    for(let k=0;k<4;k++)B(7.328,.743+k*.017,1.263+k*.027,8.249,1.118,1.29+k*.027,k%2?warm:cream);
    B(8.972,.808,1.117,9.31,1.166,1.463,tin);
    for(let j=0;j<11;j++){
      const x=10.234+j*.247;
      B(x,2.437,.213,x+.111,2.543,3.171,j%3?warm:clay);
    }
    for(const x of [10.191,12.821])B(x,1.815,.21,x+.064,2.642,3.259,coal);
    for(const [j,h] of [.367,.874,1.577,2.556,3.21].entries()){
      B(10.214,1.801,h,12.851,2.517,h+.054,coal);
      B(10.261,1.918,h-.023,12.788,1.983,h,daylight);
      if(j===4)break;
      for(const [u,k] of [[[10.463,2],[11.171,1],[11.835,3]],[[10.368,1],[12.032,2]],[[11.093,4]],[[10.802,1],[11.578,1]]][j]){
        for(let i=0;i<k;i++)B(u,1.978+i*.011,h+.054+i*.089,u+.608,2.361,h+.14+i*.089,i%2?white:j%2?green:slate);
      }
    }
    panel(10.252,12.823,1.859,.419,3.196,glass);
    B(11.483,1.835,.416,11.518,1.946,3.233,brass);
    B(0,-.148,3.49,w,.062,4.436,coal);
    letters('365',5.695,-.171,3.982,1.186,.504,brass,2,.019);
    B(-.019,-.316,4.405,w+.013,1.17,4.567,tin);
    for(const [z,t] of [[4.558,8.325],[8.325,11.697],[11.697,h]]){
      const frame=z<11?iron:white;
      for(const [l,r] of [[0,4.126],[4.126,8.923],[8.923,w]]){
        light(l,r,z,t,z+.625,t-.588,z>11?red:coal,frame,'office',0,z>11?2:3,z>11?.214:.063);
        if(z>11){
          B(l+.631,-.168,t-.626,r-.631,.101,t-.406,white);
          for(const x of [l+.727,r-.837])B(x,-.143,z+.497,x+.122,.134,t-.557,white);
        }
      }
      B(.022,-.104,t-.147,w-.024,.123,t+.006,frame);
    }
    B(.323,6.544,h,6.959,15.111,h+1.615,zinc);
    B(2.323,5.211,h,4.148,6.643,h+.721,slate);
  });
  queenEastEnd();
}

// Outside the guard. Toronto Centreline 14673604 → 14020513.
// The first station matches the existing asphalt and two curb faces.
// Finish both walks at the Wales frontage. The end cuts, paving joints and
// curb profiles are inferred. These surfaces are scenery only.
function augustaPaving(){
  const station=[
    [-922.527,-111.579,5.291,5.291],
    [-920.0458,-111.312,5.293,5.291],
    [-917.586,-111.3531,5.293,5.291],
    [-916.32,-111.3742,5.293,5.291],
    [-914.982,-111.3966,5.293,5.291],
    [-883.554,-111.9215,5.293,5.291],
    [-882.0054,-111.9474,5.293,5.291],
    [-880.48,-111.9614,5.293,5.291],
    [-874.36,-112.0173,5.293,5.291],
    [-865.21,-112.1009,5.293,5.291],
    [-853.945,-112.2037,5.293,5.291],
    [-849.23,-112.2467,5.293,5.291],
    [-844.107,-112.2941,5.293,5.291],
    [-816.472,-112.1393,5.293,5.291],
    [-792.386,-112.004,5.293,5.291],
  ];
  const road=paint(0x776e63,.0213),walk=paint(0xb6aa96,.0214);
  const curb=paint(0xd0c8b6,.0214),joint=paint(0x8b8074,.0214);
  for(let k=1;k<station.length;k++){
    const [a,x,l0,r0]=station[k-1], [b,y,l1,r1]=station[k];
    const edge=(t,s)=>x+(y-x)*t+(s>0?r0+(r1-r0)*t:-l0-(l1-l0)*t);
    const at=(t,s,d,h)=>v(edge(t,s)+d*s-east,a+(b-a)*t-north,h);
    const west=(t)=>at(t,-1,0,.003), e=(t)=>at(t,1,0,.003);
    quad(west(0),e(0),e(1),west(1),road);
    for(const s of [-1,1]){
      const p=(t,d,h)=>at(t,s,d,h);
      const patch=(u,v,w,j,m)=>s>0?quad(u,v,w,j,m):quad(v,u,j,w,m);
      const step=(d,h,r,z,m)=>patch(p(0,d,h),p(0,r,z),p(1,r,z),p(1,d,h),m);
      // Lower the curb at each service lane. Clip each walk to the
      // earlier slabs at 148 and the inward chamfer at 153.
      const crossing=s>0?k<=2:k===4||k===6||k===7;
      const h=crossing?.016:.143;
      step(0,.003,0,h,curb);
      step(0,h,.144,h,curb);
      const stop=s>0?(k===1?-101.46:-101.92):(k<=3?-121.833:k<9?-122.209:-121.311);
      const outer=(t,z)=>v(stop-east,a+(b-a)*t-north,z);
      const run=crossing?.665:.144;
      if(crossing)step(.144,h,run,.143,walk);
      patch(p(0,run,.143),outer(0,.143),outer(1,.143),p(1,run,.143),walk);
      if(k===1){
        // The original two pavers stop 5 mm and 28 mm short of the road.
        const dy=v(0,s>0?-.028:-.005,0),l=p(0,.144,.143),r=outer(0,.143);
        const near=s<0?v(-271.391,l.y,l.z):r;
        patch(l.add(dy),near.add(dy),near,l,walk);
        if(s<0)patch(near.add(v(0,-.01,0)),r.add(v(0,-.01,0)),r,near,walk);
      }
      if(crossing)continue;
      const n=Math.ceil((b-a)/1.72);
      for(let i=1;i<=n;i++){
        const t=i/n,u=t-.016/(b-a);
        patch(p(u,.176,.146),p(u,3.422,.146),p(t,3.422,.146),p(t,.176,.146),joint);
      }
    }
  }
}
export function augustaReturn(exhaust,stack){
  // Opposite the striped barrier, the recessed row begins beyond the
  // chamfer and the service lane. Opening styles and depths are inferred.
  group('奥古斯塔大道北段 · 155–159 Augusta / 140256, 140340, 140268');
  augustaPaving();
  const station=(x,y)=>v(x-east,y-north);
  // The outer walk stops at x=-101.92. Continue over the actual gap
  // up to each skewed threshold. The jambs and entry floors stay in place.
  function verge(w,edge,colour) {
    B(.002,edge,.018,w-.002,.018,.147,colour);
    const n=Math.ceil(w/1.23);
    for(let i=1;i<n;i++)B(w*i/n-.006,edge+.014,.146,w*i/n+.006,-.025,.149,slate);
  }
  section(station(-101.795,-910.75),station(-101.77,-917.455),w=>{
    verge(w,-.184,stucco);
    // 140256: the warehouse apron is 3.7 m deeper at the rear.
    // The 155A Structure Entrance point lies inside the building,
    // so no extra number or door is shown at the shopfront.
    B(0,3.25,.02,w,26.371,6.181,warm);
    B(.269,26.354,.021,4.847,30.045,4.409,clay);
    B(.294,26.364,4.403,4.824,30.033,4.483,zinc);
    for(const u of [.302,4.742])B(u,26.329,4.459,u+.109,30.071,4.596,tin);
    // 2025 orthophoto: three pale square units staggered against
    // the darker membrane. Fan housings and vents are estimates.
    for(const [x,y] of [[2.69,6.148],[3.55,12.48],[3.254,17.971]]){
      B(x-.713,y-.679,6.169,x+.71,y+.693,6.354,soot);
      B(x-.61,y-.568,6.339,x+.602,y+.591,6.729,cream);
      pole(x-.107,y-.102,6.723,6.771,.363,iron,10);
      for(let j=-3;j<=3;j++)B(x-.397,y-.118+j*.091,6.766,x+.19,y-.083+j*.091,6.791,zinc);
    }
    B(5.12,7.866,6.157,6.245,8.809,6.394,tin);
    pole(5.667,8.331,6.383,6.593,.277,slate,10);
    for(const u of [.022,w-.13])B(u,3.204,6.173,u+.112,26.402,6.389,warm);
    for(const x of [0,w-.14])B(x,0,.03,x+.14,3.261,6.181,warm);
    roofPanel(0,w,0,3.289,6.181,slate);
    display(1.437,w-.042,2.781,.473,green,stucco,3,2.262,3.111,cream);
    chamber(.063,1.437,.133,2.808,0,2.927,slate,cream,stucco,cream);
    springDoor(.096,1.429,.358,.153,2.727,green,'155');
    B(.068,-.137,2.753,w-.039,.114,3.312,green);
    // 155A is a secondary address in the HCD schedule, not the store name.
    for(const [l,r] of [[0,2.366],[2.366,4.314],[4.314,w]])
      light(l,r,3.307,6.181,3.766,5.592,warm,cream,'shade',.147,1,.176);
    B(.01,-.239,5.991,w-.02,.103,6.171,soot);
    scupper(w-.133,-.124,6.247,zinc);
    utility(.371,-.091,1.471,.517);
    letters('GIA PHAT',w*.5,-.156,3.034,3.312,.268,cream);
    // Cash station closest to the door. Staggered produce bins and a
    // short return, leaving the rear wall visible between the displays.
    B(1.681,.983,.47,2.71,1.824,1.236,green);
    B(1.625,.907,1.231,2.766,1.859,1.314,cream);
    B(1.811,1.126,1.312,2.423,1.613,1.455,tin);
    B(2.066,1.341,1.432,2.186,1.552,1.688,iron);
    B(1.891,1.193,1.591,2.398,1.399,1.913,night);
    panel(1.931,2.355,1.188,1.622,1.867,slate);
    for(const [x,d,h,n,span,rows]of [[2.995,.638,.921,3,.871,3],[4.109,.929,1.109,2,.629,2],[5.112,.47,.862,4,1.026,4]]){
      B(x,d,.47,x+span,d+.341*rows,h-.018,clay);
      for(let i=0;i<rows;i++){
        const y=d+i*.341,z=h+i*.113;
        B(x-.031,y-.022,h-.039,x+span+.031,y+.324,z+.067,green);
        B(x-.018,y-.027,z+.017,x+span+.024,y+.013,z+.103,warm);
        for(let k=0;k<n;k++){
          const q=x+span*(k+.5)/n;
          if(i===2&&n!==4) {
            B(q-.11,y+.061,z+.067,q+.09,y+.232,z+.336,cream);
            panel(q-.084,q+.061,y+.056,z+.163,z+.218,green);
          }else{
            const t=z+.151+.013*((k+i)%3),m=[warm,white,green][(k+i)%3];
            rod(v(q,y+.162,z+.067),v(q,y+.162,t),.043,m,7,.092);
            rod(v(q,y+.162,t),v(q+.017,y+.147,t+.082),.091,m,7,.029);
            rod(v(q+.016,y+.149,t+.074),v(q+.059,y+.183,t+.138),.016,green,5,.005);
          }
        }
      }
    }
    B(w-.51,.493,.472,w-.184,2.965,2.322,green);
    for(const z of [1.287,1.793,2.202]) B(w-.578,.462,z,w-.191,2.271,z+.059,cream);
    for(const x of [1.714,3.764,5.937]) B(x,2.18,.474,x+.058,3.094,2.758,green);
    for(const z of [.958,1.625,2.238]){
      B(1.711,2.194,z,w-.237,3.113,z+.087,soot);
      B(1.8,2.207,z-.023,w-.579,2.254,z,daylight);
      for(let j=0;j<9;j++){
        if(j===4||j===8&&z>2)continue;
        const x=1.811+j*.469,y=j%3===0?2.279:2.435;
        if((j+Math.round(z*4))%3===1){
          for(const dx of [.081,.259]){
            const h=z+(dx<.1?.354:.296);
            pole(x+dx,y+.12,z+.087,h,.069,green,7);
            pole(x+dx,y+.12,h-.001,h+.072,.033,white,6);
          }
        }else B(x,y,z+.087,x+.306,y+.34,z+.322+(j%3)*.064,[white,green,clay][(j+Math.round(z*4))%3]);
      }
    }
  });
  section(station(-101.822,-904.845),station(-101.791,-910.525),w=>{
    verge(w,-.226,cream);
    // 140340. Keep the shop entrance at the measured west wall.
    // The court widens beyond the first 12.7 m. Two further offsets
    // step down to a low detached-looking roof at the back of the lot.
    B(0,2.884,.018,w,12.695,6.929,stucco);
    B(.004,12.688,.024,w-1.194,13.563,6.904,stucco);
    B(.343,13.548,.019,w-1.199,19.149,5.918,stucco);
    B(.874,19.129,.023,w-1.21,25.421,4.831,clay);
    B(.312,13.553,5.907,w-1.167,19.211,5.984,slate);
    B(.843,19.137,4.817,w-1.185,25.462,4.89,zinc);
    pole(3.349,21.706,4.879,5.149,.271,tin,8);
    // Light hipped section and skylight visible on the city image.
    const a=v(-.012,3.871,6.932),b=v(w+.012,3.871,6.932),
      c=v(w+.012,8.103,6.932),d=v(-.012,8.103,6.932),tip=v(2.884,8.103,7.977);
    quad(a,b,tip,tip,cream);quad(b,c,tip,tip,stucco);quad(a,tip,d,d,cream);
    quad(d,tip,c,c,stucco);
    B(.016,3.846,6.864,w-.011,3.956,6.99,tin);
    B(.976,8.983,6.912,2.365,9.876,7.07,slate);
    B(1.031,9.03,7.065,2.294,9.824,7.102,tin);
    B(0,0,.037,.143,2.896,6.929,stucco);
    B(w-.133,0,.028,w,2.89,6.929,stucco);
    roofPanel(0,w,0,2.982,6.929,slate);
    display(.013,3.974,3.102,.611,iron,clay,2,2.553,2.761,stucco);
    chamber(3.973,w,.151,3.116,0,2.263,slate,cream);
    springDoor(4.014,w-.069,.269,.143,2.679,iron,'');
    panel(3.997,w,.25,2.677,3.126,glass);
    B(0,-.087,3.102,w,.188,3.795,soot);
    // Neutral display and an interior vestibule. No tenant name inferred.
    // 157 is the recessed door to the right of the display.
    // The plinths and ceramic forms are inferred, with no tenant claim.
    B(.337,.472,.61,.968,1.081,1.298,slate);
    B(.291,.434,1.294,1.006,1.111,1.344,cream);
    // Turn a continuous hollow vessel. Adjacent closed drums used to
    // leave thirty duplicated triangle pairs at the internal joints.
    const profile=[[.117,1.344],[.158,1.413],[.202,1.48],[.204,1.606],
      [.154,1.844],[.057,1.951],[.064,2.006],[.047,2.006],
      [.041,1.948],[.134,1.838],[.147,1.798]];
    const rim=(j,[r,h])=>v(.623+r*Math.cos(j*Math.PI/8),.778+r*Math.sin(j*Math.PI/8),h);
    for(let j=0;j<16;j++){
      for(let i=1;i<profile.length;i++){
        const a=profile[i-1],b=profile[i];
        quad(rim(j,a),rim(j+1,a),rim(j+1,b),rim(j,b),i<9?cream:slate);
      }
      const end=profile.at(-1),centre=v(.623,.778,end[1]);
      quad(centre,rim(j,end),rim(j+1,end),rim(j+1,end),night);
    }
    for(const [x,y,h,m]of[[1.213,1.469,.936,green],[2.606,.384,1.146,clay]]){
      for(const u of [x,x+.822])for(const d of [y,y+.463])
        B(u-.024,d-.021,.611,u+.026,d+.022,h,iron);
      B(x-.079,y-.069,h-.021,x+.894,y+.534,h+.047,warm);
      pole(x+.24,y+.194,h+.047,h+.089,.117,m,9);
      rod(v(x+.24,y+.194,h+.089),v(x+.24,y+.194,h+.233),.117,m,10,.219);
      pole(x+.24,y+.194,h+.232,h+.247,.22,cream,10);
      pole(x+.24,y+.194,h+.246,h+.252,.203,m,10);
      for(const j of [0,1,2]){
        const q=x+.642,t=h+.047+j*.069;
        rod(v(q,y+.187,t),v(q,y+.187,t+.069),.087,j===1?m:cream,9,.137);
      }
      B(x+.45,y-.054,h+.047,x+.631,y-.031,h+.139,cream);
      B(x+.473,y-.06,h+.081,x+.58,y-.052,h+.091,iron);
    }
    for(const q of [.623,2.926]){
      pole(q,.76,2.651,3.1,.014,iron,6);
      rod(v(q,.76,2.526),v(q,.76,2.668),.145,brass,8,.052);
      pole(q,.76,2.509,2.53,.121,daylight,8);
    }
    B(.172,.363,.611,.264,2.564,2.636,warm);
    for(const z of [1.092,1.788,2.309]) B(.228,1.279,z,.589,2.494,z+.065,cream);
    B(4.009,1.999,.151,w-.065,2.263,2.702,iron);
    B(4.186,1.967,.249,w-.161,2.059,2.543,warm);
    panel(4.287,w-.272,1.959,1.033,2.395,slate);
    B(4.316,1.908,1.281,4.406,1.989,1.594,brass);
    for(const x of [4.045,w-.154])B(x,.348,.152,x+.071,2.048,.317,soot);
    B(4.341,.729,2.988,5.288,1.049,3.116,daylight);
    B(.19,2.529,.612,3.816,2.683,2.949,soot);
    for(let j=0;j<13;j++){
      const x=.281+j*.267;
      B(x,2.466,.659,x+.107,2.543,2.891,warm);
    }
    B(.398,1.067,2.717,3.514,1.223,2.761,daylight);
    light(0,w,3.79,6.929,4.459,6.223,stucco,iron,'office',0,3,.155);
    B(.171,-.317,3.657,w,.014,3.793,cream);
  });
  section(station(-101.66,-898.909),station(-101.639,-904.555),w=>{
    verge(w,-.321,stucco);
    B(0,2.707,0,w,32.526,6.27,clay);
    for(const u of [.027,w-.161])B(u,.347,6.265,u+.121,32.514,6.429,warm);
    for(const [x,y] of [[1.365,9.184],[3.915,7.709]]){
      B(x-.418,y-.724,6.243,x+.428,y+.705,6.415,tin);
      B(x-.354,y-.641,6.397,x+.336,y+.632,6.471,slate);
      B(x-.033,y-.687,6.455,x+.035,y+.691,6.51,zinc);
    }
    B(3.193,22.104,6.265,w-.221,25.604,7.094,soot);
    B(3.115,22.064,7.081,w-.145,25.717,7.15,slate);
    pole(4.29,25.314,7.126,7.359,.216,tin,8);
    for(const x of [0,w-.137])B(x,0,0,x+.137,2.78,6.27,clay);
    roofPanel(0,w,0,2.781,6.27,slate);
    chamber(.122,1.406,.143,3.217,0,2.482,slate,stucco);
    springDoor(.128,1.371,.293,.14,2.689,night,'159');
    panel(.128,1.383,.292,2.677,3.224,glass);
    display(1.402,w-.019,3.228,.336,night,clay,3,2.724,2.614,white);
    B(0,-.104,3.202,w,.038,3.673,night);
    // A light-edged board over the door and a separate table against
    // the front window. The exact bulb spacing and joinery are inferred.
    B(.134,-.197,3.244,1.392,-.092,3.624,brass);
    panel(.183,1.343,-.199,3.294,3.573,cream);
    for(const z of [3.267,3.597])for(let k=0;k<8;k++){
      const x=.162+k*.1715;
      rod(v(x,-.194,z),v(x,-.228,z),.017,daylight,6,.022);
    }
    for(const x of [2.307,4.193]){
      for(const y of [-.552,-1.129])B(x-.041,y-.043,.143,x+.043,y+.041,.948,iron);
      B(x-.051,-1.178,.857,x+.049,-.493,.951,iron);
    }
    B(2.31,-.878,.329,4.192,-.816,.412,iron);
    for(const x of [2.307,4.193])B(x-.035,-1.129,.324,x+.033,-.552,.414,iron);
    for(let i=0;i<5;i++)B(2.167,-1.22+i*.151,.949,4.319,-1.077+i*.151,1.009,warm);
    for(const x of [2.548,3.936]){
      for(const u of [x-.191,x+.191])for(const y of [-1.699,-1.368])
        B(u-.028,y-.026,.143,u+.029,y+.026,.541,iron);
      for(let i=0;i<3;i++)B(x-.263,-1.761+i*.153,.532,x+.267,-1.617+i*.153,.589,warm);
    }
    letters('HANDLEBAR',3.327,-.119,3.432,3.341,.247,white);
    B(.201,2.187,.144,1.317,2.391,2.534,night);
    B(.281,2.143,.277,1.242,2.273,2.469,green);
    panel(.372,1.172,2.13,1.403,2.284,brass);
    B(.269,.923,2.752,1.213,1.033,2.808,daylight);
    for(const x of [2.031,2.451,2.942]){
      pole(x,1.424,1.246,1.648,.046,brass);
      rod(v(x,1.424,1.599),v(x,1.232,1.599),.036,brass,8);
      pole(x,1.231,1.522,1.732,.024,iron);
    }
    B(4.039,1.272,1.252,4.939,1.582,1.278,night);
    for(const x of [4.236,4.541,4.771]){
      pole(x,1.404,1.278,1.302,.067,tin,8);
      pole(x,1.404,1.302,1.399,.017,tin,6);
      rod(v(x,1.404,1.399),v(x,1.404,1.539),.028,tin,9,.079);
    }
    B(1.834,1.186,1.251,3.174,1.623,1.273,zinc);
    for(const x of [2.031,2.451,2.942]){
      rod(v(x,1.229,1.652),v(x-.052,1.203,1.837),.029,warm,7,.055);
      for(let i=-1;i<=1;i++) B(x-.084+i*.054,1.202,1.272,x-.061+i*.054,1.401,1.28,iron);
    }
    B(5.033,.843,.336,w-.148,1.754,1.449,night);
    B(4.997,.822,1.442,w-.129,1.794,1.514,brass);
    B(1.588,1.161,.331,w-.163,1.728,1.178,warm);
    B(1.558,1.112,1.169,w-.127,1.817,1.252,soot);
    for(const x of [2.071,3.261,4.713]){
      pole(x,.721,.319,.971,.054,zinc);
      pole(x,.721,.927,1.031,.221,night,10);
      pole(x,.721,2.643,3.201,.013,brass);
      rod(v(x,.721,2.744),v(x,.721,2.479),.092,brass,9,.201);
      pole(x,.721,2.431,2.487,.158,daylight);
    }
    // Handlebar. A mirrored bottle rail, stemware hung by the foot
    // and an under-counter service area, with a continuous aisle behind.
    B(1.65,2.277,.336,w-.228,2.611,.921,night);
    B(1.599,2.241,.909,w-.195,2.612,.973,brass);
    for(const x of [1.646,3.348,w-.274])B(x,2.263,.333,x+.069,2.616,2.782,warm);
    panel(1.721,3.343,2.592,.977,2.767,slate);
    for(const u of [1.692,2.591,3.316]){
      B(u,2.572,.955,u+.024,2.613,2.776,brass);
    }
    function decanter(x,y,z,h,r,m,label){
      pole(x,y,z,z+h*.632,r,m,9);
      rod(v(x,y,z+h*.63),v(x,y,z+h*.781),r,m,9,r*.386);
      pole(x,y,z+h*.777,z+h,r*.382,m,8);
      pole(x,y,z+h-.031,z+h+.006,r*.422,brass,8);
      pole(x,y,z+.046,z+h*.514,r+.002,label,9);
    }
    for(const [k,h] of [1.141,1.694,2.298].entries()){
      B(1.685,2.246,h,3.397,2.615,h+.042,iron);
      B(1.719,2.254,h-.031,3.326,2.304,h,daylight);
      const batch=[
        [[1.834,.34,.073],[2.018,.31,.071],[2.242,.415,.059],[2.768,.312,.089],[3.069,.36,.12]],
        [[1.926,.446,.077],[2.372,.392,.089],[2.585,.344,.075],[2.781,.376,.075],[3.203,.439,.074]],
        [[1.866,.291,.089],[2.101,.324,.064],[2.886,.261,.11],[3.106,.301,.064]]][k];
      for(const [j,[x,t,r]] of batch.entries())
        decanter(x,2.367+j%2*.089,h+.041,t,r,[green,warm,night,brass][(k+j)%4],j%2?clay:cream);
    }
    B(3.389,2.158,2.377,w-.236,2.616,2.442,warm);
    for(const y of [2.269,2.491]){
      for(const x of [3.5,4.249,5.141])B(x,y-.011,2.269,x+.031,y+.011,2.389,iron);
      B(3.461,y-.025,2.247,w-.283,y+.032,2.283,brass);
      for(let i=0;i<(y<2.3?6:3);i++){
        const x=3.634+i*.232+(i>=3?.231:0);
        pole(x,y,2.213,2.249,.063,zinc,8);
        pole(x,y,2.103,2.221,.013,zinc,6);
        rod(v(x,y,2.114),v(x,y,1.952),.041,tin,9,.086);
      }
    }
    B(3.766,2.374,.972,4.912,2.582,1.713,iron);
    panel(3.811,4.859,2.368,1.031,1.647,slate);
    B(3.747,2.261,1.168,4.941,2.391,1.249,brass);
    for(const x of [4.054,4.424,4.781])pole(x,2.309,1.246,1.473,.058,tin,8);
    light(0,2.811,3.671,6.27,4.082,5.832,clay,white,'warm',0,2,.147);
    light(2.811,w,3.671,6.27,4.082,5.832,clay,white,'shade',0,2,.147);
  });
  // Outside the striped barriers. City massing and address stations
  // define both faces. The visual paving continues beyond the playable area.
  for(const [id,a,b,h,d,units] of [
    [140108,[-122.023,-914.982],[-122.167,-883.554],6.859,31.54,[
      [150,6.441,green,2],[152,12.213,cream,1],[154,16.523,iron,2],
      [156,21.924,soot,1],[158,27.103,white,3],[160,0,clay,1]]],
    [140288,[-101.69,-890.763],[-101.661,-898.659],6.069,22.332,[
      [163,4.123,iron,2],[161,0,green,1]]],
    [140138,[-101.929,-874.574],[-101.869,-890.66],6.99,31.648,[
      [169,5.198,cream,2],[167,10.373,green,1],[165,0,soot,3]]]
  ]){
    group('奥古斯塔大道邻地 · Augusta Ave / '+id);
    section(station(...a),station(...b),w=>{
      B(0,3.142,.002,w,d,h,clay);
      for(const x of [0,w-.126])B(x,0,.002,x+.126,3.148,h,clay);
      // Tar and felt rectangles and the two distinct plant clusters
      // follow the city orthophoto. Duct sizes and vent heads inferred.
      roofPanel(0,w,0,d,h+.022,slate);
      for(const x of [0,w-.127])B(x,.016,h-.089,x+.127,d,h+.224,clay);
      B(.001,d-.131,h-.095,w-.001,d,h+.181,stucco);
      const plant=id===140108?[
        [2.347,13.921,.613],[4.911,11.449,.742],[6.214,15.492,.643],[6.497,20.484,.554],
        [12.946,26.223,.441],[13.674,20.139,.531],[15.217,13.277,.652],[16.398,8.092,.662],
        [21.209,9.117,.384],[29.615,19.226,.408],[28.246,26.433,.453]
      ]:id===140138?[
        [3.821,13.419,.622],[3.564,18.284,.713],[6.117,13.414,.546],[6.069,17.993,.521],
        [11.038,13.026,.704],[11.044,18.099,.591],[13.157,13.207,.557],[13.416,18.613,.563],
        [8.382,25.195,1.01],[6.611,6.943,.981]
      ]:[[5.131,10.632,.569],[1.784,16.185,.457]];
      for(const [x,y,a] of plant)exhaust(x,y,h+.02,a);
      if(id===140108){
        for(const x of [16.712,22.004,25.16])B(x,.142,h+.014,x+.106,d-.162,h+.226,iron);
        for(const [x,y]of [[4.922,12.221],[12.079,20.411]])B(x,y,h+.043,x+.293,y+4.04,h+.411,zinc);
        stack(27.654,1.96,h+.021,.846);
      }
      if(id===140138){
        B(4.068,5.388,h+.139,4.443,22.448,h+.441,zinc);
        for(const y of [13.402,18.123])B(4.204,y,h+.113,12.766,y+.224,h+.415,tin);
        B(5.988,d-.706,h+.007,10.219,d-.384,h+.543,iron);
      }
      if(id===140288)stack(1.518,13.331,h+.021,.833);
      if(id!==140288){
        const q=id===140108?w+.018:-.018;
        section(v(q,id===140108?0:d),v(q,id===140108?d:0),length=>{
          for(const x of [3.839,11.227,23.672]){
            B(x,-.056,1.831,x+.917,.037,2.444,iron);
            for(let i=0;i<6;i++)B(x+.067,-.089,1.879+i*.082,x+.856,-.055,1.914+i*.082,zinc);
          }
          B(length-4.141,-.066,.111,length-2.472,.013,2.867,soot);
          for(const x of [length-4.002,length-3.289])B(x,-.103,.133,x+.666,-.056,2.718,slate);
          B(length-3.421,-.162,.995,length-3.349,-.087,1.441,brass);
          B(length-4.432,-.588,2.89,length-2.19,.114,3.014,iron);
          scupper(length-1.328,-.087,h+.031,zinc);
        });
      }
      if(id===140288)verge(w,-.302,cream);
      if(id===140138)verge(w,-.101,stucco);
      // HCD vol. 2, p.214. The land register groups 152/154,
      // 158/160, and 165/167/169. Headers follow those spans.
      // Individual muntins, sill heights and blind positions inferred.
      const spans=id===140108?[
        [0,6.441,3.473,green,.173],[6.441,16.523,3.312,iron,.309],
        [16.523,21.924,3.587,soot,.134],[21.924,w,3.436,clay,.221]]:
        id===140288?[[0,4.123,3.239,iron,.135],[4.123,w,3.476,green,.259]]:
        [[0,w,3.394,soot,.161]];
      for(const [a,b,top,m,d]of spans){
        B(a,-d,2.861,b,.151,top,m);
        B(a,-d-.083,top-.042,b,.136,top+.035,m===iron?zinc:cream);
        if(d>.223)for(const x of [a+.167,b-.167]){
          B(x-.03,-d-.029,2.85,x+.03,.058,2.906,m);
          rod(v(x,-.041,2.619),v(x,-d,2.881),.021,iron,6);
          B(x-.034,-.067,2.564,x+.034,.028,2.688,iron);
        }
      }
      let l=0;
      for(const [no,end,m,k] of units){
        const r=end||w, left=[150,154,160,163,167].includes(no);
        const u=left?l+1.352:l+.084,t=left?r-.084:r-1.359;
        const x=left?l+.098:r-1.356;
        const [,,top,,d]=spans.find(([a,b])=>x>=a&&x<b);
        const [panes,bar,lo,hi,gap,fit]={
          150:[3,2.438,.451,.549,.132,'office'],
          152:[2,2.238,.559,.701,.103,'warm'],
          154:[1,2.238,.559,.701,.138,'shade'],
          156:[3,2.569,.513,.617,.216,'shade'],
          158:[2,2.406,.473,.591,.181,'office'],
          160:[2,2.406,.473,.591,.148,'shade'],
          161:[1,2.527,.617,.482,.118,'office'],
          163:[2,2.119,.687,.654,.163,'shade'],
          165:[2,2.377,.486,.597,.147,'shade'],
          167:[2,2.377,.486,.597,.128,'office'],
          169:[3,2.377,.486,.597,.153,'warm']
        }[no];
        display(u,t,2.869,.423,m,clay,panes,bar,2.879,stucco);
        chamber(x,x+1.261,.141,2.874,0,2.94,slate,green);
        springDoor(x+.015,x+1.251,.242,.148,2.871,m,'');
        letters(String(no),x+.615,-d-.015,3.047,.548,.189,cream);
        augustaRoom(no,u+.118,t-.118,x);
        for(let j=0;j<k;j++){
          const a=l+(r-l)*j/k,b=l+(r-l)*(j+1)/k;
          light(a,b,top+.004,h,top+lo,h-hi,clay,m,fit,0,k===1?3:k===2?2:1,gap);
          if(fit==='warm'||fit==='office'){
            const q=(a+b)/2;
            for(const x of [q-.124,q+.124])for(const y of [.679,.898])
              B(x-.017,y-.018,top+lo,x+.017,y+.018,top+lo+(fit==='warm'?.29:.023),iron);
          }
        }
        l=r;
      }
      B(0,-.142,h-.213,w,.189,h+.023,iron);
    });
  }
}
