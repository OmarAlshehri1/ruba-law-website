from pathlib import Path
from PIL import Image
import numpy as np
np.int=int;np.float=float;np.bool=np.bool_
from scipy.ndimage import label,find_objects
from skimage.measure import find_contours,approximate_polygon
import json,hashlib,os,sys
root=Path(__file__).resolve().parents[1];out=root.parent/'ruba-law-phase-04-final-visual-review/logo';out.mkdir(parents=True,exist_ok=True)
source_arg=sys.argv[1] if len(sys.argv)>1 else (str(Path(os.environ['RUBA_ASSET_ROOT'])/'شركة ربى الازوري للمحاماة.PNG') if os.environ.get('RUBA_ASSET_ROOT') else None)
if not source_arg:raise SystemExit('Pass the original symbol path or set RUBA_ASSET_ROOT. Originals are read only.')
source=Path(source_arg)
im=Image.open(source).convert('RGBA');box=im.getbbox();pad=8;crop=(box[0]-pad,box[1]-pad,box[2]+pad,box[3]+pad);im=im.crop(crop);im.save(out/'original-crop.png',optimize=True)
a=np.array(im)[:,:,3];binary=a>127;labs,n=label(binary);objects=find_objects(labs);components=[]
for i,ob in enumerate(objects):
 area=int((labs==i+1).sum())
 if area<5:continue
 cs=find_contours((labs==i+1).astype(float),.5);paths=[]
 for contour in cs:
  points=approximate_polygon(contour,.35)
  paths.append('M'+'L'.join(f'{x+.5:.2f},{y+.5:.2f}' for y,x in points)+'Z')
 components.append({'area':area,'bounds':[[s.start,s.stop] for s in ob],'d':' '.join(paths)})
components.sort(key=lambda c: c['bounds'][0][0],reverse=True)
data={'width':im.width,'height':im.height,'paths':components}
(root/'src/content/brand-symbol.ts').write_text('// Exact alpha-contour trace of the supplied R symbol; no font glyph used.\nexport const brandSymbol = '+json.dumps(data,separators=(',',':'))+' as const;\n')
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {im.width} {im.height}" width="{im.width}" height="{im.height}"><path d="'+ ' '.join(c['d'] for c in components)+'" fill="white" fill-rule="evenodd"/></svg>'
(out/'traced-silhouette.svg').write_text(svg)
im.save(out/'original-crop.png');Image.fromarray((binary*255).astype('uint8')).save(out/'source-alpha-mask.png')
manifest={'source':str(source),'source_sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'crop':crop,'width':im.width,'height':im.height,'threshold':127,'simplification_tolerance_pixels':.35,'components':[{'area':c['area'],'bounds':c['bounds']} for c in components],'sourceCropSha256':hashlib.sha256((out/'original-crop.png').read_bytes()).hexdigest()}
(out/'trace-provenance.json').write_text(json.dumps(manifest,indent=2));print(manifest)
