// North end of the service stair under the Health Sciences bridge.
// The former entrance on the north elevation is now a high window.
export const oaBase=-.1, oaStart=-454.195, oaRun=.283, oaStep=.164, oaDeck=oaBase+12*oaStep;
export function oldAdminLanding(x,y) {
  if(x<743.343||x>746.293||y>oaStart||y< -462.485)return;
  const d=oaStart-y;
  if(x<743.864||x>745.879||y< -462.08)return -1;
  if(d<12*oaRun)return oaBase+oaStep*(1+Math.floor(d/oaRun));
  return oaDeck;
}
