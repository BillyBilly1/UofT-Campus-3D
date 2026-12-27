// Women's College Hospital. Panels only. The joints, window runs and floor
// breaks of the four sides and the two heights are set out in womens.js.
import { M, v, B, quad, rod, metal, zinc, light, aluminium, charcoal, lamp, Z } from '../../park-east/common.js';
export const silver=new M(0xd5d6d2,.33), limestone=new M(0xc5bab3,.0216),
  lining=new M(0xb3a69c,.0216), seam=new M(0x898383,.32),
  blue=new M(0x79a9b9,-7), clear=new M(0x92babb,-6),
  shadow=new M(0x304254,.37928), clinic=new M(0x596e77,.37938),
  ceramic=new M(0x8fb3bb,.52), blind=new M(0x749ba5,.0214),
  lacquer=new M(0x394c59,.61), warm=new M(0xe9ded0,.0214),
  ceiling=new M(0xc5c6bf,.0214), lightbox=new M(0xf9e5bc,-1.6),
  white=new M(0xf2f1e9,.31), counter=new M(0xb58b67,.0218);
export function stone(f,a,b,z,h,mat=limestone,w=1.432,row=.532,d=0) {
  if (b-a<.01||h-z<.01) return;
  f.panel(a,b,z,h,d,mat);
  const n=Math.max(1,Math.round((b-a)/w)),m=Math.max(1,Math.round((h-z)/row));
  for(let i=1;i<n;i++) {
    const u=a+(b-a)*i/n;
    f.panel(u-.008,u+.008,z,h,d+.012,seam);
  }
  for(let j=1;j<m;j++) {
    const y=z+(h-z)*j/m;
    f.panel(a,b,y-.009,y+.009,d+.015,seam);
  }
}
export function slats(f,a,b,z,h,n,mat=zinc) {
  f.ledge(a,b,z,h,-.288,.008,charcoal);
  const m=Math.max(1,Math.ceil((h-z)/.151));
  for(let j=0;j<m;j++) {
    const y=z+j*(h-z)/m;
    quad(f.at(b,y,.109),f.at(a,y,.109),f.at(a,y+.078,.016),f.at(b,y+.078,.016),mat);
  }
  for(let j=0;j<=n;j++) {
    const x=a+j*(b-a)/n;
    f.ledge(x-.027,x+.027,z,h,-.111,.109,silver);
  }
  f.ledge(a,b,z-.046,z+.03,-.058,.128,metal);
}
export function capScreen(f,a,b,z,h,start,stop,limit) {
  const t=limit||z+2.454;
  const width=2.121;
  stone(f,a,b,t,h,silver,width,1.043);
  stone(f,a,start,z,t,silver,width,1.043);
  stone(f,stop,b,z,t,silver,width,1.043);
  slats(f,start,stop,z,t,Math.round((stop-start)/width));
}
// Blue-green insulated glass over an opaque ceramic print. Only the clear
// cells have offices. Pattern boundaries count the real aluminium bays.
export function grid(f,a,b,z,h,n,mask,depth=2.414) {
  const width=(b-a)/n,story=(h-z)/mask.length;
  for(let j=0;j<mask.length;j++) {
    const y=z+j*story,t=y+story,lo=y+.287*story,hi=y+.746*story;
    const line=mask[j];
    f.panel(a,b,y,lo,0,ceramic);
    f.panel(a,b,hi,t,0,ceramic);
    if(line) {
      let p=0;
      for(const [k,l] of line) {
        const x=a+k*width,u=a+l*width;
        if(k>p)f.panel(a+p*width,x,lo,hi,0,ceramic);
        f.ledge(x,u,lo,hi,-depth-.045,-depth,shadow);
        f.panel(x,u,lo,hi,-.045,blue);
        // Jamb, narrow chrome sill, ceiling and head.
        quad(f.at(x,lo,0),f.at(x,lo,-depth),f.at(x,hi,-depth),f.at(x,hi,0),metal);
        quad(f.at(u,lo,-depth),f.at(u,lo,0),f.at(u,hi,0),f.at(u,hi,-depth),metal);
        quad(f.at(x,lo,-depth),f.at(u,lo,-depth),f.at(u,lo,0),f.at(x,lo,0),aluminium);
        quad(f.at(x,hi,0),f.at(u,hi,0),f.at(u,hi,-depth),f.at(x,hi,-depth),ceiling);
        f.panel(x+.091,u-.093,hi-.247,hi-.075,-1.034,blind);
        for(let i=k+2;i<l;i+=2) {
          const m=a+i*width;
          f.ledge(m-.034,m+.033,lo,hi,-depth,-.69,clinic);
        }
        if(l-k>=3)f.panel(x+.079,u-.104,lo+.256,lo+.335,-.776,warm);
        p=l;
      }
      f.panel(a+p*width,b,lo,hi,0,ceramic);
    }else f.panel(a,b,lo,hi,0,ceramic);
    for(const y1 of [y,lo,hi])f.panel(a,b,y1,y1+.037,.014,lacquer);
    f.panel(a,b,lo+.149*story,lo+.149*story+.038,.019,lacquer);
  }
  for(let i=0;i<=n;i++) {
    const x=a+i*width;
    f.ledge(x-.026,x+.026,z,h,-.157,.037,lacquer);
  }
  f.ledge(a,b,z-.076,z+.002,-.221,.042,silver);
}
// The lower floors have inset ribbon windows in cut limestone. Each run
// returns to a deep room, with a four-foot sill and a second pane rail.
export function strip(f,a,b,z,h,n,unclear=[],low=false) {
  const d=low?3.616:2.731,w=(b-a)/n;
  f.panel(a,b,z,h,-d,clinic);
  for(const x of [a,b])f.ledge(x-.059,x+.058,z,h,-d,.025,lining);
  f.ledge(a,b,z-.061,z+.053,-d,.073,aluminium);
  f.ledge(a,b,h-.054,h+.049,-d,.002,lining);
  f.panel(a,b,z+.048,h-.048,-.153,low?clear:blue);
  for(let i=0;i<=n;i++) {
    const x=a+w*i;
    f.ledge(x-.029,x+.029,z,h,-.243,-.083,metal);
    if(unclear.includes(i))f.panel(x,x+w,z,h,-.324,blind);
  }
  f.panel(a,b,h-.167,h-.064,-1.111,ceiling);
  if(low) {
    f.ledge(a,b,z+.593,z+.662,-1.172,-.702,warm);
    f.ledge(a,b,h-.783,h-.721,-.235,-.063,metal);
  }
  for(let j=2;j<n;j+=3) {
    const x=a+j*w;
    f.ledge(x-.091,x+.093,z,h,-d,-.526,lining);
    f.panel(x-w,x-.216,h-.371,h-.324,-1.693,lightbox);
  }
}
// Glass screen below the ruby conference room and around the main lobby.
// Both the room and the mats, lighting and sign behind it are independent
// solids. Mullions span the real change of colour at each floor edge.
export function curtain(f,a,b,n,levels,spandrels=[],glass=clear,frame=lacquer,d=0) {
  const w=(b-a)/n;
  for(let j=1;j<levels.length;j++) {
    const z=levels[j-1],t=levels[j];
    f.panel(a,b,z,t,d,spandrels.includes(j-1)?ceramic:glass);
    f.ledge(a,b,z-.024,z+.025,d-.122,d+.042,frame);
  }
  const z=levels[0],h=levels[levels.length-1];
  f.ledge(a,b,h-.04,h+.032,d-.137,d+.043,frame);
  for(let i=0;i<=n;i++) {
    const x=a+w*i;
    f.ledge(x-.036,x+.036,z,h,d-.138,d+.051,frame);
  }
}
export function closers(f,u,width,z,h,d=0) {
  const a=u-width/2,b=u+width/2;
  f.ledge(a-.04,b+.041,h-.196,h,d-.152,d+.074,aluminium);
  f.ledge(a-.04,b+.04,z,z+.069,d-.097,d+.037,zinc);
  for(const i of [-2,-1,0,1,2]) {
    const x=u+i*width*.25;
    f.ledge(x-.034,x+.035,z,h-.168,d-.147,d+.027,aluminium);
  }
  for(const j of [-1,1]) {
    const x=u+j*.124;
    f.ledge(x-.025,x+.024,z+.807,z+1.408,d+.106,d+.141,zinc);
    for(const p of [z+.862,z+1.358])f.ledge(x-.02,x+.02,p,p+.047,d-.006,d+.127,zinc);
  }
  f.panel(a,b,z+.893,z+.98,d+.055,white);
  f.ledge(u-.161,u+.158,h-.138,h-.07,d+.057,d+.164,charcoal);
}
