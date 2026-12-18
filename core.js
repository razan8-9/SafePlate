// SafePlate core logic — pure functions, testable in Node and browser.
(function (root) {
  'use strict';
  var ALLERGENS = [
    {id:'gluten', icon:'🌾', en:'Gluten', ar:'الغلوتين', he:'גלוטן'},
    {id:'crustaceans', icon:'🦐', en:'Crustaceans', ar:'القشريات', he:'סרטנים'},
    {id:'eggs', icon:'🥚', en:'Eggs', ar:'البيض', he:'ביצים'},
    {id:'fish', icon:'🐟', en:'Fish', ar:'السمك', he:'דגים'},
    {id:'peanuts', icon:'🥜', en:'Peanuts', ar:'الفول السوداني', he:'בוטנים'},
    {id:'soy', icon:'🫘', en:'Soy', ar:'الصويا', he:'סויה'},
    {id:'milk', icon:'🥛', en:'Milk', ar:'الحليب', he:'חלב'},
    {id:'nuts', icon:'🌰', en:'Tree nuts', ar:'المكسرات', he:'אגוזים'},
    {id:'celery', icon:'🥬', en:'Celery', ar:'الكرفس', he:'סלרי'},
    {id:'mustard', icon:'🟡', en:'Mustard', ar:'الخردل', he:'חרדל'},
    {id:'sesame', icon:'⚪', en:'Sesame', ar:'السمسم', he:'שומשום'},
    {id:'sulphites', icon:'🍷', en:'Sulphites', ar:'الكبريتيت', he:'סולפיטים'},
    {id:'lupin', icon:'🌼', en:'Lupin', ar:'الترمس', he:'תורמוס'},
    {id:'molluscs', icon:'🦪', en:'Molluscs', ar:'الرخويات', he:'רכיכות'}
  ];
  var TEMP_RULES = {
    fridge: {min:0, max:5, label:'Fridge 0–5°C'},
    freezer: {min:-30, max:-18, label:'Freezer ≤ −18°C'},
    hot: {min:60, max:100, label:'Hot holding ≥ 60°C'},
    coldDisplay: {min:0, max:8, label:'Cold display 0–8°C'},
    custom: {min:0, max:5, label:'Custom range'}
  };
  var CHECKS = {
    opening: [
      {id:'hands', en:'Wash hands, clean uniform / apron', ar:'غسل اليدين، زي نظيف / مريول', he:'שטיפת ידיים, מדים נקיים / סינר'},
      {id:'temps', en:'Check fridge & freezer temperatures', ar:'فحص حرارة الثلاجات والمجمدات', he:'בדיקת טמפרטורת מקררים ומקפיאים'},
      {id:'dates', en:'Check use-by dates, discard expired food', ar:'فحص تواريخ الانتهاء والتخلص من المنتهي', he:'בדיקת תאריכי תפוגה וסילוק פג תוקף'},
      {id:'surfaces', en:'Sanitize work surfaces', ar:'تعقيم أسطح العمل', he:'חיטוי משטחי עבודה'},
      {id:'pests', en:'Check pest signs, doors & windows closed', ar:'فحص علامات الآفات وإغلاق الأبواب والنوافذ', he:'בדיקת סימני מזיקים, דלתות וחלונות סגורים'}
    ],
    cleaning: [
      {id:'boards', en:'Boards & knives washed and sanitized', ar:'غسل وتعقيم الألواح والسكاكين', he:'שטיפה וחיטוי קרשים וסכינים'},
      {id:'fridge-shelves', en:'Fridge shelves wiped, spills cleaned', ar:'مسح رفوف الثلاجة وتنظيف الانسكابات', he:'ניגוב מדפי מקרר וניקוי נזילות'},
      {id:'floor', en:'Floor swept and mopped', ar:'كنس ومسح الأرضية', he:'טאטוא ושטיפת רצפה'},
      {id:'toilets', en:'Toilets cleaned and stocked', ar:'تنظيف المراحيض وتجهيزها', he:'ניקיון שירותים וחידוש מלאי'},
      {id:'hood', en:'Grease / hood area wiped', ar:'مسح منطقة الدهون والشفاط', he:'ניגוב אזור שומן וקולט אדים'}
    ],
    closing: [
      {id:'leftovers', en:'Leftovers cooled, labeled and dated', ar:'تبريد البقايا ووضع ملصق وتاريخ', he:'קירור שאריות, תיוג ותאריך'},
      {id:'sanitize', en:'Clean & sanitize surfaces and boards', ar:'تنظيف وتعقيم الأسطح والألواح', he:'ניקוי וחיטוי משטחים וקרשים'},
      {id:'bins', en:'Bins emptied, liners replaced', ar:'تفريغ السلال وتبديل الأكياس', he:'ריקון פחים והחלפת שקיות'},
      {id:'final-temps', en:'Final fridge & freezer temperature check', ar:'فحص أخير لحرارة الثلاجات والمجمدات', he:'בדיקת טמפרטורה אחרונה למקררים ומקפיאים'},
      {id:'lockup', en:'Lights / gas / water off, doors locked', ar:'إطفاء الأضواء والغاز والماء وقفل الأبواب', he:'כיבוי אורות / גז / מים ונעילת דלתות'}
    ]
  };
  function evaluateRange(min, max, value) {
    var v = Number(value);
    if (!isFinite(v)) return {ok:false, status:'invalid'};
    if (v < min) return {ok:false, status:'too-cold'};
    if (v > max) return {ok:false, status:'too-warm'};
    return {ok:true, status:'in-range'};
  }
  function evaluateTemp(type, value, equipment) {
    if (equipment && isFinite(equipment.min) && isFinite(equipment.max)) {
      var r = evaluateRange(Number(equipment.min), Number(equipment.max), value);
      r.rule = {min:Number(equipment.min), max:Number(equipment.max), label:equipment.min+'–'+equipment.max+'°C'};
      return r;
    }
    var rule = TEMP_RULES[type];
    if (!rule) return {ok:false, status:'unknown-type'};
    var res = evaluateRange(rule.min, rule.max, value);
    res.rule = rule;
    return res;
  }
  function logOk(log, equipmentById) {
    var eq = equipmentById && log.equipmentId ? equipmentById[log.equipmentId] : null;
    if (eq) return evaluateTemp(eq.type, log.value, eq).ok;
    if (isFinite(log.min) && isFinite(log.max)) return evaluateRange(Number(log.min), Number(log.max), log.value).ok;
    return evaluateTemp(log.type, log.value).ok;
  }
  function validAllergens(list) {
    var ids = {}; ALLERGENS.forEach(function(a){ids[a.id]=1;});
    return (list||[]).filter(function(x){return ids[x];});
  }
  function dishSummary(dish) {
    var a = validAllergens(dish && dish.allergens);
    return {name:(dish&&dish.name)||'', allergenCount:a.length, allergens:a, freeFrom:ALLERGENS.map(function(x){return x.id;}).filter(function(id){return a.indexOf(id)<0;})};
  }
  function filterDishes(dishes, avoid) {
    var bad = validAllergens(avoid);
    return (dishes||[]).filter(function(d){ return !validAllergens(d.allergens).some(function(a){return bad.indexOf(a)>=0;}); });
  }
  // done may be {itemId:true} (v2), {itemText:true} (v1) or {itemId:{done:true}}
  function isDone(done, item) {
    if (!done) return false;
    var v = done[item.id];
    if (v === undefined) v = done[item.en];
    if (v && typeof v === 'object') return !!v.done;
    return !!v;
  }
  function checklistProgress(items, done) {
    var list = (items||[]).map(function(i){ return typeof i === 'string' ? {id:i, en:i} : i; });
    var count = list.filter(function(i){ return isDone(done, i); }).length;
    return {done:count, total:list.length, percent:list.length?Math.round(count/list.length*100):100, complete:list.length>0&&count===list.length};
  }
  function dayChecks(checks, date) {
    var day = (checks && checks[date]) || {};
    var out = {}, done = 0, total = 0;
    Object.keys(CHECKS).forEach(function(k){
      out[k] = checklistProgress(CHECKS[k], day[k] || {});
      done += out[k].done; total += out[k].total;
    });
    out.overall = {done:done, total:total, percent:total?Math.round(done/total*100):100};
    return out;
  }
  function encodeMenu(menu) {
    var json = JSON.stringify(menu);
    var b64;
    if (typeof Buffer !== 'undefined') b64 = Buffer.from(json,'utf8').toString('base64');
    else b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  function decodeMenu(code) {
    try {
      var b64 = String(code).replace(/-/g,'+').replace(/_/g,'/');
      while (b64.length%4) b64+='=';
      var json;
      if (typeof Buffer !== 'undefined') json = Buffer.from(b64,'base64').toString('utf8');
      else json = decodeURIComponent(escape(atob(b64)));
      var obj = JSON.parse(json);
      if (!obj || !Array.isArray(obj.dishes)) return null;
      obj.business = String(obj.business || '');
      obj.address = String(obj.address || '');
      obj.dishes = obj.dishes.map(function(d){return {name:String(d.name||''), price:d.price||'', desc:String(d.desc||''), allergens:validAllergens(d.allergens)};});
      return obj;
    } catch(e){ return null; }
  }
  function tempStats(logs, equipmentById) {
    var total=(logs||[]).length;
    var out=(logs||[]).filter(function(l){return !logOk(l, equipmentById);}).length;
    return {total:total, outOfRange:out, inRange:total-out, compliance: total?Math.round((total-out)/total*100):100};
  }
  function addDays(dateStr, days) {
    var d = new Date(dateStr + 'T12:00:00');
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0,10);
  }
  function lastNDates(today, n) {
    var out = [];
    for (var i = n - 1; i >= 0; i--) out.push(addDays(today, -i));
    return out;
  }
  function equipmentById(equipment) {
    var map = {};
    (equipment||[]).forEach(function(e){ map[e.id] = e; });
    return map;
  }
  // Dashboard: today's temps per equipment, checklist %, open alerts, overdue items
  function dashboard(state, today) {
    var eq = (state.equipment||[]).filter(function(e){ return e.active !== false; });
    var byId = equipmentById(state.equipment);
    var todays = (state.temps||[]).filter(function(l){ return l.date === today; });
    var loggedIds = {};
    todays.forEach(function(l){ if (l.equipmentId) loggedIds[l.equipmentId] = true; });
    var missing = eq.filter(function(e){ return !loggedIds[e.id]; });
    var openAlerts = (state.temps||[]).filter(function(l){ return !logOk(l, byId) && l.status !== 'resolved'; });
    var checks = dayChecks(state.checks, today);
    var week = weeklyReport(state, today);
    return {
      equipmentTotal: eq.length,
      equipmentLogged: eq.length - missing.length,
      missingEquipment: missing,
      tempsToday: todays.length,
      alertsToday: todays.filter(function(l){ return !logOk(l, byId); }).length,
      openAlerts: openAlerts,
      checks: checks,
      weekCompliance: week.compliance,
      overdue: missing.length + (checks.overall.percent < 100 ? 1 : 0)
    };
  }
  function weeklyReport(state, today) {
    var byId = equipmentById(state.equipment);
    var dates = lastNDates(today, 7);
    var days = dates.map(function(date){
      var logs = (state.temps||[]).filter(function(l){ return l.date === date; });
      var stats = tempStats(logs, byId);
      var checks = dayChecks(state.checks, date).overall;
      return {date:date, logs:stats.total, outOfRange:stats.outOfRange, compliance:stats.compliance, checksPercent:checks.percent, checksDone:checks.done, checksTotal:checks.total};
    });
    var allLogs = (state.temps||[]).filter(function(l){ return dates.indexOf(l.date) >= 0; });
    var stats = tempStats(allLogs, byId);
    var checkDays = days.filter(function(d){ return d.checksDone > 0; });
    return {
      days: days,
      totalLogs: stats.total,
      outOfRange: stats.outOfRange,
      compliance: stats.compliance,
      avgChecksPercent: checkDays.length ? Math.round(checkDays.reduce(function(s,d){return s+d.checksPercent;},0)/checkDays.length) : 0,
      openAlerts: (state.temps||[]).filter(function(l){ return !logOk(l, byId) && l.status !== 'resolved'; }).length
    };
  }
  function useByDate(prepDate, days) { return addDays(prepDate, Number(days) || 0); }
  function backupDue(lastBackup, today, everyDays) {
    if (!lastBackup) return true;
    return addDays(lastBackup, everyDays || 7) <= today;
  }

  function daysBetween(a,b){return Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000);}
  function complianceTrend(state,today,n){
    var byId=equipmentById(state.equipment);
    return lastNDates(today,n||14).map(function(date){
      var logs=(state.temps||[]).filter(function(l){return l.date===date;});
      var st=tempStats(logs,byId);
      var ch=dayChecks(state.checks,date).overall;
      return {date:date,logs:st.total,compliance:logs.length?st.compliance:null,checksPercent:ch.percent,checksDone:ch.done};
    });
  }
  function sparkline(state,equipmentId,n){
    return (state.temps||[]).filter(function(l){return l.equipmentId===equipmentId;})
      .slice(-(n||12)).map(function(l){return {date:l.date,time:l.time||'',value:Number(l.value)};})
      .filter(function(x){return isFinite(x.value);});
  }
  // Gentle streak: consecutive days (ending today, or yesterday if today is
  // still in progress) with every checklist item done. Never negative.
  function checkStreak(checks,today){
    var streak=0, cursor=today;
    if(dayChecks(checks,cursor).overall.percent<100) cursor=addDays(cursor,-1);
    while(dayChecks(checks,cursor).overall.percent===100 && dayChecks(checks,cursor).overall.done>0){
      streak++; cursor=addDays(cursor,-1); if(streak>365)break;
    }
    return streak;
  }
  function points(state){
    var checkPoints=0;
    Object.keys(state.checks||{}).forEach(function(d){checkPoints+=dayChecks(state.checks,d).overall.done;});
    var byId=equipmentById(state.equipment);
    var okLogs=(state.temps||[]).filter(function(l){return logOk(l,byId);}).length;
    var gamePoints=(state.game&&isFinite(state.game.points))?Number(state.game.points):0;
    var total=checkPoints*2+okLogs*3+gamePoints;
    var level=total>=300?5:total>=180?4:total>=90?3:total>=35?2:1;
    return {points:total,level:level,checkPoints:checkPoints,okLogs:okLogs,gamePoints:gamePoints,nextLevelAt:level>=5?null:[35,90,180,300][level-1]};
  }
  function expiryStatus(item,today){
    var useBy=addDays(item.opened,Number(item.days)||0);
    var left=daysBetween(today,useBy);
    var status=item.used?'used':left<0?'expired':left===0?'today':left<=2?'soon':'ok';
    return {useBy:useBy,daysLeft:left,status:status};
  }
  function expiryAlerts(items,today){
    return (items||[]).map(function(it){var e=expiryStatus(it,today);e.item=it;return e;})
      .filter(function(e){return e.status==='expired'||e.status==='today'||e.status==='soon';})
      .sort(function(a,b){return a.daysLeft-b.daysLeft;});
  }
  function nextDue(entry,today){
    if(!entry||!entry.everyDays)return null;
    var due=addDays(entry.date,Number(entry.everyDays)||0);
    return {due:due,daysLeft:daysBetween(today,due),overdue:daysBetween(today,due)<0};
  }
  function searchDishes(dishes,query){
    var q=String(query||'').trim().toLowerCase();
    if(!q)return (dishes||[]).slice();
    return (dishes||[]).filter(function(d){
      return (d.name+' '+(d.desc||'')+' '+(d.price||'')).toLowerCase().indexOf(q)>=0;
    });
  }
  var TIPS=[
    {en:'Cool cooked food fast: shallow trays, fridge within 2 hours.',ar:'برّد الطعام المطبوخ بسرعة: صواني ضحلة، إلى الثلاجة خلال ساعتين.',he:'קררו מזון מבושל מהר: מגשים רדודים, למקרר תוך שעתיים.'},
    {en:'Raw meat below ready-to-eat food — always. Drips carry bacteria down.',ar:'اللحم النيئ تحت الطعام الجاهز للأكل — دائمًا. القطرات تنقل البكتيريا لأسفل.',he:'בשר נא מתחת למזון מוכן לאכילה — תמיד. טפטופים מעבירים חיידקים למטה.'},
    {en:'The danger zone is 5–60°C. Keep cold food cold and hot food hot.',ar:'منطقة الخطر ٥–٦٠°C. أبقِ البارد باردًا والساخن ساخنًا.',he:'אזור הסכנה הוא 5–60°C. שמרו קר קר וחם חם.'},
    {en:'Label everything opened: name, date opened, use-by. Future you says thanks.',ar:'ضع ملصقًا على كل ما يُفتح: الاسم وتاريخ الفتح والانتهاء.',he:'תייגו כל דבר שנפתח: שם, תאריך פתיחה, תפוגה.'},
    {en:'Wash hands 20 seconds after touching money, phones or bins.',ar:'اغسل يديك ٢٠ ثانية بعد لمس النقود أو الهاتف أو السلال.',he:'שטפו ידיים 20 שניות אחרי נגיעה בכסף, טלפון או פח.'},
    {en:'First in, first out: new stock behind old stock, every delivery.',ar:'الأول يدخل يخرج أولًا: الجديد خلف القديم في كل توصيلة.',he:'ראשון נכנס ראשון יוצא: מלאי חדש מאחורי הישן בכל משלוח.'},
    {en:'Reheat leftovers to at least 75°C, once only.',ar:'أعد تسخين البقايا إلى ٧٥°C على الأقل، مرة واحدة فقط.',he:'חממו שאריות ל-75°C לפחות, פעם אחת בלבד.'}
  ];
  function tipOfDay(today){
    var d=new Date(today+'T12:00:00');
    var start=new Date(d.getFullYear(),0,0);
    var idx=Math.floor((d-start)/86400000)%TIPS.length;
    return TIPS[idx];
  }

  // ---- v7 fun layer: badges, daily challenge, training games (pure) ----
  var BADGES=[
    {id:'first-log',icon:'🌡️',en:'First Log',ar:'أول سجل',he:'רישום ראשון',hint:{en:'Log 1 temperature',ar:'سجّل حرارة واحدة',he:'רשמו טמפרטורה אחת'}},
    {id:'temp-pro',icon:'🧊',en:'Temp Pro',ar:'محترف الحرارة',he:'מקצוען טמפרטורה',hint:{en:'10 in-range logs',ar:'١٠ سجلات ضمن النطاق',he:'10 רישומים בתחום'}},
    {id:'checklist-hero',icon:'✅',en:'Checklist Hero',ar:'بطل الفحوصات',he:'גיבור הבדיקות',hint:{en:'Finish a full checklist day',ar:'أنهِ يوم فحوصات كاملًا',he:'השלימו יום בדיקות מלא'}},
    {id:'streak-3',icon:'🔥',en:'On Fire',ar:'مشتعل',he:'בוער',hint:{en:'3-day streak',ar:'سلسلة ٣ أيام',he:'רצף 3 ימים'}},
    {id:'allergen-ace',icon:'🥜',en:'Allergen Ace',ar:'خبير الحساسية',he:'אלוף אלרגנים',hint:{en:'Win Allergen Match',ar:'افُز بلعبة الحساسية',he:'נצחו במשחק האלרגנים'}},
    {id:'hazard-hunter',icon:'🔎',en:'Hazard Hunter',ar:'صياد المخاطر',he:'צייד סכנות',hint:{en:'Win Spot the Hazard',ar:'افُز بصيد المخاطر',he:'נצחו בציד הסכנות'}},
    {id:'quiz-whiz',icon:'🧠',en:'Quiz Whiz',ar:'عبقري الأسئلة',he:'אלוף החידון',hint:{en:'Win Temperature Quiz',ar:'افُز بمسابقة الحرارة',he:'נצחו בחידון הטמפרטורה'}},
    {id:'star-100',icon:'⭐',en:'100-Point Star',ar:'نجم ١٠٠ نقطة',he:'כוכב 100 נקודות',hint:{en:'Reach 100 points',ar:'اجمع ١٠٠ نقطة',he:'הגיעו ל-100 נקודות'}},
    {id:'menu-maker',icon:'📱',en:'Menu Maker',ar:'صانع القوائم',he:'יוצר תפריט',hint:{en:'Add 5 dishes',ar:'أضف ٥ أطباق',he:'הוסיפו 5 מנות'}},
    {id:'safety-star',icon:'🏆',en:'Food-Safety Star',ar:'نجم سلامة الغذاء',he:'כוכב בטיחות מזון',hint:{en:'Reach level 5',ar:'اصل للمستوى ٥',he:'הגיעו לרמה 5'}}
  ];
  function earnedBadges(state,today){
    state=state||{};var byId=equipmentById(state.equipment);
    var logs=(state.temps||[]).length;
    var okLogs=(state.temps||[]).filter(function(l){return logOk(l,byId);}).length;
    var pts=points(state);
    var g=state.game||{};var wins=g.wins||{};
    var fullDay=Object.keys(state.checks||{}).some(function(d){var o=dayChecks(state.checks,d).overall;return o.done>0&&o.percent===100;});
    var streak=today?checkStreak(state.checks||{},today):0;
    var has={'first-log':logs>=1,'temp-pro':okLogs>=10,'checklist-hero':fullDay,'streak-3':streak>=3,
      'allergen-ace':(wins.allergen||0)>=1,'hazard-hunter':(wins.hazard||0)>=1,'quiz-whiz':(wins.quiz||0)>=1,
      'star-100':pts.points>=100,'menu-maker':(state.dishes||[]).length>=5,'safety-star':pts.level>=5};
    return BADGES.map(function(b){var c={};Object.keys(b).forEach(function(k){c[k]=b[k];});c.earned=!!has[b.id];return c;});
  }
  var CHALLENGES=[
    {id:'log-all',icon:'🌡️',en:'Log every equipment temperature before noon',ar:'سجّل حرارة كل الأجهزة قبل الظهر',he:'רשמו טמפרטורה לכל המכשירים לפני הצהריים'},
    {id:'hands',icon:'🧼',en:'Team hand-wash check: 20 seconds, soap, together',ar:'فحص غسل أيدي الفريق: ٢٠ ثانية بالصابون معًا',he:'בדיקת שטיפת ידיים צוותית: 20 שניות עם סבון'},
    {id:'labels',icon:'🏷️',en:'Label 3 opened items with name + date',ar:'ضع ملصقًا على ٣ مواد مفتوحة مع الاسم والتاريخ',he:'תייגו 3 פריטים פתוחים עם שם ותאריך'},
    {id:'fifo',icon:'🔄',en:'FIFO sweep: move oldest stock to the front',ar:'جولة FIFO: انقل الأقدم إلى الأمام',he:'סבב FIFO: העבירו את הישן ביותר קדימה'},
    {id:'allergen-talk',icon:'🥜',en:'Ask a teammate: which dish has sesame?',ar:'اسأل زميلًا: أي طبق فيه سمسم؟',he:'שאלו חבר צוות: באיזו מנה יש שומשום?'},
    {id:'fridge-order',icon:'🧊',en:'Fridge order check: raw meat below ready food',ar:'فحص ترتيب الثلاجة: اللحم النيئ تحت الجاهز',he:'בדיקת סדר מקרר: בשר נא מתחת למוכן'},
    {id:'game',icon:'🎮',en:'Play one training game and beat your score',ar:'العب لعبة تدريب واحدة وتجاوز نتيجتك',he:'שחקו משחק הדרכה אחד ושברו את השיא'}
  ];
  function dailyChallenge(today){
    var d=new Date(today+'T12:00:00');var start=new Date(d.getFullYear(),0,0);
    return CHALLENGES[Math.floor((d-start)/86400000)%CHALLENGES.length];
  }
  function rng(seed){var x=(seed||1)>>>0||1;return function(){x=(x*1664525+1013904223)>>>0;return x/4294967296;};}
  function shuffled(list,seed){var r=rng(seed),a=(list||[]).slice();
    for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var tmp=a[i];a[i]=a[j];a[j]=tmp;}return a;}
  var GAME_DISHES=[
    {name:'Hummus + pita',allergens:['sesame','gluten']},{name:'Shakshuka',allergens:['eggs']},
    {name:'Grilled fish',allergens:['fish']},{name:'Cheese bourekas',allergens:['gluten','milk','eggs','sesame']},
    {name:'Almond cake',allergens:['nuts','eggs','milk']},{name:'Peanut noodles',allergens:['peanuts','gluten','soy']},
    {name:'Shrimp salad',allergens:['crustaceans']},{name:'Mustard potato salad',allergens:['mustard','eggs']}
  ];
  function allergenRound(seed,dishes){
    var pool=(dishes&&dishes.filter(function(d){return validAllergens(d.allergens).length;}))||[];
    if(pool.length<3)pool=GAME_DISHES;
    var r=rng(seed);var dish=pool[Math.floor(r()*pool.length)];
    var correct=validAllergens(dish.allergens)[0];
    var others=shuffled(ALLERGENS.map(function(a){return a.id;}).filter(function(id){return validAllergens(dish.allergens).indexOf(id)<0;}),seed+7).slice(0,3);
    return {dish:dish.name,correct:correct,options:shuffled([correct].concat(others),seed+13)};
  }
  var TEMP_QUIZ=[
    {type:'fridge',value:3.5},{type:'fridge',value:8},{type:'freezer',value:-20},{type:'freezer',value:-10},
    {type:'hot',value:68},{type:'hot',value:45},{type:'coldDisplay',value:6},{type:'coldDisplay',value:12},
    {type:'fridge',value:5},{type:'hot',value:60}
  ];
  function tempQuizRound(seed){
    var r=rng(seed);var q=TEMP_QUIZ[Math.floor(r()*TEMP_QUIZ.length)];
    var e=evaluateTemp(q.type,q.value);
    return {type:q.type,value:q.value,ok:e.ok,status:e.status,rule:e.rule};
  }
  var HAZARDS=[
    {id:'raw-above',icon:'🍗',en:'Raw chicken above salad',ar:'دجاج نيئ فوق السلطة',he:'עוף נא מעל סלט'},
    {id:'phone-board',icon:'📱',en:'Phone on the chopping board',ar:'الهاتف على لوح التقطيع',he:'טלפון על קרש החיתוך'},
    {id:'no-soap',icon:'🧴',en:'Empty soap dispenser',ar:'موزع صابون فارغ',he:'מתקן סבון ריק'},
    {id:'expired',icon:'🥛',en:'Expired milk, no label',ar:'حليب منتهٍ بدون ملصق',he:'חלב פג תוקף בלי תווית'},
    {id:'floor-food',icon:'📦',en:'Food box on the floor',ar:'صندوق طعام على الأرض',he:'קופסת מזון על הרצפה'}
  ];
  // Thermometer fill 0..100: safe range sits in the middle band.
  function gaugePercent(eq,value){
    if(!eq||!isFinite(value))return 0;
    var lo=Number(eq.min),hi=Number(eq.max),span=(hi-lo)||1;
    var pct=50+((Number(value)-(lo+hi)/2)/(span*2))*100;
    return Math.max(4,Math.min(100,Math.round(pct)));
  }
  // Global finder: match every query word against an item's trilingual
  // search text (title + keywords). Diacritic/case-insensitive.
  function normalizeSearch(s){
    return String(s==null?'':s).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652\u05b0-\u05bd]/g,'')
      .replace(/[׳'’]/g,'').replace(/\s+/g,' ').trim();
  }
  function searchCatalog(items,query){
    var q=normalizeSearch(query);
    if(!q)return (items||[]).slice();
    var words=q.split(' ');
    return (items||[]).map(function(it){
      var hay=normalizeSearch((it.title||'')+' '+(it.search||''));
      var title=normalizeSearch(it.title||'');
      if(!words.every(function(w){return hay.indexOf(w)>=0;}))return null;
      var score=words.reduce(function(n,w){return n+(title.indexOf(w)===0?0:title.indexOf(w)>=0?1:2);},0);
      return {it:it,score:score};
    }).filter(Boolean).sort(function(a,b){return a.score-b.score;}).map(function(x){return x.it;});
  }
  var api={ALLERGENS:ALLERGENS,TEMP_RULES:TEMP_RULES,CHECKS:CHECKS,evaluateTemp:evaluateTemp,evaluateRange:evaluateRange,logOk:logOk,validAllergens:validAllergens,dishSummary:dishSummary,filterDishes:filterDishes,checklistProgress:checklistProgress,dayChecks:dayChecks,encodeMenu:encodeMenu,decodeMenu:decodeMenu,tempStats:tempStats,addDays:addDays,lastNDates:lastNDates,equipmentById:equipmentById,dashboard:dashboard,weeklyReport:weeklyReport,useByDate:useByDate,backupDue:backupDue,daysBetween:daysBetween,complianceTrend:complianceTrend,sparkline:sparkline,checkStreak:checkStreak,points:points,expiryStatus:expiryStatus,expiryAlerts:expiryAlerts,nextDue:nextDue,searchDishes:searchDishes,TIPS:TIPS,tipOfDay:tipOfDay,BADGES:BADGES,earnedBadges:earnedBadges,CHALLENGES:CHALLENGES,dailyChallenge:dailyChallenge,shuffled:shuffled,GAME_DISHES:GAME_DISHES,allergenRound:allergenRound,TEMP_QUIZ:TEMP_QUIZ,tempQuizRound:tempQuizRound,HAZARDS:HAZARDS,gaugePercent:gaugePercent,normalizeSearch:normalizeSearch,searchCatalog:searchCatalog};
  if (typeof module!=='undefined'&&module.exports) module.exports=api;
  root.SafePlateCore=api;
})(typeof window!=='undefined'?window:globalThis);
