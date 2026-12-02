/* eslint-disable @typescript-eslint/no-require-imports -- Standalone CI runner uses the workflow-pinned browser module. */
'use strict';
// Node 20+, Playwright 1.64.1 already installed by CI. No install or deployment.
// node check-published-offers-browser.cjs OUT_DIR MANIFEST_JSON REPORT_DIR [LIBRARY_PATH]
// Manifest: array, or {pages:[...]}; each item has canonicalPath/path/url and,
// preferably, id, h1, title, description, provider, and contactEmail.
// Browser tests execute against a fresh loopback-only static server, never live.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const [outArg, manifestArg, reportArg, libraryArg] = process.argv.slice(2);
if (!outArg || !manifestArg || !reportArg) throw new Error('Supply OUT_DIR MANIFEST_JSON REPORT_DIR [LIBRARY_PATH]');
const out = fs.realpathSync(outArg), manifestFile = fs.realpathSync(manifestArg);
const reportDir = path.resolve(reportArg), libraryPath = libraryArg || '/services/find-what-you-need/';
const basePath = ('/' + String(process.env.GITHUB_PAGES_BASE_PATH || '').trim().replace(/^\/+|\/+$/g,'')).replace(/\/$/,'');
const mount = route => basePath + (route.startsWith('/') ? route : '/' + route);
const unmount = route => basePath && (route === basePath || route.startsWith(basePath+'/')) ? route.slice(basePath.length) || '/' : route;
fs.mkdirSync(reportDir, {recursive: true});
const raw = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
const input = Array.isArray(raw) ? raw : raw.pages || raw.offers || raw.records || raw.paths;
assert.ok(Array.isArray(input), 'Manifest must contain an array');
const rows = input.map((item, i) => {
  const r = typeof item === 'string' ? {path: item} : item;
  const canonical = new URL(r.canonicalUrl || r.canonicalURL || r.canonicalPath || r.path || r.url, 'https://redquadrant.com');
  assert.equal(canonical.origin, 'https://redquadrant.com', 'Unexpected canonical origin');
  return {...r, id: r.id || String(i + 1), route: canonical.pathname, canonical: canonical.href,
    expectedTitle: r.title || r.searchTitle, expectedDescription: r.description || r.metaDescription};
});
assert.equal(rows.length, Number(process.env.OFFER_EXPECTED_COUNT || 94), 'Incorrect approved page count');
assert.equal(new Set(rows.map(r => r.route)).size, rows.length, 'Duplicate canonical paths');
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript', '.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.txt':'text/plain','.ico':'image/x-icon','.pdf':'application/pdf'};
const csp = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'";
const aliases = new Map(), aliasUses = [];
function walk(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
const aliasKey = value => value.replace(/^[\\/]+/, '').replace(/[\\/]/g, '.');
// Next static RSC segment exports can be flattened on Windows. Use a unique
// separator/dot-equivalent .txt match only; never substitute another page.
for (const file of walk(out).filter(f => f.endsWith('.txt'))) {
  const key = aliasKey(path.relative(out,file));
  aliases.set(key, aliases.has(key) ? null : file);
}
function resolveFile(requestPath, rsc) {
  const decoded = decodeURIComponent(requestPath);
  if (decoded.includes('\0')) return null;
  let file = path.resolve(out, '.' + decoded);
  if (file !== out && !file.startsWith(out + path.sep)) return null;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    const component = path.join(file,'index.txt');
    file = rsc && fs.existsSync(component) ? component : path.join(file,'index.html');
  }
  if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  if (rsc || /__next.*\.txt$/.test(decoded)) {
    const candidate = aliases.get(aliasKey(decoded));
    if (candidate) { aliasUses.push({request:decoded,file:path.relative(out,candidate)});return candidate; }
  }
  return null;
}
const server = http.createServer((req,res) => {
  try {
    const u = new URL(req.url,'http://local'), rsc = req.headers.rsc === '1';
    const file = resolveFile(unmount(u.pathname),rsc);
    res.setHeader('Content-Security-Policy',csp);res.setHeader('Cache-Control','no-store');
    if (!file) {res.writeHead(404);res.end('Not found in exported site');return;}
    res.writeHead(200,{'Content-Type':rsc ? 'text/x-component' : mime[path.extname(file)] || 'application/octet-stream'});
    const stream=fs.createReadStream(file);stream.on('error',()=>res.destroy());stream.pipe(res);
  } catch {res.writeHead(400);res.end('Invalid local path');}
});
const report = {started:new Date().toISOString(), manifestSha256:crypto.createHash('sha256').update(fs.readFileSync(manifestFile)).digest('hex'), basePath, viewports:[1440,390], records:[], failures:[], blockedExternal:[], library:null, homepage:null, limits:['Actual fresh browser contexts, not an administrator session.','All external HTTP(S) requests blocked; no email sent.','Configured project prefix is stripped only for local file resolution; existing root-relative assets are served from the same export.','Eligible solid-background text contrast only; skipped cases reported.','Not a screen-reader user test or complete WCAG conformance audit.']};
function inspectPage() {
  const visible = e => {const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden';};
  const sample = e => ({tag:e.tagName,text:e.textContent.trim().slice(0,100)});
  const rgba = value => {const n=value.match(/[\d.]+/g)?.map(Number);return n&&n.length>=3?[n[0],n[1],n[2],n.length===4?n[3]:1]:[0,0,0,0];};
  const over = (a,b) => [a[0]*a[3]+b[0]*(1-a[3]),a[1]*a[3]+b[1]*(1-a[3]),a[2]*a[3]+b[2]*(1-a[3]),1];
  const lum = c => c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const leaves=[...document.querySelectorAll('main *')].filter(e=>visible(e)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));
  const contrastFailures=[],contrastSkipped=[];let contrastChecked=0;
  for(const e of leaves){const chain=[];for(let a=e;a;a=a.parentElement)chain.unshift(a);if(chain.some(a=>{const s=getComputedStyle(a);return s.backgroundImage!=='none'||Number(s.opacity)!==1||s.filter!=='none'||s.mixBlendMode!=='normal';})){contrastSkipped.push(sample(e));continue;}const bg=chain.reduce((b,a)=>over(rgba(getComputedStyle(a).backgroundColor),b),[255,255,255,1]),s=getComputedStyle(e),fg=over(rgba(s.color),bg),l=[lum(fg),lum(bg)].sort((a,b)=>b-a),ratio=(l[0]+.05)/(l[1]+.05),large=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&Number(s.fontWeight)>=700),required=large?3:4.5;contrastChecked++;if(ratio+.01<required)contrastFailures.push({...sample(e),ratio:+ratio.toFixed(3),required,color:s.color,background:bg});}
  const body=[...document.querySelectorAll('main p,main li,main dd,main blockquote,main h1,main h2,main h3')].filter(visible);
  const styleFailures=leaves.filter(e=>{const s=getComputedStyle(e);return s.fontStyle!=='normal'||s.fontFamily.split(',').map(v=>v.trim().replace(/["']/g,'').toLowerCase()).some(v=>['serif','georgia','times','times new roman','garamond','palatino'].includes(v));}).map(sample);
  const alignmentFailures=body.filter(e=>!['left','start'].includes(getComputedStyle(e).textAlign)).map(sample);
  const services=[];const jsonErrors=[];for(const s of document.querySelectorAll('script[type="application/ld+json"]')){try{const data=JSON.parse(s.textContent),items=Array.isArray(data)?data:data['@graph']||[data];services.push(...items.filter(v=>v['@type']==='Service'));}catch(e){jsonErrors.push(String(e));}}
  return {title:document.title,description:document.querySelector('meta[name="description"]')?.content||null,canonical:[...document.querySelectorAll('link[rel="canonical"]')].map(e=>e.href),robots:document.querySelector('meta[name="robots"]')?.content||'',googlebot:document.querySelector('meta[name="googlebot"]')?.content||'',h1:[...document.querySelectorAll('main h1')].map(e=>e.innerText.trim()),mainText:document.querySelector('main')?.innerText||'',pageText:document.body.innerText,overflow:document.documentElement.scrollWidth>innerWidth+1,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,styleFailures,alignmentFailures,contrastChecked,contrastFailures,contrastSkipped,images:[...document.images].map(e=>({src:e.currentSrc||e.src,complete:e.complete,width:e.naturalWidth,hasAlt:e.hasAttribute('alt')})),services,jsonErrors,privateMarkers:['claimReview','evidenceGap','buyerVerdict','private_source_snapshot','raw_comment_body','instruction_records','private_source_path'].filter(s=>document.documentElement.textContent.includes(s))};
}
async function keyboardEnquiry(page, row) {
  const expected = row.contactEmail || row.ctaEmail || row.cta?.email || ((row.id==='t07'||/learning-and-capability-partner/.test(row.route))?'david.mason@publicservicetransformation.org':null);
  await page.evaluate(()=>{window.__ciEnquiry=null;document.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();window.__ciEnquiry=a.href;},true));document.activeElement?.blur();document.body.tabIndex=-1;document.body.focus();});
  let focus=null;
  for(let i=0;i<160;i++){await page.keyboard.press('Tab');const a=await page.evaluate(()=>{const e=document.activeElement;if(!e.matches('main a[href^="mailto:"]'))return null;const s=getComputedStyle(e);return{href:e.href,visibleFocus:e.matches(':focus-visible'),outlineWidth:parseFloat(s.outlineWidth),outlineStyle:s.outlineStyle,boxShadow:s.boxShadow};});if(a){focus={...a,tabs:i+1};break;}}
  assert.ok(focus,'Keyboard never reached a main enquiry link');
  assert.ok(focus.visibleFocus&&(focus.outlineWidth>0&&focus.outlineStyle!=='none'||focus.boxShadow!=='none'),'Enquiry has no visible keyboard focus');
  if(expected)assert.equal(new URL(focus.href).pathname.toLowerCase(),expected.toLowerCase(),'Enquiry recipient mismatch');
  await page.keyboard.press('Enter');const activated=await page.evaluate(()=>window.__ciEnquiry);assert.equal(activated,focus.href,'Keyboard activation not captured');
  return {...focus,activationPrevented:true};
}
async function relatedNavigation(page,row,origin) {
  const links=await page.locator('main a[href]').evaluateAll(items=>items.map((a,index)=>({index,href:a.href})));
  const candidates=links.map(link=>{const u=new URL(link.href);return {...link,url:u,target:u.origin===origin?rows.find(r=>r.route===unmount(u.pathname)&&r.id!==row.id):null};}).filter(link=>link.target);
  assert.ok(candidates.length,'No related approved page is reachable from main');
  const chosen=candidates[0],token='offer-browser-'+row.id+'-'+Date.now();await page.evaluate(value=>{window.__ciDocumentToken=value;},token);await page.locator('main a[href]').nth(chosen.index).click();
  await page.waitForURL(url=>unmount(url.pathname)===chosen.target.route,{timeout:15000});
  if(chosen.target.h1)await page.waitForFunction(expected=>document.querySelector('main h1')?.textContent.trim()===expected,chosen.target.h1);
  await page.waitForFunction(expected=>document.querySelector('link[rel="canonical"]')?.href===expected,chosen.target.canonical);
  const clientNavigation=await page.evaluate(value=>window.__ciDocumentToken===value,token);
  return {targetId:chosen.target.id,path:chosen.target.route,clientNavigation,documentReloaded:!clientNavigation};
}
function validateView(view,row){
  assert.equal(view.h1.length,1,'Expected exactly one main H1');if(row.h1)assert.equal(view.h1[0],row.h1,'H1 mismatch');
  assert.ok(view.title&&view.description,'Missing title/description');if(row.expectedTitle)assert.equal(view.title,row.expectedTitle,'Title mismatch');if(row.expectedDescription)assert.equal(view.description,row.expectedDescription,'Description mismatch');
  assert.deepEqual(view.canonical,[row.canonical],'Canonical mismatch');assert.doesNotMatch(view.robots+' '+view.googlebot,/noindex|nofollow/i,'Approved public leaf still noindex/nofollow');
  assert.equal(view.overflow,false,'Horizontal overflow');assert.equal(view.styleFailures.length,0,'Italic or serif main text');assert.equal(view.alignmentFailures.length,0,'Main copy is not left aligned');assert.equal(view.contrastFailures.length,0,'Eligible text contrast failure');
  assert.equal(view.images.filter(i=>!i.complete||i.width===0||!i.hasAlt).length,0,'Broken, pending, or unlabelled image');assert.equal(view.privateMarkers.length,0,'Private source marker in public page');
  assert.doesNotMatch(view.mainText,/review draft|publication review (?:is |are )?pending|commercial approval (?:is |and publication review are )?pending/i,'Editorial holding text on public page');
  assert.equal(view.jsonErrors.length,0,'Malformed JSON-LD');assert.equal(view.services.length,1,'Expected one Service schema');const s=view.services[0];assert.equal(s.name,view.h1[0],'Service name not visible H1');assert.equal(s.url,row.canonical,'Service URL mismatch');
  assert.ok(view.mainText.includes(s.description),'Service description not visible');assert.ok(s.provider?.name&&view.pageText.toLowerCase().includes(s.provider.name.toLowerCase()),'Service provider not visible');
  if(row.id==='t07'||/learning-and-capability-partner/.test(row.route))assert.match(s.provider.name,/public service transformation academy/i,'Incorrect learning provider');
  assert.doesNotMatch(JSON.stringify(s),/"(?:price|lowPrice|highPrice|priceCurrency|aggregateRating|ratingValue|availability)"\s*:/,'Unverified price/rating/availability schema');
}
async function main(){
  let browser;
  try{
    await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
    const modulePath=process.env.OFFER_PLAYWRIGHT_MODULE||'playwright';const {chromium}=require(modulePath);
    report.playwrightVersion=require(path.join(path.dirname(require.resolve(modulePath)),'package.json')).version;
    const launch={headless:true,timeout:20000};if(process.env.OFFER_BROWSER_EXECUTABLE)launch.executablePath=process.env.OFFER_BROWSER_EXECUTABLE;
    browser=await chromium.launch(launch);report.browser=browser.version();
    for(const width of [1440,390]){
      const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});context.setDefaultTimeout(10000);
      await context.route('**/*',route=>{const u=new URL(route.request().url());if(u.origin===origin||['data:','blob:','about:'].includes(u.protocol))return route.continue();report.blockedExternal.push({origin:u.origin,path:u.pathname,type:route.request().resourceType()});return route.abort('blockedbyclient');});
      let next=0;
      await Promise.all(Array.from({length:2},async()=>{while(next<rows.length){const row=rows[next++],page=await context.newPage(),assetFailures=[],runtimeErrors=[];page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)assetFailures.push({url:r.url(),status:r.status()});});page.on('pageerror',e=>runtimeErrors.push(String(e)));let view;
        try{const response=await page.goto(origin+mount(row.route),{waitUntil:'load',timeout:30000});assert.equal(response.status(),200,'Page HTTP status');await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,8000))]));await page.evaluate(async()=>{await Promise.allSettled([...document.images].map(i=>i.decode()));});view=await page.evaluate(inspectPage);validateView(view,row);const keyboard=await keyboardEnquiry(page,row);assert.equal(assetFailures.length,0,'Local asset/RSC failures');assert.equal(runtimeErrors.length,0,'Runtime JavaScript exceptions');
          const cdp=await context.newCDPSession(page),tree=(await cdp.send('Accessibility.getFullAXTree')).nodes.filter(n=>!n.ignored);const controls=tree.filter(n=>['link','button','textbox','combobox','checkbox','radio','switch','tab','slider','DisclosureTriangle'].includes(n.role?.value));assert.equal(controls.filter(n=>!String(n.name?.value||'').trim()).length,0,'Unnamed accessible control');await cdp.detach();
          if(row===rows[0]||row.id==='t07'||['c04','t06','g08','t25','c19'].includes(row.id)){await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(reportDir,String(row.id).replace(/[^a-z0-9_-]/gi,'_')+'-'+width+'.png'),fullPage:true});}
          const related=await relatedNavigation(page,row,origin);assert.equal(assetFailures.length,0,'Related navigation/RSC asset failures');assert.equal(runtimeErrors.length,0,'Related navigation runtime exceptions');
          delete view.mainText;delete view.pageText;report.records.push({id:row.id,path:row.route,width,status:200,...view,keyboard,related,namedControls:controls.length,assetFailures:[],runtimeErrors:[]});console.log('Passed',row.id,width);
        }catch(error){report.failures.push({id:row.id,path:row.route,width,error:String(error),view:view?{overflow:view.overflow,styleFailures:view.styleFailures,alignmentFailures:view.alignmentFailures,contrastFailures:view.contrastFailures,privateMarkers:view.privateMarkers}:null,assetFailures,runtimeErrors});console.error('Failed',row.id,width,String(error));try{await page.screenshot({path:path.join(reportDir,'FAIL-'+String(row.id).replace(/[^a-z0-9_-]/gi,'_')+'-'+width+'.png'),fullPage:true});}catch{} }
        finally{await page.close();}
      }}));
      const library=await context.newPage();try{assert.equal((await library.goto(origin+mount(libraryPath),{waitUntil:'load'})).status(),200,'Library HTTP status');const content=await library.locator('main').innerText();assert.doesNotMatch((await library.title())+' '+content,/\b\d+\s+(?:offers|offer pages|landing pages)\b|\b(?:one hundred|ninety-four)\s+(?:offers|pages)\b/i,'Public portfolio count');const links=(await library.locator('main a[href]').evaluateAll(a=>a.map(e=>new URL(e.href).pathname))).map(unmount);for(const row of rows)assert.ok(links.includes(row.route),'Library omits '+row.route);const finder=await library.evaluate(inspectPage);assert.equal(finder.overflow,false,'Finder horizontal overflow');assert.equal(finder.styleFailures.length+finder.alignmentFailures.length+finder.contrastFailures.length,0,'Finder typography/alignment/contrast');await library.screenshot({path:path.join(reportDir,'finder-'+width+'.png'),fullPage:true});report.library={path:libraryPath,noPortfolioCount:true,linkedPages:rows.length};(report.libraryViews||=[]).push({width,overflow:finder.overflow,contrastChecked:finder.contrastChecked,contrastFailures:finder.contrastFailures.length});}finally{await library.close();}
      await context.close();
    }
    const homepage=fs.readFileSync(path.join(out,'index.html'),'utf8').match(/<main\b[\s\S]*?<\/main>/)?.[0]||'';assert.ok(homepage,'Homepage main missing');assert.ok(!homepage.includes('href="'+libraryPath)&&!homepage.includes('href="'+mount(libraryPath)),'Unrequested library promotion in homepage main');report.homepage={noLibraryPromotionInMain:true};
    assert.equal(report.records.length,rows.length*2,'Not every approved page passed both viewports');
  }catch(error){report.fatal=String(error);}
  finally{report.cleanup={};if(browser){let timer;await Promise.race([browser.close().catch(error=>{report.cleanup.browserError=String(error);}),new Promise(resolve=>{timer=setTimeout(()=>{report.cleanup.browserCloseTimedOut=true;resolve();},10000);})]);clearTimeout(timer);}server.closeAllConnections?.();let timer;await Promise.race([new Promise(resolve=>server.close(resolve)),new Promise(resolve=>{timer=setTimeout(()=>{report.cleanup.serverCloseTimedOut=true;resolve();},2000);})]);clearTimeout(timer);report.finished=new Date().toISOString();report.segmentAliases=aliasUses;report.passed=!report.fatal&&report.failures.length===0&&report.records.length===rows.length*2;report.summary={approvedPages:rows.length,passedViews:report.records.length,failedViews:report.failures.length,expectedViews:rows.length*2};fs.writeFileSync(path.join(reportDir,'results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({passed:report.passed,...report.summary,fatal:report.fatal||null,cleanup:report.cleanup}));process.exitCode=report.passed?0:1;setImmediate(()=>process.exit(process.exitCode));}
}
main().catch(error=>{console.error(error);server.close();process.exitCode=1;});
