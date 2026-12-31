// South gallery block, in local metres. Origin and heading measured on
// Toronto Planning building 459. The glazing is stepped twice within the
// blue titanium. The stair has two different edge paths, not a helix.
import {
  M,B,X,Y,Z,v,group,quad,tri,face,panel,place,rod,rodZ,mix,div,
  beam,tube,frame,rim,rect,span,flasher,airUnit,glassWell,
  maple,cedar,walnut,oak,pine,iron,ash,lead,zinc,alloy,shell,stone,snow,
  lamp,ice,brass,shield,clear,highGlass,blueGlass,onyx,soot,black,emitter,
} from './craft.js';
const ocean = new M(0x075999,.531),turquoise=new M(0x0c76b7,.535),
  foil=[0x0570b1,0x0a73b5,0x086cac,0x0870b0,0x0e6cb0,0x096eb1].map(k=>new M(k,.527)),
  trim=new M(0x085488,.436),edge=new M(0xb4bec3,.563),silver=new M(0xbac1c2,.55),
  bevel=new M(0xe0e2dc,.504),silk=new M(0x9a9d9a,.518),
  green=new M(0xa6beb5,-7),shade=new M(0xb2b49c,.0218),
  scrim=new M(0x898c78,.37928), pale=new M(0xd8d9d4,.0214),
  dark=new M(0x484b4f,.474),top=new M(0xbbb6aa,.0213);

// Survey coordinates. Each row gives the two lower corners of the
// enclosure and the soffit height. Upper windows track the stair rise.
const ribbons=[
  [27.24,.466,24.518,.466,19.694],
  [27.24,-1.23,24.46,-.058,19.694],
  [27.24,-2.566,23.519,-.061,19.694],
  [24.759,-2.569,22.392,-.534,19.779],
  [23.151,-2.924,20.576,-1.865,20.439],
  [21.906,-3.857,19.328,-3.092,21.448],
  [21.479,-4.853,18.998,-4.537,22.077],
  [21.557,-5.579,19.074,-6.062,22.118],
  [22.138,-6.22,19.728,-7.641,22.741],
  [23.046,-6.632,21.034,-8.941,23.48],
  [24.139,-6.81,22.46,-9.621,24.011],
  [24.329,-6.699,24.067,-9.803,24.116],
  [24.366,-6.145,25.694,-9.463,24.116],
  [24.231,-5.613,26.834,-8.387,24.237],
  [23.859,-5.137,27.014,-6.751,24.881],
  [23.439,-4.686,26.412,-4.493,25.703],
  [22.669,-4.134,25.094,-2.776,26.432],
  [21.563,-3.736,23.048,-1.464,27.007],
  [20.407,-3.475,21.197,-.995,27.164],
  [18.4,-3.427,21.091,-.372,27.164],
  [18.37,-1.803,21.056,.072,27.164],
  [18.37,.438,21.056,.438,27.164],
];
function stairSection(t){
  const u=Math.min(ribbons.length-2,Math.floor(t)),s=t-u;
  const [a,b,c,d]=[-1,0,1,2].map(i=>ribbons[Math.min(ribbons.length-1,Math.max(0,u+i))]);
  const [x,y,m,n,h]=b.map((v,i)=>{
    const r=s*s, w=r*s;
    return (2*w-3*r+1)*v + (-2*w+3*r)*c[i]
      + (w-2*r+s)*(c[i]-a[i])*.369 + (w-r)*(d[i]-v)*.369;
  });
  const mark=(f,z)=>v(x+(m-x)*f,y+(n-y)*f,h+z);
  return {mark,h};
}
function stair() {
  const count=84;
  let prev;
  for(let i=0;i<=count;i++){
    const q=stairSection(i*(ribbons.length-1)/count);
    if(i){
      const p=prev.mark,t=q.mark;
      // Folded sheet metal sill, glazed reveal and deep overhead cap.
      for(let j=0;j<2;j++){
        const u=j?1:-1;
        const skin=(z,h,mat,f=0)=>{
          const k=j+u*f;
          if(j===0)quad(p(k,z),p(k,h),t(k,h),t(k,z),mat);
          else quad(p(k,z),t(k,z),t(k,h),p(k,h),mat);
        };
        skin(0,2.227,i%7===2?silk:silver);
        skin(2.184,2.321,dark,.004);
        skin(2.308,3.959,green,-.009);
        skin(3.922,4.139,edge);
        skin(4.121,4.356,i%5===1?bevel:silver);
        if(i%3===1){
          beam(p(j,2.277),p(j,4.035),.046,.081,dark,Z);
          beam(p(j,0),p(j,2.171),.014,.023,edge,Z);
        }
        if(i%5===1){
          const b=p(j-u*.067,2.349);
          beam(b,b.add(v(0,0,-.537)),.041,.045,alloy,X);
        }
        rod(p(j-u*.067,2.339),t(j-u*.067,2.339),.041,cedar,7);
        beam(p(j,4.35),t(j,4.35),.081,.074,bevel,Z);
        beam(p(j,2.302),t(j,2.302),.072,.144,alloy,Z);
      }
      quad(p(0,0),t(0,0),t(1,0),p(1,0),silk);
      quad(p(1,4.311),t(1,4.311),t(0,4.311),p(0,4.311),edge);
      // Timber tread depth follows the two unequal walking lines.
      const h0=1.071+.166*Math.round((prev.h-19.694)/.166)-prev.h+19.694,
        h1=h0+prev.h-q.h;
      quad(p(.027,h0),p(.973,h0),t(.973,h1),t(.027,h1),maple);
      const z1=1.071+.166*Math.round((q.h-19.694)/.166)-q.h+19.694;
      if(Math.abs(z1-h1)>.01)quad(t(.027,h1),t(.973,h1),t(.973,z1),t(.027,z1),cedar);
      if(i%4===2){
        beam(p(.025,4.341),p(.975,4.341),.064,.09,silk,Z);
        beam(p(.121,3.945),p(.879,3.945),.067,.092,lamp,Z);
      }
    }
    prev=q;
  }
  for(const i of [5.6,11.23,16.56])emitter(stairSection(i).mark(.5,3.273),4.563,.467,0xffd8a0);
}
function blue(a,b,z,h,id){
  B(a,.019,z,b,.806,h,ocean);
  const n=Math.max(1,Math.round((b-a)/1.801)),m=Math.max(1,Math.round((h-z)/.838));
  const at=(j,i)=>v(div(j,n,a,b),-.023-.009*Math.sin(j*2.2+i*.74+id),div(i,m,z,h));
  for(let j=0;j<n;j++){
    for(let i=0;i<m;i++){
      const p=at(j,i),q=at(j+1,i),r=at(j+1,i+1),t=at(j,i+1);
      const k=(i*7+j*5+i*j+id)%6;
      const c=mix(p,r,.52).add(v(0,-.009-.023*(k%3)*.5,0));
      tri(p,q,c,foil[k]);tri(q,r,c,foil[k]);tri(r,t,c,foil[k]);tri(t,p,c,foil[k]);
      const u=v(0,-.014,-.022);
      quad(p,p.add(u),q.add(u),q,trim);
    }
    panel(at(j,0).x-.005,at(j,0).x+.005,-.047,z,h,trim);
  }
  for(let x of [a+.021,b-.021])face(v(x,-.04,z),Y.scale(.329),Z.scale(h-z),trim);
}
function glazing(){
  // The lower window narrows on each side. The blinds, wood radials and
  // occupied gallery are behind the actual pressure caps and panes.
  const sheets=[[20.461,40.102,14.101,21.478,13],[16.758,43.757,21.478,35.977,18]];
  for(const [a,b,z,h,n] of sheets){
    panel(a,b,3.274,z,h,scrim);
    B(a,.072,z-.111,b,3.453,z+.044,ash);
    B(a,.091,h-.117,b,3.441,h+.054,shell);
    const nRows=h-z>9?4:2;
    for(let i=0;i<n;i++){
      const l=div(i,n,a,b),r=div(i+1,n,a,b);
      for(let j=0;j<nRows;j++) {
        const k=div(j,nRows,z,h),m=div(j+1,nRows,z,h);
        panel(l,r,.105,k,m,green);
        B(l-.024,.076,k,r+.021,.164,k+.046,edge);
        if(i%4===0)B(l+.081,1.605,m-.438,r-.069,1.701,m-.346,lamp);
      }
      B(l-.033,.065,z,l+.031,.237,h,alloy);
      B(l-.076,.231,z,l+.069,.611,h,maple);
      if(i===n-1)B(r-.072,.059,z,r+.069,.611,h,maple);
      const s=.765+.147*Math.sin((i+3)*.68);
      for(let j=0;j<Math.floor((h-z)/.225);j++){
        const f=z+.225*j;
        quad(v(l,s,f),v(r,s,f),v(r,s+.203,f+.157),v(l,s+.203,f+.157),shade);
      }
    }
    frame(a-.097,b+.118,-.019,z-.021,h+.178,.122,.308,trim);
  }
}
function titaniumElevation(){
  blue(0,7.014,18.723,39.426,3);
  blue(7.014,16.758,10.691,39.426,6);
  blue(16.758,20.461,10.691,21.478,2);
  blue(20.461,40.102,10.691,14.101,2);
  blue(40.102,43.757,10.691,21.478,7);
  blue(43.757,53.598,10.691,39.426,4);
  blue(53.598,60.591,18.723,39.426,3);
  blue(16.758,43.757,35.977,39.426,3);
  glazing();
  for(const [a,b] of [[0,7.014],[53.598,60.591]])B(a,-.019,18.68,b,1.161,18.767,trim);
  // The slab sits on the older galleries through two recessed piers.
  B(0,.757,18.729,60.591,25.228,19.081,shell);
  B(.223,3.461,18.754,60.29,24.967,39.151,stone);
  B(.293,.674,35.916,60.282,4.016,39.147,stone);
  for(const [a,b] of [[.017,16.816],[43.719,60.56]])B(a,.709,18.779,b,3.674,39.11,whitePaint);
  for(const [p,q] of [[[0,25.814],[0,0]],[[60.591,0],[60.591,25.814]]])span(p,q,w=>blue(0,w,18.733,39.417,3));
  span([60.591,25.814],[0,25.814],w=>{
    blue(0,24.275,18.71,39.424,1);
    blue(24.275,36.301,32.991,39.424,2);
    blue(36.301,w,18.731,39.424,3);
    B(24.194,.042,18.624,36.312,1.182,32.996,alloy);
    for(let j=0;j<=15;j++){
      B(24.349+.779*j,-.014,18.958,24.406+.779*j,.096,32.92,edge);
    }
    for(let t of [19.099,26.881,32.306]){
      B(26.984,-.051,t-1.047,33.042,.145,t+.483,black);
      B(27.117,-.123,t-1.035,32.946,-.091,t+.372,green);
      for(let i=0;i<9;i++)B(27.16+i*.714,-.142,t-1.036,27.198+i*.714,-.072,t+.42,silver);
    }
  });
}
const whitePaint=new M(0xd8d9d6,.0214);
export function southTower(){
  group('AGO / five-storey titanium block, two-stage glulam south window');
  place(v(552.591,-1066.648),v(.9999113,.013317),titaniumElevation);
  group('AGO / enclosed south stair between Levels 4 and 5');
  place(v(552.591,-1066.648),v(.9999113,.013317),stair);
}

function penthouses(){
  B(.081,.144,39.016,60.509,25.657,39.081,top);
  rim(rect(.182,.154,60.429,25.62),39.088,39.426,.342,pale);
  rim(rect(.18,.154,60.429,25.62),39.414,39.492,.398,bevel);
  for(const [a,b,y,p,q] of [[5.596,14.184,13.646,9.38,16.042],
      [26.699,33.898,9.67,29.096,12.06],[46.405,55,13.646,48.806,16.043]]){
    B(a,y,39.069,b,20.827,43.014,pale);
    B(a+.216,y+.28,43.006,b-.19,20.608,43.102,top);
    rim(rect(a+.166,y+.166,b-.166,20.662),43.007,43.469,.355,snow);
    rim(rect(a+.166,y+.166,b-.166,20.662),43.447,43.518,.399,bevel);
    const end=18.433;
    B(p-.067,q-.081,43.098,p+2.499,end+.08,43.631,stone);
    B(p,q,43.605,p+2.401,end,43.743,ice);
    B(p+.047,q+.059,43.731,p+2.354,end-.053,43.76,alloy);
    for(const [s,t] of [[p,p+1.201],[p+1.201,p+2.402]]){
      quad(v(s,q,43.789),v(t,q,43.789),v(t,end,43.789),v(s,end,43.789),highGlass);
      B(s-.043,q,43.763,s+.046,end,43.844,ice);
    }
    for(let i=0;i<=(y<12?5:2);i++){
      const t=div(i,y<12?5:2,q,end);
      B(p-.06,t-.046,43.769,p+2.444,t+.044,43.861,ice);
    }
    for(let i=1;i<=6;i++){
      const t=div(i,7,a,b);
      B(t-.014,y-.015,39.146,t+.013,y+.032,43.009,alloy);
    }
    frame((a+b)/2-.583,(a+b)/2+.583,y-.046,39.106,41.344,.071,.124,alloy);
    B((a+b)/2-.499,y-.014,39.166,(a+b)/2+.499,y-.002,41.295,edge);
    B((a+b)/2+.366,y-.066,40.012,(a+b)/2+.44,y+.04,40.209,dark);
  }
  for(const [x,y,r] of [[4.62,7.09,.263],[6.91,5.673,.337],[54.042,6.125,.45],[56.344,5.276,.426],[51.932,3.179,.189]])
    flasher(x,y,39.063,39.592,r,silver);
  B(35.916,2.145,39.087,43.613,3.129,39.235,ash);
  for(let i=0;i<9;i++){
    const x=36.246+i*.832;
    B(x-.112,2.183,39.215,x+.072,3.093,39.706,lead);
    B(x-.141,2.177,39.667,x+.634,2.95,40.047,alloy);
    B(x-.034,2.206,40.033,x+.541,2.922,40.082,dark);
  }
  for(const [x,y] of [[21.005,16.241],[39.154,15.855]]){
    B(x-.221,y-.231,39.049,x+1.638,y+1.39,39.298,pale);
    B(x-.067,y-.077,39.255,x+1.494,y+1.284,39.501,silver);
  }
  rodZ(2.533,4.542,39.085,44.19,.049,silver,9,.029);
  rodZ(2.533,4.542,39.069,39.498,.162,alloy,10);
  rod(v(2.528,4.531,41.49),v(2.058,5.852,39.103),.009,lead,5);
  rod(v(2.528,4.531,41.49),v(3.487,3.249,39.104),.009,lead,5);
}
export function galleryRoof(){
  group('AGO / titanium block roof · three penthouses, monitors and vents');
  place(v(552.591,-1066.648),v(.9999113,.013317),penthouses);
}
