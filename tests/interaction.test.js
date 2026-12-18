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
check('boots + tour shows first run', w.__spBooted===true && app().includes('tour-card'));
check('home: tip+streak+trend+expiry alert', app().includes('tip') && app().includes('🔥') && app().includes('trend') && app().includes('Cream cheese'));
check('a11y fab present with aria-label', !!d.getElementById('a11y-fab') && d.getElementById('a11y-fab').getAttribute('aria-label').length>3);
d.getElementById('tour-next').click(); check('tour advances', app().includes('2 / 3'));
d.getElementById('tour-skip').click(); check('tour dismissed + persisted', !app().includes('tour-card') && JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.tourSeen===true);
d.getElementById('a11y-fab').click(); check('a11y panel opens', !!d.querySelector('.a11y-panel'));
d.querySelector('[data-a11y="contrast"]').click();
check('contrast class + persisted', d.body.classList.contains('a11y-contrast') && JSON.parse(w.localStorage.getItem('safeplate-v2')).settings.a11y.contrast===true);
d.querySelector('[data-a11y-text="2"]').click();
check('extra-large text applied', d.documentElement.style.fontSize==='20px');
d.querySelector('[data-a11y="dyslexia"]').click(); d.querySelector('[data-a11y="targets"]').click(); d.querySelector('[data-a11y="motion"]').click(); d.querySelector('[data-a11y="focus"]').click();
check('dyslexia+targets+motion+focus classes', ['a11y-dyslexia','a11y-targets','a11y-motion','a11y-focus'].every(c=>d.body.classList.contains(c)));
check('read-aloud button present', !!d.getElementById('a11y-read'));
d.getElementById('a11y-close').click(); check('a11y panel closes', !d.querySelector('.a11y-panel'));
clickTab('temps');
check('temps: sparkline+stepper+presets+photo', app().includes('spark') && !!d.querySelector('[data-step]') && !!d.querySelector('[data-preset]') && !!d.getElementById('t-photo'));
d.querySelector('[data-preset="8"]').click(); check('preset sets value', d.getElementById('t-value').value==='8');
check('out-of-range action box appears', !!d.getElementById('t-action'));
d.querySelector('[data-step="-0.5"]').click(); check('stepper decrements', d.getElementById('t-value').value==='7.5');
d.getElementById('add-temp').click(); check('temp logged + alert in history', app().includes('7.5'));
clickTab('checks'); check('checks render', app().includes('Opening')||app().includes('opening')||d.querySelectorAll('[data-check]').length===15);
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
d.getElementById('dark-toggle').click(); check('dark mode class', d.body.classList.contains('dark'));
// Arabic RTL + a11y labels
d.querySelector('#topbar [data-lang="ar"]').click();
check('arabic RTL + credit + a11y arabic', d.documentElement.dir==='rtl' && app().includes('رزان جبر'));
d.getElementById('a11y-fab').click(); check('a11y panel arabic', d.querySelector('.a11y-panel').innerHTML.includes('إمكانية الوصول'));
console.log(fail?fail+' interaction tests FAILED':n+' interaction tests passed');
process.exit(fail?1:0);
