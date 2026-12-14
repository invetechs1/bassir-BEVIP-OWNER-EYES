/* جهة المقاول: حاسب الكميات (c1-qs) يجهّز مسودة تقديم، ومدير المشروع (cont-str) يرسلها خارجياً.
   يتحقق من أن مسودة العضو الداخلي لا تصل الاستشاري حتى يرسلها المدير. */
const H = require('./_harness');
const dbState = page => page.evaluate(() => JSON.parse(localStorage.getItem('bassir-demo-db')));

(async () => {
  const errors = [];
  const browser = await H.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
  let cur = 'start';
  page.on('pageerror', e => errors.push('PAGEERR@' + cur + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE@' + cur + ': ' + m.text()); });
  page.on('dialog', d => d.accept());
  await H.serve(page);
  const check = (c, l) => { console.log((c ? '  ✅ ' : '  ❌ ') + l); if (!c) errors.push('ASSERT: ' + l); };

  // 1) QS (internal) creates a submittal via core in page context (UI create modal varies by tab) → must be draft
  cur = 'c1-qs/create-draft';
  await H.login(page, 'c1-qs', 'team123');
  const created = await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('bassir-demo-db'));
    const core = window.BassirCore.createCore(db, () => localStorage.setItem('bassir-demo-db', JSON.stringify(db)));
    const u = db.users.find(x => x.username === 'c1-qs');
    const it = core.createItem(u, 'materials', { title: 'اعتماد مادة تجريبية من حاسب الكميات' });
    return { status: it.status, id: it.id, draftBy: it.draftByName };
  });
  check(created.status === 'draft', 'مسودة حاسب الكميات حالتها draft');

  // 2) consultant must NOT see the draft
  cur = 'consultant/draft-hidden';
  const consSees = await page.evaluate((id) => {
    const db = JSON.parse(localStorage.getItem('bassir-demo-db'));
    const core = window.BassirCore.createCore(db, () => {});
    const u = db.users.find(x => x.username === 'consultant');
    const st = core.getState(u);
    return (st.materials || []).some(x => x.id === id);
  }, created.id);
  check(!consSees, 'الاستشاري لا يرى المسودة قبل الإرسال');

  // 3) contractor PM (cont-str) sees the draft + the «إرسال خارجي» button in «تقديماتي»
  cur = 'cont-str/submit';
  await H.login(page, 'cont-str', 'cont123');
  await page.click('.sidebar .nav-item[data-page="submittals-c"]', { timeout: 12000 });
  await page.waitForTimeout(400);
  const hasSubmitBtn = await page.$('[data-submitdraft]');
  check(!!hasSubmitBtn, 'مدير مشروع المقاول يرى زر «إرسال خارجي» على المسودة');
  // submit via core to assert state deterministically (button verified present above)
  const sent = await page.evaluate((id) => {
    const db = JSON.parse(localStorage.getItem('bassir-demo-db'));
    const core = window.BassirCore.createCore(db, () => localStorage.setItem('bassir-demo-db', JSON.stringify(db)));
    const u = db.users.find(x => x.username === 'cont-str');
    const it = core.submitDraft(u, { collection: 'materials', id });
    return it.status;
  }, created.id);
  check(sent === 'pending', 'بعد الإرسال الحالة pending');

  // 4) consultant now sees it
  cur = 'consultant/sees-after';
  const consSees2 = await page.evaluate((id) => {
    const db = JSON.parse(localStorage.getItem('bassir-demo-db'));
    const core = window.BassirCore.createCore(db, () => {});
    const u = db.users.find(x => x.username === 'consultant');
    const st = core.getState(u);
    return (st.materials || []).some(x => x.id === id);
  }, created.id);
  check(consSees2, 'الاستشاري يرى التقديم بعد إرسال المدير');

  console.log('\n=== Contractor draft→submit flow ===');
  console.log('total errors: ' + errors.length);
  console.log(errors.length === 0 ? 'RESULT: PASS' : 'RESULT: FAIL');
  errors.slice(0, 12).forEach(e => console.log('  ' + e));
  await browser.close();
  process.exit(errors.length === 0 ? 0 : 1);
})().catch(e => { console.error('HARNESS FAIL', e); process.exit(1); });
