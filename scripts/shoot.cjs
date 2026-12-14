// Screenshots every section at desktop + phone; logs console errors. Usage: node scripts/shoot.cjs [scale] [outDir]
const { chromium } = require('playwright');
const URL = 'http://localhost:4173/tcf-web/';
const scale = Number(process.argv[2] || 1);
const out = process.argv[3] || 'media/screens';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const errors = [];
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: scale, isMobile: name === 'phone', hasTouch: name === 'phone' });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !m.text().includes('GL Driver'))) errors.push(`[${name}] ${m.type()}: ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`[${name}] pageerror: ${e.message}`));
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${name}-00-intro.png` });
    await page.waitForTimeout(4200);
    const book = await page.$('.book__canvas');
    const b = await book.boundingBox();
    for (let i = 0; i < 20; i++) await page.mouse.move(b.x + b.width * (0.3 + i / 40), b.y + b.height * (0.45 + Math.sin(i / 3) * 0.1));
    await page.waitForTimeout(150);
    await page.screenshot({ path: `${out}/${name}-01b-hero-stirred.png` });
    await page.mouse.move(5, 300);
    await page.waitForTimeout(4500);
    await page.screenshot({ path: `${out}/${name}-01-hero.png` });
    const go = async (sel, extra = 0) => {
      await page.evaluate(([s, e]) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 72 + e); }, [sel, extra]);
      await page.waitForTimeout(2000);
    };
    const pinAt = async (sel, frac, len) => { await page.evaluate(([s, f, l]) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + window.innerHeight * l * f); }, [sel, frac, len]); await page.waitForTimeout(2000); };
    await go('.mq', -40); await page.screenshot({ path: `${out}/${name}-02-marquee.png` });
    await go('.mq', 260); await page.screenshot({ path: `${out}/${name}-02b-chips.png` });
    await go('#about'); await page.screenshot({ path: `${out}/${name}-03-story.png` });
    await go('.timeline', -40); await page.screenshot({ path: `${out}/${name}-03b-timeline.png` });
    await page.evaluate(() => { const el = document.querySelector('.wipe'); window.scrollTo(0, el.offsetTop + el.offsetHeight - window.innerHeight * 1.05); }); await page.waitForTimeout(2000);
    await page.screenshot({ path: `${out}/${name}-04-wipe.png` });
    await pinAt('#programmes', 0.2, 1); await page.screenshot({ path: `${out}/${name}-05-programmes.png` });
    await pinAt('#programmes', 2.1, 1); await page.screenshot({ path: `${out}/${name}-05b-programmes.png` });
    await pinAt('#five-cs', 1.1, 1); await page.screenshot({ path: `${out}/${name}-06-5cs-ring.png` });
    await go('#aliph'); await page.screenshot({ path: `${out}/${name}-07-stats.png` });
    await go('.aliph__head', -40); await page.screenshot({ path: `${out}/${name}-08-aliph.png` });
    await go('#campuses');
    await page.click('.chip:has-text("Regional offices")');
    await page.waitForTimeout(300);
    await page.click('.place__btn:has-text("Lahore")');
    await page.waitForTimeout(2200);
    await page.screenshot({ path: `${out}/${name}-09-map-lahore.png` });
    if (name === 'phone') { await go('.map', -20); await page.screenshot({ path: `${out}/${name}-09b-map.png` }); }
    await go('#stories'); await page.screenshot({ path: `${out}/${name}-10-stories.png` });
    await go('.rail-head', -60); await page.click('button[aria-label="Next story"]'); await page.waitForTimeout(800); await page.screenshot({ path: `${out}/${name}-11-story-cards.png` });
    await go('#involved'); await page.screenshot({ path: `${out}/${name}-12-involved.png` });
    await go('#donate');
    await page.click('.dchip:has-text("Educate a Child")');
    await page.click('.seg button:has-text("Monthly")');
    await page.click('.dchip:has-text("Rs 10,000")');
    for (const k of ['del', 'del', 'del']) await page.click('.keypad button[aria-label="Delete digit"]');
    for (const k of ['5', '0', '0']) await page.click(`.keypad button[aria-label="${k}"]`);
    await page.waitForTimeout(400);
    await go('.phone', -10);
    await page.screenshot({ path: `${out}/${name}-13-donate-amount.png` });
    const knob = await page.$('.slide__knob'); const kb = await knob.boundingBox(); const tb = await (await page.$('.slide')).boundingBox();
    await page.mouse.move(kb.x + 20, kb.y + 20); await page.mouse.down();
    for (let i = 1; i <= 12; i++) await page.mouse.move(kb.x + 20 + (tb.width - 40) * i / 12, kb.y + 20);
    await page.mouse.up();
    await page.waitForTimeout(900);
    await go('.phone', -10);
    await page.screenshot({ path: `${out}/${name}-14-donate-review.png` });
    const href = await page.getAttribute('[data-testid=official-donate]', 'href');
    const target = await page.getAttribute('[data-testid=official-donate]', 'target');
    const amt = await page.textContent('.amount--sm');
    console.log(name, 'donate link:', href, target, 'amount:', amt);
    await go('#contact'); await page.screenshot({ path: `${out}/${name}-15-contact.png` });
    await go('.cform', -40); await page.screenshot({ path: `${out}/${name}-16-contact-form.png` });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(1500);
    await page.screenshot({ path: `${out}/${name}-17-footer.png` });
    if (name === 'phone') {
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(600);
      await page.click('.burger'); await page.waitForTimeout(400);
      await page.screenshot({ path: `${out}/${name}-18-menu.png` });
      await page.click('.mobile-menu a:has-text("Stories")'); await page.waitForTimeout(1500);
      console.log('menu closed:', await page.isHidden('#mobile-menu'), 'y=', await page.evaluate(() => Math.round(window.scrollY)));
    }
    console.log(name, 'horizontal overflow px:', await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
    await ctx.close();
  }
  console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
  await browser.close();
})();
