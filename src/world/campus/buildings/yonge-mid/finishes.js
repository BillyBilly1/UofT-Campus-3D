import { channel } from '../yonge-letters.js';
// Colour and mounting materials are estimates from street-facing views.
// Brick and limestone use the Campus procedural masonry finish.
import {M,sign,snow,black,brass,glowing} from '../bloor-mink/fittings.js';
export * from '../bloor-mink/fittings.js';
export const walls={
  russet:new M(0x893f31,.0215), oxide:new M(0xa44e34,.0215),
  pink:new M(0xc88d80,.0215), coal:new M(0x39363a,.0215),
  soot:new M(0x4e5153,.0215), umber:new M(0x5c4136,.0215),
  sand:new M(0xbc9e72,.0215), rose:new M(0xac4a40,.0215),
  buff:new M(0xa37c56,.0215), putty:new M(0xa79e8d,.0216),
  stone:new M(0x8d8580,.0216), white:new M(0xded8cf,.0216),
  cream:new M(0xd5c3ad,.0215)
};
export const enamel={
  cream:new M(0xf2e6d5,.312),dark:black,white:snow,bronze:new M(0x543627,.45),
  red:new M(0xbd1920,.28),amber:new M(0xf8b341,.31),pine:new M(0x154335,.34),
  green:new M(0x178866,.28),wine:new M(0x732033,.34),silver:new M(0xa8aeb0,.455),
  orange:new M(0xe87026,.32),pink:new M(0xe8a8af,.28),purple:new M(0x783e67,.31),
  gold:new M(0xf6bd2c,.36),navy:new M(0x113c69,.35),coal:new M(0x262739,.42),
};
export const cooler=new M(0xd7efff,1.422),saffron=new M(0xffca6a,1.61),
  warm=new M(0xffcda2,1.24), cherry=new M(0xe83e29,1.375), ivory=new M(0xfff8eb,1.26);
export function label(name,x,y,z,width,height,paint=glowing,slant=0) {
  const txt=name.toUpperCase().replace(/[^A-Z0-9. ]/g,'');
  if(channel(name,x,y,z,width,height,paint,slant))return;
  if(txt)sign(txt,x,y,z,Math.min(width,height*txt.length*.94),height,paint,slant);
}
