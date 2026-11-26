import { chromium } from '@playwright/test';

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e)));
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2200);

  // Force settled scroll to projects
  await page.evaluate(() => {
    try { window.lenis?.stop?.(); } catch {}
    document.getElementById('projects').scrollIntoView();
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, document.getElementById('projects').offsetTop - 120);
  });
  await page.waitForTimeout(1500);

  // 1) Click row 0 center (description area)
  const row0 = await page.evaluate(() => {
    const row = document.querySelector('#projects .project-row, #projects .group');
    const r = row.getBoundingClientRect();
    return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) };
  });
  await page.mouse.click(row0.x, row0.y);
  await page.waitForTimeout(1200);
  console.log('After clicking row 0 center:', page.url());

  // Back home
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    try { window.lenis?.stop?.(); } catch {}
    document.getElementById('projects').scrollIntoView();
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, document.getElementById('projects').offsetTop - 120);
  });
  await page.waitForTimeout(1500);

  // 2) Click row 1 center
  const row1 = await page.evaluate(() => {
    const rows = document.querySelectorAll('#projects .project-row, #projects .group');
    const row = rows[1];
    const r = row.getBoundingClientRect();
    return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) };
  });
  await page.mouse.click(row1.x, row1.y);
  await page.waitForTimeout(1200);
  console.log('After clicking row 1 center:', page.url());

  // Back home
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    try { window.lenis?.stop?.(); } catch {}
    document.getElementById('projects').scrollIntoView();
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, document.getElementById('projects').offsetTop - 120);
  });
  await page.waitForTimeout(1500);

  // 3) Click Live Demo button on row 0 (should be disabled/placeholder)
  await page.evaluate(() => {
    const row = document.querySelectorAll('#projects .project-row, #projects .group')[0];
    const btn = row.querySelector('.row-action-link, a[rel="noopener noreferrer"]');
    if (btn) btn.click();
  });
  await page.waitForTimeout(800);
  console.log('After clicking demo btn:', page.url());

  // 4) Click GitHub button on row 0 (should be disabled/placeholder)
  await page.evaluate(() => {
    const row = document.querySelectorAll('#projects .project-row, #projects .group')[0];
    const btns = row.querySelectorAll('.row-action-link, a[rel="noopener noreferrer"]');
    if (btns.length > 1) btns[1].click();
  });
  await page.waitForTimeout(800);
  console.log('After clicking github btn:', page.url());

  // 5) Keyboard focus test: Tab to row 0
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    try { window.lenis?.stop?.(); } catch {}
    document.getElementById('projects').scrollIntoView();
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, document.getElementById('projects').offsetTop - 120);
  });
  await page.waitForTimeout(1500);

  await page.keyboard.press('Tab'); // skip nav
  await page.keyboard.press('Tab'); // skip nav
  await page.keyboard.press('Tab'); // skip nav
  await page.keyboard.press('Tab'); // into projects
  await page.waitForTimeout(500);
  const focus1 = await page.evaluate(() => document.activeElement?.tagName);
  console.log('Focus after 4 tabs:', focus1);

  console.log('PAGE ERRORS:', pageErrors.join('\n') || '(none)');
  await browser.close();
}
main().catch(e=>{console.error('FATAL',e.message);process.exit(1);});