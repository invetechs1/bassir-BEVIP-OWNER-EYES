/*
 * يختبر قراءة مخطط DWG في المتصفح (تحويله إلى DXF عبر LibreDWG WASM المرفَق) ثم رسم مناطق
 * التقدّم (داكنة/ساطعة) فوقه — نفس مبدأ اختبار drawing-boq-brightness لكن على مصدر DWG مباشرة.
 */
const H = require('./_harness');

(async () => {
  const browser = await H.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = [];
  page.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await H.serve(page);

  await page.goto('http://bassir.test/', { waitUntil: 'networkidle' });
  // لا حاجة لتسجيل دخول فعلي — فقط نضمن تحميل كل سكربتات الصفحة (بما فيها DwgViewer/DxfViewer)
  await page.waitForTimeout(300);

  const result = await page.evaluate(async () => {
    try {
      // 1) تحويل DWG إلى DXF داخل المتصفح عبر LibreDWG المُجمَّع كـ WASM
      const dxf = await window.DwgViewer.urlToDxf('/vendor/sample/sample-plan.dwg');
      // 2) تحليله بنفس عارض DXF الموجود مسبقاً
      const model = window.DxfViewer.parse(dxf);
      // 3) رسم مناطق داكنة/ساطعة فوقه
      const cv = document.createElement('canvas'); cv.width = 800; cv.height = 500;
      window.DxfViewer.drawModelProgress(cv, model, [
        { left: 0.05, top: 0.08, width: 0.42, height: 0.38, progress: 100 }, // منطقة ساطعة
        { left: 0.52, top: 0.08, width: 0.42, height: 0.38, progress: 0 }    // تبقى داكنة
      ]);
      // عيّنة بكسلات: المنطقة الساطعة يجب أن تحوي بكسلات خضراء أكثر من الداكنة
      const ctx = cv.getContext('2d');
      function litCount(x, y, w, h) {
        const d = ctx.getImageData(x, y, w, h).data;
        let n = 0;
        for (let i = 0; i < d.length; i += 4) { if (d[i + 1] > 120 && d[i + 1] > d[i] + 20) n++; }
        return n;
      }
      const bright = litCount(60, 60, 260, 150), shadow = litCount(460, 60, 260, 150);
      return { dxfLen: dxf.length, entities: model.entities.length, layers: Object.keys(model.layers).length, brightPx: bright, shadowPx: shadow };
    } catch (e) { return { error: e.message, stack: (e.stack || '').slice(0, 300) }; }
  });

  console.log('RESULT', JSON.stringify(result, null, 1));
  if (errs.length) console.log('JS errors:', errs.slice(0, 5).join(' | '));
  await browser.close();
  process.exit(result && !result.error && result.entities > 0 && result.brightPx > result.shadowPx ? 0 : 1);
})().catch(e => { console.error('HARNESS FAIL', e); process.exit(1); });
