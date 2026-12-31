// Court returns follow the City's massing ring. These are plausible sash and
// blind arrangements within existing openings, not surveyed private rooms.
// Codes refer to picture, divided light, transom, hung and side casements.
import {B,panel,rod,v,oak,cream,cast,tin,iron,daylight,bronze} from './kit.js';
import {paint,mould} from './joinery.js';
const cloth=paint(0xb89473),linen=paint(0xddd4bc),celadon=paint(0x7d9786),
  denim=paint(0x475966),honey=paint(0xae743f),oxblood=paint(0x713b35);
const openings={
  '141447/37':['p--t-', 'dtssp','hsdth',.19],
  '141447/39':['s--d','thhd','dssp',.22],
  '141447/41':['-tp','shd','hts',.17],
  '141447/43':['-d','st','hs',.24],
  '141447/45':['sp--t','dthhd','tsdhs',.21],
  '140162/0':['t-s--dp-d-t-','shthhdshtssh',null,.15],
  '140162/1':['p-dt','shst',null,.19],
  '140162/2':['sd--tt--dp--','hdsshdtsshth',null,.23],
  '140162/3':['-stp','sddh',null,.24],
  '141079/0':['-t-p-s','hppsts','shdhsd',.21],
  '141079/2':['-s-p-d','sdhhst','hthdsp',.25],
  '141047/1':['-p-t-d','shhdsd','httshs',.18],
  '141047/3':['-t-s-p','hpsdhs','shhstd',.24],
};
export function courtSash(id,k,n,j){
  const section=openings[id+'/'+k];
  if(!section)return;
  const code=section[j][n],side=code==='s',split=code==='d',transom=code==='t';
  return {code,sill:j?.246:section[3]+(side?.061:split?.037:0),depth:side?.148:split?.176:.11,
    bars:split?[.27,.73]:side?[.67]:transom?[.5]:[],rail:transom?.76:code==='h'?.49:side?.62:0};
}
export function courtRoom(id,k,i,j,a,c,b,t,code){
  const w=c-a,h=t-b,x=(a+c)*.5;
  const grille=id===140162&&!j&&(k===0&&i===10||k===2&&i===1);
  const right=code==='s'||code==='h',p=right?c:a,d=right?-1:1;
  const fabric=id===141047?(i<2?celadon:i===3?linen:denim)
    :id===141079?(i===1||i===4?cloth:i===5?oxblood:linen):code==='d'?denim:linen;
  const shade=code==='t'?(id===141047?.18:i===1?.47:.32)
    :code==='h'?(id===141079?(i<3?.33:.74):.61):code==='p'?.12:0;
  if(shade){
    const z=t-h*shade;
    panel(a+.021,c-.021,.399,z,t,fabric);
    mould(a+.017,c-.017,.367,.419,z-.026,z+.008,bronze);
    if(code==='h')for(let u=t-.109;u>z;u-=.123)panel(a+.025,c-.025,.392,u,u+.017,cream);
  }else{
    const sw=w*(code==='s'?.272:.146);
    for(const side of code==='d'?[a,c]:[p]){
      const l=side===a?a+.01:c-sw-.01;
      for(let n=0;n<4;n++){
        const u=l+n*sw/4;
        panel(u,u+sw*.28,.406+(.037*(n%2)),b+(right?.13:.038),t,n%2?fabric:linen);
      }
    }
  }
  // Separate window heads from the wall behind them. One narrow bookcase
  // returns toward the glass while the opposite wall stays in the shade.
  const l=right?c-.23*w:a+.01,r=right?c-.01:a+w*.23;
  if(code==='s'||code==='t'){
    B(l,1.235,b,r,1.671,t,code==='t'?celadon:denim);
    panel(l+.015,r-.015,1.231,b+.09,t-.12,cloth);
  }else if(code==='d'){
    panel(a+.22*w,c-.22*w,1.655,b+h*.37,t-h*.18,oak);
    panel(a+.26*w,c-.26*w,1.644,b+h*.41,t-h*.22,linen);
    panel(x-.14*w,x+.172*w,1.637,b+h*.47,b+h*.583,celadon);
  }
  if(j>0){
    // Away from the sidewalk keep the sash and blind profile but give the
    // exposed rooms distinguishable silhouettes at the rear and sill.
    if(id===141047){
      if(i>=4){
        B(a+.036,.87,b,c-.066,1.177,b+.221,honey);
        B(a+.047,1.165,b,c-.063,1.209,b+.64,celadon);
        panel(x-w*.173,x+w*.264,1.189,b+.29,b+.526,cream);
      }else if(j===1){
        B(a+.074,.923,b,c-.061,1.34,b+.396,i<2?denim:oak);
        rod(v(x,1.083,b+.392),v(x,1.083,b+.827),.017,bronze,5);
        rod(v(x,1.083,b+.765),v(x,1.083,b+.937),.15,linen,7,.071);
      }else panel(a+.037,c-.042,1.665,b+.023,t-.034,i<2?denim:cloth);
    }else if(id===141079){
      if(i===1||i===5){
        const q=i===1?x-w*.146:x+w*.073;
        B(q-.135,.813,b,q+.133,1.17,t-.189,i===1?oak:denim);
        for(let h=b+.146;h<t-.539;h+=.342)panel(q-.101,q+.104,.811,h,h+.249,linen);
      }else if(j===1)panel(a+.036,c-.046,1.657,b+.071,t-.093,celadon);
    }else if(k===0&&(i===0||i===2||i===8||i===9)){
      panel(a+.046,c-.035,1.669,b+.016,t-.021,i<4?celadon:honey);
      B(a+.062,.687,b,c-.053,1.117,b+.354,i<4?denim:linen);
      B(a+.073,1.105,b+.314,x,1.187,b+.631,oak);
    }
    return;
  }
  if(id===140162&&k===0&&(i===0||i===2||i===5||i===8)){
    // Keep the basement sill clear. The two corner bays face into the
    // living spaces, the narrower middle sash onto a writing desk.
    if(i===2||i===8){
      const p=x+(i===2?-.122:.161);
      B(a+.022,.856,b+.268,c-.043,1.401,b+.341,i===2?oak:linen);
      for(const u of [a+.079,c-.128])B(u,.92,b,u+.051,1.346,b+.272,iron);
      if(i===2){
        B(p-.074,1.203,b+.339,p+.075,1.341,b+.689,cast);
        B(p-.301,1.142,b+.511,p+.337,1.243,b+.896,iron);
        panel(p-.258,p+.295,1.139,b+.561,b+.856,denim);
        B(p-.196,.909,b+.34,p+.194,1.066,b+.373,tin);
      }else{
        rod(v(p,1.186,b+.341),v(p-.092,1.12,b+.941),.018,bronze,6);
        rod(v(p-.092,1.12,b+.939),v(p-.281,1.097,b+.836),.123,daylight,8,.064);
        for(const [n,m] of [celadon,cloth,linen].entries()){
          const z=b+.338+.058*n;
          B(p-.301,.98,z,p-.084,1.217,z+.062,m);
        }
      }
    }else{
      const left=i===0,u=left?c-w*.344:a+w*.296;
      B(a+.131,.909,b,c-.138,1.211,b+.656,left?denim:celadon);
      B(a+.078,.655,b,c-.094,1.106,b+.296,left?denim:honey);
      B(u-.143,.726,b+.293,u+.172,.936,b+.566,left?linen:oxblood);
      const z=b+.826;
      B(a+.242,1.413,z,c-.215,1.677,z+.057,oak);
      for(const [n,m] of (left?[bronze,cloth,oxblood,linen]:[cast,denim]).entries()){
        const y=left?a+.381+n*.102:c-.517+n*.099;
        B(y,1.449,z+.053,y+.089,1.637,z+.393-(n%3)*.044,m);
      }
    }
  }else if((id===141079&&i===1)||(id===141047&&i===5)){
    const left=id===141047, u=left?a+.1*w:x;
    B(a+.025,.799,b,c-.023,1.206,b+.32,left?celadon:oak);
    B(a+.012,.759,b+.318,c-.021,1.257,b+.371,left?oak:cream);
    for(const [n,m] of [iron,linen,oxblood,denim].entries()){
      const p=u+w*.082*n;
      B(p,.812,b+.367,p+.075*w,1.049,b+.647-(n%3)*.031,m);
    }
    const y=left?c-w*.237:a+w*.218;
    B(y-.119,.869,b+.369,y+.116,1.076,b+.673,honey);
    B(y-.068,.915,b+.669,y+.065,1.036,b+.777,tin);
  }else if(grille){
    mould(a+.116,c-.113,-.035,.007,b-.378,b-.138,iron);
    for(let n=0;n<4;n++)panel(a+.14,c-.14,-.04,b-.339+.049*n,b-.321+.049*n,tin);
    B(a+.086,.92,b,c-.084,1.671,b+.655,cast);
    panel(a+.142,c-.135,.916,b+.068,b+.572,denim);
    B(c-.278,.883,b+.425,c-.174,.92,b+.473,tin);
  }else if(code==='d'||code==='p'){
    const u=p+d*w*.36;
    B(a+.057,.867,b,c-.051,1.318,b+.234,code==='d'?oxblood:denim);
    B(a+.067,1.295,b+.196,c-.057,1.55,b+.64,code==='d'?oxblood:denim);
    B(u-.136,.968,b+.236,u+.14,1.278,b+.525,cloth);
  }else{
    B(a+.05,.949,b,c-.06,1.487,b+.304,oak);
    B(a+.027,.898,b+.302,c-.033,1.519,b+.34,cream);
    const u=x+w*.09*d;
    if(code==='t'){
      rod(v(u,1.14,b+.34),v(u,1.14,b+.766),.028,bronze,5);
      rod(v(u,1.14,b+.695),v(u,1.14,b+.885),.179,cream,8,.103);
    }else for(const [dx,z,m] of [[-.235,.53,honey],[-.174,.59,denim],[-.104,.572,oxblood],[.079,.682,linen]])
      B(u+dx,1.017,b+.34,u+dx+.052,1.28,b+z,m);
  }
}
export function courtEntrance(id,k,i,l,r,t){
  if(!openings[id+'/'+k])return;
  const x=(l+r)/2,s=id===140162?.262:id===141079?.481:.598,z=Math.min(t-.157,s+2.184);
  const shade=id===140162?bronze:id===141047?cast:cream;
  if(id===140162){
    // Flat canopies have a wall return beneath the front edge.
    for(const p of [x-.63,x+.63])rod(v(p,-.012,z-.292),v(p,-.449,z+.049),.022,iron,4);
    const p=i===1||i===4||i===9?x+.166:x-.169;
    B(p-.112,.722,z-.099,p+.112,.944,z-.065,iron);
    B(p-.087,.743,z-.136,p+.087,.923,z-.097,daylight);
    B(p-.026,.805,z-.07,p+.023,.851,z,tin);
  }else{
    for(const p of [l+.093,r-.087]){
      mould(p-.071,p+.071,-1.24,-1.102,z-.137,z+.027,shade);
      mould(p-.065,p+.065,-1.235,-1.116,.145,.373,shade);
    }
    if(id===141047)mould(l+.036,r-.043,-1.274,-1.186,z-.079,z+.05,oak);
  }
  const p=x+(i===1||i===4?.21:-.21);
  panel(p-.17,p+.17,1.672,s+.54,z-.21,id===141447?denim:cloth);
  for(const h of [z-.74,z-.43])mould(p-.175,p+.175,1.414,1.68,h,h+.034,shade);
}
