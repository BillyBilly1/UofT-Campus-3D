// Photographed September 2026 update. The seven bays between Mowat
// and Hearst have three sliding doors under independent black hoods.
import { macdonaldFlight as p, landing } from '../../../../../simulation/campus/civic-stairs.js';
import { M, v, Z, Front, rod, emitter, letters, aluminium, metal, light, ash, shadow } from '../../park-east/common.js';

const top = landing(p);
const t = v(p.dy,-p.dx,0);
export const lobbyFace = new Front(v(p.x,p.y,0),v(p.x,p.y,0).add(t.scale(9.1)));
const f = lobbyFace, pitch = 2.586, half = 3.5*pitch;
const mullion = new M(0x332f2c,.48), spandrel = new M(0x1c1b1c,.41), glass = new M(0xb1c4bd,-6),
  warm = new M(0xded3bc,.0214), cool = new M(0x939896,.0216), drape = new M(0x887f70,.0218),
  glow = new M(0xffecc1,1.48), etch = new M(0xc1cfca,.38), satin = new M(0xadafa9,.54),
  concrete = new M(0xbab19f,.0214), roof = new M(0x8b8477,.0219), blue = new M(0x205a94,.24),
  black = new M(0x1a1919,.23), brass = new M(0xbd9762,.46), matte = new M(0x4b4743,.29);

function opening(u,d,inner) {
  const z = top, head = top+2.177;
  for(const s of [-1,1]){
    const x = u+s*.519;
    const l=x-.517,r=x+.517;
    f.panel(l,r,z+.016,head,d-.061,glass);
    for (const k of [l+.037,r-.037]) f.ledge(k-.036,k+.036,z+.012,head,d-.126,d+.009,satin);
    for(const [b,h] of [[z+.011,.137],[head-.118,.117]])f.ledge(l,r,b,b+h,d-.141,d+.015,satin);
    for(const b of [z+.859,z+1.378])f.panel(l+.039,r-.042,b,b+.098,d-.052,etch);
    if(!inner){
      const x=u+s*.883;
      f.ledge(x-.036,x+.033,z+.591,z+.772,d-.065,d-.021,metal);
      f.ledge(x-.014,x+.014,z+.721,z+.738,d-.022,d-.009,blue);
    }
  }
  if(inner)return;
  for(const x of [u-1.115,u+1.115]) f.ledge(x-.074,x+.076,z,head+.641,d-.146,d+.103,satin);
  f.ledge(u-1.19,u+1.193,head,head+.583,d-.132,d+.097,satin);
  f.ledge(u-.417,u+.411,head+.066,head+.149,d+.091,d+.134,black);
  for(const x of [u-.961,u+.968]) {
    f.ledge(x-.069,x+.071,head+.407,head+.589,d+.071,d+.177,mullion);
    f.ledge(x-.042,x+.04,head+.379,head+.481,d+.118,d+.212,aluminium);
  }
  f.ledge(u-1.21,u+1.21,head+.527,head+.597,d-.066,d+.478,satin);
  f.ledge(u-1.211,u+1.21,head+.505,head+.531,d+.318,d+.398,glow);
  f.ledge(u-1.191,u+1.197,head+.597,head+1.594,d-.051,d+.254,spandrel);
  f.ledge(u-1.216,u+1.222,head+1.592,head+1.723,d-.084,d+.277,aluminium);
  for(let j=0;j<10;j++){
    const a=u-1.081+j*.235;
    f.ledge(a,a+.016,head+.616,head+1.631,d+.248,d+.269,black);
  }
  if(!u){
    letters(f,'900',u,head+.918,.702,.299,d+.296,light);
    f.ledge(u-.694,u-.476,z+1.484,z+1.702,d-.065,d-.023,blue);
    const x=u-.57;
    for(let i=0;i<10;i++){
      const at=a=>f.at(x+.046*Math.cos(a),z+1.561+.046*Math.sin(a),d-.015);
      rod(at(i*.62),at((i+1)*.62),.006,light,4);
    }
    f.ledge(x-.024,x-.007,z+1.568,z+1.647,d-.022,d-.01,light);
    f.ledge(x-.055,x+.018,z+1.581,z+1.596,d-.02,d-.011,light);
  }
}

function lobbyInterior(){
  f.ledge(-11.83,11.91,.131,top,-20.449,-.004,cool);
  f.ledge(-11.782,11.863,8.093,8.633,-20.932,-.015,warm);
  f.ledge(-10.91,10.884,top,8.149,-19.913,-19.783,shadow);
  for(const s of [-1,1]){
    const u=s*10.677;
    f.ledge(u-.115,u+.117,top,8.103,-20.109,.073,concrete);
    for(const d of [-3.62,-9.458,-15.312]){
      const x=s*7.734;
      f.ledge(x-.467,x+.472,top,8.099,d-.469,d+.46,cool);
      f.ledge(x-.467,x+.472,top,top+.169,d-.5,d+.495,matte);
    }
    // Overhead baffles continue part way over the inner vestibule.
    for(let i=0;i<48;i++){
      const d=-17.739+i*.277;
      f.ledge(s*4.87-4.852,s*4.87+4.852,7.928,8.103,d,d+.091,drape);
    }
  }
  for(const u of [-2*pitch,0,2*pitch]){
    opening(u,-3.227,true);
    f.ledge(u-1.63,u+1.629,top+.002,top+.02,-4.77,-.338,matte);
    for(const d of [-2.102,-5.561,-8.595,-11.65,-14.74]){
      f.ledge(u-.617,u+.615,7.869,7.983,d-.086,d+.09,mullion);
      f.ledge(u-.593,u+.591,7.851,7.884,d-.053,d+.057,glow);
    }
    f.ledge(u-1.623,u+1.646,top,top+4.317,-19.81,-19.613,satin);
    for(const q of [-.568,.568]) f.ledge(u+q-.551,u+q+.551,top,top+3.372,-19.718,-19.543,matte);
  }
  f.ledge(-8.943,8.941,top+2.18,top+2.397,-3.311,-3.128,mullion);
  for(let i=-3;i<=3;i+=2)f.panel(i*pitch-1.544,i*pitch+1.545,top,top+2.217,-3.22,glass);
  for(let i=-7;i<=7;i++){
    const x=i*pitch*.5;
    if(Math.abs(i)%2)f.ledge(x-.035,x+.035,top,top+2.35,-3.268,-3.162,mullion);
  }
  f.ledge(-3.613,3.623,top,top+1.063,-11.429,-10.551,drape);
  f.ledge(-3.689,3.692,top+1.033,top+1.134,-11.475,-10.498,cool);
  for(const u of [-2.721,0,2.716]){
    f.ledge(u-.082,u+.087,top+1.113,top+1.354,-11.111,-10.968,metal);
    f.ledge(u-.371,u+.373,top+1.255,top+1.672,-11.082,-10.923,black);
    f.panel(u-.183,u+.189,top+1.433,top+1.48,-10.919,metal);
  }
  emitter(f.at(0,5.471,-5.783),8.171,61,0xffe3bb);
  emitter(f.at(0,4.754,-14.147),7.619,46,0xffeacd);
}
export function lobby900(){
  lobbyInterior();
  for(let i=-3;i<=3;i++){
    const x=i*pitch, l=x-pitch*.5, r=x+pitch*.5, up=top+3.889;
    if(i%2){
      f.panel(l,r,top,up,-.096,glass);
      for(const h of [top+.113,top+2.636,up-.044])f.ledge(l,r,h,h+.042,-.169,-.055,satin);
    }else opening(x,-.029,false);
    f.panel(l,r,up,7.844,-.1,glass);
    for(const h of [up,7.754])f.ledge(l,r,h,h+.06,-.168,-.016,satin);
    for(const t of [-.726,.726]){
      const a=x+t;
      f.ledge(a-.022,a+.022,i%2?top:up,7.814,-.143,-.054,satin);
    }
    f.ledge(l,l+.228,top,8.483,-.204,.108,spandrel);
    f.ledge(l+.024,l+.054,top,8.489,.09,.124,mullion);
    f.ledge(l+.202,l+.224,top,8.486,.089,.116,black);
  }
  f.ledge(half-.08,half+.135,top,8.483,-.222,.13,spandrel);
  for(const s of [-1,1]){
    const a=s*10.352;
    f.ledge(a-1.304,a+1.307,top,8.471,-.226,.023,mullion);
    for(const j of [-.98,-.375,.375,.976])f.ledge(a+j-.016,a+j+.022,top,8.489,-.008,.05,black);
    for(const j of [-2.043,-1.36]) {
      const b=a+s*j;
      f.ledge(b-.042,b+.04,top+.839,top+1.248,-.118,.133,metal);
    }
  }
  f.ledge(-11.8,11.761,7.805,8.592,-.211,.142,spandrel);
  f.ledge(-11.8,11.762,8.58,8.641,-.267,.238,satin);
  f.ledge(-11.8,11.761,8.635,8.756,-.238,.213,metal);
  f.ledge(-11.8,11.761,8.75,8.966,-.229,.236,aluminium);
  f.ledge(-11.8,11.761,8.957,9.004,-.263,.263,satin);
  f.ledge(-11.723,11.799,8.632,8.736,-20.599,-.167,roof);
  for(let i=-9;i<=9;i++){
    const x=i*1.185;
    f.ledge(x-.019,x+.019,8.734,8.77,-20.18,-.215,shadow);
  }
  for(const s of [-1,1]){
    const x=11.61*s;
    f.ledge(x-.143,x+.149,8.578,8.889,-20.573,-.156,cool);
    f.ledge(x-.148,x+.159,8.889,8.981,-20.621,-.133,satin);
  }
}
