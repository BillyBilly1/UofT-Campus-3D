// Side returns of 27 St Andrew (140621) and 109–111 Baldwin (141263).
// Register to the eastern wall segments of the massing. Materials,
// furnishings and which sashes open are interpretations. HCD v2 p.222
// lists 27 as non-contributing, without an elevation of the east wall.
import {B,v,rail,stile,rod,panel,lights,iron,lead,brass,paint,stone,ash,wall,cream,glow,maple,ellipse} from './detail.js';
import {fitRoom} from './parcel-interiors.js';

// Chamfered returns at 48 Cecil and 156 Huron face the same approach.
const profiles={
  '141075/4':[[['P',1.174]],[['L',1.28]]],
  '141164/6':[[['C',1.116]],[['B',1.229]]],
  '141164/8':[[['L',1.226]],[['P',1.446]]],
  '140621/6':[
    [['L',1.217],['P',1.608],['S',1.051],['C',1.781],['D',1.437]],
    [['B',1.489],['C',1.214],['L',1.633],['D',1.527],['S',1.164]]
  ],
  '141263/8':[[['B',1.342],['D',1.512],['S',1.206]]],
  '141263/14':[[['P',1.311],['W',1.676]]],
  '141263/16':[[['L',1.257],['S',1.693],['D',1.448]]]
};
export function easternLight(id,i,j,k,l,r,z,t,n,m){
 const profile=profiles[id+'/'+i];
 if(!profile)return false;
 const [kind,depth]=profile[k][j],x=(l+r)/2;
 const high=id===141263;
 lights(l,r,z,t,n,m,0,depth);
 const edge=high?paint.bottle:iron;
 const reverse=high?i===16||j===0:k===0?j<2:j>1;
 // A rebated lower sash and a top vent. Retain the actual pane and
 // the back and four returns produced by lights().
 const split=high?t-.555:z+(t-z)*(k?.517:.412);
 rail(l+.028,.037,split-.036,r-.028,.092,split+.021,edge);
 for(const p of [l+.034,r-.033]){
   stile(p-.011,.034,z+.033,p+.012,.129,t-.024,edge);
   for(const h of [z+.117,split-.117])
     B(p-.019,.011,h,p+.017,.056,h+.069,brass);
 }
 if(high){
   for(const p of [l+.153,r-.148]){
     B(p-.018,.035,split+.062,p+.015,.08,t-.01,edge);
     B(p-.024,-.014,split+.063,p+.022,.071,split+.093,brass);
   }
   if(i===14||i===8&&j===2){
     const a=i===14?x:l+.39;
     for(const s of [-1,1])stile(a+s*.123-.013,.015,z+.067,a+s*.123+.014,.07,split-.056,m);
     rail(l-.012,.012,split-.493,r+.011,.082,split-.469,m);
     for(const f of [.976,1.081,1.186,1.291,1.396]){
       rail(l+.111,.611,t-f,r-.087,.686,t-f+.027,maple);
     }
   }
   for(const p of [l+.078,r-.077])
     B(p-.086,-.071,t+.017,p+.084,.004,t+.184,stone);
   rail(l+.161,-.055,t+.043,r-.161,.017,t+.147,wall.honey);
 }else{
   for(const u of [l+.171,r-.147])
     B(u-.042,-.048,z-.236,u+.041,.028,z-.008,stone);
   for(let u=l-.065;u<r+.038;u+=.119)
     panel(u,Math.min(u+.109,r+.093),-.013,t+.021,t+.194,wall.ox);
   for(const u of [l+.115,r-.134]){
     B(u-.029,.007,split-.121,u+.034,.061,split-.062,lead);
     ellipse(u,.001,split-.082,.021,.023,brass,6);
   }
 }
 fitRoom(kind,l,r,z,t,depth,reverse);
 // The Huron side spans three offsets. A front writing ledge reads
 // against the half blind at the northern return. The southern return
 // retains a visible passage behind the reading chair.
 if(high&&(i===16&&j===1||i===8&&j===2)){
   const left=i===16;
   const u=left?l+.288:r-.301,h=z+.362;
   B(l+.062,.201,h-.042,r-.067,.357,h,maple);
   for(const c of [l+.106,r-.121])B(c-.019,.215,z,c+.017,.299,h-.029,lead);
   for(let n=0;n<(left?3:2);n++)
     B(u-.133+n*.013,.217,h+.052*n,u+.153,.344,h+.051+.052*n,n===1?wall.ox:cream);
   const c=left?r-.309:l+.321;
   rod(v(c,.276,h),v(c,.276,h+.061),.091,iron,8);
   rod(v(c,.276,h+.061),v(c,.276,h+.43),.013,brass,6);
   rod(v(c,.276,h+.383),v(c,.276,h+.571),.112,left?paint.rose:paint.spruce,9,.067);
   rod(v(c,.276,h+.363),v(c,.276,h+.391),.094,glow,8);
 }
 if(high&&i===14&&j===1){
   const u=x-.215;
   for(const q of [u-.088,u+.096])B(q-.014,.381,z+.006,q+.017,.472,z+.859,lead);
   B(u-.156,.297,z+.822,u+.152,.491,z+.897,maple);
   rod(v(u,.407,z+.897),v(u,.407,z+1.112),.084,wall.rose,9,.122);
   rod(v(u,.407,z+1.111),v(u,.407,z+1.232),.122,cream,9,.051);
 }
 // Pair the deep sill cabinet with an actual lamp and its shade.
 if(high&&i===14&&j===0){
   const p=l+.228;
   B(l+.062,.79,z+.019,r-.09,1.175,z+.317,maple);
   B(l+.057,.772,z+.312,r-.073,1.187,z+.374,ash);
   rod(v(p,.911,z+.373),v(p,.911,z+1.213),.018,brass,6);
   rod(v(p,.911,z+1.016),v(p,.911,z+1.217),.168,cream,10,.098);
   B(p-.037,.867,z+.962,p+.045,.953,z+1.023,glow);
 }
 return true;
}
