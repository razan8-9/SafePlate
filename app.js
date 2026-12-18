(function(){
'use strict';
var C=window.SafePlateCore;
var I={
en:{tag:'HACCP + allergen kit',home:'Home',temps:'Temps',checks:'Checks',dishes:'Dishes',menu:'QR Menu',more:'More',reports:'Reports',settings:'Settings',
demoBanner:'Demo mode — sample café data. Explore freely; nothing here is your real records.',startMine:'Start my business',keepDemo:'Keep exploring',
hello:'Today at',sub:'Temperature logs, HACCP checks, allergen matrix, labels and a customer QR menu — professional records on your phone, offline, in Arabic, Hebrew and English.',
kpiTemps:'Equipment logged today',kpiChecks:'Checklist complete',kpiAlerts:'Open alerts',kpiWeek:'7-day compliance',
overdue:'Still to do today',allDone:'All caught up for today 🎉',missingTemp:'No temperature logged today',checksLeft:'checklist items left',
openAlerts:'Open alerts — action needed',resolve:'Mark resolved',resolved:'Resolved',actionTaken:'Corrective action',quickLog:'Log temperature',quickChecks:'Do checklists',
backupDue:'Backup reminder: export your records so a lost phone never loses your HACCP history.',backupNow:'Back up now',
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
credit:'Developed by Razan Jaber',about:'About SafePlate',setupTitle:'Set up your business',setupSub:'Two minutes now saves paper every day. You can change everything later in Settings.',finish:'Start using SafePlate'},
ar:{tag:'عدة HACCP والحساسية',home:'الرئيسية',temps:'الحرارة',checks:'الفحوصات',dishes:'الأطباق',menu:'قائمة QR',more:'المزيد',reports:'التقارير',settings:'الإعدادات',
demoBanner:'وضع تجريبي — بيانات مقهى نموذجية. استكشف بحرية؛ ليست سجلاتك الحقيقية.',startMine:'ابدأ عملي',keepDemo:'متابعة الاستكشاف',
hello:'اليوم في',sub:'سجلات حرارة، فحوصات HACCP، جدول حساسية، ملصقات وقائمة QR للزبائن — سجلات احترافية على هاتفك، دون إنترنت، بالعربية والعبرية والإنجليزية.',
kpiTemps:'أجهزة سُجلت اليوم',kpiChecks:'اكتمال قائمة الفحص',kpiAlerts:'تنبيهات مفتوحة',kpiWeek:'امتثال ٧ أيام',
overdue:'ما زال مطلوبًا اليوم',allDone:'كل شيء منجز اليوم 🎉',missingTemp:'لا سجل حرارة اليوم',checksLeft:'بنود فحص متبقية',
openAlerts:'تنبيهات مفتوحة — يلزم إجراء',resolve:'تحديد كمحلول',resolved:'حُلّ',actionTaken:'إجراء تصحيحي',quickLog:'تسجيل حرارة',quickChecks:'إجراء الفحوصات',
backupDue:'تذكير بالنسخ الاحتياطي: صدّر سجلاتك حتى لا يضيع تاريخ HACCP مع الهاتف.',backupNow:'انسخ الآن',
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
credit:'طوّرته رزان جابر',about:'حول SafePlate',setupTitle:'إعداد عملك',setupSub:'دقيقتان الآن توفران الورق كل يوم. يمكنك تغيير كل شيء لاحقًا في الإعدادات.',finish:'ابدأ استخدام SafePlate'},
he:{tag:'ערכת HACCP ואלרגנים',home:'בית',temps:'טמפרטורות',checks:'בדיקות',dishes:'מנות',menu:'תפריט QR',more:'עוד',reports:'דוחות',settings:'הגדרות',
demoBanner:'מצב דמו — נתוני בית קפה לדוגמה. אפשר לחקור בחופשיות; אלה לא הרשומות האמיתיות שלכם.',startMine:'התחלת העסק שלי',keepDemo:'המשך חקירה',
hello:'היום ב',sub:'יומני טמפרטורה, בדיקות HACCP, מטריצת אלרגנים, תוויות ותפריט QR ללקוחות — רשומות מקצועיות בטלפון, אופליין, בערבית, עברית ואנגלית.',
kpiTemps:'מכשירים שנרשמו היום',kpiChecks:'השלמת רשימת בדיקות',kpiAlerts:'חריגות פתוחות',kpiWeek:'עמידה 7 ימים',
overdue:'עוד נותר היום',allDone:'הכול הושלם להיום 🎉',missingTemp:'לא נרשמה טמפרטורה היום',checksLeft:'סעיפי בדיקה נותרו',
openAlerts:'חריגות פתוחות — נדרשת פעולה',resolve:'סימון כטופל',resolved:'טופל',actionTaken:'פעולה מתקנת',quickLog:'רישום טמפרטורה',quickChecks:'ביצוע בדיקות',
backupDue:'תזכורת גיבוי: ייצאו את הרשומות כדי שטלפון אבוד לא ימחק את היסטוריית ה-HACCP.',backupNow:'גיבוי עכשיו',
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
credit:'פותח על ידי רזאן ג\'אבר',about:'אודות SafePlate',setupTitle:'הגדרת העסק',setupSub:'שתי דקות עכשיו חוסכות נייר בכל יום. אפשר לשנות הכול אחר כך בהגדרות.',finish:'התחלת שימוש ב-SafePlate'}};
function uid(){return 'id'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function nowTime(){return new Date().toTimeString().slice(0,5);}
function sample(){
  var today=todayStr(), yest=C.addDays(today,-1);
  return {version:2,mode:'demo',lang:'en',
  profile:{name:'Café Carmel',address:'12 Rothschild Ave, Haifa',phone:'04-000-0000',owner:'Razan J.',logoText:'CC'},
  equipment:[
    {id:'eq-fridge',name:'Main fridge',type:'fridge',min:0,max:5,location:'Kitchen',active:true},
    {id:'eq-freezer',name:'Freezer',type:'freezer',min:-30,max:-18,location:'Storage',active:true},
    {id:'eq-hot',name:'Soup bain-marie',type:'hot',min:60,max:100,location:'Counter',active:true},
    {id:'eq-display',name:'Dessert display',type:'coldDisplay',min:0,max:8,location:'Front',active:true}],
  staff:['RJ','AM'],
  temps:[
    {id:uid(),date:yest,time:'08:00',equipmentId:'eq-fridge',unit:'Main fridge',type:'fridge',value:3.6,staff:'RJ',note:'',action:'',status:'ok'},
    {id:uid(),date:yest,time:'08:04',equipmentId:'eq-freezer',unit:'Freezer',type:'freezer',value:-19.8,staff:'RJ',note:'',action:'',status:'ok'},
    {id:uid(),date:today,time:'08:02',equipmentId:'eq-fridge',unit:'Main fridge',type:'fridge',value:3.8,staff:'AM',note:'',action:'',status:'ok'},
    {id:uid(),date:today,time:'12:30',equipmentId:'eq-hot',unit:'Soup bain-marie',type:'hot',value:68,staff:'AM',note:'',action:'',status:'ok'},
    {id:uid(),date:today,time:'13:00',equipmentId:'eq-display',unit:'Dessert display',type:'coldDisplay',value:9.2,staff:'AM',note:'Cakes moved, technician called',action:'Moved food to a working fridge',status:'open'}],
  checks:{},dishes:[
    {id:uid(),name:'Hummus + pita',price:'₪32',desc:'Chickpea, tahini, warm pita',allergens:['sesame','gluten']},
    {id:uid(),name:'Shakshuka',price:'₪46',desc:'Eggs in spiced tomato',allergens:['eggs']},
    {id:uid(),name:'Grilled fish + tahini',price:'₪78',desc:'',allergens:['fish','sesame']},
    {id:uid(),name:'Cheese bourekas',price:'₪18',desc:'',allergens:['gluten','milk','eggs','sesame']},
    {id:uid(),name:'Garden salad',price:'₪38',desc:'',allergens:[]},
    {id:uid(),name:'Almond cake',price:'₪26',desc:'',allergens:['nuts','eggs','milk','gluten']}],
  settings:{backupEveryDays:7,lastBackup:null}};
}
function blank(lang){
  return {version:2,mode:'business',lang:lang||'en',
  profile:{name:'',address:'',phone:'',owner:'',logoText:''},
  equipment:[
    {id:uid(),name:'Main fridge',type:'fridge',min:0,max:5,location:'',active:true},
    {id:uid(),name:'Freezer',type:'freezer',min:-30,max:-18,location:'',active:true}],
  staff:[],temps:[],checks:{},dishes:[],settings:{backupEveryDays:7,lastBackup:null}};
}
function migrate(old){
  if(!old||typeof old!=='object')return sample();
  if(old.version===2&&old.profile)return old;
  var s=sample();
  s.mode='business';
  s.lang=old.lang||'en';
  s.profile.name=(old.business||'').replace(/\s*\(sample\)\s*/i,'');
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
  if(!Array.isArray(s.equipment)||!s.equipment.length)s.equipment=base.equipment;
  s.equipment=s.equipment.filter(function(e){return e&&typeof e==='object';}).map(function(e,i){
    return{id:e.id||('eq-'+i),name:String(e.name||'Unit'),type:e.type||'fridge',
      min:isFinite(e.min)?Number(e.min):0,max:isFinite(e.max)?Number(e.max):5,
      location:String(e.location||''),active:e.active!==false};});
  if(!Array.isArray(s.staff))s.staff=[];
  s.staff=s.staff.filter(function(x){return typeof x==='string';});
  if(!Array.isArray(s.temps))s.temps=[];
  s.temps=s.temps.filter(function(l){return l&&typeof l==='object'&&l.date;});
  if(!s.checks||typeof s.checks!=='object'||Array.isArray(s.checks))s.checks={};
  if(!Array.isArray(s.dishes))s.dishes=[];
  s.dishes=s.dishes.filter(function(d){return d&&typeof d==='object';}).map(function(d){
    return{id:d.id||uid(),name:String(d.name||''),price:d.price||'',desc:String(d.desc||''),allergens:C.validAllergens(d.allergens)};});
  if(!s.settings||typeof s.settings!=='object')s.settings={backupEveryDays:7,lastBackup:null};
  if(!isFinite(s.settings.backupEveryDays))s.settings.backupEveryDays=7;
  if(s.settings.lastBackup!==null&&typeof s.settings.lastBackup!=='string')s.settings.lastBackup=null;
  return s;
}
var state;
try{state=normalize(migrate(JSON.parse(localStorage.getItem('safeplate-v2')||localStorage.getItem('safeplate-v1'))));}catch(e){state=sample();}
var tab='home', avoid=[], newAllergens=[], draftDish={name:'',price:'',desc:''}, currentStaff='', setupMode=false;
var labelCfg={dishId:'',prep:todayStr(),days:3,copies:6,storage:'Keep refrigerated 0–5°C'};
function save(silent){try{localStorage.setItem('safeplate-v2',JSON.stringify(state));}catch(e){}if(!silent)toast(t().saved);}
function t(){return I[state.lang]||I.en;}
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
  return '<div class="brand"><span class="mark">'+esc(state.profile.logoText||'🍽️')+'</span><div><b>SafePlate</b><small>'+esc(state.profile.name||t().tag)+'</small></div></div>';
}
function langsHtml(){
  return '<div class="langs" role="group" aria-label="Language">'+['en','ar','he'].map(function(l){
    return '<button data-lang="'+l+'" class="'+(state.lang===l?'active':'')+'">'+(l==='en'?'EN':l==='ar'?'عربي':'עברית')+'</button>';
  }).join('')+'</div>';
}
function creditHtml(){return '<p class="credit">🍽️ '+esc(t().credit)+'</p>';}
function renderChrome(customer){
  document.getElementById('sidebar').innerHTML=brandHtml()+'<nav>'+navHtml()+'</nav><div class="side-foot">'+langsHtml()+'<p>'+esc(state.mode==='demo'?t().demoMode:t().myBusiness)+'</p>'+(customer?'':creditHtml())+'</div>';
  document.getElementById('topbar').innerHTML=brandHtml()+langsHtml();
  var tabs=document.getElementById('tabs');
  tabs.style.display=customer?'none':'';
  tabs.innerHTML=navHtml();
}
function alertCard(l){
  var eq=eqById()[l.equipmentId];
  return '<div class="row" style="justify-content:space-between;border-bottom:1px solid #eef2ee;padding:10px 0"><div><b>'+esc(l.unit)+'</b> · <span class="bad">'+esc(l.value)+'°C</span> <span class="badge bad">'+t().out+'</span><br><span class="muted">'+esc(l.date)+' '+esc(l.time||'')+(l.staff?' · '+esc(l.staff):'')+(eq?' · '+t().range+' '+eq.min+'–'+eq.max+'°C':'')+'</span>'+
  (l.action?'<br>'+t().actionTaken+': '+esc(l.action):'')+(l.note?'<br><span class="muted">'+esc(l.note)+'</span>':'')+
  '</div><button class="btn secondary small" data-resolve="'+l.id+'">✓ '+t().resolve+'</button></div>';
}
function viewHome(){
  var d=C.dashboard(state,todayStr());
  var checksLeft=d.checks.overall.total-d.checks.overall.done;
  var overdue=[];
  d.missingEquipment.forEach(function(e){overdue.push('🌡️ <b>'+esc(e.name)+'</b> — '+t().missingTemp);});
  if(checksLeft>0)overdue.push('✅ '+checksLeft+' '+t().checksLeft+' ('+d.checks.overall.percent+'%)');
  var html='';
  if(state.mode==='demo')html+='<div class="banner demo"><span class="grow">🧪 '+t().demoBanner+'</span><button class="btn small" id="start-mine">'+t().startMine+'</button></div>';
  if(C.backupDue(state.settings.lastBackup,todayStr(),state.settings.backupEveryDays)&&state.mode!=='demo')
    html+='<div class="banner info"><span class="grow">💾 '+t().backupDue+'</span><button class="btn secondary small" data-goto="more">'+t().backupNow+'</button></div>';
  html+='<section class="card hero"><h1>'+t().hello+' '+esc(state.profile.name||'SafePlate')+'</h1><p class="muted">'+t().sub+'</p>'+
    '<p class="row"><button class="btn" data-goto="temps">🌡️ '+t().quickLog+'</button><button class="btn secondary" data-goto="checks">✅ '+t().quickChecks+'</button></p></section>';
  html+='<div class="kpis">'+
    '<div class="kpi '+(d.missingEquipment.length?'warn':'good')+'"><div class="n">'+d.equipmentLogged+'/'+d.equipmentTotal+'</div><div class="l">'+t().kpiTemps+'</div></div>'+
    '<div class="kpi '+(d.checks.overall.percent===100?'good':'warn')+'"><div class="n">'+d.checks.overall.percent+'%</div><div class="l">'+t().kpiChecks+'</div></div>'+
    '<div class="kpi '+(d.openAlerts.length?'bad':'good')+'"><div class="n">'+d.openAlerts.length+'</div><div class="l">'+t().kpiAlerts+'</div></div>'+
    '<div class="kpi '+(d.weekCompliance>=90?'good':d.weekCompliance>=70?'warn':'bad')+'"><div class="n">'+d.weekCompliance+'%</div><div class="l">'+t().kpiWeek+'</div></div></div>';
  html+='<section class="card"><h2>📌 '+t().overdue+'</h2>'+(overdue.length?overdue.map(function(o){return '<p>'+o+'</p>';}).join(''):'<p class="ok">'+t().allDone+'</p>')+'</section>';
  if(d.openAlerts.length)html+='<section class="card"><h2>⚠️ '+t().openAlerts+'</h2>'+d.openAlerts.map(alertCard).join('')+'</section>';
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
    return '<div class="eq"><div class="row" style="justify-content:space-between"><b>'+esc(e.name)+'</b><span class="badge grey">'+t()[e.type]+'</span></div>'+
    '<div class="muted">'+t().range+': '+e.min+'–'+e.max+'°C'+(e.location?' · '+esc(e.location):'')+'</div>'+
    (last?'<div class="last '+(ok?'ok':'bad')+'">'+esc(last.value)+'°C</div><div class="muted">'+t().lastReading+': '+esc(last.date)+' '+esc(last.time||'')+(last.staff?' · '+esc(last.staff):'')+'</div>'
         :'<div class="last muted">—</div><div class="muted">'+t().noReading+'</div>')+
    '<p><button class="btn secondary small" data-log-eq="'+e.id+'">🌡️ '+t().quickLog+'</button></p></div>';
  }).join('');
  var rows=state.temps.slice().reverse().slice(0,60).map(function(l){
    var ok=C.logOk(l,eqById());
    return '<tr><td>'+esc(l.date)+'<br><span class="muted">'+esc(l.time||'')+'</span></td><td><b>'+esc(l.unit)+'</b><br><span class="muted">'+(t()[l.type]||'')+'</span></td>'+
    '<td><b>'+esc(l.value)+'°C</b><br><span class="badge '+(ok?'ok':'bad')+'">'+(ok?t().inRange:t().out)+'</span></td>'+
    '<td>'+esc(l.staff||'')+'</td><td>'+(l.action?esc(l.action):'')+(l.note?'<br><span class="muted">'+esc(l.note)+'</span>':'')+
    (!ok?(l.status==='resolved'?'<br><span class="badge ok">'+t().resolved+'</span>':'<br><button class="btn secondary small" data-resolve="'+l.id+'">✓ '+t().resolve+'</button>'):'')+
    '</td><td><button class="btn secondary small" data-del-temp="'+l.id+'" aria-label="'+t().delete+'">🗑️</button></td></tr>';
  }).join('');
  return '<section class="card"><h1>🌡️ '+t().tempLog+'</h1><p class="muted">'+s.total+' '+t().logs+' · '+s.compliance+'% '+t().compliance+' · '+s.outOfRange+' '+t().alerts+'</p>'+
  '<div class="eqgrid">'+eqCards+'</div></section>'+
  '<section class="card" id="log-form"><h2>➕ '+t().add+'</h2><div class="grid2"><div><label>'+t().equipment+'</label><select id="t-eq">'+
  state.equipment.filter(function(e){return e.active!==false;}).map(function(e){return '<option value="'+e.id+'">'+esc(e.name)+' ('+e.min+'–'+e.max+'°C)</option>';}).join('')+'</select></div>'+
  '<div><label>'+t().value+'</label><input id="t-value" type="number" step="0.1" inputmode="decimal" value="4.0"></div></div>'+
  '<div class="grid2"><div><label>'+t().staff+'</label><select id="t-staff">'+staffOptions(currentStaff)+'</select></div>'+
  '<div><label>'+t().note+'</label><input id="t-note" placeholder="…"></div></div>'+
  '<div id="action-box"></div><p><button class="btn" id="add-temp">➕ '+t().add+'</button></p><div id="temp-feedback"></div></section>'+
  '<section class="card"><h2>'+t().history+'</h2><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().equipment+'</th><th>°C</th><th>'+t().staff+'</th><th>'+t().actionTaken+'</th><th></th></tr>'+rows+'</table></div></section>';
}
function checkSection(key,title){
  var day=todayStr();state.checks[day]=state.checks[day]||{};
  var done=state.checks[day][key]||{};
  var p=C.checklistProgress(C.CHECKS[key],done);
  return '<section class="card"><h2>'+title+' · '+p.done+'/'+p.total+'</h2><div class="progress"><i style="width:'+p.percent+'%"></i></div>'+
  C.CHECKS[key].map(function(item){
    var rec=done[item.id];var isDone=rec&&(typeof rec==='object'?rec.done:rec);
    var meta=rec&&typeof rec==='object'&&rec.done?'<div class="meta">'+esc(rec.staff||'')+' · '+esc(rec.time||'')+'</div>':'';
    return '<label class="check"><input type="checkbox" data-check="'+key+':'+item.id+'" '+(isDone?'checked':'')+'><span>'+esc(item[state.lang]||item.en)+meta+'</span></label>';
  }).join('')+'</section>';
}
function viewChecks(){
  return '<section class="card"><h1>✅ '+t().checks+'</h1><label>'+t().who+'</label><select id="check-staff">'+staffOptions(currentStaff)+'</select></section>'+
  checkSection('opening','🌅 '+t().opening)+checkSection('cleaning','🧼 '+t().cleaning)+checkSection('closing','🌙 '+t().closing)+
  '<p class="disclaimer">'+t().disclaimer+'</p>';
}
function matrixTable(){
  var head=C.ALLERGENS.map(function(a){return '<th title="'+esc(a[state.lang]||a.en)+'">'+a.icon+'<br><small>'+esc(a[state.lang]||a.en)+'</small></th>';}).join('');
  var rows=state.dishes.map(function(d){
    return '<tr><td><b>'+esc(d.name)+'</b><br><span class="muted">'+esc(d.price)+'</span></td>'+
    C.ALLERGENS.map(function(a){return '<td>'+(d.allergens.indexOf(a.id)>=0?'●':'·')+'</td>';}).join('')+
    '<td class="no-print"><button class="btn secondary small" data-del-dish="'+d.id+'">🗑️</button></td></tr>';
  }).join('');
  return '<div class="scroll"><table class="matrix-table"><tr><th>'+t().dishName+'</th>'+head+'<th class="no-print"></th></tr>'+rows+'</table></div>';
}
function viewDishes(){
  if(!labelCfg.dishId&&state.dishes.length)labelCfg.dishId=state.dishes[0].id;
  var dish=state.dishes.filter(function(d){return d.id===labelCfg.dishId;})[0]||state.dishes[0];
  var labels='';
  if(dish){
    var one='<div class="foodlabel"><div class="big">'+esc(dish.name)+'</div><div class="muted">'+esc(state.profile.name)+'</div>'+
    '<div>'+pills(dish.allergens)+'</div><p><small>'+t().prepared+': '+esc(labelCfg.prep)+' · <b>'+t().useBy+': '+C.useByDate(labelCfg.prep,labelCfg.days)+'</b><br>'+esc(labelCfg.storage)+'</small></p></div>';
    for(var i=0;i<Math.min(24,Math.max(1,Number(labelCfg.copies)||1));i++)labels+=one;
  }
  return '<section class="card no-print"><h1>🍽️ '+t().dishes+'</h1><div class="grid2"><div><label>'+t().dishName+'</label><input id="d-name" value="'+esc(draftDish.name)+'" placeholder="e.g. Lentil soup"></div>'+
  '<div><label>'+t().price+'</label><input id="d-price" value="'+esc(draftDish.price)+'" placeholder="₪38"></div></div>'+
  '<label>'+t().desc+'</label><input id="d-desc" value="'+esc(draftDish.desc)+'"><label>'+t().allergens+'</label><div>'+
  C.ALLERGENS.map(function(a){return '<button type="button" class="pill '+(newAllergens.indexOf(a.id)>=0?'on':'')+'" data-new-allergen="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+
  '</div><p><button class="btn" id="add-dish">➕ '+t().addDish+'</button></p></section>'+
  '<section class="card"><div class="row no-print" style="justify-content:space-between"><h2>'+t().matrix+'</h2><button class="btn secondary small" id="print-matrix">🖨️ '+t().printMatrix+'</button></div>'+
  '<div class="print-only"><h2>'+esc(state.profile.name)+' — '+t().matrix+' · '+todayStr()+'</h2></div>'+matrixTable()+'<p class="muted">● = '+t().contains+'</p></section>'+
  '<section class="card"><h2>🏷️ '+t().labels+'</h2><div class="grid2 no-print"><div><label>'+t().labelDish+'</label><select id="label-dish">'+
  state.dishes.map(function(d){return '<option value="'+d.id+'"'+(dish&&d.id===dish.id?' selected':'')+'>'+esc(d.name)+'</option>';}).join('')+'</select></div>'+
  '<div><label>'+t().prepDate+'</label><input id="label-prep" type="date" value="'+esc(labelCfg.prep)+'"></div>'+
  '<div><label>'+t().useByDays+'</label><input id="label-days" type="number" min="0" max="30" value="'+labelCfg.days+'"></div>'+
  '<div><label>'+t().copies+'</label><input id="label-copies" type="number" min="1" max="24" value="'+labelCfg.copies+'"></div></div>'+
  '<label class="no-print">'+t().storage+'</label><input class="no-print" id="label-storage" value="'+esc(labelCfg.storage)+'">'+
  '<p class="no-print"><button class="btn secondary" onclick="window.print()">🖨️ '+t().printLabels+'</button></p><div class="labelgrid">'+labels+'</div></section>';
}
function menuLink(){
  var menu={business:state.profile.name,address:state.profile.address,dishes:state.dishes};
  return location.origin+location.pathname+'#menu='+C.encodeMenu(menu);
}
function dishListHtml(dishes){
  return dishes.map(function(d){
    return '<div class="menu-dish"><div><b>'+esc(d.name)+'</b>'+(d.desc?'<div class="muted">'+esc(d.desc)+'</div>':'')+'<div>'+pills(d.allergens)+'</div></div><div class="price">'+esc(d.price)+'</div></div>';
  }).join('');
}
function viewMenu(){
  var shown=C.filterDishes(state.dishes,avoid);
  return '<section class="card tent"><h1>📱 '+t().qrTitle+'</h1><p class="muted no-print">'+t().qrSub+'</p>'+
  '<h2>'+esc(state.profile.name)+'</h2><canvas id="qr" width="260" height="260"></canvas><p><b>'+t().scanMe+'</b></p>'+
  '<div class="no-print"><label>Link</label><input id="menu-link" readonly value="'+esc(menuLink())+'">'+
  '<p class="row" style="justify-content:center"><button class="btn" id="copy-link">🔗 '+t().copy+'</button>'+
  (navigator.share?'<button class="btn secondary" id="share-link">📤 '+t().share+'</button>':'')+
  '<button class="btn secondary" onclick="window.print()">🖨️ '+t().print+'</button></p></div></section>'+
  '<section class="card"><h2>'+t().customerMenu+'</h2><p>'+t().avoid+'</p><div>'+
  C.ALLERGENS.map(function(a){return '<button class="pill '+(avoid.indexOf(a.id)>=0?'on':'')+'" data-avoid="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+
  '</div>'+dishListHtml(shown)+'<p class="disclaimer">'+t().disclaimer+'</p></section>';
}
function viewCustomer(menu){
  var shown=C.filterDishes(menu.dishes,avoid);
  return '<section class="card hero"><h1>🍽️ '+esc(menu.business||t().customerMenu)+'</h1>'+(menu.address?'<p class="muted">'+esc(menu.address)+'</p>':'')+'<h2>'+t().customerMenu+'</h2></section>'+
  '<section class="card"><p><b>'+t().avoid+'</b></p><div>'+
  C.ALLERGENS.map(function(a){return '<button class="pill '+(avoid.indexOf(a.id)>=0?'on':'')+'" data-avoid="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+
  '</div>'+dishListHtml(shown)+'<p class="disclaimer">'+t().disclaimer+'</p><p><a href="'+location.pathname+'">'+t().back+'</a></p></section>';
}
function profileForm(prefix){
  var p=state.profile;
  return '<div class="grid2"><div><label>'+t().bizName+'</label><input id="'+prefix+'-name" value="'+esc(p.name)+'"></div>'+
  '<div><label>'+t().logoText+'</label><input id="'+prefix+'-logo" value="'+esc(p.logoText)+'" maxlength="3"></div>'+
  '<div><label>'+t().address+'</label><input id="'+prefix+'-address" value="'+esc(p.address)+'"></div>'+
  '<div><label>'+t().phone+'</label><input id="'+prefix+'-phone" value="'+esc(p.phone)+'" inputmode="tel"></div>'+
  '<div><label>'+t().owner+'</label><input id="'+prefix+'-owner" value="'+esc(p.owner)+'"></div>'+
  '<div><label>'+t().staffList+'</label><input id="'+prefix+'-staff" value="'+esc(state.staff.join(', '))+'" placeholder="RJ, AM"></div></div>';
}
function readProfile(prefix){
  state.profile.name=document.getElementById(prefix+'-name').value.trim();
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
  return '<section class="card"><h1>📊 '+t().weekly+'</h1><div class="kpis">'+
  '<div class="kpi"><div class="n">'+w.totalLogs+'</div><div class="l">'+t().weekLogs+'</div></div>'+
  '<div class="kpi '+(w.compliance>=90?'good':'warn')+'"><div class="n">'+w.compliance+'%</div><div class="l">'+t().compliance+'</div></div>'+
  '<div class="kpi"><div class="n">'+w.avgChecksPercent+'%</div><div class="l">'+t().weekChecks+'</div></div>'+
  '<div class="kpi '+(w.openAlerts?'bad':'good')+'"><div class="n">'+w.openAlerts+'</div><div class="l">'+t().kpiAlerts+'</div></div></div>'+
  '<div class="scroll"><table><tr><th>'+t().day+'</th><th>'+t().logs+'</th><th>'+t().alerts+'</th><th>'+t().compliance+'</th><th>'+t().checksCol+'</th></tr>'+
  w.days.map(function(d){return '<tr><td>'+d.date+'</td><td>'+d.logs+'</td><td>'+d.outOfRange+'</td><td>'+d.compliance+'%</td><td>'+d.checksDone+'/'+d.checksTotal+' ('+d.checksPercent+'%)</td></tr>';}).join('')+'</table></div></section>'+
  '<section class="card"><h2>🗂️ '+t().exportTitle+'</h2><p class="muted">'+t().exportSub+'</p>'+
  '<p class="muted">'+t().lastBackup+': '+esc(state.settings.lastBackup||t().never)+'</p>'+
  '<p class="row no-print"><button class="btn" onclick="window.print()">🖨️ '+t().printPack+'</button><button class="btn secondary" id="download">⬇️ '+t().download+'</button></p>'+
  '<label class="no-print">'+t().import+'</label><input class="no-print" type="file" id="import" accept="application/json">'+
  '<div class="print-only"><h2>'+esc(state.profile.name)+' — '+t().exportTitle+' · '+day+'</h2></div>'+
  '<p>'+s.total+' '+t().logs+' · '+s.compliance+'% '+t().compliance+' · '+t().checks+': '+checks.overall.done+'/'+checks.overall.total+'</p>'+
  '<h3>'+t().matrix+'</h3>'+matrixTable()+
  '<h3>'+t().history+'</h3><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().equipment+'</th><th>°C</th><th>'+t().staff+'</th><th>'+t().status+'</th></tr>'+
  state.temps.slice().reverse().slice(0,80).map(function(l){var ok=C.logOk(l,eqById());return '<tr><td>'+esc(l.date)+' '+esc(l.time||'')+'</td><td>'+esc(l.unit)+'</td><td>'+esc(l.value)+'°C</td><td>'+esc(l.staff||'')+'</td><td class="'+(ok?'ok':'bad')+'">'+(ok?'✓':(l.status==='resolved'?t().resolved:t().open))+'</td></tr>';}).join('')+'</table></div>'+
  '<p class="disclaimer">'+t().disclaimer+'</p></section>'+
  '<section class="card no-print"><h2>⚙️ '+t().profile+'</h2>'+profileForm('p')+'<p><button class="btn" id="save-profile">💾 '+t().save+'</button></p>'+
  '<h3>🧊 '+t().equipment+'</h3>'+equipmentEditor()+'<p class="row"><button class="btn secondary" id="add-eq">➕ '+t().addEquipment+'</button><button class="btn" id="save-eq">💾 '+t().save+'</button></p>'+
  '<h3>'+t().mode+': '+(state.mode==='demo'?t().demoMode:t().myBusiness)+'</h3>'+
  '<p class="row"><button class="btn secondary" id="reset-demo">'+t().resetDemo+'</button><button class="btn warn" id="start-fresh">'+t().startFresh+'</button></p></section>'+
  '<section class="card no-print"><h2>🍽️ '+t().about+'</h2><p>'+esc(t().tag)+'</p>'+creditHtml()+'</section>';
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
  document.querySelectorAll('[data-lang]').forEach(function(b){b.onclick=function(){state.lang=b.dataset.lang;save(true);render();};});
  document.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){tab=b.dataset.tab;setupMode=false;render();window.scrollTo(0,0);};});
  document.querySelectorAll('[data-goto]').forEach(function(b){b.onclick=function(){tab=b.dataset.goto;render();window.scrollTo(0,0);};});
  var sm=document.getElementById('start-mine');
  if(sm)sm.onclick=function(){var lang=state.lang;state=blank(lang);setupMode=true;save(true);render();window.scrollTo(0,0);};
  document.querySelectorAll('[data-resolve]').forEach(function(b){b.onclick=function(){
    state.temps.forEach(function(l){if(l.id===b.dataset.resolve)l.status='resolved';});save();render();};});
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
      action:e.ok?'':(actionEl?actionEl.value:''),status:e.ok?'ok':'open'});
    currentStaff=document.getElementById('t-staff').value;
    save();render();
    setTimeout(function(){var f=document.getElementById('temp-feedback');if(f)f.innerHTML='<p class="'+(e.ok?'ok':'bad')+'">'+(e.ok?'✓ '+t().inRange:'⚠️ '+t().out)+'</p>';},30);
  };
  document.querySelectorAll('[data-del-temp]').forEach(function(b){b.onclick=function(){state.temps=state.temps.filter(function(l){return l.id!==b.dataset.delTemp;});save();render();};});
  var cs=document.getElementById('check-staff');
  if(cs)cs.onchange=function(){currentStaff=cs.value;};
  document.querySelectorAll('[data-check]').forEach(function(cb){cb.onchange=function(){
    var p=cb.dataset.check.split(':');var day=todayStr();
    state.checks[day]=state.checks[day]||{};state.checks[day][p[0]]=state.checks[day][p[0]]||{};
    state.checks[day][p[0]][p[1]]=cb.checked?{done:true,staff:currentStaff,time:nowTime()}:{done:false};
    save();render();};});
  var dn=document.getElementById('d-name'),dp=document.getElementById('d-price'),dd=document.getElementById('d-desc');
  if(dn)dn.oninput=function(){draftDish.name=dn.value;};
  if(dp)dp.oninput=function(){draftDish.price=dp.value;};
  if(dd)dd.oninput=function(){draftDish.desc=dd.value;};
  document.querySelectorAll('[data-new-allergen]').forEach(function(b){b.onclick=function(){
    if(dn)draftDish.name=dn.value;if(dp)draftDish.price=dp.value;if(dd)draftDish.desc=dd.value;
    var id=b.dataset.newAllergen;var i=newAllergens.indexOf(id);
    if(i>=0)newAllergens.splice(i,1);else newAllergens.push(id);render();};});
  var addD=document.getElementById('add-dish');
  if(addD)addD.onclick=function(){
    var name=dn.value.trim();if(!name){toast(t().dishName+'?');dn.focus();return;}
    state.dishes.push({id:uid(),name:name,price:dp.value,desc:dd.value,allergens:newAllergens.slice()});
    newAllergens=[];draftDish={name:'',price:'',desc:''};save();render();};
  document.querySelectorAll('[data-del-dish]').forEach(function(b){b.onclick=function(){state.dishes=state.dishes.filter(function(d){return d.id!==b.dataset.delDish;});save();render();};});
  var pm=document.getElementById('print-matrix');
  if(pm)pm.onclick=function(){window.print();};
  [['label-dish','dishId'],['label-prep','prep'],['label-days','days'],['label-copies','copies'],['label-storage','storage']].forEach(function(pair){
    var el=document.getElementById(pair[0]);
    if(el)el.onchange=function(){labelCfg[pair[1]]=el.value;render();};
  });
  document.querySelectorAll('[data-avoid]').forEach(function(b){b.onclick=function(){
    var id=b.dataset.avoid;var i=avoid.indexOf(id);
    if(i>=0)avoid.splice(i,1);else avoid.push(id);render();};});
  var copy=document.getElementById('copy-link');
  if(copy)copy.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(menuLink());toast(t().copied);};
  var share=document.getElementById('share-link');
  if(share)share.onclick=function(){navigator.share({title:state.profile.name,text:t().customerMenu,url:menuLink()}).catch(function(){});};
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
  if(aeq)aeq.onclick=function(){readEquipment();state.equipment.push({id:uid(),name:'New fridge',type:'fridge',min:0,max:5,location:'',active:true});save(true);render();};
  document.querySelectorAll('[data-del-eq]').forEach(function(b){b.onclick=function(){readEquipment();state.equipment.splice(Number(b.dataset.delEq),1);save(true);render();};});
  var rd=document.getElementById('reset-demo');
  if(rd)rd.onclick=function(){var lang=state.lang;state=sample();state.lang=lang;save();tab='home';render();};
  var sf=document.getElementById('start-fresh');
  if(sf)sf.onclick=function(){if(confirm(t().confirmFresh)){var lang=state.lang;state=blank(lang);setupMode=true;save(true);render();window.scrollTo(0,0);}};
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
    if(app)app.innerHTML='<section class="card"><h1>🍽️ SafePlate</h1><p>Something went wrong loading your records. Your saved data is still on this phone.</p><p><button class="btn" onclick="location.replace(location.pathname+\'?fresh=\'+Date.now())">Reload SafePlate</button></p></section>';
  }
}
function renderInner(){
  document.documentElement.lang=state.lang;
  document.documentElement.dir=(state.lang==='en')?'ltr':'rtl';
  var hash=location.hash.match(/menu=([A-Za-z0-9_-]+)/);
  var menu=hash?C.decodeMenu(hash[1]):null;
  renderChrome(!!menu);
  var app=document.getElementById('app');
  if(menu){app.innerHTML=viewCustomer(menu);bind();return;}
  if(setupMode){app.innerHTML=viewSetup();bind();return;}
  app.innerHTML=tab==='home'?viewHome():tab==='temps'?viewTemps():tab==='checks'?viewChecks():tab==='dishes'?viewDishes():tab==='menu'?viewMenu():viewMore();
  bind();
}
window.addEventListener('hashchange',render);
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){
  var hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(!hadController)return;
    try{if(sessionStorage.getItem('sp-sw-reloaded'))return;sessionStorage.setItem('sp-sw-reloaded','1');}catch(e){}
    location.reload();
  });
  navigator.serviceWorker.register('sw.js?v=4').then(function(reg){if(reg.update)reg.update();}).catch(function(){});
}
render();
})();
