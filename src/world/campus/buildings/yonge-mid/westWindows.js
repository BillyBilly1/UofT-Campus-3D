// 564 and the two adjoining storefronts follow the JLL exterior photographs
// on pp.1, 3 and 5. Food preparation and props are inferred from the menus.
import {B,v,panel,rod,pair,glazing,label,glowing,cream,pale,bronze,iron,black,
  oak,brass,zinc,enamel,ivory,ruby,lead,snow,walls,ash} from './finishes.js';
export function westRoom(f,w,h,d,cut,{counter,shelves,table,menu}){
  const {id}=f;
  if(id===564){
    const corner=cut.sections[2].l;
    // Solid glazed corner returning into the vestibule and low tiled bulkhead.
    B(.063,.009,.199,1.431,.183,1.116,iron);
    for(let i=0;i<8;i++)panel(.071,1.42,-.004,.251+i*.111,.259+i*.111,lead);
    for(let i=0;i<12;i++)panel(.122+i*.113,.129+i*.113,-.005,.201,1.116,lead);
    B(.047,-.036,1.119,corner,.204,1.215,black);
    B(corner-.047,-.025,1.116,corner+.042,1.086,1.212,black);
    B(.639,-.123,.533,1.192,.038,.941,zinc);
    for(const x of [.681,.951]){
      rod(v(x,-.092,.731),v(x,-.286,.731),.112,ruby,10);
      rod(v(x,-.287,.731),v(x,-.321,.731),.067,brass,8);
    }
    B(w-.867,.926,.183,w-.065,1.098,2.584,lead);
    panel(w-.826,w-.126,.911,.411,2.496,pale);
    for(let a=.754;a<d-.38;a+=.836)B(.083,a,.201,corner,a+.037,.219,ash);
    panel(.127,corner,.791,1.236,2.53,ash);
    B(.882,.238,1.484,1.519,.282,2.235,enamel.navy);
    panel(.893,1.503,.227,2.053,2.201,enamel.red);
    for(let i=0;i<4;i++)panel(.943,1.389-i*.037,.223,1.611+.091*i,1.628+.091*i,cream);
    for(let j=0;j<3;j++)B(.655,1.177+j*.91,h-.196,1.523,1.761+j*.91,h-.135,ivory);
    return true;
  }
  if(id===566){
    const corner=cut.sections[2].l;
    B(.083,.029,.178,corner,.268,.741,lead);
    for(const {l,r,m,entry} of cut.sections)if(!entry){
      panel(l,r,.134,.743,2.549,pale);
      for(let x=l+.036;x<r;x+=.154)B(x,.009,.748,x+.014,.061,1.931,iron);
      for(let z=.742;z<=1.939;z+=.119)panel(l,r,.005,z,z+.021,black);
      rod(v(l,-.057,m<corner*.5?.272:.746),v(r,-.057,m<corner*.5?.746:.272),.052,lead,4);
    }
    panel(corner,w-.12,.844,.226,2.634,black);
    return true;
  }
  if(f.name==='Invictus'){
    const side=w*.369;
    B(.047,-.211,3.018,w-.04,.138,h+.177,black);
    label('INVICTUS',side*.5,-.243,3.447,side-.132,.257,ivory);
    label('GAME STATION',side*.5,-.24,3.198,side-.316,.142,pale);
    B(side,-.222,3.036,w*.68,.126,h+.138,snow);
    B(w*.68,-.224,3.036,w-.061,.124,h+.138,cream);
    label('PERFUMES',w*.525,-.251,3.49,w*.277,.297,ruby);
    label('CELLULAR',w*.838,-.253,3.49,w*.264,.295,enamel.navy);
    for(let j=0;j<2;j++)B(side+.034+j*w*.31,-.242,3.099,side+.24*w+j*w*.31,-.217,3.338,j?enamel.navy:enamel.red);
    panel(side,w-.061,.115,.29,.842,enamel.navy);
    panel(side,w-.06,.117,.846,1.087,enamel.orange);
    label('PHONE REPAIR',w*.678,.084,.436,w*.478,.241,snow);
    shelves(side+.041,.524,w*.563,'tech',558);
    B(side-.08,-.216,.209,side+.091,.529,3.059,walls.putty);
    B(side+.274,.064,1.573,side+1.682,.136,2.211,enamel.red);
    label('PERFUME',side+.986,.039,1.758,1.24,.235,snow);
    return true;
  }
  if(id===668||id===544){
    const active=id===668;
    const a=active?w-2.715:.172;
    B(a,.719,.209,a+2.261,1.721,1.132,active?oak:enamel.pine);
    B(a-.037,.703,1.118,a+2.318,1.798,1.217,zinc);
    if(active){
      for(let j=0;j<5;j++){
        const x=a+.11+.427*j;
        B(x,.811,1.208,x+.393,1.371,1.307,iron);
        B(x+.028,.852,1.296,x+.371,1.322,1.338,[enamel.pine,enamel.amber,enamel.red,cream,bronze][j]);
      }
      panel(a+.041,a+2.222,.782,1.214,1.777,glazing());
      for(const x of [a+.026,a+2.234])B(x-.036,.739,1.169,x+.036,.811,1.837,zinc);
      B(a,.713,1.774,a+2.287,1.412,1.842,zinc);
      menu(a+.316,.644,.316,1.447,.676,enamel.green,cream);
    }else{
      const x=a+.604;
      B(x-.511,1.492,1.209,x+.509,1.792,2.41,zinc);
      for(let i=0;i<4;i++)B(x-.369,1.412,1.307+i*.242,x+.366,1.49,1.462+i*.242,enamel.orange);
      rod(v(x,1.112,1.216),v(x,1.112,2.444),.033,iron,6);
      for(let i=0;i<14;i++)rod(v(x,1.112,1.378+i*.062),v(x,1.112,1.443+i*.062),.142+i*.011,i%2?walls.oxide:bronze,12);
    }
    counter(.332,d-1.771,w*.684,oak);
    for(let j=0;j<2;j++)menu(.47+j*w*.409,d-.317,1.716,w*.386,.899,active?iron:enamel.pine,cream);
    return true;
  }
  if(id===648||id===670){
    const a=id===648?.149:w-1.587;
    B(a,.565,.207,a+1.443,1.351,1.127,id===648?enamel.orange:oak);
    for(let j=0;j<7;j++)B(a+.067+j*.194,.536,.224,a+.129+j*.194,.574,1.106,id===648?cream:enamel.pine);
    B(a-.028,.512,1.107,a+1.473,1.39,1.193,pale);
    if(id===648){
      for(let j=0;j<3;j++){
        const x=a+.237+j*.464;
        rod(v(x,.846,1.204),v(x,.846,1.309),.173,iron,9);
        rod(v(x,.846,1.311),v(x,.846,1.827),.149,[bronze,enamel.amber,enamel.orange][j],9);
        rod(v(x,.846,1.816),v(x,.846,1.878),.16,zinc,9);
        B(x-.046,.57,1.365,x+.048,.723,1.426,iron);
      }
    }else{
      B(a+.293,.778,1.188,a+1.185,1.256,2.066,enamel.pine);
      panel(a+.401,a+1.068,.765,1.258,1.757,cream);
      for(let j=0;j<4;j++)panel(a+.457,a+.937,.751,1.312+.092*j,1.335+.092*j,bronze);
      label('TEA',a+.73,.744,1.833,.542,.173,ivory);
    }
    counter(.388,d-1.846,w*.731,oak);
    for(let j=0;j<3;j++)menu(.241+j*w*.317,d-.564,1.822,w*.279,.777,id===670?enamel.pine:iron,cream);
    return true;
  }
  if(id===650||id===646||id===542){
    const tone=id===650?enamel.navy:id===646?enamel.wine:bronze;
    const x=id===650?w-.873:.817;
    B(x-.717,.591,.197,x+.701,1.106,.623,oak);
    B(x-.736,.562,.61,x+.717,1.129,.747,tone);
    B(x-.702,1.084,.754,x+.714,1.174,1.33,tone);
    table(x,1.743);
    if(id===542){
      shelves(w*.327,d-.566,w*.538,'bar',id);
      B(.127,.331,1.153,1.572,.456,1.219,brass);
      for(let j=0;j<3;j++){
        const a=.371+j*.469;
        rod(v(a,.398,1.219),v(a,.398,1.49),.12,[brass,enamel.red,enamel.pine][j],8,.062);
        rod(v(a,.398,1.487),v(a,.398,1.924),.023,brass,6);
        rod(v(a,.398,1.914),v(a,.398,2.046),.139,bronze,9,.051);
      }
    }else{
      const a=id===650?1.673:w-1.406;
      B(a-.493,.35,1.029,a+.495,.486,1.913,tone);
      rod(v(a,.346,1.503),v(a,.281,1.503),.282,cream,16);
      rod(v(a,.281,1.503),v(a,.266,1.503),.206,enamel.amber,14);
      label(id===650?'RAMEN':'KEBAB',a,.271,1.121,.779,.106,ivory);
      counter(.319,d-1.42,w*.716,oak);
      for(let i=0;i<3;i++){
        const u=.536+i*w*.311;
        rod(v(u,2.536,1.989),v(u,2.536,h-.156),.016,iron,5);
        rod(v(u,2.536,1.928),v(u,2.536,2.349),.146,id===650?enamel.red:ivory,9,.177);
      }
    }
    return true;
  }
  return false;
}
