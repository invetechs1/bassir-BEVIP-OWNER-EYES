/** بصير | الصفحات المشتركة: لوحة القيادة، رؤية المشروع، المقاولون، الذكاء الاصطناعي، التقارير */
(function () {
  'use strict';

  const esc = Charts.esc;

  I18n.registerDict({
    'الخطوط باهتة وتظهر بولد في الأجزاء المنفّذة مع اعتماد الكميات': 'Lines are faint and turn bold in executed areas as the BOQ is approved',
    'مخططك المرفوع · يزداد سطوعاً مع تقدّم التنفيذ': 'Your uploaded drawing · brightens as work progresses',
    'إظهار مناطق الإنجاز': 'Show progress zones',
    'إخفاء مناطق الإنجاز': 'Hide progress zones',
    'المخططات والنماذج المرفوعة': 'Uploaded drawings & models',
    'اضغط «عرض» لفتح ملف الـ PDF/النموذج كاملاً': 'Click "View" to open the full PDF/model',
    'لا مخططات مرفوعة بعد — ارفعها من «النماذج والمخططات → رفع مخطط/نموذج»': 'No drawings uploaded yet — upload them from "BIM & Drawings → Upload drawing/model"',
    'عرض النموذج': 'View model', 'سحابي': 'Cloud', 'بلا ملف': 'No file',
    'تعديل البيانات': 'Edit Details',
    'سيُحذف هذا العنصر نهائياً': 'This item will be permanently deleted',
    '. هل أنت متأكد؟': '. Are you sure?',
    'عنوان الطلب': 'Request Title',
    'تعديل الطلب': 'Edit Request',
    'تعديل بيانات الكاميرا': "Edit Camera's Details",
    'تعديل بيانات النموذج': "Edit Model's Details",
    'تعديل بيانات الملف': "Edit File's Details",
    'اسم الملف': 'File Name',
    'تعديل بند الكميات': 'Edit BOQ Item',
    'الملخص': 'Summary',
    'الأيام الإضافية': 'Additional Days',
    'هذا الحقل مطلوب — لا يمكن حفظه فارغاً': 'This field is required — it cannot be saved empty',
    'مسار المشروع': 'Project Route',
    'اضغط أي مقطع لعرض بنود جدول الكميات المرتبطة به': 'Click any segment to view its linked BOQ items',
    'كل المقاطع': 'All segments',
    'البداية': 'Start', 'النهاية': 'End',
    'المخطط المرفوع · المناطق المنفّذة تضيء باعتماد الكميات': 'Uploaded drawing · executed zones light up as BOQ is approved',
    'لا يوجد مخطط مرفوع لهذا الدور — ارفعه من «النماذج والمخططات» ليظهر هنا ويضيء مع اعتماد جدول الكميات': 'No drawing uploaded for this floor — upload it from "BIM Models & Drawings" to show it here and light up as the BOQ is approved',
    'مواقع المشاريع على الخريطة': 'Projects on the Map',
    'اضغط على أي مشروع للانتقال إليه': 'Click any project to open it',
    'خريطة مواقع المشاريع في المملكة العربية السعودية': 'Map of project locations in Saudi Arabia',
    'في الوقت والميزانية': 'On time & on budget',
    'يحتاج إجراء': 'Needs action',
    'متأخر / تجاوز ميزانية': 'Behind / over budget',
    'ماشٍ حسب الوقت والميزانية': 'On schedule and within budget',
    'يحتاج إجراء (قبل التحوّل للأحمر)': 'Needs action (before turning red)',
    'متأخر عن الجدول أو تجاوز الميزانية': 'Behind schedule or over budget',
    'الإنجاز:': 'Progress:',
    'تأخر ': 'behind by ',
    ' يوماً': ' days',
    'تجاوز الميزانية ': 'over budget ',
    'لا توجد مشاريع بإحداثيات بعد — تُضاف إحداثيات الموقع عند إنشاء المشروع': 'No projects with coordinates yet — location is added when a project is created',
    'مشروع بلا إحداثيات لم يظهر على الخريطة (يُضاف الموقع من صفحة المشاريع)': 'project(s) without coordinates not shown on the map (add location from the Projects page)',
    'توليد PDF متاح فقط عند الاتصال بالخادم الفعلي': 'PDF generation is only available when connected to the real server',
    'فشل توليد التقرير': 'Failed to generate the report',
    'التدفق النقدي حسب الفترة': 'Cash Flow by Period',
    'مرتبط بنسبة الإنجاز الفعلية ': 'Linked to actual progress ',
    'إجمالي الصرف الفعلي حتى تاريخه ': 'Total actual spend to date ',
    ' مقابل إنجاز فعلي ': ' against actual progress ',
    'الإنجاز الفعلي مقابل المخطط لكل مقاول': 'Actual vs. Planned Progress by Contractor',
    'لا يوجد مقاولون بعد': 'No contractors yet',
    'مُسندة إلى: ': 'Assigned to: ',
    'غير مُسندة': 'Unassigned',
    'إسناد': 'Assign',
    'تقرير حادث (PDF)': 'Incident Report (PDF)',
    'إسناد التنبيه لجهة مسؤولة': 'Assign Alert to Responsible Party',
    'الجهة المسؤولة': 'Responsible Party',
    '— غير مُسندة —': '— Unassigned —',
    '✅ تم تحديث الإسناد': '✅ Assignment updated',
    // مراحل المشروع (قابلة للتخصيص)
    'إدارة المراحل': 'Manage Phases',
    'إدارة مراحل المشروع': 'Manage Project Phases',
    'أضف مرحلة جديدة أو حدّث نسبة إنجاز مرحلة قائمة — قابلة للتخصيص الكامل حسب نوع المشروع':
      'Add a new phase or update an existing phase\'s progress — fully customizable per project type',
    'اسم المرحلة': 'Phase Name',
    'اختر من القائمة أو اكتب اسماً مخصصاً': 'Pick from the list or type a custom name',
    'البداية المخططة': 'Planned Start',
    'النهاية المخططة': 'Planned End',
    'إضافة': 'Add',
    'لا مراحل بعد': 'No phases yet',
    'حذف هذه المرحلة؟': 'Delete this phase?',
    'أدخل اسم المرحلة': 'Enter the phase name',
    '✅ أُضيفت المرحلة': '✅ Phase added',
    'أعمال الحفر والأساسات': 'Excavation & Foundations',
    'الهيكل الخرساني': 'Concrete Structure',
    'أعمال المباني واللياسة': 'Blockwork & Plastering',
    'الأعمال الكهروميكانيكية MEP': 'MEP Works',
    'التشطيبات الداخلية': 'Interior Fit-Out',
    'الواجهات الخارجية': 'Facades & External Cladding',
    'الفرش والتأثيث': 'FF&E (Furniture, Fixtures & Equipment)',
    'التشغيل والتسليم': 'Commissioning & Handover',
    'اعتمادات التصميم والاستشاري': 'Design & Consultant Approvals',
    'الطرح والترسية على المقاولين': 'Tendering & Contractor Selection',
    'التعبئة وتجهيز الموقع': 'Mobilization & Site Setup',
    'الهيكل المعدني (حسب الحاجة)': 'Steel Structure (where applicable)',
    'العزل المائي والحراري والصوتي': 'Waterproofing, Thermal & Acoustic Insulation',
    'الأعمال الخارجية ومواقف السيارات': 'External Works & Parking Areas',
    'تنسيق المواقع والأعمال الصلبة': 'Landscaping & Hardscape',
    'البنية التحتية والمرافق': 'Infrastructure & Utilities',
    'فحص وتشغيل الأنظمة': 'Systems Testing & Commissioning',
    'تسليم المشروع': 'Project Handover',
    'فترة ضمان العيوب DLP': 'Defects Liability Period (DLP)',

    // حالات (STATUS pills)
    'قيد المراجعة': 'Under Review',
    'معتمد': 'Approved',
    'معتمد مع ملاحظات': 'Approved with Notes',
    'مرفوض': 'Rejected',
    'مفتوح': 'Open',
    'تم الرد': 'Answered',
    'صادرة': 'Issued',
    'نُفذت': 'Executed',
    'مغلق': 'Closed',
    'ناجح ✓': 'Passed ✓',
    'راسب ✗': 'Failed ✗',

    // وحدات مالية
    ' ر.س': ' SAR',
    ' مليون ر.س': ' million SAR',

    // عين المالك: أدوات الحكم على الوقت/الإنجاز/التكلفة
    'متأخر ': 'Delayed by ',
    ' يوماً عن الجدول': ' days behind schedule',
    'متقدم ': 'Ahead by ',
    ' يوماً على الجدول': ' days ahead of schedule',
    'ماشٍ حسب الجدول الزمني': 'On track with the schedule',
    'إنجاز الأدوار بنظرة': 'Floor progress at a glance',
    'اضغط أي دور لفتحه في رؤية المشروع': 'Click any floor to open it in Project Vision',
    'داكن = لم يُنفذ': 'Dark = not executed',
    'ساطع = منفذ ومعتمد': 'Bright = executed & approved',
    'الاستشاري:': 'Consultant:',
    'الإنجاز الفعلي': 'Actual Progress',
    'الوقت: المخطط مقابل الفعلي': 'Time: Planned vs Actual',
    'مضى <b class="num">': 'Elapsed <b class="num">',
    '%</b> من المدة (': '%</b> of duration (',
    ' من ': ' of ',
    ' يوماً)': ' days)',
    '<br>التسليم التعاقدي <b class="num">': '<br>Contractual delivery <b class="num">',
    '</b> · المتوقع <b class="num">': '</b> · Forecast <b class="num">',
    'الإنجاز: المخطط مقابل الفعلي': 'Progress: Planned vs Actual',
    '%</span> مقابل <span class="num">': '%</span> vs <span class="num">',
    '%</span> مخطط': '%</span> planned',
    'الانحراف <b class="num">': 'Variance <b class="num">',
    ' — يلزم تسريع الوتيرة': ' — pace needs to accelerate',
    ' — ضمن الحدود المقبولة': ' — within acceptable limits',
    'التكلفة: التقديرية مقابل الفعلية': 'Cost: Estimated vs Actual',
    'تجاوز ': 'Over by ',
    'وفر ': 'Saved ',
    'الفعلي ': 'Actual ',
    ' مقابل ': ' vs ',
    ' مخطط (': ' planned (',
    '<br>الميزانية الكلية ': '<br>Total budget ',
    'عين المالك': "Owner's Eye",
    'حالة مشاريعك بنظرة واحدة: الإنجاز، الزمن، التكلفة — دون الحاجة لقراءة التقارير':
      "Your projects' status at a glance: progress, time, cost — without reading reports",
    'رؤية المشروع': 'Project Vision',
    'الكاميرات': 'Cameras',

    // كاميرات الموقع
    'البث المباشر من الموقع': 'Live Site Broadcast',
    'بث RTSP حي عبر خادم الوسائط، ': 'Live RTSP stream via the media server, ',
    'تُحلَّل اللقطات بذكاء بصير كل 30 دقيقة لاستخراج نسب الإنجاز وتنبيهات السلامة تلقائياً':
      'Footage is analyzed by Bassir AI every 30 minutes to automatically extract progress rates and safety alerts',
    'خادم البث متصل': 'Streaming server connected',
    'البث الحي غير مهيأ — MEDIA_SERVER_URL': 'Live streaming not configured — MEDIA_SERVER_URL',
    'كاميرا متصلة': 'cameras online',
    'انقطع الاتصال — جارٍ إعادة المحاولة': 'Connection lost — retrying',
    'غير متصلة': 'Offline',
    'مركبة منذ ': 'Installed since ',
    'تحليل AI نشط': 'AI analysis active',
    'ربط كاميرا جديدة': 'Connect New Camera',
    'اسم الكاميرا': 'Camera Name',
    'كاميرا 5 - ...': 'Camera 5 - ...',
    'الموقع': 'Location',
    'الواجهة الغربية': 'West Facade',
    'رابط المصدر RTSP': 'RTSP Source URL',
    'مسار البث (على خادم الوسائط)': 'Stream Path (on the media server)',
    'ربط الكاميرا': 'Connect Camera',
    'للبث الحي: شغّل خادم الوسائط MediaMTX واضبط فيه مصدر RTSP للكاميرا بنفس المسار، ثم عرّف MEDIA_SERVER_URL في .env — التفاصيل في صفحة التكامل والإعدادات.':
      "For live streaming: run the MediaMTX media server, configure the camera's RTSP source with the same path, then set MEDIA_SERVER_URL in .env — details on the Integrations & Settings page.",
    'أدخل اسم الكاميرا': 'Enter the camera name',
    '✅ رُبطت الكاميرا وبدأ تحليل بثها': '✅ Camera connected and stream analysis started',

    // لوحة القيادة
    'نسبة الإنجاز الفعلية': 'Actual Progress Rate',
    'المخطط:': 'Planned:',
    'الانحراف': 'Variance',
    'التكلفة الفعلية حتى تاريخه': 'Actual Cost to Date',
    'ضمن الميزانية': 'Within budget',
    'قيمة العقود / الميزانية': 'Contract Value / Budget',
    'التسليم المتوقع:': 'Forecast delivery:',
    'التعاقدي': 'contractual',
    'المقاولون': 'Contractors',
    'متأخر عن الجدول': 'behind schedule',
    'الجميع ضمن الجدول': 'All on schedule',
    'الجدول الزمني: المخطط مقابل الفعلي': 'Schedule: Planned vs Actual',
    'منحنى S التراكمي': 'Cumulative S-curve',
    'التكلفة: المخطط مقابل الفعلي': 'Cost: Planned vs Actual',
    'مليون ريال': 'Million SAR',
    'مراحل المشروع': 'Project Phases',
    'تنبيهات بصير الذكية': 'Bassir Smart Alerts',
    'من تحليل الصور والكاميرات': 'From photo and camera analysis',
    'لا توجد تنبيهات حرجة': 'No critical alerts',
    'فتح صفحة الذكاء الاصطناعي ←': 'Open the AI page ←',

    // الذكاء الاصطناعي
    'كاميرات الموقع': 'Site Cameras',
    'تحليل الصور': 'Photo Analysis',
    'تحليل البيانات': 'Data Analysis',
    'المصدر:': 'Source:',
    'الموقع:': 'Location:',
    'الرصد البصري:': 'Visual Detection:',
    'تحليل صورة جديدة بعين بصير': 'Analyze a New Photo with Bassir Vision',
    'رؤية حاسوبية حقيقية (Claude Vision) — تتطلب تهيئة ANTHROPIC_API_KEY على الخادم':
      'Real computer vision (Claude Vision) — requires ANTHROPIC_API_KEY to be configured on the server',
    'صورة من الموقع': 'Photo from Site',
    'المنطقة / البند': 'Area / Item',
    'الدور الثاني - لياسة': 'Second Floor - Plastering',
    'نسبة الاستشاري %': "Consultant's %",
    'تحليل': 'Analyze',
    'الإنجاز بعين بصير': "Progress through Bassir's Eye",
    'رصد بصري (AI)': 'Visual Detection (AI)',
    'صور و3 كاميرات مثبتة': 'photos and 3 installed cameras',
    'الإنجاز المُبلَّغ': 'Reported Progress',
    'تقارير الموقع': 'Site Reports',
    'وفق مستخلصات وتقارير فريق العمل': "Based on the site team's extracts and reports",
    'الكاميرات المباشرة': 'Live Cameras',
    'كاميرا 1 - الواجهة الشمالية': 'Camera 1 - North Facade',
    'كاميرا 2 - الدور الثالث': 'Camera 2 - Third Floor',
    'كاميرا 3 - السطح': 'Camera 3 - Roof',
    'مباشر': 'Live',
    'تُحلَّل اللقطات كل 30 دقيقة لاستخراج نسب الإنجاز وتنبيهات السلامة':
      'Footage is analyzed every 30 minutes to extract progress rates and safety alerts',
    'فتح صفحة الكاميرات ←': 'Open the Cameras page ←',
    'مقارنة الرصد البصري (AI) مع نسب الاستشاري': "Comparing AI Visual Detection with Consultant's Percentages",
    'الفرق أكثر من 5% يستوجب تحققاً ميدانياً': 'A difference greater than 5% requires field verification',
    'المصدر': 'Source',
    'نسبة الاستشاري': "Consultant %",
    'رصد بصير AI': 'Bassir AI Detection',
    'الفرق': 'Difference',
    'الحكم': 'Verdict',
    'كاميرا': 'Camera',
    'صور': 'Photos',
    'متطابق ✓': 'Matches ✓',
    'انحراف — تحقق ميداني': 'Deviation — field verification required',
    'رؤى وتنبيهات بصير': 'Bassir Insights & Alerts',
    'آخر الصور المُحلَّلة': 'Latest Analyzed Photos',
    'رفع فريق الموقع': 'Uploaded by site team',
    'اختر صورة أولاً': 'Select a photo first',
    'جارٍ رفع الصورة وتحليلها بالذكاء الاصطناعي...': 'Uploading and analyzing the photo with AI...',
    'الفرق عن نسبة الاستشاري:': "Difference from consultant's percentage:",
    '؛ ': ', ',
    '✅ اكتمل التحليل وسُجل في رؤى بصير': '✅ Analysis complete and logged in Bassir Insights',

    // المقاولون والأداء
    'عدد المقاولين في المشروع': 'Number of Contractors on the Project',
    'إجمالي قيم العقود': 'Total Contract Values',
    'لجميع التخصصات': 'Across all disciplines',
    'إجمالي المبالغ المستلمة': 'Total Amounts Received',
    'من قيمة العقود': 'of contract value',
    'مؤشرات الخطر': 'Risk Indicators',
    'متأخر': 'Delayed',
    'صرف أعلى من المستحق': 'overpaid beyond earned value',
    'أداء المقاولين': 'Contractor Performance',
    'الإنجاز محسوب من جداول الكميات المعتمدة': 'Progress calculated from approved BOQs',
    'المقاول': 'Contractor',
    'التخصص': 'Discipline',
    'قيمة العقد': 'Contract Value',
    'نسبة الإنجاز': 'Progress %',
    'المستحق (Earned)': 'Earned Value',
    'المستلم': 'Received',
    'الجدول': 'Schedule',
    'الصرف': 'Payment',
    'المدة': 'Duration',
    'المخطط': 'Planned',
    'ضمن الجدول': 'On schedule',
    'استلم أكثر من مستحقه': 'Received more than earned',
    'سليم': 'OK',

    // رؤية المشروع (2D + واجهات + BIM)
    'جميع البنود': 'All Items',
    'القبو': 'Basement',
    'الدور الأرضي': 'Ground Floor',
    'الميزانين': 'Mezzanine',
    'الدور الأول': 'First Floor',
    'الدور الثاني': 'Second Floor',
    'الدور الثالث': 'Third Floor',
    'الدور الرابع': 'Fourth Floor',
    'السطح': 'Roof',
    'الأعمال الإنشائية': 'Structural Works',
    'الأعمال المعمارية': 'Architectural Works',
    'الأعمال الكهربائية': 'Electrical Works',
    'أعمال التكييف HVAC': 'HVAC Works',
    'الأعمال الصحية': 'Plumbing Works',
    'أعمال الحريق': 'Fire Works',
    'الفرش والأثاث': 'FF&E',
    'الإنشائية': 'Structural',
    'المعمارية': 'Architectural',
    'الكهربائية': 'Electrical',
    'التكييف HVAC': 'HVAC',
    'الصحية': 'Plumbing',
    'الحريق': 'Fire',
    // وحدات القياس
    'م3': 'm³', 'م²': 'm²', 'م2': 'm²', 'طن': 'ton', 'عدد': 'no.', 'نقطة': 'point', 'م.ط': 'lm',
    'رأس': 'head', 'طقم': 'set', 'كم': 'km', 'مقطع': 'section', 'بحر': 'span', 'قطاع': 'sector',
    'منطقة': 'zone', 'وحدة': 'unit', 'دور': 'floor', 'لتر': 'L', 'كجم': 'kg', 'ساعة': 'hr', 'يوم عمل': 'workday',
    // المدن
    'الرياض': 'Riyadh', 'جدة': 'Jeddah', 'مكة': 'Makkah', 'المدينة': 'Madinah', 'الدمام': 'Dammam',
    'الخبر': 'Khobar', 'الظهران': 'Dhahran', 'الطائف': 'Taif', 'تبوك': 'Tabuk', 'أبها': 'Abha',
    'خميس مشيط': 'Khamis Mushait', 'بريدة': 'Buraidah', 'عنيزة': 'Unaizah', 'حائل': 'Hail', 'نجران': 'Najran',
    'جازان': 'Jazan', 'ينبع': 'Yanbu', 'الجبيل': 'Jubail', 'العلا': 'AlUla', 'الأحساء': 'Al-Ahsa',
    'الهفوف': 'Hofuf', 'القطيف': 'Qatif', 'رابغ': 'Rabigh', 'نيوم': 'NEOM', 'عرعر': 'Arar', 'سكاكا': 'Sakaka',
    'الباحة': 'Al-Baha', 'بيشة': 'Bisha', 'حفر الباطن': 'Hafar Al-Batin',
    // أنواع المشاريع
    'مبنى / إنشائي (أبراج، فلل، مجمعات)': 'Building / Structural (towers, villas, complexes)',
    'طرق': 'Roads', 'بنية تحتية': 'Infrastructure', 'شبكات مياه وصرف صحي': 'Water & Sewerage Networks',
    'جسور وأنفاق': 'Bridges & Tunnels', 'سدود': 'Dams', 'صناعي / محطات': 'Industrial / Plants',
    'أعمال خارجية وتنسيق مواقع': 'External Works & Landscaping', 'أخرى / مخصّص': 'Other / Custom',
    'برج تجاري / إداري': 'Commercial / Office Tower',
    // فئات المستندات
    'العقود': 'Contracts', 'جداول الكميات BOQ': 'Bills of Quantities (BOQ)', 'التصاميم الأولية': 'Preliminary Designs',
    'مخططات IFC': 'IFC Drawings', 'المواصفات': 'Specifications', 'متطلبات المالك': 'Owner Requirements',
    'وثائق فنية': 'Technical Documents', 'تقارير': 'Reports', 'أخرى': 'Other',
    'سيُنشأ': 'Will create', 'القبو': 'Basement', 'الميزانين': 'Mezzanine', 'غير محدد': 'Unspecified',
    'مساحات الأدوار (م²)': 'Floor areas (m²)',
    'تُستخدم لتوزيع كميات جدول الكميات على الأدوار «حسب المساحة»': 'Used to distribute BOQ quantities across floors "by area"',
    'حفظ المساحات': 'Save areas',
    'أدخل مساحة البناء لكل دور مرة واحدة؛ يستعملها النظام لتوزيع البنود الإجمالية (كالدهان والبلاط) على الأدوار تلقائياً.':
      'Enter each floor\'s built-up area once; the system uses it to auto-distribute lump-sum items (like paint and tiling) across floors.',
    'الإجمالي الحالي:': 'Current total:',
    'المخططات ثنائية الأبعاد': '2D Drawings',
    'واجهات المبنى': 'Building Facades',
    'نموذج BIM ثلاثي الأبعاد': '3D BIM Model',
    'داكن = أعمال غير منتهية': 'Dark = unfinished works',
    'ساطع = بنود منتهية (مستخلصات معتمدة)': 'Bright = completed items (approved extracts)',
    'اضغط أي منطقة/دور لعرض بنود جدول الكميات المرتبطة بها': 'Click any zone/floor to view its linked BOQ items',
    'الجناح الشمالي الشرقي': 'Northeast Wing',
    'القلب الخدمي': 'Service Core',
    'الجناح الشمالي الغربي': 'Northwest Wing',
    'الجناح الجنوبي الشرقي': 'Southeast Wing',
    'البهو والمصاعد': 'Lobby & Elevators',
    'الجناح الجنوبي الغربي': 'Southwest Wing',
    'لا بنود': 'No items',
    'الإنجاز': 'Progress',
    'إنجاز': 'Progress',
    'ممر الحركة الرئيسي': 'Main Circulation Corridor',
    'حسب التخصص:': 'by discipline:',
    'المخططات المرتبطة بهذا الدور:': 'Drawings linked to this floor:',
    'مربوط بجدول الكميات ✓': 'Linked to BOQ ✓',
    'كل بنود ': 'All items of ',
    'بند': 'item(s)',
    'لا توجد بنود مطابقة للتصفية الحالية': 'No items match the current filter',
    'منسوب الأرض ±0.00': 'Ground level ±0.00',
    ' (اضغط لفتح الدور)': ' (click to open floor)',
    'واجهة المبنى': 'Building Facade',
    'اضغط أي دور يفتح تلقائياً': 'Click any floor to open it automatically',
    'مخطط الواجهة مرتبط بجداول كميات كل دور — الأدوار الداكنة لم تكتمل، والساطعة المتوهجة اكتملت واعتُمدت مستخلصاتها. بالضغط على أي دور يفتح النظام مسقطه تلقائياً مع نِسَب المعماري والإنشائي والكهروميكانيكا وبقية التخصصات.':
      "The facade elevation is linked to each floor's BOQ — dark floors are incomplete, glowing bright floors are complete with approved extracts. Clicking any floor automatically opens its plan with the architectural, structural, MEP, and other discipline percentages.",
    ' — مربوط بجدول الكميات': ' — linked to the BOQ',
    'تفصيل التخصصات': 'Discipline Breakdown',
    'المناطق الساطعة المتوهجة = بنود مكتملة اعتُمدت مستخلصاتها. اضغط أي دور في النموذج لعرض تفاصيله.':
      'Glowing bright areas = completed items with approved extracts. Click any floor in the model to view its details.',
    'نموذج BIM مرفوع بواسطة:': 'BIM model uploaded by:',
    'مرتبط بجدول الكميات (': 'linked to the BOQ (',
    ' بند)': ' items)',

    // التقارير والإرسال
    'التقارير اليومية': 'Daily Reports',
    'تقرير يوم': 'Report for',
    'العمالة:': 'Manpower:',
    'المعدات:': 'Equipment:',
    'صور مرفقة': 'attached photos',
    'أعده:': 'Prepared by:',
    'التقارير الأسبوعية': 'Weekly Reports',
    'مرفقات': 'attachments',
    'التقارير الشهرية': 'Monthly Reports',
    'إرسال التقارير للمالك': 'Send Reports to Owner',
    'القناة': 'Channel',
    'واتساب WhatsApp': 'WhatsApp',
    'البريد الإلكتروني': 'Email',
    'المستلم (رقم / بريد)': 'Recipient (number / email)',
    'أو': 'or',
    'التقرير': 'Report',
    'التقرير اليومي - ': 'Daily Report - ',
    'ملخص أداء المقاولين': 'Contractor Performance Summary',
    'إرسال الآن': 'Send Now',
    'الإرسال متاح للاستشاري وممثل المالك': "Sending is available to the consultant and owner's representative",
    'سجل الإرسال': 'Sending Log',
    'إلى': 'To',
    'التاريخ': 'Date',
    'الحالة': 'Status',
    'واتساب': 'WhatsApp',
    'إيميل': 'Email',
    'محاكاة (القناة غير مهيأة)': 'Simulated (channel not configured)',
    'أُرسل فعلياً ✓': 'Sent successfully ✓',
    'لا رسائل بعد': 'No messages yet',
    '✅ تم إرسال التقرير بنجاح عبر ': '✅ Report sent successfully via ',

    // مؤشر صحة المشروع
    'ممتاز': 'Excellent',
    'جيد': 'Good',
    'مقبول — يحتاج متابعة': 'Acceptable — needs follow-up',
    'حرج — تدخّل عاجل': 'Critical — urgent intervention needed',
    'الجدول الزمني': 'Schedule',
    'التكلفة': 'Cost',
    'الجودة': 'Quality',
    'السلامة': 'Safety',
    'التقدير الآلي للإنجاز حسب الوتيرة الحالية: <b class="num">': 'Automatic completion forecast based on current pace: <b class="num">',
    'تأخّر متوقع ': 'Expected delay of ',
    ' يوماً': ' days',
    'تقدّم متوقع ': 'Expected to finish early by ',
    'مطابق للخطة': 'On track with the plan',
    'التقدير الآلي يظهر بعد تسجيل بداية التنفيذ ونسبة إنجاز.': 'The automatic forecast appears once a start date and progress percentage are recorded.',
    ' عدم مطابقة': ' non-conformance(s)',
    ' اختبار راسب': ' failed test(s)',
    ' ملاحظة تسليم': ' punch list item(s)',
    ' سلامة/حوادث': ' safety/incident issue(s)',
    ' مقاول متأخر': ' delayed contractor(s)',
    ' صرف يفوق المستحق': ' overpayment(s) beyond earned value',
    'مؤشر صحة المشروع': 'Project Health Index',
    'من 100': 'out of 100',
    'مؤشر مركّب من خمسة أبعاد بأوزانها:': 'A composite index across five weighted dimensions:',
    'لا مخاطر جودة أو سلامة أو تعثّر مقاولين مفتوحة': 'No open quality, safety, or contractor-delay risks',
    'الآن': 'Now',
    'ثابت': 'Stable',
    'اتجاه هابط منذ بداية العام (': 'Declining trend since the start of the year (',
    ' نقطة) — يتطلب خطة تصحيحية': ' points) — requires a corrective plan',
    'اتجاه صاعد منذ بداية العام (+': 'Rising trend since the start of the year (+',
    ' نقطة)': ' points)',
    'مستقر نسبياً منذ بداية العام (': 'Relatively stable since the start of the year (',
    'اتجاه مؤشر الصحة شهرياً': 'Monthly Health Index Trend',
    'مقارنة بالشهر السابق: ': 'Compared to last month: ',
    ' نقطة': ' point(s)',
    'المؤشر': 'Index',
    'تنبيه: تراجعت درجة صحة المشروع — راجع الإشعارات': 'Alert: the project health score has dropped — check notifications',
    'تحسّنت درجة صحة المشروع — راجع الإشعارات': 'The project health score has improved — check notifications',

    // جاهزية التسليم
    'جاهزية التسليم بنظرة': 'Handover Readiness at a Glance',
    'فتح وحدة التسليم ←': 'Open the Handover module ←',
    'اكتمال بنود التسليم': 'Handover Items Completed',
    'ملاحظات مفتوحة': 'Open Notes',
    'الموافقات النظامية': 'Regulatory Approvals',
    'أمانة · دفاع مدني · SEC · إشغال': 'Municipality · Civil Defense · SEC · Occupancy',
    'ضمانات قرب الانتهاء': 'Warranties Nearing Expiry',
    'خلال 90 يوماً': 'within 90 days',

    // تقارير الحوادث والسلامة
    'تنبيهات السلامة من الكاميرات': 'Safety Alerts from Cameras',
    'حوّل أي تنبيه إلى تقرير حادث موثّق وقابل للطباعة': 'Convert any alert into a documented, printable incident report',
    'تقرير محفوظ': 'Report Saved',
    'تقرير حادث/مخالفة سلامة': 'Incident / Safety Violation Report',
    'المشروع:': 'Project:',
    'المرجع:': 'Reference:',
    'العنوان': 'Title',
    'النوع': 'Type',
    'مخالفة سلامة': 'Safety Violation',
    'حادث': 'Incident',
    'ملاحظة': 'Note',
    'الخطورة': 'Severity',
    'عالية': 'High',
    'متوسطة': 'Medium',
    'منخفضة': 'Low',
    'التاريخ/الوقت': 'Date/Time',
    'الإجراء المتخذ': 'Action Taken',
    'تقرير حادث/سلامة': 'Incident/Safety Report',
    'عنوان التقرير': 'Report Title',
    '— غير محدد —': '— Not specified —',
    'الإجراء المتخذ / المطلوب': 'Action Taken / Required',
    'حفظ وأرشفة': 'Save & Archive',
    'طباعة': 'Print',
    'إغلاق': 'Close',
    '✅ حُفظ تقرير الحادث في الأرشيف': '✅ Incident report saved to the archive',
    'تقرير حادث': 'Incident Report',
    'إسناد التنبيهات للجهة المسؤولة وتحويلها لتقارير حوادث': 'Assign alerts to the responsible party and convert them into incident reports',
    '— إسناد إلى جهة —': '— Assign to a party —',
    'PDF رسمي': 'Official PDF',
    'حفظ': 'Save',
    'إلغاء': 'Cancel',
    'أُسند التنبيه وأُشعرت الجهة': 'Alert assigned and the party notified',
    'أُلغي الإسناد': 'Assignment removed',
    'مسند إلى: ': 'Assigned to: ',

    // لوحة القيادة: تدفق نقدي ومراحل
    'لا بيانات جدول زمني لهذا المشروع بعد — يرفعها الاستشاري': 'No schedule data for this project yet — uploaded by the consultant',
    'لا بيانات تكلفة لهذا المشروع بعد': 'No cost data for this project yet',
    'التدفق النقدي مقابل الإنجاز': 'Cash Flow vs. Progress',
    'الالتزام حسب الميزانية مقابل المنصرف الفعلي للمقاولين (مليون ر.س) — لا تتوفر حالياً ميزة تسجيل ودائع المالك الفعلية':
      'Budgeted commitment vs. actual disbursed to contractors (million SAR) — actual owner deposits aren\'t tracked as a feature yet',
    'الالتزام المخطط': 'Budgeted',
    'المنصرف': 'Outflow',
    'الإنجاز المرتبط بآخر فترة ': 'Progress linked to the latest period ',
    'صافي التدفق ': 'Net cash flow ',
    'لا بيانات تدفق نقدي بعد': 'No cash flow data yet',
    'مرحلة': 'phase(s)',
    'لم تُسجل مراحل لهذا المشروع بعد': 'No phases recorded for this project yet',

    // المقاولون
    'أزرق = المخطط · ذهبي = الفعلي': 'Blue = planned · Gold = actual',
    'المقاول الذي يقل فعليه عن المخطط بأكثر من 3% يُعلَّم متأخراً — ': 'A contractor whose actual progress trails the plan by more than 3% is flagged as delayed — ',
    'متأخر من ': 'delayed out of ',

    // التقارير
    'توليد تقرير تقدم بضغطة واحدة': 'One-Click Progress Report Generation',
    'جاهز للإرسال للعميل — عربي أو إنجليزي': 'Ready to send to the client — Arabic or English',
    'تقرير أسبوعي (عربي)': 'Weekly Report (Arabic)',
    'تقرير شهري (عربي)': 'Monthly Report (Arabic)',
    'يجمّع التقرير المؤشرات ونسب المراحل وأداء المقاولين تلقائياً من بيانات المشروع الحالية.': 'The report automatically compiles KPIs, phase percentages, and contractor performance from the current project data.',
    'التقارير اليدوية وإشعارات دورة المراجعة الآلية': 'Manual reports and automated review-cycle notifications',
    'الموضوع': 'Subject',
    'فشل الإرسال ✗': 'Send Failed ✗',
    'إشعار آلي': 'Automatic Notification',
    'تقرير': 'Report'
  });

  // ============ أدوات مشتركة ============
  /* قاموس الحالات الموحّد (§7-3): [النص، صنف اللون، الأيقونة].
     قاعدة إلزامية: لا نعتمد على اللون وحده — كل حالة تحمل أيقونة بجانب لونها،
     فيبقى المعنى واضحاً لمن لا يميّز الأحمر عن الأخضر (~1 من 12) وعند الطباعة أبيض/أسود. */
  const STATUS = {
    // دورة الاعتماد / المعاملات
    draft: ['مسودة داخلية', 'p-muted', '✎'],
    pending: ['قيد المراجعة', 'p-info', '●'],
    under_review: ['قيد المراجعة', 'p-info', '●'],
    approved: ['معتمد', 'p-ok', '✓'],
    approved_notes: ['معتمد مع ملاحظات', 'p-ok', '✓*'],
    returned: ['أُعيد للتعديل', 'p-warn', '⚠'],
    rejected: ['مرفوض', 'p-danger', '✕'],
    open: ['مفتوح', 'p-warn', '⚠'],
    answered: ['تم الرد', 'p-ok', '✓'],
    replied: ['تم الرد', 'p-ok', '✓'],
    issued: ['صادرة', 'p-info', '●'],
    done: ['نُفذت', 'p-ok', '✓'],
    executed: ['نُفذت', 'p-ok', '✓'],
    closed: ['مغلق', 'p-none', '—'],
    // عناصر العمل
    not_started: ['لم يبدأ', 'p-none', '—'],
    in_progress: ['قيد التنفيذ', 'p-info', '●'],
    awaiting_approval: ['بانتظار الاعتماد', 'p-warn', '⚠'],
    stopped: ['متوقف', 'p-danger', '✕'],
    complete: ['مكتمل', 'p-ok', '✓'],
    // اختبارات
    pass: ['ناجح', 'p-ok', '✓'],
    fail: ['راسب', 'p-danger', '✕'],
    // جدول المقاول
    on_schedule: ['ضمن الجدول', 'p-ok', '✓'],
    late: ['متأخر', 'p-warn', '⚠'],
    critical: ['حرِج', 'p-danger', '✕'],
    // اعتماد المقاول
    healthy: ['سليم', 'p-ok', '✓'],
    over_certified: ['استلم أكثر من مستحقه', 'p-danger', '✕']
  };

  function pill(status) {
    const s = STATUS[status] || [status, 'p-muted', ''];
    const ico = s[2] ? '<span class="pico">' + s[2] + '</span>' : '';
    return '<span class="pill ' + s[1] + '">' + ico + esc(I18n.t(s[0])) + '</span>';
  }

  /* شارة حالة عامة بأيقونة إلزامية بجانب اللون — للاستخدام المباشر بدل <span class="pill"> */
  function statusPill(cls, text, icon) {
    const ico = icon ? '<span class="pico">' + icon + '</span>' : '';
    return '<span class="pill ' + cls + '">' + ico + esc(I18n.t(text)) + '</span>';
  }

  /** صنف لون شريط التقدّم حسب الانحراف عن الخطة (§7-2).
     أخضر: فعلي ≥ مخطط · كهرماني: متأخر 1..threshold · أحمر: متأخر > threshold · رمادي: لم يبدأ.
     الحدّ يُقرأ من إعدادات المشروع (افتراضي 10 نقاط — §13-5). */
  function barClass(actual, planned, threshold) {
    const a = Number(actual) || 0, p = Number(planned);
    const th = (threshold == null ? 10 : Number(threshold));
    if (!a && (!p || p <= 0)) return 'b-none';
    if (a <= 0 && p > 0) return 'b-none';
    if (p == null || isNaN(p)) return 'b-ok';
    const gap = p - a;
    if (gap <= 0) return 'b-ok';
    if (gap <= th) return 'b-warn';
    return 'b-danger';
  }

  /* تنسيق الأرقام (§10-3، §13-6): العرض بلا كسور (لا أحد يقرأ الهللات في عقد بالملايين)،
     مع الإبقاء على الدقة الكاملة في البيانات والتصدير. التقريب في المُنسّق فقط. */
  function fmtInt(n) { return Math.round(Number(n) || 0).toLocaleString('en-US'); }
  function money(n) { return n == null ? '—' : '<span class="num">' + fmtInt(n) + '</span>' + I18n.t(' ر.س'); }

  /** عرض مرفق: رابط قابل للفتح إن كان مرفوعاً فعلياً على الخادم، وإلا الاسم فقط */
  function att(f) {
    if (!f) return '';
    if (typeof f === 'string') return esc(f);
    if (f.url) return '<a href="' + esc(f.url) + '" target="_blank" style="color:var(--info)">' + esc(f.name) + ' ⬇</a>';
    return esc(f.name || '');
  }
  function millions(n) { return '<span class="num">' + (n / 1e6).toFixed(1) + '</span>' + I18n.t(' مليون ر.س'); }

  function toast(msg, isErr) {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    const t = document.createElement('div');
    t.className = 'toast' + (isErr ? ' t-err' : '');
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  }

  function modal(html, cls) {
    const back = document.createElement('div');
    back.className = 'modal-back';
    back.innerHTML = '<div class="modal' + (cls ? ' ' + cls : '') + '">' + html + '</div>';
    back.addEventListener('click', function (e) { if (e.target === back) back.remove(); });
    document.body.appendChild(back);
    return back;
  }

  function discOf(ctx, id) {
    return (ctx.S.projects[0].disciplines || []).find(function (d) { return d.id === id; }) || { name: id, color: '#8b95a8', icon: '🔧' };
  }

  function floorName(ctx, id) {
    const f = (ctx.S.projects[0].floors || []).find(function (x) { return x.id === id; });
    return f ? I18n.t(f.name) : id;
  }

  /** إنجاز مرجّح بالقيمة لمجموعة بنود */
  function weightedProgress(items) {
    let earned = 0, total = 0;
    items.forEach(function (b) { const v = b.qty * b.unitPrice; total += v; earned += v * (b.progress / 100); });
    return total ? Math.round((earned / total) * 100) : null;
  }

  /** مزج لون التخصص مع الخلفية الداكنة حسب نسبة الإنجاز (داكن ← ساطع) */
  function mixColor(hex, t) {
    const dark = [16, 21, 31];
    const c = [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
    const r = c.map(function (v, i) { return Math.round(dark[i] + (v - dark[i]) * t); });
    return 'rgb(' + r.join(',') + ')';
  }

  // نسبة الوقت المنقضي من مدة عقد مقاول (startDate ← endDate) — أساس "المخطط" الحي بدل الحقل الثابت
  // plannedProgress الذي لا يحدّثه شيء أبداً بعد إنشاء المقاول (كان يبقى 0% للأبد لكل مقاول حقيقي)
  function contractorPlannedProgress(c) {
    const s = new Date(c.startDate).getTime(), e = new Date(c.endDate).getTime();
    if (!isFinite(s) || !isFinite(e) || e <= s) return 0;
    const now = Date.now();
    return now <= s ? 0 : now >= e ? 100 : Math.round(((now - s) / (e - s)) * 1000) / 10;
  }

  // المبلغ الفعلي المستلم لمقاول — حياً من مستخلصاته المعتمدة، بدل الحقل الثابت c.amountReceived
  // الذي يُحدَّث بالزيادة فقط عند اعتماد كل مستخلص ولا يُعاد حسابه أبداً، فيبقى عالقاً بقيمة قديمة
  // بعد أي حذف/تصحيح لاحق على مستخلصات المقاول (رُصد فرق 7.2 مليون ريال في بيانات إنتاج فعلية)
  function contractorAmountReceived(ctx, c) {
    return (ctx.S.payments || []).filter(function (p) { return p.contractorId === c.id && p.status === 'approved'; })
      .reduce(function (a, p) { return a + (Number(p.amount) || 0); }, 0);
  }

  function summarize(ctx) {
    // ملخصات المقاولين محلياً (تطابق منطق الخادم)
    return ctx.S.contractors.map(function (c) {
      const items = ctx.S.boqItems.filter(function (b) { return b.contractorId === c.id; });
      const progress = weightedProgress(items) || 0;
      const earnedValue = c.contractValue * progress / 100;
      const planned = contractorPlannedProgress(c);
      const amountReceived = contractorAmountReceived(ctx, c);
      return {
        id: c.id, name: c.name, type: c.type, contractValue: c.contractValue,
        amountReceived: amountReceived, startDate: c.startDate, endDate: c.endDate,
        progress: progress, plannedProgress: planned,
        delayed: progress < planned - 3,
        overpaid: amountReceived > earnedValue * 1.05,
        earnedValue: Math.round(earnedValue)
      };
    });
  }

  // ============ عين المالك: حالة المشروع بنظرة واحدة ============
  const DAY = 24 * 3600 * 1000;
  function daysDiff(a, b) { return Math.round((new Date(a).getTime() - new Date(b).getTime()) / DAY); }

  function projectGlance(ctx, P) {
    const delayDays = P.endForecast && P.endPlanned ? daysDiff(P.endForecast, P.endPlanned) : 0;
    const progVar = Math.round(((P.progressActual || 0) - (P.progressPlanned || 0)) * 10) / 10;
    const costVar = (P.costActual || 0) - (P.costPlannedToDate || 0);
    const costVarPct = P.costPlannedToDate ? Math.round(costVar / P.costPlannedToDate * 100) : 0;
    const totalDays = P.endPlanned && P.startPlanned ? daysDiff(P.endPlanned, P.startPlanned) : 0;
    const elapsed = P.startActual ? Math.max(0, daysDiff(new Date().toISOString().slice(0, 10), P.startActual)) : 0;
    const elapsedPct = totalDays ? Math.min(100, Math.round(elapsed / totalDays * 100)) : 0;
    let timeVerdict, timeCls, timeIco;
    if (delayDays > 7) { timeVerdict = I18n.t('متأخر ') + delayDays + I18n.t(' يوماً عن الجدول'); timeCls = 'danger'; timeIco = '🔴'; }
    else if (delayDays < -7) { timeVerdict = I18n.t('متقدم ') + Math.abs(delayDays) + I18n.t(' يوماً على الجدول'); timeCls = 'ok'; timeIco = '🟢'; }
    else { timeVerdict = I18n.t('ماشٍ حسب الجدول الزمني'); timeCls = 'ok'; timeIco = '🟢'; }
    return {
      delayDays: delayDays, progVar: progVar, costVar: costVar, costVarPct: costVarPct,
      elapsedPct: elapsedPct, elapsed: elapsed, totalDays: totalDays,
      timeVerdict: timeVerdict, timeCls: timeCls, timeIco: timeIco
    };
  }

  function clampScore(v) { return Math.max(0, Math.min(100, Math.round(v))); }

  /** حساب تقدم مقاول ومؤشراته من جداول الكميات (نسخة عميل خفيفة) */
  function contractorHealth(A, c, delayPct) {
    const items = (A.boqItems || []).filter(function (b) { return b.contractorId === c.id; });
    let earned = 0, total = 0;
    items.forEach(function (b) { const v = b.qty * b.unitPrice; total += v; earned += v * (b.progress / 100); });
    const progress = total ? earned / total * 100 : 0;
    const earnedValue = c.contractValue * progress / 100;
    const amountReceived = (A.payments || []).filter(function (p) { return p.contractorId === c.id && p.status === 'approved'; })
      .reduce(function (a, p) { return a + (Number(p.amount) || 0); }, 0);
    return { delayed: progress < contractorPlannedProgress(c) - (delayPct == null ? 3 : delayPct), overpaid: amountReceived > earnedValue * 1.05 };
  }

  /**
   * مؤشر صحة المشروع المركّب: يدمج الجدول والتكلفة والجودة والسلامة وأداء
   * المقاولين في درجة 0-100 مع تقدير آلي لتاريخ الإنجاز حسب الوتيرة الحالية.
   */
  function projectHealth(ctx, P, A) {
    A = A || ctx.S;
    const inP = function (x) { return !x.projectId || x.projectId === P.id; };
    const g = projectGlance(ctx, P);
    const openNcr = (A.ncrs || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
    const failedTests = (A.materialTests || []).filter(function (x) { return inP(x) && x.result === 'fail'; }).length;
    const openPunch = (A.punchList || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
    const openHse = (A.hseReports || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
    const openInc = (A.incidents || []).filter(function (x) { return inP(x) && x.status === 'open'; }).length;
    const conts = (A.contractors || []).filter(inP);
    const th = window.ViewsShared.thresholds(P);
    let delayed = 0, overpaid = 0;
    conts.forEach(function (c) { const h = contractorHealth(A, c, th.contractorDelayPct); if (h.delayed) delayed++; if (h.overpaid) overpaid++; });

    const schedule = clampScore(100 + g.progVar * 3);
    const cost = clampScore(100 - Math.max(0, g.costVarPct) * 3);
    const quality = clampScore(100 - openNcr * 8 - failedTests * 6 - openPunch * 3);
    const safety = clampScore(100 - openHse * 10 - openInc * 12);
    const contractor = clampScore(100 - delayed * 10 - overpaid * 8);
    const score = Math.round(schedule * 0.30 + cost * 0.25 + quality * 0.20 + safety * 0.15 + contractor * 0.10);

    let grade, gradeAr, cls;
    if (score >= 85) { grade = 'A'; gradeAr = I18n.t('ممتاز'); cls = 'ok'; }
    else if (score >= 70) { grade = 'B'; gradeAr = I18n.t('جيد'); cls = 'ok'; }
    else if (score >= 55) { grade = 'C'; gradeAr = I18n.t('مقبول — يحتاج متابعة'); cls = 'warn'; }
    else { grade = 'D'; gradeAr = I18n.t('حرج — تدخّل عاجل'); cls = 'danger'; }

    // تقدير الإنجاز حسب الوتيرة الفعلية
    let forecastDate = P.endForecast || null, forecastDelta = null;
    const pa = P.progressActual || 0;
    if (pa > 2 && g.elapsed > 0) {
      const velocity = pa / g.elapsed; // نسبة/يوم
      const remDays = velocity > 0 ? Math.round((100 - pa) / velocity) : null;
      if (remDays != null) {
        const fd = new Date(Date.now() + remDays * DAY);
        forecastDate = fd.toISOString().slice(0, 10);
        if (P.endPlanned) forecastDelta = daysDiff(forecastDate, P.endPlanned);
      }
    }
    return {
      score: score, grade: grade, gradeAr: gradeAr, cls: cls,
      components: [
        { key: I18n.t('الجدول الزمني'), val: schedule, w: 30 },
        { key: I18n.t('التكلفة'), val: cost, w: 25 },
        { key: I18n.t('الجودة'), val: quality, w: 20 },
        { key: I18n.t('السلامة'), val: safety, w: 15 },
        { key: I18n.t('أداء المقاولين'), val: contractor, w: 10 }
      ],
      issues: { openNcr: openNcr, failedTests: failedTests, openPunch: openPunch, openHse: openHse, openInc: openInc, delayed: delayed, overpaid: overpaid },
      forecastDate: forecastDate, forecastDelta: forecastDelta
    };
  }

  const HEALTH_COLORS = { ok: '#2dd4a0', warn: '#ffcc00', danger: '#ff3b30' };

  function healthCard(ctx, P, A) {
    const h = projectHealth(ctx, P, A);
    const col = HEALTH_COLORS[h.cls];
    const barFor = function (c) {
      const bc = c.val >= 70 ? HEALTH_COLORS.ok : c.val >= 50 ? HEALTH_COLORS.warn : HEALTH_COLORS.danger;
      return '<div style="margin:7px 0"><div class="flex" style="justify-content:space-between"><span class="small">' + esc(c.key) +
        ' <span class="muted">(' + c.w + '%)</span></span><b class="num small">' + c.val + '</b></div>' +
        '<div class="bar" style="height:8px"><i style="width:' + c.val + '%;background:' + bc + '"></i></div></div>';
    };
    const forecastTxt = h.forecastDate
      ? I18n.t('التقدير الآلي للإنجاز حسب الوتيرة الحالية: <b class="num">') + esc(h.forecastDate) + '</b>' +
        (h.forecastDelta != null ? ' — <b class="num" style="color:' + (h.forecastDelta > 7 ? 'var(--danger)' : h.forecastDelta < -7 ? 'var(--ok)' : 'var(--warn)') + '">' +
          (h.forecastDelta > 0 ? I18n.t('تأخّر متوقع ') + h.forecastDelta + I18n.t(' يوماً') : h.forecastDelta < 0 ? I18n.t('تقدّم متوقع ') + Math.abs(h.forecastDelta) + I18n.t(' يوماً') : I18n.t('مطابق للخطة')) + '</b>' : '')
      : I18n.t('التقدير الآلي يظهر بعد تسجيل بداية التنفيذ ونسبة إنجاز.');
    const chips = [];
    if (h.issues.openNcr) chips.push('🚫 ' + h.issues.openNcr + I18n.t(' عدم مطابقة'));
    if (h.issues.failedTests) chips.push('🧪 ' + h.issues.failedTests + I18n.t(' اختبار راسب'));
    if (h.issues.openPunch) chips.push('📌 ' + h.issues.openPunch + I18n.t(' ملاحظة تسليم'));
    if (h.issues.openHse || h.issues.openInc) chips.push('🦺 ' + (h.issues.openHse + h.issues.openInc) + I18n.t(' سلامة/حوادث'));
    if (h.issues.delayed) chips.push('👷 ' + h.issues.delayed + I18n.t(' مقاول متأخر'));
    if (h.issues.overpaid) chips.push('💰 ' + h.issues.overpaid + I18n.t(' صرف يفوق المستحق'));

    return '<div class="card mb" style="border-color:' + col + '55;background:linear-gradient(120deg,' + col + '10,transparent 55%),linear-gradient(180deg,var(--panel2),var(--panel))">' +
      '<div class="flex" style="justify-content:space-between;flex-wrap:wrap;align-items:flex-start;gap:16px">' +
      '<div style="text-align:center;min-width:170px">' +
      '<h3 style="justify-content:center;margin-bottom:6px">🧭 ' + I18n.t('مؤشر صحة المشروع') + '</h3>' +
      Charts.donut(h.score, { label: I18n.t('من 100'), color: col, size: 128 }) +
      '<div style="margin-top:8px"><span class="pill ' + (h.cls === 'ok' ? 'p-ok' : h.cls === 'warn' ? 'p-warn' : 'p-danger') + '" style="font-size:13px;padding:4px 14px">' + h.grade + ' · ' + esc(h.gradeAr) + '</span></div></div>' +
      '<div style="flex:1;min-width:260px"><div class="small muted mb">' + I18n.t('مؤشر مركّب من خمسة أبعاد بأوزانها:') + '</div>' +
      h.components.map(barFor).join('') + '</div></div>' +
      '<div class="small mt" style="border-top:1px solid var(--border);padding-top:10px;line-height:1.9">' +
      '📅 ' + forecastTxt +
      (chips.length ? '<div style="margin-top:8px">' + chips.map(function (c) { return '<span class="pill p-warn" style="font-size:11px;margin:2px">' + esc(c) + '</span>'; }).join(' ') + '</div>'
        : '<div class="small" style="color:var(--ok);margin-top:8px">✓ ' + I18n.t('لا مخاطر جودة أو سلامة أو تعثّر مقاولين مفتوحة') + '</div>') +
      '</div>' + healthTrend(ctx, P, A, h) + '</div>';
  }

  /** اتجاه مؤشر الصحة شهرياً: يلحق المؤشر الحالي بالسجل ويبرز التحسّن/التراجع */
  function healthTrend(ctx, P, A, h) {
    const hist = ((A || ctx.S).healthHistory || [])
      .filter(function (x) { return !x.projectId || x.projectId === P.id; })
      .slice().sort(function (a, b) { return String(a.month).localeCompare(String(b.month)); });
    if (!hist.length) return '';

    // محور الأشهر يبدأ من تاريخ انطلاق المشروع الفعلي (startPlanned) لا من أول لقطة مسجّلة،
    // حتى لا يبدو أن المشروع انطلق في شهر تفعيل الميزة فقط
    const monthKey = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
    const histMap = {};
    hist.forEach(function (x) { histMap[String(x.month)] = x.score; });
    const months = [];
    const startDate = P.startPlanned ? new Date(P.startPlanned) : null;
    const lastHistMonth = String(hist[hist.length - 1].month);
    if (startDate && !isNaN(startDate.getTime()) && monthKey(startDate) < lastHistMonth) {
      const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
      const endCursor = new Date(lastHistMonth + '-01');
      while (cursor <= endCursor) {
        months.push(monthKey(cursor));
        cursor.setMonth(cursor.getMonth() + 1);
      }
    }
    hist.forEach(function (x) { if (months.indexOf(String(x.month)) === -1) months.push(String(x.month)); });
    months.sort(function (a, b) { return a.localeCompare(b); });

    // خط "المخطط" هو خط أساس مستقيم عند 100 (الاكتمال الكامل بلا مخاطر) لإظهار الفارق بوضوح
    // أمام منحنى المؤشر الفعلي، بدل الاعتماد على نقطة واحدة لا تُرسم كخط
    const points = months.map(function (m) {
      return { month: m, actual: histMap.hasOwnProperty(m) ? histMap[m] : null, planned: 100 };
    }).concat([{ month: I18n.t('الآن'), actual: h.score, planned: 100 }]);
    const prev = hist[hist.length - 1].score;
    const delta = h.score - prev;
    const first = hist[0].score;
    const overall = h.score - first;
    const arrow = delta > 0 ? '<span style="color:var(--ok)">▲ +' + delta + '</span>' : delta < 0 ? '<span style="color:var(--danger)">▼ ' + delta + '</span>' : '<span class="muted">— ' + I18n.t('ثابت') + '</span>';
    let trendMsg;
    if (overall <= -8) trendMsg = '<span style="color:var(--danger)">📉 ' + I18n.t('اتجاه هابط منذ بداية العام (') + overall + I18n.t(' نقطة) — يتطلب خطة تصحيحية') + '</span>';
    else if (overall >= 8) trendMsg = '<span style="color:var(--ok)">📈 ' + I18n.t('اتجاه صاعد منذ بداية العام (+') + overall + I18n.t(' نقطة)') + '</span>';
    else trendMsg = '<span class="muted">' + I18n.t('مستقر نسبياً منذ بداية العام (') + (overall > 0 ? '+' : '') + overall + I18n.t(' نقطة)') + '</span>';
    return '<div style="border-top:1px solid var(--border);padding-top:12px;margin-top:10px">' +
      '<div class="flex" style="justify-content:space-between;flex-wrap:wrap"><b class="small">📊 ' + I18n.t('اتجاه مؤشر الصحة شهرياً') + '</b>' +
      '<span class="small">' + I18n.t('مقارنة بالشهر السابق: ') + arrow + I18n.t(' نقطة') + '</span></div>' +
      '<div style="margin-top:6px">' + Charts.sCurve(points, { maxY: 100, unit: '', actualLabel: I18n.t('المؤشر'), plannedLabel: '' }) + '</div>' +
      '<div class="small mt">' + trendMsg + '</div></div>';
  }

  function verdictTile(ico, title, main, sub, cls) {
    const color = cls === 'danger' ? 'var(--danger)' : cls === 'warn' ? 'var(--warn)' : 'var(--ok)';
    return '<div class="card" style="text-align:center;border-color:' + color + '55">' +
      '<div style="font-size:34px">' + ico + '</div>' +
      '<div class="muted small" style="margin:6px 0 4px">' + esc(title) + '</div>' +
      '<div style="font-size:19px;font-weight:800;color:' + color + '">' + main + '</div>' +
      '<div class="small muted" style="margin-top:6px;line-height:1.8">' + sub + '</div></div>';
  }

  /** شريط جاهزية التسليم بنظرة — يظهر عند وجود بيانات تسليم للمشروع */
  function handoverStrip(ctx, P, A) {
    const hi = (A.handoverItems || []).filter(function (x) { return !x.projectId || x.projectId === P.id; });
    if (!hi.length) return '';
    const done = hi.filter(function (i) { return i.status === 'done'; }).length;
    const pct = Math.round(done / hi.length * 100);
    const openPunch = (A.punchList || []).filter(function (x) { return (!x.projectId || x.projectId === P.id) && x.status === 'open'; }).length;
    const warnDays = window.ViewsShared.thresholds(P).warrantyWarnDays;
    const expSoon = (A.warranties || []).filter(function (x) {
      if (x.projectId && x.projectId !== P.id) return null;
      const d = x.endDate ? Math.round((new Date(x.endDate) - Date.now()) / 86400000) : null;
      return d != null && d >= 0 && d <= warnDays;
    }).length;
    const reg = hi.filter(function (i) { return i.group === 'regulatory'; });
    const regDone = reg.filter(function (i) { return i.status === 'done'; }).length;
    const cls = pct >= 90 ? 'ok' : pct >= 50 ? 'warn' : '';
    return '<div class="card" style="margin-top:12px"><div class="flex" style="justify-content:space-between;flex-wrap:wrap">' +
      '<h3 style="margin:0">🏁 ' + I18n.t('جاهزية التسليم بنظرة') + '</h3>' +
      '<button class="btn ghost sm" data-nav="handover">' + I18n.t('فتح وحدة التسليم ←') + '</button></div>' +
      '<div class="grid g4" style="margin-top:12px">' +
      '<div class="card kpi ' + (cls === 'ok' ? 'k-ok' : cls === 'warn' ? 'k-warn' : '') + '"><div class="lbl">' + I18n.t('اكتمال بنود التسليم') + '</div>' +
      '<div class="val num">' + pct + '%</div><div class="sub num">' + done + '/' + hi.length + ' ' + I18n.t('بند') + '</div></div>' +
      '<div class="card kpi ' + (openPunch ? 'k-warn' : 'k-ok') + '"><div class="lbl">' + I18n.t('ملاحظات مفتوحة') + '</div><div class="val num">' + openPunch + '</div><div class="sub">Punch List</div></div>' +
      '<div class="card kpi ' + (regDone < reg.length ? 'k-warn' : 'k-ok') + '"><div class="lbl">' + I18n.t('الموافقات النظامية') + '</div><div class="val num">' + regDone + '/' + reg.length + '</div><div class="sub">' + I18n.t('أمانة · دفاع مدني · SEC · إشغال') + '</div></div>' +
      '<div class="card kpi ' + (expSoon ? 'k-warn' : 'k-ok') + '"><div class="lbl">' + I18n.t('ضمانات قرب الانتهاء') + '</div><div class="val num">' + expSoon + '</div><div class="sub">' + I18n.t('خلال 90 يوماً') + '</div></div>' +
      '</div></div>';
  }

  function renderOwnerEye(el, ctx) {
    const A = ctx.Sall || ctx.S; // كل مشاريع المستخدم
    const html = A.projects.map(function (P) {
      const g = projectGlance(ctx, P);
      const items = A.boqItems.filter(function (b) { return b.projectId === P.id; });
      const floors = (P.floors || []);

      // شريط الأدوار: نظرة سريعة على إنجاز كل دور
      const floorsStrip = floors.length && items.length ?
        '<div class="card"><h3>🏢 ' + I18n.t('إنجاز الأدوار بنظرة') + ' <span class="hint">' + I18n.t('اضغط أي دور لفتحه في رؤية المشروع') + '</span></h3>' +
        '<div class="flex" style="gap:8px;align-items:stretch">' +
        floors.map(function (f) {
          const p = weightedProgress(items.filter(function (b) { return b.floor === f.id; }));
          if (p == null) return '';
          const t = 0.08 + (p / 100) * 0.84;
          return '<div class="eye-floor" data-goflor="' + f.id + '" data-gopr="' + P.id + '" style="background:' + mixColor('#e0a458', t) + ';' +
            (p >= 95 ? 'box-shadow:0 0 14px rgba(224,164,88,.65);' : '') + '">' +
            '<b class="num" style="color:' + (t > 0.5 ? '#10151f' : '#e9ecf3') + '">' + p + '%</b>' +
            '<span style="color:' + (t > 0.5 ? '#233' : '#8b95a8') + '">' + esc(I18n.t(f.name)) + '</span></div>';
        }).join('') + '</div>' +
        '<div class="legend"><span><span class="sw" style="background:#141a26;border:1px solid #26314a"></span>' + I18n.t('داكن = لم يُنفذ') + '</span>' +
        '<span><span class="sw" style="background:#e0a458;box-shadow:0 0 8px rgba(224,164,88,.8)"></span>' + I18n.t('ساطع = منفذ ومعتمد') + '</span></div></div>' : '';

      return '<div class="card mb" style="border-color:rgba(224,164,88,.35)">' +
        '<div class="flex" style="justify-content:space-between;flex-wrap:wrap">' +
        '<div><h3 style="font-size:18px;margin-bottom:4px">🏗️ ' + esc(P.name) + '</h3>' +
        '<div class="small muted">' + esc(P.location || '') + ' · ' + I18n.t('الاستشاري:') + ' ' + esc(P.consultantName || '—') + '</div></div>' +
        '<div style="text-align:center">' + Charts.donut(Math.round(P.progressActual || 0), { label: I18n.t('الإنجاز الفعلي'), size: 120 }) + '</div>' +
        '</div></div>' +

        healthCard(ctx, P, A) +

        '<div class="grid g3 mb">' +
        verdictTile(g.timeIco, I18n.t('الوقت: المخطط مقابل الفعلي'), esc(g.timeVerdict),
          I18n.t('مضى <b class="num">') + g.elapsedPct + I18n.t('%</b> من المدة (') + g.elapsed + I18n.t(' من ') + g.totalDays + I18n.t(' يوماً)') +
          I18n.t('<br>التسليم التعاقدي <b class="num">') + esc(P.endPlanned || '—') + I18n.t('</b> · المتوقع <b class="num">') + esc(P.endForecast || '—') + '</b>', g.timeCls) +
        verdictTile(g.progVar < -3 ? '🟠' : '🟢', I18n.t('الإنجاز: المخطط مقابل الفعلي'),
          '<span class="num">' + (P.progressActual || 0) + I18n.t('%</span> مقابل <span class="num">') + (P.progressPlanned || 0) + I18n.t('%</span> مخطط'),
          I18n.t('الانحراف <b class="num">') + g.progVar + '%</b>' + (g.progVar < -3 ? I18n.t(' — يلزم تسريع الوتيرة') : I18n.t(' — ضمن الحدود المقبولة')),
          g.progVar < -8 ? 'danger' : g.progVar < -3 ? 'warn' : 'ok') +
        verdictTile(g.costVar > 0 ? '🟠' : '🟢', I18n.t('التكلفة: التقديرية مقابل الفعلية'),
          I18n.t(g.costVar > 0 ? 'تجاوز ' : 'وفر ') + millions(Math.abs(g.costVar)),
          I18n.t('الفعلي ') + millions(P.costActual || 0) + I18n.t(' مقابل ') + millions(P.costPlannedToDate || 0) + I18n.t(' مخطط (') + (g.costVarPct > 0 ? '+' : '') + g.costVarPct + '%)' +
          I18n.t('<br>الميزانية الكلية ') + millions(P.budgetPlanned || 0),
          g.costVarPct > 10 ? 'danger' : g.costVarPct > 0 ? 'warn' : 'ok') +
        '</div>' + floorsStrip + handoverStrip(ctx, P, A);
    }).join('<hr style="border:none;border-top:1px dashed var(--border);margin:26px 0">');

    el.innerHTML =
      '<div class="card mb" style="background:linear-gradient(120deg,rgba(224,164,88,.12),transparent 60%),linear-gradient(180deg,var(--panel2),var(--panel))">' +
      '<div class="flex"><span style="font-size:40px;filter:drop-shadow(0 0 14px rgba(224,164,88,.7))">👁</span>' +
      '<div><b style="font-size:17px">' + I18n.t('عين المالك') + '</b><div class="small muted" style="margin-top:4px">' + I18n.t('حالة مشاريعك بنظرة واحدة: الإنجاز، الزمن، التكلفة — دون الحاجة لقراءة التقارير') + '</div></div>' +
      '<span class="spacer"></span>' +
      '<button class="btn ghost sm" data-nav="vision">👁 ' + I18n.t('خريطة الإنجاز') + '</button>' +
      '<button class="btn ghost sm" data-nav="cameras">🎥 ' + I18n.t('الكاميرات') + '</button></div></div>' + html;

    el.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () { ctx.nav(b.getAttribute('data-nav')); });
    });
    el.querySelectorAll('[data-goflor]').forEach(function (b) {
      b.addEventListener('click', function () {
        visionState.tab = '2d';
        visionState.floor = b.getAttribute('data-goflor');
        visionState.zone = null;
        const pid = b.getAttribute('data-gopr');
        if (pid && ctx.setProject && pid !== ctx.projectId) { sessionStorage.setItem('bassir-project', pid); ctx.setProject(pid); }
        ctx.nav('vision');
      });
    });
  }

  // ============ كاميرات الموقع ============
  function renderCameras(el, ctx) {
    const cams = ctx.S.cameras || [];
    const canManage = ['consultant', 'project_manager', 'admin'].indexOf(ctx.U.role) !== -1;
    const media = (ctx.S.mediaServerUrl || '').replace(/\/+$/, '');
    const now = new Date();
    const ts = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 8);

    el.innerHTML =
      '<div class="card mb"><div class="flex"><span style="font-size:26px">🎥</span>' +
      '<div><b>' + I18n.t('البث المباشر من الموقع') + '</b><div class="small muted" style="margin-top:3px">' +
      (media ? I18n.t('بث RTSP حي عبر خادم الوسائط، ') : '') + I18n.t('تُحلَّل اللقطات بذكاء بصير كل 30 دقيقة لاستخراج نسب الإنجاز وتنبيهات السلامة تلقائياً') + '</div></div>' +
      '<span class="spacer"></span>' +
      (media ? statusPill('p-ok', 'خادم البث متصل', '📡') : statusPill('p-none', 'الكاميرات غير مفعّلة — تواصل مع مدير النظام', '—')) +
      statusPill('p-ok', cams.filter(function (c) { return c.status === 'online'; }).length + ' ' + I18n.t('كاميرا متصلة'), '●') + '</div></div>' +

      '<div class="grid g2 mb">' +
      cams.map(function (c, i) {
        const on = c.status === 'online';
        const live = on && media && c.streamPath;
        let feed;
        if (live) {
          // بث حي فعلي: مشغل HLS/WebRTC المدمج في خادم الوسائط (MediaMTX)
          feed = '<iframe src="' + esc(media + '/' + c.streamPath) + '" style="width:100%;height:100%;border:0;position:absolute;inset:0" allow="autoplay" title="' + esc(c.name) + '"></iframe>';
        } else if (on) {
          feed = '<div class="cam-scene">' +
            '<span class="cam-crane" style="animation-delay:' + (i * 1.3) + 's">🏗️</span>' +
            '<span class="cam-bld">🏢</span><span class="cam-wrk" style="animation-delay:' + (i * 0.7) + 's">👷</span>' +
            '</div><div class="scan"></div>' +
            '<div class="cam-osd"><span>' + esc(c.id) + ' · ' + esc(c.location) + '</span><span class="num">' + ts + '</span></div>';
        } else {
          feed = '<div class="empty" style="padding:52px 0"><div class="e-ico">📡</div>' + I18n.t('انقطع الاتصال — جارٍ إعادة المحاولة') + '</div>';
        }
        return '<div class="card" style="padding:0;overflow:hidden">' +
          '<div class="flex" style="justify-content:space-between;padding:14px 18px">' +
          '<b>' + esc(c.name) + '</b>' +
          '<div class="flex" style="gap:6px">' +
          (on ? '<span class="pill p-danger"><span class="rec-dot"></span> LIVE' + (live ? ' · RTSP' : '') + '</span>' : '<span class="pill p-muted">' + I18n.t('غير متصلة') + '</span>') +
          (window.ViewsShared.canManage(ctx) ? '<button class="btn ghost sm" data-camedit="' + c.id + '">✏️</button>' : '') +
          (window.ViewsShared.canDelete(ctx, 'cameras') ? '<button class="btn danger sm" data-camdel="' + c.id + '">🗑️</button>' : '') +
          '</div></div>' +
          '<div class="cam-feed' + (on ? '' : ' cam-off') + '">' + feed + '</div>' +
          '<div class="flex" style="justify-content:space-between;padding:12px 18px" class="small">' +
          '<span class="small muted">📍 ' + esc(c.location) + ' · ' + I18n.t('مركبة منذ ') + esc(c.installed || '') + '</span>' +
          '<span class="small" style="color:var(--info)">🤖 ' + I18n.t('تحليل AI نشط') + '</span></div></div>';
      }).join('') + '</div>' +

      (canManage ?
        '<div class="card"><h3>➕ ' + I18n.t('ربط كاميرا جديدة') + '</h3><div class="grid" style="grid-template-columns:repeat(5,1fr);gap:10px">' +
        '<div><label class="fl">' + I18n.t('اسم الكاميرا') + '</label><input class="inp" id="cm-name" placeholder="' + I18n.t('كاميرا 5 - ...') + '"></div>' +
        '<div><label class="fl">' + I18n.t('الموقع') + '</label><input class="inp" id="cm-loc" placeholder="' + I18n.t('الواجهة الغربية') + '"></div>' +
        '<div><label class="fl">' + I18n.t('رابط المصدر RTSP') + '</label><input class="inp num" id="cm-url" placeholder="rtsp://..." dir="ltr"></div>' +
        '<div><label class="fl">' + I18n.t('مسار البث (على خادم الوسائط)') + '</label><input class="inp num" id="cm-path" placeholder="cam5" dir="ltr"></div>' +
        '<div><label class="fl">&nbsp;</label><button class="btn block" id="cm-add">' + I18n.t('ربط الكاميرا') + '</button></div>' +
        '</div>' +
        (ctx.U.role === 'admin' ? '<div class="small muted mt">💡 ' + I18n.t('للبث الحي: شغّل خادم الوسائط MediaMTX واضبط فيه مصدر RTSP للكاميرا بنفس المسار، ثم عرّف MEDIA_SERVER_URL في .env — التفاصيل في صفحة التكامل والإعدادات.') + '</div>' : '') + '</div>' : '') +

      // تنبيهات السلامة المرصودة من الكاميرات → تقارير حوادث قابلة للأرشفة والطباعة
      (function () {
        const safety = (ctx.S.aiInsights || []).filter(function (a) { return a.severity === 'alert' && (a.kind === 'safety' || a.source === 'camera'); });
        if (!safety.length) return '';
        return '<div class="card mt"><h3>🦺 ' + I18n.t('تنبيهات السلامة من الكاميرات') + ' <span class="hint">' + I18n.t('حوّل أي تنبيه إلى تقرير حادث موثّق وقابل للطباعة') + '</span></h3>' +
          safety.map(function (a) {
            return '<div class="flex" style="justify-content:space-between;border:1px solid var(--border);border-radius:10px;padding:10px 14px;margin-bottom:8px;background:var(--bg2)">' +
              '<div class="small" style="flex:1">🚨 ' + esc(a.note) + '<div class="muted num">' + esc(a.date) + (a.cameraId ? ' · ' + esc(a.cameraId) : '') + '</div></div>' +
              (a.incidentId ? '<span class="pill p-ok">📋 ' + I18n.t('تقرير محفوظ') + '</span>' : '') +
              (canManage ? '<button class="btn ghost sm" data-caminc="' + a.id + '">📋 ' + I18n.t('تقرير حادث') + '</button>' : '') + '</div>';
          }).join('') + '</div>';
      })();

    el.querySelectorAll('[data-caminc]').forEach(function (b) {
      b.addEventListener('click', function () {
        const a = (ctx.S.aiInsights || []).find(function (x) { return x.id === b.getAttribute('data-caminc'); });
        if (a) openIncidentModal(ctx, a);
      });
    });

    const addBtn = el.querySelector('#cm-add');
    if (addBtn) addBtn.addEventListener('click', async function () {
      const name = el.querySelector('#cm-name').value.trim();
      if (!name) { toast(I18n.t('أدخل اسم الكاميرا'), true); return; }
      try {
        await Api.create('cameras', {
          name: name, location: el.querySelector('#cm-loc').value,
          url: el.querySelector('#cm-url').value,
          streamPath: (el.querySelector('#cm-path').value || '').trim(),
          status: 'online',
          installed: new Date().toISOString().slice(0, 10)
        });
        toast(I18n.t('✅ رُبطت الكاميرا وبدأ تحليل بثها'));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
    el.querySelectorAll('[data-camedit]').forEach(function (b) {
      b.addEventListener('click', function () {
        const c = cams.find(function (x) { return x.id === b.getAttribute('data-camedit'); });
        window.ViewsShared.openGenericEdit({
          ctx: ctx, title: I18n.t('تعديل بيانات الكاميرا'), collection: 'cameras', id: c.id, item: c,
          fields: [
            { key: 'name', label: I18n.t('اسم الكاميرا'), type: 'text' },
            { key: 'location', label: I18n.t('الموقع'), type: 'text' },
            { key: 'url', label: I18n.t('رابط المصدر RTSP'), type: 'text' },
            { key: 'streamPath', label: I18n.t('مسار البث (على خادم الوسائط)'), type: 'text' }
          ]
        });
      });
    });
    el.querySelectorAll('[data-camdel]').forEach(function (b) {
      b.addEventListener('click', function () {
        const c = cams.find(function (x) { return x.id === b.getAttribute('data-camdel'); });
        window.ViewsShared.genericDelete(ctx, 'cameras', c.id, c.name);
      });
    });
  }

  // ============ خريطة مواقع المشاريع (المملكة العربية السعودية) ============
  // مسار حدود المملكة مُسقَط مسبقاً (equirectangular مع تصحيح خط العرض) داخل
  // فضاء إحداثيات ثابت 915×754 — لا يحتاج أي اتصال بالإنترنت أو خرائط خارجية.
  const KSA_PROJ = { W: 915, H: 754, LNG_MIN: 34.2, LNG_MAX: 56, LAT_MIN: 16, LAT_MAX: 32.4, K: 46, cosMeanLat: 0.912120116172273 };
  const KSA_PATH = 'M360 738.4L354.5 718.8L341.9 704.9L338.6 686.6L317 670.1L294.6 631.5L282.8 594L253.7 562.4L235 554.8L207.2 511L202.4 479L204.2 451.7L180.1 400.7L160.4 382.8L137.8 373.3L124 346.9L126.3 336.5L114.6 312.7L102.4 302.4L86 268.2L60.4 231.1L39 199.5L18.1 199.7L24.7 174.5L26.5 158.4L31.7 140L78.4 147.3L96.6 133.2L106.6 116.6L138.6 110.2L145.5 94.8L159.4 87L117.6 41L201.6 17.9L209.6 11L260.1 23.5L322.7 55.7L441 148.2L519 151.8L556.3 156.3L566.8 178.2L596.5 177L612.9 216.7L633.5 227.2L640.7 243.3L669.3 262.7L671.9 281.7L667.7 297L673 312.4L685.1 325.3L690.6 340.4L696.9 351.7L709.6 360.8L721.2 357.5L729.2 375.1L730.8 385.7L746.9 432.3L873 455.5L881.5 445.8L900.7 478.4L872.7 570.4L746.8 616.4L625.9 634L586.7 654.7L556.6 703L537.1 710.7L526.6 695.4L510.5 697.7L469.9 693.1L462.2 688.5L413.8 689.5L402.4 693.7L385.2 681.7L374.1 704.3L378.4 723.7L360 738.4Z';
  // إحداثيات مدن سعودية شائعة [خط العرض, خط الطول] — تُستخدم كحل احتياطي عند
  // عدم إدخال إحداثيات صريحة، ولملء نموذج إضافة المشروع بنقرة واحدة.
  const CITY_COORDS = {
    'الرياض': [24.69, 46.72], 'جدة': [21.54, 39.20], 'مكة': [21.42, 39.83], 'المدينة': [24.47, 39.61],
    'الدمام': [26.43, 50.10], 'الخبر': [26.28, 50.21], 'الظهران': [26.29, 50.12], 'الطائف': [21.27, 40.42],
    'تبوك': [28.38, 36.55], 'أبها': [18.22, 42.51], 'خميس مشيط': [18.31, 42.73], 'بريدة': [26.36, 43.97],
    'عنيزة': [26.09, 43.99], 'حائل': [27.52, 41.69], 'نجران': [17.49, 44.13], 'جازان': [16.89, 42.55],
    'ينبع': [24.09, 38.06], 'الجبيل': [27.01, 49.66], 'العلا': [26.61, 37.92], 'الأحساء': [25.38, 49.59],
    'الهفوف': [25.36, 49.59], 'القطيف': [26.56, 49.99], 'رابغ': [22.80, 39.03], 'نيوم': [28.00, 35.20],
    'عرعر': [30.98, 41.02], 'سكاكا': [29.97, 40.21], 'الباحة': [20.01, 41.47], 'بيشة': [20.00, 42.60], 'حفر الباطن': [28.43, 45.96]
  };

  function ksaPx(lat, lng) {
    return [(lng - KSA_PROJ.LNG_MIN) * KSA_PROJ.cosMeanLat * KSA_PROJ.K, (KSA_PROJ.LAT_MAX - lat) * KSA_PROJ.K];
  }
  // إحداثيات المشروع: صريحة (lat/lng) أولاً، ثم استنتاج من اسم المدينة في الموقع
  function projectLatLng(P) {
    if (P && typeof P.lat === 'number' && typeof P.lng === 'number') return [P.lat, P.lng];
    if (P && P.lat != null && P.lng != null && !isNaN(+P.lat) && !isNaN(+P.lng)) return [+P.lat, +P.lng];
    const loc = (P && P.location) || '';
    for (const key in CITY_COORDS) { if (loc.indexOf(key) !== -1) return CITY_COORDS[key]; }
    return null;
  }

  // حالة نقطة الخريطة: أحمر = متأخر عن الجدول أو تجاوز الميزانية، أصفر = يحتاج
  // إجراءً قبل أن يصبح أحمر، أخضر = ماشٍ في الوقت والميزانية.
  function mapStatus(ctx, P) {
    const g = projectGlance(ctx, P);
    const h = projectHealth(ctx, P, ctx.Sall || ctx.S);
    const critBehind = g.progVar <= -10 || g.delayDays > 30;
    const critBudget = g.costVarPct >= 10;
    if (critBehind || critBudget || h.cls === 'danger') return 'danger';
    const warnBehind = g.progVar <= -3 || g.delayDays > 7;
    const warnBudget = g.costVarPct >= 3;
    if (warnBehind || warnBudget || h.cls === 'warn') return 'warn';
    return 'ok';
  }

  const MAP_STATUS_AR = { ok: 'ماشٍ حسب الوقت والميزانية', warn: 'يحتاج إجراء (قبل التحوّل للأحمر)', danger: 'متأخر عن الجدول أو تجاوز الميزانية' };

  // بطاقة خريطة المملكة مع نقاط المشاريع
  function projectsMapHtml(ctx) {
    const A = ctx.Sall || ctx.S;
    const projects = (A.projects || []);
    const pts = [];
    projects.forEach(function (P) {
      const ll = projectLatLng(P);
      if (!ll) return;
      const xy = ksaPx(ll[0], ll[1]);
      const st = mapStatus(ctx, P);
      const g = projectGlance(ctx, P);
      pts.push({ P: P, x: Math.round(xy[0] * 10) / 10, y: Math.round(xy[1] * 10) / 10, st: st, g: g });
    });
    const noCoords = projects.length - pts.length;
    const cnt = { ok: 0, warn: 0, danger: 0 };
    pts.forEach(function (p) { cnt[p.st]++; });

    // فصل النقاط المتقاربة بسيط: إزاحة اللاصقة نصف قطرها
    const dots = pts.map(function (p) {
      const col = HEALTH_COLORS[p.st];
      const tip = esc(p.P.name) + ' — ' + I18n.t(MAP_STATUS_AR[p.st]) +
        ' · ' + I18n.t('الإنجاز:') + ' ' + (p.P.progressActual || 0) + '%' +
        (p.g.delayDays > 0 ? ' · ' + I18n.t('تأخر ') + p.g.delayDays + I18n.t(' يوماً') : '') +
        (p.g.costVarPct > 0 ? ' · ' + I18n.t('تجاوز الميزانية ') + p.g.costVarPct + '%' : '');
      return '<g class="map-pt' + (p.st === 'danger' ? ' is-crit' : '') + '" data-proj="' + esc(p.P.id) + '" tabindex="0" role="button" aria-label="' + tip + '">' +
        '<title>' + tip + '</title>' +
        (p.st === 'danger' ? '<circle class="map-pulse" cx="' + p.x + '" cy="' + p.y + '" r="9" fill="' + col + '"/>' : '') +
        '<circle class="map-hit" cx="' + p.x + '" cy="' + p.y + '" r="18" fill="transparent"/>' +
        '<circle class="map-dot" cx="' + p.x + '" cy="' + p.y + '" r="8" fill="' + col + '" stroke="#fff" stroke-width="2"/>' +
        '<text class="map-lbl" x="' + p.x + '" y="' + (p.y - 14) + '" text-anchor="middle">' + esc(p.P.name) + '</text>' +
        '</g>';
    }).join('');

    const legend = '<div class="map-legend">' +
      '<span class="ml"><i style="background:' + HEALTH_COLORS.ok + '"></i>' + I18n.t('في الوقت والميزانية') + ' <b class="num">' + cnt.ok + '</b></span>' +
      '<span class="ml"><i style="background:' + HEALTH_COLORS.warn + '"></i>' + I18n.t('يحتاج إجراء') + ' <b class="num">' + cnt.warn + '</b></span>' +
      '<span class="ml"><i style="background:' + HEALTH_COLORS.danger + '"></i>' + I18n.t('متأخر / تجاوز ميزانية') + ' <b class="num">' + cnt.danger + '</b></span>' +
      '</div>';

    const empty = pts.length ? '' :
      '<div class="empty"><div class="e-ico">🗺️</div>' + I18n.t('لا توجد مشاريع بإحداثيات بعد — تُضاف إحداثيات الموقع عند إنشاء المشروع') + '</div>';
    const noCoordsNote = noCoords > 0 ?
      '<div class="small muted mt">📍 ' + noCoords + ' ' + I18n.t('مشروع بلا إحداثيات لم يظهر على الخريطة (يُضاف الموقع من صفحة المشاريع)') + '</div>' : '';

    return '<div class="card" id="ksa-map-card"><h3>🗺️ ' + I18n.t('مواقع المشاريع على الخريطة') +
      ' <span class="hint">' + I18n.t('اضغط على أي مشروع للانتقال إليه') + '</span></h3>' +
      legend +
      (pts.length ? '<div class="ksa-map-wrap"><svg class="ksa-map" viewBox="0 0 ' + KSA_PROJ.W + ' ' + KSA_PROJ.H + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + I18n.t('خريطة مواقع المشاريع في المملكة العربية السعودية') + '">' +
        '<path class="ksa-land" d="' + KSA_PATH + '"/>' + dots + '</svg></div>' : empty) +
      noCoordsNote + '</div>';
  }

  function wireProjectsMap(el, ctx) {
    el.querySelectorAll('#ksa-map-card .map-pt').forEach(function (g) {
      const go = function () {
        const pid = g.getAttribute('data-proj');
        if (!pid) return;
        if (ctx.setProject) ctx.setProject(pid);
        if (ctx.nav) ctx.nav('dashboard');
      };
      g.addEventListener('click', go);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  }

  // ============ أنواع المشاريع وتوليد الهيكل (أدوار/كيلومترات/مقاطع…) ============
  const PROJECT_TYPES = [
    { id: 'building', name: 'مبنى / إنشائي (أبراج، فلل، مجمعات)', unit: 'دور', model: 'building' },
    { id: 'roads', name: 'طرق', unit: 'كم', model: 'linear' },
    { id: 'infrastructure', name: 'بنية تحتية', unit: 'مقطع', model: 'linear' },
    { id: 'water_sewer', name: 'شبكات مياه وصرف صحي', unit: 'كم', model: 'linear' },
    { id: 'bridge', name: 'جسور وأنفاق', unit: 'بحر', model: 'zones' },
    { id: 'dam', name: 'سدود', unit: 'قطاع', model: 'zones' },
    { id: 'industrial', name: 'صناعي / محطات', unit: 'منطقة', model: 'zones' },
    { id: 'landscaping', name: 'أعمال خارجية وتنسيق مواقع', unit: 'منطقة', model: 'zones' },
    { id: 'general', name: 'أخرى / مخصّص', unit: 'وحدة', model: 'custom' }
  ];
  function projectTypeOf(id) { return PROJECT_TYPES.find(function (t) { return t.id === id; }) || PROJECT_TYPES[0]; }

  // يولّد قائمة وحدات المشروع حسب النوع والمعطيات. يعيد { floors, unitLabel, structureType }
  function buildStructure(typeId, params) {
    params = params || {};
    const t = projectTypeOf(typeId);
    const units = [];
    if (t.model === 'building') {
      const base = Math.max(0, parseInt(params.basements, 10) || 0);
      const flr = Math.max(0, parseInt(params.floors, 10) || 0);
      for (let i = base; i >= 1; i--) units.push({ id: 'B' + i, name: base > 1 ? ('القبو ' + i) : 'القبو' });
      units.push({ id: 'GF', name: 'الدور الأرضي' });
      if (params.mezzanine) units.push({ id: 'MZ', name: 'الميزانين' });
      for (let i = 1; i <= flr; i++) units.push({ id: 'F' + i, name: 'الدور ' + i });
      if (params.roof) units.push({ id: 'RF', name: 'السطح' });
    } else if (t.model === 'linear') {
      const total = Number(params.length) || 0;
      const seg = Number(params.segment) || 1;
      const n = total > 0 ? Math.max(1, Math.ceil(total / seg)) : Math.max(1, parseInt(params.count, 10) || 1);
      for (let i = 0; i < n; i++) {
        const from = i * seg, to = total > 0 ? Math.min(total, (i + 1) * seg) : (i + 1) * seg;
        units.push({ id: 'KM' + i, name: 'كم ' + (Math.round(from * 1000) / 1000) + ' — ' + (Math.round(to * 1000) / 1000) });
      }
    } else if (t.model === 'zones') {
      const n = Math.max(1, parseInt(params.count, 10) || 1);
      const word = (params.unitWord || t.unit);
      for (let i = 1; i <= n; i++) units.push({ id: 'Z' + i, name: word + ' ' + i });
    } else { // custom
      (params.names || []).forEach(function (nm, i) { if (String(nm).trim()) units.push({ id: 'U' + (i + 1), name: String(nm).trim() }); });
      if (!units.length) units.push({ id: 'U1', name: 'الموقع العام' });
    }
    return { floors: units, unitLabel: t.unit, structureType: t.id };
  }

  // ============ لوحة القيادة ============
  function renderDashboard(el, ctx) {
    const P = ctx.S.projects[0];
    const sums = summarize(ctx);
    const delayedCount = sums.filter(function (s) { return s.delayed; }).length;
    const alerts = ctx.S.aiInsights.filter(function (a) { return a.severity !== 'ok'; }).slice(0, 3);
    const variance = Math.round((P.progressActual - P.progressPlanned) * 10) / 10;
    const costVar = P.costActual - P.costPlannedToDate;

    el.innerHTML =
      '<div class="grid g4 mb">' +
      '<div class="card kpi"><div class="lbl">' + I18n.t('نسبة الإنجاز الفعلية') + '</div><div class="val num">' + P.progressActual + '%</div>' +
      '<div class="sub">' + I18n.t('المخطط:') + ' <b class="num">' + P.progressPlanned + '%</b> · ' + I18n.t('الانحراف') + ' <b class="' + (variance < 0 ? 'trend-down' : 'trend-up') + ' num">' + variance + '%</b></div></div>' +
      '<div class="card kpi ' + (costVar > 0 ? 'k-danger' : 'k-ok') + '"><div class="lbl">' + I18n.t('التكلفة الفعلية حتى تاريخه') + '</div><div class="val">' + millions(P.costActual) + '</div>' +
      '<div class="sub">' + I18n.t('المخطط:') + ' ' + millions(P.costPlannedToDate) + ' · ' + (costVar > 0 ? '<span class="trend-down">' + I18n.t('تجاوز ') + millions(costVar) + '</span>' : '<span class="trend-up">' + I18n.t('ضمن الميزانية') + '</span>') + '</div></div>' +
      '<div class="card kpi k-info"><div class="lbl">' + I18n.t('قيمة العقود / الميزانية') + '</div><div class="val">' + millions(P.budgetPlanned) + '</div>' +
      '<div class="sub">' + I18n.t('التسليم المتوقع:') + ' <b>' + esc(P.endForecast) + '</b> (' + I18n.t('التعاقدي') + ' ' + esc(P.endPlanned) + ')</div></div>' +
      '<div class="card kpi ' + (delayedCount ? 'k-warn' : 'k-ok') + '"><div class="lbl">' + I18n.t('المقاولون') + '</div><div class="val num">' + sums.length + '</div>' +
      '<div class="sub">' + (delayedCount ? '<span class="trend-down">' + delayedCount + ' ' + I18n.t('متأخر عن الجدول') + '</span>' : '<span class="trend-up">' + I18n.t('الجميع ضمن الجدول') + '</span>') + '</div></div>' +
      '</div>' +

      healthCard(ctx, P, ctx.S) +

      '<div class="grid g2 mb">' +
      '<div class="card"><h3>📈 ' + I18n.t('الجدول الزمني: المخطط مقابل الفعلي') + ' <span class="hint">' + I18n.t('منحنى S التراكمي') + '</span></h3>' +
      (ctx.S.scheduleCurve.length > 1 ? Charts.sCurve(ctx.S.scheduleCurve) : '<div class="empty"><div class="e-ico">📈</div>' + I18n.t('لا بيانات جدول زمني لهذا المشروع بعد — يرفعها الاستشاري') + '</div>') + '</div>' +
      '<div class="card"><h3>💰 ' + I18n.t('التكلفة: المخطط مقابل الفعلي') + ' <span class="hint">' + I18n.t('مليون ريال') + '</span></h3>' +
      (ctx.S.costCurve.length > 1 ? Charts.sCurve(ctx.S.costCurve, { maxY: 55, unit: 'م' }) : '<div class="empty"><div class="e-ico">💰</div>' + I18n.t('لا بيانات تكلفة لهذا المشروع بعد') + '</div>') + '</div>' +
      '</div>' +

      '<div class="grid g2 mb">' +
      '<div class="card"><h3>💵 ' + I18n.t('التدفق النقدي مقابل الإنجاز') + ' <span class="hint">' + I18n.t('الالتزام حسب الميزانية مقابل المنصرف الفعلي للمقاولين (مليون ر.س) — لا تتوفر حالياً ميزة تسجيل ودائع المالك الفعلية') + '</span></h3>' +
      ((ctx.S.cashFlow || []).length > 1
        ? Charts.sCurve((ctx.S.cashFlow || []).map(function (c) { return { month: c.month, planned: c.inflow, actual: c.outflow }; }),
            { maxY: 55, unit: 'م', plannedLabel: I18n.t('الالتزام المخطط'), actualLabel: I18n.t('المنصرف') }) +
          (function () {
            const last = ctx.S.cashFlow[ctx.S.cashFlow.length - 1];
            const net = Math.round((last.inflow - last.outflow) * 10) / 10;
            return '<div class="small muted mt">' + I18n.t('الإنجاز المرتبط بآخر فترة ') + '<b class="num">' + last.progress + '%</b> · ' + I18n.t('صافي التدفق ') + '<b class="num" style="color:' + (net >= 0 ? 'var(--ok)' : 'var(--danger)') + '">' + (net > 0 ? '+' : '') + net + ' م</b></div>';
          })()
        : '<div class="empty"><div class="e-ico">💵</div>' + I18n.t('لا بيانات تدفق نقدي بعد') + '</div>') + '</div>' +
      '<div class="card"><h3>🗂️ ' + I18n.t('مراحل المشروع') + ' <span class="hint">' + (ctx.S.scheduleTasks || []).length + ' ' + I18n.t('مرحلة') + '</span></h3>' +
      (ctx.S.scheduleTasks.length ? Charts.compareBars(ctx.S.scheduleTasks.map(function (t) {
        return { label: t.name, actual: t.progress, planned: taskPlanned(t) };
      })) : '<div class="empty"><div class="e-ico">🗂️</div>' + I18n.t('لم تُسجل مراحل لهذا المشروع بعد') + '</div>') + '</div>' +
      '</div>' +

      '<div class="card"><h3>🔔 ' + I18n.t('تنبيهات بصير الذكية') + ' <span class="hint">' + I18n.t('من تحليل الصور والكاميرات') + '</span></h3>' +
      (alerts.length ? alerts.map(function (a) { return aiItemHtml(a, ctx); }).join('') : '<div class="empty"><div class="e-ico">✨</div>' + I18n.t('لا توجد تنبيهات حرجة') + '</div>') +
      '<button class="btn ghost sm" data-nav="ai">' + I18n.t('فتح صفحة الذكاء الاصطناعي ←') + '</button></div>' +

      // خريطة مواقع المشاريع في أسفل الصفحة (§ طلب المالك)
      projectsMapHtml(ctx);

    el.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () { ctx.nav(b.getAttribute('data-nav')); });
    });
    wireProjectsMap(el, ctx);

    // تسجيل لقطة الصحة الشهرية وإطلاق تنبيه تلقائي عند هبوط الدرجة لفئة أدنى — يشمل ممثل المالك
    // أيضاً (كان مستثنى سابقاً رغم أنه لا يوجد قيد صلاحية على الخادم لهذا الاستدعاء): بدونه، إن لم
    // يزر الاستشاري/المدير/الأدمن لوحة التحكم في شهر معيّن تتوقف اللقطات الشهرية عن التسجيل رغم أن
    // ممثل المالك هو من يستخدم اللوحة فعلياً
    if (['consultant', 'project_manager', 'admin', 'owner', 'owner_rep'].indexOf(ctx.U.role) !== -1 && ctx.projectId && Api.recordHealth) {
      Api.recordHealth(ctx.projectId).then(function (r) {
        if (r && r.dropped) { toast('📉 ' + I18n.t('تنبيه: تراجعت درجة صحة المشروع — راجع الإشعارات')); ctx.refresh(); }
        else if (r && r.improved) { toast('📈 ' + I18n.t('تحسّنت درجة صحة المشروع — راجع الإشعارات')); ctx.refresh(); }
      }).catch(function () { /* تجاهل */ });
    }
  }

  function taskPlanned(t) {
    // نسبة مخططة تقريبية بحسب موقع اليوم بين بداية ونهاية النشاط المخطط
    const now = Date.now();
    const s = new Date(t.startPlanned).getTime(), e = new Date(t.endPlanned).getTime();
    if (now <= s) return 0;
    if (now >= e) return 100;
    return Math.round(((now - s) / (e - s)) * 100);
  }

  // ============ الذكاء الاصطناعي ============
  function assigneeName(ctx, id) {
    if (!id) return '';
    const c = ctx && (ctx.Sall || ctx.S).contractors.find(function (x) { return x.id === id; });
    return c ? c.name : id;
  }

  function aiItemHtml(a, ctx) {
    const ico = a.severity === 'alert' ? '🚨' : a.severity === 'warn' ? '⚠️' : '✅';
    const src = a.source === 'camera' ? I18n.t('كاميرات الموقع') : a.source === 'photos' ? I18n.t('تحليل الصور') : I18n.t('تحليل البيانات');
    const assigned = a.assignedTo ? ' · <span class="pill p-info" style="font-size:10px">👤 ' + I18n.t('مسند إلى: ') + esc(assigneeName(ctx, a.assignedTo)) + '</span>' : '';
    return '<div class="ai-item sev-' + a.severity + '"><div class="ai-ico">' + ico + '</div><div style="flex:1">' +
      '<p>' + esc(a.note) + '</p>' +
      '<div class="meta">' + esc(a.date) + ' · ' + I18n.t('المصدر:') + ' ' + src + (a.area ? ' · ' + I18n.t('الموقع:') + ' ' + esc(a.area) : '') +
      (a.detected != null ? ' · ' + I18n.t('الرصد البصري:') + ' <b class="num">' + a.detected + '%</b>' : '') + assigned + '</div></div></div>';
  }

  // تقرير حادث من تنبيه سلامة: ينشئ سجلاً قابلاً للأرشفة ثم يطبعه
  function incidentPrintHtml(ctx, inc) {
    return '<h1>' + I18n.t('تقرير حادث/مخالفة سلامة') + ' — Incident Report</h1>' +
      '<p class="muted">' + I18n.t('المشروع:') + ' ' + esc(ctx.S.projects[0].name) + ' · ' + I18n.t('المرجع:') + ' <b>' + esc(inc.ref || '') + '</b>' + (inc.docCode ? ' · ' + esc(inc.docCode) : '') + '</p>' +
      '<table><tbody>' +
      '<tr><th style="width:180px">' + I18n.t('العنوان') + '</th><td>' + esc(inc.title) + '</td></tr>' +
      '<tr><th>' + I18n.t('النوع') + '</th><td>' + esc(inc.kind === 'violation' ? I18n.t('مخالفة سلامة') : inc.kind === 'incident' ? I18n.t('حادث') : I18n.t('ملاحظة')) + '</td></tr>' +
      '<tr><th>' + I18n.t('الخطورة') + '</th><td>' + esc(inc.severity === 'high' ? I18n.t('عالية') : inc.severity === 'medium' ? I18n.t('متوسطة') : I18n.t('منخفضة')) + '</td></tr>' +
      '<tr><th>' + I18n.t('الموقع') + '</th><td>' + esc(inc.location || '') + '</td></tr>' +
      '<tr><th>' + I18n.t('التاريخ/الوقت') + '</th><td>' + esc((inc.date || '') + ' ' + (inc.time || '')) + '</td></tr>' +
      '<tr><th>' + I18n.t('المصدر') + '</th><td>' + esc(inc.source === 'camera' ? (I18n.t('كاميرا') + ' ' + (inc.cameraId || '')) : inc.source || '') + '</td></tr>' +
      '<tr><th>' + I18n.t('الجهة المسؤولة') + '</th><td>' + esc(assigneeName(ctx, inc.assignedTo) || '—') + '</td></tr>' +
      '<tr><th>' + I18n.t('الإجراء المتخذ') + '</th><td>' + esc(inc.action || '') + '</td></tr>' +
      '</tbody></table>';
  }

  function openIncidentModal(ctx, a) {
    const existing = a.incidentId ? (ctx.S.incidents || []).find(function (x) { return x.id === a.incidentId; }) : null;
    const m = modal(
      '<h3>📋 ' + I18n.t('تقرير حادث/سلامة') + '</h3>' +
      '<div class="m-sub">' + esc(a.note || '') + '</div>' +
      '<label class="fl">' + I18n.t('عنوان التقرير') + '</label><input class="inp" id="in-title" value="' + esc(existing ? existing.title : (a.note || '').slice(0, 80)) + '">' +
      '<div class="grid g2"><div><label class="fl">' + I18n.t('النوع') + '</label><select class="inp" id="in-kind">' +
      [['violation', 'مخالفة سلامة'], ['incident', 'حادث'], ['observation', 'ملاحظة']].map(function (o) { return '<option value="' + o[0] + '"' + (existing && existing.kind === o[0] ? ' selected' : '') + '>' + I18n.t(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div><label class="fl">' + I18n.t('الخطورة') + '</label><select class="inp" id="in-sev">' +
      [['high', 'عالية'], ['medium', 'متوسطة'], ['low', 'منخفضة']].map(function (o) { return '<option value="' + o[0] + '"' + (existing && existing.severity === o[0] ? ' selected' : '') + '>' + I18n.t(o[1]) + '</option>'; }).join('') + '</select></div></div>' +
      '<label class="fl">' + I18n.t('الموقع') + '</label><input class="inp" id="in-loc" value="' + esc(existing ? existing.location : (a.area || '')) + '">' +
      '<label class="fl">' + I18n.t('الجهة المسؤولة') + '</label><select class="inp" id="in-cont"><option value="">' + I18n.t('— غير محدد —') + '</option>' +
      ctx.S.contractors.map(function (c) { return '<option value="' + c.id + '"' + ((existing ? existing.assignedTo : a.assignedTo) === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
      '<label class="fl">' + I18n.t('الإجراء المتخذ / المطلوب') + '</label><textarea class="inp" id="in-action" rows="3">' + esc(existing ? existing.action : '') + '</textarea>' +
      '<div class="m-actions"><button class="btn" id="in-save">💾 ' + I18n.t('حفظ وأرشفة') + '</button><button class="btn ghost" id="in-print">🖨 ' + I18n.t('طباعة') + '</button><button class="btn mutedb" id="in-cancel">' + I18n.t('إغلاق') + '</button></div>'
    );
    function collect() {
      return {
        title: m.querySelector('#in-title').value, kind: m.querySelector('#in-kind').value,
        severity: m.querySelector('#in-sev').value, location: m.querySelector('#in-loc').value,
        assignedTo: m.querySelector('#in-cont').value, action: m.querySelector('#in-action').value,
        source: a.source || 'camera', cameraId: a.cameraId || null, date: a.date, time: a.time || '',
        ref: existing ? existing.ref : 'INC-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 900 + 100)
      };
    }
    m.querySelector('#in-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#in-print').addEventListener('click', function () {
      window.ViewsHandover.printDoc(I18n.t('تقرير حادث'), incidentPrintHtml(ctx, Object.assign({ docCode: existing ? existing.docCode : '' }, collect())));
    });
    m.querySelector('#in-save').addEventListener('click', async function () {
      try {
        if (existing) { await Api.update('incidents', existing.id, collect()); }
        else {
          const inc = await Api.create('incidents', collect());
          await Api.update('aiInsights', a.id, { incidentId: inc.id, assignedTo: inc.assignedTo || a.assignedTo || '' });
        }
        m.remove(); toast(I18n.t('✅ حُفظ تقرير الحادث في الأرشيف')); ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  function renderAi(el, ctx) {
    const overall = ctx.S.projects[0].progressActual;
    const visual = 52.1; // متوسط الرصد البصري في الديمو
    const canAnalyze = ['consultant', 'project_manager', 'admin'].indexOf(ctx.U.role) !== -1;

    const analyzeCard = canAnalyze ?
      '<div class="card mb"><h3>🔬 ' + I18n.t('تحليل صورة جديدة بعين بصير') + ' <span class="hint">' + I18n.t('رؤية حاسوبية حقيقية (Claude Vision) — تتطلب تهيئة ANTHROPIC_API_KEY على الخادم') + '</span></h3>' +
      '<div class="grid" style="grid-template-columns:2fr 2fr 1fr 1fr;gap:10px;align-items:end">' +
      '<div><label class="fl">' + I18n.t('صورة من الموقع') + '</label><input class="inp" id="az-file" type="file" accept="image/*"></div>' +
      '<div><label class="fl">' + I18n.t('المنطقة / البند') + '</label><input class="inp" id="az-area" placeholder="' + I18n.t('الدور الثاني - لياسة') + '"></div>' +
      '<div><label class="fl">' + I18n.t('نسبة الاستشاري %') + '</label><input class="inp num" id="az-rep" type="number" min="0" max="100"></div>' +
      '<div><button class="btn block" id="az-go">' + I18n.t('تحليل') + '</button></div>' +
      '</div><div id="az-out"></div></div>' : '';

    el.innerHTML = analyzeCard +
      '<div class="grid g3 mb">' +
      '<div class="card" style="text-align:center"><h3 style="justify-content:center">👁 ' + I18n.t('الإنجاز بعين بصير') + '</h3>' +
      Charts.donut(visual, { label: I18n.t('رصد بصري (AI)') }) +
      '<div class="small muted mt">' + I18n.t('تحليل') + ' ' + ctx.S.photos.length + ' ' + I18n.t('صور و3 كاميرات مثبتة') + '</div></div>' +
      '<div class="card" style="text-align:center"><h3 style="justify-content:center">📋 ' + I18n.t('الإنجاز المُبلَّغ') + '</h3>' +
      Charts.donut(overall, { label: I18n.t('تقارير الموقع'), color: '#4cc9f0' }) +
      '<div class="small muted mt">' + I18n.t('وفق مستخلصات وتقارير فريق العمل') + '</div></div>' +
      '<div class="card"><h3>🎥 ' + I18n.t('الكاميرات المباشرة') + '</h3>' +
      [I18n.t('كاميرا 1 - الواجهة الشمالية'), I18n.t('كاميرا 2 - الدور الثالث'), I18n.t('كاميرا 3 - السطح')].map(function (c, i) {
        return '<div class="flex" style="justify-content:space-between;border:1px solid var(--border);border-radius:10px;padding:10px 14px;margin-bottom:8px;background:var(--bg2)">' +
          '<span class="small">📡 ' + c + '</span><span class="pill p-ok">● ' + I18n.t('مباشر') + '</span></div>';
      }).join('') +
      '<div class="small muted">' + I18n.t('تُحلَّل اللقطات كل 30 دقيقة لاستخراج نسب الإنجاز وتنبيهات السلامة') + '</div>' +
      '<button class="btn ghost sm mt" data-nav="cameras">🎥 ' + I18n.t('فتح صفحة الكاميرات ←') + '</button></div>' +
      '</div>' +

      // مقارنة ما يرصده الذكاء الاصطناعي بما يرفعه الاستشاري
      '<div class="card mb"><h3>⚖️ ' + I18n.t('مقارنة الرصد البصري (AI) مع نسب الاستشاري') + ' <span class="hint">' + I18n.t('الفرق أكثر من 5% يستوجب تحققاً ميدانياً') + '</span></h3>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + I18n.t('المنطقة / البند') + '</th><th>' + I18n.t('المصدر') + '</th><th>' + I18n.t('نسبة الاستشاري') + '</th><th>' + I18n.t('رصد بصير AI') + '</th><th>' + I18n.t('الفرق') + '</th><th>' + I18n.t('الحكم') + '</th></tr></thead><tbody>' +
      ctx.S.aiInsights.filter(function (a) { return a.detected != null && a.reported != null; }).map(function (a) {
        const diff = Math.round((a.detected - a.reported) * 10) / 10;
        const ok = Math.abs(diff) <= 5;
        return '<tr><td><b>' + esc(a.area) + '</b></td>' +
          '<td class="small muted">' + (a.source === 'camera' ? '🎥 ' + I18n.t('كاميرا') : '📸 ' + I18n.t('صور')) + '</td>' +
          '<td class="num">' + a.reported + '%</td>' +
          '<td class="num" style="color:var(--info)"><b>' + a.detected + '%</b></td>' +
          '<td class="num" style="color:' + (ok ? 'var(--ok)' : 'var(--danger)') + '">' + (diff > 0 ? '+' : '') + diff + '%</td>' +
          '<td>' + (ok ? '<span class="pill p-ok">' + I18n.t('متطابق ✓') + '</span>' : '<span class="pill p-danger">' + I18n.t('انحراف — تحقق ميداني') + '</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>' +

      '<div class="grid g2">' +
      '<div class="card"><h3>🧠 ' + I18n.t('رؤى وتنبيهات بصير') + ' <span class="hint">' + I18n.t('إسناد التنبيهات للجهة المسؤولة وتحويلها لتقارير حوادث') + '</span></h3>' +
      ctx.S.aiInsights.map(function (a) {
        const assignCtl = canAnalyze ?
          '<div class="flex" style="gap:6px;margin:6px 0 4px">' +
          '<select class="inp sm" data-assign="' + a.id + '" style="max-width:200px;padding:5px 10px;font-size:12px"><option value="">' + I18n.t('— إسناد إلى جهة —') + '</option>' +
          ctx.S.contractors.map(function (c) { return '<option value="' + c.id + '"' + (a.assignedTo === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
          (a.severity === 'alert' && (a.kind === 'safety' || a.source === 'camera') ?
            '<button class="btn ghost sm" data-incident="' + a.id + '">📋 ' + I18n.t('تقرير حادث') + '</button>' +
            '<button class="btn ghost sm" data-ai-incident="' + a.id + '">🖨 ' + I18n.t('PDF رسمي') + '</button>' : '') +
          '</div>' : '';
        return aiItemHtml(a, ctx) + assignCtl;
      }).join('') + '</div>' +
      '<div class="card"><h3>📸 ' + I18n.t('آخر الصور المُحلَّلة') + ' <span class="hint">' + I18n.t('رفع فريق الموقع') + '</span></h3>' +
      '<div class="grid g2">' + ctx.S.photos.map(function (p) {
        return '<div class="photo-card"><div class="ph">' + (p.url ? '<img src="' + esc(p.url) + '" style="width:100%;height:100%;object-fit:cover" alt="">' : '🏗️') + '<div class="scan"></div></div><div class="info">' +
          '<b>' + esc(p.title) + '</b><div class="muted small">' + esc(p.date) + ' · ' + esc(floorName(ctx, p.area)) + '</div>' +
          '<div class="aiTag">🤖 ' + esc(p.ai) + (p.detected != null ? ' — <b class="num">' + p.detected + '%</b>' : '') + '</div></div></div>';
      }).join('') + '</div></div>' +
      '</div>';

    el.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () { ctx.nav(b.getAttribute('data-nav')); });
    });

    // إسناد التنبيه لجهة مسؤولة (يُشعَر المقاول المسند إليه)
    el.querySelectorAll('[data-assign]').forEach(function (s) {
      s.addEventListener('change', async function () {
        try {
          await Api.update('aiInsights', s.getAttribute('data-assign'), { assignedTo: s.value });
          toast(s.value ? '✅ ' + I18n.t('أُسند التنبيه وأُشعرت الجهة') : I18n.t('أُلغي الإسناد')); ctx.refreshSilent();
        } catch (e) { toast(e.message, true); }
      });
    });
    // تحويل تنبيه سلامة إلى تقرير حادث قابل للأرشفة والطباعة
    el.querySelectorAll('[data-incident]').forEach(function (b) {
      b.addEventListener('click', function () {
        const a = ctx.S.aiInsights.find(function (x) { return x.id === b.getAttribute('data-incident'); });
        openIncidentModal(ctx, a);
      });
    });

    const azGo = el.querySelector('#az-go');
    if (azGo) azGo.addEventListener('click', async function () {
      const f = el.querySelector('#az-file').files[0];
      if (!f) { toast(I18n.t('اختر صورة أولاً'), true); return; }
      const out = el.querySelector('#az-out');
      out.innerHTML = '<div class="small muted mt">⏳ ' + I18n.t('جارٍ رفع الصورة وتحليلها بالذكاء الاصطناعي...') + '</div>';
      try {
        const up = await Api.upload(f);
        const repVal = el.querySelector('#az-rep').value;
        const r = await Api.analyzePhoto({
          url: up.url, mime: f.type,
          area: el.querySelector('#az-area').value,
          reported: repVal === '' ? null : Number(repVal)
        });
        out.innerHTML = '<div class="ai-item mt sev-' + (r.analysis.safety.length ? 'alert' : 'ok') + '"><div class="ai-ico">🤖</div><div>' +
          '<p><b>' + I18n.t('الرصد البصري:') + ' <span class="num">' + r.analysis.progress + '%</span></b>' +
          (r.diff != null ? ' · ' + I18n.t('الفرق عن نسبة الاستشاري:') + ' <b class="num" style="color:' + (Math.abs(r.diff) > 5 ? 'var(--danger)' : 'var(--ok)') + '">' + (r.diff > 0 ? '+' : '') + r.diff + '%</b>' : '') + '</p>' +
          '<p>' + esc(r.analysis.summary) + '</p>' +
          (r.analysis.observations.length ? '<p class="small">🔎 ' + r.analysis.observations.map(esc).join(I18n.t('؛ ')) + '</p>' : '') +
          (r.analysis.safety.length ? '<p class="small" style="color:var(--danger)">⚠ ' + r.analysis.safety.map(esc).join(I18n.t('؛ ')) + '</p>' : '') +
          '</div></div>';
        toast(I18n.t('✅ اكتمل التحليل وسُجل في رؤى بصير'));
        ctx.refreshSilent();
      } catch (e) {
        out.innerHTML = '<div class="small mt" style="color:var(--warn)">⚠ ' + esc(e.message) + '</div>';
      }
    });

    el.querySelectorAll('[data-ai-assign]').forEach(function (b) {
      b.addEventListener('click', function () { openAiAssignModal(ctx, b.getAttribute('data-ai-assign')); });
    });
    el.querySelectorAll('[data-ai-incident]').forEach(function (b) {
      b.addEventListener('click', function () { downloadIncidentReport(b, b.getAttribute('data-ai-incident')); });
    });
  }

  function openAiAssignModal(ctx, id) {
    const item = ctx.S.aiInsights.find(function (a) { return a.id === id; });
    const m = modal(
      '<h3>👤 ' + I18n.t('إسناد التنبيه لجهة مسؤولة') + '</h3>' +
      '<div class="m-sub">' + esc(item ? item.note : '') + '</div>' +
      '<label class="fl">' + I18n.t('الجهة المسؤولة') + '</label><select class="inp" id="aia-who">' +
      '<option value="">' + I18n.t('— غير مُسندة —') + '</option>' +
      ctx.S.contractors.map(function (c) { return '<option value="' + c.id + '"' + (item && item.assignedTo === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
      '<div class="m-actions"><button class="btn" id="aia-save">' + I18n.t('حفظ') + '</button><button class="btn mutedb" id="aia-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    m.querySelector('#aia-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#aia-save').addEventListener('click', async function () {
      try {
        await Api.update('aiInsights', id, { assignedTo: m.querySelector('#aia-who').value || null });
        m.remove(); toast(I18n.t('✅ تم تحديث الإسناد')); ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  async function downloadIncidentReport(btn, id) {
    if (Api.demo) { toast(I18n.t('توليد PDF متاح فقط عند الاتصال بالخادم الفعلي'), true); return; }
    btn.disabled = true;
    try {
      const token = sessionStorage.getItem('bassir-token');
      const res = await fetch('/api/actions/incident-report?id=' + encodeURIComponent(id) + '&lang=' + I18n.getLang(), { headers: { Authorization: 'Bearer ' + token } });
      if (!res.ok) { const e = await res.json().catch(function () { return {}; }); throw new Error(e.error || I18n.t('فشل توليد التقرير')); }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'Incident-Report.pdf'; document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
    } catch (e) { toast(e.message, true); }
    btn.disabled = false;
  }

  // ============ صفحة المقاولين (رؤية المالك) ============
  function renderContractors(el, ctx) {
    const sums = summarize(ctx);
    const totalContracts = sums.reduce(function (a, s) { return a + s.contractValue; }, 0);
    const totalReceived = sums.reduce(function (a, s) { return a + s.amountReceived; }, 0);
    const delayed = sums.filter(function (s) { return s.delayed; });
    const overpaid = sums.filter(function (s) { return s.overpaid; });

    el.innerHTML =
      '<div class="grid g4 mb">' +
      '<div class="card kpi"><div class="lbl">' + I18n.t('عدد المقاولين في المشروع') + '</div><div class="val num">' + sums.length + '</div><div class="sub">' + esc(sums.map(function (s) { return discOf(ctx, s.type).icon; }).join(' ')) + '</div></div>' +
      '<div class="card kpi k-info"><div class="lbl">' + I18n.t('إجمالي قيم العقود') + '</div><div class="val">' + millions(totalContracts) + '</div><div class="sub">' + I18n.t('لجميع التخصصات') + '</div></div>' +
      '<div class="card kpi"><div class="lbl">' + I18n.t('إجمالي المبالغ المستلمة') + '</div><div class="val">' + millions(totalReceived) + '</div><div class="sub num">' + Math.round(totalReceived / totalContracts * 100) + '% ' + I18n.t('من قيمة العقود') + '</div></div>' +
      '<div class="card kpi ' + (delayed.length || overpaid.length ? 'k-danger' : 'k-ok') + '"><div class="lbl">' + I18n.t('مؤشرات الخطر') + '</div><div class="val num">' + (delayed.length + overpaid.length) + '</div>' +
      '<div class="sub">' + delayed.length + ' ' + I18n.t('متأخر') + ' · ' + overpaid.length + ' ' + I18n.t('صرف أعلى من المستحق') + '</div></div>' +
      '</div>' +

      '<div class="card mb"><h3>📊 ' + I18n.t('الإنجاز الفعلي مقابل المخطط لكل مقاول') + ' <span class="hint">' + I18n.t('أزرق = المخطط · ذهبي = الفعلي') + '</span></h3>' +
      (sums.length ? Charts.compareBars(sums.map(function (s) { return { label: s.name, actual: s.progress, planned: s.plannedProgress }; })) +
        '<div class="small muted mt">' + I18n.t('المقاول الذي يقل فعليه عن المخطط بأكثر من 3% يُعلَّم متأخراً — ') +
        '<b style="color:var(--danger)">' + delayed.length + '</b> ' + I18n.t('متأخر من ') + sums.length + '.</div>'
        : '<div class="empty"><div class="e-ico">📊</div>' + I18n.t('لا يوجد مقاولون بعد') + '</div>') + '</div>' +

      '<div class="card"><h3>👷 ' + I18n.t('أداء المقاولين') + ' <span class="hint">' + I18n.t('الإنجاز محسوب من جداول الكميات المعتمدة') + '</span></h3>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
      '<th>' + I18n.t('المقاول') + '</th><th>' + I18n.t('التخصص') + '</th><th>' + I18n.t('قيمة العقد') + '</th><th>' + I18n.t('نسبة الإنجاز') + '</th><th>' + I18n.t('المستحق (Earned)') + '</th><th>' + I18n.t('المستلم') + '</th><th>' + I18n.t('الجدول') + '</th><th>' + I18n.t('الصرف') + '</th><th>' + I18n.t('المدة') + '</th>' +
      '</tr></thead><tbody>' +
      sums.map(function (s) {
        const d = discOf(ctx, s.type);
        return '<tr>' +
          '<td><b>' + esc(s.name) + '</b></td>' +
          '<td><span class="pill p-muted">' + d.icon + ' ' + esc(I18n.t(d.name)) + '</span></td>' +
          '<td>' + money(s.contractValue) + '</td>' +
          '<td><div class="flex"><div class="bar ' + (s.delayed ? 'b-danger' : 'b-ok') + '" style="flex:1"><i style="width:' + s.progress + '%"></i></div><b class="num">' + s.progress + '%</b></div>' +
          '<div class="small muted num">' + I18n.t('المخطط') + ' ' + s.plannedProgress + '%</div></td>' +
          '<td>' + money(s.earnedValue) + '</td>' +
          '<td>' + money(s.amountReceived) + '</td>' +
          '<td>' + (s.delayed ? '<span class="pill p-danger">' + I18n.t('متأخر') + '</span>' : '<span class="pill p-ok">' + I18n.t('ضمن الجدول') + '</span>') + '</td>' +
          '<td>' + (s.overpaid ? '<span class="pill p-danger">' + I18n.t('استلم أكثر من مستحقه') + '</span>' : '<span class="pill p-ok">' + I18n.t('سليم') + '</span>') + '</td>' +
          '<td class="small muted num">' + esc(s.startDate) + '<br>' + esc(s.endDate) + '</td>' +
          '</tr>';
      }).join('') +
      '</tbody></table></div></div>';
  }

  // ============ رؤية المشروع (2D + BIM) ============
  const visionState = { tab: '2d', floor: 'GF', disc: 'all', zone: null, bimFloor: null, showZones: false };

  function itemsFor(ctx, floorId, disc, zone) {
    return ctx.S.boqItems.filter(function (b) {
      return b.floor === floorId &&
        (disc === 'all' || b.discipline === disc) &&
        (zone == null || b.zone === zone);
    });
  }

  function renderVision(el, ctx) {
    const P = ctx.S.projects[0];
    const st = visionState;
    // تأكّد أن الوحدة المختارة ضمن وحدات هذا المشروع (أدوار/مقاطع) وإلا الأولى
    if (!(P.floors || []).some(function (f) { return f.id === st.floor; })) st.floor = (P.floors[0] || {}).id;
    const isLinear = projectTypeOf(P.structureType).model === 'linear';

    const discChips = '<div class="disc-chips">' +
      '<div class="disc-chip ' + (st.disc === 'all' ? 'active' : '') + '" data-disc="all" style="--disc-color:#e0a458"><span class="dot"></span>' + I18n.t('جميع البنود') + '</div>' +
      P.disciplines.map(function (d) {
        return '<div class="disc-chip ' + (st.disc === d.id ? 'active' : '') + '" data-disc="' + d.id + '" style="--disc-color:' + d.color + '">' +
          '<span class="dot"></span>' + d.icon + ' ' + esc(I18n.t(d.name)) + '</div>';
      }).join('') + '</div>';

    let body = '', tabsHtml = '';
    if (isLinear) {
      body = renderLinear(ctx);
      tabsHtml = '<div class="tabs"><div class="tab active">🛣️ ' + I18n.t('مسار المشروع') + '</div></div>';
    } else {
      if (st.tab === '2d') body = render2d(ctx);
      else if (st.tab === 'elev') body = renderElev(ctx);
      else body = renderBim(ctx);
      tabsHtml = '<div class="tabs">' +
        '<div class="tab ' + (st.tab === '2d' ? 'active' : '') + '" data-vtab="2d">🗺️ ' + I18n.t('المخططات ثنائية الأبعاد') + '</div>' +
        '<div class="tab ' + (st.tab === 'elev' ? 'active' : '') + '" data-vtab="elev">🏙️ ' + I18n.t('واجهات المبنى') + '</div>' +
        '<div class="tab ' + (st.tab === 'bim' ? 'active' : '') + '" data-vtab="bim">🏢 ' + I18n.t('نموذج BIM ثلاثي الأبعاد') + '</div>' +
        '</div>';
    }

    el.innerHTML =
      tabsHtml + discChips + body +
      drawingsPanel(ctx, st.floor, !isLinear && st.tab === 'bim') +
      '<div class="legend"><span><span class="sw" style="background:#141a26;border:1px solid #26314a"></span>' + I18n.t('داكن = أعمال غير منتهية') + '</span>' +
      '<span><span class="sw" style="background:linear-gradient(90deg,#8a6a35,#e0a458);box-shadow:0 0 10px rgba(224,164,88,.7)"></span>' + I18n.t('ساطع = بنود منتهية (مستخلصات معتمدة)') + '</span>' +
      '<span>' + (isLinear ? I18n.t('اضغط أي مقطع لعرض بنود جدول الكميات المرتبطة به') : I18n.t('اضغط أي منطقة/دور لعرض بنود جدول الكميات المرتبطة بها')) + '</span></div>';

    // ربط الأحداث
    el.querySelectorAll('[data-vtab]').forEach(function (t) {
      t.addEventListener('click', function () { st.tab = t.getAttribute('data-vtab'); renderVision(el, ctx); });
    });
    el.querySelectorAll('[data-disc]').forEach(function (t) {
      t.addEventListener('click', function () { st.disc = t.getAttribute('data-disc'); st.zone = null; renderVision(el, ctx); });
    });
    el.querySelectorAll('[data-floor]').forEach(function (t) {
      t.addEventListener('click', function () { st.floor = t.getAttribute('data-floor'); st.zone = null; renderVision(el, ctx); });
    });
    el.querySelectorAll('[data-zone]').forEach(function (z) {
      z.addEventListener('click', function () { st.zone = Number(z.getAttribute('data-zone')); renderVision(el, ctx); });
    });
    el.querySelectorAll('[data-bimfloor]').forEach(function (z) {
      z.addEventListener('click', function () { st.bimFloor = z.getAttribute('data-bimfloor'); renderVision(el, ctx); });
    });
    el.querySelectorAll('[data-dview]').forEach(function (b) {
      b.addEventListener('click', function () {
        const dr = (ctx.S.planDrawings || []).find(function (x) { return x.id === b.getAttribute('data-dview'); });
        const canEdit = ['consultant', 'project_manager', 'admin'].indexOf(ctx.U.role) !== -1;
        if (dr) window.DrawingViewer.open(ctx, 'planDrawings', dr, { canEdit: canEdit, canReview: false, showMap: true, canMap: canEdit });
      });
    });
    // فتح نموذج BIM ثلاثي الأبعاد مرفوع من لوحة المخططات
    el.querySelectorAll('[data-modelview]').forEach(function (b) {
      b.addEventListener('click', function () {
        const mm = (ctx.S.bimModels || []).find(function (x) { return x.id === b.getAttribute('data-modelview'); });
        if (!mm) return;
        const url = mm.url || (mm.file && mm.file.url) || '';
        if (window.BimViewer && url) window.BimViewer.open({ title: mm.name || 'نموذج BIM', url: url });
        else toast('تعذّر فتح النموذج — تحقق من الملف', true);
      });
    });
    // من الواجهة: الضغط على أي دور يفتحه تلقائياً في عرض المخططات مع تفصيل تخصصاته
    el.querySelectorAll('[data-elevfloor]').forEach(function (z) {
      z.addEventListener('click', function () {
        st.tab = '2d'; st.floor = z.getAttribute('data-elevfloor'); st.zone = null;
        renderVision(el, ctx);
      });
    });

    // تبديل إظهار/إخفاء طبقة مناطق الإنجاز فوق المخطط الحقيقي
    const tz = el.querySelector('#pm-togglezones');
    if (tz) tz.addEventListener('click', function () { st.showZones = !st.showZones; renderVision(el, ctx); });

    // عرض المخطط الحقيقي المرفوع: الخطوط باهتة، وتظهر «بولد» في المناطق المنفّذة بمقدار نسبة إنجازها
    if (!isLinear && st.tab === '2d') {
      const bgEl = el.querySelector('#map2d-bg');
      const bgDr = floorPlanDrawing(ctx, st.floor, st.disc);
      if (bgEl && bgDr && window.DrawingViewer) {
        const zonesWP = ZONES.map(function (z, i) {
          return { left: z.x / 810, top: z.y / 525, width: z.w / 810, height: z.h / 525,
            progress: weightedProgress(itemsFor(ctx, st.floor, st.disc, i)) || 0 };
        });
        if (window.DrawingViewer.renderPlanProgress) {
          window.DrawingViewer.renderPlanProgress(bgEl, bgDr, zonesWP).then(function (ok) {
            if (!ok && window.DrawingViewer.renderPlanInto) window.DrawingViewer.renderPlanInto(bgEl, bgDr);
          }).catch(function () { if (window.DrawingViewer.renderPlanInto) window.DrawingViewer.renderPlanInto(bgEl, bgDr); });
        } else if (window.DrawingViewer.renderPlanInto) {
          window.DrawingViewer.renderPlanInto(bgEl, bgDr).catch(function () {});
        }
      }
    }
  }

  // مواقع مناطق المخطط 2D (ست مناطق + ممر)
  const ZONES = [
    { x: 40, y: 40, w: 230, h: 200, name: 'الجناح الشمالي الشرقي' },
    { x: 285, y: 40, w: 230, h: 200, name: 'القلب الخدمي' },
    { x: 530, y: 40, w: 230, h: 200, name: 'الجناح الشمالي الغربي' },
    { x: 40, y: 300, w: 230, h: 180, name: 'الجناح الجنوبي الشرقي' },
    { x: 285, y: 300, w: 230, h: 180, name: 'البهو والمصاعد' },
    { x: 530, y: 300, w: 230, h: 180, name: 'الجناح الجنوبي الغربي' }
  ];

  // المخطط المرفوع لكامل الدور (zone غير محدد) — يُستخدم كخلفية حقيقية للخريطة
  function floorPlanDrawing(ctx, floor, disc) {
    const all = (ctx.S.planDrawings || []).filter(function (dr) {
      return dr.floor === floor && (dr.zone == null || dr.zone === '' || dr.zone === 'all');
    }).slice().sort(function (a, b) {
      // الأحدث أولاً (آخر مخطط رفعه المستخدم يظهر) — بالتاريخ ثم بالمعرّف
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.id || '').localeCompare(String(a.id || ''));
    });
    if (!all.length) return null;
    return (disc !== 'all' && all.find(function (d) { return d.discipline === disc; })) ||
      all.find(function (d) { return d.discipline === 'architectural'; }) || all[0];
  }
  // مخطط مرفوع لمنطقة محددة داخل الدور
  function zonePlanDrawing(ctx, floor, zone, disc) {
    return (ctx.S.planDrawings || []).find(function (dr) {
      return dr.floor === floor && Number(dr.zone) === Number(zone) &&
        (disc === 'all' || dr.discipline === disc || dr.discipline === 'architectural');
    }) || null;
  }
  function hasPlanFile(dr) {
    if (!dr) return false;
    const fo = window.DrawingViewer && window.DrawingViewer.fileOf ? window.DrawingViewer.fileOf(dr) : { url: (dr.file && dr.file.url) || '' };
    return !!fo.url;
  }
  // لون rgba شفاف (لإظهار المخطط الحقيقي خلف طبقة الإنجاز)
  function hexA(hex, a) {
    const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '');
    if (!m) return hex;
    return 'rgba(' + parseInt(m[1], 16) + ',' + parseInt(m[2], 16) + ',' + parseInt(m[3], 16) + ',' + a + ')';
  }

  // لوحة المخططات والنماذج المرفوعة لهذا الدور — تظهر في كل تبويبات خريطة الإنجاز
  // لضمان أن المالك يرى ويفتح ملفات PDF المرفوعة في أي عرض (2D/واجهة/BIM/مسار).
  function drawingsPanel(ctx, floorId, includeModels) {
    const drs = (ctx.S.planDrawings || []).filter(function (dr) {
      return dr.floor === floorId || dr.floor == null || dr.floor === 'ALL' || dr.floor === 'ELEV';
    });
    const models = includeModels ? (ctx.S.bimModels || []) : [];
    const canEdit = ['consultant', 'admin'].indexOf(ctx.U.role) !== -1;
    let rows = drs.map(function (dr) {
      const d = discOf(ctx, dr.discipline);
      const ok = hasPlanFile(dr);
      const scope = dr.floor === 'ALL' ? I18n.t('كامل المشروع') : dr.floor === 'ELEV' ? I18n.t('الواجهات') : floorName(ctx, dr.floor);
      return '<div class="flex" style="justify-content:space-between;align-items:center;gap:8px;border:1px solid var(--border);border-radius:8px;padding:8px 10px;margin-bottom:6px;background:var(--bg2)">' +
        '<span class="small">📄 <b>' + esc(dr.ref || '') + '</b> ' + esc(dr.title || '') +
        ' <span class="muted">· ' + d.icon + ' ' + esc(I18n.t(d.name)) + ' · ' + esc(scope) + '</span></span>' +
        (ok ? window.DrawingViewer.btn(dr) : '<span class="pill p-muted" style="font-size:10px">' + I18n.t('بلا ملف') + '</span>') +
        '</div>';
    }).join('');
    let modelRows = models.map(function (mm) {
      const url = mm.url || (mm.file && mm.file.url) || '';
      // قابل للعرض = ملف محلي (مرفوع أو ضمن vendor) بامتداد IFC — لا الروابط السحابية الخارجية
      const loadable = url && mm.source !== 'cloud' && !/^https?:\/\//i.test(url) && /\.ifc($|\?)/i.test(url);
      return '<div class="flex" style="justify-content:space-between;align-items:center;gap:8px;border:1px solid var(--border);border-radius:8px;padding:8px 10px;margin-bottom:6px;background:var(--bg2)">' +
        '<span class="small">🧊 <b>' + esc(mm.name || '') + '</b> <span class="muted">· ' + esc(mm.rev || '') + '</span></span>' +
        (loadable ? '<button class="btn ghost sm" data-modelview="' + esc(mm.id) + '">👁 ' + I18n.t('عرض النموذج') + '</button>'
          : '<span class="pill p-muted" style="font-size:10px">' + (mm.source === 'cloud' ? I18n.t('سحابي') : I18n.t('بلا ملف')) + '</span>') +
        '</div>';
    }).join('');
    const empty = (!drs.length && !models.length)
      ? '<div class="empty" style="padding:16px"><div class="e-ico">📐</div>' + I18n.t('لا مخططات مرفوعة بعد — ارفعها من «النماذج والمخططات → رفع مخطط/نموذج»') + '</div>' : '';
    return '<div class="card mb"><h3>📐 ' + I18n.t('المخططات والنماذج المرفوعة') +
      ' <span class="hint">' + I18n.t('اضغط «عرض» لفتح ملف الـ PDF/النموذج كاملاً') + '</span></h3>' +
      empty + rows + modelRows + '</div>';
  }

  function render2d(ctx) {
    const P = ctx.S.projects[0];
    const st = visionState;
    const accent = st.disc === 'all' ? '#e0a458' : discOf(ctx, st.disc).color;

    const floorTabs = '<div class="floor-tabs">' + P.floors.map(function (f) {
      const fp = weightedProgress(itemsFor(ctx, f.id, st.disc, null));
      return '<div class="tab ' + (st.floor === f.id ? 'active' : '') + '" data-floor="' + f.id + '">' + esc(I18n.t(f.name)) +
        (fp != null ? ' <span class="muted num">' + fp + '%</span>' : '') + '</div>';
    }).join('') + '</div>';

    // خلفية المخطط الحقيقي المرفوع لهذا الدور (إن وُجد)
    const bgDr = floorPlanDrawing(ctx, st.floor, st.disc);
    const hasBg = hasPlanFile(bgDr);

    // بناء SVG للمخطط
    let zonesSvg = '';
    ZONES.forEach(function (z, i) {
      const items = itemsFor(ctx, st.floor, st.disc, i);
      const p = weightedProgress(items);
      const t = p == null ? 0.04 : 0.06 + (p / 100) * 0.86;
      // فوق مخطط حقيقي: تعبئة شفافة تُظهر المخطط وتُضيء الجزء المنفَّذ؛ بدون مخطط: تعبئة صلبة
      const fill = hasBg ? hexA(accent, p == null ? 0.05 : 0.12 + (p / 100) * 0.5) : mixColor(accent, t);
      const done = p != null && p >= 95;
      const sel = st.zone === i;
      const zoneDr = zonePlanDrawing(ctx, st.floor, i, st.disc);
      const hasZoneDr = hasPlanFile(zoneDr);
      // خطوط المخطط الداخلية: تظهر فقط حين لا يوجد مخطط حقيقي (المخطط يوفّر التفاصيل)
      const lineColor = mixColor(accent, Math.min(1, t * 1.25));
      let hatch = '';
      if (!hasBg) {
        for (let k = 1; k <= 3; k++) {
          const hy = z.y + (z.h * k) / 4;
          hatch += '<line x1="' + (z.x + 14) + '" y1="' + hy + '" x2="' + (z.x + z.w - 14) + '" y2="' + hy + '" stroke="' + lineColor + '" stroke-width="1.1" stroke-dasharray="' + (done ? 'none' : '7 5') + '" pointer-events="none"/>';
        }
        hatch += '<line x1="' + (z.x + z.w / 2) + '" y1="' + (z.y + 10) + '" x2="' + (z.x + z.w / 2) + '" y2="' + (z.y + z.h - 10) + '" stroke="' + lineColor + '" stroke-width="1.1" stroke-dasharray="' + (done ? 'none' : '7 5') + '" pointer-events="none"/>';
      }
      const txtFillName = hasBg ? '#f2f5fb' : (t > 0.5 ? '#10151f' : '#aab3c5');
      const txtFillPct = hasBg ? '#ffffff' : (t > 0.5 ? '#10151f' : '#e9ecf3');
      const txtShadow = hasBg ? ' style="paint-order:stroke;stroke:#0a0f18;stroke-width:3px;stroke-linejoin:round"' : '';
      zonesSvg += '<g class="zone-shape" data-zone="' + i + '"' + (hasZoneDr ? ' data-zdraw="' + esc(zoneDr.id) + '"' : '') + '>' +
        '<rect x="' + z.x + '" y="' + z.y + '" width="' + z.w + '" height="' + z.h + '" rx="6" fill="' + fill + '" ' +
        'stroke="' + (sel ? '#fff' : done ? accent : (hasBg ? 'rgba(255,255,255,.35)' : '#26314a')) + '" stroke-width="' + (sel ? 3 : done ? 2 : 1.4) + '"' +
        (done ? ' filter="url(#glow)"' : '') + '>' +
        '<title>' + esc(I18n.t(z.name)) + ' — ' + (p == null ? I18n.t('لا بنود') : I18n.t('الإنجاز') + ' ' + p + '%') + (hasZoneDr ? ' · 📎 ' + esc(zoneDr.ref || zoneDr.title || '') : '') + '</title></rect>' + hatch +
        (hasZoneDr ? '<text x="' + (z.x + z.w - 16) + '" y="' + (z.y + 22) + '" text-anchor="end" font-size="15"' + txtShadow + '>📎</text>' : '') +
        '<text x="' + (z.x + z.w / 2) + '" y="' + (z.y + z.h / 2 - 8) + '" text-anchor="middle" fill="' + txtFillName + '" font-size="13" font-weight="700" pointer-events="none"' + txtShadow + '>' + esc(I18n.t(z.name)) + '</text>' +
        '<text x="' + (z.x + z.w / 2) + '" y="' + (z.y + z.h / 2 + 16) + '" text-anchor="middle" fill="' + txtFillPct + '" font-size="18" font-weight="800" pointer-events="none"' + txtShadow + '>' + (p == null ? '—' : p + '%') + '</text>' +
        '</g>';
    });

    // محاور الشبكة الهندسية
    let axes = '';
    ['A', 'B', 'C'].forEach(function (a, i) {
      const y = 40 + i * 220;
      axes += '<circle cx="790" cy="' + y + '" r="11" fill="none" stroke="#33405e"/><text x="790" y="' + (y + 4) + '" text-anchor="middle" fill="#67718a" font-size="10">' + a + '</text>';
    });
    for (let g = 0; g < 4; g++) {
      const x = 40 + g * 245;
      axes += '<circle cx="' + x + '" cy="505" r="11" fill="none" stroke="#33405e"/><text x="' + x + '" y="509" text-anchor="middle" fill="#67718a" font-size="10">' + (g + 1) + '</text>' +
        '<line x1="' + x + '" y1="30" x2="' + x + '" y2="490" stroke="#1a2234" stroke-dasharray="4 8"/>';
    }

    const svg = '<svg viewBox="0 0 810 525">' +
      '<defs><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<rect x="28" y="28" width="744" height="464" rx="10" fill="none" stroke="#33405e" stroke-width="3"/>' +
      axes +
      '<rect x="40" y="252" width="720" height="36" fill="#0e1420" stroke="#1e2740"/><text x="400" y="274" text-anchor="middle" fill="#4a5570" font-size="11">' + I18n.t('ممر الحركة الرئيسي') + '</text>' +
      zonesSvg + '</svg>';

    // شريط تفصيل التخصصات للدور الحالي: معماري، إنشائي، كهروميكانيكا...
    const discStrip = '<div class="card mb" style="padding:12px 16px"><div class="flex" style="gap:16px">' +
      '<b class="small">📊 ' + I18n.t('إنجاز') + ' ' + esc(floorName(ctx, st.floor)) + ' ' + I18n.t('حسب التخصص:') + '</b>' +
      P.disciplines.map(function (d) {
        const p = weightedProgress(itemsFor(ctx, st.floor, d.id, null));
        if (p == null) return '';
        return '<span class="small" style="white-space:nowrap">' + d.icon + ' ' + esc(I18n.t(d.name.replace('الأعمال ', '').replace('أعمال ', ''))) +
          ' <b class="num" style="color:' + d.color + '">' + p + '%</b></span>';
      }).join('') + '</div></div>';

    // المخططات المرفوعة المرتبطة بهذا الدور
    // المخططات المرفوعة تظهر الآن في لوحة «المخططات والنماذج المرفوعة» أسفل الخريطة (كل التبويبات)
    const drawingsHtml = '';

    // لوحة البنود الجانبية
    const panelItems = itemsFor(ctx, st.floor, st.disc, st.zone);
    const panelTitle = st.zone == null ? I18n.t('كل بنود ') + floorName(ctx, st.floor) : I18n.t(ZONES[st.zone].name) + ' — ' + floorName(ctx, st.floor);
    const zoneDrSel = st.zone != null ? zonePlanDrawing(ctx, st.floor, st.zone, st.disc) : null;
    const panel =
      '<div class="card zone-panel"><h3>📋 ' + esc(panelTitle) + ' <span class="hint num">' + panelItems.length + ' ' + I18n.t('بند') + '</span></h3>' +
      (hasPlanFile(zoneDrSel) ? '<div class="mb">📐 <b class="small">' + esc(zoneDrSel.ref || zoneDrSel.title || '') + '</b> ' + window.DrawingViewer.btn(zoneDrSel) + '</div>' : '') +
      (panelItems.length ? panelItems.map(function (b) {
        const d = discOf(ctx, b.discipline);
        const done = b.progress >= 100;
        return '<div style="border:1px solid ' + (done ? d.color : 'var(--border)') + ';border-radius:10px;padding:10px 12px;margin-bottom:9px;background:var(--bg2)' + (done ? ';box-shadow:0 0 12px ' + d.color + '33' : '') + '">' +
          '<div class="flex" style="justify-content:space-between"><b class="small">' + esc(b.description) + '</b><span class="pill ' + (done ? 'p-ok' : b.progress > 0 ? 'p-warn' : 'p-muted') + '">' + esc(I18n.t(b.status)) + '</span></div>' +
          '<div class="small muted num">' + esc(b.code) + ' · ' + b.qty + ' ' + esc(I18n.t(b.unit)) + ' × ' + b.unitPrice.toLocaleString('en-US') + I18n.t(' ر.س') + ' · ' + d.icon + ' ' + esc(I18n.t(d.name)) + '</div>' +
          '<div class="flex mt" style="margin-top:8px"><div class="bar" style="flex:1"><i style="width:' + b.progress + '%;background:linear-gradient(90deg,' + d.color + '88,' + d.color + ')"></i></div><b class="num small">' + b.progress + '%</b></div>' +
          '</div>';
      }).join('') : '<div class="empty"><div class="e-ico">🗂️</div>' + I18n.t('لا توجد بنود مطابقة للتصفية الحالية') + '</div>') +
      drawingsHtml +
      '</div>';

    const planHint = hasBg
      ? '<div class="map2d-caption">📐 ' + esc(bgDr.ref ? bgDr.ref + ' · ' : '') + esc(bgDr.title || '') + ' — ' + I18n.t('المخطط المرفوع · المناطق المنفّذة تضيء باعتماد الكميات') + '</div>'
      : '<div class="map2d-cta">🗺️ ' + I18n.t('لا يوجد مخطط مرفوع لهذا الدور — ارفعه من «النماذج والمخططات» ليظهر هنا ويضيء مع اعتماد جدول الكميات') + '</div>';

    // عند وجود مخطط حقيقي مرفوع: نعرضه كاملاً وواضحاً، ويزداد سطوعه مع تقدّم التنفيذ
    // (داكن→ساطع) بلا خطوط أو مناطق اصطناعية تغطّيه. مع إمكانية إظهار طبقة المناطق اختيارياً.
    if (hasBg) {
      const fp = weightedProgress(itemsFor(ctx, st.floor, st.disc, null));
      const overlay = st.showZones ? '<div class="map2d-overlay">' + svg + '</div>' : '';
      const toggle = '<button class="btn ghost sm" id="pm-togglezones" style="margin-right:8px">' +
        (st.showZones ? I18n.t('إخفاء مناطق الإنجاز') : I18n.t('إظهار مناطق الإنجاز')) + '</button>';
      const cap = '<div class="map2d-caption">📐 ' + esc(bgDr.ref ? bgDr.ref + ' · ' : '') + esc(bgDr.title || '') +
        ' — ' + I18n.t('الخطوط باهتة وتظهر بولد في الأجزاء المنفّذة مع اعتماد الكميات') + ' <b class="num">' + (fp == null ? 0 : fp) + '%</b>' + toggle + '</div>';
      return floorTabs + discStrip +
        '<div class="grid" style="grid-template-columns:1.6fr 1fr"><div class="plan-stage has-bg">' +
        '<div class="map2d-bg" id="map2d-bg"></div>' + overlay + cap + '</div>' + panel + '</div>';
    }

    return floorTabs + discStrip +
      '<div class="grid" style="grid-template-columns:1.6fr 1fr"><div class="plan-stage">' +
      svg + planHint + '</div>' + panel + '</div>';
  }

  // ============ العرض الخطّي (طرق/بنية تحتية): شريط المسار مقسّم إلى مقاطع ============
  function renderLinear(ctx) {
    const P = ctx.S.projects[0];
    const st = visionState;
    const accent = st.disc === 'all' ? '#e0a458' : discOf(ctx, st.disc).color;
    const segs = (P.floors || []);
    const n = segs.length || 1;

    const discStrip = '<div class="card mb" style="padding:12px 16px"><div class="flex" style="gap:16px">' +
      '<b class="small">📊 ' + I18n.t('إنجاز') + ' ' + esc(st.floor ? floorName(ctx, st.floor) : P.name) + ' ' + I18n.t('حسب التخصص:') + '</b>' +
      P.disciplines.map(function (d) {
        const p = weightedProgress(itemsFor(ctx, st.floor, d.id, null));
        if (p == null) return '';
        return '<span class="small" style="white-space:nowrap">' + d.icon + ' ' + esc(I18n.t(d.name.replace('الأعمال ', '').replace('أعمال ', ''))) +
          ' <b class="num" style="color:' + d.color + '">' + p + '%</b></span>';
      }).join('') + '</div></div>';

    const W = 980, roadH = 52, roadY = 56, labelY = roadY + roadH + (n > 14 ? 26 : 20), H = labelY + (n > 14 ? 24 : 12);
    const padX = 30;
    const segW = (W - padX * 2) / n;
    let segsSvg = '';
    segs.forEach(function (s, i) {
      const items = itemsFor(ctx, s.id, st.disc, null);
      const p = weightedProgress(items);
      const tt = p == null ? 0.05 : 0.08 + (p / 100) * 0.84;
      const fill = mixColor(accent, tt);
      const x = padX + i * segW;
      const done = p != null && p >= 95;
      const sel = st.floor === s.id;
      const cx = x + segW / 2;
      segsSvg += '<g class="zone-shape" data-floor="' + esc(s.id) + '">' +
        '<rect x="' + x + '" y="' + roadY + '" width="' + (segW - 2) + '" height="' + roadH + '" rx="2" fill="' + fill + '" ' +
        'stroke="' + (sel ? '#fff' : done ? accent : '#26314a') + '" stroke-width="' + (sel ? 3 : done ? 2 : 1) + '"' + (done ? ' filter="url(#lglow)"' : '') + '>' +
        '<title>' + esc(s.name) + ' — ' + (p == null ? I18n.t('لا بنود') : I18n.t('الإنجاز') + ' ' + p + '%') + '</title></rect>' +
        '<text x="' + cx + '" y="' + (roadY + roadH / 2 + 5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + (tt > 0.5 ? '#10151f' : '#e9ecf3') + '" pointer-events="none">' + (p == null ? '—' : p + '%') + '</text>' +
        '<text x="' + cx + '" y="' + labelY + '" text-anchor="middle" font-size="' + (n > 14 ? 9 : 11) + '" fill="#8b95a8" pointer-events="none"' + (n > 14 ? ' transform="rotate(32 ' + cx + ' ' + labelY + ')"' : '') + '>' + esc(s.name) + '</text>' +
        '</g>';
    });
    const centerLine = '<line x1="' + padX + '" y1="' + (roadY + roadH / 2) + '" x2="' + (W - padX) + '" y2="' + (roadY + roadH / 2) + '" stroke="#e0a45866" stroke-width="2.5" stroke-dasharray="16 12" pointer-events="none"/>';
    const svg = '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
      '<defs><filter id="lglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<text x="' + padX + '" y="' + (roadY - 12) + '" font-size="11" fill="#67718a">🚩 ' + I18n.t('البداية') + '</text>' +
      '<text x="' + (W - padX) + '" y="' + (roadY - 12) + '" text-anchor="end" font-size="11" fill="#67718a">' + I18n.t('النهاية') + ' 🏁</text>' +
      segsSvg + centerLine + '</svg>';

    const panelItems = itemsFor(ctx, st.floor, st.disc, null);
    const panel =
      '<div class="card zone-panel"><h3>📋 ' + esc(st.floor ? floorName(ctx, st.floor) : I18n.t('كل المقاطع')) + ' <span class="hint num">' + panelItems.length + ' ' + I18n.t('بند') + '</span></h3>' +
      (panelItems.length ? panelItems.map(function (b) {
        const d = discOf(ctx, b.discipline);
        const done = b.progress >= 100;
        return '<div style="border:1px solid ' + (done ? d.color : 'var(--border)') + ';border-radius:10px;padding:10px 12px;margin-bottom:9px;background:var(--bg2)' + (done ? ';box-shadow:0 0 12px ' + d.color + '33' : '') + '">' +
          '<div class="flex" style="justify-content:space-between"><b class="small">' + esc(b.description) + '</b><span class="pill ' + (done ? 'p-ok' : b.progress > 0 ? 'p-warn' : 'p-muted') + '">' + esc(I18n.t(b.status)) + '</span></div>' +
          '<div class="small muted num">' + esc(b.code) + ' · ' + b.qty + ' ' + esc(I18n.t(b.unit)) + ' × ' + b.unitPrice.toLocaleString('en-US') + I18n.t(' ر.س') + ' · ' + d.icon + ' ' + esc(I18n.t(d.name)) + '</div>' +
          '<div class="flex mt" style="margin-top:8px"><div class="bar" style="flex:1"><i style="width:' + b.progress + '%;background:linear-gradient(90deg,' + d.color + '88,' + d.color + ')"></i></div><b class="num small">' + b.progress + '%</b></div>' +
          '</div>';
      }).join('') : '<div class="empty"><div class="e-ico">🗂️</div>' + I18n.t('لا توجد بنود مطابقة للتصفية الحالية') + '</div>') +
      '</div>';

    return discStrip + '<div class="grid" style="grid-template-columns:1.6fr 1fr"><div class="plan-stage">' + svg + '</div>' + panel + '</div>';
  }

  // ============ واجهات المبنى (High-Rise): كل دور بنسبة إنجازه ============
  function renderElev(ctx) {
    const P = ctx.S.projects[0];
    const st = visionState;
    const accent = st.disc === 'all' ? '#e0a458' : discOf(ctx, st.disc).color;
    const floors = P.floors.slice(); // B1 أسفل ... RF أعلى
    const W = 620, H = 600, bx = 120, bw = 300;
    const fh = 56, baseY = H - 70;
    let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="direction:ltr">' +
      '<defs><filter id="eglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';

    // الأرض والسماء
    svg += '<line x1="30" y1="' + baseY + '" x2="' + (W - 30) + '" y2="' + baseY + '" stroke="#33405e" stroke-width="2"/>';
    svg += '<text x="' + (W - 40) + '" y="' + (baseY + 24) + '" fill="#4a5570" font-size="10" text-anchor="end">' + I18n.t('منسوب الأرض ±0.00') + '</text>';

    floors.forEach(function (f, i) {
      const items = itemsFor(ctx, f.id, st.disc, null);
      const p = weightedProgress(items);
      const t = p == null ? 0.05 : 0.08 + (p / 100) * 0.84;
      const fill = mixColor(accent, t);
      const done = p != null && p >= 95;
      const isBasement = f.id === 'B1';
      const y = baseY - (i) * fh - fh;

      // جسم الدور
      svg += '<g class="bim-floor" data-elevfloor="' + f.id + '"' + (done ? ' filter="url(#eglow)"' : '') + '>' +
        '<rect x="' + bx + '" y="' + y + '" width="' + bw + '" height="' + (fh - 4) + '" rx="3" fill="' + fill + '" ' +
        'stroke="' + (st.floor === f.id ? '#fff' : done ? accent : '#26314a') + '" stroke-width="' + (st.floor === f.id ? 2.5 : 1.2) + '"' + (isBasement ? ' stroke-dasharray="6 4" opacity=".85"' : '') + '>' +
        '<title>' + esc(f.name) + ' — ' + (p == null ? I18n.t('لا بنود') : p + '%') + I18n.t(' (اضغط لفتح الدور)') + '</title></rect>';
      // نوافذ الواجهة: ساطعة للمنجز
      for (let wdw = 0; wdw < 6; wdw++) {
        const wx = bx + 22 + wdw * 45;
        const lit = p != null && (wdw + 1) / 6 * 100 <= p;
        svg += '<rect x="' + wx + '" y="' + (y + 14) + '" width="26" height="' + (fh - 32) + '" rx="2" ' +
          'fill="' + (lit ? mixColor(accent, 1) : '#0c1018') + '" stroke="#1c2536" pointer-events="none"' +
          (lit ? ' opacity=".95"' : ' opacity=".9"') + '/>';
      }
      // التسمية والنسبة
      svg += '<line x1="' + (bx + bw + 6) + '" y1="' + (y + fh / 2) + '" x2="' + (bx + bw + 26) + '" y2="' + (y + fh / 2) + '" stroke="#33405e" pointer-events="none"/>' +
        '<text x="' + (bx + bw + 32) + '" y="' + (y + fh / 2 + 4) + '" fill="' + (st.floor === f.id ? '#fff' : '#8b95a8') + '" font-size="12.5" font-weight="' + (st.floor === f.id ? '800' : '400') + '" text-anchor="start">' +
        (p == null ? '' : p + '% · ') + esc(f.name) + '</text>' +
        '<text x="' + (bx - 12) + '" y="' + (y + fh / 2 + 4) + '" fill="#4a5570" font-size="10" text-anchor="end" pointer-events="none">' + esc(f.id) + '</text></g>';
    });

    // سطح المبنى ورافعة
    const topY = baseY - floors.length * fh - fh + 52;
    svg += '<rect x="' + (bx + 40) + '" y="' + (topY - 26) + '" width="60" height="22" fill="#141a26" stroke="#26314a" pointer-events="none"/>' +
      '<text x="' + (bx + bw - 10) + '" y="' + (topY - 12) + '" font-size="26" text-anchor="end" pointer-events="none">🏗️</text>';
    svg += '</svg>';

    // لوحة جانبية: قائمة الأدوار
    const panel = '<div class="card zone-panel"><h3>🏙️ ' + I18n.t('واجهة المبنى') + ' <span class="hint">' + I18n.t('اضغط أي دور يفتح تلقائياً') + '</span></h3>' +
      '<div class="small muted mb" style="line-height:1.9">' + I18n.t('مخطط الواجهة مرتبط بجداول كميات كل دور — الأدوار الداكنة لم تكتمل، والساطعة المتوهجة اكتملت واعتُمدت مستخلصاتها. بالضغط على أي دور يفتح النظام مسقطه تلقائياً مع نِسَب المعماري والإنشائي والكهروميكانيكا وبقية التخصصات.') + '</div>' +
      floors.slice().reverse().map(function (f) {
        const p = weightedProgress(itemsFor(ctx, f.id, st.disc, null));
        if (p == null) return '';
        return '<div class="flex" data-elevfloor="' + f.id + '" style="cursor:pointer;justify-content:space-between;border:1px solid var(--border);border-radius:10px;padding:9px 12px;margin-bottom:7px;background:var(--bg2)">' +
          '<span class="small">' + esc(f.name) + '</span>' +
          '<div class="flex" style="flex:1;max-width:150px;margin:0 10px"><div class="bar" style="flex:1"><i style="width:' + p + '%"></i></div></div>' +
          '<b class="num small">' + p + '%</b></div>';
      }).join('') +
      ((ctx.S.planDrawings || []).some(function (d) { return d.floor === 'ELEV'; }) ?
        '<div class="sig">📐 ' + esc(((ctx.S.planDrawings || []).find(function (d) { return d.floor === 'ELEV'; }) || {}).title || '') + I18n.t(' — مربوط بجدول الكميات') + '</div>' : '') +
      '</div>';

    return '<div class="grid" style="grid-template-columns:1.5fr 1fr"><div class="bim-stage">' + svg + '</div>' + panel + '</div>';
  }

  function renderBim(ctx) {
    const P = ctx.S.projects[0];
    const st = visionState;
    const accent = st.disc === 'all' ? '#e0a458' : discOf(ctx, st.disc).color;
    const floors = P.floors.slice(); // B1 أسفل ... RF أعلى

    const W = 640, cx = 250, fw = 170, fd = 52, fh = 34, gap = 6;
    let svg = '<svg viewBox="0 0 ' + W + ' 560" style="direction:ltr">' +
      '<defs><filter id="bimglow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';

    // أرضية شبكية
    svg += '<g opacity=".5">';
    for (let i = -3; i <= 3; i++) {
      svg += '<line x1="' + (cx + i * 55 - fw) + '" y1="530" x2="' + (cx + i * 55 + fw) + '" y2="440" stroke="#17203270" stroke-width="1"/>';
      svg += '<line x1="' + (cx + i * 55 - fw) + '" y1="440" x2="' + (cx + i * 55 + fw) + '" y2="530" stroke="#17203270" stroke-width="1"/>';
    }
    svg += '</g>';

    const baseY = 470;
    let floorLabels = '';
    floors.forEach(function (f, i) {
      const items = itemsFor(ctx, f.id, st.disc, null);
      const p = weightedProgress(items);
      const t = p == null ? 0.05 : 0.07 + (p / 100) * 0.85;
      const topColor = mixColor(accent, t);
      const sideColor = mixColor(accent, t * 0.55);
      const side2Color = mixColor(accent, t * 0.35);
      const done = p != null && p >= 95;
      const y = baseY - i * (fh + gap);
      const sel = st.bimFloor === f.id;

      const top = 'M ' + cx + ' ' + (y - fd) + ' L ' + (cx + fw) + ' ' + y + ' L ' + cx + ' ' + (y + fd) + ' L ' + (cx - fw) + ' ' + y + ' Z';
      const right = 'M ' + (cx + fw) + ' ' + y + ' L ' + cx + ' ' + (y + fd) + ' L ' + cx + ' ' + (y + fd + fh) + ' L ' + (cx + fw) + ' ' + (y + fh) + ' Z';
      const left = 'M ' + (cx - fw) + ' ' + y + ' L ' + cx + ' ' + (y + fd) + ' L ' + cx + ' ' + (y + fd + fh) + ' L ' + (cx - fw) + ' ' + (y + fh) + ' Z';

      svg += '<g class="bim-floor" data-bimfloor="' + f.id + '"' + (done ? ' filter="url(#bimglow)"' : '') + '>' +
        '<path d="' + left + '" fill="' + side2Color + '" stroke="#0a0d13" stroke-width="1"/>' +
        '<path d="' + right + '" fill="' + sideColor + '" stroke="#0a0d13" stroke-width="1"/>' +
        '<path d="' + top + '" fill="' + topColor + '" stroke="' + (sel ? '#fff' : done ? accent : '#26314a') + '" stroke-width="' + (sel ? 2.5 : 1.2) + '">' +
        '<title>' + esc(f.name) + ' — ' + (p == null ? I18n.t('لا بنود') : p + '%') + '</title></path></g>';
      floorLabels += '<g class="bim-floor" data-bimfloor="' + f.id + '">' +
        '<line x1="' + (cx + fw + 4) + '" y1="' + (y + fh / 2) + '" x2="' + (cx + fw + 26) + '" y2="' + (y + fh / 2) + '" stroke="#33405e"/>' +
        '<text x="' + (cx + fw + 32) + '" y="' + (y + fh / 2 + 4) + '" fill="' + (sel ? '#fff' : '#8b95a8') + '" font-size="12" font-weight="' + (sel ? '800' : '400') + '" text-anchor="start">' +
        (p == null ? '' : p + '% · ') + esc(f.name) + '</text></g>';
    });
    svg += floorLabels + '</svg>';

    // لوحة تفاصيل الدور المحدد
    const selFloor = st.bimFloor || 'GF';
    const detail =
      '<div class="card zone-panel"><h3>🏢 ' + esc(floorName(ctx, selFloor)) + ' <span class="hint">' + I18n.t('تفصيل التخصصات') + '</span></h3>' +
      P.disciplines.map(function (d) {
        const p = weightedProgress(itemsFor(ctx, selFloor, d.id, null));
        if (p == null) return '';
        return '<div style="margin-bottom:13px"><div class="flex" style="justify-content:space-between;font-size:12.5px;margin-bottom:5px">' +
          '<span>' + d.icon + ' ' + esc(I18n.t(d.name)) + '</span><b class="num" style="color:' + d.color + '">' + p + '%</b></div>' +
          '<div class="bar"><i style="width:' + p + '%;background:linear-gradient(90deg,' + d.color + '77,' + d.color + ')' + (p >= 95 ? ';box-shadow:0 0 10px ' + d.color : '') + '"></i></div></div>';
      }).join('') +
      '<div class="small muted mt">💡 ' + I18n.t('المناطق الساطعة المتوهجة = بنود مكتملة اعتُمدت مستخلصاتها. اضغط أي دور في النموذج لعرض تفاصيله.') + '</div>' +
      '<div class="sig">' + I18n.t('نموذج BIM مرفوع بواسطة:') + ' ' + esc(P.consultantName) + ' · ' + I18n.t('مرتبط بجدول الكميات (') + ctx.S.boqItems.length + I18n.t(' بند)') + '</div>' +
      '</div>';

    return '<div class="grid" style="grid-template-columns:1.5fr 1fr"><div class="bim-stage">' + svg + '</div>' + detail + '</div>';
  }

  // ============ التقارير والإرسال ============
  // توليد تقرير تقدم موحّد بضغطة واحدة — عربي/إنجليزي — جاهز للإرسال للعميل
  function progressReportHtml(ctx, period, lang) {
    const P = ctx.S.projects[0] || {};
    const sums = summarize(ctx);
    const tasks = ctx.S.scheduleTasks || [];
    const L = lang === 'en'
      ? { title: 'Project Progress Report', period: period === 'monthly' ? 'Monthly' : 'Weekly', project: 'Project', kpi: 'Key Indicators', actual: 'Actual Progress', planned: 'Planned Progress', variance: 'Variance', cost: 'Cost to date', budget: 'Budget', phases: 'Phases', phase: 'Phase', contractors: 'Contractors', contractor: 'Contractor', prog: 'Progress', status: 'Status', delayed: 'Delayed', ontrack: 'On track' }
      : { title: 'تقرير تقدم المشروع', period: period === 'monthly' ? 'شهري' : 'أسبوعي', project: 'المشروع', kpi: 'المؤشرات الرئيسية', actual: 'الإنجاز الفعلي', planned: 'الإنجاز المخطط', variance: 'الانحراف', cost: 'التكلفة حتى تاريخه', budget: 'الميزانية', phases: 'المراحل', phase: 'المرحلة', contractors: 'المقاولون', contractor: 'المقاول', prog: 'الإنجاز', status: 'الحالة', delayed: 'متأخر', ontrack: 'ضمن الجدول' };
    const variance = Math.round((P.progressActual - P.progressPlanned) * 10) / 10;
    return '<h1>' + L.title + ' — ' + L.period + '</h1>' +
      '<p class="muted">' + L.project + ': <b>' + esc(P.name) + '</b>' + (P.location ? ' — ' + esc(P.location) : '') + '</p>' +
      '<h2>' + L.kpi + '</h2><table><tbody>' +
      '<tr><th style="width:220px">' + L.actual + '</th><td>' + P.progressActual + '%</td></tr>' +
      '<tr><th>' + L.planned + '</th><td>' + P.progressPlanned + '%</td></tr>' +
      '<tr><th>' + L.variance + '</th><td class="' + (variance < 0 ? 'bad' : 'ok') + '">' + (variance > 0 ? '+' : '') + variance + '%</td></tr>' +
      '<tr><th>' + L.cost + '</th><td>' + (P.costActual / 1e6).toFixed(1) + 'M / ' + (P.budgetPlanned / 1e6).toFixed(1) + 'M</td></tr>' +
      '</tbody></table>' +
      '<h2>' + L.phases + '</h2><table><thead><tr><th>' + L.phase + '</th><th>' + L.prog + '</th></tr></thead><tbody>' +
      tasks.map(function (t) { const nm = lang === 'en' ? ((ctx.S.phaseLibrary || []).find(function (l) { return l.key === t.phaseKey; }) || {}).en || t.name : t.name; return '<tr><td>' + esc(nm) + '</td><td>' + (t.progress || 0) + '%</td></tr>'; }).join('') + '</tbody></table>' +
      '<h2>' + L.contractors + '</h2><table><thead><tr><th>' + L.contractor + '</th><th>' + L.actual + '</th><th>' + L.planned + '</th><th>' + L.status + '</th></tr></thead><tbody>' +
      sums.map(function (s) { return '<tr><td>' + esc(s.name) + '</td><td>' + s.progress + '%</td><td>' + s.plannedProgress + '%</td><td class="' + (s.delayed ? 'bad' : 'ok') + '">' + (s.delayed ? L.delayed : L.ontrack) + '</td></tr>'; }).join('') + '</tbody></table>';
  }

  function renderReports(el, ctx) {
    const canSend = ['consultant', 'project_manager', 'admin', 'owner_rep', 'owner'].indexOf(ctx.U.role) !== -1;
    el.innerHTML =
      '<div class="card mb"><h3>⚡ ' + I18n.t('توليد تقرير تقدم بضغطة واحدة') + ' <span class="hint">' + I18n.t('جاهز للإرسال للعميل — عربي أو إنجليزي') + '</span></h3>' +
      '<div class="flex" style="flex-wrap:wrap;gap:8px">' +
      '<button class="btn" data-genrep="weekly:ar">📄 ' + I18n.t('تقرير أسبوعي (عربي)') + '</button>' +
      '<button class="btn ghost" data-genrep="weekly:en">📄 Weekly (English)</button>' +
      '<button class="btn" data-genrep="monthly:ar">📊 ' + I18n.t('تقرير شهري (عربي)') + '</button>' +
      '<button class="btn ghost" data-genrep="monthly:en">📊 Monthly (English)</button>' +
      '</div><div class="small muted mt">' + I18n.t('يجمّع التقرير المؤشرات ونسب المراحل وأداء المقاولين تلقائياً من بيانات المشروع الحالية.') + '</div></div>' +
      '<div class="grid g2 mb">' +
      '<div class="card"><h3>📅 ' + I18n.t('التقارير اليومية') + '</h3>' +
      ctx.S.dailyReports.map(function (r) {
        return '<div style="border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:10px;background:var(--bg2)">' +
          '<div class="flex" style="justify-content:space-between"><b>' + I18n.t('تقرير يوم') + ' ' + esc(r.date) + '</b><span class="pill p-info">☀️ ' + esc(r.weather) + '</span></div>' +
          '<div class="small muted" style="margin:6px 0">' + I18n.t('العمالة:') + ' <b class="num">' + r.manpower + '</b> · ' + I18n.t('المعدات:') + ' ' + esc(r.equipment) + '</div>' +
          '<ul style="margin:8px 18px 0;font-size:13px;line-height:2">' + r.works.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
          '<div class="small muted mt" style="margin-top:8px">📎 ' + r.photos.length + ' ' + I18n.t('صور مرفقة') + ' · ' + I18n.t('أعده:') + ' ' + esc(r.by) + '</div></div>';
      }).join('') + '</div>' +

      '<div>' +
      '<div class="card mb"><div class="flex" style="justify-content:space-between"><h3 style="margin:0">🗓️ ' + I18n.t('التقارير الأسبوعية') + '</h3>' +
      (canSend ? '<button class="btn ghost sm" id="rp-pdf-weekly">📄 PDF</button>' : '') + '</div>' +
      (ctx.S.weeklyReports || []).map(function (r) {
        return '<div style="border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:10px;background:var(--bg2)">' +
          '<div class="flex" style="justify-content:space-between"><b>' + esc(r.title) + '</b>' +
          '<span class="pill ' + (r.progressActual < r.progressPlanned - 3 ? 'p-danger' : 'p-ok') + ' num">' + r.progressActual + '% / ' + r.progressPlanned + '%</span></div>' +
          '<p class="small" style="line-height:1.9;margin-top:8px;color:#c6cdda">' + esc(r.summary) + '</p>' +
          (r.achievements && r.achievements.length ? '<div class="small mt" style="color:var(--ok)">✔ ' + r.achievements.map(esc).join(' · ') + '</div>' : '') +
          (r.issues && r.issues.length ? '<div class="small" style="color:var(--warn);margin-top:4px">⚠ ' + r.issues.map(esc).join(' · ') + '</div>' : '') +
          '<div class="small muted" style="margin-top:8px">📎 ' + ((r.photos || []).length + (r.attachments || []).length) + ' ' + I18n.t('مرفقات') + ' · ' + esc(r.by || '') + '</div></div>';
      }).join('') + '</div>' +
      '<div class="card mb"><div class="flex" style="justify-content:space-between"><h3 style="margin:0">📊 ' + I18n.t('التقارير الشهرية') + '</h3>' +
      (canSend ? '<button class="btn ghost sm" id="rp-pdf-monthly">📄 PDF</button>' : '') + '</div>' +
      ctx.S.monthlyReports.map(function (r) {
        return '<div style="border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:10px;background:var(--bg2)">' +
          '<div class="flex" style="justify-content:space-between"><b>' + esc(r.title) + '</b>' +
          '<span class="pill ' + (r.progressActual < r.progressPlanned - 3 ? 'p-danger' : 'p-ok') + ' num">' + r.progressActual + '% / ' + r.progressPlanned + '%</span></div>' +
          '<p class="small" style="line-height:1.9;margin-top:8px;color:#c6cdda">' + esc(r.summary) + '</p></div>';
      }).join('') + '</div>' +

      '<div class="card"><h3>📨 ' + I18n.t('إرسال التقارير للمالك') + '</h3>' +
      (canSend ?
        '<label class="fl">' + I18n.t('القناة') + '</label><select class="inp" id="rp-channel"><option value="whatsapp">' + I18n.t('واتساب WhatsApp') + '</option><option value="email">' + I18n.t('البريد الإلكتروني') + '</option></select>' +
        '<label class="fl">' + I18n.t('المستلم (رقم / بريد)') + '</label><input class="inp" id="rp-to" placeholder="05xxxxxxxx ' + I18n.t('أو') + ' owner@example.com" value="0501234567">' +
        '<label class="fl">' + I18n.t('التقرير') + '</label><select class="inp" id="rp-title">' +
        '<option>' + I18n.t('التقرير اليومي - ') + esc(ctx.S.dailyReports[0] ? ctx.S.dailyReports[0].date : '') + '</option>' +
        ctx.S.monthlyReports.map(function (r) { return '<option>' + esc(r.title) + '</option>'; }).join('') +
        '<option>' + I18n.t('ملخص أداء المقاولين') + '</option></select>' +
        '<div class="m-actions"><button class="btn" id="rp-send">📤 ' + I18n.t('إرسال الآن') + '</button></div>'
        : '<div class="muted small">' + I18n.t('الإرسال متاح للاستشاري وممثل المالك') + '</div>') +
      '<h3 class="mt">' + I18n.t('سجل الإرسال') + ' <span class="hint">' + I18n.t('التقارير اليدوية وإشعارات دورة المراجعة الآلية') + '</span></h3>' +
      (ctx.S.messages.length ? '<div class="tbl-wrap" style="max-height:50vh;overflow-y:auto"><table class="tbl"><thead><tr><th>' + I18n.t('النوع') + '</th><th>' + I18n.t('القناة') + '</th><th>' + I18n.t('إلى') + '</th><th>' + I18n.t('الموضوع') + '</th><th>' + I18n.t('التاريخ') + '</th><th>' + I18n.t('الحالة') + '</th></tr></thead><tbody>' +
        ctx.S.messages.slice().reverse().map(function (m) {
          const statusPill = m.status === 'failed' ? window.ViewsShared.statusPill('p-danger', 'فشل الإرسال', '✕')
            : m.status === 'sent_demo' ? window.ViewsShared.statusPill('p-none', 'الإرسال غير مفعّل', '—')
            : window.ViewsShared.statusPill('p-ok', 'أُرسل فعلياً', '✓');
          return '<tr><td class="small">' + (m.auto ? '🔔 ' + I18n.t('إشعار آلي') : '📄 ' + I18n.t('تقرير')) + '</td>' +
            '<td>' + (m.channel === 'whatsapp' ? '💬 ' + I18n.t('واتساب') : '📧 ' + I18n.t('إيميل')) + '</td><td class="num">' + esc(m.to || '') + '</td><td class="small">' + esc(m.title) + '</td><td class="small muted num">' + esc(m.date) + '</td><td>' + statusPill + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty">' + I18n.t('لا رسائل بعد') + '</div>') +
      '</div></div></div>';

    el.querySelectorAll('[data-genrep]').forEach(function (b) {
      b.addEventListener('click', function () {
        const parts = b.getAttribute('data-genrep').split(':');
        const title = (parts[1] === 'en' ? 'Progress Report' : 'تقرير التقدم') + ' — ' + ctx.S.projects[0].name;
        window.ViewsHandover.printDoc(title, progressReportHtml(ctx, parts[0], parts[1]));
      });
    });

    const sendBtn = el.querySelector('#rp-send');
    if (sendBtn) sendBtn.addEventListener('click', async function () {
      try {
        await Api.sendReport({
          channel: el.querySelector('#rp-channel').value,
          to: el.querySelector('#rp-to').value,
          title: el.querySelector('#rp-title').value,
          projectId: ctx.projectId
        });
        toast(I18n.t('✅ تم إرسال التقرير بنجاح عبر ') + (el.querySelector('#rp-channel').value === 'whatsapp' ? I18n.t('واتساب') : I18n.t('البريد الإلكتروني')));
        ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });

    async function downloadPdf(btn, url, filename) {
      if (Api.demo) { toast(I18n.t('توليد PDF متاح فقط عند الاتصال بالخادم الفعلي'), true); return; }
      btn.disabled = true;
      try {
        const token = sessionStorage.getItem('bassir-token');
        const res = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
        if (!res.ok) { const e = await res.json().catch(function () { return {}; }); throw new Error(e.error || I18n.t('فشل توليد التقرير')); }
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = blobUrl; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
        URL.revokeObjectURL(blobUrl);
      } catch (e) { toast(e.message, true); }
      btn.disabled = false;
    }
    const wPdf = el.querySelector('#rp-pdf-weekly');
    if (wPdf) wPdf.addEventListener('click', function () { downloadPdf(wPdf, '/api/actions/progress-report?period=weekly&lang=' + I18n.getLang() + '&projectId=' + encodeURIComponent(ctx.projectId || ''), 'Weekly-Report.pdf'); });
    const mPdf = el.querySelector('#rp-pdf-monthly');
    if (mPdf) mPdf.addEventListener('click', function () { downloadPdf(mPdf, '/api/actions/progress-report?period=monthly&lang=' + I18n.getLang() + '&projectId=' + encodeURIComponent(ctx.projectId || ''), 'Monthly-Report.pdf'); });
  }

  const DEFAULT_THRESHOLDS = { slaReviewDays: 7, warrantyWarnDays: 90, contractorDelayPct: 3, progressAmberPct: 10, healthAlertGrade: 'C' };
  function thresholdsOf(P) { return Object.assign({}, DEFAULT_THRESHOLDS, (P && P.thresholds) || {}); }

  /* شريط تقدّم ملوّن حسب الانحراف — يقرأ حدّ التنبيه من إعدادات المشروع (§7-2، §13-5) */
  function progressBar(actual, planned, P) {
    const th = thresholdsOf(P).progressAmberPct;
    const cls = barClass(actual, planned, th);
    const w = Math.max(0, Math.min(100, Number(actual) || 0));
    return '<div class="bar ' + cls + '"><i style="width:' + w + '%"></i></div>';
  }

  // ============ تعديل/حذف عام — نواة واحدة يعاد استخدامها في كل الوحدات ============
  // (التقديمات والاعتمادات، المكتب الفني، التسليم، الكاميرات، BIM، المستندات...) بدل
  // بناء نافذة منفصلة لكل شاشة. يُحدَّد الحذف الفعلي من الخادم دائماً (deleteItem في
  // api-core.js) — هذه القائمة هنا فقط لإظهار/إخفاء زر الحذف في الواجهة بما يطابقه،
  // ويجب إبقاؤها مطابقة لـ BROAD_DELETE_COLLECTIONS في shared/api-core.js عند تعديل أي منهما.
  const MANAGE_ROLES = ['admin', 'owner', 'owner_rep', 'consultant', 'project_manager'];
  const BROAD_DELETE_COLLECTIONS = [
    'shopDrawings', 'materials', 'scheduleSubmittals', 'boqSubmittals', 'wirs', 'changeOrders', 'payments',
    'methodStatements', 'claims', 'valueEngineering', 'handoverDocs', 'rfis', 'rfps',
    'ncrs', 'siteInstructions', 'snags', 'hseReports', 'materialTests', 'meetings', 'correspondence'
  ];
  /** هل يملك المستخدم الحالي صلاحية تعديل/إدارة عامة (ليست خاصة بمقاول) */
  function canManage(ctx) { return MANAGE_ROLES.indexOf(ctx.U.role) !== -1; }

  // ====== حوكمة الفريق (واجهة) — مطابقة لـ shared/api-core.js ======
  const INTERNAL_ORG_ROLES = ['engineer', 'dc', 'qs'];
  const ORG_ROLE_META = {
    pm:       { ar: 'مدير المشروع', en: 'Project Manager', icon: '👔' },
    engineer: { ar: 'مهندس تخصص',   en: 'Discipline Engineer', icon: '🧑‍🔧' },
    dc:       { ar: 'مراقب وثائق',  en: 'Document Controller', icon: '🗂️' },
    qs:       { ar: 'حاسب كميات',   en: 'Quantity Surveyor', icon: '🧮' }
  };
  function isInternalMember(u) { return !!u && INTERNAL_ORG_ROLES.indexOf(u.orgRole) !== -1; }
  /** مدير مشروع جهته (المخوَّل بالإرسال/القرار الخارجي) — يشمل حسابات الجهة القديمة بلا orgRole */
  function isOrgPM(ctx) {
    const u = ctx.U; if (!u) return false;
    return (u.role === 'consultant' || u.role === 'project_manager' || u.role === 'contractor') && !isInternalMember(u);
  }
  function orgRoleLabel(orgRole) {
    const m = ORG_ROLE_META[orgRole]; if (!m) return '';
    return m.icon + ' ' + (I18n.getLang && I18n.getLang() === 'en' ? m.en : m.ar);
  }
  /** أعضاء فريق المستخدم الحالي (نفس الجهة) */
  function myTeam(ctx) {
    const u = ctx.U;
    if (u.role === 'contractor') return (ctx.S.users || []).filter(function (x) { return x.role === 'contractor' && x.contractorId === u.contractorId; });
    return (ctx.S.users || []).filter(function (x) { return x.role === 'consultant'; });
  }
  /** هل يُظهَر زر الحذف لهذا المستخدم على هذه المجموعة — يطابق قاعدة الخادم تماماً */
  function canDelete(ctx, collection) {
    if (ctx.U.role === 'admin') return true;
    return BROAD_DELETE_COLLECTIONS.indexOf(collection) !== -1 && MANAGE_ROLES.indexOf(ctx.U.role) !== -1;
  }

  /**
   * نافذة تعديل عامة: تبني نموذجاً من وصف حقول بسيط وتحفظ عبر Api.update.
   * opts: { ctx, title, collection, id, item, fields: [{key,label,type:'text'|'textarea'|'number'|'date'}], onSaved? }
   */
  function openGenericEdit(opts) {
    const ctx = opts.ctx, item = opts.item || {};
    const fieldsHtml = opts.fields.map(function (f) {
      const raw = item[f.key];
      const val = esc(raw == null ? '' : raw);
      const elId = 'ge-' + f.key;
      if (f.type === 'textarea') {
        return '<label class="fl">' + esc(f.label) + '</label><textarea class="inp" id="' + elId + '" rows="3">' + val + '</textarea>';
      }
      const type = f.type === 'number' ? 'number' : (f.type === 'date' ? 'date' : 'text');
      return '<label class="fl">' + esc(f.label) + '</label><input class="inp' + (type === 'number' ? ' num' : '') + '" id="' + elId + '" type="' + type + '" value="' + val + '">';
    }).join('');
    const m = modal(
      '<h3>✏️ ' + esc(opts.title || I18n.t('تعديل البيانات')) + '</h3>' +
      fieldsHtml +
      '<div class="m-actions"><button class="btn" id="ge-save">' + I18n.t('حفظ التعديلات') + '</button><button class="btn mutedb" id="ge-cancel">' + I18n.t('إلغاء') + '</button></div>'
    );
    m.querySelector('#ge-cancel').addEventListener('click', function () { m.remove(); });
    m.querySelector('#ge-save').addEventListener('click', async function () {
      // الحقل الأول هو دائماً الحقل المعرِّف الأساسي (عنوان/اسم/بند...) بحسب اصطلاح كل نداءات هذه الدالة —
      // يُمنع حفظه فارغاً لتفادي إفساد السجل في كل القوائم والأرشيف
      const first = opts.fields[0];
      if (first && first.type !== 'number') {
        const firstVal = m.querySelector('#ge-' + first.key).value;
        if (!firstVal || !firstVal.trim()) {
          toast(I18n.t('هذا الحقل مطلوب — لا يمكن حفظه فارغاً'), true);
          return;
        }
      }
      const patch = {};
      opts.fields.forEach(function (f) {
        const el = m.querySelector('#ge-' + f.key);
        patch[f.key] = f.type === 'number' ? (Number(el.value) || 0) : el.value;
      });
      try {
        await Api.update(opts.collection, opts.id, patch);
        m.remove();
        toast('✅ ' + I18n.t('تم حفظ التعديلات'));
        if (opts.onSaved) opts.onSaved(); else ctx.refresh();
      } catch (e) { toast(e.message, true); }
    });
  }

  /** حذف عام بتأكيد — يعتمد على الخادم لفرض الصلاحية الفعلية */
  async function genericDelete(ctx, collection, id, label) {
    if (!confirm(I18n.t('سيُحذف هذا العنصر نهائياً') + (label ? ' — ' + label : '') + I18n.t('. هل أنت متأكد؟'))) return;
    try {
      await Api.remove(collection, id);
      toast('✅ ' + I18n.t('تم الحذف'));
      ctx.refresh();
    } catch (e) { toast(e.message, true); }
  }

  window.ViewsShared = {
    pill: pill, statusPill: statusPill, money: money, millions: millions, fmtInt: fmtInt,
    barClass: barClass, progressBar: progressBar,
    toast: toast, modal: modal,
    discOf: discOf, floorName: floorName, weightedProgress: weightedProgress,
    thresholds: thresholdsOf, DEFAULT_THRESHOLDS: DEFAULT_THRESHOLDS,
    summarize: summarize, STATUS: STATUS, esc: esc, att: att,
    canManage: canManage, canDelete: canDelete, openGenericEdit: openGenericEdit, genericDelete: genericDelete,
    isInternalMember: isInternalMember, isOrgPM: isOrgPM, orgRoleLabel: orgRoleLabel, myTeam: myTeam, ORG_ROLE_META: ORG_ROLE_META, INTERNAL_ORG_ROLES: INTERNAL_ORG_ROLES,
    CITY_COORDS: CITY_COORDS, projectLatLng: projectLatLng, mapStatus: mapStatus,
    projectsMapHtml: projectsMapHtml, wireProjectsMap: wireProjectsMap,
    ZONE_NAMES: ZONES.map(function (z) { return z.name; }),
    PROJECT_TYPES: PROJECT_TYPES, projectTypeOf: projectTypeOf, buildStructure: buildStructure,
    renderDashboard: renderDashboard, renderVision: renderVision,
    renderContractors: renderContractors, renderAi: renderAi, renderReports: renderReports,
    renderOwnerEye: renderOwnerEye, renderCameras: renderCameras
  };
})();
