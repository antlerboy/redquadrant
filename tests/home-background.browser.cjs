/* eslint-disable @typescript-eslint/no-require-imports -- Standalone CommonJS browser test uses NODE_PATH for the pinned test runner. */
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const rules = require('../app/rules-data.json');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

let base = process.env.REDQUADRANT_BASE_URL;
let server;

(async () => {
  if (!base) {
    const root = path.resolve('out');
    const prefix = process.env.GITHUB_PAGES_BASE_PATH || '';
    server = http.createServer((req, res) => {
      try {
        let route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
        if (prefix && route.startsWith(prefix + '/')) route = route.slice(prefix.length);
        let file = path.resolve(root, '.' + route);
        if (file !== root && !file.startsWith(root + path.sep)) throw new Error('Invalid path');
        if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
        const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
        res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
        res.end(fs.readFileSync(file));
      } catch { res.writeHead(404); res.end(); }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    base = 'http://127.0.0.1:' + server.address().port + prefix + '/';
  }
  const browser = await chromium.launch({ headless: true });
  const checks = [];
  const mediaObservations = [];
  let publishedCommit = null;
  try {
    if (process.env.REDQUADRANT_BASE_URL) {
      const identity = await fetch(new URL('website-publication.json', base));
      assert.equal(identity.status, 200);
      const publication = await identity.json();
      assert(process.env.EXPECTED_RELEASE_SHA, 'Supply the exact expected published commit');
      assert.equal(publication.commit, process.env.EXPECTED_RELEASE_SHA);
      publishedCommit = publication.commit;
    }
    for (const width of [1365, 390]) {
      for (const reducedMotion of ['no-preference', 'reduce']) {
        const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
        await page.addInitScript(() => { Math.random = () => 0.5; });
        await page.goto(base, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(expected => document.querySelector('.practice-rule p')?.textContent === expected, rules[128]);
        const landscape = page.locator('#home-landscape');
        await landscape.waitFor({ state: 'attached' });
        assert.equal(await page.getByRole('button', { name: /(?:play|pause) (?:background|animation)/i }).count(), 0);
        assert.equal(await page.locator('.home-motion-toggle').count(), 0);
        assert.equal(await landscape.evaluate(video => video.controls), false);
        assert.equal(await landscape.evaluate(video => video.loop), true);
        assert.equal(await landscape.getAttribute('aria-hidden'), 'true');
        assert(await landscape.getAttribute('poster'));
        assert.match(await page.locator('.home-stage').evaluate(element => getComputedStyle(element).backgroundImage), /url\(/);
        if (reducedMotion === 'no-preference') {
          await page.waitForFunction(() => !document.querySelector('#home-landscape').paused, undefined, { timeout: 10000 });
          // Catch the former regression: a timer stopped the video at 4.5 seconds.
          await page.waitForTimeout(6200);
          assert.equal(await landscape.evaluate(video => video.paused), false, 'Background must still move after six seconds');
          const seconds = await landscape.evaluate(video => video.currentTime);
          await page.waitForTimeout(300);
          assert.notEqual(await landscape.evaluate(video => video.currentTime), seconds, 'Playback time must advance');
          const media = await landscape.evaluate(video => ({currentTime:video.currentTime,readyState:video.readyState,videoWidth:video.videoWidth,videoHeight:video.videoHeight,paused:video.paused,loop:video.loop,controls:video.controls,error:video.error?.code ?? null,currentSrc:video.currentSrc}));
          assert(media.readyState >= 2 && media.videoWidth > 0 && media.videoHeight > 0 && media.error === null, 'The public video must decode real frames without a media error');
          mediaObservations.push({width,reducedMotion,...media});
          assert.equal(await landscape.evaluate(video => getComputedStyle(video).opacity), '1');
          const surface = page.getByRole('switch', { name: 'Moving landscape background' });
          await surface.click({ position: { x: 5, y: 5 } });
          await page.waitForFunction(() => document.querySelector('#home-landscape').paused && document.querySelector('.home-motion-surface').getAttribute('aria-checked') === 'false');
          assert.equal(await surface.getAttribute('aria-checked'), 'false');
          await surface.focus();
          await page.keyboard.press('Space');
          await page.waitForFunction(() => !document.querySelector('#home-landscape').paused);
          await page.emulateMedia({ reducedMotion: 'reduce' });
          await page.waitForFunction(() => document.querySelector('#home-landscape').paused);
          await page.emulateMedia({ reducedMotion: 'no-preference' });
          await page.waitForFunction(() => !document.querySelector('#home-landscape').paused);
        } else {
          await page.waitForLoadState('networkidle');
          assert.equal(await landscape.evaluate(video => video.paused), true);
          assert.equal(await landscape.evaluate(video => video.currentTime), 0);
          assert.equal(await landscape.evaluate(video => getComputedStyle(video).display), 'none');
        }
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
        assert.equal(await page.locator('.home-directory li').evaluateAll(items => items.every(item => getComputedStyle(item).borderBottomStyle === 'none')), true);
        assert.equal(await page.locator('.home-directory a[href*="carbonreductionplan"]').count(), 0);
        assert.equal(await page.locator('footer a[href*="carbonreductionplan"]').count(), 1);
        const shed = page.locator('.tool-shed > a:not(.tool-email)');
        await shed.click();
        await page.waitForURL(/\/toolshed\/?$/);
        assert.match(await page.locator('h1').textContent(), /Tool Shed/i);
        checks.push(`${width}px / ${reducedMotion}: no buttons; persistent motion or reduced-motion still; background click and keyboard pause; footer carbon link; no grey list rules; Tool Shed click; no overflow`);
        await page.close();
      }
    }
    const denied = await browser.newPage({viewport:{width:1365,height:900},reducedMotion:'no-preference'});
    await denied.addInitScript(() => {
      Math.random = () => 0.5;
      const play = HTMLMediaElement.prototype.play;
      let first = true;
      HTMLMediaElement.prototype.play = function () {
        if (first) {
          first = false;
          return Promise.reject(new DOMException('Autoplay denied for this test', 'NotAllowedError'));
        }
        return play.call(this);
      };
    });
    await denied.goto(base, {waitUntil:'domcontentloaded'});
    await denied.waitForFunction(expected => document.querySelector('.practice-rule p')?.textContent === expected, rules[128]);
    const deniedVideo = denied.locator('#home-landscape');
    const retrySurface = denied.getByRole('switch', {name:'Moving landscape background'});
    assert.equal(await deniedVideo.evaluate(video => video.paused), true);
    assert.equal(await retrySurface.getAttribute('aria-checked'), 'false', 'The switch must not claim playback after autoplay was refused');
    await retrySurface.click({position:{x:5,y:5}});
    await denied.waitForFunction(() => {
      const video = document.querySelector('#home-landscape');
      return !video.paused && video.readyState >= 2 && video.videoWidth > 0 && video.currentTime > 0 && document.querySelector('.home-motion-surface').getAttribute('aria-checked') === 'true';
    });
    assert.equal(await retrySurface.getAttribute('aria-checked'), 'true');
    checks.push('Autoplay denied: truthful switch state; first background gesture retries and decodes video');
    await denied.close();
    const report = { status: 'passed', base, publishedCommit, checks, mediaObservations };
    if (process.env.PUBLIC_HOMEPAGE_REPORT) fs.writeFileSync(process.env.PUBLIC_HOMEPAGE_REPORT, JSON.stringify(report, null, 2) + '\n');
    console.log(JSON.stringify(report));
  } finally {
    await browser.close();
    if (server) await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  if (process.env.PUBLIC_HOMEPAGE_REPORT) fs.writeFileSync(process.env.PUBLIC_HOMEPAGE_REPORT, JSON.stringify({status:'failed',base,error:String(error)}, null, 2) + '\n');
  console.error(error);
  process.exitCode = 1;
});
