// 491–493 Dundas W. The eastern return ends on the west line of the lane.
// City 141332/334/337 and the 2023 height break behind the north parapet.
// The duct layout, stock and the unphotographed door hardware are conjectural.
import { block } from '../../../engine/geometry/context.js';
import { M, v, B, rod, pole, section, letters, roundel, iron, zinc, tin, cream,daylight } from '../spadina-south/kit.js';
import { brick, concrete } from '../buildings/china-blocks.js';

const red=brick(0x793e33), dark=brick(0x5d3b31), coping=concrete(0x988c7c);
export function herbRear(){
  B(28,-31.91,0,44.655,-23.87,11.39,red);
  B(28,-23.87,3.894,44.655,-20.975,11.39,red);
  for(const x of [28,44.517]){
    B(x,-23.87,0,x+.138,-19.319,3.739,dark);
    B(x,-20.975,4.855,x+.138,-16.615,8.735,red);
    B(x,-20.975,3.874,x+.138,-15.65,4.855,iron);
  }
  B(44.516,-19.319,0,44.655,-16.214,3.739,dark);
  B(28,-23.87,3.741,44.655,-19.294,3.883,iron);
  B(28.06,-31.826,11.387,44.604,-21.032,11.424,new M(0x514e49,.28));
  for(const x of [28,44.494])B(x,-31.91,11.389,x+.161,-20.975,11.52,coping);
  for(const y of [-31.91,-21.143])B(28.15,y,11.399,44.5,y+.168,11.505,coping);
  B(34.91,-26.93,11.411,38.18,-24.68,11.64,iron);
  B(35.007,-26.844,11.632,38.095,-24.76,12.219,zinc);
  B(34.963,-26.892,12.217,38.139,-24.71,12.273,tin);
  for(let z=11.696;z<12.194;z+=.061) B(38.09,-26.698,z,38.118,-25.512,z+.035,iron);
  for(const y of [-29.87,-21.736]){
    pole(44.72,y,.36,11.367,.059,zinc);
    for(const z of [.666,3.52,6.677,10.92])B(44.645,y-.087,z,44.794,y+.087,z+.049,iron);
    rod(v(44.72,y,.38),v(44.864,y,.277),.059,zinc);
    rod(v(44.72,y,11.351),v(44.64,y,11.443),.064,zinc);
  }
  B(44.653,-27.733,1.136,44.855,-27.179,1.923,zinc);
  for(const y of [-27.56,-27.37])pole(44.756,y,1.92,4.745,.021,tin);
  rod(v(44.727,-31.91,4.731),v(44.727,-21.021,4.731),.036,iron);
}
export function herbStair(){
  const ink=new M(0x232225,.387), paint=new M(0xe7ecdb,.17);
  for(const x of [41.323,42.377,43.433])B(x,-19.328,1.712,x+.056,-19.254,3.754,ink);
  for(const x of [42.288,42.524]){
    pole(x,-19.179,2.542,3.027,.017,tin);
    for(const z of [2.545,3.023])rod(v(x,-19.288,z),v(x,-19.179,z),.017,tin);
  }
  B(41.38,-19.301,1.71,43.428,-19.228,1.917,ink);
  B(41.38,-19.308,3.481,43.428,-19.222,3.736,ink);
  section(v(43.428,-19.222),v(41.38,-19.222),w=>letters('491',w/2,-.016,3.604,.361,.144,cream,1,.015));
  notices();
  for(const x of [40.315,44.475]){
    for(const s of [-1,1]){
      const u=x+s*.038;
      section(v(u,-17.115-1.375*s),v(u,-17.115+1.375*s),w=>{
        for(const [row,z,h] of [['華南藥材行',1.574,.222],['SOUTH CHINA HERBS',1.327,.099]]){
          for(const [i,c] of [...row].entries()){
            let dx=(i+.5-row.length/2)*2.408/row.length;
            if(c!==' ')letters(c,w/2+dx,-.012,z-s*dx*1.525/w,2.192/row.length,h,paint);
          }
        }
      });
    }
  }
}

function notices(){
  const mustard=new M(0xecad48,.23),wine=new M(0x9a2425,.193),news=new M(0xf6dbb8,.236);
  // #164 146–147 s. The two warm coloured notices sit behind glass
  // on the right of the doors. The copy cannot be read in full.
  for(const [i,x] of [[0,44.183],[1,43.723]]){
    B(x-.213,-19.516,2.327,x+.213,-19.494,3.16,i?wine:mustard);
    B(x-.209,-19.478,2.942,x+.21,-19.496,3.133,wine);
    for(const t of [-.132,0,.132]){
      B(x+t-.049,-19.474,2.996,x+t+.049,-19.467,3.087,i?mustard:news);
    }
    B(x-.211,-19.482,2.331,x+.21,-19.492,2.415,wine);
  }
  B(40.462,-19.312,2.274,40.931,-19.273,3.044,wine);
  for(let i=0;i<5;i++)B(40.523,-19.279,2.423+.107*i,40.838-(i%2)*.073,-19.262,2.452+.107*i,news);
  // Side light strips run down the rake of the two metal casings.
  for(const x of [40.315,44.475])for(const z of [.402,.983]){
    rod(v(x,-15.738,z),v(x,-18.49,z+1.525),.032,iron);
    rod(v(x+.033,-15.738,z),v(x+.033,-18.49,z+1.525),.009,daylight);
    rod(v(x-.033,-15.738,z),v(x-.033,-18.49,z+1.525),.009,daylight);
  }
}
export function herbBicycle(){
  // Post-and-ring with a parked, unoccupied bicycle. This is a static
  // street fixture and has no rider, dynamic physics or moving parts.
  const p=(x,z,d=0)=>v(39.635+x,-14.523+d,z+.145);
  const charcoal=new M(0x242429,.232),teal=new M(0x587675,.418);
  pole(39.635,-14.37,.137,1.027,.043,tin,16);
  pole(39.635,-14.37,.137,.209,.106,zinc);
  function hoop(x,z,y,r,g,m,n){
    for(let i=0;i<n;i++){
      const a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n;
      rod(p(x+r*Math.cos(a),z+r*Math.sin(a),y),p(x+r*Math.cos(b),z+r*Math.sin(b),y),g,m,7);
    }
  }
  hoop(0,.523,.153,.24,.032,tin,20);
  for(const x of [-.528,.538]){
    hoop(x,.347,0,.324,.024,charcoal,30);
    hoop(x,.347,0,.301,.011,tin,28);
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      rod(p(x,.347,.014),p(x+.301*Math.cos(a),.347+.301*Math.sin(a)),.003,zinc,4);
    }
    rod(p(x,.347,-.054),p(x,.347,.054),.023,tin);
  }
  for(const [a,b] of [[[-.528,.347],[-.131,.775]],[[-.131,.775],[.323,.787]],[[.323,.787],[-.046,.333]],
                    [[-.046,.333],[-.528,.347]],[[-.046,.333],[-.158,.884]],[[.538,.347],[.284,.925]]])
    rod(p(...a),p(...b),.022,teal);
  hoop(-.046,.333,.042,.085,.016,tin,12);
  rod(p(-.134,.898),p(-.239,.893),.043,charcoal);
  rod(p(.284,.925),p(.376,1.014),.016,iron);
  rod(p(.376,1.014,-.269),p(.376,1.014,.269),.019,tin);
  for(const d of [-.214,.214])rod(p(.376,1.014,d-.071),p(.376,1.014,d+.071),.026,charcoal);
  block(38.786,-14.625,40.451,-14.314);
  block(39.916,-14.778,40.061,-14.262);
}
