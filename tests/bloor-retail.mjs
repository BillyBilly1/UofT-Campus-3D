// Check the generated mesh, including backface direction, with no saved
// binary fixtures. Vertex pages may be split inside a triangle.
import {pathToFileURL} from 'node:url';
const imp=f=>import(pathToFileURL(process.cwd()+'/'+f));
const {prepare}=await imp('tools/source.js');
prepare('Campus');
const {scene,group}=await imp('src/engine/geometry/context.js');
const {buildLot}=await imp('src/world/campus/buildings/bloor-annex/masonry.js');
const {south,north}=await imp('src/world/campus/buildings/bloor-annex/fronts.js');
import fs from 'node:fs';
scene.sourceDir='Campus';fs.readFileSync('assets/Campus/materials.txt','utf8').trim().split(/\s+/).forEach((k,i)=>scene.ids[k]=i);
scene.currentCity={lights:[]};let finite=0;
for(const row of [...north,...south].filter(u=>[400,402,404,406,408,442,463,467,471,512,520,522,524,526,417,539,549,551,553,555].includes(u[0]))){
 const a=scene.v.length;group('p'+row[0]);
 buildLot(row,row[3]>630?1:-1);const n=scene.v.length;
 for(let i=a;i<n;i++){
  const {p,n}=scene.v[i];if(!Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z))throw Error('nonfinite '+row[0]+' '+i);
 }
 console.log(row[0],(n-a)/3); finite+=n-a;
}
console.log('finite vertex check',finite);

const data=new Float32Array(scene.v.length*12);
for(let i=0;i<scene.v.pages.length;i++){
  const n=Math.min(scene.v.size,scene.v.length-i*scene.v.size);
  data.set(new Float32Array(scene.v.pages[i].buffer,0,n*12),i*scene.v.size*12);
}
let count=0;
function hit(x,z,y,lo,hi,name,gl=true,dx=0,dz=0){
  let t=Infinity;
  for(let i=0;i<data.length;i+=36){
    if(!gl&&data[i+10]<0)continue;
    const det=dx*data[i+3]-data[i+4]+dz*data[i+5];
    if(det>=-1e-6)continue;
    const a=(data[i]-x)*data[i+3]+(data[i+1]-y)*data[i+4]+(data[i+2]-z)*data[i+5];
    const d=a/det;if(d<=.001||d>t)continue;
    const xx=x+d*dx,yy=y-d,zz=z+d*dz;
    let passed=true;
    for(let j=0;j<3;j++){
      const p=i+j*12,q=i+(j+1)%3*12;
      const x1=data[q]-data[p],y1=data[q+1]-data[p+1],z1=data[q+2]-data[p+2];
      const x2=xx-data[p],y2=yy-data[p+1],z2=zz-data[p+2];
      const cross=(y1*z2-z1*y2)*data[i+3]+(z1*x2-x1*z2)*data[i+4]+(x1*y2-y1*x2)*data[i+5];
      if(cross<-.00001){passed=false;break}
    }
    if(passed)t=d;
  }
  const v=t-(y-620);
  if(!(v>lo&&v<hi)){console.log(name,'FAILED',x,z,v);process.exitCode=1;}
  else count++;
}
for(const [x,z,min,max,name]of [[-409.549,1.575,1.17,1.26,'Paupers door'],[-417.204,1.365,1.18,1.31,'Kibo door'],[-423.383,1.584,.731,1.162,'Shelby door'],[-439.436,1.366,1.161,1.261,'Midoco door'],[-432.298,1.347,.642,.942,'Midoco upstairs entrance']])
  for(const dx of [-.083,0,.082])hit(x-dx*4,z,624,min,max,name,true,dx);
for(const x of [2.071,3.689,4.947,6.538])for(const z of [7.182,8.292,8.717])for(const dx of [-.53,.03,.52]){
  hit(-402.946-x-dx*4,z,624,.04,1.561,'Paupers inner arch',false,dx);
}
for(const [x,z]of [[-405.12,3.337],[-415.23,1.667],[-435.951,2.016],[-434.089,7.877],[-418.999,5.067]])hit(x,z,624,-.145,7.918,'shop return',false);
// 417 has real glazing at three depths, with the door to the left.
for(const u of [1.051,1.215,1.534])hit(52.234-u,2.406,621,4.051,4.541,'417 outer door');
for(const u of [4.62,5.29,6.08,7.28]){
  hit(52.234-u,2.728,621,3.97,4.172,'417 restaurant lights');
  hit(52.234-u,5.578,621,3.38,4.096,'417 second storey');
}
for(const u of [5.221,6.677])hit(52.234-u,8.423,621,4.006,4.263,'417 attic');
for(let i=1;i<=34;i++){
  const u=2.44+i*.202;
  hit(52.234-u,8.64+Math.min(u-2.44,9.628-u)*.89-.117,621,3.509,4.41,'417 gable');
}
// In the adjacent restaurant photo the second-storey frame has a
// solid central divider. Check the two new openings and their masonry.
for(const z of [4.236,4.818,5.531,7.436,8.253]){
  for(const x of [1.238,1.929,3.541,4.319])
    hit(-116.866-x,z,624,1.122,1.292,'467 recessed sash');
  for(const x of [.375,2.917,5.131])
    hit(-116.866-x,z,624,1.06,1.16,'467 brick');
}
hit(-116.655,1.622,624,.417,.426,'463 meter');
for(const x of [-111.847,-111.7262,-111.515])hit(x,1.687,624,1.59,1.60,'463 recessed entry');
hit(-115.99,1.711,624,.729,.739,'463 blind door');
// Two triangular pediments and the centre cap above the BMV sign.
for(const u of [3.512,10.536]){
  for(const dx of [-.677,-.334,.327,.651])
    hit(-128.556-u+dx,11.656,625,.943,1.062,'471 blue tympanum');
  for(const dx of [-.341,.3])
    hit(-128.556-u+dx,11.26,625,.875,.974,'471 inset panel');
}
for(const u of [6.911,7.124])hit(-128.556-u,11.525,625,.972,1.073,'471 centre cap');
for(let i=0;i<6;i++){
  const x=-128.556-(i+.5)*14.048/6;
  for(const dx of [-.322,.175,.297])hit(x+dx,9.974,625,1.336,1.356,'471 plain fanlight');
}
for(const u of [.948,1.939,5.122,9.987,11.831])
  hit(-128.556-u,.518,625,.966,1.035,'471 blue plinth');
for(const u of [7.898,9.188,10.664,11.348])
  hit(-128.556-u,1.07,625,1.203,1.289,'471 undivided display');
for(const u of [2.354,4.706,9.347,11.696])
  hit(-128.556-u,3.762,625,.103,.131,'471 four downlights');
for(const u of [2.618,3.512,4.407])hit(-128.556-u,2.014,625,1.756,1.801,'471 metal door surround');
for(const u of [2.902,4.034])hit(-128.556-u,1.338,625,1.728,1.761,'471 posted notice');
for(const z of [1.562,1.831,2.149])hit(-141.652,z,625,1.066,1.183,'471 red book light');
// Repeat the one-sided intersection test looking north at 524 and 520.
// Reflect both the positions and the normal, then restore the winding.
for(let i=0;i<data.length;i+=36){
  for(let j=0;j<36;j+=12){
    data[i+j+1]=1260-data[i+j+1];data[i+j+4]*=-1;
  }
  for(let j=0;j<12;j++){
    const t=data[i+12+j];data[i+12+j]=data[i+24+j];data[i+24+j]=t;
  }
}
for(const dx of [.023,.11,.22]){
  hit(-467.154+dx,4.411,626,-.272,.059,'524 roughcast');
  hit(-457.364+dx,1.297,626,-.284,-.033,'520 jamb');
}
for(const u of [1.428,2.04,2.462,3.066]){
  hit(-467.154+u,4.47,626,-.263,.055,'524 blank skirt');
  hit(-467.154+u,4.997,626,-.089,.113,'524 sash');
}
// The continuous run on the north side has four broad openings on
// each floor. Check every side light, centre light, blind arch and pier.
for(const [no,x,left,right,w] of [
  [520,-457.364,.936,3.669,4.748],[522,-462.304,1.008,3.815,4.928],
  [524,-467.154,.98,3.776,4.838],[526,-472.204,1.203,3.899,5.038]
]){
  for(const z of [5.135,5.846,7.624,8.379]){
    for(const t of [.052,.174,.447,.582,.823,.926])
      hit(x+left+(right-left)*t,z,626,-.14,.182,no+' glazed opening');
    for(const t of [.336,w-.33])hit(x+t,z,626,-.296,.034,no+' solid pier');
  }
  for(const dx of [-.349,0,.349]){
    const c=x+(left+right)*.5+dx;
    hit(c,9.048,626,-.109,.131,no+' transom or blind arch');
    hit(c,9.622,626,-.27,.051,no+' crown');
    hit(c,6.581,626,-.25,.01,no+' apron');
  }
}
for(const dx of [-.182,0,.185]){
  hit(-459.135+dx,1.468,626,.41,.858,'522 recessed door');
  hit(-461.563+dx,1.867,626,-.066,.121,'522 west pane');
}
// 400–408. Depth from the western edge of each independent lease.
// Check the two projecting storeys, not only a front bounding box.
for(const [no,x,w,ratio,d] of [[400,-199.184,5.588,.395,.551],[404,-207.974,4.558,.502,.577],[408,-217.034,4.368,.562,.523]]){
  for(const z of [4.871,5.777,7.723,8.527]){
    for(const dx of [-.28,.22])hit(x+w*ratio+dx,z,626,-d-.007,-d+.193,no+' oriel');
    for(const dx of [-1.012,1.012])hit(x+w*ratio+dx,z,626,-.542,-.056,no+' facet');
  }
  for(const dx of [-.46,.32])hit(x+w*ratio+dx,6.614,626,-.813,-.439,no+' shingle or plaque');
}
for(const [no,x,w]of [[402,-203.404,4.208],[406,-212.654,4.668]]){
  for(const z of [4.772,5.742,7.738,8.418]){
    for(const t of [.281,.357,.646,.729])hit(x+w*t,z,626,.156,.298,no+' sash');
    hit(x+.503*w,z,626,-.029,.098,no+' brick pier');
  }
  for(const z of [6.121,9.024])for(const t of [.235,.721])
    hit(x+w*t,z,626,-.104,.026,no+' shared lintel');
}
for(const u of [3.96,4.92,5.96,8.92,10.43,11.64,12.53]){
  const x=-305.154+u;
  for(const z of [4.6,5.88])hit(x,z,626,1.416,1.635,'442 deep lower sash '+u);
  hit(x,8.31,626,1.66,1.889,'442 upper sash '+u);
}
for(const z of [5.248,6.224,8.233])hit(-305.154+6.93,z,626,.275,.314,'442 central pier');
console.log('rays',count);
