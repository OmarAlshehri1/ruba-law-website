"""Build the local Phase 01 review index and ZIP using only the standard library."""
from pathlib import Path
import hashlib
import html
import json
import shutil
import struct
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT.parent / 'ruba-law-phase-01-visual-review'
ZIP = ROOT.parent / 'ruba-law-phase-01-visual-review.zip'


def copy(source, destination):
    destination.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, destination)


def img(relative, alt, css=''):
    file = REVIEW / relative
    if file.suffix == '.png':
        width, height = struct.unpack('>II', file.read_bytes()[16:24])
    else:
        width, height = 1440, 1000
    return (f'<a href="{html.escape(relative)}"><img class="{css}" '
            f'src="{html.escape(relative)}" width="{width}" height="{height}" '
            f'loading="lazy" alt="{html.escape(alt)}"></a>')


def main():
    matrix = json.loads((REVIEW / 'evidence/visual-matrix.json').read_text())
    assert len(matrix) == 20
    assert all(not item['errors'] and not item['missingImages'] and item['scrollWidth'] <= item['width'] for item in matrix)
    results = json.loads((REVIEW / 'evidence/playwright-results.json').read_text())
    assert results['stats']['unexpected'] == 0
    assert results['stats']['expected'] == 30
    recordings = json.loads((REVIEW / 'evidence/recordings.json').read_text())
    assert len(recordings) == 4
    for item in recordings:
        source = REVIEW / item['file']
        target = source.with_suffix('.mp4')
        assert source.stat().st_size > 1000
        if not target.exists() or source.stat().st_mtime > target.stat().st_mtime:
            subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(source),'-c:v','libx264','-preset','fast','-crf','24','-pix_fmt','yuv420p','-movflags','+faststart',str(target)],check=True)
        metadata = json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size','-of','json',str(target)],capture_output=True,text=True,check=True).stdout)['format']
        item['sourceFile'] = item['file']
        item['file'] = str(target.relative_to(REVIEW))
        item['durationSeconds'] = float(metadata['duration'])
        item['bytes'] = int(metadata['size'])
    (REVIEW / 'evidence/recordings-final.json').write_text(json.dumps(recordings,indent=2))
    for file in (ROOT / 'public/fonts').iterdir():
        if file.is_file():
            copy(file, REVIEW / 'typography' / file.name)
    copy(ROOT / 'docs/08-phase-01-engineering-design-report.md', REVIEW / 'engineering-design-report.md')
    copy(ROOT / 'README.md', REVIEW / 'project-readme.md')
    copy(ROOT / 'public/ASSET-PROVENANCE.md', REVIEW / 'asset-provenance.md')
    copy(ROOT / 'package.json', REVIEW / 'evidence/package.json')
    copy(ROOT / 'package-lock.json', REVIEW / 'evidence/package-lock.json')
    reference = ROOT.parent / 'ruba-law-phase-00-review'
    for name in ['leome-desktop-settled.png', 'leome-mobile-settled.png', 'leome-hover-confirmed.png']:
        copy(reference / 'screenshots' / name, REVIEW / 'reference-revisit' / name)
    git_log = subprocess.run(['git', 'log', '-4', '--format=%h %s'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    git_status = subprocess.run(['git', 'status', '--short', '--branch'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    (REVIEW / 'evidence/git-state.txt').write_text(git_status + '\n' + git_log)

    css = '''@font-face{font-family:Plex;src:url('typography/plex-arabic-400-normal-arabic.woff2')}@font-face{font-family:Source;src:url('typography/source-serif-400-normal-latin.woff2')}*{box-sizing:border-box}body{margin:0;background:#F4F0E7;color:#171715;font:16px/1.6 system-ui,sans-serif}main{max-width:1400px;margin:auto;padding:40px}header{padding:24px 0 44px;border-bottom:2px solid #735922}h1{font:clamp(40px,5vw,72px)/1.1 Source,Georgia,serif;max-width:900px;letter-spacing:-.04em}h2{font:36px/1.2 Source,Georgia,serif;margin:0 0 24px}h3{font:24px/1.3 Source,Georgia,serif}p{max-width:950px}a{color:#735922}nav{display:flex;gap:24px;flex-wrap:wrap}section{padding:48px 0;border-bottom:1px solid #C5BCAB}figure{margin:0}img{display:block;width:100%;height:auto}figcaption,.small{font-size:13px;color:#5e574b;margin-top:10px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.screens img{max-height:650px;object-fit:contain;object-position:top;background:#E5DFD2}.full-pages img{height:700px;object-fit:cover;object-position:top}.note{background:#E5DFD2;border-left:4px solid #735922;padding:22px}.controls{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:20px 0}select{font:inherit;background:#FAF8F2;color:#171715;padding:8px;border:1px solid #AFA48E}label{display:grid;gap:6px;font-size:13px}video{display:block;max-width:100%;max-height:650px;background:#171715}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #C5BCAB;padding:12px 10px;text-align:left;vertical-align:top}th{font-size:13px}details{border-top:1px solid #C5BCAB;padding:20px 0}summary{cursor:pointer;font-size:20px}pre{white-space:pre-wrap;font:14px/1.7 ui-monospace,monospace;overflow-wrap:anywhere}.swatches{display:flex;gap:12px;flex-wrap:wrap}.swatch{min-width:160px;padding:75px 15px 15px}.ar{font-family:Plex,sans-serif;font-size:34px;line-height:1.7}.en{font-family:Source,Georgia,serif;font-size:34px;line-height:1.2}.tag{font-size:12px;letter-spacing:.1em;text-transform:uppercase}:focus-visible{outline:2px solid #735922;outline-offset:5px}@media(max-width:700px){main{padding:22px}.grid{grid-template-columns:1fr}h2{font-size:30px}.full-pages img{height:550px}table{font-size:12px}td,th{padding:9px 5px}}'''
    page = f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ruba Law — Phase 01 Visual Review</title><style>{css}</style><main>'
    page += '''<header><div class="tag">VelonWeb / Omar Alshehri / 13 December 2026</div><h1>Ruba Law<br>Architectural Legal Editorial</h1><p>Phase 01: a working bilingual exploration. Two heroes, a shared motion language and a signature services composition. <strong>Recommend Hero A.</strong> Final visual and content approval is pending.</p><nav><a href="#heroes">Hero comparison</a><a href="#motion">Recordings</a><a href="#refinement">Refinements</a><a href="#type">Type &amp; palette</a><a href="#validation">Validation</a><a href="#report">Report</a></nav></header>
    <section><h2>Open the running prototype</h2><table><tr><th>Experience</th><th>Arabic</th><th>English</th></tr>'''
    for name, slug in [('Default / A',''),('Hero A','/preview/a'),('Hero B','/preview/b')]:
        ar = 'http://127.0.0.1:3000' + (slug or '/')
        en = 'http://127.0.0.1:3000/en' + slug
        page += f'<tr><td>{name}</td><td><a href="{ar}">{ar}</a></td><td><a href="{en}">{en}</a></td></tr>'
    page += '''</table><p class="small">Local server required for live links. Screenshots, videos and specimens below work offline. All application routes are noindex, excluded from crawling and bound to localhost. No deployment or WordPress changes.</p><div class="note">Hero A uses the official mark and original 2D column-inspired geometry. Hero B uses a visibly captioned provisional architectural visualization; it is not a photograph of the actual office. Copy, translations, legal naming and final assets need approval.</div></section>
    <section id="heroes"><h2>Two compositions. The same legal perspective.</h2><p>A interlocks typography with stepped brand planes on ivory. B integrates typography into a dark, masked architectural field. Choose locale and viewport to compare the actual application captures.</p><div class="controls"><label>Language<select id="locale"><option value="ar">Arabic / RTL</option><option value="en">English / LTR</option></select></label><label>Viewport width<select id="width"><option>1440</option><option>1280</option><option>768</option><option>390</option><option>360</option></select></label></div><div class="grid screens">'''
    for variant, title in [('a','A — Architectural Editorial'),('b','B — Cinematic Brand Composition')]:
        page += f'<figure><h3>{title}</h3><a id="hero-link-{variant}" href="screenshots/ar-hero-{variant}-1440-hero.png"><img id="hero-{variant}" src="screenshots/ar-hero-{variant}-1440-hero.png" width="1440" height="1000" alt="Hero {variant.upper()}, Arabic desktop"></a><figcaption>Click to inspect the source-size screenshot.</figcaption></figure>'
    page += '''</div><details><summary>Full-page captures at the selected language and width</summary><div class="grid screens full-pages">'''
    for variant in ['a','b']:
        page += f'<figure><a id="full-link-{variant}" href="screenshots/ar-hero-{variant}-1440-full.png"><img id="full-{variant}" src="screenshots/ar-hero-{variant}-1440-full.png" alt="Full-page variant {variant.upper()}" loading="lazy"></a><figcaption>Full-page {variant.upper()} — thumbnail shows the opening; click for the entire page.</figcaption></figure>'
    page += '</div></details><details><summary>Interactive services at the selected language and width</summary><div class="grid screens">'
    for variant in ['a','b']:
        page += f'<figure><a id="services-link-{variant}" href="screenshots/ar-hero-{variant}-1440-services.png"><img id="services-{variant}" src="screenshots/ar-hero-{variant}-1440-services.png" alt="Service composition, variant {variant.upper()}" loading="lazy"></a></figure>'
    page += '</div></details><details><summary>Touch interaction and mobile menu</summary><div class="grid screens">'
    for name, caption in [('ar-hero-a-390-service-active','Arabic mobile: planes expanded, summary still visible'),('en-hero-a-390-service-active','English mobile: explicit geometric control'),('ar-hero-a-390-menu','Arabic mobile navigation'),('en-hero-a-390-menu','English mobile navigation')]:
        page += '<figure>' + img(f'screenshots/{name}.png',caption) + f'<figcaption>{caption}</figcaption></figure>'
    page += '</div></details></section><section id="motion"><h2>Actual browsing recordings</h2><p>Silent 25fps browser recordings, captured with Playwright and transcoded to MP4 with their original timeline. These include initial rendering, navigation, hero movement, scrolling, service interaction, mobile browsing and equivalent-page language switching.</p><div class="grid">'
    captions={'desktop-ar-a-browsing':'Arabic A — desktop browsing and switch to English','desktop-en-b-browsing':'English B — desktop browsing and switch to Arabic','mobile-ar-a-browsing':'Arabic A — touch browsing and switch to English','services-en-interaction':'Services — controls and coordinated geometry'}
    for item in recordings:
        page += f'<figure><h3>{captions[item["name"]]}</h3><video controls preload="metadata" src="{item["file"]}"></video><figcaption>{item["width"]}×{item["height"]} · {item["durationSeconds"]:.2f}s · real browser sequence</figcaption></figure>'
    page += '</div></section><section id="refinement"><h2>Observed weaknesses. Concrete corrections.</h2><p>The first pass revealed headline contrast loss where geometry crossed the type, a decorative line crossing Hero B’s paragraph, soft logo rendering and awkward mobile spacing. Later video review caught scroll-recovery overlap; both A headline lines now have protected reading planes. Browser testing also corrected focus wrapping, brass contrast and mobile plane expansion.</p>'
    for locale,variant,width,note in [('ar','a',1440,'A: readable ivory surfaces under both Arabic headline lines'),('en','a',1440,'A: English headline layering and sharper supplied mark'),('ar','b',1440,'B: clear reading surface, moved motif and legible provisional caption'),('ar','a',390,'Mobile: full reading column, contained base steps and direct phone access')]:
        page += f'<details><summary>{note}</summary><div class="grid screens"><figure><h3>Before</h3>' + img(f'before/{locale}-{variant}-{width}-hero.png','Actual first-pass screenshot') + '</figure><figure><h3>After</h3>' + img(f'screenshots/{locale}-hero-{variant}-{width}-hero.png','Final application screenshot') + '</figure></div></details>'
    page += '</section><section id="type"><h2>Typography &amp; refined palette</h2><p>Actual licensed self-hosted WOFF2 specimens. IBM Plex Sans Arabic and Source Serif 4 were tested against real navigation, headlines and service descriptions. Specimen text remains draft copy.</p><div class="grid"><div><h3>IBM Plex Sans Arabic</h3><p class="ar" lang="ar" dir="rtl">وضوحٌ في الرؤية،<br>ثباتٌ في الموقف.</p><p class="ar" lang="ar" dir="rtl" style="font-size:18px">الاستشارات القانونية · العقود والاتفاقيات<br>عناية بالتفاصيل، ورؤية للخطوة التالية.</p></div><div><h3>Source Serif 4</h3><p class="en">Clarity of vision.<br>Strength of purpose.</p><p class="en" style="font-size:21px">A clear perspective begins with the details.</p></div></div><div class="swatches">'
    for name,color,text in [('Ink','#171715','#F4F0E7'),('Ivory','#F4F0E7','#171715'),('Gold accent','#C2A15A','#171715'),('Readable brass','#735922','#FFFFFF'),('Stone','#E5DFD2','#171715')]:
        page += f'<div class="swatch" style="background:{color};color:{text}">{name}<br>{color}</div>'
    page += '''</div><p class="small">Brass was darkened from #80632B after testing: small text on stone improves from 4.23:1 to approximately 4.97:1. Gold is an accent, not small light-surface body text. OFL licenses and exact sources accompany the fonts.</p></section><section><h2>Reference principles, translated into Ruba</h2><p>Leome’s confident framing, scale shifts and staggered services informed the ambition. Ruba uses its own mark, colors, connected Arabic typography and stepped composition. All Ruba service summaries are visible at rest; Leome’s hovered detail behavior is not carried over.</p><div class="grid screens"><figure>'''
    page += img('reference-revisit/leome-desktop-settled.png','Leome desktop, Phase 00 direct capture') + '<figcaption><a href="https://leome-and-partners.com/">Leome &amp; Partners</a> — primary reference, local research screenshot.</figcaption></figure><figure>'
    page += img('screenshots/ar-hero-a-1440-hero.png','Ruba A Arabic desktop') + '<figcaption>Ruba A — original prototype composition.</figcaption></figure></div></section>'
    page += '''<section id="validation"><h2>Actual validation</h2><table><tr><th>Check</th><th>Result</th><th>Evidence</th></tr>'''
    for check,result,file in [('Production build','Passed','build.txt'),('TypeScript strict checks','Passed','typecheck.txt'),('ESLint','Passed; zero warnings/errors','eslint.txt'),('Unit/components','11 passed','unit-tests.txt'),('Playwright desktop + emulated touch mobile','30 passed','playwright-run.txt'),('Dependency audit','Zero reported vulnerabilities','npm-audit.json'),('Visual matrix','20 cases; no recorded browser errors, missing images or horizontal overflow','visual-matrix.json')]:
        page += f'<tr><td>{check}</td><td>{result}</td><td><a href="evidence/{file}">Raw result</a></td></tr>'
    page += '''</table><p>Coverage includes equivalent AR/EN routes, document direction, menu focus/Escape, visible summaries, keyboard/touch controls, reduced-motion changes, no-JavaScript content, noindex/robots, unknown-route 404, geometric movement, content stability and automated WCAG A/AA scans. An initial run failed focus/contrast checks; later testing caught mobile expansion. The final run passes all 30 checks.</p><div class="note"><strong>Limits:</strong> Chrome and emulated touch are not physical-device, Safari/Firefox or screen-reader certification. Initial layout-shift samples are not field Core Web Vitals. Legal naming, translations, imagery, team/credentials and complete WordPress migration discovery remain unresolved. No live form or completed internal pages.</div><p><a href="evidence/playwright-results.json">Structured Playwright results</a> · <a href="evidence/initial-playwright-run.txt">Initial failures</a> · <a href="evidence/git-state.txt">Local Git milestones</a></p></section>'''
    page += '<section id="report"><h2>Engineering &amp; design report</h2><p><a href="engineering-design-report.md">Full report</a> · <a href="asset-provenance.md">Asset provenance</a> · <a href="project-readme.md">Run and reproduce</a></p><details><summary>Read the report here</summary><pre>' + html.escape((REVIEW/'engineering-design-report.md').read_text()) + '</pre></details><p>Next step: approve a hero and visual language, then confirm content and assets before expanding the homepage or internal pages. No push or deployment.</p></section><footer class="small"><p>Ruba Law / VelonWeb · Local prototype review. Reference screenshots remain their owners’ property and are included only for comparison.</p></footer>'
    page += '''<script>
    function update(){const locale=document.getElementById('locale').value,width=document.getElementById('width').value;for(const variant of ['a','b'])for(const view of ['hero','full','services']){const file=`screenshots/${locale}-hero-${variant}-${width}-${view}.png`;document.getElementById(`${view}-${variant}`).src=file;document.getElementById(`${view}-link-${variant}`).href=file;document.getElementById(`${view}-${variant}`).alt=`${locale.toUpperCase()} variant ${variant.toUpperCase()} ${view}, ${width}px`;}}
    document.getElementById('locale').addEventListener('change',update);document.getElementById('width').addEventListener('change',update);
    </script></main></html>'''
    (REVIEW/'index.html').write_text(page)
    (REVIEW/'README.md').write_text('''# Ruba Law — Phase 01 visual review

Open `index.html` locally. The live prototype links require the local server at http://127.0.0.1:3000.

Includes 20 Arabic/English A/B viewport cases (1440/1280/768/390/360), full-page and service images, selected menu/active states, actual before/after screenshots, four real browser MP4 recordings, licensed type/palette specimens, reference comparisons, engineering report, raw test results and local Git evidence.

Recommendation: Hero A. Prototype visual approval remains pending. No production deployment, push or WordPress change. See the report for unresolved legal naming, copy/translation, authentic imagery, migration and real-device validation requirements.

Recordings are silent Playwright captures, transcoded to MP4 without changing timeline speed. Named original WebMs also accompany the archive; temporary duplicate recordings and working contact sheets are excluded. All large review artifacts remain outside tracked application source.
''')
    allowed = ['screenshots','before','reference-revisit','typography','evidence']
    files = [f for folder in allowed for f in (REVIEW/folder).rglob('*') if f.is_file() and f.name != 'package-build.txt']
    files += [REVIEW/name for name in ['index.html','README.md','engineering-design-report.md','asset-provenance.md','project-readme.md']]
    for item in recordings:
        files += [REVIEW/item['file'], REVIEW/item['sourceFile']]
    files = sorted(set(files))
    (REVIEW/'manifest-sha256.txt').write_text('\n'.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+str(f.relative_to(REVIEW)) for f in files)+'\n')
    files.append(REVIEW/'manifest-sha256.txt')
    with zipfile.ZipFile(ZIP,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as archive:
        for file in files:
            archive.write(file, 'ruba-law-phase-01-visual-review/'+str(file.relative_to(REVIEW)))
    with zipfile.ZipFile(ZIP) as archive:
        assert archive.testzip() is None
        for file in files:
            assert archive.read('ruba-law-phase-01-visual-review/'+str(file.relative_to(REVIEW))) == file.read_bytes()
    print(json.dumps({'zip':str(ZIP),'bytes':ZIP.stat().st_size,'files':len(files),'sha256':hashlib.sha256(ZIP.read_bytes()).hexdigest(),'integrity':'all entries verified'},indent=2))


if __name__ == '__main__':
    main()
