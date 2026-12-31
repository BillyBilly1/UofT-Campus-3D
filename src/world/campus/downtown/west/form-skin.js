// FORM. The screen is folded in front of the glass. The level below
// the top projecting penthouse has a recessed balcony on Stephanie.
import {B,Z,v,div,span,panel,quad,frame} from './craft.js';
import * as c from './form-materials.js';
import {formWidth as width,formLayers} from './form-plan.js';
import {baySchedule} from './form-bays.js';

const levels=[...formLayers.map(a=>a[0])];
const upper=(level)=>levels[level+1];
const skin=.024;
const lit=new Set([10,11,15,20,21,26,32,39,50,72,77,86]);
const turn=[.917,1.213,1.701,2.143,3.226,3.116,3.431,2.604,1.664,1.922];
function floor(lev,x0,y0,x1,y1){
  const z=levels[lev];
  B(x0+.052,y0+.055,z-.151,x1-.052,y1-.054,z+.047,c.soffit);
  B(x0+.047,y0+.076,z+.041,x1-.048,y1-.038,z+.093,c.cut);
}
function fins(x,y,z,h,depth,lean,material){
  const A=v(x-.019,y,z),B=v(x+.018,y,z);
  const C=v(x+lean+.018,y-depth,z),D=v(x+lean-.019,y-depth,z);
  const rise=Z.scale(h-z),u=A.add(rise),t=B.add(rise),p=C.add(rise),q=D.add(rise);
  quad(A,D,q,u,c.fold);
  quad(D,C,p,q,material);
  quad(C,B,t,p,c.cap);
  quad(A,B,C,D,c.edge);
  quad(u,q,p,t,c.chalk);
}
function sheet(l,r,z,h,white){
  // The light ceramic strip is inset between two deep fins. A dark grey
  // spandrel at the core carries a different profile and no projecting tab.
  if(white){
    B(l+.017,-.179,z+.019,r-.013,.023,h-.017,c.fold);
    panel(l+.021,r-.019,-.184,z+.022,h-.021,c.chalk);
  }else {
    panel(l+.012,r-.012,-.019,z,h,c.panel);
  }
}
function levelFace(w,side,level,first,count,low,high){
  const [whites,greys,vents]=baySchedule(side,level);
  const width=w/count;
  const line=low+(level===0?.716:level===12?.381:.281);
  const head=high-.188;
  const finLine=level===10?.099:level===12?.235:.318;
  const h0=low-.14,h1=high-.153;
  // Inset room backs and actual perpendicular reveals. The end bays meet
  // at their shared corner instead of putting a cross wall through glass.
  for(let i=0;i<count;){
    const n=first+i;
    const j=Math.min(count,i+3+(n*3+side*5)%4);
    const x=width*i,u=width*j;
    const lowEnd=x<1.46,highEnd=w-u<1.46;
    const d=(n+side)%3===0?1.384:1.556;
    const warm=lit.has(n)&&(n*17+level*3+side*7)%19<7;
    const start=lowEnd?1.317:x,end=highEnd?w-1.309:u;
    panel(start,end,d,low+.086,high-.145,warm?c.office:c.dark);
    const light=((n*913+level*159+side*349)%71)<13;
    if((warm||light)&&end-start>.679){
      const a=(start+end)*.5,s=Math.min(.631,(end-start)*.341);
      B(a-s,.741,head-.041,a+s,.853,head+.018,c.bead);
      B(a-s+.023,.753,head-.059,a+s-.023,.836,head-.027,warm?c.lamp:c.led);
      if(light)B(start+.082,1.143,low+.128,end-.084,1.424,low+.732,c.timber);
    }
    if(!lowEnd)B(x-.023,.17,low+.084,x+.02,1.63,high-.145,c.room);
    i=j;
  }
  B(.014,-.058,low-.168,w-.012,.067,low-.142,c.gasket);
  B(.034,-.047,h0+.012,w-.031,.079,line,c.panel);
  B(.042,-.114,line-.06,w-.039,.083,line+.006,c.metal);
  B(.03,-.096,line-.022,w-.028,.093,line+.023,c.bead);
  B(.023,-.055,head,w-.019,.082,high-.151,c.edge);
  B(.026,-.088,head-.012,w-.021,.078,head+.038,c.metal);
  B(.025,-.045,low+.053,w-.026,.128,low+.092,c.edge);
  for(let i=0;i<=count;i++){
    const x=i*width,n=first+i;
    const white=whites.includes(n),grey=greys.includes(n);
    const pivot=side===0&&level>=11?0:side;
    const deep=(n+pivot)%2===0||white;
    const depth=deep?finLine:level===10?.05:.059;
    // Vertical pressure bars break at the dark gasket of each slab.
    B(x-.026,-.067,low-.147,x+.027,.093,high-.165,c.metal);
    if(deep)fins(x,-.064,h0-.012,h1-.016,depth,(pivot===0?.027:-.021),c.bright);
    if(i===count)continue;
    const r=x+width;
    if(white||grey){
      sheet(x,r,h0+.012,h1-.008,white);
      continue;
    }
    const glazing=c.panes[(n*3+Math.trunc(n/5)+Math.floor(level/2)*3+side)%4];
    panel(x+.012,r-.012,skin,line+.004,head+.003,glazing);
    const k=(Math.floor(n/3)*31+level*7+side*5)%29;
    if(k<22){
      const y=(x<.65||w-r<.65)?.231:.356;
      const z=head-(head-line)*(.24+turn[k%10]*.214);
      panel(x+.021,r-.022,y,z,head+.022,c.drapes[Math.floor(k/2)%6]);
      if(k===7||k===18)panel(x+.021,r-.022,y-.017,z,z+.042,c.cap);
    }
    if(level>8&&side===0&&level===12)continue;
    if(vents.includes(n)&&level===5&&side===0){
      for(let z=line+.068;z<head-.039;z+=.129)
        B(x+.028,-.024,z,r-.029,.026,z+.042,c.grille);
    }else if(vents.includes(n)){
      const a=line+(head-line)*.67;
      frame(x+.019,r-.02,.005,a,head+.012,.038,.049,c.gasket);
      B(x+.017,-.048,a-.054,r-.018,.05,a+.022,c.bead);
    }
  }
}

function insetBalcony(){
  const z=34.19,h=37.43,w=width;
  span([0,1.997],[w,1.997],()=>levelFace(w,0,11,0,34,z,h));
  for(let j=0;j<=34;j+=2){
    const x=div(j,34,0,w);
    fins(x,.046,z-.061,h-.159,.468,.026,c.cream);
    if(j%8===0||j===34){
      B(x-.032,.037,z+.078,x+.027,1.991,h-.175,c.panel);
    }
    if(j===34)break;
    const u=div(j+2,34,0,w);
    B(x+.023,-.176,z+.095,u-.024,-.067,z+.153,c.edge);
    B(x+.022,-.119,z+1.114,u-.021,-.062,z+1.172,c.bead);
    panel(x+.021,u-.021,-.086,z+.134,z+1.145,c.balcony);
    if(j%4===0)B(x+.271,.887,h-.178,x+.632,1.012,h-.152,c.led);
  }
  B(-.213,-.333,z-.183,w+.208,2.033,z+.076,c.soffit);
  B(-.266,-.368,z-.102,w+.261,-.291,z+.078,c.cap);
  for(let t of [.512,1.288,1.965])B(.034,t,z-.199,w-.037,t+.018,z-.179,c.edge);
}
// Transverse seams in the folded soffit and the two linear vent grilles.
function nose(y,t,z){
  const a=y-.394,w=width;
  B(-.275,a,z-.181,w+.273,y+.138,z-.046,c.cap);
  B(-.309,a-.018,z-.164,w+.312,a+.046,z-.098,c.bead);
  B(-.218,a+.041,z-.197,w+.197,t+.034,z-.145,c.soffit);
  B(-.273,a+.034,z-.184,-.179,t+.065,z-.052,c.cap);
  B(w+.189,a+.029,z-.174,w+.304,t+.069,z-.048,c.cap);
  for(let j=0;j<17;j++){
    const x=j*w/17;
    B(x-.014,a+.059,z-.213,x+.003,t-.017,z-.184,c.cut);
  }
  for(let k of [.278,.574,.821]){
    const u=a+(t-a)*k;
    B(-.204,u,z-.206,w+.191,u+.016,z-.19,c.edge);
  }
  const at=t-.448;
  B(.217,at-.041,z-.224,w-.228,at+.249,z-.191,c.cap);
  for(let j=0;j<26;j++){
    const x=div(j,26,.246,w-.264),r=div(j+1,26,.246,w-.264);
    B(x+.008,at-.017,z-.237,r-.007,at+.225,z-.21,c.grille);
  }
  for(let j=0;j<5;j++)B(.239,at+j*.046,z-.245,w-.256,at+j*.046+.012,z-.228,c.metal);
}
export function skinStorey(level){
  const [z,s,n]=formLayers[level],h=upper(level),w=width;
  const length=n-s;
  const count=Math.round(length*94/58.407),off=Math.round(s*94/58.407);
  const toLeft=94-count-off;
  floor(level,0,s,w,n);
  if(level>0&&s<formLayers[level-1][1])nose(s,formLayers[level-1][1],z);
  if(level===11)insetBalcony();
  else span([0,s],[w,s],()=>levelFace(w,0,level,0,34,z,h));
  span([w,s],[w,n],()=>levelFace(length,1,level,off,count,z,h));
  span([w,n],[0,n],()=>levelFace(w,2,level,0,34,z,h));
  span([0,n],[0,s],()=>levelFace(length,3,level,toLeft,count,z,h));
  // Returns at the four corners use their own extruded joint. The
  // rectangular inner service core stops well below each roof finish.
  for(let x of [0,w])for(let t of [s,n]){
    B(x-.092,t-.096,z-.149,x+.081,t+.089,h-.139,c.metal);
    B(x-.081,t-.079,z-.179,x+.072,t+.074,h-.108,c.bead);
  }
  if(level<12)B(1.402,s+(level===11?3.463:1.398),z+.061,w-1.392,n-1.392,h-.192,c.dark);
  else {
    B(8.959,1.398,z+.061,w-1.392,n-1.392,h-.192,c.dark);
    B(1.402,15.096,z+.061,8.96,n-1.395,h-.198,c.dark);
  }
  if(level===10)B(.044,53.01,h-.158,w-.041,58.36,h+.026,c.concrete);
  if(level===11)B(.036,40.498,h-.162,w-.031,53.005,h+.041,c.concrete);
  if(level===12){
    // South-west equipment well opens from level 13 to the sky.
    B(.032,15.041,h-.187,w-.039,40.525,h+.013,c.soffit);
    B(8.956,.026,h-.186,w-.039,15.042,h+.012,c.soffit);
  }
}

