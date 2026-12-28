// Compare spring 2015 and 2024 with the 2025 south-skewed aerial.
// The narrow brown east extension visible in 2015 no longer reaches
// over the main roof. Two short masts face north, a third faces south.
import {M,B,v,Z,faces,plate,rod,quad,metal,aluminium} from '../../park-east/common.js';
import {joint,flank,satin,deep,bronze,carbon,roof} from './mac-stone.js';

const sheet=new M(0xd8d3c5,.0219),felt=new M(0xaaa499,.0219),
  chase=new M(0x8a8581,.0214),dark=new M(0x696664,.42),hatch=new M(0xbdbdaf,.48);
const deck=99.263,high=107.784;
export const mowatDeck=deck;
function post(x,y,z) {
  B(x-.238,y-.239,z-.025,x+.238,y+.241,z+.117,satin);
  B(x-.182,y-.187,z+.116,x+.183,y+.189,z+.188,dark);
  const o=v(x,y,z+.176);
  rod(o,o.add(Z.scale(.347)),.077,deep,7,.06);
  rod(o.add(Z.scale(.322)),o.add(Z.scale(.37)),.124,aluminium,7);
}
function mount(x,y,s,height) {
  const b=high-.346;
  const O=(i,z,d=0)=>v(x+i,y+d,z);
  const a=O(0,high+.216);
  for(const t of [-1,1]){
    B(x+t*.508-.068,y-.076,b-.199,x+t*.508+.069,y+.077,b+.073,metal);
    rod(O(t*.526,b-.075),O(0,high+1.296),.056,satin,7);
    rod(O(t*.56,b+.041,s*.988),O(0,high+.833),.034,metal,6);
    rod(O(t*.56,b+.041),O(t*.56,b+.041,s*.988),.068,dark,6);
  }
  rod(O(0,b-.105),a,.192,deep,10);
  rod(a,O(0,high+height-.46),.052,aluminium,8,.028);
  rod(O(0,high+height-.49),O(0,high+height),.024,carbon,7,.011);
  for(const h of [1.231,2.137,3.496]){
    rod(O(-.133,high+h),O(.141,high+h),.036,deep,7);
    rod(O(0,high+h-.074),O(0,high+h+.054),.082,metal,7);
  }
  for(let j=0;j<4;j++){
    const h=height-2.583+j*.44,r=.483-j*.039;
    rod(O(-r,high+h),O(r,high+h),.019,deep,6);
  }
}
export function mowatPlant(plan){
  const z=deck;
  plate(plan,z,sheet);
  faces(plan,(f,i)=>{
    const w=f.width;
    const edge=i%2?5.691:5.232,n=i%2?14:9;
    f.ledge(4.691,w-4.68,z-.013,z+.007,-edge-.741,-edge+.568,felt);
    f.ledge(4.588,w-4.58,z+.009,z+.033,-edge-.783,-edge-.715,chase);
    for(let k=0;k<n;k++){
      const x=4.946+(w-9.882)*k/(n-1),q=f.at(x,z,-edge);
      if(k===Math.floor(n/2)||k===Math.floor(n/2)-1){
        const d=i%2?.264:.226;
        for(const a of [-.467,0,.467])for(const b of [-d,d]){
          const t=f.at(x+b,z,-edge+a);post(t.x,t.y,z);
        }
        f.ledge(x-.552,x+.552,z+.004,z+.088,-edge-.874,-edge+.871,satin);
      }else post(q.x,q.y,z);
    }
    for(let x=1.417;x<w-.7;x+=1.322)f.ledge(x-.015,x+.014,z-.011,z+.012,-4.714,-.315,roof);
  });
  const head=[[1282.641,-120.861],[1282.509,-107.543],[1307.168,-107.431],[1307.286,-120.689]];
  plate(head,high,sheet);
  faces(head,(f,i)=>{
    const w=f.width;
    f.panel(0,w,z,high,-.214,deep);
    for(let a=0;a<w-.012;a+=1.113){
      const b=Math.min(a+1.108,w);
      if(i===0||i===2){
        f.panel(a,b,z+.493,high-.39,-.085,dark);
        f.ledge(a,a+.051,z+.468,high-.331,-.107,.019,chase);
      }else{
        f.ledge(a,a+.052,z+.443,high-.39,-.261,.017,chase);
      }
    }
    if(i===1||i===3)for(let h=z+.583;h<high-.53;h+=.214){
      quad(f.at(w,h,-.023),f.at(0,h,-.023),f.at(0,h+.092,-.176),f.at(w,h+.092,-.176),dark);
      f.panel(0,w,h-.026,h+.023,-.019,chase);
    }
    f.ledge(0,w,z-.05,z+.543,-.304,.053,flank);
    f.ledge(0,w,high-.462,high+.142,-.313,.036,chase);
    f.ledge(-.035,w+.034,high+.131,high+.214,-.344,.091,hatch);
    for(const u of [.018,w-.032])f.ledge(u-.043,u+.048,z,high,-.346,.081,joint);
  });
  B(1285.373,-117.219,high-.01,1304.498,-110.939,high+.082,roof);
  B(1285.529,-117.104,high+.064,1304.348,-111.132,high+.086,sheet);
  for(let x=1286.124;x<1304.193;x+=1.131)B(x,-117.223,high+.079,x+.033,-110.937,high+.101,felt);
  B(1295.191,-110.667,high,1297.094,-108.703,high+.29,hatch);
  B(1295.353,-110.589,high+.296,1296.981,-108.783,high+.345,dark);
  B(1295.403,-110.469,high+.335,1296.926,-108.843,high+.437,hatch);
  for(const u of [1295.473,1296.819])B(u,-110.371,high+.418,u+.048,-109.076,high+.482,satin);
  mount(1288.839,-107.243,-1,6.811);
  mount(1303.889,-107.166,-1,6.345);
  mount(1296.057,-120.926,1,6.831);
  const x=1307.616;
  for(const y of [-114.221,-113.437]){
    rod(v(x,y,z),v(x,y,high+1.044),.039,satin,7);
    rod(v(x,y,high+1.021),v(x-.736,y,high+1.021),.034,satin,6);
    rod(v(x-.711,y,high+1.021),v(x-.711,y,high),.024,satin,6);
  }
  for(let h=z+.299;h<high+.076;h+=.316)rod(v(x,-114.218,h),v(x,-113.432,h),.022,aluminium,6);
  B(1307.432,-114.447,z,1308.031,-113.154,z+.079,felt);
}
