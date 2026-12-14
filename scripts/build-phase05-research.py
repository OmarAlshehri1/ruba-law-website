from pathlib import Path
import csv,json
out=Path(__file__).resolve().parents[1].parent/'ruba-law-phase-05-production-readiness/research';out.mkdir(exist_ok=True)
def write(name,fields,rows):
 with (out/name).open('w',newline='') as f:
  w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(rows)
pages=[('/','home'),('/about/','team'),('/practice-area/','service index'),('/contact/','contact')]
rows=[]
for old,purpose in pages:
 rows.append(dict(existing_url='https://ruba-law.com'+old,new_url='https://ruba-law.com'+(old.rstrip('/') or '/'),language='ar',purpose=purpose,indexability='Unknown current raw robots/canonical; public search/extracted content observed',redirect='none' if old=='/' else '308 trailing slash normalization, equivalent content',verification='Public navigation/content recovered 2026-12-14; direct HTTP 403 challenge',outstanding='Reconcile WordPress/SEO/GSC export, indexability and inbound landing-page evidence'))
for path in ['/robots.txt','/sitemap.xml','/sitemap.rss','/sitemap_index.xml','/wp-sitemap.xml','/wp-json/wp/v2/pages?per_page=100&_fields=link,slug,status']:
 rows.append(dict(existing_url='https://ruba-law.com'+path,new_url='https://ruba-law.com'+path if path in ['/robots.txt','/sitemap.xml'] else '',language='not established',purpose='public discovery endpoint, not a verified content page',indexability='Unknown; HTTP 403 challenge',redirect='No speculative mapping activated',verification='Earlier robots advertised sitemap.xml/sitemap.rss; others probes only',outstanding='Obtain authorized copy; inspect feeds, API and historic media before deciding handling'))
for url,purpose,new in [('http://www.ruba-law.com/','historical host/protocol variant','https://ruba-law.com/'),('https://ruba-law.com/privacy-policy/','candidate legacy privacy page','https://ruba-law.com/privacy'),('https://ruba-law.com/terms-and-conditions/','candidate legacy terms page','https://ruba-law.com/terms'),('https://ruba-law.com/elementor-hf/footer/','candidate Elementor footer template','')]:
 rows.append(dict(existing_url=url,new_url=new,language='not independently established',purpose=purpose,indexability='Unknown; Semrush backlink index reports 406; direct policy/template extraction unavailable',redirect='Host policy only' if url.startswith('http:') else 'INACTIVE candidate; no redirect enabled',verification='Discovered in Semrush backlinks_pages, 2026-12-14; not content-verified',outstanding='Obtain WordPress/SEO export and historic indexing/backlink evidence; verify equivalence or approved removal before enabling mapping'))
write('wordpress-url-inventory.csv',list(rows[0]),rows)
r=[dict(source='https://ruba-law.com'+old,destination='https://ruba-law.com'+old.rstrip('/'),status='308',basis='Recovered legacy page, preserve equivalent path',query='Preserved',active='Local implementation only',outstanding='Validate live routing after future authorized deploy') for old,_ in pages if old!='/']
r.append(dict(source='https://www.ruba-law.com/{path}[/?query]',destination='https://ruba-law.com/{slashless-path}[?query]',status='308',basis='Confirmed target non-www domain policy; combined slash normalization',query='Preserved',active='Local implementation only',outstanding='Actual HTTP/HTTPS host and certificate checks require future deployment'))
write('redirect-matrix.csv',list(r[0]),r)
slugs=['','the-firm','about','practice-area','practice-area/corporate','practice-area/legal-advice','practice-area/contracts','practice-area/litigation','practice-area/documentation-registration','practice-area/enforcement','practice-area/committees','contact','privacy','terms']
ar=['محامي في الطائف','شركة محاماة في الطائف','فريق محامين الطائف','خدمات قانونية','محامي شركات','استشارات قانونية','صياغة عقود','الترافع والتمثيل القضائي','التوثيق والتسجيل العيني','تنفيذ الأحكام','التمثيل أمام اللجان والهيئات','التواصل مع محامي الطائف','سياسة الخصوصية','شروط الاستخدام']
en=['law firm Taif','law firm in Taif','Taif legal team','legal services Taif','corporate legal services','legal advice','contract drafting and review','litigation and representation','documentation and registration','enforcement and debt recovery','committees and tribunals','contact Ruba Law','privacy policy','website terms']
volume={'محامي في الطائف':140,'محامي شركات':260,'استشارات قانونية':1600,'صياغة عقود':30,'تنفيذ الأحكام':20}
ks=[]
for lang,terms in [('ar',ar),('en',en)]:
 for i,(slug,term) in enumerate(zip(slugs,terms)):
  ks.append(dict(path=('https://ruba-law.com'+('/en' if lang=='en' else '')+('/'+slug if slug else '')).rstrip('/')+('/' if lang=='ar' and not slug else ''),language=lang,primary_topic=term,supporting_topic=('الطائف، خدمات للشركات والأفراد' if lang=='ar' else 'Taif, business and individual legal matters') if i<12 else 'website legal information',intent='legal information / trust' if i>=12 else ('navigational / enquiry' if i in [1,2,11] else 'service evaluation / enquiry'),volume=volume.get(term,'not returned / not measured'),evidence='Semrush Saudi estimate + public search terminology' if term in volume else 'Public search / competitor terminology; editorial mapping; no volume claim',action='Existing visible scopes retained; localized title/description and internal links; owner legal copy approval required'))
write('keyword-to-page.csv',list(ks[0]),ks)
print({'verifiedLegacyPages':4,'legacySlashRedirects':3,'hostPolicyRules':1,'speculativeContentRedirects':0,'mappedPages':len(ks),'additionalHistoricalCandidates':4})
