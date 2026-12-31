import {
  B, M, v, quad, tri, group, pole, strip, slab, span, tube, bay, emitter,
  TAU, concrete, sand, grout, bitumen, steel, aluminium, bronze, brass, warm,
} from './construction.js';
import { flight } from './access.js';
import { plaza } from './civic-plan.js';
import { shade, peace, peacePads, peaceStairs, flamePond, hills } from './garden-plan.js';
import { shallowPool, plantBed, hull, granite, pebbles, gravel, slate, dark, bronzeGreen } from './garden-kit.js';
import { inside } from './navigation.js';
const stone=[0xc1bdb2,0xc9c3ba,0xc4c1ba,0xbcb6ab,0xc3baae].map(c=>new M(c,.0215));
const base=[0x767475,0x79787b,0x626468,0x707073].map(c=>new M(c,.0216));
const wood=new M(0x66574e,.0218), timber=new M(0x8b7d72,.0218), trim=new M(0x8f8b7e,.32),
  oxidized=new M(0x505656,.39), bronzePot=new M(0x654235,.37), amber=new M(0xeb8e48,1.58);
const pad=plaza+.048;
function sanctuary() {
  group('Peace Garden • stone arches and exposed pavilion frame');
  const x=3.8,d=3.71,l=1.044,r=x-l,t=d-l,h=pad+3.089;
  span(shade[3],shade[2],()=>{
    // Orientation follows the relocated cauldron and the notch in the
    // pool, not the pavilion's original site on the east of the square.
    B(0,0,pad,x,d,pad+.067,slate);
    for(const [i,[a,b]] of [[0,0],[r,0],[0,t]].entries()){
      B(a+.019,b+.019,pad+.041,a+l-.019,b+l-.019,h-.007,gravel);
      for(let j=0;j<8;j++){
        const z=pad+.054+(3.035/8)*j,u=z+3.035/8-.007;
        const s=j<2?.038:0;
        const stones=j<2?base:stone;
        const m=stones[(i+j*3)%stones.length];
        if(j%2===0){
          B(a-s,b-s,z,a+l*.766,b+l+s,u,m);
          B(a+l*.766+.005,b-s,z,a+l+s,b+l+s,u,stones[(i+j+1)%stones.length]);
        }else{
          B(a-s,b-s,z,a+l+s,b+l*.439,u,m);
          B(a-s,b+l*.439+.005,z,a+l+s,b+l+s,u,stones[(i+j+3)%stones.length]);
        }
      }
    }
    function arch(a,b,from,to){
      const {n:lA,p}=bay(a,b);
      const H=h-3.035;
      const T=s=>H+2.348+.244*(1-(s*2-1)**2);
      for(let j=from;j<to;j++){
        const u=j/14,t=(j+1)/14;
        const a=p(u*lA,0,T(u)),b=p(t*lA,0,T(t)),c=p(t*lA,l,T(t)),d=p(u*lA,l,T(u));
        const top=w=>v(w.x,w.y,h);
        quad(a,b,top(b),top(a),stone[(j>>2)%5]);
        quad(d,top(d),top(c),c,stone[(j>>2)%5]);
        quad(a,d,c,b,stone[3]);
        if(j===from)quad(a,top(a),top(d),d,stone[1]);
        if(j+1===to)quad(b,c,top(c),top(b),stone[1]);
      }
    }
    arch([l,0],[r,0],0,14);
    arch([x,l],[x,t],0,7);
    arch([r,d],[l,d],7,14);
    arch([0,t],[0,l],0,14);
    // Timber frame and the truncated copper hip. Joists continue into
    // the missing corner while the opaque panels stop short of it.
    const X=x*.5,Y=d*.5,z=h+.212,H=z+.864;
    for(const p of [-.023,x-.119])B(p,-.042,h,p+.146,d+.04,z,wood);
    for(const q of [-.103,d-.048])B(-.059,q,h,x+.072,q+.154,z,wood);
    for(let i=0;i<10;i++){
      const a=(i+.5)*x/10;
      B(a-.062,-.118,h+.047,a+.062,d+.273,z+.009,timber);
      if(a>X){
        const A=v(a,d+.053,z+.076),B=v(a,Y, H-.766*(a-X)/X+.019);
        tube(A,B,.069,wood,5);
      }
    }
    const apex=v(X,Y,H),sp=[[-.079,-.105],[x+.084,-.105],[x+.084,Y],[X,d+.118],[-.079,d+.118]];
    sp.forEach(([u,t],i)=>{
      const [a,b]=sp[(i+1)%sp.length],p=v(u,t,z+.049),q=v(a,b,z+.049);
      tube(p,apex,.032,oxidized,6);
      if(i===2)return;
      tri(p,q,apex,oxidized);
      tri(p,apex,q,wood);
      tube(p,q,.042,trim,6);
      const count=Math.ceil(p.sub(q).len()/.4);
      for(let j=1;j<count;j++){
        const c=p.add(q.sub(p).scale(j/count));
        tube(c,apex,.008,bronzeGreen,4);
      }
    });
    B(-.061,d+.067,h+.001,x+.057,d+.112,h+.058,timber);
    for(const y of [0,d])for(let j=0;j<6;j++){
      const u=.099+j*(x-.198)/5;
      tube(v(u,y-.074,h+.115),v(u,y+.132,h+.115),.021,bronze,7);
    }
  });
}
function cauldron() {
  shallowPool(flamePond,pad+.12);
  strip(flamePond,.062,-.244,pad+.021,pad+.246,pebbles,slate,null,true);
  const a=[1161.529,-1290.253],b=[1164.901,-1290.109];
  strip([a,b],.776,-.776,pad+.138,pad+.258,granite,pebbles,slate);
  const {box,n}=bay(a,b);
  // The bridge bearings are carried on continuous granite abutments.
  // Split the height change at each bank, retaining a flush walk to
  // each arch of the relocated shelter.
  box(-.041,-.744,pad-.011,.301,.744,pad+.241,granite);
  box(n-.243,-.747,pad-.011,n+.023,.747,pad+.243,granite);
  box(-.417,-.782,pad-.011,.011,.782,pad+.159,pebbles);
  box(n-.014,-.781,pad-.011,n+.429,.781,pad+.141,pebbles);
  for(let j=0;j<7;j++){
    const u=n*j/7;
    box(u+.004,-.789,pad+.251,u+n/7-.004,.789,pad+.275,stone[j%4]);
  }
  for(const [side,s] of [[-.91,-1],[.91,1]]){
    box(.039,side-.149,pad+.136,n-.074,side+.149,pad+.247,slate);
    box(.026,side-.142,pad+.244,n-.055,side+.145,pad+.339,pebbles);
  }
  plantBed([[1154.71,-1293.17],[1158.44,-1293.23],[1159.52,-1329.27],[1155.92,-1331.68]],pad+.191,8315,1.41,true);
  plantBed([[1154.07,-1279.38],[1159.093,-1279.38],[1159.213,-1287.97],[1153.13,-1287.97]],pad+.173,4286,2.59,true);
  plantBed([[1164.73,-1296.18],[1162.24,-1296.37],[1162.53,-1308.32],[1164.79,-1308.09]],pad+.141,15223,2.79,true);
  plantBed([[1164.83,-1310.61],[1162.51,-1310.87],[1162.87,-1332.12],[1164.88,-1332.11]],pad+.148,76299,2.79,true);
  strip([[1159.24,-1295.82],[1160.22,-1309.32],[1161.81,-1332.09]],.417,-.403,pad+.035,pad+.117,granite,slate);
  B(1157.39,-1310.58,pad+.031,1165.21,-1308.42,pad+.141,pebbles);
  B(1157.49,-1310.53,pad+.144,1165.16,-1308.46,pad+.163,stone[2]);
  const [x,y]=[1161.87,-1287.62],z=pad+.118;
  hull([[x,y,pad,.228,.228],[x,y,z,.327,.327],[x,y,z+.267,.451,.451],[x,y,z+.29,.464,.464]],bronzePot,32);
  pole(x,y,z+.288,z+.298,.417,bitumen,32);
  for(let j=0;j<18;j++){
    const a=TAU*j/18;
    const p=v(x+.161*Math.cos(a),y+.163*Math.sin(a),z+.308);
    tube(p,p.add(v(.014,.007,.042)),.017,brass,5);
  }
  hull([[x,y,z+.294,.131,.123],[x,y,z+.389,.143,.103],[x+.034,y,z+.507,.056,.085],[x-.027,y,z+.634,.015,.013]],amber,9,.17);
  hull([[x-.065,y+.058,z+.303,.063,.068],[x-.09,y+.049,z+.461,.049,.04],[x-.053,y+.05,z+.56,.009,.009]],warm,7);
  emitter(v(x,y,z+.58),1.92,.85,0xffba65);
}
function terraces(){
  group('Peace Garden • birch terraces and stepped gallery connection');
  for(const stair of peaceStairs)flight(stair);
  for(const [l,b,r,t,z] of peacePads){
    B(l,b,pad,r,t,z,pebbles);
    for(const s of [-1,1]){
      const y=(s<0?b:t)-s*.091;
      B(l,y-.074,z,r,y+.074,z+.22,concrete);
      for(const h of [.46,.897,1.08])tube(v(l,y,z+h),v(r,y,z+h),.034,h>.897?aluminium:steel,7);
    }
  }
  for(const [i,[shape,height]] of hills.entries()){
    const h=height+pad;
    plantBed(shape,h,i*574+231,1.922,true);
    const [a,b]=shape;
    for(const [u,t] of shape.map((c,j)=>[c,shape[(j+1)%shape.length]])){
      const {box,n}=bay(u,t);
      for(let k=0;k<Math.ceil(n/2.186);k++){
        const l=k*n/Math.ceil(n/2.186),r=(k+1)*n/Math.ceil(n/2.186);
        box(l+.006,-.139,pad-.023,r-.004,.036,h-.126,base[k%4]);
        box(l+.004,-.184,h-.117,r-.004,.143,h+.101,stone[k%5]);
      }
    }
    const {box,n,front}=bay(a,b);
    const count=Math.ceil(n/1.513);
    box(0,-.098,pad,n,.017,h+.116,slate);
    for(let j=0;j<count;j++){
      const l=j*n/count,r=(j+1)*n/count;
      box(l+.002,-.126,h-.163,r-.004,.105,h+.161,stone[(j+i)%5]);
      if(i%3===2&&j%3===0){
        box(l+.13,-.191,h-.097,r-.488,-.136,h+.057,steel);
        front(l+.155,r-.513,-.196,h-.068,h+.007,warm);
      }
    }
  }
  for(const [s,y] of [[-1,-1310.295],[1,-1306.085]]){
    for(const [a,b,w,,z,H] of peaceStairs){
      const l=a[0],r=b[0];
      strip([[l,y],[r,y]],.038,-.038,pad,[z+.067,H+.067],pebbles);
    }
  }
}
export function peaceGarden(){
  group('Peace Garden • pool, bronze cauldron and eternal flame');
  slab(peace,plaza+.003,pad,gravel,concrete,null);
  cauldron();
  sanctuary();
  terraces();
}
