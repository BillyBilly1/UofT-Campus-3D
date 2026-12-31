// College Street, south frontage. Scott Norsworthy's TSA elevations of
// Lillian H Smith, city heritage report pp.28–30, and 2025 ortho.
// The entrance arch, foyer, bronze figures and their blocks stay in library239.
import { M, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod, pole } from '../../core/geometry.js';
import { place } from '../design.js';
import { cityscapeRoof } from '../context.js';
import { wall, cut, entry, sign, intake, downlight } from '../robarts/huron-detail.js';
import { college197 } from '../../../../simulation/campus/college-returns.js';
import { arch, stroke } from '../circle-west-masonry.js';

const p=(x,y,z=0)=>new V(x,y,z), sides=[-1,1];
const buff=new M(0xd3b58d,.0215),cream=new M(0xe2d0b1,.0212),base=new M(0xaca397,.0214);
const russet=new M(0x625054,.0215), iron=new M(0x362e2d,.342), brass=new M(0xaf9367,.413);
const zinc=new M(0x8f908b,.417), green=new M(0x748d82,.353), weather=new M(0x486560,.36);
const lamp=new M(0xffe3ab,1.41),claret=new M(0x8a543f,.0215),glass=new M(0x607774,-7);
function along(a,b,draw) {
  const s=p(...a),t=p(...b),d=t.sub(s);
  place(s.add(d.scale(.5)),d.unit(),()=>draw(d.len()/2));
}
function perimeter(ring,draw) {
  ring.forEach((a,i)=>along(ring[(i+1)%ring.length],a,r=>draw(r,i)));
}
function light(x) {
  rod(p(x,0,2.23),p(x,-.28,3.31),.032,iron,7);
  rod(p(x,-.28,3.18),p(x,-.28,3.414),.069,lamp,12,.196);
  pole(x,-.28,3.414,3.461,.213,iron,12);
}

// The high reading-room lights span two floors. Only the paired windows
// above them have round stone columns separating their bronze sashes.
const pane=(x,w,l,h,opt)=>cut(x,w,l,h,{depth:.213,trim:iron,sill:cream,room:1.53,...opt});
function pair(holes,x,w=2.37,lo=9.017,hi=11.472) {
  holes.push(pane(x,w,lo,hi,{count:2,split:0,fine:true}));
  pole(x,.064,lo-.023,hi,.213,base,14);
  for(let i=1;i<=2;i++)B(x-w/2,.166,lo+i*(hi-lo)/3-.032,x+w/2,.227,lo+i*(hi-lo)/3+.032,iron);
}
function stack(holes,x,w=2.37,lo=.869,hi=8.045) {
  holes.push(pane(x,w,lo,hi,{count:2,split:4.276,room:2.321,use:'study'}));
  for(let j=1;j<9;j++){
    const z=lo+(hi-lo)*j/9;
    B(x-w*.5,.152,z-.029,x+w*.5,.216,z+.029,iron);
  }
  if(w>1.61)for(const s of sides)B(x+w*.271*s-.029,.153,lo,x+w*.271*s+.029,.214,hi,iron);
  if(w>1.61)B(x-w*.49,.127,3.991,x+w*.49,.194,4.536,iron);
}
// Clip the two tiled courses against each opening, including the five
// square windows running through the middle of the west frieze.
function diamonds(a,b,holes,n){
  const step=(b-a)/n;
  function clip(points,index,value,sign){
    const out=[];
    points.forEach((a,i)=>{
      const b=points[(i+1)%points.length],da=(a[index]-value)*sign,db=(b[index]-value)*sign;
      if(da>=0)out.push(a);
      if(da*db<0)out.push(a.map((u,i)=>u+(b[i]-u)*da/(da-db)));
    });
    return out;
  }
  for(let k=0;k<n;k++)for(const z of [13.081,14.327]){
    const x=a+step*(k+.5),r=step*.484;
    let pieces=[[[x-r,z],[x,z-.607],[x+r,z],[x,z+.607]]];
    for(const f of holes){
      if(f.z<=12.446||Math.abs(f.x-x)>=f.r+r)continue;
      const l=f.x-f.r,t=f.x+f.r;
      pieces=pieces.flatMap(q=>{
        const mid=clip(clip(q,0,l,1),0,t,-1);
        return [clip(q,0,l,-1),clip(q,0,t,1),clip(mid,1,f.low,-1),clip(mid,1,f.z,1)];
      }).filter(q=>q.length>2);
    }
    for(const q of pieces){
      const at=i=>p(q[i][0],-.012,q[i][1]);
      for(let i=2;i<q.length;i++)quad(at(0),at(i-1),at(i),at(i),russet);
    }
  }
}
function stringers(a,b,holes,n) {
  for(const [h,d,t,m] of [[8.793,.106,.187,cream],[12.246,.093,.192,cream],[14.922,.148,.227,iron],[15.138,.215,.283,iron],[15.409,.265,.138,iron]])
    B(a-.034,-d,h,b+.034,.116,h+t,m);
  if(n)diamonds(a,b,holes,n);
  for(let i=0;i<n;i++){
    const x=a+(i+.5)*(b-a)/n;
    rod(p(x,-.138,15),p(x,-.23,15),.097,iron,9);
  }
}
function collegeWing(a,b,east) {
  const s=east?-1:1, axis=(a+b)/2, holes=[];
  B(a,-.104,-.066,b,.107,.781,base);
  B(a,-.173,.76,b,.142,.863,cream);
  const xs=[6.96*s,10.46*s];
  for(const x of xs){
    stack(holes,x);
    pair(holes,x);
    for(let j=-1.5;j<=1.5;j++)B(x+.68*j-.123,-.054,11.776,x+.68*j+.123,.029,12.028,cream);
  }
  if(east){
    pair(holes,axis,2.39,12.455,14.911);
    for(const x of [axis-4.382,axis+4.382])holes.push(pane(x,.614,13.411,14.041,{split:0}));
  }else for(let j=-2;j<=2;j++)holes.push(pane(axis+j*1.227,.658,13.399,14.059,{split:0}));
  wall(a,b,.764,15.481,buff,holes,239);
  stringers(a,b,holes,10);
  for(const x of [4.219*s,13.348*s])light(x);
  B(s*13.326-.413,-.079,1.257,s*13.326+.413,.04,2.033,iron);
  B(s*13.326-.341,-.099,1.319,s*13.326+.341,-.052,1.973,brass);
  const text=east?'UNRELENTING':'TRANSPARENCY';
  B(xs[0]-1.137,.102,1.649,xs[0]+1.137,.189,2.367,iron);
  sign(text,xs[0],.084,1.821,1.994,.362,cream);
}
function collegeArch() {
  // Follow the outer radius of the masonry already surrounding the bronze
  // guardians. Nothing projects into the 4.58 m wide opening at grade.
  const pt=i=>p(3.332*Math.sin((i-19)*Math.PI/38),-.441,3.139+3.332*Math.cos((i-19)*Math.PI/38));
  for(let i=0;i<38;i++){
    const a=pt(i),b=pt(i+1);
    quad(a,b,p(b.x,a.y,7.012),p(a.x,a.y,7.012),buff);
  }
  for(const s of sides){
    B(3.331*s,-.441,3.139,3.359*s,.017,7.013,buff);
    B(2.418*s,-.029,6.946,2.446*s,2.445,15.519,buff);
    place(p(2.423*s,1.213),p(0,-s),()=>diamonds(-1.206,1.206,[],2));
  }
  B(-3.352,-.444,6.799,3.352,.941,7.023,buff);
  B(-3.394,-.519,7.017,3.394,1.04,7.114,cream);
  wall(-2.426,2.426,7.411,15.459,iron,[pane(0,4.49,7.454,14.471,{count:2,split:0})],238,2.416);
  for(let i=1;i<11;i++)B(-2.216,2.566,7.438+i*.636,2.216,2.624,7.497+i*.636,iron);
  for(const x of [-1.106,1.106])B(x-.029,2.574,7.436,x+.029,2.642,14.474,iron);
  // Return above the glass curtain. The recess remains open to the sky
  // beneath this copper-lined soffit.
  B(-2.463,1.752,14.536,2.463,2.649,15.515,green);
  for(const u of [-1.939,-.614,.614,1.939])B(u-.046,1.72,14.492,u+.046,2.533,14.605,brass);
  for(const x of [-2.413,2.413])B(x-.056,.953,7.123,x+.056,2.524,7.464,base);
}
function huron(r,i) {
  const holes=[];
  if(i===0){
    for(const x of [-1.873,1.873]){stack(holes,x);pair(holes,x)}
    for(let j=-2;j<=2;j++)holes.push(pane(j*1.216,.53,13.227,14.109,{split:0}));
  }else if(i===2){
    for(const x of [-2.114,2.114])stack(holes,x,.741);
    stack(holes,0,2.691);
    holes.push(pane(0,5.13,9.031,11.556,{count:4,grid:3,split:0}));
    for(const x of [-1.234,0,1.234])holes.push(pane(x,.632,13.293,14.009,{split:0}));
  }else if(i===4){
    // Shallow segmental arch and timber service door on Huron.
    holes.push(cut(0,5.662,.105,3.472,{rise:.772,empty:true}));
    arch(0,-.034,3.472,2.831,.772,.162,.401,base,false,16);
    arch(0,-.102,3.472,2.992,.933,.095,.128,cream,false,16);
    B(-2.883,.339,.05,2.882,.437,4.276,new M(0x92633f,.0218));
    for(let j=-13;j<=13;j++)B(j*.209-.011,.319,.109,j*.209+.01,.338,3.466+.735*Math.sqrt(1-(j/14)**2),new M(0x745036));
    for(const s of sides){
      const x=4.551*s;
      holes.push(entry(x,1.018,.191,2.946,{wood:true}),pane(x,.539,13.398,13.991,{split:0}));
      for(const t of [1.362,2.773])holes.push(pane(s*t,.828,5.752,8.122,{split:7.476}));
      light(5.604*s);
      rod(p(x,.015,4.107),p(x,-.072,4.107),.412,iron,18);
      for(let j=-3;j<=3;j++){
        const span=Math.sqrt(.146-j*j*.009);
        B(x-span,-.093,4.084+j*.095,x+span,-.063,4.113+j*.095,zinc);
      }
      pair(holes,1.787*s);
      B(s*2.831,0,.123,s*2.951,.352,3.471,base);
    }
    pair(holes,0,2.342,12.479,14.896);
  }else if(i===5){
    holes.push(pane(-4.016,4.731,.882,7.494,{rise:1.184,grid:7,count:3,arch:cream}));
    arch(-4.016,-.064,7.494,2.478,1.299,.122,.146,base,false,16);
    for(const x of [-11.236,-8.437,1.913,4.817,10.526]){
      for(const z of [5.54,9.751,13.213])holes.push(pane(x,.488,z,z+1.341,{split:0}));
    }
  }else if(i===6){
    // The party elevation beside the former school is largely blind.
    for(const x of [-9.061,2.752,10.287])for(const z of [5.824,9.722,13.316])
      holes.push(pane(x,.684,z,z+1.339,{split:0}));
  }
  wall(-r,r,-.047,15.523,buff,holes,881+i);
  if(i!==4)B(-r,-.096,-.075,r,.056,.831,base);
  else for(const s of sides)for(const [a,b] of [[2.824,3.946],[5.146,r]])B(s*a,-.094,-.078,s*b,.049,.811,base);
  stringers(-r,r,holes,i===0||i===4?10:i===5?23:0);
}
function oculus(){
  const pt=(i,r,y)=>p(r*Math.cos(i*Math.PI/12),y,16.462+r*Math.sin(i*Math.PI/12));
  for(let i=0;i<24;i++){
    quad(pt(i,.794,0),pt(i+1,.794,0),pt(i+1,.794,2.95),pt(i,.794,2.95),green);
    quad(pt(i,.789,0),pt(i+1,.789,0),pt(i+1,.646,0),pt(i,.646,0),weather);
    quad(pt(i,.659,.056),pt(i+1,.659,.056),p(0,.056,16.462),p(0,.056,16.462),glass);
  }
  for(let i of [3,9])rod(pt(i,.668,-.012),pt(i+12,.668,-.012),.029,green,6);
}
function copperRoof() {
  // Hip ridges turn around the central roof deck. Vary the eave line over
  // the recessed entrance. Standing seams run up each pitch, not over it.
  const pitch=(a,b,c,d)=>{
    quad(a,b,c,d,green);
    const edge=b.sub(a),L=edge.len(),n=edge.unit(),proj=t=>(t.x-a.x)*n.x+(t.y-a.y)*n.y,lo=proj(d),hi=proj(c);
    for(let t=.296;t<L;t+=.577){
      const q=lo>t?d.sub(a).scale(t/lo).add(a):hi<t?c.sub(b).scale((L-t)/(L-hi)).add(b):d.add(n.scale(t-lo));
      rod(a.add(n.scale(t)),q,.023,weather,5);
    }
    rod(a,d,.053,weather,6);
    rod(d,c,.086,weather,6);
  };
  // Continuous soffit over the walls, including the stepped Huron face.
  B(-15.354,-.207,15.448,-2.396,30.947,15.539,iron);
  B(2.383,-.207,15.448,14.892,30.947,15.539,iron);
  B(-2.396,1.729,15.448,2.383,30.947,15.539,iron);
  const a=p(-15.37,-.212,15.535),b=p(14.91,-.212,15.535),c=p(14.91,30.967,15.535),d=p(-15.37,30.967,15.535);
  const e=p(-9.14,6.042,18.12),f=p(8.73,6.042,18.12),g=p(8.73,24.784,18.12),h=p(-9.14,24.784,18.12);
  const u=p(-2.398,1.726,15.535),v=p(2.387,1.726,15.535);
  pitch(a,p(u.x,a.y,a.z),p(u.x,e.y,e.z),e);
  pitch(u,v,p(v.x,e.y,e.z),p(u.x,e.y,e.z));
  pitch(p(v.x,b.y,b.z),b,f,p(v.x,e.y,e.z));
  for(const x of [u.x,v.x])quad(p(x,a.y,a.z),p(x,u.y,u.z),p(x,e.y,e.z),p(x,e.y,e.z),weather);
  pitch(b,c,g,f);pitch(c,d,h,g);pitch(d,a,e,h);
  B(-9.139,6.043,17.936,8.728,24.783,18.117,new M(0xa89c89,.0214));
  for(const x of [-9.12,8.629]){
    place(p(x,.489),p(1,0),oculus);
    place(p(x,30.227),p(-1,0),oculus);
    pole(x,6.039,18.093,20.472,.042,iron,7);
  }
  for(const y of [6.127,24.794])place(p(-14.622,y),p(0,-1),oculus);
  for(const y of [8.71,11.426,14.14]){
    B(-1.483,y-.989,18.088,.12,y+.982,19.11,zinc);
    B(-1.365,y-.837,19.107,.017,y+.846,19.141,iron);
    for(let j=0;j<9;j++)B(-1.413,y-.798+j*.193,19.134,.038,y-.759+j*.193,19.196,zinc);
  }
  for(const y of [10.011,13.419]){
    pole(-4.093,y,18.071,18.673,.518,zinc,12);
    pole(-4.093,y,18.672,18.871,.653,base,12);
  }
  B(7.677,5.271,17.561,9.741,7.315,19.871,buff);
  B(7.594,5.192,19.872,9.834,7.403,19.986,iron);
  for(let i=0;i<9;i++)B(7.784+i*.22,5.213,18.268,7.847+i*.22,5.292,19.763,cream);
}
function smith(){
  group('239 College / Lillian H Smith Library, Huron loading arch, copper hips and plant');
  place(p(275.925,-409.887),p(-1,.0117).unit(),()=>{
    collegeWing(-15.136,-2.444,true);collegeWing(2.417,14.687,false);
    collegeArch();copperRoof();
  });
  const sides=[[291.06,-410.06],[290.91,-422.55],[290.55,-422.54],[290.47,-428.39],[290.73,-428.4],[290.39,-440.77],[260.87,-440.41],[261.24,-409.71]];
  for(let i=0;i<7;i++)along(sides[i+1],sides[i],r=>huron(r,i));
  const plant=[[271.32,-432.53],[280.33,-432.5],[280.34,-437.5],[277.3,-437.51],[277.3,-436.85],[274.16,-436.86],[274.16,-437.53],[271.33,-437.54]];
  perimeter(plant,(r,i)=>{
    wall(-r,r,17.415,20.992,buff);
    if(i===0||i===1||i===7)intake(0,0,18.606,2*r-1.137,1.721,green);
    B(-r-.072,-.095,20.877,r+.073,.121,21.042,weather);
  });
  cityscapeRoof(plant.map(a=>p(...a)),21,base);
}

const stucco=new M(0xb7ac99,.0216),trim=new M(0xe1dfd5,.0218),slate=new M(0x535152,.0218);
const red=new M(0xac4739,.192),jade=new M(0x2a6f58,.296),orange=new M(0xc66731,.21);
const sash=(x,w,z,h,split)=>cut(x,w,z,h,{split,trim:iron,sill:base,depth:.142,room:1.04,bar:.081});
function entrance197(){
  const f=college197,holes=[];
  for(const s of sides){
    holes.push(entry(.743*s,1.212,f.z+f.steps*f.rise,3.548,{trim:iron,wood:true}),
      sash(s*.936,.923,4.821,6.694,6.244));
    const x=s*1.452;
    B(x-.048,.938,2.018,x+.256,.997,2.272,iron);
    sign(s<0?'197':'199',x+.104,.912,2.088,.271,.121,trim);
    downlight(.753*s,.546,3.633,2.444,2.816);
  }
  wall(-2.026,2.026,-.061,7.668,stucco,holes,199,f.depth);
  B(-2.019,.876,7.115,2.023,1.135,7.246,trim);
  B(-2.044,.833,7.248,2.037,1.124,7.382,iron);
  for(let i=0;i<f.steps;i++){
    const y=f.foot+i*f.run,z=f.z+(i+1)*f.rise;
    B(-f.w,y,-.034,f.w,i===3?f.depth+.157:y+f.run,z,claret);
    B(-f.w-.013,y-.018,z-.029,f.w+.013,y+.071,z+.001,base);
  }
  for(const s of sides){
    const x=f.w*s;
    for(const y of [f.foot+.091,f.foot+f.run*3.8,f.depth-.075]){
      const z=y<0?f.z+f.rise:f.z+4*f.rise;
      pole(x,y,z,z+.899,.032,s<0?iron:orange,6);
    }
    const top=f.z+f.steps*f.rise+.898;
    const b=p(x,f.foot+f.run*3.8,top);
    rod(p(x,f.foot+.091,f.z+f.rise+.898),b,.035,s<0?iron:orange,7);
    rod(b,p(x,f.depth-.075,top),.035,s<0?iron:orange,7);
  }
  B(-2.884,-.212,3.588,2.884,1.053,3.732,iron);
  B(-2.947,-.256,3.683,.012,.239,4.811,jade);
  B(-2.884,-.267,3.734,-.056,-.244,4.76,trim);
  sign('QUICK PITA',-1.457,-.279,4.252,2.438,.326,red);
  sign('LEBANESE CUISINE',-1.46,-.279,3.884,2.309,.145,jade);
  B(.012,-.256,3.684,2.949,.252,4.816,orange);
  for(const [word,z] of [['THE',4.313],['SAJ',3.839]])sign(word,1.476,-.272,z,.921,.374,trim);
  B(-2.981,-.312,4.799,2.987,.281,4.866,zinc);
}
function angledBay(s) {
  const contour=[[-1.656,1.039],[-.894,0],[.894,0],[1.656,1.039]];
  for(let i=0;i<3;i++)along(contour[i],contour[i+1],r=>{
    const w=i===1?.977:.579;
    wall(-r,r,-.061,7.666,stucco,[sash(0,w,1.231,3.697,3.281),
      sash(0,w,4.734,6.887,6.376)],197+i);
    B(-r,-.048,-.045,r,.088,.416,base);
    B(-r-.072,-.159,3.236,r+.073,.024,4.629,s<0?trim:orange);
    B(-r-.077,-.188,4.614,r+.079,.063,4.685,zinc);
    if(s>0){
      for(const [word,z] of [['THE',4.037],['SAJ',3.519]])sign(word,0,-.181,z,1.12*r,.423,trim);
    }else{
      sign(i===1?'STEAK':'PITA',0,-.181,4.119,r*1.634,.218,red);
      B(-r*.687,-.177,3.629,r*.687,-.148,3.934,red);
      sign(i===1?'CHEESE':'197',0,-.19,3.706,r*1.162,.167,trim);
    }
  });
  for(const t of sides){
    const u=t*1.344;
    B(u-.054,.604,6.939,u+.051,.886,7.719,iron);
    for(let j=0;j<5;j++)B(u-.105,.131+j*.103,7.561-j*.073,u+.104,.751,7.646,iron);
  }
}
function collegeGable(x,h,r,front,central) {
  const z=7.613,back=5.915;
  const a=p(x-r,front,z),b=p(x+r,front,z),c=p(x,front,h),tip=p(x,back,h);
  const l=p(x-r,back,z),rr=p(x+r,back,z);
  quad(a,c,tip,l,slate);quad(c,b,rr,tip,slate);
  const y=front+.257;
  const w=central?.864:.936,t=central?9.069:9.219;
  wall(x-w,x+w,z-.019,t,central?iron:stucco,[cut(x,central?1.628:.912,z+.042,t-.109,
    {count:central?2:1,split:central?0:8.232,trim:iron,sill:base,depth:.122})],919,y);
  for(const s of sides) {
    quad(p(x+s*w,y,z),p(x+s*r,y,z),p(x+s*r*(h-t)/(h-z),y,t),p(x+s*w,y,t),trim);
    stroke(x+r*s,front-.047,z,x,h,.209,trim,.293);
    stroke(x+r*s,front-.082,z+.087,x,h+.096,.047,slate,.207);
    stroke(x+(r-.194)*s,front-.059,z,x,h-.269,.061,trim,.211);
    const edge=x+s*r;
    B(edge-.047,front,z-.083,edge+.052,back,z+.043,iron);
  }
  const u=r*(h-t)/(h-z);
  quad(p(x-u,y,t),p(x+u,y,t),p(x,y,h),p(x,y,h),trim);
  for(let i=-7;i<=7;i++){
    const dx=i*u*.128,upper=h-(h-t)*Math.abs(dx)/u;
    B(x+dx-.015,y-.029,t,x+dx+.015,y,upper,cream);
  }
  B(x-u-.061,y-.081,t-.072,x+u+.061,y+.098,t+.047,trim);
  if(!central){
    B(x-.319,y-.243,z+.121,x+.319,y+.191,z+.441,zinc);
    intake(x,y-.252,z+.159,.514,.22,base);
  }
  rod(c,tip,.073,slate,7);
  quad(l,rr,tip,tip,slate);
}
function retail197(){
  group('197–199 College / canted shop bays, paired entries and three gables');
  const f=college197;
  place(p(f.x,f.y),p(f.c,f.s),()=>{
    entrance197();
    for(const s of sides){
      const x=3.682*s,edge=s<0?-5.946:5.839;
      place(p(x,0),p(1,0),()=>angledBay(s));
      B(s*5.338,1.039,-.086,edge,1.213,7.644,stucco);
      B(s*5.311,.966,7.193,edge,1.373,7.434,iron);
      pole(s*5.555,.961,.161,7.413,.049,iron,8);
      collegeGable(x,11.256,2.136,-.254,false);
    }
    collegeGable(0,10.826,1.611,.822,true);
    const outline=[[-5.946,1.039],[-5.946,9.87],[-5.019,9.87],[-5.019,20.978],[.251,20.978],[.251,18.423],[4.856,18.692],[4.856,9.863],[5.839,9.863],[5.839,1.039]];
    // The two rear service wings end at different garden walls.
    for(let i=0;i<outline.length-1;i++)along(outline[i+1],outline[i],r=>{
      const holes=[];
      if(i===0||i===8)for(const x of [-2.547,.951,2.725])holes.push(sash(x,.849,4.991,6.617,5.712));
      if(i===2||i===6)for(const x of [-2.667,.191,2.843]){
        holes.push(sash(x,.843,4.91,6.46,5.771));
        if(i===6)holes.push(sash(x,1.066,1.463,3.021,2.428));
      }
      if(i===3||i===5){
        holes.push(entry(.944,1.104,.222,2.672,{wood:true}),sash(-.853,1.084,1.527,3.114,2.356));
        for(const x of [-.932,.939])holes.push(sash(x,.917,4.914,6.617,5.762));
        intake(-.911,0,3.521,1.187,.454,zinc);
      }
      wall(-r,r,-.064,7.657,i===8?stucco:claret,holes,972+i);
      B(-r,-.106,7.421,r,.122,7.641,iron);
      B(-r-.078,-.153,7.622,r+.071,.071,7.719,slate);
    });
    cityscapeRoof(outline.map(a=>p(...a)),7.642,slate);
    const peak=p(-.127,5.934,9.863),join=p(-.127,9.837,9.863);
    for(const x of [-5.971,5.897]){
      quad(p(x,1.012,7.659),p(x,9.959,7.659),join,peak,slate);
      quad(p(x,1.012,7.659),peak,p(-.127,1.012,7.659),p(-.127,1.012,7.659),slate);
    }
    quad(p(-5.971,9.959,7.659),p(5.897,9.959,7.659),join,join,slate);
    const tip=p(-.127,18.437,9.863),k=p(-5.13,18.437,7.622),m=p(4.913,18.731,7.627);
    quad(p(-5.13,7.896,7.623),join,tip,k,slate);
    quad(p(4.913,7.896,7.624),join,tip,m,slate);
    quad(k,p(-5.12,21.071,7.644),p(.307,21.071,7.644),tip,slate);
    quad(p(.307,21.071,7.644),m,tip,tip,slate);
    rod(join,tip,.079,slate,6);
    B(-4.873,14.922,7.551,-3.907,15.627,9.329,claret);
    B(-4.963,14.843,9.201,-3.841,15.704,9.39,base);
    for(const x of [-4.671,-4.206])pole(x,15.284,9.331,9.671,.16,claret,8);
    B(-5.081,2.736,7.547,-4.537,3.29,10.677,claret);
    B(-5.148,2.653,10.536,-4.442,3.343,10.739,base);
    pole(-4.791,2.997,10.716,10.955,.135,zinc,8);
  });
}
export function collegeReturns(){
  smith();
  retail197();
}
