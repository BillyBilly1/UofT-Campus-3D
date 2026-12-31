// Only 32 Ross has an entrance inside the playable boundary at -460.
// Keep the remaining stoops outside navigation like the adjoining lanes.
export const ross32={x:388.5,y:-456.035,run:.264,rise:.163,steps:5,land:.946,z:.115};
export function rossSouthLanding(x,y) {
  if(x<388.177||x>391.01||Math.abs(y-ross32.y)>.958)return;
  const {run,rise,steps,land,z}=ross32;
  const d=x-ross32.x;
  if(d<.094||Math.abs(y-ross32.y)>.648)return -1;
  if(d>land+steps*run)return z;
  return z+rise*Math.min(steps,1+Math.floor((land+steps*run-d)/run));
}
