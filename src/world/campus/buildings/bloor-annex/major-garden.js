// Low beds on the Major side of 459. Based on the BIA obliques,
// now extended to the DTAH deck. Use the same border for navigation.
import {majorBounds,majorTrees,bedEdge} from '../../../../simulation/campus/major-park.js';
import {rod,v,tri,quad,brass,pair} from '../bloor/detail.js';
import {colour,leaf,olive,globe} from './shop-millwork.js';
const rocks=[0x706960,0x918072,0x635d51,0x817365].map(t=>colour(t,.0212));
const bark=colour(0x634932,.0218),earth=colour(0x504133,.0219);
const sedges=[leaf,olive,colour(0x818a3d),colour(0x697633),colour(0x637942)];

function stone(x,y,r,seed){
  const n=19;
  const p=(j,s)=>{
    const a=j*2*Math.PI/n+.061*s;
    const rr=[.908,1,.977,.911,.746,.497][s];
    const d=r*rr*(.964+.073*Math.sin(a*3+seed)+.069*Math.cos(a*2+seed)+.027*Math.sin(11*a));
    return v(x+.761*d*Math.cos(a)+.021*s,y+1.058*d*Math.sin(a)-.022*s,
      .176+[0,.21,.408,.617,.809,.921][s]*r*(1+.078*Math.cos(a+seed)+.04*Math.sin(5*a+s)));
  };
  for(let i=0;i<n;i++){
    for(let k=0;k<5;k++){
      const a=p(i,k),b=p(i+1,k),c=p(i+1,k+1),d=p(i,k+1);
      tri(a,b,c,rocks[(i+3*k+2)%4]);
      tri(a,c,d,rocks[(i*2+k)%4]);
      const u=b.sub(a),w=c.sub(a),normal=u.cross(w).unit().scale(.002);
      for(let j=0;j<7;j++){
        const q=a.add(u.scale(.113+.123*(j%3))).add(w.scale(.172+.211*Math.floor(j/3))).add(normal);
        tri(q,q.add(u.scale(.103)),q.add(w.scale(.071)),rocks[(i+k+j)%4]);
      }
    }
    tri(p(i,5),p(i+1,5),v(x+.073,y-.131,.191+r*.932),rocks[1+(i&1)]);
  }
}
function tuft(x,y,h,i){
  for(let j=0;j<12;j++){
    const a=i*1.134+j*2.399,d=h*(.628+.252*Math.sin(a*2.177));
    const s=Math.sin(a),c=Math.cos(a),w=.013+j*.002;
    const mid=v(x+c*d*.431,y+s*d*.431,.226+d*.84);
    const base=v(x+.092*c,y+.092*s,.204),width=v(-s*w,c*w);
    const end=v(x+c*d*.869,y+s*d*.869,.211+d);
    const m=sedges[(i+3*j)%5];
    tri(base,mid.add(width),mid.sub(width),m);
    tri(mid.sub(width),mid.add(width),end,m);
    if(j===4&&i%3===0)rod(end,end.add(v(.013,.018,.08)),.019,brass,5,.008);
  }
}
function youngTree(x,y,n){
  const top=v(x+.051,y,2.264+n*.231);
  rod(v(x,y,.159),top,.062,bark,8,.043);
  for(let i=0;i<12;i++){
    const a=i*2.399+n*1.127;
    const p=top.add(v(.71*Math.sin(a),.782*Math.cos(a),i*(n===2?.246:.214)));
    rod(top.add(v(0,0,-.57)),p,.024,bark,5,.012);
    for(const s of pair){
      const q=p.add(v(s*.282,.168*s*Math.sin(a),.52));
      rod(p,q,.013,bark,5,.006);
      // Uneven whorls of leaves at each fork, leaving the wall visible
      // between the lower branches. Offset the flush of the three trees.
      for(let j=0;j<38;j++){
        const u=a+j*2.398+n*.73,r=.141+.094*Math.cos(3.87*j+a),z=.027*(j%9);
        const l=v(-.103*Math.sin(u),.103*Math.cos(u),.042*s);
        const start=q.add(v(r*Math.cos(u),r*Math.sin(u),z-.146));
        const tip=q.add(v((r+.212)*Math.cos(u),(r+.212)*Math.sin(u),z+.061+.168*Math.sin(u)));
        const mid=tip.add(start.sub(tip).scale(.53));
        quad(start,mid.sub(l),tip,mid.add(l),greens[(i+n+j)%5]);
        quad(start,mid.add(l),tip,mid.sub(l),greens[(i+3*n+j+2)%5]);
      }
    }
  }
}

const greens=[0x45602c,0x405d27,0x627634,0x718541,0x63702a].map(x=>colour(x));
const petals=[0xc54b61,0xf0e2ca,0xea8065,0xd4544e,0xe8b565].map(x=>colour(x));
const pollen=colour(0xeba546),mulch=colour(0x654939,.0218);
function shoot(p,h,k,flower){
  const q=p.add(v(.134*Math.sin(k),.153*Math.cos(k),h));
  rod(p,q,.007,greens[k%5],4,.003);
  for(let j=0;j<7;j++){
    const a=j*2.4+k,r=.081+.013*(j%3);
    const c=p.add(q.sub(p).scale(.176+.114*j));
    const f=c.add(v(r*Math.cos(a),r*Math.sin(a),.081+.011*(j%2)));
    const u=c.add(f.sub(c).scale(.443));
    const l=v(.034*Math.sin(a),-.034*Math.cos(a),.005);
    quad(c,u.add(l),f,u.sub(l),greens[(k+3*j)%5]);
    quad(c,u.sub(l),f,u.add(l),greens[(k+j)%5]);
  }
  if(!flower)return;
  for(let j=0;j<5;j++){
    const a=j*1.2566+.039*k,c=Math.cos(a),s=Math.sin(a);
    const tip=q.add(v(c*.037,s*.038,.018));
    const mid=q.add(v(c*.019,s*.019,.016));
    const l=v(s*.014,-c*.014,-.001);
    quad(q,mid.add(l),tip,mid.sub(l),petals[k%5]);
    quad(q,mid.sub(l),tip,mid.add(l),petals[k%5]);
  }
  rod(q,q.add(v(0,0,.023)),.01,pollen,5,.007);
}
function canopy(x,y,n){
  youngTree(x,y,n);
  const root=v(x+.044,y,1.397+n*.229);
  for(let j=0;j<15;j++){
    const a=2.399*j+.722*n;
    const knee=root.add(v(.219*Math.cos(a),.258*Math.sin(a),.506+j*.074));
    const tip=knee.add(v(.551*Math.cos(a),.611*Math.sin(a),.617+j*.048));
    rod(root,knee,.024,bark,6,.017);rod(knee,tip,.017,bark,5,.008);
    for(let s=0;s<7;s++){
      const f=a+s*.881,h=.115*Math.sin(3.14*s/6);
      const u=tip.add(v(.409*Math.cos(f),.402*Math.sin(f),.046+.111*s));
      rod(tip,u,.007,bark,4,.003);
      for(let k=0;k<5;k++){
        const theta=k*1.257+a,d=v((.122+h)*Math.cos(theta),(.136+h)*Math.sin(theta),.106);
        const l=v(-.071*Math.sin(theta),.071*Math.cos(theta),.024*Math.cos(a));
        const p=u.add(d.scale(.391)),q=u.add(d),m=greens[(n+j+k)%5];
        quad(u,p.sub(l),q,p.add(l),m);
        quad(u,p.add(l),q,p.sub(l),m);
      }
    }
  }
}
export function majorGarden(){
  const a=majorBounds.west+.045;
  const bands=[600.136,602.742,603.534,609.493,611.246,619.417];
  for(let i=0;i<bands.length-1;i++){
    const l=bands[i],r=bands[i+1],x=bedEdge(l),u=bedEdge(r);
    quad(v(a,l,.209),v(x,l,.209),v(u,r,.209),v(a,r,.209),earth);
    quad(v(x,l,.182),v(u,r,.182),v(u,r,.209),v(x,l,.209),mulch);
    rod(v(x,l,.212),v(u,r,.212),.018,mulch,5);
  }
  stone(-90.124,605.661,1.153,2);
  for(const [i,[x,y]]of majorTrees.entries())canopy(x,y,i);
  // Three bands of planting: wall shrubs, flowering stems, light sedges
  // at the deck edge. Keep the central rock and the seating legible.
  for(let k=0;k<294;k++){
    const y=600.283+18.965*((k*.56984)%1),w=bedEdge(y)-a;
    const x=a+.164+(w-.329)*((k*.754877666)%1);
    if(Math.hypot((x+90.124)/.858,(y-605.661)/1.201)<.954)continue;
    if(majorTrees.some(([u,t])=>Math.hypot(x-u,y-t)<.116))continue;
    if(x>a+.769||k%3===1)tuft(x,y,.216+.336*((k*.437)%1),k);
    else{
      const h=.551+.597*((k*.476)%1);
      for(let j=0;j<4;j++){
        const p=v(x+.091*Math.sin(j*1.57),y+.093*Math.cos(j*1.57),.207);
        shoot(p,h*(.74+.108*j),k+3*j,j===1||k%5===0);
      }
      if(k%2===1)globe(x,y,.281+h*.534,.257,greens[k%5],6,1.229);
    }
  }
  for(let i=0;i<36;i++){
    const y=603.873+i*.136;
    shoot(v(-89.151+.143*Math.sin(i*2.17),y,.211),.309+.056*(i%4),i,true);
  }
}
