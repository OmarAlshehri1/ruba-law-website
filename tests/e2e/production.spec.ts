import {test,expect} from '@playwright/test';
for(const locale of ['ar','en'] as const)test(`${locale}: CSP allows legitimate interactions and blocks injected scripts`,async({page})=>{
 await page.setViewportSize({width:390,height:844});
 const violations:string[]=[];await page.addInitScript(()=>{sessionStorage.setItem('ruba:intro:seen','1');window.addEventListener('securitypolicyviolation',e=>{(window as unknown as {cspViolations:string[]}).cspViolations??=[];(window as unknown as {cspViolations:string[]}).cspViolations.push(e.violatedDirective);});});
 page.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused to/.test(m.text()))violations.push(m.text());});
 const r=await page.goto(locale==='ar'?'/':'/en');const csp=r!.headers()['content-security-policy'];expect(csp).toContain("'strict-dynamic'");expect(csp).not.toContain('unsafe-eval');expect(r!.headers()['x-frame-options']).toBe('DENY');expect(r!.headers()['permissions-policy']).toContain('camera=()');
 const nonce=csp.match(/'nonce-([^']+)'/)![1];expect(await page.locator('#ruba-intro-bootstrap').evaluate(e=>(e as HTMLScriptElement).nonce)).toBe(nonce);
 await expect(page.locator('.motion-scene')).toHaveAttribute('data-motion','ready');await page.locator('.menu-trigger').click();await expect(page.locator('#main-menu')).toBeVisible();await page.keyboard.press('Escape');expect(violations).toEqual([]);
 await page.route('**/csp-probe',async route=>{const source=await route.fetch({url:'http://127.0.0.1:3000'+(locale==='ar'?'/':'/en')});await route.fulfill({response:source,body:(await source.text()).replace('</body>','<script>window.__injectedScriptRan=true</script></body>')});});
 await page.goto('/csp-probe');
 expect(await page.evaluate(()=>(window as unknown as {__injectedScriptRan?:boolean}).__injectedScriptRan)).toBeUndefined();
 expect(await page.evaluate(()=>(window as unknown as {cspViolations:string[]}).cspViolations)).toContain('script-src-elem');
});
test('nonce is unique per response; caller cannot choose it',async({request})=>{
 const a=await request.get('/',{headers:{'x-nonce':'attacker','content-security-policy':"script-src 'unsafe-inline'"}}),b=await request.get('/');
 expect(a.headers()['content-security-policy']).not.toContain('attacker');expect(a.headers()['content-security-policy']).not.toBe(b.headers()['content-security-policy']);expect(a.headers()['cache-control']).toContain('no-store');
});
test('robots and sitemap fail closed; verified domain/slash redirects preserve query',async({request})=>{
 const robots=await request.get('/robots.txt');expect(await robots.text()).toContain('Disallow: /');const sitemap=await request.get('/sitemap.xml');expect(sitemap.status()).toBe(200);expect(await sitemap.text()).not.toContain('<loc>');
 for(const slug of ['practice-area','contact']){const response=await request.get('/'+slug+'/?utm_source=legacy&ref=test',{maxRedirects:0});expect(response.status()).toBe(308);expect(new URL(response.headers().location,'http://127.0.0.1:3000').pathname+new URL(response.headers().location,'http://127.0.0.1:3000').search).toBe('/'+slug+'?utm_source=legacy&ref=test');const target=await request.get(response.headers().location,{maxRedirects:0});expect(target.status()).toBe(200);}
 const www=await request.get('/contact?ref=legacy',{headers:{host:'www.ruba-law.com'},maxRedirects:0});expect(www.status()).toBe(308);expect(www.headers().location).toBe('https://ruba-law.com/contact?ref=legacy');
 const unrelated=await request.get('/contact',{headers:{host:'wwwxruba-lawycom'},maxRedirects:0});expect(unrelated.status()).toBe(200);
 const combined=await request.get('/about/?ref=legacy',{headers:{host:'www.ruba-law.com'},maxRedirects:0});expect(combined.status()).toBe(308);expect(combined.headers().location).toBe('https://ruba-law.com/the-firm?ref=legacy#people');
 for(const [legacy,targetPath] of [['/about','/the-firm'],['/en/about','/en/the-firm'],['/about/','/the-firm'],['/en/about/','/en/the-firm']]) {
  const response=await request.get(legacy+'?ref=legacy',{maxRedirects:0});
  expect(response.status()).toBe(308);
  const location = new URL(response.headers().location,'http://127.0.0.1:3000');
  expect(location.pathname+location.search+location.hash).toBe(targetPath+'?ref=legacy#people');
 }
 for(const path of ['/wp-admin','/wp-login.php','/nonexistent-legacy-post']){expect((await request.get(path)).status()).toBe(404);}
});
for(const locale of ['ar','en'] as const)test(`${locale}: actual homepage WCAG automated checks`,async({page})=>{
 await page.addInitScript(()=>sessionStorage.setItem('ruba:intro:seen','1'));await page.goto(locale==='ar'?'/':'/en');await page.evaluate(()=>document.fonts.ready);
 const {default:AxeBuilder}=await import('@axe-core/playwright');const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(result.violations).toEqual([]);
});
