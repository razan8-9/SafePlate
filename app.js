(function(){
'use strict';
var C=window.SafePlateCore;
var I={
en:{tag:'HACCP + allergen kit',today:'Today',temps:'Temps',dishes:'Dishes',menu:'QR Menu',export:'Export',hello:'Food safety, without the paper pile',sub:'Log temperatures, tick HACCP checks, build your allergen matrix and share a QR menu — on your phone, offline, in Arabic, Hebrew and English.',business:'Business name',opening:'Opening checks',closing:'Closing checks',cleaning:'Cleaning checks',done:'done',tempLog:'Temperature log',unit:'Unit',type:'Type',value:'Temperature °C',note:'Corrective action / note',add:'Add log',inRange:'In range',out:'OUT OF RANGE',history:'History',compliance:'In-range',logs:'Logs',alerts:'Alerts',dishName:'Dish name',price:'Price',allergens:'Contains (tap allergens)',addDish:'Add dish',matrix:'Allergen matrix',labels:'Printable labels',print:'Print',qrTitle:'Customer QR allergen menu',qrSub:'The menu is encoded inside the link itself — no account, no server. Print the QR for tables or share the link.',copy:'Copy menu link',copied:'Link copied',avoid:'Hide dishes containing:',safeFor:'Showing dishes without selected allergens',contains:'Contains',none:'No listed allergens',exportTitle:'Inspection pack',exportSub:'Print a summary for an inspector, or export/import all records as JSON.',download:'Download JSON',import:'Import JSON',printPack:'Print inspection pack',reset:'Reset sample data',disclaimer:'SafePlate helps you keep HACCP-style records. It is not certification, inspection, or legal advice. Always follow your local Ministry of Health / municipal requirements and verify allergen information for every dish.',sample:'Sample café data is loaded — edit it to make it yours.',saved:'Saved on this phone',fridge:'Fridge',freezer:'Freezer',hot:'Hot holding',coldDisplay:'Cold display',date:'Date',delete:'Delete',customerMenu:'Allergen menu',back:'Open SafePlate'},
ar:{tag:'عدة HACCP والحساسية',today:'اليوم',temps:'الحرارة',dishes:'الأطباق',menu:'قائمة QR',export:'تصدير',hello:'سلامة الغذاء، بدون أكوام الورق',sub:'سجّل درجات الحرارة، أكمل فحوصات HACCP، ابنِ جدول مسببات الحساسية وشارك قائمة QR — على هاتفك، دون إنترنت، بالعربية والعبرية والإنجليزية.',business:'اسم المحل',opening:'فحوصات الافتتاح',closing:'فحوصات الإغلاق',cleaning:'فحوصات التنظيف',done:'أُنجز',tempLog:'سجل درجات الحرارة',unit:'الوحدة',type:'النوع',value:'الحرارة °C',note:'إجراء تصحيحي / ملاحظة',add:'إضافة سجل',inRange:'ضمن النطاق',out:'خارج النطاق',history:'السجل',compliance:'ضمن النطاق',logs:'سجلات',alerts:'تنبيهات',dishName:'اسم الطبق',price:'السعر',allergens:'يحتوي على (اضغط)',addDish:'إضافة طبق',matrix:'جدول الحساسية',labels:'ملصقات للطباعة',print:'طباعة',qrTitle:'قائمة حساسية للزبائن QR',qrSub:'القائمة مشفرة داخل الرابط نفسه — بدون حساب وبدون خادم. اطبع QR للطاولات أو شارك الرابط.',copy:'نسخ رابط القائمة',copied:'نُسخ الرابط',avoid:'إخفاء الأطباق التي تحتوي:',safeFor:'عرض الأطباق بدون المسببات المختارة',contains:'يحتوي على',none:'لا مسببات مذكورة',exportTitle:'ملف التفتيش',exportSub:'اطبع ملخصًا للمفتش، أو صدّر/استورد كل السجلات JSON.',download:'تنزيل JSON',import:'استيراد JSON',printPack:'طباعة ملف التفتيش',reset:'إعادة بيانات العينة',disclaimer:'يساعدك SafePlate على حفظ سجلات بأسلوب HACCP. ليس شهادة أو تفتيشًا أو استشارة قانونية. اتبع دائمًا متطلبات وزارة الصحة والبلدية وتحقق من معلومات الحساسية لكل طبق.',sample:'بيانات مقهى تجريبية محملة — عدّلها لتصبح بياناتك.',saved:'حُفظ على هذا الهاتف',fridge:'ثلاجة',freezer:'مجمد',hot:'حفظ ساخن',coldDisplay:'عرض بارد',date:'التاريخ',delete:'حذف',customerMenu:'قائمة الحساسية',back:'فتح SafePlate'},
he:{tag:'ערכת HACCP ואלרגנים',today:'היום',temps:'טמפרטורות',dishes:'מנות',menu:'תפריט QR',export:'ייצוא',hello:'בטיחות מזון, בלי ערמות נייר',sub:'רשמו טמפרטורות, סמנו בדיקות HACCP, בנו מטריצת אלרגנים ושתפו תפריט QR — בטלפון, אופליין, בערבית, עברית ואנגלית.',business:'שם העסק',opening:'בדיקות פתיחה',closing:'בדיקות סגירה',cleaning:'בדיקות ניקיון',done:'בוצע',tempLog:'יומן טמפרטורות',unit:'יחידה',type:'סוג',value:'טמפרטורה °C',note:'פעולה מתקנת / הערה',add:'הוספת רישום',inRange:'בתחום',out:'מחוץ לתחום',history:'היסטוריה',compliance:'בתחום',logs:'רישומים',alerts:'חריגות',dishName:'שם המנה',price:'מחיר',allergens:'מכיל (לחצו על אלרגנים)',addDish:'הוספת מנה',matrix:'מטריצת אלרגנים',labels:'תוויות להדפסה',print:'הדפסה',qrTitle:'תפריט אלרגנים ללקוחות QR',qrSub:'התפריט מקודד בתוך הקישור עצמו — בלי חשבון ובלי שרת. הדפיסו QR לשולחנות או שתפו קישור.',copy:'העתקת קישור תפריט',copied:'הקישור הועתק',avoid:'הסתרת מנות המכילות:',safeFor:'מציג מנות ללא האלרגנים שנבחרו',contains:'מכיל',none:'אין אלרגנים רשומים',exportTitle:'תיק ביקורת',exportSub:'הדפיסו סיכום למבקר, או ייצאו/ייבאו את כל הרשומות כ-JSON.',download:'הורדת JSON',import:'ייבוא JSON',printPack:'הדפסת תיק ביקורת',reset:'איפוס נתוני דוגמה',disclaimer:'SafePlate עוזר לשמור רשומות בסגנון HACCP. זו אינה הסמכה, ביקורת או ייעוץ משפטי. פעלו תמיד לפי דרישות משרד הבריאות והרשות המקומית ואמתו מידע אלרגנים לכל מנה.',sample:'נטענו נתוני בית קפה לדוגמה — ערכו אותם לשלכם.',saved:'נשמר בטלפון זה',fridge:'מקרר',freezer:'מקפיא',hot:'החזקה חמה',coldDisplay:'תצוגה קרה',date:'תאריך',delete:'מחיקה',customerMenu:'תפריט אלרגנים',back:'פתיחת SafePlate'}};
var CHECKS={
opening:['Wash hands, clean uniform/apron','Check fridge/freezer temps','Check use-by dates, discard expired','Sanitize work surfaces','Check pest signs / doors closed'],
closing:['Cool/store leftovers labeled + dated','Clean + sanitize surfaces & boards','Empty bins, replace liners','Final fridge/freezer temp check','Lights/gas/water off, doors locked'],
cleaning:['Boards + knives washed/sanitized','Fridge shelves wiped, spills cleaned','Floor swept + mopped','Toilets cleaned + stocked','Grease/hood area wiped']};
function sample(){var today=new Date().toISOString().slice(0,10);return{business:'Café Carmel — Haifa (sample)',lang:'en',temps:[
{date:today,time:'08:00',unit:'Main fridge',type:'fridge',value:3.8,note:''},
{date:today,time:'08:05',unit:'Freezer',type:'freezer',value:-19.5,note:''},
{date:today,time:'12:30',unit:'Soup bain-marie',type:'hot',value:68,note:''},
{date:today,time:'13:00',unit:'Dessert display',type:'coldDisplay',value:9.2,note:'Moved cakes to fridge, called technician'}],
checks:{},dishes:[
{name:'Hummus + pita',price:'₪32',allergens:['sesame','gluten']},
{name:'Shakshuka',price:'₪46',allergens:['eggs']},
{name:'Grilled fish + tahini',price:'₪78',allergens:['fish','sesame']},
{name:'Cheese bourekas',price:'₪18',allergens:['gluten','milk','eggs','sesame']},
{name:'Garden salad',price:'₪38',allergens:[]},
{name:'Almond cake',price:'₪26',allergens:['nuts','eggs','milk','gluten']}]};}
var state;try{state=JSON.parse(localStorage.getItem('safeplate-v1'))||sample();}catch(e){state=sample();}
var tab='today', avoid=[], newAllergens=[], draftDish={name:'',price:''};
function save(){try{localStorage.setItem('safeplate-v1',JSON.stringify(state));}catch(e){} toast(t().saved);}
function t(){return I[state.lang]||I.en;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function toast(m){var el=document.getElementById('toast');el.textContent=m;el.classList.add('show');setTimeout(function(){el.classList.remove('show');},1600);}
function allergen(id){return C.ALLERGENS.filter(function(a){return a.id===id;})[0];}
function pills(list){if(!list.length)return '<span class="pill">✓ '+t().none+'</span>';return list.map(function(id){var a=allergen(id);return '<span class="pill">'+a.icon+' '+esc(a[state.lang]||a.en)+'</span>';}).join('');}
function todayStr(){return new Date().toISOString().slice(0,10);}
function renderTabs(){var tabs=[['today','✅',t().today],['temps','🌡️',t().temps],['dishes','🍽️',t().dishes],['menu','📱',t().menu],['export','🗂️',t().export]];
document.getElementById('tabs').innerHTML=tabs.map(function(x){return '<button data-tab="'+x[0]+'" class="'+(tab===x[0]?'active':'')+'"><span>'+x[1]+'</span>'+x[2]+'</button>';}).join('');
document.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){tab=b.dataset.tab;render();window.scrollTo(0,0);};});}
function checkSection(key,title){var day=todayStr();state.checks[day]=state.checks[day]||{};var done=state.checks[day][key]||{};var p=C.checklistProgress(CHECKS[key],done);
return '<section class="card"><h2>'+title+' · '+p.done+'/'+p.total+'</h2><div class="progress"><i style="width:'+p.percent+'%"></i></div>'+
CHECKS[key].map(function(item,i){return '<label class="check"><input type="checkbox" data-check="'+key+':'+i+'" '+(done[item]?'checked':'')+'><span>'+esc(item)+'</span></label>';}).join('')+'</section>';}
function viewToday(){return '<section class="card"><h1>'+t().hello+'</h1><p>'+t().sub+'</p><p class="muted">'+t().sample+'</p><label>'+t().business+'</label><input id="biz" value="'+esc(state.business)+'"></section>'+
checkSection('opening','🌅 '+t().opening)+checkSection('cleaning','🧼 '+t().cleaning)+checkSection('closing','🌙 '+t().closing)+
'<p class="disclaimer">'+t().disclaimer+'</p>';}
function viewTemps(){var s=C.tempStats(state.temps);var rows=state.temps.slice().reverse().map(function(l,ri){var i=state.temps.length-1-ri;var e=C.evaluateTemp(l.type,l.value);
return '<tr><td>'+esc(l.date)+' '+esc(l.time||'')+'</td><td>'+esc(l.unit)+'<br><span class="muted">'+t()[l.type]+'</span></td><td><b>'+esc(l.value)+'°C</b><br><span class="'+(e.ok?'ok':'bad')+'">'+(e.ok?'✓ '+t().inRange:'⚠️ '+t().out)+'</span>'+(l.note?'<br>'+esc(l.note):'')+'</td><td><button class="btn secondary" data-del-temp="'+i+'">🗑️</button></td></tr>';}).join('');
var chart=state.temps.slice(-12).map(function(l){var e=C.evaluateTemp(l.type,l.value);var h=Math.max(8,Math.min(90,Math.abs(Number(l.value))*2+18));return '<div title="'+esc(l.unit)+' '+l.value+'°C" style="flex:1;text-align:center"><div style="height:96px;display:flex;align-items:flex-end"><div style="width:100%;height:'+h+'px;border-radius:8px 8px 0 0;background:'+(e.ok?'#0f766e':'#dc2626')+'"></div></div><small>'+esc(l.value)+'°</small></div>';}).join('');
return '<section class="card"><h1>🌡️ '+t().tempLog+'</h1><div class="stat"><div><b>'+s.total+'</b>'+t().logs+'</div><div><b>'+s.compliance+'%</b>'+t().compliance+'</div><div><b>'+s.outOfRange+'</b>'+t().alerts+'</div></div>'+
'<div class="row" style="align-items:flex-end;margin-top:14px">'+chart+'</div></section>'+
'<section class="card"><label>'+t().unit+'</label><input id="t-unit" value="Main fridge"><label>'+t().type+'</label><select id="t-type">'+Object.keys(C.TEMP_RULES).map(function(k){return '<option value="'+k+'">'+t()[k]+' — '+C.TEMP_RULES[k].label+'</option>';}).join('')+'</select>'+
'<label>'+t().value+'</label><input id="t-value" type="number" step="0.1" inputmode="decimal" value="4.0"><label>'+t().note+'</label><input id="t-note" placeholder="e.g. moved food, called technician"><p><button class="btn" id="add-temp">➕ '+t().add+'</button></p><div id="temp-feedback"></div></section>'+
'<section class="card"><h2>'+t().history+'</h2><div class="scroll"><table><tr><th>'+t().date+'</th><th>'+t().unit+'</th><th>°C</th><th></th></tr>'+rows+'</table></div></section>';}
function viewDishes(){var head=C.ALLERGENS.map(function(a){return '<th title="'+esc(a.en)+'">'+a.icon+'</th>';}).join('');
var rows=state.dishes.map(function(d,i){return '<tr><td><b>'+esc(d.name)+'</b><br>'+esc(d.price)+'</td>'+C.ALLERGENS.map(function(a){return '<td>'+(d.allergens.indexOf(a.id)>=0?'●':'·')+'</td>';}).join('')+'<td><button class="btn secondary" data-del-dish="'+i+'">🗑️</button></td></tr>';}).join('');
return '<section class="card"><h1>🍽️ '+t().dishes+'</h1><label>'+t().dishName+'</label><input id="d-name" placeholder="e.g. Lentil soup" value="'+esc(draftDish.name)+'"><label>'+t().price+'</label><input id="d-price" placeholder="₪38" value="'+esc(draftDish.price)+'"><label>'+t().allergens+'</label><div>'+
C.ALLERGENS.map(function(a){return '<button type="button" class="pill '+(newAllergens.indexOf(a.id)>=0?'on':'')+'" data-new-allergen="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+
'</div><p><button class="btn" id="add-dish">➕ '+t().addDish+'</button></p></section>'+
'<section class="card"><h2>'+t().matrix+'</h2><div class="scroll"><table><tr><th>'+t().dishName+'</th>'+head+'<th></th></tr>'+rows+'</table></div><p class="muted">● = '+t().contains+'</p></section>'+
'<section class="card"><div class="row"><h2 class="grow">'+t().labels+'</h2><button class="btn secondary no-print" onclick="window.print()">🖨️ '+t().print+'</button></div><div class="labelgrid">'+
state.dishes.map(function(d){return '<div class="foodlabel"><b>'+esc(d.name)+'</b> · '+esc(d.price)+'<br><small>'+esc(state.business)+' · '+todayStr()+'</small><div>'+pills(d.allergens)+'</div></div>';}).join('')+'</div></section>';}
function menuLink(){var menu={business:state.business,dishes:state.dishes};return location.origin+location.pathname+'#menu='+C.encodeMenu(menu);}
function viewMenu(){var shown=C.filterDishes(state.dishes,avoid);
return '<section class="card"><h1>📱 '+t().qrTitle+'</h1><p>'+t().qrSub+'</p><canvas id="qr" width="260" height="260"></canvas><label>Link</label><input id="menu-link" readonly value="'+esc(menuLink())+'"><p class="row"><button class="btn" id="copy-link">🔗 '+t().copy+'</button><button class="btn secondary" onclick="window.print()">🖨️ '+t().print+' QR</button></p></section>'+
'<section class="card"><h2>'+t().avoid+'</h2><div>'+C.ALLERGENS.map(function(a){return '<button class="pill '+(avoid.indexOf(a.id)>=0?'on':'')+'" data-avoid="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+'</div><p class="muted">'+t().safeFor+' · '+shown.length+'/'+state.dishes.length+'</p>'+
shown.map(function(d){return '<div class="check"><div class="grow"><b>'+esc(d.name)+'</b> · '+esc(d.price)+'<div>'+pills(d.allergens)+'</div></div></div>';}).join('')+'</section><p class="disclaimer">'+t().disclaimer+'</p>';}
function viewExport(){var s=C.tempStats(state.temps);var day=todayStr();var checks=state.checks[day]||{};
var checkHtml=Object.keys(CHECKS).map(function(k){var p=C.checklistProgress(CHECKS[k],checks[k]||{});return '<tr><td>'+t()[k]+'</td><td>'+p.done+'/'+p.total+' ('+p.percent+'%)</td></tr>';}).join('');
return '<section class="card"><h1>🗂️ '+t().exportTitle+'</h1><p>'+t().exportSub+'</p><p class="row no-print"><button class="btn" onclick="window.print()">🖨️ '+t().printPack+'</button><button class="btn secondary" id="download">⬇️ '+t().download+'</button></p>'+
'<label class="no-print">'+t().import+'</label><input class="no-print" type="file" id="import" accept="application/json"><p class="no-print"><button class="btn warn" id="reset">'+t().reset+'</button></p></section>'+
'<section class="card"><h2>'+esc(state.business)+'</h2><p>'+t().date+': '+day+'</p><div class="stat"><div><b>'+s.total+'</b>'+t().logs+'</div><div><b>'+s.compliance+'%</b>'+t().compliance+'</div><div><b>'+state.dishes.length+'</b>'+t().dishes+'</div></div>'+
'<h3>'+t().today+'</h3><table>'+checkHtml+'</table><h3>'+t().matrix+'</h3>'+state.dishes.map(function(d){return '<p><b>'+esc(d.name)+'</b> — '+pills(d.allergens)+'</p>';}).join('')+
'<h3>'+t().history+'</h3><div class="scroll"><table>'+state.temps.slice().reverse().map(function(l){var e=C.evaluateTemp(l.type,l.value);return '<tr><td>'+esc(l.date)+' '+esc(l.time||'')+'</td><td>'+esc(l.unit)+'</td><td>'+esc(l.value)+'°C</td><td class="'+(e.ok?'ok':'bad')+'">'+(e.ok?'✓':'⚠️')+'</td><td>'+esc(l.note||'')+'</td></tr>';}).join('')+'</table></div>'+
'<p class="disclaimer">'+t().disclaimer+'</p></section>';}
function viewCustomer(menu){var shown=C.filterDishes(menu.dishes,avoid);
document.getElementById('tabs').style.display='none';
return '<section class="card"><h1>🍽️ '+esc(menu.business||'Menu')+'</h1><h2>'+t().customerMenu+'</h2><p>'+t().avoid+'</p><div>'+
C.ALLERGENS.map(function(a){return '<button class="pill '+(avoid.indexOf(a.id)>=0?'on':'')+'" data-avoid="'+a.id+'">'+a.icon+' '+esc(a[state.lang]||a.en)+'</button>';}).join('')+'</div>'+
shown.map(function(d){return '<div class="check"><div class="grow"><b>'+esc(d.name)+'</b> · '+esc(d.price)+'<div>'+pills(d.allergens)+'</div></div></div>';}).join('')+
'<p class="disclaimer">'+t().disclaimer+'</p><p><a href="'+location.pathname+'">'+t().back+'</a></p></section>';}
function bind(){
document.querySelectorAll('[data-lang]').forEach(function(b){b.classList.toggle('active',b.dataset.lang===state.lang);b.onclick=function(){state.lang=b.dataset.lang;save();render();};});
var biz=document.getElementById('biz');if(biz)biz.onchange=function(){state.business=biz.value;save();};
document.querySelectorAll('[data-check]').forEach(function(cb){cb.onchange=function(){var p=cb.dataset.check.split(':');var day=todayStr();state.checks[day]=state.checks[day]||{};state.checks[day][p[0]]=state.checks[day][p[0]]||{};state.checks[day][p[0]][CHECKS[p[0]][Number(p[1])]]=cb.checked;save();render();};});
var addT=document.getElementById('add-temp');if(addT)addT.onclick=function(){var type=document.getElementById('t-type').value;var value=Number(document.getElementById('t-value').value);var e=C.evaluateTemp(type,value);
state.temps.push({date:todayStr(),time:new Date().toTimeString().slice(0,5),unit:document.getElementById('t-unit').value||t()[type],type:type,value:value,note:document.getElementById('t-note').value});save();render();
setTimeout(function(){var f=document.getElementById('temp-feedback');if(f)f.innerHTML='<p class="'+(e.ok?'ok':'bad')+'">'+(e.ok?'✓ '+t().inRange:'⚠️ '+t().out+' — '+t().note)+'</p>';},30);};
document.querySelectorAll('[data-del-temp]').forEach(function(b){b.onclick=function(){state.temps.splice(Number(b.dataset.delTemp),1);save();render();};});
var dn=document.getElementById('d-name');if(dn)dn.oninput=function(){draftDish.name=dn.value;};var dp=document.getElementById('d-price');if(dp)dp.oninput=function(){draftDish.price=dp.value;};
document.querySelectorAll('[data-new-allergen]').forEach(function(b){b.onclick=function(){var dn2=document.getElementById('d-name');if(dn2)draftDish.name=dn2.value;var dp2=document.getElementById('d-price');if(dp2)draftDish.price=dp2.value;var id=b.dataset.newAllergen;var i=newAllergens.indexOf(id);if(i>=0)newAllergens.splice(i,1);else newAllergens.push(id);render();};});
var addD=document.getElementById('add-dish');if(addD)addD.onclick=function(){var name=document.getElementById('d-name').value.trim();if(!name){toast(t().dishName+'?');return;}state.dishes.push({name:name,price:document.getElementById('d-price').value,allergens:newAllergens.slice()});newAllergens=[];draftDish={name:'',price:''};save();render();};
document.querySelectorAll('[data-del-dish]').forEach(function(b){b.onclick=function(){state.dishes.splice(Number(b.dataset.delDish),1);save();render();};});
document.querySelectorAll('[data-avoid]').forEach(function(b){b.onclick=function(){var id=b.dataset.avoid;var i=avoid.indexOf(id);if(i>=0)avoid.splice(i,1);else avoid.push(id);render();};});
var copy=document.getElementById('copy-link');if(copy)copy.onclick=function(){var link=menuLink();if(navigator.clipboard)navigator.clipboard.writeText(link);toast(t().copied);};
var qr=document.getElementById('qr');if(qr&&window.QRCode&&QRCode.toCanvas)QRCode.toCanvas(qr,menuLink(),{width:260,margin:2},function(){});
var dl=document.getElementById('download');if(dl)dl.onclick=function(){var blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='safeplate-records.json';a.click();};
var imp=document.getElementById('import');if(imp)imp.onchange=function(){var f=imp.files[0];if(!f)return;f.text().then(function(txt){try{var obj=JSON.parse(txt);if(obj&&Array.isArray(obj.dishes)&&Array.isArray(obj.temps)){state=obj;save();render();}}catch(e){toast('Invalid JSON');}});};
var rs=document.getElementById('reset');if(rs)rs.onclick=function(){var lang=state.lang;state=sample();state.lang=lang;save();render();};
}
function render(){
document.documentElement.lang=state.lang;document.documentElement.dir=(state.lang==='en')?'ltr':'rtl';
document.getElementById('tagline').textContent=t().tag;
var hash=location.hash.match(/menu=([A-Za-z0-9_-]+)/);var menu=hash?C.decodeMenu(hash[1]):null;
if(menu){document.getElementById('app').innerHTML=viewCustomer(menu);bind();return;}
document.getElementById('tabs').style.display='grid';renderTabs();
document.getElementById('app').innerHTML=tab==='today'?viewToday():tab==='temps'?viewTemps():tab==='dishes'?viewDishes():tab==='menu'?viewMenu():viewExport();
bind();
}
window.addEventListener('hashchange',render);
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(function(){});
render();
})();
