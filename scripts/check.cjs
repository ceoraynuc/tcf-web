const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const errs = [];
  for (const reduced of [false, true]) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: reduced ? 'reduce' : 'no-preference', permissions: ['clipboard-read', 'clipboard-write'] });
    const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('http://localhost:4173/tcf-web/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1500);
    await p.click('.pill--sound >> nth=0').catch(()=>{});
    await p.click('text=Copy the number');
    const clip = await p.evaluate(() => navigator.clipboard.readText());
    const copied = await p.textContent('.contact__copy button >> nth=0');
    const n = await p.$$eval('.place__btn', (x) => x.length);
    for (let i = 0; i < n; i++) { await p.click(`.place__btn >> nth=${i}`); await p.waitForTimeout(reduced ? 50 : 900); }
    const dirs = await p.$$eval('.place.is-active a', (as) => as.map((a) => a.href));
    for (const f of ['Head office', 'Colleges', 'Schools']) { await p.click(`.chip:has-text("${f}")`); await p.waitForTimeout(300); console.log(f, await p.$$eval('.place', (x) => x.length)); }
    // ring label click
    await p.click('.ring__label >> nth=4'); await p.waitForTimeout(1500);
    const step = await p.textContent('.ring__count');
    // keyboard
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.keyboard.press('Tab'); const f1 = await p.evaluate(() => document.activeElement.textContent);
    // all external links have target + rel
    const bad = await p.$$eval('a[href^="http"]', (as) => as.filter((a) => a.target !== '_blank' || !a.rel.includes('noopener')).map((a) => a.href));
    const hashes = await p.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.getElementById(h.slice(1))));
    console.log({ reduced, clip, copied, places: n, lastDirections: dirs, step, firstTab: f1, badExternal: bad, brokenHashes: hashes });
    await ctx.close();
  }
  console.log('errors:', errs);
  await b.close();
})();
