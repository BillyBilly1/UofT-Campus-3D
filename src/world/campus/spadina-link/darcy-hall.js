// 138 D'Arcy. Survey fixes the 12.09 m wall and 5.52 m roof. Opening
// widths, riser heights and notice contents are estimated. No image maps.
import {v,tri,quad,B,rod,arc,line,paint,lead,wall,glass,side,under,stone,casing,
  pipe,iron,limestone,oak,lights,cream,shadow,zinc,panel,brass,ring} from './detail.js';
import {hallLevel,hallRails} from './hall-plan.js';

function lion(x){
  // Paired carved stone guardians on square plinths.
  const y=-1.948;
  B(x-.221,y-.233,.159,x+.221,y+.221,.677,limestone);
  B(x-.244,y-.253,.654,x+.244,y+.242,.735,stone);
  pipe(x,y+.028,.734,.941,.182,limestone,9);
  rod(v(x,y+.08,.852),v(x,y-.036,1.144),.142,limestone,9);
  for(const sign of [-1,1]){
    rod(v(x+sign*.089,y-.088,1.027),v(x+sign*.107,y-.164,.776),.048,cream,6);
    pipe(x+sign*.089,y-.073,1.19,1.264,.041,cream,6);
    pipe(x+sign*.107,y-.164,.734,.799,.071,limestone,6);
  }
  pipe(x,y-.073,1.031,1.218,.134,cream,8);
  rod(v(x,y-.137,1.124),v(x,y-.237,1.094),.068,limestone,7);
  ring(x,y-.195,.932,.054,.069,brass,.016,10);
}
function porch(){
  for(const [x,y] of [[.626,1.377],[2.284,3.42]]){
    for(let k=0;k<=3;k++){
      const a=k===0?0:.801+.444*(k-1),b=.801+.444*k,z=hallLevel(x+.08,(a+b)*.5);
      B(x,-b,.134,y,-a,z,limestone);
      B(x,-b-.018,z-.032,y,-b+.03,z+.005,stone);
    }
  }
  const a=1.377,b=2.284;
  B(a,-.801,.145,b,0,.618,stone);
  const p=v(a,-2.133,.161),q=v(b,-2.133,.161),u=v(b,-.801,.618),t=v(a,-.801,.618);
  quad(p,q,u,t,stone);
  for(const [s,e] of [[p,t],[q,u]]){
    const x=s.x;
    const l=v(x,-.801,.159);
    if(x===a)tri(s,l,e,stone);else tri(s,e,l,stone);
  }
  for(const x of hallRails){
    for(const d of [.217,.826,1.406,2.115]){
      const h=d<=.826?.618:.618-(d-.826)*.344;
      pipe(x,-d,.147,h+.874,.033,iron,7);
    }
    for(const h of [.547,.884]){
      rod(v(x,-.112,.618+h),v(x,-.827,.618+h),.036,iron,7);
      rod(v(x,-.827,.618+h),v(x,-2.192,.148+h),.036,iron,7);
    }
  }
  lion(.406);lion(3.619);
  for(let j=0;j<4;j++){
    const a=.108+j*.829;
    under(a,a+.815,-3.621,-2.165,.168,limestone);
  }
  for(const [a,b] of [[.084,.665],[3.539,11.896]]){
    for(const z of [.283,1.132,1.271])B(a,-3.503,z,b,-3.442,z+.043,iron);
    for(let x=a;x<=b;x+=.151)pipe(x,-3.474,.226,1.369,.015,iron,4);
    for(let j=0;j<=Math.ceil((b-a)/2);j++){
      const x=a+j*(b-a)/Math.ceil((b-a)/2);
      B(x-.048,-3.521,.131,x+.048,-3.425,1.397,iron);
      pipe(x,-3.473,1.398,1.455,.068,iron,5);
    }
  }
}
function portal(){
  const x=2.041,a=.923,b=3.159,z=2.941,arch=(j,r,h,y)=>
    v(x+r*Math.cos(j*Math.PI/18),y,z+h*Math.sin(j*Math.PI/18));
  for(const u of [a,b]){
    B(u-.113,-.228,.143,u+.119,.175,z,limestone);
    B(u-.158,-.265,z-.13,u+.169,.172,z+.081,cream);
    for(let k=0;k<6;k++)B(u-.131,-.237,.644+k*.351,u+.131,-.202,.665+k*.351,cream);
    side(u,0,.327,.618,z,cream,u===b);
  }
  for(let j=0;j<18;j++){
    const p=arch(j,1.118,.864,0),q=arch(j+1,1.118,.864,0);
    quad(q,p,v(p.x,0,4.218),v(q.x,0,4.218),wall.pale);
    const left=arch(j,1.118,.864,.257),right=arch(j+1,1.118,.864,.257);
    quad(q,right,left,p,limestone);
    tri(v(x,.267,z-.026),left,right,glass);
    if(j%3===0)rod(v(x,.226,z),left,.022,paint.charcoal,5);
  }
  arc(x,-.093,z,1.129,.868,.121,limestone,24);
  arc(x,-.167,z,1.227,.956,.046,cream,24);
  B(x-.143,-.259,3.672,x+.143,.029,4.009,limestone);
  B(a,.2,z-.052,b,.31,z+.026,iron);
  panel(a,b,1.802,.608,4.03,shadow);
  under(a,b,.207,1.812,.617,oak);
  under(a,b,.172,1.812,4.02,shadow,true);
  for(const [l,r,m]of [[a,x,1.879],[x,b,2.21]]){
    B(l,.204,.612,r,.312,.971,paint.charcoal);
    lights(l,r,.964,z-.036,1,paint.charcoal,.16,1.593);
    casing(l,r,.126,.616,z,paint.charcoal,.102);
    B(l,.123,1.484,r,.176,1.588,iron);
    pipe(m,.056,1.375,1.842,.021,brass,7);
    for(const h of [1.408,1.795])rod(v(m,.056,h),v(m,.176,h),.019,brass,6);
  }
  B(1.461,-.074,4.13,2.631,.023,4.553,cream);
  line('138',x,-.079,4.343,.798,.273,iron,1,.016);
}
function notice(x,z,w,h,m){
  B(x,.201,z,x+w,.214,z+h,paint.white);
  panel(x+.014,x+w-.014,.197,z+h*.663,z+h-.013,m);
  for(let k=0;k<4;k++)panel(x+.028,x+w*(k===3?.671:.891),.197,z+h*(.124+.116*k),z+h*(.174+.116*k),lead);
}
function windows(){
  const a=3.994,p=1.389,z=1.211,t=3.856;
  const cards=[[[.092,1.423,.476,.728,paint.blue],[.674,1.568,.511,.612,paint.gold]],
    [[.335,1.912,.362,.433,paint.red],[.688,1.232,.534,.659,paint.leaf]],
    [[.183,1.261,.807,1.07,paint.rose]],[[.219,1.665,.375,.459,paint.orange],[.676,1.461,.531,.728,paint.blue]],[]];
  for(let j=0;j<5;j++){
    const l=a+p*j,r=l+p;
    lights(l,r,z,t,1,cream,.031,2.543);
    for(let n=0;n<12;n++){
      const x=l+.032+n*.111;
      B(x,.356+(.021*(n%2)),j===2?2.437:1.266,x+.098,.408,t-.023,n%3?paint.cream:wall.pale);
    }
    casing(l,r,-.012,z,t,paint.ivory,.071);
    B(l,-.031,3.156,r,.168,3.219,cream);
    for(const [dx,s,w,h,m]of cards[j])notice(l+dx,s,w,h,m);
    if(j===4)[paint.violet,paint.blue,paint.green,paint.yellow,paint.orange,paint.red].forEach((m,k)=>
      panel(l+.079,r-.084,.196,1.476+k*.118,1.589+k*.118,m));
  }
  B(a-.106,-.176,z-.122,a+5*p+.131,.113,z+.008,limestone);
  B(a-.077,-.106,t-.021,a+5*p+.063,.121,t+.081,cream);
}
export function darcyHall(w,h){
  panel(0,.923,0,.011,4.218,wall.pale);
  panel(3.159,3.994,0,.011,4.218,wall.pale);
  panel(.923,3.159,0,.01,.617,stone);
  panel(3.994,10.939,0,.011,1.211,wall.pale);
  panel(3.994,10.939,0,3.856,4.218,wall.pale);
  panel(10.939,w,0,.011,4.218,wall.pale);
  panel(0,w,0,4.218,h,wall.pale);
  B(0,-.073,h-.186,w,.055,h,cream);
  B(0,-.123,h-.058,w,.082,h+.057,zinc);
  porch();portal();windows();
  pipe(w-.172,-.081,.161,h,.068,lead,7);
  B(11.082,-.103,1.141,11.748,.013,2.439,iron);
  for(let k=0;k<7;k++)panel(11.174,11.677,-.11,2.296-k*.147,2.327-k*.147,k===0?paint.gold:wall.pale);
  for(let j=0;j<3;j++){
    const x=5.426+2.411*j;
    rod(v(x,-.007,4.359),v(x+.098,-.007,4.538),.009,wall.grey,4);
    rod(v(x+.098,-.007,4.538),v(x+.044,-.007,4.756),.008,wall.grey,4);
  }
}
