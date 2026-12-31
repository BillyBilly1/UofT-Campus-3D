// 219 and 215/211 College. Local u runs east across each court, d points
// south from its west wing's College corner. The 2024 leaf-off ortho fixes
// the paved outlines, interrupted paths and asymmetrical vegetable boxes.
// The black loop fence, clipped hedge, white screens, buff arched panels
// and topiary follow Isabel Amos's photos (ACO TOBuilt 10841).
import { B, v, M, pole, rod, plate, tri, quad, place, segment } from '../park-east/common.js';
import { block } from '../../../../engine/geometry/context.js';
import { Dice } from '../design.js';

const ash=new M(0xad9a8e,.0214), bedding=new M(0x8e786a,.0214), joint=new M(0x7c6f65,.24);
const iron=new M(0x242625,.412), zinc=new M(0x828c8d,.488), limestone=new M(0xd2c6ac,.0212);
const bark=new M(0x574133,.0217), cedar=new M(0x76563e,.0218), wood=new M(0xb28764,.0218);
const whitePanel=new M(0xc9d4cb,.237), shadow=new M(0x393a37,.217), graphite=new M(0x474f55,.355);
const floor=.149;
const pt=(x,d,z=floor)=>v(x,-d,z);
function box(a,d,z,b,e,h,m) { B(a,-d,z,b,-e,h,m); }
// The coarse paving base reaches below the southern lawn datum. Its sides
// close the paving at both the turf and the sloping public edge.
// Intersect each row of paving joints with the actual courtyard
// outline, leaving the tapered flower beds and door aprons untouched.
function joints(points) {
  const D=points.map(([,d])=>d),low=Math.min(...D),high=Math.max(...D);
  const at=d=>{
    const ends=[];
    for(let i=0;i<points.length;i++){
      const [x,a]=points[i],[y,b]=points[(i+1)%points.length];
      if((a>d)===(b>d))continue;
      ends.push(x+(y-x)*(d-a)/(b-a));
    }
    return ends.sort((a,b)=>a-b);
  };
  const line=(x,d,u,t)=>quad(pt(x,d,.151),pt(x,t,.151),pt(u,t,.151),pt(u,d,.151),joint);
  for(let row=0,d=low+.174;d<high;row++,d+=.482) {
    const ends=at(d),next=at(d+.481);
    for(let j=0;j<ends.length;j+=2) {
      const a=ends[j]+.011,b=ends[j+1]-.011;
      if(b-a<.06)continue;
      line(a,d,b,d+.009);
      if(next.length!==ends.length)continue;
      const start=Math.max(a,next[j]+.013),stop=Math.min(b,next[j+1]-.014);
      let x=Math.ceil((start-(row%2)*.462)/.924)*.924+(row%2)*.462;
      for(;x<stop-.009;x+=.924)line(x,d+.009,x+.009,d+.482);
    }
  }
}
function pave(points,m=ash,z=floor) {
  const p=points.map(([u,d])=>[u,-d]);
  plate(p,z,m);
  if(m===ash && points[0][1]<0)joints(points);
  for(let i=0;i<p.length;i++){
    const [x,y]=p[i], [a,b]=p[(i+1)%p.length];
    if(Math.hypot(a-x,b-y)<.001)continue;
    quad(v(x,y,.03),v(x,y,z),v(a,b,z),v(a,b,.03),bedding);
  }
}
const tones=[0x384d25,0x607637,0x485e29,0x536433,0x6c7937,0x425331].map(c=>new M(c,.172));
const dark=[0x1b3724,0x314724,0x24412a,0x3e5628].map(c=>new M(c,.201));
const bloom=[0xded5b8,0xfcf3e4,0xe6d1ca,0xb3a696].map(c=>new M(c,.24));
function crown(dice,u,d,z,w,h,colors=tones,spire=false) {
  const offset=dice.sample(0,5);
  const rings=[];
  for(const [r,level] of (spire?[[.81,.04],[1,.25],[.56,.63],[.21,.91]]:[[.67,.049],[1,.417],[.708,.814]])){
    const row=[];
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4+offset+.19*level;
      const k=w*r*dice.sample(.82,1.13);
      row.push(pt(u+k*Math.cos(a),d-k*Math.sin(a),z+h*(level+dice.sample(-.069,.061))));
    }
    rings.push(row);
  }
  const top=pt(u+.071*w,d-.124*w,z+h),foot=pt(u,d,z-.012);
  for(let j=0;j<8;j++){
    const n=(j+1)%8;
    tri(foot,rings[0][n],rings[0][j],colors[0]);
    for(let i=1;i<rings.length;i++)
      quad(rings[i-1][j],rings[i-1][n],rings[i][n],rings[i][j],dice.pick(colors));
    tri(rings.at(-1)[j],rings.at(-1)[n],top,dice.pick(colors));
  }
}
// Slender, divided trunks and a loose crown are local to these small
// ornamental trees. No world vegetation samples are consumed.
function ornamental(dice,u,d,h,r,white,solid){
  const trunk=new M(0x564a3e,.0218);
  const centre=pt(u,d,.127+h*.38);
  rod(pt(u,d,.102),centre,.118,trunk,8,.075);
  solid(u-.113,d-.113,u+.113,d+.113);
  for(let j=0;j<8;j++){
    const a=j*2.421,u1=u+Math.cos(a)*r*.61,d1=d+Math.sin(a)*r*.61;
    const z=h*(.52+.25*j/7),fork=pt(u1,d1,z);
    rod(centre,fork,.048,trunk,6,.021);
    for(let k=0;k<5;k++){
      const b=k*2.436+j, x=u1+r*.287*Math.cos(b), y=d1+r*.287*Math.sin(b);
      const t=z+r*dice.sample(.107,.493);
      rod(fork,pt(x,y,t+.107),.021,trunk,5,.009);
      crown(dice,x,y,t-.178,r*dice.sample(.264,.449),r*dice.sample(.39,.59),white&&k>1?bloom:tones);
    }
  }
}
function border(dice,points,h,width) {
  for(let i=1;i<points.length;i++){
    const [x,d]=points[i-1], [a,e]=points[i], n=Math.max(1,Math.ceil(Math.hypot(a-x,e-d)/(.94*width)));
    for(let k=0;k<n;k++){
      const t=(k+.5)/n;
      const u=x+(a-x)*t,v=d+(e-d)*t;
      crown(dice,u,v,.117,width*dice.sample(.66,.977),h*dice.sample(.82,1.093));
      if(k%2===0)for(let j=0;j<9;j++){
        const b=j*2.398,g=width*.73*Math.sin(b),f=width*.62*Math.cos(b);
        const c=pt(u+g,v+f,.118+h*.41);
        const tip=pt(u+1.42*g,v+1.42*f,.119+h*dice.sample(.509,.91));
        const side=pt(.054*Math.cos(b),-.054*Math.sin(b),0);
        tri(c.add(side),c.sub(side),tip,dice.pick(tones));
      }
    }
  }
}
function bed(dice,points,plants=[]) {
  pave(points,bark,.127);
  for(const [u,d,r] of plants)crown(dice,u,d,.119,r,r*dice.sample(1.03,1.71));
}
function rail(a,d,b,e,solid,gate=false) {
  const f=segment([a,-d],[b,-e]), w=f.width;
  const n=Math.max(1,Math.round(w/.354)),t=w/n;
  for(const [z,h] of [[.231,.266],[1.162,1.209]])f.ledge(0,w,z,h,-.021,.021,iron);
  for(let i=0;i<n;i++){
    const x=t*i+t/2;
    let prev=f.at(x+.112,.252);
    for(let j=0;j<=6;j++){
      const next=f.at(x+.112*Math.cos(j*Math.PI/6),1.297+.113*Math.sin(j*Math.PI/6));
      rod(prev,next,.018,iron,5);prev=next;
    }
    rod(prev,f.at(x-.112,.252),.018,iron,5);
  }
  const posts=Math.ceil(w/1.76);
  for(let i=0;i<=posts;i++) {
    if(gate && i===0)continue;
    const x=i*w/posts;
    f.ledge(x-.036,x+.036,.106,1.448,-.036,.036,iron);
    f.ledge(x-.046,x+.046,1.413,1.457,-.046,.046,iron);
  }
  if(gate)f.ledge(.19,.414,.839,1.013,-.047,.054,zinc);
  solid(Math.min(a,b)-.039,Math.min(d,e)-.039,Math.max(a,b)+.039,Math.max(d,e)+.039);
}
function gardenBox(dice,u,d,w,length,solid) {
  for(const y of [d,d+length-.057])box(u,y,.061,u+w,y+.057,.344,cedar);
  for(const x of [u,u+w-.062])box(x,d,.061,x+.062,d+length,.344,wood);
  box(u+.046,d+.046,.069,u+w-.046,d+length-.046,.307,bark);
  for(const x of [u+.103,u+w-.103])for(const y of [d+.089,d+length-.089])
    box(x-.041,y-.041,.103,x+.041,y+.041,.374,zinc);
  for(let i=.214;i<w-.083;i+=.318)for(let j=.19;j<length-.083;j+=.3)
    crown(dice,u+i,d+j,.293,dice.sample(.114,.183),dice.sample(.111,.267));
  solid(u,d,u+w,d+length);
}
function slatted(a,d,w,solid) {
  for(const x of [a+.231,a+w-.231]){
    box(x-.037,d,.119,x+.037,d+.51,.547,iron);
    box(x-.037,d+.47,.539,x+.037,d+.539,1.023,iron);
  }
  for(let i=0;i<5;i++)box(a,d+.109*i,.521,a+w,d+.109*i+.091,.586,wood);
  for(let i=0;i<3;i++)box(a,d+.444,.648+i*.121,a+w,d+.506,.749+i*.121,cedar);
  solid(a,d,a+w,d+.517);
}
// White vertical screens and the low dark return visible
// from above. The enclosed equipment and rear grille are inferred.
function screen(x,d,w,len,solid) {
  const y=d+len, end=x+w;
  box(x,d,.12,end,y,.297,limestone);
  box(x+.082,d+.096,.284,end-.077,y-.094,1.202,graphite);
  for(let i=0;i<16;i++){
    const u=x+.13+i*(w-.24)/16;
    box(u,d+.124,1.193,u+.071,y-.442,1.249,shadow);
  }
  for(const u of [x,end-.051]){
    box(u,d,.231,u+.051,y,1.626,whitePanel);
    box(u-.023,d-.02,1.612,u+.073,y+.02,1.691,zinc);
  }
  box(x,d,.227,end,d+.063,1.883,whitePanel);
  box(x-.01,d-.041,1.869,end+.01,d+.087,1.935,zinc);
  for(let i=0;i<=18;i++){
    const u=x+.026+(w-.052)*i/18;
    box(u-.018,d-.027,.238,u+.018,d+.083,1.896,zinc);
  }
  for(let i=0;i<=4;i++){
    const u=x+i*w/4;
    box(u-.033,d-.057,.153,u+.033,d+.116,2.024,iron);
    box(u-.06,d-.074,2.018,u+.06,d+.127,2.077,zinc);
  }
  for(let i=0;i<10;i++)box(x+.131,y-.127,.359+i*.083,end-.11,y-.009,.411+i*.083,zinc);
  solid(x,d,end,y);
}
function hoop(u,d) {
  let prior=pt(u-.345,d,.14);
  for(let i=0;i<=8;i++){
    const a=Math.PI*i/8, next=pt(u-.345*Math.cos(a),d,.731+.269*Math.sin(a));
    rod(prior,next,.025,zinc,6);prior=next;
  }
  rod(prior,pt(u+.345,d,.141),.025,zinc,6);
}
// 219 College has a single entrance off the west edge, a short service
// branch to the centre wing and four east–west planting boxes in a row.
function westCourt(dice,solid) {
  pave([[7.32,-4.04],[10.64,-4.04],[10.64,.61],[13.32,1.08],[14.627,2.48],[14.59,6.2],
    [13.33,8.98],[12.583,12.83],[12.132,14.697],[9.844,18.384],[8.401,18.384],
    [4.801,12.706],[.091,12.706],[.091,9.364],[3.127,9.364],[4.794,7.53],[5.731,4.684],
    [5.499,2.252],[6.135,1.119],[7.32,.69]]);
  bed(dice,[[.189,1.057],[5.299,1.69],[5.61,4.49],[4.729,7.37],[3.031,9.23],[.187,9.23]],
    [[.941,2.429,.442],[1.869,2.369,.416],[4.299,3.226,.564],[3.148,5.559,.417],
     [1.137,6.661,.37],[3.876,7.236,.429],[.822,8.348,.377],[2.946,8.449,.329]]);
  bed(dice,[[11.92,.149],[17.242,.149],[17.262,8.166],[14.402,8.413],[14.743,5.718],[14.756,2.443]]);
  ornamental(dice,15.994,4.134,5.27,1.978,false,solid);
  border(dice,[[16.429,.671],[13.224,.896]],.493,.411);
  border(dice,[[15.924,7.946],[14.581,8.219],[13.943,8.986]],.452,.356);
  border(dice,[[4.738,13.567],[6.211,16.242],[7.823,18.839]],.537,.483);
  border(dice,[[12.941,13.282],[12.842,15.293],[10.536,18.545]],.591,.544);
  screen(6.824,7.802,5.411,4.241,solid);
  for(const x of [9.923,10.951,11.979]){
    hoop(x,5.439);solid(x-.346,5.413,x+.346,5.465);
  }
  pave([[8.401,18.384],[9.844,18.384],[9.471,39.943],[17.648,39.943],[17.648,41.429],
    [9.447,41.429],[9.354,47.375],[14.092,50.923],[14.092,52.127],[3.376,52.127],
    [3.376,47.372],[7.934,47.372]]);
  for(let j=0;j<4;j++)gardenBox(dice,4.528,35.426+2.248*j,2.554,1.298,solid);
  border(dice,[[10.039,46.701],[12.776,48.094],[14.531,50.497]],.491,.416);
  slatted(3.703,47.649,3.856,solid);
}
// 211 and 215 face one another. The walk broadens into a fork behind
// the screen. The eastern garden has two pairs of north–south boxes.
function eastCourt(dice,solid) {
  pave([[8.838,-3.975],[12.089,-3.975],[12.089,.422],[16.674,1.198],[17.283,2.21],
    [17.899,8.627],[20.427,8.627],[20.427,12.684],[15.697,12.684],[11.081,17.147],
    [9.506,17.147],[5.224,12.769],[.093,12.769],[.093,9.15],[3.107,9.15],[4.132,8.322],
    [5.108,6.251],[5.494,4.297],[5.184,2.173],[4.319,1.125],[.137,1.125],
    [.137,-.039],[5.712,-.039],[8.838,.381]]);
  bed(dice,[[.167,1.23],[4.212,1.23],[5.061,2.318],[5.381,4.233],[4.968,6.201],
    [4.049,8.178],[3.022,9.043],[.166,9.043]],
    [[1.081,2.213,.521],[3.292,2.051,.401],[1.393,5.111,.411],[1.818,6.838,.434],
     [3.11,6.497,.471],[3.121,8.022,.368],[4.427,5.512,.278],[.911,8.169,.291]]);
  bed(dice,[[12.811,-3.21],[20.318,-3.21],[20.318,8.46],[18.024,8.46],
    [17.407,2.121],[16.845,1.079],[12.402,.341]],
    [[13.23,-.612,.441],[14.641,-1.152,.462],[15.714,-.24,.392],[17.753,.753,.506],
     [18.427,3.518,.411],[19.298,1.362,.377],[18.832,5.11,.498],[19.729,7.254,.475]]);
  ornamental(dice,2.753,3.876,4.84,1.442,false,solid);
  ornamental(dice,7.26,-1.276,4.163,1.61,true,solid);
  ornamental(dice,17.508,-1.638,4.464,1.753,false,solid);
  border(dice,[[5.211,13.403],[6.449,14.951],[8.88,17.591]],.498,.441);
  border(dice,[[15.669,13.582],[14.181,15.047],[11.797,17.474]],.566,.538);
  screen(7.704,7.774,4.96,4.461,solid);
  for(const d of [3.071,4.214,5.357]){
    hoop(14.667,d);solid(14.324,d-.028,15.01,d+.028);
  }
  pave([[9.506,17.147],[11.081,17.147],[10.787,44.742],[11.419,51.736],[5.29,51.736],[9.075,44.763]]);
  for(const u of [12.14,14.38])for(const d of [38.349,42.243])gardenBox(dice,u,d,1.311,2.655,solid);
  gardenBox(dice,15.754,48.707,2.381,1.286,solid);
  border(dice,[[8.516,44.63],[7.426,46.349],[4.966,51.126]],.482,.463);
  border(dice,[[11.734,46.646],[13.047,47.111],[13.728,49.145],[12.021,50.96]],.396,.471);
  slatted(11.978,51.058,2.849,solid);
}
// Columns and the pair of open gates leave the approach from College clear.
export function courtGrounds(p,east) {
  const f=segment(p[1],p[2]),dice=new Dice(east?211215:219);
  const origin=f.at(0,0), axis=f.n;
  const solid=(a,b,c,d)=>{
    const pts=[f.at(b,0,a),f.at(b,0,c),f.at(d,0,a),f.at(d,0,c)];
    const x=pts.map(p=>p.x),y=pts.map(p=>p.y);
    block(Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y));
  };
  place(origin,axis,()=>{
    if(east)eastCourt(dice,solid);else westCourt(dice,solid);
    const [l,r,w]=east?[8.838,12.089,20.347]:[7.32,10.64,17.308];
    const d=east?.356:.619;
    // Flanking rails turn out of the middle, leaving both gates open.
    rail(.219,d,l,d,solid);
    rail(r,d,w,d,solid);
    rail(l,d,l,d+1.479,solid,true);
    rail(r,d,r,d+1.479,solid,true);
    if(!east){
      border(dice,[[.372,-.216],[6.667,-.216]],.893,.501);
      ornamental(dice,4.266,-1.581,4.162,1.581,false,solid);
    }else{
      border(dice,[[.33,-.347],[5.766,-.347]],.794,.472);
      border(dice,[[12.719,-.193],[14.277,-.193]],.771,.411);
    }
    // Longitudinal joints follow the axes of the two different trails.
    for(let j=0;j<19;j++){
      const d=(east?17.97:19.34)+j*1.46;
      const x=east?10.291-(d-17.147)*.013:9.122-(d-18.384)*.016;
      box(x-.689,d,.146,x+.689,d+.014,.151,joint);
    }
    for(const [x,d] of (east?[[.91,9.271],[.91,12.293],[19.618,9.576],[19.618,12.676]]:[[.906,9.791],[.906,12.801]])){
      pole(x,-d,.121,.611,.29,cedar,10);
      pole(x,-d,.559,.645,.334,bronzeRim,10);
      crown(dice,x,d,.632,.431,1.463,dark,true);
      solid(x-.262,d-.262,x+.262,d+.262);
    }
  });
}
const bronzeRim=new M(0x70593d,.367);
