// Only the replaced lots. Null delegates to the original survey.
export const planters = [220,224.1,228.2,232.3,236.4,240.5,244.6,248.7,252.8,256.9];
export const tables = [[183,243],[181,262],[189,258],[186,265],[187,249]];
export const benches = [177.4,180.8,184.2,187.6];
export const rampHeight = x => 0.17+(254.16-x)*0.655/13.8;
export function harbordSurface(x,y){
  if(y<213||y>291||x<163||x>261.5)return null;
  if(x>=217.5&&x<=258.5&&y>=214.81&&y<=242.34){
    if(y>214.98&&y<216.56&&planters.some(p=>Math.abs(x-p)<0.713))return -1;
    if(x<217.81||x>258.19||y>242.01)return -1;
    return 0.171;
  }
  if(x>=218.88&&x<=227.49&&y>=254.36&&y<=261.42)return -1;
  if(x>=217.71&&x<227.66&&y>=268.41&&y<=290.97){
    if(y>284.82)return 0.166;
    if(x<217.935||x>226.63)return null;
    return y>275.27||x<222.1?-1:0.15;
  }
  if(x>=227.5&&x<=261.5&&y>=265.21&&y<=290.97){
    if(y>284.32){
      if(Math.abs(x-232.65)<0.85&&Math.abs(y-288.84)<0.49)return -1;
      if(x>239.93&&x<254.29&&y<286.72){
        if(y<285.01||y>286.13)return -1;
        return rampHeight(Math.max(240.36,x));
      }
      if(x>241.4&&x<256.05&&y>=286.72&&y<288.45)return -1;
      if(y<284.72)return -1;
      return 0.172;
    }
    if(x>228.53&&x<236.65&&y>267.0&&y<270.23)return -1;
    if(y>276.96||x<258.65&&(x>244.96||y>270.02))return -1;
  }
  if(x>=165.22&&x<211.87&&y>=213.51&&y<=286.23){
    if(y<221.88){
      if(x>=196.23&&x<210.25&&y>218.16)return -1;
      if(x>=183&&x<210.26&&y>217.58&&[183.55,192.38,196.11,203.42,209.86].some(p=>Math.abs(x-p)<0.429))return -1;
      if(y>217.86&&y<220.15&&x>184.54&&x<194.99)return -1;
      if(Math.abs(x-191.41)<1.23&&Math.abs(y-216.22)<0.61)return -1;
      if(Math.abs(x-197.62)<1.23&&Math.abs(y-216.38)<0.61)return -1;
      if(y>215.64&&y<216.88&&benches.some(p=>Math.abs(p-x)<1.46))return -1;
      return 0.174;
    }
    if(y>245.84&&y<256.81&&x<177.91)return 0.181;
    if(x<168.26)return 0.169;
    if(x>177.87&&x<196.24&&y>238.12&&y<268.86){
      if(x>192.5||tables.some(([a,b])=>(a-x)**2+(b-y)**2<1.43))return -1;
      return 0.181;
    }
    if(x<196.44&&y<237.94&&y>221.87||x<177.87&&y<283.89||
      x>196.21&&x<210.24&&y<281.36||x>177.46&&x<196.46&&y>268.85||
      x>196.24&&x<211.85&&y>280.98)return -1;
    if(x>210.24)return 0.167;
  }
  return null;
}
