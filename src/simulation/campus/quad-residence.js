// Shared threshold dimensions for Woodsworth. The normal points out
// of the building. Distances through the wall have negative sign.
function door(a,b,u,width,depth,z=.184){
  const k=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const c=(b[0]-a[0])/k,s=(b[1]-a[1])/k;
  return {a,b,u,width,depth,z,c,s,x:a[0]+u*c,y:a[1]+u*s};
}
export const residenceDoors={
  residence:door([477.48,610.44],[495.807,610.451],9.668,2.179,.978),
  east:door([510.213,610.459],[531.6,610.469],4.682,2.076,.85),
  cafe:door([495.809,610.509],[510.21,610.509],11.587,1.673,.304,.206),
  eastCourt:door([517.01,564.32],[516.99,596.16],25.418,2.119,.741),
  hallCourt:door([500.04,586.48],[491.64,586.48],2.776,2.14,.772),
  westCourt:door([491.64,586.48],[491.65,564.32],8.186,2.074,.807,.622),
  commerce:door([480.74,564.32],[480.74,572.71],6.926,2.081,.828,.622),
};
const doors=Object.values(residenceDoors);
export const ramp125={x:475.089,u:476.967,y:572.57,t:580.379,foot:.184,head:.622};
export const commerceSteps={x:477.429,u:480.591,y:569.049,t:570.09,count:3};
export const courtSteps={x:492.533,u:493.58,y:576.954,t:579.598,count:3};
function doorGrade(x,y){
  for(const p of doors){
    const u=(x-p.x)*p.c+(y-p.y)*p.s,d=(y-p.y)*p.c-(x-p.x)*p.s;
    if(Math.abs(u)>p.width/2+.224||d< -p.depth-.25||d>(p.z>.5?.849:1.238))continue;
    if(d<=-p.depth+.229||d<.194&&Math.abs(u)>p.width/2-.217)return -1;
    return p.z;
  }
  return null;
}
export function residenceLevel(x,y){
  if(x<469.2||x>532.143||y<563.872||y>616.578)return null;
  if(y>609.14||y<597.6&&x>480.15&&x<517.96){
    const h=doorGrade(x,y);
    if(h!==null)return h;
  }
  if(y>=609.624){
    if(x>=477.27&&x<531.818&&y<=610.59)return -1;
    if(y>=610.6&&y<616.462&&x>=477.252&&x<=531.713){
      // Keep café tables and pre-existing Bloor tree pits solid.
      if(x>495.793&&x<510.266)return null;
      if(Math.hypot(x-513.84,y-614.599)<.46||Math.hypot(x-522.01,y-615.04)<.52)return -1;
      return .183;
    }
  }
  if(x>469.469&&x<=480.794&&y>=564.44&&y<=610.628){
    const r=ramp125,s=commerceSteps;
    if(y>=s.t&&y<=r.y&&x>=r.x&&x<480.779){
      if(x<r.x+.173||y<s.t+.112&&x<s.x)return -1;
      return r.head;
    }
    if(y>s.y&&y<s.t&&x>=s.x-.096&&x<=s.u+.097){
      if(x<s.x+.127||x>s.u-.127)return -1;
      return r.foot+(r.head-r.foot)/3*Math.min(3,1+Math.floor((y-s.y)*3/(s.t-s.y)));
    }
    if(x>=r.x-.09&&x<=r.u+.114&&y>r.y&&y<=r.t){
      if(x<r.x+.165||x>r.u-.164)return -1;
      return r.head-(r.head-r.foot)*(y-r.y)/(r.t-r.y);
    }
    if((x>470.216&&x<471.211&&y>592.886&&y<607.052)||
       (x>470.312&&x<471.255&&y>575.175&&y<591.237)||
       (x>470.271&&x<471.43&&y>573.717&&y<574.614))return -1;
    if(x>474.966&&x<477.506&&y>580.922&&y<598.43)return -1;
    if(x>474.939&&x<476.582&&y>595.298&&y<596.931)return -1;
    if(x>477.281&&y>572.535||x>480.481&&y<572.71)return -1;
    if(x>=469.801&&x<477.286&&y>=564.618)return .184;
    if(x>=477.18&&x<480.469&&y<569.054)return .184;
  }
  if(x>491.508&&x<=493.722&&y>=576.777&&y<=579.783){
    const s=courtSteps;
    if(y<s.y+.164||y>s.t-.161)return -1;
    if(x<=s.x)return .622;
    if(x<=s.u)return .184+.146*Math.min(3,1+Math.floor((s.u-x)*3/(s.u-s.x)));
    return .184;
  }
  if(x>491.524&&x<517.243&&y>=564.385&&y<596.23){
    if(x>516.777||x<491.867||y>586.269&&x<500.272||y>595.946)return -1;
    if(x>=494.146&&x<=495.348&&y>=570.986&&y<=576.81)return -1;
    if(x>=500.102&&x<=501.882&&y>=566.012&&y<=567.066)return -1;
    if(x>=497.503&&x<=498.477&&y>=566.99&&y<=568.854)return -1;
    if(x>=499.481&&x<=501.406&&y>=569.877&&y<=570.829)return -1;
    // Defer courtyard trees to the district's actual trunk colliders.
  }
  return null;
}
