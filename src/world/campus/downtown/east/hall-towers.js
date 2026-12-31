// Revell & Parkin. The outer service wall, inward glazing and end returns
// have different curves. Keep the southwest indentation on the higher arm.
// Stations refer to the ordered municipal rings in plans-2025.js.
import { footprints } from './plans-2025.js';
import {
  M, group, v, rod, bay,
  TAU, near, ccw, between, stations, slab, strip, aluminium, steel, concrete, led, nickel,
  porcelain, soffit, gasket, bitumen, vision, warm, pole, tube, Dice,
} from './construction.js';

const ribs = [0xcec6b5,0xd1cebf,0xded8ca,0xe6dfcd,0xcbc9bd,0xe1dcce].map(c=>new M(c,0.0212));
const marble = new M(0xdcd8cc,0.0212), slot = new M(0x807d75,0.0214),
  trim = new M(0xbfbab1,0.0214), glass = new M(0x7b98b2,-7),
  floor = new M(0x695e50,0.22), whiteWall = new M(0xa7a399,0.0219),
  core = new M(0x4f5458,0.0214), dark = new M(0x292f31,0.34),
  vents = new M(0x393b3e,0.37), foil = new M(0xb5b1a3,0.41),
  blueSteel = new M(0x353d44,0.38), plant = new M(0x666763,0.34),
  green = new M(0x617672,0.41);
const start = 8.24;
const west = {
  oid:142184, name:'West', height:79.4, floors:20, rows:19, grille:7, bays:36,
  ribs:82, blind:[2,3],
  outside:p=>[...p.slice(74),...p.slice(0,27)].reverse(),
  north:p=>p.slice(26,39).reverse(), south:p=>p.slice(64,75).reverse(),
  face:p=>p.slice(38,65).reverse(), antenna:[1222.4,-1222.8],
};
const east = {
  oid:142185, name:'East', height:99.5, floors:27, rows:25, grille:9, bays:46,
  ribs:105, blind:[4,1],
  outside:p=>p.slice(0,42).reverse(),
  north:p=>[...p.slice(85),p[0]].reverse(), south:p=>p.slice(41,54).reverse(),
  face:p=>p.slice(53,86).reverse(), antenna:[1268.5,-1193.5],
};

// Architectural precast, thin vertical returns and recessed Botticino
// strips. The darker horizontal ties run around both solid ends.
function ashlar(a,b,top,joints,random,corner=false) {
  const {n,front,jamb,bed}=bay(a,b);
  const g=Math.min(n*.12,0.069);
  const h=top-.68;
  const shades=[start,...joints,h];
  for(let j=0;j<shades.length-1;j++){
    const low=shades[j], high=shades[j+1], m=random.pick(ribs);
    if(j) {
      front(0,n,0,low,low+.53,trim);
      bed(0,n,-.047,.018,low,marble);
    }
    const begin=low+(j?.53:0);
    for(let z=begin;z<high-.001;z+=12.82) {
      const u=Math.min(high,z+12.82), t=Math.max(z+.03,u-.013);
      front(0,n,.026,z,u,slot);
      front(g,n-g,-.048,z,t,m);
      jamb(g,-.048,.027,z,t,ribs[2]); jamb(n-g,.027,-.048,z,t,ribs[0]);
      const k=Math.min(.035,n*.11);
      if(!corner){
        for(const x of [g+.058,n-g-.058]){
          front(x-k,x+k,-.078,z,t,marble);
          jamb(x-k,-.047,-.078,z,t,trim); jamb(x+k,-.078,-.047,z,t,porcelain);
        }
        front(n*.48,n*.52,-.052,z,t,ribs[5]);
        if (z<10) {
          for (let r=0;r<13;r++) {
            const x=random.sample(g+.02,n-g-.02), dz=random.sample(z,t-.12);
            front(x-.012,x+.012,-.056,dz,Math.min(dz+random.sample(.03,.19),t),random.pick(ribs));
          }
        }
      }
      bed(g,n-g,-.048,.027,t,m);
      if (z===begin) bed(g,n-g,.027,-.048,z,trim);
    }
  }
}

function fins(conf) {
  const p=footprints[conf.oid], outer=stations(conf.outside(p),conf.ribs), random=new Dice(conf.oid);
  const joints=conf===east?[36.28,66.37]:[31.06,54.79];
  for(let i=0;i<outer.length-1;i++)ashlar(outer[i],outer[i+1],conf.height,joints,random);
  for(const side of [conf.south(p),conf.north(p)]){
    for(let i=0;i<side.length-1;i++){
      const a=side[i], b=side[i+1], {n,front,bed,box}=bay(a,b);
      // Each tower has a recessed glazed stair slit between the projecting
      // wall and the interior mullion plane. It continues above office level.
      const slit=conf===west ? a===p[37]||a===p[65] : a===p[52]||a===p[86];
      if(slit){
        const count=(conf.rows)*2, pitch=(conf.height-start-.68)/count;
        for(let j=0;j<count;j++){
          const z=start+j*pitch;
          front(0,n,.47,z,z+pitch,blueSteel);
          front(0,n,.11,z+.073,z+pitch,glass);
          box(0,-.067,z,n,.21,z+.073,aluminium);
          if(j%2===1) bed(.08,n-.07,.11,.47,z+.27,soffit);
        }
        for(let z=start;z<conf.height-.69;z+=16)for(const x of [0,n])
          box(x-.083,-.107,z,x+.083,.51,Math.min(z+16,conf.height-.68),marble);
      } else{
        const cnt=Math.max(1,Math.round(n/.87));
        for(let k=0;k<cnt;k++)ashlar(between(a,b,k/cnt),between(a,b,(k+1)/cnt),conf.height,joints,random,n<.68);
      }
    }
  }
}

function office(conf){
  const p=footprints[conf.oid], line=stations(conf.face(p),conf.bays),
    rng=new Dice(conf.oid*283), count=conf.rows;
  const bottom=9.37, pitch=(conf.height-.69-bottom)/count;
  // Inward stainless-steel curtain walls. Floors and shafts lie behind
  // the transparent pane. The central and upper mechanical zones have
  // distinct ventilation assemblies; no lit desks behind the plenum.
  for (let i=0; i<conf.bays; i++) {
    const {n,front,bed,jamb,box}=bay(line[i],line[i+1]);
    const end=i<conf.blind[0] || i>=conf.bays-conf.blind[1];
    front(0,n,.27,start,bottom,core);
    bed(0,n,2.69,-.21,bottom,soffit);
    for(let j=0; j<count; j++){
      const z=bottom+j*pitch, t=z+pitch;
      if (end) {
        front(0,n,.01,z,t,concrete);
        front(.015,n-.015,-.042,z+.012,t-.012,trim);
        continue;
      }
      const weave=j===conf.grille||j===conf.grille+1||j>=count-2,
        mid=j===conf.grille+1||j===count-1;
      const shoe=mid?.038:.74;
      front(0,n,-.078,z,z+shoe,mid?nickel:marble);
      bed(0,n,-.089,.25,z+shoe,aluminium); bed(0,n,.29,-.078,z,soffit);
      front(0,n,.146,z+shoe,t,weave?vents:vision);
      if(weave) {
        if(j!==count-1){
          const slats=Math.ceil((t-z-shoe)/.153);
          for(let k=0;k<slats;k++){
            const y=z+shoe+k*(t-z-shoe)/slats;
            front(0,n,.076,y,y+.083,plant);
            bed(0,n,.076,.14,y+.083,nickel);
          }
        }else {
          front(0,n,.018,z+shoe,t,glass);
          for (let h=z+.41;h<t;h+=.54) front(0,n,.108,h,h+.042,plant);
        }
      }else{
        const color=rng.sample()<.43 ? whiteWall : core;
        front(-.115,n+.115,4.82,z,t,color);
        bed(-.087,n+.087,-.026,4.86,z+.29,floor);
        bed(-.087,n+.087,4.86,-.027,t-.13,soffit);
        if (i%3===0 || i===conf.blind[0]) jamb(.034,.3,4.85,z,t,whiteWall);
        if (i===conf.bays-conf.blind[1]-1) jamb(n-.022,4.85,.3,z,t,whiteWall);
        if(i%4===0)box(.127,4.27,z+.29,.59,4.82,t-.13,trim);
        if (rng.sample()<.37) bed(.15,n-.15,2.94,2.65,t-.14,rng.sample()>.4?warm:led);
        if (rng.sample()<.61) {
          const edge=t-rng.pick([.21,.33,.59,1.04,1.38,1.8]);
          front(.05,n-.05,.48,edge,t-.08,rng.pick([whiteWall,slot,ribs[0],core]));
          front(.048,n-.048,.452,edge-.03,edge+.022,nickel);
        }
        if(i%4===1) {
          bed(.074,n,1,1.75,z+1.01,foil);
          front(.074,n,1,z+.447,z+1.01,core);
          front(.37,n-.19,1.48,z+1.14,z+1.62,dark);
          front(n*.5-.05,n*.5+.05,1.49,z+1.01,z+1.18,steel);
        }
      }
      box(-.034,-.098,z,.034,.27,t,aluminium);
      front(.036,.058,.081,z+shoe,t,gasket);
      front(n-.049,n-.019,.081,z+shoe,t,gasket);
    }
  }
}

function roof(conf) {
  const h=conf.height, p=ccw(footprints[conf.oid]);
  slab(p,h-.696,h-.36,bitumen,trim,soffit);
  strip(p,.18,-.23,h-.57,h,marble,marble,trim,true);
  strip(p,.17,-.215,h,h+.034,aluminium,nickel,null,true);
  const inside=stations(conf.face(footprints[conf.oid]),conf.bays);
  const low=conf===west?4:5, end=conf.bays-(conf===west?4:3);
  const outer=stations(conf.outside(footprints[conf.oid]),conf.bays);
  // Roof plant screened by broad radial louvres. Two long galleries rise
  // slightly above the surrounding penthouse and follow its changing chord.
  for(let i=low; i<end; i++){
    const a=inside[i], b=inside[i+1], {n,p,front,box,bed}=bay(a,b);
    const centre=conf===west?i>15&&i<23:i>15&&i<27;
    const w=centre?3.11:6.72;
    box(-.055,1.18,h-.36,n+.077,w,h-.11,dark);
    for(let k=0;k<3;k++) {
      const x=(k+.5)*n/3;
      bed(x-.2,x+.2,1.26,w-.08,h-.098,blueSteel);
    }
    for(let k=0;k<5;k++) {
      const y=1.18+k*(w-1.18)/4;
      box(-.036,y-.039,h-.12,n+.04,y+.039,h+.026,aluminium);
    }
    if(i%2===0)box(-.04,1.19,h-.09,.04,w,h+.039,aluminium);
    if(centre){
      box(.32,5.64,h-.36,n-.33,6.74,h+.29,nickel);
      box(.29,5.58,h+.286,n-.3,6.79,h+.345,aluminium);
      for(let j=0;j<4;j++)front(.38,n-.39,5.61,h-.19+j*.103,h-.13+j*.103,dark);
      const c=p(n*.5,6.22,h+.351);
      pole(c.x,c.y,h+.351,h+.46,.27,vents,12);
      for(let j=0;j<3;j++){
        const a=TAU*j/3;
        tube(c.add(v(0,0,.124)),c.add(v(.26*Math.cos(a),.26*Math.sin(a),.124)),.022,nickel,5);
      }
    }
    if(i%4===1) {
      const u=outer[conf.bays-i];
      const q=between(a,u,.83);
      pole(...q,h-.36,h+.06,.135,steel,10);
      pole(...q,h+.05,h+.1,.23,aluminium,10);
    }
  }
  for(let i of [1,conf.bays-2]){
    const {n,box,front}=bay(inside[i],inside[i+1]);
    box(.01,3.43,h-.37,n,5.16,h+.08,steel);
    box(.001,3.4,h+.08,n+.025,5.19,h+.16,foil);
    front(.09,n-.08,3.399,h-.3,h+.044,green);
  }
  const [x,y]=conf.antenna, top=h+(conf===east?10.72:3.36);
  pole(x,y,h-.33,h+.36,.24,steel);
  rod(v(x,y,h+.36),v(x,y,top),.073,nickel,9,.026);
  for(let i=0;i<3;i++) {
    const a=TAU*i/3;
    tube(v(x,y,h+2.76),v(x+Math.cos(a)*1.4,y+Math.sin(a)*1.4,h-.29),.015,steel,5);
  }
}
function tower(conf) {
  group('Toronto City Hall • '+conf.name+' Tower / Botticino service wall · '+conf.oid);
  fins(conf);
  group('Toronto City Hall • '+conf.name+' Tower / office glazing and air intakes');
  office(conf);
  group('Toronto City Hall • '+conf.name+' Tower / penthouse and radial screens');
  roof(conf);
}
export function hallTowers(){
  tower(west);
  tower(east);
}
