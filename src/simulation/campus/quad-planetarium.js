// 90 Queen's Park. Physical barriers funnel people between the Prodigy
// enclosure and TTC work. Stay entirely west of the station's west stair,
// including all clearance radii, so the vertical station solver has priority.
export const walk90=[
  [923.7,472.527],[923.673,456.37],[923.625,451.17],[923.589,442.771],
  [923.499,431.719],[923.457,422.064],[923.495,418.553],[924.701,413.782],
];
export const walls90=[
  [865.691,425.612],[910.637,425.612],[910.637,421.684],[922.024,421.684],
  [922.024,451.365],[917.736,451.365],[917.736,455.482],[896.308,455.482],
  [896.308,456.541],[865.691,456.541],
];
// Surveyed stair endpoints 897.50,457.62 and 909.75,456.75.
// Three pre-construction DTM strips agree on approximately 1.25 m drop.
// The 2.08 m survey follows the south lane. A second lane to the north
// of the central handrail runs next to the ROM (May 7 east view).
const length=Math.hypot(12.25,.87),c=12.25/length,b=-.87/length;
export const southStair={
  west:-length,east:.253,south:-1.116,north:3.196,
  start:0,top:.207,run:.352,rise:.158,count:8,rail:1.04,c,b,
};
export const servicePoint=(u,d)=>[909.75+c*u-b*d,456.75+b*u+c*d];
// Inverse of servicePoint. The x/y survey is rounded to centimetres.
export function serviceLocal(x,y){
  return [c*(x-909.75)+b*(y-456.75), c*(y-456.75)-b*(x-909.75)];
}
export function serviceLevel(x,y){
  if(x<897.21||x>912.62||y<455.451||y>460.956)return null;
  const f=southStair,u=c*(x-909.75)+b*(y-456.75),d=c*(y-456.75)-b*(x-909.75);
  if(u<=f.west||u>2.593||d<=f.south||d>=f.north)return null;
  return f.top-f.rise*Math.min(f.count,Math.max(0,-u/f.run));
}
export function yard90(x,y){
  if(x<865.283||x>925.576||y<415.069||y>466.574)return null;
  if(y>421.329&&y<456.792){
    if(x<922.381&&x>=865.362&&y>=(x<910.317?425.273:421.329)&&
      y<(x<896.624?456.791:x<918.09?455.85:451.714))return -1;
  }
  // Passage under the north scaffold, down to the closed work doors.
  // serviceLevel owns the negative levels, independent of the wall flag.
  if(x>911.88&&x<913.36&&y>458.897&&y<461.3&&((x-912.611)**2+(y-459.623)**2<.706**2||(x-912.579)**2+(y-460.579)**2<.684**2))return -1;
  // Clear the outer tread of the south lane. The casing ends at 455.82
  // plus 31 mm of trim. Use the same 0.29 m allowance on all three sides.
  if(x>909.46&&x<910.901&&y>454.884&&y<456.141)return -1;
  if(x>896.025&&x<912.659&&y>455.141&&y<461.471){
    const u=c*(x-909.75)+b*(y-456.75),d=c*(y-456.75)-b*(x-909.75);
    if(u>2.71)return y<455.874?-1:.202;
    if(u<southStair.west+.618||Math.abs(d-southStair.rail)>1.613)return -1;
    if(u> -3.399&&u<.568&&Math.abs(d-southStair.rail)<.257)return -1;
    return southStair.top;
  }
  if(x>=912.659&&x<=918.117&&y>=455.892&&y<460.239)return .202;
  if(y>417.792&&y<454.852&&x>924.684&&x<925.555)return -1;
  if(x>922.381&&x<=924.684&&y>419.177&&y<458.228)return y<426.789?.196:.185;
  if(x>921.662&&x<=924.682&&y>416.788&&y<=419.177)return .185;
  if(x>918.249&&x<=922.388&&y>=451.726&&y<455.317)return .191;
  return null;
}
