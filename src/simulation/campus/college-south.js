// The stone stairs split at the landing below the two arches, 149 College.
// Both flights run along the facade. Keep College's through sidewalk clear.
export const doorAxis = 807.53, landing = 2.37, riser = .17, tread = .289;
export const flightEdge = 3.039;
export function stewartSurface(x,y) {
  if(y< -414.21 || y> -411.14)return;
  const u=Math.abs(x-doorAxis);
  if(u>flightEdge+13*tread)return;
  if(y> -411.483 || (u>flightEdge && y< -413.635))return -1;
  if(y< -413.81 && (u>2.481 || u<.238))return -1;
  return landing-riser*Math.max(0,Math.ceil((u-flightEdge)/tread));
}
