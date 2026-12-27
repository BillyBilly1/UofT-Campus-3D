// View up the lane in #93 1432–1447. The loading island sits across
// from the glazed east door of 45 Willcocks, north of the last steps.
import { V, M, B, block, group, rod, pole, frame, steel } from './details.js';
import { granite } from '../residence.js';
import { hedge } from '../design.js';
const concrete=new M(0xada89d,0.0214), paving=new M(0xb9b5ad,0.0214),
  joint=new M(0x797874,0.0214), ochre=new M(0xe7bb54,0.27),soil=new M(0x6d5d43,0.0217),
  blue=new M(0x305b86,0.0219),gray=new M(0x6f7073,0.28);
function bed(x,y,u,v,z=0.194){
  B(x,y,0.109,u,v,z,soil);
  hedge(new V(x+0.316,(y+v)/2,z),new V(u-0.316,(y+v)/2,z),(v-y)*0.864,0.71,0x585635,44);
}
function bay(){
  B(205.571,-68.412,0.139,209.542,-59.39,0.933,concrete);
  block(205.571,-68.412,209.592,-59.39);
  B(205.538,-68.513,0.767,209.495,-68.356,0.971,ochre);
  B(205.529,-68.427,0.753,205.655,-59.437,0.978,ochre);
  for(const x of [205.79,209.129]){
    pole(x,-68.279,0.812,1.936,0.078,ochre);
    pole(x,-68.279,1.697,1.804,0.083,frame);
  }
  const bin=(x,y)=>{
    B(x,y,0.253,x+1.215,y+1.795,1.391,blue);
    B(x-0.066,y-0.061,1.362,x+1.276,y+1.851,1.492,gray);
    for(const u of [x+0.128,x+1.107])for(const v of [y+0.1,y+1.697])
      rod(new V(u-0.047,v,0.266),new V(u+0.053,v,0.266),0.09,frame,6);
    for(let j=1;j<6;j++)B(x-0.032,y+j*0.294,0.318,x,y+j*0.294+0.056,1.357,blue);
    block(x,y,x+1.215,y+1.795);
  };
  bin(204.201,-62.701);
}

export function unionLane(){
  group('Bancroft service lane / New College loading court');
  B(200.004,-96.712,0.075,209.649,-58.646,0.176,concrete);
  B(173.112,-81.139,0.065,190.126,-79.132,0.169,joint);
  B(190.121,-81.132,0.077,200.03,-72.535,0.181,paving);
  B(190.098,-72.543,0.11,200.034,-57.379,0.178,concrete);
  B(193.074,-59.468,0.125,205.582,-58.09,0.184,paving);
  B(190.1,-57.544,0.069,209.824,-54.879,0.181,paving);
  B(222.137,-90.978,0.053,226.114,-64.773,0.177,paving);
  for(let j=0;j<11;j++){
    const y=-96.592+3.498*j;
    B(y< -81?200.025:190.161,y,0.17,209.514,y+0.022,0.184,joint);
  }
  for(const x of [192.172,197.651,201.872,206.824]){
    B(x,x>200?-96.619:-79.909,0.167,x+0.024,-58.905,0.186,joint);
  }
  // The tree island widens as it reaches the lobby.
  bed(196.672,-79.736,200.641,-70.036);
  bed(193.091,-69.743,199.934,-63.927);
  for(const [x,y,r] of [[200.234,-76.811,0.6],[199.942,-71.036,0.653],[199.729,-65.146,0.932]]){
    granite(new V(x,y,0.154),new V(r*0.758,r,0.716*r),0xb3a59b,9);
    block(x-r*0.57,y-r*0.81,x+r*0.57,y+r*0.81);
  }
  for(const [x,y] of [[201.5,-65.664],[202.049,-82.63],[193.478,-63.056]]){
    B(x-0.341,y-0.326,0.178,x+0.341,y+0.326,0.191,frame);
    for(let j=0;j<8;j++)B(x-0.311+0.08*j,y-0.32,0.188,x-0.271+0.08*j,y+0.321,0.201,gray);
  }
  bay();
}
