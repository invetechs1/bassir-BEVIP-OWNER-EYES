/**
 * بصير | طبقة الاتصال Api
 * وضعان:
 *  - الوضع المتصل: يتخاطب مع خادم Node عبر fetch
 *  - وضع الديمو (window.DEMO_MODE): يشغّل نفس نواة المنطق داخل المتصفح بلا خادم
 */
(function () {
  'use strict';

  const DEMO = !!window.DEMO_MODE;

  // المشروع المعروض حالياً — لربط كل إنشاء/رفع بمشروعه (عزل المشاريع)
  function currentProjectId() {
    try { return sessionStorage.getItem('bassir-project') || null; } catch (e) { return null; }
  }

  // ============ وضع الديمو: نواة داخل المتصفح ============
  let demoCore = null, demoUser = null;

  function demoInit() {
    if (demoCore) return;
    let db = null;
    try {
      const saved = localStorage.getItem('bassir-demo-db');
      if (saved) db = JSON.parse(saved);
    } catch (e) { /* تجاهل */ }
    const fresh = window.BassirSeed.buildSeed();
    if (!db || !db.meta || db.meta.version !== fresh.meta.version) db = fresh;
    demoCore = window.BassirCore.createCore(db, function persist() {
      try { localStorage.setItem('bassir-demo-db', JSON.stringify(db)); } catch (e) { /* تجاهل */ }
    });
    try {
      const su = sessionStorage.getItem('bassir-demo-user');
      if (su) demoUser = JSON.parse(su);
    } catch (e) { /* تجاهل */ }
  }

  function demoCall(path, method, body) {
    demoInit();
    const c = demoCore;
    if (path === '/api/login') {
      const user = c.login(body.username, body.password);
      demoUser = user;
      sessionStorage.setItem('bassir-demo-user', JSON.stringify(user));
      return { token: 'demo', user: user };
    }
    // ===== مسارات المنصّة العامة (بلا مصادقة — صفحة الهبوط) =====
    if (path === '/api/platform/plans') return c.publicPlans();
    if (path === '/api/platform/visit') return c.recordVisit();
    if (path === '/api/platform/register') return c.registerTenant(body);
    if (path === '/api/platform/subscribe') return c.subscribeTenant(body);
    if (!demoUser) { const e = new Error('يلزم تسجيل الدخول'); e.status = 401; throw e; }
    // ===== مسارات المنصّة (مالك المنصّة) =====
    if (path === '/api/platform/state') return c.platformState(demoUser);
    if (path === '/api/actions/platform-create-tenant') return c.createTenant(demoUser, body);
    if (path === '/api/actions/platform-pay-invoice') return c.payTenantInvoice(demoUser, body.invoiceId, body.card);
    if (path === '/api/actions/platform-set-status') return c.setTenantStatus(demoUser, body.tenantId, body.status, body.reason);
    if (path === '/api/actions/platform-run-billing') return c.runBilling(demoUser);
    if (path === '/api/logout') { demoUser = null; sessionStorage.removeItem('bassir-demo-user'); return { ok: true }; }
    if (path === '/api/me') return { user: demoUser };
    if (path === '/api/state') return c.getState(demoUser);
    if (path === '/api/summary/contractors') {
      const cid = demoUser.role === 'contractor' ? demoUser.contractorId : null;
      return c.db.contractors.filter(function (x) { return !cid || x.id === cid; }).map(c.contractorSummary);
    }
    let m = path.match(/^\/api\/collections\/(\w+)$/);
    if (m && method === 'POST') return c.createItem(demoUser, m[1], body);
    m = path.match(/^\/api\/collections\/(\w+)\/([\w-]+)$/);
    if (m && method === 'PUT') return c.updateItem(demoUser, m[1], m[2], body);
    if (m && method === 'DELETE') return c.deleteItem(demoUser, m[1], m[2]);
    if (path === '/api/actions/review') return c.review(demoUser, body);
    if (path === '/api/actions/resubmit') return c.resubmit(demoUser, body);
    if (path === '/api/actions/assign-submittal') return c.assignSubmittal(demoUser, body);
    if (path === '/api/actions/internal-review') return c.internalReview(demoUser, body);
    if (path === '/api/actions/submit-draft') return c.submitDraft(demoUser, body);
    if (path === '/api/actions/notify-read') return c.markNotificationsRead(demoUser);
    if (path === '/api/actions/profile') return c.updateProfile(demoUser, body);
    if (path === '/api/actions/record-health') return c.recordHealthSnapshot(demoUser, body);
    if (path === '/api/actions/report-executed-qty') return c.reportExecutedQty(demoUser, body);
    if (path === '/api/actions/approve-executed-qty') return c.approveExecutedQty(demoUser, body);
    if (path === '/api/actions/add-contractor') return c.addContractor(demoUser, body);
    if (path === '/api/actions/delete-contractor') return c.deleteContractor(demoUser, body.id);
    if (path === '/api/actions/add-project') return c.addProject(demoUser, body);
    if (path === '/api/actions/send-report') return c.sendReport(demoUser, body);
    const e = new Error('مسار غير معروف'); e.status = 404; throw e;
  }

  // ============ الواجهة الموحدة ============
  async function call(path, method, body) {
    method = method || 'GET';
    if (DEMO) {
      try { return structuredClone(demoCall(path, method, body)); }
      catch (e) { return Promise.reject(e); }
    }
    const headers = { 'Content-Type': 'application/json' };
    const token = sessionStorage.getItem('bassir-token');
    if (token) headers['Authorization'] = 'Bearer ' + token;
    const res = await fetch(path, {
      method: method, headers: headers,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(function () { return {}; });
    if (!res.ok) { const e = new Error(data.error || ('خطأ ' + res.status)); e.status = res.status; throw e; }
    return data;
  }

  window.Api = {
    demo: DEMO,
    async login(username, password) {
      const r = await call('/api/login', 'POST', { username: username, password: password });
      if (!DEMO) sessionStorage.setItem('bassir-token', r.token);
      sessionStorage.setItem('bassir-user', JSON.stringify(r.user));
      return r.user;
    },
    async logout() {
      try { await call('/api/logout', 'POST', {}); } catch (e) { /* تجاهل */ }
      sessionStorage.removeItem('bassir-token');
      sessionStorage.removeItem('bassir-user');
    },
    currentUser() {
      try { return JSON.parse(sessionStorage.getItem('bassir-user')); } catch (e) { return null; }
    },
    state() { return call('/api/state'); },
    contractorsSummary() { return call('/api/summary/contractors'); },
    create(collection, data) {
      // اربط كل سجل جديد بالمشروع المعروض حالياً (عزل المشاريع)
      const d = Object.assign({}, data);
      if (d.projectId == null) { const pid = currentProjectId(); if (pid) d.projectId = pid; }
      return call('/api/collections/' + collection, 'POST', d);
    },
    update(collection, id, patch) { return call('/api/collections/' + collection + '/' + id, 'PUT', patch); },
    remove(collection, id) { return call('/api/collections/' + collection + '/' + id, 'DELETE'); },
    review(opts) { return call('/api/actions/review', 'POST', opts); },
    assignSubmittal(opts) { return call('/api/actions/assign-submittal', 'POST', opts); },
    internalReview(opts) { return call('/api/actions/internal-review', 'POST', opts); },
    submitDraft(opts) { return call('/api/actions/submit-draft', 'POST', opts); },
    addContractor(p) { return call('/api/actions/add-contractor', 'POST', p); },
    deleteContractor(id) { return call('/api/actions/delete-contractor', 'POST', { id: id }); },
    addProject(p) { return call('/api/actions/add-project', 'POST', p); },
    sendReport(p) { return call('/api/actions/send-report', 'POST', p); },
    // ===== طبقة المنصّة (بصير بزنس) =====
    platformPlans() { return call('/api/platform/plans'); },
    platformVisit() { return call('/api/platform/visit', 'POST', {}); },
    platformRegister(p) { return call('/api/platform/register', 'POST', p); },
    platformSubscribe(p) { return call('/api/platform/subscribe', 'POST', p); },
    platformState() { return call('/api/platform/state'); },
    createTenant(p) { return call('/api/actions/platform-create-tenant', 'POST', p); },
    payTenantInvoice(invoiceId, card) { return call('/api/actions/platform-pay-invoice', 'POST', { invoiceId: invoiceId, card: card }); },
    setTenantStatus(tenantId, status, reason) { return call('/api/actions/platform-set-status', 'POST', { tenantId: tenantId, status: status, reason: reason }); },
    runBilling() { return call('/api/actions/platform-run-billing', 'POST', {}); },
    /** رفع ملف فعلي — opts: { category, versionOf } — في الديمو محاكاة بالاسم */
    async upload(file, opts) {
      opts = opts || {};
      if (DEMO) {
        // في الديمو: نقرأ الملف كـ data URL ليبقى قابلاً للعرض فعلياً (مخططات/صور/PDF)
        const url = await new Promise(function (res) {
          try {
            const r = new FileReader();
            r.onload = function () { res(r.result); };
            r.onerror = function () { res(''); };
            r.readAsDataURL(file);
          } catch (e) { res(''); }
        });
        return { name: file.name, url: url, demo: true, category: opts.category || 'أخرى' };
      }
      const token = sessionStorage.getItem('bassir-token');
      const headers = {
        'Authorization': 'Bearer ' + token,
        'Content-Type': file.type || 'application/octet-stream',
        'x-filename': encodeURIComponent(file.name)
      };
      const pid = opts.projectId || currentProjectId();
      if (pid) headers['x-project'] = pid;
      if (opts.category) headers['x-category'] = encodeURIComponent(opts.category);
      if (opts.versionOf) headers['x-version-of'] = opts.versionOf;
      const res = await fetch('/api/upload', { method: 'POST', headers: headers, body: file });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok) { const e = new Error(data.error || 'فشل رفع الملف'); throw e; }
      return data;
    },
    resubmit(p) { return call('/api/actions/resubmit', 'POST', p); },
    notifyRead() { return call('/api/actions/notify-read', 'POST', {}); },
    updateProfile(p) { return call('/api/actions/profile', 'POST', p); },
    recordHealth(projectId) { return call('/api/actions/record-health', 'POST', { projectId: projectId }); },
    reportExecutedQty(p) { return call('/api/actions/report-executed-qty', 'POST', p); },
    approveExecutedQty(p) { return call('/api/actions/approve-executed-qty', 'POST', p); },
    backup() {
      if (DEMO) return Promise.reject(new Error('النسخ الاحتياطي متاح في نسخة الخادم'));
      return call('/api/actions/backup', 'POST', {});
    },
    backups() {
      if (DEMO) return Promise.resolve([]);
      return call('/api/backups');
    },
    integrationsStatus() {
      if (DEMO) return Promise.resolve({ demo: true });
      return call('/api/integrations/status');
    },
    analyzePhoto(p) {
      if (DEMO) { const e = new Error('التحليل الحقيقي متاح في نسخة الخادم بعد إضافة ANTHROPIC_API_KEY'); e.status = 503; return Promise.reject(e); }
      return call('/api/actions/analyze-photo', 'POST', p);
    },
    resetDemo() {
      if (DEMO) { localStorage.removeItem('bassir-demo-db'); demoCore = null; }
    }
  };
})();
