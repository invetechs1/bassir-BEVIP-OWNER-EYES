/* بصير | طبقة المنصّة (بصير بزنس): لوحة المالك، المشتركون، الفواتير، الباقات.
   تعرض مؤشرات الأعمال (MRR/الإيراد)، تدير المستأجرين (تفعيل/إيقاف)، وتحصّل الفواتير. */
(function () {
  'use strict';
  const VS = window.ViewsShared;
  const esc = VS.esc, money = VS.money, toast = VS.toast, modal = VS.modal, pill = VS.pill;
  const t = I18n.t;

  I18n.registerDict({
    'لوحة بصير بزنس': 'Bassir Business Dashboard',
    'نظرة على اشتراكات ودخل منصّتك': "An overview of your platform's subscriptions and revenue",
    'صفحة التسويق': 'Marketing page',
    'تشغيل الفوترة الآن': 'Run billing now',
    'الدخل الشهري المتكرر (MRR)': 'Monthly Recurring Revenue (MRR)',
    'سنوياً': 'Annual',
    'شهر': 'month',
    'إجمالي الإيراد المحصّل': 'Total collected revenue',
    'هذا الشهر': 'This month',
    'المشتركون الفعّالون': 'Active subscribers',
    'مشروع': 'project(s)',
    'مستخدم': 'user(s)',
    'مستحقّات غير محصّلة': 'Outstanding receivables',
    'متأخرة': 'overdue',
    'غير مدفوعة': 'unpaid',
    'نمو النظام': 'System growth',
    'مقارنةً بالشهر الماضي': 'vs last month',
    'مشتركون جدد هذا الشهر': 'New subscribers this month',
    'الشهر الماضي': 'Last month',
    'نمو الدخل المتكرر (MRR)': 'Recurring revenue growth (MRR)',
    'كان': 'was',
    '📈 الدخل المتكرر ينمو مع كل مشترك جديد ومع كل مشروع يُضاف لمحفظة العملاء.':
      '📈 Recurring revenue grows with every new subscriber and every project added to the client portfolio.',
    'قمع التحويل': 'Conversion funnel',
    'من زائر إلى مشترك': 'From visitor to subscriber',
    '👀 زوّار دخلوا النظام': '👀 Visitors who entered',
    '📝 سجّلوا شركاتهم': '📝 Registered their companies',
    '💳 اشتركوا ودفعوا': '💳 Subscribed & paid',
    'نسبة التحويل': 'Conversion rate',
    'سجّلوا ولم يدفعوا بعد': 'registered but not yet paid',
    'زاروا ولم يسجّلوا': 'visited but did not register',
    '💡 كل زائر لم يشترِ هو فرصة بيع — تابعهم لرفع نسبة التحويل.':
      '💡 Every non-buying visitor is a sales opportunity — follow up to raise conversion.',
    'الإيراد الشهري': 'Monthly revenue',
    'من الفواتير المدفوعة': 'from paid invoices',
    'لا إيراد بعد': 'No revenue yet',
    'المشتركون حسب الحالة': 'Subscribers by status',
    'التسعير:': 'Pricing:',
    'لكل مشروع / شهر — مشروعان =': 'per project / month — two =',
    'ثلاثة =': 'three =',
    'وهكذا.': 'and so on.',
    'لماذا يشترك العميل في بصير — عيون المالك؟': 'Why does a client subscribe to Bassir — Owner Eyes?',
    'قيمة تبيعها لكل دور': 'Value you sell to each role',
    '👁 للمالك': '👁 For the Owner',
    'يرى مشروعه مباشرةً دون زيارة الموقع': 'See the project directly without visiting the site',
    'خريطة إنجاز على مخططاته الحقيقية تضيء مع التنفيذ': 'A progress map on the real drawings that lights up as work is executed',
    'تقارير دورية ومؤشر صحة مالي/زمني': 'Periodic reports and a financial/schedule health index',
    'قرارات واعتمادات موثّقة بالاسم والوقت': 'Decisions and approvals logged by name and time',
    '🏛️ للاستشاري': '🏛️ For the Consultant',
    'مراجعة واعتماد المستخلصات والطلبات في مكان واحد': 'Review and approve payment certificates and requests in one place',
    'سجلّ مكتب فني كامل (RFI/WIR/مخالفات)': 'A full technical-office log (RFI/WIR/NCR)',
    'ربط الكميات بالمخططات والنماذج': 'Linking BOQ quantities to drawings and models',
    'تقليل الورق والمراسلات المبعثرة': 'Less paper and scattered correspondence',
    '👷 للمقاول': '👷 For the Contractor',
    'رفع جداول الكميات والبرنامج والمستخلصات بسهولة': 'Easily submit BOQs, schedules and payment certificates',
    'متابعة المنجز والمتبقّي والتأخير لكل بند': 'Track done/remaining/delay for every item',
    'توثيق أعماله وطلبات الاستلام': 'Document work and inspection requests',
    'سرعة التحصيل بعد الاعتماد': 'Faster collection after approval',
    'تمّت الفوترة — أُصدرت': 'Billing done —',
    'فاتورة، أُوقف': 'invoice(s) issued,',
    'مشترك متأخر': 'overdue subscriber(s) suspended',
    // المشتركون
    'المشتركون (المستأجرون)': 'Subscribers (tenants)',
    'كل عميل اشترى النظام': 'Every client who bought the system',
    'إضافة مشترك': 'Add subscriber',
    'يعرض لك: الشركة، الباقة، عدد مشاريعها، قيمة الاشتراك (شهري/سنوي)، بداية ونهاية الاشتراك، الحالة، وآخر دفع والتجديد القادم.':
      'Shows: company, plan, number of projects, subscription value (monthly/annual), start and end of subscription, status, last payment and next renewal.',
    'الشركة': 'Company',
    'الباقة': 'Plan',
    'المشاريع': 'Projects',
    'قيمة الاشتراك': 'Subscription value',
    'مدّة الاشتراك': 'Subscription period',
    'الحالة': 'Status',
    'آخر دفع · التجديد': 'Last payment · renewal',
    'لا مشتركون بعد': 'No subscribers yet',
    'إلى': 'to',
    'تجديد': 'renews',
    'تفعيل': 'Activate',
    'إيقاف': 'Suspend',
    'فواتير': 'Invoices',
    'فُعّل المشترك': 'Subscriber activated',
    'أُوقف المشترك': 'Subscriber suspended',
    'إيقاف يدوي من المالك': 'Manual suspension by owner',
    'اسم الشركة': 'Company name',
    'اسم المسؤول': 'Contact name',
    'البريد': 'Email',
    'الجوال': 'Mobile',
    'عدد المشاريع': 'Number of projects',
    'الحالة الأولية': 'Initial status',
    'فعّال فوراً': 'Active now',
    'تجريبي 14 يوم': 'Trial 14 days',
    'بانتظار الدفع': 'Awaiting payment',
    'حفظ': 'Save',
    'إلغاء': 'Cancel',
    'أدخل اسم الشركة': 'Enter the company name',
    'أُضيف المشترك': 'Subscriber added',
    'فواتير ': 'Invoices of ',
    'الرقم': 'No.',
    'الفترة': 'Period',
    'المبلغ': 'Amount',
    'لا فواتير': 'No invoices',
    'تم': 'Done',
    // الفواتير
    'الفواتير والتحصيل': 'Invoices & collection',
    'تشغيل الفوترة (إصدار + إيقاف المتأخرين)': 'Run billing (issue + suspend overdue)',
    'الفوترة تلقائية شهرياً لكل مشترك فعّال؛ وعند تأخّر السداد يُوقف الحساب آلياً حتى الدفع.':
      'Billing is automatic monthly for every active subscriber; on late payment the account is auto-suspended until paid.',
    'المشترك': 'Subscriber',
    'التفصيل': 'Breakdown',
    'التاريخ': 'Date',
    'تحصيل': 'Collect',
    'دُفعت': 'Paid',
    'تستحق': 'Due',
    'حُصّلت الفاتورة — أُعيد تفعيل الحساب إن كان موقوفاً': 'Invoice collected — account reactivated if it was suspended',
    'أُصدرت': 'Issued',
    'فاتورة، أُوقف ': 'invoice(s),',
    'مشترك': 'subscriber(s) suspended',
    // الباقات
    'الباقات والتسعير': 'Plans & pricing',
    'التسعير لكل مشروع / شهر': 'Pricing per project / month',
    'مشروع / شهر': 'project / month',
    '💡 مثال: مالك لديه 3 مشاريع على الباقة القياسية =': '💡 Example: an owner with 3 projects on the Standard plan =',
    'شهرياً.': 'per month.',
    'فتح صفحة التسويق والتسجيل': 'Open the marketing & sign-up page',
    // شارات الحالة
    'فعّال': 'Active', 'تجريبي': 'Trial', 'موقوف': 'Suspended',
    'مدفوعة': 'Paid', 'غير مدفوعة': 'Unpaid',
    // أسماء الباقات ومزاياها (بيانات seed)
    'الباقة القياسية': 'Standard plan',
    'الباقة الاحترافية': 'Pro plan',
    'عين المالك وخريطة الإنجاز': "Owner Eye & progress map",
    'جداول الكميات والمستخلصات': 'BOQs & payment certificates',
    'الجدول الزمني والتقارير': 'Schedule & reports',
    'المستندات ونماذج BIM/IFC': 'Documents & BIM/IFC models',
    'مراقبة الموقع والرصد البصري': 'Site monitoring & visual detection',
    'عدد مستخدمين غير محدود': 'Unlimited users',
    'كل مزايا القياسية': 'All Standard features',
    'بث كاميرات مباشر + تحليل صور بالذكاء الاصطناعي': 'Live camera streaming + AI photo analysis',
    'تكامل بريد/واتساب تلقائي': 'Automatic email/WhatsApp integration',
    'تقارير ومخرجات ذات علامة المالك': "Owner-branded reports & outputs",
    'أولوية الدعم': 'Priority support'
  });

  function platformData(ctx) {
    const A = ctx.Sall || ctx.S || {};
    return {
      stats: A.platformStats || {},
      tenants: (A.tenants || []).slice(),
      invoices: (A.tenantInvoices || []).slice(),
      plans: A.plans || []
    };
  }
  const SAR = function (n) { return Number(n || 0).toLocaleString('en-US') + ' ' + (I18n.getLang() === 'en' ? 'SAR' : 'ر.س'); };
  const STATUS = {
    active: { cls: 'p-ok', label: 'فعّال', icon: '✓' },
    trial: { cls: 'p-info', label: 'تجريبي', icon: '🎁' },
    suspended: { cls: 'p-danger', label: 'موقوف', icon: '⛔' },
    pending: { cls: 'p-warn', label: 'بانتظار الدفع', icon: '⏳' }
  };
  function statusChip(s) { const m = STATUS[s] || { cls: 'p-muted', label: s, icon: '•' }; return '<span class="pill ' + m.cls + '">' + m.icon + ' ' + t(m.label) + '</span>'; }
  const invStatus = { paid: { cls: 'p-ok', label: 'مدفوعة' }, unpaid: { cls: 'p-warn', label: 'غير مدفوعة' }, overdue: { cls: 'p-danger', label: 'متأخرة' } };
  function invChip(s) { const m = invStatus[s] || { cls: 'p-muted', label: s }; return '<span class="pill ' + m.cls + '">' + t(m.label) + '</span>'; }

  // ============ لوحة المنصّة ============
  function renderPlatformOverview(el, ctx) {
    const D = platformData(ctx); const st = D.stats;
    // إيراد شهري من الفواتير المدفوعة
    const byMonth = {};
    D.invoices.filter(function (i) { return i.status === 'paid' && i.paidAt; }).forEach(function (i) {
      const k = i.paidAt.slice(0, 7); byMonth[k] = (byMonth[k] || 0) + (i.amount || 0);
    });
    const months = Object.keys(byMonth).sort();
    const maxRev = Math.max(1, ...months.map(function (m) { return byMonth[m]; }));
    const bars = months.map(function (m) {
      const h = Math.round((byMonth[m] / maxRev) * 100);
      return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px">' +
        '<div class="small num" style="color:var(--brand)">' + Math.round(byMonth[m] / 1000) + 'k</div>' +
        '<div style="width:60%;background:linear-gradient(0deg,#8a6a35,var(--brand));border-radius:6px 6px 0 0;height:' + h + '%;min-height:4px"></div>' +
        '<div class="small muted num">' + m + '</div></div>';
    }).join('');

    el.innerHTML =
      '<div class="flex" style="justify-content:space-between;flex-wrap:wrap;align-items:center;margin-bottom:6px">' +
      '<h2 style="margin:0">📊 ' + t('لوحة بصير بزنس') + ' <span class="hint">' + t('نظرة على اشتراكات ودخل منصّتك') + '</span></h2>' +
      '<div class="flex"><a class="btn ghost sm" href="/landing.html" target="_blank">🌐 ' + t('صفحة التسويق') + '</a>' +
      '<button class="btn sm" id="biz-run-billing">⚙️ ' + t('تشغيل الفوترة الآن') + '</button></div></div>' +

      '<div class="grid g4 mb">' +
      '<div class="card kpi k-ok"><div class="lbl">' + t('الدخل الشهري المتكرر (MRR)') + '</div><div class="val">' + SAR(st.mrr) + '</div><div class="sub">' + t('سنوياً') + ' ' + SAR(st.arr) + '</div></div>' +
      '<div class="card kpi"><div class="lbl">' + t('إجمالي الإيراد المحصّل') + '</div><div class="val">' + SAR(st.totalRevenue) + '</div><div class="sub">' + t('هذا الشهر') + ' ' + SAR(st.revThisMonth) + '</div></div>' +
      '<div class="card kpi k-info"><div class="lbl">' + t('المشتركون الفعّالون') + '</div><div class="val num">' + (st.active || 0) + ' / ' + (st.tenants || 0) + '</div><div class="sub num">' + (st.activeProjects || 0) + ' ' + t('مشروع') + ' · ' + (st.users || 0) + ' ' + t('مستخدم') + '</div></div>' +
      '<div class="card kpi ' + ((st.overdue || 0) ? 'k-danger' : 'k-ok') + '"><div class="lbl">' + t('مستحقّات غير محصّلة') + '</div><div class="val">' + SAR(st.outstanding) + '</div><div class="sub">' + (st.overdue || 0) + ' ' + t('متأخرة') + ' · ' + (st.unpaid || 0) + ' ' + t('غير مدفوعة') + '</div></div>' +
      '</div>' +

      // ===== نمو النظام وقمع التحويل =====
      '<div class="grid g2 mb">' +
      '<div class="card"><h3>🚀 ' + t('نمو النظام') + ' <span class="hint">' + t('مقارنةً بالشهر الماضي') + '</span></h3>' +
      '<div class="grid g2" style="gap:12px">' +
      growthCard(t('مشتركون جدد هذا الشهر'), st.newThisMonth || 0, st.tenantGrowthPct, t('الشهر الماضي') + ' ' + (st.newLastMonth || 0)) +
      growthCard(t('نمو الدخل المتكرر (MRR)'), SAR(st.mrr), st.mrrGrowthPct, t('كان') + ' ' + SAR(st.mrrLastMonth)) +
      '</div>' +
      '<div class="small muted mt">' + t('📈 الدخل المتكرر ينمو مع كل مشترك جديد ومع كل مشروع يُضاف لمحفظة العملاء.') + '</div></div>' +

      '<div class="card"><h3>🧲 ' + t('قمع التحويل') + ' <span class="hint">' + t('من زائر إلى مشترك') + '</span></h3>' +
      funnelRow(t('👀 زوّار دخلوا النظام'), st.visits || 0, 100, 'var(--brand)') +
      funnelRow(t('📝 سجّلوا شركاتهم'), st.tenants || 0, pct(st.tenants, st.visits), 'var(--info)') +
      funnelRow(t('💳 اشتركوا ودفعوا'), st.buyers || 0, pct(st.buyers, st.visits), 'var(--ok)') +
      '<div class="flex mt" style="gap:8px;flex-wrap:wrap">' +
      '<span class="pill p-info">' + t('نسبة التحويل') + ' ' + (st.conversionPct || 0) + '%</span>' +
      '<span class="pill p-warn">⏳ ' + (st.leads || 0) + ' ' + t('سجّلوا ولم يدفعوا بعد') + '</span>' +
      '<span class="pill p-muted">🚶 ' + (st.notBought || 0) + ' ' + t('زاروا ولم يسجّلوا') + '</span>' +
      '</div>' +
      '<div class="small muted mt">' + t('💡 كل زائر لم يشترِ هو فرصة بيع — تابعهم لرفع نسبة التحويل.') + '</div></div>' +
      '</div>' +

      '<div class="grid g2 mb">' +
      '<div class="card"><h3>📈 ' + t('الإيراد الشهري') + ' <span class="hint">' + t('من الفواتير المدفوعة') + '</span></h3>' +
      (months.length ? '<div class="flex" style="align-items:flex-end;height:180px;gap:10px;padding:8px 4px">' + bars + '</div>' : '<div class="empty"><div class="e-ico">📈</div>' + t('لا إيراد بعد') + '</div>') + '</div>' +
      '<div class="card"><h3>🏢 ' + t('المشتركون حسب الحالة') + '</h3>' +
      [['active', st.active], ['trial', st.trial], ['pending', st.pending], ['suspended', st.suspended]].map(function (r) {
        const total = st.tenants || 1; const w = Math.round(((r[1] || 0) / total) * 100);
        return '<div style="margin:10px 0"><div class="flex" style="justify-content:space-between"><span class="small">' + statusChip(r[0]) + '</span><b class="num">' + (r[1] || 0) + '</b></div>' +
          '<div class="bar" style="height:8px;margin-top:4px"><i style="width:' + w + '%"></i></div></div>';
      }).join('') +
      '<div class="small muted mt">💰 ' + t('التسعير:') + ' <b class="num">' + SAR(st.pricePerProject) + '</b> ' + t('لكل مشروع / شهر — مشروعان =') + ' ' + SAR(st.pricePerProject * 2) + (I18n.getLang() === 'en' ? ', ' : '، ') + t('ثلاثة =') + ' ' + SAR(st.pricePerProject * 3) + ' ' + t('وهكذا.') + '</div>' +
      '</div></div>' +

      '<div class="card"><h3>💡 ' + t('لماذا يشترك العميل في بصير — عيون المالك؟') + ' <span class="hint">' + t('قيمة تبيعها لكل دور') + '</span></h3>' +
      '<div class="grid g3">' +
      valueCard(t('👁 للمالك'), ['يرى مشروعه مباشرةً دون زيارة الموقع', 'خريطة إنجاز على مخططاته الحقيقية تضيء مع التنفيذ', 'تقارير دورية ومؤشر صحة مالي/زمني', 'قرارات واعتمادات موثّقة بالاسم والوقت']) +
      valueCard(t('🏛️ للاستشاري'), ['مراجعة واعتماد المستخلصات والطلبات في مكان واحد', 'سجلّ مكتب فني كامل (RFI/WIR/مخالفات)', 'ربط الكميات بالمخططات والنماذج', 'تقليل الورق والمراسلات المبعثرة']) +
      valueCard(t('👷 للمقاول'), ['رفع جداول الكميات والبرنامج والمستخلصات بسهولة', 'متابعة المنجز والمتبقّي والتأخير لكل بند', 'توثيق أعماله وطلبات الاستلام', 'سرعة التحصيل بعد الاعتماد']) +
      '</div></div>';

    el.querySelector('#biz-run-billing').addEventListener('click', async function () {
      this.disabled = true;
      try { const r = await Api.runBilling(); toast('⚙️ ' + t('تمّت الفوترة — أُصدرت') + ' ' + r.issued + ' ' + t('فاتورة، أُوقف') + ' ' + r.suspended + ' ' + t('مشترك متأخر')); ctx.refresh(); }
      catch (e) { toast(e.message, true); this.disabled = false; }
    });
  }
  function valueCard(title, items) {
    const pad = I18n.getLang() === 'en' ? 'padding-left:18px' : 'padding-right:18px';
    return '<div class="card" style="background:var(--bg2)"><b>' + title + '</b><ul style="margin:8px 0 0;' + pad + '">' +
      items.map(function (x) { return '<li class="small" style="margin:4px 0">' + esc(t(x)) + '</li>'; }).join('') + '</ul></div>';
  }
  const pct = function (a, b) { return b ? Math.round((Number(a || 0) / Number(b)) * 100) : 0; };
  function growthCard(label, val, growthPct, subNote) {
    const g = Number(growthPct || 0);
    const up = g >= 0;
    const arrow = '<span style="color:' + (up ? 'var(--ok)' : 'var(--danger)') + ';font-weight:800">' + (up ? '▲' : '▼') + ' ' + Math.abs(g) + '%</span>';
    return '<div class="card" style="background:var(--bg2);padding:14px">' +
      '<div class="small muted">' + esc(label) + '</div>' +
      '<div class="flex" style="justify-content:space-between;align-items:baseline;margin-top:4px"><b style="font-size:20px" class="num">' + (typeof val === 'number' ? val : val) + '</b>' + arrow + '</div>' +
      '<div class="small muted num mt">' + esc(subNote) + '</div></div>';
  }
  function funnelRow(label, n, widthPct, color) {
    const w = Math.max(6, Math.min(100, widthPct));
    return '<div style="margin:9px 0"><div class="flex" style="justify-content:space-between"><span class="small">' + label + '</span><b class="num">' + Number(n || 0).toLocaleString('en-US') + '</b></div>' +
      '<div style="height:12px;background:var(--bg2);border-radius:7px;overflow:hidden;margin-top:4px"><i style="display:block;height:100%;width:' + w + '%;background:' + color + ';border-radius:7px"></i></div></div>';
  }

  // ============ المشتركون (المستأجرون) ============
  function renderTenants(el, ctx) {
    const D = platformData(ctx);
    const rows = D.tenants.map(function (tn) {
      const amount = (tn.projectCount || 1) * (tn.pricePerProject || 2000);
      const nInv = D.invoices.filter(function (i) { return i.tenantId === tn.id; }).length;
      return '<tr>' +
        '<td><b>' + esc(tn.companyName) + '</b><div class="small muted">' + esc(tn.contactName || '') + ' · ' + esc(tn.email) + '</div></td>' +
        '<td class="small">' + esc((D.plans.find(function (p) { return p.id === tn.planId; }) || {}).name || tn.planId) + '</td>' +
        '<td class="num small">' + (tn.projectCount || 1) + '</td>' +
        '<td class="num small"><b>' + SAR(amount) + '</b><div class="muted">/' + t('شهر') + ' · ' + t('سنوياً') + ' ' + SAR(amount * 12) + '</div></td>' +
        '<td class="small num">' + esc(tn.subscriptionStart || '—') + '<div class="muted">' + t('إلى') + ' ' + esc(tn.subscriptionEnd || '—') + '</div></td>' +
        '<td>' + statusChip(tn.status) + (tn.statusReason ? '<div class="small muted">' + esc(tn.statusReason) + '</div>' : '') + '</td>' +
        '<td class="small muted num">' + esc(tn.lastPaymentAt || '—') + (tn.nextInvoiceDate ? '<div class="muted">' + t('تجديد') + ' ' + esc(tn.nextInvoiceDate) + '</div>' : '') + '</td>' +
        '<td><div class="flex" style="gap:4px;flex-wrap:wrap">' +
        (tn.status !== 'active' ? '<button class="btn sm" data-activate="' + tn.id + '">' + t('تفعيل') + '</button>' : '<button class="btn danger sm" data-suspend="' + tn.id + '">' + t('إيقاف') + '</button>') +
        '<button class="btn ghost sm" data-invs="' + tn.id + '">' + t('فواتير') + ' (' + nInv + ')</button>' +
        '</div></td></tr>';
    }).join('');

    el.innerHTML =
      '<div class="card mb"><div class="flex" style="justify-content:space-between;flex-wrap:wrap"><h3 style="margin:0">🏢 ' + t('المشتركون (المستأجرون)') + ' <span class="hint">' + t('كل عميل اشترى النظام') + '</span></h3>' +
      '<button class="btn sm" id="biz-add-tenant">➕ ' + t('إضافة مشترك') + '</button></div>' +
      '<div class="small muted mb">' + t('يعرض لك: الشركة، الباقة، عدد مشاريعها، قيمة الاشتراك (شهري/سنوي)، بداية ونهاية الاشتراك، الحالة، وآخر دفع والتجديد القادم.') + '</div>' +
      '<div class="tbl-wrap mt"><table class="tbl"><thead><tr><th>' + t('الشركة') + '</th><th>' + t('الباقة') + '</th><th>' + t('المشاريع') + '</th><th>' + t('قيمة الاشتراك') + '</th><th>' + t('مدّة الاشتراك') + '</th><th>' + t('الحالة') + '</th><th>' + t('آخر دفع · التجديد') + '</th><th></th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="8"><div class="empty"><div class="e-ico">🏢</div>' + t('لا مشتركون بعد') + '</div></td></tr>') + '</tbody></table></div></div>';

    el.querySelectorAll('[data-activate]').forEach(function (b) { b.addEventListener('click', function () { setStatus(ctx, b.getAttribute('data-activate'), 'active'); }); });
    el.querySelectorAll('[data-suspend]').forEach(function (b) { b.addEventListener('click', function () { setStatus(ctx, b.getAttribute('data-suspend'), 'suspended', 'إيقاف يدوي من المالك'); }); });
    el.querySelectorAll('[data-invs]').forEach(function (b) { b.addEventListener('click', function () { tenantInvoicesModal(ctx, b.getAttribute('data-invs')); }); });
    el.querySelector('#biz-add-tenant').addEventListener('click', function () { addTenantModal(ctx); });
  }
  async function setStatus(ctx, id, status, reason) {
    try { await Api.setTenantStatus(id, status, reason); toast(status === 'active' ? '✓ ' + t('فُعّل المشترك') : '⛔ ' + t('أُوقف المشترك')); ctx.refresh(); }
    catch (e) { toast(e.message, true); }
  }
  function addTenantModal(ctx) {
    const m = modal('<h3>➕ ' + t('إضافة مشترك') + '</h3>' +
      '<label class="fl">' + t('اسم الشركة') + '</label><input class="inp" id="ct-name">' +
      '<label class="fl">' + t('اسم المسؤول') + '</label><input class="inp" id="ct-contact">' +
      '<div class="grid g2"><div><label class="fl">' + t('البريد') + '</label><input class="inp" id="ct-email" type="email" dir="ltr"></div>' +
      '<div><label class="fl">' + t('الجوال') + '</label><input class="inp" id="ct-phone" dir="ltr"></div></div>' +
      '<div class="grid g2"><div><label class="fl">' + t('عدد المشاريع') + '</label><input class="inp num" id="ct-proj" type="number" min="1" value="1"></div>' +
      '<div><label class="fl">' + t('الحالة الأولية') + '</label><select class="inp" id="ct-status"><option value="active">' + t('فعّال فوراً') + '</option><option value="trial">' + t('تجريبي 14 يوم') + '</option><option value="pending">' + t('بانتظار الدفع') + '</option></select></div></div>' +
      '<div class="m-actions"><button class="btn" id="ct-save">' + t('حفظ') + '</button><button class="btn mutedb" id="ct-cancel">' + t('إلغاء') + '</button></div>');
    m.querySelector('#ct-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#ct-save').addEventListener('click', async function () {
      const name = m.querySelector('#ct-name').value.trim();
      if (!name) { toast(t('أدخل اسم الشركة'), true); return; }
      try {
        await Api.createTenant({ companyName: name, contactName: m.querySelector('#ct-contact').value, email: m.querySelector('#ct-email').value, phone: m.querySelector('#ct-phone').value, projectCount: m.querySelector('#ct-proj').value, status: m.querySelector('#ct-status').value });
        m.remove(); toast('✓ ' + t('أُضيف المشترك')); ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }
  function tenantInvoicesModal(ctx, tid) {
    const D = platformData(ctx);
    const tnt = D.tenants.find(function (x) { return x.id === tid; }) || {};
    const invs = D.invoices.filter(function (i) { return i.tenantId === tid; });
    modal('<h3>🧾 ' + t('فواتير ') + esc(tnt.companyName || '') + '</h3>' +
      (invs.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + t('الرقم') + '</th><th>' + t('الفترة') + '</th><th>' + t('المبلغ') + '</th><th>' + t('الحالة') + '</th></tr></thead><tbody>' +
        invs.map(function (i) { return '<tr><td class="num small">' + esc(i.number) + '</td><td class="small num">' + esc(i.period) + '</td><td class="num small">' + SAR(i.amount) + '</td><td>' + invChip(i.status) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="empty">' + t('لا فواتير') + '</div>') +
      '<div class="m-actions"><button class="btn" onclick="this.closest(\'.modal-back\').remove()">' + t('تم') + '</button></div>');
  }

  // ============ الفواتير والتحصيل ============
  function renderInvoices(el, ctx) {
    const D = platformData(ctx);
    const invs = D.invoices.slice().sort(function (a, b) { return String(b.issuedAt).localeCompare(String(a.issuedAt)); });
    const tname = function (id) { return (D.tenants.find(function (tn) { return tn.id === id; }) || {}).companyName || id; };
    const rows = invs.map(function (i) {
      return '<tr>' +
        '<td class="num small"><b>' + esc(i.number) + '</b></td>' +
        '<td>' + esc(tname(i.tenantId)) + '</td>' +
        '<td class="small num">' + esc(i.period) + '</td>' +
        '<td class="num small">' + (i.projectCount || 1) + ' × ' + SAR(i.pricePerProject) + ' = <b>' + SAR(i.amount) + '</b></td>' +
        '<td>' + invChip(i.status) + '</td>' +
        '<td class="small muted num">' + esc(i.status === 'paid' ? (t('دُفعت') + ' ' + (i.paidAt || '')) : (t('تستحق') + ' ' + (i.dueAt || ''))) + '</td>' +
        '<td>' + (i.status !== 'paid' ? '<button class="btn sm" data-pay="' + i.id + '">💳 ' + t('تحصيل') + '</button>' : '<span class="pill p-ok">✓</span>') + '</td></tr>';
    }).join('');
    el.innerHTML =
      '<div class="card mb"><div class="flex" style="justify-content:space-between;flex-wrap:wrap"><h3 style="margin:0">🧾 ' + t('الفواتير والتحصيل') + '</h3>' +
      '<button class="btn sm" id="biz-run-billing2">⚙️ ' + t('تشغيل الفوترة (إصدار + إيقاف المتأخرين)') + '</button></div>' +
      '<div class="small muted mt">' + t('الفوترة تلقائية شهرياً لكل مشترك فعّال؛ وعند تأخّر السداد يُوقف الحساب آلياً حتى الدفع.') + '</div>' +
      '<div class="tbl-wrap mt"><table class="tbl"><thead><tr><th>' + t('الرقم') + '</th><th>' + t('المشترك') + '</th><th>' + t('الفترة') + '</th><th>' + t('التفصيل') + '</th><th>' + t('الحالة') + '</th><th>' + t('التاريخ') + '</th><th></th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="7"><div class="empty">' + t('لا فواتير') + '</div></td></tr>') + '</tbody></table></div></div>';
    el.querySelectorAll('[data-pay]').forEach(function (b) { b.addEventListener('click', async function () {
      try { await Api.payTenantInvoice(b.getAttribute('data-pay')); toast('💳 ' + t('حُصّلت الفاتورة — أُعيد تفعيل الحساب إن كان موقوفاً')); ctx.refresh(); }
      catch (e) { toast(e.message, true); }
    }); });
    el.querySelector('#biz-run-billing2').addEventListener('click', async function () {
      this.disabled = true;
      try { const r = await Api.runBilling(); toast('⚙️ ' + t('أُصدرت') + ' ' + r.issued + ' ' + t('فاتورة، أُوقف ') + r.suspended + ' ' + t('مشترك')); ctx.refresh(); }
      catch (e) { toast(e.message, true); this.disabled = false; }
    });
  }

  // ============ الباقات والتسعير ============
  function renderPlans(el, ctx) {
    const D = platformData(ctx);
    const pad = I18n.getLang() === 'en' ? 'padding-left:18px' : 'padding-right:18px';
    el.innerHTML =
      '<div class="card mb"><h3>💳 ' + t('الباقات والتسعير') + ' <span class="hint">' + t('التسعير لكل مشروع / شهر') + '</span></h3>' +
      '<div class="grid g2">' + D.plans.map(function (p) {
        return '<div class="card" style="background:var(--bg2)"><div class="flex" style="justify-content:space-between"><b style="font-size:17px">' + esc(t(p.name)) + '</b>' +
          '<span class="pill p-info">' + SAR(p.pricePerProject) + ' / ' + t('مشروع / شهر') + '</span></div>' +
          '<ul style="margin:10px 0 0;' + pad + '">' + (p.features || []).map(function (f) { return '<li class="small" style="margin:5px 0">✓ ' + esc(t(f)) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>' +
      '<div class="small muted mt">' + t('💡 مثال: مالك لديه 3 مشاريع على الباقة القياسية =') + ' <b class="num">' + SAR(2000 * 3) + '</b> ' + t('شهرياً.') + '</div>' +
      '<div class="flex mt"><a class="btn" href="/landing.html" target="_blank">🌐 ' + t('فتح صفحة التسويق والتسجيل') + '</a></div></div>';
  }

  window.ViewsPlatform = {
    renderPlatformOverview: renderPlatformOverview,
    renderTenants: renderTenants,
    renderInvoices: renderInvoices,
    renderPlans: renderPlans
  };
})();
