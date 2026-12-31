// A planned camera is not an observation. Validate the image, selected
// rendering backend, actual view, loaded world and mode before counting it.
import {createHash} from 'node:crypto';
export const checksum=data=>createHash('sha256').update(data).digest('hex');
export const airborne=([name,q])=>/^(top|angle|cell|fpv)-|^edge-\d+-(top|angle|fpv)-|-(top|ob|angle|fpv|overhead)$/.test(name) ||
  (!/^walk-|^edge-\d+-walk-|-(walk|pedestrian)$/.test(name) && q[2]>=9);
export const compare=(a,b)=>Number(airborne(a))-Number(airborne(b)) ||
  Math.floor(a[1][1]/64)-Math.floor(b[1][1]/64) || Math.floor(a[1][0]/64)-Math.floor(b[1][0]/64);
export function dimensions(bytes){
  if(bytes.length<12||bytes.readUInt16BE(0)!==0xffd8||bytes.readUInt16BE(bytes.length-2)!==0xffd9)return null;
  for(let i=2;i+10<bytes.length;){
    if(bytes[i]!==255)return null;
    if(bytes[i+1]===255){i++;continue;}
    const tag=bytes[i+1],len=bytes.readUInt16BE(i+2);
    if(len<2||i+2+len>bytes.length)return null;
    if([0xc0,0xc1,0xc2].includes(tag))return len<8?null:[bytes.readUInt16BE(i+7),bytes.readUInt16BE(i+5)];
    if(tag===0xda)return null;
    i+=2+len;
  }
  return null;
}
export function cameraStatus(row,view,settings,image){
  if(!row||!view)return 'missing';
  if(row.world!==settings.id||row.zone!==settings.zone)return 'world';
  if(settings.webgl?!/^WebGL ?2/.test(row.backend):row.backend!=='WebGPU')return 'backend';
  if(row.flight!==airborne([row.name,view]))return 'flight';
  if(JSON.stringify(row.view)!==JSON.stringify(view))return 'view';
  const [x,y,z,a,b,c]=view;
  const pose=[x,y,z,Math.atan2(b-y,a-x)*180/Math.PI,Math.atan2(c-z,Math.hypot(a-x,b-y))*180/Math.PI];
  if(row.actual?.length!==5||row.eye?.length!==3||
    !row.actual.every((p,i)=>Number.isFinite(p)&&Math.abs(p-pose[i])<.002)||
    !row.eye.every((p,i)=>Number.isFinite(p)&&Math.abs(p-pose[i])<.11))return 'pose';
  const period=view[6]??0;
  if(!Number.isInteger(period)||period<0||period>2||
    ![['Day','日间'],['Sunset','斜阳'],['Night','夜间']][period].includes(row.period))return 'light';
  if(![row.frames,row.settled].every(Number.isSafeInteger)||row.settled>row.frames)return 'streaming';
  if(!(row.frames>=(settings.sweep?5:10)&&row.settled>=(settings.sweep?3:6)))return 'streaming';
  if(!image||row.bytes!==image.length||image.length<=(settings.sweep?1500:12000))return 'file';
  const d=dimensions(image);
  if(!d||d[0]!== (settings.sweep?752:1694)||d[1]!== (settings.sweep?424:935))return 'jpeg';
  // Browser captures are checksummed before being written. Legacy journals
  // lack this field, but cannot contain a long zero-filled JPEG scan.
  if(settings.linked||row.sha256){
    if(row.sha256!==checksum(image))return 'checksum';
  }else if(image.includes(Buffer.alloc(256)))return 'scan';
  return 'ok';
}
