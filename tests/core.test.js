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
console.log(n+' tests passed');
