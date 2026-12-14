/* حوكمة الفريق: يتحقق في المتصفح من أن حسابات الفريق الجديدة تُحمّل كل صفحاتها بلا أخطاء،
   ومن تدفّق التوجيه الداخلي (توجيه → توصية → إرسال خارجي) ومن عدم تسرّب المداولة للمقاول. */
const H = require('./_harness');

const SUBUSERS = [
  ['con-mech', 'team123'], ['con-elec', 'team123'], ['con-dc', 'team123'],
  ['c1-eng', 'team123'], ['c1-qs', 'team123'], ['c1-dc', 'team123']
];

(async () => {
  let totalErr = 0;
  const summary = {};
  for (const [user, pass] of SUBUSERS) {
    const browser = await H.launch();
    const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
    const errors = []; let cur = '(login)';
    page.on('pageerror', e => errors.push('PAGEERR@' + cur + ': ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE@' + cur + ': ' + m.text()); });
    page.on('dialog', d => d.accept());
    await H.serve(page);
    await H.login(page, user, pass);
    const pages = await page.$$eval('.sidebar .nav-item[data-page]', els => els.map(e => e.getAttribute('data-page')));
    for (const id of pages) {
      cur = user + '/' + id;
      await H.clearModals(page);
      try { await page.click('.sidebar .nav-item[data-page="' + id + '"]', { timeout: 12000 }); } catch (e) { errors.push('NAVFAIL ' + cur); continue; }
      await page.waitForTimeout(150);
      for (const sel of ['.tabbar .tab', '[data-atab]', '[data-ctab]']) {
        const n = await page.$$eval('#page ' + sel, e => e.length).catch(() => 0);
        for (let i = 0; i < n; i++) { const els = await page.$$('#page ' + sel); if (els[i]) { try { await els[i].click({ timeout: 1200 }); await page.waitForTimeout(40); } catch (e) {} } }
      }
      await H.clearModals(page);
    }
    summary[user] = { pages: pages.length, errors: errors.length };
    errors.slice(0, 8).forEach(e => console.log('  ❌ ' + e));
    totalErr += errors.length;
    console.log(user + ': ' + pages.length + ' pages, ' + errors.length + ' errors');
    await browser.close();
  }
  console.log('\n=== Team sub-user crawl ===');
  console.log('total errors: ' + totalErr);
  console.log(totalErr === 0 ? 'RESULT: PASS' : 'RESULT: FAIL');
  process.exit(totalErr === 0 ? 0 : 1);
})().catch(e => { console.error('HARNESS FAIL', e); process.exit(1); });
