import { chromium } from '@playwright/test';

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e)));
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2200);

  const readState = async () => await page.evaluate(() => {
    const sel = document.querySelector('#skills [role="listbox"] > button[aria-selected="true"], #skills button[aria-pressed="true"]');
    const tiles = Array.from(document.querySelectorAll('#skills .grid > * p')).slice(0,3).map(p=>p.textContent);
    return { sel: sel ? sel.textContent.trim() : '(none)', tiles };
  });

  // Force a fully-settled scroll: stop Lenis, set scroll directly.
  await page.evaluate(() => {
    try { window.lenis?.stop?.(); } catch {}
    document.getElementById('skills').scrollIntoView();
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, document.getElementById('skills').offsetTop - 120);
  });
  await page.waitForTimeout(1500);

  console.log('initial:', JSON.stringify(await readState()));

  // A) Direct DOM click on the Languages button (bypasses coordinate/scroll noise)
  const directResult = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'))
      .find(b => /Languages/.test(b.textContent));
    if (!btn) return 'button not found';
    btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    return 'dispatched';
  });
  await page.waitForTimeout(700);
  console.log('after direct DOM click →', directResult, JSON.stringify(await readState()));

  // B) Now the real question: at the button center, what is the topmost element & does a coordinate click hit it?
  const probe = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'))
      .find(b => /Frontend/.test(b.textContent));
    const r = btn.getBoundingClientRect();
    const x = Math.round(r.left + r.width/2), y = Math.round(r.top + r.height/2);
    const top = document.elementFromPoint(x, y);
    const cs = top ? getComputedStyle(top) : null;
    return { x, y, topTag: top?.tagName, topCls: (top?.className?.toString()||'').slice(0,70),
             topText: (top?.textContent||'').trim().slice(0,20), topIsButton: top?.tagName==='BUTTON',
             z: cs?.zIndex, pe: cs?.pointerEvents,
             btnContainsPoint: top ? (top===btn || btn.contains(top)) : false };
  });
  console.log('Frontend button probe:', JSON.stringify(probe, null, 2));

  // C) Does the button's own box actually contain its center point? Check for transform offset
  const boxCheck = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'))
      .find(b => /Frontend/.test(b.textContent));
    const r = btn.getBoundingClientRect();
    const cs = getComputedStyle(btn);
    return { box: {l:Math.round(r.left),t:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)},
             transform: cs.transform, cursor: cs.cursor, display: cs.display, pe: cs.pointerEvents };
  });
  console.log('button box/style:', JSON.stringify(boxCheck, null, 2));

  console.log('PAGE ERRORS:', pageErrors.join('\n') || '(none)');
  await browser.close();
}
main().catch(e=>{console.error('FATAL',e.message);process.exit(1);});
