// Additional stone profiles from Appendix C. All offset measurements inferred.
// The stones follow the actual opening geometry, including oblique arch beds,
// projecting shoulders and a recessed intrados. The sill is the origin for
// guards, aprons and the projecting louvred boxes visible on the upper floors.
import {B,v,quad,rod,tri,pair,panel,cream,iron,zinc,bronze,lead,walls,ash,pale,
  stone,slate,enamel,brass,label,glowing,snow} from './finishes.js';
const half=Math.PI;
export function ringCourse(x,s,r,m,k,deep=0,fan=false) {
  const count=fan?13:11,d=-.106-deep;
  for(let j=0;j<count;j++){
    const a=half*j/count+.012,b=half*(j+1)/count-.012,mid=j===(count-1)/2;
    const front=d-(mid?.066:0),rise=mid?.294:.152;
    const pt=(t,h,y)=>v(x+(r+h)*Math.cos(t),y,s+(r+h)*Math.sin(t));
    const fill=mid||!(j%3)?k:m;
    const u=pt(a,.004,front),w=pt(b,.004,front),e=pt(a,rise,front),q=pt(b,rise,front);
    quad(u,e,q,w,fill);
    quad(e,pt(a,rise,-.006),pt(b,rise,-.006),q,fill);
    quad(u,w,pt(b,.004,.031),pt(a,.004,.031),fill);
    if(mid) {
      quad(e,u,pt(a,.004,.024),pt(a,rise,.024),fill);
      quad(w,q,pt(b,rise,.024),pt(b,.004,.024),fill);
      rod(v(x,front,s+r+.149),v(x,front-.029,s+r+.149),.051,m,7);
    }
  }
  if(fan)for(let i=1;i<6;i++){
    const a=i*half/6;
    rod(v(x,.088,s),v(x+Math.cos(a)*r,.088,s+Math.sin(a)*r),.021,bronze,4);
  }
}
function corbels(x,z,r,mat){
  for(const s of pair){
    const p=x+s*r*.776;
    B(p-.078,-.172,z-.252,p+.078,.016,z-.114,mat);
    B(p-.062,-.111,z-.339,p+.062,.012,z-.237,mat);
    rod(v(p,-.169,z-.204),v(p,-.203,z-.204),.047,stone,8);
  }
}
const conditioners=new Set([506,516,526,538,542,546,550,567,573,576,592,602,603,609,614,640,657,666,674,688,690,695]);
export function dress(f,x,b,t,r,pattern,course,mat,trim,left,right){
  const {id,style}=f;
  const capitals=['roman','checker','masonic','odd','urn','postal','barron'].includes(style);
  if(pattern==='o'){
    for(const s of pair){
      const q=x+s*r*.611;
      B(q-.058,-.709,b-.106,q+.056,-.573,t+.072,trim);
      rod(v(q,-.081,b-.631),v(q,-.555,b-.097),.052,trim,5);
    }
    B(x-r,-.646,b-.157,x+r,-.108,b-.052,trim);
    return;
  }
  if(pattern==='a'){
    ringCourse(x,t-r,r,style==='masonic'||style==='roman'?mat:trim,style==='roman'?cream:trim,0,capitals||style==='twin');
    for(const s of pair){
      const u=x+s*(r+.072);
      B(u-.119,-.142,t-r-.046,u+.119,.053,t-r+.027,trim);
      if(capitals){
        rod(v(u,-.053,b+.109),v(u,-.053,t-r-.086),.076,trim,7);
        B(u-.113,-.16,b,u+.113,.023,b+.147,trim);
      }
    }
  }else if(['italian','twin','mansard','hip','gable','urn','green','edward'].includes(style)){
    const q=style==='twin'||style==='italian'||[538,540,542,544,650,652].includes(id);
    const height=q?.163:.088,cap=style==='hip'?mat:trim;
    for(let i=0;i<7;i++){
      const a=(i-3.5)/3.5,c=(i-2.5)/3.5;
      const edge=(u,z,y)=>v(x+u*(r+.068+z*.22),y,t+.04+z+.121*(1-u*u));
      const top=i===3&&q?height+.112:height;
      const front=i===3?-.184:-.128;
      quad(edge(a,0,front),edge(c-.008,0,front),edge(c-.008,top,front),edge(a,top,front),i===3||q?cap:mat);
      quad(edge(a,top,front),edge(c-.008,top,front),edge(c-.008,top,.01),edge(a,top,.01),cap);
    }
    if(q)corbels(x,b,r,trim);
  }else if(style==='band'||style==='stone'||style==='deco'){
    B(x-r-.048,-.133,t+.122,x+r+.048,.037,t+.204,style==='band'?mat:trim);
    const n=pattern==='3'?3:pattern==='2'?2:1;
    for(let i=0;i<n;i++){
      const u=x-r+(i+.5)*r*2/n;
      B(u-.031,.106,b+.037,u+.031,.181,t-.024,id===641?pale:lead);
    }
  }
  if(capitals||style==='twin'||style==='green'){
    B(x-r-.129,-.213,b-.114,x+r+.129,.038,b-.073,trim);
    if(capitals)corbels(x,b,r,mat);
    if(style==='masonic'&&course===0)
      for(let q=0;q<5;q++){
        const p=x+(q-2)*r*.338;
        rod(v(p,-.027,b-.396),v(p,-.091,b-.396),r*.123,mat,4);
        rod(v(p,-.09,b-.396),v(p,-.117,b-.396),r*.076,walls.buff,4);
      }
  }
  if([564,566,666,668,670,650,648,646,542,544,540,546].includes(id)){
    const frame=id===564||id===566?iron:id===648||id===666||id===544?cream:bronze;
    const z=b+(t-b)*(id===566?.483:id===564?.624:.585);
    for(const a of [x-r+.066,x+r-.066])B(a-.022,.094,b,a+.023,.172,t,frame);
    B(x-r,.088,z-.024,x+r,.178,z+.033,frame);
    if(id===564||id===668||id===650||id===544)B(x-.018,.078,z,x+.018,.161,t,frame);
    if(id===566||id===670||id===648||id===542)for(let j=0;j<6;j++)panel(x-r+.067,x+r-.073,.461,t-.093*(j+1),t-.096*j-.031,id===542?bronze:ash);
  }
  if(f.name==='Invictus'){
    B(x-r,-.123,b-.088,x+r,.01,t+.198,iron);
    rod(v(x,-.152,b+.579),v(x,-.189,b+.579),.173,cream,7);
    for(let j=0;j<3;j++)B(x-.134+j*.112,-.137,t+.221,x-.103+j*.112,-.014,t+.454,bronze);
  }
  if(conditioners.has(id)&&!course&&left===0&&r>.412){
    B(x-.319,-.319,b+.045,x+.327,.223,b+.393,pale);
    for(let i=0;i<6;i++)panel(x-.273,x+.155,-.328,b+.094+i*.044,b+.114+i*.044,lead);
    panel(x+.184,x+.283,-.331,b+.078,b+.354,ash);
    for(const s of pair)rod(v(x+s*.221,-.087,b-.165),v(x+s*.221,-.317,b+.073),.023,iron,4);
  }else if(!course&&[710,712,714,716,718,502,'502A'].includes(id)){
    const shade=id===714||id===710?walls.umber:ash;
    for(let i=0;i<2;i++)B(x-r+i*r,.049,b,x-r+(i+1)*r-.019,.101,t,shade);
    B(x-r,.024,b+.193,x+r,.071,b+.279,lead);
  }else if([641,529,570,680,619,676,607,615,571,593,686,690,695,665].includes(id)){
    const z=b+(t-b)*.621;
    for(let j=0;j<6;j++)panel(x-r+.093,x+r-.093,.352,z+(t-z)*j/6,z+(t-z)*(j+.79)/6,j%2?cream:ash);
  }
}
export function slateCourses(f,w,z,ridge,eave,p,roof){
  const standing=f.style==='green'||f.style==='gable'||f.id===516||f.style==='hip';
  if(standing){
    const count=Math.max(5,Math.round(w/.437));
    for(let j=0;j<=count;j++){
      const x=j*w/count;
      rod(p(x,eave),p(x,ridge),.022,roof,4);
    }
  }else{
    const count=Math.ceil((f.h-z)/.193);
    for(let j=1;j<count;j++){
      const y=eave+(ridge-eave)*j/count;
      const q=t=>p(t,y).add(v(0,-.022,.011));
      quad(q(0),q(w),p(w,y+.018),p(0,y+.018),lead);
      if(f.style==='twin'||f.style==='mansard')for(let i=j%2?.127:.319;i<w-.116;i+=.386){
        const pt=t=>p(t,y).add(v(0,-.027,.024));
        tri(pt(i-.114),pt(i+.114),p(i,y-.018).add(v(0,-.029,-.008)),j%4?roof:lead);
      }
    }
  }
}
export function frontage(f,w,start,end,mat,trim){
  const {id,style}=f;
  if(['odd','masonic','checker','roman','urn','italian','barron','postal','twin'].includes(style)){
    B(.012,-.167,start+.029,w-.012,.128,start+.149,mat);
    B(.005,-.229,start+.092,w-.011,.085,start+.167,trim);
    const counts={odd:3,masonic:2,roman:2,checker:2,postal:5,barron:4,twin:1};
    const n=counts[style]||1;
    for(let j=0;j<=n;j++){
      const x=.137+(w-.274)*j/n;
      B(x-.081,-.269,start,x+.081,.024,start+.332,mat);
      B(x-.119,-.294,start+.198,x+.119,-.034,start+.269,trim);
      const y=end-.492;
      if(style==='masonic'||style==='roman'||style==='urn'||style==='twin'){
        B(x-.134,-.319,y-.223,x+.134,-.052,y+.073,trim);
        rod(v(x,-.31,y-.089),v(x,-.366,y-.089),.094,mat,9);
        rod(v(x,-.36,y-.089),v(x,-.401,y-.089),.057,trim,7);
        B(x-.139,-.372,y+.038,x+.139,-.076,y+.142,trim);
      }
    }
  }
  if([526,528,508,506,531,590,592,594,596,598,600,602,604,608,610,614,618,641].includes(id)){
    const count=Math.round((end-start-.323)/.293);
    for(let i=0;i<count;i++){
      const z=start+.087+i*.293,r=i%2?.129:.241;
      for(const x of [0,w-r])B(x,-.089,z,x+r,.043,z+.274,id===641||id===614?stone:i%2?mat:trim);
    }
  }
  if(['twin','mansard','shed','hip','green','gable'].includes(style)){
    const x=f.s<0?.101:w-.101;
    rod(v(x,-.197,start+.176),v(x,-.197,end-.302),.048,style==='twin'?bronze:zinc,7);
    rod(v(x,-.197,end-.302),v(x,-.398,end-.049),.048,lead,7);
    for(let z=start+.237;z<end-.31;z+=1.28)B(x-.072,-.253,z,x+.072,.011,z+.049,iron);
    rod(v(.028,-.448,end-.042),v(w-.028,-.448,end-.042),.068,lead,7);
  }
  if(id===529){
    const y=-.241,r=Math.min(.818,w*.136);
    B(.077,y,2.819,w-.087,.042,3.125,enamel.gold);
    for(let i=0;i<3;i++){
      const x=(i+.5)*w/3;
      for(let j=0;j<12;j++){
        const a=j*half/12,b=(j+1)*half/12;
        const p=t=>v(x+r*Math.cos(t),y-.013,2.863+r*.713*Math.sin(t));
        tri(v(x,y-.013,2.863),p(a),p(b),iron);
        rod(p(a),p(b),.033,brass,5);
        if(j%2===0)rod(v(x,y-.043,2.863),p(a).add(v(0,-.032,0)),.016,cream,5);
      }
    }
  }
  if(id===542) {
    B(.093,-.524,start+.348,.751,-.075,start+3.691,enamel.wine);
    for(let j=0;j<6;j++)label('HAVANA'[j],.432,-.549,start+3.153-j*.519,.363,.381,snow);
    for(const a of [.155,.685])for(let j=0;j<22;j++)
      rod(v(a,-.524,start+.426+j*.149),v(a,-.561,start+.426+j*.149),.021,glowing,6);
  }
}
