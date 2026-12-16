// Screenshots every section at desktop + phone, exercises the interactions, logs console errors.
// Usage: npm run build && npx vite preview --port 4173 & node scripts/shoot.cjs [scale] [outDir]
const { chromium } = require('playwright');
const fs = require('fs');
const URL = 'http://localhost:4173/tcf-web/';
const scale = Number(process.argv[2] || 1);
const out = process.argv[3] || 'media/screens';
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const errors = [];
  const results = {};
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: scale, isMobile: name === 'phone', hasTouch: name === 'phone', permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`[${name}] ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`[${name}] pageerror: ${e.message}`));
    const r = (results[name] = {});
    await page.goto(URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${name}-00-intro.png` });
    await page.waitForTimeout(2600);
    r.introGone = !(await page.$('.intro'));
    const g = await page.$('.pkmap__svg');
    const gb = await g.boundingBox();
    for (let i = 0; i < 12; i++) await page.mouse.move(gb.x + gb.width * (0.2 + i / 30), gb.y + gb.height * (0.55 + i / 60));
    r.tip = await page.textContent('.pkmap__tip');
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${out}/${name}-01-hero.png` });
    const shot = async (n) => page.screenshot({ path: `${out}/${name}-${n}.png` });
    const go = async (sel, extra = 0) => {
      await page.evaluate(([s, e]) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 60 + e); }, [sel, extra]);
      await page.waitForTimeout(1700);
    };
    const pinAt = async (sel, f) => { await page.evaluate(([s, f]) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + window.innerHeight * f); }, [sel, f]); await page.waitForTimeout(1700); };
    await go('#about'); await shot('02-story');
    await page.evaluate(() => { const el = document.querySelector('.wipe'); window.scrollTo(0, el.offsetTop + el.offsetHeight - window.innerHeight * 1.05); }); await page.waitForTimeout(1500);
    await shot('03-wipe');
    await pinAt('#programmes', 1.2); await shot('04-programmes');
    await pinAt('#five-cs', 0.1); await shot('05-5cs-step1');
    await pinAt('#five-cs', 1.3); await shot('05b-5cs-step4');
    r.ringName = await page.textContent('.ring__name');
    await go('#aliph'); await shot('06-stats');
    await go('.aliph__head', -40);
    await page.hover('.letter >> nth=2').catch(() => page.focus('.letter >> nth=2'));
    if (name === 'phone') await page.focus('.letter >> nth=2');
    await page.waitForTimeout(600); await shot('07-aliph');
    await go('#campuses', 0);
    const counts = {};
    await page.fill('.loc-search', 'saya'); await page.waitForTimeout(200); r.searchSaya = await page.$$eval('.place', (x) => x.length); await page.fill('.loc-search', '');
    for (const f of ['Head office', 'Offices', 'College', 'Campuses', 'All']) { await page.click(`.chips .chip:has-text("${f}")`); await page.waitForTimeout(250); counts[f] = await page.textContent('.pager__count'); }
    r.filterCounts = counts;
    r.listScroll = await page.$eval('.places', (e) => e.scrollHeight - e.clientHeight);
    await page.click('.place__btn:has-text("Saya Foundation")');
    await page.waitForTimeout(2600);
    r.nowShowing = await page.textContent('.map__now strong');
    r.directions = await page.getAttribute('.map__now a:has-text("Directions")', 'href');
    r.tiles = await page.$$eval('.leaflet-tile-loaded', (x) => x.length);
    if (name === 'phone') { await go('.map', -10); } else { await go('#campuses', 80); }
    await shot('08-map-saya');
    await page.click('.place__btn:has-text("TCF College")').catch(async () => { await go('.places'); await page.click('.place__btn:has-text("TCF College")'); });
    await page.waitForTimeout(2600);
    if (name === 'phone') await go('.map', -10);
    await shot('08b-map-college');
    await go('#stories', 0); await page.waitForTimeout(800); await shot('09-stories');
    // drag the strip
    const rb = await (await page.$('.reels')).boundingBox();
    const x0 = await page.$eval('.reels__track', (t) => t.getBoundingClientRect().left);
    await page.mouse.move(rb.x + rb.width * 0.7, rb.y + rb.height / 2); await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(rb.x + rb.width * (0.7 - i * 0.04), rb.y + rb.height / 2);
    await page.mouse.up(); await page.waitForTimeout(1200);
    r.dragMoved = Math.round(x0 - (await page.$eval('.reels__track', (t) => t.getBoundingClientRect().left)));
    await shot('09b-stories-dragged');
    r.videoCards = await page.$$eval('.reel--video', (x) => x.length);
    await go('#involved'); await shot('10-involved');
    await go('#donate', 0);
    await page.click('.seg button:has-text("Monthly")');
    await page.click('.dchip:has-text("Rs 10,000")');
    await page.click('.cause:has-text("Educate a Child")');
    await page.fill('.gift__input input', '7500');
    await page.waitForTimeout(400);
    r.amount = await page.textContent('.gift__amount');
    await go('.gift', -20); await shot('11-donate');
    r.donateHref = await page.getAttribute('[data-testid=official-donate]', 'href');
    r.donateTarget = await page.getAttribute('[data-testid=official-donate]', 'target');
    const [popup] = await Promise.all([ctx.waitForEvent('page', { timeout: 4000 }).catch(() => null), page.click('[data-testid=official-donate]')]);
    r.donatePopup = popup ? popup.url() : null;
    if (popup) await popup.close();
    await go('#contact');
    await page.click('text=Copy the number');
    r.clipboard = await page.evaluate(() => navigator.clipboard.readText()).catch((e) => 'ERR ' + e.message);
    r.copiedLabel = await page.textContent('.contact__copy button >> nth=0');
    await shot('12-contact');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(1500);
    await shot('13-footer');
    if (name === 'phone') {
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(600);
      await page.click('.burger'); await page.waitForTimeout(400);
      await shot('14-menu');
      await page.click('.mobile-menu a:has-text("Stories")'); await page.waitForTimeout(1600);
      r.menuClosed = await page.isHidden('#mobile-menu');
      r.menuY = await page.evaluate(() => Math.round(window.scrollY));
    }
    r.overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    r.badExternal = await page.$$eval('a[href^="http"]', (as) => as.filter((a) => a.target !== '_blank' || !a.rel.includes('noopener')).map((a) => a.href));
    r.brokenHashes = await page.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.getElementById(h.slice(1))));
    await ctx.close();
  }
  // reduced motion
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[reduced] pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[reduced] ${m.text()}`); });
  await page.goto(URL, { waitUntil: 'domcontentloaded' }); await page.waitForTimeout(800);
  results.reduced = { introShown: !!(await page.$('.intro')) };
  await page.click('.place__btn:has-text("Naya Nazimabad")'); await page.waitForTimeout(500);
  results.reduced.now = await page.textContent('.map__now strong');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(500);
  results.reduced.overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await ctx.close();
  console.log(JSON.stringify(results, null, 1));
  console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
  await browser.close();
})();
