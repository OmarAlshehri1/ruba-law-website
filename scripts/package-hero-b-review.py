"""Create the focused, local-only Phase 01B review and verified ZIP."""
from pathlib import Path
import hashlib
import html
import json
import shutil
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT.parent / 'ruba-law-phase-01b-visual-review'
ARCHIVE = ROOT.parent / 'ruba-law-phase-01b-visual-review.zip'


def main():
    matrix = json.loads((BASE/'evidence/visual-matrix.json').read_text())
    assert len(matrix) == 10
    assert all(not x['errors'] and not x['missingImages'] and x['scrollWidth'] <= x['width'] and x['variant'] == 'b' for x in matrix)
    results = json.loads((BASE/'evidence/playwright-results.json').read_text())
    assert results['stats']['unexpected'] == 0 and results['stats']['expected'] == 32
    shutil.copy2(ROOT/'docs/09-phase-01b-hero-b-refinement.md', BASE/'report.md')
    shutil.copy2(ROOT/'public/concepts/cinematic-library/sources.json', BASE/'evidence/image-provenance.json')
    shutil.copy2(ROOT/'public/ASSET-PROVENANCE.md', BASE/'asset-provenance.md')
    old = ROOT.parent/'ruba-law-phase-01-visual-review/screenshots'
    (BASE/'before').mkdir(exist_ok=True)
    for locale in ['ar','en']:
        for width in [1440,1280,768,390,360]:
            name = f'{locale}-hero-b-{width}-hero.png'
            if not (BASE/'before'/name).exists():
                shutil.copy2(old/name, BASE/'before'/name)
    videos = []
    for locale,width in [('ar',1440),('en',390)]:
        name=f'{locale}-hero-b-{width}-browsing'
        source=BASE/'recordings'/f'{name}.webm'
        target=source.with_suffix('.mp4')
        assert source.stat().st_size > 1000
        if not target.exists() or source.stat().st_mtime > target.stat().st_mtime:
            subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(source),'-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',str(target)],check=True)
        metadata=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size','-of','json',str(target)],capture_output=True,text=True,check=True).stdout)['format']
        videos.append({'file':str(target.relative_to(BASE)),'sourceFile':str(source.relative_to(BASE)),'locale':locale,'width':width,'duration':float(metadata['duration']),'bytes':int(metadata['size'])})
    (BASE/'evidence/recordings.json').write_text(json.dumps(videos,indent=2))
    git=subprocess.run(['git','log','-3','--oneline'],cwd=ROOT,capture_output=True,text=True,check=True).stdout
    status=subprocess.run(['git','status','--short','--branch'],cwd=ROOT,capture_output=True,text=True,check=True).stdout
    (BASE/'evidence/git-state.txt').write_text(status+'\n'+git)
    css='''*{box-sizing:border-box}body{margin:0;background:#F4F0E7;color:#171715;font:16px/1.6 system-ui,sans-serif}main{max-width:1400px;margin:auto;padding:40px}h1{font:clamp(38px,5vw,64px)/1.1 Georgia,serif;max-width:900px}h2{font:32px/1.2 Georgia,serif}h3{font-size:19px}header,section{padding:25px 0 45px;border-bottom:1px solid #C5BCAB}a{color:#735922}.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0}img{display:block;width:100%;height:auto;max-height:720px;object-fit:contain;object-position:top}figcaption,.small{font-size:13px;color:#5e574b;margin-top:12px}.controls{display:flex;gap:24px;padding:18px 0}label{display:grid;gap:6px;font-size:13px}select{padding:10px;font:inherit;color:#171715;background:#fffaf1;border:1px solid #ad9c7e}.note{background:#e5dfd2;padding:22px;border-left:4px solid #735922}video{display:block;width:100%;max-height:650px;background:#171715}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:12px;border-bottom:1px solid #C5BCAB}details{padding:20px 0}summary{cursor:pointer}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.7 monospace}@media(max-width:700px){main{padding:22px}.grid{grid-template-columns:1fr}.controls{flex-wrap:wrap}table{font-size:12px}}'''
    page=f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ruba Law — Phase 01B Hero B Review</title><style>{css}</style><main>'
    page+='''<header><p>VelonWeb · Omar Alshehri · 13 December 2026</p><h1>Hero B.<br>The selected image, carefully framed.</h1><p>Phase 01B follows the owner’s selection of Cinematic Brand. B is now the default in both languages. The existing typography, identity, scroll choreography and interactive services are retained.</p><p><a href="http://127.0.0.1:3000/">Open Arabic default</a> · <a href="http://127.0.0.1:3000/en">Open English default</a> · <a href="#recordings">Recordings</a> · <a href="#validation">Validation</a></p><div class="note">Exact source: <strong>IMG_6865.PNG</strong>, 7288×4088, provided by the client. Proportional AVIF/WebP encoding only; the original remains untouched. Authenticity and real-office provenance are unverified. No replacement image was generated.</div></header>
    <section><h2>Before / after — the approved composition</h2><p>Before is the actual Phase 01 Hero B with the earlier image. After is the updated default homepage. Select either language and all five reviewed widths.</p><div class="controls"><label>Language<select id="locale"><option value="ar">Arabic / RTL</option><option value="en">English / LTR</option></select></label><label>Width<select id="width"><option>1440</option><option>1280</option><option>768</option><option>390</option><option>360</option></select></label></div><div class="grid">'''
    for folder,title in [('before','Before'),('screenshots','After')]:
        page+=f'<figure><h3>{title}</h3><a id="{folder}-link" href="{folder}/ar-hero-b-1440-hero.png"><img id="{folder}-image" src="{folder}/ar-hero-b-1440-hero.png" alt="{title}, Arabic desktop"></a><figcaption>Click for the source-size screenshot.</figcaption></figure>'
    page+='''</div><p><a id="full-link" href="screenshots/ar-hero-b-1440-full.png">Open the full-page capture at the selected locale and width</a></p><p class="small">Landscape framing preserves the scales, monogram, chair, library and books. The headline mattes keep their original contrast. Caption placement and small vertical offsets protect the image’s details. No desaturation filter, dark overlay or artificial gradient was added.</p></section><section><h2>Desktop and mobile</h2><div class="grid">'''
    for locale in ['ar','en']:
        page+=f'<figure><h3>{locale.upper()} — 1440px desktop</h3><a href="screenshots/{locale}-hero-b-1440-hero.png"><img src="screenshots/{locale}-hero-b-1440-hero.png" alt="{locale} desktop"></a></figure>'
        page+=f'<figure><h3>{locale.upper()} — 390px mobile</h3><a href="screenshots/{locale}-hero-b-390-hero.png"><img src="screenshots/{locale}-hero-b-390-hero.png" alt="{locale} mobile"></a></figure>'
    page+='</div><details><summary>Reduced-motion captures</summary><div class="grid">'
    for locale,width in [('ar',1440),('en',390)]:
        page+=f'<figure><a href="screenshots/{locale}-hero-b-{width}-reduced.png"><img src="screenshots/{locale}-hero-b-{width}-reduced.png" alt="Reduced motion {locale}, {width}px"></a></figure>'
    page+='</div></details></section><section id="recordings"><h2>Short actual browsing recordings</h2><p>Real, silent Playwright browser recordings: initial hero, menu, scroll motion, service interaction and language switching. MP4 conversion preserves the original timeline.</p><div class="grid">'
    for video in videos:
        page+=f'<figure><h3>{video["locale"].upper()} · {video["width"]}px</h3><video controls preload="metadata" src="{video["file"]}"></video><figcaption>{video["duration"]:.2f}s</figcaption></figure>'
    page+='''</div></section><section id="validation"><h2>Validation</h2><table><tr><th>Check</th><th>Result / evidence</th></tr>'''
    for title,result,file in [('Production build','Passed','build.txt'),('Strict TypeScript','Passed','typecheck.txt'),('ESLint','Passed; no warnings/errors','eslint.txt'),('Unit/components','11 passed','unit-tests.txt'),('Playwright','32 passed','playwright-run.txt'),('Viewport matrix','10 AR/EN cases; no overflow, missing images or browser errors','visual-matrix.json'),('Image provenance','Source checksum, exact dimensions and derivative inventory','image-provenance.json'),('Dependency audit','Zero reported vulnerabilities','npm-audit.json')]:
        page+=f'<tr><td>{title}</td><td><a href="evidence/{file}">{result}</a></td></tr>'
    page+='''</table><p>The existing checks remain in place; additional checks verify B at both root routes, equivalent-page switching, responsive image selection, original image proportions, no color filter and B reduced-motion behavior. Hero A remains available internally. These are Chrome desktop and emulated-touch checks, not physical-device or full cross-browser certification.</p><p><a href="evidence/git-state.txt">Local Git milestone</a> · <a href="report.md">Full refinement report</a> · <a href="asset-provenance.md">Asset provenance</a></p></section><section><h2>Source and approval boundary</h2><details><summary>View the actual original-image preview</summary><img src="evidence/original-image-preview.png" alt="Proportional preview derived from the original IMG_6865.PNG"></details><details><summary>Read the report</summary><pre>'''+html.escape((BASE/'report.md').read_text())+'''</pre></details><p>Ready for final visual approval of updated Hero B. No remaining pages, push, deployment, WordPress or DNS changes.</p></section><script>
    function update(){const locale=document.getElementById('locale').value,width=document.getElementById('width').value;for(const folder of ['before','screenshots']){const file=`${folder}/${locale}-hero-b-${width}-hero.png`;document.getElementById(folder+'-image').src=file;document.getElementById(folder+'-link').href=file;}document.getElementById('full-link').href=`screenshots/${locale}-hero-b-${width}-full.png`;}
    document.getElementById('locale').addEventListener('change',update);document.getElementById('width').addEventListener('change',update);
    </script></main></html>'''
    (BASE/'index.html').write_text(page)
    (BASE/'README.md').write_text('''# Phase 01B — updated Hero B

Open index.html locally for AR/EN comparisons at five widths, actual before/after screenshots, full-page/reduced-motion captures, two short browser recordings and raw validation results. Live defaults: http://127.0.0.1:3000/ and http://127.0.0.1:3000/en.

The exact supplied IMG_6865.PNG was visually inspected and proportionally encoded as AVIF/WebP. No generated replacement or authenticity claim. Hero B remains the selected composition; A is retained internally. All 11 unit/component and 32 browser tests pass, alongside strict TypeScript, ESLint and production build checks. See report.md for exact framing and remaining limits.

No raw 50 MB client image, node_modules or working recordings are included. The proportional original preview and derivative/source checksum inventory support provenance review. No push, deployment or WordPress changes.
''')
    files=[f for directory in ['screenshots','before','evidence'] for f in (BASE/directory).rglob('*') if f.is_file() and f.name!='package-build.txt']
    files += [BASE/name for name in ['index.html','README.md','report.md','asset-provenance.md']]
    for video in videos:files += [BASE/video['file'],BASE/video['sourceFile']]
    files=sorted(set(files));(BASE/'manifest-sha256.txt').write_text('\n'.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+str(f.relative_to(BASE)) for f in files)+'\n');files.append(BASE/'manifest-sha256.txt')
    with zipfile.ZipFile(ARCHIVE,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as archive:
        for file in files:archive.write(file,'ruba-law-phase-01b-visual-review/'+str(file.relative_to(BASE)))
    with zipfile.ZipFile(ARCHIVE) as archive:
        assert archive.testzip() is None
        for file in files:assert archive.read('ruba-law-phase-01b-visual-review/'+str(file.relative_to(BASE)))==file.read_bytes()
    print(json.dumps({'zip':str(ARCHIVE),'bytes':ARCHIVE.stat().st_size,'files':len(files),'sha256':hashlib.sha256(ARCHIVE.read_bytes()).hexdigest(),'integrity':'verified'},indent=2))

if __name__=='__main__':main()
