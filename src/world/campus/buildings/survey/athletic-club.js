// Toronto Athletic Club, 149 College. The 5.90 m survey return is the
// low rear annex, not the eaves of the five-storey building. See PB33.5,
// plates 2–3. Heights above the measured plan are photographic estimates.
import { M, group, rod, quad, tri, v, B, plate, segment, letters, bronze, reveal, fence } from '../park-east/common.js';
import { glazing,upperPane } from '../interiors.js';
import { doorAxis, landing, riser, tread, flightEdge } from '../../../../simulation/campus/college-south.js';

const buff=new M(0xc39f77,.0215), burn=new M(0xad7c59,.0215), sandstone=new M(0xc89674,.0216);
const cut=new M(0xd5b18d,.0216), joint=new M(0x956c52,.0214), iron=new M(0x463d38,.39);
const copper=new M(0x4b867a,.36), seam=new M(0x325b53,.48), slate=new M(0x4c525e,.29);
const pane=glazing(upperPane), dark=new M(0x292327,.178);
const levels=[-.22,3.14,7.69,11.46,15.31,18.77];
const ax=(f,c,z,r,i,n,d)=>f.at(c-r*Math.cos(i*Math.PI/n),z+r*Math.sin(i*Math.PI/n),d);
function archivolt(f,c,r,z,cap,wall,portal=false,blind=false) {
  const n=portal?22:12, w=portal?.316:.135, recess=portal?-1.194:-.194;
  for(let j=0;j<n;j++){
    const pt=(i,dr=0,d=0)=>ax(f,c,z,r+dr,i,n,d);
    const a=pt(j),b=pt(j+1);
    const top=i=>f.at(c-r*Math.cos(i*Math.PI/n),cap,0);
    quad(b,a,top(j),top(j+1),wall);
    quad(a,b,pt(j+1,0,recess),pt(j,0,recess),joint);
    tri(pt(j+1,0,recess),pt(j,0,recess),f.at(c,z,recess),blind?burn:pane);
    if(!blind)tri(pt(j+1,0,recess-.36),pt(j,0,recess-.36),f.at(c,z,recess-.36),dark);
    const k=portal?.194:.079;
    for(const [l,u,d] of [[0,w,k],[w,w+.069,k+.063]]) {
      const l0=pt(j,l,d),l1=pt(j+1,l,d),u0=pt(j,u,d),u1=pt(j+1,u,d);
      quad(l1,l0,u0,u1,l || j%3===1?cut:sandstone);
      quad(pt(j,l,-.005),pt(j+1,l,-.005),l1,l0,joint);
      quad(u0,u1,pt(j+1,u,0),pt(j,u,0),buff);
      if(!l)rod(l0,u0,.009,joint,4);
    }
    if(portal && j%4===1) rod(f.at(c,z,recess+.03),pt(j,0,recess+.03),.027,bronze,5);
  }
}
// Each opening removes the corresponding masonry, including the tympanum.
// Stations are measured west to east on College, north to south in the lane.
function band(f,lo,hi,row=[],wall=buff) {
  const w=f.width;
  let x=0;
  for(const [c,width,sill,head,type=''] of row) {
    const a=c-width/2,b=c+width/2,portal=type==='door', blind=type==='blind';
    if(a<x-.002||b>w+.002)throw Error('Athletic Club overlapping stones at '+c+' / '+w);
    f.panel(x,a,lo,hi,0,wall);
    f.panel(a,b,lo,sill,0,wall);
    if(type==='arch'||portal||blind)archivolt(f,c,width/2,head,hi,wall,portal,blind);
    else f.panel(a,b,head,hi,0,wall);
    if(blind)f.panel(a,b,sill,head,-.048,burn);
    else reveal(f,a,b,sill,head,{plane:portal?-1.194:-.194,frame:bronze,depth:portal?1.77:.839,
      divisions:width>1.54?2:1,transom:portal?.784:.68,blind:!portal});
    if(portal){
      for(const p of [a,b]){
        f.ledge(p-.129,p+.129,sill,head,-.037,.249,sandstone);
        for(const [t,d] of [[sill,.233],[sill+.2,.181],[head-.18,.218],[head-.081,.285]])
          f.ledge(p-d,p+d,t,t+.094,-.068,d+.074,cut);
      }
      for(const s of [-1,1]) {
        f.ledge(c+s*.167-.018,c+s*.167+.018,sill+.72,sill+1.098,-1.197,-1.058,cut);
        f.ledge(c+s*.54-.451,c+s*.54+.451,sill+.045,sill+.64,-1.175,-1.126,bronze);
      }
    }else{
      f.ledge(a-.089,b+.089,sill-.135,sill-.02,-.101,.124,cut);
      for(const p of [a,b])f.ledge(p-.061,p+.061,sill-.011,head,-.096,.048,sandstone);
      if(!type)f.ledge(a-.13,b+.13,head,head+.168,-.019,.074,cut);
    }
    x=b;
  }
  f.panel(x,w,lo,hi,0,wall);
}
function courses(f) {
  const w=f.width;
  for(const z of [.355,3.14,7.69,11.46,15.31,18.77]){
    f.ledge(-.023,w+.023,z-.254,z-.082,-.022,.139,sandstone);
    f.ledge(-.058,w+.058,z-.094,z+.013,-.042,.214,cut);
  }
  for(let j=0;j<w;j+=.338)f.ledge(j,j+.176,18.325,18.557,-.017,.154,burn);
  f.ledge(-.083,w+.083,18.765,18.88,-.09,.274,seam);
}
function gable(f,c,r,base,peak,deep,shared=0) {
  const a=f.at(c-r,base), b=f.at(c+r,base), h=f.at(c,peak);
  tri(b,a,h,buff);
  const offset=f.n.scale(-deep);
  // The two slate pitches have opposite winding at the ridge.
  // Close the rake at the uphill end, where it stands above the hip.
  const A=a.add(offset), H=h.add(offset), D=b.add(offset);
  quad(a,A,H,h,slate);
  quad(b,h,H,D,slate);
  tri(A,D,H,slate);
  const foot=18.748, inset=Math.min(r,f.width/2);
  const l=f.at(c-inset,foot), t=f.at(c+inset,foot);
  const left=f.at(c-inset,base),right=f.at(c+inset,base);
  quad(l.add(offset),t.add(offset),right.add(offset),left.add(offset),slate);
  for(const p of [a,b]){
    const side=p===a?-1:1;
    if(side!==shared){
      // At the twin loggia the adjacent cheeks occupy the same
      // plane. Only the two outer cheeks are exposed.
      const u=p===a?l:t, v=p===a?left:right;
      if(p===a)quad(u,u.add(offset),v.add(offset),v,burn);
      else quad(u,v,v.add(offset),u.add(offset),burn);
      rod(p,p.add(offset),.048,seam,6);
      if(r>inset+.001) {
        if(p===a)quad(p,v,v.add(offset),p.add(offset),cut);
        else quad(v,p,p.add(offset),v.add(offset),cut);
      }
    }
    rod(p,h,.144,sandstone,6);
    rod(p.add(f.n.scale(.093)),h.add(f.n.scale(.093)),.079,cut,6);
  }
  rod(h,h.add(offset),.066,iron,6);
}
function north() {
  const f=segment([799.85,-414.05],[815.21,-414.01]);
  const flanks=[2.4,3.79,11.56,12.951], centre=[5.61,6.98,8.36,9.743];
  band(f,-.22,7.69,[[2.451,1.015,1.499,2.72],[3.81,1.015,1.499,2.72],
    [6.292,2.186,landing,5.02,'door'],[9.068,2.186,landing,5.02,'door'],[11.542,1.11,3.652,6.78],[13.11,1.11,3.652,6.78]],sandstone);
  band(f,7.69,11.46,[[2.397,1.055,8.28,10.47],[3.779,1.055,8.28,10.47],
    [7.68,5.198,7.813,10.671],[11.572,1.08,8.321,10.49],[13.105,1.08,8.321,10.49]]);
  band(f,11.46,15.31,[...[2.34,3.72].map(x=>[x,1.019,11.81,14.336]),
    ...centre.map(x=>[x,.986,11.84,13.954,'arch']),...[11.594,13.08].map(x=>[x,1.021,11.81,14.336])]);
  band(f,15.31,18.77,flanks.slice(0,2).map(x=>[x,.892,15.614,17.532,'arch'])
    .concat(centre.map(x=>[x,1.071,15.627,17.97]),[11.41,12.61,13.81].map(x=>[x,.826,15.63,17.192,'arch'])));
  courses(f);
  // Horizontal stone joints stop at the loggia.
  for(let i=1;i<18;i++){
    const z=.094+i*.398;
    for(const [a,b] of [[0,1.851],[4.39,4.741],[10.681,10.933],[13.79,15.36]])
      f.panel(a,b,z,z+.015,.008,joint);
  }
  for(const x of [1.463,4.821,10.54,14.029]){
    for(let i=0;i<12;i++)f.ledge(x-.163,x+.163,.06+i*.624,.675+i*.624,-.03,.097,i%3?buff:sandstone);
    f.ledge(x-.147,x+.147,7.78,18.671,-.076,.089,burn);
    for(const z of [7.909,14.838,17.84])f.ledge(x-.233,x+.233,z,z+.278,-.08,.237,cut);
  }
  for(const x of [5.044,6.804,8.556,10.316]){
    rod(f.at(x,7.76,.19),f.at(x,10.71,.19),.114,sandstone,10);
    for(const z of [7.74,8.058,10.36,10.508])f.ledge(x-.194,x+.194,z,z+.157,-.081,.393,cut);
  }
  f.ledge(4.694,10.66,10.658,11.413,-.091,.345,cut);
  letters(f,'STEWART BUILDING',7.68,10.822,5.429,.367,.367,bronze);
  for(const c of [6.226,9.134]){
    const a=c-1.454;
    const g=segment([799.85+a,-414.004],[799.85+a+2.908,-414.004]);
    band(g,18.77,21.644,[[.865,.833,18.984,20.916],[2.043,.833,18.984,20.916]]);
    gable(g,1.454,1.454,21.644,23.749,4.216,c===6.226?1:-1);
    for(const x of [.164,1.454,2.744])g.ledge(x-.093,x+.093,18.88,21.618,-.084,.174,cut);
    g.ledge(.084,2.824,21.287,21.5,-.037,.158,sandstone);
  }
  for(const x of [3.014,12.792]) {
    const g=segment([x+798.64,-414.568],[x+801.06,-414.568]);
    band(g,18.81,20.315,[[.65,.783,18.955,20.026],[1.77,.783,18.955,20.026]]);
    gable(g,1.21,1.37,20.315,21.805,2.844);
  }
  for(const s of [-1,1]){
    for(let i=1;i<=13;i++){
      const x=doorAxis+s*(flightEdge+tread*(i-1)),z=landing-i*riser;
      B(x,-413.641,.03,x+s*tread,-411.47,z,cut);
      B(x,-413.662,z-.069,x+s*(tread+.019),-411.439,z+.009,sandstone);
      B(x,-411.481,.02,x+s*tread,-411.14,z+.784,buff);
    }
    for(const d of [-411.303,-413.55]){
      const a=doorAxis+s*flightEdge,b=doorAxis+s*(flightEdge+13*tread);
      rod(v(a,d,landing+.903),v(b,d,landing-13*riser+.903),.047,iron,7);
      for(let i=0;i<=12;i+=3) {
        const x=a+s*i*tread,z=landing-i*riser;
        rod(v(x,d,z-.084),v(x,d,z+.904),.031,iron,6);
      }
    }
  }
  B(doorAxis-flightEdge,-414.1,0,doorAxis+flightEdge,-411.147,landing,sandstone);
  B(doorAxis-flightEdge,-411.497,landing,doorAxis+flightEdge,-411.14,landing+.213,cut);
  for(let j=0;j<=24;j++) {
    const x=doorAxis-flightEdge+j*flightEdge/12;
    rod(v(x,-411.318,landing+.147),v(x,-411.318,landing+.831),.026,iron,6);
  }
  B(804.419,-411.365,landing+.797,810.641,-411.244,landing+.883,iron);
}

function turret(x,y,r,from,to,bays,green) {
  const at=(a,z,radius=r)=>v(x+radius*Math.cos(a),y+radius*Math.sin(a),z);
  const ring=[];
  for(let i=0;i<=bays;i++){
    const p=at(from+(to-from)*i/bays,0);
    ring.push([p.x,p.y]);
    if(!i)continue;
    const f=segment(ring[i-1],ring[i]), c=f.width/2;
    for(let j=0;j<5;j++) {
      const a=levels[j],b=levels[j+1];
      band(f,a,b,j===0||!(i%2)?[]:[[c,c*1.054,a+.339,b-(j===4?1.143:.691),j===4?'arch':'']],j<2?sandstone:buff);
    }
    courses(f);
    if(!(i%2)){
      f.ledge(c-.154,c+.154,15.32,18.5,-.078,.14,buff);
      f.ledge(c-.241,c+.241,17.964,18.223,-.053,.217,cut);
    }
  }
  const rings=green?[[18.807,1.066],[19.071,1.057],[20.034,.973],[21.043,.797],[21.716,.511],[22.082,.197],[22.223,.029]]:
    [[18.82,1.057],[19.025,1.056],[21.327,.053]];
  for(let i=1;i<rings.length;i++){
    const [z,l]=rings[i-1],[h,u]=rings[i];
    for(let k=0;k<24;k++){
      const a=k*Math.PI/12,b=a+Math.PI/12;
      quad(at(a,z,l*r),at(b,z,l*r),at(b,h,u*r),at(a,h,u*r),green?copper:slate);
      if(k%2===0)rod(at(a,z,l*r),at(a,h,u*r),.027,green?seam:iron,5);
    }
  }
  const h=rings.at(-1)[0];
  rod(v(x,y,h-.18),v(x,y,h+.532),.054,seam,8);
  return ring;
}

function lane(a,b){
  const f=segment(a,b),w=f.width;
  const groups=[3.61,8.673,13.694];
  band(f,-.22,3.14,groups.map(x=>[x,2.453,.422,1.685,'arch']),sandstone);
  band(f,3.14,7.69,groups.map(x=>[x,3.041,3.47,5.391,'arch']),sandstone);
  band(f,7.69,11.46,[[1.444,1.195,8.021,10.576],[5.23,1.008,8.021,10.576],
    [6.673,1.008,8.021,10.576],[10.476,1.121,8.021,10.576],[16.811,1.035,8.021,10.576,'blind']]);
  band(f,11.46,15.31,Array.from({length:10},(_,i)=>[1.273+i*1.722,1.098,12.156,13.894,[0,4,8,11].includes(i)?'arch':'blind']));
  const tops=[1.4,...groups.flatMap(x=>[x-.639,x+.639]),15.876,17.103];
  band(f,15.31,18.77,tops.map(x=>[x,.91,15.799,17.608,'arch']));
  courses(f);
  for(const c of groups){
    const p=f.at(c-1.846,0,.116),q=f.at(c+1.846,0,.116);
    const g=segment([p.x,p.y],[q.x,q.y]);
    band(g,18.77,21.173,[[1.846,1.174,18.858,20.298,'arch']]);
    gable(g,1.846,1.872,21.173,23.276,6.136);
    for(const s of [-1,1]){
      const x=c+s*1.613;
      f.ledge(x-.15,x+.15,15.331,21.111,-.083,.241,sandstone);
      f.ledge(x-.229,x+.229,18.126,18.463,-.13,.334,cut);
    }
  }
  for(const x of [3.193,w-3.644]){
    f.ledge(x-.383,x+.383,.113,18.72,-.06,.223,buff);
    rod(f.at(x,.091,.314),f.at(x,18.862,.314),.063,seam,7);
  }
}

function escape(f,x) {
  for(let k=0;k<5;k++){
    const h=k?levels[k]:.148;
    f.ledge(x-1.984,x+1.984,h-.104,h,-.042,1.961,iron);
    fence(f,x-1.987,x+1.987,h,h+.901,1.942);
    if(k===4)break;
    const dz=levels[k+1]-h,s=k%2?1:-1;
    for(let i=0;i<19;i++){
      const a=x+s*(i-9)*.175;
      f.ledge(a-.096,a+.096,h+dz*i/19-.047,h+dz*i/19,.751,1.698,iron);
    }
    for(const d of [.751,1.696]){
      for(const z of [-.098,.861])rod(f.at(x-s*1.664,h+z,d),f.at(x+s*1.664,h+dz+z,d),.034,iron,6);
      for(let j=0;j<10;j++){
        const u=x+s*(j/10-.5)*3.328,t=h+dz*j/10;
        rod(f.at(u,t-.06,d),f.at(u,t+.872,d),.016,iron,5);
      }
    }
  }
}
function rear(a,b,columns,escapeAt) {
  const f=segment(a,b);
  for(let i=0;i<5;i++) {
    const z=levels[i],h=levels[i+1];
    const row=columns.filter(c=>i>0||Math.abs(c-escapeAt)<.58).map(c=>{
      const door=Math.abs(c-escapeAt)<.58;
      return [c,door?1.027:1.092,door?Math.max(.148,z):z+.691,h-(i===4?1.19:.88),i===4?'arch':''];
    });
    band(f,z,h,row,i<1?sandstone:buff);
  }
  courses(f);
  if(escapeAt)escape(f,escapeAt);
}
export function athleticClub() {
  group('Stewart Building / Toronto Athletic Club, 149 College / copper dome and twin loggia');
  north();
  const corner=turret(820.098,-416.147,2.604,2.426,-.336,5,true);
  const back=turret(820.914,-444.145,2.62,.785,-2.356,5,false);
  const west=turret(800.256,-416.456,2.032,-1.571,-4.506,5,false);
  const ne=[815.21,-414.01],nw=[799.85,-414.05],a=[801.05,-424.09],b=[801.116,-446.55];
  const c=[798.64,-424.1],d=[822.12,-424.55];
  rear(ne,corner[0],[1.044]);
  rear(corner.at(-1),d,[1.748,3.191,5.994]);
  gable(segment(corner.at(-1),d),3.686,3.724,18.807,23.614,5.6);
  lane(d,back[0]);
  rear(back.at(-1),b,[1.462,4.471,8.312,10.107,14.043,15.813],4.471);
  rear(b,a,[1.981,3.874,6.327,8.231,12.735,16.25],12.735);
  rear(a,c,[]);
  rear(c,west[0],[1.443,3.896]);
  rear(west.at(-1),nw,[]);
  plate([nw,ne,...corner,d,...back,b,a,c,...west],18.748,slate);
  // Slate ridge and two cross gables. The corner towers have separate caps.
  const p=v(801.05,-414.244,18.831),q=v(822.061,-414.244,18.831);
  const r=v(822.068,-446.465,18.831),s=v(801.059,-446.465,18.831);
  const t=v(811.516,-420.35,22.742),u=v(811.516,-440.804,22.742);
  tri(q,p,t,slate); quad(r,q,t,u,slate);tri(s,r,u,slate);quad(p,s,u,t,slate);
  for(const [a,b] of [[p,t],[q,t],[r,u],[s,u],[u,t]])rod(a,b,.092,seam,8);
  gable(segment(back.at(-1),b),10.43,4.303,18.785,23.543,6.025);
  gable(segment(c,west[0]),3.007,3.035,18.798,23.01,4.521);
  for(const [x,y,z] of [[812.91,-445.84,24.31],[802.023,-423.22,23.79],[818.478,-418.1,22.968]]){
    B(x-.574,y-.464,18.745,x+.574,y+.464,z,buff);
    for(const d of [0,.241,.343])B(x-.713,y-.599,z-.528+d,x+.713,y+.599,z-.462+d,cut);
    B(x-.436,y-.352,z,x+.436,y+.352,z+.06,dark);
  }
  // Single low building along the rear lot line.
  const annex=[[791.47,-447.88],[813.4,-447.763],[813.42,-455.67],[791.49,-455.73]];
  plate(annex,5.9,slate);
  for(let i=0;i<4;i++){
    const f=segment(annex[i],annex[(i+1)%4]);
    band(f,-.21,5.9,i===0?[[2.136,2.483,.18,3.394],[6.604,1.61,2.379,4.144]]:i===2?
      [2.125,5.251,8.314,11.442,14.631,17.86].map(x=>[x,1.627,2.071,4.172]):[],burn);
    f.ledge(-.061,f.width+.061,5.796,6.027,-.124,.166,cut);
  }
  B(807.56,-447.902,-.115,812.861,-446.391,5.816,burn);
}
