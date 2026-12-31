// A companion to the surveyed street wall, in the coordinate frame of
// each opening. Letters follow building corners in City wall order. Only
// room uses are inferred: there is no claim of a measured interior plan.
// Desk, reading chair, books, screen, linen, planter, case, work bench.
// Lower and upper floors do not share their partitions or their window dress.
import {B,v,quad,panel,pipe,rail,stile,wall,paint,cream,iron,brass,glow,stone,
  maple,fir,ink,lead,glass,limestone,side,under,rod,zinc} from './detail.js';
const rooms={
  140148:{5:['W.P.C','PLBDS','DSLPB']},
  140153:{7:['.CBL','DBLP'],11:['.WP.','PLDS']},
  140175:{1:['.CLW..','DBPSLB']},
  140246:{1:['C.W.B.','PLBDCW']},
  141122:{1:['.C']},
  140237:{8:['B.','LC'],10:['.D','PS']},
  140265:{1:['B.DL.','SPDCL','PLSBD']},
  140298:{1:['.DP.','BSLD']},
  140308:{5:['PC','SD'],7:['.B','LD']},
  140470:{5:['D.CWB']},
  140621:{7:['LS','BP']},
  140637:{7:['CP.','LDS']},
  140880:{1:['.D','LB'],3:['C.','PS'],5:['.','B'],7:['LP','CD'],
    51:['.S','DL'],55:['P.D.','LDPS'],59:['.B','PD'],61:['C.','BL'],63:['..','SD'],65:['B.','LS']},
  140914:{7:['..','LP'],9:['C','D'],11:['.PB','LSD'],15:['.','C'],19:['.D','BS']},
  140916:{11:['.','P'],13:['LP','DB'],15:['.B','SL'],17:['C..D','BLPS']},
  140895:{18:['....','SPLB'],20:['..','DW'],22:['..','CB'],24:['.','L'],26:['...','PDS'],
    30:['.','C'],32:['..','LD'],34:['..','PS'],36:['..','BL']},
  140942:{7:['.','B'],9:['.CDL..','SLDPBC']},
  140945:{6:['.PL.','DCSB'],8:['B.','LS']},
  140971:{1:['S..P','CPLD'],3:['L.','BS']},
  140986:{3:['.DB','PCL']},
  140987:{8:['D.','BS'],10:['W','L'],12:['.C','DC']},
  140993:{0:['C','D'],12:['L','P'],14:['.','B']},
  141021:{2:['P','D'],4:['..','LS'],6:['D','C']},
  141038:{10:['..DPS']},141042:{4:['CB..P']},
  141059:{4:['.','D'],6:['PLD','BSL'],8:['.','C']},
  141075:{3:['.B','DC']},
  141111:{2:['D.P','BLD']},
  141118:{0:['L.SP','CDBL']},
  141148:{4:['.'],6:['CD'],8:['.']},
  141162:{24:['.L..DP.S','BDCLPSBL'],26:['P','D'],30:['.','C'],32:['.','L']},
  141164:{5:['B','P'],7:['S.','DC']},
  141166:{0:['B.LPD','SPBCL']},
  141238:{10:['P.B','LDC'],12:['..','SP'],16:['.DS.','BCPL']},
  141261:{3:['.C','LB']},
  141263:{17:['C.'],19:['.W']},
  141264:{11:['.','D'],13:['B.','LP'],15:['P','S'],19:['.SD..','DBPLC']},
};

function shadeLeaves(l,r,t,drop,trim){
  for(let h=t-.081;h>t-drop;h-=.079){
    quad(v(l,.28,h-.028),v(r,.28,h-.028),v(r,.319,h+.024),v(l,.319,h+.024),trim);
  }
}
function curtain(l,w,z,t,tone,reverse){
  for(let k=0;k<6;k++){
    const x=l+k*w/6,u=x+w/6, a=k%2?.293:.345,b=k%2?.345:.293;
    const c=reverse?l+w-(l+w-x)*.81:l+(x-l)*.81;
    quad(v(x,a,z+.024),v(u,b,z+.024),v(c+w*.135,b+.031,t-.013),v(c,a+.031,t-.013),k%2?cream:tone);
  }
}
export function fitRoom(kind,l,r,z,t,d,reverse=false){
  const w=r-l,h=t-z,x=(l+r)/2;
  if(w<.494||d<.483||h<.563||!kind||kind==='.')return;
  const finish=reverse?wall.sand:paint.ivory;
  const y=Math.min(d-.082,1.137);
  const left=l+.032,right=r-.032;
  // Depth and height follow the individual reveal, including the short
  // lights below arched lintels. Keep every fitting behind the glass.
  const shelf=(a,b,h)=>rail(a,y*.72,h-.041,b,y,h,fir);
  const table=z+Math.min(.42,h*.342);
  if(kind==='B'||kind==='W'){
    const a=reverse?l+w*.32:left,b=reverse?right:l+w*.68;
    const n=kind==='B'?3:2;
    for(const c of [a,b])stile(c-.018,y*.79,z+.021,c+.018,y,t-.066,maple);
    for(let k=0;k<n;k++){
      const base=z+.096+k*h*.217;
      shelf(a,b,base);
      const count=Math.max(3,Math.min(8,Math.floor((b-a)/.093)));
      for(let j=0;j<count;j++){
        const c=a+.035+(b-a-.067)*j/count;
        const height=Math.min(h*.153,.206+.039*((k+2*j)%4));
        const m=[lead,wall.ox,paint.bottle,cream,wall.gold,wall.brown][(k+j)%6];
        if(kind==='W'){
          const u=c+(b-a-.067)/count-.016;
          B(c,y*.743,base,u,y-.009,base+height,m);
          panel(c+.009,u-.009,y*.739,base+height*.51,base+height*.72,cream);
        }else {
          const u=c+(b-a-.067)/count-.008;
          panel(c,u,y*.771,base,base+height,m);
          under(c,u,y*.771,y,base+height,stone);
          side(u,y*.771,y,base,base+height,m);
        }
      }
    }
    shadeLeaves(left,right,t,Math.min(.371,.145*h),finish);
  }else if(kind==='L'){
    curtain(left,w*.268,z,t,finish,false);
    curtain(right-w*.147,w*.147,z,t,stone,true);
    shelf(left,right,table);
    const a=reverse?x-.244*w:x+.148*w;
    B(a-.071,y*.778,table,a+.068,y*.931,table+.159,paint.bottle);
    for(let j=-1;j<=1;j++){
      const u=a+j*.049;
      rod(v(a,y*.84,table+.133),v(u,y*.841,table+.263+.021*j),.014,paint.green,5);
    }
  }else if(kind==='S'){
    const a=reverse?l+.57*w:l+.382*w;
    B(a-.019,.341,z,a+.023,y,t-.041,maple);
    for(const [b,c,drop] of [[left,a-.032,.273],[a+.037,right,.624]]){
      const low=t-h*(reverse?.874-drop:drop);
      panel(b,c,.418,low,t-.031,finish);
      rail(b,.383,low-.008,c,.44,low+.022,lead);
    }
    B(left,.356,z+.043,right,y,z+.133,maple);
  }else if(kind==='D'){
    shelf(left,right,table);
    B(x-w*.221,y*.821,table+.021,x+w*.224,y*.904,table+.068,lead);
    B(x-.024,y*.832,table+.05,x+.032,y*.891,table+.203,iron);
    B(x-w*.202,y*.797,table+.161,x+w*.21,y*.852,table+Math.min(.448,h*.351),ink);
    panel(x-w*.162,x+w*.172,y*.794,table+.199,table+Math.min(.393,h*.344),paint.sky);
    for(const u of [l+.11*w,r-.13*w])stile(u-.019,y*.743,z,u+.024,y*.873,table,iron);
    shadeLeaves(left,right,t,h*(reverse?.27:.14),stone);
  }else if(kind==='C'){
    B(left,y*.61,z+.031,right,y,z+.224,maple);
    B(left+.032,y*.526,z+.209,right-.021,y*.983,z+.316,finish);
    B(left+.063,y*.878,z+.31,right-.052,y,z+.674,reverse?paint.spruce:wall.ox);
    const u=reverse?l+w*.141:r-w*.151;
    pipe(u,y*.692,z+.331,z+.761,.017,brass,6);
    B(u-w*.096,y*.586,z+.741,u+w*.101,y*.773,z+.862,glow);
    curtain(left,w*.099,z,t,stone,false);
  }else if(kind==='P'){
    shelf(left,right,table);
    for(const j of [-1,0,1]){
      const a=x+j*.236*w,radius=Math.min(.089,w*.11),q=y*.857;
      pipe(a,q,table,table+.098,radius,wall.ox,7);
      pipe(a,q,table+.098,table+.127,radius+.008,stone,7);
      for(const s of [-1,0,1]){
        const t=table+.314+.069*(j+1)-.043*Math.abs(s);
        rod(v(a,q,table+.121),v(a+s*radius,q+.012*s,t),.021,
          j===0?paint.bottle:paint.green,5,.045);
      }
    }
    shadeLeaves(left,right,t,h*(reverse?.182:.327),paint.cream);
  }
}

export function filledBay(id,i,j,f,a,b,z,t,form){
  const kind=rooms[id]?.[i]?.[f]?.[j];
  if(!kind||kind==='.'||['o','i'].includes(form))return;
  const w=b-a,x=(a+b)*.5;
  if(!f && form==='b' && (id===141059||id===141111)){
    // 132 / 134 Huron. Split curtain tracks behind the 3 front lights.
    // Keep the folded fabric inside the narrower glazed front of the bay.
    const r=Math.min(w*.483,1.126)*.636;
    const y=-.213;
    const end=t-.503;
    B(x-r,y-.018,end-.056,x+r,y+.032,end-.01,brass);
    if(id===141059&&j===1){
      // A lifted blind in the right-hand oriel, held by two tapes.
      for(let h=end-.126;h>end-.664;h-=.082){
        quad(v(x-r+.056,-.29,h),v(x+r-.056,-.29,h),v(x+r-.056,-.205,h+.054),v(x-r+.056,-.205,h+.054),cream);
      }
      for(const u of [x-.47*r,x+.47*r])
        B(u-.011,-.301,end-.706,u+.011,-.287,end-.036,stone);
      B(x-r+.05,-.311,end-.716,x+r-.05,-.233,end-.679,maple);
      panel(x-r+.053,x+r-.053,-.012,1.234,end-.721,wall.sand);
      panel(x-r*.424,x+r*.386,-.019,1.571,1.985,maple);
      panel(x-r*.371,x+r*.32,-.023,1.608,1.943,paint.spruce);
    }else for(const s of [-1,1]){
      const n=id===141111?s>0?2:4:s>0?3:1;
      for(let k=0;k<n;k++){
        const l=x+s*(r-.067-.052*k);
        const base=id===141111?(s<0?1.246:1.64):j===0?1.412:.806;
        const color=k%2?cream:id===141111?paint.spruce:j===0?wall.sand:wall.ox;
        panel(l-.027,l+.027,y-.027*(k%2),base+.009*(k%2),end-.028,color);
      }
    }
    B(x-r,-.312,.752,x+r,-.024,.848,maple);
    if(id===141059 && j===0){
      for(let k=0;k<7;k++){
        const u=x-r*.84+k*.093,h=1.153+.043*(k%3);
        B(u,-.284,.844,u+.08,-.064,h,[lead,wall.ox,wall.brown,cream][k%4]);
        panel(u+.008,u+.072,-.287,h-.091,h-.068,brass);
      }
      B(x-.546,-.302,1.186,x-.064,-.186,1.231,maple);
      for(const [u,z] of [[x-.463,1.413],[x-.258,1.54]]){
        pipe(u,-.241,1.231,z,.042,wall.ox,8);
        pipe(u,-.241,z,z+.069,.021,cream,6);
      }
      pipe(x+.184,-.157,.848,1.238,.072,paint.bottle,9);
      pipe(x+.184,-.157,1.229,1.372,.033,paint.bottle,9);
    }else if(id===141059){
      B(x-.372,-.294,.832,x+.329,-.075,.949,paint.spruce);
      B(x-.352,-.144,.944,x+.336,-.037,1.214,stone);
      for(const s of [-1,1]){
        const u=x+s*.207;
        B(u-.113,-.174,.951,u+.101,-.137,1.164,s<0?wall.sand:wall.ox);
      }
    }else{
      for(const [dx,h]of [[-.239,.189],[.063,.312],[.273,.224]]){
        const u=x+dx;
        pipe(u,-.159,.837,.846+h,.093,wall.ox,9);
        for(let j=-2;j<=2;j++)
          rod(v(u,-.165,.846+h),v(u+.045*j,-.163+j*.012,1.12+h-.026*Math.abs(j)),.023,paint.spruce,5,.041);
      }
    }
    return;
  }
  if(!f&&form==='b'){
    // The projecting light is in front of the original facade. Its wall
    // plane at .022 is solid, so keep the new items entirely in the bay.
    const width=Math.min(w*.483,1.126)*.783;
    const garden=kind==='P'||id===140175;
    const seat=kind==='C'||id===140916||id===140971;
    for(const s of [-1,1]){
      const u=x+width*s*(garden?.709:seat?.543:.671);
      for(let k=0;k<5;k++){
        const p=u+k*.029*s;
        const hem=garden?1.517:seat?1.103:.852;
        panel(p-.014,p+.014,-.246+.017*(k%2),hem,t-.397,k%2?paint.ivory:seat?wall.ox:stone);
      }
    }
    B(x-width*.696,-.214,.737,x+width*.696,-.078,.827,maple);
    if(garden){
      for(const dx of [-.354,.167]){
        const u=x+width*dx;
        pipe(u,-.152,.829,1.006,.081,dx<0?wall.sand:wall.ox,7,.103);
        for(const j of [-1,0,1]){
          const top=dx<0?1.468:1.283;
          rod(v(u,-.154,1.001),v(u+j*.103,-.14,top-.123*Math.abs(j)),.011,paint.bottle,5,.025);
        }
      }
    }else if(seat){
      B(x-width*.646,-.237,.829,x+width*.649,-.034,.957,wall.sand);
      for(const dx of [-.316,.316]){
        const u=x+width*dx;
        B(u-width*.286,-.122,.956,u+width*.283,-.041,dx<0?1.136:1.209,dx<0?wall.ox:paint.spruce);
      }
    }else{
      for(let k=0;k<6;k++){
        const l=x+width*(-.53+.142*k),h=1.072+.043*((k+2)%3);
        B(l,-.196,.828,l+width*.131,-.052,h,[wall.ox,cream,lead][k%3]);
        panel(l+.014,l+width*.131-.009,-.2,h-.078,h-.062,brass);
      }
      const u=x+.41*width;
      pipe(u,-.158,.827,1.334,.016,brass,6);
      pipe(u,-.158,1.263,1.414,.097,glow,8,.067);
    }
    return;
  }
  const r=Math.min(w*(form==='g'?.446:form==='t'?.379:.291),
    form==='g'?2.43:form==='t'?1.118:form==='r'?1.072:.761);
  const lo=z+(t-z)*(form==='g'?.14:.218);
  const hi=t-(t-z)*(form==='g'?.098:.162)-(form==='r'?Math.min(r,(t-z)*.248):form==='a'?.216:0);
  fitRoom(kind,x-r,x+r,lo,hi,Math.min(1.33,r*1.51),i%2===j%2);
}
