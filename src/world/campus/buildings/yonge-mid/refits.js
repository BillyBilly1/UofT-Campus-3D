// Shop drawings in façade coordinates. Each column of the schedule describes
// one cut, not an address-derived random choice. Dimensions are estimated.
//          bay widths in tenths of a relative unit / entry reveal in cm /
//          base of fascia in cm / sill in cm / headlight treatment / finish / mounting.
// A and B denote two distinct spaces behind a single civic number. A porch
// in front of an upper or lower level is isolated from the retail glazing.
import {B,v,rod,face,X,Y,Z,panel,label,glazing,brass,bronze,iron,black,cream,lead,
  oak,pale,zinc,snow,ivory,cooler,warm,glowing,enamel,emitter,walls,pair} from './finishes.js';
const schedule=`
764 6633 43 291 28 plain zinc seam
762 342 12 267 37 plain dark plate
760 655 55 303 65 grid bronze ribs
758 465 85 318 41 reed coal edge
756 654 39 305 23 frost silver seam
754 26552 76 323 48 slat dark ribs
750 355553 38 312 34 bar silver tray
730A 5556555 47 387 31 plain pine seam
730B 7754 33 354 63 bar dark plate
728 455554 69 322 58 grid wine edge
720 45655 51 301 46 bar coal seam
718 544 61 291 69 reed wine tray
716 563 33 295 44 slat dark ribs
714 357 14 312 48 plain coal seam
712 546 38 322 32 frost silver tray
710 354 54 306 57 bar bronze edge
702 355653 68 326 33 grid dark seam
696 5555555 36 311 44 reed bronze seam
694 353 46 321 36 bar green plate
692 574 73 298 43 slat red edge
690 354 41 289 58 plain cream plate
688 553 53 288 43 grid bronze edge
686 353 57 312 38 frost silver tray
684 456 72 311 77 bar navy ribs
680 4566 35 299 63 plain silver plate
678 644 49 284 67 grid bronze edge
676 454 41 327 42 reed gold tray
674 356 68 309 43 bar white plate
672 553 53 315 63 plain dark tray
670 343 32 275 72 slat coal seam
668 455 72 319 42 reed pine edge
666 654 45 303 55 frost white plate
664 354 64 296 69 grid dark ribs
662 453 31 293 30 plain wine plate
660 466 52 269 48 bar silver edge
658 573 37 312 27 plain pink plate
656 343 68 328 41 reed cream tray
654 457 51 283 91 bar dark ribs
652 75 64 349 42 plain silver seam
650 57 43 314 81 grid bronze edge
648 564 33 287 29 plain white plate
646 454 78 324 66 reed bronze edge
644 367 32 274 52 frost silver plate
642 65 58 271 28 plain coal seam
640 75 42 285 71 slat pine edge
638 455 68 279 53 grid bronze ribs
636 64 37 292 36 bar navy tray
634 465 41 292 68 plain red plate
632 4535 55 301 59 reed dark tray
630 565 61 316 73 slat bronze ribs
628 46 38 272 56 bar red plate
626 343 76 321 35 plain cream edge
624 564 46 293 46 reed dark ribs
622 454 53 279 31 frost silver seam
620 365 64 308 56 bar cream tray
618 454 28 319 66 grid pine edge
616 563 87 309 41 grid bronze tray
614 354 59 328 59 reed pine ribs
610 5456 43 307 57 bar navy seam
608 5554 67 307 48 bar navy seam
604 457 72 312 77 slat dark plate
602 64 35 278 42 plain dark tray
600 543 54 296 53 frost bronze seam
598 74 28 309 29 bar gold plate
596 654 81 315 49 grid cream ribs
594 343 53 286 34 plain bronze edge
592 367 78 316 73 slat dark tray
590 354 44 303 61 bar wine plate
588 4554 33 295 29 frost silver seam
586 3456 67 325 36 grid bronze ribs
584 75 51 311 78 slat pine tray
582 363 38 291 63 bar wine plate
578 4545 57 314 82 grid dark edge
576 457 27 283 74 reed cream ribs
574 64 53 278 43 frost silver seam
570 5554 41 305 51 bar dark tray
568 343 32 284 24 plain silver plate
566 554 71 268 37 plain coal seam
564 647 108 263 34 plain dark edge
558A 4554 61 296 37 plain dark tray
558B 4556 51 369 25 bar silver seam
556 353 53 314 63 grid cream edge
552 45555 69 303 36 bar coal tray
550 674 42 358 29 plain dark ribs
548 454 71 293 63 grid bronze edge
546 467 32 322 73 bar bronze ribs
544 354 63 281 47 plain pine tray
542 654 59 339 85 grid bronze edge
540 456 55 313 34 frost silver seam
538 343 36 298 42 reed wine tray
534 45554 41 294 31 bar pine seam
530 4565 62 316 71 grid dark ribs
528 466 28 289 57 plain red plate
526 354 68 311 44 bar cream tray
524 563 72 308 37 reed bronze edge
522 356 49 319 78 slat dark ribs
520 453 58 328 57 grid silver tray
518 674 36 294 23 plain coal plate
516 455 39 307 44 frost dark ribs
514 343 54 321 72 bar green plate
512 563 42 279 33 slat red seam
510 367 79 324 67 grid bronze edge
508 353 87 302 81 reed wine tray
506 674 46 281 45 frost silver seam
504 466 55 315 38 bar white plate
502A 354 51 292 67 slat dark ribs
502 564 67 314 48 grid bronze edge
500 454 36 304 34 reed cream tray
496 55544 51 327 28 plain pine seam
494 4556554 83 402 67 grid bronze ribs
484 35556553 75 397 27 bar dark seam
480 4563 61 291 43 reed bronze edge
478 55545 48 292 67 plain navy plate
476 4445 25 273 53 grid dark edge
474 574 73 307 72 slat bronze ribs
472 353 44 301 47 bar red tray
470 4456 37 328 53 plain coal seam
460 455555554 72 312 39 grid silver seam
456 35555553 44 288 78 reed dark tray
452 354 31 305 59 slat red plate
450A 564 66 299 42 bar gold edge
450B 3555 38 322 71 frost bronze ribs
707 4554 71 318 67 grid pine tray
703 5556 45 301 36 plain silver seam
701 34543 52 291 73 slat bronze ribs
695 6654 63 286 53 bar red plate
691 367 79 317 82 reed bronze edge
689 564 28 325 62 plain coal tray
687 45 58 294 42 bar silver seam
685 354 39 316 47 grid dark edge
675 45645 72 363 52 bar bronze tray
673 4546 42 298 63 slat red plate
667 44556 67 332 78 grid navy ribs
665 3576 35 311 32 plain white seam
663 45555 49 309 45 bar wine tray
661 5 87 294 30 reed coal plate
659 354 41 287 33 plain silver tray
657 466 55 318 53 frost dark plate
655 5545 39 304 24 bar bronze seam
651 445544 86 321 48 grid wine tray
649 55544 58 327 82 reed bronze ribs
647 454 66 304 33 plain pine edge
645 64 37 296 58 bar red tray
641 5564 73 302 65 grid dark ribs
639 3665 52 317 76 slat bronze edge
637 455654 48 314 73 bar red tray
629 65 24 282 43 plain silver plate
627 456 52 313 27 reed green seam
625 74 61 299 47 frost dark edge
623 45565554 33 326 35 bar white tray
619 3546 79 315 41 grid bronze ribs
617 343 41 289 46 frost silver plate
615 574 73 308 61 reed dark edge
613 3545 58 353 82 bar bronze tray
611 457 47 342 51 plain coal plate
609 354 69 321 47 grid bronze ribs
607 64 36 348 42 reed cream seam
605 467 61 339 63 slat bronze plate
601 4556 51 334 28 plain dark seam
599 45554 87 314 67 grid dark edge
595 3546 41 301 56 reed silver tray
593 4456 63 326 48 bar white plate
591A 4556554 42 357 63 frost silver seam
591B 3565 78 369 46 grid bronze ribs
579 44564 31 319 27 plain pine seam
577 355654 59 311 32 bar silver tray
575 367 48 313 72 reed cream plate
573 4554 36 277 31 plain red seam
571 343 73 334 57 frost bronze edge
569 466 58 319 81 slat pine ribs
567 564 42 296 65 bar wine tray
565 454 67 317 44 grid dark plate
563 3556 35 331 54 plain silver seam
561 354 58 312 37 reed bronze edge
559A 4454 61 291 68 frost red seam
559B 55546 73 299 32 plain silver tray
555A 45555554 57 418 34 bar silver seam
555B 445554 69 382 54 grid wine tray
549 4555 28 307 23 plain pine seam
547 45545 64 367 41 bar bronze edge
543 35554 83 304 52 frost dark ribs
535 5554 31 301 49 bar silver plate
533 4565 58 319 31 plain bronze edge
531A 65 52 296 71 reed cream tray
531B 355 31 283 47 bar red plate
529 554 67 302 36 grid dark seam
527 4565 33 317 27 plain silver tray
517 455554 73 345 82 plain dark ribs
515 75 64 345 56 plain dark plate
513 5564 39 345 61 plain dark edge
511 4556 48 345 72 plain dark seam
509 4554 33 345 64 plain dark plate
505 55555 57 345 58 plain dark tray
503 5464 34 345 31 plain dark seam
501 455564 71 345 62 plain dark ribs
475A 4555554 62 391 66 grid dark edge
475B 345565543 83 389 29 plain bronze seam
475C 4555554 67 413 27 bar silver tray
475D 455555 49 378 53 reed dark ribs
471 4555554 36 393 54 plain orange plate
465A 35565553 74 423 32 bar silver seam
465B 455654 38 391 45 plain red tray`;
const drawings = new Map(schedule.split('\n').filter(Boolean).map(line=>{
  const [key,ratios,reveal,level,sill,lights,frame,mount]=line.split(' ');
  return [key,{ratios:[...ratios].map(Number),reveal:reveal*.01,level:level*.01,
    sill:sill*.01,lights,frame,mount}];
}));
const joined={
  730:['Dollarama','Bingz'],558:['Invictus','Galleria Express'],450:['Gold24','Tokyo Smoke'],
  591:['Dentistry',''],559:['Canna Cabana','Good Earth'],555:['Scotiabank','Tim Hortons'],
  531:['Egg Club','Churchs Chicken'],475:['Seoul Gamjatang','Courtyard','','Daon'],465:['','Shoppers Drug Mart']
};
export function drawing(f){
  const row=joined[f.id],key=row?f.id+'ABCD'[row.indexOf(f.name)]:String(f.id);
  const sheet=drawings.get(key);
  if(!sheet||sheet.ratios.length!==Number(f.entry[0]))throw new Error('Yonge shop drawing '+key+' '+f.name);
  return sheet;
}

function leaf(l,r,y,top,metal,right,brushed){
  const pull=right?r-.142:l+.142;
  for(const x of [l,r]) B(x-.036,y-.062,.199,x+.036,y+.033,top,metal);
  panel(l,r,y,.309,top-.068,glazing());
  B(l,y-.055,.199,r,y+.05,.334,metal);
  B(l,y-.065,top-.091,r,y+.054,top,metal);
  B(l+.05,y-.066,.224,r-.05,y-.055,.289,brushed);
  const kick=top>2.59?.87:1.15;
  for(const z of [kick,kick+.611])B(pull-.022,y-.145,z,pull+.022,y+.02,z+.035,brushed);
  rod(v(pull,y-.152,kick-.073),v(pull,y-.152,kick+.69),.019,brushed,6);
  // Short closer on the hinge side and a laminated notice on the opening leaf.
  const hinge=right?l+.181:r-.181;
  B(hinge-.113,y-.107,top-.112,hinge+.113,y-.033,top-.051,brushed);
  if(right&&top<2.54){
    const u=(l+r)*.5;
    panel(u-.111,u+.111,y-.013,1.478,1.757,cream);
    for(let j=0;j<5;j++)panel(u-.085,u+.062+.013*(j%3),y-.019,1.512+j*.042,1.521+j*.042,iron);
  }
}
function vestibule(l,r,m,d,z,metal,brushed,id) {
  // Narrow single leaves, a sidelight for wider stairs and double leaves for main lobbies.
  const twin=r-l>1.744,dx=Math.min((r-l)*.5-.027,twin?1.162:.573);
  const strike=twin?m:r-l>1.35?l+dx+.076:m;
  const a=strike-dx,b=strike+dx;
  for(const x of [l,r]) {
    face(v(x,.106,.199),Y.scale(d-.106),Z.scale(z-.199),glazing());
    B(x-.049,.022,.199,x+.049,d+.051,.278,metal);
    B(x-.051,.024,z-.093,x+.051,d+.057,z,metal);
  }
  for (const [x,t] of [[l,a],[b,r]]) if(t-x>.052)panel(x,t,d+.012,.208,z,glazing());
  B(l,.057,.183,r,d+.043,.213,pale);
  B(l,d-.037,.21,r,d+.041,.229,zinc);
  B(a+.065,d+.044,.201,b-.065,d+.706,.216,lead);
  if(twin){
    leaf(a,m-.037,d,z,metal,true,brushed);
    leaf(m+.037,b,d,z,metal,false,brushed);
  }else leaf(a,b,d,z,metal,true,brushed);
  B(l,.044,z,r,d+.061,z+.095,metal);
  B(m-.239,d*.47,z-.029,m+.239,d*.55,z,ivory);
  B(m-.211,.018,z-.022,m+.211,.103,z+.152,metal);
  label(String(id),m,.003,z+.004,.373,.105,metal===snow||metal===enamel.cream?black:snow);
}
function upperLights(l,r,z,cap,finish,sheet){
  if(cap<=z+.092)return;
  const dx=r-l;
  panel(l,r,.166,z,cap,glazing());
  B(l,.062,z-.046,r,.207,z+.023,finish);
  if(sheet.lights==='grid'||sheet.lights==='reed'){
    const count=Math.max(2,Math.round(dx/(sheet.lights==='grid'?.432:.239)));
    for(let i=1;i<count;i++) {
      const a=l+dx*i/count;
      B(a-.014,.098,z,a+.014,.191,cap,finish);
    }
    if(sheet.lights==='grid')B(l,.091,cap-.142,r,.178,cap-.117,finish);
  }
  if(sheet.lights==='slat')for(let k=cap-.09;k>z;k-=.113)B(l,.04,k,r,.173,k+.053,oak);
  if(sheet.lights==='frost')panel(l,r,.198,z,cap,cream);
  if(sheet.lights==='bar')B(l,.101,z+(cap-z)*.577,r,.204,z+(cap-z)*.577+.034,finish);
}
const tints={zinc,bronze,gold:brass,silver:zinc};
export function fit(f,w,h,room,base,entries){
  const spec=drawing(f), metal=tints[spec.frame]||enamel[spec.frame],
    brushed=metal===bronze||metal===brass?brass:zinc;
  // Isolate the shop volume from the office floors, even on the short mansards.
  const ceiling=Math.min(h,base+.291),d=room+.165;
  const light=f.display==='office'||f.display==='tech'||f.display==='salon'?cooler:
    ['dining','lounge','cake'].includes(f.display)?warm:ivory;
  const backing=f.display==='lounge'?bronze:f.display==='tech'?zinc:
    ['dining','bar'].includes(f.display)?walls.buff:spec.lights==='slat'?oak:pale;
  B(.055,.033,.126,w-.055,d,.199,pale);
  B(.055,.024,ceiling-.123,w-.055,d,h,cream);
  panel(.055,w-.055,d,.197,h,backing);
  B(.055,d-.123,.189,w-.055,d,.329,lead);
  for(const x of [.055,w-.055]) {
    if(!f.openRight||x<.1)face(v(x,.169,.193),Y.scale(room),Z.scale(h-.193),backing);
    B(x-.061,-.049,.187,x+.061,.297,base+.053,metal);
    B(x-.071,-.084,.187,x+.071,.269,spec.sill+.069,brushed);
    if(spec.mount==='ribs')for(const u of [-.039,.037])B(x+u-.012,-.074,spec.sill,x+u+.012,-.037,base,brushed);
  }
  const sections=[],unit=(w-.11)/spec.ratios.reduce((a,b)=>a+b,0);
  let l=.055;
  for(const [j,size] of spec.ratios.entries()){
    const r=l+size*unit,m=(r+l)*.5,entry=entries===j||entries?.includes?.(j);
    const z=Math.min(base-.183,2.26+spec.reveal*.493);
    sections.push({l,r,m,entry});
    if(j)B(l-.036,.023,.201,l+.036,.247,base,metal);
    if(entry){
      vestibule(l,r,m,spec.reveal,z,metal,brushed,f.id);
      upperLights(l,r,z+.106,base,metal,spec);
    }else{
      const s=spec.sill;
      B(l,.034,.197,r,.301,s,metal);
      B(l,-.029,s-.058,r,.244,s+.012,brushed);
      if(s>.433&&r-l>.59){
        panel(l+.081,r-.081,.02,.262,s-.083,spec.mount==='ribs'?oak:metal);
        for(const x of [l+.072,r-.072])B(x-.014,.003,.246,x+.014,.037,s-.081,brushed);
      }
      const cut=spec.lights==='plain'?base:z+.083;
      panel(l,r,.163,s,cut,glazing());
      if(spec.lights!=='plain')upperLights(l,r,cut,base,metal,spec);
      if(spec.lights==='frost'){
        panel(l,r,.156,s+.032,1.196,cream);
        for(let k=0;k<4;k++)panel(l,r,.154,1.218+k*.053,1.241+k*.053,pale);
      }
      if(spec.mount==='edge'&&r-l>1.44)for(const x of [l+.174,r-.174])B(x-.012,.094,s,x+.012,.174,cut,metal);
    }
    if(f.display!=='empty'){
      for(const t of [.28,.73])B(l+.132,d*t,ceiling-.156,r-.132,d*t+.063,ceiling-.118,light);
      if(j%4===0)emitter(v(m,1.389,ceiling-.344),Math.min(8,ceiling+1.86),50,light===cooler?0xd4edff:0xffdab3,2);
    }
    l=r;
  }
  return {sections,metal,brushed,spec,ceiling};
}
export function mounting(w,base,h,d,mat,cut) {
  const {metal,spec,brushed,sections}=cut;
  if(spec.mount==='seam')for(const {l} of sections.slice(1))
    B(l-.009,-d-.011,base+.036,l+.009,-d+.023,h-.041,metal);
  if(spec.mount==='plate'){
    for(const x of [.109,w-.109])for(const z of [base+.112,h-.123])
      rod(v(x,-d,z),v(x,-d-.029,z),.031,brushed,6);
    B(.176,-d-.028,base-.048,w-.165,-d+.073,base+.013,ivory);
  }
  if(spec.mount==='tray'||spec.mount==='edge'){
    const y=-d-(spec.mount==='tray'?.129:.042);
    for(const x of [.064,w-.064])B(x-.024,y,base-.018,x+.024,.082,h,metal);
    B(.021,y,h-.045,w-.021,.127,h+.036,brushed);
    if(spec.mount==='edge')B(.119,y,base+.063,w-.119,-d+.016,base+.082,brass);
    else for(const {m} of sections)B(m-.132,y+.021,h-.063,m+.132,-d,h-.041,glowing);
  }
  if(spec.mount==='ribs'){
    const n=Math.round(w/.132);
    for(let i=0;i<n;i++) {
      const a=.059+(w-.118)*(i+.5)/n;
      B(a-.023,-d-.013,base+.028,a+.023,-d+.026,h-.036,mat);
    }
    for(const {m} of sections.filter((_,k)=>k%2===0)){
      rod(v(m,-d,h+.007),v(m,-d-.353,h+.143),.022,metal,5);
      rod(v(m,-d-.398,h+.026),v(m,-d-.353,h+.176),.094,metal,7,.052);
      rod(v(m,-d-.398,h+.017),v(m,-d-.398,h+.036),.081,ivory,7);
    }
  }
}
