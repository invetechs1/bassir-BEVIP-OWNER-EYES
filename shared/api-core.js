/**
 * بصير - عيون المالك | النواة المشتركة لمنطق النظام
 * تعمل نفس هذه الوحدة في الخادم (Node.js) وفي الديمو التفاعلي (المتصفح)،
 * فيضمن ذلك تطابق سلوك الصلاحيات والاعتمادات في النسختين.
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.BassirCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const APPROVAL_COLLECTIONS = [
    'shopDrawings', 'materials', 'scheduleSubmittals', 'boqSubmittals', 'wirs', 'changeOrders', 'payments',
    // موديول المكتب الفني - دورات الاعتماد
    'methodStatements', 'claims', 'valueEngineering', 'handoverDocs'
  ];
  // مجموعات لها خط أساس مقفل: بعد الاعتماد لا يعدّلها المقاول، وأي تعديل (نسخة) يتطلب
  // توقيع الاستشاري وممثل المالك معاً (§ طلب المالك)
  const BASELINE_COLLECTIONS = ['boqSubmittals', 'scheduleSubmittals'];
  // مجموعات المكتب الفني المرتبطة بمقاول محدد (يرى المقاول ما يخصه فقط)
  const TECH_FILTERED = ['rfis', 'rfps', 'ncrs', 'siteInstructions', 'snags', 'hseReports', 'materialTests'];
  // مجموعات مكتب فني عامة لا تُعرض للمقاول
  const TECH_INTERNAL = ['meetings', 'correspondence'];
  // الردود/المناقشة على أي طلب — تخص المقاول صاحب الطلب فقط (تُرشَّح مثل بقية مجموعاته)
  const CONTRACTOR_OWNED = APPROVAL_COLLECTIONS.concat(TECH_FILTERED, ['comments']);

  // ====== الحوكمة الداخلية للفرق (الأدوار الفرعية داخل جهة الاستشاري/المقاول) ======
  // لكل حساب داخل الجهة حقلان: orgRole و discipline.
  //   orgRole = 'pm'       → مدير المشروع: الوحيد المخوَّل بالإرسال والقرار الخارجي.
  //   orgRole = 'engineer' → مهندس تخصص: يراجع/يجهّز داخل تخصصه فقط، لا يرسل خارجياً.
  //   orgRole = 'dc'       → مراقب وثائق: يرى ويرتّب، لا يرسل خارجياً.
  //   orgRole = 'qs'       → حاسب كميات: يجهّز المستخلصات كمسودات، لا يرسل خارجياً.
  // حسابات الجهة القديمة بلا orgRole تُعامَل كمدير مشروع (توافق خلفي كامل).
  // الحقول الداخلية (التوجيه + التوصية) التي لا يجوز أن تتسرّب للطرف الآخر مع أي تقديم:
  const INTERNAL_ORG_ROLES = ['engineer', 'dc', 'qs'];
  // مداولة الاستشاري الداخلية (توجيه + توصية فنية) — لا تُرسَل مع التقديم للطرف الآخر (المقاول/المالك)
  const CONSULTANT_INTERNAL_FIELDS = ['assignedTo', 'assignedToName', 'assignedDiscipline', 'assignedBy', 'assignedDate', 'internalReview', 'internalHistory'];
  function isInternalMember(user) {
    return !!user && INTERNAL_ORG_ROLES.indexOf(user.orgRole) !== -1;
  }

  // بادئة الترقيم التلقائي لكل مجموعة تحمل رقم مرجع — يُولَّد دائماً من الخادم
  // لضمان عدم التكرار، ولا يُعتمد على أي قيمة يرسلها العميل لهذا الحقل مطلقاً.
  const REF_PREFIX = {
    shopDrawings: 'SD', materials: 'MT', scheduleSubmittals: 'SCH', wirs: 'WIR',
    changeOrders: 'CO', payments: 'PAY', methodStatements: 'MS', claims: 'CLM',
    valueEngineering: 'VE', handoverDocs: 'HND', planDrawings: 'DWG', boqSubmittals: 'BOQ',
    rfis: 'RFI', ncrs: 'NCR', siteInstructions: 'SI', snags: 'SNG',
    hseReports: 'HSE', materialTests: 'MTT', meetings: 'MOM', correspondence: 'COR'
  };

  // الحالة الابتدائية الافتراضية لكل مجموعة
  const DEFAULT_STATUS = {
    rfis: 'open', rfps: 'open', ncrs: 'open', siteInstructions: 'issued',
    snags: 'open', hseReports: 'open'
  };

  // أسماء المجموعات بالعربية (لسجل النظام والواجهة)
  const COLLECTION_LABELS = {
    shopDrawings: 'مخطط تنفيذي', materials: 'اعتماد مواد', scheduleSubmittals: 'جدول زمني',
    wirs: 'طلب استلام', changeOrders: 'أمر تغيير', payments: 'مستخلص',
    methodStatements: 'أسلوب تنفيذ/ITP', claims: 'مطالبة/EOT', valueEngineering: 'هندسة قيمية',
    handoverDocs: 'مستند تسليم', boqSubmittals: 'جدول كميات', rfis: 'استفسار RFI', rfps: 'طلب عرض RFP', ncrs: 'عدم مطابقة NCR',
    siteInstructions: 'تعليمات موقعية', snags: 'ملاحظة تسليم', hseReports: 'تقرير سلامة',
    materialTests: 'اختبار مواد', meetings: 'محضر اجتماع', correspondence: 'خطاب',
    dailyReports: 'تقرير يومي', weeklyReports: 'تقرير أسبوعي', monthlyReports: 'تقرير شهري',
    boqItems: 'بند كميات', planDrawings: 'مخطط مشروع', cameras: 'كاميرا',
    users: 'مستخدم', contractors: 'مقاول', projects: 'مشروع', photos: 'صورة', comments: 'رد',
    bimModels: 'نموذج BIM', bimDocs: 'وثيقة BIM',
    handoverItems: 'بند تسليم', punchList: 'ملاحظة تسليم Punch', warranties: 'ضمان',
    keysLog: 'تسليم مفاتيح', incidents: 'تقرير حادث', scheduleTasks: 'مرحلة مشروع',
    drawingMappings: 'ربط منطقة مخطط', bimMappings: 'ربط عنصر BIM'
  };

  function labelOf(collection, item) {
    return (COLLECTION_LABELS[collection] || collection) + ': ' +
      (item && (item.title || item.name || item.description || item.ref || item.username || item.id) || '');
  }

  // رموز أنواع المستندات في نظام التكويد: BSR-المشروع-النوع-السنة-التسلسل
  const DOC_TYPE_CODES = {
    shopDrawings: 'SD', materials: 'MAT', scheduleSubmittals: 'SCH', wirs: 'WIR',
    changeOrders: 'CO', payments: 'IPC', methodStatements: 'MS', claims: 'CLM',
    valueEngineering: 'VE', handoverDocs: 'HOD', boqSubmittals: 'BOQ', rfis: 'RFI', rfps: 'RFP', ncrs: 'NCR',
    siteInstructions: 'SI', snags: 'SNG', hseReports: 'HSE', materialTests: 'TST',
    meetings: 'MOM', correspondence: 'COR', dailyReports: 'DDR', weeklyReports: 'WKR',
    monthlyReports: 'MOR', planDrawings: 'DRW', photos: 'PHT', files: 'FIL',
    bimModels: 'BIM', bimDocs: 'BDC',
    punchList: 'PNL', warranties: 'WTY', incidents: 'INC', handoverItems: 'HND'
  };

  // من يستطيع إنشاء عناصر في كل مجموعة
  const CREATE_RULES = {
    shopDrawings: ['contractor', 'consultant', 'project_manager', 'admin'],
    materials: ['contractor', 'consultant', 'project_manager', 'admin'],
    scheduleSubmittals: ['contractor', 'consultant', 'project_manager', 'admin'],
    boqSubmittals: ['contractor', 'consultant', 'project_manager', 'admin'],
    wirs: ['contractor', 'consultant', 'project_manager', 'admin'],
    changeOrders: ['contractor', 'consultant', 'project_manager', 'admin'],
    payments: ['contractor', 'consultant', 'project_manager', 'admin'],
    dailyReports: ['consultant', 'project_manager', 'admin'],
    monthlyReports: ['consultant', 'project_manager', 'admin'],
    boqItems: ['consultant', 'project_manager', 'admin'],
    aiInsights: ['admin'],
    photos: ['consultant', 'contractor', 'project_manager', 'admin'],
    users: ['admin', 'owner_rep'],
    contractors: ['consultant', 'project_manager', 'admin'],
    projects: ['owner_rep', 'admin'],
    // موديول المكتب الفني
    rfis: ['contractor', 'consultant', 'project_manager', 'admin'],
    rfps: ['contractor', 'consultant', 'project_manager', 'admin'],
    methodStatements: ['contractor', 'consultant', 'project_manager', 'admin'],
    claims: ['contractor', 'consultant', 'project_manager', 'admin'],
    valueEngineering: ['contractor', 'consultant', 'project_manager', 'admin'],
    handoverDocs: ['contractor', 'consultant', 'project_manager', 'admin'],
    weeklyReports: ['consultant', 'project_manager', 'admin'],
    cameras: ['consultant', 'project_manager', 'admin'],
    planDrawings: ['consultant', 'project_manager', 'admin'],
    ncrs: ['consultant', 'project_manager', 'admin'],
    siteInstructions: ['consultant', 'project_manager', 'admin'],
    snags: ['consultant', 'project_manager', 'admin'],
    hseReports: ['consultant', 'project_manager', 'admin'],
    materialTests: ['consultant', 'project_manager', 'admin'],
    meetings: ['consultant', 'project_manager', 'admin'],
    correspondence: ['consultant', 'project_manager', 'admin'],
    comments: ['contractor', 'consultant', 'project_manager', 'admin'],
    bimModels: ['consultant', 'project_manager', 'admin'],
    bimDocs: ['consultant', 'project_manager', 'admin'],
    // وحدة التسليم والإغلاق ومراحل المشروع
    handoverItems: ['consultant', 'project_manager', 'admin'],
    punchList: ['consultant', 'project_manager', 'admin'],
    warranties: ['contractor', 'consultant', 'project_manager', 'admin'],
    keysLog: ['consultant', 'project_manager', 'admin', 'owner_rep'],
    incidents: ['consultant', 'project_manager', 'admin'],
    scheduleTasks: ['consultant', 'project_manager', 'admin'],
    // ربط مناطق المخططات وعناصر BIM ببنود جدول الكميات
    drawingMappings: ['consultant', 'project_manager', 'admin'],
    bimMappings: ['consultant', 'project_manager', 'admin']
  };

  // الحذف افتراضياً للأدمن فقط (+ممثل المالك لحساب المستخدمين) — عدا مجموعات دورة التقديمات
  // والاعتمادات/المكتب الفني أدناه، حيث يُسمح أيضاً للمالك/الاستشاري/ممثل المالك/مدير المشروع بالحذف
  // (طلب العميل صراحة: تصحيح تقديم خاطئ أو مكرر دون انتظار الأدمن — ثم وسّع الطلب ليشمل المالك أيضاً)
  const BROAD_DELETE_COLLECTIONS = [
    'shopDrawings', 'materials', 'scheduleSubmittals', 'boqSubmittals', 'wirs', 'changeOrders', 'payments',
    'methodStatements', 'claims', 'valueEngineering', 'handoverDocs', 'rfis', 'rfps',
    'ncrs', 'siteInstructions', 'snags', 'hseReports', 'materialTests', 'meetings', 'correspondence'
  ];
  const BROAD_DELETE_ROLES = ['admin', 'owner', 'owner_rep', 'consultant', 'project_manager'];
  const KSA_BOUNDS = { latMin: 16, latMax: 33, lngMin: 34, lngMax: 56 };
  const KSA_COORDS_ERROR = 'أدخل إحداثيات صحيحة داخل المملكة (خط العرض 16–33، خط الطول 34–56)';
  function validKsaCoords(lat, lng) {
    return typeof lat === 'number' && typeof lng === 'number' && isFinite(lat) && isFinite(lng) &&
      lat >= KSA_BOUNDS.latMin && lat <= KSA_BOUNDS.latMax && lng >= KSA_BOUNDS.lngMin && lng <= KSA_BOUNDS.lngMax;
  }

  function createCore(db, persist, opts) {
    persist = persist || function () {};
    opts = opts || {};
    // طبقة كلمات المرور: الخادم يمرر تشفير scrypt، ووضع الديمو بالمتصفح يقارن نصاً
    const pwd = opts.password || {
      hash: null,
      verify: function (plain, u) { return u.password === plain; }
    };
    // خطاف التسليم الخارجي (بريد/واتساب): يمرره الخادم فقط. غير معرّف في الديمو.
    const onNotify = typeof opts.onNotify === 'function' ? opts.onNotify : null;

    function nextId(prefix) {
      db.meta.seq = (db.meta.seq || 1000) + 1;
      return prefix + db.meta.seq;
    }

    /** رقم مرجع فريد يولّده الخادم دائماً (SD-0001, RFI-0002...) — لا يُعتمد أبداً على مُدخل العميل */
    function nextRef(collection) {
      const prefix = REF_PREFIX[collection];
      if (!prefix) return null;
      db.meta.refSeq = db.meta.refSeq || {};
      db.meta.refSeq[collection] = (db.meta.refSeq[collection] || 0) + 1;
      return prefix + '-' + String(db.meta.refSeq[collection]).padStart(4, '0');
    }

    function err(message, code) {
      const e = new Error(message);
      e.status = code || 400;
      return e;
    }

    /**
     * تكويد المستندات: كود فريد متسلسل لكل مستند/اعتماد/ملف
     * الصيغة: BSR-<المشروع>-<النوع>-<السنة>-<تسلسل 4 خانات>
     */
    function docCode(collection, projectId, year) {
      const t = DOC_TYPE_CODES[collection];
      if (!t) return null;
      const y = year || String(new Date().getFullYear());
      const key = (projectId || 'P1') + '-' + t + '-' + y;
      if (!db.meta.docSeq) db.meta.docSeq = {};
      db.meta.docSeq[key] = (db.meta.docSeq[key] || 0) + 1;
      return 'BSR-' + key + '-' + String(db.meta.docSeq[key]).padStart(4, '0');
    }

    /** سجل النظام: توثيق كل عملية (من، متى، ماذا) — يحتفظ بآخر 800 حدث */
    function audit(user, action, target) {
      if (!db.auditLog) db.auditLog = [];
      db.auditLog.unshift({
        id: nextId('AL'), time: nowStr(),
        userName: user ? user.name : 'النظام', role: user ? user.role : 'system',
        action: action, target: target
      });
      if (db.auditLog.length > 800) db.auditLog.length = 800;
    }

    function login(username, password) {
      const u = db.users.find(function (x) { return x.username === username; });
      if (!u || !password || !pwd.verify(password, u)) throw err('اسم المستخدم أو كلمة المرور غير صحيحة', 401);
      const sessionUser = {
        id: u.id, username: u.username, name: u.name, role: u.role,
        contractorId: u.contractorId || null,
        orgRole: u.orgRole || null, discipline: u.discipline || null,
        projectIds: u.projectIds && u.projectIds.length ? u.projectIds : null
      };
      audit(sessionUser, 'login', 'دخول إلى النظام');
      persist();
      return sessionUser;
    }

    function stripPassword(u) {
      const c = Object.assign({}, u);
      delete c.password;
      delete c.passwordHash;
      delete c.salt;
      return c;
    }

    /** يخزن حساباً بكلمة مرور مشفرة ويعيد نسخة عرض تحمل كلمة المرور مرة واحدة فقط */
    function storeAccount(fields, plainPw) {
      const stored = Object.assign({}, fields);
      if (pwd.hash) Object.assign(stored, pwd.hash(plainPw));
      else stored.password = plainPw;
      db.users.push(stored);
      return Object.assign(stripPassword(stored), { password: plainPw });
    }

    /** لقطة الحالة الكاملة مُرشّحة حسب دور المستخدم */
    function getState(user) {
      const s = {};
      const role = user.role;
      s.projects = db.projects;
      // مشروع في حالة "مسودة" لا يظهر إلا لمنشئه أو لمن أُسند إليه صراحة (استشاري/مالك بمشاريع
      // محدَّدة عبر projectIds، أو مقاول رُبط به) — الأدمن يرى كل شيء دائماً كبقية استثناءاته بالنظام
      if (role !== 'admin') {
        const myContractorProjectId = (role === 'contractor')
          ? (function () { const c = db.contractors.find(function (x) { return x.id === user.contractorId; }); return c && c.projectId; })()
          : null;
        s.projects = s.projects.filter(function (p) {
          if (p.status !== 'draft') return true;
          if (p.createdBy === user.id) return true;
          if (user.projectIds && user.projectIds.indexOf(p.id) !== -1) return true;
          if (myContractorProjectId && myContractorProjectId === p.id) return true;
          return false;
        });
      }
      // ترتيب نقاط منحنيات S حسب الشهر تصاعدياً — ترتيب الإدخال/الترحيل الفعلي لا يضمن
      // ذلك (نقطة الأساس مثلاً تُضاف لاحقاً لكن شهرها أقدم)، وبدون هذا الترتيب تُرسم المخططات
      // بترتيب زمني معكوس أو عشوائي رغم أن البيانات نفسها صحيحة
      function sortByMonth(arr) { return (arr || []).slice().sort(function (a, b) { return String(a.month).localeCompare(String(b.month)); }); }
      s.scheduleCurve = sortByMonth(db.scheduleCurve);
      s.scheduleTasks = db.scheduleTasks;
      s.costCurve = sortByMonth(db.costCurve);
      s.aiInsights = db.aiInsights;
      s.photos = db.photos;
      s.dailyReports = db.dailyReports;
      s.weeklyReports = db.weeklyReports || [];
      s.monthlyReports = db.monthlyReports;
      s.cameras = db.cameras || [];
      s.planDrawings = db.planDrawings || [];
      s.bimModels = db.bimModels || [];
      s.bimDocs = db.bimDocs || [];
      s.phaseLibrary = db.phaseLibrary || [];
      s.phaseTemplates = db.phaseTemplates || {};
      s.cashFlow = sortByMonth(db.cashFlow);
      s.healthHistory = sortByMonth(db.healthHistory);
      // وحدة التسليم والإغلاق
      s.handoverItems = db.handoverItems || [];
      s.punchList = db.punchList || [];
      s.warranties = db.warranties || [];
      s.keysLog = db.keysLog || [];
      s.incidents = db.incidents || [];
      // ربط مناطق المخططات وعناصر BIM ببنود جدول الكميات (§11/§6 من وثيقة المتطلبات)
      s.drawingMappings = db.drawingMappings || [];
      s.bimMappings = db.bimMappings || [];
      // المالك يطلع على وثائق مشروعه (قراءة) — يقيدها نطاق المشروع أدناه
      s.files = (role === 'admin' || role === 'owner_rep' || role === 'consultant' || role === 'project_manager' || role === 'owner') ? (db.files || []) : [];
      s.messages = db.messages;
      s.contractors = db.contractors;
      s.boqItems = db.boqItems;
      APPROVAL_COLLECTIONS.concat(TECH_FILTERED, TECH_INTERNAL, ['comments']).forEach(function (c) { s[c] = db[c] || []; });

      if (role === 'contractor') {
        const cid = user.contractorId;
        CONTRACTOR_OWNED.forEach(function (c) {
          s[c] = (db[c] || []).filter(function (x) { return x.contractorId === cid; });
        });
        TECH_INTERNAL.forEach(function (c) { s[c] = []; });
        s.cameras = [];
        s.bimDocs = [];
        s.boqItems = db.boqItems.filter(function (x) { return x.contractorId === cid; });
        s.contractors = db.contractors.filter(function (x) { return x.id === cid; });
        // المقاول يرى مشروعه فقط — يشمل ذلك كل بيانات المشروع العامة (صور، تقارير، مخططات،
        // نماذج BIM وربطها، رؤى الذكاء الاصطناعي، منحنيات الجدول والتكلفة) لا بيانات أي مشروع آخر إطلاقاً
        const myC = db.contractors.find(function (x) { return x.id === cid; });
        const myPid = myC && myC.projectId;
        if (myPid) {
          s.projects = db.projects.filter(function (p) { return p.id === myPid; });
          ['photos', 'dailyReports', 'weeklyReports', 'monthlyReports', 'planDrawings', 'bimModels',
            'drawingMappings', 'bimMappings', 'aiInsights', 'scheduleCurve', 'scheduleTasks', 'costCurve', 'healthHistory']
            .forEach(function (c) { s[c] = (s[c] || []).filter(function (x) { return x.projectId === myPid; }); });
          // الجدول الزمني الذي يرفعه الاستشاري/الأدمن مباشرة كخط أساس للمشروع لا يخص مقاولاً
          // بعينه (لا يوجد حقل اختيار مقاول في تلك الشاشة) — فيظهر لكل مقاولي المشروع بدل أن
          // يختفي تماماً من حساباتهم لمجرد أنه بلا contractorId
          s.scheduleSubmittals = (db.scheduleSubmittals || []).filter(function (x) {
            return x.contractorId === cid || (!x.contractorId && x.projectId === myPid);
          });
        }
        s.messages = [];
        // المقاول يرى أعضاء فريقه فقط (نفس مقاوله) — لإدارة الفريق ومعرفة من جهّز كل مسودة
        s.users = (db.users || []).filter(function (u) { return u.role === 'contractor' && u.contractorId === cid; }).map(stripPassword);
        // التسليم: المقاول يرى ما يخصه فقط (ملاحظاته وضماناته وحوادثه)
        s.punchList = (db.punchList || []).filter(function (x) { return x.contractorId === cid; });
        s.warranties = (db.warranties || []).filter(function (x) { return x.contractorId === cid; });
        s.incidents = (db.incidents || []).filter(function (x) { return x.assignedTo === cid; });
        s.handoverItems = [];
        s.keysLog = [];
        s.cashFlow = [];
      } else {
        // لا تُرسل كلمات المرور أو تجزئاتها لأي دور، بما فيهم الأدمن
        s.users = db.users.map(stripPassword);
      }

      // إشعارات المستخدم الحالي فقط (بحسب دوره أو مقاوله)
      s.notifications = myNotifications(user).slice(0, 60);
      // بيانات تواصل المستخدم وتفضيلات إشعاراته (للإعدادات)
      s.profile = myProfile(user);

      // سجل النظام: للأدمن وممثل المالك فقط
      if (role === 'admin' || role === 'owner_rep') s.auditLog = db.auditLog || [];

      // تقييد النطاق بالمشاريع المسندة: المالك يرى مشروعه فقط
      // (وينطبق كذلك على استشاري أُسندت له مشاريع محددة، ومدير المشروع دائماً بمشروعه الوحيد).
      // ملاحظة أمان مهمة: هذا التقييد يجب أن يُطبَّق دائماً لهذه الأدوار الثلاثة، حتى لو كان
      // projectIds فارغاً/غير معرَّف — فارغ يعني "بلا أي مشروع مسنَد" فلا يرى شيئاً (رفض افتراضي)،
      // لا "كل المشاريع" كما كان سابقاً (قبول افتراضي خطير كان يُسرّب كل بيانات كل المشاريع لأي
      // حساب استشاري/مالك/مدير مشروع لم يُسنَد له projectIds لأي سبب)
      if (role === 'owner' || role === 'consultant' || role === 'project_manager') {
        const pids = user.projectIds || [];
        const inScope = function (x) { return !x.projectId || pids.indexOf(x.projectId) !== -1; };
        s.projects = s.projects.filter(function (p) { return pids.indexOf(p.id) !== -1; });
        Object.keys(s).forEach(function (k) {
          if (k === 'projects' || k === 'users' || k === 'auditLog') return;
          if (Array.isArray(s[k])) s[k] = s[k].filter(inScope);
        });
      }

      // القيم الفعلية/المخططة الحيّة (تقدّم، تكلفة) تُدمَج في نسخة سطحية من كل مشروع — لا تُخزَّن
      // ولا تُعدَّل بيانات db.projects الأصلية، فتبقى صحيحة ومحدَّثة في كل طلب تلقائياً
      s.projects = (s.projects || []).map(function (p) { return Object.assign({}, p, liveActuals(p.id)); });

      // عدادات خط أنابيب اعتماد الكميات الحيّة (منفَّذ/معتمَد/مُطالَب به/متاح للمطالبة) — تُدمَج في
      // نسخة سطحية من كل بند، بنفس أسلوب liveActuals أعلاه تماماً، فلا تحتاج الواجهة إعادة اشتقاقها
      s.boqItems = (s.boqItems || []).map(function (b) {
        return Object.assign({}, b, {
          executedQty: boqExecutedQty(b), approvedQty: boqApprovedQty(b),
          claimedQty: boqClaimedQty(b), availableToClaim: boqAvailableToClaim(b)
        });
      });

      // مؤشر صحة كل مشروع في نطاق المستخدم (يُحسب بعد تقييد النطاق)
      s.projectHealth = {};
      (s.projects || []).forEach(function (p) { s.projectHealth[p.id] = computeProjectHealth(p.id); });

      // بيانات طبقة المنصّة (بصير بزنس) لمالك المنصّة والأدمن
      if (role === 'platform_admin' || role === 'admin') {
        s.plans = db.plans || [];
        s.tenants = db.tenants || [];
        s.tenantInvoices = db.tenantInvoices || [];
        s.platformStats = platformStats();
      }

      // حوكمة الفريق: (1) المسودات الداخلية تظهر لفريق جهتها فقط؛ (2) مداولة الاستشاري الداخلية
      // (التوجيه/التوصية) تُحجب عن المقاول والمالك فلا تتسرّب قبل القرار النهائي.
      sanitizeTeamGovernance(s, user);

      return s;
    }

    /** يطبّق حوكمة الفريق على لقطة الحالة قبل إرسالها للمستخدم */
    function sanitizeTeamGovernance(s, user) {
      const role = user.role;
      const seesInternal = role === 'consultant' || role === 'project_manager' || role === 'admin';
      const ownContractorId = role === 'contractor' ? user.contractorId : null;
      APPROVAL_COLLECTIONS.forEach(function (col) {
        if (!Array.isArray(s[col])) return;
        s[col] = s[col].filter(function (it) {
          if (it.status !== 'draft') return true;
          if (role === 'admin') return true;
          if (ownContractorId) return it.contractorId === ownContractorId; // فريق المقاول يرى مسوداته
          if (seesInternal) return !it.contractorId;                       // فريق الاستشاري يرى مسوداته هو فقط
          return false;                                                     // غيرهم لا يرى أي مسودة غير مُرسَلة
        }).map(function (it) {
          if (seesInternal) return it;
          // المقاول/المالك: نسخة بلا حقول مداولة الاستشاري الداخلية (لا تتسرّب قبل القرار)
          let leaks = false;
          for (let i = 0; i < CONSULTANT_INTERNAL_FIELDS.length; i++) { if (CONSULTANT_INTERNAL_FIELDS[i] in it) { leaks = true; break; } }
          if (!leaks) return it;
          const copy = Object.assign({}, it);
          CONSULTANT_INTERNAL_FIELDS.forEach(function (k) { delete copy[k]; });
          return copy;
        });
      });
    }

    function assertCanCreate(user, collection) {
      const allowed = CREATE_RULES[collection];
      if (!allowed) throw err('مجموعة غير معروفة: ' + collection, 404);
      if (allowed.indexOf(user.role) === -1) throw err('لا تملك صلاحية الإضافة هنا', 403);
    }

    /** نطاق المشاريع الفعلي للمستخدم: null = غير مقيَّد (الأدمن وممثل المالك يريان كل المشاريع
     *  بتصميم الدورين)، وإلا مصفوفة معرّفات المشاريع المسموح له بالقراءة/الكتابة فيها فقط */
    function userProjectScope(user) {
      if (user.role === 'admin' || user.role === 'owner_rep') return null;
      if (user.role === 'contractor') {
        const c = db.contractors.find(function (x) { return x.id === user.contractorId; });
        return c && c.projectId ? [c.projectId] : [];
      }
      return user.projectIds || [];
    }
    /** يرفض أي عملية إنشاء/تعديل/حذف/اعتماد على سجل مشروعه خارج نطاق المستخدم — يمنع استشاري/مالك/
     *  مدير مشروع مُسنَد لمشروع من التأثير على بيانات مشروع آخر عبر تمرير/استهداف معرّف مختلف مباشرة
     *  (العزل بين المشاريع لا يكفي أن يكون في شاشة العرض فقط، بل في كل مسار كتابة فعلياً) */
    function assertProjectInScope(user, projectId) {
      if (!projectId) return;
      const scope = userProjectScope(user);
      if (scope === null) return;
      if (scope.indexOf(projectId) === -1) throw err('هذا السجل/المشروع خارج نطاق صلاحياتك', 403);
    }

    /** يجد العنصر الأصل الذي يخص هذا التعليق، ويتحقق من صلاحية المستخدم للتعليق عليه */
    function resolveCommentParent(user, data) {
      const col = data.collection;
      const list = col && db[col];
      if (!list) throw err('مجموعة غير معروفة للتعليق: ' + col, 400);
      const parent = list.find(function (x) { return x.id === data.itemId; });
      if (!parent) throw err('العنصر المطلوب التعليق عليه غير موجود', 404);
      assertProjectInScope(user, parent.projectId);
      if (user.role === 'contractor' && parent.contractorId !== user.contractorId) {
        throw err('لا تملك صلاحية التعليق على هذا الطلب', 403);
      }
      return parent;
    }

    /**
     * إشعار داخلي فوري. target: { role: 'consultant' } يصل للاستشاري والأدمن،
     * أو { contractorId: 'C1' } يصل لحسابات هذا المقاول.
     * تُقرأ لكل مستخدم على حدة عبر readBy.
     */
    function pushNotification(target, kind, text, refCollection, refId) {
      if (!db.notifications) db.notifications = [];
      // مشروع هذا الإشعار — يُشتق من العنصر المُشار إليه (refCollection/refId) ليُستخدم عند
      // التسليم الخارجي (بريد/واتساب) بدل افتراض أول مشروع في القاعدة دائماً، وهو ما كان يجعل كل
      // إشعار صادر عن أي مشروع يُظهر اسم مشروع آخر تماماً في نص البريد/الواتساب المُرسَل
      let projectId = null;
      if (refCollection === 'projects') projectId = refId;
      else if (refCollection && refId) {
        const refItem = (db[refCollection] || []).find(function (x) { return x.id === refId; });
        projectId = (refItem && refItem.projectId) || null;
      }
      const notif = {
        id: nextId('NT'), time: nowStr(), kind: kind, text: text,
        role: target.role || null, contractorId: target.contractorId || null,
        userId: target.userId || null,
        collection: refCollection || null, refId: refId || null, projectId: projectId, readBy: []
      };
      db.notifications.unshift(notif);
      if (db.notifications.length > 200) db.notifications.length = 200;
      // التسليم الخارجي (بريد/واتساب) عبر الخادم — لا يعطّل المسار الأساسي إن فشل
      if (onNotify) {
        try { onNotify(notif, notifyTargets(target)); } catch (e) { /* لا يؤثر على العملية */ }
      }
      return notif;
    }

    /** المستخدمون الذين يخصهم إشعار معيّن (دور + الأدمن، أو مقاول محدد) —
     * مدير المشروع يعامَل كمكافئ للاستشاري في استقبال إشعارات الدور 'consultant' */
    function notifyTargets(target) {
      return (db.users || []).filter(function (u) {
        if (target.userId) return u.id === target.userId;
        if (target.contractorId) return u.role === 'contractor' && u.contractorId === target.contractorId;
        if (target.role) return u.role === target.role || u.role === 'admin' || (target.role === 'consultant' && u.role === 'project_manager');
        return false;
      }).map(stripPassword);
    }

    function myNotifications(user) {
      return (db.notifications || []).filter(function (n) {
        if (n.userId) return user.id === n.userId;
        if (n.contractorId) return user.role === 'contractor' && user.contractorId === n.contractorId;
        if (n.role) return user.role === n.role || user.role === 'admin' || (n.role === 'consultant' && user.role === 'project_manager');
        return false;
      });
    }

    function markNotificationsRead(user) {
      myNotifications(user).forEach(function (n) {
        if (n.readBy.indexOf(user.id) === -1) n.readBy.push(user.id);
      });
      persist();
      return { ok: true };
    }

    /** بيانات التواصل وتفضيلات الإشعارات للمستخدم الحالي (بلا كلمة المرور) */
    function myProfile(user) {
      const u = (db.users || []).find(function (x) { return x.id === user.id; }) || {};
      return {
        id: u.id, name: u.name, username: u.username, role: u.role,
        email: u.email || '', phone: u.phone || '',
        notifyEmail: u.notifyEmail !== false, notifyWhatsapp: !!u.notifyWhatsapp
      };
    }

    /** تحديث المستخدم لبيانات تواصله وتفضيلات إشعاراته (لنفسه فقط) */
    function updateProfile(user, patch) {
      const u = (db.users || []).find(function (x) { return x.id === user.id; });
      if (!u) throw err('المستخدم غير موجود', 404);
      if (patch.email != null) u.email = String(patch.email).trim();
      if (patch.phone != null) u.phone = String(patch.phone).trim();
      if (patch.notifyEmail != null) u.notifyEmail = !!patch.notifyEmail;
      if (patch.notifyWhatsapp != null) u.notifyWhatsapp = !!patch.notifyWhatsapp;
      audit(user, 'update', 'تحديث بيانات التواصل وتفضيلات الإشعارات');
      persist();
      return myProfile(user);
    }

    /** هل هذا إنشاء عضو فريق داخلي بواسطة مدير مشروع جهته؟ (مسار لامركزي بديل عن الأدمن/ممثل المالك) */
    function isTeamMemberCreate(user, data) {
      if (!data || INTERNAL_ORG_ROLES.indexOf(data.orgRole) === -1) return false;
      if (isInternalMember(user)) return false; // العضو الداخلي لا يُنشئ حسابات
      return user.role === 'contractor' || user.role === 'consultant' || user.role === 'project_manager';
    }

    /** مدير المشروع يضيف عضو فريق ضمن جهته فقط (الربط يُفرَض من حساب المدير، لا من مُدخل العميل) */
    function createTeamMember(user, data) {
      const orgRole = data.orgRole;
      const name = (data.name || '').trim();
      const username = (data.username || '').trim();
      if (!name || !username) throw err('أدخل الاسم واسم المستخدم', 400);
      if ((db.users || []).some(function (u) { return u.username === username; })) throw err('اسم المستخدم مستخدم بالفعل', 409);
      const member = {
        id: nextId('US'), username: username, name: name, orgRole: orgRole,
        discipline: data.discipline || '',
        email: (data.email || '').trim(), phone: (data.phone || '').trim(),
        notifyEmail: data.notifyEmail !== false, notifyWhatsapp: !!(data.phone && data.notifyWhatsapp)
      };
      if (user.role === 'contractor') {
        member.role = 'contractor';
        member.contractorId = user.contractorId; // جهته فقط — لا يختار مقاولاً آخر
      } else {
        member.role = 'consultant';
        if (user.projectIds && user.projectIds.length) member.projectIds = user.projectIds.slice();
      }
      const plain = data.password || genPassword();
      if (pwd.hash) Object.assign(member, pwd.hash(plain));
      else member.password = plain;
      db.users.push(member);
      audit(user, 'create', 'إضافة عضو فريق: ' + name + ' (' + orgRole + (member.discipline ? '/' + member.discipline : '') + ')');
      persist();
      return Object.assign(stripPassword(member), { password: plain }); // تُعرض مرة واحدة فقط
    }

    function createItem(user, collection, data) {
      if (collection === 'users' && isTeamMemberCreate(user, data)) return createTeamMember(user, data);
      assertCanCreate(user, collection);
      // مدير المشروع دور مقصور دائماً على مشروع واحد بالتصميم — يُرفَض إنشاؤه بلا مشروع محدَّد
      // (وإلا فسيبقى بلا نطاق ولا يرى أي مشروع إطلاقاً بعد تقييد getState الافتراضي — رفض واضح
      // عند الإنشاء أفضل من حساب صامت لا يعمل)
      if (collection === 'users' && data.role === 'project_manager' && (!data.projectIds || data.projectIds.length !== 1)) {
        throw err('مدير المشروع يجب أن يُسنَد إلى مشروع واحد بالضبط', 400);
      }
      // استشاري/مالك بلا أي مشروع مسنَد يبقى بلا نطاق تماماً (لا يرى شيئاً) — نفس المبدأ أعلاه
      if (collection === 'users' && (data.role === 'consultant' || data.role === 'owner') && (!data.projectIds || !data.projectIds.length)) {
        throw err('يجب إسناد مشروع واحد على الأقل لهذا الحساب', 400);
      }
      const item = Object.assign({}, data);
      item.id = nextId(collection.substring(0, 2).toUpperCase());

      // كلمة مرور الحساب الجديد تُشفَّر فوراً ولا تُخزَّن نصاً صريحاً أبداً — نفس آلية storeAccount/
      // updateItem تماماً (كانت هذه المسارة الوحيدة المنسية، وهي ما تستخدمه شاشة «إضافة مستخدم»)
      if (collection === 'users' && item.password && pwd.hash) {
        const plain = item.password;
        delete item.password;
        Object.assign(item, pwd.hash(plain));
      }

      if (collection === 'comments') {
        const parent = resolveCommentParent(user, item);
        item.contractorId = parent.contractorId || null;
        item.projectId = parent.projectId || 'P1';
        item.byUserId = user.id;
        item.byName = user.name;
        item.byRole = user.role;
        item.date = nowStr();
        db.comments = db.comments || [];
        db.comments.push(item);
        // إشعار الطرف الآخر في المناقشة: المقاول يُشعِر الاستشاري، والاستشاري/الأدمن يُشعِر المقاول
        const label = labelOf(data.collection, parent);
        if (user.role === 'contractor') {
          pushNotification({ role: 'consultant' }, 'reply', '💬 رد جديد من ' + user.name + ' على ' + label, data.collection, parent.id);
        } else if (item.contractorId) {
          pushNotification({ contractorId: item.contractorId }, 'reply', '💬 رد جديد من ' + user.name + ' على ' + label, data.collection, parent.id);
        }
        audit(user, 'create', 'رد على ' + label);
        persist();
        return item;
      }

      if (user.role === 'contractor') {
        item.contractorId = user.contractorId; // المقاول لا يُنشئ باسم غيره
        // مشروع المقاول الفعلي دائماً — لا يُعتمد على ما يرسله العميل (مهم عند تعدد المشاريع)
        const myContractor = db.contractors.find(function (c) { return c.id === user.contractorId; });
        if (!myContractor || !myContractor.projectId) {
          // لا نخمّن المشروع أبداً (كان سابقاً يسقط صامتاً على 'P1' فيختفي الطلب عن الاستشاري
          // الفعلي) — خطأ صريح أفضل من تصنيف خاطئ صامت يُخفي البيانات عن المشروع الصحيح
          throw err('حساب المقاول غير مربوط بمشروع صحيح — راجع الأدمن لإصلاح ربط المقاول بالمشروع', 409);
        }
        item.projectId = myContractor.projectId;
        if (APPROVAL_COLLECTIONS.indexOf(collection) !== -1) item.status = 'pending';
      } else if (collection !== 'users') {
        // حساب المستخدم (users) ليس كياناً مقيَّداً بمشروع واحد بطبيعته — نطاقه الفعلي يُحدَّد عبر
        // projectIds (مالك/استشاري) أو contractorId (مقاول)، فلا معنى لِوَسم كل حساب جديد بمشروع افتراضي P1
        // المشروع من العميل (المشروع المعروض) أولاً، وإلا مشروع المستخدم الحالي، وإلا أول مشروع في النظام —
        // يمنع تسرّب المستندات لمشروع P1 افتراضياً حين يعمل المستخدم فعلياً على مشروع آخر
        const requestedPid = item.projectId ||
          (user.projectIds && user.projectIds[0]) ||
          (db.projects[0] && db.projects[0].id) || 'P1';
        // لا يكفي افتراض مشروع المستخدم عند غياب الإرسال — يجب أيضاً رفض أي مشروع مُرسَل صراحة
        // يقع خارج نطاق المستخدم (استشاري مشروع A لا يُنشئ سجلاً بمعرّف مشروع B مهما أرسل العميل)
        assertProjectInScope(user, requestedPid);
        item.projectId = requestedPid;
      }
      if (REF_PREFIX[collection]) item.ref = nextRef(collection); // يتجاهل أي ref مُرسَل من العميل عمداً
      if (!item.date) item.date = todayStr();
      if (!item.status) {
        if (DEFAULT_STATUS[collection]) item.status = DEFAULT_STATUS[collection];
        else if (APPROVAL_COLLECTIONS.indexOf(collection) !== -1) item.status = 'pending';
      }
      if (!item.docCode) item.docCode = docCode(collection, item.projectId);
      // سجل التتبع: كل معاملة تبدأ بحدث "تقديم"
      if (APPROVAL_COLLECTIONS.indexOf(collection) !== -1 || collection === 'rfis' || collection === 'rfps') {
        item.history = [{ status: item.status || 'pending', by: user.name, role: user.role, date: item.date }];
      }
      if (collection === 'users' && item.password && pwd.hash) {
        const plain = item.password;
        delete item.password;
        Object.assign(item, pwd.hash(plain));
        db.users.push(item);
        audit(user, 'create', labelOf('users', item));
        persist();
        return Object.assign(stripPassword(item), { password: plain }); // تُعرض مرة واحدة فقط
      }
      // لا يجوز تقديم مستخلص يطالب ببند بأكثر مما اعتمده الاستشاري وتم تنفيذه فعلياً — السقف
      // availableToClaim (= min(approvedQty, executedQty) - المُطالَب به سابقاً) هو ما يحكم كل بند
      if (collection === 'payments') {
        (item.lines || []).forEach(function (line) {
          if (typeof line.progress !== 'number') return;
          const bq = db.boqItems.find(function (b) { return b.id === line.boqItemId; });
          if (!bq) return;
          const ceilingPct = (Number(bq.qty) || 0) ? Math.min(boqApprovedQty(bq), boqExecutedQty(bq)) / bq.qty * 100 : 0;
          if (line.progress > ceilingPct + 1e-6) {
            throw err('بند «' + (bq.description || bq.code) + '» — المطلوب ' + Math.round(line.progress) +
              '% يتجاوز ما اعتمده الاستشاري وتم تنفيذه فعلياً (' + Math.round(ceilingPct * 10) / 10 + '%)', 400);
          }
        });
      }
      // عضو داخلي (مهندس/DC/حاسب كميات): كل تقديم اعتماد يُنشأ كـ«مسودة داخلية» لا تصل الطرف الآخر —
      // الإرسال الخارجي حصري لمدير المشروع عبر submitDraft. يبقى التقديم ظاهراً لفريق الجهة فقط.
      if (isInternalMember(user) && APPROVAL_COLLECTIONS.indexOf(collection) !== -1) {
        item.status = 'draft';
        item.draftBy = user.id;
        item.draftByName = user.name;
        if (!item.discipline && user.discipline) item.discipline = user.discipline;
        if (item.history && item.history.length) item.history[0].status = 'draft';
      }
      db[collection] = db[collection] || []; // احتياط لأي مجموعة جديدة لم تُهيَّأ صراحةً في seed-data.js
      db[collection].push(item);
      // إشعار المكتب الفني بكل تقديم جديد من مقاول — عدا المسودات الداخلية التي لم تُرسل بعد
      if (user.role === 'contractor' && item.status !== 'draft' &&
          (APPROVAL_COLLECTIONS.indexOf(collection) !== -1 || collection === 'rfis' || collection === 'rfps')) {
        pushNotification({ role: 'consultant' }, 'submit',
          '📥 تقديم جديد: ' + labelOf(collection, item) + ' — من ' + user.name, collection, item.id);
        if (collection === 'rfps' && item.to === 'owner') {
          pushNotification({ role: 'owner' }, 'submit', '📮 طلب عرض موجه إليك: ' + (item.title || item.ref), collection, item.id);
        }
      }
      // إشعار المقاول عند إسناد ملاحظة تسليم أو تقرير حادث إليه
      if ((collection === 'punchList' || collection === 'incidents')) {
        const cid = item.contractorId || item.assignedTo;
        if (cid) pushNotification({ contractorId: cid }, 'assign',
          (collection === 'punchList' ? '📌 ملاحظة تسليم مسندة إليك: ' : '🚨 تقرير حادث مسند إليك: ') + (item.title || item.ref), collection, item.id);
      }
      audit(user, 'create', labelOf(collection, item));
      persist();
      return item;
    }

    function updateItem(user, collection, id, patch) {
      const list = db[collection];
      if (!list) throw err('مجموعة غير معروفة', 404);
      const item = list.find(function (x) { return x.id === id; });
      if (!item) throw err('العنصر غير موجود', 404);
      // لا يكفي التحقق من الصلاحية على مستوى نوع المجموعة — يجب أيضاً أن يقع هذا السجل تحديداً
      // ضمن نطاق مشاريع المستخدم، وإلا أمكن لاستشاري/مدير مشروع تعديل سجل يخص مشروعاً آخر تماماً
      // بمجرد معرفة معرّفه (projects: المعرّف نفسه هو المشروع؛ users: غير مقيَّد بمشروع واحد)
      if (collection === 'projects') assertProjectInScope(user, item.id);
      else if (collection !== 'users') assertProjectInScope(user, item.projectId);
      if (user.role === 'contractor') {
        if (item.contractorId !== user.contractorId) throw err('لا تملك صلاحية التعديل', 403);
        if (item.status && item.status !== 'pending' && item.status !== 'open') {
          // بعد البت: يسمح فقط بالرد على الترميز/الملاحظات على نفس النسخة
          const keys = Object.keys(patch);
          const allowed = keys.every(function (k) { return ['annotations', 'markupBy', 'markupDate'].indexOf(k) !== -1; });
          if (!allowed) throw err('لا يمكن تعديل طلب تم البت فيه — يمكنك الرد على الملاحظات أو رفع نسخة معدلة', 403);
        }
      }
      // بعد اعتماد/رفض الطلب فعلياً: القيمة المالية والأثر الزمني يُقفلان لكل الأدوار (بما فيها الأدمن)
      // لضمان بقاء السجل مطابقاً تماماً للقرار الموثَّق — أي تصحيح لاحق يجب أن يمر عبر أمر تغيير جديد
      // لا عبر تعديل صامت يُبقي الحالة «معتمد» بأرقام مختلفة عما اعتُمد فعلياً (أثر مالي/جدولي غير موثّق)
      if (item.status && ['approved', 'approved_notes', 'rejected', 'fail'].indexOf(item.status) !== -1) {
        if ('amount' in patch || 'days' in patch) {
          throw err('لا يمكن تعديل القيمة المالية أو الأثر الزمني بعد اعتماد/رفض الطلب — أنشئ أمر تغيير جديداً لأي تعديل لاحق', 403);
        }
      }
      if (collection === 'boqItems') {
        // منع التعديل المباشر لحقول الإنجاز عبر هذا المسار العام — كانت (progress خصوصاً) تُعدَّل
        // بحرية هنا عبر شريط تمرير في شاشة الاستشاري (renderBoq) دون أي تحقق أو دليل موثَّق، فيتجاوز
        // أي مستخدم ذو صلاحية كامل آلية الإنجاز المُنفَّذ/المعتمد/المُطالَب به الجديدة بالكامل. التعديل
        // الوحيد المسموح لهذه الحقول الآن هو عبر reportExecutedQty / approveExecutedQty المخصَّصتين
        const lockedBoqFields = ['progress', 'status', 'executedQty', 'approvedQty', 'executedLog', 'approvals'];
        if (lockedBoqFields.some(function (k) { return k in patch; })) {
          throw err('إنجاز البند يُحدَّث فقط عبر تسجيل التنفيذ أو اعتماد الاستشاري — لا عبر تعديل مباشر', 403);
        }
      }
      if (collection === 'users') {
        // تعديل حسابات المستخدمين صلاحية الأدمن وممثل المالك فقط (تطابق CREATE_RULES.users) —
        // تعديل الملف الشخصي لأي مستخدم عن نفسه يمر عبر updateProfile، لا هذا المسار العام
        if (['admin', 'owner_rep'].indexOf(user.role) === -1) throw err('تعديل المستخدمين صلاحية الأدمن وممثل المالك', 403);
        // نفس قيد الإنشاء: مدير مشروع لا يبقى أبداً بلا مشروع واحد محدَّد بالضبط
        const resultingRole = patch.role || item.role;
        const resultingProjectIds = patch.projectIds !== undefined ? patch.projectIds : item.projectIds;
        if (resultingRole === 'project_manager' && (!resultingProjectIds || resultingProjectIds.length !== 1)) {
          throw err('مدير المشروع يجب أن يُسنَد إلى مشروع واحد بالضبط', 400);
        }
        if (patch.password) {
          // كلمة مرور جديدة: تُشفَّر بنفس طريقة storeAccount عند الإنشاء — لا تُخزَّن كنص صريح أبداً
          const plain = patch.password;
          patch = Object.assign({}, patch);
          delete patch.password;
          if (pwd.hash) Object.assign(patch, pwd.hash(plain));
          else patch.password = plain; // احتياط وضع الديمو بلا وحدة تشفير
        }
      }
      if (collection === 'projects' && ('lat' in patch || 'lng' in patch)) {
        const la = 'lat' in patch ? Number(patch.lat) : item.lat;
        const lo = 'lng' in patch ? Number(patch.lng) : item.lng;
        if (!validKsaCoords(la, lo)) throw err(KSA_COORDS_ERROR, 400);
        if ('lat' in patch) patch.lat = la;
        if ('lng' in patch) patch.lng = lo;
      }
      const wasOpen = item.status === 'open';
      const prevAssignee = item.assignedTo;
      Object.assign(item, patch);
      // إشعار المقاول عند الرد على استفساره أو عرضه
      if (wasOpen && patch.status === 'answered' && (collection === 'rfis' || collection === 'rfps') && item.contractorId) {
        pushNotification({ contractorId: item.contractorId }, 'answer',
          '↩️ تم الرد على ' + labelOf(collection, item) + (patch.answer ? ' — ' + patch.answer : ''), collection, item.id);
      }
      // إشعار الطرف المسند إليه تنبيه ذكي أو حادث
      if (patch.assignedTo && patch.assignedTo !== prevAssignee && (collection === 'aiInsights' || collection === 'incidents')) {
        pushNotification({ contractorId: patch.assignedTo }, 'assign',
          '📌 أُسند إليك: ' + (item.note || item.title || labelOf(collection, item)).slice(0, 80), collection, item.id);
      }
      audit(user, 'update', labelOf(collection, item));
      persist();
      return item;
    }

    function deleteItem(user, collection, id) {
      // مدير المشروع يحذف أعضاء فريقه الداخليين فقط (نفس جهته) — مسار لامركزي بموازاة الأدمن/ممثل المالك
      if (collection === 'users' && !isInternalMember(user)) {
        const target = (db.users || []).find(function (x) { return x.id === id; });
        if (target && isInternalMember(target)) {
          const sameOrg =
            (user.role === 'contractor' && target.role === 'contractor' && target.contractorId === user.contractorId) ||
            ((user.role === 'consultant' || user.role === 'project_manager') && target.role === 'consultant');
          if (sameOrg) {
            const idx = db.users.findIndex(function (x) { return x.id === id; });
            audit(user, 'delete', labelOf('users', db.users[idx]));
            db.users.splice(idx, 1);
            persist();
            return { ok: true };
          }
        }
      }
      const broadDelete = BROAD_DELETE_COLLECTIONS.indexOf(collection) !== -1 && BROAD_DELETE_ROLES.indexOf(user.role) !== -1;
      const narrowDelete = user.role === 'admin' || (user.role === 'owner_rep' && collection === 'users');
      if (!broadDelete && !narrowDelete) {
        throw err('لا تملك صلاحية الحذف', 403);
      }
      const list = db[collection];
      if (!list) throw err('مجموعة غير معروفة', 404);
      const i = list.findIndex(function (x) { return x.id === id; });
      if (i === -1) throw err('العنصر غير موجود', 404);
      // صلاحية الحذف على مستوى المجموعة لا تكفي وحدها — يجب أن يقع هذا السجل تحديداً ضمن نطاق
      // مشاريع المستخدم (استشاري مشروع A لا يحذف سجلاً يخص مشروع B مهما كان نوع المجموعة)
      if (collection === 'projects') assertProjectInScope(user, list[i].id);
      else if (collection !== 'users') assertProjectInScope(user, list[i].projectId);
      audit(user, 'delete', labelOf(collection, list[i]));
      list.splice(i, 1);
      persist();
      return { ok: true };
    }

    /**
     * قرار الاستشاري على أي طلب اعتماد.
     * status: approved | approved_notes | rejected
     * اعتماد المستخلص يحدّث نسب إنجاز بنود جدول الكميات المرتبطة به
     * (فتتحول مناطق المخططات من داكنة إلى ساطعة) ويحدّث المبالغ المستلمة للمقاول.
     */
    function review(user, opts) {
      const collection = opts.collection, id = opts.id, status = opts.status;
      const isReviewer = user.role === 'consultant' || user.role === 'project_manager' || user.role === 'admin';
      const isOwnerRep = user.role === 'owner_rep';
      const baseline = BASELINE_COLLECTIONS.indexOf(collection) !== -1;
      // حوكمة الفريق: القرار الخارجي حصري لمدير المشروع — العضو الداخلي (مهندس/DC/حاسب كميات)
      // يسجّل توصية داخلية عبر internalReview، ولا يصدر قراراً خارجياً يصل المقاول/المالك أبداً
      if (isInternalMember(user)) throw err('القرار الخارجي صلاحية مدير المشروع فقط — سجّل توصيتك الداخلية عبر «توصية الفريق»', 403);
      // ممثل المالك يشارك في اعتماد تعديلات خط الأساس فقط (جدول الكميات/الجدول الزمني)
      if (!isReviewer && !(isOwnerRep && baseline)) throw err('قرار الاعتماد صلاحية الاستشاري', 403);
      if (APPROVAL_COLLECTIONS.indexOf(collection) === -1) throw err('هذه المجموعة ليست ضمن دورة الاعتماد', 400);
      if (['approved', 'approved_notes', 'rejected'].indexOf(status) === -1) throw err('حالة غير صالحة', 400);
      const item = db[collection].find(function (x) { return x.id === id; });
      if (!item) throw err('الطلب غير موجود', 404);
      // صلاحية "استشاري/مدير مشروع" وحدها لا تكفي — يجب أن يقع هذا الطلب تحديداً ضمن نطاق
      // مشاريعه، وإلا أمكن لاستشاري مشروع A اعتماد/رفض مستخلص أو طلب يخص مشروع B تماماً
      assertProjectInScope(user, item.projectId);
      // مسودة داخلية لم تُرسل بعد — لا تقبل قراراً خارجياً حتى يرسلها مدير مشروع الطرف الآخر
      if (item.status === 'draft') throw err('هذا التقديم مسودة داخلية لم تُرسَل بعد', 400);
      if (!item.history) item.history = [];
      if (!item.reviewStartDate) item.reviewStartDate = item.date;

      const isRevision = baseline && item.kind === 'revision';

      // ===== اعتماد مزدوج: تعديل خط أساس معتمد يتطلب توقيع الاستشاري وممثل المالك معاً =====
      if (isRevision && status !== 'rejected') {
        item.sig = item.sig || { consultant: null, ownerRep: null };
        if (isReviewer) item.sig.consultant = { by: user.name, date: todayStr() };
        if (isOwnerRep) item.sig.ownerRep = { by: user.name, date: todayStr() };
        item.notes = opts.notes || item.notes || '';
        item.history.push({ status: 'signed', by: user.name, role: user.role, date: todayStr(), notes: opts.notes || '' });
        if (item.sig.consultant && item.sig.ownerRep) {
          item.status = 'approved';
          item.reviewEndDate = todayStr();
          item.reviewDays = Math.max(0, Math.round((new Date(item.reviewEndDate) - new Date(item.date)) / 86400000));
          item.signature = item.sig.consultant.by + ' + ' + item.sig.ownerRep.by;
          item.signDate = todayStr();
          applyBaseline(collection, item);
          if (item.contractorId) pushNotification({ contractorId: item.contractorId }, 'decision', '✅ اعتُمد تعديل ' + labelOf(collection, item) + ' من الاستشاري وممثل المالك', collection, item.id);
        } else {
          item.status = 'pending'; // ينتظر توقيع الطرف الآخر
          const need = item.sig.consultant ? 'owner_rep' : 'consultant';
          pushNotification({ role: need }, 'decision', '🖊 بانتظار توقيعك على تعديل ' + labelOf(collection, item), collection, item.id);
        }
        audit(user, 'review', 'توقيع على تعديل — ' + labelOf(collection, item));
        persist();
        return item;
      }

      // ===== المسار الفردي: بقية الطلبات + الاعتماد الأول لخط الأساس (الاستشاري/الأدمن) =====
      if (!isReviewer) throw err('اعتماد التعديل يتطلب توقيع الاستشاري أولاً', 403);
      // تحقق دفاعي ثانٍ عند الاعتماد الفعلي، لا عند التقديم فقط — لو تغيّر إنجاز البند (نقصت كمية
      // معتمَدة سابقاً مثلاً) بين تقديم المستخلص واعتماده، يُرفض الاعتماد بدل السماح بمطالبة تتجاوز
      // سقف "المنفَّذ والمعتمَد فعلياً حالياً" لأي بند — نفس مبدأ "التحقق عند كل كتابة لا عند التحقق فقط"
      if (collection === 'payments' && (status === 'approved' || status === 'approved_notes')) {
        (item.lines || []).forEach(function (line) {
          if (typeof line.progress !== 'number') return;
          const bq = db.boqItems.find(function (b) { return b.id === line.boqItemId; });
          if (!bq) return;
          const ceilingPct = (Number(bq.qty) || 0) ? Math.min(boqApprovedQty(bq), boqExecutedQty(bq)) / bq.qty * 100 : 0;
          if (line.progress > ceilingPct + 1e-6) {
            throw err('تعذّر الاعتماد: بند «' + (bq.description || bq.code) + '» — المطلوب ' + Math.round(line.progress) +
              '% يتجاوز المعتمَد والمنفَّذ فعلياً حالياً (' + Math.round(ceilingPct * 10) / 10 + '%)', 400);
          }
        });
      }
      item.status = status;
      item.notes = opts.notes || '';
      item.signature = user.name;
      item.signDate = todayStr();
      item.reviewEndDate = todayStr();
      item.reviewDays = Math.max(0, Math.round((new Date(item.reviewEndDate) - new Date(item.date)) / 86400000));
      item.history.push({ status: status, by: user.name, role: user.role, date: todayStr(), notes: opts.notes || '' });

      if (collection === 'payments' && (status === 'approved' || status === 'approved_notes')) {
        applyPaymentEffects(item);
      }
      if (baseline && (status === 'approved' || status === 'approved_notes')) {
        applyBaseline(collection, item);
      }
      const decision = status === 'rejected' ? 'رفض' : 'اعتماد';
      if (item.contractorId) {
        pushNotification({ contractorId: item.contractorId }, 'decision',
          (status === 'rejected' ? '↩ أُرجع إليك للتعديل: ' : status === 'approved_notes' ? '📝 اعتُمد مع ملاحظات: ' : '✅ اعتُمد: ') +
          labelOf(collection, item) + (opts.notes ? ' — ' + opts.notes : ''), collection, item.id);
      }
      audit(user, 'review', decision + ' — ' + labelOf(collection, item));
      persist();
      return item;
    }

    /** يطبّق أثر اعتماد خط الأساس بحسب نوعه (جدول كميات أو جدول زمني) */
    function applyBaseline(collection, item) {
      if (collection === 'scheduleSubmittals') applyScheduleEffects(item);
      else if (collection === 'boqSubmittals') applyBoqEffects(item);
    }

    /** أثر اعتماد جدول الكميات المقدَّم: يصبح جدول كميات المقاول الرسمي المقفل.
       يستبدل بنود المقاول بالبنود المستخرَجة من ملفه المعتمد. */
    function applyBoqEffects(sub) {
      const items = sub.parsedItems;
      if (!Array.isArray(items) || !items.length) return;
      const cid = sub.contractorId;
      const contractor = db.contractors.find(function (c) { return c.id === cid; });
      const pid = sub.projectId || (contractor && contractor.projectId) || 'P1';
      const disc = (contractor && contractor.type) || 'general';
      db.boqItems = (db.boqItems || []).filter(function (b) { return b.contractorId !== cid; });
      items.forEach(function (it, i) {
        db.boqItems.push({
          id: nextId('BQ'), projectId: pid, contractorId: cid, discipline: disc,
          floor: it.floor || 'GF',
          zone: (it.zone != null && it.zone !== '') ? Number(it.zone) : i % 6,
          code: it.code || ((disc || 'GN').substring(0, 2).toUpperCase() + '-' + String(i + 1).padStart(3, '0')),
          description: it.description || 'بند', unit: it.unit || 'وحدة',
          qty: Number(it.qty) || 0, unitPrice: Number(it.unitPrice) || 0,
          progress: 0, status: 'لم يبدأ'
        });
      });
    }

    /** أثر اعتماد البرنامج الزمني المقدَّم: يصبح الجدول الزمني الرسمي للمشروع.
       يستبدل مراحل الجدول للمشروع بالمهام المستخرَجة من ملف المقاول المعتمد. */
    function applyScheduleEffects(sub) {
      const tasks = sub.parsedTasks;
      if (!Array.isArray(tasks) || !tasks.length) return;
      const pid = sub.projectId || 'P1';
      db.scheduleTasks = (db.scheduleTasks || []).filter(function (t) { return (t.projectId || 'P1') !== pid; });
      tasks.forEach(function (t) {
        db.scheduleTasks.push({
          id: nextId('T'), projectId: pid,
          name: t.name || 'مهمة',
          startPlanned: t.start || '', endPlanned: t.end || '',
          startActual: t.startActual || null, endActual: t.endActual || null,
          progress: Math.max(0, Math.min(100, Number(t.progress) || 0))
        });
      });
    }

    /**
     * أثر اعتماد المستخلص. لم يعد يحرّك progress/status لبنود الكميات — الإنجاز الآن مشتق حصراً من
     * اعتماد الاستشاري للتنفيذ (المرحلة ٢، recomputeBoqProgress)، لا من اعتماد المستخلص المالي، فلا
     * تُخلَط "تم تنفيذه فعلياً" بـ"صار قابلاً للمطالبة به". claimedQty لكل بند لا يحتاج أي تحديث هنا
     * أيضاً لأنه حي دائماً من db.payments مباشرة (boqClaimedQty) — بمجرد صيرورة حالة هذا المستخلص
     * "معتمد" يعكسه الحساب الحي فوراً من تلقاء نفسه، ولا ينحرف أبداً مهما حُذف أو صُحح مستخلص لاحقاً.
     */
    function applyPaymentEffects(pc) {
      const contractor = db.contractors.find(function (c) { return c.id === pc.contractorId; });
      if (contractor) contractor.amountReceived = (contractor.amountReceived || 0) + (pc.amount || 0);
    }

    /**
     * إعادة تقديم نسخة معدلة على نفس المستند: تؤرشف النسخة الحالية
     * (الملف + الترميز + القرار) في revisions ويعود المستند لقيد المراجعة
     * — دورة مراجعة متصلة بلا ملفات مكررة وبسجل تدقيق كامل.
     */
    function resubmit(user, opts) {
      const collection = opts.collection, id = opts.id;
      const list = db[collection];
      if (!list) throw err('مجموعة غير معروفة', 404);
      const item = list.find(function (x) { return x.id === id; });
      if (!item) throw err('المستند غير موجود', 404);
      if (user.role === 'contractor' && item.contractorId !== user.contractorId) throw err('غير مصرح', 403);
      if (['contractor', 'consultant', 'project_manager', 'admin'].indexOf(user.role) === -1) throw err('غير مصرح', 403);
      assertProjectInScope(user, item.projectId);
      if (item.status === 'pending') throw err('المستند قيد المراجعة بالفعل', 400);

      if (!item.revisions) item.revisions = [];
      item.revisions.push({
        rev: item.revisions.length + 1,
        file: item.file || null,
        annotations: item.annotations || [],
        status: item.status, notes: item.notes || '',
        signature: item.signature || '', signDate: item.signDate || '',
        date: item.date, archivedAt: todayStr()
      });
      if (opts.file) item.file = opts.file;
      item.annotations = [];
      item.status = 'pending';
      item.notes = ''; item.signature = ''; item.signDate = '';
      item.date = todayStr();
      item.reviewStartDate = null; item.reviewEndDate = null; item.reviewDays = null;
      if (!item.history) item.history = [];
      item.history.push({ status: 'resubmitted', by: user.name, role: user.role, date: todayStr(), notes: 'نسخة معدلة رقم ' + (item.revisions.length + 1) });
      pushNotification({ role: 'consultant' }, 'resubmit',
        '🔄 أُعيد التقديم بنسخة معدلة: ' + labelOf(collection, item) + ' — من ' + user.name, collection, item.id);
      audit(user, 'update', 'إعادة تقديم نسخة معدلة — ' + labelOf(collection, item));
      persist();
      return item;
    }

    /** وسم توصية مقروء */
    function recLabel(rec) {
      return rec === 'approve' ? 'يوصي بالاعتماد' : rec === 'approve_notes' ? 'اعتماد مع ملاحظات' : 'يوصي بالإرجاع';
    }

    /**
     * توجيه داخلي: مدير مشروع الاستشاري يُسند تقديماً (قيد المراجعة الخارجية) لمهندس التخصص المختص
     * داخل فريقه ليراجعه فنياً ويعطي توصيته. لا يغيّر الحالة الخارجية (تبقى pending) ولا يصل المقاول.
     * opts: { collection, id, assignedTo (userId), discipline? }
     */
    function assignSubmittal(user, opts) {
      const collection = opts.collection, id = opts.id;
      if (APPROVAL_COLLECTIONS.indexOf(collection) === -1) throw err('هذه المجموعة ليست ضمن دورة الاعتماد', 400);
      if (isInternalMember(user) || ['consultant', 'project_manager', 'admin'].indexOf(user.role) === -1) {
        throw err('التوجيه الداخلي صلاحية مدير مشروع الاستشاري', 403);
      }
      const item = (db[collection] || []).find(function (x) { return x.id === id; });
      if (!item) throw err('الطلب غير موجود', 404);
      // نفس قيد العزل بين المشاريع المطبّق على بقية مسارات الكتابة — مدير مشروع استشاري A لا يوجّه
      // تقديماً يخص مشروع B داخلياً حتى لو كان ضمن نفس مجموعة الاعتماد
      assertProjectInScope(user, item.projectId);
      if (item.status === 'draft') throw err('لا يمكن توجيه مسودة لم تُرسَل بعد', 400);
      const eng = (db.users || []).find(function (u) { return u.id === opts.assignedTo; });
      if (!eng || eng.role !== 'consultant' || !isInternalMember(eng)) throw err('اختر مهندساً داخلياً من فريق الاستشاري', 400);
      item.assignedTo = eng.id;
      item.assignedToName = eng.name;
      item.assignedDiscipline = opts.discipline || eng.discipline || '';
      item.assignedBy = user.name;
      item.assignedDate = todayStr();
      item.internalReview = null; // توصية جديدة ستُسجَّل بعد التوجيه
      item.internalHistory = item.internalHistory || [];
      item.internalHistory.push({ action: 'assign', by: user.name, to: eng.name, discipline: item.assignedDiscipline, date: todayStr() });
      pushNotification({ userId: eng.id }, 'assign',
        '🧭 أُسند إليك للمراجعة الفنية: ' + labelOf(collection, item) + ' — من ' + user.name, collection, item.id);
      audit(user, 'assign', 'توجيه داخلي لـ' + eng.name + ' — ' + labelOf(collection, item));
      persist();
      return item;
    }

    /**
     * توصية داخلية: عضو الفريق (مهندس التخصص غالباً) يسجّل توصيته على تقديم أُسند إليه. تصل مدير
     * المشروع فقط، ولا تغيّر الحالة الخارجية ولا تصل الطرف الآخر. المدير وحده يصدر القرار النهائي.
     * opts: { collection, id, recommendation (approve|approve_notes|reject), notes? }
     */
    function internalReview(user, opts) {
      const collection = opts.collection, id = opts.id, rec = opts.recommendation;
      if (APPROVAL_COLLECTIONS.indexOf(collection) === -1) throw err('هذه المجموعة ليست ضمن دورة الاعتماد', 400);
      if (!isInternalMember(user)) throw err('التوصية الداخلية خاصة بأعضاء الفريق — المدير يصدر القرار الخارجي مباشرة', 403);
      if (['approve', 'approve_notes', 'reject'].indexOf(rec) === -1) throw err('توصية غير صالحة', 400);
      const item = (db[collection] || []).find(function (x) { return x.id === id; });
      if (!item) throw err('الطلب غير موجود', 404);
      assertProjectInScope(user, item.projectId);
      item.internalReview = { recommendation: rec, notes: opts.notes || '', by: user.name, byId: user.id, discipline: user.discipline || '', date: todayStr() };
      item.internalHistory = item.internalHistory || [];
      item.internalHistory.push({ action: 'recommend', by: user.name, recommendation: rec, notes: opts.notes || '', date: todayStr() });
      // تصل مدير مشروع الجهة: الاستشاري عبر دور consultant؛ المقاول عبر contractorId
      if (user.role === 'consultant') {
        pushNotification({ role: 'consultant' }, 'recommend',
          '🧪 توصية فنية من ' + user.name + ' على ' + labelOf(collection, item) + ': ' + recLabel(rec), collection, item.id);
      } else if (user.role === 'contractor' && user.contractorId) {
        pushNotification({ contractorId: user.contractorId }, 'recommend',
          '🧪 توصية داخلية من ' + user.name + ' على ' + labelOf(collection, item), collection, item.id);
      }
      audit(user, 'recommend', 'توصية داخلية (' + rec + ') — ' + labelOf(collection, item));
      persist();
      return item;
    }

    /**
     * إرسال خارجي: مدير المشروع يحوّل مسودة داخلية جهّزها أحد أعضاء فريقه إلى تقديم رسمي يصل الطرف
     * الآخر (يصبح pending لدى المراجع). حصري لمدير المشروع — العضو الداخلي لا يرسل خارجياً.
     * opts: { collection, id, file? }
     */
    function submitDraft(user, opts) {
      const collection = opts.collection, id = opts.id;
      if (APPROVAL_COLLECTIONS.indexOf(collection) === -1) throw err('هذه المجموعة ليست ضمن دورة الاعتماد', 400);
      if (isInternalMember(user)) throw err('الإرسال الخارجي صلاحية مدير المشروع فقط', 403);
      if (['contractor', 'consultant', 'project_manager', 'admin'].indexOf(user.role) === -1) throw err('غير مصرح بالإرسال', 403);
      const item = (db[collection] || []).find(function (x) { return x.id === id; });
      if (!item) throw err('المسودة غير موجودة', 404);
      assertProjectInScope(user, item.projectId);
      if (item.status !== 'draft') throw err('هذا التقديم ليس مسودة — تم إرساله سابقاً', 400);
      // المدير يرسل فقط مسودات جهته (المقاول مقيَّد بمقاوله)
      if (user.role === 'contractor' && item.contractorId !== user.contractorId) throw err('لا تملك صلاحية إرسال هذه المسودة', 403);
      if (opts.file) item.file = opts.file;
      item.status = 'pending';
      item.date = todayStr();
      item.submittedBy = user.name;
      item.history = item.history || [];
      item.history.push({ status: 'submitted', by: user.name, role: user.role, date: todayStr(), notes: item.draftByName ? 'جهّزها: ' + item.draftByName : '' });
      if (user.role === 'contractor') {
        pushNotification({ role: 'consultant' }, 'submit',
          '📥 تقديم جديد: ' + labelOf(collection, item) + ' — من ' + user.name + (item.draftByName ? ' (إعداد ' + item.draftByName + ')' : ''), collection, item.id);
      }
      audit(user, 'submit', 'إرسال خارجي — ' + labelOf(collection, item));
      persist();
      return item;
    }

    /** إضافة مقاول جديد مع حسابه وبنود كمياته (صلاحية الاستشاري) */
    function addContractor(user, payload) {
      if (['consultant', 'project_manager', 'admin'].indexOf(user.role) === -1) throw err('إضافة المقاولين صلاحية الاستشاري', 403);
      // المشروع إلزامي ويجب أن يطابق مشروعاً موجوداً فعلاً — لا افتراض صامت لـ P1، فذلك يُخفي
      // كل طلبات هذا المقاول لاحقاً (مطالبات، RFI، أوامر تغيير...) عن استشاري مشروعه الفعلي
      if (!payload.projectId || !db.projects.some(function (p) { return p.id === payload.projectId; })) {
        throw err('اختر المشروع الصحيح للمقاول', 400);
      }
      // لا يكفي أن يكون المشروع موجوداً في النظام — يجب أن يقع فعلياً ضمن نطاق هذا الاستشاري/مدير
      // المشروع، وإلا أمكن لاستشاري مشروع A إضافة مقاول لمشروع B لا يملك أي صلاحية عليه
      assertProjectInScope(user, payload.projectId);
      const c = {
        id: nextId('C'), projectId: payload.projectId,
        name: payload.name, type: payload.type,
        contractValue: Number(payload.contractValue) || 0,
        startDate: payload.startDate, endDate: payload.endDate,
        amountReceived: 0, plannedProgress: 0, phone: payload.phone || ''
      };
      db.contractors.push(c);
      let account = null;
      if (payload.username) {
        account = storeAccount(
          { id: nextId('U'), username: payload.username, name: c.name, role: 'contractor', contractorId: c.id, email: payload.email || undefined },
          payload.password || genPassword()
        );
      }
      (payload.boqItems || []).forEach(function (b, i) {
        db.boqItems.push({
          id: nextId('BQ'), projectId: c.projectId, contractorId: c.id,
          discipline: c.type, floor: b.floor || 'GF', zone: i % 6,
          code: (c.type || 'GN').substring(0, 2).toUpperCase() + '-' + String(i + 1).padStart(2, '0'),
          description: b.description, unit: b.unit, qty: Number(b.qty) || 0,
          unitPrice: Number(b.unitPrice) || 0, progress: 0, status: 'لم يبدأ'
        });
      });
      audit(user, 'create', labelOf('contractors', c) + (account ? ' + حساب دخول (' + account.username + ')' : ''));
      persist();
      return { contractor: c, account: account };
    }

    /**
     * حذف مقاول نهائياً — صلاحية الأدمن أو الاستشاري أو مدير المشروع (نفس من يملك صلاحية إضافته
     * أصلاً في renderManageContractors، ليتمكّنوا من التراجع فوراً عن إضافة خاطئة/مكرَّرة دون
     * انتظار الأدمن). يحذف معه: حساب دخوله، بنود جدول كمياته، وأي ربط مناطق مخططات/عناصر BIM
     * ببنود كمياته (لتفادي بيانات يتيمة تُسبب أخطاء عرض).
     * يُرفَض الحذف إن كان للمقاول أي مستخلص/طلب اعتماد سابق (معتمد أو غيره) — فتلك سجلات مالية/
     * تعاقدية فعلية، وحذف مقاولها يُبقيها بمعرّف مقاول غير موجود (يتيمة)، وهو بالضبط الخلل المرصود
     * فعلياً في بيانات الإنتاج هذا الأسبوع: مستخلص معتمد بمعرّف مقاول محذوف (C1007) اختفى من
     * "إجمالي المبالغ المستلمة" في صفحة المقاولين رغم بقائه محسوباً في "التكلفة الفعلية" على مستوى
     * المشروع، فاختلف الرقمان. لمقاول مكرَّر حقاً لم يُقدَّم عنه شيء بعد، لا وجود لأي سجل من هذه
     * فيُسمح الحذف فوراً؛ لمقاول له سجل فعلي، يُطلَب نقل/تصحيح تلك السجلات أولاً (أو مراجعة الأدمن).
     */
    function deleteContractor(user, id) {
      if (['admin', 'consultant', 'project_manager'].indexOf(user.role) === -1) {
        throw err('حذف المقاولين صلاحية الأدمن أو الاستشاري أو مدير المشروع', 403);
      }
      const c = db.contractors.find(function (x) { return x.id === id; });
      if (!c) throw err('المقاول غير موجود', 404);
      assertProjectInScope(user, c.projectId);
      const hasHistory = CONTRACTOR_OWNED.some(function (col) {
        return (db[col] || []).some(function (x) { return x.contractorId === id; });
      });
      if (hasHistory) {
        throw err('لا يمكن حذف هذا المقاول — له مستخلصات أو طلبات (معتمدة أو قيد المراجعة) مرتبطة به، وهي سجلات فعلية لا يجوز حذفها أو تركها بلا مقاول صالح. إن كان هذا مقاولاً مكرَّراً فعلاً، انقل تلك السجلات لحساب المقاول الصحيح أولاً، أو راجع الأدمن.', 409);
      }
      const boqIds = db.boqItems.filter(function (b) { return b.contractorId === id; }).map(function (b) { return b.id; });
      db.boqItems = db.boqItems.filter(function (b) { return b.contractorId !== id; });
      db.drawingMappings = (db.drawingMappings || []).filter(function (m) { return boqIds.indexOf(m.boqItemId) === -1; });
      db.bimMappings = (db.bimMappings || []).filter(function (m) { return boqIds.indexOf(m.boqItemId) === -1; });
      db.users = db.users.filter(function (u) { return u.contractorId !== id; });
      db.contractors = db.contractors.filter(function (x) { return x.id !== id; });
      audit(user, 'delete', labelOf('contractors', c));
      persist();
      return { ok: true };
    }

    /** إضافة مشروع وتعيين استشاري بحسابه (صلاحية ممثل المالك) */
    function addProject(user, payload) {
      if (['owner_rep', 'admin'].indexOf(user.role) === -1) throw err('إضافة المشاريع صلاحية ممثل المالك', 403);
      const name = String(payload.name || '').trim();
      if (!name) throw err('اسم المشروع مطلوب', 400);
      if (payload.lat == null || payload.lng == null) throw err(KSA_COORDS_ERROR, 400);
      const lat = Number(payload.lat), lng = Number(payload.lng);
      if (!validKsaCoords(lat, lng)) throw err(KSA_COORDS_ERROR, 400);
      const p = {
        id: nextId('P'), name: name, location: payload.location || '',
        lat: lat, lng: lng,
        description: payload.description || '', ownerName: payload.ownerName || '',
        consultantName: payload.consultantName || '',
        status: payload.status === 'draft' ? 'draft' : 'active', createdBy: user.id,
        startPlanned: payload.startPlanned, endPlanned: payload.endPlanned,
        startActual: null, endForecast: payload.endPlanned,
        budgetPlanned: Number(payload.budgetPlanned) || 0, costActual: 0, costPlannedToDate: 0,
        progressPlanned: 0, progressActual: 0,
        type: payload.type || (db.projects[0] ? db.projects[0].type : ''),
        structureType: payload.structureType || 'building',
        unitLabel: payload.unitLabel || 'دور',
        floors: (Array.isArray(payload.floors) && payload.floors.length) ? payload.floors : (db.projects[0] ? db.projects[0].floors : []),
        disciplines: db.projects[0] ? db.projects[0].disciplines : []
      };
      db.projects.push(p);
      let account = null;
      if (payload.consultantUsername) {
        account = storeAccount(
          { id: nextId('U'), username: payload.consultantUsername,
            name: payload.consultantName || 'استشاري ' + p.name, role: 'consultant', email: payload.consultantEmail || undefined },
          payload.consultantPassword || genPassword()
        );
      }
      audit(user, 'create', labelOf('projects', p) + (account ? ' + حساب استشاري (' + account.username + ')' : ''));
      persist();
      return { project: p, account: account };
    }

    /** إرسال تقرير للمالك (واتساب / إيميل) — محاكاة قناة الإرسال مع سجل موثق */
    function sendReport(user, payload) {
      if (['consultant', 'project_manager', 'admin', 'owner_rep', 'owner'].indexOf(user.role) === -1) throw err('غير مصرح', 403);
      if (payload.projectId) assertProjectInScope(user, payload.projectId);
      const msg = {
        id: nextId('MSG'), channel: payload.channel === 'whatsapp' ? 'whatsapp' : 'email',
        to: payload.to, title: payload.title || 'تقرير المشروع', projectId: payload.projectId || null,
        date: nowStr(), status: payload.status === 'sent_demo' ? 'sent_demo' : 'sent', by: user.name
      };
      db.messages.push(msg);
      audit(user, 'send', 'إرسال تقرير عبر ' + (msg.channel === 'whatsapp' ? 'واتساب' : 'البريد') + ': ' + msg.title);
      persist();
      return msg;
    }

    // ===== حسابات مشتقة =====

    /** ملخص أداء مقاول: إنجاز، مبالغ، تأخر، تجاوز صرف */
    function contractorSummary(c) {
      const items = db.boqItems.filter(function (b) { return b.contractorId === c.id; });
      let earned = 0, total = 0;
      items.forEach(function (b) {
        const v = b.qty * b.unitPrice;
        total += v; earned += v * (b.progress / 100);
      });
      const progress = total ? Math.round((earned / total) * 1000) / 10 : 0;
      const earnedValue = c.contractValue * progress / 100;
      const delayPct = thresholdsOf(c.projectId || 'P1').contractorDelayPct;
      const amountReceived = contractorAmountReceived(c.id);
      return {
        id: c.id, name: c.name, type: c.type,
        contractValue: c.contractValue, amountReceived: amountReceived,
        startDate: c.startDate, endDate: c.endDate,
        progress: progress, plannedProgress: contractorPlannedProgress(c),
        delayed: progress < contractorPlannedProgress(c) - delayPct,
        overpaid: amountReceived > earnedValue * 1.05,
        earnedValue: Math.round(earnedValue)
      };
    }

    /** نسبة إنجاز دور/تخصص لتلوين المخططات (داكن ← ساطع) */
    function floorDisciplineProgress(floorId, discipline) {
      const items = db.boqItems.filter(function (b) {
        return b.floor === floorId && (!discipline || b.discipline === discipline);
      });
      if (!items.length) return null;
      let earned = 0, total = 0;
      items.forEach(function (b) {
        const v = b.qty * b.unitPrice;
        total += v; earned += v * (b.progress / 100);
      });
      return total ? Math.round((earned / total) * 100) : 0;
    }

    // ============ عتبات التنبيه القابلة للضبط لكل مشروع ============
    const DEFAULT_THRESHOLDS = { slaReviewDays: 7, warrantyWarnDays: 90, contractorDelayPct: 3, healthAlertGrade: 'C' };
    function thresholdsOf(projectId) {
      const P = db.projects.find(function (p) { return p.id === projectId; });
      return Object.assign({}, DEFAULT_THRESHOLDS, (P && P.thresholds) || {});
    }

    // ============ مؤشر صحة المشروع (مصدر موثوق للحساب والتنبيه) ============
    function clampScore(v) { return Math.max(0, Math.min(100, Math.round(v))); }
    const HEALTH_GRADES = [
      { min: 85, grade: 'A', ar: 'ممتاز', cls: 'ok', tier: 4 },
      { min: 70, grade: 'B', ar: 'جيد', cls: 'ok', tier: 3 },
      { min: 55, grade: 'C', ar: 'مقبول — يحتاج متابعة', cls: 'warn', tier: 2 },
      { min: 0, grade: 'D', ar: 'حرج — تدخّل عاجل', cls: 'danger', tier: 1 }
    ];
    function gradeOf(score) { return HEALTH_GRADES.find(function (g) { return score >= g.min; }); }

    /**
     * القيم «الفعلية والمخططة» الحيّة لمشروع — تُحسَب من البيانات الحقيقية في كل استدعاء، لا تُقرأ
     * من حقول ثابتة على المشروع (كانت المشكلة: progressActual/costActual لا يحدّثهما شيء أبداً بعد
     * الإنشاء، فتبقى صفراً للأبد لأي مشروع حقيقي رغم وجود تقدّم ومستخلصات معتمدة فعلية).
     * الفعلي: الإنجاز = متوسط تقدّم بنود الكميات مُرجَّحاً بقيمتها · التكلفة = مجموع المستخلصات المعتمدة.
     * المخطط: توزيع خطي بسيط حسب نسبة الوقت المنقضي من مدة المشروع المخطط (نفس منطق taskPlanned
     * بالواجهة) — أساس معقول حتى يُحدَّد جدول تفصيلي معتمد.
     */
    /** نسبة الوقت المنقضي بين تاريخين (0-100) — أساس «المخطط» الزمني حين لا يوجد جدول تفصيلي معتمد */
    function timeElapsedPct(startDate, endDate) {
      const s = new Date(startDate).getTime(), e = new Date(endDate).getTime();
      if (!isFinite(s) || !isFinite(e) || e <= s) return 0;
      const now = Date.now();
      return now <= s ? 0 : now >= e ? 100 : Math.round(((now - s) / (e - s)) * 1000) / 10;
    }

    function liveActuals(projectId) {
      const P = db.projects.find(function (p) { return p.id === projectId; });
      if (!P) return { progressActual: 0, progressPlanned: 0, costActual: 0, costPlannedToDate: 0 };
      const items = (db.boqItems || []).filter(function (b) { return b.projectId === projectId; });
      let earned = 0, total = 0;
      items.forEach(function (b) {
        const v = (Number(b.qty) || 0) * (Number(b.unitPrice) || 0);
        total += v; earned += v * ((Number(b.progress) || 0) / 100);
      });
      const progressActual = total ? Math.round((earned / total) * 1000) / 10 : 0;
      const costActual = (db.payments || []).filter(function (p) { return p.projectId === projectId && p.status === 'approved'; })
        .reduce(function (a, p) { return a + (Number(p.amount) || 0); }, 0);
      const tPct = timeElapsedPct(P.startPlanned, P.endPlanned);
      return {
        progressActual: progressActual, progressPlanned: tPct,
        costActual: costActual, costPlannedToDate: Math.round((P.budgetPlanned || 0) * tPct) / 100
      };
    }

    /**
     * نسبة الإنجاز المخططة الحيّة لمقاول — كانت تُقرأ من الحقل الثابت plannedProgress الذي لا يحدّثه
     * شيء أبداً بعد إنشاء المقاول (يبقى 0 للأبد)، فلا يظهر أي مقاول "متأخراً" مهما تأخر فعلياً، ويظهر
     * العمود دائماً 0% في شاشة المقاولين. نفس منطق توزيع الوقت الخطي المستخدم لمستوى المشروع، لكن على
     * مدة عقد هذا المقاول تحديداً (startDate ← endDate) بدل مدة المشروع كاملاً.
     */
    function contractorPlannedProgress(c) {
      return timeElapsedPct(c.startDate, c.endDate);
    }

    /**
     * المبلغ الفعلي المستلم لمقاول — يُحسَب حياً من مجموع مستخلصاته المعتمدة فعلياً في db.payments،
     * بدل القراءة من الحقل الثابت c.amountReceived الذي يُحدَّث بالزيادة فقط عند اعتماد كل مستخلص
     * (في review، أدناه) ولا يُعاد حسابه أبداً — فأي تعديل لاحق على البيانات (حذف/تصحيح مستخلص،
     * ترحيل بيانات) يترك هذا الحقل عالقاً بقيمة قديمة لا تطابق المستخلصات المعتمدة فعلياً حالياً
     * (رُصد فرق 7.2 مليون ريال بين الحقل المخزَّن والمجموع الحقيقي لمقاول واحد في بيانات الإنتاج).
     */
    function contractorAmountReceived(contractorId) {
      return (db.payments || []).filter(function (p) { return p.contractorId === contractorId && p.status === 'approved'; })
        .reduce(function (a, p) { return a + (Number(p.amount) || 0); }, 0);
    }

    // ============ خط أنابيب اعتماد الكميات على ثلاث مراحل (تنفيذ → اعتماد الاستشاري → مطالبة) ============
    // المبدأ: كل عداد (منفَّذ/معتمَد/مُطالَب به) يُشتق دائماً من سجله المصدري (executedLog/approvals/
    // مستخلصات معتمدة) بدل أن يكون عداداً منفصلاً يُزاد يدوياً — نفس درس c.amountReceived أعلاه الذي
    // انحرف 7.2 مليون ريال عن الواقع لأن شيئاً لم يُعِد حسابه أبداً بعد أي تصحيح لاحق. الاشتقاق من
    // المصدر لا ينحرف أبداً ولا يحتاج منطق "عكس" عند حذف/إلغاء مستخلص — يُعاد حسابه فوراً من جديد.

    function boqExecutedQty(item) {
      const sum = (item.executedLog || []).reduce(function (a, e) { return a + (Number(e.qty) || 0); }, 0);
      return Math.min(Number(item.qty) || 0, Math.round(sum * 1000) / 1000);
    }
    function boqApprovedQty(item) {
      const sum = (item.approvals || []).reduce(function (a, e) { return a + (Number(e.qty) || 0); }, 0);
      return Math.min(boqExecutedQty(item), Math.round(sum * 1000) / 1000);
    }
    /** نفس منطق "أعلى نسبة مستهدفة تراكمية" المستخدم تاريخياً في applyPaymentEffects — وليس مجموعاً،
     * فكل مستخلص يذكر النسبة الكلية المستهدفة للبند لا كمية إضافية */
    function boqClaimedQty(item) {
      let maxPct = 0;
      (db.payments || []).forEach(function (p) {
        if (p.status !== 'approved') return;
        (p.lines || []).forEach(function (l) {
          if (l.boqItemId === item.id && typeof l.progress === 'number') maxPct = Math.max(maxPct, Math.min(100, l.progress));
        });
      });
      const claimed = (Number(item.qty) || 0) * maxPct / 100;
      const ceiling = Math.min(boqApprovedQty(item), boqExecutedQty(item));
      return Math.min(ceiling, Math.round(claimed * 1000) / 1000);
    }
    /** الكمية المتاحة للمطالبة بها الآن — السقف الذي تُقيَّد به مستخلصات جديدة */
    function boqAvailableToClaim(item) {
      return Math.max(0, Math.min(boqApprovedQty(item), boqExecutedQty(item)) - boqClaimedQty(item));
    }
    function findBoqItem(boqItemId) {
      const item = (db.boqItems || []).find(function (b) { return b.id === boqItemId; });
      if (!item) throw err('بند الكميات غير موجود', 404);
      return item;
    }
    function recomputeBoqProgress(item) {
      const approved = boqApprovedQty(item);
      const qty = Number(item.qty) || 0;
      item.progress = qty ? Math.round((approved / qty) * 1000) / 10 : 0;
      item.status = item.progress >= 100 ? 'منجز' : item.progress > 0 ? 'جاري' : 'لم يبدأ';
    }

    /** المرحلة ١: تسجيل كمية مُنفَّذة فعلياً في الموقع — إنجاز خام غير موثَّق بعد، لا يُحرِّك لوحة
     * التحكم (progress يبقى كما هو حتى اعتماد الاستشاري في المرحلة ٢) ولا يُتيح أي مطالبة مالية */
    function reportExecutedQty(user, payload) {
      const item = findBoqItem(payload.boqItemId);
      const isOwnContractor = user.role === 'contractor' && item.contractorId === user.contractorId;
      const isOversight = ['consultant', 'project_manager', 'admin'].indexOf(user.role) !== -1;
      if (!isOwnContractor && !isOversight) throw err('تسجيل التنفيذ صلاحية المقاول المعني أو الاستشاري/مدير المشروع/الأدمن', 403);
      assertProjectInScope(user, item.projectId);
      const qty = Number(payload.qty);
      if (!(qty > 0)) throw err('أدخل كمية صحيحة أكبر من صفر', 400);
      const remaining = (Number(item.qty) || 0) - boqExecutedQty(item);
      if (qty > remaining + 1e-6) throw err('الكمية تتجاوز المتبقي من إجمالي كمية البند (' + Math.round(remaining * 1000) / 1000 + ')', 400);
      if (!item.executedLog) item.executedLog = [];
      item.executedLog.push({
        id: nextId('EX'), qty: qty, note: payload.note || '',
        photos: Array.isArray(payload.photos) ? payload.photos : [],
        by: user.name, role: user.role, date: todayStr()
      });
      audit(user, 'create', 'تسجيل تنفيذ ' + qty + ' ' + (item.unit || '') + ' على ' + (item.description || item.code || item.id));
      persist();
      return { executedQty: boqExecutedQty(item), item: item };
    }

    /** المرحلة ٢: اعتماد الاستشاري لكمية مُنفَّذة بدليل موثَّق إلزامي — هذا ما يحرّك progress فعلياً
     * ويفتح المجال لمطالبة مالية بهذه الكمية لاحقاً (المرحلة ٣ عبر مستخلص قائم) */
    function approveExecutedQty(user, payload) {
      if (['consultant', 'project_manager', 'admin'].indexOf(user.role) === -1) {
        throw err('اعتماد الكميات المنفَّذة صلاحية الاستشاري/مدير المشروع/الأدمن', 403);
      }
      const item = findBoqItem(payload.boqItemId);
      assertProjectInScope(user, item.projectId);
      const qty = Number(payload.qty);
      if (!(qty > 0)) throw err('أدخل كمية صحيحة أكبر من صفر', 400);
      const pending = boqExecutedQty(item) - boqApprovedQty(item);
      if (qty > pending + 1e-6) throw err('الكمية تتجاوز المنفَّذ غير المعتمَد بعد (' + Math.round(pending * 1000) / 1000 + ')', 400);
      const attachments = Array.isArray(payload.attachments) ? payload.attachments.filter(Boolean) : [];
      if (!attachments.length) throw err('إرفاق مستند استلام موقَّع إلزامي قبل اعتماد أي كمية', 400);
      if (!item.approvals) item.approvals = [];
      item.approvals.push({
        id: nextId('AP'), qty: qty,
        signedReceiptQty: payload.signedReceiptQty != null ? Number(payload.signedReceiptQty) : null,
        systemQtyAtSubmission: pending,
        consultantName: payload.consultantName || user.name,
        receiptNo: payload.receiptNo || '', attachments: attachments, note: payload.note || '',
        enteredBy: user.name, role: user.role, date: todayStr(),
        subcontractorId: payload.subcontractorId || null
      });
      recomputeBoqProgress(item);
      if (item.contractorId) {
        pushNotification({ contractorId: item.contractorId }, 'decision',
          '✅ اعتمد الاستشاري ' + qty + ' ' + (item.unit || '') + ' من بند «' + (item.description || item.code) + '»', 'boqItems', item.id);
      }
      pushNotification({ role: 'owner' }, 'decision',
        '✅ اعتماد كمية منفَّذة على بند «' + (item.description || item.code) + '» — الإنجاز الآن ' + item.progress + '%', 'boqItems', item.id);
      audit(user, 'update', 'اعتماد تنفيذ ' + qty + ' ' + (item.unit || '') + ' على ' + (item.description || item.code || item.id));
      persist();
      return { approvedQty: boqApprovedQty(item), progress: item.progress, item: item };
    }

    /** يحسب صحة مشروع من بياناته الحالية (نفس صيغة الواجهة تماماً) */
    function computeProjectHealth(projectId) {
      const P = db.projects.find(function (p) { return p.id === projectId; });
      if (!P) return null;
      const inP = function (x) { return !x.projectId || x.projectId === projectId; };
      const th = thresholdsOf(projectId);
      const live = liveActuals(projectId);
      const progVar = Math.round((live.progressActual - live.progressPlanned) * 10) / 10;
      const costVar = live.costActual - live.costPlannedToDate;
      const costVarPct = live.costPlannedToDate ? Math.round(costVar / live.costPlannedToDate * 100) : 0;
      const openNcr = (db.ncrs || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
      const failedTests = (db.materialTests || []).filter(function (x) { return inP(x) && x.result === 'fail'; }).length;
      const openPunch = (db.punchList || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
      const openHse = (db.hseReports || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
      const openInc = (db.incidents || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
      const conts = (db.contractors || []).filter(inP);
      let delayed = 0, overpaid = 0;
      conts.forEach(function (c) {
        const items = (db.boqItems || []).filter(function (b) { return b.contractorId === c.id; });
        let earned = 0, total = 0;
        items.forEach(function (b) { const v = b.qty * b.unitPrice; total += v; earned += v * (b.progress / 100); });
        const progress = total ? earned / total * 100 : 0;
        if (progress < contractorPlannedProgress(c) - th.contractorDelayPct) delayed++;
        if (contractorAmountReceived(c.id) > (c.contractValue * progress / 100) * 1.05) overpaid++;
      });
      const schedule = clampScore(100 + progVar * 3);
      const cost = clampScore(100 - Math.max(0, costVarPct) * 3);
      const quality = clampScore(100 - openNcr * 8 - failedTests * 6 - openPunch * 3);
      const safety = clampScore(100 - openHse * 10 - openInc * 12);
      const contractor = clampScore(100 - delayed * 10 - overpaid * 8);
      const score = Math.round(schedule * 0.30 + cost * 0.25 + quality * 0.20 + safety * 0.15 + contractor * 0.10);
      const g = gradeOf(score);
      return {
        projectId: projectId, score: score, grade: g.grade, gradeAr: g.ar, cls: g.cls, tier: g.tier,
        components: { schedule: schedule, cost: cost, quality: quality, safety: safety, contractor: contractor },
        issues: { openNcr: openNcr, failedTests: failedTests, openPunch: openPunch, openHse: openHse, openInc: openInc, delayed: delayed, overpaid: overpaid }
      };
    }

    /**
     * يسجّل لقطة صحة شهرية للمشروع، ويطلق تنبيهاً تلقائياً عند هبوط الدرجة
     * لفئة أدنى (يصل للمالك والاستشاري داخل النظام وبالبريد/واتساب).
     */
    function recordHealthSnapshot(user, opts) {
      opts = opts || {};
      const projectId = opts.projectId || (db.projects[0] && db.projects[0].id);
      assertProjectInScope(user, projectId);
      const P = db.projects.find(function (p) { return p.id === projectId; });
      const h = computeProjectHealth(projectId);
      if (!h) return { recorded: false };
      if (!db.healthHistory) db.healthHistory = [];
      const month = todayStr().slice(0, 7);
      const existing = db.healthHistory.find(function (x) { return x.projectId === projectId && x.month === month; });
      if (existing) { existing.score = h.score; existing.grade = h.grade; }
      else db.healthHistory.push({ projectId: projectId, month: month, score: h.score, grade: h.grade });

      // نفس اللقطة الشهرية لمنحنيي الجدول والتكلفة والتدفق النقدي (S-Curve) — كانت تبقى فارغة للأبد
      // لأي مشروع حقيقي لعدم وجود آلية تسجّلها؛ تُستخدم نفس القيم الحيّة المحسوبة أعلاه لمؤشر الصحة.
      // نقطة الأساس (بداية المشروع = 0%/0) تُضاف مرة واحدة فقط عند أول تسجيل لمشروع، بما أنها حقيقة
      // مؤكدة (لا بيانات مخترَعة) — وإلا فمنحنى بنقطة واحدة فقط لا يمكن رسمه كخط ويبقى يظهر فارغاً
      // لشهر كامل بعد كل نشر حتى تتراكم نقطة ثانية طبيعياً.
      const live = liveActuals(projectId);
      db.scheduleCurve = db.scheduleCurve || [];
      db.costCurve = db.costCurve || [];
      db.cashFlow = db.cashFlow || [];
      const anchorMonth = String((P && P.startPlanned) || '').slice(0, 7);
      function ensureAnchor(curveArr, zeroPoint) {
        if (!anchorMonth || anchorMonth >= month) return; // المشروع يبدأ هذا الشهر أو لاحقاً — لا حاجة لنقطة أساس منفصلة
        // يتحقق من وجود نقطة عند شهر البداية تحديداً لا أي نقطة للمشروع — وإلا فمشروع له نقطة
        // واحدة فقط مُسجَّلة قبل إضافة منطق نقطة الأساس هذا يبقى عالقاً بنقطة وحيدة للأبد، لأن أي
        // نقطة أخرى (مهما كان شهرها) كانت تمنع إضافة نقطة الأساس حتى لو ظل المخطط فارغاً بصرياً
        if (curveArr.some(function (x) { return x.projectId === projectId && x.month === anchorMonth; })) return;
        curveArr.push(Object.assign({ projectId: projectId, month: anchorMonth }, zeroPoint));
      }
      ensureAnchor(db.scheduleCurve, { planned: 0, actual: 0 });
      ensureAnchor(db.costCurve, { planned: 0, actual: 0 });
      ensureAnchor(db.cashFlow, { inflow: 0, outflow: 0, progress: 0 });

      const schedExisting = db.scheduleCurve.find(function (x) { return x.projectId === projectId && x.month === month; });
      if (schedExisting) { schedExisting.planned = live.progressPlanned; schedExisting.actual = live.progressActual; }
      else db.scheduleCurve.push({ projectId: projectId, month: month, planned: live.progressPlanned, actual: live.progressActual });
      const costPlannedM = Math.round(live.costPlannedToDate / 1e5) / 10, costActualM = Math.round(live.costActual / 1e5) / 10;
      const costExisting = db.costCurve.find(function (x) { return x.projectId === projectId && x.month === month; });
      if (costExisting) { costExisting.planned = costPlannedM; costExisting.actual = costActualM; }
      else db.costCurve.push({ projectId: projectId, month: month, planned: costPlannedM, actual: costActualM });

      // التدفق النقدي: لا توجد في النظام آلية لتسجيل ودائع/تحويلات المالك الفعلية (ميزة غير متوفرة
      // حالياً) — فأفضل تقريب حقيقي متاح للوارد هو الالتزام المتوقع حسب نسق الميزانية المعتمدة
      // (نفس costPlannedToDate)، مقابل المنصرف الفعلي الموثّق فعلاً للمقاولين (مستخلصات معتمدة)
      const cfExisting = db.cashFlow.find(function (x) { return x.projectId === projectId && x.month === month; });
      if (cfExisting) { cfExisting.inflow = costPlannedM; cfExisting.outflow = costActualM; cfExisting.progress = live.progressActual; }
      else db.cashFlow.push({ projectId: projectId, month: month, inflow: costPlannedM, outflow: costActualM, progress: live.progressActual });

      if (!db.meta.lastHealthGrade) db.meta.lastHealthGrade = {};
      const prev = db.meta.lastHealthGrade[projectId];
      const tierOf = { A: 4, B: 3, C: 2, D: 1 };
      const alertTier = tierOf[thresholdsOf(projectId).healthAlertGrade] || 2; // العتبة القابلة للضبط
      const pname = P ? P.name : projectId;
      const prevTier = prev ? tierOf[prev] : null;
      let dropped = false, improved = false;
      // تنبيه هبوط: تراجعت الدرجة ودخلت منطقة القلق (عند العتبة أو أدنى)
      if (prevTier && h.tier < prevTier && h.tier <= alertTier) {
        dropped = true;
        const msg = '📉 تراجع مؤشر صحة المشروع "' + pname + '" من الفئة ' + prev + ' إلى ' + h.grade +
          ' (' + h.score + '/100) — ' + h.gradeAr;
        pushNotification({ role: 'owner' }, 'health', msg, 'projects', projectId);
        pushNotification({ role: 'consultant' }, 'health', msg, 'projects', projectId);
        audit(user || { name: 'النظام', role: 'system' }, 'update', 'تنبيه هبوط صحة المشروع إلى ' + h.grade);
      } else if (prevTier && h.tier > prevTier && prevTier <= alertTier) {
        // تنبيه تعافٍ: تحسّنت الدرجة بعد أن كانت في منطقة القلق
        improved = true;
        const msg = '📈 تحسّن مؤشر صحة المشروع "' + pname + '" من الفئة ' + prev + ' إلى ' + h.grade +
          ' (' + h.score + '/100) — ' + h.gradeAr;
        pushNotification({ role: 'owner' }, 'recovery', msg, 'projects', projectId);
        pushNotification({ role: 'consultant' }, 'recovery', msg, 'projects', projectId);
        audit(user || { name: 'النظام', role: 'system' }, 'update', 'تنبيه تحسّن صحة المشروع إلى ' + h.grade);
      }
      db.meta.lastHealthGrade[projectId] = h.grade;
      persist();
      return { recorded: true, dropped: dropped, improved: improved, score: h.score, grade: h.grade };
    }

    function genPassword() {
      const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
      let p = '';
      for (let i = 0; i < 8; i++) p += chars[Math.floor(Math.random() * chars.length)];
      return p;
    }
    function todayStr() { return new Date().toISOString().slice(0, 10); }
    function nowStr() { return new Date().toISOString().slice(0, 16).replace('T', ' '); }

    // سعر المشروع الافتراضي (ر.س/شهر) — مُعرَّف قبل return لتفادي TDZ
    const DEFAULT_PRICE = 2000;

    return {
      db: db,
      audit: audit,
      docCode: docCode,
      login: login,
      getState: getState,
      createItem: createItem,
      updateItem: updateItem,
      deleteItem: deleteItem,
      review: review,
      resubmit: resubmit,
      assignSubmittal: assignSubmittal,
      internalReview: internalReview,
      submitDraft: submitDraft,
      isInternalMember: isInternalMember,
      markNotificationsRead: markNotificationsRead,
      updateProfile: updateProfile,
      myProfile: myProfile,
      computeProjectHealth: computeProjectHealth,
      liveActuals: liveActuals,
      recordHealthSnapshot: recordHealthSnapshot,
      reportExecutedQty: reportExecutedQty,
      approveExecutedQty: approveExecutedQty,
      boqExecutedQty: boqExecutedQty,
      boqApprovedQty: boqApprovedQty,
      boqClaimedQty: boqClaimedQty,
      boqAvailableToClaim: boqAvailableToClaim,
      addContractor: addContractor,
      deleteContractor: deleteContractor,
      addProject: addProject,
      sendReport: sendReport,
      contractorSummary: contractorSummary,
      floorDisciplineProgress: floorDisciplineProgress,
      labelOf: labelOf,
      APPROVAL_COLLECTIONS: APPROVAL_COLLECTIONS,
      // ===== طبقة المنصّة (بصير بزنس) =====
      platformState: platformState,
      platformStats: platformStats,
      publicPlans: publicPlans,
      recordVisit: recordVisit,
      registerTenant: registerTenant,
      subscribeTenant: subscribeTenant,
      createTenant: createTenant,
      payTenantInvoice: payTenantInvoice,
      setTenantStatus: setTenantStatus,
      runBilling: runBilling
    };

    // ============ محرّك المنصّة والفوترة ============
    function todayISO() { return new Date().toISOString().slice(0, 10); }
    function monthKey(d) { return (d || todayISO()).slice(0, 7); }
    function addMonthsISO(iso, m) { const d = iso ? new Date(iso) : new Date(); d.setMonth(d.getMonth() + m); return d.toISOString().slice(0, 10); }
    function addDaysISO(iso, n) { const d = iso ? new Date(iso) : new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
    function requirePlatform(user) { if (!user || ['platform_admin', 'admin'].indexOf(user.role) === -1) throw err('صلاحية مالك المنصّة فقط', 403); }
    function tenantById(id) { return (db.tenants || []).find(function (t) { return t.id === id; }); }
    function tenantAmount(t) { return Math.round((Number(t.projectCount) || 1) * (Number(t.pricePerProject) || DEFAULT_PRICE)); }
    function nextTenantId() { return 'T' + ((db.tenants || []).reduce(function (m, t) { return Math.max(m, parseInt(String(t.id).replace(/\D/g, ''), 10) || 0); }, 0) + 1); }
    function nextInvoiceNo() { db.meta.invSeq = (db.meta.invSeq || 1000) + 1; return db.meta.invSeq; }
    function maskCard(card) { const n = String((card && card.number) || '').replace(/\D/g, ''); return n ? n.slice(-4) : null; }
    // محاكاة بوابة الدفع — يُستبدَل بمزوّد حقيقي (Moyasar/Tap/Stripe) في الإنتاج
    function chargeCard(card, amount) {
      const n = String((card && card.number) || '').replace(/\D/g, '');
      if (n.length < 12) return { ok: false, error: 'رقم البطاقة غير صحيح' };
      return { ok: true, last4: n.slice(-4), ref: 'PAY-' + Date.now() };
    }

    function issueInvoice(t, period, status) {
      const no = nextInvoiceNo();
      const inv = {
        id: 'TI' + no, number: 'INV-' + no, tenantId: t.id, period: period || monthKey(),
        projectCount: t.projectCount, pricePerProject: t.pricePerProject || DEFAULT_PRICE, amount: tenantAmount(t),
        currency: 'SAR', status: status || 'unpaid', issuedAt: todayISO(), dueAt: addDaysISO(todayISO(), 7),
        paidAt: null, method: null, cardLast4: null
      };
      db.tenantInvoices = db.tenantInvoices || [];
      db.tenantInvoices.unshift(inv);
      return inv;
    }

    function platformStats() {
      const ts = db.tenants || [];
      const invs = db.tenantInvoices || [];
      const active = ts.filter(function (t) { return t.status === 'active'; });
      const mrr = active.reduce(function (a, t) { return a + tenantAmount(t); }, 0);
      const paid = invs.filter(function (i) { return i.status === 'paid'; });
      const totalRevenue = paid.reduce(function (a, i) { return a + (i.amount || 0); }, 0);
      const thisMonth = monthKey();
      const lastMonth = addMonthsISO(todayISO(), -1).slice(0, 7);
      const newThisMonth = ts.filter(function (t) { return monthKey(t.createdAt) === thisMonth; }).length;
      const newLastMonth = ts.filter(function (t) { return monthKey(t.createdAt) === lastMonth; }).length;
      const revThisMonth = paid.filter(function (i) { return (i.paidAt || '').slice(0, 7) === thisMonth; }).reduce(function (a, i) { return a + (i.amount || 0); }, 0);
      // النمو: عدد المشتركين الجدد شهرياً، والدخل المتكرر مقارنةً بالشهر الماضي
      const activeBeforeThisMonth = active.filter(function (t) { return monthKey(t.activatedAt || t.createdAt) < thisMonth; });
      const mrrLastMonth = activeBeforeThisMonth.reduce(function (a, t) { return a + tenantAmount(t); }, 0);
      const mrrGrowthPct = mrrLastMonth ? Math.round(((mrr - mrrLastMonth) / mrrLastMonth) * 100) : (mrr ? 100 : 0);
      const tenantGrowthPct = newLastMonth ? Math.round(((newThisMonth - newLastMonth) / newLastMonth) * 100) : (newThisMonth ? 100 : 0);
      // قمع التحويل: زوّار دخلوا النظام → سجّلوا → اشتركوا (وكم زائر لم يشترِ)
      const visits = Number((db.meta && db.meta.landingVisits) || 0);
      const buyers = active.length + ts.filter(function (t) { return t.status === 'suspended'; }).length; // اشتروا فعلاً (ولو أوقِفوا لاحقاً)
      const leads = ts.filter(function (t) { return t.status === 'pending' || t.status === 'trial'; }).length; // دخلوا وسجّلوا ولم يدفعوا بعد
      const notBought = Math.max(0, visits - ts.length); // زاروا ولم يسجّلوا أصلاً
      const conversionPct = visits ? Math.round((buyers / visits) * 100) : 0;
      return {
        tenants: ts.length,
        active: active.length,
        trial: ts.filter(function (t) { return t.status === 'trial'; }).length,
        suspended: ts.filter(function (t) { return t.status === 'suspended'; }).length,
        pending: ts.filter(function (t) { return t.status === 'pending'; }).length,
        projects: ts.reduce(function (a, t) { return a + (t.projectCount || 0); }, 0),
        activeProjects: active.reduce(function (a, t) { return a + (t.projectCount || 0); }, 0),
        users: ts.reduce(function (a, t) { return a + (t.usersCount || 0); }, 0),
        mrr: mrr, arr: mrr * 12, totalRevenue: totalRevenue, revThisMonth: revThisMonth,
        newThisMonth: newThisMonth, newLastMonth: newLastMonth,
        mrrLastMonth: mrrLastMonth, mrrGrowthPct: mrrGrowthPct, tenantGrowthPct: tenantGrowthPct,
        visits: visits, buyers: buyers, leads: leads, notBought: notBought, conversionPct: conversionPct,
        pricePerProject: DEFAULT_PRICE,
        unpaid: invs.filter(function (i) { return i.status === 'unpaid'; }).length,
        overdue: invs.filter(function (i) { return i.status === 'overdue'; }).length,
        outstanding: invs.filter(function (i) { return i.status !== 'paid'; }).reduce(function (a, i) { return a + (i.amount || 0); }, 0)
      };
    }

    // تسجيل زيارة لصفحة الهبوط (عام) — لقياس عدد الزوّار ونسبة التحويل
    function recordVisit() {
      db.meta = db.meta || {};
      db.meta.landingVisits = Number(db.meta.landingVisits || 0) + 1;
      persist();
      return { visits: db.meta.landingVisits };
    }

    function publicPlans() { return { plans: db.plans || [], pricePerProject: DEFAULT_PRICE }; }

    function platformState(user) {
      requirePlatform(user);
      return { plans: db.plans || [], tenants: db.tenants || [], tenantInvoices: db.tenantInvoices || [], stats: platformStats() };
    }

    // تسجيل ذاتي من صفحة الهبوط (عام، بلا مصادقة) — ينشئ مستأجراً بانتظار الدفع
    function registerTenant(payload) {
      payload = payload || {};
      if (!payload.companyName) throw err('أدخل اسم الشركة', 400);
      if (!payload.email) throw err('أدخل البريد الإلكتروني', 400);
      const t = {
        id: nextTenantId(), companyName: payload.companyName, contactName: payload.contactName || '',
        email: payload.email, phone: payload.phone || '', planId: payload.planId || 'standard',
        pricePerProject: DEFAULT_PRICE, projectCount: Math.max(1, Number(payload.projectCount) || 1),
        status: 'pending', createdAt: todayISO(), activatedAt: null, trialEndsAt: null,
        subscriptionStart: null, subscriptionEnd: null, billingCycle: 'monthly',
        nextInvoiceDate: null, lastPaymentAt: null, usersCount: 1, cardLast4: null
      };
      db.tenants = db.tenants || [];
      db.tenants.push(t);
      audit({ name: t.companyName, role: 'system' }, 'register', 'تسجيل مستأجر جديد: ' + t.companyName);
      persist();
      return { tenant: t };
    }

    // اشتراك ودفع (عام) — يفعّل المستأجر ويصدر فاتورة مدفوعة
    function subscribeTenant(payload) {
      payload = payload || {};
      let t = payload.tenantId ? tenantById(payload.tenantId) : null;
      if (!t && payload.email) t = (db.tenants || []).find(function (x) { return x.email === payload.email && x.status === 'pending'; });
      if (!t) { const r = registerTenant(payload); t = r.tenant; }
      if (payload.projectCount) t.projectCount = Math.max(1, Number(payload.projectCount) || 1);
      const amount = tenantAmount(t);
      const charge = chargeCard(payload.card, amount);
      if (!charge.ok) throw err(charge.error || 'فشل الدفع', 402);
      t.status = 'active';
      t.activatedAt = t.activatedAt || todayISO();
      t.subscriptionStart = t.subscriptionStart || todayISO();
      t.subscriptionEnd = addMonthsISO(t.subscriptionStart, 12);
      t.lastPaymentAt = todayISO();
      t.nextInvoiceDate = addMonthsISO(todayISO(), 1);
      t.cardLast4 = charge.last4;
      const inv = issueInvoice(t, monthKey(), 'unpaid');
      inv.status = 'paid'; inv.paidAt = todayISO(); inv.method = 'card'; inv.cardLast4 = charge.last4;
      audit({ name: t.companyName, role: 'system' }, 'pay', 'اشتراك وتفعيل: ' + t.companyName + ' (' + amount + ' ر.س)');
      persist();
      return { tenant: t, invoice: inv, amount: amount };
    }

    // إنشاء مستأجر من لوحة المالك
    function createTenant(user, payload) {
      requirePlatform(user);
      const r = registerTenant(payload);
      const t = r.tenant;
      if (payload.status === 'active') {
        t.status = 'active'; t.activatedAt = todayISO();
        t.subscriptionStart = todayISO(); t.subscriptionEnd = addMonthsISO(todayISO(), 12);
        t.nextInvoiceDate = addMonthsISO(todayISO(), 1);
      } else if (payload.status === 'trial') {
        t.status = 'trial'; t.trialEndsAt = addDaysISO(todayISO(), 14);
      }
      persist();
      return { tenant: t };
    }

    function payTenantInvoice(user, invoiceId, card) {
      requirePlatform(user);
      const inv = (db.tenantInvoices || []).find(function (i) { return i.id === invoiceId; });
      if (!inv) throw err('فاتورة غير موجودة', 404);
      if (inv.status === 'paid') return { invoice: inv };
      const charge = chargeCard(card || { number: '4111111111111111' }, inv.amount);
      if (!charge.ok) throw err(charge.error, 402);
      inv.status = 'paid'; inv.paidAt = todayISO(); inv.method = 'card'; inv.cardLast4 = charge.last4;
      const t = tenantById(inv.tenantId);
      if (t) {
        t.lastPaymentAt = todayISO();
        t.nextInvoiceDate = addMonthsISO(todayISO(), 1);
        if (t.status === 'suspended') { t.status = 'active'; t.activatedAt = t.activatedAt || todayISO(); }
      }
      audit(user, 'pay', 'تحصيل فاتورة ' + inv.number + ' (' + inv.amount + ' ر.س)');
      persist();
      return { invoice: inv, tenant: t };
    }

    function setTenantStatus(user, tenantId, status, reason) {
      requirePlatform(user);
      const t = tenantById(tenantId);
      if (!t) throw err('مستأجر غير موجود', 404);
      t.status = status;
      if (status === 'active') {
        t.activatedAt = t.activatedAt || todayISO();
        t.subscriptionStart = t.subscriptionStart || todayISO();
        t.subscriptionEnd = t.subscriptionEnd || addMonthsISO(t.subscriptionStart, 12);
        t.nextInvoiceDate = t.nextInvoiceDate || addMonthsISO(todayISO(), 1);
      }
      t.statusReason = reason || '';
      audit(user, 'update', 'تغيير حالة المستأجر ' + t.companyName + ' إلى ' + status);
      persist();
      return { tenant: t };
    }

    // التشغيل الآلي للفوترة: يصدر فواتير الاستحقاق، ويوقف المتأخرين تلقائياً
    function runBilling(user) {
      requirePlatform(user);
      const today = todayISO();
      let issued = 0, suspended = 0;
      (db.tenants || []).forEach(function (t) {
        if (t.status === 'active' && t.nextInvoiceDate && t.nextInvoiceDate <= today) {
          issueInvoice(t, monthKey(t.nextInvoiceDate), 'unpaid');
          t.nextInvoiceDate = addMonthsISO(t.nextInvoiceDate, 1);
          issued++;
        }
      });
      (db.tenantInvoices || []).forEach(function (inv) {
        if (inv.status === 'unpaid' && inv.dueAt && inv.dueAt < today) {
          inv.status = 'overdue';
          const t = tenantById(inv.tenantId);
          if (t && t.status === 'active') { t.status = 'suspended'; t.statusReason = 'عدم سداد الفاتورة ' + inv.number; suspended++; }
        }
      });
      audit(user, 'billing', 'تشغيل الفوترة: أُصدرت ' + issued + ' فاتورة، أُوقف ' + suspended + ' مستأجر');
      persist();
      return { issued: issued, suspended: suspended, stats: platformStats() };
    }
  }

  return { createCore: createCore };
});
