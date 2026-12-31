// Empty seating, like the rest of the player-only plaza. Each seat has
// a surveyed centre and an orientation independent of the view camera.
import { B, M, v, span, tube, rod, pole, aluminium, steel, teak, elm, concrete, sand, nickel, bronze } from './construction.js';
const seatWood=[teak,new M(0x895d45,.0218),new M(0x986e4f,.0218),new M(0xb4845f,.0218)];
export function civicSeat(x,y,z,a,w=2.41,back=true,arms=false,planter=false){
  span([x,y],[x+Math.cos(a),y+Math.sin(a)],()=>{
    const l=-w*.5,r=-l,frame=planter?bronze:steel;
    for(const s of [l+.27,r-.27]){
      if(planter){
        B(s-.092,-.251,z,s+.092,.319,z+.4,concrete);
        B(s-.13,-.298,z+.346,s+.13,.34,z+.399,sand);
      }else{
        B(s-.115,-.293,z,s+.116,.268,z+.041,nickel);
        B(s-.047,-.22,z+.04,s+.047,.23,z+.343,frame);
        B(s-.072,-.29,z+.34,s+.072,.29,z+.402,frame);
      }
      if(back) {
        tube(v(s,.218,z+.359),v(s,.341,z+.863),.036,frame,6);
        tube(v(s,.215,z+.36),v(s,.321,z+.478),.024,aluminium,6);
      }
      if(arms) {
        tube(v(s,-.211,z+.42),v(s,-.221,z+.65),.028,nickel,6);
        tube(v(s,-.221,z+.65),v(s,.259,z+.66),.03,nickel,6);
        tube(v(s,.259,z+.66),v(s,.21,z+.42),.028,nickel,6);
      }
    }
    B(l+.17,-.119,z+.28,r-.17,-.072,z+.387,frame);
    B(l+.17,.106,z+.28,r-.17,.151,z+.387,frame);
    for (let i=0;i<6;i++) {
      const y=-.292+i*.098;
      B(l,y,z+.399,r,y+.088,z+.463,seatWood[(i+1)%4]);
    }
    if(back)for(let i=0;i<3;i++) {
      const y=.188+i*.025,h=.528+i*.112;
      B(l,y,z+h,r,y+.062,z+h+.102,seatWood[i]);
    }
    if(planter) for(const u of [l-.473,r+.473]) {
      B(u-.47,-.31,z,u+.47,.42,z+.433,concrete);
      B(u-.455,-.293,z+.433,u+.455,.405,z+.478,sand);
      B(u-.314,-.168,z+.48,u+.314,.238,z+.489,bronze);
    }
  });
}
export function civicBin(x,y,z){
  pole(x,y,z,z+.087,.274,steel,12);
  pole(x,y,z+.08,z+.89,.322,bronze,16);
  pole(x,y,z+.886,z+.95,.343,nickel,16);
  pole(x,y,z+.95,z+.956,.252,steel,16);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    const u=x+.317*Math.cos(a),t=y+.317*Math.sin(a);
    tube(v(u,t,z+.177),v(u,t,z+.838),.015,aluminium,5);
  }
}
