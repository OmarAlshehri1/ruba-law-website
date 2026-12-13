"""Curate local Phase 02 review evidence. Never publishes or touches client originals."""
from pathlib import Path
import hashlib, html, json, shutil, subprocess, zipfile

root = Path(__file__).resolve().parents[1]
out = root.parent / 'ruba-law-phase-02-homepage-review'
(out / 'documents').mkdir(exist_ok=True)
for source in ['docs/10-phase-02-content-approval.md', 'docs/11-phase-02-homepage-review.md', 'public/ASSET-PROVENANCE.md', 'public/concepts/cinematic-library/sources.json']:
    shutil.copy2(root / source, out / 'documents' / Path(source).name)
if (root / 'playwright-report').exists():
    shutil.copytree(root / 'playwright-report', out / 'evidence' / 'playwright-report', dirs_exist_ok=True)
for directory in [out / 'recordings', out / 'comparisons' / 'browsing']:
    for source in sorted(directory.glob('*.webm')):
        destination = source.with_suffix('.mp4')
        if not destination.exists() or destination.stat().st_mtime < source.stat().st_mtime:
            subprocess.run(['ffmpeg','-y','-i',str(source),'-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',str(destination),'-loglevel','error'],check=True)
# Short extracts retain the real recording speed and actual interaction.
for source in sorted((out / 'recordings').glob('*-homepage.mp4')):
    for label, start, duration in [('header-navigation', 0, 5), ('service-interaction', 19, 6)]:
        destination = source.with_name(source.name.replace('homepage', label))
        if not destination.exists() or destination.stat().st_mtime < source.stat().st_mtime:
            subprocess.run(['ffmpeg','-y','-ss',str(start),'-i',str(source),'-t',str(duration),'-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',str(destination),'-loglevel','error'],check=True)
(out / 'evidence' / 'git-state.txt').write_text(subprocess.check_output(['git','status','--short','--branch'],cwd=root,text=True))
(out / 'evidence' / 'git-log.txt').write_text(subprocess.check_output(['git','log','-5','--format=%h %s'],cwd=root,text=True))
matrix=json.loads((out/'evidence/final-matrix.json').read_text())
assert len(matrix)==16 and not any(r['overflow'] or r['errors'] for r in matrix)
results=json.loads((out/'evidence/playwright-results.json').read_text())
assert results['stats']['unexpected']==0 and results['stats']['expected']==74 and results['stats']['skipped']==2, results['stats']
report=html.escape((out/'documents/11-phase-02-homepage-review.md').read_text())
links=''.join(f'<li><a href="{p.relative_to(out).as_posix()}">{html.escape(p.name)}</a></li>' for p in sorted((out/'documents').iterdir()))
index='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ruba Law · Phase 02 review</title><style>
*{box-sizing:border-box}body{margin:0;background:#f4f0e7;color:#171715;font:16px/1.6 system-ui}header,main{padding:30px max(24px,5vw)}header{background:#171715;color:#f4f0e7}h1,h2{font-family:Georgia,serif;font-weight:400}a{color:inherit;text-underline-offset:4px}button,select{font:inherit;padding:10px;border:1px solid #735922;background:transparent;color:inherit}nav{display:flex;gap:24px;flex-wrap:wrap}.toolbar{display:flex;gap:16px;flex-wrap:wrap;align-items:center;margin:24px 0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0}img,video{max-width:100%;height:auto;background:#171715}figcaption{font-size:13px;padding:8px 0}.phone{max-width:430px;margin:auto}.frame{max-height:850px;overflow:auto;border:1px solid #c6bfae}.frame img{display:block;width:100%}pre{white-space:pre-wrap;font:14px/1.7 system-ui}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px}.tiles video{width:100%}section{margin-block:56px}summary{cursor:pointer} @media(max-width:700px){.grid{grid-template-columns:1fr}}
</style><header><p>RUBA LAW / LOCAL APPROVAL REVIEW</p><h1>The complete cinematic homepage</h1><p>Phase 02 · 13 December 2026 · Arabic + English · Not deployed</p><nav><a href="#homepage">Homepage</a><a href="#before">Before / after</a><a href="#refinement">Refinement passes</a><a href="#motion">Browsing recordings</a><a href="#evidence">Evidence & approvals</a></nav></header><main>
<section id="homepage"><h2>Responsive homepage</h2><div class="toolbar"><label>Language <select id="locale"><option value="ar">Arabic / RTL</option><option value="en">English / LTR</option></select></label><label>Width <select id="width">WIDTHS</select></label><label>View <select id="view"><option value="full">Full page</option><option value="hero">Hero</option></select></label></div><div class="frame"><a id="imageLink"><img id="screen" alt="Selected homepage screenshot"></a></div><p id="caption"></p></section>
<section id="before"><h2>Approved image, full-bleed composition</h2><p>Phase 01B framed hero → Phase 02 full image hero.</p><div id="beforeGrid" class="grid"></div></section>
<section id="refinement"><h2>Two visual refinement passes</h2><p>Composition: remove inherited text matte, refine crop and team type. Browsing: expand navigation, fit short screens, improve source resolution for tall image coverage.</p><div id="refineGrid" class="grid"></div><h3>Navigation refinement</h3><div id="navGrid" class="grid"></div></section>
<section id="sections"><h2>Section detail</h2><p>1440px and 390px section captures in both languages are also available in the <a href="screenshots/">screenshots folder</a>.</p><div id="sectionGrid" class="tiles"></div></section>
<section id="motion"><h2>Actual browsing and interactions</h2><p>Silent browser recordings: menu, every section, services by pointer/touch/keyboard, fast reverse scroll, resizing on desktop and language switching.</p><div id="videos" class="tiles"></div><h3>Focused service and header clips</h3><div id="focused" class="tiles"></div><details><summary>Earlier browsing pass</summary><div id="earlier" class="tiles"></div></details></section>
<section id="evidence"><h2>Engineering evidence & content approval</h2><ul>LINKS<li><a href="evidence/playwright-report/index.html">Interactive Playwright report</a></li><li><a href="evidence/playwright-results.json">Machine-readable browser results</a></li><li><a href="evidence/performance.json">Measured performance (12 lab runs)</a></li><li><a href="evidence/final-matrix.json">16-case screenshot matrix</a></li><li><a href="evidence/npm-audit.json">Dependency security audit</a></li><li><a href="evidence/git-state.txt">Git state</a></li><li><a href="evidence/git-log.txt">Milestone commits</a></li></ul><details open><summary>Review report</summary><pre>REPORT</pre></details></section>
<script>
const $=id=>document.getElementById(id);const widths=[360,390,430,768,1024,1280,1440,1920];let locale='ar',width='1440';
const figure=(src,label)=>`<figure><a href="${src}"><img src="${src}" loading="lazy" alt="${label}"></a><figcaption>${label}</figcaption></figure>`;
function update(){locale=$('locale').value;width=$('width').value;const src=`screenshots/${locale}-${width}-${$('view').value}.png`;$('screen').src=src;$('imageLink').href=src;$('caption').textContent=`${locale.toUpperCase()} · ${width}px · ${$('view').value}`;$('screen').className=Number(width)<768?'phone':'';
 const compareWidth=Number(width)<768?390:1440;
 $('beforeGrid').innerHTML=figure(`comparisons/${locale}-${compareWidth}-phase01b-before.png`,'Before · Phase 01B')+figure(`screenshots/${locale}-${compareWidth}-hero.png`,'After · Phase 02');
 $('refineGrid').innerHTML=figure(`comparisons/composition/${locale}-${compareWidth}-hero.png`,'First composition capture')+figure(`screenshots/${locale}-${compareWidth}-hero.png`,'Refined composition');
 $('navGrid').innerHTML=figure(`comparisons/browsing/${locale}-${compareWidth}-menu.png`,'Earlier three-link menu')+figure(`recordings/${locale}-${compareWidth}-menu.png`,'Refined five-link menu');
 $('sectionGrid').innerHTML=['about','services','approach','people','contact'].map(id=>figure(`screenshots/${locale}-${compareWidth}-${id}.png`,id)).join('');
}
for(const id of ['locale','width','view'])$(id).onchange=update;
$('focused').innerHTML=['ar','en'].flatMap(l=>[1440,390].flatMap(w=>['header-navigation','service-interaction'].map(kind=>`<figure><video controls preload="metadata" src="recordings/${l}-${w}-${kind}.mp4"></video><figcaption>${l.toUpperCase()} · ${w}px · ${kind}</figcaption></figure>`))).join('');
for(const id of ['videos','earlier'])$(id).innerHTML=['ar','en'].flatMap(l=>[1440,390].map(w=>`<figure><video controls preload="metadata" src="${id==='videos'?'recordings':'comparisons/browsing'}/${l}-${w}-homepage.mp4"></video><figcaption>${l.toUpperCase()} · ${w}px</figcaption></figure>`)).join('');update();
</script></main></html>'''
index=index.replace('WIDTHS',''.join(f'<option value="{w}"'+(' selected' if w==1440 else '')+f'>{w}px</option>' for w in [360,390,430,768,1024,1280,1440,1920])).replace('LINKS',links).replace('REPORT',report)
(out/'index.html').write_text(index)
files=[p for p in sorted(out.rglob('*')) if p.is_file() and 'raw' not in p.relative_to(out).parts and p.suffix!='.webm' and p.name not in ['manifest.json','.DS_Store','package-build.txt']]
manifest={p.relative_to(out).as_posix():{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in files}
(out/'manifest.json').write_text(json.dumps(manifest,indent=2))
archive=root.parent/'ruba-law-phase-02-homepage-review.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    for p in files+[out/'manifest.json']:z.write(p,Path(out.name)/p.relative_to(out))
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    for rel,entry in manifest.items():assert hashlib.sha256(z.read(f'{out.name}/{rel}')).hexdigest()==entry['sha256']
print(json.dumps({'zip':str(archive),'bytes':archive.stat().st_size,'files':len(files)+1,'manifest_verified':True}))
