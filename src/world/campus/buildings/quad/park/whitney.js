// The southern court is open to the Crescent. Only the other two
// western courts have enclosed one-storey links. The roof and the
// opposite wings are therefore visible from ground level.
import { M,B,v,segment,rectangle,plate,group,quad,rod } from '../../park-east/common.js';
import { beginWhitney,band,shell,cap,lead,pilaster,bed,soot } from './whitney-stone.js';
import { elevation,lowerLink } from './whitney-walls.js';
import { atticRoof,plant,roof } from './whitney-decks.js';
import { westCourt } from './whitney-guns.js';
import { grounds } from './whitney-lawns.js';
import { tower } from './whitney-tower.js';
import { hedge } from '../../design.js';

// X stations on the two ends of each cross range, the light-well
// returns and their own ridgelines. The west door must meet the
// 11-step flight at Y -52.535, the second east end joins the bridge.
const ranges=[
  {x:[1076.985,1082.686,1100.882,1117.926,1134.941,1140.285],
    b:-125.771,t:-110.138,l:-126.881,r:-109.058,h:27.138,top:29.524},
  {x:[1076.517,1082.668,1099.459,1118.979,1134.329,1140.51],
    b:-92.822,t:-77.257,l:-93.847,r:-76.43,h:27.232,top:29.272},
  {x:[1076.32,1082.366,1099.493,1116.882,1134.181,1139.65],
    b:-59.705,t:-44.263,l:-61.22,r:-43.85,h:27.549,top:29.776},
  {x:[1075.65,1081.62,1099.277,1115.935,1133.816,1139.53],
    b:-26.018,t:-11.468,l:-27.098,r:-10.51,h:27.679,top:29.417},
];
const stone=new M(0xb3a895,.0216),slab=new M(0x9e968b,.0219),
  walk=new M(0xb8b0a8,.0216),grass=new M(0x728146,.0217);
const horizontal=(l,r,y,north)=>segment([north?l:r,y],[north?r:l,y]);
function closure(x,y,t,left,h){
  if(t<y+.001)return;
  const f=segment([x,left?y:t],[x,left?t:y]);
  f.panel(0,f.width,.06,h,0,pilaster);
  for(const z of [2.177,6.57,h-.287])band(f,0,f.width,z,.162);
  for(let j=.626;j<h-.091;j+=.617)f.panel(0,f.width,j,j+.013,.009,bed);
}
function range(i){
  const {x,b,t,l,r,h,top}=ranges[i];
  const north=i===3,south=i===0;
  elevation(segment([x[0],l],[x[0],r]),{end:true,n:3,gate:i===2?'west':'',h,face:i,atticFlat:i===2});
  elevation(segment([x[5],r],[x[5],l]),{end:true,n:3,bridge:i===1,h,atticFlat:i===2});
  for(let j=0;j<5;j++){
    const a=x[j],u=x[j+1],terminal=j===0||j===4,centre=j===2;
    const low=terminal?l:south&&centre?-126.524:b;
    const high=terminal?r:north&&centre?-9.677:t;
    roof(a,low,u,high,h);
    if(terminal){
      atticRoof(a,l,u,r,h,top);
      const x=j===0?u:a;
      closure(x,l,b,j===4,28.478);
      closure(x,t,r,j===4,28.478);
    }
    if(south&&centre){
      closure(a,low,b,true,28.651);
      closure(u,low,b,false,28.651);
    }
    if(north&&centre){
      closure(a,t,high,true,28.651);
      closure(u,t,high,false,28.651);
    }
    for(const up of [true,false]){
      const street=up?north:south,y=up?high:low;
      const f=horizontal(a,u,y,up);
      if(centre&&!street){
        f.panel(0,f.width,26.337,h+.072,0,stone);
        continue;
      }
      const flatten=j===0&&(up?i===1||i===2:i===2||i===3);
      const n=terminal?1:centre?3:4;
      elevation(f,{n,outer:street,end:centre,gate:centre?(up?'north':'south'):'',
        south:street&&south,side:[12,8,5,1,0][j],h,skip:flatten?1:0});
    }
  }
}
function spine(i){
  const a=ranges[i],b=ranges[i+1];
  const x=i===0?1099.459:i===1?1099.493:1099.277;
  const u=i===0?1118.979:i===1?1116.882:1116.164;
  const y=a.t,t=b.b,h=i===0?27.11:i===1?27.412:27.459;
  roof(x,y,u,t,h,true);
  elevation(segment([x,y],[x,t]),{n:i===0?3:4,end:i===0,h,atticFlat:i===0});
  elevation(segment([u,t],[u,y]),{n:i===0?3:4,h});
  for(const [row,k,north] of [[a,y,true],[b,t,false]]){
    for(const [l,r] of [[x,row.x[2]],[row.x[3],u]]){
      const start=Math.min(l,r),end=Math.max(l,r);
      if(end-start<.009)continue;
      const f=horizontal(start,end,k,north);
      f.panel(0,f.width,.076,27.781,-.071,bed);
    }
  }
  if(i===0)return;
  const west=i===1?1076.421:1075.985,east=i===1?1084.673:1084.363;
  const lo=a.r-.091,hi=b.l+.091;
  lowerLink(segment([west,lo],[west,hi]),4);
  lowerLink(segment([east,hi],[east,lo]),3);
  plate(rectangle(west,lo,east,hi),7.379,slab);
  for(const u of [west+.388,east-.381]){
    B(u-.071,lo,7.378,u+.071,hi,7.71,bed);
    B(u-.086,lo,7.692,u+.085,hi,7.794,lead);
  }
  for(const q of [lo,hi])B(west+.153,q-.117,7.168,east+.091,q+.117,7.582,stone);
  if(i===1){
    // The higher rectangle in the middle light well is separate from
    // the main connector, with a narrow open trench on its south side.
    B(east-.061,-69.391,.097,1092.447,-62.281,7.312,bed);
    B(east-.089,-69.53,7.309,1092.558,-62.116,7.564,slab);
    for(const q of [-67.926,-65.968,-64.071]){
      B(1086.673,q-.446,7.562,1090.703,q+.457,7.731,lead);
      B(1086.78,q-.377,7.719,1090.59,q+.381,7.79,cap);
    }
  }
}
function lowerPlanting(){
  B(1075.213,-109.071,.053,1099.253,-93.917,.157,grass);
  B(1062.686,-106.336,.109,1099.463,-104.927,.168,walk);
  for(const y of [-110.432,-93.177]){
    hedge(v(1082.718,y,.152),v(1097.731,y,.152),.612,.651,0x596d37,11);
  }
  for(const [x,u] of [[1077.561,1094.68],[1096.467,1105.378],[1113.247,1121.76],[1126.39,1137.815]]){
    hedge(v(x,-127.727,.163),v(u,-127.727,.164),1.039,1.346,0x567039,11);
    B(x,-128.477,.086,u,-126.974,.162,grass);
  }
}
export function whitney(){
  beginWhitney();
  group('Whitney Block / limestone courts and setback tower');
  range(0);spine(0);
  group('惠特尼楼西门与玻璃桥翼 · Whitney west entrance and bridge ranges');
  range(1);spine(1);range(2);
  group('惠特尼楼北门与天井 · Whitney north front and light wells');
  spine(2);range(3);
  tower();plant();westCourt();lowerPlanting();grounds();
}
