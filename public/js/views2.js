/** بصير | صفحات الاستشاري والمقاول والإدارة */
(function () {
  'use strict';

  const VS = window.ViewsShared;
  const esc = VS.esc, pill = VS.pill, money = VS.money, toast = VS.toast, modal = VS.modal, discOf = VS.discOf;

  I18n.registerDict({
    // ============ حوكمة الفريق (الأدوار الفرعية + التوجيه الداخلي) ============
    'مسودة داخلية': 'Internal draft',
    'فريق العمل': 'Team',
    'المكتب الاستشاري': 'Consultant Office',
    'مدير المشروع': 'Project Manager',
    'مهندس تخصص': 'Discipline Engineer',
    'مراقب وثائق': 'Document Controller',
    'حاسب كميات': 'Quantity Surveyor',
    '🔒 حوكمة الإرسال: أعضاء الفريق الداخليون يراجعون ويجهّزون ضمن تخصصهم فقط، ولا يرسلون أي شيء للطرف الآخر مباشرةً — الإرسال والقرار الخارجي حصري لمدير المشروع.':
      '🔒 Send governance: internal team members review and prepare within their discipline only, and never send anything to the other party directly — external sending and decisions are exclusive to the Project Manager.',
    'أعضاء الفريق': 'Team members',
    'عضو': 'member(s)',
    'الدور الوظيفي': 'Position',
    'الإرسال الخارجي': 'External sending',
    'يرسل خارجياً': 'Can send externally',
    'داخلي فقط': 'Internal only',
    'لا يوجد أعضاء فريق بعد': 'No team members yet',
    'إضافة عضو فريق': 'Add team member',
    'إنشاء العضو وتسليم بياناته': 'Create member & hand over credentials',
    'حذف هذا العضو؟': 'Delete this member?',
    'حُذف العضو': 'Member deleted',
    // التوجيه الداخلي والتوصية الفنية
    'توجيه': 'Route',
    'توصية الفريق': 'Team recommendation',
    'توجيه داخلي للمراجعة الفنية': 'Internal routing for technical review',
    'يُراجع المهندس التقديم فنياً ويعطي توصيته لك — لا يصل المقاول. القرار النهائي يبقى بيدك.':
      'The engineer reviews the submittal technically and gives you their recommendation — it does not reach the contractor. The final decision stays with you.',
    'المهندس المختص': 'Specialist engineer',
    'لا يوجد مهندسون في فريقك بعد — أضِفهم من «فريق العمل»': 'No engineers in your team yet — add them from "Team"',
    'تم التوجيه وإشعار المهندس': 'Routed and engineer notified',
    'توصية فنية للفريق': 'Technical recommendation to the team',
    'توصيتك تصل مدير المشروع فقط — هو من يصدر القرار الرسمي للمقاول. لا ترسل شيئاً خارجياً مباشرةً.':
      'Your recommendation reaches the Project Manager only — they issue the official decision to the contractor. Do not send anything externally yourself.',
    'التوصية': 'Recommendation',
    'يوصى بالاعتماد': 'Recommend approval',
    'يوصى بالإرجاع للمقاول': 'Recommend return to contractor',
    'ملاحظات فنية': 'Technical notes',
    'اكتب ملاحظاتك الفنية لمدير المشروع...': 'Write your technical notes for the Project Manager...',
    'إرسال التوصية للمدير': 'Send recommendation to the manager',
    'سُجّلت توصيتك وأُشعر مدير المشروع': 'Your recommendation was recorded and the Project Manager notified',
    'موجّه إلى ': 'Routed to ',
    'يوصي بالاعتماد': 'Recommends approval',
    'يوصي بالإرجاع': 'Recommends return',
    'إرسال خارجي': 'Send externally',
    'إرسال هذه المسودة رسمياً للطرف الآخر؟ بعد الإرسال لا يمكن التراجع.': 'Officially send this draft to the other party? This cannot be undone.',
    'أُرسل التقديم رسمياً وأُشعر الاستشاري': 'Submittal officially sent and the consultant notified',
    // باني هيكل المشروع (rep-projects / إنشاء مشروع)
    'نوع المشروع': 'Project type',
    'عدد الأقبية': 'Number of basements',
    'عدد الأدوار المتكررة': 'Number of typical floors',
    'يوجد': 'Yes', 'سطح': 'Roof',
    'الطول الكلي (كم)': 'Total length (km)',
    'طول المقطع (كم)': 'Segment length (km)',
    'مثال: 12': 'e.g. 12',
    'عدد الوحدات': 'Number of units',
    'أسماء الوحدات (سطر لكل وحدة)': 'Unit names (one per line)',
    'المرحلة الأولى': 'Phase One', 'المرحلة الثانية': 'Phase Two', 'الموقع العام': 'General site',
    // ============ التسليم والإغلاق (Handover) ============
    'شهادة تسليم ابتدائية': 'Preliminary Handover Certificate',
    'شهادة تسليم نهائية': 'Final Handover Certificate',
    'شهادات فحص وتشغيل الأنظمة': 'Testing & Commissioning Certificates',
    'تقرير المعاينة النهائية للاستشاري': 'Consultant Final Inspection Report',
    'مخططات كما نُفذ': 'As-Built Drawings',
    'كتيبات تشغيل وصيانة': 'O&M Manuals',
    'شهادات ضمان': 'Warranty Certificates',
    'ملاحظة فترة الضمان DLP': 'DLP Note',
    'شهادة إتمام البناء (البلدية)': 'Building Completion Certificate (Municipality)',
    'اعتماد الدفاع المدني': 'Civil Defense Approval',
    'اعتماد الشركة السعودية للكهرباء': 'Saudi Electricity Company (SEC) Approval',
    'شهادة إشغال': 'Occupancy Certificate',
    'سجل تسليم المفاتيح': 'Keys Handover Log',
    'لم يبدأ': 'Not started',
    'مُقدَّم — بانتظار الجهة': 'Submitted — awaiting authority',
    'معتمد ✓': 'Approved ✓',
    'مرفوض': 'Rejected',
    'التسليم والإغلاق: الشهادات، الاعتمادات الرسمية، قائمة الملاحظات، الضمانات، وفترة الضمان DLP':
      'Handover & Closeout: certificates, regulatory approvals, punch list, warranties, and DLP',
    'قائمة تجهيز التسليم': 'Handover Readiness Checklist',
    'إغلاق قائمة الملاحظات (Punch List)': 'Punch List closure',
    'ملاحظة مفتوحة': 'open item(s)',
    'لوحة فترة الضمان (DLP)': 'Defects Liability Period (DLP) Dashboard',
    'تقديري — حتى اعتماد شهادة التسليم النهائية': 'Estimated — until the final handover certificate is approved',
    'بداية DLP': 'DLP Start',
    'نهاية DLP': 'DLP End',
    'لم تبدأ بعد': 'Not started yet',
    'انتهت فترة الضمان': 'DLP period ended',
    'يوم متبقٍ': 'days remaining',
    'ملاحظات مفتوحة خلال الفترة: ': 'Open items during this period: ',
    'تُحسب تلقائياً بعد اعتماد شهادة التسليم النهائية': 'Calculated automatically once the final handover certificate is approved',
    'ملخص قائمة الملاحظات (Punch List) حسب المقاول': 'Punch List summary by contractor',
    'لا توجد ملاحظات مسجّلة': 'No punch list items recorded',
    'متابعة انتهاء الضمانات': 'Warranty Expiry Tracker',
    'الضمان': 'Warranty',
    'تاريخ الانتهاء': 'Expiry Date',
    'منتهٍ': 'Expired',
    'يوم': 'days',
    'ساري': 'Active',
    'لا توجد ضمانات مسجّلة بتاريخ انتهاء': 'No warranties recorded with an expiry date',
    'مستندات التسليم': 'Handover Documents',
    'إضافة مستند': 'Add Document',
    'إضافة اعتماد جهة رسمية': 'Add Regulatory Approval',
    'تقرير التسليم الموحّد (PDF)': 'Unified Handover Report (PDF)',
    'النوع': 'Type',
    'المستند': 'Document',
    'ينتهي: ': 'Expires: ',
    'لا مستندات بعد': 'No documents yet',
    'الاعتمادات الرسمية': 'Regulatory Approvals',
    'الجهة': 'Authority',
    'لا اعتمادات مسجّلة بعد': 'No approvals recorded yet',
    'تحديد كمعتمد': 'Mark as Approved',
    'تحديد كمُقدَّم': 'Mark as Submitted',
    'توليد PDF متاح فقط عند الاتصال بالخادم الفعلي': 'PDF generation is only available when connected to the real server',
    '➕ إضافة مستند تسليم': '➕ Add Handover Document',
    'المقاول (اختياري)': 'Contractor (optional)',
    '— بلا —': '— None —',
    'تاريخ انتهاء الضمان': 'Warranty Expiry Date',
    'الملف': 'File',
    '➕ إضافة اعتماد جهة رسمية': '➕ Add Regulatory Approval',
    'الجهة (اختياري)': 'Authority (optional)',
    'الملف (اختياري)': 'File (optional)',
    'ملاحظات': 'Notes',
    'أدخل عنوان المستند': 'Enter the document title',
    '✅ أُضيف المستند': '✅ Document added',
    '✅ أُضيف الاعتماد': '✅ Approval added',
    '✅ تم التحديث': '✅ Updated',
    'استيراد من CSV': 'Import from CSV',
    'تنزيل نموذج CSV': 'Download CSV Template',
    'الملف فارغ': 'The file is empty',
    'لم يُعثر على عمود "الوصف" في الملف — راجع نموذج CSV': 'No "description" column found in the file — check the CSV template',
    'تعذّرت قراءة الملف': 'Could not read the file',
    'استُوردت': 'Imported',
    'بند': 'item(s)',
    'مثال: أعمال خرسانة الأساسات': 'Example: Foundation concrete works',

    'لا يوجد ملف مرفوع فعلياً (بيانات تجريبية)': 'No file actually uploaded (demo data)',
    '👁 فتح المستند': '👁 Open Document',
    '💬 المناقشة': '💬 Discussion',
    'لا توجد ردود بعد': 'No replies yet',
    'اكتب رداً...': 'Write a reply...',
    'إرسال الرد': 'Send Reply',
    'اكتب نص الرد أولاً': 'Write the reply text first',
    '✅ تم إرسال الرد': '✅ Reply sent',
    'إغلاق': 'Close',
    'لم يُرفع نموذج بعد': 'No model uploaded yet',
    'اختر ملف المخطط أولاً': 'Choose a drawing file first',
    'البريد الإلكتروني (لإشعارات الطلبات الجديدة والردود)': 'Email (for new-submission and reply notifications)',
    'البريد الإلكتروني (لإشعارات الطلبات والردود)': 'Email (for request and reply notifications)',
    'البريد الإلكتروني للاستشاري (لإشعارات الطلبات والردود)': "Consultant's email (for request and reply notifications)",
    'المخططات التنفيذية': 'Shop Drawings',
    'الجداول الزمنية': 'Schedules',
    'المواد والداتا شيت': 'Materials & Data Sheets',
    'طلبات الاستلام': 'Work Inspection Requests',
    'أوامر التغيير': 'Change Orders',
    'المستخلصات': 'Payment Certificates',
    'القرار يُوقَّع إلكترونياً باسم الاستشاري ويُشعَر به المقاول': 'The decision is signed electronically on behalf of the consultant and the contractor is notified',
    'المرجع': 'Reference',
    'العنوان': 'Title',
    'المقاول': 'Contractor',
    'القيمة / الأيام': 'Value / Days',
    'القيمة': 'Value',
    'التاريخ': 'Date',
    'الحالة': 'Status',
    'الملاحظات / التوقيع': 'Notes / Signature',
    'الموقع: ': 'Location: ',
    ' يوم': ' days',
    'مراجعة وقرار': 'Review & Decide',
    'لا توجد طلبات في هذا القسم': 'No requests in this section',
    'مراجعة: ': 'Review: ',
    ' · القيمة ': ' · Value ',
    'بنود جدول الكميات في هذا المستخلص:': 'BOQ items in this payment certificate:',
    ' ← إنجاز ': ' ← progress ',
    '💡 عند الاعتماد ستتحدث نسب هذه البنود تلقائياً وتتحول مناطقها في المخططات من داكنة إلى ساطعة.': '💡 Once approved, these item percentages will update automatically and their zones in the drawings will turn from dim to bright.',
    'القرار': 'Decision',
    '✅ اعتماد': '✅ Approve',
    '📝 اعتماد مع ملاحظات': '📝 Approve with notes',
    '❌ رفض وإرجاع للمقاول': '❌ Reject and return to contractor',
    'الملاحظات': 'Notes',
    'اكتب ملاحظاتك للمقاول...': "Write your notes for the contractor...",
    'توقيع إلكتروني باسم: ': 'Electronic signature on behalf of: ',
    'تأكيد القرار': 'Confirm Decision',
    'إلغاء': 'Cancel',
    'يلزم التوقيع الإلكتروني لتأكيد القرار': 'Electronic signature is required to confirm the decision',
    '✅ تم تسجيل القرار وتوقيعه وإشعار المقاول': '✅ Decision recorded, signed, and contractor notified',
    '👷 مقاولو المشروع': '👷 Project Contractors',
    'التخصص': 'Discipline',
    'قيمة العقد': 'Contract Value',
    'المدة': 'Duration',
    'الإنجاز': 'Progress',
    'حساب الدخول': 'Login Account',
    'بلا حساب': 'No account',
    '➕ إضافة مقاول جديد': '➕ Add New Contractor',
    'اسم المقاول': 'Contractor Name',
    'شركة ...': 'Company ...',
    'قيمة العقد (ر.س)': 'Contract Value (SAR)',
    'الجوال': 'Mobile',
    'تاريخ البدء': 'Start Date',
    'تاريخ الانتهاء': 'End Date',
    'بنود جدول الكميات': 'BOQ Items',
    '+ إضافة بند': '+ Add Item',
    'اسم مستخدم للمقاول (لإنشاء حساب دخول)': 'Contractor username (to create a login account)',
    'كلمة المرور (اتركها فارغة للتوليد التلقائي)': 'Password (leave empty to auto-generate)',
    'حفظ المقاول وإنشاء الحساب': 'Save Contractor & Create Account',
    'وصف البند': 'Item description',
    'الوحدة': 'Unit',
    'الكمية': 'Quantity',
    'كمية': 'Quantity',
    'سعر': 'Price',
    'أدخل اسم المقاول': 'Enter the contractor name',
    '✅ تم إنشاء المقاول وحسابه': '✅ Contractor and account created',
    'سلّم هذه البيانات للمقاول للدخول على صفحة المشروع:': 'Hand these details to the contractor to log in to the project page:',
    '👤 اسم المستخدم: ': '👤 Username: ',
    '🔑 كلمة المرور: ': '🔑 Password: ',
    'تم': 'Done',
    '✅ تمت إضافة المقاول': '✅ Contractor added',
    '📊 جدول الكميات BOQ ': '📊 Bill of Quantities (BOQ) ',
    'تحديث نسب الإنجاز هنا يغيّر سطوع المخططات مباشرة': 'Updating progress percentages here directly changes the brightness of the drawings',
    'كل المقاولين': 'All Contractors',
    'القيمة: ': 'Value: ',
    'المنفذ: ': 'Executed: ',
    'الكود': 'Code',
    'البند': 'Item',
    'الدور': 'Floor',
    'سعر الوحدة': 'Unit Price',
    'الإجمالي': 'Total',
    'نسبة الإنجاز': 'Progress %',
    '✅ حُدّث البند — انعكس ذلك على سطوع المخططات': '✅ Item updated — reflected on the brightness of the drawings',
    'منجز': 'Completed',
    'جاري': 'In progress',
    'لم يبدأ': 'Not started',
    '📝 تقرير يومي جديد': '📝 New Daily Report',
    'مشمس 40°': 'Sunny 40°',
    'الطقس': 'Weather',
    'العمالة': 'Manpower',
    'المعدات': 'Equipment',
    'رافعة برجية 2...': 'Tower crane x2...',
    'الأعمال المنفذة (سطر لكل عمل)': 'Works Executed (one line per work)',
    'صب خرسانة...\nلياسة...': 'Concrete pour...\nPlastering...',
    'الصور من الموقع': 'Site Photos',
    'الملفات الداعمة (PDF / Excel)': 'Supporting Files (PDF / Excel)',
    'حفظ التقرير اليومي': 'Save Daily Report',
    '🗄️ أرشيف التقارير اليومية': '🗄️ Daily Reports Archive',
    'عمالة: ': 'Manpower: ',
    '🗓️ تقرير أسبوعي جديد': '🗓️ New Weekly Report',
    'أسبوع يبدأ من': 'Week starting',
    'التقرير الأسبوعي - الأسبوع ...': 'Weekly Report - Week ...',
    'الإنجاز الفعلي %': 'Actual Progress %',
    'الإنجاز المخطط %': 'Planned Progress %',
    'ملخص الأسبوع': 'Week Summary',
    'أبرز الإنجازات (سطر لكل بند)': 'Key Achievements (one line per item)',
    'المعوقات (سطر لكل بند)': 'Obstacles (one line per item)',
    'الصور': 'Photos',
    'المرفق': 'Attachment',
    'المرفقات': 'Attachments',
    'حفظ التقرير الأسبوعي': 'Save Weekly Report',
    '🗄️ أرشيف التقارير الأسبوعية': '🗄️ Weekly Reports Archive',
    ' مرفقات': ' attachments',
    '📊 تقرير شهري جديد': '📊 New Monthly Report',
    'الشهر': 'Month',
    'التقرير الشهري - ...': 'Monthly Report - ...',
    'الملخص التنفيذي': 'Executive Summary',
    'الصور والمرفقات': 'Photos & Attachments',
    'حفظ التقرير الشهري': 'Save Monthly Report',
    '🗄️ أرشيف التقارير الشهرية': '🗄️ Monthly Reports Archive',
    '📝 يومي': '📝 Daily',
    '🗓️ أسبوعي': '🗓️ Weekly',
    '📊 شهري': '📊 Monthly',
    'أدخل عنوان التقرير': 'Enter the report title',
    '✅ حُفظ التقرير اليومي': '✅ Daily report saved',
    '✅ حُفظ التقرير الأسبوعي': '✅ Weekly report saved',
    '✅ حُفظ التقرير الشهري': '✅ Monthly report saved',
    '🏗️ مشاريع المالك': "🏗️ Owner's Projects",
    ' · الميزانية ': ' · Budget ',
    '👨‍💼 الاستشاري: ': '👨‍💼 Consultant: ',
    'لم يعيّن': 'Not assigned',
    '➕ إضافة مشروع وتعيين استشاري': '➕ Add Project & Assign Consultant',
    'اسم المشروع': 'Project Name',
    'برج / فيلا / مجمع...': 'Tower / Villa / Complex...',
    'الموقع': 'Location',
    'المنطقة': 'Zone',
    'كامل الدور': 'Whole floor',
    '✅ رُفع المخطط وربط بجدول كميات الدور — سيظهر في خريطة الإنجاز ويضيء مع اعتماد الكميات': '✅ Drawing uploaded and linked to the floor BOQ — it will appear on the Progress Map and light up as the BOQ is approved',
    'إحداثيات موقع المشروع (لعرضه على الخريطة) — إلزامي': 'Project location coordinates (to show on the map) — required',
    'اختر مدينة لتعبئة الإحداثيات تلقائياً': 'Pick a city to auto-fill the coordinates',
    'خط العرض (Latitude)': 'Latitude',
    'خط الطول (Longitude)': 'Longitude',
    'انسخ الإحداثيات من خرائط جوجل (اضغط مطولاً على الموقع) أو اختر المدينة أعلاه.': 'Copy coordinates from Google Maps (long-press the spot) or pick a city above.',
    'أدخل إحداثيات صحيحة داخل المملكة (خط العرض 16–33، خط الطول 34–56) — أو اختر مدينة': 'Enter valid coordinates inside Saudi Arabia (lat 16–33, lng 34–56) — or pick a city',
    'المدينة - الحي': 'City - District',
    'الميزانية التقديرية (ر.س)': 'Estimated Budget (SAR)',
    'المكتب الاستشاري': 'Consulting Office',
    'اسم المكتب الهندسي': 'Engineering office name',
    'اسم مستخدم الاستشاري': 'Consultant Username',
    'كلمة المرور': 'Password',
    'تلقائية إن تُركت': 'Auto-generated if left empty',
    'إنشاء المشروع وحساب الاستشاري': 'Create Project & Consultant Account',
    'أدخل اسم المشروع': 'Enter the project name',
    '✅ أُنشئ المشروع وحساب الاستشاري': '✅ Project and consultant account created',
    'بيانات دخول الاستشاري:': "Consultant login details:",
    '✅ أُنشئ المشروع': '✅ Project created',
    'مدير النظام': 'System Admin',
    'المالك': 'Owner',
    'ممثل المالك': "Owner's Representative",
    'الاستشاري': 'Consultant',
    'مقاول': 'Contractor',
    'مالك المشروع: اطلاع فقط على مشروعه المسند إليه — عين المالك، رؤية المشروع، الكاميرات، المقاولون، ذكاء بصير، التقارير. لا يضيف ولا يعدل شيئاً.':
      'Project owner: view-only access to their assigned project — Owner\'s Eye, Project Vision, Cameras, Contractors, Bassir AI, Reports. Cannot add or edit anything.',
    'ممثل المالك: يطلع على كامل ملفات ومعلومات جميع المشاريع + سجل النظام، ويضيف المشاريع ويعين الاستشاريين وينشئ المستخدمين ويرسل التقارير.':
      "Owner's representative: views the full files and information of all projects + system log, adds projects, assigns consultants, creates users, and sends reports.",
    'الاستشاري (المكتب الفني): الاعتمادات والتوقيع، خدمات المكتب الفني الـ12، جداول الكميات، إدارة المقاولين وحساباتهم، المخططات والنماذج، التقارير، الكاميرات والتكامل. يمكن قصره على مشاريع محددة.':
      'Consultant (technical office): approvals & signing, the 12 technical office services, BOQ, contractor management and accounts, drawings & models, reports, cameras and integrations. Can be restricted to specific projects.',
    'المقاول: يرى عقده وبنوده ومبالغه فقط، يرفع طلباته (مخططات، مواد، استلامات، مستخلصات، RFI...) ويتابع قراراتها، ويستقبل ما يوجهه له المكتب الفني.':
      'Contractor: sees only their contract, items, and amounts, submits requests (drawings, materials, inspections, payment certificates, RFIs...) and tracks their decisions, and receives what the technical office directs to them.',
    'أدمن النظام: كل الصفحات والصلاحيات + إدارة المستخدمين والحذف + سجل النظام + التكامل والإعدادات.':
      'System admin: all pages and permissions + user management and deletion + system log + integrations and settings.',
    'غير مربوط بمقاول!': 'Not linked to a contractor!',
    'لم يُسند لمشروع!': 'Not assigned to a project!',
    'جميع المشاريع': 'All Projects',
    '🛡️ مستويات النظام وصلاحياتها': '🛡️ System Roles & Permissions',
    '👥 مستخدمو النظام ': '👥 System Users ',
    'كلمات المرور مشفرة ولا تظهر لأحد': 'Passwords are encrypted and shown to no one',
    'الاسم': 'Name',
    'اسم المستخدم': 'Username',
    'النطاق': 'Scope',
    'حذف': 'Delete',
    '➕ إضافة مستخدم': '➕ Add User',
    'م. فلان الفلاني': 'Eng. Jane Doe',
    'الاسم الكامل': 'Full Name',
    'إنشاء المستخدم وتسليم بياناته': 'Create User & Hand Over Credentials',
    'ربط بالمقاول': 'Link to Contractor',
    'مشروع المالك (يرى صفحة مشروعه فقط)': "Owner's project (sees only their project page)",
    'المشاريع المسندة (اتركها كلها فارغة = جميع المشاريع)': 'Assigned projects (leave all empty = all projects)',
    'أدخل الاسم واسم المستخدم': 'Enter the name and username',
    'حدد مشروع المالك — المالك يرى صفحة مشروعه': "Select the owner's project — the owner sees their project page",
    '✅ أُنشئ الحساب — سلّم هذه البيانات لصاحبها': '✅ Account created — hand these details to its owner',
    'كلمة المرور تظهر الآن مرة واحدة فقط ولا يمكن استرجاعها لاحقاً (مشفرة في النظام)': 'The password is shown now only once and cannot be retrieved later (encrypted in the system)',
    'تم التسليم': 'Handed Over',
    'حذف هذا المستخدم؟': 'Delete this user?',
    'حُذف المستخدم': 'User deleted',
    'دخول': 'Login',
    'إضافة': 'Create',
    'تعديل': 'Update',
    'إجراءات': 'Actions',
    'تعديل بيانات المقاول': "Edit Contractor's Details",
    'حفظ التعديلات': 'Save Changes',
    'تم حفظ التعديلات': 'Changes saved',
    'تم حذف المقاول': 'Contractor deleted',
    'سيُحذف المقاول نهائياً مع بنود جدول كمياته وحساب دخوله — هل أنت متأكد؟':
      "This will permanently delete the contractor along with their BOQ items and login account — are you sure?",
    'كل المشاريع': 'All Projects',
    'المشروع (يرى بياناته فقط)': 'Project (sees only its data)',
    'لا يوجد مقاولون في هذا المشروع — أضف مقاولاً أولاً من صفحة المقاولين': 'No contractors in this project yet — add one first from the Contractors page',
    'اختر المقاول المطلوب ربط الحساب به': 'Select the contractor to link this account to',
    'تعديل بيانات المستخدم': "Edit User's Details",
    'كلمة مرور جديدة (اتركها فارغة للإبقاء على الحالية)': 'New password (leave empty to keep the current one)',
    'الجدول الزمني المعتمد': 'Approved Schedule',
    'لا يوجد جدول زمني معتمد لهذا المشروع بعد.': 'No approved schedule for this project yet.',
    'ليتّضح أثر الأيام الإضافية على الجدول الرسمي': 'To see how the extra days affect the official schedule',
    'تاريخ الانتهاء المخطط: ': 'Planned finish date: ',
    'المتوقع حالياً: ': 'Currently forecast: ',
    'مسودة': 'Draft',
    'نشر المشروع': 'Publish Project',
    'حفظ كمسودة (لا يظهر لأحد سوى مَن تُسنِده لاحقاً، حتى تُنشره)': "Save as draft (visible only to whoever you later assign, until you publish it)",
    'نُشر المشروع — أصبح مرئياً لكل مَن له صلاحية الاطلاع عليه': 'Project published — now visible to everyone with access to it',
    'مدير المشروع': 'Project Manager',
    'المشروع (إلزامي — يرى بياناته فقط)': 'Project (required — sees only its data)',
    'حدد مشروع مدير المشروع — لا يمكن أن يبقى بلا مشروع': "Select the project manager's project — it cannot be left unassigned",
    'قرار اعتماد': 'Approval decision',
    'إرسال تقرير': 'Send report',
    'رفع ملف': 'Upload file',
    'لقطة كاميرا': 'Camera snapshot',
    '📜 سجل النظام ': '📜 System Log ',
    'توثيق كامل: من فعل ماذا ومتى — ': 'Full audit trail: who did what, when — ',
    ' حدث': ' events',
    '🔍 بحث بالاسم أو العملية...': '🔍 Search by name or action...',
    'الكل': 'All',
    'الوقت': 'Time',
    'المستخدم': 'User',
    'العملية': 'Action',
    'التفاصيل': 'Details',
    'لا أحداث مطابقة': 'No matching events',
    '🏢 رفع نموذج BIM': '🏢 Upload BIM Model',
    'ارفع نموذج المشروع (IFC / RVT / NWD) ليُعرض للمالك في صفحة "رؤية المشروع" مربوطاً بجدول الكميات.':
      'Upload the project model (IFC / RVT / NWD) to be displayed to the owner on the "Project Vision" page, linked to the BOQ.',
    'ملف النموذج': 'Model File',
    'إصدار النموذج': 'Model Version',
    'رفع النموذج وربطه بجدول الكميات': 'Upload Model & Link to BOQ',
    'النموذج الحالي: BassirTower_Rev03.ifc · رُفع 2026-06-12 · مرتبط بـ ': 'Current model: BassirTower_Rev03.ifc · uploaded 2026-06-12 · linked to ',
    ' بند': ' items',
    '🔗 حالة ربط جدول الكميات بالنموذج': '🔗 BOQ-to-Model Linking Status',
    ' بند مربوط ': ' items linked ',
    '💡 كل بند كميات مربوط بعناصر النموذج، فيتلوّن العنصر ساطعاً في عرض المالك عند اكتمال البند واعتماد مستخلصه.':
      "💡 Every BOQ item is linked to model elements, so the element lights up bright in the owner's view once the item is complete and its payment certificate is approved.",
    '📐 سجل مخططات المشروع ': '📐 Project Drawings Log ',
    'كل مخطط يرتبط بدور وتخصص وجدول كمياته — فيظهر داكناً/ساطعاً للمالك حسب التنفيذ':
      "Each drawing is linked to a floor, a discipline, and its BOQ — so it appears dim/bright to the owner according to execution",
    'اسم المخطط': 'Drawing Name',
    'المسقط المعماري - ...': 'Architectural plan - ...',
    'الواجهات': 'Elevations',
    'الملف': 'File',
    '➕ رفع المخطط وربطه بجدول الكميات': '➕ Upload Drawing & Link to BOQ',
    'المخطط': 'Drawing',
    'الربط': 'Linking',
    'مربوط بجدول الكميات ✓': 'Linked to BOQ ✓',
    'منطقة مربوطة': 'linked area(s)',
    'اختر ملف النموذج أولاً': 'Select the model file first',
    '✅ رُفع النموذج "': '✅ Model "',
    '" وربط بجدول الكميات — أصبح مرئياً للمالك في صفحة رؤية المشروع': '" uploaded and linked to the BOQ — now visible to the owner on the Project Vision page',
    'أدخل اسم المخطط': 'Enter the drawing name',
    '✅ رُفع المخطط وربط بجدول كميات الدور — سيظهر للمالك في رؤية المشروع': "✅ Drawing uploaded and linked to the floor's BOQ — will appear to the owner in Project Vision",
    'استفسارات RFI': 'RFI Inquiries',
    'أساليب التنفيذ وITP': 'Method Statements & ITP',
    'المطالبات وEOT': 'Claims & EOT',
    'لا يوجد عقد مرتبط بحسابك': 'No contract is linked to your account',
    'عقد ': 'Contract ',
    'المخطط ': 'Planned ',
    'متأخر': 'Delayed',
    'ضمن الجدول': 'On schedule',
    'المبالغ المستلمة': 'Amounts Received',
    '% من قيمة العقد': '% of contract value',
    'طلبات قيد المراجعة': 'Requests Under Review',
    'لدى الاستشاري': 'With the consultant',
    '➕ رفع طلب جديد': '➕ Submit New Request',
    'لا طلبات بعد — ارفع أول طلب': 'No requests yet — submit your first request',
    'رد الاستشاري': "Consultant's Reply",
    'تمديد +': 'Extension +',
    'خطة فحص ITP': 'ITP Inspection Plan',
    '🚫 تقارير عدم المطابقة الموجهة لك': '🚫 NCRs Directed to You',
    '📢 تعليمات موقعية': '📢 Site Instructions',
    '📌 ملاحظات التسليم المطلوب إغلاقها': '📌 Handover Snags to Close',
    '🦺 ملاحظات السلامة': '🦺 Safety Notes',
    '🧪 نتائج اختبارات موادك': '🧪 Your Material Test Results',
    '📥 موجه إليك من المكتب الفني': '📥 Directed to You from the Technical Office',
    '➕ رفع ': '➕ Submit ',
    'سيصل الطلب للاستشاري للمراجعة والاعتماد أو الرفض': 'The request will reach the consultant for review, approval, or rejection',
    'سيصل الطلب للاستشاري للمراجعة والاعتماد أو الرفض — يُعطى رقم مرجع تلقائياً': 'The request will reach the consultant for review, approval, or rejection — a reference number is assigned automatically',
    'رقم المرجع': 'Reference Number',
    'العنوان / الوصف': 'Title / Description',
    'نص الاستفسار الفني': 'Technical Inquiry Text',
    'اشرح التعارض أو المعلومة المطلوبة مع ذكر رقم المخطط...': 'Explain the conflict or information needed, citing the drawing number...',
    'النوع': 'Type',
    'أسلوب تنفيذ MS': 'Method Statement (MS)',
    'نوع المطالبة': 'Claim Type',
    'تمديد مدة EOT': 'Extension of Time (EOT)',
    'مطالبة مالية': 'Financial Claim',
    'القيمة (ر.س)': 'Value (SAR)',
    'الأيام الإضافية المطلوبة': 'Additional Days Requested',
    'الموقع / الدور': 'Location / Floor',
    'بنود المستخلص (اختر البند والنسبة المنجزة الجديدة)': 'Payment certificate items (select the item and the new completed percentage)',
    'المرفقات (المخطط / الداتا شيت / المستندات)': 'Attachments (drawing / data sheet / documents)',
    'إرسال للاستشاري': 'Send to Consultant',
    ' — ': ' — ',
    ' (حالياً ': ' (currently ',
    '% الجديدة': 'new %',
    'أدخل عنوان الطلب': 'Enter the request title',
    '✅ أُرسل الطلب للاستشاري': '✅ Request sent to the consultant',
    'مخالفة سلامة': 'Safety Violation',
    'حادث': 'Incident',
    'ملاحظة وقائية': 'Preventive Observation',
    'منخفضة': 'Low',
    'متوسطة': 'Medium',
    'عالية': 'High',
    'ثانوية': 'Minor',
    'جوهرية': 'Major',
    'حرجة': 'Critical',
    'مخططات كما نُفذ': 'As-Built Drawings',
    'كتيبات تشغيل وصيانة': 'O&M Manuals',
    'شهادات ضمان': 'Warranty Certificates',
    'فترة الضمان DLP': 'Defects Liability Period (DLP)',
    'الاستفسارات الفنية RFI': 'Technical Inquiries (RFI)',
    'الرد على استفسارات المقاولين وحسم تعارضات المخططات والمواصفات': "Responding to contractors' inquiries and resolving conflicts in drawings and specifications",
    'الاستفسار': 'Inquiry',
    'الرد الفني': 'Technical Reply',
    'بانتظار الرد': 'Awaiting reply',
    'الموضوع': 'Subject',
    'نص الاستفسار': 'Inquiry Text',
    '↩️ رد فني': '↩️ Technical Reply',
    'الرد الفني على الاستفسار': 'Technical reply to the inquiry',
    'عدم المطابقة NCR': 'Non-Conformance (NCR)',
    'رصد الأعمال المخالفة للمواصفات ومتابعة الإجراءات التصحيحية حتى الإغلاق': 'Recording work that violates specifications and tracking corrective actions until closure',
    'المخالفة': 'Violation',
    'الخطورة': 'Severity',
    'الإجراء التصحيحي': 'Corrective Action',
    'عنوان المخالفة': 'Violation Title',
    'وصف عدم المطابقة': 'Non-Conformance Description',
    '✅ إغلاق': '✅ Close',
    'الإجراء التصحيحي المنفذ': 'Corrective action taken',
    'التعليمات الموقعية': 'Site Instructions',
    'إصدار تعليمات ملزمة للمقاولين ومتابعة تنفيذها': "Issuing binding instructions to contractors and tracking their execution",
    'التعليمات': 'Instructions',
    'عنوان التعليمات': 'Instruction Title',
    'التفاصيل': 'Details',
    '✔ تم التنفيذ': '✔ Executed',
    'اعتماد بيانات طرق التنفيذ وخطط الفحص والاختبار المقدمة من المقاولين': "Approving method statements and inspection/testing plans submitted by contractors",
    'العنوان': 'Title',
    'اختبارات المواد': 'Material Tests',
    'توثيق نتائج الاختبارات المعملية والحقلية (خرسانة، تربة، ضغط، شد...)': 'Documenting laboratory and field test results (concrete, soil, compression, tension...)',
    'الاختبار': 'Test',
    'المطلوب / النتيجة': 'Required / Result',
    'المطلوب: ': 'Required: ',
    'النتيجة: ': 'Result: ',
    'الحكم': 'Verdict',
    'المختبر': 'Laboratory',
    'القيمة المطلوبة': 'Required Value',
    'ناجح': 'Pass',
    'راسب': 'Fail',
    'محاضر الاجتماعات': 'Minutes of Meeting',
    'محاضر اجتماعات التنسيق الأسبوعية وقراراتها': 'Weekly coordination meeting minutes and their decisions',
    'الاجتماع': 'Meeting',
    'الحضور: ': 'Attendance: ',
    'أبرز البنود والقرارات': 'Key Items & Decisions',
    'عنوان الاجتماع': 'Meeting Title',
    'الحضور': 'Attendance',
    'البنود (سطر لكل بند)': 'Items (one line per item)',
    'قوائم الملاحظات': 'Snag Lists',
    'ملاحظات الاستلام الابتدائي (Snag List) ومتابعة إغلاقها قبل التسليم': 'Initial handover snags and tracking their closure before handover',
    'الملاحظة': 'Note',
    'وصف الملاحظة': 'Note Description',
    'السلامة HSE': 'Safety (HSE)',
    'مخالفات وحوادث وملاحظات السلامة والصحة المهنية بالموقع': 'Site health & safety violations, incidents, and observations',
    'التقرير': 'Report',
    'مخالفة': 'Violation',
    'اعتماد وتوقيع': 'Approve & Sign',
    'دراسة مطالبات المقاولين المالية وطلبات تمديد المدة والتوصية بشأنها': "Reviewing contractors' financial claims and time extension requests and making recommendations",
    'المطالبة': 'Claim',
    'القيمة / المدة': 'Value / Duration',
    'الأيام المطلوبة': 'Days Requested',
    'الهندسة القيمية': 'Value Engineering',
    'دراسة مقترحات خفض التكلفة مع الحفاظ على الجودة والوظيفة': 'Reviewing cost-reduction proposals while maintaining quality and function',
    'المقترح': 'Proposal',
    'الوفر المتوقع': 'Expected Savings',
    'الوفر المتوقع (ر.س)': 'Expected Savings (SAR)',
    'التسليم والإغلاق': 'Handover & Closeout',
    'مخططات كما نُفذ، كتيبات التشغيل والصيانة، الضمانات، ومتابعة فترة الضمان': 'As-built drawings, O&M manuals, warranties, and tracking the defects liability period',
    'المستند': 'Document',
    'كتيبات O&M': 'O&M Manuals',
    'ملاحظة فترة ضمان DLP': 'DLP Note',
    'المراسلات': 'Correspondence Log',
    'سجل الخطابات الصادرة والواردة الرسمية للمشروع': 'Log of official outgoing and incoming correspondence for the project',
    'الاتجاه': 'Direction',
    'صادر ↗': 'Outgoing ↗',
    'وارد ↙': 'Incoming ↙',
    'الخطاب': 'Letter',
    'الجهة': 'Party',
    'من: ': 'From: ',
    'إلى: ': 'To: ',
    'صادر': 'Outgoing',
    'وارد': 'Incoming',
    'اكتب النص أولاً': 'Write the text first',
    '✅ تم الاعتماد والتوقيع': '✅ Approved and signed',
    '➕ إضافة: ': '➕ Add: ',
    'حفظ': 'Save',
    'أدخل العنوان': 'Enter the title',
    '✅ تمت الإضافة': '✅ Added',
    '✅ تم تحديث الحالة وتوقيعها': '✅ Status updated and signed',
    '❓ استفسارات مفتوحة': '❓ Open Inquiries',
    '🚫 NCR مفتوحة': '🚫 Open NCRs',
    '✍️ قرارات معلقة': '✍️ Pending Decisions',
    '📌 ملاحظات مفتوحة': '📌 Open Snags',
    '🧪 اختبارات راسبة': '🧪 Failed Tests',
    '🦺 سلامة مفتوحة': '🦺 Open Safety Items',
    '➕ إضافة': '➕ Add',
    'لا سجلات بعد': 'No records yet',
    'قاعدة البيانات': 'Database',
    'ملف JSON': 'JSON file',
    'كتابة معاملاتية WAL · للترقية إلى PostgreSQL انظر server/storage.js': 'WAL transactional writes · to upgrade to PostgreSQL see server/storage.js',
    'تخزين الملفات': 'File Storage',
    ' ملف مرفوع': ' files uploaded',
    'رفع فعلي إلى data/uploads — الصور والمخططات والمستندات': 'Real uploads to data/uploads — photos, drawings, and documents',
    'الذكاء الاصطناعي': 'AI',
    'ثبّت @anthropic-ai/sdk': 'Install @anthropic-ai/sdk',
    'أضف ANTHROPIC_API_KEY': 'Add ANTHROPIC_API_KEY',
    'تحليل حقيقي لصور الموقع ولقطات الكاميرات': 'Real analysis of site photos and camera snapshots',
    'البريد الإلكتروني': 'Email',
    'متصل (': 'Connected (',
    'محاكاة': 'Simulated',
    'واتساب': 'WhatsApp',
    'WHATSAPP_TOKEN + WHATSAPP_PHONE_ID من Meta Business': 'WHATSAPP_TOKEN + WHATSAPP_PHONE_ID from Meta Business',
    'مدخل الكاميرات': 'Camera Ingest',
    'يستقبل اللقطات': 'Receiving snapshots',
    'أضف CAMERA_KEY': 'Add CAMERA_KEY',
    'الكاميرا/NVR تدفع لقطة JPEG كل فترة ويحللها الذكاء الاصطناعي': 'The camera/NVR pushes a JPEG snapshot periodically and the AI analyzes it',
    'البث المباشر RTSP': 'Live RTSP Stream',
    'خادم الوسائط متصل': 'Media server connected',
    'أضف MEDIA_SERVER_URL': 'Add MEDIA_SERVER_URL',
    'MediaMTX يحول RTSP إلى بث حي داخل صفحة الكاميرات': 'MediaMTX converts RTSP into a live stream inside the cameras page',
    'جارٍ فحص حالة الخدمات...': 'Checking service status...',
    '⚙️ التكامل والإعدادات': '⚙️ Integrations & Settings',
    'أنت في وضع الديمو داخل المتصفح.': 'You are in browser demo mode.',
    'حالة التكامل الفعلية (قاعدة البيانات، البريد، واتساب، الذكاء الاصطناعي، الكاميرات)': 'The actual integration status (database, email, WhatsApp, AI, cameras)',
    'تظهر عند تشغيل نسخة الخادم: ': 'appears when running the server version: ',
    '🔧 التهيئة (ملف .env بجذر المشروع)': '🔧 Configuration (.env file at the project root)',
    'بعد التعديل أعد تشغيل الخادم. أي خدمة غير مهيأة تعمل تلقائياً بوضع المحاكاة.': 'After editing, restart the server. Any unconfigured service automatically runs in simulation mode.',
    '🎥 ربط كاميرات الموقع فعلياً': '🎥 Actually Connecting Site Cameras',
    'أي كاميرا أو جهاز تسجيل NVR يدعم الدفع عبر HTTP يرسل لقطاته للنظام، ويحللها ذكاء بصير تلقائياً:': 'Any camera or NVR device that supports HTTP push sends its snapshots to the system, and Bassir AI analyzes them automatically:',
    'تُحفظ اللقطة في سجل الصور، وإن كان الذكاء الاصطناعي مهيأً تُحلل فوراً وتضاف نتيجتها إلى رؤى بصير مع مقارنتها بنسب الاستشاري.':
      "The snapshot is saved to the photo log, and if AI is configured it is analyzed immediately and its result is added to Bassir's insights and compared against the consultant's percentages.",
    '📡 البث المباشر RTSP': '📡 Live RTSP Stream',
    'مقاولو المشروع': 'Project Contractors',
    'إضافة مقاول جديد': 'Add New Contractor',
    'تم إنشاء المقاول وحسابه': 'Contractor and account created',
    'إضافة مشروع وتعيين استشاري': 'Add Project & Assign Consultant',
    'أُنشئ المشروع وحساب الاستشاري': 'Project and consultant account created',
    'مستويات النظام وصلاحياتها': 'System Roles & Permissions',
    'مستخدمو النظام ': 'System Users ',
    'إضافة مستخدم': 'Add User',
    'أُنشئ الحساب — سلّم هذه البيانات لصاحبها': 'Account created — hand these details to its owner',
    '✍️ قرار': '✍️ Decision',
    '# الذكاء الاصطناعي (تحليل الصور)\nANTHROPIC_API_KEY=sk-ant-...\n\n# البريد\nRESEND_API_KEY=re_...\nEMAIL_FROM=Bassir &lt;reports@yourdomain.com&gt;\n\n# واتساب (Meta Cloud API)\nWHATSAPP_TOKEN=EAAG...\nWHATSAPP_PHONE_ID=1234567890\n\n# مدخل لقطات الكاميرات\nCAMERA_KEY=مفتاح-سري-طويل\n\n# التخزين\nSTORAGE=sqlite\nJWT_SECRET=سر-الإنتاج':
      '# AI (image analysis)\nANTHROPIC_API_KEY=sk-ant-...\n\n# Email\nRESEND_API_KEY=re_...\nEMAIL_FROM=Bassir &lt;reports@yourdomain.com&gt;\n\n# WhatsApp (Meta Cloud API)\nWHATSAPP_TOKEN=EAAG...\nWHATSAPP_PHONE_ID=1234567890\n\n# Camera snapshot ingest\nCAMERA_KEY=long-secret-key\n\n# Storage\nSTORAGE=sqlite\nJWT_SECRET=production-secret',
    '1) ثبّت ': '1) Install ',
    ' على السيرفر (ملف تنفيذي واحد).<br>2) أضف كل كاميرا في mediamtx.yml بمسار يطابق حقل "مسار البث":': ' on the server (a single executable file).<br>2) Add each camera in mediamtx.yml with a path matching the "stream path" field:',
    '3) ضع MEDIA_SERVER_URL=http://السيرفر:8888 في .env — فيظهر البث الحي مباشرة داخل بطاقات صفحة الكاميرات للمالك.':
      "3) Set MEDIA_SERVER_URL=http://server:8888 in .env — the live stream then appears directly in the camera cards on the owner's page.",

    // ============ إضافات: BOQ رفع، مبدّل المشاريع، مستخدمون، BIM، أرشيف مركزي ============
    'رفع جدول كميات': 'Upload BOQ',
    'جداول مرفوعة: ': 'Uploaded BOQs: ',
    'اختر ملف جدول الكميات أولاً': 'Select the BOQ file first',
    '✅ رُفع جدول الكميات وكُوّد وربط بالمشروع — حدّث نسب البنود لتُربط بالإنجاز': '✅ BOQ uploaded, coded, and linked to the project — update item percentages to link them to progress',
    'اضغط "فتح" للتنقل بين المشاريع — أو استخدم مبدّل المشروع أعلى الشاشة': 'Click "Open" to switch between projects — or use the project switcher at the top of the screen',
    'المشروع الحالي': 'Current Project',
    'فتح المشروع ←': 'Open Project ←',
    '✅ أُنشئ المشروع — استخدم زر "فتح المشروع" أو المبدّل أعلى الشاشة للانتقال إليه': '✅ Project created — use the "Open Project" button or the switcher at the top of the screen to go to it',
    'قنوات الإشعار': 'Notification Channels',
    'داخل النظام فقط': 'In-system only',
    'البريد الإلكتروني (للإشعارات)': 'Email (for notifications)',
    'الجوال (واتساب)': 'Mobile (WhatsApp)',
    'بريد': 'Email',
    'النموذج الحالي: ': 'Current model: ',
    ' · مرتبط بـ ': ' · linked to ',
    ' بند — الإدارة الكاملة في صفحة "إدارة BIM"': ' items — full management on the "BIM Management" page',
    'نسخ على نفس المستند': 'revisions of the same document',
    'الرد وإعادة التقديم': 'Reply & Resubmit',
    'موجه إلى': 'Directed to',
    'تفاصيل العرض / الطلب': 'Offer / Request Details',
    'اشرح العرض البديل أو الطلب مع أثره الفني والمالي...': 'Explain the alternative offer or request and its technical and financial impact...',
    'طلبات العروض RFP': 'RFPs',
    'النتيجة': 'Result',
    'كل الحالات': 'All Statuses',
    'قيد الإجراء': 'In Progress',
    'معتمد / مغلق': 'Approved / Closed',
    'مرفوض / راسب': 'Rejected / Failed',
    'RESEND_API_KEY أو SENDGRID_API_KEY + EMAIL_FROM': 'RESEND_API_KEY or SENDGRID_API_KEY + EMAIL_FROM',

    // ============ الأرشيف المركزي: أسماء أنواع المستندات ============
    'مخطط تنفيذي': 'Shop Drawing',
    'اعتماد مواد': 'Material Approval',
    'جدول زمني': 'Schedule',
    'طلب استلام': 'Inspection Request',
    'أمر تغيير': 'Change Order',
    'مستخلص': 'Payment Certificate',
    'أسلوب تنفيذ/ITP': 'Method Statement/ITP',
    'مطالبة/EOT': 'Claim/EOT',
    'هندسة قيمية': 'Value Engineering',
    'استفسار RFI': 'RFI Inquiry',
    'عدم مطابقة': 'Non-Conformance',
    'تعليمات موقعية': 'Site Instruction',
    'ملاحظة تسليم': 'Handover Snag',
    'سلامة': 'Safety',
    'اختبار مواد': 'Material Test',
    'محضر اجتماع': 'Meeting Minutes',
    'خطاب': 'Letter',
    'تقرير يومي': 'Daily Report',
    'تقرير أسبوعي': 'Weekly Report',
    'تقرير شهري': 'Monthly Report',
    'مخطط مشروع': 'Project Drawing',
    'طلب عرض RFP': 'RFP',
    'نموذج BIM': 'BIM Model',
    'وثيقة BIM': 'BIM Document',
    'ضمان': 'Warranty',
    'تقرير حادث': 'Incident Report',
    'ملف مرفوع': 'Uploaded File',

    // ============ الأرشيف المركزي: تفاصيل وقائمة ============
    'التاريخ: ': 'Date: ',
    'الجهة: ': 'Party: ',
    'تحميل المرفق': 'Download Attachment',
    'فتح الملف': 'Open File',
    'فتح المخطط': 'Open Drawing',
    'ترميز': 'annotation(s)',
    'أرشيف المستندات': 'Document Archive',
    'كل مستند مُكوَّد بصيغة BSR-المشروع-النوع-السنة-التسلسل — ': 'Every document is coded as BSR-Project-Type-Year-Sequence — ',
    'مستند مؤرشف': 'archived document(s)',
    'بحث بالكود (BSR-...) أو المرجع أو العنوان أو الجهة...': 'Search by code (BSR-...), reference, title, or party...',
    'كل الأنواع': 'All Types',
    'كل السنوات': 'All Years',
    'كود المستند': 'Document Code',
    'فتح': 'Open',
    'يعرض أول 400 نتيجة — ضيّق البحث للوصول لبقية المستندات': 'Showing the first 400 results — narrow your search to see the rest of the documents',
    'لا مستندات مطابقة للبحث': 'No documents match your search',

    // ============ خط أنابيب اعتماد الكميات (المرحلة ٢ — اعتماد الاستشاري) ============
    'اعتماد كمية منفَّذة بدليل موثَّق هو ما يُحرِّك نسبة الإنجاز وسطوع المخططات': "Approving an executed quantity with documented evidence is what drives the progress % and drawing brightness",
    'بانتظار الاعتماد': 'Awaiting approval',
    'اعتماد كمية منفَّذة': 'Approve Executed Quantity',
    'المنفَّذ غير المعتمَد بعد (حسب النظام):': "Executed but not yet approved (per system):",
    'الكمية المذكورة في مستند الاستلام الموقَّع': 'Quantity stated on the signed receipt',
    'الكمية المُعتمَدة الآن': 'Quantity being approved now',
    'تنبيه: الكمية في النظام': 'Warning: the system quantity',
    'والموقَّعة': 'and the signed quantity',
    'والمُعتمَدة الآن': 'and the quantity being approved now',
    'غير متطابقة — تحقَّق قبل المتابعة (لا يمنع الاعتماد، لكن وثِّق السبب في الملاحظة).': "don't match — check before proceeding (this doesn't block approval, but document the reason in the note).",
    'اسم المهندس/الاستشاري': "Engineer/consultant's name",
    'رقم المرجع/الإيصال (اختياري)': 'Reference/receipt number (optional)',
    'مستند الاستلام الموقَّع': 'Signed receipt document',
    'أدخل كمية صحيحة أكبر من صفر': 'Enter a valid quantity greater than zero',
    'إرفاق مستند استلام موقَّع إلزامي قبل اعتماد أي كمية': 'Attaching a signed receipt document is mandatory before approving any quantity',
    'اعتُمدت الكمية — انعكس ذلك على سطوع المخططات': 'Quantity approved — reflected in the drawing brightness',
    'الكمية:': 'Quantity:',
    'المعتمَد والمنفَّذ حالياً:': 'Currently approved & executed:',
    'يتجاوز ما اعتمده الاستشاري وتم تنفيذه فعلياً — سيُرفض الاعتماد': "Exceeds what the consultant has approved and what's actually been executed — approval will be rejected",
    'الحد الأقصى القابل للمطالبة به الآن:': 'Maximum claimable right now:',
    'لا يوجد إنجاز معتمَد لهذا البند بعد': 'No approved progress on this item yet',
    'المطلوب': 'Requested',
    'يتجاوز ما اعتمده الاستشاري وتم تنفيذه فعلياً': "exceeds what the consultant has approved and what's actually been executed",

    // ============ صفحة كاملة لرفع المستخلص — قائمة بنود قابلة للبحث والاختيار المباشر ============
    'المشروع: ': 'Project: ',
    'ابحث، اضغط «+ إضافة» على البند، ثم أدخل النسبة الجديدة': 'Search, click "+ Add" on the item, then enter the new percentage',
    'ابحث بالكود أو الوصف أو الدور...': 'Search by code, description, or floor...',
    '% الحالي': 'Current %',
    'الحد الأقصى': 'Max',
    'لا بنود كميات في هذا المشروع بعد': 'No BOQ items in this project yet',
    'لا بنود مطابقة للبحث': 'No items match your search',
    'إضافة': 'Add',
    'يتجاوز الحد الأقصى': 'Exceeds the maximum'
  });

  const APPROVAL_TABS = [
    { col: 'shopDrawings', name: I18n.t('المخططات التنفيذية'), icon: '📐' },
    { col: 'scheduleSubmittals', name: I18n.t('الجداول الزمنية'), icon: '🗓️' },
    { col: 'materials', name: I18n.t('المواد والداتا شيت'), icon: '🧱' },
    { col: 'wirs', name: I18n.t('طلبات الاستلام'), icon: '✅' },
    { col: 'changeOrders', name: I18n.t('أوامر التغيير'), icon: '🔁' },
    { col: 'payments', name: I18n.t('المستخلصات'), icon: '💰' }
  ];

  function contractorName(ctx, id) {
    const c = ctx.S.contractors.find(function (x) { return x.id === id; });
    return c ? c.name : id || '—';
  }

  // ============ صفحة اعتمادات الاستشاري ============
  const apprState = { tab: 'shopDrawings' };

  // وسم التوصية الداخلية للعرض
  function recLabelUi(rec) {
    return rec === 'approve' ? '✅ ' + I18n.t('يوصي بالاعتماد')
      : rec === 'approve_notes' ? '📝 ' + I18n.t('اعتماد مع ملاحظات')
      : '↩ ' + I18n.t('يوصي بالإرجاع');
  }
  // سطر حالة التوجيه/التوصية الداخلية (يظهر لفريق الاستشاري فقط — الخادم يحجبه عن المقاول)
  function routingInfo(ctx, it) {
    let h = '';
    if (it.assignedToName) {
      const d = it.assignedDiscipline ? discOf(ctx, it.assignedDiscipline) : null;
      h += '<div class="small" style="color:var(--accent2)">🧭 ' + I18n.t('موجّه إلى ') + esc(it.assignedToName) + (d ? ' · ' + d.icon + ' ' + esc(I18n.t(d.name)) : '') + '</div>';
    }
    if (it.internalReview) {
      h += '<div class="small muted">🧪 ' + recLabelUi(it.internalReview.recommendation) + ' — ' + esc(it.internalReview.by) + (it.internalReview.notes ? ' · ' + esc(it.internalReview.notes) : '') + '</div>';
    }
    return h;
  }

  function renderApprovals(el, ctx) {
    const tab = apprState.tab;
    const internal = VS.isInternalMember(ctx.U);
    const canAssign = !internal && ['consultant', 'project_manager', 'admin'].indexOf(ctx.U.role) !== -1;
    const items = (ctx.S[tab] || []).slice().sort(function (a, b) {
      return (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1);
    });

    el.innerHTML =
      '<div class="tabs">' + APPROVAL_TABS.map(function (t) {
        const pending = (ctx.S[t.col] || []).filter(function (x) { return x.status === 'pending'; }).length;
        return '<div class="tab ' + (tab === t.col ? 'active' : '') + '" data-atab="' + t.col + '">' + t.icon + ' ' + I18n.t(t.name) +
          (pending ? '<span class="n">' + pending + '</span>' : '') + '</div>';
      }).join('') + '</div>' +

      '<div class="card"><h3>' + (APPROVAL_TABS.find(function (t) { return t.col === tab; }) || {}).icon + ' ' +
      esc(I18n.t((APPROVAL_TABS.find(function (t) { return t.col === tab; }) || {}).name)) +
      ' <span class="hint">' + I18n.t('القرار يُوقَّع إلكترونياً باسم الاستشاري ويُشعَر به المقاول') + '</span></h3>' +
      (items.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
        '<th>' + I18n.t('المرجع') + '</th><th>' + I18n.t('العنوان') + '</th><th>' + I18n.t('المقاول') + '</th>' +
        (tab === 'changeOrders' ? '<th>' + I18n.t('القيمة / الأيام') + '</th>' : '') +
        (tab === 'payments' ? '<th>' + I18n.t('القيمة') + '</th>' : '') +
        '<th>' + I18n.t('التاريخ') + '</th><th>' + I18n.t('الحالة') + '</th><th>' + I18n.t('الملاحظات / التوقيع') + '</th><th></th></tr></thead><tbody>' +
        items.map(function (it) {
          return '<tr>' +
            '<td class="num small"><b>' + esc(it.ref) + '</b>' +
            (it.docCode ? '<div class="muted" style="font-size:10px;color:var(--accent2)">' + esc(it.docCode) + '</div>' : '') +
            (it.file ? '<br><span class="muted">📎 ' + VS.att(it.file) + '</span>' : '') + '</td>' +
            '<td>' + esc(it.title) + (it.location ? '<div class="small muted">' + I18n.t('الموقع: ') + esc(VS.floorName(ctx, it.location)) + '</div>' : '') + '</td>' +
            '<td class="small">' + esc(contractorName(ctx, it.contractorId)) + '</td>' +
            (tab === 'changeOrders' ? '<td>' + money(it.amount) + '<div class="small muted num">+' + (it.days || 0) + I18n.t(' يوم') + '</div></td>' : '') +
            (tab === 'payments' ? '<td>' + money(it.amount) + '</td>' : '') +
            '<td class="small muted num">' + esc(it.date) + '</td>' +
            '<td>' + pill(it.status) + '</td>' +
            '<td class="small" style="max-width:220px">' + (it.notes ? esc(it.notes) : '<span class="muted">—</span>') +
            (it.signature ? '<div class="sig">✍️ ' + esc(it.signature) + ' · ' + esc(it.signDate) + '</div>' : '') +
            routingInfo(ctx, it) + '</td>' +
            '<td><div class="flex" style="gap:6px;flex-wrap:wrap">' + window.DrawingViewer.btn(it) +
            (it.status === 'pending' && canAssign ? '<button class="btn ghost sm" data-assign="' + it.id + '">🧭 ' + I18n.t('توجيه') + '</button>' : '') +
            (it.status === 'pending' && internal ? '<button class="btn sm" data-irev="' + it.id + '">🧪 ' + I18n.t('توصية الفريق') + '</button>' : '') +
            (it.status === 'pending' && !internal ? '<button class="btn sm" data-review="' + it.id + '">' + I18n.t('مراجعة وقرار') + '</button>' : '') +
            (VS.canManage(ctx) && !internal ? '<button class="btn ghost sm" data-arv-edit="' + it.id + '">✏️</button>' : '') +
            (VS.canDelete(ctx, tab) && !internal ? '<button class="btn danger sm" data-arv-del="' + it.id + '">🗑️</button>' : '') +
            '</div></td>' +
            '</tr>';
        }).join('') + '</tbody></table></div>'
        : '<div class="empty"><div class="e-ico">📭</div>' + I18n.t('لا توجد طلبات في هذا القسم') + '</div>') +
      '</div>';

    el.querySelectorAll('[data-atab]').forEach(function (t) {
      t.addEventListener('click', function () { apprState.tab = t.getAttribute('data-atab'); renderApprovals(el, ctx); });
    });
    el.querySelectorAll('[data-review]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-review'); });
        openReviewModal(ctx, tab, it);
      });
    });
    el.querySelectorAll('[data-assign]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-assign'); });
        openAssignModal(ctx, tab, it);
      });
    });
    el.querySelectorAll('[data-irev]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-irev'); });
        openInternalReviewModal(ctx, tab, it);
      });
    });
    // فتح المخطط للترميز والاعتماد/الإرجاع من داخل العارض
    el.querySelectorAll('[data-dview]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-dview'); });
        window.DrawingViewer.open(ctx, tab, it, { canEdit: true, canReview: it.status === 'pending' });
      });
    });
    el.querySelectorAll('[data-arv-edit]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-arv-edit'); });
        const fields = [{ key: 'title', label: I18n.t('عنوان الطلب'), type: 'text' }];
        if ('amount' in it) fields.push({ key: 'amount', label: I18n.t('القيمة (ر.س)'), type: 'number' });
        if ('days' in it) fields.push({ key: 'days', label: I18n.t('الأيام الإضافية'), type: 'number' });
        fields.push({ key: 'notes', label: I18n.t('ملاحظات'), type: 'textarea' });
        VS.openGenericEdit({ ctx: ctx, title: I18n.t('تعديل الطلب'), collection: tab, id: it.id, item: it, fields: fields });
      });
    });
    el.querySelectorAll('[data-arv-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-arv-del'); });
        VS.genericDelete(ctx, tab, it.id, it.title);
      });
    });
  }

  /** بطاقة المرفق داخل نافذة المراجعة: معاينة صورة أو رابط فتح المستند، أو تنويه إن لم يكن هناك ملف مرفوع فعلياً */
  function attachmentBlock(f) {
    if (!f) return '';
    const hasUrl = typeof f === 'object' && f.url;
    const name = hasUrl ? f.name : (typeof f === 'string' ? f : (f.name || ''));
    const isImage = hasUrl && /^image\//.test(f.mime || '');
    return '<div class="card" style="padding:12px 16px;margin-bottom:14px">' +
      '<div class="flex" style="justify-content:space-between;gap:12px;flex-wrap:wrap">' +
      '<div class="flex" style="gap:10px"><span style="font-size:20px">📎</span>' +
      '<div><div class="small" style="font-weight:700">' + esc(name) + '</div>' +
      (hasUrl ? '' : '<div class="small muted">' + I18n.t('لا يوجد ملف مرفوع فعلياً (بيانات تجريبية)') + '</div>') +
      '</div></div>' +
      (hasUrl ? '<a class="btn sm" href="' + esc(f.url) + '" target="_blank" rel="noopener">' + I18n.t('👁 فتح المستند') + '</a>' : '') +
      '</div>' +
      (isImage ? '<a href="' + esc(f.url) + '" target="_blank" rel="noopener"><img src="' + esc(f.url) + '" alt="' + esc(name) + '" style="max-width:100%;max-height:220px;border-radius:10px;margin-top:12px;display:block"></a>' : '') +
      '</div>';
  }

  /** ============ مناقشة/ردود داخل التطبيق (بديل البريد ثنائي الاتجاه) ============
   * كل عنصر اعتماد له نقاش خاص به (تعليقات) بين المقاول والاستشاري — رد أي طرف
   * يُرسل إشعار بريد تلقائي للطرف الآخر (server.js: notifyOnCreate). */
  function commentsFor(ctx, collection, itemId) {
    return (ctx.S.comments || []).filter(function (c) { return c.collection === collection && c.itemId === itemId; });
  }

  function threadInnerHtml(ctx, collection, it) {
    const list = commentsFor(ctx, collection, it.id);
    return '<b class="small">' + I18n.t('💬 المناقشة') + (list.length ? ' (' + list.length + ')' : '') + '</b>' +
      '<div class="mt" style="max-height:200px;overflow-y:auto">' +
      (list.length ? list.map(function (c) {
        return '<div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px dashed var(--border)">' +
          '<div class="small" style="font-weight:700">' + esc(c.byName) +
          ' <span class="muted" style="font-weight:400">· ' + esc(c.date) + '</span></div>' +
          '<div class="small" style="margin-top:3px;white-space:pre-wrap">' + esc(c.text) + '</div></div>';
      }).join('') : '<div class="small muted">' + I18n.t('لا توجد ردود بعد') + '</div>') +
      '</div>' +
      '<textarea class="inp mt" id="th-text" rows="2" placeholder="' + I18n.t('اكتب رداً...') + '"></textarea>' +
      '<button class="btn sm mt" id="th-send">' + I18n.t('إرسال الرد') + '</button>';
  }

  /** يرسم صندوق المناقشة ويربط زر الإرسال — يعيد رسم نفسه بعد كل رد بلا إغلاق النافذة */
  function mountThread(container, ctx, collection, it) {
    const box = container.querySelector('#thread-box');
    if (!box) return;
    box.innerHTML = threadInnerHtml(ctx, collection, it);
    box.querySelector('#th-send').addEventListener('click', async function () {
      const ta = box.querySelector('#th-text');
      const text = ta.value.trim();
      if (!text) { toast(I18n.t('اكتب نص الرد أولاً'), true); return; }
      const btn = box.querySelector('#th-send');
      btn.disabled = true;
      try {
        await Api.create('comments', { collection: collection, itemId: it.id, text: text });
        await ctx.refreshSilent();
        mountThread(container, ctx, collection, it);
        toast(I18n.t('✅ تم إرسال الرد'));
      } catch (e) { toast(e.message, true); btn.disabled = false; }
    });
  }

  /** نافذة مناقشة مستقلة (تُستخدم من جهة المقاول على طلباته) */
  function openThreadModal(ctx, collection, it) {
    const m = modal(
      '<h3>' + esc(it.title) + '</h3>' +
      '<div class="m-sub">' + esc(it.ref) + '</div>' +
      attachmentBlock(it.file) +
      '<div class="card" id="thread-box" style="padding:12px 16px"></div>' +
      '<div class="m-actions"><button class="btn mutedb" id="th-close">' + I18n.t('إغلاق') + '</button></div>'
    );
    m.querySelector('#th-close').addEventListener('click', function () { m.remove(); });
    mountThread(m, ctx, collection, it);
  }

  function openReviewModal(ctx, collection, it) {
    const isPayment = collection === 'payments';
    const m = modal(
      '<h3>' + I18n.t('مراجعة: ') + esc(it.title) + '</h3>' +
      '<div class="m-sub">' + esc(it.ref) + ' · ' + esc(contractorName(ctx, it.contractorId)) +
      (it.amount ? I18n.t(' · القيمة ') + money(it.amount) : '') + '</div>' +
      attachmentBlock(it.file) +
      (isPayment && (it.lines || []).length ?
        '<div class="card" style="padding:12px;margin-bottom:10px"><b class="small">' + I18n.t('بنود جدول الكميات في هذا المستخلص:') + '</b>' +
        it.lines.map(function (l) {
          const bq = ctx.S.boqItems.find(function (b) { return b.id === l.boqItemId; });
          // سياق كمّي للمراجع: الكمية الإجمالية والمعتمَد والمنفَّذ فعلياً حالياً لهذا البند — كان
          // المراجع يرى النسبة المطلوبة فقط بلا أي سياق عن سقف "المعتمَد والمنفَّذ" المسموح بالمطالبة به
          const ceiling = bq ? Math.min(Number(bq.approvedQty) || 0, Number(bq.executedQty) || 0) : 0;
          const ceilingPct = bq && bq.qty ? Math.round(ceiling / bq.qty * 1000) / 10 : 0;
          const overCeiling = bq && l.progress > ceilingPct + 1e-6;
          return '<div class="small muted" style="margin-top:6px">• ' + (bq ? esc(bq.description) + ' (' + esc(bq.floor) + ')' : l.boqItemId) + I18n.t(' ← إنجاز ') +
            '<b class="num" style="color:var(--ok)">' + l.progress + '%</b>' +
            (bq ? ' <span class="small muted">(' + I18n.t('الكمية:') + ' ' + bq.qty + ' ' + esc(I18n.t(bq.unit)) + ' · ' + I18n.t('المعتمَد والمنفَّذ حالياً:') + ' ' + ceilingPct + '%)</span>' : '') +
            (overCeiling ? '<div style="color:var(--danger)">⚠ ' + I18n.t('يتجاوز ما اعتمده الاستشاري وتم تنفيذه فعلياً — سيُرفض الاعتماد') + '</div>' : '') +
            '</div>';
        }).join('') +
        '<div class="small mt" style="color:var(--accent2)">' + I18n.t('💡 عند الاعتماد ستتحدث نسب هذه البنود تلقائياً وتتحول مناطقها في المخططات من داكنة إلى ساطعة.') + '</div></div>' : '') +
      '<div class="card" id="thread-box" style="padding:12px 16px;margin-bottom:14px"></div>' +
      '<label class="fl">' + I18n.t('القرار') + '</label>' +
      '<select class="inp" id="rv-status">' +
      '<option value="approved">' + I18n.t('✅ اعتماد') + '</option>' +
      '<option value="approved_notes">' + I18n.t('📝 اعتماد مع ملاحظات') + '</option>' +
      '<option value="rejected">' + I18n.t('❌ رفض وإرجاع للمقاول') + '</option></select>' +
      '<label class="fl">' + I18n.t('الملاحظات') + '</label><textarea class="inp" id="rv-notes" placeholder="' + I18n.t('اكتب ملاحظاتك للمقاول...') + '"></textarea>' +
      '<label class="fl flex" style="cursor:pointer"><input type="checkbox" id="rv-sign" checked> ' + I18n.t('توقيع إلكتروني باسم: ') + '<b style="color:var(--accent2)">' + esc(ctx.U.name) + '</b></label>' +
      '<div class="m-actions"><button class="btn" id="rv-ok">' + I18n.t('تأكيد القرار') + '</button><button class="btn mutedb" id="rv-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    mountThread(m, ctx, collection, it);
    m.querySelector('#rv-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#rv-ok').addEventListener('click', async function () {
      if (!m.querySelector('#rv-sign').checked) { toast(I18n.t('يلزم التوقيع الإلكتروني لتأكيد القرار'), true); return; }
      try {
        await Api.review({
          collection: collection, id: it.id,
          status: m.querySelector('#rv-status').value,
          notes: m.querySelector('#rv-notes').value
        });
        m.remove();
        toast(I18n.t('✅ تم تسجيل القرار وتوقيعه وإشعار المقاول'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  /** توجيه داخلي: مدير مشروع الاستشاري يُسند التقديم لمهندس التخصص المختص داخل فريقه */
  function openAssignModal(ctx, collection, it) {
    const engineers = (ctx.S.users || []).filter(function (u) {
      return u.role === 'consultant' && VS.INTERNAL_ORG_ROLES.indexOf(u.orgRole) !== -1;
    });
    if (!engineers.length) {
      toast(I18n.t('لا يوجد مهندسون في فريقك بعد — أضِفهم من «فريق العمل»'), true);
      return;
    }
    const m = modal(
      '<h3>🧭 ' + I18n.t('توجيه داخلي للمراجعة الفنية') + '</h3>' +
      '<div class="m-sub">' + esc(it.ref || '') + ' · ' + esc(it.title || '') + '</div>' +
      '<div class="small muted" style="margin:6px 0 10px">' + I18n.t('يُراجع المهندس التقديم فنياً ويعطي توصيته لك — لا يصل المقاول. القرار النهائي يبقى بيدك.') + '</div>' +
      '<label class="fl">' + I18n.t('المهندس المختص') + '</label><select class="inp" id="as-eng">' +
      engineers.map(function (u) {
        const d = u.discipline ? discOf(ctx, u.discipline) : null;
        return '<option value="' + u.id + '">' + esc(u.name) + (d ? ' — ' + d.icon + ' ' + esc(I18n.t(d.name)) : '') + '</option>';
      }).join('') + '</select>' +
      '<div class="m-actions"><button class="btn" id="as-ok">' + I18n.t('توجيه') + '</button><button class="btn mutedb" id="as-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    m.querySelector('#as-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#as-ok').addEventListener('click', async function () {
      const engId = m.querySelector('#as-eng').value;
      const eng = engineers.find(function (u) { return u.id === engId; });
      try {
        await Api.assignSubmittal({ collection: collection, id: it.id, assignedTo: engId, discipline: eng && eng.discipline });
        m.remove();
        toast('✅ ' + I18n.t('تم التوجيه وإشعار المهندس'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  /** توصية داخلية: مهندس التخصص يسجّل توصيته لمدير المشروع (لا تصل الطرف الآخر) */
  function openInternalReviewModal(ctx, collection, it) {
    const m = modal(
      '<h3>🧪 ' + I18n.t('توصية فنية للفريق') + '</h3>' +
      '<div class="m-sub">' + esc(it.ref || '') + ' · ' + esc(it.title || '') + '</div>' +
      '<div class="small muted" style="margin:6px 0 10px">' + I18n.t('توصيتك تصل مدير المشروع فقط — هو من يصدر القرار الرسمي للمقاول. لا ترسل شيئاً خارجياً مباشرةً.') + '</div>' +
      attachmentBlock(it.file) +
      '<label class="fl">' + I18n.t('التوصية') + '</label><select class="inp" id="ir-rec">' +
      '<option value="approve">✅ ' + I18n.t('يوصى بالاعتماد') + '</option>' +
      '<option value="approve_notes">📝 ' + I18n.t('اعتماد مع ملاحظات') + '</option>' +
      '<option value="reject">↩ ' + I18n.t('يوصى بالإرجاع للمقاول') + '</option></select>' +
      '<label class="fl">' + I18n.t('ملاحظات فنية') + '</label><textarea class="inp" id="ir-notes" placeholder="' + I18n.t('اكتب ملاحظاتك الفنية لمدير المشروع...') + '"></textarea>' +
      '<div class="m-actions"><button class="btn" id="ir-ok">' + I18n.t('إرسال التوصية للمدير') + '</button><button class="btn mutedb" id="ir-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    m.querySelector('#ir-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#ir-ok').addEventListener('click', async function () {
      try {
        await Api.internalReview({ collection: collection, id: it.id, recommendation: m.querySelector('#ir-rec').value, notes: m.querySelector('#ir-notes').value });
        m.remove();
        toast('✅ ' + I18n.t('سُجّلت توصيتك وأُشعر مدير المشروع'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  // ============ إدارة المقاولين (الاستشاري) ============
  function renderManageContractors(el, ctx) {
    const sums = VS.summarize(ctx);
    el.innerHTML =
      '<div class="grid" style="grid-template-columns:1.4fr 1fr">' +
      '<div class="card"><h3>👷 ' + I18n.t('مقاولو المشروع') + '</h3><div class="tbl-wrap"><table class="tbl"><thead><tr>' +
      '<th>' + I18n.t('المقاول') + '</th><th>' + I18n.t('التخصص') + '</th><th>' + I18n.t('قيمة العقد') + '</th><th>' + I18n.t('المدة') + '</th><th>' + I18n.t('الإنجاز') + '</th><th>' + I18n.t('حساب الدخول') + '</th><th>' + I18n.t('إجراءات') + '</th></tr></thead><tbody>' +
      sums.map(function (s) {
        const d = discOf(ctx, s.type);
        const acc = (ctx.S.users || []).find(function (u) { return u.contractorId === s.id; });
        return '<tr><td><b>' + esc(s.name) + '</b></td>' +
          '<td>' + d.icon + ' ' + esc(I18n.t(d.name)) + '</td>' +
          '<td>' + money(s.contractValue) + '</td>' +
          '<td class="small muted num">' + esc(s.startDate) + '<br>' + esc(s.endDate) + '</td>' +
          '<td><b class="num">' + s.progress + '%</b></td>' +
          '<td class="small">' + (acc ? '👤 <b class="num">' + esc(acc.username) + '</b>' : '<span class="muted">' + I18n.t('بلا حساب') + '</span>') + '</td>' +
          '<td class="flex" style="gap:4px;flex-wrap:nowrap">' +
          '<button class="btn ghost sm" data-edit-c="' + esc(s.id) + '">✏️ ' + I18n.t('تعديل') + '</button>' +
          (['admin', 'consultant', 'project_manager'].indexOf(ctx.U.role) !== -1 ? '<button class="btn danger sm" data-del-c="' + esc(s.id) + '">🗑️ ' + I18n.t('حذف') + '</button>' : '') +
          '</td></tr>';
      }).join('') + '</tbody></table></div></div>' +

      '<div class="card"><h3>➕ ' + I18n.t('إضافة مقاول جديد') + '</h3>' +
      '<label class="fl">' + I18n.t('المشروع') + '</label><select class="inp" id="nc-project">' +
      (ctx.Sall.projects || ctx.S.projects).map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === ctx.projectId ? ' selected' : '') + '>🏗️ ' + esc(p.name) + '</option>'; }).join('') + '</select>' +
      '<label class="fl">' + I18n.t('اسم المقاول') + '</label><input class="inp" id="nc-name" placeholder="' + I18n.t('شركة ...') + '">' +
      '<label class="fl">' + I18n.t('التخصص') + '</label><select class="inp" id="nc-type">' +
      ctx.S.projects[0].disciplines.map(function (d) { return '<option value="' + d.id + '">' + d.icon + ' ' + esc(I18n.t(d.name)) + '</option>'; }).join('') + '</select>' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('قيمة العقد (ر.س)') + '</label><input class="inp num" id="nc-value" type="number" placeholder="1000000"></div>' +
      '<div><label class="fl">' + I18n.t('الجوال') + '</label><input class="inp num" id="nc-phone" placeholder="05xxxxxxxx"></div></div>' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('تاريخ البدء') + '</label><input class="inp" id="nc-start" type="date"></div>' +
      '<div><label class="fl">' + I18n.t('تاريخ الانتهاء') + '</label><input class="inp" id="nc-end" type="date"></div></div>' +
      '<label class="fl">' + I18n.t('اسم مستخدم للمقاول (لإنشاء حساب دخول)') + '</label><input class="inp" id="nc-user" placeholder="cont-name">' +
      '<label class="fl">' + I18n.t('البريد الإلكتروني (لإشعارات الطلبات والردود)') + '</label><input class="inp" id="nc-email" type="email" placeholder="name@example.com" dir="ltr">' +
      '<label class="fl">' + I18n.t('كلمة المرور (اتركها فارغة للتوليد التلقائي)') + '</label><input class="inp" id="nc-pass" placeholder="••••••••">' +
      '<div class="m-actions"><button class="btn block" id="nc-save">' + I18n.t('حفظ المقاول وإنشاء الحساب') + '</button></div>' +
      '</div></div>';

    el.querySelector('#nc-save').addEventListener('click', async function () {
      const name = el.querySelector('#nc-name').value.trim();
      if (!name) { toast(I18n.t('أدخل اسم المقاول'), true); return; }
      try {
        const res = await Api.addContractor({
          name: name, type: el.querySelector('#nc-type').value,
          projectId: el.querySelector('#nc-project').value,
          contractValue: el.querySelector('#nc-value').value,
          phone: el.querySelector('#nc-phone').value,
          startDate: el.querySelector('#nc-start').value, endDate: el.querySelector('#nc-end').value,
          username: el.querySelector('#nc-user').value.trim() || null,
          email: el.querySelector('#nc-email').value.trim() || null,
          password: el.querySelector('#nc-pass').value || null
        });
        if (res.account) {
          modal('<h3>✅ ' + I18n.t('تم إنشاء المقاول وحسابه') + '</h3><div class="m-sub">' + I18n.t('سلّم هذه البيانات للمقاول للدخول على صفحة المشروع:') + '</div>' +
            '<div class="card" style="padding:16px"><div>' + I18n.t('👤 اسم المستخدم: ') + '<b class="num">' + esc(res.account.username) + '</b></div>' +
            '<div class="mt">' + I18n.t('🔑 كلمة المرور: ') + '<b class="num">' + esc(res.account.password) + '</b></div></div>' +
            '<div class="m-actions"><button class="btn" data-close-modal="1">' + I18n.t('تم') + '</button></div>');
        } else toast(I18n.t('✅ تمت إضافة المقاول'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });

    el.querySelectorAll('[data-edit-c]').forEach(function (b) {
      b.addEventListener('click', function () { openEditContractor(ctx, b.getAttribute('data-edit-c')); });
    });
    el.querySelectorAll('[data-del-c]').forEach(function (b) {
      b.addEventListener('click', async function () {
        const id = b.getAttribute('data-del-c');
        const c = ctx.S.contractors.find(function (x) { return x.id === id; });
        if (!confirm(I18n.t('سيُحذف المقاول نهائياً مع بنود جدول كمياته وحساب دخوله — هل أنت متأكد؟') + (c ? ' (' + c.name + ')' : ''))) return;
        try {
          await Api.deleteContractor(id);
          toast('✅ ' + I18n.t('تم حذف المقاول'));
          ctx.refresh();
        } catch (e) { toast(e.message, true); }
      });
    });
  }

  /** تعديل بيانات مقاول قائم */
  function openEditContractor(ctx, id) {
    const c = ctx.S.contractors.find(function (x) { return x.id === id; });
    if (!c) return;
    const m = modal(
      '<h3>✏️ ' + I18n.t('تعديل بيانات المقاول') + '</h3>' +
      '<label class="fl">' + I18n.t('اسم المقاول') + '</label><input class="inp" id="ec-name" value="' + esc(c.name) + '">' +
      '<label class="fl">' + I18n.t('التخصص') + '</label><select class="inp" id="ec-type">' +
      ctx.S.projects[0].disciplines.map(function (d) { return '<option value="' + d.id + '"' + (d.id === c.type ? ' selected' : '') + '>' + d.icon + ' ' + esc(I18n.t(d.name)) + '</option>'; }).join('') + '</select>' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('قيمة العقد (ر.س)') + '</label><input class="inp num" id="ec-value" type="number" value="' + (Number(c.contractValue) || 0) + '"></div>' +
      '<div><label class="fl">' + I18n.t('الجوال') + '</label><input class="inp num" id="ec-phone" value="' + esc(c.phone || '') + '"></div></div>' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('تاريخ البدء') + '</label><input class="inp" id="ec-start" type="date" value="' + esc(c.startDate || '') + '"></div>' +
      '<div><label class="fl">' + I18n.t('تاريخ الانتهاء') + '</label><input class="inp" id="ec-end" type="date" value="' + esc(c.endDate || '') + '"></div></div>' +
      '<div class="m-actions"><button class="btn" id="ec-save">' + I18n.t('حفظ التعديلات') + '</button><button class="btn mutedb" id="ec-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    m.querySelector('#ec-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#ec-save').addEventListener('click', async function () {
      const name = m.querySelector('#ec-name').value.trim();
      if (!name) { toast(I18n.t('أدخل اسم المقاول'), true); return; }
      try {
        await Api.update('contractors', id, {
          name: name, type: m.querySelector('#ec-type').value,
          contractValue: Number(m.querySelector('#ec-value').value) || 0,
          phone: m.querySelector('#ec-phone').value,
          startDate: m.querySelector('#ec-start').value, endDate: m.querySelector('#ec-end').value
        });
        m.remove();
        toast('✅ ' + I18n.t('تم حفظ التعديلات'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  // ============ جدول الكميات (الاستشاري) ============
  const boqState = { contractor: 'all' };

  function renderBoq(el, ctx) {
    const canEdit = ['consultant', 'project_manager', 'admin'].indexOf(ctx.U.role) !== -1;
    const items = ctx.S.boqItems.filter(function (b) {
      return boqState.contractor === 'all' || b.contractorId === boqState.contractor;
    });
    const total = items.reduce(function (a, b) { return a + b.qty * b.unitPrice; }, 0);
    const earned = items.reduce(function (a, b) { return a + b.qty * b.unitPrice * b.progress / 100; }, 0);

    const boqFiles = (ctx.S.files || []).filter(function (f) { return f.category === 'جداول الكميات BOQ'; });
    const baselinePanel = (window.ViewsExtra && window.ViewsExtra.baselineReviewHtml) ? window.ViewsExtra.baselineReviewHtml(ctx, 'boqSubmittals') : '';
    el.innerHTML =
      baselinePanel +
      '<div class="card"><div class="flex" style="justify-content:space-between;flex-wrap:wrap">' +
      '<h3 style="margin:0">' + I18n.t('📊 جدول الكميات BOQ ') + '<span class="hint">' + I18n.t('اعتماد كمية منفَّذة بدليل موثَّق هو ما يُحرِّك نسبة الإنجاز وسطوع المخططات') + '</span></h3>' +
      (canEdit ? '<div class="flex"><input class="inp" id="bq-file" type="file" accept=".xlsx,.xls,.csv,.pdf" style="max-width:220px">' +
        '<button class="btn sm" id="bq-upload">⬆ ' + I18n.t('رفع جدول كميات') + '</button></div>' : '') + '</div>' +
      (boqFiles.length ? '<div class="small muted mb">📎 ' + I18n.t('جداول مرفوعة: ') + boqFiles.map(function (f) { return (f.url ? '<a href="' + esc(f.url) + '" target="_blank">' + esc(f.name) + '</a>' : esc(f.name)) + ' <span class="muted num">(' + esc(f.docCode || '') + ')</span>'; }).join(' · ') + '</div>' : '') +
      '<div class="flex mb"><select class="inp" id="bq-filter" style="max-width:320px"><option value="all">' + I18n.t('كل المقاولين') + '</option>' +
      ctx.S.contractors.map(function (c) { return '<option value="' + c.id + '"' + (boqState.contractor === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
      '</select>' +
      '<span class="pill p-info">' + I18n.t('القيمة: ') + money(Math.round(total)) + '</span>' +
      '<span class="pill p-ok">' + I18n.t('المنفذ: ') + money(Math.round(earned)) + ' (' + (total ? Math.round(earned / total * 100) : 0) + '%)</span></div>' +
      '<div class="tbl-wrap" style="max-height:60vh;overflow-y:auto"><table class="tbl"><thead><tr>' +
      '<th>' + I18n.t('الكود') + '</th><th>' + I18n.t('البند') + '</th><th>' + I18n.t('الدور') + '</th><th>' + I18n.t('الوحدة') + '</th><th>' + I18n.t('الكمية') + '</th><th>' + I18n.t('سعر الوحدة') + '</th><th>' + I18n.t('الإجمالي') + '</th><th style="min-width:160px">' + I18n.t('نسبة الإنجاز') + '</th><th>' + I18n.t('بانتظار الاعتماد') + '</th>' + (canEdit ? '<th></th>' : '') + '</tr></thead><tbody>' +
      items.map(function (b) {
        const d = discOf(ctx, b.discipline);
        const executedQty = Number(b.executedQty) || 0, approvedQty = Number(b.approvedQty) || 0;
        const pending = Math.max(0, executedQty - approvedQty);
        return '<tr><td class="num small">' + esc(b.code) + '</td>' +
          '<td>' + d.icon + ' ' + esc(b.description) + '</td>' +
          '<td class="small">' + esc(VS.floorName(ctx, b.floor)) + '</td>' +
          '<td class="small">' + esc(I18n.t(b.unit)) + '</td><td class="num">' + b.qty + '</td>' +
          '<td class="num">' + b.unitPrice.toLocaleString('en-US') + '</td>' +
          '<td class="num">' + (b.qty * b.unitPrice).toLocaleString('en-US') + '</td>' +
          '<td><div class="flex"><div class="bar" style="flex:1"><i style="width:' + b.progress + '%"></i></div>' +
          '<b class="num small">' + b.progress + '%</b></div></td>' +
          '<td class="num small">' + (pending ? '<span class="pill p-warn">' + pending + ' ' + esc(I18n.t(b.unit)) + '</span>' : '—') + '</td>' +
          (canEdit ? '<td><div class="flex" style="gap:6px;flex-wrap:nowrap">' +
            (pending ? '<button class="btn sm" data-approve-exec="' + b.id + '">✅ ' + I18n.t('اعتماد') + '</button>' : '') +
            '<button class="btn ghost sm" data-bqedit="' + b.id + '">✏️</button>' +
            (VS.canDelete(ctx, 'boqItems') ? '<button class="btn danger sm" data-bqdel="' + b.id + '">🗑️</button>' : '') +
            '</div></td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div></div>';

    el.querySelector('#bq-filter').addEventListener('change', function (e) {
      boqState.contractor = e.target.value; renderBoq(el, ctx);
    });
    const bqUp = el.querySelector('#bq-upload');
    if (bqUp) bqUp.addEventListener('click', async function () {
      const f = el.querySelector('#bq-file').files[0];
      if (!f) { toast(I18n.t('اختر ملف جدول الكميات أولاً'), true); return; }
      // يجب اختيار مقاول لربط البنود به (لا يمكن رفع بنود بلا مالك)
      if (boqState.contractor === 'all') { toast(I18n.t('اختر المقاول من القائمة أولاً ليُربط جدول الكميات به'), true); return; }
      const c = ctx.S.contractors.find(function (x) { return x.id === boqState.contractor; });
      if (!c) { toast(I18n.t('المقاول غير موجود'), true); return; }
      bqUp.disabled = true;
      try {
        const fileObj = await Api.upload(f, { category: 'جداول الكميات BOQ' });
        let created = 0;
        if (window.ViewsExtra && window.ViewsExtra.parseRows && /\.(csv|tsv|txt|xlsx|xlsm)$/i.test(f.name)) {
          const rows = await window.ViewsExtra.parseRows(f);
          if (rows.length) {
            const head = rows[0].map(function (h) { return String(h).toLowerCase().trim(); });
            const find = function (keys) { for (let i = 0; i < head.length; i++) { if (keys.some(function (k) { return head[i].indexOf(k) !== -1; })) return i; } return -1; };
            const ci = { desc: find(['description', 'item', 'وصف', 'البند', 'الوصف']), unit: find(['unit', 'وحدة', 'الوحدة']), qty: find(['qty', 'quantity', 'كمية', 'الكمية']), price: find(['price', 'unitprice', 'سعر', 'سعر الوحدة']), floor: find(['floor', 'دور', 'الدور', 'level']) };
            const hasHeader = ci.desc !== -1;
            const body = hasHeader ? rows.slice(1) : rows;
            const floors = (ctx.S.projects[0] || {}).floors || [];
            const matchFloor = function (v) { if (!v) return 'GF'; v = String(v).trim(); const byId = floors.find(function (fl) { return fl.id === v; }); if (byId) return byId.id; const byName = floors.find(function (fl) { return fl.name === v; }); return byName ? byName.id : (floors[0] ? floors[0].id : 'GF'); };
            for (let r = 0; r < body.length; r++) {
              const row = body[r];
              const desc = (ci.desc !== -1 ? row[ci.desc] : row[0]) || '';
              if (!String(desc).trim()) continue;
              await Api.create('boqItems', {
                projectId: ctx.projectId, contractorId: c.id, discipline: c.type,
                floor: matchFloor(ci.floor !== -1 ? row[ci.floor] : ''), zone: created % 6,
                code: (c.type || 'GN').substring(0, 2).toUpperCase() + '-' + String(created + 1).padStart(3, '0'),
                description: String(desc).trim(),
                unit: (ci.unit !== -1 ? row[ci.unit] : '') || 'وحدة',
                qty: Number(ci.qty !== -1 ? row[ci.qty] : 0) || 0,
                unitPrice: Number(ci.price !== -1 ? String(row[ci.price]).replace(/[^\d.]/g, '') : 0) || 0,
                progress: 0, status: 'لم يبدأ'
              });
              created++;
            }
          }
        }
        toast(created
          ? I18n.t('✅ رُفع جدول الكميات وأُنشئ ') + created + I18n.t(' بنداً للمقاول: ') + esc(c.name)
          : I18n.t('✅ رُفع الملف. لإنشاء البنود آلياً استخدم CSV/Excel بعناوين: الوصف/الوحدة/الكمية/السعر'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); bqUp.disabled = false; }
    });
    // المرحلة ٢ من خط أنابيب اعتماد الكميات: اعتماد الاستشاري لكمية مُنفَّذة بدليل موثَّق إلزامي —
    // هذا وحده ما يُحرِّك progress ويفتح المجال لمطالبة مالية به لاحقاً، لا تعديل مباشر كما كان سابقاً
    el.querySelectorAll('[data-approve-exec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-approve-exec');
        const b = items.find(function (x) { return x.id === id; });
        if (!b) return;
        const pending = Math.max(0, (Number(b.executedQty) || 0) - (Number(b.approvedQty) || 0));
        const m = modal(
          '<h3>✅ ' + I18n.t('اعتماد كمية منفَّذة') + ' — ' + esc(b.description) + '</h3>' +
          '<div class="m-sub">' + I18n.t('المنفَّذ غير المعتمَد بعد (حسب النظام):') + ' <b class="num">' + pending + '</b> ' + esc(I18n.t(b.unit)) + '</div>' +
          '<label class="fl">' + I18n.t('الكمية المذكورة في مستند الاستلام الموقَّع') + '</label><input class="inp num" id="av-signed" type="number" min="0" max="' + pending + '" step="any" value="' + pending + '" dir="ltr">' +
          '<label class="fl">' + I18n.t('الكمية المُعتمَدة الآن') + '</label><input class="inp num" id="av-qty" type="number" min="0" max="' + pending + '" step="any" value="' + pending + '" dir="ltr">' +
          '<div id="av-warn" class="small mt" style="color:var(--warn,#f5a524);display:none"></div>' +
          '<label class="fl">' + I18n.t('اسم المهندس/الاستشاري') + '</label><input class="inp" id="av-name" value="' + esc(ctx.U.name) + '">' +
          '<label class="fl">' + I18n.t('رقم المرجع/الإيصال (اختياري)') + '</label><input class="inp" id="av-receipt">' +
          '<label class="fl">' + I18n.t('مستند الاستلام الموقَّع') + ' <span style="color:var(--danger)">*</span></label><input class="inp" id="av-file" type="file" multiple>' +
          '<label class="fl">' + I18n.t('ملاحظة (اختياري)') + '</label><textarea class="inp" id="av-note" rows="2"></textarea>' +
          '<div class="m-actions"><button class="btn" id="av-ok">' + I18n.t('اعتماد') + '</button><button class="btn mutedb" id="av-cancel">' + I18n.t('إلغاء') + '</button></div>'
        );
        function checkMismatch() {
          const signed = Number(m.querySelector('#av-signed').value) || 0;
          const approving = Number(m.querySelector('#av-qty').value) || 0;
          const warn = m.querySelector('#av-warn');
          if (signed !== approving || signed !== pending) {
            warn.style.display = '';
            warn.textContent = '⚠ ' + I18n.t('تنبيه: الكمية في النظام') + ' (' + pending + ') ' + I18n.t('والموقَّعة') + ' (' + signed + ') ' + I18n.t('والمُعتمَدة الآن') + ' (' + approving + ') ' + I18n.t('غير متطابقة — تحقَّق قبل المتابعة (لا يمنع الاعتماد، لكن وثِّق السبب في الملاحظة).');
          } else warn.style.display = 'none';
        }
        m.querySelector('#av-signed').addEventListener('input', checkMismatch);
        m.querySelector('#av-qty').addEventListener('input', checkMismatch);
        m.querySelector('#av-cancel').addEventListener('click', function () { m.remove(); });
        m.querySelector('#av-ok').addEventListener('click', async function () {
          const okBtn = m.querySelector('#av-ok');
          const qty = Number(m.querySelector('#av-qty').value);
          if (!(qty > 0)) { toast(I18n.t('أدخل كمية صحيحة أكبر من صفر'), true); return; }
          const files = m.querySelector('#av-file').files;
          if (!files.length) { toast(I18n.t('إرفاق مستند استلام موقَّع إلزامي قبل اعتماد أي كمية'), true); return; }
          okBtn.disabled = true;
          try {
            const attachments = [];
            for (let i = 0; i < files.length; i++) attachments.push(await Api.upload(files[i]));
            await Api.approveExecutedQty({
              boqItemId: b.id, qty: qty,
              signedReceiptQty: Number(m.querySelector('#av-signed').value) || qty,
              consultantName: m.querySelector('#av-name').value, receiptNo: m.querySelector('#av-receipt').value,
              attachments: attachments, note: m.querySelector('#av-note').value
            });
            m.remove();
            toast('✅ ' + I18n.t('اعتُمدت الكمية — انعكس ذلك على سطوع المخططات'));
            ctx.refresh();
          } catch (e) { toast(e.message, true); okBtn.disabled = false; }
        });
      });
    });
    if (window.ViewsExtra && window.ViewsExtra.wireBaselineReview) window.ViewsExtra.wireBaselineReview(el, ctx);
    el.querySelectorAll('[data-bqedit]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-bqedit'); });
        VS.openGenericEdit({
          ctx: ctx, title: I18n.t('تعديل بند الكميات'), collection: 'boqItems', id: it.id, item: it,
          fields: [
            { key: 'code', label: I18n.t('الكود'), type: 'text' },
            { key: 'description', label: I18n.t('وصف البند'), type: 'text' },
            { key: 'unit', label: I18n.t('الوحدة'), type: 'text' },
            { key: 'qty', label: I18n.t('الكمية'), type: 'number' },
            { key: 'unitPrice', label: I18n.t('سعر الوحدة'), type: 'number' }
          ]
        });
      });
    });
    el.querySelectorAll('[data-bqdel]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items.find(function (x) { return x.id === b.getAttribute('data-bqdel'); });
        VS.genericDelete(ctx, 'boqItems', it.id, it.description);
      });
    });
  }

  // ============ إعداد التقارير (الاستشاري): يومي / أسبوعي / شهري ============
  const rptState = { tab: 'daily' };

  /** رفع الملفات المختارة فعلياً إلى الخادم وإرجاع سجلاتها {name, url} */
  async function filesOf(el, sel) {
    const files = el.querySelector(sel).files;
    const out = [];
    for (let i = 0; i < files.length; i++) out.push(await Api.upload(files[i]));
    return out;
  }

  function renderDailyReport(el, ctx) {
    const tab = rptState.tab;
    const today = new Date().toISOString().slice(0, 10);

    let form = '', archive = '';
    if (tab === 'daily') {
      form =
        '<h3>' + I18n.t('📝 تقرير يومي جديد') + '</h3>' +
        '<label class="fl">' + I18n.t('التاريخ') + '</label><input class="inp" id="dr-date" type="date" value="' + today + '">' +
        '<div class="grid g2"><div><label class="fl">' + I18n.t('الطقس') + '</label><input class="inp" id="dr-weather" placeholder="' + I18n.t('مشمس 40°') + '"></div>' +
        '<div><label class="fl">' + I18n.t('العمالة') + '</label><input class="inp num" id="dr-manpower" type="number" placeholder="150"></div></div>' +
        '<label class="fl">' + I18n.t('المعدات') + '</label><input class="inp" id="dr-equipment" placeholder="' + I18n.t('رافعة برجية 2...') + '">' +
        '<label class="fl">' + I18n.t('الأعمال المنفذة (سطر لكل عمل)') + '</label><textarea class="inp" id="dr-works" rows="5" placeholder="' + I18n.t('صب خرسانة...\nلياسة...') + '"></textarea>' +
        '<label class="fl">' + I18n.t('الصور من الموقع') + '</label><input class="inp" id="dr-photos" type="file" multiple accept="image/*">' +
        '<label class="fl">' + I18n.t('الملفات الداعمة (PDF / Excel)') + '</label><input class="inp" id="dr-files" type="file" multiple accept=".pdf,.xlsx,.xls,.doc,.docx">' +
        '<div class="m-actions"><button class="btn block" id="dr-save">' + I18n.t('حفظ التقرير اليومي') + '</button></div>';
      archive =
        '<h3>' + I18n.t('🗄️ أرشيف التقارير اليومية') + '</h3>' +
        ctx.S.dailyReports.map(function (r) {
          return '<div style="border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:8px;background:var(--bg2)">' +
            '<div class="flex" style="justify-content:space-between"><b class="num">' + esc(r.date) + '</b><span class="flex" style="gap:8px"><span class="small muted">' + I18n.t('عمالة: ') + r.manpower + ' · 📎 ' + ((r.photos || []).length + (r.attachments || []).length) + '</span>' +
            (VS.canDelete(ctx, 'dailyReports') ? '<button class="btn danger sm" data-drdel="' + esc(r.id) + '">🗑️</button>' : '') + '</span></div>' +
            '<div class="small" style="margin-top:6px;color:#c6cdda">' + (r.works || []).map(esc).join(' • ') + '</div></div>';
        }).join('');
    } else if (tab === 'weekly') {
      form =
        '<h3>' + I18n.t('🗓️ تقرير أسبوعي جديد') + '</h3>' +
        '<label class="fl">' + I18n.t('أسبوع يبدأ من') + '</label><input class="inp" id="wr-week" type="date" value="' + today + '">' +
        '<label class="fl">' + I18n.t('العنوان') + '</label><input class="inp" id="wr-title" placeholder="' + I18n.t('التقرير الأسبوعي - الأسبوع ...') + '">' +
        '<div class="grid g2"><div><label class="fl">' + I18n.t('الإنجاز الفعلي %') + '</label><input class="inp num" id="wr-actual" type="number" min="0" max="100"></div>' +
        '<div><label class="fl">' + I18n.t('الإنجاز المخطط %') + '</label><input class="inp num" id="wr-planned" type="number" min="0" max="100"></div></div>' +
        '<label class="fl">' + I18n.t('ملخص الأسبوع') + '</label><textarea class="inp" id="wr-summary" rows="3"></textarea>' +
        '<label class="fl">' + I18n.t('أبرز الإنجازات (سطر لكل بند)') + '</label><textarea class="inp" id="wr-ach" rows="3"></textarea>' +
        '<label class="fl">' + I18n.t('المعوقات (سطر لكل بند)') + '</label><textarea class="inp" id="wr-iss" rows="2"></textarea>' +
        '<label class="fl">' + I18n.t('الصور') + '</label><input class="inp" id="wr-photos" type="file" multiple accept="image/*">' +
        '<label class="fl">' + I18n.t('المرفقات') + '</label><input class="inp" id="wr-files" type="file" multiple>' +
        '<div class="m-actions"><button class="btn block" id="wr-save">' + I18n.t('حفظ التقرير الأسبوعي') + '</button></div>';
      archive =
        '<h3>' + I18n.t('🗄️ أرشيف التقارير الأسبوعية') + '</h3>' +
        (ctx.S.weeklyReports || []).map(function (r) {
          return '<div style="border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:8px;background:var(--bg2)">' +
            '<div class="flex" style="justify-content:space-between"><b>' + esc(r.title) + '</b>' +
            '<span class="flex" style="gap:8px"><span class="pill ' + (r.progressActual < r.progressPlanned - 3 ? 'p-danger' : 'p-ok') + ' num">' + r.progressActual + '% / ' + r.progressPlanned + '%</span>' +
            (VS.canDelete(ctx, 'weeklyReports') ? '<button class="btn danger sm" data-wrrdel="' + esc(r.id) + '">🗑️</button>' : '') + '</span></div>' +
            '<div class="small" style="margin-top:6px;color:#c6cdda">' + esc(r.summary || '') + '</div>' +
            '<div class="small muted" style="margin-top:6px">📎 ' + ((r.photos || []).length + (r.attachments || []).length) + I18n.t(' مرفقات') + '</div></div>';
        }).join('');
    } else {
      form =
        '<h3>' + I18n.t('📊 تقرير شهري جديد') + '</h3>' +
        '<label class="fl">' + I18n.t('الشهر') + '</label><input class="inp num" id="mr-month" type="month" value="' + today.slice(0, 7) + '">' +
        '<label class="fl">' + I18n.t('العنوان') + '</label><input class="inp" id="mr-title" placeholder="' + I18n.t('التقرير الشهري - ...') + '">' +
        '<div class="grid g2"><div><label class="fl">' + I18n.t('الإنجاز الفعلي %') + '</label><input class="inp num" id="mr-actual" type="number" min="0" max="100"></div>' +
        '<div><label class="fl">' + I18n.t('الإنجاز المخطط %') + '</label><input class="inp num" id="mr-planned" type="number" min="0" max="100"></div></div>' +
        '<label class="fl">' + I18n.t('الملخص التنفيذي') + '</label><textarea class="inp" id="mr-summary" rows="5"></textarea>' +
        '<label class="fl">' + I18n.t('الصور والمرفقات') + '</label><input class="inp" id="mr-files" type="file" multiple>' +
        '<div class="m-actions"><button class="btn block" id="mr-save">' + I18n.t('حفظ التقرير الشهري') + '</button></div>';
      archive =
        '<h3>' + I18n.t('🗄️ أرشيف التقارير الشهرية') + '</h3>' +
        ctx.S.monthlyReports.map(function (r) {
          return '<div style="border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:8px;background:var(--bg2)">' +
            '<div class="flex" style="justify-content:space-between"><b>' + esc(r.title) + '</b>' +
            '<span class="flex" style="gap:8px"><span class="pill ' + (r.progressActual < r.progressPlanned - 3 ? 'p-danger' : 'p-ok') + ' num">' + r.progressActual + '% / ' + r.progressPlanned + '%</span>' +
            (VS.canDelete(ctx, 'monthlyReports') ? '<button class="btn danger sm" data-mrrdel="' + esc(r.id) + '">🗑️</button>' : '') + '</span></div>' +
            '<div class="small" style="margin-top:6px;color:#c6cdda">' + esc(r.summary || '') + '</div></div>';
        }).join('');
    }

    el.innerHTML =
      '<div class="tabs">' +
      '<div class="tab ' + (tab === 'daily' ? 'active' : '') + '" data-rtab="daily">' + I18n.t('📝 يومي') + '</div>' +
      '<div class="tab ' + (tab === 'weekly' ? 'active' : '') + '" data-rtab="weekly">' + I18n.t('🗓️ أسبوعي') + '</div>' +
      '<div class="tab ' + (tab === 'monthly' ? 'active' : '') + '" data-rtab="monthly">' + I18n.t('📊 شهري') + '</div>' +
      '</div>' +
      '<div class="grid" style="grid-template-columns:1fr 1.2fr">' +
      '<div class="card">' + form + '</div>' +
      '<div class="card">' + archive + '</div></div>';

    el.querySelectorAll('[data-rtab]').forEach(function (t) {
      t.addEventListener('click', function () { rptState.tab = t.getAttribute('data-rtab'); renderDailyReport(el, ctx); });
    });
    el.querySelectorAll('[data-drdel]').forEach(function (b) {
      b.addEventListener('click', function () { VS.genericDelete(ctx, 'dailyReports', b.getAttribute('data-drdel')); });
    });
    el.querySelectorAll('[data-wrrdel]').forEach(function (b) {
      b.addEventListener('click', function () { VS.genericDelete(ctx, 'weeklyReports', b.getAttribute('data-wrrdel')); });
    });
    el.querySelectorAll('[data-mrrdel]').forEach(function (b) {
      b.addEventListener('click', function () { VS.genericDelete(ctx, 'monthlyReports', b.getAttribute('data-mrrdel')); });
    });

    const dSave = el.querySelector('#dr-save');
    if (dSave) dSave.addEventListener('click', async function () {
      try {
        await Api.create('dailyReports', {
          date: el.querySelector('#dr-date').value,
          weather: el.querySelector('#dr-weather').value || '—',
          manpower: Number(el.querySelector('#dr-manpower').value) || 0,
          equipment: el.querySelector('#dr-equipment').value || '—',
          works: el.querySelector('#dr-works').value.split('\n').filter(Boolean),
          photos: await filesOf(el, '#dr-photos'), attachments: await filesOf(el, '#dr-files'),
          by: ctx.U.name
        });
        toast(I18n.t('✅ حُفظ التقرير اليومي')); ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });

    const wSave = el.querySelector('#wr-save');
    if (wSave) wSave.addEventListener('click', async function () {
      const title = el.querySelector('#wr-title').value.trim();
      if (!title) { toast(I18n.t('أدخل عنوان التقرير'), true); return; }
      try {
        await Api.create('weeklyReports', {
          weekOf: el.querySelector('#wr-week').value, title: title,
          progressActual: Number(el.querySelector('#wr-actual').value) || 0,
          progressPlanned: Number(el.querySelector('#wr-planned').value) || 0,
          summary: el.querySelector('#wr-summary').value,
          achievements: el.querySelector('#wr-ach').value.split('\n').filter(Boolean),
          issues: el.querySelector('#wr-iss').value.split('\n').filter(Boolean),
          photos: await filesOf(el, '#wr-photos'), attachments: await filesOf(el, '#wr-files'),
          by: ctx.U.name
        });
        toast(I18n.t('✅ حُفظ التقرير الأسبوعي')); ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });

    const mSave = el.querySelector('#mr-save');
    if (mSave) mSave.addEventListener('click', async function () {
      const title = el.querySelector('#mr-title').value.trim();
      if (!title) { toast(I18n.t('أدخل عنوان التقرير'), true); return; }
      try {
        await Api.create('monthlyReports', {
          month: el.querySelector('#mr-month').value, title: title,
          progressActual: Number(el.querySelector('#mr-actual').value) || 0,
          progressPlanned: Number(el.querySelector('#mr-planned').value) || 0,
          summary: el.querySelector('#mr-summary').value,
          attachments: await filesOf(el, '#mr-files'),
          by: ctx.U.name
        });
        toast(I18n.t('✅ حُفظ التقرير الشهري')); ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  // ============ ممثل المالك: المشاريع والاستشاريين ============
  function renderRepProjects(el, ctx) {
    el.innerHTML =
      '<div class="grid" style="grid-template-columns:1.2fr 1fr">' +
      '<div class="card"><h3>' + I18n.t('🏗️ مشاريع المالك') + ' <span class="hint">' + I18n.t('اضغط "فتح" للتنقل بين المشاريع — أو استخدم مبدّل المشروع أعلى الشاشة') + '</span></h3>' +
      (ctx.Sall || ctx.S).projects.map(function (p) {
        const active = ctx.projectId === p.id;
        const isDraft = p.status === 'draft';
        return '<div style="border:1px solid ' + (active ? 'var(--accent)' : 'var(--border)') + ';border-radius:12px;padding:16px;margin-bottom:10px;background:var(--bg2)">' +
          '<div class="flex" style="justify-content:space-between"><b style="font-size:16px">' + esc(p.name) + '</b>' +
          '<div class="flex">' + (isDraft ? '<span class="pill p-warn">📝 ' + I18n.t('مسودة') + '</span>' : '') +
          (active ? '<span class="pill p-ok">' + I18n.t('المشروع الحالي') + '</span>' : '<button class="btn sm" data-open-proj="' + p.id + '">' + I18n.t('فتح المشروع ←') + '</button>') +
          (isDraft ? '<button class="btn ghost sm" data-publish-proj="' + p.id + '">🔓 ' + I18n.t('نشر المشروع') + '</button>' : '') +
          '<span class="pill p-info num">' + (p.progressActual || 0) + '%</span></div></div>' +
          '<div class="small muted" style="margin:6px 0">' + esc(p.location || '—') + I18n.t(' · الميزانية ') + VS.millions(p.budgetPlanned || 0) + '</div>' +
          '<div class="small">' + I18n.t('👨‍💼 الاستشاري: ') + '<b>' + esc(p.consultantName || I18n.t('لم يعيّن')) + '</b></div></div>';
      }).join('') + '</div>' +

      '<div class="card"><h3>➕ ' + I18n.t('إضافة مشروع وتعيين استشاري') + '</h3>' +
      '<label class="fl">' + I18n.t('اسم المشروع') + '</label><input class="inp" id="np-name" placeholder="' + I18n.t('برج / فيلا / مجمع...') + '">' +
      '<label class="fl">🏗️ ' + I18n.t('نوع المشروع') + '</label><select class="inp" id="np-type">' +
      ((VS.PROJECT_TYPES || []).map(function (ty) { return '<option value="' + ty.id + '">' + esc(I18n.t(ty.name)) + '</option>'; }).join('')) + '</select>' +
      '<div id="np-struct" style="margin:6px 0 10px"></div>' +
      '<label class="fl">' + I18n.t('الموقع') + '</label><input class="inp" id="np-loc" placeholder="' + I18n.t('المدينة - الحي') + '">' +
      '<label class="fl">📍 ' + I18n.t('إحداثيات موقع المشروع (لعرضه على الخريطة) — إلزامي') + '</label>' +
      '<select class="inp" id="np-city"><option value="">— ' + I18n.t('اختر مدينة لتعبئة الإحداثيات تلقائياً') + ' —</option>' +
      Object.keys((window.ViewsShared && window.ViewsShared.CITY_COORDS) || {}).map(function (c) {
        var ll = window.ViewsShared.CITY_COORDS[c];
        return '<option value="' + ll[0] + ',' + ll[1] + '">' + esc(I18n.t(c)) + '</option>';
      }).join('') + '</select>' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('خط العرض (Latitude)') + '</label><input class="inp num" id="np-lat" type="number" step="0.0001" min="16" max="33" placeholder="24.7136" dir="ltr"></div>' +
      '<div><label class="fl">' + I18n.t('خط الطول (Longitude)') + '</label><input class="inp num" id="np-lng" type="number" step="0.0001" min="34" max="56" placeholder="46.6753" dir="ltr"></div></div>' +
      '<div class="small muted" style="margin:-4px 0 10px">' + I18n.t('انسخ الإحداثيات من خرائط جوجل (اضغط مطولاً على الموقع) أو اختر المدينة أعلاه.') + '</div>' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('تاريخ البدء') + '</label><input class="inp" id="np-start" type="date"></div>' +
      '<div><label class="fl">' + I18n.t('تاريخ الانتهاء') + '</label><input class="inp" id="np-end" type="date"></div></div>' +
      '<label class="fl">' + I18n.t('الميزانية التقديرية (ر.س)') + '</label><input class="inp num" id="np-budget" type="number" placeholder="10000000">' +
      '<label class="fl">' + I18n.t('المكتب الاستشاري') + '</label><input class="inp" id="np-cons" placeholder="' + I18n.t('اسم المكتب الهندسي') + '">' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('اسم مستخدم الاستشاري') + '</label><input class="inp" id="np-user" placeholder="consult-x"></div>' +
      '<div><label class="fl">' + I18n.t('كلمة المرور') + '</label><input class="inp" id="np-pass" placeholder="' + I18n.t('تلقائية إن تُركت') + '"></div></div>' +
      '<label class="fl">' + I18n.t('البريد الإلكتروني للاستشاري (لإشعارات الطلبات والردود)') + '</label><input class="inp" id="np-email" type="email" placeholder="name@example.com" dir="ltr">' +
      '<label class="fl flex" style="cursor:pointer;margin-top:6px"><input type="checkbox" id="np-draft"> ' + I18n.t('حفظ كمسودة (لا يظهر لأحد سوى مَن تُسنِده لاحقاً، حتى تُنشره)') + '</label>' +
      '<div class="m-actions"><button class="btn block" id="np-save">' + I18n.t('إنشاء المشروع وحساب الاستشاري') + '</button></div></div></div>';

    // اختيار مدينة يملأ حقلي الإحداثيات تلقائياً
    var cityPick = el.querySelector('#np-city');
    if (cityPick) cityPick.addEventListener('change', function () {
      if (!this.value) return;
      var parts = this.value.split(',');
      el.querySelector('#np-lat').value = parts[0];
      el.querySelector('#np-lng').value = parts[1];
    });

    // ===== هيكل المشروع حسب النوع (أدوار/كيلومترات/مقاطع/مخصّص) =====
    function structParams() {
      const type = el.querySelector('#np-type').value;
      const model = VS.projectTypeOf(type).model;
      if (model === 'building') {
        return { basements: el.querySelector('#st-base') ? el.querySelector('#st-base').value : 0,
          floors: el.querySelector('#st-floors') ? el.querySelector('#st-floors').value : 0,
          mezzanine: el.querySelector('#st-mz') ? el.querySelector('#st-mz').checked : false,
          roof: el.querySelector('#st-rf') ? el.querySelector('#st-rf').checked : false };
      }
      if (model === 'linear') {
        return { length: el.querySelector('#st-len') ? el.querySelector('#st-len').value : 0,
          segment: el.querySelector('#st-seg') ? el.querySelector('#st-seg').value : 1 };
      }
      if (model === 'zones') { return { count: el.querySelector('#st-count') ? el.querySelector('#st-count').value : 1 }; }
      return { names: (el.querySelector('#st-names') ? el.querySelector('#st-names').value : '').split('\n') };
    }
    function renderStruct() {
      const box = el.querySelector('#np-struct');
      const ty = VS.projectTypeOf(el.querySelector('#np-type').value);
      let html = '';
      if (ty.model === 'building') {
        html = '<div class="grid g4">' +
          '<div><label class="fl">' + I18n.t('عدد الأقبية') + '</label><input class="inp num" id="st-base" type="number" min="0" value="1"></div>' +
          '<div><label class="fl">' + I18n.t('عدد الأدوار المتكررة') + '</label><input class="inp num" id="st-floors" type="number" min="0" value="3"></div>' +
          '<div><label class="fl">' + I18n.t('ميزانين') + '</label><div><label class="small"><input type="checkbox" id="st-mz"> ' + I18n.t('يوجد') + '</label></div></div>' +
          '<div><label class="fl">' + I18n.t('سطح') + '</label><div><label class="small"><input type="checkbox" id="st-rf" checked> ' + I18n.t('يوجد') + '</label></div></div>' +
          '</div>';
      } else if (ty.model === 'linear') {
        html = '<div class="grid g2">' +
          '<div><label class="fl">' + I18n.t('الطول الكلي (كم)') + '</label><input class="inp num" id="st-len" type="number" min="0" step="any" value="5" placeholder="' + I18n.t('مثال: 12') + '"></div>' +
          '<div><label class="fl">' + I18n.t('طول المقطع (كم)') + '</label><input class="inp num" id="st-seg" type="number" min="0.1" step="any" value="1"></div>' +
          '</div>';
      } else if (ty.model === 'zones') {
        html = '<div><label class="fl">' + I18n.t('عدد الوحدات') + ' (' + esc(I18n.t(ty.unit)) + ')</label><input class="inp num" id="st-count" type="number" min="1" value="5" style="max-width:160px"></div>';
      } else {
        html = '<div><label class="fl">' + I18n.t('أسماء الوحدات (سطر لكل وحدة)') + '</label><textarea class="inp" id="st-names" rows="4" placeholder="' + I18n.t('المرحلة الأولى') + '&#10;' + I18n.t('المرحلة الثانية') + '&#10;' + I18n.t('الموقع العام') + '"></textarea></div>';
      }
      box.innerHTML = html + '<div class="small muted mt" id="st-preview"></div>';
      box.querySelectorAll('input,textarea').forEach(function (i) { i.addEventListener('input', previewStruct); });
      previewStruct();
    }
    function previewStruct() {
      const type = el.querySelector('#np-type').value;
      const res = VS.buildStructure(type, structParams());
      const prev = el.querySelector('#st-preview');
      if (prev) prev.innerHTML = '🧱 ' + I18n.t('سيُنشأ') + ' <b class="num">' + res.floors.length + '</b> ' + esc(I18n.t(VS.projectTypeOf(type).unit)) +
        ': ' + res.floors.slice(0, 8).map(function (f) { return esc(I18n.t(f.name)); }).join(' · ') + (res.floors.length > 8 ? ' …' : '');
    }
    el.querySelector('#np-type').addEventListener('change', renderStruct);
    renderStruct();

    el.querySelector('#np-save').addEventListener('click', async function () {
      const name = el.querySelector('#np-name').value.trim();
      if (!name) { toast(I18n.t('أدخل اسم المشروع'), true); return; }
      const lat = parseFloat(el.querySelector('#np-lat').value);
      const lng = parseFloat(el.querySelector('#np-lng').value);
      if (isNaN(lat) || isNaN(lng) || lat < 16 || lat > 33 || lng < 34 || lng > 56) {
        toast(I18n.t('أدخل إحداثيات صحيحة داخل المملكة (خط العرض 16–33، خط الطول 34–56) — أو اختر مدينة'), true);
        return;
      }
      try {
        const typeId = el.querySelector('#np-type').value;
        const struct = VS.buildStructure(typeId, structParams());
        if (!struct.floors.length) { toast(I18n.t('حدّد هيكل المشروع (الأدوار/المقاطع/الوحدات)'), true); return; }
        const res = await Api.addProject({
          name: name, location: el.querySelector('#np-loc').value,
          lat: lat, lng: lng,
          type: VS.projectTypeOf(typeId).name,
          structureType: struct.structureType, unitLabel: struct.unitLabel, floors: struct.floors,
          startPlanned: el.querySelector('#np-start').value, endPlanned: el.querySelector('#np-end').value,
          budgetPlanned: el.querySelector('#np-budget').value,
          consultantName: el.querySelector('#np-cons').value,
          consultantUsername: el.querySelector('#np-user').value.trim() || null,
          consultantPassword: el.querySelector('#np-pass').value || null,
          consultantEmail: el.querySelector('#np-email').value.trim() || null,
          ownerName: ctx.S.projects[0].ownerName,
          status: el.querySelector('#np-draft').checked ? 'draft' : 'active'
        });
        if (res.account) {
          modal('<h3>✅ ' + I18n.t('أُنشئ المشروع وحساب الاستشاري') + '</h3><div class="m-sub">' + I18n.t('بيانات دخول الاستشاري:') + '</div>' +
            '<div class="card" style="padding:16px"><div>👤 <b class="num">' + esc(res.account.username) + '</b></div>' +
            '<div class="mt">🔑 <b class="num">' + esc(res.account.password) + '</b></div></div>' +
            '<div class="m-actions"><button class="btn" data-close-modal="1">' + I18n.t('تم') + '</button></div>');
        } else toast(I18n.t('✅ أُنشئ المشروع — استخدم زر "فتح المشروع" أو المبدّل أعلى الشاشة للانتقال إليه'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
    el.querySelectorAll('[data-open-proj]').forEach(function (b) {
      b.addEventListener('click', function () {
        ctx.setProject(b.getAttribute('data-open-proj'));
        ctx.nav('dashboard');
      });
    });
    el.querySelectorAll('[data-publish-proj]').forEach(function (b) {
      b.addEventListener('click', async function () {
        try {
          await Api.update('projects', b.getAttribute('data-publish-proj'), { status: 'active' });
          toast('✅ ' + I18n.t('نُشر المشروع — أصبح مرئياً لكل مَن له صلاحية الاطلاع عليه'));
          ctx.refresh();
        } catch (e) { toast(e.message, true); }
      });
    });
  }

  // ============ إدارة المستخدمين ============
  const ROLE_NAMES = {
    admin: I18n.t('مدير النظام'), owner: I18n.t('المالك'), owner_rep: I18n.t('ممثل المالك'),
    consultant: I18n.t('الاستشاري'), project_manager: I18n.t('مدير المشروع'), contractor: I18n.t('مقاول')
  };

  // وصف صلاحيات كل دور (يظهر عند اختيار الدور وفي مصفوفة الصلاحيات)
  const ROLE_META = {
    owner: {
      icon: '👁', color: 'p-info',
      desc: I18n.t('مالك المشروع: اطلاع فقط على مشروعه المسند إليه — عين المالك، رؤية المشروع، الكاميرات، المقاولون، ذكاء بصير، التقارير. لا يضيف ولا يعدل شيئاً.'),
      scope: 'project'
    },
    owner_rep: {
      icon: '🧑‍💼', color: 'p-info',
      desc: I18n.t('ممثل المالك: يطلع على كامل ملفات ومعلومات جميع المشاريع + سجل النظام، ويضيف المشاريع ويعين الاستشاريين وينشئ المستخدمين ويرسل التقارير.'),
      scope: 'all'
    },
    consultant: {
      icon: '📐', color: 'p-warn',
      desc: I18n.t('الاستشاري (المكتب الفني): الاعتمادات والتوقيع، خدمات المكتب الفني الـ12، جداول الكميات، إدارة المقاولين وحساباتهم، المخططات والنماذج، التقارير، الكاميرات والتكامل. يمكن قصره على مشاريع محددة.'),
      scope: 'project-optional'
    },
    project_manager: {
      icon: '🧭', color: 'p-warn',
      desc: I18n.t('مدير المشروع: نفس صلاحيات الاستشاري تقريباً — الاعتمادات، جداول الكميات، إدارة المقاولين وحساباتهم، المخططات والنماذج، التقارير، رفع المرفقات (PDF/Primavera/AutoCAD/Revit) — لكن مقصور دائماً على مشروعه الوحيد المسنَد إليه، لا يرى غيره.'),
      scope: 'project-required'
    },
    contractor: {
      icon: '👷', color: 'p-muted',
      desc: I18n.t('المقاول: يرى عقده وبنوده ومبالغه فقط، يرفع طلباته (مخططات، مواد، استلامات، مستخلصات، RFI...) ويتابع قراراتها، ويستقبل ما يوجهه له المكتب الفني.'),
      scope: 'contractor'
    },
    admin: {
      icon: '⚙️', color: 'p-danger',
      desc: I18n.t('أدمن النظام: كل الصفحات والصلاحيات + إدارة المستخدمين والحذف + سجل النظام + التكامل والإعدادات.'),
      scope: 'all'
    }
  };

  function userScopeLabel(ctx, u) {
    if (u.role === 'contractor') {
      const c = ctx.S.contractors.find(function (x) { return x.id === u.contractorId; });
      return c ? '🔗 ' + esc(c.name) : '<span class="muted">' + I18n.t('غير مربوط بمقاول!') + '</span>';
    }
    if (u.projectIds && u.projectIds.length) {
      return '🏗️ ' + u.projectIds.map(function (pid) {
        const p = (ctx.Sall || ctx.S).projects.find(function (x) { return x.id === pid; });
        return esc(p ? p.name : pid);
      }).join('، ');
    }
    if (u.role === 'owner') return '<span class="pill p-warn">' + I18n.t('لم يُسند لمشروع!') + '</span>';
    return '<span class="muted">' + I18n.t('جميع المشاريع') + '</span>';
  }

  function renderUsers(el, ctx) {
    el.innerHTML =
      // مصفوفة الصلاحيات
      '<div class="card mb"><h3>🛡️ ' + I18n.t('مستويات النظام وصلاحياتها') + '</h3><div class="grid" style="grid-template-columns:repeat(6,1fr);gap:10px">' +
      ['owner', 'owner_rep', 'consultant', 'project_manager', 'contractor', 'admin'].map(function (r) {
        const m = ROLE_META[r];
        return '<div style="border:1px solid var(--border);border-radius:12px;padding:12px;background:var(--bg2)">' +
          '<div style="font-size:20px">' + m.icon + '</div><b class="small">' + esc(I18n.t(ROLE_NAMES[r])) + '</b>' +
          '<div class="small muted" style="margin-top:6px;line-height:1.8;font-size:11px">' + esc(I18n.t(m.desc)) + '</div></div>';
      }).join('') + '</div></div>' +

      '<div class="grid" style="grid-template-columns:1.4fr 1fr">' +
      '<div class="card"><h3>👥 ' + I18n.t('مستخدمو النظام ') + '<span class="hint">' + I18n.t('كلمات المرور مشفرة ولا تظهر لأحد') + '</span></h3>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
      '<th>' + I18n.t('الاسم') + '</th><th>' + I18n.t('اسم المستخدم') + '</th><th>' + I18n.t('الدور') + '</th><th>' + I18n.t('النطاق') + '</th><th>' + I18n.t('قنوات الإشعار') + '</th><th></th></tr></thead><tbody>' +
      (ctx.S.users || []).map(function (u) {
        const m = ROLE_META[u.role] || { icon: '👤', color: 'p-muted' };
        const chans = [];
        if (u.notifyEmail !== false && u.email) chans.push('<span class="pill p-info" style="font-size:10px" title="' + esc(u.email) + '">📧 ' + I18n.t('بريد') + '</span>');
        if (u.notifyWhatsapp && u.phone) chans.push('<span class="pill p-ok" style="font-size:10px" title="' + esc(u.phone) + '">💬 ' + I18n.t('واتساب') + '</span>');
        return '<tr><td><b>' + esc(u.name) + '</b></td><td class="num">' + esc(u.username) + '</td>' +
          '<td><span class="pill ' + m.color + '">' + m.icon + ' ' + esc(I18n.t(ROLE_NAMES[u.role] || u.role)) + '</span></td>' +
          '<td class="small">' + userScopeLabel(ctx, u) + '</td>' +
          '<td class="small">' + (chans.length ? chans.join(' ') : '<span class="muted">' + I18n.t('داخل النظام فقط') + '</span>') + '</td>' +
          '<td class="flex" style="gap:4px;flex-wrap:nowrap">' +
          (u.username !== 'admin' ? '<button class="btn ghost sm" data-edit-u="' + u.id + '">✏️ ' + I18n.t('تعديل') + '</button>' : '') +
          (u.username !== 'admin' && u.id !== ctx.U.id ? '<button class="btn danger sm" data-del="' + u.id + '">' + I18n.t('حذف') + '</button>' : '') +
          '</td></tr>';
      }).join('') + '</tbody></table></div></div>' +

      '<div class="card"><h3>➕ ' + I18n.t('إضافة مستخدم') + '</h3>' +
      '<label class="fl">' + I18n.t('الدور') + '</label><select class="inp" id="nu-role">' +
      ['owner', 'owner_rep', 'consultant', 'project_manager', 'contractor', 'admin'].map(function (r) {
        return '<option value="' + r + '">' + ROLE_META[r].icon + ' ' + I18n.t(ROLE_NAMES[r]) + '</option>';
      }).join('') + '</select>' +
      '<div class="small muted" id="nu-desc" style="margin-top:8px;line-height:1.8"></div>' +
      '<label class="fl">' + I18n.t('الاسم الكامل') + '</label><input class="inp" id="nu-name" placeholder="' + I18n.t('م. فلان الفلاني') + '">' +
      '<label class="fl">' + I18n.t('اسم المستخدم') + '</label><input class="inp num" id="nu-user" placeholder="username" dir="ltr">' +
      '<label class="fl">' + I18n.t('كلمة المرور (اتركها فارغة للتوليد التلقائي)') + '</label><input class="inp num" id="nu-pass" placeholder="••••••••" dir="ltr">' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('البريد الإلكتروني (للإشعارات)') + '</label><input class="inp num" id="nu-email" type="email" dir="ltr" placeholder="you@company.com"></div>' +
      '<div><label class="fl">' + I18n.t('الجوال (واتساب)') + '</label><input class="inp num" id="nu-phone" dir="ltr" placeholder="05xxxxxxxx"></div></div>' +
      '<div id="nu-scope"></div>' +
      '<div class="m-actions"><button class="btn block" id="nu-save">' + I18n.t('إنشاء المستخدم وتسليم بياناته') + '</button></div></div></div>';

    const roleSel = el.querySelector('#nu-role');
    const scopeBox = el.querySelector('#nu-scope');
    const descBox = el.querySelector('#nu-desc');

    function drawScope() {
      const r = roleSel.value;
      descBox.textContent = I18n.t(ROLE_META[r].desc);
      const allProjects = (ctx.Sall || ctx.S).projects;
      if (r === 'contractor') {
        // اختيار المشروع هنا فلتر فقط لقائمة «ربط بالمقاول» أدناه — مشروع الحساب الفعلي محدَّد
        // مسبقاً على سجل المقاول نفسه (من صفحة المقاولين)، ولا يُعاد تحديده من هنا
        scopeBox.innerHTML =
          (allProjects.length > 1 ? '<label class="fl">' + I18n.t('المشروع') + '</label><select class="inp" id="nu-project">' +
            allProjects.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === ctx.projectId ? ' selected' : '') + '>🏗️ ' + esc(p.name) + '</option>'; }).join('') + '</select>' : '') +
          '<label class="fl">' + I18n.t('ربط بالمقاول') + '</label><select class="inp" id="nu-cont"></select>' +
          '<div class="small muted mt" id="nu-cont-empty" hidden>' + I18n.t('لا يوجد مقاولون في هذا المشروع — أضف مقاولاً أولاً من صفحة المقاولين') + '</div>';
        const projSel = scopeBox.querySelector('#nu-project');
        const contSel = scopeBox.querySelector('#nu-cont');
        const emptyMsg = scopeBox.querySelector('#nu-cont-empty');
        function fillContractors() {
          const pid = projSel ? projSel.value : (allProjects[0] && allProjects[0].id);
          const list = ((ctx.Sall || ctx.S).contractors || []).filter(function (c) { return c.projectId === pid; });
          contSel.innerHTML = list.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('');
          contSel.hidden = !list.length;
          emptyMsg.hidden = !!list.length;
        }
        fillContractors();
        if (projSel) projSel.addEventListener('change', fillContractors);
      } else if (r === 'consultant') {
        // مشروع واحد يقيّد الاستشاري بمشروعه فقط — أو «كل المشاريع» ليبقى بلا تقييد (الافتراضي الحالي)
        scopeBox.innerHTML =
          '<label class="fl">' + I18n.t('المشروع (يرى بياناته فقط)') + '</label><select class="inp" id="nu-project">' +
          '<option value="">🗂️ ' + I18n.t('كل المشاريع') + '</option>' +
          allProjects.map(function (p) { return '<option value="' + esc(p.id) + '">🏗️ ' + esc(p.name) + '</option>'; }).join('') + '</select>';
      } else if (r === 'project_manager') {
        // مدير المشروع مقصور دائماً على مشروع واحد — لا خيار «كل المشاريع» إطلاقاً
        scopeBox.innerHTML =
          '<label class="fl">' + I18n.t('المشروع (إلزامي — يرى بياناته فقط)') + '</label><select class="inp" id="nu-project">' +
          allProjects.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === ctx.projectId ? ' selected' : '') + '>🏗️ ' + esc(p.name) + '</option>'; }).join('') + '</select>';
      } else if (r === 'owner') {
        scopeBox.innerHTML = '<label class="fl">' + I18n.t('مشروع المالك (يرى صفحة مشروعه فقط)') + '</label>' +
          allProjects.map(function (p) {
            return '<label class="fl flex" style="cursor:pointer;margin:4px 0"><input type="checkbox" class="nu-proj" value="' + p.id + '"' +
              (allProjects.length === 1 ? ' checked' : '') + '> 🏗️ ' + esc(p.name) + '</label>';
          }).join('');
      } else {
        scopeBox.innerHTML = '';
      }
    }
    drawScope();
    roleSel.addEventListener('change', drawScope);

    el.querySelector('#nu-save').addEventListener('click', async function () {
      const role = roleSel.value;
      const name = el.querySelector('#nu-name').value.trim();
      const username = el.querySelector('#nu-user').value.trim();
      if (!name || !username) { toast(I18n.t('أدخل الاسم واسم المستخدم'), true); return; }
      const data = {
        name: name, username: username,
        password: el.querySelector('#nu-pass').value || Math.random().toString(36).slice(2, 10),
        role: role,
        email: el.querySelector('#nu-email').value.trim(),
        phone: el.querySelector('#nu-phone').value.trim(),
        notifyEmail: true, notifyWhatsapp: !!el.querySelector('#nu-phone').value.trim()
      };
      const contSel = el.querySelector('#nu-cont');
      if (role === 'contractor') {
        if (!contSel || !contSel.value) { toast(I18n.t('اختر المقاول المطلوب ربط الحساب به'), true); return; }
        data.contractorId = contSel.value;
      }
      const projChecks = el.querySelectorAll('.nu-proj:checked');
      if (projChecks.length) data.projectIds = Array.prototype.map.call(projChecks, function (c) { return c.value; });
      if (role === 'consultant') {
        const projSel = el.querySelector('#nu-project');
        if (projSel && projSel.value) data.projectIds = [projSel.value];
      }
      if (role === 'project_manager') {
        const projSel = el.querySelector('#nu-project');
        if (!projSel || !projSel.value) { toast(I18n.t('حدد مشروع مدير المشروع — لا يمكن أن يبقى بلا مشروع'), true); return; }
        data.projectIds = [projSel.value];
      }
      if (role === 'owner' && !data.projectIds) { toast(I18n.t('حدد مشروع المالك — المالك يرى صفحة مشروعه'), true); return; }
      try {
        const created = await Api.create('users', data);
        modal('<h3>✅ ' + I18n.t('أُنشئ الحساب — سلّم هذه البيانات لصاحبها') + '</h3>' +
          '<div class="m-sub">' + I18n.t('كلمة المرور تظهر الآن مرة واحدة فقط ولا يمكن استرجاعها لاحقاً (مشفرة في النظام)') + '</div>' +
          '<div class="card" style="padding:16px">' +
          '<div>' + ROLE_META[role].icon + ' <b>' + esc(name) + '</b> — ' + esc(I18n.t(ROLE_NAMES[role])) + '</div>' +
          '<div class="mt">' + I18n.t('👤 اسم المستخدم: ') + '<b class="num">' + esc(username) + '</b></div>' +
          '<div class="mt">' + I18n.t('🔑 كلمة المرور: ') + '<b class="num">' + esc(created.password || data.password) + '</b></div></div>' +
          '<div class="m-actions"><button class="btn" data-close-modal="1">' + I18n.t('تم التسليم') + '</button></div>');
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });

    el.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', async function () {
        if (!confirm(I18n.t('حذف هذا المستخدم؟'))) return;
        try { await Api.remove('users', b.getAttribute('data-del')); toast(I18n.t('حُذف المستخدم')); ctx.refresh(); }
        catch (e) { toast(e.message, true); }
      });
    });
    el.querySelectorAll('[data-edit-u]').forEach(function (b) {
      b.addEventListener('click', function () { openEditUser(ctx, b.getAttribute('data-edit-u')); });
    });
  }

  // ============ فريق العمل (يديره مدير مشروع الجهة: استشاري/مقاول) ============
  // كل جهة فريق داخلي: مدير المشروع (يرسل خارجياً) + مهندسو تخصص/مراقب وثائق/حاسب كميات (داخليون).
  function renderTeam(el, ctx) {
    const U = ctx.U;
    const isPM = VS.isOrgPM(ctx);
    const isContractor = U.role === 'contractor';
    const team = VS.myTeam(ctx).slice().sort(function (a, b) {
      return (a.orgRole === 'pm' ? 0 : 1) - (b.orgRole === 'pm' ? 0 : 1);
    });
    const orgName = isContractor
      ? ((ctx.S.contractors || []).find(function (c) { return c.id === U.contractorId; }) || {}).name || U.name
      : I18n.t('المكتب الاستشاري');
    const discs = (ctx.S.projects[0] && ctx.S.projects[0].disciplines) || [];
    // الأدوار الفرعية المتاحة للإضافة بحسب الجهة
    const addable = isContractor ? ['engineer', 'qs', 'dc'] : ['engineer', 'dc'];

    el.innerHTML =
      '<div class="card mb"><h3>👥 ' + I18n.t('فريق العمل') + ' — <span style="color:var(--accent2)">' + esc(orgName) + '</span></h3>' +
      '<div class="small muted" style="line-height:1.9">' +
      '🔒 ' + I18n.t('حوكمة الإرسال: أعضاء الفريق الداخليون يراجعون ويجهّزون ضمن تخصصهم فقط، ولا يرسلون أي شيء للطرف الآخر مباشرةً — الإرسال والقرار الخارجي حصري لمدير المشروع.') +
      '</div></div>' +

      '<div class="grid" style="grid-template-columns:' + (isPM ? '1.4fr 1fr' : '1fr') + '">' +
      '<div class="card"><h3>🧩 ' + I18n.t('أعضاء الفريق') + ' <span class="hint">' + team.length + ' ' + I18n.t('عضو') + '</span></h3>' +
      (team.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
        '<th>' + I18n.t('الاسم') + '</th><th>' + I18n.t('اسم المستخدم') + '</th><th>' + I18n.t('الدور الوظيفي') + '</th><th>' + I18n.t('التخصص') + '</th><th>' + I18n.t('الإرسال الخارجي') + '</th>' + (isPM ? '<th></th>' : '') + '</tr></thead><tbody>' +
        team.map(function (u) {
          const d = u.discipline ? discOf(ctx, u.discipline) : null;
          const sends = (VS.INTERNAL_ORG_ROLES.indexOf(u.orgRole) === -1);
          return '<tr><td><b>' + esc(u.name) + '</b></td><td class="num small">' + esc(u.username) + '</td>' +
            '<td><span class="pill ' + (u.orgRole === 'pm' ? 'p-ok' : 'p-info') + '">' + esc(VS.orgRoleLabel(u.orgRole || 'pm')) + '</span></td>' +
            '<td class="small">' + (d ? d.icon + ' ' + esc(I18n.t(d.name)) : '<span class="muted">—</span>') + '</td>' +
            '<td class="small">' + (sends ? '<span class="pill p-ok" style="font-size:10px">✅ ' + I18n.t('يرسل خارجياً') + '</span>' : '<span class="pill p-muted" style="font-size:10px">🔒 ' + I18n.t('داخلي فقط') + '</span>') + '</td>' +
            (isPM ? '<td>' + (u.id !== U.id && u.orgRole !== 'pm' ? '<button class="btn danger sm" data-tdel="' + u.id + '">' + I18n.t('حذف') + '</button>' : '') + '</td>' : '') +
            '</tr>';
        }).join('') + '</tbody></table></div>'
        : '<div class="empty"><div class="e-ico">👥</div>' + I18n.t('لا يوجد أعضاء فريق بعد') + '</div>') +
      '</div>' +

      (isPM ?
      '<div class="card"><h3>➕ ' + I18n.t('إضافة عضو فريق') + '</h3>' +
      '<label class="fl">' + I18n.t('الدور الوظيفي') + '</label><select class="inp" id="tm-role">' +
      addable.map(function (r) { return '<option value="' + r + '">' + VS.orgRoleLabel(r) + '</option>'; }).join('') + '</select>' +
      '<div id="tm-disc-box"><label class="fl">' + I18n.t('التخصص') + '</label><select class="inp" id="tm-disc">' +
      discs.map(function (d) { return '<option value="' + d.id + '">' + d.icon + ' ' + esc(I18n.t(d.name)) + '</option>'; }).join('') + '</select></div>' +
      '<label class="fl">' + I18n.t('الاسم الكامل') + '</label><input class="inp" id="tm-name" placeholder="' + I18n.t('م. فلان الفلاني') + '">' +
      '<label class="fl">' + I18n.t('اسم المستخدم') + '</label><input class="inp num" id="tm-user" dir="ltr" placeholder="username">' +
      '<label class="fl">' + I18n.t('كلمة المرور (اتركها فارغة للتوليد التلقائي)') + '</label><input class="inp num" id="tm-pass" dir="ltr" placeholder="••••••••">' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('البريد الإلكتروني (للإشعارات)') + '</label><input class="inp num" id="tm-email" type="email" dir="ltr" placeholder="you@company.com"></div>' +
      '<div><label class="fl">' + I18n.t('الجوال (واتساب)') + '</label><input class="inp num" id="tm-phone" dir="ltr" placeholder="05xxxxxxxx"></div></div>' +
      '<div class="m-actions"><button class="btn block" id="tm-save">' + I18n.t('إنشاء العضو وتسليم بياناته') + '</button></div>' +
      '</div>' : '') +
      '</div>';

    if (!isPM) return;

    const roleSel = el.querySelector('#tm-role');
    const discBox = el.querySelector('#tm-disc-box');
    function syncDisc() { discBox.style.display = (roleSel.value === 'engineer') ? '' : 'none'; }
    syncDisc();
    roleSel.addEventListener('change', syncDisc);

    el.querySelector('#tm-save').addEventListener('click', async function () {
      const orgRole = roleSel.value;
      const name = el.querySelector('#tm-name').value.trim();
      const username = el.querySelector('#tm-user').value.trim();
      if (!name || !username) { toast(I18n.t('أدخل الاسم واسم المستخدم'), true); return; }
      const phone = el.querySelector('#tm-phone').value.trim();
      const data = {
        orgRole: orgRole,
        discipline: orgRole === 'engineer' ? el.querySelector('#tm-disc').value : '',
        name: name, username: username,
        password: el.querySelector('#tm-pass').value || Math.random().toString(36).slice(2, 10),
        email: el.querySelector('#tm-email').value.trim(),
        phone: phone, notifyEmail: true, notifyWhatsapp: !!phone
      };
      try {
        const created = await Api.create('users', data);
        modal('<h3>✅ ' + I18n.t('أُنشئ الحساب — سلّم هذه البيانات لصاحبها') + '</h3>' +
          '<div class="m-sub">' + I18n.t('كلمة المرور تظهر الآن مرة واحدة فقط ولا يمكن استرجاعها لاحقاً (مشفرة في النظام)') + '</div>' +
          '<div class="card" style="padding:16px">' +
          '<div>' + VS.orgRoleLabel(orgRole) + ' — <b>' + esc(name) + '</b></div>' +
          '<div class="mt">' + I18n.t('👤 اسم المستخدم: ') + '<b class="num">' + esc(username) + '</b></div>' +
          '<div class="mt">' + I18n.t('🔑 كلمة المرور: ') + '<b class="num">' + esc(created.password || data.password) + '</b></div></div>' +
          '<div class="m-actions"><button class="btn" data-close-modal="1">' + I18n.t('تم التسليم') + '</button></div>');
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });

    el.querySelectorAll('[data-tdel]').forEach(function (b) {
      b.addEventListener('click', async function () {
        if (!confirm(I18n.t('حذف هذا العضو؟'))) return;
        try { await Api.remove('users', b.getAttribute('data-tdel')); toast(I18n.t('حُذف العضو')); ctx.refresh(); }
        catch (e) { toast(e.message, true); }
      });
    });
  }

  /** تعديل حساب مستخدم قائم — الاسم والتواصل، وربطه بمقاول/مشاريع محدَّدة، وإعادة تعيين كلمة المرور اختيارياً */
  function openEditUser(ctx, id) {
    const u = (ctx.S.users || []).find(function (x) { return x.id === id; });
    if (!u) return;
    const allProjects = (ctx.Sall || ctx.S).projects;
    let scopeHtml = '';
    if (u.role === 'contractor') {
      const projOfCurrent = (function () {
        const c = (ctx.Sall || ctx.S).contractors.find(function (x) { return x.id === u.contractorId; });
        return c ? c.projectId : ((allProjects[0] && allProjects[0].id) || '');
      })();
      scopeHtml =
        (allProjects.length > 1 ? '<label class="fl">' + I18n.t('المشروع') + '</label><select class="inp" id="eu-project">' +
          allProjects.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === projOfCurrent ? ' selected' : '') + '>🏗️ ' + esc(p.name) + '</option>'; }).join('') + '</select>' : '') +
        '<label class="fl">' + I18n.t('ربط بالمقاول') + '</label><select class="inp" id="eu-cont"></select>';
    } else if (u.role === 'consultant') {
      const cur = (u.projectIds && u.projectIds[0]) || '';
      scopeHtml = '<label class="fl">' + I18n.t('المشروع (يرى بياناته فقط)') + '</label><select class="inp" id="eu-project">' +
        '<option value="">🗂️ ' + I18n.t('كل المشاريع') + '</option>' +
        allProjects.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === cur ? ' selected' : '') + '>🏗️ ' + esc(p.name) + '</option>'; }).join('') + '</select>';
    } else if (u.role === 'project_manager') {
      const cur = (u.projectIds && u.projectIds[0]) || '';
      scopeHtml = '<label class="fl">' + I18n.t('المشروع (إلزامي — يرى بياناته فقط)') + '</label><select class="inp" id="eu-project">' +
        allProjects.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === cur ? ' selected' : '') + '>🏗️ ' + esc(p.name) + '</option>'; }).join('') + '</select>';
    } else if (u.role === 'owner') {
      const cur = u.projectIds || [];
      scopeHtml = '<label class="fl">' + I18n.t('مشروع المالك (يرى صفحة مشروعه فقط)') + '</label>' +
        allProjects.map(function (p) {
          return '<label class="fl flex" style="cursor:pointer;margin:4px 0"><input type="checkbox" class="eu-proj" value="' + esc(p.id) + '"' +
            (cur.indexOf(p.id) !== -1 ? ' checked' : '') + '> 🏗️ ' + esc(p.name) + '</label>';
        }).join('');
    }
    const m = modal(
      '<h3>✏️ ' + I18n.t('تعديل بيانات المستخدم') + '</h3>' +
      '<label class="fl">' + I18n.t('الاسم الكامل') + '</label><input class="inp" id="eu-name" value="' + esc(u.name) + '">' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('البريد الإلكتروني (للإشعارات)') + '</label><input class="inp num" id="eu-email" type="email" dir="ltr" value="' + esc(u.email || '') + '"></div>' +
      '<div><label class="fl">' + I18n.t('الجوال (واتساب)') + '</label><input class="inp num" id="eu-phone" dir="ltr" value="' + esc(u.phone || '') + '"></div></div>' +
      '<label class="fl">' + I18n.t('كلمة مرور جديدة (اتركها فارغة للإبقاء على الحالية)') + '</label><input class="inp num" id="eu-pass" placeholder="••••••••" dir="ltr">' +
      '<div id="eu-scope">' + scopeHtml + '</div>' +
      '<div class="m-actions"><button class="btn" id="eu-save">' + I18n.t('حفظ التعديلات') + '</button><button class="btn mutedb" id="eu-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    m.querySelector('#eu-cancel').addEventListener('click', function () { m.remove(); });

    if (u.role === 'contractor') {
      const projSel = m.querySelector('#eu-project');
      const contSel = m.querySelector('#eu-cont');
      function fillContractors() {
        const pid = projSel ? projSel.value : (allProjects[0] && allProjects[0].id);
        const list = ((ctx.Sall || ctx.S).contractors || []).filter(function (c) { return c.projectId === pid; });
        contSel.innerHTML = list.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === u.contractorId ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('');
      }
      fillContractors();
      if (projSel) projSel.addEventListener('change', fillContractors);
    }

    m.querySelector('#eu-save').addEventListener('click', async function () {
      const name = m.querySelector('#eu-name').value.trim();
      if (!name) { toast(I18n.t('أدخل اسم المستخدم')); return; }
      const patch = {
        name: name,
        email: m.querySelector('#eu-email').value.trim(),
        phone: m.querySelector('#eu-phone').value.trim()
      };
      const newPass = m.querySelector('#eu-pass').value;
      if (newPass) patch.password = newPass;
      if (u.role === 'contractor') {
        const contSel = m.querySelector('#eu-cont');
        if (!contSel || !contSel.value) { toast(I18n.t('اختر المقاول المطلوب ربط الحساب به'), true); return; }
        patch.contractorId = contSel.value;
      } else if (u.role === 'consultant') {
        const projSel = m.querySelector('#eu-project');
        patch.projectIds = (projSel && projSel.value) ? [projSel.value] : null;
      } else if (u.role === 'project_manager') {
        const projSel = m.querySelector('#eu-project');
        if (!projSel || !projSel.value) { toast(I18n.t('حدد مشروع مدير المشروع — لا يمكن أن يبقى بلا مشروع'), true); return; }
        patch.projectIds = [projSel.value];
      } else if (u.role === 'owner') {
        const checks = m.querySelectorAll('.eu-proj:checked');
        if (!checks.length) { toast(I18n.t('حدد مشروع المالك — المالك يرى صفحة مشروعه'), true); return; }
        patch.projectIds = Array.prototype.map.call(checks, function (c) { return c.value; });
      }
      try {
        await Api.update('users', id, patch);
        m.remove();
        toast('✅ ' + I18n.t('تم حفظ التعديلات'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  // ============ سجل النظام (Audit Log) ============
  const AUDIT_ACTIONS = {
    login: ['🔑', I18n.t('دخول'), 'p-info'], create: ['➕', I18n.t('إضافة'), 'p-ok'],
    update: ['✏️', I18n.t('تعديل'), 'p-warn'], delete: ['🗑️', I18n.t('حذف'), 'p-danger'],
    review: ['✍️', I18n.t('قرار اعتماد'), 'p-info'], send: ['📨', I18n.t('إرسال تقرير'), 'p-ok'],
    upload: ['📎', I18n.t('رفع ملف'), 'p-muted'], snapshot: ['📸', I18n.t('لقطة كاميرا'), 'p-muted']
  };
  const auditState = { filter: 'all', q: '' };

  function renderAudit(el, ctx) {
    const log = ctx.S.auditLog || [];
    const filtered = log.filter(function (a) {
      if (auditState.filter !== 'all' && a.action !== auditState.filter) return false;
      if (auditState.q && (a.userName + ' ' + a.target).indexOf(auditState.q) === -1) return false;
      return true;
    });

    el.innerHTML =
      '<div class="card"><div class="flex" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:12px">' +
      '<h3 style="margin:0">' + I18n.t('📜 سجل النظام ') + '<span class="hint">' + I18n.t('توثيق كامل: من فعل ماذا ومتى — ') + log.length + I18n.t(' حدث') + '</span></h3>' +
      '<input class="inp" id="au-q" placeholder="' + I18n.t('🔍 بحث بالاسم أو العملية...') + '" style="max-width:260px" value="' + esc(auditState.q) + '"></div>' +
      '<div class="tabs">' +
      '<div class="tab ' + (auditState.filter === 'all' ? 'active' : '') + '" data-af="all">' + I18n.t('الكل') + '</div>' +
      Object.keys(AUDIT_ACTIONS).map(function (k) {
        const n = log.filter(function (a) { return a.action === k; }).length;
        if (!n) return '';
        return '<div class="tab ' + (auditState.filter === k ? 'active' : '') + '" data-af="' + k + '">' +
          AUDIT_ACTIONS[k][0] + ' ' + I18n.t(AUDIT_ACTIONS[k][1]) + ' <span class="muted num">' + n + '</span></div>';
      }).join('') + '</div>' +
      (filtered.length ?
        '<div class="tbl-wrap" style="max-height:65vh;overflow-y:auto"><table class="tbl"><thead><tr>' +
        '<th>' + I18n.t('الوقت') + '</th><th>' + I18n.t('المستخدم') + '</th><th>' + I18n.t('الدور') + '</th><th>' + I18n.t('العملية') + '</th><th>' + I18n.t('التفاصيل') + '</th></tr></thead><tbody>' +
        filtered.map(function (a) {
          const m = AUDIT_ACTIONS[a.action] || ['•', a.action, 'p-muted'];
          return '<tr><td class="small muted num" style="white-space:nowrap">' + esc(a.time) + '</td>' +
            '<td class="small"><b>' + esc(a.userName) + '</b></td>' +
            '<td class="small">' + esc(I18n.t(ROLE_NAMES[a.role] || a.role)) + '</td>' +
            '<td><span class="pill ' + m[2] + '">' + m[0] + ' ' + I18n.t(m[1]) + '</span></td>' +
            '<td class="small">' + esc(a.target) + '</td></tr>';
        }).join('') + '</tbody></table></div>'
        : '<div class="empty"><div class="e-ico">📜</div>' + I18n.t('لا أحداث مطابقة') + '</div>') +
      '</div>';

    el.querySelectorAll('[data-af]').forEach(function (t) {
      t.addEventListener('click', function () { auditState.filter = t.getAttribute('data-af'); renderAudit(el, ctx); });
    });
    const q = el.querySelector('#au-q');
    q.addEventListener('input', function () {
      auditState.q = q.value.trim();
      renderAudit(el, ctx);
      const q2 = el.querySelector('#au-q'); q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length);
    });
  }

  // ============ رفع BIM وربط الكميات (الاستشاري) ============
  function renderBimUpload(el, ctx) {
    const P = ctx.S.projects[0];
    el.innerHTML =
      '<div class="grid g2">' +
      '<div class="card"><h3>' + I18n.t('🏢 رفع نموذج BIM') + '</h3>' +
      '<div class="m-sub">' + I18n.t('ارفع نموذج المشروع (IFC / RVT / NWD) ليُعرض للمالك في صفحة "رؤية المشروع" مربوطاً بجدول الكميات.') + '</div>' +
      '<label class="fl">' + I18n.t('ملف النموذج') + '</label><input class="inp" id="bim-file" type="file" accept=".ifc,.rvt,.nwd,.nwc">' +
      '<label class="fl">' + I18n.t('إصدار النموذج') + '</label><input class="inp" id="bim-rev" placeholder="Rev-04 - يوليو 2026" value="Rev-04 - يوليو 2026">' +
      '<div class="m-actions"><button class="btn block" id="bim-up">' + I18n.t('رفع النموذج وربطه بجدول الكميات') + '</button></div>' +
      (function () {
        const bm = (ctx.S.bimModels || [])[ctx.S.bimModels ? ctx.S.bimModels.length - 1 : 0];
        return bm ? '<div class="sig">' + I18n.t('النموذج الحالي: ') + esc(bm.name) + ' · ' + esc(bm.rev || '') + ' · ' + esc(bm.date || '') +
          I18n.t(' · مرتبط بـ ') + '<b class="num">' + ctx.S.boqItems.length + '</b>' + I18n.t(' بند — الإدارة الكاملة في صفحة "إدارة BIM"') + '</div>' : '<div class="empty small mt">' + I18n.t('لم يُرفع نموذج بعد') + '</div>';
      })() + '</div>' +

      '<div class="card"><h3>' + I18n.t('🔗 حالة ربط جدول الكميات بالنموذج') + '</h3>' +
      P.disciplines.map(function (d) {
        const n = ctx.S.boqItems.filter(function (b) { return b.discipline === d.id; }).length;
        return '<div class="flex" style="justify-content:space-between;border-bottom:1px solid rgba(34,44,64,.5);padding:10px 2px">' +
          '<span>' + d.icon + ' ' + esc(I18n.t(d.name)) + '</span>' +
          '<span class="small"><b class="num">' + n + '</b>' + I18n.t(' بند مربوط ') + '<span class="pill p-ok">✓</span></span></div>';
      }).join('') +
      '<div class="small muted mt">' + I18n.t('💡 كل بند كميات مربوط بعناصر النموذج، فيتلوّن العنصر ساطعاً في عرض المالك عند اكتمال البند واعتماد مستخلصه.') + '</div></div></div>' +

      '<div class="card mt"><h3>' + I18n.t('📐 سجل مخططات المشروع ') + '<span class="hint">' + I18n.t('كل مخطط يرتبط بدور وتخصص وجدول كمياته — فيظهر داكناً/ساطعاً للمالك حسب التنفيذ') + '</span></h3>' +
      '<div class="grid" style="grid-template-columns:2fr 1fr 1fr 1fr 1.1fr;gap:8px;margin-bottom:14px">' +
      '<div><label class="fl">' + I18n.t('اسم المخطط') + '</label><input class="inp" id="pd-title" placeholder="' + I18n.t('المسقط المعماري - ...') + '"></div>' +
      '<div><label class="fl">' + I18n.t('الدور') + '</label><select class="inp" id="pd-floor">' +
      P.floors.map(function (f) { return '<option value="' + f.id + '">' + esc(f.name) + '</option>'; }).join('') +
      '<option value="ELEV">' + I18n.t('الواجهات') + '</option></select></div>' +
      '<div><label class="fl">' + I18n.t('المنطقة') + '</label><select class="inp" id="pd-zone"><option value="">' + I18n.t('كامل الدور') + '</option>' +
      ((VS.ZONE_NAMES || []).map(function (zn, zi) { return '<option value="' + zi + '">' + esc(I18n.t(zn)) + '</option>'; }).join('')) + '</select></div>' +
      '<div><label class="fl">' + I18n.t('التخصص') + '</label><select class="inp" id="pd-disc">' +
      P.disciplines.map(function (d) { return '<option value="' + d.id + '">' + d.icon + ' ' + esc(I18n.t(d.name)) + '</option>'; }).join('') + '</select></div>' +
      '<div><label class="fl">' + I18n.t('الملف') + '</label><input class="inp" id="pd-file" type="file" accept=".dwg,.dxf,.pdf,.png,.jpg,.jpeg,.webp"></div>' +
      '</div>' +
      '<button class="btn sm mb" id="pd-add">' + I18n.t('➕ رفع المخطط وربطه بجدول الكميات') + '</button>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + I18n.t('المرجع') + '</th><th>' + I18n.t('المخطط') + '</th><th>' + I18n.t('الدور') + '</th><th>' + I18n.t('المنطقة') + '</th><th>' + I18n.t('التخصص') + '</th><th>' + I18n.t('التاريخ') + '</th><th>' + I18n.t('الربط') + '</th></tr></thead><tbody>' +
      (ctx.S.planDrawings || []).map(function (dr) {
        const d = discOf(ctx, dr.discipline);
        const nLinked = (ctx.S.drawingMappings || []).filter(function (m) { return m.drawingId === dr.id; }).length;
        const zoneLbl = (dr.zone == null || dr.zone === '') ? I18n.t('كامل الدور') : I18n.t((VS.ZONE_NAMES || [])[Number(dr.zone)] || ('منطقة ' + dr.zone));
        return '<tr><td class="num small"><b>' + esc(dr.ref) + '</b></td><td>' + esc(dr.title) + '<div class="small muted">📎 ' + VS.att(dr.file) + '</div></td>' +
          '<td class="small">' + (dr.floor === 'ELEV' ? I18n.t('الواجهات') : esc(VS.floorName(ctx, dr.floor))) + '</td>' +
          '<td class="small">' + esc(zoneLbl) + '</td>' +
          '<td class="small">' + d.icon + ' ' + esc(I18n.t(d.name)) + '</td>' +
          '<td class="small muted num">' + esc(dr.date || '') + '</td>' +
          '<td>' + (nLinked ? '<span class="pill p-ok">' + nLinked + ' ' + I18n.t('منطقة مربوطة') + '</span>' : '<span class="pill p-muted">' + I18n.t('غير مربوط') + '</span>') + '</td>' +
          '<td><button class="btn ghost sm" data-dview="' + esc(dr.id) + '">' + I18n.t('فتح') + ' ↗</button></td></tr>';
      }).join('') + '</tbody></table></div></div>';

    el.querySelector('#bim-up').addEventListener('click', async function () {
      const f = el.querySelector('#bim-file').files[0];
      if (!f) { toast(I18n.t('اختر ملف النموذج أولاً'), true); return; }
      const btn = el.querySelector('#bim-up');
      btn.disabled = true;
      try {
        const fileRec = await Api.upload(f);
        await Api.create('bimModels', {
          name: f.name, rev: el.querySelector('#bim-rev').value || '',
          source: 'local', url: fileRec.url || '', size: f.size, by: ctx.U.name, linkedBoq: true
        });
        toast(I18n.t('✅ رُفع النموذج "') + f.name + I18n.t('" وربط بجدول الكميات — أصبح مرئياً للمالك في صفحة رؤية المشروع'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); btn.disabled = false; }
    });

    el.querySelectorAll('[data-dview]').forEach(function (b) {
      b.addEventListener('click', function () {
        const dr = (ctx.S.planDrawings || []).find(function (x) { return x.id === b.getAttribute('data-dview'); });
        if (dr) window.DrawingViewer.open(ctx, 'planDrawings', dr, { canEdit: true, canReview: false, showMap: true, canMap: ['consultant', 'project_manager', 'admin'].indexOf(ctx.U.role) !== -1 });
      });
    });
    el.querySelector('#pd-add').addEventListener('click', async function () {
      const title = el.querySelector('#pd-title').value.trim();
      if (!title) { toast(I18n.t('أدخل اسم المخطط'), true); return; }
      const f = el.querySelector('#pd-file').files[0];
      if (!f) { toast(I18n.t('اختر ملف المخطط أولاً'), true); return; }
      const btn = el.querySelector('#pd-add');
      btn.disabled = true;
      try {
        const fileRec = await Api.upload(f);
        const zoneVal = el.querySelector('#pd-zone').value;
        await Api.create('planDrawings', {
          title: title,
          floor: el.querySelector('#pd-floor').value,
          zone: zoneVal === '' ? null : Number(zoneVal),
          discipline: el.querySelector('#pd-disc').value,
          file: fileRec, by: ctx.U.name
        });
        toast(I18n.t('✅ رُفع المخطط وربط بجدول كميات الدور — سيظهر في خريطة الإنجاز ويضيء مع اعتماد الكميات'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); btn.disabled = false; }
    });
  }

  // ============ صفحات المقاول ============
  const CONT_TABS = APPROVAL_TABS.concat([
    { col: 'rfis', name: I18n.t('استفسارات RFI'), icon: '❓' },
    { col: 'rfps', name: I18n.t('طلبات العروض RFP'), icon: '📮' },
    { col: 'methodStatements', name: I18n.t('أساليب التنفيذ وITP'), icon: '🧾' },
    { col: 'claims', name: I18n.t('المطالبات وEOT'), icon: '⚖️' }
  ]);
  const contState = { tab: 'shopDrawings' };

  function renderContractorHome(el, ctx) {
    const c = ctx.S.contractors[0];
    if (!c) { el.innerHTML = '<div class="empty">' + I18n.t('لا يوجد عقد مرتبط بحسابك') + '</div>'; return; }
    const sums = VS.summarize(ctx)[0];
    const d = discOf(ctx, c.type);
    const pendingAll = CONT_TABS.reduce(function (a, t) {
      return a + (ctx.S[t.col] || []).filter(function (x) { return x.status === 'pending' || x.status === 'open'; }).length;
    }, 0);

    el.innerHTML =
      '<div class="grid g4 mb">' +
      '<div class="card kpi"><div class="lbl">' + I18n.t('عقد ') + d.icon + ' ' + esc(I18n.t(d.name)) + '</div><div class="val">' + VS.millions(c.contractValue) + '</div>' +
      '<div class="sub num">' + esc(c.startDate) + ' ← ' + esc(c.endDate) + '</div></div>' +
      '<div class="card kpi ' + (sums.delayed ? 'k-danger' : 'k-ok') + '"><div class="lbl">' + I18n.t('نسبة الإنجاز') + '</div><div class="val num">' + sums.progress + '%</div>' +
      '<div class="sub">' + I18n.t('المخطط ') + '<b class="num">' + sums.plannedProgress + '%</b>' + (sums.delayed ? ' · <span class="trend-down">' + I18n.t('متأخر') + '</span>' : ' · <span class="trend-up">' + I18n.t('ضمن الجدول') + '</span>') + '</div></div>' +
      '<div class="card kpi k-info"><div class="lbl">' + I18n.t('المبالغ المستلمة') + '</div><div class="val">' + VS.millions(sums.amountReceived) + '</div>' +
      '<div class="sub num">' + Math.round(sums.amountReceived / c.contractValue * 100) + I18n.t('% من قيمة العقد') + '</div></div>' +
      '<div class="card kpi k-warn"><div class="lbl">' + I18n.t('طلبات قيد المراجعة') + '</div><div class="val num">' + pendingAll + '</div><div class="sub">' + I18n.t('لدى الاستشاري') + '</div></div>' +
      '</div>' +

      '<div class="tabs">' + CONT_TABS.map(function (t) {
        const pending = (ctx.S[t.col] || []).filter(function (x) { return x.status === 'pending' || x.status === 'open'; }).length;
        return '<div class="tab ' + (contState.tab === t.col ? 'active' : '') + '" data-ctab="' + t.col + '">' + t.icon + ' ' + I18n.t(t.name) +
          (pending ? '<span class="n">' + pending + '</span>' : '') + '</div>';
      }).join('') + '</div>' +

      '<div class="card mb"><div class="flex" style="justify-content:space-between;margin-bottom:12px">' +
      '<h3 style="margin:0">' + I18n.t((CONT_TABS.find(function (t) { return t.col === contState.tab; }) || {}).name) + '</h3>' +
      '<button class="btn sm" id="ct-new">' + I18n.t('➕ رفع طلب جديد') + '</button></div>' +
      renderContractorList(ctx) + '</div>' +

      renderTechInbox(ctx);

    el.querySelectorAll('[data-ctab]').forEach(function (t) {
      t.addEventListener('click', function () { contState.tab = t.getAttribute('data-ctab'); renderContractorHome(el, ctx); });
    });
    el.querySelector('#ct-new').addEventListener('click', function () { openSubmitModal(ctx); });
    el.querySelectorAll('[data-thread]').forEach(function (b) {
      b.addEventListener('click', function () {
        const parts = b.getAttribute('data-thread').split('|');
        const it = (ctx.S[parts[0]] || []).find(function (x) { return x.id === parts[1]; });
        if (it) openThreadModal(ctx, parts[0], it);
      });
    });
    // المقاول يفتح المستند: يرى ترميز الاستشاري، وبعد البت يرد على الملاحظات
    // على نفس النسخة ويعيد التقديم (بلا ملفات مكررة)
    function openForContractor(id) {
      const it = (ctx.S[contState.tab] || []).find(function (x) { return x.id === id; });
      if (it) window.DrawingViewer.open(ctx, contState.tab, it, { canEdit: false, canReview: false, canRespond: true });
    }
    el.querySelectorAll('[data-dview]').forEach(function (b) {
      b.addEventListener('click', function () { openForContractor(b.getAttribute('data-dview')); });
    });
    el.querySelectorAll('[data-resub]').forEach(function (b) {
      b.addEventListener('click', function () { openForContractor(b.getAttribute('data-resub')); });
    });
  }

  function renderContractorList(ctx) {
    const tab = contState.tab;
    const items = (ctx.S[tab] || []).slice().reverse();
    if (!items.length) return '<div class="empty"><div class="e-ico">📭</div>' + I18n.t('لا طلبات بعد — ارفع أول طلب') + '</div>';
    const hasAmount = tab === 'changeOrders' || tab === 'payments' || tab === 'claims';
    return '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + I18n.t('المرجع') + '</th><th>' + I18n.t('العنوان') + '</th>' +
      (hasAmount ? '<th>' + I18n.t('القيمة') + '</th>' : '') +
      '<th>' + I18n.t('التاريخ') + '</th><th>' + I18n.t('الحالة') + '</th><th>' + I18n.t('رد الاستشاري') + '</th><th></th></tr></thead><tbody>' +
      items.map(function (it) {
        const reply = (tab === 'rfis' || tab === 'rfps') ? it.answer : it.notes;
        const nComments = commentsFor(ctx, tab, it.id).length;
        const canRespond = it.status === 'rejected' || it.status === 'approved_notes';
        return '<tr><td class="num small"><b>' + esc(it.ref) + '</b>' +
          (it.docCode ? '<div class="muted" style="font-size:10px;color:var(--accent2)">' + esc(it.docCode) + '</div>' : '') + '</td>' +
          '<td>' + esc(it.title) + ' ' + window.DrawingViewer.btn(it) +
          (it.question ? '<div class="small muted" style="max-width:300px">' + esc(it.question) + '</div>' : '') +
          (it.kind === 'eot' ? '<div class="small muted num">' + I18n.t('تمديد +') + (it.days || 0) + I18n.t(' يوم') + '</div>' : '') +
          (it.kind === 'itp' ? '<div class="small muted">' + I18n.t('خطة فحص ITP') + '</div>' : '') +
          ((it.revisions || []).length ? '<div class="small muted">🗂 ' + (it.revisions.length + 1) + ' ' + I18n.t('نسخ على نفس المستند') + '</div>' : '') + '</td>' +
          (hasAmount ? '<td>' + money(it.amount) + '</td>' : '') +
          '<td class="small muted num">' + esc(it.date) + '</td><td>' + pill(it.status) + '</td>' +
          '<td class="small" style="max-width:240px">' + (reply ? esc(reply) : '<span class="muted">—</span>') +
          (it.signature ? '<div class="sig">✍️ ' + esc(it.signature) + ' · ' + esc(it.signDate) + '</div>' : '') + '</td>' +
          '<td><div class="flex" style="gap:4px;flex-wrap:wrap">' +
          (canRespond ? '<button class="btn sm" data-resub="' + it.id + '">🔄 ' + I18n.t('الرد وإعادة التقديم') + '</button>' : '') +
          '<button class="btn ghost sm" data-thread="' + tab + '|' + esc(it.id) + '">💬' + (nComments ? ' ' + nComments : '') + '</button>' +
          '</div></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /** ما يوجهه المكتب الفني للمقاول: NCR، تعليمات، ملاحظات، سلامة، اختبارات */
  function renderTechInbox(ctx) {
    const sections = [
      { col: 'ncrs', name: '🚫 تقارير عدم المطابقة الموجهة لك', line: function (it) { return esc(it.title) + (it.correctiveAction ? ' — <span style="color:var(--ok)">' + esc(it.correctiveAction) + '</span>' : ''); } },
      { col: 'siteInstructions', name: '📢 تعليمات موقعية', line: function (it) { return esc(it.title) + '<div class="small muted">' + esc(it.details || '') + '</div>'; } },
      { col: 'snags', name: '📌 ملاحظات التسليم المطلوب إغلاقها', line: function (it) { return esc(it.title) + ' <span class="small muted">(' + esc(VS.floorName(ctx, it.location)) + ')</span>'; } },
      { col: 'hseReports', name: '🦺 ملاحظات السلامة', line: function (it) { return esc(it.title); } },
      { col: 'materialTests', name: '🧪 نتائج اختبارات موادك', line: function (it) { return esc(it.title) + ' — <b class="num">' + esc(it.value || '') + '</b>'; }, statusKey: 'result' }
    ];
    const cards = sections.map(function (s) {
      const items = (ctx.S[s.col] || []);
      if (!items.length) return '';
      return '<div class="card"><h3>' + I18n.t(s.name) + '</h3>' +
        items.map(function (it) {
          return '<div class="flex" style="justify-content:space-between;border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:8px;background:var(--bg2)">' +
            '<div class="small" style="flex:1">' + s.line(it) + '</div>' +
            '<div>' + pill(it[s.statusKey || 'status']) + '</div></div>';
        }).join('') + '</div>';
    }).filter(Boolean).join('');
    return cards ? '<h3 class="mb" style="margin-top:24px">' + I18n.t('📥 موجه إليك من المكتب الفني') + '</h3><div class="grid g2">' + cards + '</div>' : '';
  }

  function openSubmitModal(ctx) {
    const tab = contState.tab;
    const meta = CONT_TABS.find(function (t) { return t.col === tab; });
    const needAmount = tab === 'changeOrders' || tab === 'payments' || tab === 'claims';
    const isPayment = tab === 'payments';
    const isWir = tab === 'wirs';
    const P = ctx.S.projects[0];
    // بنود هذا المشروع فقط — لا بنود أي مشروع آخر، حتى لو توسّع النظام مستقبلاً لتعدّد المشاريع
    const myBoq = (ctx.S.boqItems || []).filter(function (b) { return !P || b.projectId === P.id; });
    // السقف الأقصى لنسبة أي بند = المعتمَد والمنفَّذ فعلياً حالياً (min(approvedQty,executedQty))، لا
    // 100% بلا قيد كما كان سابقاً — فلا يمكن المطالبة بأكثر مما اعتمده الاستشاري بدليل موثَّق فعلاً
    function ceilingPctOf(b) {
      const ceiling = Math.min(Number(b.approvedQty) || 0, Number(b.executedQty) || 0);
      return b.qty ? Math.round(ceiling / b.qty * 1000) / 10 : 0;
    }
    // قائمة واحدة قابلة للبحث: كل بند يبدأ بزر "+ إضافة"؛ الضغط عليه يحوّل ذلك الصف نفسه إلى حقل
    // إدخال % مباشرة (بدل قائمة منسدلة منفصلة عن المرجع) — فيرى المقاول كل البنود دفعة واحدة
    // ويختار منها بضغطة واحدة، لا بالبحث داخل خيارات <select> طويلة النص
    const boqPickerHtml = !isPayment ? '' :
      '<label class="fl">' + I18n.t('بنود المستخلص') + ' <span class="hint">' + I18n.t('ابحث، اضغط «+ إضافة» على البند، ثم أدخل النسبة الجديدة') + '</span></label>' +
      (myBoq.length ?
        '<input class="inp" id="sb-boq-search" placeholder="' + I18n.t('ابحث بالكود أو الوصف أو الدور...') + '" style="margin-bottom:8px">' +
        '<div class="m-boq-table-wrap"><table class="m-boq-table"><thead><tr>' +
        '<th>' + I18n.t('الكود') + '</th><th>' + I18n.t('البند') + '</th><th>' + I18n.t('الكمية') + '</th>' +
        '<th>' + I18n.t('% الحالي') + '</th><th>' + I18n.t('الحد الأقصى') + '</th><th></th>' +
        '</tr></thead><tbody id="sb-boq-tbody">' +
        myBoq.map(function (b) {
          const ceilingPct = ceilingPctOf(b);
          const searchKey = ((b.code || '') + ' ' + (b.description || '') + ' ' + (b.floor || '')).toLowerCase();
          return '<tr data-boq-row="' + esc(b.id) + '" data-search="' + esc(searchKey) + '"' + (ceilingPct <= 0 ? ' class="m-boq-zero"' : '') + '>' +
            '<td class="num small">' + esc(b.code || '') + '</td>' +
            '<td>' + esc(b.description) + '<div class="small muted">' + esc(b.floor === 'ALL' ? I18n.t('كامل المشروع') : b.floor) + '</div></td>' +
            '<td class="num small">' + (b.qty || 0) + ' <span class="muted">' + esc(I18n.t(b.unit || '')) + '</span></td>' +
            '<td class="num small">' + (b.progress || 0) + '%</td>' +
            '<td class="num small" style="color:var(--status-ok)">' + ceilingPct + '%</td>' +
            '<td class="m-boq-action">' +
              (ceilingPct > 0
                ? '<button class="btn ghost sm" data-boq-add="' + esc(b.id) + '">+ ' + I18n.t('إضافة') + '</button>'
                : '<span class="small muted">—</span>') +
            '</td>' +
            '</tr>';
        }).join('') +
        '</tbody></table></div>' +
        '<div class="small muted mt" id="sb-boq-empty" style="display:none">' + I18n.t('لا بنود مطابقة للبحث') + '</div>'
        : '<div class="small muted" style="margin:10px 0">' + I18n.t('لا بنود كميات في هذا المشروع بعد') + '</div>');

    const formHtml =
      '<label class="fl">' + I18n.t('العنوان / الوصف') + '</label><input class="inp" id="sb-title">' +
      (tab === 'rfis' ? '<label class="fl">' + I18n.t('نص الاستفسار الفني') + '</label><textarea class="inp" id="sb-question" rows="3" placeholder="' + I18n.t('اشرح التعارض أو المعلومة المطلوبة مع ذكر رقم المخطط...') + '"></textarea>' : '') +
      (tab === 'rfps' ? '<label class="fl">' + I18n.t('موجه إلى') + '</label><select class="inp" id="sb-to"><option value="consultant">📐 ' + I18n.t('الاستشاري') + '</option><option value="owner">👁 ' + I18n.t('المالك') + '</option></select>' +
        '<label class="fl">' + I18n.t('تفاصيل العرض / الطلب') + '</label><textarea class="inp" id="sb-question" rows="3" placeholder="' + I18n.t('اشرح العرض البديل أو الطلب مع أثره الفني والمالي...') + '"></textarea>' : '') +
      (tab === 'methodStatements' ? '<label class="fl">' + I18n.t('النوع') + '</label><select class="inp" id="sb-kind"><option value="ms">' + I18n.t('أسلوب تنفيذ MS') + '</option><option value="itp">' + I18n.t('خطة فحص ITP') + '</option></select>' : '') +
      (tab === 'claims' ? '<label class="fl">' + I18n.t('نوع المطالبة') + '</label><select class="inp" id="sb-kind"><option value="eot">' + I18n.t('تمديد مدة EOT') + '</option><option value="cost">' + I18n.t('مطالبة مالية') + '</option></select>' : '') +
      (needAmount ? '<label class="fl">' + I18n.t('القيمة (ر.س)') + '</label><input class="inp num" id="sb-amount" type="number">' : '') +
      (tab === 'changeOrders' || tab === 'claims' ? '<label class="fl">' + I18n.t('الأيام الإضافية المطلوبة') + '</label><input class="inp num" id="sb-days" type="number" value="0">' : '') +
      // مرجع الجدول الزمني المعتمد — ليرى المقاول والاستشاري أثر أيام أمر التغيير على الجدول الرسمي فعلياً
      (tab === 'changeOrders' ? (function () {
        const tasks = (ctx.S.scheduleTasks || []).slice().sort(function (a, b) { return String(a.endPlanned || '').localeCompare(String(b.endPlanned || '')); });
        const P2 = ctx.S.projects[0];
        if (!tasks.length) {
          return '<div class="card" style="padding:10px 14px;margin:4px 0 10px"><b class="small">📅 ' + I18n.t('الجدول الزمني المعتمد') + '</b>' +
            '<div class="small muted mt">' + I18n.t('لا يوجد جدول زمني معتمد لهذا المشروع بعد.') + '</div></div>';
        }
        const upcoming = tasks.filter(function (t) { return (t.progress || 0) < 100; }).slice(0, 5);
        return '<div class="card" style="padding:10px 14px;margin:4px 0 10px">' +
          '<b class="small">📅 ' + I18n.t('الجدول الزمني المعتمد') + ' <span class="hint">' + I18n.t('ليتّضح أثر الأيام الإضافية على الجدول الرسمي') + '</span></b>' +
          '<div class="small muted mt">' + I18n.t('تاريخ الانتهاء المخطط: ') + '<b class="num">' + esc(P2.endPlanned || '—') + '</b>' +
          (P2.endForecast && P2.endForecast !== P2.endPlanned ? ' · ' + I18n.t('المتوقع حالياً: ') + '<b class="num">' + esc(P2.endForecast) + '</b>' : '') + '</div>' +
          (upcoming.length ? '<div class="small mt" style="max-height:110px;overflow-y:auto">' +
            upcoming.map(function (t) {
              return '<div class="flex" style="justify-content:space-between;padding:3px 0;border-top:1px solid rgba(255,255,255,.06)">' +
                '<span>' + esc(t.name) + '</span><span class="num muted">' + esc(t.endPlanned || '—') + ' · ' + (t.progress || 0) + '%</span></div>';
            }).join('') + '</div>' : '') +
          '</div>';
      })() : '') +
      (isWir ? '<label class="fl">' + I18n.t('الموقع / الدور') + '</label><select class="inp" id="sb-loc">' +
        ctx.S.projects[0].floors.map(function (f) { return '<option value="' + f.id + '">' + esc(f.name) + '</option>'; }).join('') + '</select>' : '') +
      boqPickerHtml +
      '<label class="fl">' + I18n.t('المرفقات (المخطط / الداتا شيت / المستندات)') + '</label><input class="inp" id="sb-file" type="file" multiple>' +
      '<div class="m-actions"><button class="btn" id="sb-ok">' + I18n.t('إرسال للاستشاري') + '</button><button class="btn mutedb" id="sb-cancel">' + I18n.t('إلغاء') + '</button></div>';

    const m = modal(
      '<h3>' + I18n.t('➕ رفع ') + I18n.t(meta.name) + '</h3>' +
      '<div class="m-sub">' + I18n.t('سيصل الطلب للاستشاري للمراجعة والاعتماد أو الرفض — يُعطى رقم مرجع تلقائياً') +
      (isPayment && P ? ' · ' + I18n.t('المشروع: ') + '<b>' + esc(P.name || '') + '</b>' : '') + '</div>' +
      formHtml,
      isPayment ? 'modal-full' : undefined
    );

    if (isPayment && myBoq.length) {
      // كل صف يبدأ بزر "+ إضافة"؛ الضغط عليه يستبدل الزر بحقل % داخل الصف نفسه (بدل قائمة منفصلة)،
      // فيبقى المقاول يرى كل البنود في مكان واحد ويعرف فوراً ما الذي اختاره وما تبقّى متاحاً
      function addRow(id) {
        const b = myBoq.find(function (x) { return x.id === id; });
        if (!b) return;
        const row = m.querySelector('tr[data-boq-row="' + id + '"]');
        if (!row) return;
        const ceilingPct = ceilingPctOf(b);
        const cell = row.querySelector('.m-boq-action');
        cell.innerHTML =
          '<div class="m-boq-pctwrap">' +
          '<input class="inp num m-boq-pct" type="number" min="0" max="' + ceilingPct + '" step="any" placeholder="%" data-boq-pct="' + esc(id) + '">' +
          '<button class="btn ghost sm" data-boq-remove="' + esc(id) + '">✕</button>' +
          '</div><div class="small muted mt" data-boq-hint="' + esc(id) + '"></div>';
        row.classList.add('m-boq-selected');
        const pctInp = cell.querySelector('[data-boq-pct]');
        const hint = cell.querySelector('[data-boq-hint]');
        function syncHint() {
          const pct = Number(pctInp.value) || 0;
          const amt = b.unitPrice ? Math.round(b.qty * pct / 100 * b.unitPrice) : null;
          hint.textContent = pct > ceilingPct
            ? I18n.t('يتجاوز الحد الأقصى') + ' (' + ceilingPct + '%)'
            : (amt != null ? '≈ ' + amt.toLocaleString('en-US') + ' ' + I18n.t('ر.س') : '');
          hint.style.color = pct > ceilingPct ? 'var(--danger, #ff5a5a)' : '';
        }
        pctInp.addEventListener('input', syncHint);
        pctInp.focus();
        cell.querySelector('[data-boq-remove]').addEventListener('click', function () { removeRow(id); });
      }
      function removeRow(id) {
        const row = m.querySelector('tr[data-boq-row="' + id + '"]');
        if (!row) return;
        row.classList.remove('m-boq-selected');
        row.querySelector('.m-boq-action').innerHTML =
          '<button class="btn ghost sm" data-boq-add="' + esc(id) + '">+ ' + I18n.t('إضافة') + '</button>';
        row.querySelector('[data-boq-add]').addEventListener('click', function () { addRow(id); });
      }
      m.querySelectorAll('[data-boq-add]').forEach(function (btn) {
        btn.addEventListener('click', function () { addRow(btn.getAttribute('data-boq-add')); });
      });
      const searchInp = m.querySelector('#sb-boq-search');
      searchInp.addEventListener('input', function () {
        const q = searchInp.value.trim().toLowerCase();
        let anyVisible = false;
        m.querySelectorAll('tr[data-boq-row]').forEach(function (row) {
          const match = !q || (row.getAttribute('data-search') || '').indexOf(q) !== -1;
          row.style.display = match ? '' : 'none';
          if (match) anyVisible = true;
        });
        m.querySelector('#sb-boq-empty').style.display = anyVisible ? 'none' : '';
      });
    }

    m.querySelector('#sb-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#sb-ok').addEventListener('click', async function () {
      const okBtn = m.querySelector('#sb-ok');
      const data = {
        title: m.querySelector('#sb-title').value
      };
      if (!data.title) { toast(I18n.t('أدخل عنوان الطلب'), true); return; }
      if (needAmount) data.amount = Number(m.querySelector('#sb-amount').value) || 0;
      if (tab === 'changeOrders' || tab === 'claims') data.days = Number(m.querySelector('#sb-days').value) || 0;
      if (tab === 'rfis' || tab === 'rfps') data.question = m.querySelector('#sb-question').value;
      if (tab === 'rfps') data.to = m.querySelector('#sb-to').value;
      if (tab === 'methodStatements' || tab === 'claims') data.kind = m.querySelector('#sb-kind').value;
      if (isWir) data.location = m.querySelector('#sb-loc').value;
      if (isPayment) {
        data.lines = Array.prototype.map.call(m.querySelectorAll('[data-boq-pct]'), function (inp) {
          return { boqItemId: inp.getAttribute('data-boq-pct'), progress: Number(inp.value) || 0 };
        }).filter(function (l) { return l.progress > 0; });
        // تحقق فوري بالواجهة قبل الإرسال — رسالة واضحة بدل انتظار رفض الخادم العام؛ الخادم يتحقق مرة
        // أخرى بصرامة دائماً (هذا لتحسين تجربة الاستخدام فقط، لا بديلاً عن التحقق الفعلي)
        for (const l of data.lines) {
          const bq = myBoq.find(function (b) { return b.id === l.boqItemId; });
          if (!bq) continue;
          const ceiling = Math.min(Number(bq.approvedQty) || 0, Number(bq.executedQty) || 0);
          const ceilingPct = bq.qty ? Math.round(ceiling / bq.qty * 1000) / 10 : 0;
          if (l.progress > ceilingPct + 1e-6) {
            toast(I18n.t('بند') + ' «' + bq.description + '» — ' + I18n.t('المطلوب') + ' ' + l.progress + '% ' + I18n.t('يتجاوز ما اعتمده الاستشاري وتم تنفيذه فعلياً') + ' (' + ceilingPct + '%)', true);
            return;
          }
        }
      }
      // رفع المرفق كان خارج try/catch تماماً — أي فشل فيه (حجم كبير، انقطاع شبكة، رفض الخادم)
      // كان يسقط كـ unhandled promise rejection بلا أي رسالة للمستخدم، فيبدو الزر وكأنه "لا يعمل"
      // رغم أن الطلب فعلياً فشل صامتاً عند رفع الملف لا عند الإرسال نفسه
      okBtn.disabled = true;
      try {
        const files = m.querySelector('#sb-file').files;
        if (files.length) data.file = await Api.upload(files[0]);
        await Api.create(tab, data);
        m.remove();
        toast(I18n.t('✅ أُرسل الطلب للاستشاري'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); okBtn.disabled = false; }
    });
  }

  // ============ موديول المكتب الفني (خدمات استشاري المشروع) ============
  const HSE_KINDS = { violation: I18n.t('مخالفة سلامة'), incident: I18n.t('حادث'), observation: I18n.t('ملاحظة وقائية') };
  const SEVERITIES = { low: [I18n.t('منخفضة'), 'p-muted'], medium: [I18n.t('متوسطة'), 'p-warn'], high: [I18n.t('عالية'), 'p-danger'], minor: [I18n.t('ثانوية'), 'p-warn'], major: [I18n.t('جوهرية'), 'p-danger'], critical: [I18n.t('حرجة'), 'p-danger'] };
  function sev(s) { const v = SEVERITIES[s] || [s, 'p-muted']; return '<span class="pill ' + v[1] + '">' + esc(I18n.t(v[0])) + '</span>'; }
  function sigCell(it) { return it.signature ? '<div class="sig">✍️ ' + esc(it.signature) + ' · ' + esc(it.signDate) + '</div>' : ''; }
  /** عمود مرفق موحّد لكل تبويبات المكتب الفني التي تدعم رفع ملف (hasFile) */
  function attachCol() {
    return { h: I18n.t('المرفق'), r: function (it) { return it.file && it.file.url ? '<a class="btn ghost sm" href="' + esc(it.file.url) + '" target="_blank">📎 ' + I18n.t('فتح') + '</a>' : '<span class="muted small">—</span>'; } };
  }

  const TECH_TABS = [
    { col: 'rfis', name: I18n.t('الاستفسارات الفنية RFI'), icon: '❓', desc: I18n.t('الرد على استفسارات المقاولين وحسم تعارضات المخططات والمواصفات'),
      pendingOf: function (x) { return x.status === 'open'; }, hasFile: true,
      cols: [
        { h: I18n.t('الاستفسار'), r: function (it) { return '<b>' + esc(it.title) + '</b><div class="small muted" style="max-width:340px">' + esc(it.question || '') + '</div>'; } },
        { h: I18n.t('الرد الفني'), r: function (it) { return it.answer ? '<div class="small" style="max-width:300px;color:var(--ok)">' + esc(it.answer) + '</div>' + sigCell(it) : '<span class="muted small">' + I18n.t('بانتظار الرد') + '</span>'; } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' }, { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'title', label: I18n.t('الموضوع'), type: 'text' }, { k: 'question', label: I18n.t('نص الاستفسار'), type: 'textarea' }
      ],
      action: function (ctx, it) {
        if (it.status !== 'open') return null;
        return { label: I18n.t('↩️ رد فني'), run: function () { answerModal(ctx, 'rfis', it, I18n.t('الرد الفني على الاستفسار'), 'answer', { status: 'answered' }); } };
      } },

    { col: 'ncrs', name: I18n.t('عدم المطابقة NCR'), icon: '🚫', desc: I18n.t('رصد الأعمال المخالفة للمواصفات ومتابعة الإجراءات التصحيحية حتى الإغلاق'),
      pendingOf: function (x) { return x.status === 'open'; }, hasFile: true,
      cols: [
        { h: I18n.t('المخالفة'), r: function (it) { return '<b>' + esc(it.title) + '</b><div class="small muted" style="max-width:320px">' + esc(it.description || '') + '</div>'; } },
        { h: I18n.t('الخطورة'), r: function (it) { return sev(it.severity); } },
        { h: I18n.t('الإجراء التصحيحي'), r: function (it) { return it.correctiveAction ? '<div class="small" style="max-width:280px">' + esc(it.correctiveAction) + '</div>' + sigCell(it) : '<span class="muted small">—</span>'; } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' }, { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'title', label: I18n.t('عنوان المخالفة'), type: 'text' }, { k: 'description', label: I18n.t('وصف عدم المطابقة'), type: 'textarea' },
        { k: 'severity', label: I18n.t('الخطورة'), type: 'select', options: [['minor', I18n.t('ثانوية')], ['major', I18n.t('جوهرية')], ['critical', I18n.t('حرجة')]] }
      ],
      action: function (ctx, it) {
        if (it.status !== 'open') return null;
        return { label: I18n.t('✅ إغلاق'), run: function () { answerModal(ctx, 'ncrs', it, I18n.t('الإجراء التصحيحي المنفذ'), 'correctiveAction', { status: 'closed' }); } };
      } },

    { col: 'siteInstructions', name: I18n.t('التعليمات الموقعية'), icon: '📢', desc: I18n.t('إصدار تعليمات ملزمة للمقاولين ومتابعة تنفيذها'),
      pendingOf: function (x) { return x.status === 'issued'; }, hasFile: true,
      cols: [
        { h: I18n.t('التعليمات'), r: function (it) { return '<b>' + esc(it.title) + '</b><div class="small muted" style="max-width:360px">' + esc(it.details || '') + '</div>' + sigCell(it); } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' }, { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'title', label: I18n.t('عنوان التعليمات'), type: 'text' }, { k: 'details', label: I18n.t('التفاصيل'), type: 'textarea' }
      ],
      action: function (ctx, it) {
        if (it.status !== 'issued') return null;
        return { label: I18n.t('✔ تم التنفيذ'), run: function () { quickUpdate(ctx, 'siteInstructions', it, { status: 'done' }); } };
      } },

    { col: 'methodStatements', name: I18n.t('أساليب التنفيذ وITP'), icon: '🧾', desc: I18n.t('اعتماد بيانات طرق التنفيذ وخطط الفحص والاختبار المقدمة من المقاولين'),
      pendingOf: function (x) { return x.status === 'pending'; }, hasFile: true,
      cols: [
        { h: I18n.t('النوع'), r: function (it) { return '<span class="pill p-muted">' + I18n.t(it.kind === 'itp' ? 'خطة فحص ITP' : 'أسلوب تنفيذ MS') + '</span>'; } },
        { h: I18n.t('العنوان'), r: function (it) { return '<b>' + esc(it.title) + '</b>'; } },
        { h: I18n.t('الملاحظات'), r: function (it) { return (it.notes ? '<div class="small">' + esc(it.notes) + '</div>' : '<span class="muted small">—</span>') + sigCell(it); } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' },
        { k: 'kind', label: I18n.t('النوع'), type: 'select', options: [['ms', I18n.t('أسلوب تنفيذ MS')], ['itp', I18n.t('خطة فحص ITP')]] },
        { k: 'ref', label: I18n.t('المرجع'), type: 'text' }, { k: 'title', label: I18n.t('العنوان'), type: 'text' }
      ],
      action: function (ctx, it) {
        if (it.status !== 'pending') return null;
        return { label: I18n.t('✍️ قرار'), run: function () { openReviewModal(ctx, 'methodStatements', it); } };
      } },

    { col: 'materialTests', name: I18n.t('اختبارات المواد'), icon: '🧪', desc: I18n.t('توثيق نتائج الاختبارات المعملية والحقلية (خرسانة، تربة، ضغط، شد...)'),
      pendingOf: function (x) { return x.result === 'fail'; }, hasFile: true,
      cols: [
        { h: I18n.t('الاختبار'), r: function (it) { return '<b>' + esc(it.title) + '</b><div class="small muted">🏛️ ' + esc(it.lab || '') + '</div>'; } },
        { h: I18n.t('المطلوب / النتيجة'), r: function (it) { return '<div class="small num">' + I18n.t('المطلوب: ') + esc(it.target || '—') + '</div><div class="small num"><b>' + I18n.t('النتيجة: ') + esc(it.value || '—') + '</b></div>' + (it.notes ? '<div class="small muted">' + esc(it.notes) + '</div>' : ''); } },
        { h: I18n.t('الحكم'), r: function (it) { return pill(it.result); } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' }, { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'title', label: I18n.t('الاختبار'), type: 'text' }, { k: 'lab', label: I18n.t('المختبر'), type: 'text' },
        { k: 'target', label: I18n.t('القيمة المطلوبة'), type: 'text' }, { k: 'value', label: I18n.t('النتيجة'), type: 'text' },
        { k: 'result', label: I18n.t('الحكم'), type: 'select', options: [['pass', I18n.t('ناجح')], ['fail', I18n.t('راسب')]] },
        { k: 'notes', label: I18n.t('ملاحظات'), type: 'textarea' }
      ],
      statusKey: 'result' },

    { col: 'meetings', name: I18n.t('محاضر الاجتماعات'), icon: '🤝', desc: I18n.t('محاضر اجتماعات التنسيق الأسبوعية وقراراتها'),
      pendingOf: function () { return false; }, noContractor: true, noStatus: true, hasFile: true,
      cols: [
        { h: I18n.t('الاجتماع'), r: function (it) { return '<b>' + esc(it.title) + '</b><div class="small muted">' + I18n.t('الحضور: ') + esc(it.attendees || '') + '</div>'; } },
        { h: I18n.t('أبرز البنود والقرارات'), r: function (it) { return '<ul style="margin-right:16px;font-size:12.5px;line-height:1.9;max-width:380px">' + (it.items || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; } },
        attachCol()
      ],
      fields: [
        { k: 'ref', label: I18n.t('المرجع'), type: 'text' }, { k: 'title', label: I18n.t('عنوان الاجتماع'), type: 'text' },
        { k: 'date', label: I18n.t('التاريخ'), type: 'date' }, { k: 'attendees', label: I18n.t('الحضور'), type: 'text' },
        { k: 'items', label: I18n.t('البنود (سطر لكل بند)'), type: 'lines' }
      ] },

    { col: 'snags', name: I18n.t('قوائم الملاحظات'), icon: '📌', desc: I18n.t('ملاحظات الاستلام الابتدائي (Snag List) ومتابعة إغلاقها قبل التسليم'),
      pendingOf: function (x) { return x.status === 'open'; }, hasFile: true,
      cols: [
        { h: I18n.t('الملاحظة'), r: function (it) { return '<b>' + esc(it.title) + '</b>' + sigCell(it); } },
        { h: I18n.t('الموقع'), r: function (it, ctx) { return '<span class="pill p-muted">' + esc(VS.floorName(ctx, it.location)) + '</span>'; } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' }, { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'title', label: I18n.t('وصف الملاحظة'), type: 'text' }, { k: 'location', label: I18n.t('الموقع'), type: 'floor' }
      ],
      action: function (ctx, it) {
        if (it.status !== 'open') return null;
        return { label: I18n.t('✅ إغلاق'), run: function () { quickUpdate(ctx, 'snags', it, { status: 'closed' }); } };
      } },

    { col: 'hseReports', name: I18n.t('السلامة HSE'), icon: '🦺', desc: I18n.t('مخالفات وحوادث وملاحظات السلامة والصحة المهنية بالموقع'),
      pendingOf: function (x) { return x.status === 'open'; }, hasFile: true,
      cols: [
        { h: I18n.t('النوع'), r: function (it) { return '<span class="pill ' + (it.kind === 'incident' ? 'p-danger' : it.kind === 'violation' ? 'p-warn' : 'p-info') + '">' + esc(I18n.t(HSE_KINDS[it.kind] || it.kind)) + '</span>'; } },
        { h: I18n.t('التقرير'), r: function (it) { return '<b>' + esc(it.title) + '</b><div class="small muted" style="max-width:330px">' + esc(it.details || '') + '</div>' + sigCell(it); } },
        { h: I18n.t('الخطورة'), r: function (it) { return sev(it.severity); } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' }, { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'kind', label: I18n.t('النوع'), type: 'select', options: [['violation', I18n.t('مخالفة')], ['incident', I18n.t('حادث')], ['observation', I18n.t('ملاحظة وقائية')]] },
        { k: 'title', label: I18n.t('العنوان'), type: 'text' }, { k: 'details', label: I18n.t('التفاصيل'), type: 'textarea' },
        { k: 'severity', label: I18n.t('الخطورة'), type: 'select', options: [['low', I18n.t('منخفضة')], ['medium', I18n.t('متوسطة')], ['high', I18n.t('عالية')]] }
      ],
      action: function (ctx, it) {
        if (it.status !== 'open') return null;
        return { label: I18n.t('✅ إغلاق'), run: function () { quickUpdate(ctx, 'hseReports', it, { status: 'closed' }); } };
      } },

    { col: 'claims', name: I18n.t('المطالبات وEOT'), icon: '⚖️', desc: I18n.t('دراسة مطالبات المقاولين المالية وطلبات تمديد المدة والتوصية بشأنها'),
      pendingOf: function (x) { return x.status === 'pending'; }, hasFile: true,
      cols: [
        { h: I18n.t('النوع'), r: function (it) { return '<span class="pill p-muted">' + I18n.t(it.kind === 'eot' ? 'تمديد مدة EOT' : 'مطالبة مالية') + '</span>'; } },
        { h: I18n.t('المطالبة'), r: function (it) { return '<b>' + esc(it.title) + '</b>'; } },
        { h: I18n.t('القيمة / المدة'), r: function (it) { return (it.amount ? '<div class="num small">' + money(it.amount) + '</div>' : '') + (it.days ? '<div class="num small">+' + it.days + I18n.t(' يوم') + '</div>' : ''); } },
        { h: I18n.t('القرار'), r: function (it) { return (it.notes ? '<div class="small" style="max-width:240px">' + esc(it.notes) + '</div>' : '<span class="muted small">—</span>') + sigCell(it); } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' },
        { k: 'kind', label: I18n.t('النوع'), type: 'select', options: [['eot', I18n.t('تمديد مدة EOT')], ['cost', I18n.t('مطالبة مالية')]] },
        { k: 'ref', label: I18n.t('المرجع'), type: 'text' }, { k: 'title', label: I18n.t('العنوان'), type: 'text' },
        { k: 'days', label: I18n.t('الأيام المطلوبة'), type: 'number' }, { k: 'amount', label: I18n.t('القيمة (ر.س)'), type: 'number' }
      ],
      action: function (ctx, it) {
        if (it.status !== 'pending') return null;
        return { label: I18n.t('✍️ قرار'), run: function () { openReviewModal(ctx, 'claims', it); } };
      } },

    { col: 'valueEngineering', name: I18n.t('الهندسة القيمية'), icon: '💡', desc: I18n.t('دراسة مقترحات خفض التكلفة مع الحفاظ على الجودة والوظيفة'),
      pendingOf: function (x) { return x.status === 'pending'; }, hasFile: true,
      cols: [
        { h: I18n.t('المقترح'), r: function (it) { return '<b>' + esc(it.title) + '</b><div class="small muted" style="max-width:320px">' + esc(it.details || '') + '</div>'; } },
        { h: I18n.t('الوفر المتوقع'), r: function (it) { return '<b class="num" style="color:var(--ok)">' + money(it.saving) + '</b>'; } },
        { h: I18n.t('القرار'), r: function (it) { return (it.notes ? '<div class="small">' + esc(it.notes) + '</div>' : '<span class="muted small">—</span>') + sigCell(it); } },
        attachCol()
      ],
      fields: [
        { k: 'contractorId', label: I18n.t('المقاول'), type: 'contractor' }, { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'title', label: I18n.t('المقترح'), type: 'text' }, { k: 'saving', label: I18n.t('الوفر المتوقع (ر.س)'), type: 'number' },
        { k: 'details', label: I18n.t('التفاصيل'), type: 'textarea' }
      ],
      action: function (ctx, it) {
        if (it.status !== 'pending') return null;
        return { label: I18n.t('✍️ قرار'), run: function () { openReviewModal(ctx, 'valueEngineering', it); } };
      } },

    { col: 'correspondence', name: I18n.t('المراسلات'), icon: '📮', desc: I18n.t('سجل الخطابات الصادرة والواردة الرسمية للمشروع'),
      pendingOf: function () { return false; }, noContractor: true, noStatus: true, hasFile: true,
      cols: [
        { h: I18n.t('الاتجاه'), r: function (it) { return it.direction === 'out' ? '<span class="pill p-info">' + I18n.t('صادر ↗') + '</span>' : '<span class="pill p-warn">' + I18n.t('وارد ↙') + '</span>'; } },
        { h: I18n.t('الخطاب'), r: function (it) { return '<b>' + esc(it.title) + '</b>'; } },
        { h: I18n.t('الجهة'), r: function (it) { return '<div class="small">' + (it.from ? I18n.t('من: ') + esc(it.from) + '<br>' : '') + I18n.t('إلى: ') + esc(it.to || '—') + '</div>'; } },
        attachCol()
      ],
      fields: [
        { k: 'ref', label: I18n.t('المرجع'), type: 'text' },
        { k: 'direction', label: I18n.t('الاتجاه'), type: 'select', options: [['out', I18n.t('صادر')], ['in', I18n.t('وارد')]] },
        { k: 'to', label: I18n.t('الجهة'), type: 'text' }, { k: 'title', label: I18n.t('الموضوع'), type: 'text' }
      ] }
  ];

  const techState = { tab: 'rfis' };

  function quickUpdate(ctx, col, it, patch) {
    patch.signature = ctx.U.name;
    patch.signDate = new Date().toISOString().slice(0, 10);
    Api.update(col, it.id, patch)
      .then(function () { toast(I18n.t('✅ تم تحديث الحالة وتوقيعها')); ctx.refresh(); })
      .catch(function (e) { toast(e.message, true); });
  }

  function answerModal(ctx, col, it, label, key, extraPatch) {
    const m = modal(
      '<h3>' + esc(it.title) + '</h3>' +
      '<div class="m-sub">' + esc(it.ref) + ' · ' + esc(contractorName(ctx, it.contractorId)) + '</div>' +
      (it.question ? '<div class="card" style="padding:12px;margin-bottom:6px"><div class="small">' + esc(it.question) + '</div></div>' : '') +
      (it.description ? '<div class="card" style="padding:12px;margin-bottom:6px"><div class="small">' + esc(it.description) + '</div></div>' : '') +
      '<div class="card" id="thread-box" style="padding:12px 16px;margin-bottom:10px"></div>' +
      '<label class="fl">' + esc(label) + '</label><textarea class="inp" id="am-text" rows="4"></textarea>' +
      '<div class="m-actions"><button class="btn" id="am-ok">' + I18n.t('اعتماد وتوقيع') + '</button><button class="btn mutedb" id="am-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    mountThread(m, ctx, col, it);
    m.querySelector('#am-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#am-ok').addEventListener('click', function () {
      const txt = m.querySelector('#am-text').value.trim();
      if (!txt) { toast(I18n.t('اكتب النص أولاً'), true); return; }
      const patch = Object.assign({}, extraPatch);
      patch[key] = txt;
      patch.signature = ctx.U.name;
      patch.signDate = new Date().toISOString().slice(0, 10);
      Api.update(col, it.id, patch)
        .then(function () { m.remove(); toast(I18n.t('✅ تم الاعتماد والتوقيع')); ctx.refresh(); })
        .catch(function (e) { toast(e.message, true); });
    });
  }

  function techAddModal(ctx, tabDef) {
    const m = modal(
      '<h3>' + I18n.t('➕ إضافة: ') + esc(I18n.t(tabDef.name)) + '</h3>' +
      tabDef.fields.map(function (f) {
        if (f.k === 'ref') return ''; // رقم المرجع يُولَّد تلقائياً من الخادم دائماً
        const id = 'tf-' + f.k;
        if (f.type === 'contractor') return '<label class="fl">' + esc(I18n.t(f.label)) + '</label><select class="inp" id="' + id + '">' +
          ctx.S.contractors.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('') + '</select>';
        if (f.type === 'floor') return '<label class="fl">' + esc(I18n.t(f.label)) + '</label><select class="inp" id="' + id + '">' +
          ctx.S.projects[0].floors.map(function (fl) { return '<option value="' + fl.id + '">' + esc(fl.name) + '</option>'; }).join('') + '</select>';
        if (f.type === 'select') return '<label class="fl">' + esc(I18n.t(f.label)) + '</label><select class="inp" id="' + id + '">' +
          f.options.map(function (o) { return '<option value="' + o[0] + '">' + esc(I18n.t(o[1])) + '</option>'; }).join('') + '</select>';
        if (f.type === 'textarea' || f.type === 'lines') return '<label class="fl">' + esc(I18n.t(f.label)) + '</label><textarea class="inp" id="' + id + '" rows="3"></textarea>';
        if (f.type === 'number') return '<label class="fl">' + esc(I18n.t(f.label)) + '</label><input class="inp num" id="' + id + '" type="number">';
        if (f.type === 'date') return '<label class="fl">' + esc(I18n.t(f.label)) + '</label><input class="inp" id="' + id + '" type="date" value="' + new Date().toISOString().slice(0, 10) + '">';
        return '<label class="fl">' + esc(I18n.t(f.label)) + '</label><input class="inp" id="' + id + '">';
      }).join('') +
      (tabDef.hasFile ? '<label class="fl">' + I18n.t('مرفق (اختياري)') + '</label><input class="inp" id="tf-file" type="file">' : '') +
      '<div class="m-actions"><button class="btn" id="tf-ok">' + I18n.t('حفظ') + '</button><button class="btn mutedb" id="tf-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    m.querySelector('#tf-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#tf-ok').addEventListener('click', async function () {
      const okBtn = m.querySelector('#tf-ok');
      const data = {};
      tabDef.fields.forEach(function (f) {
        if (f.k === 'ref') return; // لا حقل DOM له — يُولَّد المرجع من الخادم
        const v = m.querySelector('#tf-' + f.k).value;
        if (f.type === 'lines') data[f.k] = v.split('\n').filter(Boolean);
        else if (f.type === 'number') data[f.k] = Number(v) || 0;
        else data[f.k] = v;
      });
      if (!data.title) { toast(I18n.t('أدخل العنوان'), true); return; }
      if (tabDef.col === 'meetings') data.by = ctx.U.name;
      if (tabDef.col === 'correspondence' && data.direction === 'out') data.by = ctx.U.name;
      // رفع المرفق كان خارج معالجة الخطأ تماماً (لا try/catch ولا .catch) — أي فشل فيه كان يسقط
      // صامتاً كـ unhandled promise rejection بلا أي رسالة للمستخدم، فيبدو الزر "لا يعمل"
      okBtn.disabled = true;
      try {
        if (tabDef.hasFile) {
          const files = m.querySelector('#tf-file').files;
          if (files.length) data.file = await Api.upload(files[0], { category: 'وثائق فنية' });
        }
        await Api.create(tabDef.col, data);
        m.remove(); toast(I18n.t('✅ تمت الإضافة')); ctx.refresh();
      } catch (e) { toast(e.message, true); okBtn.disabled = false; }
    });
  }

  function renderTechOffice(el, ctx) {
    const t = TECH_TABS.find(function (x) { return x.col === techState.tab; }) || TECH_TABS[0];
    const items = (ctx.S[t.col] || []).slice().sort(function (a, b) {
      return (t.pendingOf(a) ? 0 : 1) - (t.pendingOf(b) ? 0 : 1);
    });

    // مؤشرات علوية سريعة
    const openRfis = (ctx.S.rfis || []).filter(function (x) { return x.status === 'open'; }).length;
    const openNcrs = (ctx.S.ncrs || []).filter(function (x) { return x.status === 'open'; }).length;
    const pendingDecisions = ['methodStatements', 'claims', 'valueEngineering']
      .reduce(function (a, c) { return a + (ctx.S[c] || []).filter(function (x) { return x.status === 'pending'; }).length; }, 0);
    const openSnags = (ctx.S.snags || []).filter(function (x) { return x.status === 'open'; }).length;
    const failedTests = (ctx.S.materialTests || []).filter(function (x) { return x.result === 'fail'; }).length;
    const openHse = (ctx.S.hseReports || []).filter(function (x) { return x.status === 'open'; }).length;

    el.innerHTML =
      '<div class="grid g4 mb" style="grid-template-columns:repeat(6,1fr)">' +
      kpiMini(I18n.t('❓ استفسارات مفتوحة'), openRfis, openRfis ? 'k-warn' : 'k-ok') +
      kpiMini(I18n.t('🚫 NCR مفتوحة'), openNcrs, openNcrs ? 'k-danger' : 'k-ok') +
      kpiMini(I18n.t('✍️ قرارات معلقة'), pendingDecisions, pendingDecisions ? 'k-warn' : 'k-ok') +
      kpiMini(I18n.t('📌 ملاحظات مفتوحة'), openSnags, openSnags ? 'k-warn' : 'k-ok') +
      kpiMini(I18n.t('🧪 اختبارات راسبة'), failedTests, failedTests ? 'k-danger' : 'k-ok') +
      kpiMini(I18n.t('🦺 سلامة مفتوحة'), openHse, openHse ? 'k-danger' : 'k-ok') +
      '</div>' +

      '<div class="tabs">' + TECH_TABS.map(function (x) {
        const n = (ctx.S[x.col] || []).filter(x.pendingOf).length;
        return '<div class="tab ' + (techState.tab === x.col ? 'active' : '') + '" data-ttab="' + x.col + '">' + x.icon + ' ' + I18n.t(x.name) +
          (n ? '<span class="n">' + n + '</span>' : '') + '</div>';
      }).join('') + '</div>' +

      (t.custom ? '<div id="tech-custom"></div>' :
      '<div class="card"><div class="flex" style="justify-content:space-between;margin-bottom:4px">' +
      '<h3 style="margin:0">' + t.icon + ' ' + esc(I18n.t(t.name)) + '</h3>' +
      '<button class="btn sm" id="tt-add">' + I18n.t('➕ إضافة') + '</button></div>' +
      '<div class="small muted mb">' + esc(I18n.t(t.desc)) + '</div>' +
      (items.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
        '<th>' + I18n.t('المرجع') + '</th>' +
        (t.noContractor ? '' : '<th>' + I18n.t('المقاول') + '</th>') +
        t.cols.map(function (c) { return '<th>' + esc(I18n.t(c.h)) + '</th>'; }).join('') +
        '<th>' + I18n.t('التاريخ') + '</th>' + (t.noStatus ? '' : '<th>' + I18n.t('الحالة') + '</th>') + '<th></th></tr></thead><tbody>' +
        items.map(function (it, idx) {
          const act = t.action ? t.action(ctx, it) : null;
          return '<tr>' +
            '<td class="num small"><b>' + esc(it.ref || '') + '</b></td>' +
            (t.noContractor ? '' : '<td class="small">' + esc(contractorName(ctx, it.contractorId)) + '</td>') +
            t.cols.map(function (c) { return '<td>' + c.r(it, ctx) + '</td>'; }).join('') +
            '<td class="small muted num">' + esc(it.date || '') + '</td>' +
            (t.noStatus ? '' : '<td>' + pill(it[t.statusKey || 'status']) + '</td>') +
            '<td><div class="flex" style="gap:6px;flex-wrap:wrap">' +
            (act ? '<button class="btn sm" data-tact="' + idx + '">' + act.label + '</button>' : '') +
            (VS.canManage(ctx) ? '<button class="btn ghost sm" data-ttedit="' + idx + '">✏️</button>' : '') +
            (VS.canDelete(ctx, t.col) ? '<button class="btn danger sm" data-ttdel="' + idx + '">🗑️</button>' : '') +
            '</div></td>' +
            '</tr>';
        }).join('') + '</tbody></table></div>'
        : '<div class="empty"><div class="e-ico">📭</div>' + I18n.t('لا سجلات بعد') + '</div>') +
      '</div>');

    el.querySelectorAll('[data-ttab]').forEach(function (x) {
      x.addEventListener('click', function () { techState.tab = x.getAttribute('data-ttab'); renderTechOffice(el, ctx); });
    });
    if (t.custom) { t.custom(el.querySelector('#tech-custom'), ctx); return; }
    el.querySelector('#tt-add').addEventListener('click', function () { techAddModal(ctx, t); });
    el.querySelectorAll('[data-tact]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items[Number(b.getAttribute('data-tact'))];
        const act = t.action(ctx, it);
        if (act) act.run();
      });
    });
    el.querySelectorAll('[data-ttedit]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items[Number(b.getAttribute('data-ttedit'))];
        const fields = [];
        if ('title' in it) fields.push({ key: 'title', label: I18n.t('عنوان الطلب'), type: 'text' });
        if ('question' in it) fields.push({ key: 'question', label: I18n.t('نص الاستفسار'), type: 'textarea' });
        if ('details' in it) fields.push({ key: 'details', label: I18n.t('التفاصيل'), type: 'textarea' });
        fields.push({ key: 'notes', label: I18n.t('ملاحظات'), type: 'textarea' });
        VS.openGenericEdit({ ctx: ctx, title: esc(I18n.t(t.name)) + ' — ' + I18n.t('تعديل'), collection: t.col, id: it.id, item: it, fields: fields });
      });
    });
    el.querySelectorAll('[data-ttdel]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items[Number(b.getAttribute('data-ttdel'))];
        VS.genericDelete(ctx, t.col, it.id, it.title || it.ref);
      });
    });
  }

  function kpiMini(lbl, val, cls) {
    return '<div class="card kpi ' + cls + '" style="padding:14px"><div class="lbl" style="font-size:11.5px">' + lbl + '</div>' +
      '<div class="val num" style="font-size:22px;margin:4px 0 0">' + val + '</div></div>';
  }

  // ============ التكامل والإعدادات (حالة الخدمات الحقيقية) ============
  function svcCard(title, ico, ok, okText, offText, hint) {
    return '<div class="card kpi ' + (ok ? 'k-ok' : 'k-warn') + '"><div class="lbl">' + ico + ' ' + esc(I18n.t(title)) + '</div>' +
      '<div class="val" style="font-size:17px">' + (ok ? '<span style="color:var(--ok)">✅ ' + esc(I18n.t(okText)) + '</span>' : '<span style="color:var(--warn)">◽ ' + esc(I18n.t(offText)) + '</span>') + '</div>' +
      '<div class="sub">' + I18n.t(hint) + '</div></div>';
  }

  function renderSystem(el, ctx) {
    el.innerHTML = '<div class="empty"><div class="e-ico">⏳</div>' + I18n.t('جارٍ فحص حالة الخدمات...') + '</div>';
    Api.integrationsStatus().then(function (s) {
      if (s.demo) {
        el.innerHTML = '<div class="card"><h3>' + I18n.t('⚙️ التكامل والإعدادات') + '</h3>' +
          '<div class="empty"><div class="e-ico">🧪</div>' + I18n.t('أنت في وضع الديمو داخل المتصفح.') + '<br>' +
          I18n.t('حالة التكامل الفعلية (قاعدة البيانات، البريد، واتساب، الذكاء الاصطناعي، الكاميرات)') + '<br>' + I18n.t('تظهر عند تشغيل نسخة الخادم: ') + '<b class="num">node server/server.js</b></div></div>';
        return;
      }
      el.innerHTML =
        '<div class="grid g3 mb">' +
        svcCard('قاعدة البيانات', '🗄️', s.storage.kind === 'sqlite', 'SQLite (' + s.storage.file + ')', 'ملف JSON', 'كتابة معاملاتية WAL · للترقية إلى PostgreSQL انظر server/storage.js') +
        svcCard('تخزين الملفات', '📁', true, s.uploads + ' ملف مرفوع', '', 'رفع فعلي إلى data/uploads — الصور والمخططات والمستندات') +
        svcCard('الذكاء الاصطناعي', '🤖', s.ai.configured, 'Claude Vision (' + s.ai.model + ')', s.ai.keyPresent && !s.ai.sdkInstalled ? 'ثبّت @anthropic-ai/sdk' : 'أضف ANTHROPIC_API_KEY',
          'تحليل حقيقي لصور الموقع ولقطات الكاميرات') +
        svcCard('البريد الإلكتروني', '📧', s.email.configured, 'متصل (' + (s.email.provider || '') + ')', 'محاكاة', 'RESEND_API_KEY أو SENDGRID_API_KEY + EMAIL_FROM') +
        svcCard('واتساب', '💬', s.whatsapp.configured, 'WhatsApp Cloud API', 'محاكاة', 'WHATSAPP_TOKEN + WHATSAPP_PHONE_ID من Meta Business') +
        svcCard('مدخل الكاميرات', '🎥', s.cameraIngest.configured, 'يستقبل اللقطات', 'أضف CAMERA_KEY', 'الكاميرا/NVR تدفع لقطة JPEG كل فترة ويحللها الذكاء الاصطناعي') +
        svcCard('البث المباشر RTSP', '📡', s.media && s.media.configured, 'خادم الوسائط متصل', 'أضف MEDIA_SERVER_URL', 'MediaMTX يحول RTSP إلى بث حي داخل صفحة الكاميرات') +
        '</div>' +

        '<div class="grid g2">' +
        '<div class="card"><h3>' + I18n.t('🔧 التهيئة (ملف .env بجذر المشروع)') + '</h3>' +
        '<pre class="small" style="background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:14px;overflow-x:auto;direction:ltr;text-align:left;line-height:2">' +
        I18n.t('# الذكاء الاصطناعي (تحليل الصور)\nANTHROPIC_API_KEY=sk-ant-...\n\n# البريد\nRESEND_API_KEY=re_...\nEMAIL_FROM=Bassir &lt;reports@yourdomain.com&gt;\n\n# واتساب (Meta Cloud API)\nWHATSAPP_TOKEN=EAAG...\nWHATSAPP_PHONE_ID=1234567890\n\n# مدخل لقطات الكاميرات\nCAMERA_KEY=مفتاح-سري-طويل\n\n# التخزين\nSTORAGE=sqlite\nJWT_SECRET=سر-الإنتاج') + '</pre>' +
        '<div class="small muted">' + I18n.t('بعد التعديل أعد تشغيل الخادم. أي خدمة غير مهيأة تعمل تلقائياً بوضع المحاكاة.') + '</div></div>' +

        '<div class="card"><h3>' + I18n.t('🎥 ربط كاميرات الموقع فعلياً') + '</h3>' +
        '<div class="small" style="line-height:2">' + I18n.t('أي كاميرا أو جهاز تسجيل NVR يدعم الدفع عبر HTTP يرسل لقطاته للنظام، ويحللها ذكاء بصير تلقائياً:') + '</div>' +
        '<pre class="small" style="background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:14px;overflow-x:auto;direction:ltr;text-align:left;line-height:2">' +
        'curl -X POST https://your-domain/api/cameras/CAM1/snapshot \\\n  -H "x-camera-key: $CAMERA_KEY" \\\n  -H "Content-Type: image/jpeg" \\\n  --data-binary @snapshot.jpg</pre>' +
        '<div class="small muted" style="line-height:2">' + I18n.t('تُحفظ اللقطة في سجل الصور، وإن كان الذكاء الاصطناعي مهيأً تُحلل فوراً وتضاف نتيجتها إلى رؤى بصير مع مقارنتها بنسب الاستشاري.') + '</div>' +
        '<h3 class="mt">' + I18n.t('📡 البث المباشر RTSP') + '</h3>' +
        '<div class="small" style="line-height:2">' + I18n.t('1) ثبّت ') + '<b class="num">MediaMTX</b>' + I18n.t(' على السيرفر (ملف تنفيذي واحد).<br>2) أضف كل كاميرا في mediamtx.yml بمسار يطابق حقل "مسار البث":') + '</div>' +
        '<pre class="small" style="background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:14px;overflow-x:auto;direction:ltr;text-align:left;line-height:2">paths:\n  cam1:\n    source: rtsp://user:pass@192.168.1.10:554/stream1</pre>' +
        '<div class="small muted" style="line-height:2">' + I18n.t('3) ضع MEDIA_SERVER_URL=http://السيرفر:8888 في .env — فيظهر البث الحي مباشرة داخل بطاقات صفحة الكاميرات للمالك.') + '</div></div>' +
        '</div>';
    }).catch(function (e) {
      el.innerHTML = '<div class="empty"><div class="e-ico">⚠️</div>' + esc(e.message) + '</div>';
    });
  }

  // ============ الأرشيف المركزي: كل مستند مُكوَّد وقابل للاسترجاع ============
  const ARCHIVE_TYPES = [
    ['shopDrawings', '📐', 'مخطط تنفيذي', 'SD'], ['materials', '🧱', 'اعتماد مواد', 'MAT'],
    ['scheduleSubmittals', '🗓️', 'جدول زمني', 'SCH'], ['wirs', '✅', 'طلب استلام', 'WIR'],
    ['changeOrders', '🔁', 'أمر تغيير', 'CO'], ['payments', '💰', 'مستخلص', 'IPC'],
    ['methodStatements', '🧾', 'أسلوب تنفيذ/ITP', 'MS'], ['claims', '⚖️', 'مطالبة/EOT', 'CLM'],
    ['valueEngineering', '💡', 'هندسة قيمية', 'VE'],
    ['rfis', '❓', 'استفسار RFI', 'RFI'], ['ncrs', '🚫', 'عدم مطابقة', 'NCR'],
    ['siteInstructions', '📢', 'تعليمات موقعية', 'SI'], ['snags', '📌', 'ملاحظة تسليم', 'SNG'],
    ['hseReports', '🦺', 'سلامة', 'HSE'], ['materialTests', '🧪', 'اختبار مواد', 'TST'],
    ['meetings', '🤝', 'محضر اجتماع', 'MOM'], ['correspondence', '📮', 'خطاب', 'COR'],
    ['dailyReports', '📝', 'تقرير يومي', 'DDR'], ['weeklyReports', '🗓️', 'تقرير أسبوعي', 'WKR'],
    ['monthlyReports', '📊', 'تقرير شهري', 'MOR'], ['planDrawings', '🏢', 'مخطط مشروع', 'DRW'],
    ['rfps', '📮', 'طلب عرض RFP', 'RFP'], ['bimModels', '🧊', 'نموذج BIM', 'BIM'],
    ['bimDocs', '📚', 'وثيقة BIM', 'BDC'],
    ['punchList', '📌', 'ملاحظة تسليم', 'PNL'], ['warranties', '🛡️', 'ضمان', 'WTY'],
    ['incidents', '🚨', 'تقرير حادث', 'INC'], ['files', '📎', 'ملف مرفوع', 'FIL']
  ];
  function archiveTypeLabel(t) { return t[1] + ' ' + I18n.t(t[2]); }
  const DONE_STATES = ['approved', 'approved_notes', 'answered', 'done', 'closed', 'pass'];
  const archState = { q: '', type: 'all', status: 'all', year: 'all' };

  function archiveRows(ctx) {
    const rows = [];
    ARCHIVE_TYPES.forEach(function (t) {
      (ctx.S[t[0]] || []).forEach(function (it) {
        rows.push({
          col: t[0], typeName: archiveTypeLabel(t), item: it,
          docCode: it.docCode || '', ref: it.ref || '', title: it.title || it.name || it.item || '',
          date: it.date || it.month || it.weekOf || it.raisedDate || it.startDate || '',
          status: it.status || it.result || '',
          contractor: it.contractorId ? contractorName(ctx, it.contractorId) : (it.by || '—')
        });
      });
    });
    rows.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    return rows;
  }

  function openArchiveDetails(ctx, row) {
    const it = row.item;
    const hasDrawing = it.file || (it.annotations || []).length;
    const m = modal(
      '<h3>' + row.typeName + '</h3>' +
      '<div class="m-sub num">' + esc(row.docCode) + (row.ref ? ' · ' + esc(row.ref) : '') + '</div>' +
      '<div class="card" style="padding:14px">' +
      '<div><b>' + esc(row.title || '—') + '</b></div>' +
      (it.description || it.question || it.details || it.summary ?
        '<div class="small" style="margin-top:8px;line-height:1.9;color:#c6cdda">' + esc(it.description || it.question || it.details || it.summary) + '</div>' : '') +
      '<div class="small muted" style="margin-top:10px">' + I18n.t('التاريخ: ') + '<b class="num">' + esc(row.date) + '</b>' +
      (row.contractor !== '—' ? ' · ' + I18n.t('الجهة: ') + '<b>' + esc(row.contractor) + '</b>' : '') +
      (it.amount ? ' · ' + I18n.t('القيمة: ') + money(it.amount) : '') + '</div>' +
      (row.status ? '<div style="margin-top:8px">' + pill(row.status) + '</div>' : '') +
      (it.notes ? '<div class="small mt">📝 ' + esc(it.notes) + '</div>' : '') +
      (it.answer ? '<div class="small mt" style="color:var(--ok)">↩ ' + esc(it.answer) + '</div>' : '') +
      (it.signature ? '<div class="sig">✍️ ' + esc(it.signature) + ' · ' + esc(it.signDate || '') + '</div>' : '') +
      (it.file && typeof it.file === 'object' && it.file.url ? '<div class="mt"><a class="btn ghost sm" href="' + esc(it.file.url) + '" target="_blank">⬇ ' + I18n.t('تحميل المرفق') + '</a></div>' : '') +
      (it.url ? '<div class="mt"><a class="btn ghost sm" href="' + esc(it.url) + '" target="_blank">⬇ ' + I18n.t('فتح الملف') + '</a></div>' : '') +
      '</div>' +
      '<div class="m-actions">' +
      (hasDrawing ? '<button class="btn" id="ad-view">🖊 ' + I18n.t('فتح المخطط') + ((it.annotations || []).length ? ' (' + it.annotations.length + ' ' + I18n.t('ترميز') + ')' : '') + '</button>' : '') +
      (VS.canManage(ctx) ? '<button class="btn ghost" id="ad-edit">✏️ ' + I18n.t('تعديل') + '</button>' : '') +
      (VS.canDelete(ctx, row.col) ? '<button class="btn danger" id="ad-del">🗑️ ' + I18n.t('حذف') + '</button>' : '') +
      '<button class="btn mutedb" data-close-modal="1">' + I18n.t('إغلاق') + '</button></div>'
    );
    const v = m.querySelector('#ad-view');
    if (v) v.addEventListener('click', function () {
      m.remove();
      const canEdit = ['consultant', 'project_manager', 'admin'].indexOf(ctx.U.role) !== -1 && row.col !== 'files';
      window.DrawingViewer.open(ctx, row.col, it, { canEdit: canEdit, canReview: canEdit && it.status === 'pending' });
    });
    const edBtn = m.querySelector('#ad-edit');
    if (edBtn) edBtn.addEventListener('click', function () {
      m.remove();
      // حقول تعديل تُبنى ديناميكياً بحسب ما يحمله السجل فعلياً — يناسب كل أنواع السجلات الـ28 بنموذج واحد
      const fields = [];
      if ('title' in it) fields.push({ key: 'title', label: I18n.t('عنوان الطلب'), type: 'text' });
      else if ('name' in it) fields.push({ key: 'name', label: I18n.t('الاسم'), type: 'text' });
      if ('description' in it) fields.push({ key: 'description', label: I18n.t('الوصف'), type: 'textarea' });
      if ('question' in it) fields.push({ key: 'question', label: I18n.t('نص الاستفسار'), type: 'textarea' });
      if ('summary' in it) fields.push({ key: 'summary', label: I18n.t('الملخص'), type: 'textarea' });
      if ('amount' in it) fields.push({ key: 'amount', label: I18n.t('القيمة (ر.س)'), type: 'number' });
      if ('days' in it) fields.push({ key: 'days', label: I18n.t('الأيام الإضافية'), type: 'number' });
      if ('notes' in it) fields.push({ key: 'notes', label: I18n.t('ملاحظات'), type: 'textarea' });
      if (!fields.length) fields.push({ key: 'notes', label: I18n.t('ملاحظات'), type: 'textarea' });
      VS.openGenericEdit({ ctx: ctx, title: row.typeName + ' — ' + I18n.t('تعديل'), collection: row.col, id: it.id, item: it, fields: fields });
    });
    const delBtn = m.querySelector('#ad-del');
    if (delBtn) delBtn.addEventListener('click', function () {
      m.remove();
      VS.genericDelete(ctx, row.col, it.id, row.title);
    });
  }

  function renderArchive(el, ctx) {
    const all = archiveRows(ctx);
    const years = {};
    all.forEach(function (r) { const y = String(r.date).slice(0, 4); if (y) years[y] = 1; });

    const rows = all.filter(function (r) {
      if (archState.type !== 'all' && r.col !== archState.type) return false;
      if (archState.year !== 'all' && String(r.date).slice(0, 4) !== archState.year) return false;
      if (archState.status === 'active' && (DONE_STATES.indexOf(r.status) !== -1 || r.status === 'rejected' || r.status === 'fail')) return false;
      if (archState.status === 'done' && DONE_STATES.indexOf(r.status) === -1) return false;
      if (archState.status === 'rejected' && r.status !== 'rejected' && r.status !== 'fail') return false;
      if (archState.q) {
        const hay = (r.docCode + ' ' + r.ref + ' ' + r.title + ' ' + r.contractor).toLowerCase();
        if (hay.indexOf(archState.q.toLowerCase()) === -1) return false;
      }
      return true;
    });

    el.innerHTML =
      '<div class="card">' +
      '<div class="flex" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:12px">' +
      '<h3 style="margin:0">📚 ' + I18n.t('أرشيف المستندات') + ' <span class="hint">' + I18n.t('كل مستند مُكوَّد بصيغة BSR-المشروع-النوع-السنة-التسلسل — ') + all.length + ' ' + I18n.t('مستند مؤرشف') + '</span></h3></div>' +
      '<div class="grid" style="grid-template-columns:2fr 1fr 1fr 1fr;gap:10px;margin-bottom:14px">' +
      '<input class="inp" id="ar-q" placeholder="🔍 ' + I18n.t('بحث بالكود (BSR-...) أو المرجع أو العنوان أو الجهة...') + '" value="' + esc(archState.q) + '">' +
      '<select class="inp" id="ar-type"><option value="all">' + I18n.t('كل الأنواع') + '</option>' +
      ARCHIVE_TYPES.map(function (t) {
        const n = (ctx.S[t[0]] || []).length;
        return n ? '<option value="' + t[0] + '"' + (archState.type === t[0] ? ' selected' : '') + '>' + archiveTypeLabel(t) + ' (' + n + ')</option>' : '';
      }).join('') + '</select>' +
      '<select class="inp" id="ar-status">' +
      [['all', 'كل الحالات'], ['active', 'قيد الإجراء'], ['done', 'معتمد / مغلق'], ['rejected', 'مرفوض / راسب']].map(function (o) {
        return '<option value="' + o[0] + '"' + (archState.status === o[0] ? ' selected' : '') + '>' + I18n.t(o[1]) + '</option>';
      }).join('') + '</select>' +
      '<select class="inp" id="ar-year"><option value="all">' + I18n.t('كل السنوات') + '</option>' +
      Object.keys(years).sort().reverse().map(function (y) {
        return '<option value="' + y + '"' + (archState.year === y ? ' selected' : '') + '>' + y + '</option>';
      }).join('') + '</select>' +
      '</div>' +
      (rows.length ?
        '<div class="tbl-wrap" style="max-height:62vh;overflow-y:auto"><table class="tbl"><thead><tr>' +
        '<th>' + I18n.t('كود المستند') + '</th><th>' + I18n.t('النوع') + '</th><th>' + I18n.t('العنوان') + '</th><th>' + I18n.t('الجهة') + '</th><th>' + I18n.t('التاريخ') + '</th><th>' + I18n.t('الحالة') + '</th><th></th></tr></thead><tbody>' +
        rows.slice(0, 400).map(function (r, i) {
          return '<tr>' +
            '<td class="num small" style="white-space:nowrap"><b style="color:var(--accent2)">' + esc(r.docCode || '—') + '</b>' +
            (r.ref ? '<div class="muted">' + esc(r.ref) + '</div>' : '') + '</td>' +
            '<td class="small">' + r.typeName + '</td>' +
            '<td class="small" style="max-width:300px">' + esc(r.title) + '</td>' +
            '<td class="small">' + esc(r.contractor) + '</td>' +
            '<td class="small muted num">' + esc(r.date) + '</td>' +
            '<td>' + (r.status ? pill(r.status) : '<span class="muted small">—</span>') + '</td>' +
            '<td><button class="btn ghost sm" data-arow="' + i + '">' + I18n.t('فتح') + ' 📂</button></td></tr>';
        }).join('') + '</tbody></table></div>' +
        (rows.length > 400 ? '<div class="small muted mt">' + I18n.t('يعرض أول 400 نتيجة — ضيّق البحث للوصول لبقية المستندات') + '</div>' : '')
        : '<div class="empty"><div class="e-ico">📚</div>' + I18n.t('لا مستندات مطابقة للبحث') + '</div>') +
      '</div>';

    function rewire(keepFocus) {
      ['ar-type', 'ar-status', 'ar-year'].forEach(function (id) {
        el.querySelector('#' + id).addEventListener('change', function (e) {
          archState[id.replace('ar-', '') === 'type' ? 'type' : id === 'ar-status' ? 'status' : 'year'] = e.target.value;
          renderArchive(el, ctx);
        });
      });
      const q = el.querySelector('#ar-q');
      q.addEventListener('input', function () {
        archState.q = q.value;
        renderArchive(el, ctx);
        const q2 = el.querySelector('#ar-q');
        q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length);
      });
      el.querySelectorAll('[data-arow]').forEach(function (b) {
        b.addEventListener('click', function () { openArchiveDetails(ctx, rows[Number(b.getAttribute('data-arow'))]); });
      });
    }
    rewire();
  }

  window.ViewsRoles = {
    renderApprovals: renderApprovals,
    renderTechOffice: renderTechOffice,
    renderSystem: renderSystem,
    renderArchive: renderArchive,
    renderManageContractors: renderManageContractors,
    renderBoq: renderBoq,
    renderDailyReport: renderDailyReport,
    renderRepProjects: renderRepProjects,
    renderUsers: renderUsers,
    renderTeam: renderTeam,
    renderAudit: renderAudit,
    renderBimUpload: renderBimUpload,
    renderContractorHome: renderContractorHome
  };
})();
