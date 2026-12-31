// AGO block. The east notch reserves the existing McCaul sidewalk, with
// Grange Road continuing through its dropped section.
export const parkLot=[
  [509.53,-978.45],[693.49,-979.3],[696.01,-1180.97],
  [698.6,-1181.11],[698.77,-1193.08],[696.19,-1193.07],
  [697.48,-1290.93],[512.98,-1291.82],
];
export function within(p,x,y){
  let inside=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const [a,b]=p[i],[c,d]=p[j];
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
  }
  return inside;
}
export const onLot=(x,y)=>x>509&&x<699&&y> -1292&&y< -978&&within(parkLot,x,y);
