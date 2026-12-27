import { flue } from '../flues.js';
import { B,V,M,rod,quad,wall,parapet,stone,steel,grille,sign,pole,frame,block,group,gravel } from './details.js';
import { fan } from './energy.js';
import { emitter } from '../design.js';

const offWhite=new M(0xe1e0d9,0.31),amber=new M(0xe5b72c,0.4),
  asphalt=new M(0x656260,0.0213),iron=new M(0x444849,0.32);

function turnover(x,y){
  // Insulated rectangular elbows above the lower part of the roof.
  const path=[[x,y],[x-2.611,y+3.092],[x-8.234,y+8.416],[x-14.821,y+8.577],[x-18.324,y+5.164]];
  const at=(i,t,z)=>{
    const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
    const r=Math.hypot(b[0]-a[0],b[1]-a[1]);
    return new V(path[i][0]-t*(b[1]-a[1])/r,path[i][1]+t*(b[0]-a[0])/r,z);
  };
  for(let i=0;i<path.length-1;i++){
    const a=at(i,1.103,23.152),b=at(i+1,1.103,23.152),c=at(i+1,-1.103,23.152),d=at(i,-1.103,23.152);
    quad(d,c,b,a,offWhite);
    for(const s of [-1,1]){
      const p=[at(i,s*1.103,20.936),at(i+1,s*1.103,20.936),at(i+1,s*1.103,23.152),at(i,s*1.103,23.152)];
      if(s>0)p.reverse();
      quad(...p,steel);
    }
    for(let j=0;j<4;j++){
      const v=a.add(b.sub(a).scale(j/4)),q=d.add(c.sub(d).scale(j/4));
      rod(v,q,0.043,steel,5);
    }
  }
  B(x-1.184,y-1.072,16.86,x+1.141,y+1.141,22.563,steel);
}
export function plantEquipment(){
  group('Central Steam Plant / four flues, duct runs and south loading yard');
  // 138730/731 and 138727 overlap the larger survey envelope vertically.
  // Distribute their roof fittings over the visible upper plane.
  const x=378.31,y=-234.52;
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2+0.332,u=x+1.127*Math.cos(a),v=y+1.127*Math.sin(a);
    flue(u,v,65.995,0.80,0.698,{metal:true,material:steel,rim:offWhite,sides:24,phase:a,
      section:[[0,1.134],[0.152,1.134],[0.178,1.078],[0.661,1.078],[0.688,1.115],
        [0.731,1.115],[0.769,1.074],[0.892,1.074],[0.92,1.121],[0.974,1.121],[1,1.017]]});
    for(let j=0;j<12;j++){
      const b=a+j*Math.PI/6;
      pole(u+0.718*Math.cos(b),v+0.718*Math.sin(b),66.779,66.802,0.023,iron,6);
    }
  }
  // East elbow drops into the blower house on the lower roof.
  B(383.87,-242.146,0.147,397.799,-228.041,15.641,new M(0x784236,0.0215));
  B(383.662,-242.319,15.562,397.921,-227.992,15.882,gravel);
  B(384.118,-241.906,15.858,397.559,-228.148,16.907,asphalt);
  const housing=wall(397.78,-242.155,383.914,-242.155);
  for(const a of [0.952,5.253,9.566])grille(housing,a,a+3.192,6.772,13.926,0.068,iron,0.171);
  block(383.918,-242.093,397.793,-228.969);
  turnover(396.23,-240.188);
  for(const u of [378.16,385.78]){
    B(u-0.841,-213.726,16.863,u+0.841,-212.041,17.41,steel);
    B(u-0.563,-213.443,17.409,u+0.563,-212.321,17.543,offWhite);
  }
  for(const v of [-209.97,-215.765]){
    pole(367.815,v,16.851,17.72,0.772,steel,18);
    pole(367.815,v,17.701,17.911,0.851,offWhite,18);
  }
  B(403.427,-210.629,16.818,410.427,-207.734,18.429,steel);
  for(let j=0;j<5;j++)for(let k=0;k<2;k++)fan(404.35+j*1.323,-208.485-k*1.371,18.414,0.592);
  B(395.226,-215.971,16.853,400.418,-211.874,18.491,offWhite);
  B(397.429,-219.53,18.217,408.69,-218.03,19.496,offWhite);
  for(const u of [398.136,408.144])B(u-0.494,-219.53,17.641,u+0.834,-209.616,19.438,offWhite);
  for(let j=0;j<5;j++)B(393.49+j*1.33,-225.741,21.01,394.51+j*1.33,-222.863,22.361,steel);
  // Rear plant with screen and exposed service pipe racks.
  B(386.885,-236.551,0.036,413.649,-228.002,0.262,stone);
  for(let j=0;j<4;j++){
    const x=390.73+5.396*j;
    B(x,-233.949,0.251,x+3.102,-230.931,2.651,steel);
    grille(wall(x+3.095,-233.943,x+0.011,-233.943),0.22,2.89,0.532,2.327,0.053,iron,0.127);
    for(const y of [-231.06,-233.657]){
      pole(x+0.173,y,0.181,4.543,0.091,iron);
      B(x+0.08,y-0.094,4.525,x+5.611,y+0.095,4.662,frame);
    }
  }
  for(let i=0;i<5;i++){
    const y=-231.258-0.491*i;
    rod(new V(389.124,y,4.849),new V(411.849,y,4.849),0.171,steel,8);
    for(const x of [389.119,411.85])pole(x,y,0.204,4.843,0.17,steel,8);
  }
  for(const x of [386.718,393.13,399.542,405.959,412.367]){
    pole(x,-236.129,0.127,1.076,0.086,amber);
    pole(x,-236.129,0.914,0.978,0.089,iron);
  }
  const south=wall(372.65,-227.967,360.161,-227.967);
  for(const x of [3.519,9.41]){
    south.ledge(x-1.97,x+1.97,0.12,4.664,-0.119,0.068,iron);
    for(let k=0;k<19;k++)south.panel(x-1.867,x+1.867,0.186+k*0.226,0.392+k*0.226,0.081,steel);
    south.ledge(x-2.044,x+2.044,4.645,4.803,0.014,1.279,frame);
    south.ledge(x-0.597,x+0.597,4.594,4.651,0.831,1.106,new M(0xfff0d0,1.841));
    emitter(south.at(x,4.472,0.889),6.29,3.74,0xffe4c0,2);
  }
  // Hardstand between AP, 215 Huron and the south side of the plant.
  B(310.769,-249.631,0.043,350.34,-234.136,0.162,asphalt);
  B(349.352,-249.137,0.021,418.57,-228.003,0.163,asphalt);
  B(412.362,-227.993,0.018,418.146,-206.147,0.161,asphalt);
  B(344.09,-234.775,0.043,350.146,-201.665,0.159,asphalt);
  B(311.427,-243.221,0.135,313.125,-235.247,0.168,stone);
  for(let x=315.618;x<345.42;x+=2.863){
    quad(new V(x,-243.25,0.166),new V(x+0.086,-243.25,0.166),new V(x+1.726,-248.819,0.166),
      new V(x+1.64,-248.819,0.166),offWhite);
  }
  for(let j=0;j<17;j++)B(356.06+3.521*j,-239.64,0.161,358.462+3.521*j,-239.546,0.168,amber);
  for(const [x,y] of [[345.063,-222.87],[348.91,-215.61],[348.911,-206.721],[346.719,-216.911]]){
    pole(x,y,0.148,1.031,0.097,amber,9);
    pole(x,y,0.802,0.962,0.101,frame,9);
  }
}
