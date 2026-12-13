/* Optional cartographic preprocessing. Reads Natural Earth SR_LR and OB_LR,
 * two equirectangular grids with cells 1/45° wide. No thematic points,
 * routes or political boundaries enter the relief layer. See README.
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const files = process.argv.slice(2);

async function grid(file) {
  const src = sharp(file);
  const {width, height} = await src.metadata();
  if (width !== 16200 || height !== 8100) throw new Error('Expected a 45 cells/degree grid');
  return src.greyscale().raw().toBuffer();
}

function frame(id) {
  const opening = id === 'opening';
  const svg = fs.readFileSync(path.join(root,'src',opening?'opening-map.svg':'reference-maps.svg'),'utf8');
  const el = svg.match(opening ? /<svg [^>]*>/ : new RegExp('<g data-frame="'+id+'"[^>]*>'))[0];
  const attr = key => Number(el.match(new RegExp('data-'+key+'="([0-9.-]+)"'))[1]);
  const [w,h] = opening ? el.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number) : [900,attr('height')];
  const xStep = (attr('east')-attr('west'))/w;
  const yStep = xStep * Math.cos(attr('parallel') * Math.PI / 180);
  // The East Asia SVG extends beyond the central viewport in wide windows.
  const extra = id==='east' ? 395 : 0;
  return {west:attr('west')-extra*xStep, north:attr('north'), width:w+2*extra, height:h, xStep, yStep};
}

async function render(id, land, ocean) {
  const box = frame(id);
  const {north,west,xStep,yStep} = box;
  const width = Math.round(box.width * (id==='east'?1.6:2.4));
  const height = Math.round(width * box.height / box.width);
  // Oversample before downscaling to retain ridges and shelf structure.
  const cols=width*2, rows=height*2;
  const out=Buffer.alloc(cols*rows*3);
  const xCols=Array.from({length:cols},(_,x)=>Math.floor((west+180+(x+.5)*box.width*xStep/cols)*45)%16200);
  for(let y=0;y<rows;y++){
    const lat=north-(y+.5)*box.height*yStep/rows;
    const row=Math.floor((90-lat)*45)*16200;
    for(let x=0;x<cols;x++){
      const idx=row+xCols[x], pos=(y*cols+x)*3;
      // OB has a flat tint on land. The land grid has a flat tint at sea.
      const elevation=land[idx], depth=ocean[idx];
      const sea=elevation===206 && depth!==176;
      const d=sea?Math.max(-71,Math.min(41,(depth-158)*1.2)):Math.min(53,Math.max(-145,elevation-205));
      const rgb=sea ? [182+1.5*d,207+d,210+.82*d] : [239+.84*d,232+.83*d,211+.82*d];
      for(let ch=0;ch<3;ch++)out[pos+ch]=Math.max(0,Math.min(255,Math.round(rgb[ch])));
    }
  }
  await sharp(out,{raw:{width:cols,height:rows,channels:3}}).resize(width,height)
    .webp({quality:84,effort:5}).toFile(path.join(root,'assets',id+'-relief.webp'));
}

(async()=>{
  if(files.length!==2) throw new Error('Supply SR_LR.tif and OB_LR.tif');
  const [land,ocean]=await Promise.all(files.map(grid));
  for(const id of ['opening','east','world']) await render(id,land,ocean);
})().catch(e=>{console.error(e);process.exitCode=1;});
