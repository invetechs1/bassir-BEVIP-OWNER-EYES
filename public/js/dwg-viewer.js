/*
 * dwg-viewer.js — قراءة ملفات AutoCAD DWG داخل المتصفح مباشرةً.
 * يحمّل LibreDWG (WebAssembly) كسولاً ويحوّل DWG → DXF نصّي، ثم يُعرض ويُقاس
 * عبر نفس مسار DXF الموجود (window.DxfViewer)، فيرث ميزة الظل→الخطوط الناصعة
 * المرتبطة بجدول الكميات تلقائياً.
 *
 * الواجهة:  window.DwgViewer.toDxf(arrayBuffer)  -> Promise<dxfText>
 *           window.DwgViewer.urlToDxf(url)       -> Promise<dxfText>
 *
 * ملاحظة ترخيص: LibreDWG تحت GPL-3.0. للمنتج التجاري يُنصح باعتماد مسار
 * Autodesk APS/ODA (ترخيص تجاري) لضمان تغطية كل إصدارات DWG بنسبة 100%.
 */
(function () {
  'use strict';
  var modP = null;

  // تحميل وحدة LibreDWG (WASM) مرة واحدة فقط
  function load() {
    if (modP) return modP;
    modP = import('/vendor/libredwg/libredwg-web.js')
      .then(function (m) {
        var createModule = m && (m.default || m.createModule);
        if (typeof createModule !== 'function') throw new Error('تعذّر تحميل محرك LibreDWG');
        return createModule();
      })
      .catch(function (e) { modP = null; throw e; });
    return modP;
  }

  // يحوّل بايتات DWG إلى نص DXF
  function toDxf(arrayBuffer) {
    return load().then(function (mod) {
      var bytes = (arrayBuffer instanceof Uint8Array) ? arrayBuffer : new Uint8Array(arrayBuffer);
      if (!bytes.length) throw new Error('ملف DWG فارغ');
      var stamp = Date.now() + '_' + Math.floor(Math.random() * 1e6);
      var inName = 'in_' + stamp + '.dwg', outName = 'out_' + stamp + '.dxf';
      var dxf = null, rc = -1;
      try {
        mod.FS.writeFile(inName, bytes);
        rc = mod.dwg_write_dxf(inName, outName);
        try { dxf = mod.FS.readFile(outName, { encoding: 'utf8' }); } catch (e) { dxf = null; }
      } finally {
        try { mod.FS.unlink(inName); } catch (e) {}
        try { mod.FS.unlink(outName); } catch (e) {}
      }
      if (rc !== 0 || !dxf) throw new Error('تعذّر قراءة ملف DWG (رمز ' + rc + ') — قد يكون إصداراً غير مدعوم.');
      return dxf;
    });
  }

  // يجلب DWG من رابط (أو data URL) ويحوّله DXF
  function urlToDxf(url) {
    return fetch(new URL(url, location.href).href).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.arrayBuffer();
    }).then(toDxf);
  }

  window.DwgViewer = { toDxf: toDxf, urlToDxf: urlToDxf };
})();
