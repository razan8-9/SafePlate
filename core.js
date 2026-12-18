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
    coldDisplay: {min:0, max:8, label:'Cold display 0–8°C'}
  };
  function evaluateTemp(type, value) {
    var rule = TEMP_RULES[type];
    if (!rule) return {ok:false, status:'unknown-type'};
    var v = Number(value);
    if (!isFinite(v)) return {ok:false, status:'invalid'};
    if (v < rule.min) return {ok:false, status:'too-cold', rule:rule};
    if (v > rule.max) return {ok:false, status:'too-warm', rule:rule};
    return {ok:true, status:'in-range', rule:rule};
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
  function checklistProgress(items, done) {
    var total=(items||[]).length, count=(items||[]).filter(function(i){return done&&done[i];}).length;
    return {done:count, total:total, percent: total?Math.round(count/total*100):100, complete: total>0&&count===total};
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
      obj.dishes = obj.dishes.map(function(d){return {name:String(d.name||''), price:d.price||'', allergens:validAllergens(d.allergens)};});
      return obj;
    } catch(e){ return null; }
  }
  function tempStats(logs) {
    var total=(logs||[]).length, out=(logs||[]).filter(function(l){return !evaluateTemp(l.type,l.value).ok;}).length;
    return {total:total, outOfRange:out, inRange:total-out, compliance: total?Math.round((total-out)/total*100):100};
  }
  var api={ALLERGENS:ALLERGENS,TEMP_RULES:TEMP_RULES,evaluateTemp:evaluateTemp,validAllergens:validAllergens,dishSummary:dishSummary,filterDishes:filterDishes,checklistProgress:checklistProgress,encodeMenu:encodeMenu,decodeMenu:decodeMenu,tempStats:tempStats};
  if (typeof module!=='undefined'&&module.exports) module.exports=api;
  root.SafePlateCore=api;
})(typeof window!=='undefined'?window:globalThis);
