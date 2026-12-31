import fs from 'node:fs';
import {axisAt, junctions} from '../src/simulation/campus/bloor-road.js';
const out=process.env.EVIDENCE;
const round=v=>Math.round(v*100)/100;
const views=[
  ['bloor-east',1653,-1,153,14],['yonge',1569,-5,146,30],['one-east',1544,6,-40,26],
  ['one-west',1570,4,-151,31],['hudson',1572,-5,61,22],['holts',1423,-7,124,14],
  ['bay',1315,1,21,19],['manulife',1337,6,-49,20],['bellair',1207,-4,87,8],
  ['gucci',1047,-6,61,10],['church',944,-5,61,14],['hyatt',930,-5,125,20],
  ['crystal',865,7,-102,15],['exhibit',815,-6,68,16],['gateway',795,6,-87,7],
  ['conservatory',748,6,-89,11],['stadium',617,6,-116,6],['bedford',678,-4,144,16],
  ['george',470,-6,137,10],['bata',441,6,-135,12],['huron',311,4,141,18],
  ['spadina',110,-4,32,17],['tartu',202,-6,64,16],['annex',-89,1,27,6],
  ['brunswick',-195,-4,38,9],['hotdocs',-438,-6,68,7],['bathurst',-506,4,-41,9],
  ['uts',249,5,-83,12],['munk',549,5,-105,11],['fox',371,-5,89,8],
  ['b-streets',-502,-60,-34,14],['west-arcade',-259,-4,92,5],['jcc',94,5,-96,10],
  ['victory',-273.64,-.3,61,10],['station-east',124,49,58,7],['mosaic',116,6,-106,20],
  ['rom-works',874,5,-94,6],['varsity-east',667,3,-145,8],['tims',642,-6,75,6],
  ['shoppers',721,-4,92,7],['sonesta',762,-4,107,8],['museum-house',818,-4,97,6],
  ['mcd',852,-7,39,6],['hyatt-wall',902,-6,90,11],['harry',1234,-6,53,9],
  ['rbc',1557,-4,48,8],['eataly',1378.38,3,-90,9],['nike',1624,6,-94,7],
  ['east-side',1550,-38,-21,9],['holts-front',1405,-6,90,6],['one-tower',1584,1,-158,71],
  ['east-office',1571,-4,65,27],['one-balconies',1544,7,-26,47],['holy-stone',953,-3,79,12],
  ['three-banks',1565,-6,135,7],['uptown',1548,1,-88,9],['eataly-night',1378.38,3,-90,9,2],
  ['west-end',-595,0,9,4],['yonge-north',1556,2,90,5],['yonge-ne',1572,-5,61,4],
  ['seekers',-267.82,-4.65,-90,2],['seekers-steps',-266.87,-8.51,-129,-18],
  ['lees',-355,2,-90,15],['bmv',-135.6,1.2,-90,15],['trinity',-33,1,-90,21],
  ['bathurst-station',-492,84.65,0,4],['mirvish',-512,1,-112,26],
  ['cinema',-425.4,-3.4,90,18],['mansion',-122,-1,91,11]
];
export async function capture({send,evaluate,delay,rss,peak}){
  if(process.argv.includes('--yonge')){
    const {audit}=await import('./yonge-camera.mjs');
    return audit({send,evaluate,out});
  }
  const index=[];
  async function photo(key,x,dy,yaw,pitch,period=0,eye=1.655){
    const y=axisAt(x)+dy;
    let pose;
    for(const delta of [0,.8,-.8,1.9,-1.9,3.3,-3.3]){
      pose=await evaluate('field.land('+[x+delta,y,yaw,pitch,period,eye].join(',')+')');
      if(pose)break;
    }
    if(!pose)throw Error('No walkable position: '+key);
    if(Math.hypot(x-pose[0],y-pose[1])>6)throw Error('Unexpected camera drift '+JSON.stringify(pose));
    const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:90});
    fs.writeFileSync(out+'/'+key+'.jpg',Buffer.from(data,'base64'));
    index.push({key,x,y,pose,period,rain:key.startsWith('rain-')});
    fs.writeFileSync(out+'/views.json',JSON.stringify(index,null,1));
    console.log(index.length,key,pose.map(round));
  }
  // Supplemental survey angles, kept out of the comparable ground-level set.
  if(process.argv.includes('--roofs')||process.argv.includes('--attics')){
    const shots=process.argv.includes('--attics')?[
      ['brunswick-334-gap',-190.41,754.651,111,-6,10.557],
      ['brunswick-334-steep',-190.41,754.651,113,-31,14.676],
      ['brunswick-332-rake',-191.605,752.974,105,-4,9.267],
      ['brunswick-332-sash',-190.962,754.571,125,12,8.018],
      ['brunswick-334-sash',-191.762,752.849,101,-13,11.658],
      ['brunswick-334-scale',-192.51,752.734,99,-19,13.523],
      ['brunswick-324-edge',-188.27,725.853,156,7,8.017],
      ['brunswick-324-crest',-188.684,727.622,168,4,8.317],
      ['brunswick-328-e',-180.62,742.55,175,-36,21.66],
      ['brunswick-328-bay',-190.77,740.19,-177,-5,8.091],
      ['brunswick-328-porch',-190.47,742.011,155,-10,5.187],
      ['brunswick-330-a',-190.014,747.271,161,-22,11.778],
      ['brunswick-332-e',-184.651,754.602,149,-48,22.178],
      ['brunswick-332-s',-191.533,748.641,109,-14,11.144],
      ['brunswick-332-roof',-188.266,754.436,137,-47,15.916],
      ['brunswick-332-gable',-188.608,754.396,141,4,8.854],
      ['brunswick-334-tip',-180.121,754.496,153,-35,20.59],
      ['brunswick-334-hip',-193.291,751.887,114,-30,16.008],
      ['brunswick-334-far',-199.46,751.061,69,-31,14.006],
      ['annex-296-drain',-206.86,579.17,-153,-17,3.448]
    ]:[
      ['woojoo-pair',50.154,620.451,-130,1,9.094],
      ['woojoo-arc',49.217,620.609,-120,26,5.821],
      ['woojoo-cap',51.312,622.116,-129,-15,13.621],
      ['woojoo-bay',47.554,619.729,-106,16,5.398],
      ['woojoo-frontage',52.751,625.584,-121,20,2.102],
      ['woojoo-417',50.959,617.452,-89,8,1.655],
      ['woojoo-landing',50.959,616.626,-91,-6,1.655],
      ['woojoo-reverse',50.959,617.133,94,-34,1.655],
      ['alley-back',-222.17,579.18,0,1,1.655],
      ['alley-park',-202.644,579.18,-76,-26,7.21],
      ['brunswick-324-s',-185.474,721.929,138,22,3.622],
      ['brunswick-324-n',-184.654,735.372,-144,18,5.933],
      ['brunswick-324-tip',-184.733,726.62,158,-14,13.825],
      ['brunswick-328-top',-183.853,740.691,152,-14,14.892],
      ['brunswick-332-cap',-185.031,754.536,157,-16,13.841],
      ['brunswick-332-d',-184.74,749.89,127,13,5.831],
      ['brunswick-line',-179.614,720.443,127,-16,17.001],
      ['bathurst-return',-489.15,628.34,-42,-23,14.657],
      ['bathurst-crown',-494.516,599.56,1,-15,13.74],
      ['bathurst-lip',-487.775,613.445,-57,-14,12.321],
      ['pub-seats',-396.47,615.129,-144,-21,5.713],
      ['east-fold',1641.637,632.447,40,2,5.721]
    ];
    const filter=process.env.SHOTS?.split(',');
    for(const [k,x,y,yaw,pitch,eye]of shots)
      if(!filter||filter.includes(k))await photo(k,x,y-axisAt(x),yaw,pitch,0,eye);
    return;
  }
  if(process.argv.includes('--foot')){
    const {walkBoth}=await import('./bloor-sidewalk.mjs');
    return walkBoth({send,evaluate,out});
  }
  if(process.argv.includes('--drive')) {
    const {driveRoute}=await import('./bloor-drive.mjs');
    return driveRoute({send,evaluate,out});
  }
  if(process.argv.includes('--meter')) {
    const {meter}=await import('./bloor-meter.mjs');
    return meter({send,evaluate,delay,rss,peak,out});
  }
  if(process.argv.includes('--fronts')||process.argv.includes('--close')){
    const {streetViews,closerViews}=await import('./bloor-fronts.mjs');
    const filter=process.env.SHOTS?.split(',');
    for(const spec of process.argv.includes('--close')?closerViews():streetViews()){
      if(filter&&!filter.includes(spec[0]))continue;
      try{await photo(...spec)}catch(e){
        if(!e.message.startsWith('No walkable position:'))throw e;
        const [key,x,dy,yaw,pitch,period,eye]=spec;
        console.log('alternate setback',key);
        await photo(key,x,dy*.74,yaw,pitch,period,eye);
      }
    }
  }else if(process.argv.includes('--returns')){
    for(const {x,south,north} of junctions) {
      for(const s of [1,-1])if(s>0?north:south)
        await photo('arm-'+(s>0?'north':'south')+'-'+Math.round(x),x,-s*3.9,s*90,3);
    }
    for(const spec of [
      ['bathurst-south',-498.4,-78,-87,4],['victory-front',-268.12,2.61,91,15],['victory-side',-277.3,14.31,-20,15],['walmer-bend',-9.4,21.64,108,1],['walmer-road',-18.29,46,106,2],['bathurst-cross',-492.4,-139,-107,3],['lot259',55,40.6,30,2],['carpark-sign',58.89,3.4,93,6],
      ['shop386',-126.09,3.81,86,12],['shop425',26.1,-2.95,-93,6],['shop494',-383.4,3.69,66,13],['shop580',-584.74,2.65,68,8],
      ['shop350',56,2.81,87,13],['shop360',26,-5.17,86,9],['shop11',1501.75,1,-92,8],
      ['shop524',-465.52,-1.12,88,7],['shop512',-443.21,-.35,90,8],['shop208',805,-.69,82,7],
      ['eataly-near',1378.48,-8.86,-90,26,2],['eataly-dusk',1380.04,-7,-102,21,1],
      ['mcd-door',849.95,2,70,8],['seekers-entry',-268.14,-6.06,-85,4],
      ['seekers-night',-268.76,-6.09,-82,5,2],['mink-evening',1050.3,-6.58,-18,9,1],
    ])await photo(...spec);
    const wet=await evaluate(`(()=>{
      const button=document.getElementById('rain');
      if(button.getAttribute('aria-pressed')!=='true')button.click();
      return button.getAttribute('aria-pressed');
    })()`);
    if(wet!=='true')throw Error('Rain setting did not engage');
    await delay(1800);
    for (const args of [
      ['rain-east',1653,-1.36,153,4],['rain-eataly',1380.04,-7,-102,8,1],
      ['rain-rom',875,-.6,-125,9,2],['rain-spadina',96,2.14,3,4],
      ['rain-victory',-273.64,-.3,61,7,1],['rain-cinema',-424.7,-3,107,8,2],
    ])await photo(...args);
  }else if(process.argv.includes('--transect')){
    const intervals=Math.ceil((1655.91+595.7)/25);
    for(const side of [1,-1]){
      for(let k=0;k<=intervals;k++){
        const i=side>0?intervals-k:k;
        const x=-595.7+i*(1655.91+595.7)/intervals;
        await photo((side>0?'N':'S')+String(i).padStart(3,'0'),x,-side*2.95,side>0?97:-83,10);
      }
    }
  }else if(process.argv.includes('--pilot')){
    for(const id of ['yonge','one-east','hudson','holts','george','bathurst','crystal'])await photo(...views.find(v=>v[0]===id));
  }else{
    const filter=process.env.SHOTS?.split(',');
    for(const p of views)if(!filter||filter.includes(p[0]))await photo(...p);
    if(!filter) {
      for(const {x} of junctions)await photo('junction'+Math.round(x),x-15,-3,12,4);
      for(const k of ['hotdocs','yonge','annex','bay','gucci','church','george','conservatory','crystal','spadina'])
        for(const t of [1,2])await photo(k+'-'+t,...views.find(v=>v[0]===k).slice(1),t);
    }
  }
}
