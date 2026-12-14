"""Read-only public HTTP discovery. No authentication, bypass or form submission."""
from pathlib import Path
import concurrent.futures,json,re,urllib.request,urllib.error
from html.parser import HTMLParser
out=Path(__file__).resolve().parents[1].parent/'ruba-law-phase-05-production-readiness/research';out.mkdir(parents=True,exist_ok=True)
paths=['/','/about/','/practice-area/','/contact/','/privacy-policy/','/terms-and-conditions/','/elementor-hf/footer/','/robots.txt','/sitemap.xml','/sitemap.rss','/sitemap_index.xml','/wp-sitemap.xml','/wp-json/wp/v2/pages?per_page=100&_fields=link,slug,status']
class Head(HTMLParser):
 def __init__(self):super().__init__();self.meta=[];self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='meta' and ('name' in a or 'property' in a):self.meta.append(a)
  if tag=='a' and a.get('href','').startswith('https://ruba-law.com'):self.links.append(a['href'])
  if tag=='link' and a.get('rel') in ['canonical','alternate']:self.meta.append(a)
def check(path):
 url='https://ruba-law.com'+path
 try:
  r=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 (compatible; public website migration audit)'}),timeout=20)
 except urllib.error.HTTPError as e:r=e
 except Exception as e:return {'url':url,'error':type(e).__name__}
 body=r.read(2000000).decode('utf-8','replace');parser=Head();parser.feed(body);m=re.search(r'<title[^>]*>(.*?)</title>',body,re.S|re.I)
 return {'url':url,'status':r.status,'finalUrl':r.url,'contentType':r.headers.get('Content-Type'),'xRobotsTag':r.headers.get('X-Robots-Tag'),'title':m.group(1) if m else None,'challenge':bool(re.search(r'Just a moment|cf-chl-',body,re.I)),'metadata':parser.meta,'internalLinks':sorted(set(parser.links)),**({'robots':body[:15000]} if path=='/robots.txt' and r.status==200 else {})}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:rows=list(pool.map(check,paths))
(out/'wordpress-public-http.json').write_text(json.dumps({'date':'2026-12-14','method':'Unauthenticated ordinary public HTTP; no challenge bypass. Search extraction may separately retrieve content when direct HTTP is challenged.','results':rows},ensure_ascii=False,indent=2));print([(r['url'],r.get('status'),r.get('challenge')) for r in rows])
