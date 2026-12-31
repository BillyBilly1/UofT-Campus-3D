// West side of Spadina, between NHVN and the curved courtyard. The
// second vestibule, directory, lighting and material breaks are interpretive.
import {B,v,quad,pole,rod,panel,roofPanel,letters,lamp,glass,red,slate,zinc,tin,cream,iron,daylight} from './kit.js';
import {paint,chamber,springDoor,milk,brass} from './joinery.js';
import {left,right,door,ramp,deck,grade,rise,run,arc} from '../../../simulation/spadina-centre.js';
const stone=paint(0x987f70,.0214), edge=paint(0xc5aa93,.0214), steel=paint(0x575c61,.421),
  tile=paint(0xbaa490,.0212),crimson=paint(0x992430,.277),pearl=paint(0xeaded0,.0214);
function apron(){
  const mid=(left+right)/2;
  for(let i=1;i<arc.length;i++){
    const [l,n]=arc[i-1],[r,m]=arc[i];
    const strip=(a,b,h,t,z,c)=>quad(v(l,a,z),v(r,b,z),v(r,t,z),v(l,h,z),c);
    for(let j=0;j<4;j++){
      const a=n+j*run,b=m+j*run,z=grade+rise*(j+1);
      quad(v(l,a,z-rise),v(r,b,z-rise),v(r,b,z),v(l,a,z),stone);
      strip(a,b,a+.052,b+.052,z,edge);
      strip(a+.052,b+.052,j===3?door:a+run,j===3?door:b+run,z,tile);
      for(const x of [l,r]){
        if(x!==left&&x!==right)continue;
        const e=x===left?a:b,f=j===3?door:e+run;
        const y=x===left?f:e,p=x===left?e:f;
        quad(v(x,y,.133),v(x,p,.133),v(x,p,z),v(x,y,z),stone);
      }
    }
  }
  // Three rails. Stop the end rail before the accessible side turn.
  for(const [i,n]of [[left+.067,arc[0][1]],[mid,arc[7][1]],[right-.067,arc.at(-1)[1]]]){
    const a=n+.046,b=a+3*run;
    for(const h of [.59,.934]){
      const x=v(i,a,grade+rise+h),y=v(i,b,deck+h);
      rod(x,y,.028,steel,8);
      rod(v(i,a-.212,grade+rise+h),x,.028,steel,8);
      if(i<mid)rod(y,v(i,.092,deck+h),.028,steel,8);
    }
    for(const d of [.193,.394,.619,.806]){
      const z=grade+rise*(1+Math.floor((d+.046)/run));
      pole(i,a+d,z-.017,grade+rise+.94+d*rise/run,.013,steel,6);
    }
    if(i<mid)for(let y=b+.169;y<.021;y+=.163)pole(i,y,deck-.017,deck+.941,.012,steel,6);
    for(const [p,z]of [[a-.204,grade],[a,grade+rise],[b,deck],...(i<mid?[[.092,deck]]:[])]){
      pole(i,p,z-.018,z+.939+(p<a?rise:0),.026,steel,7);
      pole(i,p,z-.01,z+.027,.075,tin,9);
    }
  }
  const p=right+ramp.length;
  const slope=(y,z)=>v(right,y,z+deck),foot=(y,z)=>v(p,y,z+grade);
  const {start:a,end:b}=ramp;
  quad(slope(a,0),foot(a,0),foot(b,0),slope(b,0),tile);
  for(const y of [a,b]){
    const h=v(right,y,.134),k=v(p,y,.134);
    if(y===a)quad(h,k,foot(y,0),slope(y,0),stone);
    else quad(k,h,slope(y,0),foot(y,0),stone);
    for(const z of [.092,.567,.948])rod(slope(y,z),foot(y,z),.024,steel,8);
    // The narrow inclined bars alone cannot close the space between
    // posts at torso height. Build real balusters to the lower guard.
    for(let j=1;j<40;j++){
      if(j%8===0)continue;
      const z=deck-(deck-grade)*j/40;
      pole(right+ramp.length*j/40,y,z+.082,z+.953,.012,steel,5);
    }
    for(let j=0;j<=5;j++){
      const z=deck-(deck-grade)*j/5;
      pole(right+ramp.length*j/5,y,z-.019,z+.961,.026,steel,7);
    }
  }
}
export function centreSteps(l,r,top){
  apron();
  const x=(left+right)/2;
  const a=left+.462,b=right-.493,t=top-1.127;
  // Separate high columns at the two edges, each on a square plinth.
  for(const u of [left+.114,right-.114]){
    const y=-2.749;
    B(u-.369,y-.365,.133,u+.369,y+.366,.944,stone);
    B(u-.38,y-.379,.928,u+.38,y+.375,1.026,pearl);
    B(u-.273,y-.382,.418,u+.274,y-.356,.811,crimson);
    for(let i=0;i<3;i++)panel(u-.188,u+.145+i*.017,y-.385,.502+.063*i,.518+.063*i,brass);
    pole(u,y,1.012,9.728,.311,pearl,18);
    for(const z of [1.06,4.855,9.583])pole(u,y,z,z+.122,.336,milk,18);
  }
  // Floor beams return into the matching structural levels.
  for(const z of [4.593,9.646]){
    for(const u of [left+.114,right-.114])B(u-.19,-2.93,z,u+.19,.023,z+.243,pearl);
    B(left-.16,-2.962,z,right+.18,-2.611,z+.257,pearl);
  }
  B(l,-.132,.133,left,.174,top,milk);
  for(const [z,c]of [[1.352,'$'],[2.158,'EUR'],[2.926,'CNY']])
    letters(c,l+.143,-.141,z,.224,c==='$'?.364:.117,iron,1,.01);
  B(left,-.029,.132,left+.141,door+.11,top,pearl);
  B(right-.162,-.028,.132,r,door+.112,top,pearl);
  chamber(left+.132,r-.157,deck,t,door,4.272,cream,slate,zinc,pearl);
  roofPanel(left,r,door,-.09,t,pearl);
  B(left,-.121,t,r,door+.028,top,pearl);
  letters('文華中心',x,-.19,t+.762,3.28,.486,crimson,1,.074);
  letters('CHINATOWN CENTRE',x,-.197,t+.269,5.427,.293,crimson,0,.062);
  for(const [p,q]of [[left+.133,a],[b,r-.159]]){
    panel(p,q,door,deck,t,glass);
    for(const h of [deck+.042,deck+.912,t-.08])B(p,door-.043,h,q,door+.021,h+.062,steel);
  }
  for(let i=0;i<3;i++){
    const u=a+(b-a)*i/3,f=u+(b-a)/3;
    springDoor(u,f,door,deck,t,steel,i===1?'222':'',true);
    B(u+.094,door+.135,deck-.009,f-.115,door+.99,deck+.013,crimson);
    B(u+.34,1.118,t-.04,f-.27,1.467,t+.02,daylight);
    if(i!==1)springDoor(u+.06,f-.06,3.939,deck,t,brass,'',true);
    else{
      B(u+.121,3.631,deck,f-.125,3.982,deck+2.49,iron);
      letters('222',x,3.598,deck+2.171,.752,.279,milk);
      for(let j=0;j<5;j++)panel(u+.248,f-.251,3.625,deck+.47+.304*j,deck+.695+.304*j,cream);
    }
  }
  lamp(x,-.436,t-.078,4.825,3.364,0xffdbac,2);
}
