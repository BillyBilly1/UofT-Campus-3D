// Murray Street light court, Princess Margaret. The four surrounding walls
// already belong to w3836/37. The 64.93 m city outline (141657) is a roof
// between these walls. Trace the visible re-entrant corners, not a tower.
// Max Tanenbaum garden, PMCF photos and 2024 city ortho. Flower placement,
// the arrangement of individual pavers and the skylight bars are inferred.
import { M, B, v, plate, rod, metal, zinc, light, quad } from './components.js';
const pavement = new M(0x9c8d82,.0216), moss = new M(0x4f6041,.182);
const glass = new M(0x435d64,.355), rim = new M(0xc9ba9d,.0216);
const flowers = [0x6474b5,0x7864a0,0xc65245,0xd18345,0xd9b34f,0x528dae].map(c=>new M(c,.444));
export const courtyardZ = 64.93;
export function healingGarden(){
  const z=courtyardZ;
  plate([[853.31,-556.24],[869.55,-556.18],[869.76,-577.4],
    [869.76,-580.7],[853.55,-580.67]],z,pavement);
  // Keep room for the partly sunken central lightwell and two lateral beds.
  for(let j=0;j<15;j++)for(let k=0;k<4;k++){
    const y=-579.658+j*1.489, x=854.42+3.779*k;
    B(x,y,z,x+3.747,y+1.461,z+.032,(j+k)%2?pavement:rim);
  }
  B(854.128,-578.703,z+.03,867.816,-564.103,z+.183,light);
  B(856.86,-576.17,z+.18,865.086,-566.614,z+.391,metal);
  for(let x=857.003;x<864.63;x+=1.128)
    for(let y=-576.03;y< -567.87;y+=1.311)B(x,y,z+.387,x+1.059,y+1.236,z+.441,glass);
  for(const [x,y,n,m,p] of [[854.354,-578.42,2,16,0],[865.471,-578.42,2,16,2],[856.261,-578.42,10,2,4],[856.261,-566.318,10,2,1]]){
    B(x,y,z+.162,x+.929*n,y+.866*m,z+.397,moss);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const u=x+.458+i*.929,t=y+.41+j*.866,h=z+.729+(i%3)*.067;
      rod(v(u,t,z+.358),v(u,t,h),.019,zinc,5);
      rod(v(u,t,h-.096),v(u,t,h+.103),.057,flowers[(p+Math.floor(j/4))%6],7,.189);
    }
  }
  B(854.821,-562.113,z+.017,861.782,-557.284,z+.123,metal);
  for(let j=0;j<4;j++)for(let k=0;k<6;k++){
    const x=854.952+k*1.094,y=-562+j*1.146;
    quad(v(x,y,z+.151),v(x+1.035,y,z+.151),v(x+1.035,y+1.09,z+.419),v(x,y+1.09,z+.419),glass);
  }
}
