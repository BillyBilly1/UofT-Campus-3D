// Eastbound, #170 at 980 s. The first view shows a raised square
// limestone surround, covers and a wheeled board before the shop.
// Beds further along the same red fascia use the street-tree survey.
import {B,v,Y,X,place,rod,lead,zinc,pair,cream,ash} from '../bloor/detail.js';
import {block} from '../../../../engine/geometry/context.js';
import {typeLine} from '../bloor-annex/shop-type.js';
import {bar,colour,disc,frame,metal,ebony,bone} from '../bloor-annex/shop-millwork.js';

const limestone=colour(0xbeb6a8,.0212),earth=colour(0x473725,.0214);
function bed(x,y){
  const r=.944,t=.774;
  B(x-r+.096,y-t+.096,.177,x+r-.096,y+t-.096,.391,ash);
  B(x-r+.106,y-t+.106,.391,x+r-.106,y+t-.106,.533,earth);
  for(const s of pair){
    const a=x+s*r,b=y+s*t;
    B(a-.082,y-t-.054,.232,a+.082,y+t+.054,.61,limestone);
    B(x-r+.083,b-.054,.23,x+r-.083,b+.054,.61,limestone);
    B(a-.089,y-t-.059,.593,a+.089,y+t+.059,.636,cream);
    B(x-r+.091,b-.059,.593,x+r-.091,b+.059,.636,cream);
    B(x+.193,b-.061,.593,x+.207,b+.061,.639,ash);
  }
  for(let i=0;i<31;i++){
    const u=x+.783*Math.sin(i*5.08),v1=y+.641*Math.cos(i*2.78);
    if(Math.hypot(u-x,v1-y)<.262)continue;
    rod(v(u,v1,.529),v(u+.043,v1+.022,.568),.017,i%3===0?ash:lead,4,.005);
  }
  block(x-r-.082,y-t-.054,x+r+.082,y+t+.054);
}
function sidewalkSign(){
  // Two independent faces on coil mounts. A capsule and type replace
  // the transient photographic creative on the May sign.
  const blue=colour(0x294963),red=colour(0xb22031);
  B(-.382,-.301,.171,.382,.301,.266,ebony);
  B(-.339,-.258,.264,.339,.258,.307,metal);
  for(const s of pair){
    const x=.228*s;
    bar(x,0,.298,.146,.022,lead,8);
    for(let k=0;k<5;k++)bar(x,0,.31+.024*k,.011,.033,zinc,7);
    rod(v(s*.352,.202,.228),v(s*.388,.202,.228),.051,metal,9);
  }
  B(-.308,-.047,.427,.308,.047,1.354,ebony);
  for(const axis of [X,X.scale(-1)])place(v(0,0),axis,()=>{
    B(-.276,-.056,.458,.276,-.045,1.321,blue);
    frame(-.293,.293,-.064,.436,1.342,.013,lead,.014);
    B(-.275,-.061,.459,.275,-.055,.519,red);
    disc(0,-.059,1.102,.135,bone,20);
    rod(v(-.052,-.072,1.044),v(0,-.072,1.102),.037,red,9);
    rod(v(0,-.072,1.102),v(.052,-.072,1.16),.037,blue,9);
    // The bundled condensed font has no question mark.
    typeLine('Allergies',-.022,-.071,.895,.374,.084,bone,1,.005);
    const hook=[[.172,.921],[.178,.931],[.188,.934],[.2,.931],[.205,.923],[.205,.915],[.189,.899],[.189,.888]];
    for(let i=1;i<hook.length;i++){
      const [a,b]=hook[i-1],[u,t]=hook[i];
      rod(v(a,-.074,b),v(u,-.074,t),.005,bone,6);
    }
    disc(.189,-.077,.871,.006,bone,9);
    typeLine('Think Pharmacist',0,-.071,.792,.474,.049,bone,1,.005);
    for(let i=0;i<3;i++)B(-.131,-.063,.637+i*.019,.119+.014*i,-.06,.642+i*.019,cream);
  });
}
export function pharmacyWalk(){
  for(const [x,y]of [[708.94,638.60],[720.49,638.88],[731.27,638.51]])bed(x,y);
  place(v(706.31,638.12),Y.scale(-1),sidewalkSign);
  block(706.011,637.73,706.614,638.504);
  for(const x of [705.78,707.59]){
    B(x-.192,638.417,.175,x+.193,638.708,.188,lead);
    B(x-.182,638.426,.186,x+.181,638.696,.192,ash);
    for(const s of pair)bar(x+s*.15,638.557,.19,.006,.012,metal,6);
  }
}
