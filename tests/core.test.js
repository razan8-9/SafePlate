const assert=require('assert'); const C=require('../core.js'); let n=0; const t=(name,fn)=>{fn();n++;console.log('ok',name)};
t('14 allergens',()=>assert.strictEqual(C.ALLERGENS.length,14));
t('fridge in range',()=>assert.strictEqual(C.evaluateTemp('fridge',4).ok,true));
t('fridge too warm',()=>assert.strictEqual(C.evaluateTemp('fridge',8).status,'too-warm'));
t('freezer ok',()=>assert.strictEqual(C.evaluateTemp('freezer',-20).ok,true));
t('hot cold',()=>assert.strictEqual(C.evaluateTemp('hot',50).status,'too-cold'));
t('invalid temp',()=>assert.strictEqual(C.evaluateTemp('fridge','x').status,'invalid'));
t('custom equipment range',()=>{const eq={type:'custom',min:2,max:4};assert.strictEqual(C.evaluateTemp('custom',3,eq).ok,true);assert.strictEqual(C.evaluateTemp('custom',4.5,eq).ok,false)});
t('valid allergens filter',()=>assert.deepStrictEqual(C.validAllergens(['milk','bogus','sesame']),['milk','sesame']));
t('filter dishes avoid sesame',()=>{const d=[{name:'A',allergens:['sesame']},{name:'B',allergens:['milk']}];assert.deepStrictEqual(C.filterDishes(d,['sesame']).map(x=>x.name),['B'])});
t('checklist trilingual items',()=>{Object.values(C.CHECKS).flat().forEach(i=>{assert.ok(i.en&&i.ar&&i.he,i.id)})});
t('checklist progress v2 objects',()=>assert.strictEqual(C.checklistProgress(C.CHECKS.opening,{hands:{done:true,staff:'RJ'}}).done,1));
t('checklist progress v1 text keys',()=>assert.strictEqual(C.checklistProgress(C.CHECKS.opening,{'Wash hands, clean uniform / apron':true}).done,1));
t('encode/decode menu unicode + address',()=>{const m={business:'مقهى חיפה',address:'Haifa',dishes:[{name:'حمص',price:'₪32',desc:'tasty',allergens:['sesame','bogus']}]};const d=C.decodeMenu(C.encodeMenu(m));assert.strictEqual(d.address,'Haifa');assert.strictEqual(d.dishes[0].desc,'tasty');assert.deepStrictEqual(d.dishes[0].allergens,['sesame'])});
t('decode garbage null',()=>assert.strictEqual(C.decodeMenu('!!!'),null));
t('temp stats with equipment ranges',()=>{const eq={e1:{id:'e1',type:'custom',min:2,max:4}};const s=C.tempStats([{equipmentId:'e1',value:3},{equipmentId:'e1',value:9}],eq);assert.strictEqual(s.compliance,50)});
const state={equipment:[{id:'f1',name:'Fridge',type:'fridge',min:0,max:5,active:true},{id:'f2',name:'Freezer',type:'freezer',min:-30,max:-18,active:true}],
temps:[{date:'2026-12-18',equipmentId:'f1',type:'fridge',value:9,status:'open'},{date:'2026-12-17',equipmentId:'f2',type:'freezer',value:-20}],
checks:{'2026-12-18':{opening:{hands:{done:true}}}}};
t('dashboard missing equipment + open alert',()=>{const d=C.dashboard(state,'2026-12-18');assert.strictEqual(d.equipmentLogged,1);assert.strictEqual(d.missingEquipment[0].id,'f2');assert.strictEqual(d.openAlerts.length,1);assert.strictEqual(d.checks.overall.done,1)});
t('resolved alert not open',()=>{const s2=JSON.parse(JSON.stringify(state));s2.temps[0].status='resolved';assert.strictEqual(C.dashboard(s2,'2026-12-18').openAlerts.length,0)});
t('weekly report 7 days',()=>{const w=C.weeklyReport(state,'2026-12-18');assert.strictEqual(w.days.length,7);assert.strictEqual(w.totalLogs,2);assert.strictEqual(w.compliance,50)});
t('use-by date',()=>assert.strictEqual(C.useByDate('2026-12-18',3),'2026-12-21'));
t('backup due',()=>{assert.strictEqual(C.backupDue(null,'2026-12-18',7),true);assert.strictEqual(C.backupDue('2026-12-17','2026-12-18',7),false);assert.strictEqual(C.backupDue('2026-12-01','2026-12-18',7),true)});
t('trend 14 days + null compliance',()=>{const tr=C.complianceTrend(state,'2026-12-18',14);assert.strictEqual(tr.length,14);assert.strictEqual(tr[13].compliance,0);assert.strictEqual(tr[0].compliance,null)});
t('sparkline per equipment',()=>{assert.strictEqual(C.sparkline(state,'f1').length,1)});
t('streak counts full days, today in progress ok',()=>{const full={};Object.values(C.CHECKS).forEach(()=>{});const mk=()=>{const d={};Object.keys(C.CHECKS).forEach(k=>{d[k]={};C.CHECKS[k].forEach(i=>d[k][i.id]={done:true})});return d};const checks={'2026-12-16':mk(),'2026-12-17':mk(),'2026-12-18':{opening:{hands:{done:true}}}};assert.strictEqual(C.checkStreak(checks,'2026-12-18'),2);assert.strictEqual(C.checkStreak({},'2026-12-18'),0)});
t('points + level',()=>{const p=C.points(state);assert.ok(p.points>0&&p.level>=1)});
t('expiry status buckets',()=>{assert.strictEqual(C.expiryStatus({opened:'2026-12-15',days:3},'2026-12-18').status,'today');assert.strictEqual(C.expiryStatus({opened:'2026-12-10',days:3},'2026-12-18').status,'expired');assert.strictEqual(C.expiryStatus({opened:'2026-12-18',days:5},'2026-12-18').status,'ok');assert.strictEqual(C.expiryStatus({opened:'2026-12-18',days:5,used:true},'2026-12-18').status,'used')});
t('expiry alerts sorted',()=>{const a=C.expiryAlerts([{name:'a',opened:'2026-12-18',days:1},{name:'b',opened:'2026-12-10',days:1},{name:'c',opened:'2026-12-18',days:30}],'2026-12-18');assert.deepStrictEqual(a.map(x=>x.item.name),['b','a'])});
t('next due overdue',()=>{const nd=C.nextDue({date:'2026-11-18',everyDays:30},'2026-12-18');assert.strictEqual(nd.due,'2026-12-18');assert.strictEqual(C.nextDue({date:'2026-12-18',everyDays:0},'2026-12-18'),null)});
t('search dishes',()=>{assert.strictEqual(C.searchDishes([{name:'Hummus',desc:'tahini'},{name:'Salad'}],'tahini').length,1);assert.strictEqual(C.searchDishes([{name:'Hummus'}],'').length,1)});
t('tips trilingual + rotates',()=>{C.TIPS.forEach(x=>assert.ok(x.en&&x.ar&&x.he));assert.ok(C.tipOfDay('2026-12-18').en)});
console.log(n+' tests passed');
// --- v7 fun layer ---
t('badges trilingual + earned logic',()=>{C.BADGES.forEach(b=>assert.ok(b.en&&b.ar&&b.he&&b.hint.en&&b.hint.ar&&b.hint.he,b.id));
  const st={equipment:[],temps:[{type:'fridge',value:3}],checks:{},dishes:[1,2,3,4,5].map(i=>({name:'d'+i})),game:{points:0,wins:{quiz:1}}};
  const e=C.earnedBadges(st,'2026-12-18');assert.strictEqual(e.length,19);
  assert.ok(e.find(b=>b.id==='first-log').earned&&e.find(b=>b.id==='quiz-whiz').earned&&e.find(b=>b.id==='menu-maker').earned);
  assert.ok(!e.find(b=>b.id==='temp-pro').earned)});
t('daily challenge deterministic trilingual',()=>{const a=C.dailyChallenge('2026-12-18');assert.strictEqual(a.id,C.dailyChallenge('2026-12-18').id);C.CHALLENGES.forEach(c=>assert.ok(c.en&&c.ar&&c.he))});
t('allergen round has correct in options, no dup allergens of dish',()=>{for(let s=1;s<30;s++){const r=C.allergenRound(s*13);assert.strictEqual(r.options.length,4);assert.ok(r.options.includes(r.correct));assert.strictEqual(new Set(r.options).size,4)}});
t('temp quiz round agrees with evaluateTemp',()=>{for(let s=1;s<30;s++){const q=C.tempQuizRound(s*7);assert.strictEqual(q.ok,C.evaluateTemp(q.type,q.value).ok)}});
t('hazards 5 trilingual',()=>{assert.strictEqual(C.HAZARDS.length,5);C.HAZARDS.forEach(h=>assert.ok(h.en&&h.ar&&h.he))});
t('gauge percent clamped, safe band middle',()=>{assert.strictEqual(C.gaugePercent({min:0,max:5},2.5),50);assert.strictEqual(C.gaugePercent({min:0,max:5},99),100);assert.strictEqual(C.gaugePercent({min:0,max:5},-99),4);assert.strictEqual(C.gaugePercent(null,3),0)});
t('game points feed points/level + nextLevelAt',()=>{const p=C.points({checks:{},temps:[],equipment:[],game:{points:95}});assert.strictEqual(p.points,95);assert.strictEqual(p.level,3);assert.strictEqual(p.nextLevelAt,180)});
console.log('v7 core additions passed');
// --- v9 finder ---
t('finder search trilingual + multiword + empty',()=>{
  const items=[{title:'Labels',search:'labels ملصقات תוויות print'},{title:'Backup',search:'backup גיבוי نسخة'},{title:'Dark mode',search:'dark night ليلي כהה'}];
  assert.strictEqual(C.searchCatalog(items,'').length,3);
  assert.strictEqual(C.searchCatalog(items,'ملصقات')[0].title,'Labels');
  assert.strictEqual(C.searchCatalog(items,'גיבוי')[0].title,'Backup');
  assert.strictEqual(C.searchCatalog(items,'dark mode')[0].title,'Dark mode');
  assert.strictEqual(C.searchCatalog(items,'zzz').length,0);
  assert.strictEqual(C.normalizeSearch('  Café  '),'cafe');});
console.log('v9 core additions passed');
// --- v11 best-5 ---
t('log link deep link',()=>{assert.strictEqual(C.logLink('https://razan8-9.github.io/SafePlate/','eq-fridge'),'https://razan8-9.github.io/SafePlate/?log=eq-fridge');assert.ok(C.logLink('https://x/?a=1','e 1').includes('&log=e%201'))});
t('wa link phone normalize + no-phone',()=>{assert.strictEqual(C.waLink('050-1234567','hi there'),'https://wa.me/972501234567?text=hi%20there');assert.ok(C.waLink('','שלום').startsWith('https://api.whatsapp.com/send?text='));assert.strictEqual(C.waPhone('+972 50 123 4567'),'972501234567')});
t('handover text summary + alert',()=>{const st={profile:{name:'Demo'},equipment:[{id:'f',name:'Fridge',type:'fridge',min:0,max:5,active:true}],temps:[{date:'2026-12-18',equipmentId:'f',unit:'Fridge',value:9,status:'open',action:'Called technician'}],checks:{},dishes:[],expiry:[]};
  const L={handoverTitle:'Shift handover',kpiTemps:'Logged',kpiChecks:'Checks',kpiWeek:'7-day',missingTemp:'Not logged',expiringSoon:'Expiring',openAlerts:'Open alerts',noAlerts:'No alerts'};
  const sum=C.handoverText(st,'2026-12-18',L,false);assert.ok(sum.includes('Fridge 9°C')&&sum.includes('Called technician')&&sum.includes('1/1'));
  const al=C.handoverText(st,'2026-12-18',L,true);assert.ok(al.startsWith('⚠️')&&!al.includes('Checks:'))});
t('ingredient dictionary ~200 trilingual',()=>{assert.ok(C.INGREDIENTS.length>=190,C.INGREDIENTS.length);C.INGREDIENTS.forEach(i=>assert.ok(i.en&&i.ar&&i.he&&C.ALLERGENS.some(a=>a.id===i.allergen),i.en))});
t('detect allergens ar/he/en + prefixes, no eggplant false positive',()=>{
  assert.deepStrictEqual(C.detectAllergens('طحينة وخبز وبيض وحليب').map(x=>x.allergen).sort(),['eggs','gluten','milk','sesame']);
  assert.ok(C.detectAllergens('טחינה עם ביצה וקמח').map(x=>x.allergen).includes('sesame'));
  assert.ok(C.detectAllergens('tahini, flour, cheese').map(x=>x.allergen).includes('milk'));
  assert.strictEqual(C.detectAllergens('eggplant salad with tomato').length,0);
  assert.strictEqual(C.detectAllergens('').length,0);
  assert.strictEqual(C.detectAllergens('الطحينة').length,1)});
t('danger zone levels + doubling',()=>{assert.strictEqual(C.dangerZone(30).level,'ok');assert.strictEqual(C.dangerZone(60).level,'warn');assert.strictEqual(C.dangerZone(120).level,'danger');assert.strictEqual(C.dangerZone(40).bacteria,400);assert.strictEqual(C.dangerZone(9999).percent,100)});
t('inspector questions from records, correct in options, unique options',()=>{
  const st={equipment:[{id:'f',name:'Fridge',type:'fridge',min:0,max:5,active:true}],temps:[{date:'2026-12-18',equipmentId:'f',unit:'Fridge',value:3.8,status:'ok'}],checks:{},dishes:[{name:'Hummus',allergens:['sesame']}],expiry:[{name:'Milk',opened:'2026-12-14',days:3}],profile:{name:'Demo'}};
  for(let seed=1;seed<20;seed++){const qs=C.inspectorQuestions(st,'2026-12-18',seed);assert.strictEqual(qs.length,5);
    qs.forEach(q=>{assert.ok(q.options.includes(q.correct),q.kind);assert.strictEqual(new Set(q.options).size,q.options.length,q.kind+' dup '+q.options)});}
  const empty=C.inspectorQuestions({},'2026-12-18',3);assert.strictEqual(empty.length,5)});
t('new badges inspector + bacteria',()=>{const b=C.earnedBadges({checks:{},temps:[],equipment:[],dishes:[],game:{points:0,wins:{inspector:1},dangerSessions:1}},'2026-12-18');
  assert.strictEqual(b.length,19);assert.ok(b.find(x=>x.id==='inspector-pro').earned);assert.ok(b.find(x=>x.id==='bacteria-buster').earned)});
console.log('v11 core additions passed');

// --- v13 guest checker / fitness / cooking ---
t('guest checker conflict/clear/unknown + safe partition',()=>{
  const dishes=[{name:'Hummus',allergens:['sesame','gluten']},{name:'Salad',allergens:[]},{name:'Cake',allergens:['milk','eggs']}];
  assert.strictEqual(C.guestAllergenCheck(dishes[0],['sesame']).status,'conflict');
  assert.deepStrictEqual(C.guestAllergenCheck(dishes[0],['sesame','milk']).conflicts,['sesame']);
  assert.strictEqual(C.guestAllergenCheck(dishes[1],['sesame']).status,'clear');
  assert.strictEqual(C.guestAllergenCheck(dishes[0],[]).status,'unknown');
  assert.strictEqual(C.guestAllergenCheck(null,['milk']).status,'unknown');
  assert.strictEqual(C.guestAllergenCheck(dishes[2],['bogus']).status,'unknown');
  const part=C.safeDishesForGuest(dishes,['sesame','milk']);
  assert.deepStrictEqual(part.safe.map(d=>d.name),['Salad']);
  assert.deepStrictEqual(part.conflict.map(d=>d.name),['Hummus','Cake']);});
t('symptoms trilingual + fitness status/summary',()=>{
  assert.ok(C.SYMPTOMS.length>=8);C.SYMPTOMS.forEach(x=>assert.ok(x.en&&x.ar&&x.he,x.id));
  assert.deepStrictEqual(C.validSymptoms(['fever','bogus']),['fever']);
  assert.strictEqual(C.fitnessStatus({symptoms:[]},'2026-12-18').status,'fit');
  assert.strictEqual(C.fitnessStatus({symptoms:['vomiting'],returnDate:'2026-12-20'},'2026-12-18').status,'unfit');
  assert.strictEqual(C.fitnessStatus({symptoms:['vomiting']},'2026-12-18').status,'unfit');
  assert.strictEqual(C.fitnessStatus({symptoms:['fever'],returnDate:'2026-12-18'},'2026-12-18').status,'returned');
  const sum=C.fitnessSummary([{date:'2026-12-18',staff:'RJ',symptoms:[]},
    {date:'2026-12-18',staff:'AM',symptoms:['diarrhea'],returnDate:'2026-12-20'},
    {date:'2026-12-17',staff:'ZZ',symptoms:['fever'],returnDate:'2026-12-18'}],'2026-12-18');
  assert.strictEqual(sum.checkedToday,2);assert.strictEqual(sum.fitToday,1);
  assert.strictEqual(sum.activeUnfit.length,1);assert.strictEqual(sum.activeUnfit[0].staff,'AM');});
t('cooking CCP evaluate + stats + dashboard/points',()=>{
  assert.strictEqual(C.COOK_TARGET,75);
  assert.strictEqual(C.evaluateCooking(75).ok,true);
  assert.strictEqual(C.evaluateCooking(74.9).status,'below');
  assert.strictEqual(C.evaluateCooking('x').status,'invalid');
  const logs=[{date:'2026-12-18',dish:'Soup',value:84},{date:'2026-12-18',dish:'Rice',value:71,status:'open'},
    {date:'2026-12-17',dish:'Stew',value:70,status:'resolved'}];
  const st=C.cookingStats(logs);assert.strictEqual(st.total,3);assert.strictEqual(st.ok,1);
  assert.strictEqual(st.below,2);assert.strictEqual(st.open,1);assert.strictEqual(st.compliance,33);
  const state2={equipment:[],temps:[],checks:{},dishes:[],cooking:logs,
    fitness:[{date:'2026-12-18',staff:'AM',symptoms:['fever'],returnDate:'2026-12-20'}]};
  const d=C.dashboard(state2,'2026-12-18');
  assert.strictEqual(d.cookingToday,2);assert.strictEqual(d.cookingOpen.length,1);
  assert.strictEqual(d.fitnessToday,1);assert.strictEqual(d.unfitActive.length,1);
  assert.strictEqual(C.points(state2).cookingOk,1);});
t('v13 badges guest/fit/cooking',()=>{
  const b=C.earnedBadges({checks:{},temps:[],equipment:[],dishes:[],fitness:[{date:'2026-12-18',symptoms:[]}],
    cooking:[{value:80},{value:76},{value:90}],game:{points:0,wins:{},guestChecks:1}},'2026-12-18');
  assert.strictEqual(b.length,19);
  assert.ok(b.find(x=>x.id==='guest-guardian').earned);
  assert.ok(b.find(x=>x.id==='fit-team').earned);
  assert.ok(b.find(x=>x.id==='cooking-pro').earned);});
console.log('v13 core additions passed');

t('v14 allergen diff + pending sign-off',()=>{
  const d=C.allergenDiff(['sesame','gluten'],['gluten','milk']);
  assert.deepStrictEqual(d.added,['milk']);assert.deepStrictEqual(d.removed,['sesame']);assert.strictEqual(d.changed,true);
  assert.strictEqual(C.allergenDiff(['milk'],['milk']).changed,false);
  assert.strictEqual(C.changePending({readBy:['RJ']},['RJ','AM']),true);
  assert.strictEqual(C.changePending({readBy:['RJ','AM']},['RJ','AM']),false);
  assert.strictEqual(C.changePending({readBy:[]},[]),true);
  assert.strictEqual(C.pendingChanges([{readBy:['RJ']},{readBy:['RJ','AM']}],['RJ','AM']).length,1);});
t('v14 rescue stats + whatsapp text',()=>{
  const bags=[{meals:2,price:'₪15',status:'collected'},{meals:3,price:'20',status:'open'}];
  const st=C.rescueStats(bags);
  assert.strictEqual(st.bags,2);assert.strictEqual(st.meals,5);assert.strictEqual(st.co2Kg,12.5);
  assert.strictEqual(st.collected,1);assert.strictEqual(st.money,35);
  const txt=C.rescueText({title:'Bag',items:'bread',price:'₪15',pickupFrom:'19:00',pickupTo:'20:30',allergenText:'Gluten'},'Demo',{rescueBag:'Rescue',pickup:'Pickup',contains:'Contains',rescueNote:'Ask us'});
  assert.ok(txt.includes('19:00–20:30')&&txt.includes('Gluten')&&txt.includes('Demo'));
  assert.strictEqual(C.points({checks:{},temps:[],equipment:[],rescueBags:bags}).rescueBags,2);});
t('v14 ask saffy intent trilingual',()=>{
  assert.strictEqual(C.askIntent('الثلاجة 7 درجات').intent,'fridgeTemp');
  assert.strictEqual(C.askIntent('الثلاجة 7 درجات').value,7);
  assert.strictEqual(C.askIntent('מקרר ב-7 מעלות').intent,'fridgeTemp');
  assert.strictEqual(C.askIntent('emergency epipen help').intent,'emergency');
  assert.strictEqual(C.askIntent('מה פג בקרוב?').intent,'expiry');
  assert.strictEqual(C.askIntent('شو بينتهي قريب؟').intent,'expiry');
  assert.strictEqual(C.askIntent('hummus').intent,'search');});
t('v14 badges change/rescue/ask',()=>{
  const b=C.earnedBadges({checks:{},temps:[],equipment:[],dishes:[],
    allergenChanges:[{readBy:['RJ']}],rescueBags:[{meals:1}],game:{points:0,wins:{},asks:2}},'2026-12-18');
  assert.strictEqual(b.length,19);
  assert.ok(b.find(x=>x.id==='change-guard').earned);
  assert.ok(b.find(x=>x.id==='rescue-hero').earned);
  assert.ok(b.find(x=>x.id==='ask-saffy').earned);});
console.log('v14 core additions passed');

t('v17 routine tracker steps + current + eta',()=>{
  const st={equipment:[{id:'f',name:'Fridge',type:'fridge',min:0,max:4,active:true}],temps:[],checks:{},expiry:[],fitness:[],cooking:[],staff:[]};
  const tr=C.routineTracker(st,'2026-12-18');
  assert.strictEqual(tr.total,7);assert.strictEqual(tr.steps[0].status,'current');assert.strictEqual(tr.percent,14); // expiry clear
  st.fitness=[{date:'2026-12-18',symptoms:[]}];st.temps=[{date:'2026-12-18',equipmentId:'f',type:'fridge',value:3,status:'ok'}];
  const tr2=C.routineTracker(st,'2026-12-18');
  assert.strictEqual(tr2.steps[0].status,'done');assert.strictEqual(tr2.steps[1].status,'done');assert.ok(tr2.etaMinutes>0);});
t('v17 repeat plan yesterday units + pending, never copies value as today',()=>{
  const st={equipment:[{id:'f',name:'Fridge',type:'fridge',min:0,max:4,active:true},{id:'z',name:'Freezer',type:'freezer',min:-30,max:-18,active:true}],
    temps:[{date:'2026-12-17',time:'08:00',equipmentId:'f',value:3.5},{date:'2026-12-17',time:'08:05',equipmentId:'z',value:-20},{date:'2026-12-18',equipmentId:'f',value:3.8}],checks:{}};
  const p=C.repeatPlan(st,'2026-12-18');
  assert.strictEqual(p.units.length,2);assert.strictEqual(p.pendingUnits,1);
  assert.strictEqual(p.units.find(u=>u.equipmentId==='z').yesterdayValue,-20);
  assert.strictEqual(p.units.find(u=>u.equipmentId==='f').doneToday,true);});
t('v17 smart suggestions prioritized + pins/recent',()=>{
  const st={mode:'business',equipment:[{id:'f',name:'Fridge',type:'fridge',min:0,max:4,active:true}],temps:[],checks:{},expiry:[{name:'Milk',opened:'2026-12-14',days:2,used:false}],fitness:[],cooking:[],staff:[],allergenChanges:[],game:{challengeDone:{}},settings:{lastBackup:null,backupEveryDays:7}};
  const s=C.smartSuggestions(st,'2026-12-18',19);
  assert.strictEqual(s[0].id,'fitness');assert.ok(s.some(x=>x.id==='temps'));assert.ok(s.some(x=>x.id==='rescue'));
  assert.deepStrictEqual(C.togglePin(['a'],'b'),['b','a']);assert.deepStrictEqual(C.togglePin(['b','a'],'b'),['a']);
  assert.deepStrictEqual(C.pushRecent(['a','b'],'b'),['b','a']);});
console.log('v17 core additions passed');
// ---- v19 halal/kosher ----
t('v19 diet sanitize + cert states',()=>{
  assert.deepStrictEqual(C.validDiets(['halal','bogus','kosher','halal']),['halal','kosher']);
  assert.deepStrictEqual(C.validDietFlags(['pork','x']),['pork']);
  const dd=C.dishDiet({diets:['halal'],flags:['meat'],kosherType:'bogus',certStatus:'certified',certifier:'  ABC ',certExpiry:'2027-01-01'});
  assert.strictEqual(dd.kosherType,'');assert.strictEqual(dd.certifier,'ABC');
  assert.strictEqual(C.certState({certStatus:'self'},'2026-12-19').status,'self');
  assert.strictEqual(C.certState({certStatus:'certified',certExpiry:'2027-06-01'},'2026-12-19').status,'certified');
  assert.strictEqual(C.certState({certStatus:'certified',certExpiry:'2027-01-05'},'2026-12-19').status,'expiring');
  assert.strictEqual(C.certState({certStatus:'certified',certExpiry:'2026-12-01'},'2026-12-19').status,'expired');
  assert.strictEqual(C.certState({certStatus:'none'},'2026-12-19').status,'none');});
t('v19 cert alerts sorted expired first',()=>{
  const a=C.certAlerts([{name:'A',certStatus:'certified',certExpiry:'2027-01-02'},{name:'B',certStatus:'certified',certExpiry:'2026-12-01'},{name:'C',certStatus:'self'}],'2026-12-19');
  assert.strictEqual(a.length,2);assert.strictEqual(a[0].dish.name,'B');});
t('v19 filterDiet halal/kosher/vegan/avoid/certifiedOnly',()=>{
  const ds=[{name:'Hummus',diets:['halal','kosher','vegan'],flags:[],certStatus:'self'},
            {name:'Fish',diets:['halal','kosher'],flags:[],certStatus:'certified',certExpiry:'2027-06-01'},
            {name:'Pork',diets:[],flags:['pork','meat'],certStatus:'none'},
            {name:'Cake',diets:['vegetarian'],flags:['gelatin','dairy'],certStatus:'none'}];
  assert.strictEqual(C.filterDiet(ds,{diets:['halal']},'2026-12-19').length,2);
  assert.strictEqual(C.filterDiet(ds,{diets:['vegan']},'2026-12-19').length,1);
  assert.strictEqual(C.filterDiet(ds,{avoidFlags:['pork','gelatin']},'2026-12-19').length,2);
  const co=C.filterDiet(ds,{diets:['kosher'],certifiedOnly:true},'2026-12-19');
  assert.strictEqual(co.length,1);assert.strictEqual(co[0].name,'Fish');});
t('v19 flag detection trilingual suggestion only',()=>{
  assert.ok(C.detectDietFlags('pork sausage, red wine').includes('pork'));
  assert.ok(C.detectDietFlags('pork sausage, red wine').includes('alcohol'));
  assert.ok(C.detectDietFlags('لحم خنزير ونبيذ').includes('pork'));
  assert.ok(C.detectDietFlags('בשר חזיר ויין').includes('alcohol'));
  assert.ok(C.detectDietFlags('chicken and cheese').includes('meat'));
  assert.ok(C.detectDietFlags('chicken and cheese').includes('dairy'));
  assert.deepStrictEqual(C.detectDietFlags('tahini lemon parsley'),[]);});
t('v19 menu decode keeps diet, search + ask diet',()=>{
  const m=C.decodeMenu(C.encodeMenu({name:'Demo',dishes:[{name:'Fish',price:'1',allergens:[],diets:['halal','bogus'],flags:['meat'],kosherType:'pareve',certStatus:'certified',certifier:'ABC',certExpiry:'2027-01-01'}]}));
  assert.deepStrictEqual(m.dishes[0].diets,['halal']);assert.strictEqual(m.dishes[0].certifier,'ABC');
  assert.strictEqual(C.searchDishes([{name:'Fish',diets:['halal']}],'حلال').length,1);
  assert.strictEqual(C.searchDishes([{name:'Fish',diets:['kosher'],certifier:'ABC'}],'כשר').length,1);
  assert.strictEqual(C.askIntent('which dishes are halal?').intent,'diet');
  assert.strictEqual(C.askIntent('מה כשר?').intent,'diet');});
t('v19 welcome table badge + cert suggestion + checklist items',()=>{
  const st={checks:{},temps:[],equipment:[],expiry:[],game:{},dishes:[{name:'Hummus',diets:['halal','vegan'],certStatus:'self'}]};
  assert.ok(C.earnedBadges(st,'2026-12-19').find(b=>b.id==='welcome-table').earned);
  const total=Object.values(C.CHECKS).reduce((a,c)=>a+c.length,0);assert.strictEqual(total,18);
  const st2={mode:'business',equipment:[],temps:[],checks:{},expiry:[],fitness:[],cooking:[],staff:[],allergenChanges:[],game:{challengeDone:{}},settings:{},dishes:[{name:'Fish',diets:['kosher'],certStatus:'certified',certExpiry:'2026-12-01'}]};
  assert.ok(C.smartSuggestions(st2,'2026-12-19',10).some(x=>x.id==='diet'));});
console.log('v19 core additions passed');
