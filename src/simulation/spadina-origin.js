// Both survey frames are metric. Register the Dundas tangent origin in
// the College frame. Retain orthogonal wall and vehicle collision boxes.
export const east = 152.17;
export const north = -961.01;
export const marketBase = 547;
export const marketCount = 59;
export const southern = (x, y) => x > -155 && x < 520 && y < -882;
export const cityPosition = ([x,y]) => [x+east,y+north];
export const cityCamera = ([x,y,z,u,v,w,...rest]) => [x+east,y+north,z,u+east,v+north,w,...rest];
