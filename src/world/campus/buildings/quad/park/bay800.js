// 800 Bay / 57 Grenville. Bay is the long east side, College cuts the
// otherwise square plan at the south end. The projecting glazed portal and
// the joint between the two shopfronts line up with the recessed office bay.
// See the 5th and 8th floor plans in Adgar's leasing brochure, pp. 3 and 6.
import {
  B, M, group, v, quad, rod, faces, plate, shift, reveal, door, emitter, ring, Z,
  letters, ash, metal, aluminium, bronze, lamp, charcoal,
} from '../../park-east/common.js';

const base = [
  [1287.81,-325.53], [1324.58,-325.04], [1322.46,-387.11],
  [1288.56,-383.54], [1288.48,-366.15], [1289.01,-366.04],
  [1288.76,-347.13], [1288,-347.25],
];
const penthouse = [
  [1299.65,-330.04], [1319.75,-329.86], [1318.19,-382.04],
  [1293.29,-379.58], [1293.16,-365.47], [1292.86,-347.02],
  [1292.63,-336.99], [1299.77,-336.91],
];
const limestone = new M(0xc0b19a, .0216),
      joint = new M(0x998c7c, .0216),
      granite = new M(0x625850,.0216),
      polished = new M(0x312f2e,.41),
      smoke = new M(0x74909a,-7),
      window = new M(0xb4d2d6,-6),
      soffit = new M(0xc1bcb0,.0214),
      lightbox = new M(0xfff5d9,-1.35),
      paleType = new M(0xf2ede3,.23),
      orange = new M(0xe78b22,.32),
      oxblood = new M(0xa53522,.38),
      steel = new M(0x37383a,.46),
      silver = new M(0xceccc1,.36),
      black = new M(0x232327,.36),
      roofing = new M(0x74716d,.0214);
const retailTop = 6.35, officePitch = 3.62, deck = 28.07;

// Light limestone skin has flush raked joints on the spandrels. Only the
// two recessed fields over College and the lobby have a raised surround.
function stone(f,a,b,z,t) {
  if (b-a < .01 || t-z < .01) return;
  f.panel(a,b,z,t,0,limestone);
  const n = Math.max(1,Math.round((b-a)/1.65));
  for (let i=1;i<n;i++) {
    const x=a+(b-a)*i/n;
    f.panel(x-.008,x+.008,z,t,.007,joint);
  }
  const rows = Math.max(1,Math.round((t-z)/.75));
  for (let i=1;i<rows;i++) {
    const h=z+(t-z)*i/rows;
    f.panel(a,b,h-.009,h+.009,.008,joint);
  }
}

function ribbon(f,a,b,z,t,count,lit) {
  reveal(f,a,b,z,t,{
    frame:black, glass:smoke, plane:-.215, depth:2.3,
    divisions:count, blind:false, sill:false, tint:lit?0x70685e:0x485057,
  });
  f.ledge(a,b,z-.025,z+.045,-.25,.018,polished);
  f.ledge(a,b,t-.08,t,-.31,-.12,steel);
  const span=(b-a)/count;
  for(let j=0;j<=count;j++) {
    const x=a+span*j;
    f.ledge(x-.026,x+.026,z+.036,t-.04,-.25,-.122,steel);
    if(j>0 && j<count && j%4===0) {
      f.ledge(x-.195,x+.195,z,t,-2.5,-.62,soffit);
    }
  }
  for(let j=1;j<count;j+=3) {
    const x=a+span*j;
    f.ledge(x-.57,x+.57,t-.14,t-.11,-1.98,-1.37,lit?lightbox:soffit);
    if (lit) f.panel(x-.55,x+.55,t-.14,t-.11,-1.355,lamp);
    f.ledge(x-.87,x+.87,z+.07,z+.16,-2.41,-1.68,bronze);
    f.panel(x-.35,x+.35,z+.18,z+.62,-1.96,charcoal);
  }
}
function offices(f,a,b,count,first,trim,lit) {
  for(let i=first;i<6;i++) {
    const z=retailTop+i*officePitch, top=z+officePitch;
    stone(f,a,b,z,z+.34);
    ribbon(f,a,b,z+.34,z+2.5,count,lit.includes(i));
    stone(f,a,b,z+2.5,top);
  }
  if (trim) {
    const z=retailTop+first*officePitch+.26;
    for(const x of [a-.06,b+.06]) f.ledge(x-.06,x+.06,z,27.12,-.015,.097,limestone);
    f.ledge(a-.15,b+.15,27.08,27.22,-.035,.15,limestone);
    f.ledge(a-.09,b+.09,z-.034,z+.05,-.04,.117,joint);
  }
}
function copings(f,z) {
  f.ledge(-.028,f.width+.028,z-.04,z+.34,-.38,.018,limestone);
  f.ledge(-.08,f.width+.08,z+.34,z+.47,-.42,.128,metal);
}
function pier(f,a,b) {
  f.panel(a,b,-.12,retailTop,0,granite);
  f.ledge(a,b,.05,.39,-.05,.054,polished);
  f.ledge(a,b,5.16,retailTop,-.02,.051,polished);
  for(let z=.9;z<5.16;z+=.61) f.panel(a,b,z,z+.015,.009,polished);
  for(let x=a+1.1;x<b-.08;x+=1.1) f.panel(x,x+.014,.39,5.16,.009,polished);
}
// A single uninterrupted glazing plane at each shop. Slender black profiles
// and the transom carry the applied band. Fixtures sit back in the tenancy.
function storeGlass(f,a,b,n,entry,transom,colour) {
  const pitch=(b-a)/n;
  const panes=(l,r,z,h,count)=>{
    reveal(f,l,r,z,h,{
      glass:window, frame:black, divisions:count, depth:3.72,
      plane:-.21, blind:false, sill:false, tint:colour,
    });
    for(let i=0;i<=count;i++) {
      const x=l+(r-l)*i/count;
      f.ledge(x-.043,x+.043,z,h,-.26,-.064,black);
      if(i>0 && i<count && i%4===0)
        f.ledge(x-.31,x+.31,z,h,-1.47,-.76,soffit);
    }
  };
  const lengths=entry?[[a,entry-1.19],[entry+1.19,b]]:[[a,b]];
  for(const [l,r] of lengths) {
    f.panel(l,r,-.15,.36,0,polished);
    f.ledge(l,r,.306,.414,-.26,.035,black);
    panes(l,r,.36,5.14,Math.max(1,Math.round((r-l)/pitch)));
  }
  if(entry) panes(entry-1.19,entry+1.19,transom,5.14,2);
  f.ledge(a,b,transom-.061,transom+.061,-.26,-.07,black);
  for(let i=1;i<n;i+=2) {
    const x=a+pitch*i;
    f.ledge(x-.61,x+.61,4.93,4.99,-2.2,-1.45,lightbox);
  }
  if (entry) {
    const u=shift(f,-.38);
    door(f,entry,.16,transom,1.19,black);
    u.ledge(entry-1.33,entry+1.33,transom,transom+.18,-2.8,.25,polished);
    for (const x of [entry-1.29,entry+1.29])
      u.ledge(x-.075,x+.075,.19,transom,-2.84,.27,steel);
  }
}
// Two curved strips at different offsets make the orange interlocking mark.
function alternaMark(f,x,z,size,d) {
  for(const side of [-1,1]) {
    const p=(i,r)=> {
      const t=(-.75+i*1.53/23)*Math.PI;
      return f.at(x+side*(.295+r*Math.cos(t))*size,
        z+side*r*Math.sin(t)*size,d+side*.011);
    };
    for(let i=0;i<23;i++) quad(p(i,.32),p(i+1,.32),p(i+1,.45),p(i,.45),orange);
    quad(p(0,.32),p(0,.45),f.at(x-side*.27*size,z+side*.016*size,d+side*.011),
      f.at(x-side*.18*size,z+side*.108*size,d+side*.011),orange);
  }
}
function bank(f,a,b,cornerRight) {
  const w=b-a, x=cornerRight?a+2:b-2, end=cornerRight?b-2:a+2;
  pier(f,a,Math.min(x,end)); pier(f,Math.max(x,end),b);
  const entry=cornerRight?a+10.6:b-5.92;
  storeGlass(f,a+2,b-2,cornerRight?19:14,entry,2.68,0xae8751);
  f.ledge(a-.22,b+.22,5.09,6.36,-.25,.248,silver);
  f.ledge(a-.22,b+.22,5.045,5.09,-.27,.264,aluminium);
  for(let t=a+2;t<b;t+=2) f.panel(t-.01,t+.01,5.12,6.325,.255,aluminium);
  const sign=cornerRight?a+w*.65:a+w*.68;
  letters(f,'ALTERNA SAVINGS',sign,5.43,7.75,.49,.291,steel);
  alternaMark(f,sign+4.84,5.71,.98,.339);
  f.ledge(a+2,b-2,2.73,3.26,-.22,-.026,orange);
  const post=cornerRight?a+1:b-1;
  f.ledge(post-1.068,post+1.068,2.42,3.62,-.026,.121,silver);
  f.panel(post-1.03,post+1.03,2.49,3.55,.132,lightbox);
  letters(f,'ALTERNA SAVINGS',post,2.83,1.84,.165,.158,steel);
  alternaMark(f,post,3.26,.49,.176);
  letters(f,'ALTERNA.CA',post,2.612,1.112,.124,.158,oxblood);
  letters(f,'ALTERNA.CA',entry,2.888,1.64,.166,-.008,paleType);
  if (cornerRight) {
    // South glazing in clip 165, 920–934 s. Keep the west end of the
    // banking hall open to view through the glass behind the vinyl letters.
    letters(f,'ALTERNA',a+12.874,1.778,2.036,.376,-.062,lightbox);
    letters(f,'WEALTH',a+12.874,1.281,1.986,.383,-.062,orange);
    letters(f,'ESTATE',a+24.641,1.731,1.458,.221,-.059,lightbox);
    letters(f,'PLANNING',a+24.641,1.385,1.78,.218,-.059,lightbox);
    f.ledge(a+2.12,a+2.89,.449,1.424,-.223,-.054,aluminium);
    f.ledge(a+2.229,a+2.785,.816,1.127,-.063,-.035,steel);
    f.panel(a+2.274,a+2.728,.897,.942,-.027,black);
  } else {
    const u=b-2.556;
    f.ledge(u-.48,u+.48,.365,2.753,-.246,-.013,oxblood);
    ring(f.at(u,1.934,.012),f.u,Z,.434,.032,lightbox,16);
    letters(f,'ATM',u,1.81,.691,.252,.051,paleType);
    letters(f,'800',entry,2.384,.435,.208,-.087,lightbox);
  }
  // Cash machines plus counter, under the fascia and behind the outer panes.
  const cx=cornerRight?b-7:a+6.2;
  f.ledge(cx-3,cx+3,.39,1.16,-3.68,-2.17,soffit);
  f.ledge(cx-3.06,cx+3.06,1.16,1.26,-3.7,-2.08,granite);
  for(const c of [cx-1.51,cx+.14,cx+1.79]) {
    f.ledge(c-.56,c+.56,.38,2.31,-3.85,-2.76,orange);
    f.ledge(c-.33,c+.33,1.35,1.8,-2.8,-2.69,black);
    f.panel(c-.26,c+.26,1.396,1.74,-2.68,window);
    f.ledge(c-.4,c+.4,1.13,1.24,-2.75,-2.39,aluminium);
  }
  for(const c of [a+3.21,b-3.12]) {
    f.ledge(c-.65,c+.65,.41,2.51,-1.83,-1.59,steel);
    f.panel(c-.6,c+.6,.6,2.43,-1.578,new M(0xaf822b,-1.15));
    alternaMark(f,c,1.8,.6,-1.54);
  }
}
function vestibule(f) {
  const x=31.08, l=28.07, r=34.09;
  pier(f,25.54,l); pier(f,r,36.62);
  for (const s of [-1,1]) {
    const c=x+s*4.22;
    f.ledge(c-.575,c+.575,2.58,3.12,.018,.131,black);
    letters(f,'800',c,2.688,.98,.32,.162,silver);
  }
  for(const [a,b] of [[l,x-1.35],[x+1.35,r]]) {
    f.ledge(a,b,-.12,.23,-.61,.026,polished);
    reveal(f,a,b,.23,3.62,{glass:window,frame:black,depth:3.65,plane:-.6,blind:false,transom:.71});
  }
  const gates=shift(f,-.36);
  door(gates,x,.16,3.62,1.35,black);
  f.ledge(x-1.35,x+1.35,.049,.185,-.89,.214,granite);
  f.ledge(l,r,3.62,3.89,-.63,.06,steel);
  reveal(f,l,r,3.89,8.87,{glass:smoke,frame:black,depth:3.9,plane:-.19,divisions:4,blind:false});
  f.ledge(l,r,8.87,9.71,-.26,.085,black);
  for(let i=0;i<6;i++) f.ledge(l+.11,r-.11,8.93+.121*i,8.985+.121*i,.08,.151,steel);
  stone(f,25.54,l,retailTop,9.97);
  stone(f,r,36.62,retailTop,9.97);
  stone(f,l,r,9.71,9.97);
  // High sloping tinted-glass weather hood above a separate soffit.
  const L=l+.11,R=r-.11, glass=new M(0x547e84,-6);
  const p=(u,t)=>f.at(u,8.44-4.57*t,.062+2.52*t);
  for(let i=0;i<4;i++) {
    const a=L+(R-L)*i/4,b=L+(R-L)*(i+1)/4;
    quad(p(a,0),p(b,0),p(b,1),p(a,1),glass);

  }
  for(let i=0;i<=4;i++) {
    const a=L+(R-L)*i/4;
    rod(p(a,0),p(a,1),i===0||i===4?.117:.065,black,6);
    rod(p(a,1),f.at(a,3.76,-.06),.074,black,5);
  }
  for(const t of [0,.49,1]) rod(p(L,t),p(R,t),t===1?.12:.047,black,6);
  for(const s of [-1,1]) {
    const c=x+s*1.43;
    f.ledge(c-.58,c+.58,3.69,3.77,.19,1.61,steel);
    f.ledge(c-.42,c+.42,3.65,3.69,.32,1.49,lightbox);
  }
}
function tosto(f) {
  const a=9.42,b=25.54;
  storeGlass(f,a,b,10,15.24,2.81,0x5f3426);
  f.ledge(a,b,5.14,retailTop,-.24,.036,granite);
  f.ledge(a+.51,b-.51,4.58,6.41,-.086,.38,oxblood);
  f.ledge(a+.51,b-.51,4.54,4.63,-.11,.404,polished);
  letters(f,'TOSTO',17.42,5.02,4.28,.87,.43,lightbox);
  const oak=new M(0xb37e4d,.0218), red=new M(0xb8432a,.0218);
  // Front counter and menu panels against the diagonally boarded wall.
  // The first and last panel of the counter are visible through the
  // outer lights, not by positioning props on top of the glazing.
  f.ledge(9.56,13.89,.385,4.38,-3.876,-3.571,oak);
  for(let i=-7;i<=8;i++) {
    const x=9.58+i*.507,lo=Math.max(9.58,x),hi=Math.min(13.854,x+3.877);
    if(hi-lo<.06) continue;
    quad(f.at(hi,.416+hi-x,-3.552),f.at(lo,.416+lo-x,-3.552),
      f.at(lo,.451+lo-x,-3.552),f.at(hi,.451+hi-x,-3.552),granite);
  }
  f.ledge(11.71,13.62,1.41,3.77,-3.559,-3.376,black);
  for(const [x,label] of [[12.18,'PIZZA'],[13.13,'PASTA']]) {
    letters(f,label,x,3.46,.736,.121,-3.361,lightbox);
    for(let k=0;k<11;k++) {
      const z=3.31-k*.149;
      f.panel(x-.389,x-.241,z,z+.023,-3.35,soffit);
      f.panel(x-.158,x+.362,z,z+.018,-3.35,soffit);
    }
  }
  f.ledge(9.86,13.186,.362,1.28,-2.97,-1.844,oxblood);
  for(let x=9.938;x<13.16;x+=.213) f.ledge(x,x+.101,.377,1.294,-1.86,-1.797,red);
  f.ledge(9.77,13.27,1.281,1.37,-3.084,-1.701,black);
  f.ledge(10.1,10.683,1.37,1.82,-2.311,-2.21,steel);
  f.panel(10.132,10.653,1.405,1.788,-2.192,window);
  for (const x of [10.6,12.69,17.23,19.33,21.43,23.53]) {
    if(x>16) {
      f.ledge(x-.56,x+.56,1.09,1.167,-2.44,-1.17,oak);
      f.ledge(x-.08,x+.08,.37,1.09,-1.82,-1.66,metal);
      for(const s of [-1,1]) {
        const c=x+s*.747;
        f.ledge(c-.171,c+.171,.401,.842,-2.154,-1.776,steel);
        f.ledge(c-.247,c+.247,.818,.898,-2.211,-1.684,red);
        f.ledge(c+s*.238-.039,c+s*.238+.038,.836,1.526,-2.197,-1.682,oak);
      }
    }
    rod(f.at(x,4.99,-1.72),f.at(x,3.14,-1.72),.02,metal,5);
    rod(f.at(x,3.14,-1.72),f.at(x,2.89,-1.72),.11,oxblood,10,.25);
    rod(f.at(x,2.89,-1.72),f.at(x,2.87,-1.72),.17,lamp,10);
  }
  // Steel grid partition in front of the red upholstered rear banquette.
  f.ledge(16.64,25.28,.64,1.72,-3.662,-3.428,oxblood);
  f.ledge(16.64,25.28,.42,.852,-3.52,-2.929,red);
  for(let j=0;j<8;j++) f.ledge(19.79,24.7,1.702+j*.117,1.719+j*.117,-3.421,-3.37,steel);
  for(let x=19.79;x<24.75;x+=.181) f.ledge(x,x+.021,1.697,2.546,-3.421,-3.362,steel);
  for(const x of [11.65,20.49]) emitter(f.at(x,2.83,-1.49),4.5,56,0xffd497,2);
  for (const [l,r] of [[a+.06,14.03],[16.45,b-.09]]) f.ledge(l,r,1.01,1.18,-.13,.11,black);
  for(let i=0;i<=9;i++) {
    const x=a+.11+(b-a-.23)*i/9;
    if(Math.abs(x-15.24)<1.45) continue;
    f.ledge(x-.039,x+.039,.14,1.05,.055,.126,metal);
  }
}
function ins(f,a,b,entry) {
  storeGlass(f,a,b,Math.round((b-a)/1.33),entry,2.77,0x9a8560);
  f.panel(a,b,5.14,retailTop,0,polished);
  f.ledge(a,b,4.33,5.22,-.15,.078,black);
  f.ledge(a,b,4.26,4.33,-.16,.12,oxblood);
  letters(f,'INS MARKET',(a+b)*.5,4.54,Math.min(4.61,b-a-.6),.46,.107,lightbox);
  for(const h of [.46,.86,1.26,1.66]) {
    f.ledge(a+.15,b-.14,h,h+.073,-3.85,-2.99,steel);
    for(let x=a+.34;x<b-.4;x+=.67)
      f.ledge(x,x+.47,h+.079,h+.354,-3.76,-3.21,silver);
  }
}
function grenville(f) {
  pier(f,0,2.02);
  storeGlass(f,2.02,7.63,4,4.68,2.8,0x605b4d);
  f.ledge(2.02,7.63,5.14,retailTop,-.07,.018,granite);
  pier(f,7.63,8.37);
  storeGlass(f,8.37,15.42,5,10.02,2.8,0x937861);
  f.ledge(8.37,15.42,5.14,retailTop,-.15,.07,polished);
  f.ledge(8.37,15.42,3.05,4.04,-.16,.168,silver);
  letters(f,'HAIR N MIRROR',11.9,3.33,5.63,.414,.21,steel);
  letters(f,'57',10.02,2.67,.39,.206,-.03,silver);
  for(const x of [12.63,14.18]) {
    f.ledge(x-.58,x+.58,.85,2.44,-3.85,-3.61,polished);
    f.panel(x-.48,x+.48,.93,2.31,-3.59,window);
    f.ledge(x-.4,x+.4,.47,.98,-2.98,-2.24,black);
    f.ledge(x-.45,x+.45,.74,1.46,-2.46,-2.16,granite);
  }
  pier(f,15.42,16.15);
  storeGlass(f,16.15,26.6,7,20.26,2.81,0x645b4f);
  f.ledge(16.15,26.6,5.14,retailTop,-.05,.05,granite);
  pier(f,26.6,27.21);
  ins(f,27.21,f.width-1.74,30.72);
  pier(f,f.width-1.74,f.width);
}
function loading(f,bay) {
  const w=f.width;
  if(bay===3) {
    pier(f,0,3.4);
    storeGlass(f,3.4,w-2.2,8,7.15,2.71,0x796d56);
    f.ledge(3.4,w-2.2,5.14,retailTop,-.09,.04,granite);
    pier(f,w-2.2,w);
    return;
  }
  pier(f,0,2.18);
  const width=bay===5?4.47:6.18;
  const x=bay===5?7.68:9.46;
  const a=x-width/2,b=x+width/2;
  pier(f,2.18,a);
  pier(f,b,w-4.51);
  pier(f,w-2.43,w);
  door(f,w-3.47,.16,3.12,1.04,steel);
  f.ledge(w-4.51,w-2.43,3.12,retailTop,-.1,.022,granite);
  f.ledge(w-4.78,w-2.17,3.23,3.42,-.083,1.24,steel);
  f.ledge(w-3.97,w-2.97,3.19,3.23,.35,.66,lightbox);
  f.ledge(a,b,4.03,retailTop,-.8,0,granite);
  f.panel(a,b,.11,4.03,-.69,steel);
  f.ledge(a,b,.048,.19,-.94,.05,granite);
  for(const c of [a,b]) f.ledge(c-.086,c+.086,.14,4.03,-.78,.07,metal);
  for(let i=1;i<17;i++) {
    const z=.18+i*.22;
    f.ledge(a+.09,b-.09,z,z+.038,-.69,-.61,aluminium);
  }
  for(let j=0;j<4;j++) {
    const l=a+.21+j*(width-.42)/4;
    f.panel(l,l+(width-.42)/4-.06,1.22,1.77,-.59,black);
    f.panel(l+.04,l+(width-.42)/4-.1,1.26,1.73,-.579,window);
  }
  for (const c of [a-.31,b+.31]) {
    const q=f.at(c,0,.49);
    rod(q.add(v(0,0,.14)),q.add(v(0,0,1.13)),.085,orange,9);
    rod(q.add(v(0,0,.89)),q.add(v(0,0,.99)),.092,black,9);
  }
}
function building() {
  faces(base,(f,i)=>{
    const w=f.width;
    if (w<1) {
      stone(f,0,w,-.13,deck);
    } else if(i===1) {
      const bands=[[2.11,25.54,15,0,false,[1,3,5]],[28.07,34.09,4,1,true,[1,2]],[36.62,w-2.12,15,0,false,[0,2,3,5]]];
      let x=0;
      for(const [l,r,n,j,c,lit] of bands) {
        stone(f,x,l,retailTop+(x===25.54||x===34.09?officePitch:0),deck);
        offices(f,l,r,n,j,c,lit);
        x=r;
      }
      stone(f,x,w,retailTop,deck);
      pier(f,0,1.74); ins(f,1.74,8.54,4.6); pier(f,8.54,9.42);
      tosto(f);
      vestibule(f);
      bank(f,36.62,w,false);
    } else {
      const starts=[1.94,0,2.14,1.97,0,1.74,0,1.87];
      const l=starts[i],r=w-l;
      stone(f,0,l,retailTop,deck);
      offices(f,l,r,Math.round((r-l)/1.55),0,i===2,
        i===0?[1,4]:i===2?[0,1,3,5]:i===5?[4]:[0,3]);
      stone(f,r,w,retailTop,deck);
      if(i===0) grenville(f);
      else if(i===2) bank(f,0,w,true);
      else loading(f,i);
    }
    copings(f,deck);
  });
  plate(base,deck,roofing);
}

function fan(x,y,z,r) {
  rod(v(x,y,z),v(x,y,z+.19),r,aluminium,16);
  rod(v(x,y,z+.19),v(x,y,z+.21),r*.91,black,16);
  for (let i=0;i<6;i++) {
    const at=(radius,angle)=>v(x+r*radius*Math.cos(angle),y+r*radius*Math.sin(angle),z+.24);
    const t=i*Math.PI/3;
    quad(at(.15,t),at(.86,t+.05),at(.83,t+.52),at(.15,t+.32),ash);
  }
  rod(v(x,y,z+.21),v(x,y,z+.27),r*.19,silver,9);
}
function roof() {
  // The setback eighth storey surrounds the stair, elevator machine room
  // and lower plant shelf. Its north-west notch exposes the first roof.
  faces(penthouse,(f,i)=>{
    const w=f.width;
    const z=deck,h=31.04,n=Math.max(1,Math.round(w/1.52));
    f.ledge(0,w,z,z+.38,-.12,.028,black);
    ribbon(f,0,w,z+.38,h-.48,n,i===0||i===2);
    f.ledge(0,w,h-.48,h,-.13,.026,metal);
    f.ledge(-.035,w+.035,h,h+.094,-.23,.093,aluminium);
  });
  plate(penthouse,31.04,soffit);
  // Membrane seams and perimeter flashing follow the skewed penthouse.
  // Stop each field at the service platforms instead of laying over them.
  const tape=new M(0xa19d94,.0214);
  for(let i=0;i<26;i++) {
    const y=-331.14-i*1.91;
    const a=y>-337?1299.83:1293.32,b=1319.71+.03*(y+329.86)-.23;
    const split=y<-340.49&&y>-368.02;
    if(split) {
      B(a,y,31.039,1299.49,y+.051,31.051,tape);
      B(1315.29,y,31.039,b,y+.051,31.051,tape);
    } else B(a,y,31.039,b,y+.051,31.051,tape);
  }
  faces(penthouse,f=>f.ledge(.05,f.width-.05,31.039,31.086,-.51,-.235,tape));
  for(const x of [1300.68,1311.92,1316.72]) {
    B(x,-376.954,31.041,x+.419,-376.536,31.107,aluminium);
    B(x+.057,-376.899,31.106,x+.362,-376.59,31.124,steel);
  }
  for(const y of [-339.54,-345.11,-364.28]) {
    B(1294.15,y,31.04,1294.932,y+.648,31.312,metal);
    B(1294.066,y-.066,31.31,1294.994,y+.711,31.43,ash);
  }
  const mech=[[1299.54,-359.25],[1303.24,-359.25],[1303.08,-350.23],
    [1305.49,-350.3],[1305.39,-346.42],[1312.8,-346.36],[1313.25,-367.72],[1299.55,-367.93]];
  faces(mech,(f,i)=>{
    const w=f.width;
    f.panel(0,w,31.03,34.76,0,metal);
    f.ledge(-.01,w+.01,34.67,34.82,-.12,.134,aluminium);
    if(w<4.1) return;
    if(i===5||i===6||i===4) {
      f.ledge(.46,w-.46,31.68,34.26,-.01,.055,black);
      for(let k=0;k<12;k++) {
        const z=31.78+k*.204;
        f.ledge(.45,w-.45,z,z+.092,.05,.186,steel);
      }
      for(let x=.56;x<w-.48;x+=1.51) f.ledge(x-.037,x+.037,31.64,34.29,.04,.203,aluminium);
    }
  });
  plate(mech,34.76,roofing);
  for(let y=-367.08;y<-346.9;y+=1.321) {
    const x=y< -359.31?1299.73:y< -350.51?1303.39:1305.71;
    B(x,y,34.759,1312.68,y+.043,34.774,new M(0x66635e,.0214));
  }
  B(1297.81,-358.86,31.045,1299.15,-350.97,32.481,aluminium);
  B(1297.71,-358.97,32.48,1299.23,-350.89,32.564,silver);
  for (const y of [-358.61,-355.66,-352.8]) B(1298.92,y,31.663,1300.31,y+.425,32.041,steel);
  B(1299.55,-359.25,31.04,1303.16,-346.5,32.32,steel);
  B(1303.12,-350.32,31.04,1305.45,-346.49,32.32,steel);
  B(1304.96,-346.38,31.04,1310.1,-340.61,32.31,metal);
  fan(1307.94,-343.01,32.31,1.79);
  for(const x of [1300.49,1302.04])
    for(const y of [-348.06,-350.03]) fan(x,y,32.32,.65);
  for (const y of [-353.21,-356.29]) {
    B(1299.92,y-.95,32.29,1303.05,y+.95,33.01,new M(0x597d78,.32));
    for(let j=0;j<5;j++) B(1300.08,y-.77+j*.374,33,1302.97,y-.71+j*.374,33.08,metal);
  }
  for(const y of [-350.11,-353.09,-355.46,-357.83,-360.2,-362.57,-364.94,-367.31]) {
    B(1313.56,y-.78,31.04,1314.94,y+.79,31.69,aluminium);
    fan(1314.25,y,31.69,.54);
  }
  for(const y of [-360,-362.12]) {
    rod(v(1305.59,y,34.75),v(1305.59,y,35.81),.43,aluminium,12);
    rod(v(1305.59,y,35.81),v(1305.59,y,35.93),.56,silver,12);
  }
  B(1289.63,-338.89,deck,1293.2,-335.24,29.82,steel);
  B(1289.46,-339.02,29.82,1293.31,-335.09,29.94,aluminium);
}
export function bay800() {
  group('800 Bay Street / Alterna Savings, glazed Bay lobby, Tosto and 57 Grenville');
  building();
  roof();
}
