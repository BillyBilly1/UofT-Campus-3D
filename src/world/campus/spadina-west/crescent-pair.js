// 552–554 Spadina Crescent. Toronto Harbord Village HCD II pp. 36, 47.
// The abutting masses are 137893 and 137859. The
// photographed round-headed porch belongs on the oblique street wall,
// not on the short returns looking across the neighbouring yard.
import {v,B,quad,tri,rod,span,panel,pane,wall,stone,ash,glass,oak,ink,lead,cream,
  arch,brass,concrete,iron,paint,line,grille,glow,slate,claret,sand,zinc} from '../spadina-link/detail.js';
import {furnish} from '../spadina-north/room-fittings.js';

function cutStone(l,r,y,z,h){
  const rows=Math.max(1,Math.round((h-z)/.293)),dz=(h-z)/rows;
  const count=Math.max(1,Math.round((r-l)/.654)),dx=(r-l)/count;
  panel(l,r,y+.017,z,h,lead);
  for(let j=0;j<rows;j++){
    const shift=j%2?.5:0;
    for(let i=0;i<count+shift;i++){
      const a=Math.max(l,l+(i-shift)*dx),b=Math.min(r,l+(i+1-shift)*dx);
      B(a+.008,y-.041-((i+j)%3)*.012,z+dz*j+.006,b-.008,y+.038,z+dz*(j+1)-.009,[stone,sand,concrete,sand][(i+3*j)%4]);
    }
  }
}
// The sidewalk sweeps past the two different stoop axes. The slab
// ends follow its inside edge, measured along the two stringers, with
// a short keyed overlap below the surface reveal. Tread heights stay
// tied to porchFrames in campus/crescent-houses.
function forewalk(x,no){
  const left=no===552?5.369:6.838,right=no===552?5.291:6.585;
  const n=no===552?3:4;
  const at=(s,k,z=0)=>{
    const t=k/n,end=s<0?left:right;
    return v(x+s*.778,-(1.672+(end-1.672)*t),.138+.013*t+z);
  };
  const curb=stone;
  for(let i=0;i<n;i++){
    // Walking face and recessed expansion joint. Winding is +Z.
    const h=i+1-(i===n-1?0:.012);
    for(const [a,b,m] of [[i,h,curb],[h,i+1,ash]]){
      if(a===b)continue;
      quad(at(-1,a),at(-1,b),at(1,b),at(1,a),m);
    }
    for(const s of [-1,1]){
      const a=s>0?i+1:i,b=s>0?i:i+1;
      quad(at(s,a,-.064),at(s,b,-.064),at(s,b),at(s,a),concrete);
    }
  }
  quad(at(-1,n,-.064),at(1,n,-.064),at(1,n),at(-1,n),concrete);
}
// Harbord Village, Phase 2, printed p. 36. Carved lettering on the
// right-hand stone, ivy turning the left jamb and crossing the arch of 554.
function ivy554(x) {
  const points=[[-.951,1.749],[-.944,2.542],[-.821,3.191],[-.563,3.553],[-.192,3.706],[.377,3.629],[.632,3.437]];
  const at=([dx,h])=>v(x+dx,-.79,h);
  for(let j=1;j<points.length;j++){
    const start=at(points[j-1]),end=at(points[j]);
    rod(start,end,.014,paint.bronze,4);
    for(let k=0;k<5;k++){
      const a=start.add(end.sub(start).scale(k*.2));
      for(const s of [-1,1]){
        const mid=a.add(v(.119*s,-.039,.044));
        const b=mid.add(v(-.084,-.018,-.052)),c=mid.add(v(.084,-.018,-.052));
        const foot=mid.add(v(.033*s,-.016,-.164));
        tri(b,c,mid.add(v(.025,-.016,.079)),paint.bottle);
        tri(c,b,foot,paint.spruce);
        tri(a,b.add(v(-.09,0,.04)),mid,paint.bottle);
      }
    }
  }
}
function upperArch(x) {
  const point=(i,d)=>v(x+.49*Math.cos(i*Math.PI/14),d,6.283+.49*Math.sin(i*Math.PI/14));
  for(let i=0;i<14;i++){
    const a=point(i,0),b=point(i+1,0);
    quad(b,a,v(a.x,0,7.11),v(b.x,0,7.11),wall.rust);
    quad(a,b,point(i+1,.951),point(i,.951),claret);
    tri(v(x,.157,6.281),point(i,.157),point(i+1,.157),glass);
    rod(point(i,.076),point(i+1,.076),.034,oak,5);
  }
  B(x-.49,.096,6.263,x+.49,.97,6.302,oak);
  panel(x-.49,x+.49,.937,6.272,6.804,lead);
  arch(x,-.02,6.283,.49,.136,.094,wall.ox);
}
function stoneDoor(x,no){
  forewalk(x,no);
  const l=x-.79,r=x+.79;
  B(l,-.517,.117,r,.629,.934,ash);
  for(let i=0;i<5;i++)B(l,-1.702+.242*i,.115,r,-1.448+.242*i,.281+.16*i,stone);
  for(const p of [l,r]){
    B(p-.093,-.564,.914,p+.091,.474,2.849,wall.ox);
    cutStone(p-.207,p+.203,-.612,.156,2.767);
    B(p-.237,-.776,2.68,p+.236,-.374,2.796,sand);
    rod(v(p,-1.631,1.188),v(p,-.621,1.866),.033,iron,7);
    for(let j=0;j<5;j++)B(p-.016,-1.637+j*.215,.266+.146*j,p+.019,-1.602+j*.215,1.189+.142*j,iron);
  }
  arch(x,-.586,2.758,.723,.228,.102,wall.ox,24);
  const at=(j,y)=>v(x+.723*Math.cos(Math.PI*j/18),y,2.758+.723*Math.sin(Math.PI*j/18));
  for(let j=0;j<18;j++){
    const a=at(j,-.59),b=at(j+1,-.59);
    quad(b,a,v(a.x,a.y,3.913),v(b.x,b.y,3.913),wall.rust);
    quad(a,b,at(j+1,.273),at(j,.273),claret);
  }
  // Solid spandrel returns, soffit and the inset glazed leaf. The
  // back wall belongs in the vestibule rather than just behind glass.
  for(const p of [x-.813,x+.813])B(p-.091,-.59,2.768,p+.091,.039,3.814,wall.rust);
  B(l,-.592,3.653,r,.445,3.806,wall.rust);
  B(l,.263,2.871,r,.391,3.722,oak);
  B(l,.171,.901,r,.298,1.779,oak);
  for(const p of [x-.632,x+.632])B(p-.15,.138,.91,p+.15,.327,2.895,oak);
  B(l,.276,.822,r,2.683,.934,stone);
  B(l,.278,3.127,r,2.683,3.314,cream);
  for(const p of [l,r])B(p-.043,.204,.929,p+.043,2.721,3.213,sand);
  panel(l,r,2.663,.915,3.29,claret);
  B(x-.344,2.539,.922,x+.384,2.661,2.996,oak);
  for(let j=0;j<4;j++)B(l+.036,1.147+j*.271,.921,x+.146,1.427+j*.271,1.101+j*.167,ash);
  B(x+.112,1.151,3.089,x+.381,1.437,3.154,glow);
  const colour=no===554?paint.bottle:paint.maroon;
  for(const p of [x-.564,x+.564])B(p-.056,.023,.883,p+.058,.35,3.168,colour);
  for(const z of [.967,1.689,2.84])B(x-.537,.022,z,x+.536,.26,z+.102,colour);
  panel(x-.49,x+.49,.114,1.783,2.857,glass);
  for(const p of [x-.398,x+.398])B(p-.018,.087,1.778,p+.016,.129,2.842,brass);
  B(x+.391,-.038,1.658,x+.467,.157,1.922,brass);
  if(no===554){
    B(r-.201,-.703,1.982,r+.197,-.622,2.252,stone);
    B(r-.165,-.728,2.012,r+.168,-.682,2.218,cream);
    line('554',r,-.742,2.059,.293,.119,lead);
    for(const s of [-1,1]){
      const u=x+.79*s;
      B(u-.203,-.693,2.448,u+.201,-.629,2.697,concrete);
      for(const dx of [-.121,0,.121]){
        const a=v(u+dx,-.691,2.568);
        rod(a,a.add(v(0,-.046,0)),.058,sand,6,.027);
      }
    }
    ivy554(x);
  }else{
    B(r-.196,-.704,2.195,r+.196,-.627,2.399,ink);
    line('552',r,-.714,2.236,.348,.129,cream);
  }
  B(l-.184,-.769,1.552,l+.152,-.657,1.816,lead);
  B(l-.133,-.781,1.747,l+.118,-.735,1.773,ink);
  B(x-.194,-.258,3.283,x+.191,-.168,3.332,glow);
}
function gable(x,y,b,r,top) {
  const p=v(x-r,y,b),q=v(x+r,y,b),peak=v(x,y,top);
  tri(p,q,peak,wall.rust);
  const back=v(0,5.416,0);
  for(const [a,d] of [[p,peak],[peak,q]]){
    quad(a,d,d.add(back),a.add(back),slate);
    rod(a,d,.131,lead,5);
    rod(a.add(v(0,-.131,-.094)),d.add(v(0,-.131,-.094)),.061,oak,6);
    for(let j=0;j<16;j++) {
      const u=a.add(d.sub(a).scale((j+.5)/16));
      rod(u.add(v(0,-.091,-.14)),u.add(v(0,-.091,-.27)),.045,sand,4);
    }
  }
  for(let i=-1;i<2;i++){
    const c=x+i*.557;
    B(c-.263,y-.083,b+.31,c+.263,y-.007,b+1.316,oak);
    panel(c-.206,c+.205,y-.096,b+.38,b+1.229,glass);
    B(c-.226,y-.129,b+.937,c+.228,y-.091,b+.993,oak);
  }
  B(x-.981,y-.16,b+.243,x+.981,y+.024,b+.358,stone);
}
function projecting(a,b,h,house){
  const x=(a+b)*.5;
  B(a,-.881,.136,b,.15,.808,stone);
  cutStone(a,b,-.869,.806,1.411);
  for(let k=0;k<2;k++){
    const z=k?4.62:1.411,t=k?6.351:3.046;
    const l=x-1.146,r=x+1.146;
    if(!k){
      cutStone(a,l,-.857,z,3.816);cutStone(r,b,-.857,z,3.816);
      cutStone(l,r,-.857,t,3.816);
    }else{
      panel(a,b,-.874,3.812,z,wall.rust);
      panel(a,l,-.874,z,7.168,wall.rust);panel(r,b,-.874,z,7.168,wall.rust);
      panel(l,r,-.874,t,7.168,wall.rust);
    }
    pane(l,r,z,t,3,oak,-.903,k,1.85,.679);
    const d=.63*(r-l)+.32;
    furnish(house===552?(k?'V':'B'):(k?'L':'N'),l,r,-.903,z,t,d);
    B(l+.027,-.729,z+.018,r-.024,-.558,z+.087,oak);
    for(const q of [l+.19,r-.191]){
      B(q-.016,-.823,z+.213,q+.017,-.709,z+.391,brass);
      B(q-.059,-.834,z+.317,q+.061,-.81,z+.357,brass);
    }
    B(l-.119,-1.082,z-.115,r+.113,-.811,z+.003,sand);
    B(l-.19,-1.034,t,r+.186,-.812,t+.196,k?wall.ox:stone);
    for(let j=0;j<11;j++)B(l+j*.21,-.902,t-.427,l+j*.21+.024,-.849,t-.081,oak);
  }
  for(const z of [3.653,3.89,6.976])B(a-.076,-1.133,z,b+.072,.009,z+.144,sand);
  for(const p of [a,b])B(p-.08,-.921,.114,p+.081,.017,7.114,wall.rust);
  gable(x,-1.139,7.11,(b-a)/2+.041,h);
}
function portico(w,h,no){
  const x=w*.5;
  stoneDoor(x,no);
  panel(0,x-.795,0,.137,3.814,wall.ox);panel(x+.795,w,0,.131,3.814,wall.ox);
  panel(0,w,0,3.776,4.62,wall.rust);
  panel(0,x-.49,0,4.62,7.11,wall.rust);panel(x+.49,w,0,4.62,7.11,wall.rust);
  pane(x-.49,x+.49,4.62,6.284,1,oak,0,no,1.113,.589);
  upperArch(x);
  B(x-.608,-.193,4.536,x+.611,.033,4.63,sand);
  B(0,-.753,3.737,w,.135,3.931,stone);
  B(0,-.149,7.09,w,1.078,h,slate);
  for(let t=7.129;t<h-.041;t+=.237)B(0,-.174,t,w,.02,t+.03,lead);
}
export function crescentPair(f,id,i,z,h){
  if(id===137859&&i!==4&&i!==6)return false;
  if(z>.15||f.width<2.65)return false;
  const a=f.at(f.width,0),b=f.at(0,0);
  span([a.x,a.y],[b.x,b.y],w=>{
    // The 15 m NE edge of 137893 is a party wall. Its exposed jamb
    // and projecting bay are on separate SE segments facing the track.
    if(id===137859)return i===4?projecting(0,w,h):portico(w,h,554);
    if(i===11)return portico(w,h,552);
    if(i===13)return projecting(0,w,h,552);
    if(i===8)return panel(0,w,0,.109,h,wall.rust);
    const n=w>6?2:1;
    for(let j=0;j<n;j++){
      const l=j*w/n,r=l+w/n,x=(l+r)/2;
      const d=i===13?.68:.486;
      const y=i===13?1.456:1.903;
      cutStone(l,r,-.011,.141,.902);
      for(let k=0;k<3;k++){
        const s=.9+k*(h-.9)/3,t=s+(h-.9)/3;
        if(!k&&i===11){
          panel(l,r,0,s,t,wall.rust);grille(l+.423,r-.446,-.159,1.378,2.147,lead);
          continue;
        }
        const head=t-.563,foot=k?s+.623:y;
        panel(l,x-d,0,s,t,wall.rust);panel(x+d,r,0,s,t,wall.rust);
        panel(x-d,x+d,0,s,foot,wall.rust);panel(x-d,x+d,0,head,t,wall.rust);
        pane(x-d,x+d,foot,head,i===13?2:1,oak,.049,i+k,1.4,.65);
        B(x-d-.106,-.192,foot-.127,x+d+.106,.119,foot,stone);
        for(let v=0;v<9;v++)B(x-d-.098+v*(d+.099)*2/9,-.073,head,x-d-.098+(v+.93)*(d+.099)*2/9,.039,head+.238,wall.ox);
      }
    }
    if(i===13||i===14||i===11){
      rod(v(.174,-.144,.61),v(.174,-.144,h),.071,lead,9);
      for(const t of [.972,2.719,4.052,6.171,8.716])B(.083,-.22,t,.257,.033,t+.063,iron);
      B(.081,-.261,.481,1.27,-.046,1.028,zinc);
      for(let k=0;k<3;k++){
        const u=.303+.314*k;
        rod(v(u,-.224,.804),v(u,-.329,.804),.102,lead,9);
        rod(v(u,-.318,.804),v(u,-.348,.804),.091,cream,10);
        rod(v(u,-.179,.245),v(u,-.179,.559),.023,lead,6);
      }
    }
  });
  return true;
}
