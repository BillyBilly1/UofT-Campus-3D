// Maintain the R20 comparison keys, but do not reuse their old labels,
// coordinates, camera metadata, city orthophoto crops or map headings.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {local} from '../tools/collect.js';
function geographic(x, y) {
  const a = 444.1188778580719,
    b = 128.71377430210822,
    r = Math.hypot(a, b);
  const lon = (a * x - b * y) / r / 80660.77906857332 - 79.4031284576122;
  const lat = (b * x + a * y) / r / 111105.63493802775 + 43.6609264355332;
  const point = [+lon.toFixed(7), +lat.toFixed(7)];
  const [u, v] = local(...point);
  if (Math.hypot(x - u, y - v) > 0.02) throw Error('Incorrect geographic point');
  return point;
}
function mapLinks([x, y, z, u, v]) {
  const [lon, lat] = geographic(u, v),
    [east, north] = geographic(x, y);
  const heading =
    Math.round((Math.atan2((lon - east) * 80660.779, (lat - north) * 111105.635) * 180) / Math.PI + 360) % 360;
  const bounds = [lon - 24 / 80660.779, lat - 24 / 111105.635, lon + 24 / 80660.779, lat + 24 / 111105.635]
    .map((q) => q.toFixed(7))
    .join(',');
  return {
    map: 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lon,
    panorama:
      'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' +
      north +
      ',' +
      east +
      '&heading=' +
      heading +
      '&pitch=2&fov=75',
    city:
      'https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=' +
      bounds +
      '&bboxSR=4326&imageSR=3857&size=600,600&format=jpg&f=image',
  };
}
const base='qa/spadina-adversary/facades21',read=f=>JSON.parse(fs.readFileSync(base+'/'+f+'.json','utf8'));
const write=(f,r)=>fs.writeFileSync(base+'/'+f+'.json',JSON.stringify(r,null,2)+'\n');
const v=read('views').Campus;
for(const {id,view}of read('extra'))v[id]=view;
const old=read('../facades20/review'),keys=['key','index','label','originalGroup','cityBasis','cityOid','streetView','addressPoints','road','role','owner','source','map','city','panorama','target'];
const rows=old.map(t=>({...Object.fromEntries(keys.map(k=>[k,t[k]])),priorStatus:t.status,priorNote:t.note,ortho:'../west10/ortho/'+t.key+'.jpg',status:'等复审'}));
const units=read('extra-doors').filter(t=>t.span);
fs.mkdirSync(base+'/ortho',{recursive:true});
for(const t of units){
 const pose=v[t.face],x=pose[3],y=pose[4],name='ortho/'+t.key+'.jpg';
 const i=Math.floor((x-100)/300),j=Math.floor((y+400)/270),X=Math.round(7*(x-100-i*300+18)),Y=Math.round(7*(-400+j*270+288-y));
 const file=(process.env.ORTHO_DIR||'/tmp/spcity/ortho')+'/map-'+i+j+'.jpg';
 execFileSync('sips',['-c','252','252','--cropOffset',String(Y-126),String(X-126),'-s','formatOptions','95',file,'--out',base+'/'+name]);
 const updated={label:t.label,ortho:name,target:x.toFixed(2)+', '+y.toFixed(2),...mapLinks(pose)};
 const rec=rows.find(r=>r.key===t.key);
 if(rec)Object.assign(rec,updated);
 Object.assign(t,updated,{sourceTile:'map-'+i+j+'.jpg',cropOrigin:[X-126,Y-126]});
 console.log(t.key,t.label,t.target);
}
write('district',units);
write('capture/anchors',rows);
if(!fs.existsSync(base+'/review.json'))write('review',rows);
