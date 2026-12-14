import sharp from 'sharp';
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
const root=process.cwd(),out=path.resolve('../ruba-law-phase-04-final-visual-review/logo');
const svg=await readFile(out+'/traced-silhouette.svg');await sharp(svg).png().toFile(out+'/vector-alpha-mask.png');
const original=await sharp(out+'/source-alpha-mask.png').removeAlpha().greyscale().raw().toBuffer(),traced=await sharp(svg).ensureAlpha().extractChannel(3).raw().toBuffer();let intersection=0,union=0,different=0;
for(let i=0;i<original.length;i++){const a=original[i]>127,b=traced[i]>127;if(a&&b)intersection++;if(a||b)union++;if(a!==b)different++;}
await sharp(out+'/original-crop.png').resize({width:384}).webp({lossless:true,effort:6}).toFile(root+'/public/brand/ruba-symbol.webp');
const validation={sourceMaskThreshold:127,simplificationTolerancePx:.35,intersectionOverUnion:intersection/union,differentPixels:different,unionPixels:union,traceMatchesGeometry:intersection/union>.995};
if(!validation.traceMatchesGeometry)throw Error('Logo geometry validation failed');
await writeFile(out+'/geometry-validation.json',JSON.stringify(validation,null,2));
const provenance=JSON.parse(await readFile(out+'/trace-provenance.json','utf8'));delete provenance.symbol_sha256;provenance.sourceCropSha256=createHash('sha256').update(await readFile(out+'/original-crop.png')).digest('hex');await writeFile(out+'/trace-provenance.json',JSON.stringify(provenance,null,2));await writeFile(root+'/public/brand/symbol-provenance.json',JSON.stringify({...provenance,source:path.basename(provenance.source),validation,runtimeAsset:'ruba-symbol.webp',runtimeSha256:createHash('sha256').update(await readFile(root+'/public/brand/ruba-symbol.webp')).digest('hex'),processing:'Transparent original artwork cropped and scaled to 384px; lossless WebP, no recolouring. Contours traced at source crop resolution.'},null,2)+'\n');console.log(validation);
