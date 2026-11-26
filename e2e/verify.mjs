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

  // Force a fully-settled scroll
  await page.evaluate(() => {
    try { window.lenis?.stop?.(); } catch {}
    document.getElementById('skills').scrollIntoView();
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, document.getElementById('skills').offsetTop - 120);
  });
  await page.waitForTimeout(1500);

  console.log('initial:', JSON.stringify(await readState()));

  // Real mouse click on Languages button
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'))
      .find(b => /Languages/.test(b.textContent));
    btn.click();
  });
  await page.waitForTimeout(700);
  console.log('after real click →', JSON.stringify(await readState()));

  // Click Frontend
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'))
      .find(b => /Frontend/.test(b.textContent));
    btn.click();
  });
  await page.waitForTimeout(700);
  console.log('after Frontend click →', JSON.stringify(await readState()));

  // Click Backend
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'))
      .find(b => /Backend/.test(b.textContent));
    btn.click();
  });
  await page.waitForTimeout(700);
  console.log('after Backend click →', JSON.stringify(await readState()));

  // Click Databases
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#skills [role="listbox"] > button'))
      .find(b => /Databases/.test(b.textContent));
    btn.click();
  });
  await page.waitForTimeout(700);
  console.log('after Databases click →', JSON.stringify(await readState()));

  console.log('PAGE ERRORS:', pageErrors.join('\n') || '(none)');
  await browser.close();
}
main().catch(e=>{console.error('FATAL',e.message);process.exit(1);});