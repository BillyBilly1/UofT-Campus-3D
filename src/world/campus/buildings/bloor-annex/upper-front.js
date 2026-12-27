import {lorettoUpper} from './loretto-row.js';
import {brownFront,evaUpper} from './brown-house.js';
// Separate masonry piers, open window wells, sash and room. All dimensions
// in metres. Only exposed faces are cut for the small rolled metal sections.
import {M,B,v,X,Y,Z,place,face,rod,panel,quad,tri,glazing,cream,zinc,ash,lead,brass,charcoal,oak,pair,span} from '../bloor/detail.js';
import {majorWest} from './major-west.js';
import {typeLine} from './shop-type.js';
import {storeys} from './storeys.js';
import {ink,white,lit,mat} from './counter.js';
const chalk=mat(0xe7e1d5,.0212), limestone=mat(0xc3b190,.0212), putty=mat(0xab9a84,.0212), 
  clay=mat(0x9c4e3a,.0215), oxide=mat(0x563e34,.42), pine=mat(0x32453e,.35),
  frame={ink,ivory:white,buff:mat(0xd4c6aa),ash:mat(0x695e52,.42),oxide,pine,alloy:zinc};
const shade=(m,s)=>new M([16,8,0].reduce((a,i)=>a+(Math.min(255,Math.round(((m.col>>i)&255)*s))<<i),0),m.g);
const units={s:1,d:1.24,t:1.69,c:1.3,a:1.07,f:1,l:1.86,b:1.82,r:2.09,p:.85};
const fill={s:.54,d:.73,t:.785,c:.62,a:.59,f:.656,l:.853,b:.841,r:.948,p:0};
const widths={553:[4.758,2.716],483:[2.31,4.21,2.58,2.37],527:[2.68,2.08,2.66],334:[3,2.74,3.22,3.56,3,2.68,3.42,3.35],360:[2,4,4,5,3,3,4,5,3,4,2],
  394:[3.2,3.6,4.4,3.6,3.2],410:[2,1.1,1.7,2.4],430:[1.1,1],432:[3.012,3.047,4.004],440:[1,1],442:[5.9,7.8],
  460:[1.9,2.8,2.1,2.8],490:[3.3,1.35],500:[3,5,3],532:[2.7,5.4,4.4],
  568:[3.3,2.9,2.64,3.14,3.15],572:[2.23,1.94,1.94,1.94,2.23],580:[2.1,2.75,3.51,4.3,2.15],
  415:[2.5,3.18,2.5],459:[3.6,6.5,3.4],467:[1.3,3.8,1.3],481:[2.48,3.04,3.45,3.05,2.91,3.22,2.57],
  503:[4,7.55,4],509:[2.98,2.38,2.56],511:[1.3,2,2,1.4],
  539:[3.12,2.35,3.12],559:[1.7,2.12,2.56,2.32,1.92],565:[4.8,3.34,2.17,2.19,3.43]};
const interiors=[0x443c38,0x918171,0x665d55,0xb8a286,0x646569,0x65554d,0xa59e89];
function room(l,r,y,z,h,use,id){
  const w=r-l,d=y+Math.min(2.57,w*.61+1),height=h-z;
  const back=mat(interiors[id%7],.37912+(id%4)*.00005);
  panel(l,r,d,z,h,back);
  for(const x of [l,r])face(v(x,y,z),Y.scale(d-y),Z.scale(height),putty);
  face(v(l,y,z-.002),X.scale(w),Y.scale(d-y),oak);
  face(v(l,y,h+.002),X.scale(w),Y.scale(d-y),putty);
  if(use==='none')return;
  const curtain=use==='curtain'||(use==='home'&&id%3===0);
  if(curtain){
    const linen=[cream,mat(0x97836d),white,mat(0xa4a3a3)][id%4];
    for(const edge of pair){
      const a=edge<0?l:r,b=-edge*w*(.12+((id+edge)%4)*.071)/6;
      for(let j=0;j<6;j++)quad(v(a+b*j,y+.12+j%2*.07,z),v(a+b*(j+1),y+.19-j%2*.07,z),v(a+b*(j+1),y+.19-j%2*.07,h),v(a+b*j,y+.12+j%2*.07,h),j%2?linen:shade(linen,.82));
    }
  }else if(use==='blind'||(use==='office'&&id%3)){
    const drop=height*(.17+.14*(id%6));
    for(let a=h-.08;a>h-drop;a-=.077)quad(v(l,y+.151,a),v(r,y+.151,a),v(r,y+.18,a+.058),v(l,y+.18,a+.058),id%2?cream:putty);
    for(const x of [l+w*.17,r-w*.17])panel(x,x+.009,y+.148,h-drop,h,white);
  }else if(use==='studio'||use==='office'){
    B(l+.05,d-.87,z+.096,r-.05,d-.38,z+.152,oak);
    B(l+w*.28,d-.68,z+.17,l+w*.58,d-.57,z+.52,ink);
    B(l+.11,d-.16,z+.13,r-.12,d-.05,z+.18,charcoal);
    for(let i=0;i<6;i++)panel(l+w*(.45+.048*i),l+w*(.492+.048*i),d-.175,z+.18,z+.48+(i%3)*.083,[pine,oxide,putty][(i+id)%3]);
  }else if(id%2){
    const x=l+.29*w;
    B(x-.087,y+.24,z,x+.087,y+.41,z+.143,clay);
    for(let i=-2;i<=2;i++)tri(v(x-.036,y+.31,z+.138),v(x+i*.096,y+.28,z+.497-.1*Math.abs(i)),v(x+.037,y+.32,z+.12),pine);
  }
  if(id%4===1||use==='office'||use==='studio')
    B(l+w*.18,d-.82,h-.16,r-w*.18,d-.64,h-.127,id%4?lit:white);
}
function segment(l,r,base,rise,top,m,trim,join,fan,depth,plain=false){
  const n=fan?16:12,mid=(r+l)/2,w=(r-l)/2;
  const point=(i,t,y)=>v(mid-(w+t)*Math.cos(Math.PI*i/n),y,base+(rise+t)*Math.sin(Math.PI*i/n));
  for(let i=0;i<n;i++){
    const a=point(i,0,0),b=point(i+1,0,0);
    quad(a,b,v(b.x,0,top),v(a.x,0,top),m);
    quad(b,a,point(i,0,depth+.04),point(i+1,0,depth+.04),trim);
    const key=i===n/2-1||i===n/2,d=key?-.105:-.061,t=key?.229:.175;
    quad(point(i,0,d),point(i+.952,0,d),point(i+.952,t,d),point(i,t,d),key?chalk:trim);
    quad(point(i+1,0,d),point(i,0,d),a,b,trim);
    quad(point(i,t,d),point(i+1,t,d),point(i+1,t,0),point(i,t,0),putty);
    quad(point(i+1,0,depth-.045),point(i,0,depth-.045),point(i,-.058,depth-.045),point(i+1,-.058,depth-.045),join);
    tri(point(i+1,0,depth),point(i,0,depth),v(mid,depth,base),glazing(-7));
    tri(point(i+1,0,depth+.67),point(i,0,depth+.67),v(mid,depth+.67,base),mat(0x534840,.37917));
    if(fan&&!plain&&i%2===0&&i)rod(v(mid,depth-.04,base),point(i,-.03,depth-.04),.017,join,4);
  }
}
export function sash(l,r,z,head,top,c,m,join,trim,use,id,no=0){
  const w=r-l,height=head-z,mid=(r+l)/2;
  const fan=c==='f',arch=fan||c==='a',loft=c==='l'||c==='r';
  const rise=arch?Math.min(w*(fan||no===572?.5:.183),height*.41):0,h=head-rise;
  const y=no===362?.091:c==='l'?.244:c==='r'?.145:arch?.205:.172;
  if(arch)segment(l,r,h,rise,top,m,trim,join,fan,y,no===471);
  if(no===572){
    const p=(k,t)=>v(mid+(rise+t)*Math.cos(k*Math.PI/16),.128,h+(rise+t)*Math.sin(k*Math.PI/16));
    for(let j=0;j<16;j++){
      tri(v(mid,.128,h),p(j,0),p(j+1,0),glazing(-7));
      rod(p(j,-.022),p(j+1,-.022),.024,join,5);
    }
  }
  else if(!arch)panel(l,r,0,h,top,m);
  for(const x of [l,r])face(v(x,0,z),Y.scale(y+.04),Z.scale(h-z),m);
  if(!arch)face(v(l,0,h),X.scale(w),Y.scale(y+.05),m);
  B(l-.074,loft?-.069:-.138,z-.103,r+.074,y+.15,z+.014,loft?lead:trim);
  if(!loft)B(l-.065,-.114,z-.146,r+.065,.036,z-.097,putty);
  if(!arch&&!loft){
    const span=Math.max(4,Math.round(w/.118));
    B(l-.09,-.027,h,r+.09,.012,h+.163,trim);
    for(let k=0;k<span;k++)panel(l+w*k/span,l+w*(k+.9)/span,-.034,h+.01,h+.155,k%3?m:shade(m,.9));
    if(trim===chalk||no===415)B(l-.15,-.115,h+.16,r+.15,.04,h+.219,trim);
  }
  const cut=no===572?2:no===568?10:c==='l'?Math.max(3,Math.round(w/.69)):c==='r'?Math.max(1,Math.round(w/(no>=558&&no<=564?.85:1.37))):c==='d'||c==='c'?2:c==='t'?3:1;
  for(let j=0;j<cut;j++){
    const a=l+w*j/cut,b=l+w*(j+1)/cut;
    panel(a,b,y,z,h,glazing(-7));
    room(a,b,y+.043,z,h,use,id+j*9);
    if(j)B(a-.033,y-.094,z,a+.033,y+.047,h,join);
    if(c==='l'||(c==='r'&&no>=558&&no<=564)){
      if(j)B(a-.02,-.136,z-.045,a+.02,y,h+.051,join);
      if(c==='l')panel(a,a+(b-a)*.49,y-.017,z+.04,h-.034,glazing(-8));
    }
    if(!loft&&c!=='c'&&j===0)B(a+.085,y-.067,z+.033,a+.232,y-.03,z+.058,brass);
  }
  for(const x of [l+.031,r-.031])B(x-.034,y-.088,z,x+.034,y+.062,h,join);
  const bars=no===572?[0,1]:c==='l'?[0,.32,.66,1]:c==='c'?[0,1]:c==='r'?[0,.78,1]:[0,fan?.61:use==='studio'?.69:.495,1];
  for(const t of bars){
    const u=z+(h-z)*t;
    B(l,y-(t===0?.091:.066),u-.032,r,y+.031,u+.032,join);
    if(t>0&&t<1&&!loft)panel(l,r,y-.073,u+.033,u+.046,trim);
  }
}
export function oriel(l,r,s,h,trim,square=false,painted=false){
  const w=r-l,d=square?.454:painted?.433:.604,e=square?.06:painted?.183:.237;
  const corners=[[l,0],[l+w*e,-d],[r-w*e,-d],[r,0]];
  room(l,r,.039,s,h,'curtain',11);
  for(const top of [s,h]) {
    const pts=corners.map(([x,y])=>v(x,y,top));
    quad(...pts,lead);
    for(let i=1;i<4;i++)span(corners[i-1],corners[i],b=>{
      B(-.033,-.069,top-.109,b+.033,.034,top+.078,painted?cream:ink);
      B(-.051,-.104,top+.045,b+.051,.07,top+.089,painted?chalk:zinc);
    });
  }
  for(let i=1;i<4;i++)span(corners[i-1],corners[i],b=>{
    panel(0,b,.011,s,h,glazing(-7));
    for(const x of [0,b])B(x-.037,-.043,s,x+.037,.082,h,trim);
    if(i===2&&!painted)for(const x of [b*.33,b*.67])B(x-.021,-.03,s,x+.021,.048,h,trim);
    for(const z of painted?[s+.077,s+.315*(h-s),h-.093]:[s+.104,s+.58*(h-s),h-.088])B(0,-.037,z,b,.054,z+.049,trim);
    if(i===2&&!painted)for(const x of [b*.14,b*.86]){
      B(x-.079,-.029,s-.29,x+.079,.125,s-.094,ink);
      B(x-.099,-.045,s-.195,x+.099,.089,s-.116,lead);
    }
  });
}
// Opposite levels of the two neighbouring red-brick houses beside
// Lee's Palace project into shallow canted bays. The pale skirt is
// carried around both returns, with a folded metal cap above the lights.
function leeBay(l,r,bottom,s,h,lower){
  const w=r-l,e=w*.183;
  const vertices=[[l,0],[l+e,-.433],[r-e,-.433],[r,0]];
  const copper=mat(0x75483c,.41);
  oriel(l,r,s,h,frame.ivory,false,true);
  for(let i=0;i<3;i++)span(vertices[i],vertices[i+1],b=>{
    B(0,-.062,bottom-.014,b,.051,s-.065,putty);
    const count=Math.ceil(b/.141);
    for(let j=0;j<count;j++){
      const a=b*j/count;
      B(a,-.082,bottom+.036,a+b/count-.005,.023,s-.089,chalk);
    }
    B(-.02,-.113,bottom-.044,b+.02,.03,bottom+.037,frame.ash);
    B(-.047,-.143,h+.078,b+.047,.039,h+.152,copper);
    const cap=lower?.268:.132;
    quad(v(-.044,-.142,h+.151),v(b+.044,-.142,h+.151),v(b,.307,h+cap),v(0,.307,h+cap),copper);
    if(i===1)B(b*.5-.051,-.054,s,b*.5+.051,.063,h,frame.ivory);
  });
  B(l+.084,-.402,bottom-.012,r-.084,.145,s-.066,lead);
}
function coping(w,h,m,type,trim,no){
  const belt=(y,z,t,mat)=>B(.005,-y,h+z,w-.005,.21,h+z+t,mat);
  belt(.072,-.057,.164,m);
  belt(.105,.107,.048,type==='office'?white:lead);
  if(type==='steel'||type==='office'||type==='screen'){
    belt(.146,-.119,.145,type==='steel'?charcoal:trim);
    const len=2.62;
    for(let x=len;x<w;x+=len)B(x,-.152,h-.12,x+.011,-.141,h+.155,zinc);
    return;
  }
  const painted=no===559||no===561||no===563;
  const cap=no>=491&&no<=499?pine:painted?mat(0xa93529,.42):type==='bracket'?frame.ash:trim;
  const dentil=['dentil','dogtooth','bracket','corbel'].includes(type);
  if(dentil){
    const n=Math.round((w-.24)/({dentil:.228,dogtooth:.178,bracket:.715,corbel:.483}[type]));
    belt(.09,-.293,.065,cap);
    for(let j=0;j<n;j++){
      const x=.12+(j+.5)*(w-.24)/n;
      if(type==='dogtooth'){
        const tip=v(x,-.139,h-.225),t=Z.scale(.159);
        for(const p of pair){const a=v(x+p*.084,-.032,h-.225);quad(a,tip,tip.add(t),a.add(t),p<0?m:shade(m,.74));}
      }else{
        const bracket=type==='bracket',b=type==='dentil'?.057:.091;
        B(x-b,bracket?-.291:-.166,h-.232,x+b,.016,h-.04,cap);
        if(bracket||type==='corbel'){
          B(x-b*.73,-.125,h-.41,x+b*.73,.025,h-.224,cap);
          B(x-b*1.1,-.169,h-.369,x+b*1.1,.026,h-.328,cap);
          if(bracket)rod(v(x,-.262,h-.213),v(x,-.08,h-.498),.065,cap,6);
        }
      }
    }
  }
  const over=type==='bracket'?.31:type==='brick'?.089:.198;
  belt(over,-.069,.069,cap);
  belt(over+.045,0,.068,cap);
  if(type==='stone'||painted||dentil)belt(over+.017,.069,.04,painted?cap:lead);
  if(type==='step'){
    for(let i=0;i<3;i++){
      const u=w*(.115+i*.091);
      B(u,-.043,h+.152+i*.16,w-u,.316,h+.312+i*.16,m);
      B(u-.025,-.119,h+.271+i*.16,w-u+.025,.35,h+.318+i*.16,trim);
    }
  }
  if(type==='gable'){
    const a=v(.15,-.014,h+.15),b=v(w/2,-.014,h+1.45),c=v(w-.15,-.014,h+.15);
    tri(a,c,b,m);
    for(const p of [a,c]){
      rod(p,b,.13,trim,4);
      quad(p,b,b.add(Y.scale(1.24)),p.add(Y.scale(1.24)),lead);
    }
    for(let i=0;i<5;i++)B(w/2-.266+i*.024,-.114,h+.452+.091*i,w/2+.266-i*.024,.021,h+.51+.091*i,oxide);
  }
}
function balcony(w,z,k){
  B(.111,-1.054,z-.089,w-.111,.19,z+.059,lead);
  for(const x of [.137,w-.137])B(x-.04,-1.021,z,x+.04,-.95,z+1.064,ink);
  for(let x=.187;x<w-.135;x+=.129)panel(x,x+.021,-1.036,z+.064,z+1.036,ink);
  B(.076,-1.057,z+1.031,w-.076,-.963,z+1.084,ink);
  for(let x=.193;x<w-.184;x+=1.458)rod(v(x,-1,z-.058),v(x,0,z-.486),.041,ink,5);
  if(!k)for(const x of [w*.16,w*.27,w*.67])B(x,-.89,z+.881,x+.943,-.61,z+1.083,lead);
}
// 572. The west blade hides part of the first of five arches in the street photograph.
function mansard(w,h){
  const red=mat(0x99473f,.34),umber=mat(0x74413a,.34),flame=mat(0xc74029,.37),finial=mat(0xb88259,.32);
  const slope=v(0,1.255,2.245),left=v(.018,-.371,h-.073),right=v(w-.018,-.371,h-.073);
  quad(left,right,right.add(slope),left.add(slope),umber);
  quad(left.add(slope),right.add(slope),v(w-.018,1.347,h),v(.018,1.347,h),oxide);
  for(const [a,s]of [[left,-1],[right,1]]){
    const b=v(a.x,1.347,h),c=a.add(slope);
    tri(a,s===1?b:c,s===1?c:b,red);
    rod(a,c,.079,cream,6);
  }
  const tones=[red,mat(0xb25946,.33),mat(0x924238,.34)],pitch=(w-.115)/52;
  for(let j=0;j<11;j++)for(let i=0;i<52;i++){
    const base=left.add(v(.051+pitch*i,0,0)).add(slope.scale(j/11));
    const point=(k,t)=>base.add(v(k*pitch/4,-.032-.058*Math.sin(k*.7854)+.027*t,0)).add(slope.scale(t/11));
    for(let k=0;k<4;k++){
      const a=point(k,0),b=point(k+1,0);
      quad(a,b,point(k+1,1),point(k,1),tones[(i+7*j+i*j)%3]);
      quad(a,a.add(Y.scale(.037)),b.add(Y.scale(.037)),b,umber);
    }
  }
  rod(left,right,.068,cream,8);
  rod(left.add(slope),right.add(slope),.082,red,8);
  for(const x of [.174,w-.174]){
    B(x-.182,.337,h-.01,x+.182,1.081,h+2.222,chalk);
    B(x-.212,.309,h+2.18,x+.212,1.099,h+2.272,finial);
    for(const [z,a,b,r]of [[2.272,.118,.062,.132],[2.404,.062,.198,.239],[2.643,.198,.17,.166],[2.809,.17,.1,.079],[2.888,.1,.139,.082]])
      rod(v(x,.68,h+z),v(x,.68,h+z+r),a,finial,10,b);
    B(x-.071,-1.012,4.667,x+.071,-.085,7.237,x<1?ink:pine);
    for(const y of [-1.038,-.078])B(x-.083,y,4.653,x+.083,y+.043,7.248,zinc);
    for(const z of [4.677,7.211])B(x-.083,-1.032,z,x+.083,.021,z+.042,zinc);
    for(const s of pair)place(v(x+s*.074,-.543),Y.scale(s),()=>{
      if(x>1){
        for(const [j,ch] of [...'Nutrition'].entries())typeLine(ch,.038,-.021,6.811-j*.242,.156,.202,lit,1,.018);
        typeLine('Herbs',-.188,-.021,6.993,.374,.123,cream,1,.019);
      }else{
        for(let i=0;i<3;i++){
          const z=6.675-i*.729,c=[pine,mat(0x52acc2,.42),flame][i];
          for(let j=0;j<4;j++)B(-.216+j*.107,-.02,z-.23,-.143+j*.107,-.001,z+.102+.112*Math.sin(i+j),c);
          B(-.181,-.025,z-.358,.181,-.012,z-.314,cream);
        }
      }
    });
  }
  B(.036,-.178,4.196,w-.033,.031,4.354,limestone);
  for(let i=0;i<9;i++){
    const x=.587+(w-1.174)*i/8;
    rod(v(x,-.177,4.245),v(x,-.637,4.262),.026,oxide,6);
    rod(v(x,-.637,4.262),v(x,-.868,4.021),.032,flame,7,.153);
    rod(v(x,-.867,4.02),v(x,-.885,4.003),.119,lit,7);
  }
}
const paleSill=mat(0xd4bd9e,.0212);
import {healUpper} from './shop-380.js';
export function streetElevation(no,w,z,h,floors,m){
  if(no===512){
    // Effort's oblique view and the return beside 520. Solid panels with
    // widely spaced control joints, a low reveal and a folded flashing.
    const skin=mat(0xcac0ab,.0214),seam=mat(0x837966,.0214);
    B(0,.001,z,w,.204,h,seam);
    const xs=[0,w*.377,w*.699,w],zs=[z,z+.356,h-.391,h];
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)
      B(xs[i]+.01,-.039,zs[j]+.012,xs[i+1]-.01,.031,zs[j+1]-.008,j===2?chalk:skin);
    B(.002,-.113,h-.064,w-.002,.369,h+.033,zinc);
    B(.002,-.124,h-.095,w-.002,-.088,h-.018,cream);
    for(const x of [w*.377,w*.699])B(x-.021,-.131,h-.113,x+.021,.336,h+.04,putty);
    return;
  }
  if(no===520||no===522||no===524||no===526)return lorettoUpper(no,w,z,h);
  if(no===344)return brownFront(w,z,h);
  if(no===454)return evaUpper(w,z,h,m);
  if(no===380)return healUpper(w,z,h,m);
  if(majorWest(no,w,z,h))return;
  if([558,560,562,564].includes(no))return bathurstRibbon(no,w,z,h);
  const [rows,sill,head,tone,type,use,,accent]=storeys[no],plans=rows.split('/');
  const join=frame[tone],trim=accent==='stone'||accent==='quoins'?chalk:accent==='tooth'?shade(m,1.14):type==='steel'?zinc:limestone;
  const cut=(h-z)/Math.max(1,floors);
  if(!floors)panel(0,w,0,z,h,m);
  for(let k=0;k<floors;k++){
    const bottom=z+k*cut,top=bottom+cut,pattern=plans[Math.min(k,plans.length-1)];
    let weights=[...pattern].map(ch=>units[ch]);
    if(widths[no]?.length===pattern.length)weights=widths[no];
    const unit=w/weights.reduce((a,b)=>a+b);
    let a=0;
    for(const [i,c] of [...pattern].entries()){
      const b=a+unit*weights[i],x=(a+b)/2;
      const y=bottom+(no===558?sill*.01:Math.min(sill*.01,cut*.283)),u=top-Math.min(head*.01,cut*.297);
      const leePair=no===533||no===535;
      const width=leePair?(c==='b'?.564:.208)*w:no===523?.143*w:accent==='row'?.193*w:no===483?1.031:no===527?1.069:no===471?1.414:no===440&&k===0?2.538:
        (b-a)*(no===432?i===2?.809:.548:fill[c]);
      const l=x-width/2,r=x+width/2;
      if(c==='p')panel(a,b,0,bottom,top,m);
      else{
        panel(a,l,0,bottom,top,m);panel(r,b,0,bottom,top,m);
        panel(l,r,0,bottom,y,m);
        if(c==='b'){
          panel(l,r,0,u,top,m);
          if(no===432)wienerBay(l,r,bottom,y,u,top,k);
          else if(leePair)leeBay(l,r,bottom,y,u,no===533);
          else oriel(l,r,y,u,join,no===440,no===553);
          if(no===553){
            const e=(r-l)*.183;
            const west=l+e,east=r-e;
            B(x-.054,-.519,y,x+.054,-.378,u,white);
            for(const t of [west+.061,east-.061]){
              B(t-.043,-.537,bottom,t+.043,-.394,top,white);
            }
            if(!k)airBox(x+.48,-.783,y+.071,.726);
            for(let j=0;j<3;j++){
              const t=west+.059+j*(east-west-.114)/3;
              B(t,-.553,u+.066,t+.554,-.487,top-.077,cream);
              B(t+.041,-.57,u+.103,t+.511,-.528,top-.117,white);
            }
            for(const [p,q] of [[[l,0],[l+e,-.433]],[[l+e,-.433],[r-e,-.433]],[[r-e,-.433],[r,0]]]){
              span(p,q,b=>{
                B(0,-.071,bottom,b,.034,y,cream);
                B(0,-.067,u,b,.02,top,cream);
                for(let j=0;j<3;j++)B(.047,-.08,u+.033+j*.142,b-.047,-.034,u+.151+j*.142,white);
                B(-.04,-.16,top-.065,b+.04,.06,top+.034,cream);
                for(const x of [.018,b-.097]){
                  B(x,-.114,bottom,x+.081,-.031,top,white);
                  B(x+.028,-.132,y,x+.046,-.079,u,cream);
                }
                for(const x of [.14,b-.187])B(x,-.095,bottom+.027,x+.052,.013,y-.045,white);
                B(.115,-.101,bottom+.095,b-.103,-.042,bottom+.141,white);
              });
            }
          }
        }else sash(l,r,y,u,top,c,m,join,trim,use,no+i*3+k*17,no);
      }
      if(no===553){
        if(i===1)B(l-.123,-.137,u+.021,r+.123,.062,u+.209,chalk);
        for(let j=0;j<8;j++)for(const x of [a+.073,b-.094])
          B(x-.074,-.05,bottom+.171+j*.339,x+.08,.066,bottom+.214+j*.339,m);
        if(k===1)for(let j=0;j<3;j++){
          const x=a+(j+.5)*(b-a)/3;
          B(x-.491,-.049,top-.353,x+.49,.031,top-.09,m);
          B(x-.445,-.083,top-.31,x+.455,.012,top-.158,clay);
        }
      }
      if(accent==='pilaster'||no===360){
        B(a,-.134,bottom,a+.175,.04,top,trim);
        B(a-.018,-.181,top-.331,a+.193,.074,top-.227,trim);
      }
      a=b;
    }
    if(accent==='row'||no===486){
      for(const x of [w*.25,w*.75]){
        const radius=no===486?.271*w/2:.193*w/2;
        const y=bottom+sill*.01,t=top-head*.01;
        B(x-radius-.054,-.139,y-.114,x+radius+.054,.094,y+.021,paleSill);
        B(x-radius-.038,-.113,t,x+radius+.038,.046,t+.225,paleSill);
        for(const direction of pair)for(const z of [t-.118,t-.674]){
          const p=x+direction*radius;
          B(p-.124,-.049,z,p+.124,.042,z+.094,limestone);
        }
        if(no===497)B(x-radius+.016,.047,t-.63,x+radius-.016,.192,t-.581,frame.buff);
      }
    }
    if(no===480){
      // The full-height pair has a railing bolted directly to the jambs.
      const a=w*.211,b=w*.789,s=bottom+.189,high=s+1.073;
      B(.003,-.091,bottom,w-.003,.067,bottom+.153,zinc);
      B(.003,-.121,bottom+.149,w-.003,.081,bottom+.177,lead);
      for(const x of [a,b]){
        B(x-.052,-.16,s,x+.052,.145,high,ink);
        for(const z of [s+.073,high-.166]){
          B(x-.067,-.044,z-.072,x+.067,.019,z+.079,ink);
          rod(v(x,-.114,z),v(x,.033,z),.025,ink,6);
        }
      }
      for(const z of [s+.036,high-.158,high])B(a,-.185,z-.022,b,-.102,z+.022,ink);
      for(let j=1;j<23;j++){
        const x=a+(b-a)*j/23;
        rod(v(x,-.139,s+.033),v(x,-.139,high),j%6?.011:.021,ink,5);
        if(j%3===2)B(x-.024,-.164,s+.465,x+.024,-.113,s+.515,ink);
      }
      const x=a-.511;
      B(x-.158,-.206,s+.303,x+.158,.021,s+.595,lead);
      for(let j=0;j<4;j++)B(x-.122,-.22,s+.37+j*.042,x+.122,-.201,s+.384+j*.042,zinc);
      rod(v(x,-.105,s),v(x,-.105,s+.34),.024,zinc,6);
    }
    if(accent==='balcony')balcony(w,bottom,k);
    if(accent==='string'||accent==='cap'||no===415||no===572){
      B(.014,-.087,bottom+.036,w-.014,.027,bottom+.173,trim);
      B(.007,-.13,bottom+.166,w-.007,.024,bottom+.21,putty);
    }
    if(no===360||no===500){
      const nx=Math.round(w/(no===360?2.27:1.093));
      for(let i=1;i<nx;i++){
        const x=i*w/nx;
        for(const [lo,hi]of [[bottom,bottom+sill/100],[top-head/100,top]])panel(x,x+.012,-.009,lo,hi,lead);
      }
    }
  }
  if(no===483)gallanough(w,z,cut);
  if(no===432)fourThirtyTwo(w,z,h);
  if(no===553)popeyesRoof(w,h,m);
  if(accent==='row')commonEave(w,h,no);
  if(accent==='quoins'||accent==='stone'||accent==='tooth'){
    const q=accent==='quoins',pitch=q?.358:.214;
    for(let j=0;j<(h-z-.23)/pitch;j++){
      const b=q?.244+.117*(j%2):.137+.083*(j%2),a=z+j*pitch;
      for(const x of [0,w-b])B(x,-(q?.104:.063),a,x+b,.035,a+pitch-.012,trim);
    }
  }
  if(accent==='firebox'){
    const x=w-.84;
    B(x-.22,-.326,z+.474,x+.24,.062,z+1.41,clay);
    for(let i=0;i<6;i++)B(x-.171,-.354,z+.982+i*.061,x+.18,-.293,z+1.018+i*.061,lead);
    rod(v(x,-.194,z+1.33),v(x,-.194,h+.349),.061,lead,7);
  }
  if(no===384)for(let x=.28;x<w-.25;x+=2.54)B(x,-.034,z,x+.036,.03,h,chalk);
  if(no===559||no===561)for(const x of [.55,w-.55]){
    rod(v(x,-.218,h-.47),v(x,-1.028,h+1.286),.035,zinc,7);
    for(const a of [0,.239])B(x-.078,-.269,h-.498+a,x+.078,.058,h-.42+a,lead);
  }
  if(no!==553&&no!==432)coping(w,h,m,type,trim,no);
  if(no===572)mansard(w,h);

}
// 491–499 form a single run. The same pressed-metal fascia, limestone
// springers and terminal brackets continue over five different leases.
function commonEave(w,h,no){
  B(0,-.109,h-.648,w,.059,h-.362,limestone);
  B(0,-.166,h-.692,w,.083,h-.619,pine);
  B(0,-.174,h-.372,w,.026,h-.316,pine);
  for(let j=0;j<27;j++){
    const x=(j+.53)*w/27;
    tri(v(x-.085,-.117,h-.602),v(x,-.117,h-.405),v(x+.081,-.117,h-.59),putty);
  }
  const x=.106;
  B(x-.109,-.269,h-.76,x+.109,.09,h+.19,pine);
  B(x-.145,-.291,h-.664,x+.145,.099,h-.548,limestone);
  B(x-.153,-.322,h+.123,x+.153,.121,h+.208,lead);
  B(x-.053,-.292,h-.47,x+.053,-.239,h-.058,limestone);
  rod(v(x,-.12,h+.208),v(x,-.12,h+.364),.112,pine,8,.062);
  for(const z of [h-.719,h-.564,h+.219])B(x-.155,-.314,z,x+.155,.061,z+.042,pine);
  if(no===497){
    const w2=w/2;
    B(w2-.686,-.165,4.027,w2+.687,.041,5.329,ink);
    for(const a of [-.613,.613])B(w2+a-.043,-.194,4.069,w2+a+.043,-.117,5.302,lead);
    typeLine('24/7',w2,-.199,5.077,.809,.246,white,1,.042);
    typeLine('BLAZE',w2,-.206,4.566,1.014,.273,white,2,.055,lead,.119,.039);
    typeLine('DISTRICT',w2,-.202,4.274,.883,.132,white,2,.044);
    for(const side of pair)rod(v(w2+side*.375,-.096,5.392),v(w2+side*.375,-.573,5.462),.024,ink,5);
    B(w2-.519,-.628,5.433,w2+.519,-.488,5.528,lead);
    B(w2-.472,-.615,5.411,w2+.471,-.502,5.438,lit);
  }
}
function gallanough(w,z,pitch){
  // The two-tone painted ground of the mural is cut around the openings.
  // The figure and the artwork itself have not been reproduced.
  const louvres=[];
  let a=0;
  for(const step of widths[483]){
    const b=a+w*step/11.47;
    louvres.push([(a+b)/2-.516,(a+b)/2+.516]);
    a=b;
  }
  // Clip each curved band to the actual four openings, including the
  // painted brick to either side. Never mask a pane with a rectangle.
  const colours=[0x578480,0x729c97,0x87b1aa,0x9ec2ba,0xb2ccc4,0xc8d6c6,0xe2dad0].map(c=>mat(c,.0215));
  const xs=[0,...louvres.flat(),w];
  const sill=z+.47,top=z+pitch-.59;
  function arc(x,t){
    return z+(3.167+.211*Math.sin(.395*x+.381)-.00971*x*x)*t;
  }
  for(let j=0;j<xs.length-1;j++){
    const left=xs[j],right=xs[j+1];
    const count=Math.ceil((right-left)*11);
    for(let i=0;i<count;i++){
      const x=left+(right-left)*i/count,b=left+(right-left)*(i+1)/count;
      const head=(x+b)*.5;
      for(let k=0;k<7;k++){
        const y=arc(head,k/7),t=arc(head,(k+1)/7);
        if(j%2===0)panel(x,b,-.019,y,t,colours[k]);
        else{
          panel(x,b,-.019,y,Math.min(sill,t),colours[k]);
          panel(x,b,-.019,Math.max(top,y),t,colours[k]);
        }
      }
    }
  }
  for(let j=0;j<114;j++){
    const x=.057+(w-.114)*j/113;
    const tall=!louvres.some(([l,r])=>x>l-.134&&x<r+.134);
    const h=(tall?.775:.354)*(.64+.349*Math.cos(7.62*j));
    const t=x+.151*Math.sin(j*5.17),y=-.024-j%9*.001;
    tri(v(x-.061,y,z),v(x+.047,y,z),v(t,y,z+h),colours[j%4]);
  }
  for(const [x,z0,d]of [[1.94,1.56,.939],[6.494,.17,1.103]]){
    let p=v(x,-.118,z+z0);
    for(let j=1;j<=12;j++){
      const angle=j*Math.PI/12;
      const q=v(x,-.118-.374*Math.sin(angle),z+z0+d*(1-Math.cos(angle))*.5);
      rod(p,q,.049,ink,7);p=q;
    }
    for(const dz of [0,d])B(x-.077,-.145,z+z0+dz-.082,x+.079,.037,z+z0+dz+.081,lead);
  }
  const mid=w*.25;
  B(mid-.704,-.093,z+pitch-.262,mid+.704,.077,z+pitch+.245,limestone);
  typeLine('GALLANOUGH',mid,-.105,z+pitch+.093,1.267,.151,lead,1,.018);
  typeLine('BLOCK',mid,-.105,z+pitch-.108,.57,.114,lead,1,.018);
}

// Hardware store at 432. The eastern end bows out between the two blades.
// Retain a real open reveal and the shades behind every curved facet.
function airBox(x,y,z,w){
  B(x-w/2,y,z,x+w/2,y+.454,z+.396,putty);
  B(x-w/2-.032,y-.031,z-.04,x+w/2+.032,y+.481,z+.026,chalk);
  for(let j=0;j<8;j++)B(x-w*.452,y-.019,z+.054+j*.038,x+w*.207,y+.017,z+.073+j*.038,frame.ash);
  B(x+w*.241,y-.022,z+.048,x+w*.461,y+.036,z+.361,cream);
  for(let i=0;i<3;i++)rod(v(x+w*.348,y-.023,z+.117+i*.089),v(x+w*.348,y-.041,z+.117+i*.089),.023,lead,7);
}
function wienerBay(l,r,bottom,y,u,top,k){
  const mid=(l+r)/2,rose=mat(0xbb697b,.0218),salmon=mat(0xda8d9c,.0218);
  const point=i=>[l+(r-l)*i/6,-.623*Math.sin(Math.PI*i/6)];
  room(l,r,.13,y,u,'curtain',3+k);
  for(let i=0;i<6;i++)span(point(i),point(i+1),len=>{
    B(-.006,-.068,bottom,len+.007,.061,y,rose);
    B(-.006,-.068,u,len+.007,.061,top,rose);
    for(const [z,h] of [[bottom,y],[u,top]]){
      for(let j=0;j<3;j++)B(len*j/3,-.079,z,len*(j+1)/3-.013,-.054,h,salmon);
    }
    for(const z of [y-.083,u])B(-.009,-.119,z,len+.01,.096,z+.092,rose);
    panel(0,len,.041,y,u,glazing(-7));
    if(!(i%2))B(-.031,-.064,y,.052,.12,u,rose);
    B(0,-.033,y+.522*(u-y),len,.051,y+.522*(u-y)+.043,ink);
    for(let j=0;j<(k?9:i<2?5:15);j++){
      const z=u-.062-j*.107;
      B(.006,.141,z,len+.006,.191,z+.028,j%3===1?ash:chalk);
    }
    if(i===5)B(len-.08,-.083,bottom,len,.074,top,rose);
  });
  B(l-.151,-.163,bottom,l+.12,.018,top,rose);
  B(r-.12,-.163,bottom,r+.151,.018,top,rose);
  airBox(k?mid:mid-1.1,k?-.842:-.687,y+.016,.644);
  if(k){
    for(let j=0;j<6;j++){
      const p=point(j),q=point(j+1);
      tri(v(mid,0,top),v(p[0],p[1],top),v(q[0],q[1],top),lead);
    }
  }
}
function fourThirtyTwo(w,z,h){
  for(const x of [.157,w*.257,w*.516,w-.169]){
    B(x-.087,-.098,z,x+.087,.067,h,mat(0xa05068,.0215));
    B(x-.119,-.152,h-.494,x+.115,.063,h-.346,clay);
  }
  for(let j=0;j<7;j++){
    const x=.581+j*(w-1.245)/6;
    const base=v(x,-.097,z+.266);
    B(x-.087,-.131,z+.149,x+.087,.026,z+.359,oxide);
    let prev=base;
    for(let i=1;i<=9;i++){
      const a=i/9,p=v(x,-.097-.891*a,z+.266+.381*Math.sin(a*2.81)-.431*a);
      rod(prev,p,.026,oxide,6);prev=p;
    }
    rod(prev,prev.add(v(0,0,-.146)),.083,oxide,9,.171);
    rod(prev.add(v(0,0,-.15)),prev.add(v(0,0,-.164)),.133,lit,9);
  }
  for(let j=0;j<33;j++){
    const x=.124+j*(w-.283)/32;
    B(x-.066,-.141,h-.184,x+.066,.018,h-.032,oxide);
    B(x-.073,-.167,h-.082,x+.073,.023,h-.042,clay);
  }
}
function popeyesRoof(w,h,m){
  const sand=mat(0xd6bc8f,.0212);
  B(.062,-.041,h-.101,w-.063,.393,h+1.19,m);
  for(const [height,depth,thick,finish] of [[.241,.097,.091,sand],[.342,.149,.081,limestone],[.642,.304,.094,cream],[.743,.341,.075,lead],[.821,.281,.104,sand],[1.126,.152,.113,chalk],[1.234,.185,.051,lead]]){
    B(.013,-depth,h+height,w-.012,.415,h+height+thick,finish);
  }
  for(let j=0;j<31;j++){
    const x=.127+(w-.254)*j/30;
    B(x-.066,-.239,h+.411,x+.066,.031,h+.641,cream);
    if(j%3===0){
      B(x-.087,-.258,h+.182,x+.087,.094,h+.601,sand);
      rod(v(x,-.106,h+.083),v(x,-.324,h+.59),.069,limestone,6);
      B(x-.104,-.313,h+.533,x+.104,-.021,h+.607,chalk);
    }
  }
  for(const x of [.236,w-.236]){
    B(x-.196,-.121,h+.814,x+.196,.556,h+1.596,m);
    B(x-.207,-.138,h+1.382,x+.207,.592,h+1.448,limestone);
    B(x-.243,-.184,h+1.528,x+.243,.615,h+1.653,chalk);
    B(x-.261,-.194,h+1.654,x+.261,.62,h+1.689,lead);
  }
}

// Four leases share one cream brick parapet, one bronze window band and
// black metal sill. Keep the measured rear footprint and separate rooms.
// The extra veneer between the sill and the shop signs varies by tenant.
function bathurstRibbon(no,w,z,h){
  const [count,use]=({558:[14,'office'],560:[7,'curtain'],562:[7,'blind'],564:[15,'office']})[no];
  const bronze=mat(0x433632,.408), buff=mat(0xd2bb92,.0215),weather=mat(0x9f906f,.0212);
  const black=mat(0x292625,.386),tint=mat(0x1f5956,.0218);
  const left=no===564?.164:0,right=w-(no===558?.194:0);
  const width=(right-left)/count,sill=5.386,top=7.163;
  function courses(l,r,a,b) {
    if(r<=l)return;
    B(l,0,a,r,.186,b,buff);
    for(let j=0;a+j*.081<b-.016;j++){
      const y=a+j*.081;
      panel(l,r,-.004,y,y+.006,weather);
      const phase=(no*17+j*11)%17;
      // Individual staggered joints and small repairs in the cream brick.
      for(let x=l+.124*(2-j%2);x<r;x+=.248) {
        panel(x-.006,x,-.005,y+.006,Math.min(y+.081,b),weather);
        if((Math.floor(4.03*x)+phase)%19===3&&x+.248<r)panel(x,x+.242,-.005,y+.006,Math.min(y+.081,b),mat(0xc1a77f,.0215));
      }
    }
  }
  courses(-.006,w+.006,top,h);
  courses(-.006,left,sill,top);courses(right,w+.006,sill,top);
  if(no===558)B(0,.001,z,w,.2,sill,clay);
  else if(no===560){
    B(-.006,-.173,4.655,w+.006,.147,sill,tint);
    B(0,-.181,4.672,w,.141,4.726,pine);
    for(let x=.768;x<w;x+=.823)B(x,-.178,4.724,x+.011,.027,sill,pine);
  }else {
    courses(-.006,w+.006,z,sill);
    B(0,-.085,3.915,w,.04,3.979,bronze);
    for(const u of [4.042,4.091])rod(v(0,-.106,u),v(w,-.106,u),.018,lead,6);
    if(no===564)for(const x of [.768,3.017,7.836,10.348]){
      rod(v(x,-.09,4.22),v(x,-.09,5.387),.021,lead,5);
      B(x-.087,-.141,4.814,x+.091,-.021,4.962,lead);
    }
  }
  B(-.006,-.122,sill-.061,w+.006,.249,sill+.028,bronze);
  B(-.006,-.079,top-.037,w+.006,.179,top+.016,black);
  B(-.006,-.061,h-.042,w+.006,.214,h+.047,lead);
  B(-.006,-.082,h+.028,w+.006,.199,h+.087,ash);
  for(let i=0;i<count;i++){
    const a=left+i*width,b=a+width;
    if(i%3===0)room(a,Math.min(a+3*width,right),.146,sill,top,use,no+i);
    panel(a,b,.082,sill,top,glazing(-7));
    B(a,-.097,sill,a+.051,.171,top,black);
    B(a+.007,-.189,sill-.002,a+.044,-.051,top-.005,bronze);
    B(a+.003,-.192,sill+.021,a+.047,-.181,top-.034,frame.ash);
    for(const z of [sill+.107,top-.111])B(a+.018,-.201,z,a+.034,-.185,z+.018,zinc);
    if((i+no)%5===0) {
      B(a+.045,.029,sill+.43,b,.123,sill+.467,black);
      B(a+.049,-.044,sill+.022,b-.014,.102,sill+.055,bronze);
    }
  }
  B(right-.045,-.053,sill,right,.157,top,bronze);
  if(no===564)for(const x of [1.497,4.491,8.912]){
    B(x-.058,-.114,7.412,x+.052,.047,7.625,lead);
    rod(v(x,-.077,7.558),v(x,-.762,7.374),.023,lead,7);
    B(x-.208,-.816,7.256,x+.198,-.631,7.399,black);
    B(x-.194,-.814,7.234,x+.168,-.659,7.257,lit);
  }
}
