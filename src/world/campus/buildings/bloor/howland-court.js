// Five opposing house groups at the southern end of Howland Avenue.
// Each front uses its own municipal ring tangent, +Y into the building.
// Arthur Gron's 2014/17 winter photographs and dimensions in bloor-howland-court.md.
import {M,v,B,X,Y,Z,pair,span,plate,perimeter,place,quad,tri,panel,rod,glazing,
  ash,zinc,lead,cream,oak,brass,iron,stone,lamp,hip} from '../charles/parts.js';
import {block} from '../../../../engine/geometry/context.js';
import {bar,disc,frame,globe} from '../bloor-annex/shop-millwork.js';

const brick=new M(0x9d4e38,.0215),deep=new M(0x7d483b,.0215),orange=new M(0xb56042,.0215),
  buff=new M(0xaa906e,.0215),joint=new M(0xbc9274,.0214),sand=new M(0xb49e7f,.0216),
  wood=new M(0x865238,.0218),wine=new M(0x613e39,.0218),sage=new M(0x978d68,.0218),
  pale=new M(0xe6dfd5,.0218),lime=new M(0xd1cfc0,.0218),slate=new M(0x39383b,.0213),
  metal=new M(0x393939,.437),felt=new M(0x544647,.0213),board=new M(0x68615b,.0218),
  white=new M(0xf5f3ed,.38),dark=new M(0x432e2e,.38),flax=new M(0xd3c3a1,.0219),
  timber=new M(0x664334,.0218),soil=new M(0x694f3c,.0214),turf=new M(0x757f4b,.0214),
  path=new M(0xb9ae9a,.0214),ground=glazing(-6),upper=glazing(-7);
const shade=[0x5e493b,0x494540,0x373636,0x514641,0x685749,0x4a4245].map((c,i)=>new M(c,.37914+i*.00009));
const leaves=[0x46522e,0x516232,0x687338,0x455839].map(c=>new M(c,.0212));
const plans={
  357499:{no:7,i:8,j:9,w:12.924,e:7.098,depth:7.32,doors:[5.318,7.502],start:-4.51,end:-2.722,at:-1.344,m:buff,skip:[8],front:doublePorch},
  360077:{no:12,i:18,j:19,w:13.49,e:6.948,depth:7.05,doors:[1.737,11.692],start:-4.135,end:-2.281,at:0,m:deep,skip:[18,19,20,21,22],front:verandas},
  357887:{no:15,i:4,j:1,w:8.456,e:6.538,depth:10.54,doors:[6.58],start:-4.383,end:-2.354,at:0,m:orange,skip:[4,0],front:turret},
  357528:{no:20,i:4,j:5,w:12.381,e:7.087,depth:6.68,doors:[5.227,7.015],start:-4.19,end:-2.358,at:0,m:brick,skip:[4],front:steepGables},
  357681:{no:16,i:5,j:2,w:13.921,e:6.526,depth:8.92,doors:[1.003,12.73],start:-2.88,end:-1.203,at:0,m:brick,skip:[5,6,7,0,1],front:balcony}
};
export function howlandCourt(id,h,ring){
  const p=plans[id];
  if(!p)return false;
  plate(ring,p.e-.051,board);
  perimeter(ring,(width,i)=>{
    if(!p.skip.includes(i))returns(width,i,p);
  });
  const a=v(...ring[p.i]),u=v(...ring[p.j]).sub(a).unit(),n=Z.cross(u);
  const box=(l,y,r,t)=>{
    const b=a.add(u.scale(l)).add(n.scale(y)),c=a.add(u.scale(r)).add(n.scale(t));
    block(b.x,b.y,c.x,c.y);
  };
  place(a,u,()=>{
    p.front(p);
    roofReturns(p);
    garden(p,box);
    if(p.no===15){
      box(8.262,-10.27,8.365,-.412);
      box(3.846,-2.254,5.422,-.422);
    }
    if(p.no===7)for(const [l,r]of [[4.026,4.447],[6.203,6.619],[8.376,8.878]])box(l,-1.33,r,-.049);
    if(p.no===12){
      box(3.454,-1.862,6.462,-.083);
      for(const x of [.23,3.559,9.8,13.259])box(x-.177,-2.227,x+.178,-1.878);
    }
    if(p.no===20)for(const [l,r]of [[.231,4.193],[8.027,12.139]])box(l,-2.492,r,-.112);
    if(p.no===15)box(.799,-.839,2.791,-.059);
  });
  return true;
}
function fill(l,r,z,t,m,brickwork=false){
  if(r-l<.001||t-z<.001)return;
  B(l,0,z,r,.173,t,m);
  if(!brickwork)return;
  for(let j=Math.ceil(z/.082);j*.082+.007<t;j++){
    const s=j*.082;
    panel(l,r,-.002,s,s+.004,joint);
    for(let x=Math.ceil((l+.11*(j%2))/.22)*.22-.11*(j%2);x+.006<r;x+=.22)
      panel(x,x+.005,-.0028,s+.004,Math.min(s+.082,t),joint);
  }
}
// Each opening has its own cut in the masonry, sash, sill and room.
// The tiny furnishings inside are inferred and do not identify occupants.
function light(a,b,z,t,kind,trim,index){
  const x=(a+b)/2,w=b-a,entry=kind==='door',deepRoom=entry?1.386:1.097;
  const m=trim||pale,glass=z>=3.9?upper:ground;
  B(a,.131,z,a+.033,deepRoom,t,board);
  B(b-.033,.131,z,b,deepRoom,t,board);
  B(a,.087,z,b,deepRoom,z+.042,timber);
  B(a,.084,t-.034,b,deepRoom,t,cream);
  panel(a,b,deepRoom,z,t,shade[index%6]);
  frame(a,b,.011,z,t,.061,m,.156);
  frame(a+.047,b-.047,.052,z+.049,t-.049,.027,entry?metal:m,.098);
  panel(a+.064,b-.064,.117,z+.054,t-.054,glass);
  if(entry){
    const cut=t-.377;
    B(a,.008,cut-.036,b,.165,cut+.043,m);
    for(const s of pair)B(x+s*w*.215-.011,.071,cut,x+s*w*.215+.011,.111,t,m);
    B(a+.061,.063,z+.066,b-.061,.179,z+.819,m);
    frame(a+.128,b-.128,.045,z+.146,z+.707,.029,m,.059);
    for(const r of [a+.076,b-.134])B(r,.044,z+.072,r+.058,.145,cut,m);
    B(a+.074,.037,z+.788,b-.073,.143,z+.87,m);
    B(a+.124,.028,z+.872,a+.186,.072,z+1.155,brass);
    disc(a+.153,.019,z+1.04,.033,metal,10);
    rod(v(a+.152,.031,z+.904),v(a+.151,-.036,z+1.073),.018,brass,7);
    B(a+.091,.229,z+.843,b-.088,.264,cut-.044,index%2?wine:board);
    B(a-.049,-.089,z-.058,b+.037,.178,z+.031,stone);
    return;
  }
  B(a-.073,-.107,z-.074,b+.071,.197,z+.014,stone);
  B(a-.034,-.059,t,b+.041,.148,t+.095,m===dark?deep:sand);
  if(kind==='pair'||kind==='wide'){
    B(x-.029,.038,z,x+.031,.143,t,m);
    B(x-.014,.021,z+.047,x+.017,.061,t-.045,white);
  }
  if(kind==='sash'||kind==='wide'||kind==='quarter'){
    const c=z+(t-z)*(kind==='quarter'?.706:.529);
    B(a+.042,.044,c-.029,b-.042,.143,c+.033,m);
    B(a+.046,.031,c-.019,b-.042,.068,c-.005,cream);
  }
  const roll=t-(t-z)*[.251,.578,.118,.781,.44,.062][index%6];
  B(a+.041,.202,roll,b-.041,.247,t-.021,index%3===0?flax:lime);
  for(let s=roll+.053;s<t-.056;s+=.071)panel(a+.05,b-.056,.198,s,s+.009,cream);
  B(a+.049,.183,roll-.017,b-.048,.244,roll+.012,oak);
  if(w>.61){
    B(a+.037,.262,z+.043,b-.042,.69,z+.095,wood);
    if(index%3===1){
      for(let i=0;i<4;i++){
        const l=a+.084+i*.081;
        B(l,.321,z+.094,l+.074,.519,z+.275+(i%3)*.056,[sage,wine,flax,timber][i]);
        panel(l+.009,l+.059,.318,z+.128,z+.142,cream);
      }
    }else if(index%3===2){
      bar(x+.057,.492,z+.095,.176,.086,wine,9,.068);
      for(let i=0;i<6;i++){
        const d=i*2.399;
        const tip=v(x+.057+.143*Math.sin(d),.492+.123*Math.cos(d),z+.361+.033*(i%4));
        rod(v(x+.057,.492,z+.238),tip,.007,leaves[0],4);
        globe(tip.x,tip.y,tip.z,.044,leaves[i%4],5,.669);
      }
    }else{
      bar(x,.493,z+.095,.026,.101,metal,10);
      bar(x,.493,z+.12,.31,.013,brass,6);
      bar(x,.493,z+.333,.151,.131,flax,10,.084);
    }
  }
}
function wall(a,b,z,t,m,holes,seed=0,detail=true){
  let l=a;
  for(const [x,w,s,h,kind='sash',trim=pale]of holes){
    const u=x-w/2,r=x+w/2;
    fill(l,u,z,t,m,detail);fill(u,r,z,s,m,detail);fill(u,r,h,t,m,detail);
    light(u,r,s,h,kind,trim,seed++);
    l=r;
  }
  fill(l,b,z,t,m,detail);
}
function returns(w,i,p){
  const {no,e,m}=p;
  const long=w>6.32,n=w>12.83?3:long?2:w>3.29?1:0;
  B(0,-.029,.087,w,.22,.613,stone);
  for(let k=0;k<2;k++){
    const z=k?3.93:.598,t=k?e:3.93,holes=[];
    for(let j=0;j<n;j++){
      if(k===0&&((j+i)%5===2||w<4.11))continue;
      const x=w*(j+.511)/n;
      holes.push([x,no===15||no===16?1.187:.948,k?4.653:1.718,k?5.917:3.112,no===15||no===16?'pair':'sash',no===12?dark:pale]);
    }
    wall(0,w,z,t,m,holes,i+k,false);
    if(long&&k)for(let h=z+.13;h<t-.04;h+=.247)panel(.048,.62,-.006,h,h+.008,joint);
  }
  B(0,-.133,e-.089,w,.129,e+.127,lead);
  if(long){
    const x=w-.271;
    bar(x,-.122,.267,e-.29,.045,zinc);
    for(let z=.533;z<e;z+=1.13)B(x-.067,-.157,z,x+.064,.034,z+.033,lead);
    rod(v(x,-.122,.269),v(x,-.343,.207),.045,zinc,7);
    B(.361,-.141,1.149,.63,.007,1.49,zinc);
    disc(.496,-.15,1.328,.099,metal,13);
    disc(.496,-.157,1.328,.081,lime,13);
    bar(.47,-.05,.234,1.102,.014,lead,5);
  }
}
function rail(a,b,y,z,h,m,wooden=false){
  const n=Math.ceil((b-a)/(wooden?.116:.156));
  B(a,y-.033,z+h-.064,b,y+.038,z+h,m);
  B(a,y-.021,z+.069,b,y+.029,z+.107,m);
  for(let j=0;j<=n;j++){
    const x=a+(b-a)*j/n,r=j===0||j===n?.043:wooden?.022:.01;
    B(x-r,y-r,z+(j===0||j===n?0:.079),x+r,y+r,z+h+.018,m);
  }
}
function walk(x,y,z,h,m,wooden){
  for(const sign of pair){
    const u=x+sign*.805;
    rod(v(u,y,.938),v(u,z,1.958),.029,m,6);
    for(let j=0;j<=6;j++){
      const k=j/6,d=y+(z-y)*k;
      bar(u,d,.167+k*.944,.813,wooden?.039:j%3?.014:.023,m,6);
    }
    span([u,z],[u,h],w=>rail(0,w,0,1.125,.832,m,wooden));
  }
}
function garden(p,box){
  const {doors,depth,w,start,end,at,no}=p;
  const metalwork=no===15||no===16?sage:metal;
  for(const x of doors){
    B(x-.834,-depth-.033,.111,x+.834,start+.114,.174,path);
    for(let a=-depth+.126;a<start;a+=1.013)B(x-.827,a,.174,x+.827,a+.014,.177,ash);
    for(let i=0;i<6;i++){
      const d=start+(end-start)*i/6;
      B(x-.835,d,.108,x+.835,d+(end-start)/6+.006,.325+.16*i,no===15?board:stone);
      B(x-.839,d-.023,.296+.16*i,x+.838,d+.052,.326+.16*i,no===15?sage:ash);
    }
    B(x-.838,end,.123,x+.838,at+.046,1.125,no===15?board:stone);
    walk(x,start,end,at,metalwork,no===15);
  }
  let l=.029;
  for(const x of [...doors,w+1.012]){
    const r=x-1.03;
    if(r-l>.26){
      B(l,-depth,.084,r,-.034,.154,turf);
      if(no!==15&&no!==20){
        const y=-depth+.079;
        rail(l,r,y,.158,no===16?.896:1.061,metalwork,no===16);
        box(l,y-.047,r,y+.043);
        if(no===12&&l<3){
          for(let u=l+.2;u+.256<r;u+=.38)for(const j of pair)
            rod(v(u,y,.711),v(u+.103,y,.711+j*.173),.008,iron,4);
        }
      }
      const y=no===7?-depth+.442:no===20?-3.992:-2.937;
      if(r-l>1.11){
        B(l+.031,y-.364,.125,r-.04,y+.369,.216,soil);
        for(let j=0;j<(r-l-.56)/.412;j++){
          const u=l+.311+j*.412;
          if(no===7||no===20)B(u-.241,y-.356,.202,u+.241,y+.347,.976+.027*(j%3),leaves[j%4]);
          else globe(u,y+.071*Math.cos(j),.588,.382,leaves[j%4],6,1.147+j%3*.189);
          for(let k=0;k<4;k++)globe(u+.101*k-.154,y-.276,.811+.147*Math.sin(k+j),.142,leaves[(j+k+2)%4],5,.989);
        }
        box(l+.068,y-.33,r-.079,y+.327);
      }
    }
    l=x+1.03;
  }
}
function lantern(x,z,m){
  B(x-.048,-.063,z-.15,x+.043,.036,z+.143,m);
  bar(x,-.114,z-.119,.237,.073,m,6);
  bar(x,-.114,z-.094,.167,.077,lamp,6);
  bar(x,-.114,z+.103,.099,.11,m,6,.018);
  bar(x,-.114,z-.145,.042,.03,m,5,.09);
}
function band(a,b,y,z,m){
  B(a,y-.092,z-.094,b,y+.157,z+.061,m);
  B(a,y-.142,z-.041,b,y+.027,z+.028,lead);
  for(let x=a+.083;x<b-.055;x+=.19)
    B(x,y-.06,z-.168,x+.048,y+.114,z-.063,m);
}
// Dormer cheeks continue back to the pitch. Both eaves receive a visible
// fascia and rake so the gables are legible from below, across the street.
function dormer(x,y,z,w,h,peak,m,trim,kind){
  const a=-w/2,b=w/2,t=z+h;
  place(v(x,y),X,()=>{
    wall(a,b,z,t,m,[[0,w-.604,z+.206,t-.177,kind,trim===slate?white:trim]],1,false);
    for(const u of [a,b-.071])B(u,.102,z,u+.071,2.412,t,m);
    B(a,2.357,z,b,2.413,t,m);
    B(a,-.026,z-.047,b,2.308,z+.038,m);
    B(a-.05,-.098,t-.069,b+.05,2.383,t+.041,trim);
    if(peak>0){
      tri(v(a,-.011,t),v(b,-.011,t),v(0,-.011,t+peak),m);
      tri(v(b,2.408,t),v(a,2.408,t),v(0,2.408,t+peak),m);
      for(let u=a+.149;u<b-.039;u+=.114){
        const low=t+peak*(1-Math.abs(u)/b);
        if(low>t+.046)panel(u,u+.022,-.018,t+.033,low,m===slate?lead:lime);
      }
      for(const s of pair){
        const q=v(s*(b+.127),-.139,t-.016),p=v(0,-.139,t+peak+.084),d=Y.scale(2.559);
        if(s<0)quad(q,p,p.add(d),q.add(d),slate);
        else quad(p,q,q.add(d),p.add(d),slate);
        rod(q,p,.068,trim,5);
        rod(q.add(Y.scale(.063)),q.add(d),.044,iron,6);
      }
    }else B(a-.128,-.114,t-.017,b+.128,1.578,t+.051,lead);
  });
}
function stack(x,y,z,m){
  B(x-.279,y-.282,z,x+.279,y+.275,z+1.263,m);
  for(let i=1;i<13;i++)B(x-.281,y-.289,z+.096*i,x+.281,y+.279,z+.096*i+.008,joint);
  B(x-.314,y-.311,z+1.212,x+.316,y+.319,z+1.316,ash);
  for(const s of pair){
    bar(x+s*.121,y,z+1.314,.161,.088,brick,8);
    bar(x+s*.121,y,z+1.465,.021,.108,lead,8);
  }
}
function doublePorch({w,e}){
  // Four municipal points, two white doors and a pair of outer sash
  // windows on each side, as in the photograph filed under 7 Howland.
  const centres=[1.318,2.813,5.346,7.511,10.019,11.604];
  wall(0,3.986,.14,4.036,buff,centres.slice(0,2).map(x=>[x,1.056,1.929,3.704]),1);
  wall(8.885,w,.14,4.036,buff,centres.slice(4).map(x=>[x,1.056,1.929,3.704]),4);
  wall(0,w,4.036,e,buff,centres.map(x=>[x,1.055,4.578,6.343]),4);
  for(const x of [.217,w-.224]){
    for(let j=0;j<15;j++){
      const z=.368+j*.436;
      B(x-.226,-.076,z,x+.226,.159,z+.403,sand);
      B(x-.226,-.093,z+.329,x+.226,.039,z+.358,buff);
    }
  }
  for(const x of [3.741,w-.578]){
    bar(x,-.105,.17,e-.209,.053,metal,7);
    for(let h=.537;h<e-.033;h+=.972)B(x-.065,-.13,h,x+.066,.013,h+.037,iron);
  }
  for(const u of [3.965,8.734])B(u,-1.354,.112,u+.175,.149,4.161,buff);
  place(v(0,-1.344),X,()=>{
    wall(3.965,8.909,.109,4.083,pale,[[5.318,1.241,1.125,3.681,'door',white],[7.502,1.241,1.125,3.681,'door',white]],1,false);
    for(const x of [5.318,7.502]){
      for(const s of pair){
        const u=x+.673*s;
        B(u-.073,-.088,1.132,u+.077,.084,3.715,white);
        B(u-.077,-.119,3.594,u+.087,.064,3.689,cream);
      }
      B(x-.77,-.081,3.674,x+.75,.131,3.747,white);
      B(x-.798,-.142,3.726,x+.801,.094,3.792,cream);
    }
    for(const x of [4.216,8.637])lantern(x,3.231,metal);
  });
  B(3.832,-1.483,4.018,9.014,.207,4.157,slate);
  hip(3.776,-1.536,9.09,.369,4.139,4.418,.743,slate);
  band(-.13,w+.13,-.126,e,wood);
  hip(-.259,-.299,w+.239,10.048,e+.047,10.324,2.534,slate);
  for(const x of [3.079,9.654])dormer(x,.571,e+.591,2.881,1.67,1.089,slate,slate,'wide');
  for(const x of [.645,12.195])stack(x,2.944,e+.699,buff);
  for(let j=0;j<19;j++){
    const k=(j+.5)/19,z=e+.061+3.226*k,y=-.294+5.173*k;
    const x=-.228+2.535*k;
    B(x,y-.024,z-.009,w-x,y+.032,z+.017,lead);
  }
}
function whiteCladding(a,b,z,t,back=true){
  if(back)B(a,0,z,b,.167,t,pale);
  for(let s=z+.041;s<t-.017;s+=.185)B(a,-.017,s,b,.046,s+.021,lime);
}
function porchPost(x,y,z,m,heavy){
  if(heavy){
    B(x-.178,y-.18,.129,x+.183,y+.18,2.06,deep);
    B(x-.211,y-.213,1.993,x+.211,y+.215,2.106,stone);
  }
  B(x-.087,y-.089,heavy?2.102:.174,x+.089,y+.084,z,m);
  B(x-.118,y-.121,z-.155,x+.124,y+.127,z-.032,m);
  B(x-.136,y-.142,z-.057,x+.141,y+.138,z+.048,m);
}
function bayWindow(l,r,d,z,t,trim,modern,k){
  const c=modern?.512:.58;
  const points=[[l,0],[l+c,-d],[r-c,-d],[r,0]];
  for(let j=0;j<3;j++)span(points[j],points[j+1],w=>{
    const s=z+.594,h=t-.417;
    wall(0,w,z,t,modern?brick:pale,[[w/2,w-.147,s,h,j===1?(modern?'pair':k?'sash':'quarter'):'single',trim]],j+k,modern);
    B(0,-.04,z+.392,w,.09,z+.467,modern?deep:lime);
    if(!modern){
      for(let i=0;i<4;i++)B(0,-.013,z+.121*i,w,.015,z+.121*i+.013,lime);
      B(0,-.091,t-.221,w,.081,t-.059,pale);
      B(0,-.111,t-.112,w,.092,t-.044,lime);
    }
  });
  plate(points,z,stone,true);plate(points,t,lead);
}
function verandas({e,w}){
  // West side. Room over 14 projects nearly two metres beyond its
  // neighbour. Retain the surveyed offset of both upper porches.
  const left=3.79,right=9.57;
  for(const [l,r,x] of [[0,left,1.737],[right,w,11.692]]){
    wall(l,r,.109,3.971,deep,[[x,1.154,1.125,3.632,'door',l?pale:sand]],l?3:2);
    lantern(x+(l?-.894:.884),2.856,brass);
    for(const u of [l+.23,r-.231])porchPost(u,-2.056,3.937,pale,true);
    B(l-.064,-2.248,3.871,r+.063,.361,4.036,pale);
    const d=l?-1.87:-1.274;
    place(v(0,d),X,()=>{
      whiteCladding(l,r,3.983,4.982);
      for(let j=0;j<7;j++){
        const y=-.226+j*.031;
        B(l-.197+j*.028,y,3.988+j*.137,r+.199-j*.028,.042,4.126+j*.137,j%2?pale:lime);
      }
      const c=l?dark:lime;
      wall(l,r,4.98,e,pale,[[x,1.523,5.136,6.331,'wide',c]],4,false);
      for(const [a,b] of [[l,x-.762],[x+.763,r]])whiteCladding(a,b,4.983,e,false);
      band(l-.193,r+.193,-.269,e,white);
    });
    for(const u of [l,r-.106]){
      if(l&&u===l){
        span([l,.164],[l,d],len=>{
          wall(0,len,3.989,e,pale,[[len*.59,1.181,5.113,6.281,'wide',dark]],3,false);
          for(let h=4.016;h<5.091;h+=.146)B(.018,-.023,h,len,.043,h+.024,lime);
        });
      }else B(u,d,3.989,u+.112,.183,e,pale);
    }
    B(l-.243,d-.399,e-.089,r+.251,.357,e+.087,slate);
  }
  // The central two cant windows and the south balcony sit in a recess.
  const edge=.477;
  for(const x of [left-.098,right-.023])B(x,-.003,.095,x+.111,.599,e,deep);
  place(v(0,edge),X,()=>{
    const m=6.474;
    wall(left,right,.101,1.35,deep,[[5.091,1.433,.359,.983,'pair',pale],[8.144,1.708,.349,.982,'pair',dark]],1);
    for(const [z,t,k] of [[1.35,4.033,0],[4.033,e,1]]){
      bayWindow(left,6.263,.568,z,t,white,false,k);
      fill(6.263,6.953,z,t,deep,true);
      bayWindow(6.953,right,.634,z,t,dark,false,k);
    }
    bar(m,-.121,.238,e-.252,.044,lime);
  });
  // Timber ground-floor deck and a smaller steel-railed balcony above.
  B(3.44,-1.853,1.116,6.491,.132,1.291,wood);
  B(3.379,-1.827,3.893,6.466,.229,4.023,pale);
  for(const x of [3.566,6.329])B(x-.065,-1.758,.254,x+.069,-1.645,4.073,timber);
  for(const [z,y,m] of [[1.293,-1.793,wood],[4.026,-1.704,metal]]){
    rail(3.501,6.385,y,z,.993,m,m===wood);
    for(const x of [3.51,6.382])span([x,y],[x,-.188],w=>rail(0,w,0,z,.993,m,m===wood));
    if(m===metal){
      B(5.387,-1.264,z+.042,5.894,-.751,z+.083,wood);
      bar(5.612,-1.062,z+.077,.704,.057,metal,8);
      bar(5.612,-1.062,z+.728,.054,.331,metal,14);
    }
  }
  band(-.113,w+.119,-.28,e,pale);
  B(3.652,-.19,e-.101,9.686,.602,e+.008,pale);
  B(3.75,-.116,1.149,9.618,.613,1.368,deep);
  hip(-.304,-.36,w+.219,10.884,e+.026,10.792,4.053,slate);
  dormer(4.879,.417,7.537,2.436,1.564,.817,pale,lime,'wide');
  dormer(8.644,.449,7.461,2.643,1.622,.734,dark,pale,'quarter');
  stack(6.738,3.291,9.273,brick);
}
// A steep front mansard with a genuine open slot through the pitch.
// The rail sits in front of the glazing rather than against a roof plane.
function mansard(w,d,z,h,a,b,m,left=0){
  const e=-.261,f=w+.24,y=-.412,t=1.121;
  for(const [lo,hi] of [[left>0?left:e,a],[b,f]]){
    quad(v(lo,y,z),v(hi,y,z),v(hi,t,h),v(lo,t,h),m);
    for(let i=1;i<=17;i++){
      const q=i/18,s=z+(h-z)*q,r=y+(t-y)*q;
      B(lo,r-.026,s-.017,hi,r+.027,s+.017,board);
    }
  }
  for(const x of [e,f]){
    const u=x<0?1:-1;
    B(x,y,z-.052,x+.075,(t+.042),z+.059,lead);
    const a=v(x,y,z),b=v(x,t,h),c=v(x,d-1.08,h),p=v(x,d+.166,z);
    const front=v(x,t,z),rear=v(x,d-1.08,z);
    if(u===1){tri(a,b,front,m);tri(rear,c,p,m);}
    else{tri(front,b,a,m);tri(p,c,rear,m);}
    rod(a,b,.046,zinc,6);rod(b,c,.057,zinc,6);
    // Slope returns have recessed lights on the side, set above the eave.
    const len=d-1.08-t;
    place(v(x,u===1?d-1.08:t),Y.scale(-u),()=>{
      const holes=(u===1&&left>0?[.28,.59]:[.19,.5,.81])
        .map(q=>[len*q,1.047,z+.577,z+1.683,'pair',pale]);
      wall(0,len,z,h,m,holes,3,false);
      for(const [mid]of holes)frame(mid-.572,mid+.572,-.076,z+.512,z+1.75,.053,board,.117);
    });
  }
  quad(v(e,t,h),v(f,t,h),v(f,d-1.08,h),v(e,d-1.08,h),m);
  quad(v(f,d+.166,z),v(e,d+.166,z),v(e,d-1.08,h),v(f,d-1.08,h),m);
  for(let i=0;i<12;i++){
    const x=e+(f-e)*i/12;
    B(x,t,h-.022,x+.029,d-1.08,h+.014,board);
  }
  B(a-.056,y,z-.053,b+.06,1.507,z+.091,sage);
  if(left>0){
    B(-.129,.018,z,0,2.523,z+.137,brick);
    B(.015,1.127,z,3.863,2.187,h-.022,orange);
  }
  B(a-.063,y,h-.126,b+.061,1.257,h+.017,board);
  B(a-.109,-.493,h-.086,b+.107,-.31,h+.052,lead);
  for(const x of [a-.047,b-.042]){
    B(x,y,z,x+.108,1.371,h,m);
    for(let s=z+.148;s<h-.12;s+=.121)B(x-.008,y-.036,s,x+.113,.017,s+.008,board);
  }
  place(v(0,1.19),X,()=>{
    const mid=(a+b)/2;
    wall(a,b,z,h,orange,[[mid-.599,1.117,z+.127,h-.299,'door',cream],[mid+.784,1.279,z+.591,h-.306,'pair',pale]],2,false);
  });
  rail(a+.027,b-.047,-.342,z+.087,1.081,sage,true);
  for(const x of [a+.033,b-.04])B(x-.077,-.427,z+.048,x+.068,-.267,z+1.242,sage);
  for(const [x,r] of [[w*.374,.084],[w*.725,.122]]){
    bar(x,6.746,h-.015,.494,r,zinc,8);
    bar(x,6.746,h+.468,.069,r+.046,metal,8);
  }
}
function turret({e,w}){
  // At 15 the tower is at the north (street-left) end of the facade.
  // The chamfered deck edge bends round the bay below a recessed balcony.
  const outline=[[0,0],[.884,-.884],[2.731,-.884],[3.614,0]];
  const levels=[[.124,3.846,1.529,3.28],[3.846,e,4.327,5.941],[e,9.043,6.989,8.515]];
  for(let i=0;i<3;i++)span(outline[i],outline[i+1],d=>{
    for(const [j,[z,h,s,t]] of levels.entries())
      wall(0,d,z,h,orange,[[d*.5,d-.302,s,t,i===1?'pair':'single',white]],i+j);
    for(const u of [.091,d-.092])B(u-.044,-.038,.151,u+.046,.142,9.042,orange);
    band(0,d,-.053,9.019,timber);
  });
  const pts=[...outline,[3.614,1.938],[2.731,2.821],[.884,2.821],[0,1.938]];
  for(let i=3;i<8;i++)span(pts[i],pts[(i+1)%8],d=>fill(0,d,e,9.047,orange));
  plate(pts,.158,stone,true);
  for(const z of [3.846,e,9.038])plate(pts,z,board);
  const q=(i,s,z)=>v(1.807+(pts[i][0]-1.807)*s,.968+(pts[i][1]-.968)*s,z);
  const cap=v(1.807,.968,11.116);
  for(let i=0;i<8;i++){
    const j=(i+1)%8;
    tri(q(i,1.091,9.036),q(j,1.091,9.036),cap,felt);
    rod(q(i,1.091,9.036),cap,.029,lead,5);
    rod(q(i,1.091,9.036),q(j,1.091,9.036),.054,metal,5);
    for(let k=1;k<11;k++){
      const s=1.102*(1-k/11),z=9.043+2.08*k/11;
      rod(q(i,s,z),q(j,s,z),.014,board,4);
    }
  }
  bar(1.807,.968,11.046,.228,.045,lead,6);
  wall(3.614,w,.127,3.857,orange,[[4.555,1.325,1.484,3.25,'pair',pale],[6.58,1.143,1.125,3.592,'door',white]],3);
  wall(3.614,w,3.857,e,orange,[[4.659,1.411,4.23,5.98,'pair',pale],[6.777,1.388,3.931,6.192,'door',cream]],4);
  lantern(5.739,2.793,metal);
  B(7.397,-.113,2.039,7.795,.033,2.396,metal);
  B(7.369,-.169,2.394,7.819,.047,2.437,lead);
  for(const x of [4.785,7.864])porchPost(x,-2.186,3.747,sage,false);
  const deck=[[3.081,-.668],[4.616,-2.423],[8.122,-2.423],[8.122,.065],[3.552,.059]];
  plate(deck,3.716,board,true);plate(deck,3.91,wood);
  perimeter(deck,(length,i)=>{
    B(0,-.016,3.703,length,.115,3.916,board);
    B(0,-.053,3.842,length,.077,3.918,metal);
    if(i<3)rail(.041,length-.037,0,3.914,.986,sage,true);
  });
  for(const x of [5.149,6.481]){
    B(x-.252,-1.393,4.378,x+.258,-.936,4.427,lime);
    for(const s of pair)for(const y of [-1.373,-.948])bar(x+s*.212,y,3.91,y<-1.21?.49:.948,.021,lime);
    B(x-.248,-.999,4.696,x+.247,-.921,4.867,lime);
  }
  band(3.614,w,-.164,e,oak);
  mansard(w,14.987,e,9.092,4.126,7.752,felt,3.611);
  // Fence at the southern driveway. The gap at the front remains open.
  span([8.314,-10.37],[8.314,-.434],d=>rail(0,d,0,.174,.941,sage,true));
}
function entryCanopy(x,z){
  B(x-.979,-1.208,z,x+.979,.047,z+.106,white);
  quad(v(x-.981,-1.217,z+.108),v(x+.981,-1.217,z+.108),v(x+.981,.073,z+.592),v(x-.981,.073,z+.592),slate);
  B(x-1.004,-1.24,z+.059,x+1.004,-1.168,z+.131,metal);
  for(const s of pair){
    const u=x+s*.985;
    const a=v(u,-1.215,z+.079),b=v(u,.031,z+.592),c=v(u,.031,z+.051);
    if(s>0)tri(a,c,b,white);else tri(a,b,c,white);
    rod(v(u,-.937,z+.024),v(u,0,z-.662),.039,metal,6);
  }
}
function balcony({w,e}){
  const oldGold=new M(0xbf9044,.0218);
  // The measured recess (~0.95 m) is occupied by an angled bay in the photo.
  const top=3.901,a=4.56,b=9.122;
  for(const [k,[z,t]]of [[.132,top],[top,e]].entries()){
    const s=k?4.316:1.738,h=k?5.83:3.215;
    wall(0,a,z,t,brick,k?[[3.12,1.552,s,h,'pair',pale]]:[[1.003,1.067,1.125,3.594,'door',pale],[3.216,1.656,s,h,'pair',pale]],2+k);
    const pts=[[a,0],[a+.424,.516],[b-.423,.516],[b,0]];
    for(let i=0;i<3;i++)span(pts[i],pts[i+1],d=>{
      // Two pairs on the recessed panel, flanked by narrow cheek lights.
      const openings=i===1?[[.911,1.447,s,h,'pair',white],[d-.894,1.442,s,h,'pair',white]]:[[d*.5,d-.144,s,h,'single',white]];
      wall(0,d,z,t,brick,openings,i+k+1);
      for(const [x,width]of openings)frame(x-width/2-.024,x+width/2+.024,-.023,s-.021,h+.02,.049,dark,.077);
    });
    wall(b,w,z,t,brick,k?[[10.472,1.558,s,h,'pair',white]]:[[10.477,1.626,s,h,'pair',white],[12.73,1.094,1.125,3.629,'door',oldGold]],4+k);
    plate(pts,t,stone);
  }
  for(const [x,s] of [[1.003,1],[12.73,-1]]){
    entryCanopy(x,3.632);
    lantern(x+s*.765,2.859,brass);
    B(x+s*.268-.122,-.041,2.606,x+s*.268+.126,.029,2.769,metal);
  }
  band(-.161,w+.175,-.16,e,timber);
  mansard(w,13.982,e,9.426,4.591,9.345,felt);
  for(const x of [2.552,11.45])dormer(x,-.236,e+.57,2.468,1.784,0,felt,pale,'pair');
}
function balustrade(l,r,y,z){
  B(l,y-.063,z+.072,r,y+.073,z+.152,pale);
  B(l,y-.058,z+.798,r,y+.061,z+.856,pale);
  B(l-.018,y-.079,z+.851,r+.024,y+.083,z+.914,cream);
  const n=Math.floor((r-l)/.141);
  for(let j=0;j<n;j++){
    const x=l+(j+.5)*(r-l)/n;
    bar(x,y,z+.143,.211,.052,pale,6,.026);
    bar(x,y,z+.347,.159,.028,pale,6,.053);
    bar(x,y,z+.507,.093,.052,pale,6,.026);
    bar(x,y,z+.599,.222,.026,pale,6,.046);
  }
}
function steepGables({w,e}){
  const a=4.219,b=8.095;
  // A continuous open porch. Individual posts have stepped capitals,
  // necking, tapered shafts and short plinths between turned spindles.
  for(const [l,r]of [[.251,a],[b,w-.198]]){
    B(l,-2.491,.14,r,.152,.986,stone);
    for(let j=0;j<5;j++)B(l,-2.532,.224+j*.152,r,-2.47,.36+j*.152,j%2?stone:sand);
    B(l-.043,-2.564,.971,r+.044,.054,1.127,pale);
    balustrade(l+.064,r-.061,-2.368,1.117);
    for(const x of [l+.067,r-.071]){
      B(x-.167,-2.535,1.116,x+.166,-2.203,1.626,pale);
      B(x-.179,-2.544,1.569,x+.181,-2.186,1.635,white);
      bar(x,-2.36,1.629,2.161,.138,pale,10,.097);
      for(const [z,radius]of [[1.656,.153],[1.707,.138],[3.639,.122],[3.706,.131],[3.748,.152]])
        bar(x,-2.36,z,.045,radius,cream,10);
      B(x-.183,-2.547,3.778,x+.183,-2.18,3.867,white);
    }
    span([l+.032,-2.366],[l+.032,-.136],d=>balustrade(0,d,0,1.124));
    span([r-.032,-2.366],[r-.032,-.136],d=>balustrade(0,d,0,1.124));
  }
  B(.048,-2.678,3.839,w-.048,.27,4.113,pale);
  B(.003,-2.763,4.081,w-.026,.314,4.223,lead);
  band(.008,w-.007,-2.688,4.127,white);
  for(let x=.157;x<w-.07;x+=.119)B(x,-2.681,3.969,x+.018,-2.611,4.11,cream);
  fill(0,.246,.12,e,brick,true);fill(w-.225,w,.12,e,brick,true);
  for(const [z,t,k]of [[.131,4.082,0],[4.082,e,1]]){
    for(const [l,r]of [[.245,a],[b,w-.224]]){
      const pts=[[l,0],[l+.936,-.716],[r-.945,-.716],[r,0]];
      for(let i=0;i<3;i++)span(pts[i],pts[i+1],d=>{
        const x=d*.5,s=k?4.524:1.677,h=k?6.487:3.511;
        const width=i===1?1.187:.808;
        wall(0,d,z,t,brick,[[x,width,s,h,'sash',pale]],k+i);
        if(k){
          if(l===b)B(x-.018,.042,s,x+.018,.133,h,white);
          B(x-width*.5-.126,-.083,h-.007,x+width*.5+.136,.12,h+.208,sand);
          B(x-width*.5-.154,-.102,s-.075,x+width*.5+.157,.085,s+.014,stone);
          if(i===1)for(let j=0;j<3;j++){
            const q=h+.198+j*.098;
            B(.039,-.039,q,d-.044,.036,q+.09,j%2?deep:brick);
          }
        }
      });
      plate(pts,t,lead);
    }
  }
  wall(a,b,.15,4.071,deep,[[5.227,1.173,1.125,3.633,'door',dark],[7.015,1.172,1.125,3.644,'door',pale]],1);
  for(const x of [4.449,7.866])lantern(x,2.921,metal);
  // Four narrow glazed lights in the timber centre oriel.
  place(v(0,-.461),X,()=>{
    const windows=[];
    for(let j=0;j<4;j++)windows.push([a+(b-a)*(j+.5)/4,.801,4.524,6.233,'quarter',white]);
    wall(a,b,4.124,6.641,pale,windows,4,false);
    for(const x of [a,a+(b-a)/2,b]){
      B(x-.092,-.093,4.211,x+.092,.124,6.597,white);
      B(x-.119,-.108,6.288,x+.131,.143,6.394,lime);
      B(x-.122,-.096,4.309,x+.132,.171,4.428,cream);
    }
    B(a-.116,-.159,6.464,b+.107,1.791,6.676,lead);
    const x=(a+b)/2;
    tri(v(x-.896,-.17,6.437),v(x+.894,-.17,6.437),v(x,-.17,7.224),pale);
    for(const sign of pair)rod(v(x+sign*.936,-.216,6.427),v(x,-.216,7.271),.078,white,6);
  });
  fill(a,b,6.62,e,brick);
  hip(-.199,-.321,w+.184,12.081,e+.058,10.438,3.019,slate);
  for(const x of [2.218,10.082]){
    const tip=10.877;
    place(v(x,-.784),X,()=>{
      // The attic window passes all the way through the narrow gable face.
      for(const j of pair){
        const l=j<0?-1.983:.606,r=j<0?-.606:1.983;
        if(j<0)tri(v(l,0,e),v(r,0,e),v(r,0,9.739),brick);
        else tri(v(l,0,e),v(r,0,e),v(l,0,9.739),brick);
        const p=v(j*2.086,-.196,e-.133),q=v(0,-.196,tip+.121),back=Y.scale(4.94);
        if(j<0)quad(p,q,q.add(back),p.add(back),slate);
        else quad(q,p,p.add(back),q.add(back),slate);
        rod(p,q,.101,white,6);
        rod(p.add(v(0,-.029,.105)),q.add(v(0,-.029,.105)),.041,lead,6);
        B(j*1.773-.197,-.128,e-.144,j*1.773+.192,.203,e+.091,cream);
      }
      wall(-.606,.606,e,9.739,brick,[[0,.858,7.674,9.412,'sash',pale]],4);
      B(-.018,.029,7.68,.018,.116,9.393,white);
      tri(v(-.606,0,9.735),v(.606,0,9.735),v(0,0,tip),brick);
      tri(v(-.792,-.079,9.507),v(.792,-.079,9.507),v(0,-.079,tip),white);
      for(let i=0;i<8;i++){
        const z=9.577+i*.149,half=.652-.078*i;
        for(let q=-half+.077;q<half;q+=.149){
          const a=v(q,-.091,z-.042),b=v(q+.067,-.091,z+.024),c=v(q,-.091,z+.1),d=v(q-.067,-.091,z+.024);
          quad(a,b,c,d,lime);
        }
      }
      B(-.857,-.126,9.468,.853,.17,9.54,white);
    });
  }
  stack(w*.496,5.442,9.646,brick);
  // Small raised glazing on the left of the upper slope.
  const point=(x,t,h)=>v(x,-.321+t*6.201,7.145+3.293*t+h);
  for(const [a,b,l,r,h,m] of [[4.702,5.596,.508,.671,.074,lead],[4.778,5.508,.521,.654,.092,upper]])
    quad(point(a,l,h),point(b,l,h),point(b,r,h),point(a,r,h),m);
  B(4.889,-.249,2.843,5.488,.112,2.901,metal);
  B(7.712,-.152,2.192,8.016,.032,2.479,wood);
  B(7.68,-.19,2.44,8.044,.011,2.521,lead);
}


// The 2024 ortho shows pale flat sections behind 7 and behind 12–14.
// Keep those inside the irregular rear contours, without bridging the
// open rear court. The size of roof penetrations is approximated.
function roofReturns({no,e}){
  if(no===15||no===16)return;
  const roof=no===20?board:lime;
  const patches=no===7?[[.627,9.831,12.973,13.646],[.201,13.651,13.437,21.081],[1.434,21.035,12.407,23.784]]:
    no===12?[[-.024,10.572,5.277,15.234],[.094,15.128,5.013,17.231],[8.782,10.622,12.926,13.394],[10.747,13.397,12.903,16.04]]:
    [[.086,11.856,12.063,13.148],[.112,13.156,10.917,15.836],[1.323,15.842,10.804,21.374],[1.403,21.391,9.824,24.162]];
  for(const [index,[a,b,c,d]] of patches.entries()){
    const z=e+.021+index*.004;
    B(a,b,e-.091,c,d,z,roof);
    for(let x=a+.149;x<c-.132;x+=.879)B(x,b,z,x+.019,d,z+.012,no===20?iron:stone);
    if(d-b>3.08&&index%2===0){
      const x=a+(c-a)*.351,y=(b+d)*.5;
      B(x-.407,y-.441,z,x+.414,y+.445,z+.156,lead);
      B(x-.376,y-.414,z+.152,x+.376,y+.41,z+.212,ash);
      B(x-.31,y-.367,z+.208,x+.309,y+.373,z+.247,shade[2]);
      B(x-.311,y-.367,z+.243,x+.31,y+.372,z+.273,upper);
      B(x-.018,y-.388,z+.209,x+.019,y+.388,z+.292,zinc);
    }
    const x=c-.517,y=b+.562;
    bar(x,y,z,.317,.079,zinc,8);
    bar(x,y,z+.303,.041,.119,lead,8);
  }
}
