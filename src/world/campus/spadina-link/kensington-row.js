import {marketAxis} from './market-axis.js';
// 34 St Andrew / 61–69 Kensington. HCD p.198 shows a continuous low
// commercial addition, striped produce awning and stepped red brick
// return above. The shop interiors and shutters are interpretations.
import {B,v,rod,wall,paint,iron,lead,ink,cream,brass,zinc,glow,oak,stone,
  panel,pane as recess,side,under,shade,line,slate,glass,pipe,quad,tri} from './detail.js';
import {streetRoom} from './market-rooms.js';

function pane(a,b,z,t,n,m,d,...rest){
  side(a,0,d,z,t,m);
  side(b,0,d,z,t,m,true);
  under(a,b,0,d,z,stone);
  under(a,b,0,d,t,lead,true);
  recess(a,b,z,t,n,m,d,...rest);
}
function shop(a,b,z,t,j,m){
  const l=a+.133,r=b-.139,x=(l+r)/2;
  const foot=[0,.593,.591,0,.431,.473,0,.872,.783][j];
  const head=j<=2?2.879:j<=5?3.136:2.551;
  panel(a,l,0,.026,t,m);
  panel(r,b,0,.026,t,m);
  panel(l,r,0,.038,foot,m);
  panel(l,r,0,head,t,m);
  const n=j===1?2:j===2?1:j===4?3:j===5?2:j===7?1:2;
  pane(l,r,foot,head,n,m,.064,j,2.136,j===4?.832:j<4?.727:.631);
  B(a,-.132,foot-.123,b,.147,foot+.044,m);
  B(l,-.117,head-.032,r,.128,head+.092,m);
  if(j===1||j===2){
    if(j===1){
      B(l+.04,.238,.723,r-.077,.723,1.047,oak);
      for(const p of [l+.461,x+.072,r-.438]){
        rod(v(p,.314,1.064),v(p,.314,1.212),.085,cream,8,.099);
        B(p-.113,.268,1.04,p+.151,.486,1.068,stone);
      }
      B(x-.413,.381,1.542,x+.387,.453,2.25,ink);
      for(let k=0;k<6;k++)B(x-.327,.364,1.668+k*.087,x+.177+.038*(k%3),.389,1.686+k*.087,cream);
    }else{
      B(l+.069,.324,.659,r-.094,.739,1.174,lead);
      for(let k=0;k<5;k++){
        const u=l+.253+.258*k;
        rod(v(u,.402,1.176),v(u,.402,1.477+.043*(k%3)),.102,k%2?wall.rose:wall.gold,9);
        rod(v(u,.402,1.478+.043*(k%3)),v(u,.402,1.521+.043*(k%3)),.115,cream,8);
      }
      pipe(r-.371,.515,2.012,2.776,.014,iron);
      pipe(r-.371,.515,1.874,2.076,.139,glow,9);
    }
  }else if(j===4||j===5){
    // Long hanging rail at 65, stepped racks of folded hides in the
    // second display. Split the door glazing from the overhead transom.
    if(j===4){
      for(const u of [x-.492,x+.523])rod(v(u,.384,2.061),v(u,.384,3.036),.019,brass,6);
      B(x-.596,.339,2.083,x+.638,.382,2.139,brass);
    }else{
      for(let k=0;k<3;k++){
        const h=.62+k*.429;
        B(l+.196,.362,h,r-.17,.733,h+.052,oak);
        for(let n=0;n<6;n++){
          const u=l+.42+.363*n;
          rod(v(u,.324,h+.183),v(u,.782,h+.183),.122,[ink,wall.brown,wall.ox,paint.wine,paint.bronze,wall.honey][n],9);
          rod(v(u,.311,h+.183),v(u,.322,h+.183),.041,lead,6);
        }
      }
    }
  }else if(j===7){
    B(l,.271,.871,r,.645,1.173,stone);
    B(l+.099,.296,1.188,r-.116,.716,1.736,zinc);
    for(let k=0;k<7;k++)B(l+.194+k*(r-l-.503)/6,.273,1.453,l+.288+k*(r-l-.503)/6,.321,1.557,ink);
    B(l+.211,.269,1.617,r-.227,.294,1.701,cream);
  }else{
    B(l+.143,.269,.803,r-.104,.673,1.141,paint.green);
    for(let k=0;k<5;k++){
      const p=l+.248+k*.446;
      B(p,.354,1.141,p+.284,.418,1.611,[paint.yellow,cream,wall.gold,paint.green,paint.red][k]);
      B(p+.033,.343,1.342,p+.251,.362,1.471,ink);
    }
  }
}
export function kensingtonWest(w,h,door){
  const axis=marketAxis['140653/0'];
  const cuts=[...axis.bounds,w];
  // The red-brick return and the striped market canopy occupy the
  // south end of this wall. The six municipally linked door positions
  // cluster at its north end. Do not spread the four stores evenly.
  const fronts=[
    [0,3,3.507,paint.charcoal,paint.sky,"SLEEPY PETE'S"],
    [3,5,3.723,wall.brown,paint.cream,'KENSINGTON LEATHER'],
    [5,7,3.512,paint.bottle,paint.yellow,''],
    [7,10,3.331,paint.black,cream,'PASTA BAR'],
    [10,14,3.254,paint.spruce,paint.ivory,'']
  ];
  for(const [start,end,cornice,m,label,name] of fronts){
    const p=cuts[start],q=cuts[end];
    for(let j=start;j<end;j++){
      const a=cuts[j], b=cuts[j+1], x=(a+b)/2;
      if(j in axis.numbers){
        const finish=start===3?oak:ink;
        door(a,b,.037,cornice,m,finish,axis.numbers[j],'d',false,'',140653);
        B(a+.064,-.147,.103,a+.122,.12,cornice,lead);
        if(j===7||j===8)continue;
        B(b-.213,-.108,1.248,b-.108,.022,1.543,ink);
        for(let k=0;k<4;k++)panel(b-.196,b-.121,-.118,1.294+k*.049,1.313+k*.049,brass);
      }else if(j===4){
        // Garments on the rail, rolled leather behind and a lower boot shelf.
        shop(a,b,.035,cornice,4,m);
        streetRoom(140653,0,4,a,b,cornice,'g');
        B(a+.084,.262,.551,b-.107,.643,.596,oak);
        for(let k=0;k<4;k++){
          const u=a+.374+k*.534;
          for(const s of [-1,1]){
            const c=u+s*.082;
            B(c-.07,.277,.596,c+.07,.519,.671,ink);
            B(c-.065,.355,.665,c+.065,.502,.816+.036*k,k%2?paint.bronze:wall.ox);
          }
        }
      }else if(j===6){
        shop(a,b,.035,cornice,7,m);
        for(const d of [-.483,0,.511]){
          pipe(x+d,.422,1.731,1.949,.062,paint.ivory,9);
          pipe(x+d,.422,1.944,1.979,.072,paint.wine,9);
        }
      }else if(j>=10){
        const l=a+.117,r=b-.117;
        panel(a,l,0,.026,cornice,m);
        panel(r,b,0,.026,cornice,m);
        panel(l,r,0,.026,.578,m);
        panel(l,r,0,2.861,cornice,m);
        pane(l,r,.578,2.861,2,m,.064,j,2.128,.946);
        for(let k=0;k<2;k++){
          const y=.274+k*.267,z=.593+(.293+.029*(j-10))*k;
          const count=(j===10?3:j===11?2:4)+k;
          const crop=[[paint.lime,paint.leaf,paint.green],[paint.mango,wall.gold,paint.red],[paint.red,paint.wine,paint.orange]][j-10];
          for(let i=0;i<count;i++){
            const g=l+.064+i*(r-l-.128)/count,vv=g+(r-l-.128)/count-.031;
            const wood=i%2?wall.gold:oak;
            B(g,y,z,vv,y+.241,z+.067,wood);
            B(g,y,z+.083,vv,y+.028,z+.159,wood);
            for(const u of [g,vv-.022])B(u,y,z+.043,u+.022,y+.24,z+.202,wood);
            B(g,y+.216,z+.064,vv,y+.24,z+.212,wood);
            const qty=2+(i*2+k+j)%3;
            for(let c=0;c<qty;c++){
              const u=g+.037+(vv-g-.074)*(c+.48+.132*Math.sin(4*i+2*c+j))/qty;
              const top=z+.208+.038*Math.cos((c+j)*1.915+i);
              const dir=k===1?-.028:.041,y0=y+.094+.034*Math.sin(c*2+i);
              if(j===11&&i===0){
                // Spring onions stand above the sloping tray.
                for(const sign of [-1,1]){
                  rod(v(u,y0,z+.114),v(u+sign*.036,y0-.009,top+.047),.024,cream,5,.017);
                  rod(v(u+sign*.036,y0-.009,top+.047),v(u+sign*.072,y0+.032,top+.153),.019,paint.bottle,4,.008);
                }
              }else{
                const m=crop[(c+i+k)%3],r=Math.min(.078,(vv-g-.04)/qty*.402);
                rod(v(u,y0,z+.082),v(u,y0+dir,top),r*.648,m,7,r);
                rod(v(u,y0+dir,top),v(u+.019,y0+dir,top+.033),r,m,7,.017);
              }
            }
            B(g+.038,y-.01,z+.041,vv-.036,y+.035,z+.066,wall.brown);
            // Stapled crate labels, a slatted back and punnets in the centre bay.
            if((i+k)%2===0){
              const p=(g+vv)*.5;
              B(p-.12,y-.021,z+.077,p+.12,y+.016,z+.182,cream);
              panel(p-.086,p+.032,y-.023,z+.111,z+.132,ink);
            }
            if(j===11)B(g+.053,y+.053,z+.208,vv-.053,y+.193,z+.256,paint.bottle);
            const row=Math.max(2,Math.round((vv-g)/[.174,.215,.148][j-10])-(k?i%2:0));
            for(let c=0;c<row;c++) {
              const u=g+(c+.5+.09*Math.cos(c*1.761+j+i))*(vv-g)/row;
              if(j===10&&k===1&&i===2){
                const top=z+.329+.032*Math.sin(c*2);
                for(const s of [-1,1]){
                  const d=.036*s,finish=s===1?paint.green:paint.leaf;
                  rod(v(u,y+.113,z+.181),v(u+d,y+.122,top),.034,finish,5,.016);
                }
                continue;
              }
              if(j===12&&i===0&&k===0){
                rod(v(u-.042,y+.11,z+.189),v(u+.046,y+.157,z+.264),.042,paint.mango,6,.061);
                continue;
              }
              pipe(u,y+.109,z+.199,z+.283+.019*((c+i+k)%3)+.034*(j===11),.059+.006*(j-10),
                crop[(i+j+k+(c%4===2?1:0))%3],7,.043+.012*(12-j));
            }
          }
        }
        B(l,.519,.647,r,.858,.886+.029*(j-10),oak);
        if(j===11){
          // One hanging pan scale only, in front of the upper tier.
          pipe(x,.381,2.354,2.85,.013,zinc,6);
          rod(v(x,.343,2.178),v(x,.465,2.178),.186,iron,16);
          rod(v(x,.332,2.178),v(x,.352,2.178),.168,cream,16);
          rod(v(x,.328,2.178),v(x-.089,.328,2.26),.009,paint.red,5);
          for(const u of [-.21,.21])rod(v(x+u,.399,1.512),v(x,.399,2.01),.008,zinc,5);
          pipe(x,.399,1.462,1.523,.16,zinc,12,.226);
        }else {
          const start=j===10?l:r-1.407,end=j===10?l+1.811:r;
          for(let k=0;k<2;k++){
            const h=1.293+.396*k;
            B(start,.672,h,end,.912,h+.046,oak);
            for(let c=0;c<(j===10?6:5);c++){
              const u=start+.148+c*(j===10?.284:.262);
              const t=h+.167+.024*((c+2*k)%4);
              pipe(u,.784,h+.049,t,.086,c%2?wall.honey:paint.bottle,7);
              pipe(u,.784,t,t+.031,.091,brass,7);
              panel(u-.043,u+.044,.694,h+.093,h+.149,cream);
            }
          }
          B(l+.069,.539,2.43,r-.073,.682,2.517,iron);
          B(l+.133,.531,2.397,r-.131,.648,2.432,glow);
        }
      }else if(j===0){
        // Short end window next to the entry.
        pane(a+.092,b-.092,.593,2.876,1,m,.064,j,2.136,.839);
        panel(a,a+.092,0,.026,cornice,m);
        panel(b-.092,b,0,.026,cornice,m);
        panel(a+.092,b-.092,0,.026,.593,m);
        panel(a+.092,b-.092,0,2.876,cornice,m);
        B(a+.134,.29,.601,b-.157,.747,1.079,oak);
        B(a+.109,.246,1.07,b-.124,.739,1.136,stone);
        for(const u of [x-.261,x,x+.249])pipe(u,.428,1.135,1.315,.069,cream,9);
      }else shop(a,b,.035,cornice,2,m);
    }
    if(start!==10)panel(p,q,0,cornice,h,wall.rust);
    if(start===10){
      // Brick lintels slope away from the soldier course at each opening.
      for(let i=0;i<3;i++){
        const u=p+(q-p)*(.177+.304*i),z=cornice+.612,t=h-.586;
        const left=i===0?p:u-.152*(q-p),right=i===2?q:u+.152*(q-p);
        panel(left,u-.632,0,cornice,h,wall.rust);
        panel(u+.632,right,0,cornice,h,wall.rust);
        panel(u-.632,u+.632,0,cornice,z+.066,wall.rust);
        panel(u-.632,u+.632,0,t-.057,h,wall.rust);
        pane(u-.632,u+.632,z+.066,t-.057,1,ink,.064,i,1.16,.72);
        for(const k of [u-.658,u,u+.658]) B(k-.024,-.139,z,k+.024,-.064,t,ink);
        B(u-.744,-.202,z-.071,u+.744,.034,z+.034,stone);
        for(let j=-5;j<=5;j++){
          const a=u+j*.132;
          B(a-.062,-.096,t+.009,a+.062,.037,t+.164,j%2?wall.rust:wall.ox);
        }
      }
    }else for(let j=start;j<end;j++){
      const a=cuts[j]+.178,b=cuts[j+1]-.176;
      B(a,-.047,cornice+.189,b,.024,h-.416,lead);
      for(let k=0;k<7;k++)B(a+.063,-.092,cornice+.232+k*.138,b-.051,-.036,cornice+.288+k*.138,m);
    }
    B(p,-.207,h-.297,q,.043,h-.101,wall.brown);
    for(let x=p+.127;x<q-.1;x+=.426)B(x-.074,-.17,h-.457,x+.08,-.019,h-.293,wall.ox);
    B(p,-.286,cornice-.184,q,.152,cornice+.261,m);
    if(name && start!==0 && start!==7) line(name,(p+q)*.5,-.304,cornice+(start===7?.107:.067),q-p-.414,start===7?.247:.293,label);
    if(start===3) {
      for(const x of [p+.47,(p+q)*.5,q-.46]){
        B(x-.044,-.729,cornice+.566,x+.048,.069,cornice+.664,iron);
        B(x-.139,-.791,cornice+.447,x+.135,-.533,cornice+.597,lead);
        B(x-.089,-.763,cornice+.415,x+.094,-.582,cornice+.456,glow);
      }
    }else if(start===10){
      for(let j=start;j<end;j++){
        const l=cuts[j],r=cuts[j+1],n=Math.ceil((r-l)/.166);
        for(let k=0;k<n;k++){
          const a=l+(r-l)*k/n,b=l+(r-l)*(k+1)/n;
          const c=k%2?cream:j%2?paint.red:paint.bottle;
          quad(v(a,-.262,3.157),v(a,-1.248,2.612),v(b,-1.248,2.612),v(b,-.262,3.157),c);
          panel(a,b,-1.248,2.466,2.612,c);
        }
        rod(v(l,-.116,2.258),v(l,-1.218,2.608),.023,iron,5);
      }
    } else if(start===7){
      shade(p+.018,q-.02,-.19,cornice-.168,1.018,.308,paint.black,paint.charcoal,.297);
      line(name,(p+q)*.5,-1.223,cornice-.624,(q-p)*.617,.177,cream);
    } else if(start===0){
      shade(p+.01,q-.019,-.19,cornice-.132,1.018,.332,m,label,.391);
      line(name,(p+q)/2,-1.22,cornice-.642,q-p-.521,.244,label);
    } else shade(p+.01,q-.019,-.19,cornice-(start===7?.168:.073),1.018,.308,m,label);
  }
}
