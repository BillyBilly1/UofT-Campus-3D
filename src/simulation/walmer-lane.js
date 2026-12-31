// The visible ramp between the two rails at 44 Walmer. Profile
// estimated between the existing landing and the Walmer crossover.
export const walmerLane={west:-17.363,east:-7.064,low:943.074,high:949.312};
export const laneLevel=x=>x< -9.34?.162+.107*(x+17.363)/8.023:.269-.107*(x+9.34)/2.276;
export function ramp44(x,y){
  if(x>=walmerLane.west&&x<=walmerLane.east&&y>=walmerLane.low&&y<=walmerLane.high)return laneLevel(x);
}
