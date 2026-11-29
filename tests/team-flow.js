/* تدفّق الحوكمة عبر واجهة المتصفح فعلياً:
   استشاري يوجّه SD1 لمهندس الميكانيكا → المهندس يوصي → الاستشاري يعتمد.
   ويتحقق من حالة قاعدة الديمو بعد كل خطوة ومن عدم تسرّب المداولة للمقاول. */
const H = require('./_harness');

function dbState(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('bassir-demo-db')));
}
async function gotoApprovals(page) {
  await page.click('.sidebar .nav-item[data-page="submittals"]', { timeout: 12000 });
  await page.waitForTimeout(250);
  const t = await page.$('.tabbar .tab[data-tab="my-decision"]');
  if (t) { await t.click(); await page.waitForTimeout(250); }
  const sd = await page.$('[data-atab="shopDrawings"]');
  if (sd) { await sd.click(); await page.waitForTimeout(250); }
}

(async () => {
  const errors = [];
  const browser = await H.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
  let cur = 'start';
  page.on('pageerror', e => errors.push('PAGEERR@' + cur + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE@' + cur + ': ' + m.text()); });
  page.on('dialog', d => d.accept());
  await H.serve(page);

  function check(cond, label) { console.log((cond ? '  ✅ ' : '  ❌ ') + label); if (!cond) errors.push('ASSERT: ' + label); }

  // 1) consultant PM routes SD1 to mechanical engineer
  cur = 'consultant/assign';
  await H.login(page, 'consultant', 'consult123');
  await gotoApprovals(page);
  const assignBtn = await page.$('[data-assign="SD1"]');
  check(!!assignBtn, 'زر «توجيه» يظهر للاستشاري على SD1');
  await assignBtn.click(); await page.waitForTimeout(200);
  // pick con-mech (U10) in the select
  await page.selectOption('#as-eng', 'U10').catch(() => {});
  await page.click('#as-ok'); await page.waitForTimeout(300);
  let db = await dbState(page);
  let sd1 = db.shopDrawings.find(x => x.id === 'SD1');
  check(sd1.assignedTo === 'U10', 'SD1.assignedTo = U10 (مهندس الميكانيكا)');

  // 2) consultant engineer (con-mech) records internal recommendation; must NOT see external review button
  cur = 'con-mech/internal-review';
  await H.login(page, 'con-mech', 'team123');
  await gotoApprovals(page);
  const irev = await page.$('[data-irev="SD1"]');
  const extReview = await page.$('[data-review="SD1"]');
  check(!!irev, 'المهندس يرى زر «توصية الفريق» على SD1');
  check(!extReview, 'المهندس لا يرى زر «مراجعة وقرار» الخارجي (محجوب)');
  await irev.click(); await page.waitForTimeout(200);
  await page.selectOption('#ir-rec', 'approve').catch(() => {});
  await page.fill('#ir-notes', 'المسارات مطابقة للمواصفات').catch(() => {});
  await page.click('#ir-ok'); await page.waitForTimeout(300);
  db = await dbState(page);
  sd1 = db.shopDrawings.find(x => x.id === 'SD1');
  check(sd1.internalReview && sd1.internalReview.recommendation === 'approve', 'SD1.internalReview = approve');

  // 3) consultant PM issues final external decision
  cur = 'consultant/decision';
  await H.login(page, 'consultant', 'consult123');
  await gotoApprovals(page);
  const reviewBtn = await page.$('[data-review="SD1"]');
  check(!!reviewBtn, 'الاستشاري (المدير) يرى زر «مراجعة وقرار»');
  await reviewBtn.click(); await page.waitForTimeout(200);
  await page.selectOption('#rv-status', 'approved').catch(() => {});
  await page.click('#rv-ok'); await page.waitForTimeout(300);
  db = await dbState(page);
  sd1 = db.shopDrawings.find(x => x.id === 'SD1');
  check(sd1.status === 'approved', 'SD1.status = approved بعد قرار المدير');

  // 4) contractor (C2 = cont-arch) must NOT see the internal deliberation on SD1
  cur = 'cont-arch/leak-check';
  await H.login(page, 'cont-arch', 'cont123');
  await page.click('.sidebar .nav-item[data-page="submittals-c"]', { timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(300);
  const leak = await page.evaluate(() => {
    const raw = sessionStorage.getItem('bassir-demo-user');
    return null; // المداولة تُحجب على الخادم عبر sanitizeTeamGovernance، نتحقق منها أدناه عبر الحالة
  });
  // التحقق الحقيقي: استدعاء حالة المقاول عبر النواة في الصفحة
  const contractorSees = await page.evaluate(() => {
    try {
      const db = JSON.parse(localStorage.getItem('bassir-demo-db'));
      const core = window.BassirCore.createCore(db, function () {});
      const u = db.users.find(x => x.username === 'cont-arch');
      const st = core.getState(u);
      const sd = (st.shopDrawings || []).find(x => x.id === 'SD1');
      return { found: !!sd, assignedTo: sd && sd.assignedTo, internalReview: sd && sd.internalReview };
    } catch (e) { return { err: e.message }; }
  });
  check(contractorSees.found && !contractorSees.assignedTo && !contractorSees.internalReview,
    'المقاول يرى SD1 لكن بلا assignedTo/internalReview (لا تسرّب)');

  console.log('\n=== Team governance flow ===');
  console.log('total errors: ' + errors.length);
  console.log(errors.length === 0 ? 'RESULT: PASS' : 'RESULT: FAIL');
  errors.slice(0, 12).forEach(e => console.log('  ' + e));
  await browser.close();
  process.exit(errors.length === 0 ? 0 : 1);
})().catch(e => { console.error('HARNESS FAIL', e); process.exit(1); });
