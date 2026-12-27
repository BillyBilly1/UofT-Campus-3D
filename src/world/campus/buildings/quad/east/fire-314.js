import { roofSlate } from '../../../../../engine/materials/masonry.js';
// 12 Grosvenor. The apparatus room and the returning house have separate
// eaves and pitches. T139486 and 139491 cut ACROSS that roof junction.
// The lower T139494 yard range is behind them and has a flat roof.
import {
  M, B, X, Y, Z, v, place, span, group, panel, rod, face, tri, quad, mix, glazing,
  iron, zinc, oak, cream, charcoal, chalk, lead, ash, brass, grille, emitter, lamp,
} from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { coping, cooler, exhaust, silver } from './assembly.js';

const wall=new M(0x865744,0.0215), soldier=new M(0x634339,0.0215), dash=new M(0xd4b89d,0.0212);
const timber=new M(0xeee7d2,0.0218), slate=new M(0x414044,roofSlate), flashing=new M(0x566062,0.411);
const engine=new M(0xb71621,0.341), ruby=new M(0x941422,0.28), shade=new M(0x4f3836,0.37921);
const blue=new M(0x244676,0.344), stone=new M(0xb8a791,0.0216), paint=new M(0x292729,0.0218);
const trim=new M(0x533b32,0.0218), brassGlazing=new M(0xb6cbd0,-7);
const width=11.09, centre=width/2, eave=8.268, peak=12.856;

// Brick toothings around the attic and upper-floor casements. The pair of
// flanking air conditioners sit forward of the narrow lower casement bars.
function casement(x,z,w,h,ac=0,transom=false) {
  const a=x-w/2,b=x+w/2,t=z+h;
  B(a-0.139,-0.127,z-0.171,b+0.139,0.143,z,soldier);
  B(a-0.113,-0.077,z-0.213,b+0.111,0.127,z-0.162,wall);
  for(const i of [-1,1]){
    const u=x+i*(w/2+0.119);
    B(u-0.119,-0.044,z,u+0.119,0.156,t,soldier);
    for (const q of [0.146,0.64])
      B(u-0.224,-0.049,z+h*q,u+0.224,.083,z+h*(q+.143),soldier);
    B(u-i*0.141-0.041,-0.011,z,u-i*.141+.041,0.282,t,trim);
  }
  for(let i=0;i<15;i++){
    const l=a-0.22+i*(w+0.44)/15;
    B(l,-0.053,t,l+(w+0.44)/15-0.01,0.111,t+0.249,soldier);
  }
  B(a,-0.034,z,b,0.216,z+0.058,paint);
  B(a,-0.031,t-0.067,b,0.215,t,paint);
  B(x-0.047,0.075,z,x+0.047,0.247,t,paint);
  for (const g of [a+0.081,x+0.046]) {
    const r=g+w/2-0.127;
    B(g,0.107,z+0.037,r,0.216,z+0.107,paint);
    B(g,0.107,t-0.111,r,0.216,t-0.04,paint);
    for (const u of [g,r]) B(u-0.027,0.102,z+0.087,u+0.027,0.2,t-0.09,paint);
    B((g+r)*.5-.012,0.114,z+0.089,(g+r)*.5+.012,.165,t-.093,paint);
    for(const q of transom?[0.25,0.51,0.754]:[0.339,0.673])
      B(g+.012,.11,z+h*q-.014,r-.012,.17,z+h*q+(q>.7?.045:.014),paint);
    B(g+.017,.091,z+h*.49,g+.082,.126,z+h*.49+.043,brass);
  }
  panel(a,b,0.176,z,t,brassGlazing);
  panel(a,b,1.344,z,t,shade);
  face(v(a,.121,z),Y.scale(1.252),Z.scale(h),trim);
  face(v(b,.121,z),Z.scale(h),Y.scale(1.252),trim);
  face(v(a,.121,z),X.scale(w),Y.scale(1.252),ash);
  face(v(a,.121,t),Y.scale(1.252),X.scale(w),lead);
  if(ac){
    const u=x+ac*.25*w;
    B(u-.308,-.452,z+.014,u+.308,.289,z+.497,chalk);
    B(u-.249,-.47,z+.07,u+.242,-.455,z+.443,lead);
    for(let j=0;j<=8;j++)
      panel(u-.249,u+.242,-.476,z+.064+j*.045,z+.071+j*.045,iron);
    for(const s of [-1,1])for(let j=0;j<7;j++)
      face(v(u+s*.312,j*.046-.358,z+.071),Y.scale(.019),Z.scale(.34),zinc);
  }
}
function casementWall(w,first,top,windows,m) {
  let edge=0;
  for(const [x,z,span,h,ac,light] of windows) {
    const a=x-span/2,b=x+span/2;
    panel(edge,a,0,first,top,m);
    panel(a,b,0,first,z,m);
    panel(a,b,0,z+h,top,m);
    casement(x,z,span,h,ac,light);
    edge=b;
  }
  panel(edge,w,0,first,top,m);
}
function bracket(x,y,z,depth=.52) {
  if(depth<.277){ B(x-.071,y-depth,z-.109,x+.071,y+.026,z,timber); return; }
  // Segmented concave knee, topped by the board seat under the lintel.
  B(x-.087,y-depth,z-.116,x+.087,y+.058,z,timber);
  for(let i=0;i<7;i++) {
    const q=i*Math.PI/14,r=(i+1)*Math.PI/14;
    const u=depth*(1-Math.sin(q)),t=depth*(1-Math.sin(r));
    const a=v(x-.079,y-u,z-.093-.773*(1-Math.cos(q)));
    const b=v(x-.079,y-t,z-.093-.773*(1-Math.cos(r)));
    const c=v(x-.079,y+.052,b.z),d=v(x-.079,y+.052,a.z);
    quad(a,b,b.add(X.scale(.158)),a.add(X.scale(.158)),timber);
    for(const s of [0,.158])quad(...[a,b,c,d].map(p=>p.add(X.scale(s))),timber);
  }
}
function garage(x) {
  const w=3.896,l=x-w/2,r=x+w/2,y=.462;
  for(const a of [l,r]) {
    B(a-.094,-.034,.184,a+.094,y+.027,4.692,engine);
    B(a-.056,-.069,.177,a+.054,-.029,4.695,ruby);
    B(a-.039,y-.111,.221,a+.039,y+.106,4.616,iron);
  }
  panel(l,r,y+.549,3.872,4.793,shade);
  panel(l,r,y+.029,3.449,4.268,ruby);
  for(const [a,b] of [[.184,.931],[.947,1.734],[3.441,4.386]]) {
    B(l,y,a,r,y+.124,b,ruby);
    for(let i=0;i<8;i++) {
      const t=l+i*w/8;
      B(t+.025,y-.026,a+.033,t+w/8-.025,y+.016,b-.031,engine);
    }
  }
  for(let i=0;i<=8;i++){
    const a=l+i*w/8;
    B(a-.052,y-.057,.197,a+.052,y+.098,4.413,engine);
  }
  for (const z of [.231,.94,1.735,2.583,3.438,4.349])
    B(l-.011,y-.069,z-.057,r+.011,y+.096,z+.056,engine);
  for(const z of [1.814,2.673]){
    panel(l,r,y+.028,z,z+.685,glazing(-6));
    for(let i=0;i<8;i++) {
      const a=l+i*w/8+.073;
      for(const u of [a,a+w/8-.145])B(u-.014,y-.012,z,u+.014,y+.061,z+.677,ruby);
      B(a,y-.021,z+.674,a+w/8-.146,y+.081,z+.704,ruby);
    }
  }
  B(l+.094,y-.065,.176,r-.091,y+.057,.227,paint);
  for(const u of [l+.167,r-.167]) {
    for(const h of [.935,1.744]) {
      B(u-.044,y-.09,h-.064,u+.059,y-.023,h+.067,engine);
      rod(v(u-.073,y-.103,h),v(u+.07,y-.103,h),.024,ruby,6);
    }
  }
  B(l,-.022,4.397,r,y+.148,4.703,ruby);
  B(l,-.081,4.427,r,.025,4.573,wall);
  B(x-.192,-.201,4.36,x+.192,.032,4.548,lead);
  B(x-.158,-.225,4.334,x+.158,-.191,4.461,lamp);
  emitter(v(x,-.28,4.23),2.971,.633,0xffdeb2);
  // The red doors front a shared deep apparatus room. Close the side
  // surfaces behind the track but leave the paired bands of glass open.
  for(const a of [l,r])
    face(v(a,y,.203),Y.scale(7.92),Z.scale(4.21),stone);
  panel(l,r,y+7.92,.168,4.478,shade);
  B(l,y,.137,r,y+7.95,.21,ash);
  B(l,y,4.461,r,y+7.95,4.553,cream);
  for(const u of [l+.416,r-.452]) {
    B(u-.045,y,3.761,u+.049,7.973,3.824,zinc);
    B(u-.123,1.901,4.327,u+.122,5.832,4.393,lamp);
  }
}
function crest() {
  const x=centre-2.665;
  for (const [u,h] of [[0,.465],[.151,.587],[.277,.468],[.382,.649]]) {
    B(x+u,-.062,5.527,x+u+.036,-.016,5.527+h,blue);
    rod(v(x+u,-.047,5.527+h),v(x+u+.099,-.047,5.497+h),.018,blue,5);
  }
  B(x,-.059,5.482,x+.471,-.014,5.529,blue);
  for (const d of [-.016,.016])label('TORONTO',x+1.294+d,-.066,5.521,1.511,.514,blue);
  for(const d of [-.008,.008])label('Fire Station 314',x+3.813+d,-.067,5.526,3.253,.439,blue);
}
function stationFlag(){
  const base=v(centre,-.236,6.141),top=v(centre,-2.228,8.891);
  B(centre-.099,-.24,6.081,centre+.099,.079,6.345,lead);
  rod(base,top,.028,silver,8);
  rod(top,top.add(v(0,-.065,.092)),.051,brass,8,.029);
  const at=(u,t)=>top.add(v(1.405*u,.433*t+u*(.064+.109*Math.sin(7.95*u+1.18*t)),-.622*t-.267*u+.055*u*Math.cos(7.86*u)));
  for(let i=0;i<20;i++){
    const a=i/20,b=(i+1)/20;
    for(let j=0;j<4;j++){
      const p=j/4,q=(j+1)/4;
      quad(at(a,q),at(b,q),at(b,p),at(a,p),i<5||i>=15?engine:chalk);
    }
  }
  const leaf=[[0,.061],[.031,.212],[.083,.171],[.066,.417],[.134,.325],[.158,.422],[.213,.397],[.194,.561],[.229,.588],[.124,.743],[.14,.808],[.011,.791],[.009,.941]];
  for(const s of [-1,1])for(const d of [-.015,.015]){
    const p=([x,y])=>at(.5+s*x,y).add(v(0,d,0));
    for(let i=1;i<leaf.length;i++)tri(p([0,.628]),p(leaf[i-1]),p(leaf[i]),engine);
  }
}
function front() {
  const centres=[2.981,8.117];
  for(const x of centres) garage(x);
  for(const [l,r] of [[0,1.036],[4.923,6.179],[10.058,width]]){
    B(l,0,-.246,r,.583,4.755,wall);
    B(l-.011,-.019,-.246,r+.01,.47,.772,stone);
    B(l-.019,-.041,.73,r+.017,.481,.789,stone);
    for(const x of [(l+r)/2-.214,(l+r)/2+.214])bracket(x,0,4.803,.576);
    const x=(l+r)/2;
    if(l===0||r===width) {
      B(x-.153,-.067,2.322,x+.153,-.013,2.849,chalk);
      for(const h of [2.423,2.737])panel(x-.129,x+.129,-.075,h,h+.067,blue);
      for(const h of [2.543,2.594,2.643])panel(x-.091,x+.091,-.078,h,h+.021,paint);
    }else{
      B(x-.104,-.163,1.901,x+.115,0,2.247,zinc);
      B(x-.088,-.186,1.96,x+.085,-.137,2.211,cream);
      B(x-.093,-.194,1.989,x+.082,-.185,2.024,engine);
    }
  }
  B(0,-.028,4.567,width,.595,5.218,wall);
  for(const [d,z,h,m]of [[.42,4.784,.092,timber],[.532,4.87,.147,timber],[.569,5.014,.056,zinc],[.114,5.071,.091,trim]])
    B(-.093,-d,z,width+.093,.117,z+h,m);
  casementWall(width,5.174,eave,[[2.932,6.537,1.406,1.451,-1],[centre,6.537,1.411,1.451],[8.175,6.537,1.406,1.451,1]],dash);
  crest();stationFlag();
}
// The gable extends past the wall. Inner and outer faces of the verge are
// separate. The top of each short board follows the roof pitch.
function gable(w,z,h,d,n,bar,battens=true,cut=null) {
  const x=w*.5,slope=(h-z)/x;
  for(const k of [-1,1]){
    const a=v(x,-d,h),b=v(x+k*(x+d),-d,z-d*slope),c=v(x+k*x,0,z);
    const lower=Z.scale(-.271);
    quad(a,b,b.add(lower),a.add(lower),timber);
    quad(a.add(lower),b.add(lower),b.add(v(0,d,-.271)),a.add(v(0,d,-.271)),timber);
    rod(a.add(Z.scale(.034)),b.add(Z.scale(.034)),.048,flashing,5);
    if (!cut) tri(v(x,0,h),c,v(x,0,z),dash);
    else {
      const [r,b,t]=cut;
      tri(c,v(x+k*r,0,z),v(x+k*r,0,h-r*slope),dash);
      quad(v(x+k*r,0,t),v(x,0,t),v(x,0,h),v(x+k*r,0,h-r*slope),dash);
      if(k<0)panel(x-r,x+r,0,z,b,dash);
    }
  }
  if(!battens)return;
  const l=(h-bar-.178)/slope;
  B(x-l-.172,-.196,bar-.181,x+l+.171,.055,bar-.062,timber);
  B(x-l-.229,-.236,bar-.071,x+l+.223,.051,bar+.023,timber);
  B(x-l-.194,-.177,bar+.016,x+l+.182,.062,bar+.055,trim);
  for(let i=-n;i<=n;i++) {
    const u=i*l/(n+.51);
    const r=w<4?.069:.115;
    B(x+u-r,-.085,bar+.04,x+u+r,.022,h-(Math.abs(u)+r)*slope-.176,timber);
    bracket(x+u,-.01,bar-.172,.131);
  }
}
// The concave corbels under the main garage lintel are taller than the
// little gable dentils. Small corbels have just a square nib.
function rakes(){
  const d=.579, a=-d, t=12.961;
  const ridge=v(centre,a,peak),tail=v(centre,t,peak);
  const low=eave-d*(peak-eave)/centre;
  for(const s of [-1,1]) {
    const u=centre+s*(centre+d);
    const q=v(u,a,low),p=v(u,t,low);
    if(s<0)quad(q,ridge,tail,p,slate);
    else quad(ridge,q,p,tail,slate);
    B(u-.106,a,low-.197,u+.103,t,low+.039,timber);
    B(u-.117,a,low-.052,u+.119,t,low+.041,flashing);
    B(Math.min(u,centre+s*centre)-.01,0,low-.206,Math.max(u,centre+s*centre)+.018,t,low-.153,timber);
    for(let j=1;j<26;j++){
      const p=mix(q,ridge,j/26);
      face(p.add(Z.scale(.013)),Y.scale(t-a),v(-s*.041,0,.029),lead);
    }
  }
  rod(ridge,tail,.085,flashing,7);
  gable(width,eave,peak,d,3,9.029);
  span([width,12.959],[0,12.959],w=>gable(w,eave,peak,.037,0,9.029,false));
  B(0,12.72,3.811,width,12.952,eave,dash);
}
function dormer(){
  // Front pitch on the east side with short cheeks disappearing into the roof.
  span([width+.203,3.581],[width+.203,6.874],w=>{
    const z=8.194,h=9.846,depth=2.97;
    casementWall(w,6.073,z,[[w/2,6.555,1.493,1.233,1]],dash);
    gable(w,z,h,.318,2,8.276);
    const a=v(-.321,-.318,z-.315),b=v(w+.321,-.318,z-.315),p=v(w/2,-.318,h);
    const r=Y.scale(depth);
    quad(a,p,p.add(r),a.add(r),slate);
    quad(p,b,b.add(r),p.add(r),slate);
    rod(p,p.add(r),.048,flashing,6);
    for(const x of [0,w]){
      const f=v(x,0,z);
      tri(f,f.add(Y.scale(1.48)),f.add(Z.scale(-1.279)),timber);
      B(x-.067,0,6.034,x+.062,.326,8.176,timber);
    }
  });
}
const ivy=new M(0x334b23,.0212),tips=new M(0x5d762e,.0212);
function climbingIvy(){
  // One continuous vine on the SE corner and a return below the dormer.
  const shoots=[
    [[3.45,1.42],[3.74,3.78],[4.32,4.56],[4.22,5.847],[3.26,6.511],[2.96,7.535]],
    [[3.61,2.27],[2.97,4.56],[2.13,5.838],[1.81,6.903],[1.027,7.437]],
    [[3.74,3.51],[4.96,4.81],[5.56,4.214],[6.42,3.537]],
    [[2.01,6.243],[1.42,6.74],[.65,6.151],[.316,5.643]],
    [[3.47,3.672],[3.062,4.871],[2.834,6.212],[2.413,7.44]],
  ];
  for(const path of shoots){
    for(let i=0;i<path.length-1;i++){
      const a=v(path[i][0],-.161,path[i][1]),b=v(path[i+1][0],-.21,path[i+1][1]);
      rod(a,b,.057,oak,5,.025);
      const d=b.sub(a).unit(),cross=v(d.z,0,-d.x);
      for(let j=0;j<7;j++){
        const t=mix(a,b,j/7), tip=t.add(cross.scale(j%2?.41:-.43)).add(v(.024,-.061,.151));
        const out=tip.add(v(.044,-.06,.122));
        const l=tip.sub(d.scale(.158)),r=tip.add(d.scale(.164));
        quad(t,l,out,r,ivy);
        tri(t.add(v(.013,-.031,.021)),tip,out,tips);
        // Serrated leaf clusters close up around the downspout.
        for (const edge of [l,tip,r]){
          const centre=edge.add(v(0,-.076,0)),u=centre.sub(t).unit();
          const flank=v(-u.z,0,u.x).scale(.108);
          const bottom=centre.add(v(-.071,-.034,-.207));
          const middle=centre.add(v(0,-.062,-.084));
          tri(centre,centre.add(flank),middle,tips);
          tri(centre,centre.sub(flank),middle,ivy);
          tri(bottom,middle,centre.add(flank),ivy);
          tri(bottom,centre.sub(flank),middle,tips);
        }
      }
    }
  }
}
function sideWalls() {
  span([width,0],[width,12.978],w=>{
    casementWall(w,.728,5.161,[[1.198,1.487,1.369,2.241,0,true],[4.933,1.487,1.413,2.241,0,true]],wall);
    B(0,0,-.226,w,.198,.772,stone);
    panel(0,3.588,0,5.161,eave,dash);
    panel(3.588,6.87,0,5.161,6.073,dash);
    panel(6.87,w,0,5.161,eave,dash);
    B(0,-.053,5.081,w,.123,5.194,soldier);
    B(.052,-.045,4.968,6.977,.081,5.067,trim);
    rod(v(3.292,-.164,.284),v(3.292,-.164,7.415),.069,flashing,7);
    rod(v(3.292,-.164,7.415),v(3.292,-.582,7.708),.069,flashing,7);
    climbingIvy();
  });
  span([0,12.962],[0,0],w=>{
    B(0,0,-.331,w,.277,.794,stone);
    casementWall(w,.794,5.146,[[7.707,1.384,1.293,2.249,0,true],[11.317,1.384,1.293,2.249,0,true]],wall);
    casementWall(w,5.146,eave,[[7.683,6.172,1.301,1.147],[11.314,6.172,1.301,1.147]],dash);
    B(0,-.089,5.074,w,.16,5.147,soldier);
    rod(v(8.648,-.113,.197),v(8.648,-.113,7.517),.058,flashing,7);
    rod(v(8.648,-.113,7.517),v(8.648,-.567,7.781),.058,flashing,7);
  });
}
function house(){
  // The eastern cross-gable oversails an open porch and a dark semi-hexagonal
  // bay. Its south face is set back from the fire doors by a whole vehicle.
  const x=14.013, y=7.447, t=19.313, ridge=(y+t)/2;
  const z=4.054,h=10.689,d=.413,r=.704;
  const a=v(-.898,y-d,z-.464),b=v(x+r,y-d,z-.464);
  const c=v(x+r,t+d,z-.464),e=v(-.898,t+d,z-.464);
  const u=v(-.898,ridge,h),s=v(x+r,ridge,h);
  quad(a,b,s,u,slate);
  quad(u,s,c,e,slate);
  rod(u,s,.08,flashing,6);
  for(let j=1;j<38;j++){
    const p=mix(a,u,j/38),q=mix(e,u,j/38);
    face(p.add(Z.scale(.009)),X.scale(x+r+.898),v(0,.038,.041),lead);
    face(q.add(Z.scale(.009)),X.scale(x+r+.898),v(0,-.038,.041),lead);
  }
  span([-.792,t],[-.792,y],w=>gable(w,z,h,.126,0,8.141,false));
  B(width-.45,y-d-.081,3.451,x+r+.018,y-d+.079,3.613,timber);
  B(width-.45,y-d-.104,3.521,x+r+.036,y-d+.098,3.611,flashing);
  B(5.367,t+d-.094,3.463,x+r+.011,t+d+.094,3.611,flashing);
  B(11.072,y,.076,x+.135,11.149,.341,stone);
  for(const v of [11.224,13.771]) {
    B(v-.153,y-.129,.213,v+.159,y+.169,3.792,timber);
    B(v-.207,y-.184,.198,v+.201,y+.181,.763,timber);
    B(v-.187,y-.171,3.189,v+.177,y+.165,3.419,timber);
  }
  B(11.183,y-.164,3.248,x+.074,y+.196,3.831,timber);
  B(11.181,y-.015,3.641,x+.036,11.427,3.812,timber);
  for(const side of [-1,1]) {
    const q=12.496+side*1.143;
    const r=v(q,y-.087,2.631);
    tri(r,r.add(v(-side*.569,0,.637)),r.add(Z.scale(.638)),timber);
  }
  B(11.081,11.044,.169,x,11.381,3.79,wall);
  B(11.642,10.885,.339,12.914,11.064,2.814,paint);
  B(11.762,10.861,.376,12.791,10.906,2.754,trim);
  panel(11.873,12.683,10.861,1.375,2.612,glazing(-7));
  for (const j of [12.09,12.373,12.57])B(j,10.839,1.371,j+.02,10.874,2.611,trim);
  B(11.78,10.777,1.392,11.997,10.864,1.434,brass);
  B(11.874,10.032,3.599,12.659,10.194,3.662,lamp);
  emitter(v(12.374,9.566,3.324),3.087,.717,0xffdfae);
  span([x,y],[x,t],w=>{
    gable(w,z,h,r,3,8.022,true,[.76,5.451,7.005]);
    B(0,-.072,3.475,w,.337,z+.009,timber);
    for(let i=0;i<=7;i++)bracket(.277+i*(w-.557)/7,0,3.498,.22);
    B(0,.009,.358,3.742,.149,1.183,wall);
    B(-.011,-.024,1.143,3.791,.211,1.286,stone);
    B(3.532,.029,.199,4.237,.316,3.636,wall);
    B(7.687,.029,.199,w,.316,3.636,wall);
    B(4.219,.029,3.212,7.701,.316,3.636,wall);
    panel(4.153,7.718,1.92,.589,3.361,shade);
    for(const x of [4.153,7.718])face(v(x,.017,.803),Y.scale(1.904),Z.scale(2.631),trim);
    B(4.197,-.044,.641,7.705,1.911,1.143,stone);
    B(4.218,.161,2.994,7.716,1.939,3.174,trim);
    B(3.618,.011,.168,w,.306,.725,stone);
    for(const q of [.164,3.429])B(q-.138,-.047,1.281,q+.099,.248,3.557,timber);

    // Brick cheek built up to the single side casement in the plaster gable.
    casement(w/2,5.451,1.521,1.554);
    for(const a of [3.536,4.068,7.901,8.334])B(a,-.13,3.983,a+.092,.011,6.977-Math.abs(a-5.9)*.19,timber);
    const edge=[[4.217,0],[4.952,-.876],[7.001,-.876],[7.711,0]];
    for(let i=0;i<3;i++)span(edge[i],edge[i+1],t=>{
      B(0,.002,.331,t,.144,1.076,wall);
      B(-.051,-.069,1.036,t+.054,.129,1.149,stone);
      panel(0,t,.073,1.147,3.028,glazing(-7));
      B(-.066,-.059,1.143,.059,.18,3.079,paint);
      B(t-.052,-.053,1.14,t+.077,.183,3.076,paint);
      B(0,-.041,2.566,t,.159,2.666,paint);
      B(0,-.092,3.007,t,.238,3.179,trim);
      if(i===1)for(const x of [t/3,t*2/3]) B(x-.041,-.057,1.091,x+.041,.092,3.14,paint);
    });
    quad(v(4.111,-.031,3.381),v(4.883,-1.029,3.167),v(7.055,-1.033,3.167),v(7.804,-.012,3.38),slate);
  });
  for (const [l,r] of [[-.78,0],[11.008,11.798]]) {
    B(l,y+3.661,.1,r,t,3.989,wall);
    // Fill the cheeks behind the lower plane.
    span([r,t],[l,t],w=>panel(0,w,.012,3.907,4.129,wall));
  }
  // Central stack has distinct corbel courses, glazed flue caps and stepped
  // lead aprons. Its hearth is near the valley between the two roofs.
  B(10.296,10.573,7.519,11.233,11.579,12.406,wall);
  for(const a of [11.98,12.123,12.366])B(10.204,10.508,a,11.316,11.64,a+.103,soldier);
  B(10.134,10.431,12.446,11.388,11.713,12.561,stone);
  for(const q of [10.766,11.271]){
    B(10.531,q-.167,12.563,10.979,q+.161,12.811,wall);
    B(10.51,q-.182,12.767,11.002,q+.177,12.847,soldier);
    B(10.556,q-.133,12.846,10.953,q+.142,12.854,charcoal);
  }
  B(10.199,10.436,8.394,11.325,11.719,8.758,flashing);
}
function rear(){
  const p=[[-.944,19.311],[14.014,19.311],[13.005,36.389],[-1.165,35.713]];
  for(let j=1;j<4;j++)span(p[j],p[(j+1)%4],w=>{
    B(0,0,-.184,w,.24,.649,stone);
    if(j===1){
      casementWall(w,.641,4.079,[[1.714,1.342,1.309,1.844],[5.895,1.342,1.321,1.844],[13.32,1.342,1.109,1.833]],wall);
      B(8.514,-.097,.209,9.751,.016,2.721,trim);
      panel(8.593,9.667,-.114,.292,2.627,paint);
      panel(8.741,9.491,-.124,1.286,2.472,brassGlazing);
      B(8.188,-.389,2.714,10.087,.107,2.847,stone);
      B(9.457,-.219,1.283,9.653,-.099,1.328,brass);
    }else if(j===2){
      casementWall(w,.644,4.074,[[2.337,1.441,1.567,1.618],[5.837,1.441,1.566,1.618]],wall);
      grille(9.181,11.799,-.088,2.075,3.48,iron);
      B(8.522,-.161,.197,10.326,.106,1.804,zinc);
    }else panel(0,w,0,.644,4.091,wall);
    for(const x of [.388,w-.397])rod(v(x,-.092,.263),v(x,-.092,4.14),.052,flashing,7);
    B(0,-.038,3.755,w,.185,3.933,soldier);
  });
  coping(p,4.085,wall,new M(0x5a5350,.0219),.184);
  cooler(4.181,23.894,4.091,3.809,4.673,1.237,1);
  cooler(8.977,24.564,4.091,1.414,4.749,.917,2);
  for(const [x,y,r,h]of [[1.435,31.274,.287,.981],[8.466,29.779,.176,.524],[10.933,30.488,.221,.576]])
    exhaust(x,y,4.094,r,h);
}
export function fireHall(){
  group('Grosvenor St / 12 Toronto Fire Station 314 • engine bays, house and yard');
  place(v(1493.85,-195.82),v(1,-.0171).unit(),()=>{
    front();sideWalls();rakes();dormer();house();rear();
    const apron=new M(0xb5b1ab,.0214);
    B(-.452,-12.517,.071,14.898,.486,.318,apron);
    for(let y=-11.746;y<-.09;y+=2.857)
      face(v(-.438,y,.321),X.scale(15.317),Y.scale(.021),ash);
    for(let x=.073;x<14.85;x+=2.751)
      face(v(x,-12.483,.322),X.scale(.022),Y.scale(12.466),ash);
    for(const x of [2.977,8.117]){
      B(x-1.911,-.874,.318,x+1.906,-.491,.326,lead);
      for(let i=0;i<35;i++){
        const u=x-1.891+i*.11;
        B(u,-.833,.323,u+.036,-.538,.339,zinc);
      }
    }
  });
}
