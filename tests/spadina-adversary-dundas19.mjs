// Reconstruct the axes in world coordinates from measured ring stations.
// Both the photographed approach and the point of contact use Campus.
import {rowDoors,rowLots} from '../src/world/chinatown/spadina-south/market-row-site.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import fs from 'node:fs';
const root=process.env.EVIDENCE||'qa/spadina-adversary/facades19',dir=root+'/dundas/';
fs.mkdirSync(dir,{recursive:true});
const expanded=+root.slice(-2)>=20;
const views=JSON.parse(fs.readFileSync(root+'/more.json')).filter(v=>v.id.startsWith('south19-h140667-')||expanded&&/^south20-h140667-(149|151)-(face|door)$/.test(v.id));
const doors=Object.values(rowDoors).map(q=>{
 const {no,id,k,u,d,w,n,rise,tread,pad,half}=q;
 const ring=rowLots.find(t=>t[0]===id)[2],[x,y]=ring[k],[X,Y]=ring[(k+1)%ring.length];
 const l=Math.hypot(X-x,Y-y),nx=(Y-y)/l,ny=(x-X)/l,px=x-ny*u-d*nx,py=y+nx*u-d*ny;
 if(Math.hypot(px-q.x,py-q.y)>.001)throw Error('stale '+id+' '+no+' '+(px-q.x)+' '+(py-q.y));
 const positions=views.filter(t=>new RegExp('^south(?:19|20)-h140667-'+no+'-(face|door)$').test(t.id));
 if(!positions.length||positions.some(t=>Math.hypot(t.view[3]-east-px,t.view[4]-north-py)>.001))throw Error('missing '+no);
 return {key:'d'+id+'-'+no,id,no,x:px+east,y:py+north,nx,ny,depth:d,width:w,half,stairs:n?[n,rise,tread,pad]:null,views:positions.map(t=>t.id)};
});
if(doors.length!==(expanded?27:25)||views.length!==(expanded?60:56))throw Error('Unexpected register size');
fs.writeFileSync(dir+'doors.json',JSON.stringify(doors,null,2)+'\n');
console.log(doors.filter(t=>t.views.length===1).map(t=>t.key));
