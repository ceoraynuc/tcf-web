// Records a ~50 s walkthrough (Playwright video). Usage: node scripts/record.cjs <outDir>
const { chromium } = require('playwright');
const out = process.argv[2] || '/tmp/rec';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: out, size: { width: 1440, height: 900 } } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4173/tcf-web/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3800);
  const bk = await (await p.$('.book__canvas')).boundingBox();
  for (let i = 0; i < 40; i++) { await p.mouse.move(bk.x + bk.width * (0.25 + 0.5 * i / 40), bk.y + bk.height * (0.5 + Math.sin(i / 4) * 0.15)); await p.waitForTimeout(25); }
  await p.mouse.move(10, 400); await p.waitForTimeout(2600);
  const scrollTo = async (y, ms) => {
    const from = await p.evaluate(() => window.scrollY); const steps = Math.round(ms / 33);
    for (let i = 1; i <= steps; i++) { const t = i / steps; const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; await p.mouse.wheel(0, 0); await p.evaluate((v) => window.scrollTo(0, v), from + (y - from) * e); await p.waitForTimeout(33); }
  };
  const top = (sel, off = 0) => p.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + window.scrollY + o, [sel, off]);
  await scrollTo(await top('.mq', -200), 2500);
  await scrollTo(await top('.mq', 250), 2000);
  await scrollTo(await top('#about', -70), 1800); await p.waitForTimeout(700);
  await scrollTo(await top('.wipe', 0) + 900 * 0.9, 2600); await p.waitForTimeout(600);
  const prog = await top('#programmes');
  await scrollTo(prog + 20, 1200); await scrollTo(prog + 900 * 3.4, 5500); await p.waitForTimeout(500);
  const ring = await top('#five-cs');
  await scrollTo(ring + 10, 1200); await scrollTo(ring + 900 * 2.1, 4500);
  await scrollTo(await top('#aliph', -70), 1800); await p.waitForTimeout(1600);
  await scrollTo(await top('.aliph__head', -80), 1500); await p.waitForTimeout(800);
  await scrollTo(await top('#campuses', -70), 1800); await p.waitForTimeout(600);
  for (const name of ['Lahore', 'Islamabad', 'Thario', 'Head Office']) { await p.click(`.place__btn:has-text("${name}")`); await p.waitForTimeout(1700); }
  await p.click('.chip:has-text("Schools")'); await p.waitForTimeout(600);
  await p.click('.place__btn:has-text("Schaffhausen")'); await p.waitForTimeout(1800);
  await scrollTo(await top('#stories', -70), 1800); await p.waitForTimeout(900);
  await scrollTo(await top('#donate', -70), 2200); await p.waitForTimeout(500);
  await p.click('.dchip:has-text("Support a Classroom")'); await p.waitForTimeout(400);
  await p.click('.seg button:has-text("Monthly")'); await p.waitForTimeout(500);
  for (let i = 0; i < 4; i++) { await p.click('.keypad button[aria-label="Delete digit"]'); await p.waitForTimeout(150); }
  for (const k of ['7', '5', '0', '0']) { await p.click(`.keypad button[aria-label="${k}"]`); await p.waitForTimeout(250); }
  await p.waitForTimeout(500);
  const kb = await (await p.$('.slide__knob')).boundingBox(); const tb = await (await p.$('.slide')).boundingBox();
  await p.mouse.move(kb.x + 20, kb.y + 20); await p.mouse.down();
  for (let i = 1; i <= 20; i++) { await p.mouse.move(kb.x + 20 + (tb.width - 40) * i / 20, kb.y + 20); await p.waitForTimeout(30); }
  await p.mouse.up(); await p.waitForTimeout(1200);
  await p.hover('[data-testid=official-donate]'); await p.waitForTimeout(1500);
  await scrollTo(await top('#contact', -70), 1800); await p.click('text=Copy the number'); await p.waitForTimeout(1300);
  await scrollTo(await p.evaluate(() => document.body.scrollHeight), 2500); await p.waitForTimeout(1500);
  await ctx.close(); await b.close();
})();
