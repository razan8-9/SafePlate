// SafePlate core logic — pure functions, testable in Node and browser.
(function (root) {
  'use strict';
  var ALLERGENS = [
    {id:'gluten', icon:'🌾', en:'Cereals containing gluten', ar:'الغلوتين', he:'גלוטן'},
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
    {id:'sulphites', icon:'🍷', en:'Sulphur dioxide / sulphites (>10 mg/kg or L)', ar:'الكبريتيت', he:'סולפיטים'},
    {id:'lupin', icon:'🌼', en:'Lupin', ar:'الترمس', he:'תורמוס'},
    {id:'molluscs', icon:'🦪', en:'Molluscs', ar:'الرخويات', he:'רכיכות'}
  ];
  var TEMP_RULES = {
    fridge: {min:0, max:4, label:'Fridge 0–4°C'},
    freezer: {min:-30, max:-18, label:'Freezer ≤ −18°C'},
    hot: {min:65, max:100, label:'Hot holding ≥ 65°C'},
    coldDisplay: {min:0, max:4, label:'Cold display 0–4°C'},
    custom: {min:0, max:4, label:'Custom range'}
  };
  // ---- v19 halal / kosher / dietary (self-declared vs certified; the app
  // never certifies and never gives a religious ruling) ----
  var DIETS=[
    {id:'halal',icon:'☪️',en:'Halal',ar:'حلال',he:'חלאל'},
    {id:'kosher',icon:'✡️',en:'Kosher',ar:'كوشير',he:'כשר'},
    {id:'vegetarian',icon:'🥦',en:'Vegetarian',ar:'نباتي',he:'צמחוני'},
    {id:'vegan',icon:'🌱',en:'Vegan',ar:'نباتي صرف',he:'טבעוני'}
  ];
  var DIET_FLAGS=[
    {id:'pork',icon:'🐖',en:'Contains pork',ar:'يحتوي خنزير',he:'מכיל חזיר'},
    {id:'alcohol',icon:'🍺',en:'Contains alcohol',ar:'يحتوي كحول',he:'מכיל אלכוהול'},
    {id:'gelatin',icon:'🍮',en:'Contains gelatin',ar:'يحتوي جيلاتين',he:'מכיל ג׳לטין'},
    {id:'meat',icon:'🥩',en:'Meat',ar:'لحم',he:'בשרי'},
    {id:'dairy',icon:'🧀',en:'Dairy',ar:'حليب/أجبان',he:'חלבי'}
  ];
  var CERT_STATUSES=['none','self','certified'];
  var KOSHER_TYPES=['','meat','dairy','pareve'];
  function validFrom(list,defs){var ids={};defs.forEach(function(x){ids[x.id]=1;});var seen={};return (Array.isArray(list)?list:[]).filter(function(x){if(!ids[x]||seen[x])return false;seen[x]=1;return true;});}
  function validDiets(list){return validFrom(list,DIETS);}
  function validDietFlags(list){return validFrom(list,DIET_FLAGS);}
  function dishDiet(dish){
    dish=dish||{};
    return {diets:validDiets(dish.diets),flags:validDietFlags(dish.flags),
      kosherType:KOSHER_TYPES.indexOf(dish.kosherType)>=0?dish.kosherType:'',
      certStatus:CERT_STATUSES.indexOf(dish.certStatus)>=0?dish.certStatus:'none',
      certifier:String(dish.certifier||'').trim().slice(0,80),certExpiry:typeof dish.certExpiry==='string'?dish.certExpiry:''};
  }
  // Certificate state for one dish: none/self/certified-ok/expiring/expired.
  // "self" = owner-declared, never presented as certified.
  function certState(dish,today){
    var d=dishDiet(dish);
    if(d.certStatus==='none')return {status:'none',daysLeft:null};
    if(d.certStatus==='self')return {status:'self',daysLeft:null};
    if(!d.certExpiry)return {status:'certified',daysLeft:null};
    var left=daysBetween(today||'',d.certExpiry);
    if(!isFinite(left))return {status:'certified',daysLeft:null};
    return {status:left<0?'expired':left<=30?'expiring':'certified',daysLeft:left,expiry:d.certExpiry,certifier:d.certifier};
  }
  function certAlerts(dishes,today){
    return (dishes||[]).map(function(d){var c=certState(d,today);c.dish=d;return c;})
      .filter(function(c){return c.status==='expired'||c.status==='expiring';})
      .sort(function(a,b){return a.daysLeft-b.daysLeft;});
  }
  // Customer filter: dish must carry every chosen diet tag and none of the
  // avoided ingredient flags. A halal/kosher tag with an expired certificate
  // is hidden only when certifiedOnly is requested.
  function filterDiet(dishes,opts,today){
    opts=opts||{};var diets=validDiets(opts.diets),avoid=validDietFlags(opts.avoidFlags);
    return (dishes||[]).filter(function(d){
      var dd=dishDiet(d);
      if(!diets.every(function(x){return dd.diets.indexOf(x)>=0;}))return false;
      if(avoid.some(function(x){return dd.flags.indexOf(x)>=0;}))return false;
      if(opts.certifiedOnly&&(diets.indexOf('halal')>=0||diets.indexOf('kosher')>=0)){
        var c=certState(d,today);if(c.status!=='certified'&&c.status!=='expiring')return false;
      }
      return true;
    });
  }
  var FLAG_WORDS=[
    {flag:'pork',words:['pork','ham','bacon','prosciutto','pepperoni','خنزير','لحم خنزير','بيكون','חזיר','בייקון','שינקן']},
    {flag:'alcohol',words:['wine','beer','vodka','whisky','whiskey','arak','rum','alcohol','نبيذ','بيرة','عرق','كحول','יין','בירה','ערק','אלכוהול','וודקה']},
    {flag:'gelatin',words:['gelatin','gelatine','جيلاتين','גלטין','ג׳לטין']},
    {flag:'meat',words:['chicken','beef','lamb','meat','shawarma','kebab','دجاج','لحم','خروف','شاورما','كباب','עוף','בשר','כבש','שווארמה','קבב']},
    {flag:'dairy',words:['cheese','milk','yogurt','yoghurt','labneh','cream','butter','جبن','حليب','لبن','لبنة','قشطة','زبدة','גבינה','חלב','יוגורט','לבנה','שמנת','חמאה']}
  ];
  // Ingredient-text flag suggestions (owner confirms; never auto-tagged).
  function detectDietFlags(text){
    var tokens=normalizeSearch(text||'').split(/[\s,;\/()\-–—+]+/).filter(Boolean);
    var out=[];
    FLAG_WORDS.forEach(function(fw){
      var hit=fw.words.some(function(w){return ingredientHit(tokens,w);});
      if(hit)out.push(fw.flag);
    });
    return out;
  }
  var CHECKS = {
    opening: [
      {id:'hands', en:'Wash hands, clean uniform / apron', ar:'غسل اليدين، زي نظيف / مريول', he:'שטיפת ידיים, מדים נקיים / סינר'},
      {id:'temps', en:'Check fridge & freezer temperatures', ar:'فحص حرارة الثلاجات والمجمدات', he:'בדיקת טמפרטורת מקררים ומקפיאים'},
      {id:'dates', en:'Check use-by dates, discard expired food', ar:'فحص تواريخ الانتهاء والتخلص من المنتهي', he:'בדיקת תאריכי תפוגה וסילוק פג תוקף'},
      {id:'surfaces', en:'Sanitize work surfaces', ar:'تعقيم أسطح العمل', he:'חיטוי משטחי עבודה'},
      {id:'pests', en:'Check pest signs, doors & windows closed', ar:'فحص علامات الآفات وإغلاق الأبواب والنوافذ', he:'בדיקת סימני מזיקים, דלתות וחלונות סגורים'},
      {id:'diet-labels', en:'Check halal/kosher labels & certificate expiry dates', ar:'فحص ملصقات الحلال/الكوشير وتواريخ انتهاء الشهادات', he:'בדיקת תוויות חלאל/כשרות ותאריכי תפוגת תעודות'}
    ],
    cleaning: [
      {id:'boards', en:'Boards & knives washed and sanitized', ar:'غسل وتعقيم الألواح والسكاكين', he:'שטיפה וחיטוי קרשים וסכינים'},
      {id:'fridge-shelves', en:'Fridge shelves wiped, spills cleaned', ar:'مسح رفوف الثلاجة وتنظيف الانسكابات', he:'ניגוב מדפי מקרר וניקוי נזילות'},
      {id:'floor', en:'Floor swept and mopped', ar:'كنس ومسح الأرضية', he:'טאטוא ושטיפת רצפה'},
      {id:'toilets', en:'Toilets cleaned and stocked', ar:'تنظيف المراحيض وتجهيزها', he:'ניקיון שירותים וחידוש מלאי'},
      {id:'hood', en:'Grease / hood area wiped', ar:'مسح منطقة الدهون والشفاط', he:'ניגוב אזור שומן וקולט אדים'},
      {id:'separation', en:'Meat/dairy & halal separation: boards, knives, storage apart', ar:'فصل اللحم/الحليب والحلال: ألواح وسكاكين وتخزين منفصلة', he:'הפרדת בשר/חלב וחלאל: קרשים, סכינים ואחסון בנפרד'}
    ],
    closing: [
      {id:'leftovers', en:'Leftovers cooled, labeled and dated', ar:'تبريد البقايا ووضع ملصق وتاريخ', he:'קירור שאריות, תיוג ותאריך'},
      {id:'sanitize', en:'Clean & sanitize surfaces and boards', ar:'تنظيف وتعقيم الأسطح والألواح', he:'ניקוי וחיטוי משטחים וקרשים'},
      {id:'bins', en:'Bins emptied, liners replaced', ar:'تفريغ السلال وتبديل الأكياس', he:'ריקון פחים והחלפת שקיות'},
      {id:'final-temps', en:'Final fridge & freezer temperature check', ar:'فحص أخير لحرارة الثلاجات والمجمدات', he:'בדיקת טמפרטורה אחרונה למקררים ומקפיאים'},
      {id:'lockup', en:'Lights / gas / water off, doors locked', ar:'إطفاء الأضواء والغاز والماء وقفل الأبواب', he:'כיבוי אורות / גז / מים ונעילת דלתות'},
      {id:'cert-note', en:'Note any expiring halal/kosher certificate for renewal', ar:'دوّن أي شهادة حلال/كوشير قربت تنتهي للتجديد', he:'רשמו תעודת חלאל/כשרות שפגה בקרוב לחידוש'}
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
      obj.dishes = obj.dishes.map(function(d){var dd=dishDiet(d);return {name:String(d.name||''), price:d.price||'', desc:String(d.desc||''), allergens:validAllergens(d.allergens), diets:dd.diets, flags:dd.flags, kosherType:dd.kosherType, certStatus:dd.certStatus, certifier:dd.certifier, certExpiry:dd.certExpiry};});
      return obj;
    } catch(e){ return null; }
  }
  function tempStats(logs, equipmentById) {
    var total=(logs||[]).length;
    var out=(logs||[]).filter(function(l){return !logOk(l, equipmentById);}).length;
    return {total:total, outOfRange:out, inRange:total-out, compliance: total?Math.round((total-out)/total*100):null};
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
      cookingToday: (state.cooking||[]).filter(function(l){ return l.date === today; }).length,
      cookingOpen: (state.cooking||[]).filter(function(l){ return !evaluateCooking(l.value).ok && l.status !== 'resolved'; }),
      fitnessToday: fitnessSummary(state.fitness, today).checkedToday,
      unfitActive: fitnessSummary(state.fitness, today).activeUnfit,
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
    var cookingOk=(state.cooking||[]).filter(function(l){return evaluateCooking(l.value).ok;}).length;
    var rescueBags=(state.rescueBags||[]).length;
    var total=checkPoints*2+okLogs*3+gamePoints+cookingOk*3+rescueBags*10;
    var level=total>=300?5:total>=180?4:total>=90?3:total>=35?2:1;
    return {points:total,level:level,checkPoints:checkPoints,okLogs:okLogs,gamePoints:gamePoints,cookingOk:cookingOk,rescueBags:rescueBags,nextLevelAt:level>=5?null:[35,90,180,300][level-1]};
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
    var q=normalizeSearch(query||'');
    if(!q)return (dishes||[]).slice();
    return (dishes||[]).filter(function(d){
      var dd=dishDiet(d);
      var hay=normalizeSearch(d.name+' '+(d.desc||'')+' '+(d.price||'')+' '+(d.ingredients||'')+' '+dd.diets.join(' ')+' '+dd.flags.join(' ')+' '+dd.kosherType+' '+dd.certifier+' '+
        DIETS.filter(function(x){return dd.diets.indexOf(x.id)>=0;}).map(function(x){return x.en+' '+x.ar+' '+x.he;}).join(' '));
      return q.split(/\s+/).every(function(w){return hay.indexOf(w)>=0;});
    });
  }
  var TIPS=[
    {en:'Cool cooked food fast: shallow trays, fridge within 2 hours.',ar:'برّد الطعام المطبوخ بسرعة: صواني ضحلة، إلى الثلاجة خلال ساعتين.',he:'קררו מזון מבושל מהר: מגשים רדודים, למקרר תוך שעתיים.'},
    {en:'Raw meat below ready-to-eat food — always. Drips carry bacteria down.',ar:'اللحم النيئ تحت الطعام الجاهز للأكل — دائمًا. القطرات تنقل البكتيريا لأسفل.',he:'בשר נא מתחת למזון מוכן לאכילה — תמיד. טפטופים מעבירים חיידקים למטה.'},
    {en:'Keep cold food at 4°C or below and hot food at 65°C or above (Israel defaults — follow stricter local/product rules).',ar:'أبقِ البارد عند ٤°C أو أقل والساخن عند ٦٥°C أو أكثر (افتراضي إسرائيل — اتبع القواعد الأشد).',he:'שמרו מזון קר ב-4°C או פחות וחם ב-65°C או יותר (ברירת מחדל בישראל — פעלו לפי כללים מחמירים יותר).'},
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
    {id:'inspector-pro',icon:'🕵️',en:'Records Ready',ar:'سجلات جاهزة',he:'רשומות מוכנות',hint:{en:'Win Mock Inspector',ar:'افُز ببروفة المفتش',he:'נצחו בביקורת המדומה'}},
    {id:'bacteria-buster',icon:'🦠',en:'Bacteria Buster',ar:'قاهر البكتيريا',he:'צייד חיידקים',hint:{en:'Finish a danger-zone clock session',ar:'أنهِ جلسة ساعة منطقة الخطر',he:'סיימו שעון אזור סכנה'}},
    {id:'guest-guardian',icon:'🚨',en:'Guest Guardian',ar:'حارس الزبائن',he:'שומר האורחים',hint:{en:'Check a guest allergy against a dish',ar:'افحص حساسية زبون مقابل طبق',he:'בדקו אלרגיית אורח מול מנה'}},
    {id:'fit-team',icon:'🤒',en:'Fit Team',ar:'فريق سليم',he:'צוות כשיר',hint:{en:'Log a staff fitness-to-work check',ar:'سجّل فحص لياقة طاقم للعمل',he:'רשמו בדיקת כשירות צוות'}},
    {id:'cooking-pro',icon:'🍳',en:'Cooking Pro',ar:'محترف الطبخ',he:'מקצוען בישול',hint:{en:'3 cooking logs at 75°C+',ar:'٣ سجلات طبخ عند ٧٥°C+',he:'3 רישומי בישול ב-75°C+'}},
    {id:'change-guard',icon:'🔄',en:'Change Guard',ar:'حارس التغيير',he:'שומר השינוי',hint:{en:'Read & sign an allergen change',ar:'اقرأ ووقّع تغيير حساسية',he:'קראו וחתמו על שינוי אלרגנים'}},
    {id:'rescue-hero',icon:'🛍️',en:'Rescue Hero',ar:'بطل الإنقاذ',he:'גיבור ההצלה',hint:{en:'Create a surplus rescue bag',ar:'أنشئ كيس إنقاذ فائض',he:'צרו שקית הצלת עודפים'}},
    {id:'ask-saffy',icon:'🦉',en:'Ask Saffy',ar:'اسأل صافي',he:'שאלו את סאפי',hint:{en:'Ask Saffy a question',ar:'اسأل صافي سؤالًا',he:'שאלו את סאפי שאלה'}},
    {id:'welcome-table',icon:'🤲',en:'Welcome Table',ar:'طاولة مرحبة',he:'שולחן מזמין',hint:{en:'Tag a dish halal/kosher/vegan with cert info',ar:'وسم طبق حلال/كوشير/نباتي مع معلومات الشهادة',he:'סמנו מנה חלאל/כשר/טבעוני עם פרטי תעודה'}},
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
      'star-100':pts.points>=100,'menu-maker':(state.dishes||[]).length>=5,'inspector-pro':(wins.inspector||0)>=1,'bacteria-buster':(g.dangerSessions||0)>=1,'guest-guardian':(g.guestChecks||0)>=1,'fit-team':(state.fitness||[]).length>=1,'cooking-pro':pts.cookingOk>=3,'change-guard':(g.changeReads||0)>=1||(state.allergenChanges||[]).some(function(c){return (c.readBy||[]).length;}),'rescue-hero':(state.rescueBags||[]).length>=1,'ask-saffy':(g.asks||0)>=1,'welcome-table':(state.dishes||[]).some(function(d){var dd=dishDiet(d);return dd.diets.length&&(dd.certStatus!=='none'||dd.diets.indexOf('vegan')>=0||dd.diets.indexOf('vegetarian')>=0);}),'safety-star':pts.level>=5};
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
    {type:'hot',value:68},{type:'hot',value:45},{type:'coldDisplay',value:3},{type:'coldDisplay',value:12},
    {type:'fridge',value:4},{type:'hot',value:65}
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
  // ---- v11 best-5: QR stickers, WhatsApp, allergen auto-detect,
  // danger-zone clock, mock inspector (pure) ----
  function logLink(base, equipmentId) {
    var b = String(base || '');
    return b + (b.indexOf('?') >= 0 ? '&' : '?') + 'log=' + encodeURIComponent(equipmentId || '');
  }
  function waPhone(phone) {
    var d = String(phone || '').replace(/\D/g, '');
    if (!d) return '';
    if (d.indexOf('00') === 0) d = d.slice(2);
    if (d.charAt(0) === '0') d = '972' + d.slice(1); // Israeli local -> intl
    return d;
  }
  function waLink(phone, text) {
    var p = waPhone(phone), q = 'text=' + encodeURIComponent(String(text || ''));
    return p ? 'https://wa.me/' + p + '?' + q : 'https://api.whatsapp.com/send?' + q;
  }
  // Shift handover / owner alert text. L = app i18n labels for the language.
  function handoverText(state, today, L, alertOnly) {
    var d = dashboard(state, today);
    var byId = equipmentById(state.equipment);
    var lines = [];
    lines.push((alertOnly ? '⚠️ ' : '🍽️ ') + (L.handoverTitle || 'SafePlate') + ' — ' + today);
    if (state.profile && state.profile.name) lines.push(state.profile.name);
    if (!alertOnly) {
      lines.push('🌡️ ' + (L.kpiTemps || 'Logged') + ': ' + d.equipmentLogged + '/' + d.equipmentTotal);
      lines.push('✅ ' + (L.kpiChecks || 'Checks') + ': ' + d.checks.overall.percent + '%');
      lines.push('📊 ' + (L.kpiWeek || '7-day') + ': ' + (d.weekCompliance===null?'—':d.weekCompliance + '%'));
      if (d.missingEquipment.length)
        lines.push('⏳ ' + (L.missingTemp || 'Not logged') + ': ' + d.missingEquipment.map(function(e){return e.name;}).join(', '));
      var exp = expiryAlerts(state.expiry, today);
      if (exp.length) lines.push('🥛 ' + (L.expiringSoon || 'Expiring') + ': ' + exp.map(function(e){return e.item.name;}).join(', '));
    }
    if (!alertOnly && L.cookingToday) lines.push('🍳 ' + L.cookingToday + ': ' + d.cookingToday);
    if (d.unfitActive && d.unfitActive.length && L.unfitStaff)
      lines.push('🤒 ' + L.unfitStaff + ': ' + d.unfitActive.map(function(e){return e.staff || '—';}).join(', '));
    if (d.openAlerts.length) {
      lines.push('⚠️ ' + (L.openAlerts || 'Open alerts') + ': ' + d.openAlerts.length);
      d.openAlerts.slice(0, 5).forEach(function(l) {
        var eq = byId[l.equipmentId];
        lines.push('• ' + l.unit + ' ' + l.value + '°C' + (eq ? ' (' + eq.min + '–' + eq.max + '°C)' : '') +
          (l.action ? ' — ' + l.action : ''));
      });
    } else if (!alertOnly) {
      lines.push('✓ ' + (L.noAlerts || 'No open alerts'));
    }
    lines.push('— SafePlate');
    return lines.join('\n');
  }
  // Ingredient -> allergen dictionary (Levantine kitchen, EN/AR/HE).
  // Format per allergen: "en|ar|he" entries. Suggestions only — the owner
  // always confirms; never auto-added to a dish.
  var INGREDIENT_GROUPS = {
    gluten: 'wheat|قمح|חיטה,flour|دقيق|קמח,bread|خبز|לחם,pita|بيتا|פיתה,pasta|باستا|פסטה,couscous|كسكس|קוסקוס,bulgur|برغل|בורגול,semolina|سميد|סולת,barley|شعير|שעורה,rye|جاودار|שיפון,oats|شوفان|שיבולת שועל,cake|كعك|עוגה,biscuit|بسكويت|עוגייה,pizza|بيتزا|פיצה,noodles|نودلز|אטריות,freekeh|فريكة|פריקה,maftoul|مفتول|מפתול,kaak|كعك القدس|כעך,beer|بيرة|בירה,soy sauce|صلصة الصويا|רוטב סויה,croissant|كرواسون|קרואסון,bagel|بيغل|בייגל,pretzel|بريتزل|פרצל,seitan|سيتان|סייטן,malt|ملت|לתת,breadcrumbs|فتات الخبز|פירורי לחם,waffle|وافل|ופל,pancake|بانكيك|פנקייק,dumpling|دامبلنغ|כופתה,tabbouleh|تبولة|טאבולה,manakish|مناقيش|מנאקיש,saj bread|خبز صاج|לחם סאג,markook|مرقوق|מרקוק,qatayef|قطايف|קטאייף',
    crustaceans: 'shrimp|جمبري|שרימפס,prawn|قريدس|חסילון,crab|سلطعون|סרטן,lobster|لوبستر|לובסטר,langoustine|لانغوستين|לנגוסטין,scampi|سكامبي|סקמפי,krill|كريل|קריל,shrimp paste|معجون الجمبري|מחית שרימפס,bisque|بيسك|ביסק,shrimp cocktail|كوكتيل جمبري|קוקטייל שרימפס',
    eggs: 'egg|بيض|ביצה,eggs|بيض|ביצים,mayonnaise|مايونيز|מיונז,omelette|أومليت|חביתה,shakshuka|شكشوكة|שקשוקה,meringue|ميرينغ|מרנג,custard|كاسترد|קרם,quiche|كيش|קיש,frittata|فريتاتا|פריטטה,egg white|بياض البيض|חלבון ביצה,yolk|صفار|חלמון,challah|حالا|חלה,aioli|أيولي|איולי,hollandaise|هولنديز|הולנדייז,brioche|بريوش|בריוש,carbonara|كاربونارا|קרבונרה,pavlova|بافلوفا|פבלובה,egg salad|سلطة بيض|סלט ביצים,deviled eggs|بيض محشي|ביצים ממולאות',
    fish: 'fish|سمك|דג,tuna|تونة|טונה,salmon|سلمون|סלמון,sardine|سردين|סרדין,anchovy|أنشوفة|אנשובי,cod|قد|בקלה,sea bass|قاروص|לברק,tilapia|بلطي|אמנון,mullet|بوري|בורי,herring|رنجة|הרינג,mackerel|ماكريل|מקרל,trout|تراوت|פורל,fish sauce|صلصة السمك|רוטב דגים,caviar|كافيار|קוויאר,gefilte|جيفيلته|גפילטע,surimi|سوريمي|סורימי,bottarga|بطارخ|בוטרגה,lox|لوكس|לקס,sayadieh|صيادية|סיידייה,fish fillet|فيليه سمك|פילה דג,smoked salmon|سلمون مدخن|סלמון מעושן',
    peanuts: 'peanut|فول سوداني|בוטן,peanuts|فول سوداني|בוטנים,peanut butter|زبدة الفول السوداني|חמאת בוטנים,bamba|بمبا|במבה,peanut oil|زيت الفول السوداني|שמן בוטנים,peanut sauce|صلصة الفول السوداني|רוטב בוטנים,satay|ساتيه|סאטה,peanut brittle|حلوى الفول السوداني|קרמל בוטנים,peanut snack|وجبة فول سوداني|חטיף בוטנים',
    soy: 'soy|صويا|סויה,tofu|توفو|טופו,edamame|إدامامي|אדממה,miso|ميسو|מיסו,tempeh|تمبيه|טמפה,soy milk|حليب الصويا|חלב סויה,tamari|تماري|תמרי,soy lecithin|ليسيثين الصويا|לציטין סויה,natto|ناتو|נטו,soy burger|برجر صويا|בורגר סויה',
    milk: 'milk|حليب|חלב,cheese|جبنة|גבינה,yogurt|لبن|יוגורט,labneh|لبنة|לאבנה,butter|زبدة|חמאה,cream|كريمة|שמנת,sour cream|كريمة حامضة|שמנת חמוצה,whey|مصل اللبن|מי גבינה,casein|كازين|קזאין,lactose|لاكتوز|לקטוז,ice cream|آيس كريم|גלידה,knafeh|كنافة|כנאפה,halloumi|حلومي|חלומי,feta|فيتا|פטה,mozzarella|موزاريلا|מוצרלה,parmesan|بارميزان|פרמזן,ricotta|ريكوتا|ריקוטה,ayran|عيران|איירן,jameed|جميد|ג׳מיד,kashkaval|قشقوان|קשקבל,ghee|سمن|גהי,kefir|كفير|קפיר,mascarpone|ماسكاربوني|מסקרפונה,burrata|بوراتا|בורטה,tzatziki|تزاتزيكي|צזיקי,shanklish|شنكليش|שנקליש,akkawi|عكاوي|עכאווי,qishta|قشطة|קשטה,ashta|قشطة|אשטה,pesto|بيستو|פסטו',
    nuts: 'almond|لوز|שקד,walnut|جوز|אגוז מלך,pistachio|فستق|פיסטוק,hazelnut|بندق|אגוז לוז,cashew|كاجو|קשיו,pecan|بيكان|פקאן,macadamia|مكاديميا|מקדמיה,brazil nut|جوز برازيلي|אגוז ברזיל,pine nut|صنوبر|צנובר,chestnut|كستناء|ערמון,marzipan|مرزبانية|מרציפן,praline|برالين|פרלין,dukkah|دقة|דואה,baklava|بقلاوة|בקלווה,maamoul|معمول|מעמול,nutella|نوتيلا|נוטלה,pesto|بيستو|פסטו,mixed nuts|مكسرات مشكلة|אגוזים מעורבים,qatayef|قطايف|קטאייף',
    celery: 'celery|كرفس|סלרי,celeriac|كرفس جذري|סלרי שורש,celery salt|ملح الكرفس|מלח סלרי,celery seed|بذور الكرفس|זרעי סלרי',
    mustard: 'mustard|خردل|חרדל,dijon|ديجون|דיז׳ון,mustard seed|بذور الخردل|זרעי חרדל,mustard oil|زيت الخردل|שמן חרדל',
    sesame: 'sesame|سمسم|שומשום,tahini|طحينة|טחינה,tahina|طحينة|טחינה,hummus|حمص|חומוס,halva|حلاوة|חלווה,zaatar|زعتر|זעתר,sesame oil|زيت السمسم|שמן שומשום,gomasio|جوماسيو|גומסיו,baba ghanoush|بابا غنوج|באבא גנוש,mutabal|متبل|מוטבל,sesame paste|معجينة السمسم|מחית שומשום,sesame bar|ألواح السمسم|חטיף שומשום',
    sulphites: 'wine|نبيذ|יין,dried apricot|مشمش مجفف|משמש מיובש,raisins|زبيب|צימוקים,dried fruit|فواكه مجففة|פירות יבשים,vinegar|خل|חומץ,sulphite|سلفيت|סולפיט,pickles|مخلل|חמוצים,cider|سيدر|סיידר,dried mango|مانجو مجففة|מנגו מיובש,dried figs|تين مجفف|תאנים מיובשות,sauerkraut|مخلل ملفوف|כרוב כבוש',
    lupin: 'lupin|ترمس|תורמוס,lupini|ترمس|תורמוסים,lupin flour|دقيق الترمس|קמח תורמוס',
    molluscs: 'squid|حبار|דיונון,octopus|أخطبوط|תמנון,mussel|بلح البحر|מולים,clam|بطلينوس|צדפות,oyster|محار|צדפה,scallop|إسكالوب|סקאלופ,snail|حلزون|חילזון,abalone|أبالون|אבלון,calamari|كالاماري|קלמרי,cuttlefish|سبيدج|דיונון,vongole|فونغولي|וונגולה'
  };
  var INGREDIENTS = [];
  Object.keys(INGREDIENT_GROUPS).forEach(function(allergenId) {
    INGREDIENT_GROUPS[allergenId].split(',').forEach(function(entry) {
      var p = entry.split('|');
      INGREDIENTS.push({en:p[0], ar:p[1], he:p[2], allergen:allergenId});
    });
  });
  // Token match with small prefix/suffix tolerance (Arabic ال, Hebrew ב/ל/ה,
  // English plurals) so "eggplant" never matches "egg" but "الطحينة" matches.
  function ingredientHit(tokens, term) {
    var t = normalizeSearch(term);
    if (!t) return false;
    if (t.indexOf(' ') >= 0) return (' ' + tokens.join(' ') + ' ').indexOf(' ' + t + ' ') >= 0 ||
      tokens.join(' ').indexOf(t) >= 0;
    return tokens.some(function(tok) {
      if (tok === t) return true;
      if (tok.length > t.length && tok.length - t.length <= 2 &&
          (tok.indexOf(t) === 0 || tok.slice(tok.length - t.length) === t)) return true;
      return false;
    });
  }
  function detectAllergens(text) {
    var tokens = normalizeSearch(text).split(/[\s,;\/()\-–—+]+/).filter(Boolean);
    if (!tokens.length) return [];
    var seen = {}, out = [];
    INGREDIENTS.forEach(function(ing) {
      if (ingredientHit(tokens, ing.en) || ingredientHit(tokens, ing.ar) || ingredientHit(tokens, ing.he)) {
        var key = ing.allergen + ':' + ing.ar;
        if (!seen[key]) { seen[key] = 1; out.push({allergen:ing.allergen, ingredient:ing}); }
      }
    });
    return out;
  }
  // Danger zone (between cold/hot holding limits): educational model — bacteria roughly double every
  // 20 min; perishable food should not sit out over 2 hours (1h if very hot).
  function dangerZone(minutes) {
    var m = Math.max(0, Number(minutes) || 0);
    var doublings = Math.floor(m / 20);
    var bacteria = Math.min(100 * Math.pow(2, doublings), 1e12);
    var level = m >= 120 ? 'danger' : m >= 60 ? 'warn' : 'ok';
    return {minutes:Math.floor(m), doublings:doublings, bacteria:bacteria,
      level:level, percent:Math.min(100, Math.round(m / 120 * 100))};
  }
  // Mock inspector: 5 questions built from the business's real records,
  // topped up with knowledge questions when records are thin.
  function inspectorQuestions(state, today, seed) {
    state = state || {};
    var qs = [], r = rng(seed || 1);
    var eq = (state.equipment || []).filter(function(e){return e.active !== false;});
    var byId = equipmentById(state.equipment);
    var d = dashboard(state, today);
    eq.forEach(function(e) {
      var logs = (state.temps || []).filter(function(l){return l.equipmentId === e.id;});
      if (!logs.length) return;
      var last = logs[logs.length - 1];
      var v = Number(last.value);
      var opts = shuffled([v, Math.round((v + 3) * 10) / 10, Math.round((v - 3) * 10) / 10], (seed || 1) + qs.length * 31);
      qs.push({kind:'lastTemp', unit:e.name, options:opts.map(String), correct:String(v)});
    });
    qs.push({kind:'openAlerts', options:shuffled([d.openAlerts.length, d.openAlerts.length + 1, d.openAlerts.length + 2], (seed || 1) + 7).map(String),
      correct:String(d.openAlerts.length)});
    var withAllergen = (state.dishes || []).filter(function(x){return validAllergens(x.allergens).length;});
    if (withAllergen.length) {
      var dish = withAllergen[Math.floor(r() * withAllergen.length)];
      var correct = validAllergens(dish.allergens)[0];
      var others = shuffled(ALLERGENS.map(function(a){return a.id;}).filter(function(id){return validAllergens(dish.allergens).indexOf(id) < 0;}), (seed || 1) + 11).slice(0, 2);
      qs.push({kind:'dishAllergen', dish:dish.name, options:shuffled([correct].concat(others), (seed || 1) + 13), correct:correct});
    }
    var checks = dayChecks(state.checks, today).overall;
    qs.push({kind:'checksPercent', options:shuffled([checks.percent, checks.percent >= 50 ? checks.percent - 25 : checks.percent + 25, checks.percent >= 75 ? 0 : 100], (seed || 1) + 17).map(String),
      correct:String(checks.percent)});
    var exp = expiryAlerts(state.expiry, today);
    if (exp.length) {
      var item = exp[0];
      qs.push({kind:'expiryItem', options:shuffled([item.item.name, '—', (state.dishes[0] || {}).name || '—'], (seed || 1) + 19), correct:item.item.name});
    }
    var knowledge = [
      {kind:'dangerZone', options:['4–65°C', '0–4°C', '65–100°C'], correct:'4–65°C'},
      {kind:'handwash', options:['20', '5', '60'], correct:'20'},
      {kind:'reheat', options:['75°C', '50°C', '100°C'], correct:'75°C'},
      {kind:'fridgeMax', options:['4°C', '8°C', '12°C'], correct:'4°C'},
      {kind:'outLimit', options:['2', '6', '12'], correct:'2'}
    ];
    var out = shuffled(qs, (seed || 1) + 23).slice(0, 5);
    var ki = 0;
    while (out.length < 5 && ki < knowledge.length) out.push(knowledge[ki++]);
    return out.slice(0, 5);
  }

  // ---- v13: guest allergen checker, staff fitness, cooking CCP ----
  function guestAllergenCheck(dish, guestAllergens) {
    var guest = validAllergens(guestAllergens);
    if (!dish || !guest.length) return {status:'unknown', conflicts:[], guest:guest,
      dishAllergens: dish ? validAllergens(dish.allergens) : []};
    var dishAllergens = validAllergens(dish.allergens);
    var conflicts = dishAllergens.filter(function(a){ return guest.indexOf(a) >= 0; });
    return {status: conflicts.length ? 'conflict' : 'clear', conflicts:conflicts,
      guest:guest, dishAllergens:dishAllergens};
  }
  function safeDishesForGuest(dishes, guestAllergens) {
    var guest = validAllergens(guestAllergens);
    var safe = [], conflict = [];
    (dishes||[]).forEach(function(d){
      var r = guestAllergenCheck(d, guest);
      (r.status === 'conflict' ? conflict : safe).push(d);
    });
    return {safe:safe, conflict:conflict};
  }
  var SYMPTOMS = [
    {id:'vomiting', icon:'🤮', en:'Vomiting', ar:'قيء', he:'הקאות'},
    {id:'diarrhea', icon:'🚽', en:'Diarrhea', ar:'إسهال', he:'שלשול'},
    {id:'fever', icon:'🤒', en:'Fever', ar:'حمى', he:'חום'},
    {id:'sore-throat', icon:'😷', en:'Sore throat / cough', ar:'التهاب حلق / سعال', he:'כאב גרון / שיעול'},
    {id:'wound', icon:'🩹', en:'Infected cut / wound', ar:'جرح ملتهب', he:'חתך / פצע מזוהם'},
    {id:'jaundice', icon:'🟡', en:'Jaundice (yellow skin/eyes)', ar:'يرقان (اصفرار الجلد/العينين)', he:'צהבת (עור/עיניים צהובים)'},
    {id:'stomach', icon:'🤢', en:'Stomach pain / nausea', ar:'ألم معدة / غثيان', he:'כאב בטן / בחילה'},
    {id:'other', icon:'❓', en:'Other illness', ar:'مرض آخر', he:'מחלה אחרת'}
  ];
  function validSymptoms(list) {
    var ids = {}; SYMPTOMS.forEach(function(x){ ids[x.id] = 1; });
    return (list||[]).filter(function(x){ return ids[x]; });
  }
  // fit = no symptoms declared. unfit = symptoms and return date still ahead
  // (or none set). returned = return date reached; manager confirms.
  function fitnessStatus(entry, today) {
    var symptoms = validSymptoms(entry && entry.symptoms);
    if (!symptoms.length) return {status:'fit', fit:true, symptoms:symptoms};
    if (entry.returnDate && today && entry.returnDate <= today)
      return {status:'returned', fit:false, symptoms:symptoms};
    return {status:'unfit', fit:false, symptoms:symptoms};
  }
  function fitnessSummary(entries, today) {
    var list = entries || [];
    var todays = list.filter(function(e){ return e.date === today; });
    var activeUnfit = list.filter(function(e){ return fitnessStatus(e, today).status === 'unfit'; });
    return {checkedToday: todays.length, fitToday: todays.filter(function(e){ return fitnessStatus(e, today).fit; }).length,
      unfitToday: todays.filter(function(e){ return fitnessStatus(e, today).status === 'unfit'; }),
      activeUnfit: activeUnfit};
  }
  var COOK_TARGET = 75;
  function evaluateCooking(value, target) {
    var t = isFinite(target) ? Number(target) : COOK_TARGET;
    var v = Number(value);
    if (!isFinite(v)) return {ok:false, status:'invalid', target:t};
    return {ok: v >= t, status: v >= t ? 'safe' : 'below', target:t,
      diff: Math.round((v - t) * 10) / 10};
  }
  function cookingStats(logs) {
    var list = logs || [];
    var ok = list.filter(function(l){ return evaluateCooking(l.value).ok; }).length;
    return {total:list.length, ok:ok, below:list.length - ok,
      compliance: list.length ? Math.round(ok / list.length * 100) : null,
      open: list.filter(function(l){ return !evaluateCooking(l.value).ok && l.status !== 'resolved'; }).length};
  }

  // ---- v14: allergen change guard, emergency card, rescue bag, ask saffy ----
  function allergenDiff(oldList, newList) {
    var o = validAllergens(oldList), n = validAllergens(newList);
    var added = n.filter(function(a){ return o.indexOf(a) < 0; });
    var removed = o.filter(function(a){ return n.indexOf(a) < 0; });
    return {added:added, removed:removed, changed:added.length>0||removed.length>0, before:o, after:n};
  }
  // A change is pending until every known staff member signed, or (no staff
  // list) until at least one person signed.
  function changePending(change, staff) {
    var read = (change && change.readBy) || [];
    var team = (staff || []).filter(Boolean);
    if (!team.length) return read.length === 0;
    return team.some(function(m){ return read.indexOf(m) < 0; });
  }
  function pendingChanges(changes, staff) {
    return (changes || []).filter(function(c){ return changePending(c, staff); });
  }
  // Surplus rescue: 1 rescued meal ≈ 2.5 kg CO2e avoided (common estimate,
  // labelled as estimate in UI). Money = sum of bag prices when numeric.
  var CO2_PER_MEAL = 2.5;
  function rescueStats(bags) {
    var list = bags || [];
    var meals = list.reduce(function(n,b){ return n + (isFinite(b.meals) ? Math.max(0,Number(b.meals)) : 1); }, 0);
    var collected = list.filter(function(b){ return b.status === 'collected'; }).length;
    var money = list.reduce(function(n,b){
      var v = parseFloat(String(b.price||'').replace(/[^\d.]/g,''));
      return n + (isFinite(v) ? v : 0);
    }, 0);
    return {bags:list.length, collected:collected, open:list.length-collected,
      meals:meals, co2Kg:Math.round(meals*CO2_PER_MEAL*10)/10, money:Math.round(money)};
  }
  function rescueText(bag, bizName, L) {
    L = L || {};
    var lines = ['🛍️ ' + (L.rescueBag || 'Surplus Rescue Bag') + (bizName ? ' — ' + bizName : ''),
      bag.title || '', bag.items ? '🍽️ ' + bag.items : '',
      bag.price ? '💰 ' + bag.price : '',
      (bag.pickupFrom || bag.pickupTo) ? '🕘 ' + (L.pickup || 'Pickup') + ': ' + (bag.pickupFrom||'') + (bag.pickupTo ? '–' + bag.pickupTo : '') : '',
      bag.allergenText ? '🥜 ' + (L.contains || 'Contains') + ': ' + bag.allergenText : '',
      L.rescueNote || ''];
    return lines.filter(Boolean).join('\n');
  }
  // Ask Saffy intent detection (offline, trilingual keywords).
  var ASK_INTENTS = [
    {id:'emergency', kw:['emergency','allergic reaction','anaphylaxis','epipen','cant breathe',"can't breathe",'طوارئ','تحسس شديد','اختناق','אפיפן','חירום','תגובה אלרגית','קוצר נשימה']},
    {id:'fridgeTemp', kw:['fridge','freezer','ثلاجة','مجمد','מקרר','מקפיא']},
    {id:'expiry', kw:['expir','use by','انتهاء','صلاحية','تنتهي','ينتهي','بينتهي','תפוגה','פג תוקף','פג בקרוב','מה פג']},
    {id:'alerts', kw:['alert','out of range','تنبيه','خارج النطاق','חריג','התראה']},
    {id:'checks', kw:['checklist','checks left','فحوصات','قائمة الفحص','בדיקות','רשימת']},
    {id:'handover', kw:['handover','whatsapp','تسليم','واتساب','מסירה','וואטסאפ']},
    {id:'rescue', kw:['rescue','leftover','surplus','فائض','بقايا','إنقاذ','עודפים','שאריות','הצלה']},
    {id:'change', kw:['changed','change guard','supplier','تغيير','مورّد','مورد','שינוי','ספק']},
    {id:'install', kw:['install','home screen','تثبيت','الشاشة الرئيسية','התקנה','מסך הבית']},
    {id:'backup', kw:['backup','نسخة احتياطية','גיבוי']},
    {id:'diet', kw:['halal','kosher','vegan','vegetarian','certificate','certified','حلال','كوشير','نباتي','شهادة','חלאל','כשר','טבעוני','צמחוני','תעודה','כשרות']},    {id:'hello', kw:['hello','hi saffy','مرحبا','هلا','שלום','היי']}
  ];
  function askIntent(query) {
    var q = normalizeSearch(query);
    var num = q.match(/-?\d+(?:\.\d+)?/);
    for (var i = 0; i < ASK_INTENTS.length; i++) {
      var hit = ASK_INTENTS[i].kw.some(function(k){ return q.indexOf(normalizeSearch(k)) >= 0; });
      if (hit) return {intent:ASK_INTENTS[i].id, value:num ? Number(num[0]) : null, query:q};
    }
    return {intent:'search', value:num ? Number(num[0]) : null, query:q};
  }

  // ---- v17 Wolt-style home: live routine tracker, repeat plan, smart row ----
  function routineTracker(state,today){
    var d=dashboard(state,today), exp=expiryAlerts(state.expiry,today);
    var steps=[
      {id:'fitness',icon:'🤒',done:!!d.fitnessToday,alert:(d.unfitActive||[]).length>0,tab:'checks',anchor:'sec-fitness'},
      {id:'temps',icon:'🌡️',done:d.equipmentTotal>0&&d.missingEquipment.length===0,alert:d.openAlerts.length>0,tab:'temps',anchor:'log-form',doneCount:d.equipmentLogged,total:d.equipmentTotal},
      {id:'opening',icon:'🌅',done:d.checks.opening.percent===100,tab:'checks',anchor:'sec-checks-opening',percent:d.checks.opening.percent},
      {id:'expiry',icon:'🥛',done:exp.length===0,alert:exp.some(function(e){return e.status==='expired';}),tab:'more',anchor:'sec-expiry',count:exp.length},
      {id:'cleaning',icon:'🧼',done:d.checks.cleaning.percent===100,tab:'checks',anchor:'sec-checks-cleaning',percent:d.checks.cleaning.percent},
      {id:'closing',icon:'🌙',done:d.checks.closing.percent===100,tab:'checks',anchor:'sec-checks-closing',percent:d.checks.closing.percent},
      {id:'handover',icon:'💬',done:false,tab:'home',anchor:'sec-handover'}
    ];
    // Handover is the finish line: it counts as done only once everything before it is.
    steps[6].done=steps.slice(0,6).every(function(x){return x.done;});
    var current=-1;
    steps.forEach(function(x,i){x.status=x.alert?'alert':x.done?'done':'todo';if(current<0&&!x.done)current=i;});
    if(current>=0&&steps[current].status==='todo')steps[current].status='current';
    var done=steps.filter(function(x){return x.done;}).length;
    return {steps:steps,done:done,total:steps.length,percent:Math.round(done/steps.length*100),current:current,remaining:steps.length-done,etaMinutes:(steps.length-done)*3};
  }
  function repeatPlan(state,today){
    var yest=addDays(today,-1), byId=equipmentById(state.equipment);
    var latest={};
    (state.temps||[]).filter(function(l){return l.date===yest;}).forEach(function(l){if(l.equipmentId)latest[l.equipmentId]=l;});
    var loggedToday={};
    (state.temps||[]).filter(function(l){return l.date===today;}).forEach(function(l){if(l.equipmentId)loggedToday[l.equipmentId]=true;});
    var units=Object.keys(latest).filter(function(id){return byId[id]&&byId[id].active!==false;}).map(function(id){
      var l=latest[id],e=byId[id];
      return {equipmentId:id,name:e.name,type:e.type,min:e.min,max:e.max,location:e.location||'',yesterdayValue:l.value,yesterdayTime:l.time||'',doneToday:!!loggedToday[id]};
    }).sort(function(a,b){return String(a.yesterdayTime).localeCompare(String(b.yesterdayTime));});
    var yChecks=dayChecks(state.checks,yest), tChecks=dayChecks(state.checks,today);
    return {date:yest,units:units,pendingUnits:units.filter(function(u){return !u.doneToday;}).length,
      yesterdayChecksDone:yChecks.overall.done,yesterdayChecksPercent:yChecks.overall.percent,todayChecksPercent:tChecks.overall.percent};
  }
  function smartSuggestions(state,today,hour){
    var d=dashboard(state,today), exp=expiryAlerts(state.expiry,today), out=[];
    function add(id,priority,reason){out.push({id:id,priority:priority,reason:reason});}
    if(d.openAlerts.length)add('alerts',100,'open-alerts');
    if(!d.fitnessToday)add('fitness',95,'fitness-missing');
    if(d.missingEquipment.length)add('temps',90,'temps-missing');
    if(exp.some(function(e){return e.status==='expired'||e.status==='today';}))add('expiry',85,'expiry-urgent');
    if(d.checks.opening.percent<100)add('opening',80,'opening-left');
    if((state.allergenChanges||[]).length&&pendingChanges(state.allergenChanges,state.staff).length)add('change-guard',75,'change-pending');
    if(d.cookingOpen&&d.cookingOpen.length)add('cooking',72,'cooking-open');
    if(certAlerts(state.dishes,today).length)add('diet',78,'cert-expiry');
    if(hour>=17&&d.checks.closing.percent<100)add('closing',70,'closing-time');
    if(hour>=18)add('rescue',65,'rescue-evening');
    if(d.checks.cleaning.percent<100)add('cleaning',60,'cleaning-left');
    if(!(state.game&&state.game.challengeDone&&state.game.challengeDone[today]))add('challenge',50,'challenge-open');
    if(state.mode!=='demo'&&backupDue(state.settings&&state.settings.lastBackup,today,state.settings&&state.settings.backupEveryDays))add('backup',45,'backup-due');
    add('ask',30,'ask-saffy'); add('games',20,'train');
    var seen={};return out.filter(function(x){if(seen[x.id])return false;seen[x.id]=true;return true;}).sort(function(a,b){return b.priority-a.priority;});
  }
  function togglePin(pins,id){var a=(pins||[]).slice(),i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.unshift(id);return a.slice(0,12);}
  function pushRecent(recent,id){return [id].concat((recent||[]).filter(function(x){return x!==id;})).slice(0,10);}
  var api={ALLERGENS:ALLERGENS,TEMP_RULES:TEMP_RULES,CHECKS:CHECKS,evaluateTemp:evaluateTemp,evaluateRange:evaluateRange,logOk:logOk,validAllergens:validAllergens,dishSummary:dishSummary,filterDishes:filterDishes,checklistProgress:checklistProgress,dayChecks:dayChecks,encodeMenu:encodeMenu,decodeMenu:decodeMenu,tempStats:tempStats,addDays:addDays,lastNDates:lastNDates,equipmentById:equipmentById,dashboard:dashboard,weeklyReport:weeklyReport,useByDate:useByDate,backupDue:backupDue,daysBetween:daysBetween,complianceTrend:complianceTrend,sparkline:sparkline,checkStreak:checkStreak,points:points,expiryStatus:expiryStatus,expiryAlerts:expiryAlerts,nextDue:nextDue,searchDishes:searchDishes,TIPS:TIPS,tipOfDay:tipOfDay,BADGES:BADGES,earnedBadges:earnedBadges,CHALLENGES:CHALLENGES,dailyChallenge:dailyChallenge,shuffled:shuffled,GAME_DISHES:GAME_DISHES,allergenRound:allergenRound,TEMP_QUIZ:TEMP_QUIZ,tempQuizRound:tempQuizRound,HAZARDS:HAZARDS,gaugePercent:gaugePercent,normalizeSearch:normalizeSearch,searchCatalog:searchCatalog,logLink:logLink,waPhone:waPhone,waLink:waLink,handoverText:handoverText,INGREDIENTS:INGREDIENTS,detectAllergens:detectAllergens,dangerZone:dangerZone,inspectorQuestions:inspectorQuestions,guestAllergenCheck:guestAllergenCheck,safeDishesForGuest:safeDishesForGuest,SYMPTOMS:SYMPTOMS,validSymptoms:validSymptoms,fitnessStatus:fitnessStatus,fitnessSummary:fitnessSummary,COOK_TARGET:COOK_TARGET,evaluateCooking:evaluateCooking,cookingStats:cookingStats,allergenDiff:allergenDiff,changePending:changePending,pendingChanges:pendingChanges,CO2_PER_MEAL:CO2_PER_MEAL,rescueStats:rescueStats,rescueText:rescueText,askIntent:askIntent,routineTracker:routineTracker,repeatPlan:repeatPlan,smartSuggestions:smartSuggestions,togglePin:togglePin,pushRecent:pushRecent,DIETS:DIETS,DIET_FLAGS:DIET_FLAGS,CERT_STATUSES:CERT_STATUSES,KOSHER_TYPES:KOSHER_TYPES,validDiets:validDiets,validDietFlags:validDietFlags,dishDiet:dishDiet,certState:certState,certAlerts:certAlerts,filterDiet:filterDiet,detectDietFlags:detectDietFlags};
  if (typeof module!=='undefined'&&module.exports) module.exports=api;
  root.SafePlateCore=api;
})(typeof window!=='undefined'?window:globalThis);
