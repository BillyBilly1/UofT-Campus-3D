// Eastern Dalton and western Huron plots visible down the Walmer/Madison
// drives. 2025 City Massing fixes the wings, breaks and heights, One
// Address the lots. Roof falls are read from the orthophoto. Fenestration,
// porch layout and finish are interpretations. Leave doors unnumbered.
import {B,v,plate,rod,quad,tri,perimeter,panel,entrance,sash,chimney,cream,stone,oak,ash,lead,
  shingles,roofBrown,band,iron,redbrick,russet,salmon,clay,concrete,timber,buff} from './parts.js';
import {furnish} from './room-fittings.js';
import {border,species} from './gardens-detail.js';
import {sectionAt,northRoads} from '../../../simulation/spadina.js';

// Each section follows a specific municipal wall, bottom to top.
// d denotes an entrance, - a solid pier and + a pair of casements.
const plans={
  357923:[clay,cream,2,{2:['H-BT','VS-R'],3:['TdL','S+V'],4:['N','H'],5:['H','V'],7:['T','S'],9:['+d','B+']}],
  359938:[russet,oak,3,{0:['V','H','B'],2:['d-Ld','SVTT','B-RS'],4:['+','T','N'],14:['V','S','L'],
    15:['Bd','+S','V-'],16:['TB','HL','N-'],21:['dS','BT','LL'],23:['N','H','V'],26:['L','S','B'],29:['R','R','S']}],
  357902:[redbrick,timber,2,{0:['d+T','HSV'],1:['R','H'],4:['B-VT','L-RS'],5:['Ld+','+BV'],6:['V-S-','-BT-']}],
  357932:[salmon,iron,3,{0:['B','N','V'],1:['T','H','V'],4:['T-V-','HS-N','HTL-'],
    7:['d+S','LT+','SVB'],9:['L-B-','T-H-','S-R-'],11:['d','B','T']}],
  357305:[buff,timber,3,{0:['+d','SV','BT'],2:['S','B','N'],4:['-HNL','-VHT','BS-L'],
    7:['N','B','S'],9:['d','+','H'],11:['+','N','T'],12:['T-L-B','S-VHT','BN-L-'],14:['T','S','B']}],
  357002:[redbrick,cream,2,{0:['Ld','+S'],1:['SV','RL'],2:['N','+'],3:['HL','TB'],5:['HV-','STB'],
    6:['S','H'],8:['+dB','TN+'],10:['d+','BS'],11:['B-HLS','STB-N'],14:['T','H'],15:['dB','TN']}],
  357041:[clay,lead,3,{0:['-L-HT','LB-VT','V-NT-'],2:['T','V','R'],3:['B-dTN','VTH-S','N-LTB'],
    4:['H','T','V'],7:['VT-B-','-VS-H','-TL-B'],8:['+dH','TL+','BNR'],10:['Ld','+B','HN']}],
};
function elevation(id,w,i,h,p){
  const [m,trim,n,layout]=plans[id],stage=layout[i],step=(h-.202)/n;
  if(w<.02){panel(0,w,0,.08,h,m);return}
  panel(0,w,0,.08,.202,band);
  if(!stage)panel(0,w,0,.202,h,m);
  else for(const [j,row]of stage.entries()){
    const k=w/row.length,s=.202+j*step,t=s+step;
    for(let g=0;g<row.length;g++){
      const a=k*g,b=a+k,x=(a+b)/2,key=row[g];
      if(key==='-'){panel(a,b,0,s,t,m);continue}
      const main=p[i][0]>300||p[i][0]<-100;
      const door=key==='d',pair=key==='+'||key==='N'&&k>2.678;
      const r=door?Math.min(k*.401,.562):Math.min(k*.324,pair?1.013:key==='V'?.41:key==='B'?.693:.565);
      const l=x-r,u=x+r,lo=door?.212:s+(key==='H'?.989:j?.656:.801),hi=door?2.481:t-(j===2?.612:.508);
      panel(a,l,0,s,t,m);panel(u,b,0,s,t,m);
      panel(l,u,0,s,lo,stone);panel(l,u,0,hi,t,m);
      if(door){
        entrance(x,0,lo,r*2,hi-lo,trim,'');
        B(l-.09,-.328,.117,u+.09,.086,lo,stone);
        if(main){
          const [x0,y0]=p[i],[x1,y1]=p[(i+1)%p.length],ax=(x1-x0)/w,ay=(y1-y0)/w;
          const road=northRoads.find(w=>w.name===(p[i][0]<0 ? 'Dalton Rd' : 'Huron St N'));
          const foot=(a)=>{
            const dx=x0+ax*a,dy=y0+ay*a;
            let d=1;
            for(let l=0;l<4;l++){
              const [c,r,b]=sectionAt(road,dy-ax*d);
              d=(c+(dx<0?1:-1)*(r+b-.033)-dx)/ay;
            }
            return v(a,-d,.173);
          };
          quad(foot(x-.711),foot(x+.711),v(x+.711,-.296,.173),v(x-.711,-.296,.173),concrete);
          B(l-.208,-.887,hi+.094,u+.208,.071,hi+.221,trim);
          B(l-.236,-.925,hi+.211,u+.236,.072,hi+.258,lead);
          for(const side of [-1,1])rod(v(x+side*(r+.111),-.032,hi-.413),v(x+side*(r+.111),-.782,hi+.116),.037,iron,4);
        }
        continue;
      }
      const depth=k<1.9?.876:main||!j?1.433:1.061;
      sash(l,u,0,lo,hi,pair?2:1,trim,!j,depth);
      furnish(key,l,u,0,lo,hi,depth);
      B(l-.089,-.123,lo-.096,u+.089,.011,lo,stone);
      if(pair||main){
        B(l-.114,-.087,hi+.057,u+.114,.019,hi+.191,trim);
        for(const z of [l+.031,u-.031])B(z-.048,-.104,hi+.034,z+.048,.03,hi+.217,stone);
      }
    }
  }
  panel(0,w,-.041,h-.115,h+.041,trim);
  quad(v(0,-.041,h+.041),v(w,-.041,h+.041),v(w,.011,h+.041),v(0,.011,h+.041),lead);
}
function roofs(id,h,m){
  const hip=(x,y,u,t,d,c=shingles)=>{
    const a=v(x,y,h),b=v(u,y,h),e=v(u,t,h),f=v(x,t,h);
    const k=Math.min(u-x,t-y)*.294;
    const l=v(x+k,(y+t)*.5,h+d),r=v(u-k,(y+t)*.5,h+d);
    quad(a,b,r,l,c);quad(e,f,l,r,c);tri(a,l,f,c);tri(b,e,r,c);rod(l,r,.051,lead,5);
  };
  // A shallow ridge on no. 39 and two separate offset roof runs on
  // 35 and 37. Small returns remain level where the aerial is unclear.
  switch(id){
    case 357923:
      hip(-103.19,782.15,-87.607,787.96,1.617,roofBrown);
      hip(-100.85,786.71,-90.711,790.37,.741);
      chimney(-97.07,786.732,h-.016,h+1.958,.58,m);break;
    case 359938:
      hip(-103.12,791.03,-89.58,795.38,1.193);
      hip(-101.594,794.43,-90.93,802.9,1.56,roofBrown);
      hip(-103.021,802.171,-90.938,806.63,.867);
      hip(-93.141,792.681,-86.682,797.364,.916,roofBrown);
      for(const [x,y]of [[-94.427,800.269],[-99.146,796.712]])chimney(x,y,h-.018,h+2.274,.671,m);break;
    case 357902:
      hip(-101.912,808.15,-90.632,817.016,1.16);
      hip(-91.243,808.893,-87.944,815.567,.683,roofBrown);
      chimney(-99.271,811.389,h-.022,h+1.739,.681,m);break;
    case 357932:
      hip(-103.001,819.211,-88.998,826.168,1.354,roofBrown);
      B(-96.127,823.711,h,-95.063,825.817,h+1.064,iron);
      B(-96.227,823.594,h+1.054,-94.959,825.921,h+1.172,lead);break;
    case 357305:
      hip(290.655,1104.176,304.496,1113.311,1.712);
      hip(302.137,1106.537,306.008,1109.95,.963,roofBrown);
      chimney(293.5,1108.6,h-.02,h+2.046,.619,m);break;
    case 357002:
      hip(290.976,1118.53,305.25,1126.736,1.592,roofBrown);
      hip(290.483,1126.542,304.612,1133.139,1.026);
      hip(285.034,1122.55,292.019,1132.742,.844,roofBrown);
      chimney(298.766,1121.873,h-.019,h+2.183,.736,m);break;
    case 357041:
      hip(290.86,1134.814,305.378,1141.997,1.078);
      hip(290.944,1141.997,306.893,1148.08,1.331,roofBrown);
      hip(285.893,1135.206,291.731,1146.596,.76);
      chimney(303.189,1146.492,h-.08,h+1.951,.552,m);break;
  }
}
export function courtHouse([id,height,,,p]){
  const h=height-({357932:.647,357902:.522,357305:.913,357041:.694}[id]??.783);
  perimeter(p,(w,i)=>elevation(id,w,i,h,p));
  plate(p,h,ash);
  roofs(id,h,plans[id][0]);
  if(id===357002){
    B(270.842,1114.822,.129,314.22,1117.043,.164,stone);
    B(275.162,1117.039,.118,284.691,1122.166,.167,concrete);
    border([283.819,1123.481],[283.826,1126.195],species.Spirea,.968,.89,1.05);
  }
  if(id===357041)border([308.412,1136.854],[308.485,1137.977],species.Yew,.701,.72,1.161);
}
