// College of Physicians and Surgeons of Ontario, 80 College (1983).
// The stepped, three-storey drum is cut into the diagonal between two
// differently oriented wings. Neither wing continues behind its glazing.
import {
  B, M, group, v, rod, quad, tri, plate, segment, faces, shift, letters, reveal, door,
  ash, metal, bronze, aluminium, charcoal, lamp, brass, Z, ring,
} from '../../park-east/common.js';

const ochre = new M(0xb56b4e,.0215), shade = new M(0x894f3b,.0215),
      ashlar = new M(0xd1c5af,.0216), mortar = new M(0xb29681,.0216),
      frame = new M(0xc9bca1,.436), anodized = new M(0x887964,.45),
      pale = new M(0xe9e4d7,.0216), grey = new M(0x66686a,.0214),
      glass = new M(0x92aeb8,-6), tall = new M(0x839faa,-7),
      roof = new M(0x87847b,.0214), lintel = new M(0x574c41,.32);
const wall=[
  [1216.16,-360.24],[1267.05,-360],[1266.93,-381.52],[1261.69,-381.64],
  [1259.1,-384.42],[1227.83,-384.37],[1225.58,-381.96],[1225.5,-377.37],
  [1225.93,-377.31],[1220.75,-371.77],[1220.79,-372.73],[1216.22,-372.74],
];

// Surface of the circular entrance. Distances are measured on the chord.
// The apertures, recessed glass and stone edging use the same radius.
function drum(f) {
  const half=f.width/2,r=5.44,h=11.46;
  // Recessed hall, stair landing and second-storey gallery. Cap each
  // fanlight at the ceiling to prevent a low view leaking through the roof.
  f.panel(.037,f.width-.037,.16,h,-2.839,lintel);
  for(const z of [.181,3.891,7.72,11.42]) {
    f.ledge(.201,f.width-.201,z-.11,z,-2.871,-.33,anodized);
    if(z>1) for(const x of [1.71,half,f.width-1.71])
      f.ledge(x-.296,x+.296,z-.183,z-.108,-2.01,-1.523,lamp);
  }
  for(const x of [1.18,f.width-1.18]) f.ledge(x-.167,x+.167,.178,h,-2.64,-1.563,ochre);
  const d=x=>Math.sqrt(r*r-x*x)-Math.sqrt(r*r-half*half);
  const p=(x,z,off=0)=>f.at(half+x,z,d(x)+off);
  const field=(a,b,l,t,m,off=0)=>{
    const n=Math.max(1,Math.ceil((b-a)/.396));
    for(let j=0;j<n;j++) {
      const x=a+(b-a)*j/n,y=a+(b-a)*(j+1)/n;
      quad(p(y,l,off),p(x,l,off),p(x,t,off),p(y,t,off),m);
    }
  };
  const ledge=(a,b,z,t,m,off=.084)=>{
    const n=Math.max(1,Math.ceil((b-a)/.397));
    for(let j=0;j<n;j++) {
      const x=a+(b-a)*j/n,y=a+(b-a)*(j+1)/n;
      const u=p(x,0),w=p(y,0);
      segment([u.x,u.y],[w.x,w.y]).ledge(-.006,w.sub(u).len()+.006,z,t,-.22,off,m);
    }
  };
  const jamb=(x,z,t,off=-.248)=>{
    const A=p(x,z),C=p(x,t),P=p(x,z,off),Q=p(x,t,off);
    if(x<0) quad(A,C,Q,P,mortar); else quad(A,P,Q,C,mortar);
  };
  const pane=(a,b,z,t,n=1)=>{
    field(a,b,z,t,glass,-.231);
    field(a,b,z,t,grey,-2.13);
    for(let i=0;i<=n;i++) {
      const x=a+(b-a)*i/n;
      field(Math.max(a,x-.026),Math.min(x+.026,b),z,t,frame,-.152);
    }
    jamb(a,z,t); jamb(b,z,t);
    ledge(a,b,z-.029,z+.054,frame,-.079);
    ledge(a,b,t-.064,t,frame,-.079);
  };
  const arch=(spring,radius,top,band)=>{
    const n=28;
    const at=(i,R,off=0)=>p(-R*Math.cos(i*Math.PI/n),spring+R*Math.sin(i*Math.PI/n),off);
    for(let i=0;i<n;i++) {
      const a=-radius*Math.cos(i*Math.PI/n),b=-radius*Math.cos((i+1)*Math.PI/n);
      quad(at(i+1,radius),at(i,radius),p(a,top),p(b,top),ochre);
      quad(at(i,radius),at(i+1,radius),at(i+1,radius,-.259),at(i,radius,-.259),shade);
      quad(at(i+1,radius,.038),at(i,radius,.038),at(i,radius+band,.038),at(i+1,radius+band,.038),ashlar);
      quad(p(b,spring,-.259),p(a,spring,-.259),at(i,radius,-.259),at(i+1,radius,-.259),glass);
      quad(p(b,spring,-1.83),p(a,spring,-1.83),at(i,radius,-1.83),at(i+1,radius,-1.83),charcoal);
      rod(at(i,radius-.036,-.166),at(i+1,radius-.036,-.166),.032,frame,5);
    }
  };
  // Full-height buttresses and the paired side lights by the door.
  for(const s of [-1,1]) {
    const span=(a,b)=>s===1?[a,b]:[-b,-a];
    field(...span(3.09,half),-.124,h,ochre);
    field(...span(1.08,1.69),-.124,3.23,ochre);
    ledge(...span(1.073,1.69),.14,1.004,ashlar,.039);
    field(...span(1.69,3.09),-.124,.963,ochre);
    ledge(...span(1.69,3.09),.937,1.031,shade);
    pane(...span(1.69,3.09),1.03,2.624);
    ledge(...span(1.69,3.09),2.61,2.737,ashlar);
    field(...span(1.69,3.09),2.723,3.23,ochre);
    field(...span(1.08,2.72),3.23,3.25,ochre);
    for(const [a,b,z] of [[.29,1.03,4.77],[1.03,1.52,4.36],[1.52,2.03,3.83],[2.03,3.09,3.23]]) {
      const lo=Math.max(1.08,a);
      if (b>lo&&z>3.25) field(...span(lo,b),3.23,z,ochre);
      pane(...span(a,b),z,7.69);
      ledge(...span(a,b),z-.047,z+.034,pale,.064);
      if(a>.3) {
        const end=a===1.03?4.77:a===1.52?4.36:3.83;
        ledge(...span(a-.044,a+.022),z,end,pale,.052);
      }
    }
    for(const z of [4.95,6.65]) field(...span(.29,3.09),z,z+.064,frame,-.146);
    field(...span(2.72,3.09),8.21,h,ochre);
  }
  field(-.29,.29,4.76,7.69,ochre);
  field(-3.09,3.09,7.69,8.21,ochre);
  ledge(-3.09,3.09,8.135,8.227,frame,-.048);
  arch(8.21,2.72,h,.117);
  for(const x of [-1.41,0,1.41]) field(x-.028,x+.028,8.2,8.2+Math.sqrt(2.72*2.72-x*x),frame,-.108);
  ledge(-half,half,h-.073,h+.074,aluminium);
  const cap=[];
  for(let i=0;i<=26;i++) {
    const u=p(-half+2*half*i/26,0); cap.push([u.x,u.y]);
  }
  plate(cap,h,grey);
  // A half-circle fanlight with the organization's sign and a keystone
  // containing a small seal. The date block is on the right, facing it.
  arch(2.68,1.08,4.77,.145);
  const entry=shift(f,d(0));
  const mid=half;
  const point=(x,z,depth)=>entry.at(mid+x,z,depth);
  quad(point(.293,3.887,.098),point(-.293,3.887,.098),point(-.829,4.824,.098),point(.829,4.824,.098),ashlar);
  ledge(-.829,.829,4.744,4.906,ashlar,.11);
  rod(point(0,4.111,.097),point(0,4.111,.154),.137,bronze,18);
  ring(point(0,4.111,.157),entry.u,Z,.098,.013,brass,15);
  letters(entry,'80',mid+1.36,1.394,.314,.221,-.069,bronze);
  field(1.169,1.55,1.303,1.697,ashlar,.036);
  ledge(-1.627,-1.159,.414,.839,ashlar,.091);
  const date=segment([p(-1.627,0).x,p(-1.627,0).y],[p(-1.159,0).x,p(-1.159,0).y]);
  letters(date,'1983',date.width*.5,.535,.437,.159,.124,bronze);
  for(const [s,z,w] of [['THE',3.517,.335],['COLLEGE OF',3.35,.984],['PHYSICIANS AND',3.18,1.478],['SURGEONS OF',3.006,1.195],['ONTARIO',2.817,.825]])
    letters(entry,s,mid,z,w,.119,-.125,pale);
  for(const x of [-1.08,1.08]) jamb(x,.18,2.701,-.47);
  const doors=shift(entry,-.106);
  reveal(doors,mid-1.08,mid+1.08,.188,2.68,{frame,depth:3.38,glass,plane:-.174,divisions:2,blind:false,sill:false,tint:0x635c51});
  for(const x of [-1.014,-.054,.054,1.014]) doors.ledge(mid+x-.059,mid+x+.059,.17,2.68,-.25,-.076,frame);
  for(const z of [.189,2.551]) doors.ledge(mid-1.08,mid+1.08,z,z+.122,-.235,-.074,frame);
  for(const x of [-.16,.16]) {
    rod(point(x,1.106,-.052),point(x,1.678,-.052),.021,bronze,7);
    for(const z of [1.12,1.661]) rod(point(x,z,-.207),point(x,z,-.046),.019,bronze,6);
  }
  doors.panel(mid-1.01,mid+1.01,1.197,1.225,-.14,ashlar);
  doors.ledge(mid-1.1,mid+1.1,.125,.213,-.47,.31,ashlar);
  entry.ledge(mid-.79,mid+.79,2.436,2.516,-2.74,-2.271,lamp);
  entry.ledge(mid-.68,mid+.68,.235,.947,-3.612,-3.064,ochre);
  entry.ledge(mid-.77,mid+.77,.946,1.029,-3.649,-3.007,ashlar);
  for(const s of [-1,1]) {
    const x=mid+s*1.391;
    entry.ledge(x-.023,x+.023,.958,1.194,-.124,-.057,bronze);
  }
}
function portalGlass(f) {
  const m=f.width/2, l=m-2.321,r=m+2.321;
  const width=f.width;
  f.panel(0,l,11.454,22.88,0,ochre);
  f.panel(r,width,11.454,22.88,0,ochre);
  reveal(f,l,r,11.454,21.176,{frame,plane:-.237,divisions:4,depth:2.17,glass:tall,blind:false,sill:false,tint:0x5d7581});
  for(let j=1;j<=5;j++) {
    const z=11.46+1.602*j;
    f.ledge(l,r,z-.036,z+.039,-.251,-.095,frame);
  }
  for(let j=0;j<=4;j++) {
    const x=l+(r-l)*j/4;
    f.ledge(x-.025,x+.025,11.46,21.176,-.253,-.089,frame);
  }
  f.ledge(l,r,21.176,22.88,-.32,.08,ochre);
  for(const [a,b] of [[l,l+1.16],[r-1.16,r]]) f.ledge(a,b,20.703,21.238,-.43,.26,shade);
  for(const [a,b] of [[0,l+1.17],[r-1.17,width]]) f.ledge(a,b,19.935,20.704,-.08,.29,ochre);
  for(const [a,b,z] of [[0,l,22.91],[l,r,23.391],[r,width,22.91]]) {
    f.ledge(a,b,22.876,z+.04,-.72,.19,ochre);
    f.ledge(a-.012,b+.012,z+.04,z+.12,-.77,.243,ashlar);
  }
  const p=(x,z)=>f.at(m+x,z,.348);
  quad(p(.621,21.164),p(-.621,21.164),p(-1.251,23.303),p(1.251,23.303),ashlar);
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12;
    quad(p(1.251*Math.cos(a),23.29),p(1.251*Math.cos(b),23.29),
      p(1.251*Math.cos(b),23.3+.231*Math.sin(b)),p(1.251*Math.cos(a),23.3+.231*Math.sin(a)),ashlar);
  }
  for(const s of [-1,1]) {
    const x=m+s*.622,y=m+s*1.251;
    quad(f.at(x,21.164,.348),f.at(y,23.303,.348),f.at(y,23.303,.065),f.at(x,21.164,.065),mortar);
  }
}
// The glazing is slightly proud of the outer wythe at the mullion lips.
// Each sash has a thin inner return and a shallow sill at the bottom.
function lightWell(f,a,b,z,t,count,kind) {
  const slot=kind==='small', street=kind==='lobby', office=kind==='office';
  const sill=street?.044:.159;
  reveal(f,a,b,z,t,{glass:street?glass:tall,frame,divisions:count,
    plane:slot?-.217:-.129,depth:street?2.87:1.905,
    transom:!slot&&!office?.598:0,blind:false,sill:false,
    tint:street?0x655950:office?0x4d5e6a:0x384047});
  for(let j=0;j<=count;j++) {
    const x=a+(b-a)*j/count;
    f.ledge(x-.027,x+.027,z,t,-.237,slot?-.097:-.026,frame);
  }
  f.ledge(a-.038,b+.038,z-.045,z+.037,-.254,sill,anodized);
  f.ledge(a-.018,b+.018,t-.052,t+.022,-.254,.022,frame);
  if(street&&b-a>3.62) {
    const lower=z+.62;
    const blind = new M(0x575550,.0218);
    f.panel(a+.08,b-.08,lower,t-.153,-.44,blind);
    for(let x=lower+.058;x<t-.166;x+=.108)
      f.panel(a+.096,b-.096,x,x+.023,-.425,anodized);
  }
  if(!slot) {
    if(office) for(const h of [z+.61,t-.513]) f.ledge(a,b,h-.027,h+.025,-.18,-.026,frame);
    if(street) f.ledge(a,b,z+1.81,z+1.894,-.18,-.042,frame);
    for(let j=0;j<count;j+=2) {
      const x=a+(b-a)*(j+.7)/count;
      f.ledge(x-.312,x+.312,t-.17,t-.109,-1.81,-1.23,kind==='lobby'?lamp:pale);
    }
  }
  if(office&&b-a>2.12) {
    f.ledge(a+.237,b-.271,z+.46,z+.533,-1.87,-1.24,mortar);
    f.ledge(a+.44,a+1.019,z+.546,z+.916,-1.599,-1.51,charcoal);
    f.panel(a+.471,a+.989,z+.586,z+.886,-1.488,new M(0x6b7b7c,.4));
  }
}
function shoulder(f,a,b,z,t,n,compact=false) {
  const step=(b-a)/n;
  for(let j=0;j<n;j++) {
    const l=a+step*j,r=l+step, gap=compact?(step-1.035)/2:Math.min(.378,step*.134);
    const lo=compact?z+1.26:z+.276, hi=compact?lo+1.097:t-.31;
    const ratio=compact?1:step>4.7?4:2;
    f.panel(l,l+gap,z,t,0,ochre);
    f.panel(r-gap,r,z,t,0,ochre);
    f.panel(l+gap,r-gap,z,lo,0,ochre);
    f.panel(l+gap,r-gap,hi,t,0,ochre);
    lightWell(f,l+gap,r-gap,lo,hi,ratio,compact?'small':'office');
  }
  f.panel(a,b,t-.025,t-.011,.012,shade);
}
const tiers=[.161,4.321,7.991,11.643,15.412,19.171,22.964];
function groundBay(f,a,b,n) {
  f.panel(a,b,-.12,.519,0,ochre);
  lightWell(f,a,b,.519,3.933,n,'lobby');
  f.panel(a,b,3.933,tiers[1],0,ochre);
}
function loggia(f,n,turn) {
  const width=f.width, g=shift(f,-2.087);
  const u=width/n;
  // Recessed lower floors have their own brick piers and returns. The
  // supports start at the pavement and line up with the office piers.
  for(let i=0;i<n;i++) {
    const a=i*u,b=a+u;
    if(!turn && i===0) {
      g.panel(a,a+.5,-.12,4.321,0,ochre);
      g.panel(b-.5,b,-.12,4.321,0,ochre);
      door(g,(a+b)/2,.172,3.76,1.187,frame);
      for(const [l,r] of [[a+.5,(a+b)/2-1.187],[(a+b)/2+1.187,b-.5]]) {
        g.panel(l,r,-.11,.52,0,ochre);
        lightWell(g,l,r,.52,3.76,1,'lobby');
      }
      g.panel(a+.5,b-.5,3.76,4.321,0,ochre);
    } else {
      g.panel(a,a+.309,-.116,4.321,0,ochre);
      g.panel(b-.309,b,-.116,4.321,0,ochre);
      groundBay(g,a+.309,b-.309,turn?2:4);
    }
    for(let k=1;k<=2;k++) shoulder(g,a,b,tiers[k],tiers[k+1],1);
    for(const c of [a+.074,b-.074]) f.ledge(c-.116,c+.116,.136,11.652,-.736,.027,ochre);
    f.ledge(a-.015,b+.015,11.52,11.684,-2.234,.043,ashlar);
    f.ledge(a+.28,b-.28,11.364,11.52,-1.471,-1.311,bronze);
    f.ledge(a+.44,b-.44,11.325,11.371,-1.452,-1.348,pale);
  }
  f.ledge(-.08,width+.08,.106,.191,-2.58,.26,ashlar);
  // Close the two short end returns where the colonnade meets the solid wall.
  for(const c of [0,width]) f.ledge(c-.091,c+.091,.151,11.66,-2.302,-.131,ochre);
  for(let k=3;k<6;k++) shoulder(f,0,width,tiers[k],tiers[k+1],n);
}
function west(f) {
  const w=f.width;
  // Lane door under the slab at the north end of the west wing.
  groundBay(f,.51,6.007,4);
  for(const [a,b] of [[0,.51],[6.007,6.678],[w-.826,w]]) f.panel(a,b,-.103,4.321,0,ochre);
  f.ledge(6.678,w-.826,3.517,4.321,-1.786,0,ochre);
  f.panel(6.678,w-.826,.147,3.517,-1.722,lintel);
  for(let i=1;i<17;i++) f.panel(6.678,w-.826,.15+i*.193,.19+i*.193,-1.71,grey);
  for(const x of [6.678,w-.826]) f.ledge(x-.061,x+.061,.149,3.68,-1.752,.017,shade);
  f.ledge(6.678,w-.826,.12,.187,-1.76,.16,grey);
  for(let k=1;k<6;k++) shoulder(f,0,w,tiers[k],tiers[k+1],4,true);
}
function returnWall(f) {
  const w=f.width;
  groundBay(f,.564,w-.563,3);
  for(const [a,b] of [[0,.564],[w-.563,w]]) f.panel(a,b,-.096,4.321,0,ochre);
  f.panel(0,w,4.321,22.964,0,ochre);
  for(const z of tiers.slice(1)) f.panel(0,w,z-.041,z-.022,.012,shade);
}
function service(f) {
  const w=f.width;
  for(let k=0;k<6;k++) {
    const z=tiers[k],t=tiers[k+1];
    if(k===0) {
      const s=8.507;
      f.panel(0,1.13,-.09,t,0,ochre);
      groundBay(f,1.13,s-1.86,3);
      f.panel(s-1.86,s-1.117,-.11,t,0,ochre);
      door(f,s,.152,3.39,1.117,anodized);
      f.panel(s-1.117,s+1.117,3.39,t,0,ochre);
      f.ledge(s-1.564,s+1.538,3.37,3.563,-.113,1.418,anodized);
      f.ledge(s-.48,s+.48,3.318,3.37,.241,.82,lamp);
      f.panel(s+1.117,16.38,-.091,t,0,ochre);
      for(let j=0;j<9;j++) f.ledge(11.76,15.71,1.486+j*.132,1.557+j*.132,.009,.097,metal);
    } else shoulder(f,0,16.38,z,t,5,true);
    f.panel(16.38,17.414,k?z:-.091,t,0,ochre);
    shoulder(f,17.414,w,z,t,6);
  }
  for(const x of [17.39,33.77,w-.432]) {
    f.ledge(x-.076,x+.076,.433,22.94,-.03,.167,anodized);
    for(const z of tiers.slice(1)) f.ledge(x-.131,x+.131,z-.05,z+.043,-.023,.209,metal);
  }
}
function eastWing() {
  // The annex at #76 meets the taller east return below the third storey.
  const p=[[1267.05,-360],[1271.14,-359.98],[1271.19,-381.42],[1266.93,-381.52]];
  faces(p,(f,i)=>{
    const w=f.width;
    if(i===3) return;
    if(i===1) {
      // May 17, clip 165 at 941 and 949 s. The east flank is largely
      // uninterrupted brick, with small lights north of the campaign panel.
      f.panel(0,w,-.091,1.052,0,ochre);
      for(const z of [1.052,5.265]) shoulder(f,0,8.38,z,z+4.213,3,true);
      f.panel(0,8.38,9.478,10.22,0,ochre);
      f.panel(8.38,w,1.052,10.22,0,ochre);
      const red=new M(0x8c2641,.29),green=new M(0x315845,.29),ink=new M(0x493435,.24);
      f.ledge(8.89,w-.224,3.09,10.101,-.04,.243,metal);
      f.panel(9.002,w-.349,3.188,10.004,.255,pale);
      letters(f,'WHO',w-2.024,7.53,2.181,1.669,.29,red);
      f.ledge(w-3.129,w-2.997,8.841,9.213,.271,.291,red);
      letters(f,'S',w-3.582,7.53,.689,1.669,.29,red);
      letters(f,'SAVING',w-6.605,7.53,4.826,1.669,.29,red);
      letters(f,'WHO',10.943,7.53,2.114,1.669,.29,green);
      letters(f,'BLOOD.CA',15.291,4.105,1.96,.204,.293,red);
      letters(f,'CANADIAN',10.632,4.49,1.613,.208,.291,ink);
      letters(f,'BLOOD SERVICES',10.624,4.151,1.962,.183,.291,ink);
      for (const d of [-1,1]) ring(f.at(12.53+d*.317,4.313,.324),f.u,Z,.361,.074,d>0?red:green,12);
      // A broad dark wave reproduces the campaign's central silhouette.
      // Keep its temporary printed artwork separate from the brickwork.
      for(const side of [-1,1]){
        const edge=side===1?w-.38:9.037;
        const at=(k,z)=>f.at(edge-side*k*5.981,6.043+.698*(1-k)+z*(1.19-.92*k),.279);
        if(side===1) quad(at(0,-.58),at(1,-.58),at(1,.58),at(0,.58),ink);
        else quad(at(1,-.58),at(0,-.58),at(0,.58),at(1,.58),ink);
      }
      for(const y of [10.38,15.46,20.6]) {
        f.ledge(y-.041,y+.041,10.034,10.217,.223,.82,metal);
        f.ledge(y-.309,y+.309,10.123,10.279,.67,.929,charcoal);
        f.ledge(y-.244,y+.244,10.081,10.119,.69,.901,lamp);
      }
    } else {
      door(f,w/2,.169,3.313,1.057,frame);
      f.panel(0,w/2-1.057,-.088,3.313,0,ochre);
      f.panel(w/2+1.057,w,-.088,3.313,0,ochre);
      f.panel(0,w,3.313,4.21,0,ochre);
      if(i===2) letters(f,'76',w/2,3.524,.569,.364,.062,ashlar);
      shoulder(f,0,w,4.21,9.246,1);
      f.panel(0,w,9.246,10.22,0,ochre);
    }
    f.ledge(-.043,w+.043,10.153,10.309,-.389,.093,anodized);
  });
  plate(p,10.18,roof);
  // Six square roof bays visible in the eastern light strip.
  for(let i=0;i<6;i++) {
    const x=1269.04,y=-362.87-3.135*i;
    B(x-1.43,y-1.432,10.18,x+1.43,y+1.432,10.35,bronze);
    for (const [a,b] of [[0,1],[1,2],[2,3],[3,0]]) {
      const p=[[x-1.33,y-1.33],[x+1.33,y-1.33],[x+1.33,y+1.33],[x-1.33,y+1.33]];
      tri(v(...p[a],10.35),v(...p[b],10.35),v(x,y,10.846),glass);
      rod(v(...p[a],10.36),v(x,y,10.85),.041,anodized,5);
    }
  }
}
function vault() {
  const p=[[1233.56,-360.16],[1267.05,-360],[1266.87,-372.32],[1233.73,-372.44]];
  faces(p,(f,i)=>{
    const w=f.width;
    f.panel(0,w,22.95,25.68,0,i===2?mortar:shade);
    if(i===3) {
      f.ledge(1.37,2.71,23.07,25.34,-.033,.05,bronze);
      f.ledge(1.47,2.61,23.08,25.22,.05,.126,metal);
      f.ledge(2.31,2.56,24.07,24.13,.127,.213,aluminium);
    }
    if(i===0||i===2) {
      for(let x=.44;x<w;x+=.364) f.panel(x,x+.016,23.07,25.68,.013,anodized);
    }
    f.ledge(-.024,w+.024,25.54,25.71,-.253,.102,ashlar);
  });
  plate(p,25.61,roof);
  for(let x=1235.12;x<1266;x+=2.66) B(x,-371.97,25.61,x+.041,-360.54,25.618,grey);
  B(1235.62,-371.828,25.62,1241.679,-364.62,25.775,metal);
  B(1235.81,-371.644,25.77,1241.431,-364.86,25.799,grey);
  B(1236.32,-370.92,25.79,1240.67,-365.34,26.268,aluminium);
  const hub=v(1238.46,-368.51,26.322);
  rod(hub.sub(v(0,0,.061)),hub,1.807,charcoal,18);
  for(let j=0;j<8;j++) {
    const p=(a,r)=>hub.add(v(r*Math.cos(a),r*Math.sin(a),.04)), t=j*Math.PI/4;
    quad(p(t,.27),p(t,1.72),p(t+.392,1.69),p(t+.241,.33),ash);
  }
  for(const r of [.7,1.1,1.54]) ring(hub.add(v(0,0,.1)),v(1,0),v(0,1),r,.023,aluminium,16);
  rod(hub,hub.add(v(0,0,.22)),.329,aluminium,10);
  B(1233.92,-363.93,25.602,1235.41,-361.53,25.974,anodized);
  B(1234.046,-363.806,25.968,1235.282,-361.651,26.019,ashlar);
  for(const x of [1259.38,1261.7]) rod(v(x,-362.74,25.59),v(x,-362.74,26.08),.18,metal,9);
}
export function physicians() {
  group('80 College / CPSO glazed drum, keystones, colonnade and 76 College wing');
  faces(wall,(f,i)=>{
    const w=f.width;
    if(i===8) {
      drum(f);
      portalGlass(f);
      return;
    }
    if(i===0) service(f);
    else if(i===1) {
      f.panel(0,w,10.14,11.643,0,ochre);
      for(let k=3;k<6;k++) shoulder(f,0,w,tiers[k],tiers[k+1],4);
    } else if(i===4||i===5||i===3) loggia(f,i===4?5:1,i!==4);
    else if(i===11) west(f);
    else if(i===6||i===10||i===2) returnWall(f);
    else f.panel(0,w,-.114,22.964,0,ochre);
    f.ledge(-.028,w+.026,22.964,23.467,-.344,.016,ochre);
    f.ledge(-.056,w+.062,23.467,23.56,-.399,.099,ashlar);
  });
  plate(wall,23.06,roof);
  eastWing();
  vault();
}
