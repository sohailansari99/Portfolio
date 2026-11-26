import { chromium } from '@playwright/test';

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const consoleMsgs = [];
  const pageErrors = [];
  page.on('console', m => consoleMsgs.push(`[${m.type()}] ${m.text()}`));
  page.on('pageerror', e => pageErrors.push(String(e)));

  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2200); // preloader (1.2s) + settle

  // Scroll to skills via real scroll, wait for Lenis to fully settle
  await page.evaluate(() => document.getElementById('skills').scrollIntoView());
  await page.waitForTimeout(2000); // lenis duration 1.2s + settle

  async function topAtXY(x, y) {
    return await page.evaluate(({x, y}) => {
      const el = document.elementFromPoint(x, y);
      if (!el) return { msg: 'NULL point' };
      const cs = getComputedStyle(el);
      let cls = (typeof el.className === 'string' ? el.className : (el.className?.baseVal || '')) .toString().slice(0, 90);
      return { tag: el.tagName, cls, text: (el.textContent||'').trim().slice(0,25), z: cs.zIndex, pe: cs.pointerEvents, pos: cs.position };
    }, { x, y });
  }

  // 1) hit-test each category button center (settled scroll)
  console.log('=== SKILLS: elementFromPoint at each button center ===');
  const btnData = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'));
    return btns.map(b => { const r = b.getBoundingClientRect(); return { label: b.textContent.trim().slice(0,18), x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) }; });
  });
  for (const b of btnData) {
    console.log(`"${b.label}" @(${b.x},${b.y}) →`, JSON.stringify(await topAtXY(b.x, b.y)));
  }

  // 2) real mouse click each category button, observe state
  console.log('\n=== SKILLS: real mouse click → state ===');
  const gridNames = async () => {
    const n = await page.evaluate(() => Array.from(document.querySelectorAll('#skills .grid > * p')).slice(0,3).map(p => p.textContent));
    const sel = await page.evaluate(() => {
      const s = document.querySelector('#skills [role="listbox"] > button[aria-selected="true"]');
      return s ? s.textContent.trim() : '(none)';
    });
    return { sel, first: n };
  };
  console.log('initial:', JSON.stringify(await gridNames()));
  for (const b of btnData.slice(1, 4)) { // Languages, Frontend, Backend
    const before = await page.evaluate(() => {
      const s = document.querySelector('#skills [role="listbox"] > button[aria-selected="true"]');
      return s ? s.textContent.trim() : '(none)';
    });
    await page.mouse.click(b.x, b.y);
    await page.waitForTimeout(900); // exit anim 0.3s + remount
    console.log(`clicked "${b.label}" (was ${before}) →`, JSON.stringify(await gridNames()));
  }

  // 3) projects rows: hit-test row center + title center, real click
  console.log('\n=== PROJECTS: elementFromPoint + real click ===');
  await page.evaluate(() => document.getElementById('projects').scrollIntoView());
  await page.waitForTimeout(2000);
  const rowInfo = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('#projects .group'));
    return rows.map((r, i) => {
      const rr = r.getBoundingClientRect();
      const link = r.querySelector('a[href^="/projects/"]');
      const lr = link ? link.getBoundingClientRect() : null;
      const titleEl = r.querySelector('div.md\\:col-span-5 > div');
      const tr = titleEl ? titleEl.getBoundingClientRect() : null;
      return { i, href: link?.getAttribute('href'), rowCx: Math.round(rr.left + rr.width/2), rowCy: Math.round(rr.top + rr.height/2),
               linkCx: lr ? Math.round(lr.left + lr.width/2) : 0, linkCy: lr ? Math.round(lr.top + lr.height/2) : 0,
               linkW: Math.round(lr?.width ?? 0), linkH: Math.round(lr?.height ?? 0),
               titleCx: tr ? Math.round(tr.left + tr.width/2) : 0, titleCy: tr ? Math.round(tr.top + tr.height/2) : 0 };
    });
  });
  for (const r of rowInfo) {
    console.log(`row ${r.i} ${r.href}`);
    console.log('  row center →', JSON.stringify(await topAtXY(r.rowCx, r.rowCy)));
    console.log(`  title center →`, JSON.stringify(await topAtXY(r.titleCx, r.titleCy)));
  }
  // real click on row 0 center (description area, should hit row)
  await page.mouse.click(rowInfo[0].rowCx, rowInfo[0].rowCy);
  await page.waitForTimeout(1200);
  console.log('URL after clicking row 0 center:', page.url());
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2200);

  console.log('\n=== CONSOLE ===');
  const interesting = consoleMsgs.filter(m => /error|fail/i.test(m));
  console.log(interesting.join('\n') || '(no console errors)');
  console.log('PAGE ERRORS:', pageErrors.join('\n') || '(none)');

  await browser.close();
}

main().catch(e => { console.error('FATAL:', e.message); process.exit(1); });
