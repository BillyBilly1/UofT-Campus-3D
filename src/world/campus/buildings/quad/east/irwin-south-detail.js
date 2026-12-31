// Irwin Avenue south. Each opening is a cut-out in the masonry with a
// separate sash, furred return, and a lit room set back from the street.
import { B,M,v,panel,rod,quad,glazing,brass,zinc,oak } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { faceBrick,roofSlate } from '../../../../../engine/materials/masonry.js';
export const ash=new M(0x6b5249,faceBrick),sand=new M(0xa3855e,faceBrick);
export const burnt=new M(0x955034,faceBrick),red=new M(0xab694a,faceBrick);
export const dark=new M(0x373334,.423),soft=new M(0xd9d7ca,.438),paint=new M(0x713c31,.342);
export const cornice=new M(0x63564c,.447),blue=new M(0x7b909f,.348),plum=new M(0x7b3839,.348);
export const stone=new M(0xa69987,.0216),foot=new M(0x827970,.0217);
export const slate=new M(0x524944,roofSlate),felt=new M(0x5a5958,.0214),wire=new M(0x393836,.439);
export const clear=glazing(-7),tint=glazing(-8),glow=new M(0xffdfad,1.346),gold=new M(0xd9b86c,.39);
const warm=new M(0x887766,.37943),inside=new M(0x675249,.37924),cold=new M(0x635e61,.3792),linen=new M(0xbfb8a4,.352);
const green=new M(0x496330,.392),leaf=new M(0x617a46,.362),earth=new M(0x534033,.0216),petal=new M(0xb6bc83,.331);
export function wall(l,r,y,z,t,m,lap=false){
  if(t-z<.003||r-l<.002)return;
  B(l,y,z,r,y+.319,t,m);
  if(lap){
    for(let h=Math.ceil((z+.021)/.158)*.158;h<t-.014;h+=.158){
      const top=Math.min(t,h+.158);
      quad(v(l,y-.037,h),v(r,y-.037,h),v(r,y-.004,top),v(l,y-.004,top),m);
      B(l,y-.037,h-.011,r,y+.028,h+.014,m);
    }
  }
}
function room(l,r,y,z,t,no){
  const x=(l+r)*.5,w=r-l,depth=2.733;
  B(l,y+.233,z-.084,r,y+depth,z+.016,oak);
  B(l,y+.219,t-.013,r,y+depth,t+.052,stone);
  for(const u of [l,r])B(u-.032,y+.211,z,u+.032,y+depth,t,foot);
  panel(l,r,y+depth-.05,z,t,no===11?warm:no===19?inside:cold);
  if(no<0)return;
  B(x-.223,y+1.237,t-.078,x+.216,y+1.511,t-.011,glow);
  if((no===11||no===19||no===13)&&z<3){
    // Shop counters, mirror with a timber surround and a single seat.
    const a=Math.min(.463,.43*w);
    B(x-a,y+depth-.221,z+.522,x+a,y+depth-.059,t-.155,brass);
    panel(x-a+.065,x+a-.065,y+depth-.231,z+.592,t-.214,tint);
    B(x-a,y+1.953,z+.523,x+a,y+2.597,z+.722,oak);
    rod(v(x,y+1.378,z+.034),v(x,y+1.378,z+.277),.118,zinc,9);
    B(x-.271,y+1.141,z+.243,x+.271,y+1.646,z+.418,dark);
    B(x-.282,y+1.067,z+.326,x+.279,y+1.188,z+.818,dark);
    for(let i=-1;i<2;i++){
      const u=x+i*.141;
      rod(v(u,y+2.201,z+.726),v(u,y+2.201,z+.84),.042,i===0?plum:soft,7);
      rod(v(u,y+2.201,z+.827),v(u,y+2.201,z+.917),.023,wire,6);
    }
  }else{
    for(let i=0;i<10;i++){
      if(no%4===1&&i>1&&i<7)continue;
      const u=l+w*i/10;
      B(u,y+.649+.023*(i%2),z+.015,u+w*.088,y+.694+.024*(i%2),t-.049,linen);
    }
    B(x-w*.419,y+1.345,z+.02,x+w*.421,y+2.159,z+.372,oak);
  }
}
function window(l,r,y,z,t,no,trim,bars){
  room(l,r,y,z,t,no);
  panel(l,r,y+.169,z,t,no===19?tint:clear);
  for(const x of [l,r])B(x-.054,y+.014,z,x+.054,y+.232,t,trim);
  for(const h of [z,t])B(l-.044,y-.028,h-.053,r+.044,y+.244,h+.051,trim);
  if(bars&1)B(l,y+.058,z+.515*(t-z)-.031,r,y+.214,z+.515*(t-z)+.037,trim);
  if(bars&2)B((l+r)*.5-.037,y+.019,z,(l+r)*.5+.038,y+.201,t,trim);
  if(bars&4)for(const q of [.308,.672])B(l+q*(r-l)-.025,y+.051,z,l+q*(r-l)+.024,y+.189,t,trim);
  if(no!==13&&no!==19)B(l-.123,y-.119,z-.147,r+.122,y+.261,z-.029,no===7?soft:stone);
  if(no===13||no===11||no===9)B(l-.106,y-.047,t+.041,r+.108,y+.191,t+.252,no===9?burnt:red);
}
function door(l,r,y,z,t,no,trim){
  const x=(l+r)*.5;
  // Keep the entrance approach clear behind real glass. The reception
  // counter and furniture are in the adjacent showroom, not in the door.
  B(l,y+.121,z-.099,r,y+2.41,z+.011,oak);
  B(l,y+.137,t-.052,r,y+2.421,t+.021,stone);
  for(const u of [l,r])B(u-.031,y+.193,z,u+.029,y+2.44,t,foot);
  panel(l,r,y+2.412,z,t,no===11?inside:warm);
  B(x-.127,y+1.057,t-.116,x+.127,y+1.378,t-.047,glow);
  B(l+.173,y+2.332,z+.294,r-.175,y+2.389,t-.388,dark);
  panel(l+.212,r-.224,y+2.325,z+.347,t-.452,inside);
  for(const u of [l,r])B(u-.083,y-.057,z,u+.072,y+.269,t,trim);
  for(const h of [z+.038,t-.014])B(l-.063,y-.042,h-.058,r+.063,y+.204,h+.067,trim);
  const sash=no===7?.607:.312;
  B(l,y+.137,z+.04,r,y+.279,z+sash,trim);
  panel(l,r,y+.176,z+sash,t,tint);
  if(no===7||no===15||no===19){
    B(l,y+.075,t-.472,r,y+.221,t-.402,trim);
    B(l,y+.047,z+sash-.041,r,y+.186,z+sash+.024,trim);
  }
  rod(v(r-.113,y-.047,z+.828),v(r-.113,y-.047,z+1.223),.024,brass,6);
  for(const h of [z+.849,z+1.189])rod(v(r-.113,y-.047,h),v(r-.113,y+.188,h),.021,brass,6);
  if(no>0&&no!==11&&no!==15){
    B(r+.067,y-.049,z+1.49,r+.349,y+.067,z+1.697,dark);
    label(String(no),r+.202,y-.078,z+1.548,.196,.088,soft);
  }
}
export function openings(l,r,y,z,t,m,trim,no,panes,lap=false){
  let a=l;
  for(const [x,w,base,head,bars,edge=trim]of panes){
    const left=x-w*.5,right=x+w*.5;
    wall(a,left,y,z,t,m,lap);
    wall(left,right,y,z,base,m,lap);
    wall(left,right,y,head,t,m,lap);
    if(bars<0)door(left,right,y,base,head,no,edge);
    else window(left,right,y,base,head,no,edge,bars);
    a=right;
  }
  wall(a,r,y,z,t,m,lap);
}
export function entryFlight(e){
  const {x,radius:r,count,rise,base,going,landing,no}=e;
  const toe=-landing-going*count,level=base+count*rise,trim=no===9?paint:dark;
  const l=no===19?30.647:x-r;
  B(l,-landing,.079,x+r,.473,level,stone);
  for(let i=0;i<count;i++){
    const y=toe+i*going,z=base+rise*(i+1);
    // The last tread terminates at the landing, with its own nosing.
    B(l,y,.091,x+r,i===count-1?-landing:y+going+.029,z,foot);
    B(l-.026,y-.027,z-.038,x+r+.021,i===count-1?-landing:y+going+.021,z+.007,stone);
  }
  if(count===1)return;
  for(const side of [-1,1]){
    const u=x+r*side;
    for(const [d,z] of [[toe,base],[-landing,level],[-.182,level]]){
      rod(v(u,d,z),v(u,d,z+.982),.029,trim,7);
      B(u-.068,d-.07,z,u+.071,d+.072,z+.114,zinc);
    }
    rod(v(u,toe,base+.968),v(u,-landing,level+.969),.044,trim,7);
    rod(v(u,-landing,level+.969),v(u,-.11,level+.969),.044,trim,7);
    if(no===11||no===13)for(let k=1;k<6;k++){
      const d=toe+(k/6)*going*count,z=base+(k/6)*rise*count;
      rod(v(u,d,z),v(u,d,z+.971),.016,trim,5);
    }
  }
}
export function bed([l,r,d],i){
  const z=.334;
  if(i===6){
    // Small guard over the basement opening beneath the salon window.
    for(let j=0;j<=10;j++){
      const u=l+(r-l)*j/10;
      rod(v(u,-.763,.326),v(u,-.763,.957),j%5===0?.028:.014,wire,6);
    }
    for(const t of [.438,.913])rod(v(l,-.763,t),v(r,-.763,t),.026,wire,6);
    B(l,-.712,.213,r,-.116,.376,dark);
    return;
  }
  B(l,-d,.153,r,-.221,z,earth);
  for(const x of [l,r])B(x-.049,-d,.163,x+.063,-.203,z+.066,stone);
  B(l-.076,-d-.081,.164,r+.077,-d+.041,z+.082,i===3?red:foot);
  const h=i===0?.882:i===5?1.338:i===2?.382:.661;
  for(let k=0;k<(i===0?44:23);k++){
    const x=l+.162+(r-l-.317)*(.5+.491*Math.cos(5.031*k+i)),y=-d+.147+(d-.478)*(.5+.498*Math.sin(.739*k+2*i));
    const top=z+h*(.689+.312*Math.sin(k*4.149));
    rod(v(x,y,z),v(x,y,top-.055),.016,green,5,.024);
    if(i===0||i===5){
      const a=i===0?.277:.253;
      const crown=v(x,y,top+.149),root=v(x,y,z+.117);
      for(let j=0;j<6;j++){
        const u=k*.793+j*1.0472;
        const branch=v(x+a*Math.cos(u),y+a*Math.sin(u),z+.476*(top-z));
        rod(root,branch,.012,green,5);
        for(let h=0;h<3;h++){
          const tip=branch.add(crown.sub(branch).scale(.33*h));
          const out=tip.add(v(.118*Math.cos(u),.12*Math.sin(u),.18));
          const w=v(.073*Math.cos(u+1.569),.073*Math.sin(u+1.569),.077);
          quad(tip,tip.add(w),out,tip.sub(w).add(v(0,0,.173)),(k+j+h)%4===0?leaf:green);
        }
      }
    }
    for(let j=0;j<4;j++){
      const a=j*1.57+k,d=top-j*.047;
      const p=v(x,y,d),q=v(x+.277*Math.cos(a),y+.239*Math.sin(a),d+.195);
      quad(p,p.add(v(.091,-.116,.131)),q,p.add(v(-.099,.079,.17)),(j+k)%3===0?leaf:green);
    }
    if(i===0||i===4)rod(v(x,y,top+.026),v(x,y,top+.159),.063,petal,7,.115);
  }
}
