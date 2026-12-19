(function(){
'use strict';
var C=window.SafePlateCore;
var I={
en:{tag:'HACCP + allergen kit',home:'Home',temps:'Temps',checks:'Checks',dishes:'Dishes',menu:'QR Menu',more:'More',reports:'Reports',settings:'Settings',
demoBanner:'Demo mode — sample café data. Explore freely; nothing here is your real records.',startMine:'Start my business',keepDemo:'Keep exploring',
hello:'Today at',sub:'Temperature logs, HACCP checks, allergen matrix, labels and a customer QR menu — professional records on your device, offline, in Arabic, Hebrew and English.',
kpiTemps:'Equipment logged today',kpiChecks:'Checklist complete',kpiAlerts:'Open alerts',kpiWeek:'7-day compliance',
overdue:'Still to do today',allDone:'All caught up for today 🎉',missingTemp:'No temperature logged today',checksLeft:'checklist items left',
openAlerts:'Open alerts — action needed',resolve:'Mark resolved',resolved:'Resolved',actionTaken:'Corrective action',quickLog:'Log temperature',quickChecks:'Do checklists',
backupDue:'Backup reminder: export your records so a lost device never loses your HACCP history.',backupNow:'Back up now',
opening:'Opening checks',closing:'Closing checks',cleaning:'Cleaning checks',staff:'Staff initials',who:'Who is logging?',
tempLog:'Temperature log',equipment:'Equipment',addEquipment:'Add equipment',eqName:'Equipment name',eqType:'Type',min:'Min °C',max:'Max °C',location:'Location',
value:'Temperature °C',note:'Note',add:'Add log',inRange:'In range',out:'OUT OF RANGE',history:'History',compliance:'In-range',logs:'Logs',alerts:'Alerts',
lastReading:'Last reading',noReading:'No reading yet',range:'Safe range',active:'Active',delete:'Delete',edit:'Edit',save:'Save',cancel:'Cancel',
actionPrompt:'Out of range! Choose the corrective action you took:',actions:['Moved food to a working fridge','Adjusted thermostat, re-check in 30 min','Called technician','Discarded affected food','Reheated to ≥75°C','Other (see note)'],
dishName:'Dish name',price:'Price',desc:'Description (optional)',allergens:'Contains (tap allergens)',addDish:'Add dish',matrix:'Allergen matrix',printMatrix:'Print A4 matrix',
labels:'Label designer',labelDish:'Dish',prepDate:'Prep date',useByDays:'Use within (days)',copies:'Copies',storage:'Storage note',useBy:'Use by',prepared:'Prepared',printLabels:'Print labels',print:'Print',
qrTitle:'Customer QR allergen menu',qrSub:'The menu is encoded inside the link itself — no account, no server. Print the table tent or share the link.',copy:'Copy menu link',copied:'Link copied',share:'Share',
scanMe:'Scan for allergen menu',avoid:'Hide dishes containing:',contains:'Contains',none:'No listed allergens',customerMenu:'Allergen menu',back:'Open SafePlate',
weekly:'Weekly compliance report',weekLogs:'Temp logs (7 days)',weekChecks:'Avg checklist completion',day:'Day',checksCol:'Checks',
exportTitle:'Inspection pack & backup',exportSub:'Print a summary for an inspector, or export/import all records as JSON for backup.',download:'Download backup JSON',import:'Import JSON',printPack:'Print inspection pack',lastBackup:'Last backup',never:'never',
profile:'Business profile',bizName:'Business name',address:'Address',phone:'Phone',owner:'Owner / manager',logoText:'Logo text (initials)',staffList:'Staff initials (comma separated)',
mode:'Mode',demoMode:'Demo data',myBusiness:'My business',resetDemo:'Reset demo data',startFresh:'Start fresh (clear all)',confirmFresh:'Clear ALL records and start your real business? Export a backup first if unsure.',
disclaimer:'SafePlate helps you keep HACCP-style records. It is not certification, inspection, or legal advice. Always follow your local Ministry of Health / municipal requirements and verify allergen information for every dish.',
saved:'Saved on this device',fridge:'Fridge',freezer:'Freezer',hot:'Hot holding',coldDisplay:'Cold display',custom:'Custom',date:'Date',time:'Time',status:'Status',open:'Open',
credit:'Developed by Razan Jaber',privacyCount:'Anonymous visit counting only — how many times SafePlate or a customer QR menu was opened. No cookies, no name, no business records ever leave this device for counting.',about:'About SafePlate',setupTitle:'Set up your business',setupSub:'Two minutes now saves paper every day. You can change everything later in Settings.',finish:'Start using SafePlate'},
ar:{tag:'عدة HACCP والحساسية',home:'الرئيسية',temps:'الحرارة',checks:'الفحوصات',dishes:'الأطباق',menu:'قائمة QR',more:'المزيد',reports:'التقارير',settings:'الإعدادات',
demoBanner:'وضع تجريبي — بيانات مقهى نموذجية. استكشف بحرية؛ ليست سجلاتك الحقيقية.',startMine:'ابدأ عملي',keepDemo:'متابعة الاستكشاف',
hello:'اليوم في',sub:'سجلات حرارة، فحوصات HACCP، جدول حساسية، ملصقات وقائمة QR للزبائن — سجلات احترافية على جهازك، دون إنترنت، بالعربية والعبرية والإنجليزية.',
kpiTemps:'أجهزة سُجلت اليوم',kpiChecks:'اكتمال قائمة الفحص',kpiAlerts:'تنبيهات مفتوحة',kpiWeek:'امتثال ٧ أيام',
overdue:'ما زال مطلوبًا اليوم',allDone:'كل شيء منجز اليوم 🎉',missingTemp:'لا سجل حرارة اليوم',checksLeft:'بنود فحص متبقية',
openAlerts:'تنبيهات مفتوحة — يلزم إجراء',resolve:'تحديد كمحلول',resolved:'حُلّ',actionTaken:'إجراء تصحيحي',quickLog:'تسجيل حرارة',quickChecks:'إجراء الفحوصات',
backupDue:'تذكير بالنسخ الاحتياطي: صدّر سجلاتك حتى لا يضيع تاريخ HACCP مع الجهاز.',backupNow:'انسخ الآن',
opening:'فحوصات الافتتاح',closing:'فحوصات الإغلاق',cleaning:'فحوصات التنظيف',staff:'أحرف الموظف',who:'من يسجل؟',
tempLog:'سجل درجات الحرارة',equipment:'المعدات',addEquipment:'إضافة جهاز',eqName:'اسم الجهاز',eqType:'النوع',min:'الحد الأدنى °C',max:'الحد الأقصى °C',location:'الموقع',
value:'الحرارة °C',note:'ملاحظة',add:'إضافة سجل',inRange:'ضمن النطاق',out:'خارج النطاق',history:'السجل',compliance:'ضمن النطاق',logs:'سجلات',alerts:'تنبيهات',
lastReading:'آخر قراءة',noReading:'لا قراءة بعد',range:'النطاق الآمن',active:'نشط',delete:'حذف',edit:'تعديل',save:'حفظ',cancel:'إلغاء',
actionPrompt:'خارج النطاق! اختر الإجراء التصحيحي الذي اتخذته:',actions:['نقل الطعام إلى ثلاجة تعمل','ضبط الحرارة وإعادة الفحص بعد ٣٠ دقيقة','الاتصال بالفني','التخلص من الطعام المتأثر','إعادة التسخين إلى ≥٧٥°C','أخرى (انظر الملاحظة)'],
dishName:'اسم الطبق',price:'السعر',desc:'الوصف (اختياري)',allergens:'يحتوي على (اضغط)',addDish:'إضافة طبق',matrix:'جدول الحساسية',printMatrix:'طباعة الجدول A4',
labels:'مصمم الملصقات',labelDish:'الطبق',prepDate:'تاريخ التحضير',useByDays:'يُستخدم خلال (أيام)',copies:'النسخ',storage:'ملاحظة التخزين',useBy:'يُستخدم قبل',prepared:'حُضّر',printLabels:'طباعة الملصقات',print:'طباعة',
qrTitle:'قائمة حساسية للزبائن QR',qrSub:'القائمة مشفرة داخل الرابط نفسه — بدون حساب وبدون خادم. اطبع بطاقة الطاولة أو شارك الرابط.',copy:'نسخ رابط القائمة',copied:'نُسخ الرابط',share:'مشاركة',
scanMe:'امسح لقائمة الحساسية',avoid:'إخفاء الأطباق التي تحتوي:',contains:'يحتوي على',none:'لا مسببات مذكورة',customerMenu:'قائمة الحساسية',back:'فتح SafePlate',
weekly:'تقرير الامتثال الأسبوعي',weekLogs:'سجلات الحرارة (٧ أيام)',weekChecks:'متوسط اكتمال الفحوصات',day:'اليوم',checksCol:'الفحوصات',
exportTitle:'ملف التفتيش والنسخ الاحتياطي',exportSub:'اطبع ملخصًا للمفتش، أو صدّر/استورد كل السجلات JSON للنسخ الاحتياطي.',download:'تنزيل نسخة JSON',import:'استيراد JSON',printPack:'طباعة ملف التفتيش',lastBackup:'آخر نسخة احتياطية',never:'أبدًا',
profile:'ملف العمل',bizName:'اسم المحل',address:'العنوان',phone:'الهاتف',owner:'المالك / المدير',logoText:'نص الشعار (أحرف)',staffList:'أحرف الموظفين (مفصولة بفواصل)',
mode:'الوضع',demoMode:'بيانات تجريبية',myBusiness:'عملي',resetDemo:'إعادة البيانات التجريبية',startFresh:'بداية جديدة (مسح الكل)',confirmFresh:'مسح كل السجلات وبدء عملك الحقيقي؟ صدّر نسخة احتياطية أولًا إن لم تكن متأكدًا.',
disclaimer:'يساعدك SafePlate على حفظ سجلات بأسلوب HACCP. ليس شهادة أو تفتيشًا أو استشارة قانونية. اتبع دائمًا متطلبات وزارة الصحة والبلدية وتحقق من معلومات الحساسية لكل طبق.',
saved:'حُفظ على هذا الجهاز',fridge:'ثلاجة',freezer:'مجمد',hot:'حفظ ساخن',coldDisplay:'عرض بارد',custom:'مخصص',date:'التاريخ',time:'الوقت',status:'الحالة',open:'مفتوح',
credit:'طوّرته رزان جبر',privacyCount:'عدّ زيارات مجهول فقط — كم مرة فُتح SafePlate أو قائمة QR للزبائن. بلا كوكيز، بلا اسم، وسجلات عملك لا تغادر هذا الجهاز أبدًا من أجل العدّ.',about:'حول SafePlate',setupTitle:'إعداد عملك',setupSub:'دقيقتان الآن توفران الورق كل يوم. يمكنك تغيير كل شيء لاحقًا في الإعدادات.',finish:'ابدأ استخدام SafePlate'},
he:{tag:'ערכת HACCP ואלרגנים',home:'בית',temps:'טמפרטורות',checks:'בדיקות',dishes:'מנות',menu:'תפריט QR',more:'עוד',reports:'דוחות',settings:'הגדרות',
demoBanner:'מצב דמו — נתוני בית קפה לדוגמה. אפשר לחקור בחופשיות; אלה לא הרשומות האמיתיות שלכם.',startMine:'התחלת העסק שלי',keepDemo:'המשך חקירה',
hello:'היום ב',sub:'יומני טמפרטורה, בדיקות HACCP, מטריצת אלרגנים, תוויות ותפריט QR ללקוחות — רשומות מקצועיות במכשיר, אופליין, בערבית, עברית ואנגלית.',
kpiTemps:'מכשירים שנרשמו היום',kpiChecks:'השלמת רשימת בדיקות',kpiAlerts:'חריגות פתוחות',kpiWeek:'עמידה 7 ימים',
overdue:'עוד נותר היום',allDone:'הכול הושלם להיום 🎉',missingTemp:'לא נרשמה טמפרטורה היום',checksLeft:'סעיפי בדיקה נותרו',
openAlerts:'חריגות פתוחות — נדרשת פעולה',resolve:'סימון כטופל',resolved:'טופל',actionTaken:'פעולה מתקנת',quickLog:'רישום טמפרטורה',quickChecks:'ביצוע בדיקות',
backupDue:'תזכורת גיבוי: ייצאו את הרשומות כדי שמכשיר אבוד לא ימחק את היסטוריית ה-HACCP.',backupNow:'גיבוי עכשיו',
opening:'בדיקות פתיחה',closing:'בדיקות סגירה',cleaning:'בדיקות ניקיון',staff:'ראשי תיבות צוות',who:'מי רושם?',
tempLog:'יומן טמפרטורות',equipment:'ציוד',addEquipment:'הוספת מכשיר',eqName:'שם המכשיר',eqType:'סוג',min:'מינימום °C',max:'מקסימום °C',location:'מיקום',
value:'טמפרטורה °C',note:'הערה',add:'הוספת רישום',inRange:'בתחום',out:'מחוץ לתחום',history:'היסטוריה',compliance:'בתחום',logs:'רישומים',alerts:'חריגות',
lastReading:'קריאה אחרונה',noReading:'אין קריאה עדיין',range:'תחום בטוח',active:'פעיל',delete:'מחיקה',edit:'עריכה',save:'שמירה',cancel:'ביטול',
actionPrompt:'מחוץ לתחום! בחרו את הפעולה המתקנת שבוצעה:',actions:['העברת מזון למקרר תקין','כוונון תרמוסטט ובדיקה חוזרת בעוד 30 דקות','קריאה לטכנאי','סילוק המזון שנפגע','חימום חוזר ל-≥75°C','אחר (ראו הערה)'],
dishName:'שם המנה',price:'מחיר',desc:'תיאור (רשות)',allergens:'מכיל (לחצו על אלרגנים)',addDish:'הוספת מנה',matrix:'מטריצת אלרגנים',printMatrix:'הדפסת מטריצה A4',
labels:'מעצב תוויות',labelDish:'מנה',prepDate:'תאריך הכנה',useByDays:'שימוש תוך (ימים)',copies:'עותקים',storage:'הערת אחסון',useBy:'לשימוש עד',prepared:'הוכן',printLabels:'הדפסת תוויות',print:'הדפסה',
qrTitle:'תפריט אלרגנים ללקוחות QR',qrSub:'התפריט מקודד בתוך הקישור עצמו — בלי חשבון ובלי שרת. הדפיסו מעמד שולחן או שתפו קישור.',copy:'העתקת קישור תפריט',copied:'הקישור הועתק',share:'שיתוף',
scanMe:'סרקו לתפריט אלרגנים',avoid:'הסתרת מנות המכילות:',contains:'מכיל',none:'אין אלרגנים רשומים',customerMenu:'תפריט אלרגנים',back:'פתיחת SafePlate',
weekly:'דוח עמידה שבועי',weekLogs:'רישומי טמפרטורה (7 ימים)',weekChecks:'ממוצע השלמת בדיקות',day:'יום',checksCol:'בדיקות',
exportTitle:'תיק ביקורת וגיבוי',exportSub:'הדפיסו סיכום למבקר, או ייצאו/ייבאו את כל הרשומות כ-JSON לגיבוי.',download:'הורדת גיבוי JSON',import:'ייבוא JSON',printPack:'הדפסת תיק ביקורת',lastBackup:'גיבוי אחרון',never:'מעולם לא',
profile:'פרופיל העסק',bizName:'שם העסק',address:'כתובת',phone:'טלפון',owner:'בעלים / מנהל',logoText:'טקסט לוגו (ראשי תיבות)',staffList:'ראשי תיבות צוות (מופרדים בפסיקים)',
mode:'מצב',demoMode:'נתוני דמו',myBusiness:'העסק שלי',resetDemo:'איפוס נתוני דמו',startFresh:'התחלה מחדש (מחיקת הכול)',confirmFresh:'למחוק את כל הרשומות ולהתחיל את העסק האמיתי? ייצאו גיבוי קודם אם אינכם בטוחים.',
disclaimer:'SafePlate עוזר לשמור רשומות בסגנון HACCP. זו אינה הסמכה, ביקורת או ייעוץ משפטי. פעלו תמיד לפי דרישות משרד הבריאות והרשות המקומית ואמתו מידע אלרגנים לכל מנה.',
saved:'נשמר במכשיר זה',fridge:'מקרר',freezer:'מקפיא',hot:'החזקה חמה',coldDisplay:'תצוגה קרה',custom:'מותאם',date:'תאריך',time:'שעה',status:'סטטוס',open:'פתוח',
credit:'פותח על ידי רזאן ג׳בר',privacyCount:'ספירת ביקורים אנונימית בלבד — כמה פעמים נפתח SafePlate או תפריט QR ללקוחות. בלי עוגיות, בלי שם, ורשומות העסק לעולם לא עוזבות את המכשיר הזה בשביל הספירה.',about:'אודות SafePlate',setupTitle:'הגדרת העסק',setupSub:'שתי דקות עכשיו חוסכות נייר בכל יום. אפשר לשנות הכול אחר כך בהגדרות.',finish:'התחלת שימוש ב-SafePlate'}};
var X={
en:{tip:'Food-safety tip of the day',streak:'Checklist streak',daysStreak:'full days in a row',points:'points',level:'Level',trend14:'Last 14 days',trendSub:'Bars = temperature compliance · dot = checklist %',expiry:'Expiry tracker',expirySub:'Opened ingredients & prep — never serve past use-by.',itemName:'Item (e.g. opened milk)',opened:'Opened / prepared',useWithin:'Use within (days)',addItem:'Add item',expired:'EXPIRED',useToday:'Use today',daysLeft:'days left',used:'Used up',markUsed:'Mark used',noExpiry:'Nothing tracked yet — add your first opened ingredient 🥛',logbook:'Logbook',logbookSub:'Deliveries, pest control, deep cleaning, staff training, incidents.',entryType:'Type',delivery:'Supplier delivery',pest:'Pest control',cleaningLog:'Deep cleaning',training:'Staff training',incident:'Incident',title:'Title',everyDays:'Repeat every (days, 0 = once)',addEntry:'Add entry',nextDue:'Next due',overdueBy:'overdue',noLog:'No entries yet 📒',posters:'Printable posters',posterHand:'Wash hands — 20 seconds, soap, before touching food',posterAllergen:'Allergies? Ask us — we will show you the listed allergens in every dish.',printPosters:'Print posters',dark:'Dark mode',tourTitle:'Welcome to SafePlate 👋',tourSteps:['🌡️ Temps: tap an equipment card, use the big − / + buttons, save. Out of range? Pick the corrective action.','✅ Checks: tick opening, cleaning and closing lists. Full days build your streak 🔥','🍽️ Dishes + QR: add dishes with allergens, print labels and the customer QR menu.'],next:'Next',skip:'Skip',doneTour:'Start',replayTour:'Replay welcome tour',searchDishes:'Search dishes…',noDishes:'No dishes match — try another search 🔍',favorites:'Favorites',favOnly:'★ Favorites only',quickTap:'Quick-log: tap a card, adjust with − / +, save',photo:'Photo of thermometer (optional)',photoHint:'Stored small, only on this device',emptyDishes:'No dishes yet — add your first dish above 🍽️',celebrate:'Section complete — nice work! 🎉',expiringSoon:'Expiring soon',seeExpiry:'Open expiry tracker',allLevels:['Starter','Careful','Pro','Records-ready','Food-safety star']},
ar:{tip:'نصيحة سلامة غذاء اليوم',streak:'سلسلة الفحوصات',daysStreak:'أيام كاملة متتالية',points:'نقطة',level:'المستوى',trend14:'آخر ١٤ يومًا',trendSub:'الأعمدة = امتثال الحرارة · النقطة = نسبة الفحوصات',expiry:'متتبع الانتهاء',expirySub:'مكونات مفتوحة وتحضيرات — لا تقدّم بعد تاريخ الانتهاء.',itemName:'المادة (مثل حليب مفتوح)',opened:'فُتح / حُضّر',useWithin:'يُستخدم خلال (أيام)',addItem:'إضافة مادة',expired:'منتهي',useToday:'استخدم اليوم',daysLeft:'أيام متبقية',used:'استُخدم',markUsed:'تحديد كمستخدم',noExpiry:'لا شيء بعد — أضف أول مادة مفتوحة 🥛',logbook:'سجل الأحداث',logbookSub:'توصيلات، مكافحة آفات، تنظيف عميق، تدريب موظفين، حوادث.',entryType:'النوع',delivery:'توصيلة مورد',pest:'مكافحة آفات',cleaningLog:'تنظيف عميق',training:'تدريب موظفين',incident:'حادث',title:'العنوان',everyDays:'تكرار كل (أيام، ٠ = مرة واحدة)',addEntry:'إضافة سجل',nextDue:'الموعد التالي',overdueBy:'متأخر',noLog:'لا سجلات بعد 📒',posters:'ملصقات للطباعة',posterHand:'اغسل يديك — ٢٠ ثانية بالصابون قبل لمس الطعام',posterAllergen:'عندك حساسية؟ اسألنا — سنريك بالضبط ما في كل طبق.',printPosters:'طباعة الملصقات',dark:'الوضع الليلي',tourTitle:'أهلًا بك في SafePlate 👋',tourSteps:['🌡️ الحرارة: اضغط بطاقة جهاز، استخدم أزرار − / + الكبيرة، واحفظ. خارج النطاق؟ اختر الإجراء التصحيحي.','✅ الفحوصات: علّم قوائم الافتتاح والتنظيف والإغلاق. الأيام الكاملة تبني سلسلتك 🔥','🍽️ الأطباق وQR: أضف أطباقًا مع الحساسية واطبع الملصقات وقائمة الزبائن.'],next:'التالي',skip:'تخطي',doneTour:'ابدأ',replayTour:'إعادة الجولة الترحيبية',searchDishes:'ابحث عن طبق…',noDishes:'لا أطباق مطابقة — جرّب بحثًا آخر 🔍',favorites:'المفضلة',favOnly:'★ المفضلة فقط',quickTap:'تسجيل سريع: اضغط بطاقة، عدّل بـ − / +، واحفظ',photo:'صورة مقياس الحرارة (اختياري)',photoHint:'تُحفظ صغيرة، على هذا الجهاز فقط',emptyDishes:'لا أطباق بعد — أضف أول طبق أعلاه 🍽️',celebrate:'اكتمل القسم — أحسنت! 🎉',expiringSoon:'ينتهي قريبًا',seeExpiry:'فتح متتبع الانتهاء',allLevels:['مبتدئ','حذر','محترف','جاهز للتفتيش','نجم سلامة الغذاء']},
he:{tip:'טיפ בטיחות מזון של היום',streak:'רצף בדיקות',daysStreak:'ימים מלאים ברצף',points:'נקודות',level:'רמה',trend14:'14 הימים האחרונים',trendSub:'עמודות = עמידת טמפרטורה · נקודה = % בדיקות',expiry:'מעקב תפוגה',expirySub:'מרכיבים פתוחים והכנות — לא מגישים אחרי תפוגה.',itemName:'פריט (למשל חלב פתוח)',opened:'נפתח / הוכן',useWithin:'שימוש תוך (ימים)',addItem:'הוספת פריט',expired:'פג תוקף',useToday:'לשימוש היום',daysLeft:'ימים נותרו',used:'נגמר',markUsed:'סימון כנגמר',noExpiry:'אין מעקב עדיין — הוסיפו מרכיב פתוח ראשון 🥛',logbook:'יומן אירועים',logbookSub:'משלוחים, הדברה, ניקיון עמוק, הדרכת צוות, אירועים.',entryType:'סוג',delivery:'משלוח ספק',pest:'הדברה',cleaningLog:'ניקיון עמוק',training:'הדרכת צוות',incident:'אירוע',title:'כותרת',everyDays:'חזרה כל (ימים, 0 = פעם אחת)',addEntry:'הוספת רישום',nextDue:'מועד הבא',overdueBy:'באיחור',noLog:'אין רישומים עדיין 📒',posters:'כרזות להדפסה',posterHand:'שטפו ידיים — 20 שניות עם סבון לפני נגיעה במזון',posterAllergen:'אלרגיה? שאלו אותנו — נראה בדיוק מה יש בכל מנה.',printPosters:'הדפסת כרזות',dark:'מצב כהה',tourTitle:'ברוכים הבאים ל-SafePlate 👋',tourSteps:['🌡️ טמפרטורות: לחצו על כרטיס מכשיר, כוונו עם − / + הגדולים ושמרו. מחוץ לתחום? בחרו פעולה מתקנת.','✅ בדיקות: סמנו פתיחה, ניקיון וסגירה. ימים מלאים בונים רצף 🔥','🍽️ מנות ו-QR: הוסיפו מנות עם אלרגנים, הדפיסו תוויות ותפריט לקוחות.'],next:'הבא',skip:'דילוג',doneTour:'התחלה',replayTour:'סיור היכרות מחדש',searchDishes:'חיפוש מנות…',noDishes:'אין מנות תואמות — נסו חיפוש אחר 🔍',favorites:'מועדפים',favOnly:'★ מועדפים בלבד',quickTap:'רישום מהיר: לחצו כרטיס, כוונו עם − / +, שמרו',photo:'תמונת מדחום (רשות)',photoHint:'נשמרת קטנה, רק במכשיר זה',emptyDishes:'אין מנות עדיין — הוסיפו מנה ראשונה למעלה 🍽️',celebrate:'הסעיף הושלם — כל הכבוד! 🎉',expiringSoon:'פג בקרוב',seeExpiry:'פתיחת מעקב תפוגה',allLevels:['מתחיל','זהיר','מקצוען','מוכן לביקורת','כוכב בטיחות מזון']}};
['en','ar','he'].forEach(function(l){Object.keys(X[l]).forEach(function(k){I[l][k]=X[l][k];});});
var F={
en:{saffy:'Saffy',saffyHi:'Hi! I’m Saffy, your food-safety buddy 🍽️ Tap me for a tip!',saffyAlert:'Careful! An open alert needs action ⚠️',saffyTodo:'A few things left today — you’ve got this!',saffyDone:'Everything done today. Star work! 🎉',saffyMenu:'Check allergens before you order — ask us anything!',play:'Play & train',playSub:'60-second training games for the whole team. Earn points & badges!',gameAllergen:'Allergen Match',gameAllergenSub:'Which allergen is in this dish?',gameQuiz:'Temperature Quiz',gameQuizSub:'In range, or danger?',gameHazard:'Spot the Hazard',gameHazardSub:'Find 5 kitchen hazards',round:'Round',score:'Score',correct:'Correct! 🎉',wrong:'Not quite —',nextRound:'Next',finishGame:'See result',playAgain:'Play again',backHome:'Back home',youWon:'You won! 🏆',goodTry:'Good training! 💪',pointsEarned:'points earned',inRangeQ:'✓ In range',outQ:'⚠️ Out of range',hazardFound:'hazards found',hazardTap:'Tap every hazard you can spot in this kitchen:',safeItem:'That one is safe ✓',badges:'Badge shelf',badgesSub:'Earn them all — tap a locked badge for its mission',locked:'Locked',mission:'Mission',challenge:'Daily challenge',challengeDone:'Challenge complete! +15 ⭐',doChallenge:'Mark done +15 ⭐',levelUp:'Level up!',newBadge:'New badge!',sound:'Sound effects',shareCard:'Share my Food-Safety Star card',cardTitle:'Food-Safety Star',swipeHint:'Swipe ← → to switch tabs',showing:'Showing',dishesWord:'dishes',clearFilter:'Clear filters',toNext:'to next level',maxLevel:'Max level — legend! 🏆',tapSaffy:'Tap Saffy for a tip'},
ar:{saffy:'صافي',saffyHi:'مرحبًا! أنا صافي، رفيقك في سلامة الغذاء 🍽️ اضغط عليّ لنصيحة!',saffyAlert:'انتبه! تنبيه مفتوح يحتاج إجراء ⚠️',saffyTodo:'بقيت أشياء قليلة اليوم — أنت قدّها!',saffyDone:'كل شيء منجز اليوم. عمل نجوم! 🎉',saffyMenu:'افحص الحساسية قبل الطلب — اسألنا أي شيء!',play:'العب وتدرّب',playSub:'ألعاب تدريب ٦٠ ثانية لكل الفريق. اجمع نقاطًا وشارات!',gameAllergen:'مطابقة الحساسية',gameAllergenSub:'أي مسبب حساسية في هذا الطبق؟',gameQuiz:'مسابقة الحرارة',gameQuizSub:'ضمن النطاق أم خطر؟',gameHazard:'اصطد الخطر',gameHazardSub:'اعثر على ٥ مخاطر في المطبخ',round:'الجولة',score:'النتيجة',correct:'صحيح! 🎉',wrong:'ليس تمامًا —',nextRound:'التالي',finishGame:'النتيجة',playAgain:'العب مجددًا',backHome:'عودة للرئيسية',youWon:'فزت! 🏆',goodTry:'تدريب جيد! 💪',pointsEarned:'نقطة مكتسبة',inRangeQ:'✓ ضمن النطاق',outQ:'⚠️ خارج النطاق',hazardFound:'مخاطر وُجدت',hazardTap:'اضغط كل خطر تراه في هذا المطبخ:',safeItem:'هذا آمن ✓',badges:'رف الشارات',badgesSub:'اجمعها كلها — اضغط شارة مقفلة لمهمتها',locked:'مقفلة',mission:'المهمة',challenge:'تحدي اليوم',challengeDone:'اكتمل التحدي! +١٥ ⭐',doChallenge:'أنجزته +١٥ ⭐',levelUp:'مستوى جديد!',newBadge:'شارة جديدة!',sound:'المؤثرات الصوتية',shareCard:'شارك بطاقة نجم سلامة الغذاء',cardTitle:'نجم سلامة الغذاء',swipeHint:'اسحب ← → لتبديل التبويبات',showing:'يُعرض',dishesWord:'أطباق',clearFilter:'مسح الفلاتر',toNext:'للمستوى التالي',maxLevel:'أعلى مستوى — أسطورة! 🏆',tapSaffy:'اضغط صافي لنصيحة'},
he:{saffy:'סאפי',saffyHi:'שלום! אני סאפי, חבר בטיחות המזון שלכם 🍽️ לחצו עלי לטיפ!',saffyAlert:'זהירות! חריגה פתוחה דורשת פעולה ⚠️',saffyTodo:'נותרו כמה דברים היום — אתם יכולים!',saffyDone:'הכול הושלם היום. עבודת כוכבים! 🎉',saffyMenu:'בדקו אלרגנים לפני הזמנה — שאלו אותנו הכול!',play:'משחק והדרכה',playSub:'משחקי הדרכה של 60 שניות לכל הצוות. צברו נקודות ותגים!',gameAllergen:'התאמת אלרגנים',gameAllergenSub:'איזה אלרגן יש במנה הזו?',gameQuiz:'חידון טמפרטורה',gameQuizSub:'בתחום או סכנה?',gameHazard:'צייד הסכנות',gameHazardSub:'מצאו 5 סכנות במטבח',round:'סיבוב',score:'ניקוד',correct:'נכון! 🎉',wrong:'לא בדיוק —',nextRound:'הבא',finishGame:'לתוצאה',playAgain:'שחקו שוב',backHome:'חזרה לבית',youWon:'ניצחתם! 🏆',goodTry:'הדרכה טובה! 💪',pointsEarned:'נקודות נצברו',inRangeQ:'✓ בתחום',outQ:'⚠️ מחוץ לתחום',hazardFound:'סכנות נמצאו',hazardTap:'לחצו על כל סכנה במטבח הזה:',safeItem:'זה בטוח ✓',badges:'מדף התגים',badgesSub:'אספו את כולם — לחצו על תג נעול למשימה',locked:'נעול',mission:'משימה',challenge:'אתגר יומי',challengeDone:'האתגר הושלם! +15 ⭐',doChallenge:'בוצע +15 ⭐',levelUp:'עליתם רמה!',newBadge:'תג חדש!',sound:'אפקטי קול',shareCard:'שיתוף כרטיס כוכב בטיחות המזון',cardTitle:'כוכב בטיחות מזון',swipeHint:'החליקו ← → להחלפת לשוניות',showing:'מוצגות',dishesWord:'מנות',clearFilter:'ניקוי מסננים',toNext:'לרמה הבאה',maxLevel:'רמה מרבית — אגדה! 🏆',tapSaffy:'לחצו על סאפי לטיפ'}};
['en','ar','he'].forEach(function(l){Object.keys(F[l]).forEach(function(k){I[l][k]=F[l][k];});});
var N={
en:{finder:'Find anything',finderSub:'Everything in SafePlate in one place — search in English, Arabic or Hebrew, tap, and you are there. No hunting through tabs.',searchAll:'Search features, dishes, fridges… e.g. labels, ثلاجة, גיבוי',allFeatures:'All features',noResults:'Nothing matches — try another word 🔍',results:'results',language:'Language',appearance:'Appearance & sound',grpDaily:'Every day',grpFood:'Food & customers',grpFun:'Fun & training',grpReports:'Reports & records',grpSettings:'Settings',alertsTitle:'Open alerts',trendTitle:'14-day trend',staffTitle:'Staff initials',openA11y:'Accessibility options',finderBtn:'Search SafePlate',settingsBtn:'Open settings',settingsBtnClose:'Close settings'},
ar:{finder:'ابحث عن أي شيء',finderSub:'كل شيء في SafePlate في مكان واحد — ابحث بالعربية أو العبرية أو الإنجليزية، اضغط، وتصل فورًا. بدون تدوير بين التبويبات.',searchAll:'ابحث عن ميزة أو طبق أو ثلاجة… مثل: ملصقات، labels, גיבוי',allFeatures:'كل الميزات',noResults:'لا نتائج — جرّب كلمة أخرى 🔍',results:'نتيجة',language:'اللغة',appearance:'المظهر والصوت',grpDaily:'كل يوم',grpFood:'الطعام والزبائن',grpFun:'لعب وتدريب',grpReports:'تقارير وسجلات',grpSettings:'الإعدادات',alertsTitle:'تنبيهات مفتوحة',trendTitle:'اتجاه ١٤ يومًا',staffTitle:'أحرف الموظفين',openA11y:'خيارات إمكانية الوصول',finderBtn:'ابحث في SafePlate',settingsBtn:'فتح الإعدادات',settingsBtnClose:'إغلاق الإعدادات'},
he:{finder:'חיפוש הכול',finderSub:'כל SafePlate במקום אחד — חפשו בעברית, ערבית או אנגלית, לחצו, והגעתם. בלי לחפש בין לשוניות.',searchAll:'חיפוש תכונה, מנה או מקרר… למשל: תוויות, labels, ثلاجة',allFeatures:'כל התכונות',noResults:'אין תוצאות — נסו מילה אחרת 🔍',results:'תוצאות',language:'שפה',appearance:'מראה וצליל',grpDaily:'כל יום',grpFood:'מזון ולקוחות',grpFun:'משחק והדרכה',grpReports:'דוחות ורשומות',grpSettings:'הגדרות',alertsTitle:'חריגות פתוחות',trendTitle:'מגמת 14 ימים',staffTitle:'ראשי תיבות צוות',openA11y:'אפשרויות נגישות',finderBtn:'חיפוש ב-SafePlate',settingsBtn:'פתיחת הגדרות',settingsBtnClose:'סגירת הגדרות'}};
['en','ar','he'].forEach(function(l){Object.keys(N[l]).forEach(function(k){I[l][k]=N[l][k];});});
var Q={
en:{switchTool:'Switch tool',switchSub:'Tap any tool — no need to go Home first. Recent and pinned tools are at the top.',switchBtn:'Switch tool: open any tool without going Home',switchShort:'Tools'},
ar:{switchTool:'بدّل الأداة',switchSub:'اضغط أي أداة — بدون رجوع للرئيسية. الأدوات الأخيرة والمثبتة في الأعلى.',switchBtn:'بدّل الأداة: افتح أي أداة بدون رجوع للرئيسية',switchShort:'أدوات'},
he:{switchTool:'החלפת כלי',switchSub:'לחצו על כל כלי — בלי לחזור לבית. כלים אחרונים ונעוצים למעלה.',switchBtn:'החלפת כלי: פתיחת כל כלי בלי לחזור לבית',switchShort:'כלים'}};
['en','ar','he'].forEach(function(l){Object.keys(Q[l]).forEach(function(k){I[l][k]=Q[l][k];});});

var A11Y={
en:{title:'Accessibility',text:'Larger text',contrast:'High contrast',motion:'Reduce motion',dyslexia:'Dyslexia-friendly spacing',targets:'Bigger touch targets',focus:'Strong focus highlight',read:'Read this screen aloud',stop:'Stop reading',close:'Close',normal:'Normal',large:'Large',xlarge:'Extra large',open:'Open accessibility options'},
ar:{title:'إمكانية الوصول',text:'نص أكبر',contrast:'تباين عالٍ',motion:'تقليل الحركة',dyslexia:'تباعد مناسب لعسر القراءة',targets:'أزرار لمس أكبر',focus:'إبراز تركيز قوي',read:'اقرأ هذه الشاشة بصوت عالٍ',stop:'إيقاف القراءة',close:'إغلاق',normal:'عادي',large:'كبير',xlarge:'كبير جدًا',open:'فتح خيارات إمكانية الوصول'},
he:{title:'נגישות',text:'טקסט גדול יותר',contrast:'ניגודיות גבוהה',motion:'הפחתת תנועה',dyslexia:'ריווח ידידותי לדיסלקציה',targets:'מטרות מגע גדולות',focus:'הדגשת מיקוד חזקה',read:'קריאת המסך בקול',stop:'עצירת קריאה',close:'סגירה',normal:'רגיל',large:'גדול',xlarge:'גדול מאוד',open:'פתיחת אפשרויות נגישות'}};
var V29={
en:{hubSub:'Language, appearance, Saffy, help, accessibility, business and backup — everything in one place.',langAppearance:'Language & appearance',saffyHelp:'Saffy, help & accessibility',businessData:'Business & data',attention:'Needs attention',settingsJump:'Settings sections'},
ar:{hubSub:'اللغة والمظهر وصافي والمساعدة وإمكانية الوصول والعمل والنسخ الاحتياطي — كل شيء في مكان واحد.',langAppearance:'اللغة والمظهر',saffyHelp:'صافي والمساعدة وإمكانية الوصول',businessData:'العمل والبيانات',attention:'يحتاج انتباه',settingsJump:'أقسام الإعدادات'},
he:{hubSub:'שפה, מראה, סאפי, עזרה, נגישות, עסק וגיבוי — הכול במקום אחד.',langAppearance:'שפה ומראה',saffyHelp:'סאפי, עזרה ונגישות',businessData:'עסק ונתונים',attention:'דורש תשומת לב',settingsJump:'מקטעי הגדרות'}};
['en','ar','he'].forEach(function(l){Object.keys(V29[l]).forEach(function(k){I[l][k]=V29[l][k];});});
function a11y(){if(!state.settings.a11y||typeof state.settings.a11y!=='object')state.settings.a11y={};return state.settings.a11y;}
function applyA11y(){
  var a=a11y(),b=document.body;if(!b||!b.classList)return;
  var map={'a11y-contrast':a.contrast,'a11y-motion':a.motion,'a11y-dyslexia':a.dyslexia,'a11y-targets':a.targets,'a11y-focus':a.focus,'dark':state.settings.dark};
  Object.keys(map).forEach(function(k){if(map[k])b.classList.add(k);else b.classList.remove(k);});
  if(document.documentElement.style)document.documentElement.style.fontSize=a.text===2?'20px':a.text===1?'18px':'';
}
var a11yOpen=false;
function a11yControlsHtml(){
  var L=A11Y[state.lang]||A11Y.en,a=a11y();
  var tog=function(key,label){return '<button class="a11y-row" data-a11y="'+key+'" aria-pressed="'+(!!a[key])+'"><span>'+label+'</span><span class="a11y-state">'+(a[key]?'✓ ON':'○ OFF')+'</span></button>';};
  return '<div class="a11y-row"><span>'+L.text+'</span><span class="row" style="gap:4px">'+
  [[0,L.normal],[1,L.large],[2,L.xlarge]].map(function(o){return '<button class="pill '+((a.text||0)===o[0]?'on':'')+'" data-a11y-text="'+o[0]+'" aria-pressed="'+((a.text||0)===o[0])+'">'+o[1]+'</button>';}).join('')+'</span></div>'+
  tog('contrast',L.contrast)+tog('motion',L.motion)+tog('dyslexia',L.dyslexia)+tog('targets',L.targets)+tog('focus',L.focus)+
  '<p><button class="btn" id="a11y-read" style="width:100%">🔊 '+L.read+'</button></p>'+
  '<p><button class="btn secondary" id="a11y-stop" style="width:100%">⏹ '+L.stop+'</button></p>';
}
function a11yHtml(){
  // v29: in the main app accessibility lives inside Settings (one hub, no
  // floating button). Customer menu / setup have no Settings, so they keep
  // the ♿ button + panel.
  var L=A11Y[state.lang]||A11Y.en;
  return '<button id="a11y-fab" aria-label="'+L.open+'" aria-expanded="'+a11yOpen+'" title="'+L.title+'">♿</button>'+
  (a11yOpen?'<div class="a11y-panel" role="dialog" aria-label="'+L.title+'"><div class="row" style="justify-content:space-between"><h2>♿ '+L.title+'</h2><button class="btn secondary small" id="a11y-close" aria-label="'+L.close+'">✕</button></div>'+
  a11yControlsHtml()+'</div>':'');
}
function uid(){return 'id'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function nowTime(){return new Date().toTimeString().slice(0,5);}
// Clearly fictional demo business (v8): not a real café, in all three languages.
// The legacy pre-v8 demo name is matched without spelling it out, so it never
// appears in the shipped app again; any stored legacy demo profile is
// force-migrated in normalize(), whatever mode it was saved in.
var DEMO_NAMES={en:'Demo Café — Sample Kitchen',ar:'مقهى تجريبي — مطبخ نموذجي',he:'בית קפה לדוגמה — מטבח לדוגמה'};
var DEMO_ADDRESSES={en:'Demo address — not a real business',ar:'عنوان تجريبي — ليس محلًا حقيقيًا',he:'כתובת לדוגמה — לא עסק אמיתי'};
var DEMO_OWNERS={en:'Demo Owner',ar:'مالك تجريبي',he:'בעלים לדוגמה'};
var LEGACY_DEMO_RE=new RegExp('car'+'mel','i');
function isDemoName(name){
  if(typeof name!=='string')return false;
  if(LEGACY_DEMO_RE.test(name))return true;
  return Object.keys(DEMO_NAMES).some(function(k){return DEMO_NAMES[k]===name;});
}
function isDemoValue(value,map){
  return typeof value==='string'&&Object.keys(map).some(function(k){return map[k]===value;});
}
function sample(){
  var today=todayStr(), yest=C.addDays(today,-1);
  return {version:2,mode:'demo',lang:'en',
  profile:{name:DEMO_NAMES.en,address:DEMO_ADDRESSES.en,phone:'04-000-0000',owner:DEMO_OWNERS.en,logoText:'🧪'},
  equipment:[
    {id:'eq-fridge',name:'Main fridge',type:'fridge',min:0,max:4,location:'Kitchen',active:true},
    {id:'eq-freezer',name:'Freezer',type:'freezer',min:-30,max:-18,location:'Storage',active:true},
    {id:'eq-hot',name:'Soup bain-marie',type:'hot',min:65,max:100,location:'Counter',active:true},
    {id:'eq-display',name:'Dessert display',type:'coldDisplay',min:0,max:4,location:'Front',active:true}],
  staff:['RJ','AM'],
  temps:[
    {id:uid(),date:yest,time:'08:00',equipmentId:'eq-fridge',unit:'Main fridge',type:'fridge',value:3.6,staff:'RJ',note:'',action:'',status:'ok'},
    {id:uid(),date:yest,time:'08:04',equipmentId:'eq-freezer',unit:'Freezer',type:'freezer',value:-19.8,staff:'RJ',note:'',action:'',status:'ok'},
    {id:uid(),date:today,time:'08:02',equipmentId:'eq-fridge',unit:'Main fridge',type:'fridge',value:3.8,staff:'AM',note:'',action:'',status:'ok'},
    {id:uid(),date:today,time:'12:30',equipmentId:'eq-hot',unit:'Soup bain-marie',type:'hot',value:68,staff:'AM',note:'',action:'',status:'ok'},
    {id:uid(),date:today,time:'13:00',equipmentId:'eq-display',unit:'Dessert display',type:'coldDisplay',value:9.2,staff:'AM',note:'Cakes moved, technician called',action:'Moved food to a working fridge',status:'open'}],
  checks:{},dishes:[
    {id:uid(),name:'Hummus + pita',price:'₪32',desc:'Chickpea, tahini, warm pita',allergens:['sesame','gluten'],diets:['halal','kosher','vegetarian','vegan'],flags:[],kosherType:'pareve',certStatus:'self',certifier:'',certExpiry:''},
    {id:uid(),name:'Shakshuka',price:'₪46',desc:'Eggs in spiced tomato',allergens:['eggs'],diets:['halal','kosher','vegetarian'],flags:[],kosherType:'pareve',certStatus:'self',certifier:'',certExpiry:''},
    {id:uid(),name:'Grilled fish + tahini',price:'₪78',desc:'',allergens:['fish','sesame'],diets:['halal','kosher'],flags:[],kosherType:'pareve',certStatus:'certified',certifier:'Demo certifier — sample only',certExpiry:C.addDays(today,90)},
    {id:uid(),name:'Cheese bourekas',price:'₪18',desc:'',allergens:['gluten','milk','eggs','sesame'],diets:['kosher','vegetarian'],flags:['dairy'],kosherType:'dairy',certStatus:'self',certifier:'',certExpiry:''},
    {id:uid(),name:'Garden salad',price:'₪38',desc:'',allergens:[],diets:['halal','kosher','vegetarian','vegan'],flags:[],kosherType:'pareve',certStatus:'self',certifier:'',certExpiry:''},
    {id:uid(),name:'Almond cake',price:'₪26',desc:'',allergens:['nuts','eggs','milk','gluten'],diets:['vegetarian'],flags:['dairy','gelatin'],kosherType:'dairy',certStatus:'none',certifier:'',certExpiry:''}],
  expiry:[
    {id:uid(),name:'Opened milk',opened:yest,days:3,used:false},
    {id:uid(),name:'Hummus prep tray',opened:today,days:2,used:false},
    {id:uid(),name:'Cream cheese',opened:C.addDays(today,-4),days:3,used:false}],
  logbook:[
    {id:uid(),type:'delivery',title:'Dairy delivery — checked temps OK',date:today,everyDays:0,note:''},
    {id:uid(),type:'pest',title:'Pest control visit',date:C.addDays(today,-20),everyDays:30,note:''},
    {id:uid(),type:'training',title:'Allergen training — all staff',date:C.addDays(today,-60),everyDays:180,note:''}],
  fitness:[
    {id:uid(),date:today,time:'07:55',staff:'RJ',symptoms:[],action:'',returnDate:'',note:''},
    {id:uid(),date:yest,time:'07:50',staff:'AM',symptoms:['sore-throat'],action:'Non-food duties only',returnDate:today,note:''}],
  cooking:[
    {id:uid(),date:today,time:'11:40',dish:'Chicken soup',kind:'cooking',value:84,staff:'RJ',action:'',note:'',status:'ok'},
    {id:uid(),date:today,time:'12:15',dish:'Rice tray',kind:'reheating',value:71,staff:'AM',action:'Reheated again to ≥75°C',note:'Re-probed 79°C',status:'resolved'}],
  game:{points:0,plays:0,wins:{},challengeDone:{},dangerSessions:0,guestChecks:0,asks:0,changeReads:0},
  menuVersion:3,allergenChanges:[{id:uid(),date:today,time:'09:10',dish:'Almond cake',kind:'edited',added:['nuts'],removed:[],reason:'New almond supplier',readBy:['RJ'],version:3}],
  incidents:[],rescueBags:[{id:uid(),date:yest,title:'Bakery rescue bag',items:'2 bourekas + almond cake slice',price:'₪15',meals:2,pickupFrom:'19:00',pickupTo:'20:30',allergens:['gluten','milk','eggs','nuts'],status:'collected'}],
  settings:{backupEveryDays:7,lastBackup:null,dark:false,tourSeen:false,sound:false}};
}
function blank(lang){
  return {version:2,mode:'business',lang:lang||'en',
  profile:{name:'',address:'',phone:'',owner:'',logoText:''},
  equipment:[
    {id:uid(),name:'Main fridge',type:'fridge',min:0,max:4,location:'',active:true},
    {id:uid(),name:'Freezer',type:'freezer',min:-30,max:-18,location:'',active:true}],
  staff:[],temps:[],checks:{},dishes:[],expiry:[],logbook:[],fitness:[],cooking:[],menuVersion:1,allergenChanges:[],incidents:[],rescueBags:[],game:{points:0,plays:0,wins:{},challengeDone:{},dangerSessions:0,guestChecks:0,asks:0,changeReads:0},settings:{backupEveryDays:7,lastBackup:null,dark:false,tourSeen:false,sound:false}};
}
function migrate(old){
  if(!old||typeof old!=='object')return sample();
  if(old.version===2&&old.profile)return old;
  var s=sample();
  s.lang=old.lang||'en';
  var legacyName=String(old.business||'').replace(/\s*\(sample\)\s*/i,'').trim();
  if(isDemoName(legacyName)||/^caf[eé]$/i.test(legacyName)){
    s.mode='demo'; // untouched sample data: keep the fictional demo profile
  }else{
    s.mode='business';
    s.profile.name=legacyName;
  }
  s.dishes=(old.dishes||[]).map(function(d){return{id:uid(),name:d.name,price:d.price,desc:'',allergens:C.validAllergens(d.allergens)};});
  var eqByName={};
  s.equipment.forEach(function(e){eqByName[e.name]=e;});
  s.temps=(old.temps||[]).map(function(l){
    var eq=eqByName[l.unit];
    var ok=eq?C.evaluateTemp(eq.type,l.value,eq).ok:C.evaluateTemp(l.type,l.value).ok;
    return{id:uid(),date:l.date,time:l.time||'',equipmentId:eq?eq.id:'',unit:l.unit,type:l.type,value:l.value,staff:'',note:l.note||'',action:ok?'':(l.note||''),status:ok?'ok':'open'};
  });
  s.checks=old.checks||{};
  return s;
}

function normalize(s){
  var base=sample();
  if(!s||typeof s!=='object')return base;
  s.version=2;
  if(s.mode!=='demo'&&s.mode!=='business')s.mode='demo';
  if(['en','ar','he'].indexOf(s.lang)<0)s.lang='en';
  if(!s.profile||typeof s.profile!=='object')s.profile=base.profile;
  ['name','address','phone','owner','logoText'].forEach(function(k){if(typeof s.profile[k]!=='string')s.profile[k]='';});
  if(LEGACY_DEMO_RE.test(s.profile.name)){
    // Force-migrate the legacy demo profile (v10): Razan's phone had it saved
    // in business mode ("my business" label), so the demo-only migration
    // skipped it and the old name stayed. The legacy name must never show
    // again, regardless of mode or how the profile was saved.
    s.mode='demo';
    s.profile.name=DEMO_NAMES.en;
    s.profile.address=DEMO_ADDRESSES.en;
    if(s.profile.owner==='Razan J.'||isDemoValue(s.profile.owner,DEMO_OWNERS))s.profile.owner=DEMO_OWNERS.en;
    s.profile.logoText='🧪';
  }else if(s.mode==='demo'){
    // Migrate untouched sample data to the fictional demo profile.
    // A different name the user typed themselves is never overwritten.
    if(isDemoName(s.profile.name))s.profile.name=DEMO_NAMES.en;
    if(/Rothschild/i.test(s.profile.address)||isDemoValue(s.profile.address,DEMO_ADDRESSES))s.profile.address=DEMO_ADDRESSES.en;
    if(s.profile.owner==='Razan J.'||isDemoValue(s.profile.owner,DEMO_OWNERS))s.profile.owner=DEMO_OWNERS.en;
    if(s.profile.logoText==='CC')s.profile.logoText='🧪';
  }
  if(!Array.isArray(s.equipment)||!s.equipment.length)s.equipment=base.equipment;
  s.equipment=s.equipment.filter(function(e){return e&&typeof e==='object';}).map(function(e,i){
    return{id:e.id||('eq-'+i),name:String(e.name||'Unit'),type:e.type||'fridge',
      min:isFinite(e.min)?Number(e.min):0,max:isFinite(e.max)?Number(e.max):((C.TEMP_RULES[e.type]||{}).max??4),
      location:String(e.location||''),active:e.active!==false};});
  if(!Array.isArray(s.staff))s.staff=[];
  s.staff=s.staff.filter(function(x){return typeof x==='string';});
  if(!Array.isArray(s.temps))s.temps=[];
  s.temps=s.temps.filter(function(l){return l&&typeof l==='object'&&l.date;});
  if(!s.checks||typeof s.checks!=='object'||Array.isArray(s.checks))s.checks={};
  if(!Array.isArray(s.dishes))s.dishes=[];
  s.dishes=s.dishes.filter(function(d){return d&&typeof d==='object';}).map(function(d){
    var dd=C.dishDiet(d);return{id:d.id||uid(),name:String(d.name||''),price:d.price||'',desc:String(d.desc||''),ingredients:String(d.ingredients||''),allergens:C.validAllergens(d.allergens),diets:dd.diets,flags:dd.flags,kosherType:dd.kosherType,certStatus:dd.certStatus,certifier:dd.certifier,certExpiry:dd.certExpiry};});
  if(!s.settings||typeof s.settings!=='object')s.settings={backupEveryDays:7,lastBackup:null};
  if(!isFinite(s.settings.backupEveryDays))s.settings.backupEveryDays=7;
  if(s.settings.lastBackup!==null&&typeof s.settings.lastBackup!=='string')s.settings.lastBackup=null;
  s.settings.dark=!!s.settings.dark; if(typeof s.settings.ownerPhone!=='string')s.settings.ownerPhone='';
  if(!s.danger||typeof s.danger!=='object'||!isFinite(s.danger.startedAt))s.danger=null;
  else s.danger={name:String(s.danger.name||''),startedAt:Number(s.danger.startedAt),warned:!!s.danger.warned,alarmed:!!s.danger.alarmed}; s.settings.tourSeen=!!s.settings.tourSeen; s.settings.sound=!!s.settings.sound;
  if(!s.game||typeof s.game!=='object')s.game={points:0,plays:0,wins:{},challengeDone:{}};
  s.game.points=isFinite(s.game.points)?Math.max(0,Number(s.game.points)):0;
  s.game.plays=isFinite(s.game.plays)?Number(s.game.plays):0;
  if(!s.game.wins||typeof s.game.wins!=='object')s.game.wins={};
  ['allergen','quiz','hazard','inspector'].forEach(function(k){s.game.wins[k]=isFinite(s.game.wins[k])?Number(s.game.wins[k]):0;});
  if(!s.game.challengeDone||typeof s.game.challengeDone!=='object')s.game.challengeDone={};
  s.game.dangerSessions=isFinite(s.game.dangerSessions)?Number(s.game.dangerSessions):0;
  s.game.guestChecks=isFinite(s.game.guestChecks)?Number(s.game.guestChecks):0;
  if(!Array.isArray(s.fitness))s.fitness=[];
  s.fitness=s.fitness.filter(function(x){return x&&typeof x==='object'&&x.date;}).map(function(x){
    return{id:x.id||uid(),date:String(x.date),time:String(x.time||''),staff:String(x.staff||''),
      symptoms:C.validSymptoms(x.symptoms),action:String(x.action||''),
      returnDate:typeof x.returnDate==='string'?x.returnDate:'',note:String(x.note||'')};});
  if(!Array.isArray(s.cooking))s.cooking=[];
  s.cooking=s.cooking.filter(function(x){return x&&typeof x==='object'&&x.date;}).map(function(x){
    return{id:x.id||uid(),date:String(x.date),time:String(x.time||''),dish:String(x.dish||''),
      kind:x.kind==='reheating'?'reheating':'cooking',value:Number(x.value),staff:String(x.staff||''),
      action:String(x.action||''),note:String(x.note||''),status:x.status==='resolved'?'resolved':(C.evaluateCooking(x.value).ok?'ok':'open')};});
  if(!s.settings.a11y||typeof s.settings.a11y!=='object')s.settings.a11y={};
  ['contrast','motion','dyslexia','targets','focus'].forEach(function(k){s.settings.a11y[k]=!!s.settings.a11y[k];});
  s.settings.a11y.text=[0,1,2].indexOf(s.settings.a11y.text)>=0?s.settings.a11y.text:0;
  if(!Array.isArray(s.expiry))s.expiry=[];
  s.expiry=s.expiry.filter(function(x){return x&&typeof x==='object'&&x.opened;}).map(function(x){
    return{id:x.id||uid(),name:String(x.name||''),opened:String(x.opened),days:isFinite(x.days)?Number(x.days):3,used:!!x.used};});
  if(!Array.isArray(s.logbook))s.logbook=[];
  s.logbook=s.logbook.filter(function(x){return x&&typeof x==='object'&&x.date;}).map(function(x){
    return{id:x.id||uid(),type:['delivery','pest','cleaningLog','training','incident'].indexOf(x.type)>=0?x.type:'delivery',
      title:String(x.title||''),date:String(x.date),everyDays:isFinite(x.everyDays)?Number(x.everyDays):0,note:String(x.note||'')};});
  s.menuVersion=isFinite(s.menuVersion)?Math.max(1,Number(s.menuVersion)):1;
  if(!Array.isArray(s.allergenChanges))s.allergenChanges=[];
  s.allergenChanges=s.allergenChanges.filter(function(x){return x&&typeof x==='object';}).map(function(x){
    return{id:x.id||uid(),date:String(x.date||''),time:String(x.time||''),dish:String(x.dish||''),
      kind:['added','removed','edited'].indexOf(x.kind)>=0?x.kind:'edited',
      added:C.validAllergens(x.added),removed:C.validAllergens(x.removed),
      reason:String(x.reason||''),readBy:Array.isArray(x.readBy)?x.readBy.filter(function(r){return typeof r==='string';}):[],
      version:isFinite(x.version)?Number(x.version):s.menuVersion};});
  if(!Array.isArray(s.incidents))s.incidents=[];
  s.incidents=s.incidents.filter(function(x){return x&&typeof x==='object';}).map(function(x){
    return{id:x.id||uid(),date:String(x.date||''),time:String(x.time||''),who:String(x.who||''),
      food:String(x.food||''),action:String(x.action||''),outcome:String(x.outcome||''),
      minutes:isFinite(x.minutes)?Number(x.minutes):null};});
  if(!Array.isArray(s.rescueBags))s.rescueBags=[];
  s.rescueBags=s.rescueBags.filter(function(x){return x&&typeof x==='object';}).map(function(x){
    return{id:x.id||uid(),date:String(x.date||''),title:String(x.title||''),items:String(x.items||''),
      price:String(x.price||''),meals:isFinite(x.meals)?Math.max(1,Number(x.meals)):1,
      pickupFrom:String(x.pickupFrom||''),pickupTo:String(x.pickupTo||''),
      allergens:C.validAllergens(x.allergens),status:x.status==='collected'?'collected':'open'};});
  s.game.asks=isFinite(s.game.asks)?Number(s.game.asks):0;
  s.game.changeReads=isFinite(s.game.changeReads)?Number(s.game.changeReads):0;  if(!s.settings.ui||typeof s.settings.ui!=='object')s.settings.ui={pins:[],recent:[]};
  s.settings.ui.pins=Array.isArray(s.settings.ui.pins)?s.settings.ui.pins.filter(function(x){return typeof x==='string';}).slice(0,12):[];
  s.settings.ui.recent=Array.isArray(s.settings.ui.recent)?s.settings.ui.recent.filter(function(x){return typeof x==='string';}).slice(0,10):[];
  if(!isFinite(s.settings.lastLevel))s.settings.lastLevel=C.points(s).level;
  if(!Array.isArray(s.settings.badgesSeen))s.settings.badgesSeen=C.earnedBadges(s,todayStr()).filter(function(b){return b.earned;}).map(function(b){return b.id;});
  return s;
}
var state;
try{state=normalize(migrate(JSON.parse(localStorage.getItem('safeplate-v2')||localStorage.getItem('safeplate-v1'))));}catch(e){state=sample();}
try{localStorage.setItem('safeplate-v2',JSON.stringify(state));}catch(e){}
var tab='home', settingsReturn='home', settingsReturnScroll=0, settingsReturnSetup=false, avoid=[], newAllergens=[], newDiets=[], newFlags=[], dietFilter=[], avoidFlags=[], certifiedOnly=false, draftDish={name:'',price:'',desc:'',ingredients:'',kosherType:'',certStatus:'none',certifier:'',certExpiry:''}, currentStaff='', setupMode=false;
var dishQuery='', favOnly=false, tourStep=0, pendingPhoto='';
var finderQuery='', pendingAnchor=null, pendingEq='', focusFinder=false, lastCatalog=[];
var guestAllergens=[], guestDishIdx=0, fitSymptoms=[], guestCounted=false;
var editingDishId='', rescueAllergens=[], askMsgs=[], askDraft='', emStartedAt=0;
var favs=[]; try{favs=JSON.parse(localStorage.getItem('safeplate-favs')||'[]');if(!Array.isArray(favs))favs=[];}catch(e){favs=[];}
var labelCfg={dishId:'',prep:todayStr(),days:3,copies:6,storage:'Keep refrigerated 0–4°C'};
// v30: ⚙️ Settings toggles — press to open, press again to close and
// return to the tab/page (and scroll spot) you came from.
function rememberSettingsOrigin(){
  if(tab==='settings')return;
  settingsReturn=tab||'home'; settingsReturnSetup=!!setupMode;
  try{settingsReturnScroll=window.scrollY||0;}catch(e){settingsReturnScroll=0;}
}
function toggleSettings(){
  if(tab==='settings'&&!setupMode){
    tab=(settingsReturn&&settingsReturn!=='settings')?settingsReturn:'home';
    setupMode=!!settingsReturnSetup;
    render(); window.scrollTo(0,settingsReturnScroll||0);
  }else{
    rememberSettingsOrigin(); setupMode=false; tab='settings';
    render(); window.scrollTo(0,0);
  }
}
function save(silent){try{localStorage.setItem('safeplate-v2',JSON.stringify(state));}catch(e){}if(!silent)toast(t().saved);}
function t(){return I[state.lang]||I.en;}
function displayName(){
  if(isDemoName(state.profile.name))return DEMO_NAMES[state.lang]||DEMO_NAMES.en;
  return state.profile.name;
}
function displayAddress(){
  if(LEGACY_DEMO_RE.test(state.profile.name)||isDemoValue(state.profile.address,DEMO_ADDRESSES))return DEMO_ADDRESSES[state.lang]||DEMO_ADDRESSES.en;
  return state.profile.address;
}
function displayOwner(){
  if(isDemoValue(state.profile.owner,DEMO_OWNERS))return DEMO_OWNERS[state.lang]||DEMO_OWNERS.en;
  return state.profile.owner;
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function toast(m){var el=document.getElementById('toast');el.textContent=m;el.classList.add('show');clearTimeout(toast._h);toast._h=setTimeout(function(){el.classList.remove('show');},1700);}
function allergen(id){return C.ALLERGENS.filter(function(a){return a.id===id;})[0];}
function pills(list){if(!list||!list.length)return '<span class="pill">✓ '+t().none+'</span>';return list.map(function(id){var a=allergen(id);return a?'<span class="pill">'+a.icon+' '+esc(a[state.lang]||a.en)+'</span>':'';}).join('');}
function eqById(){return C.equipmentById(state.equipment);}
function staffOptions(sel){var list=state.staff.length?state.staff:[''];return list.map(function(s){return '<option value="'+esc(s)+'"'+(s===sel?' selected':'')+'>'+esc(s||'—')+'</option>';}).join('');}
var TABS=[['home','🏠'],['temps','🌡️'],['checks','✅'],['dishes','🍽️'],['menu','📱'],['more','•••']];
function navHtml(cls){
  return TABS.map(function(x){return '<button data-tab="'+x[0]+'" class="'+(tab===x[0]?'active':'')+'"><span class="ic">'+x[1]+'</span>'+t()[x[0]]+'</button>';}).join('');
}
function brandHtml(){
  return '<div class="brand"><span class="mark">'+esc(state.profile.logoText||'🍽️')+'</span><div><b>SafePlate</b><small>'+esc(displayName()||t().tag)+'</small></div></div>';
}
function langsHtml(){
  return '<div class="langs" role="group" aria-label="Language">'+['en','ar','he'].map(function(l){
    return '<button data-lang="'+l+'" class="'+(state.lang===l?'active':'')+'">'+(l==='en'?'EN':l==='ar'?'عربي':'עברית')+'</button>';
  }).join('')+'</div>';
}
function creditHtml(){return '<p class="credit">🍽️ '+esc(t().credit)+'</p>';}
function renderChrome(customer){
  // v29 organized chrome: logo + one ⚙️ Settings button. Language, dark
  // mode, Ask Saffy, Help, Finder and accessibility all live in Settings.
  var settingsOpen=tab==='settings'&&!setupMode;
  var settingsBtn=customer?'':'<button class="settings-btn'+(settingsOpen?' active':'')+'" data-settings-toggle aria-pressed="'+settingsOpen+'" aria-label="'+esc(settingsOpen?t().settingsBtnClose:t().settingsBtn)+'">⚙️ <span>'+esc(t().settings)+'</span></button>';
  document.getElementById('sidebar').innerHTML=brandHtml()+'<nav>'+navHtml()+
    (customer?'':'<button data-settings-toggle aria-pressed="'+settingsOpen+'" aria-label="'+esc(settingsOpen?t().settingsBtnClose:t().settingsBtn)+'" class="'+(settingsOpen?'active':'')+'"><span class="ic">⚙️</span>'+t().settings+'</button>')+
    '</nav><div class="side-foot"><p>'+esc(state.mode==='demo'?t().demoMode:t().myBusiness)+'</p>'+(customer?'':creditHtml())+'</div>';
  document.getElementById('topbar').innerHTML=brandHtml()+settingsBtn;
  var tabs=document.getElementById('tabs');
  tabs.style.display=customer?'none':'';
  tabs.innerHTML=navHtml();
}
// ---- v7 fun layer: Saffy mascot, confetti, sound, badges, games ----
var saffyTipIdx=-1, gameSession=null;
function reducedMotion(){
  if(a11y().motion)return true;
  try{return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);}catch(e){return false;}
}
function beep(notes){
  if(!state.settings.sound)return;
  try{
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    beep._ctx=beep._ctx||new AC();var ctx=beep._ctx;
    notes.forEach(function(f,i){
      var o=ctx.createOscillator(),g=ctx.createGain();
      o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0.12,ctx.currentTime+i*0.11);
      g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+i*0.11+0.22);
      o.connect(g);g.connect(ctx.destination);
      o.start(ctx.currentTime+i*0.11);o.stop(ctx.currentTime+i*0.11+0.24);
    });
  }catch(e){}
}
function confetti(big){
  beep(big?[523,659,784,1047]:[659,784]);
  if(reducedMotion())return;
  try{
    var cv=document.createElement('canvas');cv.className='confetti';cv.setAttribute('aria-hidden','true');
    document.body.appendChild(cv);
    var ctx=cv.getContext('2d');if(!ctx){cv.remove();return;}
    cv.width=window.innerWidth||390;cv.height=window.innerHeight||700;
    var colors=['#14b8a6','#f59e0b','#ec4899','#3b82f6','#22c55e','#a855f7'];
    var parts=[],n=big?160:80;
    for(var i=0;i<n;i++)parts.push({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*0.4,
      w:6+Math.random()*7,h:8+Math.random()*8,vy:2.2+Math.random()*3,vx:-1.6+Math.random()*3.2,
      rot:Math.random()*Math.PI,vr:-0.15+Math.random()*0.3,c:colors[i%colors.length]});
    var frames=0;
    (function tick(){
      ctx.clearRect(0,0,cv.width,cv.height);frames++;
      parts.forEach(function(pt){
        pt.x+=pt.vx;pt.y+=pt.vy;pt.rot+=pt.vr;
        ctx.save();ctx.translate(pt.x,pt.y);ctx.rotate(pt.rot);ctx.fillStyle=pt.c;
        ctx.fillRect(-pt.w/2,-pt.h/2,pt.w,pt.h);ctx.restore();
      });
      if(frames<110&&typeof requestAnimationFrame==='function')requestAnimationFrame(tick);
      else cv.remove();
    })();
  }catch(e){}
}
function mascotSvg(mood,size){
  var eyes=mood==='celebrate'
    ?'<path d="M38 52 q6 -8 12 0" stroke="#0b3d2e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 52 q6 -8 12 0" stroke="#0b3d2e" stroke-width="4" fill="none" stroke-linecap="round"/>'
    :mood==='worried'
    ?'<circle cx="44" cy="52" r="5" fill="#0b3d2e"/><circle cx="76" cy="52" r="5" fill="#0b3d2e"/><path d="M36 40 l14 6 M84 40 l-14 6" stroke="#0b3d2e" stroke-width="4" stroke-linecap="round"/>'
    :'<circle cx="44" cy="52" r="6" fill="#0b3d2e"/><circle cx="76" cy="52" r="6" fill="#0b3d2e"/><circle cx="46" cy="50" r="2" fill="#fff"/><circle cx="78" cy="50" r="2" fill="#fff"/>';
  var mouth=mood==='worried'
    ?'<path d="M48 78 q12 -8 24 0" stroke="#0b3d2e" stroke-width="4" fill="none" stroke-linecap="round"/>'
    :mood==='celebrate'
    ?'<path d="M44 70 q16 18 32 0 q-4 14 -16 14 q-12 0 -16 -14" fill="#0b3d2e"/>'
    :'<path d="M46 72 q14 12 28 0" stroke="#0b3d2e" stroke-width="4" fill="none" stroke-linecap="round"/>';
  var arms=mood==='celebrate'
    ?'<path d="M18 74 q-14 -16 -8 -30" stroke="#0f766e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M102 74 q14 -16 8 -30" stroke="#0f766e" stroke-width="7" fill="none" stroke-linecap="round"/>'
    :'<path d="M18 76 q-12 6 -16 16" stroke="#0f766e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M102 76 q12 6 16 16" stroke="#0f766e" stroke-width="7" fill="none" stroke-linecap="round"/>';
  return '<svg class="saffy saffy-'+mood+'" width="'+(size||92)+'" height="'+(size||92)+'" viewBox="0 0 120 120" role="img" aria-label="'+esc(t().saffy)+'">'+
  arms+
  '<circle cx="60" cy="62" r="46" fill="#ffffff" stroke="#14b8a6" stroke-width="5"/>'+
  '<circle cx="60" cy="62" r="33" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="3"/>'+
  '<path d="M34 26 q4 -16 18 -14 q2 -10 12 -10 q12 0 13 10 q14 -2 17 13 q-30 -8 -60 1" fill="#0f766e"/>'+
  eyes+mouth+
  '<circle cx="32" cy="66" r="6" fill="#fbcfe8" opacity=".85"/><circle cx="88" cy="66" r="6" fill="#fbcfe8" opacity=".85"/>'+
  (mood==='worried'?'<text x="96" y="34" font-size="22">⚠️</text>':mood==='celebrate'?'<text x="8" y="30" font-size="20">🎉</text><text x="94" y="30" font-size="20">⭐</text>':'')+
  '</svg>';
}
function saffyHtml(mood,message){
  return '<div class="saffy-wrap"><button class="saffy-btn" id="saffy-btn" aria-label="'+esc(t().tapSaffy)+'" title="'+esc(t().tapSaffy)+'">'+mascotSvg(mood,92)+'</button>'+
  '<div class="bubble" id="saffy-bubble"><b>'+esc(t().saffy)+':</b> '+esc(message)+'</div></div>';
}
function badgesHtml(){
  var badges=C.earnedBadges(state,todayStr());
  var earned=badges.filter(function(b){return b.earned;}).length;
  return '<section class="card" id="sec-badges"><h2>🏅 '+t().badges+' · '+earned+'/'+badges.length+'</h2><p class="muted">'+t().badgesSub+'</p><div class="badge-grid">'+
  badges.map(function(b){
    return '<button class="badge-cell '+(b.earned?'earned':'locked')+'" data-badge="'+b.id+'" aria-label="'+esc(b[state.lang]||b.en)+'">'+
    '<span class="badge-icon">'+(b.earned?b.icon:'🔒')+'</span><span>'+esc(b[state.lang]||b.en)+'</span></button>';
  }).join('')+'</div><p class="muted" id="badge-hint"></p></section>';
}
function challengeHtml(){
  var ch=C.dailyChallenge(todayStr());
  var done=!!state.game.challengeDone[todayStr()];
  return '<section class="card challenge" id="sec-challenge"><h2>'+ch.icon+' '+t().challenge+'</h2><p style="font-size:1.05rem">'+esc(ch[state.lang]||ch.en)+'</p>'+
  (done?'<p class="ok">✓ '+t().challengeDone+'</p>':'<p><button class="btn" id="challenge-done">⭐ '+t().doChallenge+'</button></p>')+'</section>';
}
function playCardHtml(){
  return '<section class="card play-card" id="sec-play"><h2>🎮 '+t().play+'</h2><p class="muted">'+t().playSub+'</p><div class="game-grid">'+
  '<button class="game-btn" data-play="allergen"><span>🥜</span><b>'+t().gameAllergen+'</b><small>'+t().gameAllergenSub+'</small></button>'+
  '<button class="game-btn" data-play="quiz"><span>🌡️</span><b>'+t().gameQuiz+'</b><small>'+t().gameQuizSub+'</small></button>'+
  '<button class="game-btn" data-play="inspector"><span>🕵️</span><b>'+t().inspector+'</b><small>'+t().inspectorSub+'</small></button>'+
  '<button class="game-btn" data-play="hazard"><span>🔎</span><b>'+t().gameHazard+'</b><small>'+t().gameHazardSub+'</small></button>'+
  '</div></section>';
}
function startGame(type){
  gameSession={type:type,round:0,score:0,answered:false,feedback:'',found:[],tried:[],seed:Date.now()%100000,finished:false,awarded:0};
  if(type==='inspector'){gameSession.questions=C.inspectorQuestions(state,todayStr(),gameSession.seed);gameSession.deadline=Date.now()+60000;}
  tab='play';render();window.scrollTo(0,0);
}
function finishGame(){
  var g=gameSession;if(!g||g.finished)return;
  g.finished=true;
  var total=g.type==='hazard'?5:5;
  var won=g.score>=total;
  g.awarded=g.score*5+(won?10:0);
  state.game.points+=g.awarded;state.game.plays++;
  if(won)state.game.wins[g.type]=(state.game.wins[g.type]||0)+1;
  save(true);
  if(won)confetti(true);else beep([440,554]);
}
function viewPlay(){
  var g=gameSession;
  if(!g)return playCardHtml();
  var head='<section class="card hero"><div class="row" style="justify-content:space-between"><h1>🎮 '+t().play+'</h1><button class="btn secondary small" data-goto="home">🏠 '+t().backHome+'</button></div>'+
  '<p>'+t().score+': <b>'+g.score+'</b> ⭐</p></section>';
  if(g.finished){
    var won=g.score>=5;
    return head+'<section class="card" style="text-align:center">'+mascotSvg(won?'celebrate':'happy',120)+
    '<h2>'+(won?t().youWon:t().goodTry)+'</h2><p style="font-size:1.3rem"><b>'+g.score+' / 5</b> · +'+g.awarded+' '+t().pointsEarned+' ⭐</p>'+
    '<p class="row" style="justify-content:center"><button class="btn" data-play="'+g.type+'">↻ '+t().playAgain+'</button>'+
    '<button class="btn secondary" data-goto="home">🏠 '+t().backHome+'</button></p></section>'+badgesHtml();
  }
  if(g.type==='inspector')return head+inspectorQuestionHtml(g);
  if(g.type==='hazard'){
    var decoys=[{id:'d1',icon:'🥗'},{id:'d2',icon:'🍞'},{id:'d3',icon:'🧽'},{id:'d4',icon:'🍎'},{id:'d5',icon:'🥄'},{id:'d6',icon:'🧂'},{id:'d7',icon:'🍋'}];
    var cells=C.shuffled(C.HAZARDS.map(function(h){return{id:h.id,icon:h.icon,hazard:true};}).concat(decoys),g.seed);
    return head+'<section class="card"><h2>🔎 '+t().gameHazard+'</h2><p>'+t().hazardTap+'</p>'+
    '<p><b>'+g.found.length+' / 5</b> '+t().hazardFound+'</p><div class="hazard-scene" role="group" aria-label="'+esc(t().gameHazard)+'">'+
    cells.map(function(c){
      var found=g.found.indexOf(c.id)>=0;
      var tried=(g.tried||[]).indexOf(c.id)>=0;
      return '<button class="hazard-cell '+(found?'found':tried?'tried':'')+'" data-hazard="'+c.id+'" aria-label="?" '+((found||tried)?'disabled':'')+'>'+c.icon+(found?'<span class="hazard-check">✓</span>':tried?'<span class="hazard-check">·</span>':'')+'</button>';
    }).join('')+'</div><p id="game-feedback" aria-live="polite">'+esc(g.feedback)+'</p></section>';
  }
  var isAllergen=g.type==='allergen';
  var q=isAllergen?C.allergenRound(g.seed+g.round*97,state.dishes):C.tempQuizRound(g.seed+g.round*97);
  var options=isAllergen
    ?q.options.map(function(id){var a=allergen(id);return{id:id,label:a.icon+' '+(a[state.lang]||a.en)};})
    :[{id:'ok',label:t().inRangeQ},{id:'out',label:t().outQ}];
  var correctId=isAllergen?q.correct:(q.ok?'ok':'out');
  var question=isAllergen
    ?'<p style="font-size:1.25rem">🍽️ <b>'+esc(q.dish)+'</b></p><p>'+t().gameAllergenSub+'</p>'
    :'<p style="font-size:1.25rem">'+(q.type==='freezer'?'🧊':q.type==='hot'?'🔥':'❄️')+' <b>'+esc(t()[q.type])+'</b>: <b>'+q.value+'°C</b></p><p class="muted">'+t().range+': '+esc(q.rule.label)+'</p><p>'+t().gameQuizSub+'</p>';
  return head+'<section class="card"><h2>'+(isAllergen?'🥜 '+t().gameAllergen:'🌡️ '+t().gameQuiz)+' · '+t().round+' '+(g.round+1)+' / 5</h2>'+
  '<div class="progress"><i style="width:'+(g.round*20)+'%"></i></div>'+question+
  '<div class="game-options">'+options.map(function(o){
    var cls=g.answered?(o.id===correctId?'correct':(o.id===g.picked?'wrong':'')):'';
    return '<button class="game-option '+cls+'" data-answer="'+o.id+'" '+(g.answered?'disabled':'')+'>'+esc(o.label)+'</button>';
  }).join('')+'</div>'+
  '<p id="game-feedback" aria-live="polite" style="font-size:1.05rem">'+esc(g.feedback)+'</p>'+
  (g.answered?'<p><button class="btn" id="game-next">'+(g.round>=4?t().finishGame:t().nextRound)+' →</button></p>':'')+
  '</section>';
}
function shareScoreCard(){
  try{
    var pts=C.points(state),streak=C.checkStreak(state.checks,todayStr());
    var badges=C.earnedBadges(state,todayStr()).filter(function(b){return b.earned;});
    var cv=document.createElement('canvas');cv.width=1080;cv.height=1080;
    var ctx=cv.getContext('2d');if(!ctx)throw new Error('no canvas');
    var grad=ctx.createLinearGradient(0,0,1080,1080);
    grad.addColorStop(0,'#0b3d2e');grad.addColorStop(1,'#0f766e');
    ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1080);
    ctx.fillStyle='rgba(255,255,255,.12)';
    for(var i=0;i<26;i++){ctx.beginPath();ctx.arc((i*173)%1080,(i*271)%1080,14+(i%4)*10,0,7);ctx.fill();}
    ctx.textAlign='center';ctx.fillStyle='#ffffff';
    ctx.font='190px sans-serif';ctx.fillText('🍽️',540,300);
    ctx.font='bold 76px sans-serif';ctx.fillText('SafePlate',540,430);
    ctx.font='bold 58px sans-serif';ctx.fillStyle='#fde68a';ctx.fillText('⭐ '+t().cardTitle,540,525);
    ctx.fillStyle='#ffffff';ctx.font='bold 64px sans-serif';
    ctx.fillText(String(displayName()||'SafePlate'),540,640);
    ctx.font='52px sans-serif';
    ctx.fillText('⭐ '+pts.points+' '+t().points+' · '+t().level+' '+pts.level,540,735);
    ctx.fillText('🔥 '+streak+' · 🏅 '+badges.length+' '+t().badges,540,820);
    ctx.font='90px sans-serif';
    ctx.fillText(badges.map(function(b){return b.icon;}).join(' ')||'🍽️',540,950);
    ctx.font='36px sans-serif';ctx.fillStyle='#bcd8cb';
    ctx.fillText(t().credit+' · razan8-9.github.io/SafePlate',540,1030);
    var done=function(blob){
      if(!blob)return;
      var file=null;
      try{file=new File([blob],'safeplate-star.png',{type:'image/png'});}catch(e){}
      if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
        navigator.share({files:[file],title:'SafePlate'}).catch(function(){});
      }else{
        var a=document.createElement('a');a.href=URL.createObjectURL(blob);
        a.download='safeplate-star.png';a.click();
      }
      confetti(false);
    };
    if(cv.toBlob)cv.toBlob(done,'image/png');
    else toast('⭐ '+pts.points);
  }catch(e){toast('⭐ '+C.points(state).points+' '+t().points);}
}
function celebrateProgress(){
  try{
    var pts=C.points(state);
    if(pts.level>state.settings.lastLevel){
      state.settings.lastLevel=pts.level;save(true);
      toast('🎉 '+t().levelUp+' '+t().level+' '+pts.level+' — '+t().allLevels[pts.level-1]);
      confetti(true);return;
    }
    var fresh=C.earnedBadges(state,todayStr()).filter(function(b){return b.earned&&state.settings.badgesSeen.indexOf(b.id)<0;});
    if(fresh.length){
      fresh.forEach(function(b){state.settings.badgesSeen.push(b.id);});
      save(true);
      toast('🏅 '+t().newBadge+' '+fresh[0].icon+' '+(fresh[0][state.lang]||fresh[0].en));
      confetti(false);
    }
  }catch(e){}
}
function alertCard(l){
  var eq=eqById()[l.equipmentId];
  return '<div class="row" style="justify-content:space-between;border-bottom:1px solid #eef2ee;padding:10px 0"><div><b>'+esc(l.unit)+'</b> · <span class="bad">'+esc(l.value)+'°C</span> <span class="badge bad">'+t().out+'</span><br><span class="muted">'+esc(l.date)+' '+esc(l.time||'')+(l.staff?' · '+esc(l.staff):'')+(eq?' · '+t().range+' '+eq.min+'–'+eq.max+'°C':'')+'</span>'+
  (l.action?'<br>'+t().actionTaken+': '+esc(l.action):'')+(l.note?'<br><span class="muted">'+esc(l.note)+'</span>':'')+
  '</div><button class="btn secondary small" data-resolve="'+l.id+'">✓ '+t().resolve+'</button></div>';
}
function sparkSvg(eq){
  var pts=C.sparkline(state,eq.id,12);
  if(pts.length<2)return '<div class="muted" style="font-size:.8rem">📈 —</div>';
  var vals=pts.map(function(p){return p.value;});
  var lo=Math.min.apply(null,vals.concat([eq.min])),hi=Math.max.apply(null,vals.concat([eq.max]));
  if(hi===lo){hi+=1;lo-=1;}
  var W=220,H=44,pad=4;
  var xy=pts.map(function(p,i){return (pad+i*(W-2*pad)/(pts.length-1)).toFixed(1)+','+(H-pad-(p.value-lo)/(hi-lo)*(H-2*pad)).toFixed(1);}).join(' ');
  var yMax=(H-pad-(eq.max-lo)/(hi-lo)*(H-2*pad)).toFixed(1),yMin=(H-pad-(eq.min-lo)/(hi-lo)*(H-2*pad)).toFixed(1);
  return '<svg class="spark" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(eq.name)+' trend"><rect x="0" y="'+Math.min(yMax,yMin)+'" width="'+W+'" height="'+Math.abs(yMin-yMax)+'" fill="rgba(20,184,166,.15)"/><polyline points="'+xy+'" fill="none" stroke="var(--brand2)" stroke-width="2.5" stroke-linejoin="round"/></svg>';
}
function trendHtml(){
  var days=C.complianceTrend(state,todayStr(),14);
  var bars=days.map(function(d){
    var h=d.compliance===null?4:Math.max(4,d.compliance*0.7);
    var cls=d.compliance===null?'none':d.compliance>=90?'good':d.compliance>=70?'warn':'bad';
    return '<div class="tbar" title="'+d.date+' · '+(d.compliance===null?'—':d.compliance+'%')+' · ✅'+d.checksPercent+'%"><i class="'+cls+'" style="height:'+h+'px"></i><span>'+d.date.slice(8)+'</span></div>';
  }).join('');
  return '<section class="card" id="sec-trend"><h2>📊 '+t().trend14+'</h2><div class="trend" dir="ltr">'+bars+'</div><p class="muted">'+t().trendSub+'</p></section>';
}
function tourHtml(){
  if(state.settings.tourSeen)return '';
  var step=Math.min(tourStep,t().tourSteps.length-1);
  return '<div class="tour" role="dialog" aria-label="'+esc(t().tourTitle)+'"><div class="tour-card"><h2>'+t().tourTitle+'</h2>'+
  '<p style="font-size:1.05rem">'+esc(t().tourSteps[step])+'</p>'+
  '<p class="muted">'+(step+1)+' / '+t().tourSteps.length+'</p>'+
  '<p class="row"><button class="btn" id="tour-next">'+(step===t().tourSteps.length-1?t().doneTour:t().next)+' →</button>'+
  '<button class="btn secondary" id="tour-skip">'+t().skip+'</button></p>'+creditHtml()+'</div></div>';
}
function expiryBadge(e){
  if(e.status==='expired')return '<span class="badge bad">⛔ '+t().expired+' ('+Math.abs(e.daysLeft)+'d)</span>';
  if(e.status==='today')return '<span class="badge warn">⏰ '+t().useToday+'</span>';
  if(e.status==='soon')return '<span class="badge warn">⚠️ '+e.daysLeft+' '+t().daysLeft+'</span>';
  if(e.status==='used')return '<span class="badge grey">✓ '+t().used+'</span>';
  return '<span class="badge ok">✓ '+e.daysLeft+' '+t().daysLeft+'</span>';
}
function expirySection(){
  var items=state.expiry.slice().sort(function(a,b){return C.expiryStatus(a,todayStr()).daysLeft-C.expiryStatus(b,todayStr()).daysLeft;});
  var rows=items.map(function(it){var e=C.expiryStatus(it,todayStr());
    return '<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:9px 0"><div><b>'+esc(it.name)+'</b> '+expiryBadge(e)+'<br><span class="muted">'+t().opened+': '+esc(it.opened)+' · '+t().useBy+': '+e.useBy+'</span></div>'+
    '<span class="row" style="gap:6px">'+(it.used?'':'<button class="btn secondary small" data-expiry-used="'+it.id+'">✓ '+t().markUsed+'</button>')+
    '<button class="btn secondary small" data-expiry-del="'+it.id+'" aria-label="'+t().delete+'">🗑️</button></span></div>';}).join('');
  return '<section class="card" id="sec-expiry"><h2>🥛 '+t().expiry+'</h2><p class="muted">'+t().expirySub+'</p>'+
  (items.length?rows:'<p class="empty-state">'+t().noExpiry+'</p>')+
  '<div class="grid2"><div><label>'+t().itemName+'</label><input id="x-name" placeholder="Milk / חלב / حليب"></div>'+
  '<div><label>'+t().opened+'</label><input id="x-opened" type="date" value="'+todayStr()+'"></div>'+
  '<div><label>'+t().useWithin+'</label><input id="x-days" type="number" min="0" max="90" value="3"></div></div>'+
  '<p><button class="btn" id="add-expiry">➕ '+t().addItem+'</button></p></section>';
}
function logbookSection(){
  var icons={delivery:'🚚',pest:'🐜',cleaningLog:'🧼',training:'🎓',incident:'⚠️'};
  var rows=state.logbook.slice().reverse().map(function(en){var nd=C.nextDue(en,todayStr());
    return '<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:9px 0"><div>'+icons[en.type]+' <b>'+esc(en.title)+'</b> <span class="badge grey">'+t()[en.type]+'</span><br><span class="muted">'+esc(en.date)+(en.note?' · '+esc(en.note):'')+'</span>'+
    (nd?'<br>'+(nd.overdue?'<span class="badge bad">⏰ '+t().nextDue+': '+nd.due+' ('+t().overdueBy+' '+Math.abs(nd.daysLeft)+'d)</span>':'<span class="badge ok">✓ '+t().nextDue+': '+nd.due+'</span>'):'')+
    '</div><button class="btn secondary small" data-log-del="'+en.id+'" aria-label="'+t().delete+'">🗑️</button></div>';}).join('');
  return '<section class="card" id="sec-logbook"><h2>📒 '+t().logbook+'</h2><p class="muted">'+t().logbookSub+'</p>'+
  (state.logbook.length?rows:'<p class="empty-state">'+t().noLog+'</p>')+
  '<div class="grid2"><div><label>'+t().entryType+'</label><select id="lb-type">'+Object.keys(icons).map(function(k){return '<option value="'+k+'">'+icons[k]+' '+t()[k]+'</option>';}).join('')+'</select></div>'+
  '<div><label>'+t().title+'</label><input id="lb-title" placeholder="…"></div>'+
  '<div><label>'+t().date+'</label><input id="lb-date" type="date" value="'+todayStr()+'"></div>'+
  '<div><label>'+t().everyDays+'</label><input id="lb-every" type="number" min="0" max="365" value="0"></div></div>'+
  '<label>'+t().note+'</label><input id="lb-note" placeholder="…">'+
  '<p><button class="btn" id="add-log">➕ '+t().addEntry+'</button></p></section>';
}
function postersSection(){
  return '<section class="card" id="sec-posters"><h2>🖨️ '+t().posters+'</h2>'+
  '<div class="poster"><div style="font-size:64px">🧼👐</div><h2>'+esc(t().posterHand)+'</h2><p class="muted">'+esc(displayName())+' · SafePlate</p></div>'+
  '<div class="poster"><div style="font-size:64px">⚠️🍽️</div><h2>'+esc(t().posterAllergen)+'</h2><p class="muted">'+esc(displayName())+' · SafePlate</p></div>'+
  '<p class="no-print"><button class="btn secondary" onclick="window.print()">🖨️ '+t().printPosters+'</button></p></section>';
}

// ---- v13 sections: guest checker / fitness / cooking ----
function guestCheckerHtml(dishes){
  dishes=dishes||[];
  if(guestDishIdx>=dishes.length)guestDishIdx=0;
  var dish=dishes[guestDishIdx];
  var r=C.guestAllergenCheck(dish,guestAllergens);
  var result='';
  if(r.status==='conflict')result='<div class="guest-result conflict" role="alert"><div class="guest-big">'+t().guestConflict+'</div><div>'+pills(r.conflicts)+'</div><p><b>'+esc(dish.name)+'</b> · '+t().contains+':</p><div>'+pills(r.dishAllergens)+'</div></div>';
  else if(r.status==='clear')result='<div class="guest-result clear" role="status"><div class="guest-big">'+t().guestClear+'</div><div>'+pills(r.guest)+'</div><p><b>'+esc(dish.name)+'</b> — '+t().guestClearSub+'</p></div>';
  else result='<div class="guest-result unknown"><div class="guest-big">'+t().guestUnknown+'</div><p class="muted">'+t().guestPick+'</p></div>';
  var alt='';
  if(guestAllergens.length&&dishes.length){
    var safe=C.safeDishesForGuest(dishes,guestAllergens).safe;
    alt='<h3>✅ '+t().safeAlt+'</h3>'+(safe.length?'<div class="row" style="gap:6px;flex-wrap:wrap">'+safe.map(function(d){
      return '<button type="button" class="pill" data-guest-dish-pick="'+dishes.indexOf(d)+'">🍽️ '+esc(d.name)+'</button>';}).join('')+'</div>'
      :'<p class="bad">'+t().noSafeAlt+'</p>');
  }
  return '<section class="card guest-card" id="sec-guest-checker"><h2>🚨 '+t().guestCheck+'</h2><p class="muted">'+t().guestSub+'</p>'+
  '<label>'+t().guestAllergy+'</label><div>'+C.ALLERGENS.map(function(a){
    return '<button type="button" class="pill '+(guestAllergens.indexOf(a.id)>=0?'on':'')+'" data-guest-allergen="'+a.id+'" aria-pressed="'+(guestAllergens.indexOf(a.id)>=0)+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+'</div>'+
  '<label>'+t().guestDish+'</label><select id="guest-dish">'+dishes.map(function(d,i){
    return '<option value="'+i+'"'+(i===guestDishIdx?' selected':'')+'>'+esc(d.name)+(d.price?' · '+esc(d.price):'')+'</option>';}).join('')+'</select>'+
  '<div id="guest-result" aria-live="polite">'+result+'</div>'+alt+
  '<p class="disclaimer">⚠️ '+t().guestNote+'</p></section>';
}
function symptomLabel(id){var x=C.SYMPTOMS.filter(function(y){return y.id===id;})[0];return x?x.icon+' '+(x[state.lang]||x.en):id;}
function fitnessSection(){
  var sum=C.fitnessSummary(state.fitness,todayStr());
  var rows=state.fitness.slice().reverse().slice(0,30).map(function(en){
    var st=C.fitnessStatus(en,todayStr());
    var badge=st.status==='fit'?'<span class="badge ok">✓ '+t().fit+'</span>'
      :st.status==='returned'?'<span class="badge warn">↩️ '+t().returned+'</span>'
      :'<span class="badge bad">⛔ '+t().unfit+'</span>';
    return '<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:9px 0"><div><b>'+esc(en.staff||'—')+'</b> '+badge+
    '<br><span class="muted">'+esc(en.date)+' '+esc(en.time||'')+(en.symptoms.length?' · '+en.symptoms.map(symptomLabel).map(esc).join(', '):'')+
    (en.action?'<br>'+esc(en.action):'')+(en.returnDate?'<br>'+t().returnDate+': '+esc(en.returnDate):'')+(en.note?'<br>'+esc(en.note):'')+'</span></div>'+
    '<button class="btn secondary small" data-fit-del="'+en.id+'" aria-label="'+t().delete+'">🗑️</button></div>';}).join('');
  return '<section class="card" id="sec-fitness"><h2>🤒 '+t().fitness+'</h2><p class="muted">'+t().fitnessSub+'</p>'+
  '<p><span class="badge '+(sum.checkedToday?'ok':'warn')+'">'+(sum.checkedToday?'✓':'⏳')+' '+t().fitnessToday+': '+sum.checkedToday+'</span> '+
  (sum.activeUnfit.length?'<span class="badge bad">⛔ '+t().unfitStaff+': '+sum.activeUnfit.map(function(e){return esc(e.staff||'—');}).join(', ')+'</span>':'<span class="badge ok">✓ '+t().fit+'</span>')+'</p>'+
  '<p><button class="btn" id="fit-quick">✓ '+t().fitToday+'</button></p>'+
  '<div class="grid2"><div><label>'+t().staff+'</label><select id="fit-staff">'+staffOptions(currentStaff)+'</select></div>'+
  '<div><label>'+t().date+'</label><input id="fit-date" type="date" value="'+todayStr()+'"></div></div>'+
  '<label>'+t().fitSymptoms+'</label><div>'+C.SYMPTOMS.map(function(x){
    return '<button type="button" class="pill '+(fitSymptoms.indexOf(x.id)>=0?'on':'')+'" data-fit-symptom="'+x.id+'" aria-pressed="'+(fitSymptoms.indexOf(x.id)>=0)+'">'+x.icon+' '+esc(x[state.lang]||x.en)+'</button>';}).join('')+'</div>'+
  '<div class="grid2"><div><label>'+t().fitAction+'</label><select id="fit-action"><option value="">—</option>'+t().fitActions.map(function(a){return '<option>'+esc(a)+'</option>';}).join('')+'</select></div>'+
  '<div><label>'+t().returnDate+'</label><input id="fit-return" type="date" value="'+C.addDays(todayStr(),2)+'"></div></div>'+
  '<label>'+t().note+'</label><input id="fit-note" placeholder="…">'+
  '<p class="muted">ℹ️ '+t().fitHint+'</p>'+
  '<p><button class="btn" id="add-fitness">➕ '+t().addFitness+'</button></p>'+
  (state.fitness.length?rows:'<p class="muted">'+t().noFitness+'</p>')+'</section>';
}
function cookingSection(){
  var st=C.cookingStats(state.cooking);
  var rows=state.cooking.slice().reverse().slice(0,40).map(function(l){
    var e=C.evaluateCooking(l.value);
    return '<tr><td>'+esc(l.date)+'<br><span class="muted">'+esc(l.time||'')+'</span></td><td><b>'+esc(l.dish)+'</b><br><span class="muted">'+esc(t().cookKinds[l.kind]||l.kind)+'</span></td>'+
    '<td><b>'+esc(l.value)+'°C</b><br><span class="badge '+(e.ok?'ok':'bad')+'">'+(e.ok?'✓ ≥75°C':'⛔ <75°C')+'</span></td>'+
    '<td>'+esc(l.staff||'')+'</td><td>'+(l.action?esc(l.action):'')+(l.note?'<br><span class="muted">'+esc(l.note)+'</span>':'')+
    (!e.ok?(l.status==='resolved'?'<br><span class="badge ok">'+t().resolved+'</span>':'<br><button class="btn secondary small" data-resolve-cooking="'+l.id+'">✓ '+t().resolve+'</button>'):'')+
    '</td><td><button class="btn secondary small" data-del-cooking="'+l.id+'" aria-label="'+t().delete+'">🗑️</button></td></tr>';}).join('');
  return '<section class="card" id="sec-cooking"><h2>🍳 '+t().cooking+'</h2><p class="muted">'+t().cookingSub+'</p>'+
  '<p class="muted">'+st.total+' '+t().logs+' · '+st.compliance+'% ≥75°C · '+st.below+' <75°C'+(st.open?' · <span class="badge bad">⚠️ '+st.open+' '+t().open+'</span>':'')+'</p>'+
  '<div class="grid2"><div><label>'+t().cookDish+'</label><input id="c-dish" list="dish-names" placeholder="🍗 …"><datalist id="dish-names">'+state.dishes.map(function(d){return '<option value="'+esc(d.name)+'">';}).join('')+'</datalist></div>'+
  '<div><label>'+t().cookKind+'</label><select id="c-kind"><option value="cooking">🍳 '+t().cookKinds.cooking+'</option><option value="reheating">♨️ '+t().cookKinds.reheating+'</option></select></div>'+
  '<div><label>'+t().coreTemp+'</label><div class="stepper"><button type="button" class="btn secondary" data-cook-step="-1" aria-label="-1">−</button><input id="c-value" type="number" step="0.5" inputmode="decimal" value="75"><button type="button" class="btn secondary" data-cook-step="1" aria-label="+1">+</button></div>'+
  '<div class="row" style="gap:4px;margin-top:6px">'+[60,65,70,74,75,80,90].map(function(v){return '<button type="button" class="pill" data-cook-preset="'+v+'">'+v+'°</button>';}).join('')+'</div></div>'+
  '<div><label>'+t().staff+'</label><select id="c-staff">'+staffOptions(currentStaff)+'</select></div></div>'+
  '<label>'+t().note+'</label><input id="c-note" placeholder="…">'+
  '<div id="cook-feedback" aria-live="polite"></div><div id="cook-action-box"></div>'+
  '<p><button class="btn" id="add-cooking">➕ '+t().addCooking+'</button></p>'+
  '<h3>'+t().cookHistory+'</h3>'+(state.cooking.length?'<div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().cookDish+'</th><th>°C</th><th>'+t().staff+'</th><th>'+t().actionTaken+'</th><th></th></tr>'+rows+'</table></div>':'<p class="muted">'+t().noCooking+'</p>')+'</section>';
}

// ---- v16: always-visible Start / Business setup card (Home + Settings) ----
var S16={
en:{setupDemoSub:'You are exploring demo data. Start your business to clear the sample café and enter your real name, fridges, dishes and staff.',setupBizTitle:'Business setup',setupBizSub:'Your business is active. Edit your profile, fridges and staff — or reset back to demo data to explore again.',editProfile:'Edit business profile',backToDemo:'Reset to demo',confirmBackToDemo:'Reset to demo data? This replaces your current records with sample data. Export a backup first if unsure.'},
ar:{setupDemoSub:'أنت تستكشف بيانات تجريبية. ابدأ عملك لمسح المقهى النموذجي وإدخال اسمك الحقيقي وثلاجاتك وأطباقك وطاقمك.',setupBizTitle:'إعداد العمل',setupBizSub:'عملك مفعّل. عدّل ملفك وثلاجاتك وطاقمك — أو أعد البيانات التجريبية للاستكشاف من جديد.',editProfile:'تعديل ملف العمل',backToDemo:'إعادة البيانات التجريبية',confirmBackToDemo:'إعادة البيانات التجريبية؟ هذا يستبدل سجلاتك الحالية ببيانات نموذجية. صدّر نسخة احتياطية أولًا إن لم تكن متأكدًا.'},
he:{setupDemoSub:'אתם חוקרים נתוני דמו. התחילו את העסק כדי למחוק את בית הקפה לדוגמה ולהזין את השם, המקררים, המנות והצוות האמיתיים שלכם.',setupBizTitle:'הגדרת העסק',setupBizSub:'העסק שלכם פעיל. ערכו פרופיל, מקררים וצוות — או אפסו בחזרה לנתוני דמו כדי לחקור שוב.',editProfile:'עריכת פרופיל העסק',backToDemo:'איפוס לדמו',confirmBackToDemo:'לאפס לנתוני דמו? זה יחליף את הרשומות הנוכחיות בנתוני דוגמה. ייצאו גיבוי קודם אם אינכם בטוחים.'}};
['en','ar','he'].forEach(function(l){Object.keys(S16[l]).forEach(function(k){I[l][k]=S16[l][k];});});
function setupCardHtml(){
  if(state.mode==='demo')return '<section class="card setup-card no-print" id="sec-start-business"><h2>🚀 '+t().startMine+'</h2>'+
    '<p>🧪 '+t().demoBanner+'</p><p class="muted">'+t().setupDemoSub+'</p>'+
    '<p><button class="btn js-start-mine" id="start-mine">🚀 '+t().startMine+'</button></p></section>';
  return '<section class="card setup-card no-print" id="sec-start-business"><h2>🏪 '+t().setupBizTitle+'</h2>'+
    '<p><b>'+esc(displayName())+'</b> · '+t().myBusiness+'</p><p class="muted">'+t().setupBizSub+'</p>'+
    '<p class="row"><button class="btn" data-guide-go="settings:sec-profile">✏️ '+t().editProfile+'</button>'+
    '<button class="btn secondary" data-guide-go="settings:sec-equipment">🧊 '+t().equipment+'</button>'+
    '<button class="btn secondary js-reset-demo">🧪 '+t().backToDemo+'</button></p></section>';
}

// ---- v17 Wolt-style home: categories, promos, tracker, pins, repeat, sheets ----
var S17={
en:{greetMorning:'Good morning',greetDay:'Good day',greetEvening:'Good evening',greetNight:'Good night',whatToday:'What does your kitchen need today?',searchHome:'Search tools, dishes, fridges…',catAll:'All',catDaily:'Daily safety',catFood:'Food & allergens',catCustomers:'Customers',catFun:'Fun & training',catReports:'Reports',catEmergency:'Emergency',forYou:'For you',smartSub:'Picked from your records right now',pinned:'Pinned favourites',recent:'Recently used',pinHint:'Tap ☆ on any tool to pin it here',recentHint:'Tools you open will appear here',categories:'Browse like a menu',quickActions:'Quick actions',liveRoutine:'Live routine tracker',routineDone:'Routine complete — send the handover 🎉',stepsLeft:'steps left',aboutMin:'about',min:'min',continueStep:'Continue',repeatTitle:'Repeat yesterday',repeatSub:'Same routine, fresh measurements. Yesterday is only a guide — measure now, never copy old readings.',repeatBtn:'Start repeat',repeatNone:'No temperature logs yesterday yet. Log today and tomorrow this becomes one tap.',yesterdayWas:'yesterday',measureNow:'Measure now °C',saveReading:'Save reading',repeatChecks:'Yesterday checks',repeatChecksSub:'Open today’s checklist and tick only what you really do now.',openChecks:'Open checks',promoChallenge:'Daily challenge',promoStreak:'Your streak',promoRescue:'Rescue a bag tonight',promoTip:'Saffy tip',close:'Close',openTool:'Open',pin:'Pin',unpin:'Unpin',toolCount:'tools',reasonAlerts:'Open alert needs action',reasonFitness:'Fitness check missing',reasonTemps:'Fridges still to log',reasonExpiry:'Expiry needs attention',reasonOpening:'Opening checks left',reasonChange:'Allergen change to read',reasonCooking:'Cooking alert open',reasonClosing:'Closing time soon',reasonRescue:'Evening rescue opportunity',reasonCleaning:'Cleaning checks left',reasonChallenge:'+15 stars waiting',reasonBackup:'Backup due',reasonAsk:'Ask Saffy anything',reasonGames:'Train in 60 seconds',stepFitness:'Fitness',stepTemps:'Temps',stepOpening:'Opening',stepExpiry:'Expiry',stepCleaning:'Cleaning',stepClosing:'Closing',stepHandover:'Handover',descTemps:'Log every fridge fast',descChecks:'Opening, cleaning, closing',descFitness:'Fit-to-work check',descCooking:'Core temp ≥75°C',descExpiry:'Use-by countdowns',descDanger:'Food-out bacteria clock',descHandover:'WhatsApp summary',descStickers:'Scan a fridge to log',descMatrix:'Dish → allergen matrix',descGuest:'Guest allergy checker',descLabels:'Print use-by labels',descChange:'Supplier/recipe changes',descQr:'Customer allergen menu',descRescue:'Sell tonight’s surplus',descPosters:'Handwash & allergy posters',descGames:'60-second training',descChallenge:'Daily +15 stars',descBadges:'Your badge shelf',descAsk:'Chat with Saffy',descReports:'Weekly compliance',descInspection:'Inspector pack & backup',descLogbook:'Deliveries, pest, training',descTrend:'14-day trend',descEmergency:'Allergy emergency card',descSettings:'Profile, equipment, backup',descGuide:'How SafePlate works',descFinder:'Search everything'},
ar:{greetMorning:'صباح الخير',greetDay:'نهارك سعيد',greetEvening:'مساء الخير',greetNight:'ليلة سعيدة',whatToday:'شو بيحتاج مطبخك اليوم؟',searchHome:'ابحث عن أدوات، أطباق، ثلاجات…',catAll:'الكل',catDaily:'سلامة يومية',catFood:'أكل وحساسية',catCustomers:'زبائن',catFun:'لعب وتدريب',catReports:'تقارير',catEmergency:'طوارئ',forYou:'إلك',smartSub:'مختارة من سجلّاتك هلا',pinned:'المفضلة المثبتة',recent:'استخدمتها مؤخرًا',pinHint:'اضغط ☆ على أي أداة لتثبيتها هون',recentHint:'الأدوات اللي بتفتحها بتظهر هون',categories:'تصفح مثل قائمة',quickActions:'إجراءات سريعة',liveRoutine:'متتبع الروتين المباشر',routineDone:'الروتين خلص — ابعث التسليم 🎉',stepsLeft:'خطوات باقية',aboutMin:'حوالي',min:'دقائق',continueStep:'كمّل',repeatTitle:'كرر مبارح',repeatSub:'نفس الروتين، قياسات جديدة. مبارح دليل بس — قيس هلا، ولا تنسخ قراءات قديمة أبدًا.',repeatBtn:'ابدأ التكرار',repeatNone:'ما في سجلّات حرارة مبارح بعد. سجّل اليوم وبكرة بتصير بضغطة.',yesterdayWas:'مبارح',measureNow:'قيس هلا °C',saveReading:'احفظ القراءة',repeatChecks:'فحوصات مبارح',repeatChecksSub:'افتح قائمة اليوم وعلّم بس على اللي بتعمله فعلًا هلا.',openChecks:'افتح الفحوصات',promoChallenge:'تحدي اليوم',promoStreak:'سلسلتك',promoRescue:'أنقذ كيس الليلة',promoTip:'نصيحة صافي',close:'إغلاق',openTool:'افتح',pin:'ثبّت',unpin:'إلغاء التثبيت',toolCount:'أدوات',reasonAlerts:'تنبيه مفتوح يحتاج إجراء',reasonFitness:'فحص اللياقة ناقص',reasonTemps:'ثلاجات بعدها ما تسجلت',reasonExpiry:'انتهاء صلاحية يحتاج انتباه',reasonOpening:'فحوصات الافتتاح باقية',reasonChange:'تغيير حساسية للقراءة',reasonCooking:'تنبيه طبخ مفتوح',reasonClosing:'قرب وقت الإغلاق',reasonRescue:'فرصة إنقاذ مسائية',reasonCleaning:'فحوصات التنظيف باقية',reasonChallenge:'+15 نجمة بانتظارك',reasonBackup:'النسخ الاحتياطي مستحق',reasonAsk:'اسأل صافي أي شيء',reasonGames:'تدرّب بـ60 ثانية',stepFitness:'لياقة',stepTemps:'حرارات',stepOpening:'افتتاح',stepExpiry:'صلاحية',stepCleaning:'تنظيف',stepClosing:'إغلاق',stepHandover:'تسليم',descTemps:'سجّل كل ثلاجة بسرعة',descChecks:'افتتاح، تنظيف، إغلاق',descFitness:'فحص لياقة للشغل',descCooking:'حرارة قلب ≥75°',descExpiry:'عدّادات انتهاء',descDanger:'ساعة بكتيريا الأكل برا',descHandover:'ملخص واتساب',descStickers:'امسح ثلاجة للتسجيل',descMatrix:'طبق ← جدول حساسية',descGuest:'فاحص حساسية الزبون',descLabels:'اطبع ملصقات انتهاء',descChange:'تغييرات مورّد/وصفة',descQr:'قائمة حساسية للزبون',descRescue:'بيع فائض الليلة',descPosters:'ملصقات غسل وحساسية',descGames:'تدريب 60 ثانية',descChallenge:'+15 نجمة يوميًا',descBadges:'رف شاراتك',descAsk:'احكي مع صافي',descReports:'امتثال أسبوعي',descInspection:'ملف مفتش ونسخ احتياطي',descLogbook:'توصيل، حشرات، تدريب',descTrend:'اتجاه 14 يوم',descEmergency:'بطاقة طوارئ حساسية',descSettings:'ملف، معدات، نسخ احتياطي',descGuide:'كيف يشتغل SafePlate',descFinder:'ابحث عن كل شيء'},
he:{greetMorning:'בוקר טוב',greetDay:'יום טוב',greetEvening:'ערב טוב',greetNight:'לילה טוב',whatToday:'מה המטבח שלכם צריך היום?',searchHome:'חיפוש כלים, מנות, מקררים…',catAll:'הכול',catDaily:'בטיחות יומית',catFood:'מזון ואלרגנים',catCustomers:'לקוחות',catFun:'משחק ואימון',catReports:'דוחות',catEmergency:'חירום',forYou:'בשבילכם',smartSub:'נבחר מהרשומות שלכם עכשיו',pinned:'מועדפים נעוצים',recent:'בשימוש לאחרונה',pinHint:'הקישו ☆ על כלי כדי לנעוץ אותו כאן',recentHint:'כלים שתפתחו יופיעו כאן',categories:'דפדפו כמו בתפריט',quickActions:'פעולות מהירות',liveRoutine:'מעקב שגרה חי',routineDone:'השגרה הושלמה — שלחו מסירה 🎉',stepsLeft:'צעדים נותרו',aboutMin:'בערך',min:'דקות',continueStep:'המשך',repeatTitle:'חזרה על אתמול',repeatSub:'אותה שגרה, מדידות טריות. אתמול הוא רק מדריך — מדדו עכשיו, לעולם אל תעתיקו קריאות ישנות.',repeatBtn:'התחלת חזרה',repeatNone:'עדיין אין רישומי טמפרטורה מאתמול. רשמו היום ומחר זה יהיה בהקשה אחת.',yesterdayWas:'אתמול',measureNow:'מדדו עכשיו °C',saveReading:'שמירת קריאה',repeatChecks:'בדיקות אתמול',repeatChecksSub:'פתחו את רשימת היום וסמנו רק מה שאתם באמת עושים עכשיו.',openChecks:'פתיחת בדיקות',promoChallenge:'אתגר יומי',promoStreak:'הרצף שלכם',promoRescue:'הצילו שקית הערב',promoTip:'טיפ מסאפי',close:'סגירה',openTool:'פתיחה',pin:'נעיצה',unpin:'ביטול נעיצה',toolCount:'כלים',reasonAlerts:'התראה פתוחה דורשת פעולה',reasonFitness:'חסרה בדיקת כשירות',reasonTemps:'מקררים עדיין לרישום',reasonExpiry:'תפוגה דורשת תשומת לב',reasonOpening:'בדיקות פתיחה נותרו',reasonChange:'שינוי אלרגנים לקריאה',reasonCooking:'התראת בישול פתוחה',reasonClosing:'זמן סגירה מתקרב',reasonRescue:'הזדמנות הצלה ערבית',reasonCleaning:'בדיקות ניקיון נותרו',reasonChallenge:'+15 כוכבים מחכים',reasonBackup:'גיבוי הגיע זמן',reasonAsk:'שאלו את סאפי הכול',reasonGames:'אימון ב-60 שניות',stepFitness:'כשירות',stepTemps:'טמפרטורות',stepOpening:'פתיחה',stepExpiry:'תפוגה',stepCleaning:'ניקיון',stepClosing:'סגירה',stepHandover:'מסירה',descTemps:'רשמו כל מקרר מהר',descChecks:'פתיחה, ניקיון, סגירה',descFitness:'בדיקת כשירות לעבודה',descCooking:'טמפרטורת ליבה ≥75°',descExpiry:'ספירה לאחור לתפוגה',descDanger:'שעון חיידקי מזון בחוץ',descHandover:'סיכום וואטסאפ',descStickers:'סרקו מקרר לרישום',descMatrix:'מנה ← טבלת אלרגנים',descGuest:'בודק אלרגיית אורח',descLabels:'הדפסת מדבקות תפוגה',descChange:'שינויי ספק/מתכון',descQr:'תפריט אלרגנים ללקוח',descRescue:'מכרו עודפי הערב',descPosters:'פוסטרי שטיפה ואלרגיה',descGames:'אימון 60 שניות',descChallenge:'+15 כוכבים ביום',descBadges:'מדף התגים שלכם',descAsk:'צ׳אט עם סאפי',descReports:'ציות שבועי',descInspection:'תיק מבקר וגיבוי',descLogbook:'משלוחים, מזיקים, הדרכה',descTrend:'מגמת 14 יום',descEmergency:'כרטיס חירום אלרגיה',descSettings:'פרופיל, ציוד, גיבוי',descGuide:'איך SafePlate עובד',descFinder:'חיפוש הכול'}};
['en','ar','he'].forEach(function(l){Object.keys(S17[l]).forEach(function(k){I[l][k]=S17[l][k];});});

// ---- v19 halal/kosher + welcome table ----
var V19={
en:{catInclusive:'Halal · Kosher · Dietary',dietTitle:'Halal, kosher & dietary',dietSub:'Tag dishes, track certificates, and let customers filter with confidence. SafePlate records what you declare — it does not certify or give religious rulings.',dietTags:'Dietary tags (tap)',dietFlags:'Ingredient flags (tap if present)',kosherType:'Kosher type',kosherNone:'Not set',pareve:'Pareve',meatType:'Meat (basari)',dairyType:'Dairy (chalavi)',certStatus:'Certification status',certNone:'Not claimed',certSelf:'Self-declared by owner',certCertified:'Certified (certificate held)',certifier:'Certifier name',certExpiry:'Certificate expiry',certDisclaimer:'“Self-declared” means the owner says so — it is not a certificate. Always check the actual certificate and ask the business. SafePlate does not certify halal/kosher and does not give religious rulings.',certExpired:'Certificate EXPIRED',certExpiring:'Certificate expiring soon',certOk:'Certificate on file',certSelfBadge:'Self-declared',daysLeftWord:'days left',certAlerts:'Certificate alerts',noCertAlerts:'No certificate alerts 🎉',dietCounts:'dishes tagged',showOnly:'Show only:',avoidFlags:'Hide dishes with:',certifiedOnly:'Certified only (halal/kosher)',dietFilterNote:'Tags are set by the business. When in doubt, ask us before ordering.',flagSuggest:'Saffy spotted possible flags — tap to confirm:',descDiet:'Halal/kosher tags & certificates',askDiet:'Here are the tagged dishes. “Self-declared” is the owner’s word, not a certificate — always check the certificate and ask the business.',reasonCert:'Certificate expiring',welcomeTable:'Welcome Table',separationNote:'Meat/dairy separation and halal separation are recorded in daily checks — boards, knives and storage apart.',certSummary:'Certificates',selfDeclaredCount:'self-declared',certifiedCount:'certified'},
ar:{catInclusive:'حلال · كوشير · غذائي',dietTitle:'حلال وكوشير وأنظمة غذائية',dietSub:'وسم الأطباق، تتبّع الشهادات، وخلّي الزبائن يفلتروا بثقة. SafePlate يسجّل ما تعلنه — لا يمنح شهادات ولا يفتي دينيًا.',dietTags:'وسوم غذائية (اضغط)',dietFlags:'علامات مكونات (اضغط إن وُجدت)',kosherType:'نوع الكوشير',kosherNone:'غير محدد',pareve:'باريف (لا لحم لا حليب)',meatType:'لحمي',dairyType:'حلبي',certStatus:'حالة الشهادة',certNone:'لا ادعاء',certSelf:'إعلان ذاتي من المالك',certCertified:'معتمد (شهادة موجودة)',certifier:'اسم جهة الشهادة',certExpiry:'انتهاء الشهادة',certDisclaimer:'«إعلان ذاتي» يعني كلام المالك — ليست شهادة. افحص الشهادة الفعلية واسأل المحل دائمًا. SafePlate لا يمنح شهادات حلال/كوشير ولا يفتي دينيًا.',certExpired:'الشهادة منتهية',certExpiring:'الشهادة تنتهي قريبًا',certOk:'شهادة مسجلة',certSelfBadge:'إعلان ذاتي',daysLeftWord:'يوم متبقي',certAlerts:'تنبيهات الشهادات',noCertAlerts:'لا تنبيهات شهادات 🎉',dietCounts:'طبق موسوم',showOnly:'اعرض فقط:',avoidFlags:'اخفِ الأطباق مع:',certifiedOnly:'معتمد فقط (حلال/كوشير)',dietFilterNote:'الوسوم يحددها المحل. عند الشك اسألنا قبل الطلب.',flagSuggest:'صافي لمح علامات محتملة — اضغط للتأكيد:',descDiet:'وسوم حلال/كوشير وشهادات',askDiet:'هذه الأطباق الموسومة. «إعلان ذاتي» كلام المالك وليست شهادة — افحص الشهادة واسأل المحل دائمًا.',reasonCert:'شهادة تنتهي',welcomeTable:'طاولة مرحبة',separationNote:'فصل اللحم/الحليب وفصل الحلال مسجلان في الفحوصات اليومية — ألواح وسكاكين وتخزين منفصلة.',certSummary:'الشهادات',selfDeclaredCount:'إعلان ذاتي',certifiedCount:'معتمد'},
he:{catInclusive:'חלאל · כשרות · תזונה',dietTitle:'חלאל, כשרות ותזונה',dietSub:'סמנו מנות, עקבו אחרי תעודות, ותנו ללקוחות לסנן בביטחון. SafePlate רושם מה שאתם מצהירים — הוא לא מסמיך ולא נותן פסיקה דתית.',dietTags:'תגי תזונה (לחצו)',dietFlags:'סימוני מרכיבים (לחצו אם קיים)',kosherType:'סוג כשרות',kosherNone:'לא הוגדר',pareve:'פרווה',meatType:'בשרי',dairyType:'חלבי',certStatus:'סטטוס תעודה',certNone:'לא נטען',certSelf:'הצהרה עצמית של הבעלים',certCertified:'מוסמך (יש תעודה)',certifier:'שם הגוף המסמיך',certExpiry:'תפוגת תעודה',certDisclaimer:'«הצהרה עצמית» היא דברי הבעלים — זו לא תעודה. תמיד בדקו את התעודה עצמה ושאלו את העסק. SafePlate לא מסמיך חלאל/כשרות ולא נותן פסיקה דתית.',certExpired:'התעודה פגה',certExpiring:'התעודה פגה בקרוב',certOk:'תעודה רשומה',certSelfBadge:'הצהרה עצמית',daysLeftWord:'ימים נותרו',certAlerts:'התראות תעודות',noCertAlerts:'אין התראות תעודות 🎉',dietCounts:'מנות מסומנות',showOnly:'להציג רק:',avoidFlags:'להסתיר מנות עם:',certifiedOnly:'מוסמך בלבד (חלאל/כשר)',dietFilterNote:'התגים נקבעים על ידי העסק. בספק שאלו אותנו לפני הזמנה.',flagSuggest:'סאפי זיהה סימונים אפשריים — לחצו לאישור:',descDiet:'תגי חלאל/כשרות ותעודות',askDiet:'אלה המנות המסומנות. «הצהרה עצמית» היא דברי הבעלים, לא תעודה — תמיד בדקו תעודה ושאלו את העסק.',reasonCert:'תעודה פגה',welcomeTable:'שולחן מזמין',separationNote:'הפרדת בשר/חלב והפרדת חלאל רשומות בבדיקות היומיות — קרשים, סכינים ואחסון בנפרד.',certSummary:'תעודות',selfDeclaredCount:'הצהרה עצמית',certifiedCount:'מוסמך'}};
['en','ar','he'].forEach(function(l){Object.keys(V19[l]).forEach(function(k){I[l][k]=V19[l][k];});});

var homeCat='all', homeQuery='', sheetState=null;
function toolDefs(){
  var L=t();
  return [
   {id:'temps',icon:'🌡️',cat:'daily',title:L.quickLog,desc:L.descTemps,tab:'temps',anchor:'log-form',grad:'g-teal'},
   {id:'checks',icon:'✅',cat:'daily',title:L.quickChecks,desc:L.descChecks,tab:'checks',anchor:'sec-checks-opening',grad:'g-green'},
   {id:'fitness',icon:'🤒',cat:'daily',title:L.fitness,desc:L.descFitness,tab:'checks',anchor:'sec-fitness',grad:'g-rose'},
   {id:'cooking',icon:'🍳',cat:'daily',title:L.cooking,desc:L.descCooking,tab:'temps',anchor:'sec-cooking',grad:'g-amber'},
   {id:'expiry',icon:'🥛',cat:'daily',title:L.expiry||L.expiringSoon,desc:L.descExpiry,tab:'more',anchor:'sec-expiry',grad:'g-blue'},
   {id:'danger',icon:'🦠',cat:'daily',title:L.danger,desc:L.descDanger,tab:'home',anchor:'sec-danger',grad:'g-purple'},
   {id:'handover',icon:'💬',cat:'daily',title:L.handover,desc:L.descHandover,tab:'home',anchor:'sec-handover',grad:'g-green'},
   {id:'stickers',icon:'🏷️',cat:'daily',title:L.stickers,desc:L.descStickers,tab:'temps',anchor:'sec-stickers',grad:'g-teal'},
   {id:'matrix',icon:'🍽️',cat:'food',title:L.matrix,desc:L.descMatrix,tab:'dishes',anchor:'sec-matrix',grad:'g-amber'},
   {id:'guest',icon:'🚨',cat:'food',title:L.guestCheck,desc:L.descGuest,tab:'dishes',anchor:'sec-guest-checker',grad:'g-rose'},
   {id:'labels',icon:'🏷️',cat:'food',title:L.labels,desc:L.descLabels,tab:'dishes',anchor:'sec-labels',grad:'g-blue'},
   {id:'change-guard',icon:'🔄',cat:'food',title:L.changeGuard,desc:L.descChange,tab:'dishes',anchor:'sec-change-guard',grad:'g-purple'},
   {id:'diet',icon:'🤲',cat:'inclusive',title:L.dietTitle,desc:L.descDiet,tab:'dishes',anchor:'sec-diet',grad:'g-green'},   {id:'qr',icon:'📱',cat:'customers',title:L.menu,desc:L.descQr,tab:'menu',anchor:'sec-qr',grad:'g-teal'},
   {id:'rescue',icon:'🛍️',cat:'customers',title:L.rescueBag,desc:L.descRescue,tab:'more',anchor:'sec-rescue',grad:'g-green'},
   {id:'posters',icon:'🖨️',cat:'customers',title:L.posters||L.descPosters,desc:L.descPosters,tab:'more',anchor:'sec-posters',grad:'g-blue'},
   {id:'games',icon:'🎮',cat:'fun',title:L.play,desc:L.descGames,tab:'home',anchor:'sec-play',grad:'g-purple'},
   {id:'challenge',icon:'⭐',cat:'fun',title:L.challenge,desc:L.descChallenge,tab:'home',anchor:'sec-challenge',grad:'g-amber'},
   {id:'badges',icon:'🏅',cat:'fun',title:L.badges,desc:L.descBadges,tab:'home',anchor:'sec-badges',grad:'g-amber'},
   {id:'ask',icon:'🦉',cat:'fun',title:L.askSaffy,desc:L.descAsk,tab:'ask',anchor:'sec-ask',grad:'g-teal'},
   {id:'reports',icon:'📊',cat:'reports',title:L.weekly,desc:L.descReports,tab:'more',anchor:'sec-reports',grad:'g-blue'},
   {id:'inspection',icon:'🗂️',cat:'reports',title:L.exportTitle,desc:L.descInspection,tab:'more',anchor:'sec-inspection',grad:'g-green'},
   {id:'logbook',icon:'📒',cat:'reports',title:L.logbook,desc:L.descLogbook,tab:'more',anchor:'sec-logbook',grad:'g-amber'},
   {id:'trend',icon:'📈',cat:'reports',title:L.trend||L.descTrend,desc:L.descTrend,tab:'home',anchor:'sec-trend',grad:'g-teal'},
   {id:'emergency',icon:'🚨',cat:'emergency',title:L.emergency,desc:L.descEmergency,tab:'more',anchor:'sec-emergency',grad:'g-rose'},
   {id:'settings',icon:'⚙️',cat:'reports',title:L.settings,desc:L.descSettings,tab:'settings',anchor:'sec-settings',grad:'g-blue'},
   {id:'guide',icon:'❓',cat:'fun',title:g().help,desc:L.descGuide,tab:'guide',anchor:'sec-guide',grad:'g-green'},
   {id:'finder',icon:'🔍',cat:'reports',title:L.allFeatures,desc:L.descFinder,tab:'finder',anchor:null,grad:'g-purple'}
  ];
}
function toolById(id){return toolDefs().filter(function(x){return x.id===id;})[0];}
function uiPrefs(){if(!state.settings.ui)state.settings.ui={pins:[],recent:[]};return state.settings.ui;}
function recordRecent(id){if(!toolById(id))return;uiPrefs().recent=C.pushRecent(uiPrefs().recent,id);save(true);}
function openTool(id){
  var tool=toolById(id);if(!tool)return;recordRecent(id);sheetState=null;setupMode=false;
  if(id==='finder')focusFinder=true;
  if(tool.tab==='settings')rememberSettingsOrigin();
  tab=tool.tab;pendingAnchor=tool.anchor||null;render();if(!pendingAnchor)window.scrollTo(0,0);
}
function greeting(){var h=new Date().getHours();return h<5?t().greetNight:h<12?t().greetMorning:h<18?t().greetDay:h<23?t().greetEvening:t().greetNight;}
function toolCard(tool,reason){
  var pinned=uiPrefs().pins.indexOf(tool.id)>=0;
  return '<article class="tool-card"><button class="tool-main" data-tool="'+tool.id+'"><span class="tool-ic '+tool.grad+'">'+tool.icon+'</span><span class="tool-txt"><b>'+esc(tool.title)+'</b><small>'+esc(reason||tool.desc)+'</small></span><span class="tool-go" aria-hidden="true">›</span></button>'+
  '<button class="pin-btn'+(pinned?' pinned':'')+'" data-pin="'+tool.id+'" aria-label="'+esc(pinned?t().unpin:t().pin)+' '+esc(tool.title)+'" aria-pressed="'+pinned+'">'+(pinned?'★':'☆')+'</button></article>';
}
function reasonText(r){var m={'cert-expiry':t().reasonCert,'open-alerts':t().reasonAlerts,'fitness-missing':t().reasonFitness,'temps-missing':t().reasonTemps,'expiry-urgent':t().reasonExpiry,'opening-left':t().reasonOpening,'change-pending':t().reasonChange,'cooking-open':t().reasonCooking,'closing-time':t().reasonClosing,'rescue-evening':t().reasonRescue,'cleaning-left':t().reasonCleaning,'challenge-open':t().reasonChallenge,'backup-due':t().reasonBackup,'ask-saffy':t().reasonAsk,'train':t().reasonGames};return m[r]||'';}
function woltHomeHtml(d,mood,saffyMsg,streak,pts,tip){
  var cats=[['all','🍽️',t().catAll],['daily','🌡️',t().catDaily],['food','🥜',t().catFood],['inclusive','🤲',t().catInclusive],['customers','📱',t().catCustomers],['fun','🎮',t().catFun],['reports','📊',t().catReports],['emergency','🚨',t().catEmergency]];
  var tools=toolDefs();
  var visibleCats=cats.slice(1).filter(function(c){return homeCat==='all'||homeCat===c[0];});
  var suggestions=C.smartSuggestions(state,todayStr(),new Date().getHours()).slice(0,6);
  var suggestMap={alerts:'temps',fitness:'fitness',temps:'temps',expiry:'expiry',opening:'checks',cleaning:'checks',closing:'checks',cooking:'cooking','change-guard':'change-guard',rescue:'rescue',diet:'diet',challenge:'challenge',backup:'inspection',ask:'ask',games:'games'};
  var pins=uiPrefs().pins.map(toolById).filter(Boolean);
  var recent=uiPrefs().recent.map(toolById).filter(Boolean);
  var tracker=C.routineTracker(state,todayStr());
  var cur=tracker.current>=0?tracker.steps[tracker.current]:null;
  var stepNames={fitness:t().stepFitness,temps:t().stepTemps,opening:t().stepOpening,expiry:t().stepExpiry,cleaning:t().stepCleaning,closing:t().stepClosing,handover:t().stepHandover};
  var repeat=C.repeatPlan(state,todayStr());
  var searchResults='';
  if(homeQuery.trim()){
    var res=C.searchCatalog(catalog(),homeQuery).slice(0,8);lastCatalog=res;
    searchResults='<div class="home-search-results" id="home-search-results">'+(res.length?res.map(findItemHtml).join(''):'<p class="muted">'+t().noResults+'</p>')+'</div>';
  }
  var html='<section class="wolt-hero" id="sec-home"><div class="wolt-top"><div><p class="wolt-greet">'+greeting()+' 👋</p><h1>'+esc(displayName()||'SafePlate')+'</h1><p class="wolt-sub">'+t().whatToday+'</p></div><span class="wolt-mode">'+(state.mode==='demo'?'🧪 '+t().demoMode:'🏪 '+t().myBusiness)+'</span></div>'+
    saffyHtml(mood,saffyMsg)+
    '<label class="sr-only" for="home-search">'+t().finder+'</label><div class="wolt-search"><span aria-hidden="true">🔍</span><input id="home-search" type="search" value="'+esc(homeQuery)+'" placeholder="'+esc(t().searchHome)+'" autocomplete="off"><button data-goto="finder" aria-label="'+esc(t().allFeatures)+'">☰</button></div>'+searchResults+
    '<div class="chip-row" role="tablist" aria-label="'+esc(t().categories)+'">'+cats.map(function(c){var on=homeCat===c[0];return '<button type="button" class="cat-chip'+(on?' active':'')+'" data-home-cat="'+c[0]+'" role="tab" aria-selected="'+on+'">'+(on?'<span class="cat-chip-check" aria-hidden="true">✓</span>':'')+'<span class="cat-chip-ic" aria-hidden="true">'+c[1]+'</span><span class="cat-chip-label">'+esc(c[2])+'</span></button>';}).join('')+'</div>'+
    (function(){var sel=cats.filter(function(c){return c[0]===homeCat;})[0]||cats[0];
      var list=homeCat==='all'?tools:tools.filter(function(x){return x.cat===homeCat;});
      return '<div class="cat-results" id="home-cat-results" aria-live="polite"><div class="cat-results-head"><b>'+sel[1]+' '+esc(sel[2])+'</b><span>'+list.length+' '+t().toolCount+'</span></div>'+
      '<div class="cat-results-row">'+list.map(function(x){return '<button type="button" class="cat-tool" data-tool="'+x.id+'"><span>'+x.icon+'</span><b>'+esc(x.title)+'</b></button>';}).join('')+'</div></div>';})()+
    '</section>';
  html+='<section class="tracker-card" id="sec-tracker"><div class="row" style="justify-content:space-between"><h2>🛵 '+t().liveRoutine+'</h2><span class="badge '+(tracker.percent===100?'ok':'warn')+'">'+tracker.done+'/'+tracker.total+' · '+tracker.percent+'%</span></div>'+
    '<div class="progress tracker-bar"><i style="width:'+tracker.percent+'%"></i></div><div class="tracker-steps">'+tracker.steps.map(function(s){return '<button class="tracker-step '+s.status+'" data-tracker="'+s.id+'" aria-label="'+esc(stepNames[s.id])+'"><span>'+(s.status==='done'?'✓':s.status==='alert'?'⚠️':s.icon)+'</span><small>'+esc(stepNames[s.id])+'</small></button>';}).join('')+'</div>'+
    (cur?'<p class="muted">'+tracker.remaining+' '+t().stepsLeft+' · '+t().aboutMin+' '+tracker.etaMinutes+' '+t().min+'</p><p><button class="btn" data-tracker="'+cur.id+'">'+cur.icon+' '+t().continueStep+': '+esc(stepNames[cur.id])+' ›</button></p>':'<p class="ok">'+t().routineDone+'</p>')+'</section>';
  html+='<section class="wolt-section"><div class="section-head"><h2>✨ '+t().forYou+'</h2><span>'+t().smartSub+'</span></div><div class="tool-row">'+
    suggestions.map(function(s){var tool=toolById(suggestMap[s.id]);return tool?toolCard(tool,reasonText(s.reason)):'';}).join('')+'</div></section>';
  html+='<section class="repeat-card" id="sec-repeat"><div class="repeat-ic">🔁</div><div class="grow"><h2>'+t().repeatTitle+'</h2><p>'+t().repeatSub+'</p><p class="muted">'+repeat.units.length+' 🌡️ · '+repeat.pendingUnits+' '+t().stepsLeft+' · ✅ '+repeat.yesterdayChecksPercent+'% → '+repeat.todayChecksPercent+'%</p></div><button class="btn" data-open-sheet="repeat">🔁 '+t().repeatBtn+'</button></section>';
  if(pins.length)html+='<section class="wolt-section"><div class="section-head"><h2>★ '+t().pinned+'</h2></div><div class="tool-row">'+pins.map(function(x){return toolCard(x);}).join('')+'</div></section>';

  if(recent.length)html+='<section class="wolt-section"><div class="section-head"><h2>🕘 '+t().recent+'</h2></div><div class="tool-row">'+recent.map(function(x){return toolCard(x);}).join('')+'</div></section>';
  return html;
}
function switchChip(tool){return '<button type="button" class="switch-chip" data-tool="'+tool.id+'"><span class="switch-chip-ic" aria-hidden="true">'+tool.icon+'</span><span class="switch-chip-label">'+esc(tool.title)+'</span></button>';}
function quickSwitchHtml(){
  return '<button type="button" id="switch-fab" data-open-switch="1" aria-label="'+esc(t().switchBtn)+'" aria-haspopup="dialog" title="'+esc(t().switchTool)+'"><span class="switch-fab-ic" aria-hidden="true">⇆</span><span>'+esc(t().switchShort)+'</span></button>';
}
function switchSheetBody(){
  var cats=[['daily','🌡️',t().catDaily],['food','🥜',t().catFood],['inclusive','🤲',t().catInclusive],['customers','📱',t().catCustomers],['fun','🎮',t().catFun],['reports','📊',t().catReports],['emergency','🚨',t().catEmergency]];
  var recent=uiPrefs().recent.map(toolById).filter(Boolean).slice(0,6);
  var pins=uiPrefs().pins.map(toolById).filter(Boolean);
  var body='<p class="muted">'+esc(t().switchSub)+'</p>';
  if(recent.length)body+='<h3 class="switch-head">🕘 '+esc(t().recent)+'</h3><div class="switch-row">'+recent.map(switchChip).join('')+'</div>';
  if(pins.length)body+='<h3 class="switch-head">★ '+esc(t().pinned)+'</h3><div class="switch-row">'+pins.map(switchChip).join('')+'</div>';
  cats.forEach(function(c){
    var list=toolDefs().filter(function(x){return x.cat===c[0];});
    if(list.length)body+='<h3 class="switch-head">'+c[1]+' '+esc(c[2])+'</h3><div class="switch-row">'+list.map(switchChip).join('')+'</div>';
  });
  return body;
}
function sheetHtml(){
  if(!sheetState)return '';
  var title='',body='';
  if(sheetState.type==='switch'){
    title='⇆ '+t().switchTool;
    body=switchSheetBody();
  }else if(sheetState.type==='cat'){
    var names={daily:t().catDaily,food:t().catFood,inclusive:t().catInclusive,customers:t().catCustomers,fun:t().catFun,reports:t().catReports,emergency:t().catEmergency};
    title=names[sheetState.cat]||t().categories;
    body='<div class="sheet-tools">'+toolDefs().filter(function(x){return x.cat===sheetState.cat;}).map(function(x){return toolCard(x);}).join('')+'</div>';
  }else if(sheetState.type==='repeat'){
    var plan=C.repeatPlan(state,todayStr());title='🔁 '+t().repeatTitle;
    body='<p class="muted">'+t().repeatSub+'</p>'+(plan.units.length?plan.units.map(function(u){
      return '<div class="repeat-row'+(u.doneToday?' done':'')+'"><div class="grow"><b>'+esc(u.name)+'</b><div class="muted">'+t().yesterdayWas+' '+(u.yesterdayTime?esc(u.yesterdayTime)+' · ':'')+esc(u.yesterdayValue)+'°C · '+u.min+'–'+u.max+'°C</div></div>'+
      (u.doneToday?'<span class="badge ok">✓</span>':'<label class="sr-only" for="rep-'+u.equipmentId+'">'+t().measureNow+'</label><input id="rep-'+u.equipmentId+'" type="number" step="0.1" inputmode="decimal" placeholder="°C"><select id="rep-action-'+u.equipmentId+'" aria-label="'+esc(t().actionTaken)+'">'+t().actions.map(function(a){return '<option>'+esc(a)+'</option>';}).join('')+'</select><button class="btn small" data-repeat-save="'+u.equipmentId+'">'+t().saveReading+'</button>')+'</div>';
    }).join(''):'<p>'+t().repeatNone+'</p>')+
    '<div class="repeat-checks"><b>✅ '+t().repeatChecks+': '+plan.yesterdayChecksDone+' · '+plan.yesterdayChecksPercent+'%</b><p class="muted">'+t().repeatChecksSub+'</p><button class="btn secondary" data-tool="checks">'+t().openChecks+' ›</button></div>';
  }
  return '<div class="sheet-backdrop" data-close-sheet="1"><section class="bottom-sheet" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="sheet-handle" aria-hidden="true"></div><div class="row" style="justify-content:space-between"><h2>'+esc(title)+'</h2><button class="icon-btn" id="sheet-close" aria-label="'+esc(t().close)+'">✕</button></div>'+body+'</section></div>';
}
function viewHome(){
  var d=C.dashboard(state,todayStr());
  var checksLeft=d.checks.overall.total-d.checks.overall.done;
  var overdue=[];
  d.missingEquipment.forEach(function(e){overdue.push('🌡️ <b>'+esc(e.name)+'</b> — '+t().missingTemp);});
  if(checksLeft>0)overdue.push('✅ '+checksLeft+' '+t().checksLeft+' ('+d.checks.overall.percent+'%)');
  if(!d.fitnessToday)overdue.push('🤒 <b>'+t().fitness+'</b> — '+t().noFitness);
  if(d.unfitActive&&d.unfitActive.length)overdue.push('⛔ <b>'+t().unfitStaff+':</b> '+d.unfitActive.map(function(e){return esc(e.staff||'—');}).join(', '));
  if(d.cookingOpen&&d.cookingOpen.length)overdue.push('🍳 <b>'+t().cooking+':</b> '+d.cookingOpen.length+' <75°C '+t().open);
  var html='';
  html+=setupCardHtml();
  var pendingCh=C.pendingChanges(state.allergenChanges,state.staff);
  var certAl=C.certAlerts(state.dishes,todayStr());
  var attn=[];
  if(pendingCh.length)attn.push('<div class="attn-row"><span class="grow">🔄 <b>'+t().changeBanner+'</b> ('+pendingCh.length+')</span><button class="btn small" data-guide-go="dishes:sec-change-guard">'+t().iRead+'</button></div>');
  if(certAl.length)attn.push('<div class="attn-row"><span class="grow">📜 <b>'+t().certAlerts+':</b> '+certAl.map(function(a){return esc(a.dish.name);}).join(', ')+'</span><button class="btn small" data-guide-go="dishes:sec-diet">'+t().dietTitle+'</button></div>');
  if(C.backupDue(state.settings.lastBackup,todayStr(),state.settings.backupEveryDays)&&state.mode!=='demo')
    attn.push('<div class="attn-row"><span class="grow">💾 '+t().backupDue+'</span><button class="btn secondary small" data-goto="settings">'+t().backupNow+'</button></div>');
  if(attn.length)html+='<section class="banner alert attention" aria-label="'+esc(t().attention)+'"><b class="attn-title">⚠️ '+t().attention+'</b>'+attn.join('')+'</section>';
  var mood=d.openAlerts.length?'worried':(overdue.length?'happy':'celebrate');
  var saffyMsg=d.openAlerts.length?t().saffyAlert:(overdue.length?t().saffyTodo:t().saffyDone);
  var streak0=C.checkStreak(state.checks,todayStr()),pts0=C.points(state),tip0=C.tipOfDay(todayStr());
  html+=woltHomeHtml(d,mood,saffyMsg,streak0,pts0,tip0);
  html+='<div class="kpis">'+
    '<div class="kpi '+(d.missingEquipment.length?'warn':'good')+'"><div class="n">'+d.equipmentLogged+'/'+d.equipmentTotal+'</div><div class="l">'+t().kpiTemps+'</div></div>'+
    '<div class="kpi '+(d.checks.overall.percent===100?'good':'warn')+'"><div class="n">'+d.checks.overall.percent+'%</div><div class="l">'+t().kpiChecks+'</div></div>'+
    '<div class="kpi '+(d.openAlerts.length?'bad':'good')+'"><div class="n">'+d.openAlerts.length+'</div><div class="l">'+t().kpiAlerts+'</div></div>'+
    '<div class="kpi '+(d.weekCompliance===null?'warn':d.weekCompliance>=90?'good':d.weekCompliance>=70?'warn':'bad')+'"><div class="n">'+(d.weekCompliance===null?'—':d.weekCompliance+'%')+'</div><div class="l">'+t().kpiWeek+'</div></div></div>';
  html+='<section class="card"><h2>📌 '+t().overdue+'</h2>'+(overdue.length?overdue.map(function(o){return '<p>'+o+'</p>';}).join(''):'<p class="ok">'+t().allDone+'</p>')+'</section>';
  if(d.openAlerts.length)html+='<section class="card" id="sec-alerts"><h2>⚠️ '+t().openAlerts+'</h2>'+d.openAlerts.map(alertCard).join('')+'</section>';
  html+=handoverSection()+dangerHtml();
  var streak=C.checkStreak(state.checks,todayStr()),pts=C.points(state),tip=C.tipOfDay(todayStr());
  html+='<div class="kpis" style="grid-template-columns:1fr 1fr"><div class="kpi good"><div class="n">🔥 '+streak+'</div><div class="l">'+t().streak+' · '+t().daysStreak+'</div></div>'+
  '<div class="kpi"><div class="n">⭐ '+pts.points+'</div><div class="l">'+t().points+' · '+t().level+' '+pts.level+' — '+esc(t().allLevels[pts.level-1])+'</div>'+
  (pts.nextLevelAt?'<div class="progress level-bar"><i style="width:'+Math.min(100,Math.round(pts.points/pts.nextLevelAt*100))+'%"></i></div><div class="muted">'+(pts.nextLevelAt-pts.points)+' ⭐ '+t().toNext+'</div>':'<div class="muted">'+t().maxLevel+'</div>')+'</div></div>';
  html+=challengeHtml()+playCardHtml()+badgesHtml()+
  '<p style="text-align:center"><button class="btn secondary" id="share-card">📸 '+t().shareCard+'</button></p>';
  var exp=C.expiryAlerts(state.expiry,todayStr());
  if(exp.length)html+='<section class="card"><h2>⏰ '+t().expiringSoon+'</h2>'+exp.map(function(e){return '<p><b>'+esc(e.item.name)+'</b> '+expiryBadge(e)+'</p>';}).join('')+
  '<p><button class="btn secondary small" data-goto="more">🥛 '+t().seeExpiry+'</button></p></section>';
  html+=trendHtml();
  html+='<section class="card tip"><h2>💡 '+t().tip+'</h2><p style="font-size:1.05rem">'+esc(tip[state.lang]||tip.en)+'</p></section>';
  html+='<p class="disclaimer">'+t().disclaimer+'</p>'+creditHtml();
  return html;
}
function lastLogFor(eqId){
  var logs=state.temps.filter(function(l){return l.equipmentId===eqId;});
  return logs.length?logs[logs.length-1]:null;
}
function viewTemps(){
  var s=C.tempStats(state.temps,eqById());
  var eqCards=state.equipment.filter(function(e){return e.active!==false;}).map(function(e){
    var last=lastLogFor(e.id);
    var ok=last?C.evaluateTemp(e.type,last.value,e).ok:null;
    var gauge=last?C.gaugePercent(e,last.value):0;
    var gaugeHtml='<div class="gauge-wrap" aria-hidden="true"><div class="gauge '+(last?(ok?'glow-ok':'glow-bad'):'')+'"><i style="height:'+gauge+'%"></i><span class="gauge-band"></span></div><div class="gauge-bulb '+(last?(ok?'ok':'bad'):'')+'">'+(e.type==='hot'?'🔥':e.type==='freezer'?'🧊':'❄️')+'</div></div>';
    return '<div class="eq"><div class="eq-flex"><div class="grow"><div class="row" style="justify-content:space-between"><b>'+esc(e.name)+'</b><span class="badge grey">'+t()[e.type]+'</span></div>'+
    '<div class="muted">'+t().range+': '+e.min+'–'+e.max+'°C'+(e.location?' · '+esc(e.location):'')+'</div>'+
    (last?'<div class="last '+(ok?'ok':'bad')+'">'+esc(last.value)+'°C</div><div class="muted">'+t().lastReading+': '+esc(last.date)+' '+esc(last.time||'')+(last.staff?' · '+esc(last.staff):'')+'</div>'
         :'<div class="last muted">—</div><div class="muted">'+t().noReading+'</div>')+
    sparkSvg(e)+'<p><button class="btn secondary small" data-log-eq="'+e.id+'">🌡️ '+t().quickLog+'</button></p></div>'+gaugeHtml+'</div></div>';
  }).join('');
  var rows=state.temps.slice().reverse().slice(0,60).map(function(l){
    var ok=C.logOk(l,eqById());
    return '<tr><td>'+esc(l.date)+'<br><span class="muted">'+esc(l.time||'')+'</span></td><td><b>'+esc(l.unit)+'</b><br><span class="muted">'+(t()[l.type]||'')+'</span></td>'+
    '<td><b>'+esc(l.value)+'°C</b><br><span class="badge '+(ok?'ok':'bad')+'">'+(ok?'✓ '+t().inRange:'⚠️ '+t().out)+'</span>'+(l.photo?'<br><img class="thumb" src="'+l.photo+'" alt="📷">':'')+'</td>'+
    '<td>'+esc(l.staff||'')+'</td><td>'+(l.action?esc(l.action):'')+(l.note?'<br><span class="muted">'+esc(l.note)+'</span>':'')+
    (!ok?(l.status==='resolved'?'<br><span class="badge ok">'+t().resolved+'</span>':'<br><button class="btn secondary small" data-resolve="'+l.id+'">✓ '+t().resolve+'</button>'):'')+
    '</td><td><button class="btn secondary small" data-del-temp="'+l.id+'" aria-label="'+t().delete+'">🗑️</button></td></tr>';
  }).join('');
  return '<section class="card" id="sec-temps"><h1>🌡️ '+t().tempLog+'</h1><p class="muted">👆 '+t().quickTap+'</p><p class="muted">'+s.total+' '+t().logs+' · '+(s.compliance===null?'—':s.compliance+'%')+' '+t().compliance+' · '+s.outOfRange+' '+t().alerts+'</p>'+
  '<div class="eqgrid">'+eqCards+'</div></section>'+
  '<section class="card" id="log-form"><h2>➕ '+t().add+'</h2><div class="grid2"><div><label>'+t().equipment+'</label><select id="t-eq">'+
  state.equipment.filter(function(e){return e.active!==false;}).map(function(e){return '<option value="'+e.id+'">'+esc(e.name)+' ('+e.min+'–'+e.max+'°C)</option>';}).join('')+'</select></div>'+
  '<div><label>'+t().value+'</label><div class="stepper"><button type="button" class="btn secondary" data-step="-0.5" aria-label="-0.5">−</button><input id="t-value" type="number" step="0.1" inputmode="decimal" value="4.0"><button type="button" class="btn secondary" data-step="0.5" aria-label="+0.5">+</button></div>'+
  '<div class="row" style="gap:4px;margin-top:6px">'+[-20,-18,0,3,4,5,8,60,65,75].map(function(v){return '<button type="button" class="pill" data-preset="'+v+'">'+v+'°</button>';}).join('')+'</div></div></div>'+
  '<label>📷 '+t().photo+'</label><input id="t-photo" type="file" accept="image/*"><p class="muted">'+t().photoHint+'</p><div id="photo-prev"></div>'+
  '<div class="grid2"><div><label>'+t().staff+'</label><select id="t-staff">'+staffOptions(currentStaff)+'</select></div>'+
  '<div><label>'+t().note+'</label><input id="t-note" placeholder="…"></div></div>'+
  '<div id="action-box"></div><p><button class="btn" id="add-temp">➕ '+t().add+'</button></p><div id="temp-feedback"></div></section>'+
  cookingSection()+stickersSection()+
  '<section class="card" id="sec-history"><h2>'+t().history+'</h2><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().equipment+'</th><th>°C</th><th>'+t().staff+'</th><th>'+t().actionTaken+'</th><th></th></tr>'+rows+'</table></div></section>';
}
function checkSection(key,title){
  var day=todayStr();state.checks[day]=state.checks[day]||{};
  var done=state.checks[day][key]||{};
  var p=C.checklistProgress(C.CHECKS[key],done);
  return '<section class="card'+(p.complete?' celebrate':'')+'" id="sec-checks-'+key+'"><h2>'+title+' · '+p.done+'/'+p.total+(p.complete?' 🎉':'')+'</h2>'+(p.complete?'<p class="ok">✓ '+t().celebrate+'</p>':'')+'<div class="progress"><i style="width:'+p.percent+'%"></i></div>'+
  C.CHECKS[key].map(function(item){
    var rec=done[item.id];var isDone=rec&&(typeof rec==='object'?rec.done:rec);
    var meta=rec&&typeof rec==='object'&&rec.done?'<div class="meta">'+esc(rec.staff||'')+' · '+esc(rec.time||'')+'</div>':'';
    return '<label class="check"><input type="checkbox" data-check="'+key+':'+item.id+'" '+(isDone?'checked':'')+'><span>'+esc(item[state.lang]||item.en)+meta+'</span></label>';
  }).join('')+'</section>';
}
function viewChecks(){
  return '<section class="card" id="sec-checks"><h1>✅ '+t().checks+'</h1><label>'+t().who+'</label><select id="check-staff">'+staffOptions(currentStaff)+'</select></section>'+
  fitnessSection()+checkSection('opening','🌅 '+t().opening)+checkSection('cleaning','🧼 '+t().cleaning)+checkSection('closing','🌙 '+t().closing)+
  '<p class="disclaimer">'+t().disclaimer+'</p>';
}

// ---- v19 dietary helpers ----
function dietLabel(id){var d=C.DIETS.filter(function(x){return x.id===id;})[0];return d?d.icon+' '+esc(d[state.lang]||d.en):id;}
function flagLabel(id){var d=C.DIET_FLAGS.filter(function(x){return x.id===id;})[0];return d?d.icon+' '+esc(d[state.lang]||d.en):id;}
function dietPills(dish){
  var dd=C.dishDiet(dish),out='';
  out+=dd.diets.map(function(id){return '<span class="pill diet-pill diet-'+id+'">'+dietLabel(id)+'</span>';}).join('');
  if(dd.kosherType)out+='<span class="pill diet-pill">'+esc(t()[dd.kosherType==='pareve'?'pareve':dd.kosherType==='meat'?'meatType':'dairyType'])+'</span>';
  out+=dd.flags.map(function(id){return '<span class="pill flag-pill">'+flagLabel(id)+'</span>';}).join('');
  var c=C.certState(dish,todayStr());
  if(c.status==='self')out+='<span class="badge grey">✍️ '+t().certSelfBadge+'</span>';
  else if(c.status==='certified')out+='<span class="badge ok">✓ '+t().certOk+(dd.certifier?' · '+esc(dd.certifier):'')+(dd.certExpiry?' · '+esc(dd.certExpiry):'')+'</span>';
  else if(c.status==='expiring')out+='<span class="badge warn">⏰ '+t().certExpiring+' · '+c.daysLeft+' '+t().daysLeftWord+'</span>';
  else if(c.status==='expired')out+='<span class="badge bad">⛔ '+t().certExpired+'</span>';
  return out?'<div class="diet-row">'+out+'</div>':'';
}
function dietSectionHtml(){
  var alerts=C.certAlerts(state.dishes,todayStr());
  var counts=C.DIETS.map(function(d){
    var n=state.dishes.filter(function(x){return C.dishDiet(x).diets.indexOf(d.id)>=0;}).length;
    return '<div class="kpi"><div class="n">'+d.icon+' '+n+'</div><div class="l">'+esc(d[state.lang]||d.en)+' · '+t().dietCounts+'</div></div>';
  }).join('');
  var self=state.dishes.filter(function(d){return C.dishDiet(d).certStatus==='self';}).length;
  var cert=state.dishes.filter(function(d){return C.dishDiet(d).certStatus==='certified';}).length;
  var untagged=state.dishes.filter(function(d){return !C.dishDiet(d).diets.length;});
  return '<section class="card diet-card" id="sec-diet"><h2>🤲 '+t().dietTitle+'</h2><p class="muted">'+t().dietSub+'</p>'+
  '<div class="kpis diet-kpis">'+counts+'</div>'+
  '<p><span class="badge grey">✍️ '+self+' '+t().selfDeclaredCount+'</span> <span class="badge ok">✓ '+cert+' '+t().certifiedCount+'</span>'+
  (untagged.length?' <span class="badge warn">🏷️ '+untagged.length+' — '+untagged.map(function(d){return esc(d.name);}).join(', ')+'</span>':'')+'</p>'+
  '<h3>⏰ '+t().certAlerts+'</h3>'+(alerts.length?alerts.map(function(a){
    return '<p class="'+(a.status==='expired'?'bad':'warn-t')+'">'+(a.status==='expired'?'⛔ '+t().certExpired:'⏰ '+t().certExpiring)+' — <b>'+esc(a.dish.name)+'</b>'+(a.certifier?' · '+esc(a.certifier):'')+' · '+esc(a.expiry||'')+' ('+a.daysLeft+' '+t().daysLeftWord+')</p>';
  }).join(''):'<p class="ok">✓ '+t().noCertAlerts+'</p>')+
  '<p class="muted">🧩 '+t().separationNote+'</p><p class="disclaimer">'+t().certDisclaimer+'</p></section>';
}
function dietFilterHtml(){
  return '<div class="diet-filter"><p><b>🤲 '+t().showOnly+'</b></p><div>'+
  C.DIETS.map(function(d){return '<button class="pill diet-pill diet-'+d.id+' '+(dietFilter.indexOf(d.id)>=0?'on':'')+'" data-diet-filter="'+d.id+'" aria-pressed="'+(dietFilter.indexOf(d.id)>=0)+'">'+d.icon+' '+esc(d[state.lang]||d.en)+'</button>';}).join('')+
  '<button class="pill '+(certifiedOnly?'on':'')+'" data-certified-only="1" aria-pressed="'+certifiedOnly+'">✓ '+t().certifiedOnly+'</button></div>'+
  '<p><b>'+t().avoidFlags+'</b></p><div>'+
  C.DIET_FLAGS.map(function(f){return '<button class="pill flag-pill '+(avoidFlags.indexOf(f.id)>=0?'on':'')+'" data-avoid-flag="'+f.id+'" aria-pressed="'+(avoidFlags.indexOf(f.id)>=0)+'">'+f.icon+' '+esc(f[state.lang]||f.en)+'</button>';}).join('')+
  '</div><p class="muted">'+t().dietFilterNote+'</p></div>';
}
function flagSuggestionHtml(text){
  var found=C.detectDietFlags(text||'').filter(function(id){return newFlags.indexOf(id)<0;});
  if(!found.length)return '';
  return '<p class="muted">🤲 '+t().flagSuggest+'</p><div class="row" style="gap:6px;flex-wrap:wrap">'+
  found.map(function(id){return '<button type="button" class="pill suggest" data-suggest-flag="'+id+'">➕ '+flagLabel(id)+'</button>';}).join('')+'</div>';
}
function captureDishDraft(){
  var g=function(id){var e=document.getElementById(id);return e?e.value:undefined;};
  if(g('d-name')!==undefined)draftDish.name=g('d-name');
  if(g('d-price')!==undefined)draftDish.price=g('d-price');
  if(g('d-desc')!==undefined)draftDish.desc=g('d-desc');
  if(g('d-ingredients')!==undefined)draftDish.ingredients=g('d-ingredients');
  if(g('d-reason')!==undefined)draftDish.reason=g('d-reason');
  if(g('d-kosher-type')!==undefined)draftDish.kosherType=g('d-kosher-type');
  if(g('d-cert-status')!==undefined)draftDish.certStatus=g('d-cert-status');
  if(g('d-certifier')!==undefined)draftDish.certifier=g('d-certifier');
  if(g('d-cert-expiry')!==undefined)draftDish.certExpiry=g('d-cert-expiry');
}

function matrixTable(){
  var list=C.searchDishes(state.dishes,dishQuery);
  var head=C.ALLERGENS.map(function(a){return '<th title="'+esc(a[state.lang]||a.en)+'">'+a.icon+'<br><small>'+esc(a[state.lang]||a.en)+'</small></th>';}).join('');
  var rows=list.map(function(d){
    return '<tr><td><b>'+esc(d.name)+'</b><br><span class="muted">'+esc(d.price)+'</span>'+dietPills(d)+'</td>'+
    C.ALLERGENS.map(function(a){return '<td>'+(d.allergens.indexOf(a.id)>=0?'●':'·')+'</td>';}).join('')+
    '<td class="no-print"><button class="btn secondary small" data-edit-dish="'+d.id+'" aria-label="'+t().editDish+'">✏️</button> <button class="btn secondary small" data-del-dish="'+d.id+'">🗑️</button></td></tr>';
  }).join('');
  return '<div class="scroll"><table class="matrix-table"><tr><th>'+t().dishName+'</th>'+head+'<th class="no-print"></th></tr>'+rows+'</table></div>';
}
function viewDishes(){
  if(!labelCfg.dishId&&state.dishes.length)labelCfg.dishId=state.dishes[0].id;
  var dish=state.dishes.filter(function(d){return d.id===labelCfg.dishId;})[0]||state.dishes[0];
  var labels='';
  if(dish){
    var one='<div class="foodlabel"><div class="big">'+esc(dish.name)+'</div><div class="muted">'+esc(displayName())+'</div>'+
     '<div>'+pills(dish.allergens)+'</div>'+dietPills(dish)+'<p><small>'+t().prepared+': '+esc(labelCfg.prep)+' · <b>'+t().useBy+': '+C.useByDate(labelCfg.prep,labelCfg.days)+'</b><br>'+esc(labelCfg.storage)+'</small></p></div>';
    for(var i=0;i<Math.min(24,Math.max(1,Number(labelCfg.copies)||1));i++)labels+=one;
  }
  return dietSectionHtml()+changeGuardHtml()+guestCheckerHtml(state.dishes)+'<section class="card no-print" id="sec-dishes"><h1>🍽️ '+t().dishes+'</h1><label>🔍 '+t().searchDishes+'</label><input id="dish-search" value="'+esc(dishQuery)+'" placeholder="'+esc(t().searchDishes)+'">'+(state.dishes.length?'':'<p class="empty-state">'+t().emptyDishes+'</p>')+'<div class="grid2"><div><label>'+t().dishName+'</label><input id="d-name" value="'+esc(draftDish.name)+'" placeholder="e.g. Lentil soup"></div>'+
  '<div><label>'+t().price+'</label><input id="d-price" value="'+esc(draftDish.price)+'" placeholder="₪38"></div></div>'+
  '<label>'+t().desc+'</label><input id="d-desc" value="'+esc(draftDish.desc)+'">'+
  '<label>🥜 '+t().ingredients+'</label><input id="d-ingredients" value="'+esc(draftDish.ingredients||'')+'" placeholder="tahini, طحينة, טחינה…"><p class="muted">'+t().ingredientsHint+'</p><div id="allergen-suggest">'+suggestionHtml(draftDish.ingredients)+'</div>'+
  '<div id="flag-suggest">'+flagSuggestionHtml(draftDish.ingredients)+'</div>'+
  '<label>🤲 '+t().dietTags+'</label><div>'+C.DIETS.map(function(d){return '<button type="button" class="pill diet-pill diet-'+d.id+' '+(newDiets.indexOf(d.id)>=0?'on':'')+'" data-new-diet="'+d.id+'" aria-pressed="'+(newDiets.indexOf(d.id)>=0)+'">'+d.icon+' '+esc(d[state.lang]||d.en)+'</button>';}).join('')+'</div>'+
  '<label>'+t().dietFlags+'</label><div>'+C.DIET_FLAGS.map(function(f){return '<button type="button" class="pill flag-pill '+(newFlags.indexOf(f.id)>=0?'on':'')+'" data-new-flag="'+f.id+'" aria-pressed="'+(newFlags.indexOf(f.id)>=0)+'">'+f.icon+' '+esc(f[state.lang]||f.en)+'</button>';}).join('')+'</div>'+
  '<div class="grid2"><div><label>✡️ '+t().kosherType+'</label><select id="d-kosher-type">'+
  [['',t().kosherNone],['pareve',t().pareve],['meat',t().meatType],['dairy',t().dairyType]].map(function(o){return '<option value="'+o[0]+'"'+(draftDish.kosherType===o[0]?' selected':'')+'>'+esc(o[1])+'</option>';}).join('')+'</select></div>'+
  '<div><label>📜 '+t().certStatus+'</label><select id="d-cert-status">'+
  [['none',t().certNone],['self',t().certSelf],['certified',t().certCertified]].map(function(o){return '<option value="'+o[0]+'"'+(draftDish.certStatus===o[0]?' selected':'')+'>'+esc(o[1])+'</option>';}).join('')+'</select></div>'+
  '<div><label>'+t().certifier+'</label><input id="d-certifier" value="'+esc(draftDish.certifier||'')+'"></div>'+
  '<div><label>'+t().certExpiry+'</label><input id="d-cert-expiry" type="date" value="'+esc(draftDish.certExpiry||'')+'"></div></div>'+
  '<p class="disclaimer">'+t().certDisclaimer+'</p>'+
  '<label>📝 '+t().changeReason+'</label><input id="d-reason" value="'+esc(draftDish.reason||'')+'" placeholder="supplier / recipe…">'+
  '<label>'+t().allergens+'</label><div>'+
  C.ALLERGENS.map(function(a){return '<button type="button" class="pill '+(newAllergens.indexOf(a.id)>=0?'on':'')+'" data-new-allergen="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+
  '</div><p class="row"><button class="btn" id="add-dish">'+(editingDishId?'💾 '+t().saveDishChanges:'➕ '+t().addDish)+'</button>'+
  (editingDishId?'<button class="btn secondary" id="cancel-edit-dish">'+t().cancelEdit+'</button><span class="badge warn">✏️ '+t().editing+'</span>':'')+'</p></section>'+
  '<section class="card" id="sec-matrix"><div class="row no-print" style="justify-content:space-between"><h2>'+t().matrix+'</h2><button class="btn secondary small" id="print-matrix">🖨️ '+t().printMatrix+'</button></div>'+
  '<div class="print-only"><h2>'+esc(displayName())+' — '+t().matrix+' · '+todayStr()+'</h2></div>'+(state.dishes.length&&!C.searchDishes(state.dishes,dishQuery).length?'<p class="empty-state">'+t().noDishes+'</p>':matrixTable())+'<p class="muted">● = '+t().contains+'</p></section>'+
  '<section class="card" id="sec-labels"><h2>🏷️ '+t().labels+'</h2><div class="grid2 no-print"><div><label>'+t().labelDish+'</label><select id="label-dish">'+
  state.dishes.map(function(d){return '<option value="'+d.id+'"'+(dish&&d.id===dish.id?' selected':'')+'>'+esc(d.name)+'</option>';}).join('')+'</select></div>'+
  '<div><label>'+t().prepDate+'</label><input id="label-prep" type="date" value="'+esc(labelCfg.prep)+'"></div>'+
  '<div><label>'+t().useByDays+'</label><input id="label-days" type="number" min="0" max="30" value="'+labelCfg.days+'"></div>'+
  '<div><label>'+t().copies+'</label><input id="label-copies" type="number" min="1" max="24" value="'+labelCfg.copies+'"></div></div>'+
  '<label class="no-print">'+t().storage+'</label><input class="no-print" id="label-storage" value="'+esc(labelCfg.storage)+'">'+
  '<p class="no-print"><button class="btn secondary" onclick="window.print()">🖨️ '+t().printLabels+'</button></p><div class="labelgrid">'+labels+'</div></section>';
}
function menuLink(){
  var menu={business:displayName(),address:displayAddress(),dishes:state.dishes};
  return location.origin+location.pathname+'#menu='+C.encodeMenu(menu);
}
function dishListHtml(dishes){
  return dishes.map(function(d,idx){
    var fav=favs.indexOf(d.name)>=0;
    return '<div class="menu-dish dish-in" style="animation-delay:'+(Math.min(idx,10)*60)+'ms"><div><b>'+esc(d.name)+'</b> <button class="fav" data-fav="'+esc(d.name)+'" aria-label="'+t().favorites+'" aria-pressed="'+fav+'">'+(fav?'★':'☆')+'</button>'+(d.desc?'<div class="muted">'+esc(d.desc)+'</div>':'')+'<div>'+pills(d.allergens)+'</div>'+dietPills(d)+'</div><div class="price">'+esc(d.price)+'</div></div>';
  }).join('');
}
function viewMenu(){
  var shown=C.filterDiet(C.filterDishes(state.dishes,avoid),{diets:dietFilter,avoidFlags:avoidFlags,certifiedOnly:certifiedOnly},todayStr()); if(favOnly)shown=shown.filter(function(d){return favs.indexOf(d.name)>=0;});
  return '<section class="card tent" id="sec-qr"><h1>📱 '+t().qrTitle+'</h1><p class="muted no-print">'+t().qrSub+'</p>'+
  '<h2>'+esc(displayName())+'</h2><canvas id="qr" width="260" height="260"></canvas><p><b>'+t().scanMe+'</b></p>'+
  '<div class="no-print"><label>Link</label><input id="menu-link" readonly value="'+esc(menuLink())+'">'+
  '<p class="row" style="justify-content:center"><button class="btn" id="copy-link">🔗 '+t().copy+'</button>'+
  (navigator.share?'<button class="btn secondary" id="share-link">📤 '+t().share+'</button>':'')+
  '<button class="btn secondary" onclick="window.print()">🖨️ '+t().print+'</button></p></div></section>'+
  guestCheckerHtml(state.dishes)+'<section class="card" id="sec-menu"><h2>'+t().customerMenu+'</h2>'+dietFilterHtml()+'<p>'+t().avoid+'</p><div>'+
  C.ALLERGENS.map(function(a){return '<button class="pill '+(avoid.indexOf(a.id)>=0?'on':'')+'" data-avoid="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+
  '</div><p><button class="pill '+(favOnly?'on':'')+'" data-favonly="1" aria-pressed="'+favOnly+'">'+t().favOnly+'</button></p>'+
  '<p class="muted">🍽️ '+t().showing+' '+shown.length+' '+t().dishesWord+((avoid.length||dietFilter.length||avoidFlags.length||certifiedOnly)?' · <button class="pill" id="clear-avoid">✕ '+t().clearFilter+'</button>':'')+'</p>'+dishListHtml(shown)+'<p class="disclaimer">'+t().disclaimer+'</p></section>';
}
function viewCustomer(menu){
  var shown=C.filterDiet(C.filterDishes(menu.dishes,avoid),{diets:dietFilter,avoidFlags:avoidFlags,certifiedOnly:certifiedOnly},todayStr()); if(favOnly)shown=shown.filter(function(d){return favs.indexOf(d.name)>=0;});
  var biz=isDemoName(menu.business)?(DEMO_NAMES[state.lang]||DEMO_NAMES.en):menu.business;
  var addr=isDemoName(menu.business)?(DEMO_ADDRESSES[state.lang]||DEMO_ADDRESSES.en):menu.address;
  return '<section class="card hero"><h1>🍽️ '+esc(biz||t().customerMenu)+'</h1>'+(addr?'<p class="muted">'+esc(addr)+'</p>':'')+saffyHtml('happy',t().saffyMenu)+'<h2>'+t().customerMenu+'</h2></section>'+
  guestCheckerHtml(menu.dishes)+
   '<section class="card">'+dietFilterHtml()+'<p><b>'+t().avoid+'</b></p><div>'+
  C.ALLERGENS.map(function(a){return '<button class="pill '+(avoid.indexOf(a.id)>=0?'on':'')+'" data-avoid="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+
  '</div><p class="muted">🍽️ '+t().showing+' '+shown.length+' '+t().dishesWord+((avoid.length||dietFilter.length||avoidFlags.length||certifiedOnly)?' · <button class="pill" id="clear-avoid">✕ '+t().clearFilter+'</button>':'')+'</p>'+dishListHtml(shown)+'<p class="disclaimer">'+t().disclaimer+'</p><p><a href="'+location.pathname+'">'+t().back+'</a></p></section>';
}
function profileForm(prefix){
  var p=state.profile;
  return '<div class="grid2"><div><label>'+t().bizName+'</label><input id="'+prefix+'-name" value="'+esc(displayName())+'"></div>'+
  '<div><label>'+t().logoText+'</label><input id="'+prefix+'-logo" value="'+esc(p.logoText)+'" maxlength="3"></div>'+
  '<div><label>'+t().address+'</label><input id="'+prefix+'-address" value="'+esc(displayAddress())+'"></div>'+
  '<div><label>'+t().phone+'</label><input id="'+prefix+'-phone" value="'+esc(p.phone)+'" inputmode="tel"></div>'+
  '<div><label>'+t().owner+'</label><input id="'+prefix+'-owner" value="'+esc(displayOwner())+'"></div>'+
  '<div><label>'+t().staffList+'</label><input id="'+prefix+'-staff" value="'+esc(state.staff.join(', '))+'" placeholder="RJ, AM"></div></div>';
}
function readProfile(prefix){
  state.profile.name=document.getElementById(prefix+'-name').value.trim();
  if(LEGACY_DEMO_RE.test(state.profile.name)){state.mode='demo';state.profile.name=DEMO_NAMES.en;}
  state.profile.logoText=document.getElementById(prefix+'-logo').value.trim();
  state.profile.address=document.getElementById(prefix+'-address').value.trim();
  state.profile.phone=document.getElementById(prefix+'-phone').value.trim();
  state.profile.owner=document.getElementById(prefix+'-owner').value.trim();
  state.staff=document.getElementById(prefix+'-staff').value.split(',').map(function(s){return s.trim();}).filter(Boolean);
}
function equipmentEditor(){
  return state.equipment.map(function(e,i){
    return '<div class="eq" style="margin-bottom:10px"><div class="grid2"><div><label>'+t().eqName+'</label><input data-eq="'+i+':name" value="'+esc(e.name)+'"></div>'+
    '<div><label>'+t().eqType+'</label><select data-eq="'+i+':type">'+Object.keys(C.TEMP_RULES).map(function(k){return '<option value="'+k+'"'+(e.type===k?' selected':'')+'>'+t()[k]+'</option>';}).join('')+'</select></div>'+
    '<div><label>'+t().min+'</label><input data-eq="'+i+':min" type="number" step="0.5" value="'+e.min+'"></div>'+
    '<div><label>'+t().max+'</label><input data-eq="'+i+':max" type="number" step="0.5" value="'+e.max+'"></div>'+
    '<div><label>'+t().location+'</label><input data-eq="'+i+':location" value="'+esc(e.location||'')+'"></div>'+
    '<div><label>'+t().active+'</label><select data-eq="'+i+':active"><option value="1"'+(e.active!==false?' selected':'')+'>✓</option><option value="0"'+(e.active===false?' selected':'')+'>—</option></select></div></div>'+
    '<p><button class="btn warn small" data-del-eq="'+i+'">🗑️ '+t().delete+'</button></p></div>';
  }).join('');
}
function viewMore(){
  var w=C.weeklyReport(state,todayStr());
  var s=C.tempStats(state.temps,eqById());
  var day=todayStr();var checks=C.dayChecks(state.checks,day);
  return hubCardsHtml()+emergencyHtml()+rescueHtml()+'<section class="card" id="sec-reports"><h1>📊 '+t().weekly+'</h1><div class="kpis">'+
  '<div class="kpi"><div class="n">'+w.totalLogs+'</div><div class="l">'+t().weekLogs+'</div></div>'+
  '<div class="kpi '+(w.compliance!==null&&w.compliance>=90?'good':'warn')+'"><div class="n">'+(w.compliance===null?'—':w.compliance+'%')+'</div><div class="l">'+t().compliance+'</div></div>'+
  '<div class="kpi"><div class="n">'+w.avgChecksPercent+'%</div><div class="l">'+t().weekChecks+'</div></div>'+
  '<div class="kpi '+(w.openAlerts?'bad':'good')+'"><div class="n">'+w.openAlerts+'</div><div class="l">'+t().kpiAlerts+'</div></div></div>'+
  '<div class="scroll"><table><tr><th>'+t().day+'</th><th>'+t().logs+'</th><th>'+t().alerts+'</th><th>'+t().compliance+'</th><th>'+t().checksCol+'</th></tr>'+
  w.days.map(function(d){return '<tr><td>'+d.date+'</td><td>'+d.logs+'</td><td>'+d.outOfRange+'</td><td>'+d.compliance+'%</td><td>'+d.checksDone+'/'+d.checksTotal+' ('+d.checksPercent+'%)</td></tr>';}).join('')+'</table></div></section>'+
  '<section class="card" id="sec-inspection"><h2>🗂️ '+t().exportTitle+'</h2><p class="muted">'+t().exportSub+'</p>'+
  '<p class="muted">'+t().lastBackup+': '+esc(state.settings.lastBackup||t().never)+'</p>'+
  '<p class="row no-print"><button class="btn" onclick="window.print()">🖨️ '+t().printPack+'</button><button class="btn secondary" id="download">⬇️ '+t().download+'</button></p>'+
  '<label class="no-print">'+t().import+'</label><input class="no-print" type="file" id="import" accept="application/json">'+
  '<div class="print-only"><h2>'+esc(displayName())+' — '+t().exportTitle+' · '+day+'</h2></div>'+
  '<p>'+s.total+' '+t().logs+' · '+(s.compliance===null?'—':s.compliance+'%')+' '+t().compliance+' · '+t().checks+': '+checks.overall.done+'/'+checks.overall.total+'</p>'+
  '<h3>'+t().matrix+'</h3>'+matrixTable()+
  '<h3>'+t().history+'</h3><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().equipment+'</th><th>°C</th><th>'+t().staff+'</th><th>'+t().status+'</th></tr>'+
  state.temps.slice().reverse().slice(0,80).map(function(l){var ok=C.logOk(l,eqById());return '<tr><td>'+esc(l.date)+' '+esc(l.time||'')+'</td><td>'+esc(l.unit)+'</td><td>'+esc(l.value)+'°C</td><td>'+esc(l.staff||'')+'</td><td class="'+(ok?'ok':'bad')+'">'+(ok?'✓':(l.status==='resolved'?t().resolved:t().open))+'</td></tr>';}).join('')+'</table></div>'+
  '<h3>🍳 '+t().cooking+'</h3><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().cookDish+'</th><th>°C</th><th>'+t().staff+'</th><th>'+t().status+'</th></tr>'+
  state.cooking.slice().reverse().slice(0,80).map(function(l){var e=C.evaluateCooking(l.value);return '<tr><td>'+esc(l.date)+' '+esc(l.time||'')+'</td><td>'+esc(l.dish)+' ('+esc(t().cookKinds[l.kind]||l.kind)+')</td><td>'+esc(l.value)+'°C</td><td>'+esc(l.staff||'')+'</td><td class="'+(e.ok?'ok':'bad')+'">'+(e.ok?'✓ ≥75°C':(l.status==='resolved'?t().resolved:'⛔ <75°C'))+(l.action?'<br>'+esc(l.action):'')+'</td></tr>';}).join('')+'</table></div>'+
  '<h3>🤒 '+t().fitness+'</h3><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().staff+'</th><th>'+t().status+'</th><th>'+t().fitSymptoms+'</th><th>'+t().returnDate+'</th></tr>'+
  state.fitness.slice().reverse().slice(0,80).map(function(en){var st=C.fitnessStatus(en,day);return '<tr><td>'+esc(en.date)+' '+esc(en.time||'')+'</td><td>'+esc(en.staff||'')+'</td><td class="'+(st.fit?'ok':'bad')+'">'+(st.fit?'✓ '+t().fit:'⛔ '+t().unfit)+'</td><td>'+en.symptoms.map(symptomLabel).map(esc).join(', ')+(en.action?'<br>'+esc(en.action):'')+'</td><td>'+esc(en.returnDate||'')+'</td></tr>';}).join('')+'</table></div>'+
  '<h3>🔄 '+t().changeGuard+' · '+t().menuVersion+' v'+state.menuVersion+'</h3><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().dishName+'</th><th>+</th><th>−</th><th>'+t().readBy+'</th></tr>'+
  state.allergenChanges.slice().reverse().slice(0,80).map(function(ch){return '<tr><td>'+esc(ch.date)+' '+esc(ch.time)+'</td><td>'+esc(ch.dish)+'</td><td>'+esc(ch.added.join(', '))+'</td><td>'+esc(ch.removed.join(', '))+'</td><td>'+esc(ch.readBy.join(', '))+'</td></tr>';}).join('')+'</table></div>'+
  '<h3>🚨 '+t().incident+'</h3><p>'+state.incidents.length+' · 🛍️ '+t().rescueBag+': '+C.rescueStats(state.rescueBags).meals+' '+t().mealsRescued+', '+C.rescueStats(state.rescueBags).co2Kg+' '+t().co2Saved+'</p>'+
  '<p class="disclaimer">'+t().disclaimer+'</p></section>'+
  handoverSection()+dangerHtml()+playCardHtml()+badgesHtml()+expirySection()+logbookSection()+stickersSection()+postersSection();
}

function hubCardsHtml(){
  return '<div class="hub-grid no-print">'+
  '<button class="hub-card hub-wide" data-settings-toggle aria-pressed="'+(tab==='settings')+'"><span>⚙️</span><b>'+t().settings+'</b><small>'+esc(t().hubSub)+'</small></button></div>';
}
function viewSettings(){
  var jump=[['sec-language','🌐 '+t().langAppearance],['sec-saffy','🦉 '+t().saffyHelp],['sec-profile','🏪 '+t().profile],['sec-equipment','🧊 '+t().equipment],['sec-backup','💾 '+t().exportTitle],['sec-about','🍽️ '+t().about]];
  return '<section class="card hero" id="sec-settings"><h1>⚙️ '+t().settings+'</h1><p>'+esc(t().hubSub)+'</p><p class="muted">'+esc(displayName())+' · '+(state.mode==='demo'?t().demoMode:t().myBusiness)+'</p>'+
  '<nav class="settings-jump" aria-label="'+esc(t().settingsJump)+'">'+jump.map(function(j){return '<button class="pill" data-guide-go="settings:'+j[0]+'">'+j[1]+'</button>';}).join('')+'</nav></section>'+
  '<section class="card no-print" id="sec-language"><h2>🌐 '+t().langAppearance+'</h2><h3>'+t().language+'</h3>'+langsHtml()+
  '<div id="sec-appearance"><h3>🎨 '+t().appearance+'</h3><p class="row">'+
  '<button class="btn secondary" id="dark-toggle" aria-pressed="'+!!state.settings.dark+'">🌙 '+t().dark+': '+(state.settings.dark?'✓ ON':'○ OFF')+'</button>'+
  '<button class="btn secondary" id="sound-toggle" aria-pressed="'+!!state.settings.sound+'">🔊 '+t().sound+': '+(state.settings.sound?'✓ ON':'○ OFF')+'</button></p></div></section>'+
  '<section class="card no-print" id="sec-saffy"><h2>🦉 '+t().saffyHelp+'</h2><div class="hub-grid">'+
  '<button class="hub-card" data-goto="ask"><span>🦉</span><b>'+t().askSaffy+'</b><small>'+t().askSub+'</small></button>'+
  '<button class="hub-card" data-goto="guide"><span>❓</span><b>'+g().help+'</b><small>'+g().title+' · '+g().routineTitle+' · '+g().faqTitle+'</small></button>'+
  '<button class="hub-card" data-goto="finder"><span>🔍</span><b>'+t().allFeatures+'</b><small>'+t().finderSub+'</small></button>'+
  '<button class="hub-card" id="tour-replay"><span>👋</span><b>'+t().replayTour+'</b><small>'+t().tourTitle+'</small></button></div>'+
  '<div id="sec-a11y"><h3>♿ '+(A11Y[state.lang]||A11Y.en).title+'</h3>'+a11yControlsHtml()+'</div></section>'+
  setupCardHtml()+
  '<section class="card no-print" id="sec-profile"><h2>🏪 '+t().profile+'</h2>'+profileForm('p')+'<p><button class="btn" id="save-profile">💾 '+t().save+'</button></p></section>'+
  '<section class="card no-print" id="sec-equipment"><h2>🧊 '+t().equipment+'</h2>'+equipmentEditor()+'<p class="row"><button class="btn secondary" id="add-eq">➕ '+t().addEquipment+'</button><button class="btn" id="save-eq">💾 '+t().save+'</button></p></section>'+
  '<section class="card no-print" id="sec-backup"><h2>💾 '+t().businessData+' · '+t().exportTitle+'</h2><p class="muted">'+t().exportSub+'</p>'+
  '<p class="muted">'+t().lastBackup+': '+esc(state.settings.lastBackup||t().never)+'</p>'+
  '<p class="row"><button class="btn" id="download">⬇️ '+t().download+'</button><button class="btn secondary" data-goto="more">🖨️ '+t().printPack+'</button></p>'+
  '<label>'+t().import+'</label><input type="file" id="import" accept="application/json"></section>'+
  dietSectionHtml()+'<section class="card no-print" id="sec-safety-targets"><h2>🎯 '+t().safetyTargets+'</h2><p class="muted">'+t().safetyTargetsSub+'</p>'+
  '<p>🍳 <b>'+t().cookTarget+': ≥75°C</b></p><p>🤒 '+t().fitHint+'</p><p>🚨 '+t().guestNote+'</p>'+
  '<p class="row"><button class="btn secondary" data-goto="temps">🍳 '+t().cooking+'</button><button class="btn secondary" data-goto="checks">🤒 '+t().fitness+'</button><button class="btn secondary" data-goto="dishes">🚨 '+t().guestCheck+'</button><button class="btn secondary" data-guide-go="more:sec-emergency">🚨 '+t().emergency+'</button><button class="btn secondary" data-guide-go="dishes:sec-change-guard">🔄 '+t().changeGuard+'</button></p></section>'+
  '<section class="card no-print" id="sec-mode"><h2>🧪 '+t().mode+': '+(state.mode==='demo'?t().demoMode:t().myBusiness)+'</h2>'+
  '<p class="row">'+(state.mode==='demo'?'<button class="btn js-start-mine">🚀 '+t().startMine+'</button>':'<button class="btn" data-guide-go="settings:sec-profile">✏️ '+t().editProfile+'</button>')+'<button class="btn secondary" id="reset-demo">'+t().resetDemo+'</button><button class="btn warn" id="start-fresh">'+t().startFresh+'</button></p></section>'+
  '<section class="card no-print" id="sec-about"><h2>🍽️ '+t().about+'</h2><p>'+esc(t().tag)+'</p>'+
  '<p><button class="btn secondary" id="share-card">📸 '+t().shareCard+'</button></p>'+creditHtml()+'<p class="muted">🔒 '+esc(t().privacyCount)+'</p>'+
  '<p class="disclaimer">'+t().disclaimer+'</p></section>';
}
// ---- v11 best-5: QR stickers, WhatsApp handover, allergen auto-detect,
// danger-zone bacteria clock, mock inspector ----
var B5={
en:{stickers:'Scan-to-Log QR stickers',stickersSub:'Print, stick one on every fridge. Staff scan → quick-log opens with that unit ready. Less typing, fewer wrong-fridge logs.',printStickers:'Print sticker sheet',scanToLog:'Scan to log temperature',handover:'WhatsApp shift handover',handoverSub:'One tap sends today’s summary to the owner on WhatsApp — logs, checks, alerts, expiring items.',handoverTitle:'Shift handover',ownerPhone:'Owner WhatsApp number',ownerPhoneHint:'e.g. 050-1234567 — or leave empty and pick the contact in WhatsApp',sendHandover:'Send handover on WhatsApp',sendAlert:'Send alert on WhatsApp',noAlerts:'No open alerts 🎉',ingredients:'Ingredients (for allergen auto-detect)',ingredientsHint:'Type ingredients in English, Arabic or Hebrew — e.g. tahini, طحينة, טחינה. Saffy suggests, you confirm.',suggested:'Saffy suggests — tap to confirm:',suggestedFrom:'from',danger:'Danger-zone bacteria clock',dangerSub:'Food sitting out between cold and hot holding limits (about 4–65°C)? Start the clock. Bacteria roughly double every 20 minutes — back in the fridge within 2 hours.',dangerFood:'What food is out? (e.g. cooked rice)',dangerStart:'Start clock',dangerStop:'Back in fridge / served — stop',dangerOut:'out for',dangerBacteria:'cartoon bacteria (educational estimate)',dangerOk:'✓ Still in the safe window',dangerWarn:'⚠️ Over 1 hour out — plan to chill or serve now',dangerBad:'⛔ Over 2 hours out — discard perishable food',dangerDisclaimer:'Educational visual only — real growth depends on food and temperature. When in doubt, throw it out.',dangerDone:'Session saved to logbook +5 ⭐',inspector:'Mock Inspector',inspectorSub:'Saffy the inspector: 5 questions from your real records, 60 seconds. Find the answers like inspection day!',inspectorQ:{lastTemp:'What was the last logged temperature of {unit}?',openAlerts:'How many open alerts do you have right now?',dishAllergen:'Which allergen is in {dish}?',checksPercent:'What % of today’s checklists is done?',expiryItem:'Which item is expiring first?',dangerZone:'What is the temperature danger zone?',handwash:'How many seconds should hand-washing take?',reheat:'Reheat leftovers to at least…?',fridgeMax:'A fridge must stay at or below…?',outLimit:'Perishable food can sit out at most how many hours?'},timeLeft:'seconds left',timesUp:'Time’s up! ⏰',deepLog:'Scan received — log this unit 🌡️'},
ar:{stickers:'ملصقات QR للتسجيل بالمسح',stickersSub:'اطبع والصق واحدًا على كل ثلاجة. الطاقم يمسح → يفتح التسجيل السريع لهذا الجهاز. كتابة أقل وسجلات ثلاجة خاطئة أقل.',printStickers:'طباعة ورقة الملصقات',scanToLog:'امسح لتسجيل الحرارة',handover:'تسليم وردية واتساب',handoverSub:'ضغطة واحدة ترسل ملخص اليوم للمالك على واتساب — سجلات وفحوصات وتنبيهات ومواد تنتهي.',handoverTitle:'تسليم وردية',ownerPhone:'رقم واتساب المالك',ownerPhoneHint:'مثل 050-1234567 — أو اتركه فارغًا واختر جهة الاتصال في واتساب',sendHandover:'إرسال التسليم على واتساب',sendAlert:'إرسال تنبيه على واتساب',noAlerts:'لا تنبيهات مفتوحة 🎉',ingredients:'المكونات (لكشف الحساسية التلقائي)',ingredientsHint:'اكتب المكونات بالعربية أو العبرية أو الإنجليزية — مثل طحينة، tahini، טחינה. صافي يقترح وأنت تؤكد.',suggested:'صافي يقترح — اضغط للتأكيد:',suggestedFrom:'من',danger:'ساعة بكتيريا منطقة الخطر',dangerSub:'طعام خارج الثلاجة بين حدود التبريد والحفظ الساخن (حوالي ٤–٦٥°C)؟ شغّل الساعة. البكتيريا تتضاعف تقريبًا كل ٢٠ دقيقة — أعده للثلاجة خلال ساعتين.',dangerFood:'أي طعام خارج؟ (مثل أرز مطبوخ)',dangerStart:'ابدأ الساعة',dangerStop:'رجع للثلاجة / قُدّم — إيقاف',dangerOut:'خارج منذ',dangerBacteria:'بكتيريا كرتونية (تقدير تعليمي)',dangerOk:'✓ ما زال ضمن الوقت الآمن',dangerWarn:'⚠️ أكثر من ساعة خارجًا — برّد أو قدّم الآن',dangerBad:'⛔ أكثر من ساعتين خارجًا — تخلص من الطعام القابل للتلف',dangerDisclaimer:'صورة تعليمية فقط — النمو الحقيقي يعتمد على الطعام والحرارة. عند الشك، ارمِه.',dangerDone:'حُفظت الجلسة في السجل +٥ ⭐',inspector:'بروفة المفتش',inspectorSub:'صافي المفتش: ٥ أسئلة من سجلاتك الحقيقية، ٦٠ ثانية. اعثر على الإجابات مثل يوم التفتيش!',inspectorQ:{lastTemp:'ما آخر حرارة مسجلة لـ {unit}؟',openAlerts:'كم تنبيهًا مفتوحًا عندك الآن؟',dishAllergen:'أي مسبب حساسية في {dish}؟',checksPercent:'كم نسبة فحوصات اليوم المنجزة؟',expiryItem:'أي مادة تنتهي أولًا؟',dangerZone:'ما منطقة حرارة الخطر؟',handwash:'كم ثانية يجب أن يستغرق غسل اليدين؟',reheat:'أعد تسخين البقايا إلى على الأقل…؟',fridgeMax:'يجب أن تبقى الثلاجة عند أو تحت…؟',outLimit:'كم ساعة كحد أقصى يبقى الطعام القابل للتلف خارجًا؟'},timeLeft:'ثانية متبقية',timesUp:'انتهى الوقت! ⏰',deepLog:'استُلم المسح — سجّل هذا الجهاز 🌡️'},
he:{stickers:'מדבקות QR לרישום בסריקה',stickersSub:'הדפיסו והדביקו אחת על כל מקרר. הצוות סורק → הרישום המהיר נפתח עם המכשיר הזה. פחות הקלדה ופחות רישומים למקרר שגוי.',printStickers:'הדפסת גיליון מדבקות',scanToLog:'סרקו לרישום טמפרטורה',handover:'מסירת משמרת בוואטסאפ',handoverSub:'לחיצה אחת שולחת לבעלים סיכום יומי בוואטסאפ — רישומים, בדיקות, חריגות ופריטים שפגים.',handoverTitle:'מסירת משמרת',ownerPhone:'מספר וואטסאפ של הבעלים',ownerPhoneHint:'למשל 050-1234567 — או השאירו ריק ובחרו איש קשר בוואטסאפ',sendHandover:'שליחת מסירה בוואטסאפ',sendAlert:'שליחת התראה בוואטסאפ',noAlerts:'אין חריגות פתוחות 🎉',ingredients:'מרכיבים (לזיהוי אלרגנים אוטומטי)',ingredientsHint:'כתבו מרכיבים בעברית, ערבית או אנגלית — למשל טחינה, طحينة, tahini. סאפי מציע, אתם מאשרים.',suggested:'סאפי מציע — לחצו לאישור:',suggestedFrom:'מתוך',danger:'שעון חיידקי אזור הסכנה',dangerSub:'מזון בחוץ בין גבולות הקירור וההחזקה החמה (כ-4–65°C)? הפעילו את השעון. חיידקים מוכפלים בערך כל 20 דקות — חזרה למקרר תוך שעתיים.',dangerFood:'איזה מזון בחוץ? (למשל אורז מבושל)',dangerStart:'הפעלת שעון',dangerStop:'חזר למקרר / הוגש — עצירה',dangerOut:'בחוץ כבר',dangerBacteria:'חיידקים מצוירים (הערכה חינוכית)',dangerOk:'✓ עדיין בחלון הבטוח',dangerWarn:'⚠️ מעל שעה בחוץ — לקרר או להגיש עכשיו',dangerBad:'⛔ מעל שעתיים בחוץ — לזרוק מזון מתכלה',dangerDisclaimer:'המחשה חינוכית בלבד — הגידול האמיתי תלוי במזון ובטמפרטורה. בספק, זורקים.',dangerDone:'המפגש נשמר ביומן +5 ⭐',inspector:'ביקורת מדומה',inspectorSub:'סאפי המבקר: 5 שאלות מהרשומות האמיתיות, 60 שניות. מצאו תשובות כמו ביום ביקורת!',inspectorQ:{lastTemp:'מה הטמפרטורה האחרונה שנרשמה ל{unit}?',openAlerts:'כמה חריגות פתוחות יש עכשיו?',dishAllergen:'איזה אלרגן יש ב{dish}?',checksPercent:'כמה % מבדיקות היום הושלמו?',expiryItem:'איזה פריט פג ראשון?',dangerZone:'מהו אזור הסכנה בטמפרטורה?',handwash:'כמה שניות צריכה שטיפת ידיים?',reheat:'מחממים שאריות לפחות ל…?',fridgeMax:'מקרר חייב להישאר עד…?',outLimit:'מזון מתכלה יכול להיות בחוץ לכל היותר כמה שעות?'},timeLeft:'שניות נותרו',timesUp:'נגמר הזמן! ⏰',deepLog:'הסריקה התקבלה — רשמו את המכשיר הזה 🌡️'}};
['en','ar','he'].forEach(function(l){Object.keys(B5[l]).forEach(function(k){I[l][k]=B5[l][k];});});

// ---- v13: guest checker, staff fitness, cooking CCP ----
var V13={
en:{guestCheck:'Guest allergen checker',guestSub:'Guest tells you their allergy → pick the dish → instant red/green answer. Based on the allergens listed for each dish.',guestAllergy:'Guest is allergic to (tap):',guestDish:'Dish they want:',guestPick:'Tap the guest allergy and dish — answer appears instantly.',guestConflict:'⛔ STOP — this dish contains',guestClear:'✅ No listed conflict for',guestClearSub:'No guest allergen is listed in this dish. Still confirm ingredients and cross-contact with the kitchen before serving.',guestUnknown:'ℹ️ Pick at least one guest allergy to check.',safeAlt:'Safe alternatives (no listed conflict):',noSafeAlt:'No dish is clear of this allergy — ask the kitchen about a special plate.',guestNote:'Allergy can be life-threatening. When in doubt, ask the kitchen — never guess. Cross-contact is not shown here.',
fitness:'Staff fitness-to-work',fitnessSub:'Opening sick check: who is fit to handle food today? Sick staff must not handle food — manager decides return, follow local rules.',fitToday:'I’m fit today ✓',fitSymptoms:'Symptoms (tap any — none = fit):',fitAction:'Action taken',fitActions:['Sent home','Non-food duties only','Manager review','Medical clearance needed'],returnDate:'Earliest return date',addFitness:'Add fitness check',fit:'FIT',unfit:'UNFIT — no food handling',returned:'Return date reached — manager confirms',noFitness:'No fitness checks yet — do the opening sick check 🤒',fitHint:'Vomiting/diarrhea: common guidance is 48 hours symptom-free before handling food. Follow your local Ministry of Health rules.',fitnessToday:'Fitness checks today',unfitStaff:'Staff unfit / away',
cooking:'Cooking & reheating CCP',cookingSub:'Probe the thickest part: cook and reheat to a core temperature of at least 75°C. Below target? Keep cooking / reheat again and log the action.',cookDish:'Food / dish',cookKind:'Type',cookKinds:{cooking:'Cooking',reheating:'Reheating'},coreTemp:'Core temperature °C',addCooking:'Add cooking log',cookSafe:'✅ Safe — at/above 75°C',cookBelow:'⛔ Below 75°C — do not serve yet',cookActionPrompt:'Below target! What did you do?',cookActions:['Kept cooking until ≥75°C','Reheated again to ≥75°C','Discarded the food','Manager decision (see note)'],cookHistory:'Cooking history',noCooking:'No cooking logs yet — probe your first dish 🍳',cookingToday:'Cooking logs today',cookTarget:'Cooking / reheating target',safetyTargets:'Food-safety targets',safetyTargetsSub:'Israel-oriented defaults: fridge/cold display 0–4°C, freezer ≤−18°C, hot holding ≥65°C, cooking/reheating ≥75°C. Product labels and your business license may be stricter — always follow the stricter rule. Allergen list is the EU 14; in Israel also check broad beans (fava) separately for G6PD sensitivity.'},
ar:{guestCheck:'فاحص حساسية الزبون',guestSub:'الزبون يقول حساسيته ← اختر الطبق ← جواب فوري أحمر/أخضر. حسب مسببات الحساسية المسجلة لكل طبق.',guestAllergy:'الزبون عنده حساسية من (اضغط):',guestDish:'الطبق الذي يريده:',guestPick:'اضغط حساسية الزبون والطبق — الجواب يظهر فورًا.',guestConflict:'⛔ توقف — هذا الطبق يحتوي على',guestClear:'✅ لا تعارض مسجل لـ',guestClearSub:'لا مسبب حساسية للزبون مسجل في هذا الطبق. تأكد مع المطبخ من المكونات والتلوث المتبادل قبل التقديم.',guestUnknown:'ℹ️ اختر مسبب حساسية واحدًا على الأقل للفحص.',safeAlt:'بدائل آمنة (بدون تعارض مسجل):',noSafeAlt:'لا طبق خالٍ من هذه الحساسية — اسأل المطبخ عن طبق خاص.',guestNote:'الحساسية قد تهدد الحياة. عند الشك اسأل المطبخ — لا تخمن أبدًا. التلوث المتبادل لا يظهر هنا.',
fitness:'لياقة الطاقم للعمل',fitnessSub:'فحص مرض الافتتاح: من سليم ليلمس الطعام اليوم؟ الطاقم المريض يجب ألا يلمس الطعام — المدير يقرر العودة، اتبع القواعد المحلية.',fitToday:'أنا سليم اليوم ✓',fitSymptoms:'الأعراض (اضغط أيًا — لا شيء = سليم):',fitAction:'الإجراء المتخذ',fitActions:['أُرسل إلى البيت','مهام بدون طعام فقط','مراجعة المدير','يلزم تصريح طبي'],returnDate:'أقرب تاريخ عودة',addFitness:'إضافة فحص لياقة',fit:'سليم',unfit:'غير سليم — ممنوع لمس الطعام',returned:'وصل تاريخ العودة — المدير يؤكد',noFitness:'لا فحوصات لياقة بعد — اعمل فحص مرض الافتتاح 🤒',fitHint:'قيء/إسهال: الإرشاد الشائع ٤٨ ساعة بدون أعراض قبل لمس الطعام. اتبع قواعد وزارة الصحة المحلية.',fitnessToday:'فحوصات اللياقة اليوم',unfitStaff:'طاقم غير سليم / غائب',
cooking:'طبخ وإعادة تسخين CCP',cookingSub:'اقس أسمك جزء: اطبخ وأعد التسخين لحرارة قلب ٧٥°C على الأقل. تحت الهدف؟ أكمل الطبخ / أعد التسخين وسجل الإجراء.',cookDish:'الطعام / الطبق',cookKind:'النوع',cookKinds:{cooking:'طبخ',reheating:'إعادة تسخين'},coreTemp:'حرارة القلب °C',addCooking:'إضافة سجل طبخ',cookSafe:'✅ آمن — عند/فوق ٧٥°C',cookBelow:'⛔ تحت ٧٥°C — لا تقدّم بعد',cookActionPrompt:'تحت الهدف! ماذا فعلت؟',cookActions:['أكملت الطبخ حتى ≥٧٥°C','أعدت التسخين حتى ≥٧٥°C','تخلصت من الطعام','قرار المدير (انظر الملاحظة)'],cookHistory:'سجل الطبخ',noCooking:'لا سجلات طبخ بعد — اقس أول طبق 🍳',cookingToday:'سجلات الطبخ اليوم',cookTarget:'هدف الطبخ / إعادة التسخين',safetyTargets:'أهداف سلامة الغذاء',safetyTargetsSub:'افتراضيات إسرائيل: ثلاجة/عرض بارد ٠–٤°C، مجمد ≤−١٨°C، حفظ ساخن ≥٦٥°C، طبخ/إعادة تسخين ≥٧٥°C. ملصق المنتج وترخيص المحل قد يكونان أشد — اتبع الأشد دائمًا. قائمة الحساسية هي EU 14؛ في إسرائيل افحص الفول (حساسية G6PD) بشكل منفصل أيضًا.'},
he:{guestCheck:'בודק אלרגיית אורח',guestSub:'האורח אומר את האלרגיה ← בחרו מנה ← תשובה מיידית אדום/ירוק. לפי האלרגנים הרשומים לכל מנה.',guestAllergy:'האורח אלרגי ל (לחצו):',guestDish:'המנה שהוא רוצה:',guestPick:'לחצו על אלרגיית האורח והמנה — התשובה מופיעה מיד.',guestConflict:'⛔ עצור — המנה מכילה',guestClear:'✅ אין התנגשות רשומה עבור',guestClearSub:'אין אלרגן של האורח רשום במנה זו. עדיין אשרו מרכיבים ומגע צולב עם המטבח לפני ההגשה.',guestUnknown:'ℹ️ בחרו לפחות אלרגיית אורח אחת לבדיקה.',safeAlt:'חלופות בטוחות (ללא התנגשות רשומה):',noSafeAlt:'אין מנה נקייה מהאלרגיה הזו — שאלו את המטבח על מנה מיוחדת.',guestNote:'אלרגיה עלולה לסכן חיים. בספק שאלו את המטבח — לעולם לא לנחש. מגע צולב לא מוצג כאן.',
fitness:'כשירות צוות לעבודה',fitnessSub:'בדיקת מחלה בפתיחה: מי כשיר לגעת במזון היום? צוות חולה לא נוגע במזון — המנהל מחליט על חזרה, פעלו לפי הכללים המקומיים.',fitToday:'אני כשיר היום ✓',fitSymptoms:'תסמינים (לחצו — אין = כשיר):',fitAction:'פעולה שבוצעה',fitActions:['נשלח הביתה','משימות ללא מזון בלבד','בדיקת מנהל','נדרש אישור רפואי'],returnDate:'תאריך חזרה מוקדם ביותר',addFitness:'הוספת בדיקת כשירות',fit:'כשיר',unfit:'לא כשיר — בלי מגע במזון',returned:'הגיע תאריך החזרה — המנהל מאשר',noFitness:'אין בדיקות כשירות עדיין — עשו בדיקת מחלה בפתיחה 🤒',fitHint:'הקאות/שלשול: ההנחיה המקובלת היא 48 שעות ללא תסמינים לפני מגע במזון. פעלו לפי כללי משרד הבריאות המקומיים.',fitnessToday:'בדיקות כשירות היום',unfitStaff:'צוות לא כשיר / נעדר',
cooking:'בישול וחימום חוזר CCP',cookingSub:'מדדו בחלק העבה ביותר: בשלו וחממו מחדש לטמפרטורת ליבה של לפחות 75°C. מתחת ליעד? המשיכו לבשל / חממו שוב ורשמו פעולה.',cookDish:'מזון / מנה',cookKind:'סוג',cookKinds:{cooking:'בישול',reheating:'חימום חוזר'},coreTemp:'טמפרטורת ליבה °C',addCooking:'הוספת רישום בישול',cookSafe:'✅ בטוח — ב/מעל 75°C',cookBelow:'⛔ מתחת ל-75°C — לא להגיש עדיין',cookActionPrompt:'מתחת ליעד! מה עשיתם?',cookActions:['המשכתי לבשל עד ≥75°C','חיממתי שוב עד ≥75°C','זרקתי את המזון','החלטת מנהל (ראו הערה)'],cookHistory:'היסטוריית בישול',noCooking:'אין רישומי בישול עדיין — מדדו מנה ראשונה 🍳',cookingToday:'רישומי בישול היום',cookTarget:'יעד בישול / חימום חוזר',safetyTargets:'יעדי בטיחות מזון',safetyTargetsSub:'ברירת מחדל בישראל: מקרר/תצוגה קרה 0–4°C, מקפיא ≤−18°C, החזקה חמה ≥65°C, בישול/חימום חוזר ≥75°C. תווית המוצר ורישיון העסק עשויים להיות מחמירים יותר — פעלו תמיד לפי המחמיר. רשימת האלרגנים היא EU 14; בישראל בדקו גם פול (רגישות G6PD) בנפרד.'}};
['en','ar','he'].forEach(function(l){Object.keys(V13[l]).forEach(function(k){I[l][k]=V13[l][k];});});

// ---- v14: change guard, emergency card, rescue bag, ask saffy ----
var V14={
en:{changeGuard:'Allergen Change Guard',changeSub:'Recipe or supplier changed? Edit a dish below — SafePlate diffs the allergens, bumps the menu version, and every staff member signs “I read it”.',menuVersion:'Menu version',pendingChanges:'changes waiting for staff sign-off',allRead:'All changes read by the team ✓',iRead:'I read it ✓',readBy:'Read by',changeAdded:'New dish added',changeRemoved:'Dish removed',changeEdited:'Dish changed',allergensAdded:'Allergens ADDED',allergensRemoved:'Allergens removed',noAllergenChange:'No allergen change (name/ingredients only)',changeReason:'Change reason (supplier / recipe…)',editDish:'Edit dish',saveDishChanges:'Save dish changes',cancelEdit:'Cancel edit',editing:'Editing',changeLog:'Change log',noChanges:'No changes yet — edit a dish or add one and the guard records it 🔄',changeBanner:'Allergen change! Read & sign before serving',
emergency:'Allergy Emergency Card',emergencySub:'General information only — not medical advice. Follow the 101 dispatcher and your training.',emSigns:'Recognize severe reaction signs',emSignsList:'Difficulty breathing · swelling of lips/tongue · widespread hives · dizziness/collapse · vomiting with other symptoms',emSteps:'Act fast',emStepList:['Use the person’s own adrenaline auto-injector (EpiPen) immediately if available — do not delay it to make a call: outer thigh, through clothing if needed, hold per device instructions, note the time','Call 101 now (speaker on), or have another person call while you inject — say location + “severe allergic reaction / anaphylaxis”','Do not let them stand or walk. Lay them flat with legs raised; sit up only if breathing is hard; recovery position if unconscious but breathing; on their left side if pregnant','If no improvement after 5 minutes, give a second auto-injector if available (other thigh) and tell 101. Do not leave them alone','Tell ambulance crew: allergen, food, time eaten, injector time(s)'],
call101:'📞 Call 101 now',emTimer:'Emergency timer',emStart:'Start timer (reaction noticed)',emStop:'Stop & record incident',emElapsed:'minutes since noticed',incident:'Incident record',incWho:'Who (guest/staff, no full name needed)',incFood:'Food / dish eaten',incAction:'Action taken',incOutcome:'Outcome',addIncident:'Save incident',noIncidents:'No incidents recorded — good. The card is here if you ever need it 🚨',emDisclaimer:'This card is general information, not medical advice or training. In an emergency call 101 and follow the dispatcher.',
rescueBag:'Surplus Rescue Bag',rescueSub:'Closing time leftovers? Pack a rescue bag with allergen labels, share on WhatsApp, save food and money.',rescueTitle:'Bag title (e.g. Bakery rescue bag)',rescueItems:'What is inside?',rescuePrice:'Price (e.g. ₪15)',pickupFrom:'Pickup from',pickupTo:'Pickup until',pickup:'Pickup',rescueMeals:'Meals in bag',createBag:'Create rescue bag',rescueShare:'Share on WhatsApp',rescueCollected:'Collected ✓',markCollected:'Mark collected',rescueOpen:'Waiting for pickup',mealsRescued:'meals rescued',co2Saved:'kg CO₂e avoided (estimate)',bagsSaved:'bags',noBags:'No rescue bags yet — tonight’s leftovers could be the first 🛍️',rescueNote:'Allergen info on the bag — ask us before eating if you have an allergy.',rescueLabel:'RESCUE BAG — eat today, keep refrigerated',
askSaffy:'Ask Saffy',askSub:'Ask in English, Arabic or Hebrew — Saffy answers from your records and jumps you to the right place. Offline, no AI server.',askPlaceholder:'Ask Saffy… e.g. what is expiring?',askSend:'Ask',askChips:['What is expiring?','Any open alerts?','Which dishes are halal / kosher?','How do I install the app?','Emergency allergy help'],askHello:'Hi! I’m Saffy 🍽️ Ask me about expiry, alerts, fridge temps, a dish, or tap a suggestion below.',askUnknown:'I could not find that in your records. Try a dish name, “expiring”, “alerts”, or open All features:',askOpen:'Open',askExpiry:'Expiring soon:',askNoExpiry:'Nothing expiring soon 🎉',askAlerts:'Open alerts:',askNoAlerts:'No open alerts — all in range 🎉',askChecks:'Checklists today:',askFridgeOk:'°C is inside the default fridge range 0–4°C ✓',askFridgeBad:'°C is OUTSIDE the default fridge range 0–4°C ⚠️ Act: move food / adjust / call technician, then log it in Temps.',askFridgeAsk:'Tell me the temperature, e.g. “fridge 7”. Default fridge range is 0–4°C, freezer ≤ −18°C; follow stricter product/license rules.',askDish:'contains:',askDishSafe:'has no listed allergens ✓ (still confirm cross-contact)',askAllergenDishes:'Dishes containing',askSafeFor:'Dishes with no listed',askInstall:'iPhone Safari: Share → Add to Home Screen. Android Chrome: ⋮ → Install app.',askBackup:'Settings → Backup: download the JSON and keep it safe. Your data lives only on this device.',askEmergency:'Severe allergy? Call 101 now and open the Emergency Card:',askHandover:'Send today’s summary to the owner:',askRescue:'Pack tonight’s leftovers as a rescue bag:',askChange:'Allergen changes & staff sign-off:',askFound:'I found these for you:'},
ar:{changeGuard:'حارس تغيير الحساسية',changeSub:'تغيّرت وصفة أو مورّد؟ عدّل طبقًا تحت — SafePlate يقارن الحساسية، يرفع نسخة القائمة، وكل موظف يوقّع «قرأت».',menuVersion:'نسخة القائمة',pendingChanges:'تغييرات تنتظر توقيع الطاقم',allRead:'كل التغييرات قرأها الفريق ✓',iRead:'قرأت ✓',readBy:'قرأها',changeAdded:'أُضيف طبق جديد',changeRemoved:'حُذف طبق',changeEdited:'تغيّر طبق',allergensAdded:'حساسية أُضيفت',allergensRemoved:'حساسية أُزيلت',noAllergenChange:'لا تغيير حساسية (اسم/مكونات فقط)',changeReason:'سبب التغيير (مورّد / وصفة…)',editDish:'تعديل الطبق',saveDishChanges:'حفظ تغييرات الطبق',cancelEdit:'إلغاء التعديل',editing:'تعديل',changeLog:'سجل التغييرات',noChanges:'لا تغييرات بعد — عدّل طبقًا أو أضف واحدًا والحارس يسجله 🔄',changeBanner:'تغيير حساسية! اقرأ ووقّع قبل التقديم',
emergency:'بطاقة طوارئ الحساسية',emergencySub:'معلومات عامة فقط — ليست استشارة طبية. اتبع موظف 101 وتدريبك.',emSigns:'تعرّف على علامات رد الفعل الشديد',emSignsList:'صعوبة تنفس · تورّم شفاه/لسان · شرى واسع · دوخة/انهيار · قيء مع أعراض أخرى',emSteps:'تصرّف بسرعة',emStepList:['استخدم قلم الأدرينالين الخاص بالشخص (EpiPen) فورًا إن توفر — لا تؤخره لإجراء مكالمة: الفخذ الخارجي، عبر الملابس عند الحاجة، ثبّت حسب تعليمات الجهاز، وسجّل الوقت','اتصل 101 الآن (مكبر الصوت)، أو اطلب من شخص آخر الاتصال أثناء الحقن — قل الموقع و«رد فعل تحسسي شديد»','لا تدعه يقف أو يمشي. مدّده وارفع ساقيه؛ أجلسه فقط إن صعب التنفس؛ وضعية الإفاقة إن فقد الوعي ويتنفس؛ على جنبه الأيسر إن كانت حاملًا','إن لم يتحسن بعد ٥ دقائق، أعطِ قلمًا ثانيًا إن توفر (الفخذ الآخر) وأخبر 101. لا تتركه وحده','أخبر طاقم الإسعاف: مسبب الحساسية، الطعام، وقت الأكل، وقت القلم/الأقلام'],
call101:'📞 اتصل 101 الآن',emTimer:'مؤقّت الطوارئ',emStart:'ابدأ المؤقّت (لاحظت رد الفعل)',emStop:'إيقاف وتسجيل الحادث',emElapsed:'دقائق منذ الملاحظة',incident:'سجل حادث',incWho:'من (زبون/طاقم، بدون اسم كامل)',incFood:'الطعام / الطبق المأكول',incAction:'الإجراء المتخذ',incOutcome:'النتيجة',addIncident:'حفظ الحادث',noIncidents:'لا حوادث مسجلة — جيد. البطاقة هنا إن احتجتها 🚨',emDisclaimer:'هذه البطاقة معلومات عامة، ليست استشارة أو تدريبًا طبيًا. في الطوارئ اتصل 101 واتبع الموظف.',
rescueBag:'كيس إنقاذ الفائض',rescueSub:'بقايا آخر اليوم؟ جهّز كيس إنقاذ بملصقات حساسية، شاركه واتساب، وفّر طعامًا ومصاري.',rescueTitle:'عنوان الكيس (مثل كيس إنقاذ مخبز)',rescueItems:'ماذا بداخله؟',rescuePrice:'السعر (مثل ₪15)',pickupFrom:'الاستلام من',pickupTo:'الاستلام حتى',pickup:'الاستلام',rescueMeals:'وجبات في الكيس',createBag:'إنشاء كيس إنقاذ',rescueShare:'مشاركة واتساب',rescueCollected:'استُلم ✓',markCollected:'تحديد كمستلم',rescueOpen:'ينتظر الاستلام',mealsRescued:'وجبة أُنقذت',co2Saved:'كغ CO₂e تم تجنبها (تقدير)',bagsSaved:'أكياس',noBags:'لا أكياس إنقاذ بعد — بقايا الليلة قد تكون الأولى 🛍️',rescueNote:'معلومات الحساسية على الكيس — اسألنا قبل الأكل إن عندك حساسية.',rescueLabel:'كيس إنقاذ — كُل اليوم، احفظه مبردًا',
askSaffy:'اسأل صافي',askSub:'اسأل بالعربية أو العبرية أو الإنجليزية — صافي يجيب من سجلاتك ويوصلك للمكان الصحيح. دون إنترنت، بدون خادم ذكاء.',askPlaceholder:'اسأل صافي… مثل: شو بينتهي؟',askSend:'اسأل',askChips:['شو بينتهي قريب؟','في تنبيهات مفتوحة؟','الثلاجة 7 درجات منيح؟','كيف أثبت التطبيق؟','مساعدة طوارئ حساسية'],askHello:'مرحبًا! أنا صافي 🍽️ اسألني عن الانتهاء، التنبيهات، حرارة الثلاجة، طبق، أو اضغط اقتراحًا تحت.',askUnknown:'ما لقيت هذا في سجلاتك. جرّب اسم طبق، «بينتهي»، «تنبيهات»، أو افتح كل الميزات:',askOpen:'افتح',askExpiry:'ينتهي قريبًا:',askNoExpiry:'لا شيء ينتهي قريبًا 🎉',askAlerts:'تنبيهات مفتوحة:',askNoAlerts:'لا تنبيهات مفتوحة — الكل ضمن النطاق 🎉',askChecks:'فحوصات اليوم:',askFridgeOk:'°C ضمن نطاق الثلاجة الافتراضي 0–4°C ✓',askFridgeBad:'°C خارج نطاق الثلاجة الافتراضي 0–4°C ⚠️ تصرّف: انقل الطعام / اضبط / اتصل بالفني، ثم سجّل في الحرارة.',askFridgeAsk:'قلّي الحرارة، مثل «الثلاجة 7». نطاق الثلاجة الافتراضي 0–4°C والمجمد ≤ −18°C؛ اتبع قواعد المنتج/الترخيص الأشد.',askDish:'يحتوي على:',askDishSafe:'لا حساسية مسجلة ✓ (تأكد من التلوث المتبادل)',askAllergenDishes:'أطباق تحتوي على',askSafeFor:'أطباق بدون مسجل',askInstall:'آيفون Safari: مشاركة ← إضافة إلى الشاشة الرئيسية. أندرويد Chrome: ⋮ ← تثبيت التطبيق.',askBackup:'الإعدادات ← النسخ الاحتياطي: نزّل JSON واحفظه. بياناتك على هذا الجهاز فقط.',askEmergency:'حساسية شديدة؟ اتصل 101 الآن وافتح بطاقة الطوارئ:',askHandover:'أرسل ملخص اليوم للمالك:',askRescue:'جهّز بقايا الليلة ككيس إنقاذ:',askChange:'تغييرات الحساسية وتوقيع الطاقم:',askFound:'لقيت لك هذه:'},
he:{changeGuard:'שומר שינוי אלרגנים',changeSub:'המתכון או הספק השתנה? ערכו מנה למטה — SafePlate משווה אלרגנים, מעלה גרסת תפריט, וכל איש צוות חותם «קראתי».',menuVersion:'גרסת תפריט',pendingChanges:'שינויים ממתינים לחתימת צוות',allRead:'כל השינויים נקראו על ידי הצוות ✓',iRead:'קראתי ✓',readBy:'נקרא על ידי',changeAdded:'מנה חדשה נוספה',changeRemoved:'מנה הוסרה',changeEdited:'מנה השתנתה',allergensAdded:'אלרגנים נוספו',allergensRemoved:'אלרגנים הוסרו',noAllergenChange:'אין שינוי אלרגנים (שם/מרכיבים בלבד)',changeReason:'סיבת שינוי (ספק / מתכון…)',editDish:'עריכת מנה',saveDishChanges:'שמירת שינויי מנה',cancelEdit:'ביטול עריכה',editing:'עריכה',changeLog:'יומן שינויים',noChanges:'אין שינויים עדיין — ערכו מנה או הוסיפו אחת והשומר ירשום 🔄',changeBanner:'שינוי אלרגנים! קראו וחתמו לפני הגשה',
emergency:'כרטיס חירום אלרגיה',emergencySub:'מידע כללי בלבד — לא ייעוץ רפואי. פעלו לפי מוקד 101 וההכשרה שלכם.',emSigns:'זיהוי סימני תגובה חמורה',emSignsList:'קוצר נשימה · נפיחות שפתיים/לשון · פריחה נרחבת · סחרחורת/התמוטטות · הקאות עם תסמינים נוספים',emSteps:'פעלו מהר',emStepList:['השתמשו במזרק האדרנלין של האדם (EpiPen) מיד אם זמין — אל תעכבו אותו כדי לחייג: ירך חיצונית, דרך בגדים אם צריך, החזיקו לפי הוראות המכשיר, רשמו שעה','חייגו 101 עכשיו (רמקול), או בקשו מאדם אחר לחייג בזמן ההזרקה — אמרו מיקום ו«תגובה אלרגית חמורה»','אל תתנו לו לעמוד או ללכת. השכיבו אותו עם רגליים מורמות; הושיבו רק אם קשה לנשום; תנוחת התאוששות אם מחוסר הכרה ונושם; על צד שמאל אם בהיריון','אם אין שיפור אחרי 5 דקות, תנו מזרק שני אם זמין (ירך שנייה) ועדכנו את 101. אל תשאירו אותו לבד','ספרו לצוות האמבולנס: אלרגן, מזון, שעת אכילה, שעת המזרק/ים'],
call101:'📞 חייגו 101 עכשיו',emTimer:'שעון חירום',emStart:'הפעלת שעון (הבחנתי בתגובה)',emStop:'עצירה ורישום אירוע',emElapsed:'דקות מאז ההבחנה',incident:'רישום אירוע',incWho:'מי (אורח/צוות, בלי שם מלא)',incFood:'מזון / מנה שנאכלה',incAction:'פעולה שבוצעה',incOutcome:'תוצאה',addIncident:'שמירת אירוע',noIncidents:'אין אירועים רשומים — טוב. הכרטיס כאן אם תצטרכו 🚨',emDisclaimer:'כרטיס זה הוא מידע כללי, לא ייעוץ או הכשרה רפואית. בחירום חייגו 101 ופעלו לפי המוקד.',
rescueBag:'שקית הצלת עודפים',rescueSub:'שאריות סוף יום? ארזו שקית הצלה עם תוויות אלרגנים, שתפו בוואטסאפ, חסכו מזון וכסף.',rescueTitle:'כותרת שקית (למשל שקית הצלת מאפייה)',rescueItems:'מה בפנים?',rescuePrice:'מחיר (למשל ₪15)',pickupFrom:'איסוף מ',pickupTo:'איסוף עד',pickup:'איסוף',rescueMeals:'ארוחות בשקית',createBag:'יצירת שקית הצלה',rescueShare:'שיתוף בוואטסאפ',rescueCollected:'נאסף ✓',markCollected:'סימון כנאסף',rescueOpen:'ממתין לאיסוף',mealsRescued:'ארוחות ניצלו',co2Saved:'ק"ג CO₂e נמנעו (הערכה)',bagsSaved:'שקיות',noBags:'אין שקיות הצלה עדיין — שאריות הלילה יכולות להיות הראשונות 🛍️',rescueNote:'מידע אלרגנים על השקית — שאלו אותנו לפני אכילה אם יש לכם אלרגיה.',rescueLabel:'שקית הצלה — לאכול היום, לשמור במקרר',
askSaffy:'שאלו את סאפי',askSub:'שאלו בעברית, ערבית או אנגלית — סאפי עונה מהרשומות וקופץ למקום הנכון. אופליין, בלי שרת AI.',askPlaceholder:'שאלו את סאפי… למשל מה פג בקרוב?',askSend:'שאלו',askChips:['מה פג בקרוב?','יש חריגות פתוחות?','מקרר ב-7 מעלות תקין?','איך מתקינים את האפליקציה?','עזרת חירום אלרגיה'],askHello:'שלום! אני סאפי 🍽️ שאלו אותי על תפוגה, חריגות, טמפרטורת מקרר, מנה, או לחצו הצעה למטה.',askUnknown:'לא מצאתי את זה ברשומות. נסו שם מנה, «פג», «חריגות», או פתחו את כל התכונות:',askOpen:'פתיחה',askExpiry:'פג בקרוב:',askNoExpiry:'שום דבר לא פג בקרוב 🎉',askAlerts:'חריגות פתוחות:',askNoAlerts:'אין חריגות פתוחות — הכול בתחום 🎉',askChecks:'בדיקות היום:',askFridgeOk:'°C בתוך תחום המקרר ברירת המחדל 0–4°C ✓',askFridgeBad:'°C מחוץ לתחום המקרר ברירת המחדל 0–4°C ⚠️ פעלו: העבירו מזון / כווננו / קראו לטכנאי, ורשמו בטמפרטורות.',askFridgeAsk:'אמרו לי את הטמפרטורה, למשל «מקרר 7». תחום מקרר ברירת מחדל 0–4°C, מקפיא ≤ −18°C; פעלו לפי כללי מוצר/רישיון מחמירים יותר.',askDish:'מכיל:',askDishSafe:'אין אלרגנים רשומים ✓ (עדיין אשרו מגע צולב)',askAllergenDishes:'מנות המכילות',askSafeFor:'מנות בלי רשום',askInstall:'אייפון Safari: שיתוף ← הוספה למסך הבית. אנדרואיד Chrome: ⋮ ← התקנת אפליקציה.',askBackup:'הגדרות ← גיבוי: הורידו JSON ושמרו. הנתונים רק במכשיר זה.',askEmergency:'אלרגיה חמורה? חייגו 101 עכשיו ופתחו את כרטיס החירום:',askHandover:'שלחו סיכום יומי לבעלים:',askRescue:'ארזו שאריות הלילה כשקית הצלה:',askChange:'שינויי אלרגנים וחתימת צוות:',askFound:'מצאתי עבורכם:'}};
['en','ar','he'].forEach(function(l){Object.keys(V14[l]).forEach(function(k){I[l][k]=V14[l][k];});});

function appBase(){return location.origin+location.pathname;}
function stickersSection(){
  var eqs=state.equipment.filter(function(e){return e.active!==false;});
  return '<section class="card" id="sec-stickers"><h2>🏷️ '+t().stickers+'</h2><p class="muted no-print">'+t().stickersSub+'</p>'+
  '<div class="sticker-sheet">'+eqs.map(function(e){
    return '<div class="sticker"><b>🍽️ SafePlate</b><canvas class="sticker-qr" data-sticker-qr="'+esc(e.id)+'" width="170" height="170" aria-label="QR '+esc(e.name)+'"></canvas>'+
    '<b>'+esc(e.name)+'</b><span class="muted">'+e.min+'–'+e.max+'°C'+(e.location?' · '+esc(e.location):'')+'</span>'+
    '<span>🌡️ '+t().scanToLog+'</span><small class="muted">'+esc(displayName())+'</small></div>';
  }).join('')+'</div>'+
  '<p class="no-print"><button class="btn secondary" onclick="window.print()">🖨️ '+t().printStickers+'</button></p></section>';
}
function drawQrInto(canvas,text,size){
  if(!canvas||typeof qrcode==='undefined')return;
  try{
    var qr=qrcode(0,'M');qr.addData(text);qr.make();
    var n=qr.getModuleCount(),cell=size/n,ctx=canvas.getContext('2d');
    if(!ctx)return;
    ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#0b3d2e';
    for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(qr.isDark(r,c))ctx.fillRect(Math.floor(c*cell),Math.floor(r*cell),Math.ceil(cell),Math.ceil(cell));
  }catch(e){canvas.style.display='none';}
}
function handoverSection(){
  var phone=state.settings.ownerPhone||'';
  var summary=C.handoverText(state,todayStr(),t(),false);
  var alert=C.handoverText(state,todayStr(),t(),true);
  var open=C.dashboard(state,todayStr()).openAlerts.length;
  return '<section class="card" id="sec-handover"><h2>💬 '+t().handover+'</h2><p class="muted">'+t().handoverSub+'</p>'+
  '<label>'+t().ownerPhone+'</label><input id="owner-phone" type="tel" inputmode="tel" value="'+esc(phone)+'" placeholder="050-1234567"><p class="muted">'+t().ownerPhoneHint+'</p>'+
  '<pre class="wa-preview" id="wa-preview">'+esc(summary)+'</pre>'+
  '<p class="row"><a class="btn wa-btn" id="wa-send" href="'+esc(C.waLink(phone,summary))+'" target="_blank" rel="noopener">💬 '+t().sendHandover+'</a>'+
  (open?'<a class="btn warn" id="wa-alert" href="'+esc(C.waLink(phone,alert))+'" target="_blank" rel="noopener">⚠️ '+t().sendAlert+' ('+open+')</a>'
       :'<span class="badge ok">✓ '+t().noAlerts+'</span>')+'</p></section>';
}
function dangerHtml(){
  var dz=state.danger;
  var body='';
  if(dz&&dz.startedAt){
    var mins=(Date.now()-dz.startedAt)/60000;
    var z=C.dangerZone(mins);
    var bugs='';var n=Math.min(40,2+z.doublings*4);
    for(var i=0;i<n;i++)bugs+='<span class="bug" style="animation-delay:'+(i*90)+'ms">🦠</span>';
    var levelHtml=z.level==='danger'?'<span class="badge bad">'+t().dangerBad+'</span>'
      :z.level==='warn'?'<span class="badge warn">'+t().dangerWarn+'</span>'
      :'<span class="badge ok">'+t().dangerOk+'</span>';
    body='<p style="font-size:1.15rem">🍲 <b>'+esc(dz.name||'—')+'</b> · '+t().dangerOut+' <b id="danger-elapsed">'+z.minutes+'</b> min</p>'+
    '<div class="progress danger-bar"><i class="'+z.level+'" style="width:'+z.percent+'%"></i></div>'+
    '<p>'+levelHtml+'</p><div class="bug-field" aria-hidden="true">'+bugs+'</div>'+
    '<p class="muted">🦠 <b id="danger-count">'+z.bacteria.toLocaleString()+'</b> '+t().dangerBacteria+'</p>'+
    '<p><button class="btn" id="danger-stop">🧊 '+t().dangerStop+'</button></p>';
  }else{
    body='<label>'+t().dangerFood+'</label><input id="danger-name" placeholder="🍚 …">'+
    '<p><button class="btn" id="danger-start">🦠 '+t().dangerStart+'</button></p>';
  }
  return '<section class="card" id="sec-danger"><h2>🦠 '+t().danger+'</h2><p class="muted">'+t().dangerSub+'</p>'+body+
  '<p class="disclaimer">'+t().dangerDisclaimer+'</p></section>';
}
var dangerTimer=null;
function tickDanger(){
  if(!state.danger||!state.danger.startedAt)return;
  var mins=(Date.now()-state.danger.startedAt)/60000;
  var z=C.dangerZone(mins);
  var el=document.getElementById('danger-elapsed');
  if(el)el.textContent=z.minutes;
  var cnt=document.getElementById('danger-count');
  if(cnt)cnt.textContent=z.bacteria.toLocaleString();
  if(z.level==='warn'&&!state.danger.warned){state.danger.warned=true;save(true);toast(t().dangerWarn);beep([440,440]);try{if(navigator.vibrate)navigator.vibrate([80,40,80]);}catch(e){}render();}
  if(z.level==='danger'&&!state.danger.alarmed){state.danger.alarmed=true;save(true);toast(t().dangerBad);beep([220,196,220]);try{if(navigator.vibrate)navigator.vibrate([120,60,120,60,120]);}catch(e){}render();}
}
function suggestionHtml(text){
  var found=C.detectAllergens(text||'');
  if(!found.length)return '';
  var chips=found.map(function(f){
    var a=allergen(f.allergen);if(!a)return '';
    var on=newAllergens.indexOf(f.allergen)>=0;
    return '<button type="button" class="pill suggest '+(on?'on':'')+'" data-suggest="'+f.allergen+'" aria-pressed="'+on+'">'+
      (on?'✓ ':'➕ ')+a.icon+' '+esc(a[state.lang]||a.en)+' <small class="muted">('+t().suggestedFrom+' '+esc(f.ingredient[state.lang]||f.ingredient.en)+')</small></button>';
  }).join('');
  return '<p class="muted">🍽️ '+t().suggested+'</p><div class="row" style="gap:6px;flex-wrap:wrap">'+chips+'</div>';
}
function inspectorQuestionHtml(g){
  var q=g.questions[g.round];
  var tpl=(t().inspectorQ&&t().inspectorQ[q.kind])||q.kind;
  var text=tpl.replace('{unit}',q.unit||'').replace('{dish}',q.dish||'');
  var options=q.options.map(function(o){
    var label=o;
    if(q.kind==='dishAllergen'){var a=allergen(o);if(a)label=a.icon+' '+(a[state.lang]||a.en);}
    else if(q.kind==='lastTemp')label=o+'°C';
    else if(q.kind==='checksPercent')label=o+'%';
    var cls=g.answered?(o===q.correct?'correct':(o===g.picked?'wrong':'')):'';
    return '<button class="game-option '+cls+'" data-inspector-answer="'+esc(o)+'" '+(g.answered?'disabled':'')+'>'+esc(label)+'</button>';
  }).join('');
  var left=Math.max(0,Math.ceil((g.deadline-Date.now())/1000));
  return '<section class="card"><h2>🕵️ '+t().inspector+' · '+t().round+' '+(g.round+1)+' / 5</h2>'+
  '<p>⏱️ <b id="inspector-timer">'+left+'</b> '+t().timeLeft+'</p>'+
  '<div class="progress"><i style="width:'+(g.round*20)+'%"></i></div>'+
  saffyHtml(g.answered?(g.picked===q.correct?'celebrate':'worried'):'happy',text)+
  '<div class="game-options">'+options+'</div>'+
  '<p id="game-feedback" aria-live="polite" style="font-size:1.05rem">'+esc(g.feedback)+'</p>'+
  (g.answered?'<p><button class="btn" id="game-next">'+(g.round>=4?t().finishGame:t().nextRound)+' →</button></p>':'')+
  '</section>';
}

// ---- v14 sections: change guard, emergency, rescue, ask saffy ----
function changeGuardHtml(){
  var pending=C.pendingChanges(state.allergenChanges,state.staff);
  var list=state.allergenChanges.slice().reverse().slice(0,20).map(function(ch){
    var isPending=C.changePending(ch,state.staff);
    var kindLabel=ch.kind==='added'?t().changeAdded:ch.kind==='removed'?t().changeRemoved:t().changeEdited;
    return '<div class="change-row'+(isPending?' pending':'')+'"><p><b>'+(ch.kind==='added'?'➕':ch.kind==='removed'?'🗑️':'🔄')+' '+esc(ch.dish)+'</b> <span class="muted">'+kindLabel+' · v'+ch.version+' · '+esc(ch.date)+' '+esc(ch.time)+'</span></p>'+
    (ch.added.length?'<p class="bad"><b>'+t().allergensAdded+':</b> '+pills(ch.added)+'</p>':'')+
    (ch.removed.length?'<p><b>'+t().allergensRemoved+':</b> '+pills(ch.removed)+'</p>':'')+
    (!ch.added.length&&!ch.removed.length?'<p class="muted">'+t().noAllergenChange+'</p>':'')+
    (ch.reason?'<p class="muted">📝 '+esc(ch.reason)+'</p>':'')+
    '<p class="muted">✍️ '+t().readBy+': '+(ch.readBy.length?esc(ch.readBy.join(', ')):'—')+'</p>'+
    (isPending?'<p class="row"><select id="read-staff-'+ch.id+'" aria-label="'+t().staff+'">'+staffOptions(currentStaff)+'</select><button class="btn small" data-read-change="'+ch.id+'">✍️ '+t().iRead+'</button></p>':'<p class="ok">✓ '+t().allRead+'</p>')+'</div>';
  }).join('');
  return '<section class="card change-card" id="sec-change-guard"><h2>🔄 '+t().changeGuard+'</h2><p class="muted">'+t().changeSub+'</p>'+
  '<p><span class="badge '+(pending.length?'warn':'ok')+'">📋 '+t().menuVersion+' v'+state.menuVersion+' · '+(pending.length?pending.length+' '+t().pendingChanges:t().allRead)+'</span></p>'+
  '<h3>'+t().changeLog+'</h3>'+(list||'<p class="muted">'+t().noChanges+'</p>')+'</section>';
}
function recordChange(dish,kind,added,removed,reason){
  state.menuVersion=(state.menuVersion||1)+1;
  state.allergenChanges.push({id:uid(),date:todayStr(),time:nowTime(),dish:dish,kind:kind,
    added:added||[],removed:removed||[],reason:reason||'',readBy:currentStaff?[currentStaff]:[],version:state.menuVersion});
}
function emergencyHtml(){
  var mins=emStartedAt?Math.floor((Date.now()-emStartedAt)/60000):0;
  var incidents=state.incidents.slice().reverse().slice(0,20).map(function(x){
    return '<div class="change-row"><p><b>🚨 '+esc(x.date)+' '+esc(x.time)+'</b> '+esc(x.who)+'</p>'+
    '<p>🍽️ '+esc(x.food)+(x.minutes!=null?' · ⏱️ '+x.minutes+' min':'')+'</p>'+
    (x.action?'<p>✅ '+esc(x.action)+'</p>':'')+(x.outcome?'<p class="muted">'+esc(x.outcome)+'</p>':'')+
    '<p class="no-print"><button class="btn secondary small" data-del-incident="'+x.id+'">🗑️ '+t().delete+'</button></p></div>';
  }).join('');
  return '<section class="card emergency-card" id="sec-emergency"><h2>🚨 '+t().emergency+'</h2><p class="muted">'+t().emergencySub+'</p>'+
  '<p><a class="btn warn call101" href="tel:101">'+t().call101+'</a></p>'+
  '<h3>👀 '+t().emSigns+'</h3><p>'+t().emSignsList+'</p>'+
  '<h3>⚡ '+t().emSteps+'</h3><ol class="em-steps">'+t().emStepList.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ol>'+
  '<h3>⏱️ '+t().emTimer+'</h3>'+(emStartedAt
    ?'<p style="font-size:1.2rem">⏱️ <b id="em-elapsed">'+mins+'</b> '+t().emElapsed+'</p><p><button class="btn" id="em-stop">⏹ '+t().emStop+'</button></p>'
    :'<p><button class="btn secondary" id="em-start">⏱️ '+t().emStart+'</button></p>')+
  '<h3>📝 '+t().incident+'</h3><div class="grid2 no-print"><div><label>'+t().incWho+'</label><input id="inc-who"></div>'+
  '<div><label>'+t().incFood+'</label><input id="inc-food"></div></div>'+
  '<label class="no-print">'+t().incAction+'</label><input class="no-print" id="inc-action">'+
  '<label class="no-print">'+t().incOutcome+'</label><input class="no-print" id="inc-outcome">'+
  '<p class="no-print"><button class="btn" id="add-incident">➕ '+t().addIncident+'</button></p>'+
  (incidents||'<p class="muted">'+t().noIncidents+'</p>')+
  '<p class="disclaimer">⚠️ '+t().emDisclaimer+'</p></section>';
}
function rescueHtml(){
  var st=C.rescueStats(state.rescueBags);
  var bags=state.rescueBags.slice().reverse().slice(0,20).map(function(b){
    var allergenText=b.allergens.map(function(id){var a=allergen(id);return a?(a[state.lang]||a.en):id;}).join(', ');
    var wa=C.waLink('',C.rescueText({title:b.title,items:b.items,price:b.price,pickupFrom:b.pickupFrom,pickupTo:b.pickupTo,allergenText:allergenText},displayName(),t()));
    return '<div class="rescue-bag"><div class="foodlabel"><div class="big">🛍️ '+esc(b.title||t().rescueBag)+'</div>'+
    '<div class="muted">'+esc(displayName())+' · '+t().rescueLabel+'</div>'+
    '<p>'+esc(b.items)+'</p><div>'+pills(b.allergens)+'</div>'+
    '<p><b>'+esc(b.price)+'</b> · 🕘 '+t().pickup+' '+esc(b.pickupFrom)+'–'+esc(b.pickupTo)+' · 🍽️ '+b.meals+'</p></div>'+
    '<p><span class="badge '+(b.status==='collected'?'ok':'warn')+'">'+(b.status==='collected'?'✓ '+t().rescueCollected:'🕘 '+t().rescueOpen)+'</span></p>'+
    '<p class="row no-print"><a class="btn wa-btn" href="'+esc(wa)+'" target="_blank" rel="noopener">💬 '+t().rescueShare+'</a>'+
    (b.status!=='collected'?'<button class="btn secondary" data-collect-bag="'+b.id+'">✓ '+t().markCollected+'</button>':'')+
    '<button class="btn secondary" onclick="window.print()">🖨️ '+t().printLabels+'</button>'+
    '<button class="btn secondary" data-del-bag="'+b.id+'">🗑️</button></p></div>';
  }).join('');
  return '<section class="card rescue-card" id="sec-rescue"><h2>🛍️ '+t().rescueBag+'</h2><p class="muted">'+t().rescueSub+'</p>'+
  '<div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi good"><div class="n">🍽️ '+st.meals+'</div><div class="l">'+t().mealsRescued+'</div></div>'+
  '<div class="kpi good"><div class="n">🌍 '+st.co2Kg+'</div><div class="l">'+t().co2Saved+'</div></div>'+
  '<div class="kpi"><div class="n">🛍️ '+st.bags+'</div><div class="l">'+t().bagsSaved+' · ₪'+st.money+'</div></div></div>'+
  '<div class="no-print"><label>'+t().rescueTitle+'</label><input id="bag-title" placeholder="🛍️ …">'+
  '<label>'+t().rescueItems+'</label><input id="bag-items" placeholder="🍞🥐🍰 …">'+
  '<div class="grid2"><div><label>'+t().rescuePrice+'</label><input id="bag-price" placeholder="₪15"></div>'+
  '<div><label>'+t().rescueMeals+'</label><input id="bag-meals" type="number" min="1" max="50" value="2"></div>'+
  '<div><label>'+t().pickupFrom+'</label><input id="bag-from" type="time" value="19:00"></div>'+
  '<div><label>'+t().pickupTo+'</label><input id="bag-to" type="time" value="20:30"></div></div>'+
  '<label>'+t().allergens+'</label><div>'+C.ALLERGENS.map(function(a){
    return '<button type="button" class="pill '+(rescueAllergens.indexOf(a.id)>=0?'on':'')+'" data-rescue-allergen="'+a.id+'" aria-pressed="'+(rescueAllergens.indexOf(a.id)>=0)+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+'</div>'+
  '<p><button class="btn" id="create-bag">🛍️ '+t().createBag+' +10 ⭐</button></p></div>'+
  (bags||'<p class="muted">'+t().noBags+'</p>')+'</section>';
}
function askAnswer(query){
  var q=C.normalizeSearch(query), intent=C.askIntent(query);
  var d=C.dashboard(state,todayStr());
  var actions=[];
  var act=function(icon,title,tab,anchor){actions.push({icon:icon,title:title,tab:tab,anchor:anchor});};
  // dish name match
  var dish=state.dishes.filter(function(x){return x.name&&q.indexOf(C.normalizeSearch(x.name))>=0;})[0];
  if(dish&&intent.intent!=='emergency'){
    act('🍽️',dish.name,'dishes','sec-matrix');
    return {text:(dish.allergens.length?'🍽️ '+dish.name+' '+t().askDish+' '+dish.allergens.map(function(id){var a=allergen(id);return a?a.icon+' '+(a[state.lang]||a.en):id;}).join(', '):'🍽️ '+dish.name+' '+t().askDishSafe)+' · '+t().dietTags+': '+(C.dishDiet(dish).diets.join(', ')||'—')+' ('+C.certState(dish,todayStr()).status+')',actions:actions};
  }
  // allergen name match
  var alg=C.ALLERGENS.filter(function(a){return [a.en,a.ar,a.he].some(function(n){return q.indexOf(C.normalizeSearch(n))>=0;});})[0];
  if(alg&&intent.intent==='search'){
    var withA=state.dishes.filter(function(x){return x.allergens.indexOf(alg.id)>=0;});
    var safe=state.dishes.filter(function(x){return x.allergens.indexOf(alg.id)<0;});
    act('🚨',t().guestCheck,'dishes','sec-guest-checker');
    return {text:alg.icon+' '+t().askAllergenDishes+' '+(alg[state.lang]||alg.en)+': '+(withA.map(function(x){return x.name;}).join(', ')||'—')+
      '\n✅ '+t().askSafeFor+' '+(alg[state.lang]||alg.en)+': '+(safe.map(function(x){return x.name;}).join(', ')||'—'),actions:actions};
  }
  switch(intent.intent){
    case 'emergency': act('🚨',t().emergency,'more','sec-emergency'); return {text:'🚨 '+t().askEmergency,actions:actions};
    case 'fridgeTemp':
      act('🌡️',t().quickLog,'temps','log-form');
      if(intent.value==null)return {text:'🌡️ '+t().askFridgeAsk,actions:actions};
      return {text:(intent.value>=0&&intent.value<=4?'✅ '+intent.value+t().askFridgeOk:'⚠️ '+intent.value+t().askFridgeBad),actions:actions};
    case 'expiry':{
      var exp=C.expiryAlerts(state.expiry,todayStr());act('🥛',t().expiry,'more','sec-expiry');
      return {text:exp.length?'⏰ '+t().askExpiry+'\n'+exp.map(function(e){return '• '+e.item.name+' ('+e.useBy+')';}).join('\n'):t().askNoExpiry,actions:actions};}
    case 'alerts':
      act('⚠️',t().alertsTitle,'home','sec-alerts');
      return {text:d.openAlerts.length?'⚠️ '+t().askAlerts+' '+d.openAlerts.length+'\n'+d.openAlerts.map(function(l){return '• '+l.unit+' '+l.value+'°C';}).join('\n'):t().askNoAlerts,actions:actions};
    case 'checks':
      act('✅',t().checks,'checks','sec-checks');
      return {text:'✅ '+t().askChecks+' '+d.checks.overall.done+'/'+d.checks.overall.total+' ('+d.checks.overall.percent+'%)',actions:actions};
    case 'diet':{
      var tagged=state.dishes.filter(function(x){return C.dishDiet(x).diets.length;});
      act('🤲',t().dietTitle,'dishes','sec-diet');
      return {text:'🤲 '+t().askDiet+'\n'+(tagged.map(function(x){return '• '+x.name+' — '+C.dishDiet(x).diets.map(function(id){return dietLabel(id).replace(/<[^>]+>/g,'');}).join(', ')+' ('+(C.certState(x,todayStr()).status)+')';}).join('\n')||'—'),actions:actions};}
    case 'handover': act('💬',t().handover,'home','sec-handover'); return {text:'💬 '+t().askHandover,actions:actions};
    case 'rescue': act('🛍️',t().rescueBag,'more','sec-rescue'); return {text:'🛍️ '+t().askRescue,actions:actions};
    case 'change': act('🔄',t().changeGuard,'dishes','sec-change-guard'); return {text:'🔄 '+t().askChange+' '+C.pendingChanges(state.allergenChanges,state.staff).length+' '+t().pendingChanges,actions:actions};
    case 'install': act('❓',g().help,'guide','sec-guide'); return {text:'📲 '+t().askInstall,actions:actions};
    case 'backup': act('💾',t().download,'settings','sec-backup'); return {text:'💾 '+t().askBackup,actions:actions};
    case 'hello': return {text:t().askHello,actions:actions};
    default:{
      var found=C.searchCatalog(catalog(),query).slice(0,3);
      found.forEach(function(it){actions.push(it);});
      if(!found.length)act('🔍',t().allFeatures,'finder',null);
      return {text:found.length?'🦉 '+t().askFound:'🦉 '+t().askUnknown,actions:actions};}
  }
}
function viewAsk(){
  if(!askMsgs.length)askMsgs=[{from:'saffy',text:t().askHello,actions:[]}];
  var msgs=askMsgs.map(function(m){
    var acts=(m.actions||[]).map(function(a,i){
      return '<button class="btn secondary small" data-ask-go="'+esc(a.tab||'home')+':'+esc(a.anchor||'')+'" '+(a.game?'data-ask-game="'+a.game+'"':'')+'>'+a.icon+' '+esc(a.title)+' ›</button>';
    }).join(' ');
    return '<div class="ask-msg '+m.from+'">'+(m.from==='saffy'?'<span class="ask-avatar" aria-hidden="true">🍽️</span>':'')+
      '<div class="ask-bubble"><p>'+esc(m.text).replace(/\n/g,'<br>')+'</p>'+(acts?'<p class="row" style="gap:6px;flex-wrap:wrap">'+acts+'</p>':'')+'</div></div>';
  }).join('');
  return '<section class="card hero" id="sec-ask"><h1>🦉 '+t().askSaffy+'</h1><p class="muted">'+t().askSub+'</p></section>'+
  '<section class="card"><div class="ask-chat" aria-live="polite">'+msgs+'</div>'+
  '<div class="row no-print" style="gap:6px;flex-wrap:wrap;margin:10px 0">'+t().askChips.map(function(c){
    return '<button class="pill suggest" data-ask-chip="'+esc(c)+'">'+esc(c)+'</button>';}).join('')+'</div>'+
  '<form id="ask-form" class="row no-print" style="gap:8px"><input id="ask-input" class="grow" value="'+esc(askDraft)+'" placeholder="'+esc(t().askPlaceholder)+'" autocomplete="off" aria-label="'+esc(t().askSaffy)+'">'+
  '<button class="btn" type="submit">🦉 '+t().askSend+'</button></form></section>';
}
function doAsk(query){
  query=String(query||'').trim();if(!query)return;
  if(!askMsgs.length)askMsgs=[{from:'saffy',text:t().askHello,actions:[]}];
  askMsgs.push({from:'user',text:query,actions:[]});
  var a=askAnswer(query);
  askMsgs.push({from:'saffy',text:a.text,actions:a.actions});
  state.game.asks=(state.game.asks||0)+1;askDraft='';save(true);render();
  var chat=document.querySelector('.ask-chat');if(chat)chat.scrollTop=chat.scrollHeight;
  var inp=document.getElementById('ask-input');if(inp)inp.focus();
}

// ---- v12 Help / Guide: explain the app, daily routine, FAQ (trilingual) ----
var GUIDE={
en:{help:'Help & guide',helpBtn:'Open help and guide',title:'How SafePlate works',sub:'SafePlate is your HACCP notebook on this device: temperatures, daily checks, allergens, labels and a customer QR menu — offline, no account, in Arabic, Hebrew and English.',
whoTitle:'Who is it for?',who:'Restaurants, cafés, small bakeries, caterers, home cooks and food stalls that need tidy food-safety records without paper or expensive software. Start in Demo to explore, then tap “Start my business” and enter your real fridges, dishes and staff initials.',
routineTitle:'Your daily routine',routineSub:'Tick each step here, or tap “Open” to jump straight to it.',open:'Open',routineDone:'Routine complete — great shift! 🎉',
routine:[['🌅 Morning temperatures','temps','log-form','Log every fridge, freezer and hot unit. Scan its QR sticker if you printed one. Out of range? Choose the corrective action you took.'],
['✅ Opening checks + fitness','checks','sec-fitness','Sick check first: fit staff only handle food. Then hands washed, surfaces clean, dates checked. Tick with your initials.'],
['🥛 Expiry check','more','sec-expiry','Use or discard anything expired or “use today”. Add newly opened ingredients.'],
['🍽️ Dishes, allergens & guests','dishes','sec-guest-checker','Guest allergy? Use the red/green checker before serving. Keep dishes updated; Saffy suggests allergens — you confirm.'],
['📱 Customer QR menu','menu','sec-qr','Print the table tent or share the link. Customers filter dishes by allergen themselves.'],
['🌙 Closing + handover','home','sec-handover','Finish closing checks, resolve alerts, then send the WhatsApp handover to the owner.']],
tabsTitle:'What each tab does',tabs:[['🏠 Home','Today at a glance: what is missing, alerts, streak, points and Saffy’s advice.'],['🌡️ Temps + cooking CCP','Fridge logs, cooking/reheating core temps (≥75°C), gauges/history, scan-to-log QR stickers.'],['✅ Checks + fitness','Staff fitness-to-work sick check plus opening, cleaning and closing HACCP checklists.'],['🍽️ Dishes','Guest allergen checker, allergen matrix, ingredient auto-detect and printable use-by labels.'],['📱 QR Menu','Customer allergen menu encoded in the link — no server or account.'],['••• More','Reports, inspection pack, expiry, logbook, posters, games and badges.'],['🔍 Find anything','Search every feature, dish or fridge in Arabic, Hebrew or English.'],['⚙️ Settings','Everything in one place: language, dark mode, Ask Saffy, help, finder, accessibility, business profile, equipment, backup and demo/reset.']],
faqTitle:'Questions',faq:[['Is SafePlate a certificate?','No. It helps you keep HACCP-style records. Always follow Ministry of Health / municipal rules and verify every allergen.'],
['Where is my data?','Records are stored on this device (localStorage); SafePlate has no account and no tracking of you or your business. Records stay on this device; data leaves only if you share/export it (WhatsApp, QR menu link, backup file). The only automatic count is anonymous: how many times the app or a customer QR menu was opened (Hits/hits.sh, no cookies, no names, no dishes/temps/records, menu link contents are never sent). Do Not Track / Global Privacy Control in the browser turns even that off. The hosting site can see normal web requests. Export a JSON backup regularly.'],
['Does it work offline?','Yes, after the first load. Records, games and the QR menu work without internet.'],
['How do I install it like an app?','iPhone Safari: Share → Add to Home Screen. Android Chrome: ⋮ menu → Install app / Add to Home screen.'],
['Demo or my business?','Demo is fictional sample data for exploring. “Start my business” clears it and sets up your real records.'],
['A temperature is out of range — now what?','Act first (move food, adjust, call technician or discard), choose that corrective action in SafePlate, then mark the alert resolved when safe.'],['A guest has an allergy — what do I do?','Open the Guest allergen checker (Dishes or QR Menu), tap their allergy and the dish. Red = do not serve it; green = no listed conflict, still confirm with the kitchen.'],['A staff member is sick / food is below 75°C?','Sick staff: log it in Checks → Staff fitness, no food handling, manager sets return date. Cooking below 75°C: keep cooking or reheat again, log the action, do not serve until safe.']],
installTitle:'Install on your device',install:'iPhone: open in Safari → Share → Add to Home Screen. Android: Chrome ⋮ → Install app. The SafePlate icon then opens full-screen, like a real app.'},
ar:{help:'مساعدة ودليل',helpBtn:'فتح المساعدة والدليل',title:'كيف يعمل SafePlate',sub:'SafePlate دفتر HACCP على جهازك: حرارة، فحوصات يومية، حساسية، ملصقات وقائمة QR للزبائن — دون إنترنت، بدون حساب، بالعربية والعبرية والإنجليزية.',
whoTitle:'لمن هذا التطبيق؟',who:'للمطاعم والكافيهات والمخابز الصغيرة وشركات التموين وطبّاخي البيت وأكشاك الطعام الذين يحتاجون سجلات سلامة غذاء مرتبة بدون ورق أو برامج غالية. ابدأ بالوضع التجريبي للاستكشاف، ثم اضغط «ابدأ عملي» وأدخل ثلاجاتك وأطباقك وأحرف طاقمك الحقيقية.',
routineTitle:'روتينك اليومي',routineSub:'علّم كل خطوة هنا، أو اضغط «افتح» للانتقال إليها مباشرة.',open:'افتح',routineDone:'اكتمل الروتين — وردية رائعة! 🎉',
routine:[['🌅 حرارة الصباح','temps','log-form','سجّل كل ثلاجة ومجمد ووحدة ساخنة. امسح ملصق QR إن طبعته. خارج النطاق؟ اختر الإجراء التصحيحي الذي اتخذته.'],
['✅ فحوصات الافتتاح واللياقة','checks','sec-fitness','فحص المرض أولًا: الطاقم السليم فقط يلمس الطعام. ثم غسل اليدين وأسطح نظيفة وتواريخ مفحوصة.'],
['🥛 فحص الانتهاء','more','sec-expiry','استخدم أو تخلص من المنتهي أو «استخدم اليوم». أضف المكونات المفتوحة حديثًا.'],
['🍽️ الأطباق والحساسية والزبائن','dishes','sec-guest-checker','حساسية زبون؟ استخدم فاحص الأحمر/الأخضر قبل التقديم. حدّث الأطباق؛ صافي يقترح وأنت تؤكد.'],
['📱 قائمة QR للزبائن','menu','sec-qr','اطبع بطاقة الطاولة أو شارك الرابط. الزبائن يفلترون الأطباق حسب الحساسية بأنفسهم.'],
['🌙 الإغلاق والتسليم','home','sec-handover','أنهِ فحوصات الإغلاق وحلّ التنبيهات، ثم أرسل تسليم واتساب للمالك.']],
tabsTitle:'ماذا يفعل كل تبويب؟',tabs:[['🏠 الرئيسية','اليوم بنظرة: ما الناقص، التنبيهات، السلسلة، النقاط ونصيحة صافي.'],['🌡️ الحرارة وطبخ CCP','سجلات ثلاجات، حرارة قلب الطبخ/إعادة التسخين (≥٧٥°C)، مقاييس وسجل وملصقات QR.'],['✅ الفحوصات واللياقة','فحص مرض لياقة الطاقم وقوائم HACCP للافتتاح والتنظيف والإغلاق.'],['🍽️ الأطباق','فاحص حساسية الزبون، جدول الحساسية، كشف تلقائي وملصقات انتهاء للطباعة.'],['📱 قائمة QR','قائمة حساسية للزبائن مشفرة داخل الرابط — بدون خادم أو حساب.'],['••• المزيد','تقارير، ملف تفتيش، انتهاء، سجل أحداث، بوسترات، ألعاب وشارات.'],['🔍 ابحث عن أي شيء','ابحث عن أي ميزة أو طبق أو ثلاجة بالعربية أو العبرية أو الإنجليزية.'],['⚙️ الإعدادات','كل شيء في مكان واحد: اللغة، الوضع الليلي، اسأل صافي، المساعدة، البحث، إمكانية الوصول، ملف المحل، المعدات، النسخ الاحتياطي والتجريبي.']],
faqTitle:'أسئلة',faq:[['هل SafePlate شهادة؟','لا. يساعدك على حفظ سجلات بأسلوب HACCP. اتبع دائمًا قواعد وزارة الصحة والبلدية وتحقق من كل مسبب حساسية.'],
['أين بياناتي؟','السجلات محفوظة على هذا الجهاز؛ لا حساب ولا تتبع لك أو لعملك في SafePlate. السجلات تبقى على هذا الجهاز؛ البيانات تغادر فقط إن شاركتها/صدّرتها (واتساب، رابط QR، ملف نسخ). العدّ التلقائي الوحيد مجهول: كم مرة فُتح التطبيق أو قائمة QR للزبائن (Hits/hits.sh، بلا كوكيز، بلا أسماء، بلا أطباق/حرارات/سجلات، ومحتوى رابط القائمة لا يُرسل أبدًا). تفعيل «عدم التتبع» في المتصفح يوقف حتى هذا العدّ. وموقع الاستضافة يرى طلبات الويب العادية. صدّر نسخة JSON بانتظام.'],
['هل يعمل دون إنترنت؟','نعم، بعد أول تحميل. السجلات والألعاب وقائمة QR تعمل بدون إنترنت.'],
['كيف أثبته مثل تطبيق؟','آيفون Safari: مشاركة ← إضافة إلى الشاشة الرئيسية. أندرويد Chrome: قائمة ⋮ ← تثبيت التطبيق.'],
['تجريبي أم عملي؟','التجريبي بيانات خيالية للاستكشاف. «ابدأ عملي» يمسحها ويجهز سجلاتك الحقيقية.'],
['الحرارة خارج النطاق — ماذا الآن؟','تصرّف أولًا (انقل الطعام، اضبط، اتصل بالفني أو تخلص)، اختر ذلك الإجراء في SafePlate، ثم حدّد التنبيه كمحلول عند الأمان.'],['زبون عنده حساسية — ماذا أفعل؟','افتح فاحص حساسية الزبون (الأطباق أو قائمة QR)، اضغط حساسيته والطبق. أحمر = لا تقدّمه؛ أخضر = لا تعارض مسجل، تأكد مع المطبخ.'],['موظف مريض / طعام تحت ٧٥°C؟','الموظف المريض: سجّله في الفحوصات ← لياقة الطاقم، ممنوع لمس الطعام، المدير يحدد العودة. طبخ تحت ٧٥°C: أكمل الطبخ أو أعد التسخين وسجل الإجراء ولا تقدّم حتى يأمن.']],
installTitle:'التثبيت على جهازك',install:'آيفون: افتح في Safari ← مشاركة ← إضافة إلى الشاشة الرئيسية. أندرويد: Chrome ⋮ ← تثبيت التطبيق. أيقونة SafePlate تفتح بعدها بملء الشاشة مثل تطبيق حقيقي.'},
he:{help:'עזרה ומדריך',helpBtn:'פתיחת עזרה ומדריך',title:'איך SafePlate עובד',sub:'SafePlate הוא מחברת ה-HACCP במכשיר: טמפרטורות, בדיקות יומיות, אלרגנים, תוויות ותפריט QR ללקוחות — אופליין, בלי חשבון, בערבית, עברית ואנגלית.',
whoTitle:'למי זה מתאים?',who:'למסעדות, בתי קפה ומאפיות קטנים, קייטרינג, מבשלים ביתיים ודוכני מזון שצריכים רשומות בטיחות מזון מסודרות בלי נייר או תוכנה יקרה. התחילו בדמו כדי לחקור, ואז לחצו «התחלת העסק שלי» והזינו מקררים, מנות וראשי תיבות אמיתיים.',
routineTitle:'השגרה היומית',routineSub:'סמנו כל שלב כאן, או לחצו «פתיחה» כדי לקפוץ ישר אליו.',open:'פתיחה',routineDone:'השגרה הושלמה — משמרת מעולה! 🎉',
routine:[['🌅 טמפרטורות בוקר','temps','log-form','רשמו כל מקרר, מקפיא ויחידה חמה. סרקו מדבקת QR אם הדפסתם. מחוץ לתחום? בחרו את הפעולה המתקנת שבוצעה.'],
['✅ בדיקות פתיחה וכשירות','checks','sec-fitness','בדיקת מחלה קודם: רק צוות כשיר נוגע במזון. ואז ידיים שטופות, משטחים נקיים ותאריכים בדוקים.'],
['🥛 בדיקת תפוגה','more','sec-expiry','השתמשו או זרקו כל מה שפג או «לשימוש היום». הוסיפו מרכיבים שנפתחו.'],
['🍽️ מנות, אלרגנים ואורחים','dishes','sec-guest-checker','אלרגיית אורח? השתמשו בבודק האדום/ירוק לפני ההגשה. עדכנו מנות; סאפי מציע ואתם מאשרים.'],
['📱 תפריט QR ללקוחות','menu','sec-qr','הדפיסו מעמד שולחן או שתפו קישור. הלקוחות מסננים מנות לפי אלרגיה בעצמם.'],
['🌙 סגירה ומסירה','home','sec-handover','סיימו בדיקות סגירה, טפלו בחריגות, ושלחו מסירת וואטסאפ לבעלים.']],
tabsTitle:'מה כל לשונית עושה?',tabs:[['🏠 בית','היום במבט: מה חסר, חריגות, רצף, נקודות והעצה של סאפי.'],['🌡️ טמפרטורות ובישול CCP','יומני מקרר, טמפרטורת ליבת בישול/חימום (≥75°C), מדדים, היסטוריה ומדבקות QR.'],['✅ בדיקות וכשירות','בדיקת מחלה לכשירות צוות ורשימות HACCP לפתיחה, ניקיון וסגירה.'],['🍽️ מנות','בודק אלרגיית אורח, מטריצת אלרגנים, זיהוי אוטומטי ותוויות תפוגה להדפסה.'],['📱 תפריט QR','תפריט אלרגנים ללקוחות מקודד בקישור — בלי שרת או חשבון.'],['••• עוד','דוחות, תיק ביקורת, תפוגה, יומן, כרזות, משחקים ותגים.'],['🔍 חיפוש הכול','חפשו כל תכונה, מנה או מקרר בערבית, עברית או אנגלית.'],['⚙️ הגדרות','הכול במקום אחד: שפה, מצב כהה, שאלו את סאפי, עזרה, חיפוש, נגישות, פרופיל עסק, ציוד, גיבוי ודמו/איפוס.']],
faqTitle:'שאלות',faq:[['האם SafePlate הוא הסמכה?','לא. הוא עוזר לשמור רשומות בסגנון HACCP. פעלו תמיד לפי כללי משרד הבריאות והרשות ואמתו כל אלרגן.'],
['איפה הנתונים שלי?','הרשומות נשמרות במכשיר זה; ל-SafePlate אין חשבון ואין מעקב אחריכם או אחרי העסק. הרשומות נשארות במכשיר זה; נתונים יוצאים רק אם משתפים/מייצאים אותם (וואטסאפ, קישור QR, קובץ גיבוי). הספירה האוטומטית היחידה אנונימית: כמה פעמים נפתחה האפליקציה או תפריט QR ללקוחות (Hits/hits.sh, בלי עוגיות, בלי שמות, בלי מנות/טמפרטורות/רשומות, ותוכן קישור התפריט לעולם לא נשלח). הפעלת Do Not Track בדפדפן מכבה גם את זה. אתר האירוח רואה בקשות רשת רגילות. ייצאו גיבוי JSON באופן קבוע.'],
['האם זה עובד אופליין?','כן, אחרי הטעינה הראשונה. רשומות, משחקים ותפריט QR עובדים בלי אינטרנט.'],
['איך מתקינים כמו אפליקציה?','אייפון Safari: שיתוף ← הוספה למסך הבית. אנדרואיד Chrome: תפריט ⋮ ← התקנת אפליקציה.'],
['דמו או העסק שלי?','הדמו הוא נתונים דמיוניים לחקירה. «התחלת העסק שלי» מוחק אותם ומגדיר רשומות אמיתיות.'],
['טמפרטורה מחוץ לתחום — מה עכשיו?','פעלו קודם (העבירו מזון, כווננו, קראו לטכנאי או זרקו), בחרו את הפעולה ב-SafePlate, וסמנו חריגה כטופלה כשבטוח.'],['לאורח יש אלרגיה — מה לעשות?','פתחו את בודק אלרגיית האורח (מנות או תפריט QR), לחצו על האלרגיה והמנה. אדום = לא להגיש; ירוק = אין התנגשות רשומה, עדיין אשרו עם המטבח.'],['איש צוות חולה / מזון מתחת ל-75°C?','צוות חולה: רשמו בבדיקות ← כשירות צוות, בלי מגע במזון, המנהל קובע חזרה. בישול מתחת ל-75°C: המשיכו לבשל או חממו שוב, רשמו פעולה ואל תגישו עד שבטוח.']],
installTitle:'התקנה במכשיר',install:'אייפון: פתחו ב-Safari ← שיתוף ← הוספה למסך הבית. אנדרואיד: Chrome ⋮ ← התקנת אפליקציה. סמל SafePlate ייפתח במסך מלא, כמו אפליקציה אמיתית.'}};
function g(){return GUIDE[state.lang]||GUIDE.en;}
var guideDone={};
function viewGuide(){
  var G=g();
  var doneCount=G.routine.filter(function(r,i){return guideDone[i];}).length;
  return '<section class="card hero" id="sec-guide"><h1>❓ '+G.title+'</h1><p class="muted">'+G.sub+'</p>'+
  '<p class="row"><button class="btn" data-guide-go="temps:log-form">🌡️ '+G.routine[0][0]+'</button><button class="btn secondary" data-goto="finder">🔍 '+t().allFeatures+'</button></p></section>'+
  '<section class="card"><h2>👋 '+G.whoTitle+'</h2><p>'+G.who+'</p></section>'+
  '<section class="card" id="sec-guide-routine"><h2>🗓️ '+G.routineTitle+' · '+doneCount+'/'+G.routine.length+'</h2><p class="muted">'+G.routineSub+'</p>'+
  '<div class="progress"><i style="width:'+Math.round(doneCount/G.routine.length*100)+'%"></i></div>'+
  G.routine.map(function(r,i){return '<div class="guide-step'+(guideDone[i]?' done':'')+'"><label class="check guide-check"><input type="checkbox" data-guide-step="'+i+'" '+(guideDone[i]?'checked':'')+'><span><b>'+r[0]+'</b><br><span class="muted">'+r[3]+'</span></span></label><button class="btn secondary small" data-guide-go="'+r[1]+':'+r[2]+'">'+G.open+' ›</button></div>';}).join('')+
  (doneCount===G.routine.length?'<p class="ok">✓ '+G.routineDone+'</p>':'')+'</section>'+
  '<section class="card"><h2>🧭 '+G.tabsTitle+'</h2><div class="guide-tabs">'+G.tabs.map(function(x){return '<div class="guide-tab"><b>'+x[0]+'</b><span class="muted">'+x[1]+'</span></div>';}).join('')+'</div></section>'+
  '<section class="card"><h2>⇆ '+t().switchTool+'</h2><p class="muted">'+t().switchSub+'</p><p><button class="btn" data-open-switch="1">⇆ '+t().switchTool+'</button></p></section>'+
  '<section class="card"><h2>🦉 '+t().askSaffy+' · 🚨 '+t().emergency+' · 🛍️ '+t().rescueBag+'</h2><p class="muted">'+t().askSub+'</p><p class="row"><button class="btn" data-goto="ask">🦉 '+t().askSaffy+'</button><button class="btn secondary" data-guide-go="more:sec-emergency">🚨 '+t().emergency+'</button><button class="btn secondary" data-guide-go="more:sec-rescue">🛍️ '+t().rescueBag+'</button><button class="btn secondary" data-guide-go="dishes:sec-change-guard">🔄 '+t().changeGuard+'</button></p></section>'+
   '<section class="card"><h2>🤲 '+t().dietTitle+'</h2><p class="muted">'+t().dietSub+'</p><p>'+t().separationNote+'</p><p class="disclaimer">'+t().certDisclaimer+'</p><p><button class="btn secondary" data-guide-go="dishes:sec-diet">🤲 '+t().dietTitle+'</button></p></section>'+'<section class="card"><h2>📲 '+G.installTitle+'</h2><p>'+G.install+'</p></section>'+
  '<section class="card"><h2>💬 '+G.faqTitle+'</h2>'+G.faq.map(function(x){return '<details class="guide-faq"><summary>'+x[0]+'</summary><p class="muted">'+x[1]+'</p></details>';}).join('')+'</section>'+
   '<section class="card"><h2>🍽️ '+t().about+'</h2>'+creditHtml()+'<p class="muted">🔒 '+esc(t().privacyCount)+'</p><p class="disclaimer">'+t().disclaimer+'</p></section>';
}

// ---- Global finder: every feature/page/action/dish/fridge, one search ----
function catalog(){
  var L=t();
  var e=function(icon,title,group,tab,anchor,kw,extra){var o={icon:icon,title:title,group:group,tab:tab,anchor:anchor,search:kw};if(extra)Object.keys(extra).forEach(function(k){o[k]=extra[k];});return o;};
  var items=[
   e('🏠',L.home,'grpDaily','home','sec-home','home dashboard today الرئيسية اليوم בית היום saffy صافي סאפי'),
   e('🌡️',L.quickLog,'grpDaily','temps','log-form','temperature log fridge freezer hot cold حرارة ثلاجة مجمد تسجيل טמפרטורה מקרר מקפיא רישום'),
   e('🧊',L.tempLog,'grpDaily','temps','sec-temps','temperatures equipment units gauges حرارة أجهزة ثلاجات טמפרטורות ציוד מקררים'),
   e('🕘',L.history,'grpDaily','temps','sec-history','history past logs records سجل تاريخ سجلات היסטוריה רישומים'),
   e('⚠️',L.alertsTitle,'grpDaily','home','sec-alerts','alerts out of range corrective action تنبيهات خارج النطاق إجراء تصحيحي חריגות פעולה מתקנת'),
   e('✅',L.checks,'grpDaily','checks','sec-checks','checklist haccp daily tasks فحوصات قائمة مهام בדיקות רשימה משימות'),
   e('🌅',L.opening,'grpDaily','checks','sec-checks-opening','opening morning start افتتاح صباح פתיחה בוקר'),
   e('🧼',L.cleaning,'grpDaily','checks','sec-checks-cleaning','cleaning hygiene wash تنظيف نظافة غسل ניקיון היגיינה שטיפה'),
   e('🌙',L.closing,'grpDaily','checks','sec-checks-closing','closing night end إغلاق ليل סגירה לילה'),
   e('🥛',L.expiry,'grpDaily','more','sec-expiry','expiry expiration use by opened milk انتهاء صلاحية مفتوح حليب תפוגה פג תוקף חלב'),
   e('📒',L.logbook,'grpDaily','more','sec-logbook','logbook delivery pest training incident سجل توصيل آفات تدريب حادث יומן משלוח הדברה הדרכה'),
   e('🍽️',L.dishes,'grpFood','dishes','sec-dishes','dishes menu food add dish أطباق قائمة طعام إضافة מנות תפריט אוכל הוספה'),
   e('🥜',L.matrix,'grpFood','dishes','sec-matrix','allergen matrix allergy table حساسية جدول ألרגיה מטריצת אלרגנים'),
   e('🏷️',L.labels,'grpFood','dishes','sec-labels','labels stickers print use by ملصقات طباعة תוויות מדבקות הדפסה'),
   e('📱',L.menu,'grpFood','menu','sec-qr','qr menu customer code share table tent قائمة زبائن رمز مشاركة תפריט לקוחות קוד שיתוף'),
   e('👀',L.customerMenu,'grpFood','menu','sec-menu','customer menu allergen filter favorites قائمة زبون حساسية مفضلة תפריט לקוח אלרגנים מועדפים'),
   e('🖨️',L.posters,'grpFood','more','sec-posters','posters print hand washing allergies بوسترات طباعة غسل يدين כרזות הדפסה שטיפת ידיים'),
   e('🎮',L.play,'grpFun','home','sec-play','games play train training ألعاب لعب تدريب משחקים הדרכה'),
   e('🥜',L.gameAllergen,'grpFun','play',null,'allergen match game لعبة حساسية משחק אלרגנים',{game:'allergen'}),
   e('🌡️',L.gameQuiz,'grpFun','play',null,'temperature quiz game مسابقة حرارة חידון טמפרטורה',{game:'quiz'}),
   e('🔎',L.gameHazard,'grpFun','play',null,'spot hazard game kitchen danger اصطد خطر مطبخ צייד סכנות מטבח',{game:'hazard'}),
   e('🏅',L.badges,'grpFun','home','sec-badges','badges achievements points level شارات نقاط مستوى תגים נקודות רמה'),
   e('⭐',L.challenge,'grpFun','home','sec-challenge','daily challenge تحدي اليوم אתגר יומי'),
   e('🔥',L.streak,'grpFun','home','sec-home','streak points level سلسلة نقاط مستوى רצף נקודות רמה'),
   e('📸',L.shareCard,'grpFun','settings','sec-about','share card star image مشاركة بطاقة نجم שיתוף כרטיס כוכב'),
   e('📊',L.weekly,'grpReports','more','sec-reports','weekly report compliance statistics تقرير أسبوعي امتثال דוח שבועי עמידה'),
   e('📈',L.trendTitle,'grpReports','home','sec-trend','trend chart 14 days اتجاه رسم מגמה גרף'),
   e('🗂️',L.exportTitle,'grpReports','more','sec-inspection','inspection pack inspector print تفتيش مفتش طباعة ביקורת מבקר הדפסה'),
   e('💾',L.download,'grpReports','settings','sec-backup','backup export import json download نسخة احتياطية تصدير استيراد גיבוי ייצוא ייבוא'),
   e('⚙️',L.settings,'grpSettings','settings','sec-settings','settings options إعدادات خيارات הגדרות אפשרויות'),
   e('🏪',L.profile,'grpSettings','settings','sec-profile','business profile name address phone owner logo محل اسم عنوان هاتف مالك עסק שם כתובת טלפון בעלים'),
   e('👥',L.staffTitle,'grpSettings','settings','sec-profile','staff initials team موظفين فريق צוות'),
   e('🧊',L.equipment+' — '+L.settings,'grpSettings','settings','sec-equipment','equipment fridges add edit range أجهزة ثلاجات إضافة تعديل ציוד מקררים הוספה עריכה'),
   e('🌐',L.language,'grpSettings','settings','sec-language','language english arabic hebrew لغة عربي عبري إنجليزي שפה עברית ערבית אנגלית'),
   e('🌙',L.dark,'grpSettings','settings','sec-appearance','dark mode night theme وضع ليلي داكن מצב כהה לילה'),
   e('🔊',L.sound,'grpSettings','settings','sec-appearance','sound effects audio صوت مؤثرات צליל קול'),
   e('♿',L.openA11y,'grpSettings','settings','sec-a11y','accessibility larger text contrast dyslexia read aloud إمكانية وصول نص كبير تباين قراءة נגישות טקסט גדול ניגודיות קריאה',{a11y:true}),
   e('👋',L.replayTour,'grpSettings','settings','sec-appearance','tour help welcome guide جولة مساعدة دليل סיור עזרה מדריך'),
   e('🧪',L.mode,'grpSettings','settings','sec-mode','demo reset start fresh clear تجريبي إعادة مسح بداية דמו איפוס מחיקה'),
   e('🍽️',L.about,'grpSettings','settings','sec-about','about credit developer razan jaber privacy anonymous counting visits حول مطورة رزان جبر خصوصية عد زيارات مجهول אודות מפתחת רזאן ג׳בר פרטיות ספירת ביקורים'),
   e('🏷️',L.stickers,'grpDaily','temps','sec-stickers','qr stickers scan to log fridge print ملصقات مسح ثلاجة طباعة מדבקות סריקה מקרר הדפסה'),
   e('💬',L.handover,'grpDaily','home','sec-handover','whatsapp shift handover owner alert summary واتساب تسليم وردية مالك تنبيه וואטסאפ מסירת משמרת בעלים התראה'),
   e('🦠',L.danger,'grpDaily','home','sec-danger','danger zone bacteria clock food out timer منطقة خطر بكتيريا ساعة مؤقت אזור סכנה חיידקים שעון'),
   e('🕵️',L.inspector,'grpFun','play',null,'mock inspector rehearsal quiz records مفتش بروفة اختبار سجلات מבקר ביקורת מדומה חידון',{game:'inspector'}),
   e('🥜',L.ingredients,'grpFood','dishes','sec-dishes','ingredients allergen auto detect tahini مكونات كشف حساسية طحينة מרכיבים זיהוי אלרגנים טחינה'),
   e('🚨',L.guestCheck,'grpFood','dishes','sec-guest-checker','guest allergy conflict checker safe dish red green زبون حساسية تعارض آمن أحمر أخضر אורח אלרגיה התנגשות בטוח אדום ירוק'),
   e('🤒',L.fitness,'grpDaily','checks','sec-fitness','staff fitness sick illness return to work symptoms طاقم لياقة مرض أعراض عودة צוות כשירות מחלה תסמינים חזרה'),
   e('🍳',L.cooking,'grpDaily','temps','sec-cooking','cooking reheating ccp core temperature 75 طبخ إعادة تسخين حرارة قلب בישול חימום חוזר טמפרטורת ליבה'),
   e('🎯',L.safetyTargets,'grpSettings','settings','sec-safety-targets','targets 75 cooking fitness guest أهداف سلامة יעדי בטיחות'),
   e('❓',g().help,'grpSettings','guide','sec-guide','help guide how to use instructions routine faq install restaurant cafe bakery catering who is it for مساعدة مطاعم كافيهات مخابز تموين لمن هذا التطبيق دليل كيف أستخدم روتين أسئلة تثبيت עזרה מדריך איך משתמשים שגרה שאלות התקנה מסעדות בתי קפה מאפיות קייטרינג למי זה מתאים'),
   e('🔄',L.changeGuard,'grpFood','dishes','sec-change-guard','allergen change guard supplier recipe sign read menu version تغيير حساسية مورّد توقيع قرأت שינוי אלרגנים ספק חתימה קראתי'),
   e('🚨',L.emergency,'grpDaily','more','sec-emergency','allergy emergency epipen 101 anaphylaxis incident طوارئ حساسية إبينفرين حادث חירום אלרגיה אפיפן אירוע'),
   e('🛍️',L.rescueBag,'grpFood','more','sec-rescue','surplus rescue bag leftovers closing whatsapp co2 كيس إنقاذ فائض بقايا إغلاق שקית הצלה עודפים שאריות'),
   e('🦉',L.askSaffy,'grpFun','ask','sec-ask','ask saffy question help chat اسأل صافي سؤال مساعدة שאלו סאפי שאלה עזרה'),
   e('🤲',L.dietTitle,'grpFood','dishes','sec-diet','halal kosher vegan vegetarian certificate certified self declared pork alcohol gelatin meat dairy pareve حلال كوشير نباتي شهادة خنزير كحول جيلاتين لحم חלאל כשר טבעוני צמחוני תעודה חזיר אלכוהול גלטין בשרי חלבי פרווה'),
   e('🚀',L.startMine,'grpSettings','home','sec-start-business','start my business setup begin open cafe demo ابدأ عملي إعداد عمل بداية مقهى تجريبي התחלת העסק שלי הגדרת עסק התחלה דמו'),
   e('🏪',L.setupBizTitle,'grpSettings','settings','sec-start-business','business setup edit profile reset demo start إعداد العمل تعديل ملف إعادة تجريبي הגדרת העסק עריכת פרופיל איפוס דמו'),
   e('🔍',L.allFeatures,'grpSettings','finder',null,'all features search find everything كل الميزات بحث كل شيء כל התכונות חיפוש הכול'),
   e('🛵',L.liveRoutine,'grpDaily','home','sec-tracker','live routine tracker progress steps متتبع روتين مباشر خطوات מעקב שגרה חי צעדים'),
   e('🔁',L.repeatTitle,'grpDaily','home','sec-repeat','repeat yesterday reorder routine measure again كرر مبارح روتين قياس חזרה אתמול שגרה מדידה'),
   e('★',L.pinned,'grpDaily','home',null,'pinned favourites favorites recent tools مفضلة مثبتة مؤخرا מועדפים נעוצים אחרונים'),
   e('✨',L.forYou,'grpDaily','home',null,'for you smart suggestions recommended إلك اقتراحات ذكية בשבילכם הצעות חכמות'),
   e('⇆',L.switchTool,'grpDaily','home',null,'switch tool quick change navigate jump tools without home بدّل أداة تبديل سريع أدوات بدون رئيسية החלפת כלי מעבר מהיר כלים בלי בית',{switchTool:true})
  ];
  state.dishes.forEach(function(d){
    items.push(e('🍽️',d.name,'grpFood','dishes','sec-matrix','dish '+(d.desc||'')+' '+(d.allergens||[]).join(' '),{dish:d.name}));
  });
  state.equipment.forEach(function(eq){
    items.push(e(eq.type==='freezer'?'🧊':eq.type==='hot'?'🔥':'❄️',eq.name,'grpDaily','temps','log-form','fridge freezer equipment '+(eq.location||'')+' '+(L[eq.type]||''),{eq:eq.id}));
  });
  return items;
}
function findItemHtml(it,i){
  return '<button class="find-item" data-find="'+i+'"><span class="find-ic">'+it.icon+'</span><span class="grow"><b>'+esc(it.title)+'</b></span><span aria-hidden="true">›</span></button>';
}
function viewFinder(){
  var all=catalog();
  var results=C.searchCatalog(all,finderQuery);
  lastCatalog=results;
  var body='';
  if(!results.length)body='<section class="card"><p>'+t().noResults+'</p></section>';
  else if(finderQuery.trim()){
    body='<section class="card"><h2>🔍 '+results.length+' '+t().results+'</h2><div class="finder-list">'+
      results.map(findItemHtml).join('')+'</div></section>';
  }else{
    ['grpDaily','grpFood','grpFun','grpReports','grpSettings'].forEach(function(g){
      var list=results.map(function(it,i){return{it:it,i:i};}).filter(function(x){return x.it.group===g;});
      if(list.length)body+='<section class="card"><h2>'+t()[g]+'</h2><div class="finder-list">'+
        list.map(function(x){return findItemHtml(x.it,x.i);}).join('')+'</div></section>';
    });
  }
  return '<section class="card hero"><h1>🔍 '+t().allFeatures+'</h1><p class="muted">'+t().finderSub+'</p>'+
  '<label for="finder-search" style="color:#fff">'+t().finder+'</label>'+
  '<input id="finder-search" type="search" value="'+esc(finderQuery)+'" placeholder="'+esc(t().searchAll)+'" autocomplete="off"></section>'+body;
}
function goToItem(it){
  if(!it)return;
  setupMode=false;
  if(it.game){startGame(it.game);return;}
  if(it.dish)dishQuery=it.dish;
  if(it.eq)pendingEq=it.eq;
  if(it.a11y)a11yOpen=true;
  if(it.switchTool){sheetState={type:'switch'};render();return;}
  if(it.tab==='settings')rememberSettingsOrigin();
  tab=it.tab||'home';
  pendingAnchor=it.anchor||null;
  render();
  if(!pendingAnchor)window.scrollTo(0,0);
}
function viewSetup(){
  return '<section class="card hero"><h1>🍽️ '+t().setupTitle+'</h1><p class="muted">'+t().setupSub+'</p></section>'+
  '<section class="card">'+profileForm('s')+'<h3>🧊 '+t().equipment+'</h3>'+equipmentEditor()+
  '<p class="row"><button class="btn secondary" id="add-eq">➕ '+t().addEquipment+'</button></p>'+
  '<p><button class="btn" id="finish-setup">🚀 '+t().finish+'</button> <button class="btn secondary" id="cancel-setup">'+t().cancel+'</button></p></section>';
}
function drawQr(){
  var canvas=document.getElementById('qr');
  if(!canvas||typeof qrcode==='undefined')return;
  try{
    var qr=qrcode(0,'M');qr.addData(menuLink());qr.make();
    var n=qr.getModuleCount(),size=260,cell=size/n,ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#0b3d2e';
    for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(qr.isDark(r,c))ctx.fillRect(Math.floor(c*cell),Math.floor(r*cell),Math.ceil(cell),Math.ceil(cell));
  }catch(e){canvas.style.display='none';}
}
function bind(){

  // --- v17 Wolt home interactions ---
  var hs=document.getElementById('home-search');
  if(hs)hs.oninput=function(){homeQuery=hs.value;var pos=hs.selectionStart;render();var n=document.getElementById('home-search');if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}};
  document.querySelectorAll('[data-home-cat]').forEach(function(b){b.onclick=function(e){e.preventDefault();e.stopPropagation();var y=window.scrollY||0;var row=b.parentElement;var rx=row?row.scrollLeft:0;homeCat=b.dataset.homeCat;render();window.scrollTo(0,y);
    var el=document.querySelector('[data-home-cat="'+homeCat+'"]');
    if(el){var r2=el.parentElement;if(r2){r2.scrollLeft=rx;
      // Keep the tapped chip fully visible in its row (render resets row scroll).
      try{var er=el.getBoundingClientRect(),rr=r2.getBoundingClientRect();
        if(er.left<rr.left)r2.scrollLeft-=Math.ceil(rr.left-er.left)+8;
        else if(er.right>rr.right)r2.scrollLeft+=Math.ceil(er.right-rr.right)+8;}catch(err){}}
      try{el.focus({preventScroll:true});}catch(err){}}};});
  document.querySelectorAll('[data-tool]').forEach(function(b){b.onclick=function(){openTool(b.dataset.tool);};});
  document.querySelectorAll('[data-pin]').forEach(function(b){b.onclick=function(e){e.stopPropagation();uiPrefs().pins=C.togglePin(uiPrefs().pins,b.dataset.pin);save(true);render();};});
  document.querySelectorAll('[data-open-switch]').forEach(function(b){b.onclick=function(){
    sheetState={type:'switch'};render();
    var c=document.getElementById('sheet-close');if(c)c.focus();};});
  document.querySelectorAll('[data-open-sheet]').forEach(function(b){b.onclick=function(){
    var v=b.dataset.openSheet;sheetState=v==='repeat'?{type:'repeat'}:{type:'cat',cat:v.split(':')[1]};render();
    var c=document.getElementById('sheet-close');if(c)c.focus();};});
  var sc=document.getElementById('sheet-close');
  if(sc)sc.onclick=function(){sheetState=null;render();};
  document.querySelectorAll('[data-close-sheet]').forEach(function(b){b.onclick=function(e){if(e.target===b){sheetState=null;render();}};});
  document.querySelectorAll('[data-tracker]').forEach(function(b){b.onclick=function(){
    var step=C.routineTracker(state,todayStr()).steps.filter(function(x){return x.id===b.dataset.tracker;})[0];if(!step)return;
    recordRecent(step.id==='temps'?'temps':step.id==='fitness'?'fitness':step.id==='expiry'?'expiry':step.id==='handover'?'handover':'checks');
    sheetState=null;tab=step.tab;pendingAnchor=step.anchor;render();};});
  document.querySelectorAll('[data-repeat-save]').forEach(function(b){b.onclick=function(){
    var eq=eqById()[b.dataset.repeatSave];if(!eq)return;
    var input=document.getElementById('rep-'+eq.id);var raw=input?input.value.trim():'';
    if(raw===''||!isFinite(Number(raw))){toast(t().measureNow+'?');if(input)input.focus();return;}
    var value=Number(raw),e=C.evaluateTemp(eq.type,value,eq);
    var act=document.getElementById('rep-action-'+eq.id);
    state.temps.push({id:uid(),date:todayStr(),time:nowTime(),equipmentId:eq.id,unit:eq.name,type:eq.type,value:value,
      staff:currentStaff||state.staff[0]||'',note:'Repeat yesterday — measured now',action:e.ok?'':(act?act.value:''),status:e.ok?'ok':'open',photo:''});
    recordRecent('temps');save();render();if(e.ok)confetti(false);else beep([220,196]);};});
  var fs=document.getElementById('finder-search');
  if(fs){fs.oninput=function(){finderQuery=fs.value;var pos=fs.selectionStart;render();var n=document.getElementById('finder-search');if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}};
    if(focusFinder){focusFinder=false;fs.focus();}}
  document.querySelectorAll('[data-find]').forEach(function(b){b.onclick=function(){goToItem(lastCatalog[Number(b.dataset.find)]);};});
  var ao=document.getElementById('a11y-open');
  if(ao)ao.onclick=function(){a11yOpen=true;render();};
  document.querySelectorAll('[data-lang]').forEach(function(b){b.onclick=function(){state.lang=b.dataset.lang;save(true);render();};});
  document.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){tab=b.dataset.tab;setupMode=false;render();window.scrollTo(0,0);};});
  document.querySelectorAll('[data-settings-toggle]').forEach(function(b){b.onclick=function(){toggleSettings();};});
  document.querySelectorAll('[data-goto]').forEach(function(b){b.onclick=function(){if(b.dataset.goto==='settings')rememberSettingsOrigin();tab=b.dataset.goto;setupMode=false;if(tab==='finder')focusFinder=true;render();window.scrollTo(0,0);};});
  document.querySelectorAll('[data-guide-go]').forEach(function(b){b.onclick=function(){var p=b.dataset.guideGo.split(':');if(p[0]==='settings')rememberSettingsOrigin();tab=p[0];setupMode=false;pendingAnchor=p[1]||null;render();};});
  document.querySelectorAll('[data-guide-step]').forEach(function(cb){cb.onchange=function(){guideDone[cb.dataset.guideStep]=cb.checked;render();var el=document.getElementById('sec-guide-routine');try{if(el)el.scrollIntoView();}catch(e){}};});
  document.querySelectorAll('.js-start-mine,#start-mine').forEach(function(sm){sm.onclick=function(){var lang=state.lang;state=blank(lang);setupMode=true;save(true);render();window.scrollTo(0,0);};});
  document.querySelectorAll('[data-resolve]').forEach(function(b){b.onclick=function(){
    state.temps.forEach(function(l){if(l.id===b.dataset.resolve)l.status='resolved';});save();render();confetti(false);};});
  document.querySelectorAll('[data-log-eq]').forEach(function(b){b.onclick=function(){
    var sel=document.getElementById('t-eq');if(sel)sel.value=b.dataset.logEq;
    var f=document.getElementById('log-form');if(f)f.scrollIntoView({behavior:'smooth'});
    var v=document.getElementById('t-value');if(v)v.focus();};});
  var eqSel=document.getElementById('t-eq'),valIn=document.getElementById('t-value');
  function actionBox(){
    var box=document.getElementById('action-box');if(!box||!eqSel||!valIn)return;
    var eq=eqById()[eqSel.value];var e=eq?C.evaluateTemp(eq.type,Number(valIn.value),eq):{ok:true};
    box.innerHTML=e.ok?'':'<div class="banner alert" style="margin-top:14px"><span class="grow">⚠️ '+t().actionPrompt+'</span></div><label>'+t().actionTaken+'</label><select id="t-action">'+t().actions.map(function(a){return '<option>'+esc(a)+'</option>';}).join('')+'</select>';
  }
  if(eqSel)eqSel.onchange=actionBox;
  if(valIn)valIn.oninput=actionBox;
  actionBox();
  var addT=document.getElementById('add-temp');
  if(addT)addT.onclick=function(){
    var eq=eqById()[eqSel.value];if(!eq)return;
    var value=Number(valIn.value);var e=C.evaluateTemp(eq.type,value,eq);
    var actionEl=document.getElementById('t-action');
    state.temps.push({id:uid(),date:todayStr(),time:nowTime(),equipmentId:eq.id,unit:eq.name,type:eq.type,value:value,
      staff:document.getElementById('t-staff').value,note:document.getElementById('t-note').value,
      action:e.ok?'':(actionEl?actionEl.value:''),status:e.ok?'ok':'open',photo:pendingPhoto||''});
    pendingPhoto='';try{if(navigator.vibrate)navigator.vibrate(e.ok?30:[60,40,60]);}catch(err){}
    currentStaff=document.getElementById('t-staff').value;
    save();render();if(e.ok)confetti(false);else beep([220,196]);
    setTimeout(function(){var f=document.getElementById('temp-feedback');if(f)f.innerHTML='<p class="'+(e.ok?'ok':'bad')+'">'+(e.ok?'✓ '+t().inRange:'⚠️ '+t().out)+'</p>';},30);
  };
  document.querySelectorAll('[data-del-temp]').forEach(function(b){b.onclick=function(){state.temps=state.temps.filter(function(l){return l.id!==b.dataset.delTemp;});save();render();};});
  var cs=document.getElementById('check-staff');
  if(cs)cs.onchange=function(){currentStaff=cs.value;};
  document.querySelectorAll('[data-check]').forEach(function(cb){cb.onchange=function(){
    var p=cb.dataset.check.split(':');var day=todayStr();
    state.checks[day]=state.checks[day]||{};state.checks[day][p[0]]=state.checks[day][p[0]]||{};
    state.checks[day][p[0]][p[1]]=cb.checked?{done:true,staff:currentStaff,time:nowTime()}:{done:false};
    var sectionDone=C.checklistProgress(C.CHECKS[p[0]],state.checks[day][p[0]]).complete;
    var allDone=C.dayChecks(state.checks,day).overall.percent===100;
    save();render();
    if(cb.checked&&allDone)confetti(true);else if(cb.checked&&sectionDone)confetti(false);else if(cb.checked)beep([784]);};});
  var dn=document.getElementById('d-name'),dp=document.getElementById('d-price'),dd=document.getElementById('d-desc');
  if(dn)dn.oninput=function(){draftDish.name=dn.value;};
  if(dp)dp.oninput=function(){draftDish.price=dp.value;};
  if(dd)dd.oninput=function(){draftDish.desc=dd.value;};
  document.querySelectorAll('[data-new-diet]').forEach(function(b){b.onclick=function(){captureDishDraft();var id=b.dataset.newDiet;var i=newDiets.indexOf(id);if(i>=0)newDiets.splice(i,1);else newDiets.push(id);render();};});
  document.querySelectorAll('[data-new-flag]').forEach(function(b){b.onclick=function(){captureDishDraft();var id=b.dataset.newFlag;var i=newFlags.indexOf(id);if(i>=0)newFlags.splice(i,1);else newFlags.push(id);render();};});
  document.querySelectorAll('[data-suggest-flag]').forEach(function(b){b.onclick=function(){captureDishDraft();var id=b.dataset.suggestFlag;if(newFlags.indexOf(id)<0)newFlags.push(id);render();};});
  var ingInput=document.getElementById('d-ingredients');
  if(ingInput)ingInput.oninput=function(){draftDish.ingredients=ingInput.value;var el=document.getElementById('flag-suggest');if(el){el.innerHTML=flagSuggestionHtml(ingInput.value);el.querySelectorAll('[data-suggest-flag]').forEach(function(b){b.onclick=function(){captureDishDraft();if(newFlags.indexOf(b.dataset.suggestFlag)<0)newFlags.push(b.dataset.suggestFlag);render();};});}};
  document.querySelectorAll('[data-new-allergen]').forEach(function(b){b.onclick=function(){
    captureDishDraft();
    var id=b.dataset.newAllergen;var i=newAllergens.indexOf(id);
    if(i>=0)newAllergens.splice(i,1);else newAllergens.push(id);render();};});
  var addD=document.getElementById('add-dish');
  if(addD)addD.onclick=function(){
    captureDishDraft();var name=draftDish.name.trim();if(!name){toast(t().dishName+'?');dn.focus();return;}
    var ingEl=document.getElementById('d-ingredients'),reasonEl=document.getElementById('d-reason');
    var ingredients=ingEl?ingEl.value:'',reason=reasonEl?reasonEl.value.trim():'';
    if(editingDishId){
      var dish=state.dishes.filter(function(d){return d.id===editingDishId;})[0];
      if(dish){
        var diff=C.allergenDiff(dish.allergens,newAllergens);var dietChanged=JSON.stringify(C.dishDiet(dish))!==JSON.stringify(C.dishDiet({diets:newDiets,flags:newFlags,kosherType:draftDish.kosherType,certStatus:draftDish.certStatus,certifier:draftDish.certifier,certExpiry:draftDish.certExpiry}));if(dietChanged&&!diff.changed)diff={changed:true,added:['🤲'],removed:[]};
        var changed=diff.changed||dish.name!==name||(dish.ingredients||'')!==ingredients;
        dish.name=name;dish.price=dp.value;dish.desc=dd.value;dish.ingredients=ingredients;dish.allergens=newAllergens.slice();dish.diets=newDiets.slice();dish.flags=newFlags.slice();dish.kosherType=draftDish.kosherType;dish.certStatus=draftDish.certStatus;dish.certifier=draftDish.certifier;dish.certExpiry=draftDish.certExpiry;
        if(changed)recordChange(name,'edited',diff.added,diff.removed,reason);
      }
      editingDishId='';
    }else{
      state.dishes.push({id:uid(),name:name,price:dp.value,desc:dd.value,ingredients:ingredients,allergens:newAllergens.slice(),diets:newDiets.slice(),flags:newFlags.slice(),kosherType:draftDish.kosherType,certStatus:draftDish.certStatus,certifier:draftDish.certifier,certExpiry:draftDish.certExpiry});
      recordChange(name,'added',newAllergens.slice(),[],reason);
    }
    newAllergens=[];newDiets=[];newFlags=[];draftDish={name:'',price:'',desc:'',ingredients:'',reason:'',kosherType:'',certStatus:'none',certifier:'',certExpiry:''};save();render();confetti(false);};
  document.querySelectorAll('[data-edit-dish]').forEach(function(b){b.onclick=function(){
    var dish=state.dishes.filter(function(d){return d.id===b.dataset.editDish;})[0];if(!dish)return;
    editingDishId=dish.id;newAllergens=dish.allergens.slice();var ddiet=C.dishDiet(dish);newDiets=ddiet.diets.slice();newFlags=ddiet.flags.slice();
    draftDish={name:dish.name,price:dish.price||'',desc:dish.desc||'',ingredients:dish.ingredients||'',reason:'',kosherType:ddiet.kosherType,certStatus:ddiet.certStatus,certifier:ddiet.certifier,certExpiry:ddiet.certExpiry};
    render();pendingAnchor='sec-dishes';
    var el=document.getElementById('sec-dishes');try{if(el)el.scrollIntoView();}catch(e){}
    var n=document.getElementById('d-name');if(n)n.focus();};});
  var cancelEdit=document.getElementById('cancel-edit-dish');
  if(cancelEdit)cancelEdit.onclick=function(){editingDishId='';newAllergens=[];newDiets=[];newFlags=[];draftDish={name:'',price:'',desc:'',ingredients:'',reason:'',kosherType:'',certStatus:'none',certifier:'',certExpiry:''};render();};
  document.querySelectorAll('[data-del-dish]').forEach(function(b){b.onclick=function(){
    var dish=state.dishes.filter(function(d){return d.id===b.dataset.delDish;})[0];
    state.dishes=state.dishes.filter(function(d){return d.id!==b.dataset.delDish;});
    if(dish)recordChange(dish.name,'removed',[],dish.allergens.slice(),'');
    if(editingDishId===b.dataset.delDish)editingDishId='';
    save();render();};});
  // ---- v14 handlers ----
  document.querySelectorAll('[data-read-change]').forEach(function(b){b.onclick=function(){
    var sel=document.getElementById('read-staff-'+b.dataset.readChange);
    var who=(sel&&sel.value)||currentStaff||'✓';
    state.allergenChanges.forEach(function(ch){
      if(ch.id===b.dataset.readChange&&ch.readBy.indexOf(who)<0)ch.readBy.push(who);});
    currentStaff=who;state.game.changeReads=(state.game.changeReads||0)+1;
    save();render();confetti(false);};});
  var emStart=document.getElementById('em-start');
  if(emStart)emStart.onclick=function(){emStartedAt=Date.now();render();
    var el=document.getElementById('sec-emergency');try{if(el)el.scrollIntoView();}catch(e){}};
  var emStop=document.getElementById('em-stop');
  if(emStop)emStop.onclick=function(){
    var mins=emStartedAt?Math.max(0,Math.round((Date.now()-emStartedAt)/60000)):null;
    state.incidents.push({id:uid(),date:todayStr(),time:nowTime(),
      who:(document.getElementById('inc-who')||{}).value||'',
      food:(document.getElementById('inc-food')||{}).value||'',
      action:(document.getElementById('inc-action')||{}).value||'',
      outcome:(document.getElementById('inc-outcome')||{}).value||'',minutes:mins});
    emStartedAt=0;save();render();};
  var addInc=document.getElementById('add-incident');
  if(addInc)addInc.onclick=function(){
    state.incidents.push({id:uid(),date:todayStr(),time:nowTime(),
      who:document.getElementById('inc-who').value,food:document.getElementById('inc-food').value,
      action:document.getElementById('inc-action').value,outcome:document.getElementById('inc-outcome').value,
      minutes:emStartedAt?Math.max(0,Math.round((Date.now()-emStartedAt)/60000)):null});
    emStartedAt=0;save();render();};
  document.querySelectorAll('[data-del-incident]').forEach(function(b){b.onclick=function(){
    state.incidents=state.incidents.filter(function(x){return x.id!==b.dataset.delIncident;});save();render();};});
  document.querySelectorAll('[data-rescue-allergen]').forEach(function(b){b.onclick=function(){
    var id=b.dataset.rescueAllergen,i=rescueAllergens.indexOf(id);
    if(i>=0)rescueAllergens.splice(i,1);else rescueAllergens.push(id);render();
    var el=document.getElementById('sec-rescue');try{if(el)el.scrollIntoView();}catch(e){}};});
  var createBag=document.getElementById('create-bag');
  if(createBag)createBag.onclick=function(){
    var title=document.getElementById('bag-title').value.trim()||t().rescueBag;
    state.rescueBags.push({id:uid(),date:todayStr(),title:title,
      items:document.getElementById('bag-items').value,price:document.getElementById('bag-price').value,
      meals:Math.max(1,Number(document.getElementById('bag-meals').value)||1),
      pickupFrom:document.getElementById('bag-from').value,pickupTo:document.getElementById('bag-to').value,
      allergens:rescueAllergens.slice(),status:'open'});
    rescueAllergens=[];save();render();confetti(true);};
  document.querySelectorAll('[data-collect-bag]').forEach(function(b){b.onclick=function(){
    state.rescueBags.forEach(function(x){if(x.id===b.dataset.collectBag)x.status='collected';});
    save();render();confetti(false);};});
  document.querySelectorAll('[data-del-bag]').forEach(function(b){b.onclick=function(){
    state.rescueBags=state.rescueBags.filter(function(x){return x.id!==b.dataset.delBag;});save();render();};});
  var askForm=document.getElementById('ask-form');
  if(askForm)askForm.onsubmit=function(e){e.preventDefault();
    doAsk(document.getElementById('ask-input').value);};
  var askIn=document.getElementById('ask-input');
  if(askIn)askIn.oninput=function(){askDraft=askIn.value;};
  document.querySelectorAll('[data-ask-chip]').forEach(function(b){b.onclick=function(){doAsk(b.dataset.askChip);};});
  document.querySelectorAll('[data-ask-go]').forEach(function(b){b.onclick=function(){
    if(b.dataset.askGame){startGame(b.dataset.askGame);return;}
    var parts=b.dataset.askGo.split(':');if(parts[0]==='settings')rememberSettingsOrigin();tab=parts[0]||'home';setupMode=false;
    pendingAnchor=parts[1]||null;render();if(!pendingAnchor)window.scrollTo(0,0);};});
  var pm=document.getElementById('print-matrix');
  if(pm)pm.onclick=function(){window.print();};
  [['label-dish','dishId'],['label-prep','prep'],['label-days','days'],['label-copies','copies'],['label-storage','storage']].forEach(function(pair){
    var el=document.getElementById(pair[0]);
    if(el)el.onchange=function(){labelCfg[pair[1]]=el.value;render();};
  });
  document.querySelectorAll('[data-diet-filter]').forEach(function(b){b.onclick=function(){var id=b.dataset.dietFilter;var i=dietFilter.indexOf(id);if(i>=0)dietFilter.splice(i,1);else dietFilter.push(id);render();};});
  document.querySelectorAll('[data-avoid-flag]').forEach(function(b){b.onclick=function(){var id=b.dataset.avoidFlag;var i=avoidFlags.indexOf(id);if(i>=0)avoidFlags.splice(i,1);else avoidFlags.push(id);render();};});
  document.querySelectorAll('[data-certified-only]').forEach(function(b){b.onclick=function(){certifiedOnly=!certifiedOnly;render();};});
  document.querySelectorAll('[data-avoid]').forEach(function(b){b.onclick=function(){
    var id=b.dataset.avoid;var i=avoid.indexOf(id);
    if(i>=0)avoid.splice(i,1);else avoid.push(id);render();};});
  var copy=document.getElementById('copy-link');
  if(copy)copy.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(menuLink());toast(t().copied);};
  var share=document.getElementById('share-link');
  if(share)share.onclick=function(){navigator.share({title:displayName(),text:t().customerMenu,url:menuLink()}).catch(function(){});};
  drawQr();
  var dl=document.getElementById('download');
  if(dl)dl.onclick=function(){
    state.settings.lastBackup=todayStr();save(true);
    var blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='safeplate-backup-'+todayStr()+'.json';a.click();render();};
  var imp=document.getElementById('import');
  if(imp)imp.onchange=function(){var f=imp.files[0];if(!f)return;f.text().then(function(txt){
    try{var obj=JSON.parse(txt);state=normalize(migrate(obj));save();render();}catch(e){toast('Invalid JSON');}});};
  var sp=document.getElementById('save-profile');
  if(sp)sp.onclick=function(){readProfile('p');save();render();};
  function readEquipment(){
    document.querySelectorAll('[data-eq]').forEach(function(el){
      var p=el.dataset.eq.split(':');var e=state.equipment[Number(p[0])];if(!e)return;
      if(p[1]==='min'||p[1]==='max')e[p[1]]=Number(el.value);
      else if(p[1]==='active')e.active=el.value==='1';
      else if(p[1]==='type'){e.type=el.value;var r=C.TEMP_RULES[el.value];if(r&&el.value!=='custom'){e.min=r.min;e.max=r.max;}}
      else e[p[1]]=el.value;
    });
  }
  var seq=document.getElementById('save-eq');
  if(seq)seq.onclick=function(){readEquipment();save();render();};
  var aeq=document.getElementById('add-eq');
  if(aeq)aeq.onclick=function(){readEquipment();state.equipment.push({id:uid(),name:'New fridge',type:'fridge',min:0,max:4,location:'',active:true});save(true);render();};
  document.querySelectorAll('[data-del-eq]').forEach(function(b){b.onclick=function(){readEquipment();state.equipment.splice(Number(b.dataset.delEq),1);save(true);render();};});
  document.querySelectorAll('.js-reset-demo,#reset-demo').forEach(function(rd){rd.onclick=function(){if(state.mode!=='demo'&&!confirm(t().confirmBackToDemo))return;var lang=state.lang;state=sample();state.lang=lang;save();tab='home';render();window.scrollTo(0,0);};});
  var sf=document.getElementById('start-fresh');
  if(sf)sf.onclick=function(){if(confirm(t().confirmFresh)){var lang=state.lang;state=blank(lang);setupMode=true;save(true);render();window.scrollTo(0,0);}};
  // --- v6 interactions ---
  document.querySelectorAll('[data-step]').forEach(function(b){b.onclick=function(){
    var v=document.getElementById('t-value');if(!v)return;
    v.value=(Math.round(((Number(v.value)||0)+Number(b.dataset.step))*10)/10).toFixed(1);
    if(v.oninput)v.oninput();};});
  document.querySelectorAll('[data-preset]').forEach(function(b){b.onclick=function(){
    var v=document.getElementById('t-value');if(!v)return;v.value=b.dataset.preset;if(v.oninput)v.oninput();};});
  var photoIn=document.getElementById('t-photo');
  if(photoIn)photoIn.onchange=function(){
    var f=photoIn.files&&photoIn.files[0];if(!f)return;
    var img=new Image(),url=URL.createObjectURL(f);
    img.onload=function(){
      try{
        var scale=Math.min(1,320/img.width),cv=document.createElement('canvas');
        cv.width=Math.round(img.width*scale);cv.height=Math.round(img.height*scale);
        cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
        pendingPhoto=cv.toDataURL('image/jpeg',0.6);
        if(pendingPhoto.length>120000)pendingPhoto='';
        var pv=document.getElementById('photo-prev');
        if(pv&&pendingPhoto)pv.innerHTML='<img class="thumb" src="'+pendingPhoto+'" alt="📷">';
      }catch(e){pendingPhoto='';}
      URL.revokeObjectURL(url);
    };
    img.src=url;
  };
  var ds=document.getElementById('dish-search');
  if(ds)ds.oninput=function(){dishQuery=ds.value;var pos=ds.selectionStart;render();
    var n=document.getElementById('dish-search');if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}};
  document.querySelectorAll('[data-fav]').forEach(function(b){b.onclick=function(){
    var name=b.dataset.fav,i=favs.indexOf(name);
    if(i>=0)favs.splice(i,1);else favs.push(name);
    try{localStorage.setItem('safeplate-favs',JSON.stringify(favs));}catch(e){}
    render();};});
  document.querySelectorAll('[data-favonly]').forEach(function(b){b.onclick=function(){favOnly=!favOnly;render();};});
  var ax=document.getElementById('add-expiry');
  if(ax)ax.onclick=function(){
    var name=document.getElementById('x-name').value.trim();if(!name){toast(t().itemName+'?');return;}
    state.expiry.push({id:uid(),name:name,opened:document.getElementById('x-opened').value||todayStr(),
      days:Number(document.getElementById('x-days').value)||0,used:false});
    save();render();};
  document.querySelectorAll('[data-expiry-used]').forEach(function(b){b.onclick=function(){
    state.expiry.forEach(function(x){if(x.id===b.dataset.expiryUsed)x.used=true;});save();render();};});
  document.querySelectorAll('[data-expiry-del]').forEach(function(b){b.onclick=function(){
    state.expiry=state.expiry.filter(function(x){return x.id!==b.dataset.expiryDel;});save();render();};});
  var al=document.getElementById('add-log');
  if(al)al.onclick=function(){
    var title=document.getElementById('lb-title').value.trim();if(!title){toast(t().title+'?');return;}
    state.logbook.push({id:uid(),type:document.getElementById('lb-type').value,title:title,
      date:document.getElementById('lb-date').value||todayStr(),
      everyDays:Number(document.getElementById('lb-every').value)||0,
      note:document.getElementById('lb-note').value});
    save();render();};
  document.querySelectorAll('[data-log-del]').forEach(function(b){b.onclick=function(){
    state.logbook=state.logbook.filter(function(x){return x.id!==b.dataset.logDel;});save();render();};});
  var dk=document.getElementById('dark-toggle');
  if(dk)dk.onclick=function(){state.settings.dark=!state.settings.dark;save(true);render();};
  var tr=document.getElementById('tour-replay');
  if(tr)tr.onclick=function(){state.settings.tourSeen=false;tourStep=0;save(true);tab='home';render();window.scrollTo(0,0);};
  var tn=document.getElementById('tour-next');
  if(tn)tn.onclick=function(){
    if(tourStep>=t().tourSteps.length-1){state.settings.tourSeen=true;tourStep=0;save(true);}
    else tourStep++;
    render();};
  var ts=document.getElementById('tour-skip');
  if(ts)ts.onclick=function(){state.settings.tourSeen=true;tourStep=0;save(true);render();};
  // --- accessibility toolbar ---
  var fab=document.getElementById('a11y-fab');
  if(fab)fab.onclick=function(){a11yOpen=!a11yOpen;render();
    var c=document.getElementById('a11y-close');if(c)c.focus();};
  var ac=document.getElementById('a11y-close');
  if(ac)ac.onclick=function(){a11yOpen=false;render();
    var f=document.getElementById('a11y-fab');if(f)f.focus();};
  document.querySelectorAll('[data-a11y]').forEach(function(b){b.onclick=function(){
    var k=b.dataset.a11y;a11y()[k]=!a11y()[k];save(true);render();};});
  document.querySelectorAll('[data-a11y-text]').forEach(function(b){b.onclick=function(){
    a11y().text=Number(b.dataset.a11yText);save(true);render();};});
  var rd2=document.getElementById('a11y-read');
  if(rd2)rd2.onclick=function(){
    try{
      if(!('speechSynthesis' in window)){toast('🔊 —');return;}
      window.speechSynthesis.cancel();
      var main=document.getElementById('app');
      var text=(main?main.innerText||main.textContent:'').replace(/\s+/g,' ').slice(0,1200);
      var u=new SpeechSynthesisUtterance(text);
      u.lang=state.lang==='ar'?'ar':state.lang==='he'?'he-IL':'en';
      window.speechSynthesis.speak(u);
    }catch(e){}
  };
  var st2=document.getElementById('a11y-stop');
  if(st2)st2.onclick=function(){try{if('speechSynthesis' in window)window.speechSynthesis.cancel();}catch(e){}};

  // --- v7 fun interactions ---
  var saffyBtn=document.getElementById('saffy-btn');
  if(saffyBtn)saffyBtn.onclick=function(){
    saffyTipIdx=(saffyTipIdx+1)%C.TIPS.length;
    var bubble=document.getElementById('saffy-bubble');
    var tip=C.TIPS[saffyTipIdx];
    if(bubble)bubble.innerHTML='<b>'+esc(t().saffy)+':</b> 💡 '+esc(tip[state.lang]||tip.en);
    beep([880,1175]);
    try{if(navigator.vibrate)navigator.vibrate(20);}catch(e){}
    saffyBtn.classList.remove('saffy-wiggle');void saffyBtn.offsetWidth;saffyBtn.classList.add('saffy-wiggle');
  };
  var chBtn=document.getElementById('challenge-done');
  if(chBtn)chBtn.onclick=function(){
    if(state.game.challengeDone[todayStr()])return;
    state.game.challengeDone[todayStr()]=true;state.game.points+=15;
    save();render();confetti(true);toast('⭐ '+t().challengeDone);
  };
  document.querySelectorAll('[data-play]').forEach(function(b){b.onclick=function(){startGame(b.dataset.play);};});
  document.querySelectorAll('[data-answer]').forEach(function(b){b.onclick=function(){
    var g=gameSession;if(!g||g.answered)return;
    var correctId;
    if(g.type==='allergen'){var q=C.allergenRound(g.seed+g.round*97,state.dishes);correctId=q.correct;}
    else{var qq=C.tempQuizRound(g.seed+g.round*97);correctId=qq.ok?'ok':'out';}
    g.picked=b.dataset.answer;g.answered=true;
    if(g.picked===correctId){g.score++;g.feedback=t().correct;confetti(false);}
    else{
      var label=correctId;
      if(g.type==='allergen'){var a=allergen(correctId);label=a.icon+' '+(a[state.lang]||a.en);}
      else label=correctId==='ok'?t().inRangeQ:t().outQ;
      g.feedback=t().wrong+' '+label;beep([220,196]);
    }
    render();
  };});
  var gNext=document.getElementById('game-next');
  if(gNext)gNext.onclick=function(){
    var g=gameSession;if(!g)return;
    if(g.round>=4){finishGame();render();}
    else{g.round++;g.answered=false;g.feedback='';g.picked=null;render();}
  };
  document.querySelectorAll('[data-hazard]').forEach(function(b){b.onclick=function(){
    var g=gameSession;if(!g||g.finished)return;
    var id=b.dataset.hazard;
    var hz=C.HAZARDS.filter(function(h){return h.id===id;})[0];
    if(hz){
      if(g.found.indexOf(id)<0){g.found.push(id);g.score=g.found.length;}
      g.feedback='✓ '+(hz[state.lang]||hz.en);beep([784,988]);
      if(g.found.length>=5){finishGame();}
      render();if(g.finished&&g.score>=5)confetti(true);
    }else{
      g.tried=g.tried||[];if(g.tried.indexOf(id)<0)g.tried.push(id);
      g.feedback=t().safeItem;beep([440]);render();
    }
  };});
  document.querySelectorAll('[data-badge]').forEach(function(b){b.onclick=function(){
    var badge=C.earnedBadges(state,todayStr()).filter(function(x){return x.id===b.dataset.badge;})[0];
    var hint=document.getElementById('badge-hint');
    if(badge&&hint)hint.textContent=(badge.earned?badge.icon+' ':'🔒 '+t().locked+' · '+t().mission+': ')+
      (badge.earned?(badge[state.lang]||badge.en):(badge.hint[state.lang]||badge.hint.en));
    beep([660]);
  };});
  var shareCard=document.getElementById('share-card');
  if(shareCard)shareCard.onclick=shareScoreCard;
  var soundT=document.getElementById('sound-toggle');
  if(soundT)soundT.onclick=function(){state.settings.sound=!state.settings.sound;save(true);render();if(state.settings.sound)beep([523,659,784]);};
  var clearAvoid=document.getElementById('clear-avoid');
  if(clearAvoid)clearAvoid.onclick=function(){avoid=[];dietFilter=[];avoidFlags=[];certifiedOnly=false;favOnly=false;render();};

  // --- v11 best-5 interactions ---
  document.querySelectorAll('[data-sticker-qr]').forEach(function(cv){
    drawQrInto(cv,C.logLink(appBase(),cv.dataset.stickerQr),170);});
  var op=document.getElementById('owner-phone');
  if(op)op.oninput=function(){
    state.settings.ownerPhone=op.value;save(true);
    var summary=C.handoverText(state,todayStr(),t(),false);
    var alert=C.handoverText(state,todayStr(),t(),true);
    var a=document.getElementById('wa-send');if(a)a.href=C.waLink(op.value,summary);
    var b=document.getElementById('wa-alert');if(b)b.href=C.waLink(op.value,alert);
  };
  var dStart=document.getElementById('danger-start');
  if(dStart)dStart.onclick=function(){
    var name=(document.getElementById('danger-name')||{}).value||'';
    state.danger={name:name.trim(),startedAt:Date.now(),warned:false,alarmed:false};
    save();render();beep([523,659]);};
  var dStop=document.getElementById('danger-stop');
  if(dStop)dStop.onclick=function(){
    var mins=state.danger?Math.round((Date.now()-state.danger.startedAt)/60000):0;
    var name=state.danger?state.danger.name:'';
    state.logbook.push({id:uid(),type:'incident',title:'🦠 '+t().danger+': '+(name||'—')+' · '+mins+' min',
      date:todayStr(),everyDays:0,note:mins>=120?t().dangerBad:mins>=60?t().dangerWarn:t().dangerOk});
    state.game.dangerSessions=(state.game.dangerSessions||0)+1;
    state.game.points+=5;state.danger=null;
    save();render();confetti(false);toast(t().dangerDone);};
  if(dangerTimer)clearInterval(dangerTimer);
  if(state.danger&&state.danger.startedAt&&document.getElementById('danger-elapsed'))
    dangerTimer=setInterval(tickDanger,15000);
  if(bind._emTimer)clearInterval(bind._emTimer);
  if(emStartedAt&&document.getElementById('em-elapsed'))
    bind._emTimer=setInterval(function(){var el=document.getElementById('em-elapsed');
      if(el)el.textContent=Math.floor((Date.now()-emStartedAt)/60000);},15000);
  var ding=document.getElementById('d-ingredients');
  function bindSuggest(){
    document.querySelectorAll('[data-suggest]').forEach(function(b){b.onclick=function(){
      if(dn)draftDish.name=dn.value;if(dp)draftDish.price=dp.value;if(dd)draftDish.desc=dd.value;
      if(ding)draftDish.ingredients=ding.value;
      var id=b.dataset.suggest;var i=newAllergens.indexOf(id);
      if(i>=0)newAllergens.splice(i,1);else newAllergens.push(id);
      render();};});
  }
  function bindFlagSuggest(){document.querySelectorAll('[data-suggest-flag]').forEach(function(b){b.onclick=function(){captureDishDraft();if(newFlags.indexOf(b.dataset.suggestFlag)<0)newFlags.push(b.dataset.suggestFlag);render();};});}
  if(ding)ding.oninput=function(){
    draftDish.ingredients=ding.value;
    var box=document.getElementById('allergen-suggest');
    if(box){box.innerHTML=suggestionHtml(ding.value);bindSuggest();}
    var fbox=document.getElementById('flag-suggest');
    if(fbox){fbox.innerHTML=flagSuggestionHtml(ding.value);bindFlagSuggest();}
  };
  bindFlagSuggest();
  bindSuggest();
  document.querySelectorAll('[data-inspector-answer]').forEach(function(b){b.onclick=function(){
    var g=gameSession;if(!g||g.answered||g.finished)return;
    var q=g.questions[g.round];
    g.picked=b.dataset.inspectorAnswer;g.answered=true;
    if(g.picked===q.correct){g.score++;g.feedback=t().correct;confetti(false);}
    else{g.feedback=t().wrong+' '+q.correct;beep([220,196]);}
    render();};});
  if(gameSession&&gameSession.type==='inspector'&&!gameSession.finished){
    if(bind._inspTimer)clearInterval(bind._inspTimer);
    bind._inspTimer=setInterval(function(){
      var g=gameSession;
      if(!g||g.type!=='inspector'||g.finished){clearInterval(bind._inspTimer);return;}
      var left=Math.ceil((g.deadline-Date.now())/1000);
      var el=document.getElementById('inspector-timer');
      if(el)el.textContent=Math.max(0,left);
      if(left<=0){clearInterval(bind._inspTimer);g.feedback=t().timesUp;finishGame();render();toast(t().timesUp);}
    },500);
  }

  // --- v13 interactions ---
  function countGuestCheck(){
    if(guestAllergens.length&&!guestCounted){guestCounted=true;
      state.game.guestChecks=(state.game.guestChecks||0)+1;save(true);}
  }
  document.querySelectorAll('[data-guest-allergen]').forEach(function(b){b.onclick=function(){
    var id=b.dataset.guestAllergen,i=guestAllergens.indexOf(id);
    if(i>=0)guestAllergens.splice(i,1);else guestAllergens.push(id);
    countGuestCheck();render();
    var el=document.getElementById('sec-guest-checker');try{if(el)el.scrollIntoView();}catch(e){}
  };});
  var gd=document.getElementById('guest-dish');
  if(gd)gd.onchange=function(){guestDishIdx=Number(gd.value)||0;countGuestCheck();render();
    var el=document.getElementById('sec-guest-checker');try{if(el)el.scrollIntoView();}catch(e){}};
  document.querySelectorAll('[data-guest-dish-pick]').forEach(function(b){b.onclick=function(){
    guestDishIdx=Number(b.dataset.guestDishPick)||0;countGuestCheck();render();
    var el=document.getElementById('sec-guest-checker');try{if(el)el.scrollIntoView();}catch(e){}};});
  document.querySelectorAll('[data-fit-symptom]').forEach(function(b){b.onclick=function(){
    var id=b.dataset.fitSymptom,i=fitSymptoms.indexOf(id);
    if(i>=0)fitSymptoms.splice(i,1);else fitSymptoms.push(id);render();
    var el=document.getElementById('sec-fitness');try{if(el)el.scrollIntoView();}catch(e){}};});
  var fitQuick=document.getElementById('fit-quick');
  if(fitQuick)fitQuick.onclick=function(){
    var staffEl=document.getElementById('fit-staff');
    state.fitness.push({id:uid(),date:todayStr(),time:nowTime(),staff:staffEl?staffEl.value:currentStaff,
      symptoms:[],action:'',returnDate:'',note:''});
    currentStaff=staffEl?staffEl.value:currentStaff;fitSymptoms=[];
    save();render();confetti(false);toast('✓ '+t().fit);};
  var addFit=document.getElementById('add-fitness');
  if(addFit)addFit.onclick=function(){
    var staff=document.getElementById('fit-staff').value;
    var symptoms=fitSymptoms.slice();
    state.fitness.push({id:uid(),date:document.getElementById('fit-date').value||todayStr(),time:nowTime(),
      staff:staff,symptoms:symptoms,
      action:symptoms.length?document.getElementById('fit-action').value:'',
      returnDate:symptoms.length?document.getElementById('fit-return').value:'',
      note:document.getElementById('fit-note').value});
    currentStaff=staff;fitSymptoms=[];save();render();
    if(symptoms.length){beep([220,196]);toast('⛔ '+t().unfit);}else{confetti(false);toast('✓ '+t().fit);}};
  document.querySelectorAll('[data-fit-del]').forEach(function(b){b.onclick=function(){
    state.fitness=state.fitness.filter(function(x){return x.id!==b.dataset.fitDel;});save();render();};});
  var cookVal=document.getElementById('c-value');
  function cookFeedback(){
    var fb=document.getElementById('cook-feedback'),box=document.getElementById('cook-action-box');
    if(!cookVal||!fb)return;
    var e=C.evaluateCooking(Number(cookVal.value));
    fb.innerHTML='<p class="'+(e.ok?'ok':'bad')+'" style="font-size:1.05rem">'+(e.ok?t().cookSafe:t().cookBelow)+' ('+esc(cookVal.value)+'°C)</p>';
    if(box)box.innerHTML=e.ok?'':'<div class="banner alert" style="margin-top:10px"><span class="grow">⚠️ '+t().cookActionPrompt+'</span></div><label>'+t().actionTaken+'</label><select id="c-action">'+t().cookActions.map(function(a){return '<option>'+esc(a)+'</option>';}).join('')+'</select>';
  }
  if(cookVal){cookVal.oninput=cookFeedback;cookFeedback();}
  document.querySelectorAll('[data-cook-step]').forEach(function(b){b.onclick=function(){
    if(!cookVal)return;cookVal.value=(Math.round(((Number(cookVal.value)||0)+Number(b.dataset.cookStep))*10)/10);
    cookFeedback();};});
  document.querySelectorAll('[data-cook-preset]').forEach(function(b){b.onclick=function(){
    if(!cookVal)return;cookVal.value=b.dataset.cookPreset;cookFeedback();};});
  var addCook=document.getElementById('add-cooking');
  if(addCook)addCook.onclick=function(){
    var dish=document.getElementById('c-dish').value.trim();
    if(!dish){toast(t().cookDish+'?');document.getElementById('c-dish').focus();return;}
    var value=Number(cookVal.value),e=C.evaluateCooking(value);
    var act=document.getElementById('c-action');
    state.cooking.push({id:uid(),date:todayStr(),time:nowTime(),dish:dish,
      kind:document.getElementById('c-kind').value,value:value,
      staff:document.getElementById('c-staff').value,
      action:e.ok?'':(act?act.value:''),note:document.getElementById('c-note').value,
      status:e.ok?'ok':'open'});
    currentStaff=document.getElementById('c-staff').value;
    save();render();if(e.ok){confetti(false);toast(t().cookSafe);}else{beep([220,196]);toast(t().cookBelow);}};
  document.querySelectorAll('[data-del-cooking]').forEach(function(b){b.onclick=function(){
    state.cooking=state.cooking.filter(function(x){return x.id!==b.dataset.delCooking;});save();render();};});
  document.querySelectorAll('[data-resolve-cooking]').forEach(function(b){b.onclick=function(){
    state.cooking.forEach(function(x){if(x.id===b.dataset.resolveCooking)x.status='resolved';});
    save();render();confetti(false);};});
  var fin=document.getElementById('finish-setup');
  if(fin)fin.onclick=function(){readProfile('s');readEquipment();state.mode='business';setupMode=false;save();tab='home';render();window.scrollTo(0,0);};
  var can=document.getElementById('cancel-setup');
  if(can)can.onclick=function(){var lang=state.lang;state=sample();state.lang=lang;setupMode=false;save(true);tab='home';render();};
}
function render(){
  try{renderInner();window.__spBooted=true;var f=document.getElementById('boot-fallback');if(f)f.hidden=true;}
  catch(e){
    if(!render._retried){render._retried=true;var lang=state&&state.lang;state=sample();if(lang)state.lang=lang;try{renderInner();window.__spBooted=true;return;}catch(e2){}}
    var app=document.getElementById('app');
    if(app)app.innerHTML='<section class="card"><h1>🍽️ SafePlate</h1><p>Something went wrong loading your records. Your saved data is still on this device.</p><p><button class="btn" onclick="location.replace(location.pathname+\'?fresh=\'+Date.now())">Reload SafePlate</button></p></section>';
  }
}
function renderInner(){
  document.documentElement.lang=state.lang;
  document.documentElement.dir=(state.lang==='en')?'ltr':'rtl';
  var hash=location.hash.match(/menu=([A-Za-z0-9_-]+)/);
  var menu=hash?C.decodeMenu(hash[1]):null;
  renderChrome(!!menu);
  applyA11y();
  var app=document.getElementById('app');
  if(menu){app.innerHTML=viewCustomer(menu)+a11yHtml();bind();return;}
  if(setupMode){app.innerHTML=viewSetup()+a11yHtml();bind();return;}
  app.innerHTML=(tab==='home'?viewHome():tab==='temps'?viewTemps():tab==='checks'?viewChecks():tab==='dishes'?viewDishes():tab==='menu'?viewMenu():tab==='play'?viewPlay():tab==='finder'?viewFinder():tab==='settings'?viewSettings():tab==='guide'?viewGuide():tab==='ask'?viewAsk():viewMore())+tourHtml()+quickSwitchHtml()+sheetHtml();
  if(app.classList){app.classList.remove('tab-enter');void app.offsetWidth;app.classList.add('tab-enter');}
  bind();celebrateProgress();
  if(pendingEq){var sel=document.getElementById('t-eq');if(sel)sel.value=pendingEq;pendingEq='';}
  if(pendingAnchor){var el=document.getElementById(pendingAnchor);pendingAnchor=null;
    if(el){try{el.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});}catch(e){try{el.scrollIntoView();}catch(e2){}}
      if(el.classList){el.classList.add('flash');setTimeout(function(){el.classList.remove('flash');},1600);}}}
}
window.addEventListener('hashchange',render);
(function(){
  var appEl=document.getElementById('app');
  if(!appEl||!appEl.addEventListener)return;
  var sx=0,sy=0,suppressClickUntil=0,suppressX=0,suppressY=0;
  // No tab-swipe: horizontal scrolling (chips/tool/promo rows) kept being read as a
  // tab swipe and threw Razan from Home to Temps (2026-12-18). Tabs are tapped only.
  appEl.addEventListener('touchstart',function(e){
    // A fresh touch is a deliberate new tap: never let an earlier drag's
    // ghost-click guard eat it (Razan: chips did nothing, 2026-12-19).
    suppressClickUntil=0;
    if(e.touches&&e.touches[0]){sx=e.touches[0].clientX;sy=e.touches[0].clientY;}
  },{passive:true});
  appEl.addEventListener('touchend',function(e){
    try{
      var t0=e.changedTouches&&e.changedTouches[0];if(!t0)return;
      var dx=t0.clientX-sx,dy=t0.clientY-sy;
      // A horizontal drag (scrolling a chip/tool/promo row) must not fire a ghost
      // click on release and open whatever is under the finger.
      if(Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)){suppressClickUntil=Date.now()+350;suppressX=t0.clientX;suppressY=t0.clientY;}
    }catch(err){}
  },{passive:true});
  appEl.addEventListener('click',function(e){
    if(Date.now()<suppressClickUntil&&Math.abs((e.clientX||0)-suppressX)<48&&Math.abs((e.clientY||0)-suppressY)<48){e.preventDefault();e.stopPropagation();}
  },true);
})();
window.addEventListener('keydown',function(e){if(e.key==='Escape'&&(a11yOpen||sheetState)){a11yOpen=false;sheetState=null;render();}});
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){
  var hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(!hadController)return;
    try{if(sessionStorage.getItem('sp-sw-reloaded'))return;sessionStorage.setItem('sp-sw-reloaded','1');}catch(e){}
    location.reload();
  });
  navigator.serviceWorker.register('sw.js?v=30').then(function(reg){if(reg.update)reg.update();}).catch(function(){});
}
(function(){try{var m=location.search.match(/[?&]log=([^&]+)/);if(m){var id=decodeURIComponent(m[1]);
  if(state.equipment.some(function(e){return e.id===id;})){tab='temps';pendingEq=id;pendingAnchor='log-form';
  setTimeout(function(){toast(t().deepLog);var v=document.getElementById('t-value');if(v)v.focus();},60);}}}catch(e){}})();
// Anonymous visit counting (v27): one invisible Hits (hits.sh) image ping
// with a fixed counter name. No cookies, no business data, and no URL/hash/
// query/referrer is sent (customer menu contents live in the hash and must
// never leave the phone; app and customer menu counted separately).
// Fail-silent + offline-safe; Do Not Track / Global Privacy Control disables it.
(function(){
  try{
    if(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl)return;
    var host=location.hostname||'';
    if(!host||host==='localhost'||host==='127.0.0.1')return;
    var customer=(location.hash||'').indexOf('#menu=')===0;
    var key=customer?'SafePlate-customer-menu':'SafePlate-app';
    var url='https://hits.sh/razan8-9.github.io/'+key+'.svg';
    window.__spVisit={key:key,url:url};
    var img=new Image();img.referrerPolicy='no-referrer';img.alt='';
    img.src=url+'?t='+Date.now(); // cache-buster only; carries no data
  }catch(e){}
})();
render();
})();
