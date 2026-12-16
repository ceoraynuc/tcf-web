// Records a walkthrough of the built site (npx vite preview --port 4173 must be running).
// Output: media/raw/*.webm → convert with ffmpeg (see README).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: 'media/raw', size: { width: 1280, height: 720 } } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4173/tcf-web/');
  await p.waitForTimeout(3000);
  const g = await (await p.$('.pkmap__svg')).boundingBox();
  for (let i = 0; i < 30; i++) { await p.mouse.move(g.x + g.width * (0.2 + i / 50), g.y + g.height * (0.3 + i / 80)); await p.waitForTimeout(40); }
  const glide = async (to, ms = 2500) => {
    const from = await p.evaluate(() => window.scrollY);
    const steps = Math.round(ms / 40);
    for (let i = 1; i <= steps; i++) { await p.mouse.wheel(0, (to - from) / steps); await p.waitForTimeout(40); }
    await p.waitForTimeout(500);
  };
  const y = (sel, off = 0) => p.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + window.scrollY + o, [sel, off]);
  await glide(await y('#about', -60));
  await glide(await y('#programmes', 900), 3500);
  await glide(await y('#five-cs', 2 * 720), 5000);
  await glide(await y('#aliph', -40));
  await glide(await y('.aliph__head', -60), 1500);
  for (let i = 0; i < 5; i++) { await p.hover(`.letter >> nth=${i}`); await p.waitForTimeout(450); }
  await glide(await y('#campuses', -40), 2000);
  for (const n of ['Saya Foundation', 'TCF College', 'Taiser Town']) { await p.fill('.loc-search', n); await p.click(`.place__btn:has-text("${n}")`); await p.waitForTimeout(3200); }
  await p.fill('.loc-search', '');
  await p.click('.chips .chip:has-text("Campuses")'); await p.waitForTimeout(900);
  await glide(await y('#stories', -40), 2000);
  await glide(await y('#stories', 300), 2500);
  const r = await (await p.$('.reels')).boundingBox();
  await p.mouse.move(r.x + r.width * 0.75, r.y + r.height / 2); await p.mouse.down();
  for (let i = 0; i < 25; i++) { await p.mouse.move(r.x + r.width * (0.75 - i * 0.02), r.y + r.height / 2); await p.waitForTimeout(30); }
  await p.mouse.up(); await p.waitForTimeout(1200);
  await glide(await y('#donate', -40), 2500);
  await glide(await y('.gift', -80), 800);
  await p.click('.seg button:has-text("Monthly")'); await p.waitForTimeout(500);
  await p.click('.dchip:has-text("Rs 10,000")'); await p.waitForTimeout(500);
  await p.click('.cause:has-text("Support a Classroom")'); await p.waitForTimeout(500);
  await p.hover('[data-testid=official-donate]'); await p.waitForTimeout(900);
  await glide(await y('#contact', -40), 2000);
  await p.click('text=Copy the number'); await p.waitForTimeout(900);
  await glide(await p.evaluate(() => document.body.scrollHeight), 2500);
  await p.waitForTimeout(1500);
  await ctx.close(); await b.close();
})();
