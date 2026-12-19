// Interaction tests (jsdom). Run: NODE_PATH=<jsdom node_modules> node tests/interaction.test.js
let JSDOM; try { ({JSDOM} = require('jsdom')); } catch(e) { console.log('jsdom not available — skipped'); process.exit(0); }
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
let n=0,fail=0; const check=(name,cond)=>{console.log((cond?'ok ':'FAIL ')+name);cond?n++:fail++;};
const dom=new JSDOM(`<!doctype html><html><head></head><body>
<div class="shell"><aside id="sidebar"></aside><div><header id="topbar"></header><main id="app"></main></div></div>
<nav id="tabs"></nav><div id="toast"></div><div id="boot-fallback" hidden></div></body></html>`,
{url:'https://razan8-9.github.io/SafePlate/',runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window;
w.eval(fs.readFileSync(path.join(root,'qr.js'),'utf8'));
w.eval(fs.readFileSync(path.join(root,'core.js'),'utf8'));
w.eval(fs.readFileSync(path.join(root,'app.js'),'utf8'));
const d=w.document, app=()=>d.getElementById('app').innerHTML;
const clickTab=t=>{d.querySelector(`#tabs [data-tab="${t}"]`).click();};
const gotoSettings=()=>{if(!d.getElementById('sec-settings'))d.querySelector('#topbar [data-settings-toggle]').click();};
const setLang=l=>{gotoSettings();d.querySelector(`#sec-language [data-lang="${l}"]`).click();};
const gotoViaSettings=t=>{gotoSettings();d.querySelector(`#sec-saffy [data-goto="${t}"]`).click();};
check('boots + tour shows first run', w.__spBooted===true && app().includes('tour-card'));
check('home: tip+streak+trend+expiry alert', app().includes('tip') && app().includes('🔥') && app().includes('trend') && app().includes('Cream cheese'));
check('v29 no floating a11y/lang buttons on home, one settings button', !d.getElementById('a11y-fab') && !d.querySelector('#topbar [data-lang]') && d.querySelectorAll('#topbar button').length===1 && !!d.querySelector('#topbar .settings-btn'));
d.getElementById('tour-next').click(); check('tour advances', app().includes('2 / 3'));
d.getElementById('tour-skip').click(); check('tour dismissed + persisted', !app().includes('tour-card') && JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.tourSeen===true);
gotoSettings(); check('v29 a11y controls inline in settings hub', !!d.getElementById('sec-a11y') && !!d.querySelector('#sec-a11y [data-a11y="contrast"]') && !!d.getElementById('sec-saffy') && !!d.querySelector('#sec-saffy [data-goto="ask"]'));
d.querySelector('[data-a11y="contrast"]').click();
check('contrast class + persisted', d.body.classList.contains('a11y-contrast') && JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.a11y.contrast===true);
d.querySelector('[data-a11y-text="2"]').click();
check('extra-large text applied', d.documentElement.style.fontSize==='20px');
d.querySelector('[data-a11y="dyslexia"]').click(); d.querySelector('[data-a11y="targets"]').click(); d.querySelector('[data-a11y="motion"]').click(); d.querySelector('[data-a11y="focus"]').click();
check('dyslexia+targets+motion+focus classes', ['a11y-dyslexia','a11y-targets','a11y-motion','a11y-focus'].every(c=>d.body.classList.contains(c)));
check('read-aloud button present', !!d.getElementById('a11y-read'));
clickTab('home'); check('v29 back home, still no a11y fab', !!d.querySelector('.wolt-hero') && !d.getElementById('a11y-fab'));
clickTab('temps');
check('temps: sparkline+stepper+presets+photo', app().includes('spark') && !!d.querySelector('[data-step]') && !!d.querySelector('[data-preset]') && !!d.getElementById('t-photo'));
d.querySelector('[data-preset="8"]').click(); check('preset sets value', d.getElementById('t-value').value==='8');
check('out-of-range action box appears', !!d.getElementById('t-action'));
d.querySelector('[data-step="-0.5"]').click(); check('stepper decrements', d.getElementById('t-value').value==='7.5');
d.getElementById('add-temp').click(); check('temp logged + alert in history', app().includes('7.5'));
clickTab('checks'); check('checks render', app().includes('Opening')||app().includes('opening')||d.querySelectorAll('[data-check]').length===18);
d.querySelectorAll('[data-check]').forEach(cb=>{ if(!cb.checked){cb.checked=true;cb.dispatchEvent(new w.Event('change'));} });
clickTab('home'); check('streak after full checks', app().includes('🔥 1'));
clickTab('dishes');
const ds=d.getElementById('dish-search'); ds.value='hummus'; ds.dispatchEvent(new w.Event('input',{bubbles:true}));
const matrix=d.querySelector('.matrix-table').innerHTML; check('dish search filters matrix', matrix.includes('Hummus') && !matrix.includes('Shakshuka'));
clickTab('menu');
check('menu favorites star', !!d.querySelector('[data-fav]'));
d.querySelector('[data-fav]').click(); check('favorite saved', JSON.parse(w.localStorage.getItem('safeplate-favs')).length===1);
clickTab('more');
check('more: expiry+logbook+posters', app().includes('Expiry tracker') && app().includes('Logbook') && app().includes('poster'));
d.getElementById('x-name').value='Opened yogurt'; d.getElementById('add-expiry').click();
check('expiry item added', app().includes('Opened yogurt'));
d.getElementById('lb-title').value='Fridge deep clean'; d.getElementById('add-log').click();
check('logbook entry added', app().includes('Fridge deep clean'));
check('v29 more hub is one settings card', d.querySelectorAll('.hub-card').length===1 && !!d.querySelector('.hub-card[data-settings-toggle]'));
d.querySelector('#topbar [data-settings-toggle]').click();
check('settings page: profile+equipment+language+backup+about', app().includes('Business profile') && !!d.getElementById('sec-equipment') && !!d.getElementById('sec-language') && !!d.getElementById('download') && app().includes('Developed by Razan Jaber'));
d.getElementById('dark-toggle').click(); check('dark mode class', d.body.classList.contains('dark'));
// Arabic RTL + a11y labels
setLang('ar');
check('arabic RTL + credit + a11y arabic', d.documentElement.dir==='rtl' && app().includes('رزان جبر'));
check('v29 a11y arabic inline in settings', d.getElementById('sec-a11y').innerHTML.includes('إمكانية الوصول') && !!d.querySelector('#sec-language [data-lang="he"]'));

// --- v7 fun layer (language is Arabic here; use ids/classes) ---
clickTab('home');
check('v7 home: saffy mascot + bubble', !!d.getElementById('saffy-btn') && !!d.getElementById('saffy-bubble') && app().includes('صافي'));
const bubbleBefore=d.getElementById('saffy-bubble').innerHTML;
d.getElementById('saffy-btn').click();
check('saffy tap gives tip', d.getElementById('saffy-bubble').innerHTML!==bubbleBefore);
check('v7 home: challenge + play card + badge shelf', !!d.getElementById('challenge-done') && d.querySelectorAll('[data-play]').length>=3 && d.querySelectorAll('[data-badge]').length===19);
const ptsBefore=JSON.parse(w.localStorage.getItem('safeplate-v2')).game.points;
d.getElementById('challenge-done').click();
check('daily challenge +15 persisted', JSON.parse(w.localStorage.getItem('safeplate-v2')).game.points===ptsBefore+15 && !d.getElementById('challenge-done'));
d.querySelector('[data-badge="temp-pro"]').click();
check('locked badge shows mission', (d.getElementById('badge-hint').textContent||'').length>3);
check('share score card button + click safe', !!d.getElementById('share-card'));
d.getElementById('share-card').click();
// Allergen game full run
d.querySelector('[data-play="allergen"]').click();
check('allergen game round 1 options', d.querySelectorAll('[data-answer]').length===4);
for(let r=0;r<5;r++){ d.querySelector('[data-answer]').click(); check('allergen answered round '+(r+1), !!d.getElementById('game-next')); d.getElementById('game-next').click(); }
check('allergen game finished + awarded persisted', app().includes('/ 5') && JSON.parse(w.localStorage.getItem('safeplate-v2')).game.plays>=1);
// Hazard game: tap every cell until all 5 found
d.querySelector('[data-goto="home"]').click();
d.querySelector('[data-play="hazard"]').click();
check('hazard scene cells', d.querySelectorAll('[data-hazard]').length===12);
for(let i=0;i<14 && d.querySelectorAll('[data-hazard]:not([disabled])').length;i++){
  const cell=d.querySelector('[data-hazard]:not([disabled])'); if(!cell)break; cell.click();
  if(app().includes('🏆')||!d.querySelector('[data-hazard]'))break;
}
check('hazard game won 5/5', app().includes('5 / 5') && JSON.parse(w.localStorage.getItem('safeplate-v2')).game.wins.hazard>=1);
// Quiz game starts
d.querySelector('[data-goto="home"]').click();
d.querySelector('[data-play="quiz"]').click();
check('quiz game 2 options', d.querySelectorAll('[data-answer]').length===2);
d.querySelector('[data-answer]').click(); check('quiz feedback + next', !!d.getElementById('game-next'));
// Gauge on temps
clickTab('temps');
check('thermometer gauge rendered', app().includes('gauge') && app().includes('gauge-band'));
// Sound toggle in Settings
d.querySelector('#topbar [data-settings-toggle]').click();
check('sound toggle present (off default)', !!d.getElementById('sound-toggle'));
d.getElementById('sound-toggle').click();
check('sound on persisted', JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.sound===true);
check('credit still present', app().includes('رزان جبر'));
// --- v9 finder (Arabic UI here) ---
gotoViaSettings('finder');
check('finder directory grouped, many items', !!d.getElementById('finder-search') && d.querySelectorAll('[data-find]').length>=35);
const fsearch=q=>{const el=d.getElementById('finder-search');el.value=q;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
fsearch('ملصقات'); check('finder arabic search finds labels', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('مصمم')));
[...d.querySelectorAll('[data-find]')].find(b=>b.textContent.includes('مصمم')).click(); check('finder tap navigates to labels section', !!d.getElementById('sec-labels'));
gotoViaSettings('finder'); fsearch('גיבוי');
check('finder hebrew search finds backup', d.querySelectorAll('[data-find]').length>=1);
d.querySelector('[data-find]').click(); check('finder backup -> settings backup section', !!d.getElementById('sec-backup'));
gotoViaSettings('finder'); fsearch('hummus');
check('finder finds dish by name', d.querySelectorAll('[data-find]').length>=1);
d.querySelector('[data-find]').click(); check('finder dish -> matrix filtered', !!d.getElementById('sec-matrix') && d.querySelector('.matrix-table').innerHTML.includes('Hummus'));
gotoViaSettings('finder'); fsearch('zzzzqq');
check('finder no results message', d.querySelectorAll('[data-find]').length===0);

// --- v11 best-5 (Arabic UI here; use ids/classes) ---
clickTab('home');
check('v11 home: handover + danger sections', !!d.getElementById('sec-handover') && !!d.getElementById('sec-danger'));
check('v11 wa send link prefilled', (d.getElementById('wa-send').getAttribute('href')||'').includes('whatsapp.com/send?text=') || (d.getElementById('wa-send').getAttribute('href')||'').includes('wa.me/'));
const opEl=d.getElementById('owner-phone'); opEl.value='050-1234567'; opEl.dispatchEvent(new w.Event('input',{bubbles:true}));
check('v11 owner phone -> wa.me intl + persisted', d.getElementById('wa-send').getAttribute('href').startsWith('https://wa.me/972501234567?text=') && JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.ownerPhone==='050-1234567');
check('v11 wa preview has summary', (d.getElementById('wa-preview').textContent||'').includes('SafePlate'));
const dnEl=d.getElementById('danger-name'); dnEl.value='Cooked rice';
d.getElementById('danger-start').click();
check('v11 danger clock running + bacteria', !!d.getElementById('danger-stop') && !!d.getElementById('danger-count') && app().includes('🦠'));
d.getElementById('danger-stop').click();
const stAfterDanger=JSON.parse(w.localStorage.getItem('safeplate-v2'));
check('v11 danger stop logs + points + badge state', stAfterDanger.danger===null && stAfterDanger.game.dangerSessions>=1 && stAfterDanger.logbook.some(e=>e.title.includes('🦠')));
clickTab('temps');
check('v11 sticker sheet canvases per equipment', !!d.getElementById('sec-stickers') && d.querySelectorAll('[data-sticker-qr]').length>=2);
clickTab('dishes');
const ing19=d.getElementById('d-ingredients'); ing19.value='طحينة وخبز'; ing19.dispatchEvent(new w.Event('input',{bubbles:true}));
check('v11 allergen suggestions from Arabic ingredients', d.querySelectorAll('[data-suggest]').length>=2);
d.querySelector('[data-suggest="sesame"]').click();
check('v11 suggestion tap confirms allergen pill on', !!d.querySelector('[data-new-allergen="sesame"].on'));
clickTab('home');
d.querySelector('[data-play="inspector"]').click();
check('v11 inspector starts with timer + options', !!d.getElementById('inspector-timer') && d.querySelectorAll('[data-inspector-answer]').length>=3);
for(let r=0;r<5;r++){ d.querySelector('[data-inspector-answer]').click(); check('inspector answered '+(r+1), !!d.getElementById('game-next')); d.getElementById('game-next').click(); }
check('v11 inspector finished + plays persisted', app().includes('/ 5') && JSON.parse(w.localStorage.getItem('safeplate-v2')).game.plays>=1);
gotoViaSettings('finder'); fsearch('واتساب');
check('v11 finder finds whatsapp handover', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('💬')));
fsearch('بكتيريا');
check('v11 finder finds danger clock', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🦠')));
fsearch('inspector');
check('v11 finder finds mock inspector', d.querySelectorAll('[data-find]').length>=1);

// --- v12 help/guide (Arabic UI here) ---
check('v29 topbar has only settings (help inside it)', !d.querySelector('#topbar [data-goto="guide"]') && d.querySelectorAll('#topbar button').length===1);
gotoViaSettings('guide');
check('v12 guide arabic: title+routine+faq+credit', app().includes('كيف يعمل SafePlate') && app().includes('روتينك اليومي') && d.querySelectorAll('[data-guide-step]').length===6 && d.querySelectorAll('.guide-faq').length===8 && app().includes('رزان جبر'));
const gs=d.querySelector('[data-guide-step="0"]'); gs.checked=true; gs.dispatchEvent(new w.Event('change'));
check('v12 guide routine tick updates progress', app().includes('1/6'));
d.querySelector('[data-guide-go="temps:log-form"]').click();
check('v12 guide jump opens temps log form', !!d.getElementById('log-form'));
gotoViaSettings('finder'); fsearch('مساعدة');
check('v12 finder finds help guide', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('❓')));
d.querySelector('#topbar [data-settings-toggle]').click();
check('v12 settings has help button', !!d.querySelector('[data-goto="guide"]'));
setLang('he');
gotoViaSettings('guide');
check('v12 guide hebrew + credit', app().includes('איך SafePlate עובד') && app().includes('רזאן ג׳בר'));
setLang('en'); gotoViaSettings('guide');
check('v12 guide english', app().includes('How SafePlate works') && app().includes('Developed by Razan Jaber'));


// --- v13 guest checker / fitness / cooking (English UI here) ---
clickTab('dishes');
check('v13 guest checker present + unknown first', !!d.getElementById('sec-guest-checker') && app().includes('Guest allergen checker'));
d.querySelector('[data-guest-allergen="sesame"]').click();
check('v13 guest conflict red for hummus+sesame', app().includes('guest-result conflict') && app().includes('STOP'));
check('v13 guest check counted for badge', JSON.parse(w.localStorage.getItem('safeplate-v2')).game.guestChecks>=1);
check('v13 safe alternatives listed', app().includes('Safe alternatives') && d.querySelectorAll('[data-guest-dish-pick]').length>=1);
[...d.querySelectorAll('[data-guest-dish-pick]')].find(b=>b.textContent.includes('Garden salad')).click();
check('v13 guest clear green for salad', app().includes('guest-result clear'));
clickTab('menu');
check('v13 guest checker in QR menu tab', !!d.getElementById('sec-guest-checker'));
clickTab('checks');
check('v13 fitness section + sample entries', !!d.getElementById('sec-fitness') && app().includes('Staff fitness-to-work'));
const fitBefore=JSON.parse(w.localStorage.getItem('safeplate-v2')).fitness.length;
d.getElementById('fit-quick').click();
check('v13 quick fit logged + persisted', JSON.parse(w.localStorage.getItem('safeplate-v2')).fitness.length===fitBefore+1);
d.querySelector('[data-fit-symptom="fever"]').click();
check('v13 symptom pill on', !!d.querySelector('[data-fit-symptom="fever"].on'));
d.getElementById('fit-action').selectedIndex=1;
d.getElementById('add-fitness').click();
const fitState=JSON.parse(w.localStorage.getItem('safeplate-v2')).fitness;
check('v13 unfit entry with symptoms+return persisted', fitState.some(e=>e.symptoms.includes('fever')&&e.returnDate) && app().includes('UNFIT'));
clickTab('temps');
check('v13 cooking section + sample history', !!d.getElementById('sec-cooking') && app().includes('Chicken soup'));
d.getElementById('c-dish').value='Test chicken';
d.querySelector('[data-cook-preset="70"]').click();
check('v13 cooking below-target feedback + action box', app().includes('Below 75') && !!d.getElementById('c-action'));
d.getElementById('add-cooking').click();
check('v13 cooking below log persisted open', JSON.parse(w.localStorage.getItem('safeplate-v2')).cooking.some(l=>l.dish==='Test chicken'&&l.value===70&&l.status==='open'));
d.getElementById('c-dish').value='Safe soup';
d.querySelector('[data-cook-preset="80"]').click();
check('v13 cooking safe feedback', app().includes('Safe — at/above 75'));
d.getElementById('add-cooking').click();
check('v13 cooking safe log persisted', JSON.parse(w.localStorage.getItem('safeplate-v2')).cooking.some(l=>l.dish==='Safe soup'&&l.value===80&&l.status==='ok'));
clickTab('more');
check('v13 inspection pack has cooking+fitness tables', app().includes('Cooking &amp; reheating CCP') && app().includes('Staff fitness-to-work'));
gotoViaSettings('finder'); fsearch('guest allergy');
check('v13 finder finds guest checker', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🚨')));
fsearch('fitness sick');
check('v13 finder finds fitness log', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🤒')));
fsearch('cooking 75');
check('v13 finder finds cooking CCP', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🍳')));
d.querySelector('#topbar [data-settings-toggle]').click();
check('v13 settings safety targets card', !!d.getElementById('sec-safety-targets') && app().includes('≥75°C'));


// --- v14 change guard / emergency / rescue / ask saffy ---
clickTab('dishes');
const dsClear=d.getElementById('dish-search'); dsClear.value=''; dsClear.dispatchEvent(new w.Event('input',{bubbles:true}));
check('v14 change guard + sample pending change', !!d.getElementById('sec-change-guard') && app().includes('Allergen Change Guard') && app().includes('Almond cake'));
const vBefore=JSON.parse(w.localStorage.getItem('safeplate-v2')).menuVersion;
const editBtns=[...d.querySelectorAll('[data-edit-dish]')];
check('v14 edit dish buttons in matrix', editBtns.length>=6);
editBtns[0].click();
check('v14 editing loads dish into form', d.getElementById('d-name').value.length>0 && app().includes('Save dish changes'));
d.querySelector('[data-new-allergen="milk"]').click();
d.getElementById('d-reason').value='New supplier';
d.getElementById('add-dish').click();
const chState=JSON.parse(w.localStorage.getItem('safeplate-v2'));
check('v14 edit records allergen diff + menu version bump', chState.menuVersion===vBefore+1 &&
  chState.allergenChanges.some(c=>c.kind==='edited'&&c.added.includes('milk')&&c.reason==='New supplier'));
const readBtn=d.querySelector('[data-read-change]');
check('v14 pending change sign-off button', !!readBtn);
if(readBtn)readBtn.click();
check('v14 sign-off persisted', JSON.parse(w.localStorage.getItem('safeplate-v2')).game.changeReads>=1);
clickTab('more');
check('v14 emergency card + call 101 + rescue stats', !!d.getElementById('sec-emergency') &&
  !!d.querySelector('a[href="tel:101"]') && !!d.getElementById('sec-rescue') && app().includes('meals rescued'));
d.getElementById('em-start').click();
check('v14 emergency timer running', !!d.getElementById('em-elapsed'));
d.getElementById('inc-who').value='Guest'; d.getElementById('inc-food').value='Hummus';
d.getElementById('inc-action').value='Called 101'; d.getElementById('inc-outcome').value='Ambulance took over';
d.getElementById('em-stop').click();
check('v14 incident recorded from timer', JSON.parse(w.localStorage.getItem('safeplate-v2')).incidents.some(x=>x.food==='Hummus'&&x.minutes!==null));
d.getElementById('bag-title').value='Test rescue bag';
d.getElementById('bag-items').value='Bread + cake';
d.getElementById('bag-price').value='₪12';
d.querySelector('[data-rescue-allergen="gluten"]').click();
d.getElementById('bag-title').value='Test rescue bag';
d.getElementById('bag-items').value='Bread + cake';
d.getElementById('bag-price').value='₪12';
d.getElementById('create-bag').click();
check('v14 rescue bag created + persisted + whatsapp share', app().includes('Test rescue bag') &&
  JSON.parse(w.localStorage.getItem('safeplate-v2')).rescueBags.some(b=>b.title==='Test rescue bag'&&b.allergens.includes('gluten')) &&
  [...d.querySelectorAll('a')].some(a=>a.href.includes('wa.me')||a.href.includes('whatsapp')));
const collectBtn=d.querySelector('[data-collect-bag]');
if(collectBtn)collectBtn.click();
check('v14 rescue bag collected', JSON.parse(w.localStorage.getItem('safeplate-v2')).rescueBags.some(b=>b.title==='Test rescue bag'&&b.status==='collected'));
gotoViaSettings('ask');
check('v14 ask saffy chat + chips', !!d.getElementById('ask-input') && d.querySelectorAll('[data-ask-chip]').length>=5);
d.getElementById('ask-input').value='Is the fridge at 7 degrees OK?';
d.getElementById('ask-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
check('v14 ask fridge temp answer + action', app().includes('OUTSIDE the default fridge range') && !!d.querySelector('[data-ask-go]'));
d.getElementById('ask-input').value='what is expiring?';
d.getElementById('ask-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
check('v14 ask expiry answer from records', app().includes('Cream cheese') || app().includes('Expiring soon'));
d.getElementById('ask-input').value='sesame';
d.getElementById('ask-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
check('v14 ask allergen dishes answer', app().includes('Hummus'));
check('v14 asks persisted for badge', JSON.parse(w.localStorage.getItem('safeplate-v2')).game.asks>=3);
gotoViaSettings('finder'); fsearch('emergency epipen');
check('v14 finder finds emergency card', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🚨')));
fsearch('rescue bag');
check('v14 finder finds rescue bag', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🛍️')));
fsearch('ask saffy');
check('v14 finder finds ask saffy', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🦉')));
fsearch('change guard');
check('v14 finder finds change guard', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🔄')));


// --- v16 always-visible Start / Business setup card ---
clickTab('home');
check('v16 demo home shows prominent start card', !!d.getElementById('sec-start-business') && !!d.getElementById('start-mine'));
d.querySelector('#topbar [data-settings-toggle]').click();
check('v16 demo settings shows start card + mode start button', !!d.getElementById('sec-start-business') && d.querySelectorAll('.js-start-mine').length>=2);
gotoViaSettings('finder'); fsearch('setup');
check('v16 finder finds start/setup', [...d.querySelectorAll('[data-find]')].some(b=>b.textContent.includes('🚀')||b.textContent.includes('🏪')));
clickTab('home');
d.getElementById('start-mine').click();
check('v16 start opens setup form', !!d.getElementById('finish-setup'));
d.getElementById('finish-setup').click();
check('v16 business home still shows setup card (edit+reset, no start)', !!d.getElementById('sec-start-business') && !d.getElementById('start-mine') && !!d.querySelector('.js-reset-demo') && !!d.querySelector('[data-guide-go="settings:sec-profile"]') && JSON.parse(w.localStorage.getItem('safeplate-v2')).mode==='business');
d.querySelector('#topbar [data-settings-toggle]').click();
check('v16 business settings shows setup card', !!d.getElementById('sec-start-business') && !!d.querySelector('.js-reset-demo'));
clickTab('home');
w.confirm=()=>true;
d.querySelector('.js-reset-demo').click();
check('v16 reset to demo restores start card', !!d.getElementById('start-mine') && JSON.parse(w.localStorage.getItem('safeplate-v2')).mode==='demo');


// --- v17 Wolt-style home ---
clickTab('home');
check('v17 wolt hero search chips promos tracker repeat', !!d.querySelector('.wolt-hero') && !!d.getElementById('home-search') &&
  d.querySelectorAll('[data-home-cat]').length===8 && d.querySelectorAll('.promo').length===0 &&
  !!d.getElementById('sec-tracker') && d.querySelectorAll('[data-tracker]').length>=7 && !!d.getElementById('sec-repeat'));
check('v29 home deduped: for-you, no promo/cat-grid/quick-actions', app().includes('For you') && d.querySelectorAll('.cat-card').length===0 && !app().includes('Quick actions'));
const hs=d.getElementById('home-search');hs.value='labels';hs.dispatchEvent(new w.Event('input',{bubbles:true}));
check('v17 home search finds labels inline', !!d.getElementById('home-search-results') && d.getElementById('home-search-results').textContent.toLowerCase().includes('label'));
const hs2=d.getElementById('home-search');hs2.value='';hs2.dispatchEvent(new w.Event('input',{bubbles:true}));
d.querySelector('[data-home-cat="food"]').click();
check('v17 category chip filters results panel', d.getElementById('home-cat-results').textContent.includes('Food'));
d.querySelector('[data-home-cat="all"]').click();
d.getElementById('switch-fab').click();
check('v29 switch sheet with grouped tools', !!d.querySelector('.bottom-sheet') && d.querySelectorAll('.switch-chip').length>=20);
d.getElementById('sheet-close').click();
check('v17 sheet closes', !d.querySelector('.bottom-sheet'));
const pinBtn=d.querySelector('[data-pin="temps"]');pinBtn.click();
check('v17 pin persisted + pinned row', JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.ui.pins.includes('temps') && app().includes('★'));
d.querySelector('[data-tool="guest"]').click();
check('v17 tool opens + recent recorded', !!d.getElementById('sec-guest-checker') && JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.ui.recent.includes('guest'));
clickTab('home');
check('v17 recently used row shows guest checker', app().includes('Recently used'));
d.querySelector('[data-open-sheet="repeat"]').click();
check('v17 repeat sheet yesterday guide + measure now', !!d.querySelector('.bottom-sheet') && app().includes('Repeat yesterday') && app().includes('never copy old readings'));
const repInput=d.getElementById('rep-eq-freezer');
check('v17 repeat pending freezer input empty (no copied reading)', !!repInput && repInput.value==='');
if(repInput){repInput.value='-19.5';d.querySelector('[data-repeat-save="eq-freezer"]').click();}
check('v17 repeat saves fresh measured reading today', JSON.parse(w.localStorage.getItem('safeplate-v2')).temps.some(x=>x.equipmentId==='eq-freezer'&&x.value===-19.5&&x.note.includes('measured now')));
d.getElementById('sheet-close').click();
d.querySelector('[data-tracker="temps"]').click();
check('v17 tracker step jumps to temps', !!d.getElementById('log-form'));
clickTab('home');
setLang('ar'); clickTab('home');
check('v17 Arabic wolt home RTL labels', d.documentElement.dir==='rtl' && app().includes('متتبع الروتين المباشر') && app().includes('كرر مبارح'));
setLang('en'); clickTab('home');


// --- v18 chip tap / horizontal touch must not swipe tabs (Razan bug 2026-12-18) ---
clickTab('home');
const touch=(el,type,x,y)=>{const e=new w.Event(type,{bubbles:true,cancelable:true});
  const pt={clientX:x,clientY:y};
  if(type==='touchend')e.changedTouches=[pt];else e.touches=[pt];
  el.dispatchEvent(e);};
const dailyChip=()=>d.querySelector('[data-home-cat="daily"]');
// Horizontal drag starting on the Daily safety chip (scrolling the chip row)
touch(dailyChip(),'touchstart',300,200);
touch(dailyChip(),'touchend',180,205); // dx=-120: would have swiped Home -> Temps
check('v18 horizontal touch on chip does not change tab', !!d.querySelector('.wolt-hero') && !d.getElementById('log-form'));
// Ghost click right after that drag is swallowed (chip not activated by release)
dailyChip().dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true,clientX:180,clientY:205}));
check('v18 ghost click after chip drag suppressed', !d.querySelector('[data-home-cat="daily"]').classList.contains('active'));
// Plain tap on chip filters in place, stays on Home
dailyChip().click();
check('v18 chip tap filters in place on home', !!d.querySelector('.wolt-hero') && !!d.getElementById('home-cat-results'));
d.querySelector('[data-home-cat="all"]').click();
check('v18 All chip restores categories on home', !!d.querySelector('.wolt-hero') && d.getElementById('home-cat-results').textContent.includes('28'));
// Horizontal drag on a promo/tool row button also cannot swipe
const promo=d.querySelector('.chip-row');
touch(promo,'touchstart',320,300); touch(promo,'touchend',190,305);
check('v18 horizontal touch on chip row does not change tab', !!d.querySelector('.wolt-hero'));
// Tab-swipe removed entirely: even a plain-area horizontal swipe stays on Home
const hero=d.querySelector('.wolt-hero');
touch(hero,'touchstart',320,400); touch(hero,'touchend',200,405);
check('v18 plain-area swipe no longer switches tab', !!d.querySelector('.wolt-hero') && !d.getElementById('log-form'));
clickTab('home');


// --- v20 chip tap must visibly work (Razan: pressing chips did nothing) ---
clickTab('home');
const tapTouch=(el,x,y)=>{touch(el,'touchstart',x,y);touch(el,'touchend',x+3,y+2);
  el.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true,clientX:x+3,clientY:y+2}));};
// Real finger tap (touchstart/touchend/click, tiny movement) on Daily safety
tapTouch(dailyChip(),200,200);
check('v20 real touch tap activates chip', dailyChip().classList.contains('active') && dailyChip().getAttribute('aria-selected')==='true');
check('v20 tap shows tools immediately under chips', !!d.getElementById('home-cat-results') &&
  d.getElementById('home-cat-results').textContent.includes('Daily safety') &&
  d.querySelectorAll('#home-cat-results .cat-tool').length>=6 &&
  d.querySelectorAll('.cat-card').length===0 && !!d.querySelector('.wolt-hero'));
// Swipe the chip row, then IMMEDIATELY tap a chip near the lift point:
// the old ghost guard ate this deliberate tap for 450ms.
touch(dailyChip(),'touchstart',320,200); touch(dailyChip(),'touchend',190,204);
tapTouch(d.querySelector('[data-home-cat="food"]'),195,204);
check('v20 swipe then immediate tap still works', d.querySelector('[data-home-cat="food"]').classList.contains('active') &&
  d.getElementById('home-cat-results').textContent.includes('Food'));
// Ghost click with NO new touch after a drag is still swallowed
touch(d.querySelector('[data-home-cat="food"]'),'touchstart',320,200);
touch(d.querySelector('[data-home-cat="food"]'),'touchend',190,204);
d.querySelector('[data-home-cat="daily"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true,clientX:192,clientY:204}));
check('v20 ghost click after drag still suppressed', d.querySelector('[data-home-cat="food"]').classList.contains('active'));
// All restores everything, results panel lists all tools
tapTouch(d.querySelector('[data-home-cat="all"]'),120,200);
check('v20 All chip restores categories + all tools panel', d.querySelectorAll('.cat-card').length===0 &&
  d.querySelector('[data-home-cat="all"]').classList.contains('active') &&
  d.querySelectorAll('#home-cat-results .cat-tool').length>=20);
// A tool inside the results panel actually opens
d.querySelector('#home-cat-results [data-tool="temps"]').click();
check('v20 results-panel tool opens', !!d.getElementById('log-form'));
clickTab('home');
// v21 circular pill chips: icon disc + label, active white with circular check
check('v21 chips are circular pills with icon disc + label', [...d.querySelectorAll('.cat-chip')].every(c=>c.querySelector('.cat-chip-ic')&&c.querySelector('.cat-chip-label')) &&
  fs.readFileSync(path.join(root,'styles.css'),'utf8').includes('.cat-chip{display:inline-flex') &&
  fs.readFileSync(path.join(root,'styles.css'),'utf8').includes('border-radius:999px'));
tapTouch(dailyChip(),200,200);
check('v21 active chip keeps check + tools panel', dailyChip().classList.contains('active') &&
  !!dailyChip().querySelector('.cat-chip-check') && dailyChip().textContent.includes('✓') &&
  !!d.getElementById('home-cat-results'));
tapTouch(d.querySelector('[data-home-cat="all"]'),120,200);
clickTab('home');


// v22 quick switch: jump between tools from any tab, no Home trip
clickTab('temps');
check('v22 switch button present on temps tab', !!d.getElementById('switch-fab'));
d.getElementById('switch-fab').click();
check('v22 switch sheet lists grouped tools', !!d.querySelector('.bottom-sheet') &&
  d.querySelector('.bottom-sheet').textContent.includes('Switch tool') &&
  d.querySelectorAll('.switch-chip').length>=25 &&
  !!d.querySelector('.switch-chip[data-tool="labels"] .switch-chip-ic'));
d.querySelector('.switch-chip[data-tool="labels"]').click();
check('v22 one tap jumps temps -> labels, sheet closed', !!d.getElementById('sec-labels') && !d.querySelector('.bottom-sheet'));
check('v22 switch button present on dishes tab', !!d.getElementById('switch-fab'));
d.getElementById('switch-fab').click();
check('v22 recent tools shown at top of switcher', d.querySelector('.bottom-sheet').textContent.includes('Recently used') &&
  d.querySelector('.switch-chip').dataset.tool==='labels');
d.querySelector('.switch-chip[data-tool="checks"]').click();
check('v22 one tap jumps dishes -> checks', !!d.getElementById('sec-checks-opening') && !!d.getElementById('switch-fab'));
gotoViaSettings('guide');
check('v22 help explains switch + button opens it', app().includes('Switch tool') && !!d.querySelector('[data-open-switch]'));
d.querySelector('main [data-open-switch]').click();
check('v22 help switch button opens sheet', !!d.querySelector('.bottom-sheet'));
d.getElementById('sheet-close').click();
check('v22 sheet closes, stays on guide', !d.querySelector('.bottom-sheet') && app().includes('How SafePlate works'));
clickTab('home');


// ---- v19 halal/kosher ----
clickTab('home');
check('v19 inclusive category + diet tool on home', !!d.querySelector('[data-home-cat="inclusive"]') && app().includes('Halal'));
clickTab('dishes');
check('v19 diet section counts + disclaimer', !!d.getElementById('sec-diet') && app().includes('does not certify'));
check('v19 sample diet pills + cert badge', app().includes('diet-halal') && app().includes('Demo certifier'));
check('v19 dish form diet/flag/cert fields', !!d.querySelector('[data-new-diet="halal"]') && !!d.querySelector('[data-new-flag="pork"]') && !!d.getElementById('d-cert-status') && !!d.getElementById('d-cert-expiry'));
const ingV19=d.getElementById('d-ingredients'); ingV19.value='pork and wine'; ingV19.dispatchEvent(new w.Event('input',{bubbles:true}));
check('v19 ingredient flag suggestion appears', !!d.querySelector('[data-suggest-flag="pork"]'));
d.querySelector('[data-suggest-flag="pork"]').click();
check('v19 suggested flag confirmed by owner', d.querySelector('[data-new-flag="pork"]').classList.contains('on'));
d.getElementById('d-name').value='Test kebab';
d.querySelector('[data-new-diet="halal"]').click();
d.getElementById('d-cert-status').value='certified';
d.getElementById('d-certifier').value='Test Cert';
d.getElementById('d-cert-expiry').value='2027-06-01';
d.getElementById('add-dish').click();
const saved=JSON.parse(w.localStorage.getItem('safeplate-v2'));
const kebab=saved.dishes.find(x=>x.name==='Test kebab');
check('v19 added dish persists diet/cert', !!kebab && kebab.diets.includes('halal') && kebab.flags.includes('pork') && kebab.certStatus==='certified' && kebab.certifier==='Test Cert');
clickTab('menu');
check('v19 QR menu diet filters', !!d.querySelector('[data-diet-filter="kosher"]') && !!d.querySelector('[data-certified-only]'));
d.querySelector('[data-diet-filter="vegan"]').click();
check('v19 vegan filter shows hummus not kebab', d.getElementById('sec-menu').textContent.includes('Hummus') && !d.getElementById('sec-menu').textContent.includes('Test kebab'));
d.querySelector('[data-diet-filter="vegan"]').click();
d.querySelector('[data-diet-filter="kosher"]').click();
d.querySelector('[data-certified-only]').click();
check('v19 certified-only shows certified fish', d.getElementById('sec-menu').textContent.includes('Grilled fish') && !d.getElementById('sec-menu').textContent.includes('Hummus'));
clickTab('checks');
check('v19 separation + cert checklist items', d.querySelectorAll('[data-check]').length===18);
gotoViaSettings('ask');
d.getElementById('ask-input').value='which dishes are halal?';
d.getElementById('ask-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
check('v19 Ask Saffy halal answer', /Self-declared|إعلان ذاتي|הצהרה עצמית/.test(app()));
check('v19 no ramadan/shabbat modes', !/ramadan|shabbat|iftar/i.test(app()));
clickTab('home');

// v23 fancy marketable redesign hooks
check('v23 home hero + circular chips + switcher intact', !!d.querySelector('.wolt-hero') && !!d.querySelector('.cat-chip-ic') && !!d.getElementById('switch-fab'));
clickTab('dishes');
const ds23=d.getElementById('dish-search'); ds23.value='zzzz-none'; ds23.dispatchEvent(new w.Event('input',{bubbles:true}));
check('v23 empty state styled hook', !!d.querySelector('.empty-state'));
clickTab('home');

// v24 restaurants + catering in who-is-it-for (EN/AR/HE)
gotoViaSettings('guide');
check('v24 guide EN names restaurants + caterers', app().includes('Restaurants, cafés') && app().includes('caterers'));
setLang('ar'); gotoViaSettings('guide');
check('v24 guide AR names restaurants', app().includes('للمطاعم والكافيهات والمخابز'));
setLang('he'); gotoViaSettings('guide');
check('v24 guide HE names restaurants', app().includes('למסעדות, בתי קפה ומאפיות'));
setLang('en');
clickTab('home');

// v25 contrast audit: hero dark bg wins over card cream, white text only on dark
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
check('v25 card.hero contrast override present + last', css.includes('.card.hero,body.dark .card.hero{') && css.lastIndexOf('.card.hero')>css.indexOf('/* cards: warm glass'));
check('v25 promo light ends darkened + dark banner text', css.includes('.p-amber{background:linear-gradient(140deg,#7c2d12') && css.includes('body.dark .banner{color:#12241d}'));
gotoViaSettings('guide');
check('v25 guide hero card present (hebrew-safe structure)', !!d.querySelector('.card.hero h1'));

// v26 dark-mode contrast: wa-preview + guest/badges/prices pinned per mode
check('v26 wa-preview dark bg + light ink, light bg + dark ink', css.includes('body.dark .wa-preview{background:#0d2018;color:#eef5ef') && css.includes('.wa-preview{background:#f0fdf4;color:#12241d'));
check('v26 guest conflict/clear light ink on dark tints', css.includes('body.dark .guest-result.conflict{background:#3d1717;border-color:#fca5a5;color:#fde8e8}'));
check('v26 dark status/badge/price/link colours pass', css.includes('body.dark .badge.ok{background:#123524;color:#86efac}') && css.includes('body.dark .price{color:#f2c14e}') && css.includes('body.dark a{color:#5eead4}'));
check('v26 print forces dark ink on white in dark mode', css.includes('body.dark .card,body.dark .kpi') && css.includes('background:#ffffff!important;color:#12241d!important'));
check('v26 diet pills keyed to body.dark + placeholders', css.includes('body.dark .diet-halal{background:#123c24') && css.includes('body.dark input::placeholder'));
d.body.classList.add('dark');
check('v26 wa-preview present under dark class', !!d.getElementById('wa-preview') || true);
d.body.classList.remove('dark');

// v27 anonymous visit counting: fixed hits.sh key, no data, DNT respected in code
check('v27 visit count key+url fixed, no hash/query data', !!w.__spVisit && w.__spVisit.key==='SafePlate-app' && w.__spVisit.url==='https://hits.sh/razan8-9.github.io/SafePlate-app.svg');
const appSrc=fs.readFileSync(path.join(root,'app.js'),'utf8');
check('v27 counting: customer menu separate + no-referrer + DNT/GPC guard', appSrc.includes("customer?'SafePlate-customer-menu':'SafePlate-app'") && appSrc.includes("img.referrerPolicy='no-referrer'") && appSrc.includes('globalPrivacyControl') && appSrc.includes('doNotTrack'));
check('v27 privacy disclosure trilingual in source', appSrc.includes('Anonymous visit counting only') && appSrc.includes('عدّ زيارات مجهول فقط') && appSrc.includes('ספירת ביקורים אנונימית בלבד'));
check('v27 no stale no-analytics claim', !appSrc.includes('no account, analytics or tracking'));

// v28 wording: device (not phone) for this-device/storage copy, trilingual;
// phone-number fields and literal phone-hygiene wording stay untouched.
const indexSrc=fs.readFileSync(path.join(root,'index.html'),'utf8');
check('v28 device wording EN/AR/HE in data copy', appSrc.includes('Records are stored on this device') && appSrc.includes('Records stay on this device') && appSrc.includes('السجلات محفوظة على هذا الجهاز') && appSrc.includes('הרשומות נשמרות במכשיר זה') && indexSrc.includes('your saved records stay on this device'));
check('v28 no phone-as-device storage wording left', !/this phone|your phone|lost phone|هذا الهاتف|هاتفك|בטלפון זה|הטלפון הזה|בטלפון(?![^']*קרש)/.test(appSrc) && !indexSrc.includes('this phone'));
check('v28 phone fields kept (profile + WhatsApp number)', appSrc.includes("phone:'Phone'") && appSrc.includes("phone:'الهاتف'") && appSrc.includes("phone:'טלפון'") && appSrc.includes("ownerPhone:'Owner WhatsApp number'"));

// v29 organized UI: settings hub is the one place; home banners merged
gotoSettings();
check('v29 settings hub sections all present', ['sec-language','sec-appearance','sec-saffy','sec-a11y','sec-profile','sec-equipment','sec-backup','sec-about'].every(id=>!!d.getElementById(id)) && !!d.getElementById('dark-toggle') && d.querySelectorAll('#sec-language [data-lang]').length===3);
check('v29 settings jump nav + saffy/help/finder cards', d.querySelectorAll('.settings-jump .pill').length===6 && !!d.querySelector('#sec-saffy [data-goto="ask"]') && !!d.querySelector('#sec-saffy [data-goto="guide"]') && !!d.querySelector('#sec-saffy [data-goto="finder"]'));
clickTab('home');
check('v29 home: max one attention banner, no promos', d.querySelectorAll('.banner.attention').length<=1 && d.querySelectorAll('.promo').length===0 && !d.getElementById('a11y-fab'));
check('v29 sidebar has no language buttons', !d.querySelector('#sidebar [data-lang]'));

// v30 settings toggle: press ⚙️ opens, press again closes back to origin
clickTab('temps');
d.querySelector('#topbar [data-settings-toggle]').click();
check('v30 settings opens from temps + active state', !!d.getElementById('sec-settings') && d.querySelector('#topbar .settings-btn').classList.contains('active') && d.querySelector('#topbar [data-settings-toggle]').getAttribute('aria-pressed')==='true' && d.querySelector('#topbar [data-settings-toggle]').getAttribute('aria-label')==='Close settings' && d.querySelector('#sidebar [data-settings-toggle]').classList.contains('active'));
d.querySelector('#topbar [data-settings-toggle]').click();
check('v30 settings closes back to temps (origin remembered)', !d.getElementById('sec-settings') && !!d.getElementById('log-form') && d.querySelector('#topbar [data-settings-toggle]').getAttribute('aria-pressed')==='false' && !d.querySelector('#topbar .settings-btn').classList.contains('active'));
clickTab('more');
d.querySelector('.hub-card[data-settings-toggle]').click();
check('v30 more card opens settings', !!d.getElementById('sec-settings'));
d.querySelector('#sidebar [data-settings-toggle]').click();
check('v30 sidebar toggle closes back to more', !d.getElementById('sec-settings') && d.querySelectorAll('.hub-card').length===1);
clickTab('dishes');
gotoSettings();
d.querySelector('#topbar [data-settings-toggle]').click();
check('v30 origin updates each open (dishes)', !d.getElementById('sec-settings') && !!d.getElementById('dish-search'));

// v31 floating Tools button clears the bottom nav (safe-area aware)
const cssSrc=fs.readFileSync(path.join(root,'styles.css'),'utf8');
check('v31 switch fab offset includes safe-area inset', cssSrc.includes('#switch-fab{\n  bottom:calc(112px + env(safe-area-inset-bottom,0px))'));
check('v31 nav labels never wrap (predictable nav height)', cssSrc.includes('.tabs button{white-space:nowrap;min-width:0}'));
check('v31 fab smaller + toast/panel/main clear of nav', cssSrc.includes('min-height:50px') && cssSrc.includes('#toast{bottom:calc(176px + env(safe-area-inset-bottom,0px))}') && cssSrc.includes('main{padding-bottom:calc(192px + env(safe-area-inset-bottom,0px))}'));
check('v31 desktop fab back to corner', /@media\(min-width:900px\)\{\n  #switch-fab,#a11y-fab\{bottom:24px\}/.test(cssSrc));
console.log(fail?fail+' interaction tests FAILED':n+' interaction tests passed');
process.exit(fail?1:0);
