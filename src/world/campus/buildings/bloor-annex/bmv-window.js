// Street-side book cases at 471 Bloor. Keep the display and the deeper
// cross aisles separate. No photograph, logo or published cover art.
import {B,v,panel,quad,zinc,cream,ash,lead,brass} from '../bloor/detail.js';
import {colour,ebony,metal,bone,walnut,lemon,paints} from './shop-millwork.js';
const slate=colour(0x424443,.41),paper=colour(0xd8cdb4),navy=colour(0x24516a),
  red=colour(0xab4930),green=colour(0x3f6557),pulp=colour(0xc2b597),teal=colour(0x568b84);
const stocks=[bone,navy,green,red,ebony,paper,teal,walnut,lemon,ash,cream,metal];
function facing(x,y,z,w,h,k,lean){
  // x and z are the lower left corner of a particular book. Its front
  // edge is different from the plane of the next shelf.
  const c=stocks[k%12],ink=[0,5,8,9,10].includes(k%12)?navy:bone;
  const p=(u,t,d=0)=>v(x+w*u,y+t*lean+d,z+h*t);
  function rect(a,b,l,r,d,m){quad(p(a,l,d),p(b,l,d),p(b,r,d),p(a,r,d),m);}
  const d=.024+.006*(k%6);
  rect(0,1,0,1,0,c);
  quad(p(0,1),p(1,1),p(1,1,d),p(0,1,d),paper);
  quad(p(0,0),p(0,1),p(0,1,d),p(0,0,d),c);
  quad(p(1,1),p(1,0),p(1,0,d),p(1,1,d),pulp);
  rect(.02,.049,.017,.993,-.001,ink);
  const accent=paints[(k*7+2)%12],kind=k%7;
  if(kind===0){
    for(let i=0;i<4;i++)rect(.16+.178*i,.26+.178*i,.116,.213+.093*((i+k)%5),-.002,accent);
  }else if(kind===1){
    rect(.111,.86,.12,.725,-.001,ink);
    rect(.179,.788,.18,.669,-.002,c);
    rect(.269,.691,.375,.493,-.003,accent);
  }else if(kind===2||kind===4){
    const step=kind===2?.074:.119;
    for(let i=0;i<(kind===2?6:4);i++)rect(.089+.071*(i%3),.914,.138+step*i,.171+step*i,-.001,i===1?ink:accent);
  }else if(kind===3){
    rect(.165,.841,.219,.621,-.002,accent);
    rect(.232,.369,.302,.65,-.003,ink);
    rect(.56,.781,.296,.553,-.004,c);
  }else if(kind===5){
    rect(.081,.444,.132,.755,-.001,ink);
    rect(.502,.933,.132,.755,-.001,accent);
  }else{
    rect(.11,.83,.087,.577,-.002,accent);
    for(let i=0;i<3;i++)rect(.172,.57+i*.063,.19+i*.08,.215+i*.08,-.003,ink);
  }
  rect(.106,.86-.073*(k%4),.868,.949,-.004,ink);
  if(k%3)rect(.155,.838-.09*(k%3),.785,.822,-.004,ink);
  if(k%5===1)rect(.651,.954,.064,.153,-.005,bone);
}
function bundle(x,y,z,w,k,count){
  let top=z;
  for(let i=0;i<count;i++){
    const s=x+(i%3)*.008,h=.023+.013*((i+k)%3);
    B(s,y-.003*(i%3),top,s+w,y+.211,top+h,stocks[(i*2+k)%12]);
    panel(s+.018,s+w-.024,y-.009,top+.005,top+h-.004,i%2===1?paper:cream);
    top+=h+.001;
  }
  return top;
}
function casework(a,b,y,cuts,id){
  const t=cuts.at(-1);
  B(a,y+.399,.264,b,y+.442,t+.042,ebony);
  for(const x of [a,b-.034])B(x,y,.255,x+.034,y+.431,t+.039,slate);
  for(const z of cuts){
    B(a,y,z-.028,b,y+.421,z,slate);
    B(a,y-.012,z-.03,b,y+.023,z-.021,ash);
  }
  for(let j=1;j<cuts.length;j++){
    const z=cuts[j-1],h=cuts[j]-z-.048,u=id*23+j*3;
    const count=Math.max(2,Math.floor((b-a-.052)/(.185+.012*(u%5)))),d=(b-a-.08)/count;
    const tilted=j>1||id%3===0;
    if(tilted){
      quad(v(a+.038,y+.148,z),v(b-.038,y+.148,z),v(b-.038,y+.289,z+h*.839),v(a+.038,y+.289,z+h*.839),metal);
      B(a+.034,y+.024,z,b-.034,y+.047,z+.022,zinc);
    }
    for(let i=0;i<count;i++){
      const k=u+i*13+(i*i%7),x=a+.041+d*i,w=d-.016;
      if((k+2*i)%9===1){
        const n=4+(k%3);
        for(let q=0;q<n;q++){
          const l=x+w*q/n,r=x+w*(q+1)/n-.002,z1=z+h*(.58+.065*((q+i)%6));
          B(l,y+.039,z,r,y+.267,z1,stocks[(q+k)%12]);
          panel(l+.001,r-.002,y+.035,z1-.066,z1-.049,bone);
        }
      }else if(k%8===2||k%8===5){
        const top=bundle(x,y+.056,z,w-.011,k,2+k%3);
        if(top-z<h-.164)facing(x+.017,y+.083,top,w*.764,h-(top-z)-.035,k+1,.063);
      }else facing(x+.002,y+.057,z+.006,w,h*(.763+.035*(k%7)),k,tilted?.091:.022);
    }
    if(u%3!==1){
      const x=a+.12+(b-a-.42)*((u*7)%13)/13;
      B(x,y-.019,z-.038,x+.105,y-.008,z+.008,bone);
      panel(x+.016,x+.078,y-.021,z-.024,z-.016,ink);
    }
  }
}
const ink=colour(0x312c29);
export function bmvShelves(p,l,r,index){
  const {axis,d}=p;
  const left=l<axis,n=left?2:7,dx=(r-l-.107)/n;
  const layouts=[[.336,.791,1.137,1.562,2.002,2.414],[.326,.721,1.197,1.526,1.922,2.323],[.337,.749,1.09,1.421,1.869,2.193,2.553],[.341,.828,1.169,1.581,1.993,2.461]];
  for(let i=0;i<n;i++){
    const a=l+.057+dx*i;
    casework(a,a+dx-.013,left?.367:.294+.063*(i%3),layouts[left?i:(i+2)%4],left?i+8:i);
  }
  if(index)return;
  for(const [u,z,w,h,c]of [[-.56,1.387,.267,.393,cream],[-.276,1.123,.207,.299,red],[.426,1.266,.279,.447,bone],[.237,1.937,.246,.227,bone],[-.681,1.973,.2,.166,lemon]]){
    const x=axis+u;
    panel(x,x+w,d-.028,z,z+h,c);
    for(let j=0;j<5;j++)panel(x+w*.127,x+w*(.864-.068*(j%3)),d-.033,z+h*(.17+.136*j),z+h*(.205+.136*j),j===4?navy:ink);
  }
  B(axis+1.169,-.063,.196,axis+1.493,.221,1.978,slate);
  B(axis+1.214,-.078,1.196,axis+1.452,-.057,1.781,green);
  B(axis+1.184,-.081,1.852,axis+1.466,-.06,1.933,brass);
}
