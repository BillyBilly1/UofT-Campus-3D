// T137810 is a meridian instrument house, not parallel to Devonshire.
// Keep both leaf and angled cheeks in the same municipal frame.
export const transit={x:531.33,y:587.14,c:.948683298,s:.316227766};
export function transitXY(u,w){
  const {x,y,c,s}=transit;
  return [x+u*c+w*s,y-u*s+w*c];
}
export function transitGrade(x,y){
  if(x<531.016||x>543.126||y<583.394||y>597.363)return null;
  const a=x-transit.x,b=y-transit.y,u=a*transit.c-b*transit.s,t=a*transit.s+b*transit.c;
  if((Math.abs(u-7.791)<.218||Math.abs(u-10.122)<.217)&&
    (Math.abs(t+.192)<.223||Math.abs(t-1.441)<.223))return -1;
  if(u>=6.246&&u<=10.847&&t>-.917&&t<=1.16)return .181;
  if(t>.026&&t<1.508&&u>5.211&&u<8.427){
    if(t<.433||t>1.221)return u<6.147||u<8.077&&t>1.421?-1:null;
    if(u<5.736)return -1;
    return u<6.246?.331:.181;
  }
  if(u>-.226&&(u<5.357&&t<10.568&&t>-.239||u<6.081&&t<1.9&&t>-.203||
    u<8.136&&t>1.413&&t<7.914))return -1;
  return null;
}
