// Shared vertices on these cuts are split at both ends of each transition
// in the survey importer. Interpolate between the two actual road levels.
export function returnGrade(x,y,base){
  const mix=(v,a,b,h)=>base+(h-base)*Math.min(1,Math.max(0,(v-a)/(b-a)));
  // College W. Cut the ramp on the actual skew rail reserve so that
  // its two corners hit the same road height, even on a broad flare.
  if(x>=-195&&x<=90&&y>=-397&&y<=-353){
    const slope=-3.05/283.3;
    const lip=-381.28+(x-96)*slope+(y< -380?-1:1)*10.1*Math.hypot(1,slope);
    if(x>79&&x<89&&y<=-390)return mix(y,-397,lip,.012);
    if(x>60&&x<72&&y>=-374&&y<=-363)return mix(y,-363,lip,.012);
    if(x> -10&&x<8&&y>=-373&&y<=-358)return mix(y,-358,lip,.012);
    if(x> -90&&x< -73&&y>=-373&&y<=-359)return mix(y,-359,lip,.012);
    if(x< -170&&y<=-359&&y>=-370)return mix(y,-359,lip,.012);
  }
  if(x>=531.85 && x<=535.55 && y>=-227.05 && y<=-220.81) {
    const west=532+.00124*(y+225);
    return mix(x,535.55,west,.021);
  }
  // Far western Bloor arms. Match the last 133 mm section at each
  // seam; the surveyed public road beyond the taper is 129 mm.
  if(x>=-606&&x<=-588){
    if(y>=749.36&&y<=762.02)return mix(y,762.02,749.36,.133);
    if(y>=536&&y<=548.36)return mix(y,536,548.36,.133);
  }
  if(x>=-709&&x<=-689){
    if(y>=769.35&&y<=781.1)return mix(y,781.1,769.35,.133);
    if(y>=514&&y<=528.89)return mix(y,514,528.89,.133);
  }
  // Municipal flares meet the normal of each authored alley mouth.
  if(x>=-7&&x<=6&&y>=121&&y<=136)return mix(y,136,121,.002);
  if(x>=-8&&x<=6&&y>=184&&y<=197.93)return mix(y,184,197.93,.143);
  if(x>=16&&x<=23.14&&y>=383&&y<=393)return mix(x,16,23.14,.168);
  if(x>=60&&x<=70&&y>=378&&y<398)
    return y>=392.55?mix(y,398,392.55,.168):mix(y,378,383.77,.168);
  if(x>=62&&x<=69&&y>=441&&y<=449.771)return mix(y,441,449.771,.156);
  if(x>=1210.111&&x<=1215.10&&y>=79.75&&y<=82.877)return mix(y,79.75,82.877,.178);
  if(y>=690&&y<=701){
    if(x>1226&&x<=1233.95)return mix(x,1226,1233.95,.186);
    if(x>=1240&&x<1248)return mix(x,1248,1240.19,.186);
    if(x>1314&&x<1326)return mix(x,1314,1321.4,.186);
    if(x>1333&&x<1343)return mix(x,1343,1336.3,.186);
    if(x>=1497&&x<=1509)return mix(y,699,690.74,.133);
  }
  if(x>=94&&x<=101&&y>=-55&&y< -51.4)return mix(y,-55,-51.46,.146);
  if(x>=1446&&x<=1460&&y>=540.75&&y<=566.1)
    return .201+(.133-.201)*(y-540.75)/(566.1-540.75);
  if(x>=1145&&x<1306&&y>=75.5&&y<=84&&x<1294){
    if(x<1153)return mix(x,1153,1146.2,.173);
    if(x>=1245)return mix(x,1245,1252.19,.175);
  }
  if(x>=1294&&x<1306&&y>=75.5&&y<=152.31){
    if(y<=87)return mix(y,87,81.821,.175);
    if(y>=146)return mix(y,146,152.31,.106);
  }
  if(x>=1345&&x<=1408&&y>=238&&y<=270)
    return .116+.004*Math.min(1,Math.max(0,(x-1349)/54));
  if(x>=540&&x<=548&&y<=-440&&y>=-494)
    return .021+.095*Math.min(1,Math.max(0,(-y-442)/14));
  if(x>=1313&&x<=1354&&y<=-406&&y>=-494)
    return .105+.069*Math.min(1,Math.max(0,(y+456)/43));
  if(x>=1255&&x<=1284&&y<=-404&&y>=-494)
    return .105+.069*Math.min(1,Math.max(0,(y+424.401)/15));
  if(x>=596&&x<685&&y<=-443&&y>=-494)return .116;
  if(x>=60&&x<=70){
    if(y>=149&&y<=158.4)return mix(y,149,158.36,.118);
    if(y>=256&&y<=263)return mix(y,263,256.127,.118);
    if(y>=51&&y<=60)return mix(y,60,54.1,.146);
    if(y<=-50&&y>=-60)return mix(y,-60,-51.58,.146);

  }

  if(x< -68&&x> -103&&y>=-300&&y<280)return .116;
  if(x>=-10&&x<=8&&y>=216&&y<=222)return mix(y,222,216.83,.143);
  if(x>=-26&&x<=-5.6&&y>=196&&y<=217)return mix(x,-26,-5.61,.143);
  if(x>=161&&x<165.4){
    if(y>292&&y<302)return mix(x,165.4,161.68,.149);
    if(y>483&&y<493)return mix(x,165.4,161.68-(y-479.48)*.26/11.87,.164);
  }
  if(x>=-10&&x<=8&&y<=-121&&y>=-373){
    if(y>-136)return mix(y,-136,-121,.002);

  }
  if(x>51&&x<73&&y>=-199&&y<=-178)return mix(x,51,67,.002);
  if(x>=679&&x<=708&&y>=-494&&y<=-407)return .105+.069*Math.min(1,Math.max(0,(y+456)/43));
  if(x>=1044&&x<=1061&&y>=-70&&y< -46)return mix(y,-46,-68.84,.135);
  if(x>1320&&x<1341&&y>=0&&y<16)return mix(x,1320,1337,.116);
  if(x>1315&&x<1332&&y>=362&&y<373)return mix(x,1315,1328,.116);
  if(x>1323&&x<1335&&y>=150&&y<163)return mix(x,1323,1333,.116);
  return base;
}
