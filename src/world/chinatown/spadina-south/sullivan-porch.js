// #55 Sullivan, inside the k=8 frontage on the 2025 City ring.
const dx=-12.01/Math.hypot(12.01,.44),dy=-.44/Math.hypot(12.01,.44);
export function sullivanPorchHeight(x,y){
  const u=(x-142.03)*dx+(y+255.91)*dy,d=(y+255.91)*dx-(x-142.03)*dy;
  if(u>.025&&u<5.501&&d>=-1.982&&d<.196)return .304;
  if(u>.358&&u<2.046&&d>=-2.366&&d< -1.982)return .217;
}
