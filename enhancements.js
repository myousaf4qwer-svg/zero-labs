(()=>{const boot=()=>{if(document.getElementById('zl-enhancements'))return;const style=document.createElement('style');style.id='zl-enhancements';style.textContent=`
#zl-progress{position:fixed;top:0;left:0;height:3px;width:0;background:var(--blue);z-index:1000;transition:width .08s linear}
#zl-controls{display:flex;gap:8px;align-items:center}
.zl-control{border:1px solid var(--line);background:transparent;color:inherit;padding:9px 11px;font:10px var(--mono);cursor:pointer}
.zl-control:hover,.zl-control:focus-visible{border-color:var(--blue);outline:2px solid transparent;color:var(--blue)}
#zl-search-panel{position:fixed;inset:0;background:#101114b8;z-index:2000;display:none;align-items:flex-start;justify-content:center;padding:12vh 18px 20px}
#zl-search-panel.open{display:flex}
#zl-search-box{width:min(620px,100%);background:var(--paper);border:1px solid var(--line);padding:22px;box-shadow:0 25px 80px #0005}
#zl-search-box input{width:100%;padding:16px;border:1px solid var(--line);background:var(--white);color:var(--ink);font:14px var(--sans);margin:12px 0}
#zl-search-results{display:grid;gap:6px;max-height:48vh;overflow:auto}
#zl-search-results a{padding:12px;border:1px solid var(--line);font:11px var(--mono)}
#zl-search-results a:hover{border-color:var(--blue);color:var(--blue)}
#zl-top{position:fixed;right:22px;bottom:22px;z-index:100;background:var(--blue);color:white;border:0;padding:13px 15px;cursor:pointer;display:none;font:11px var(--mono)}
#zl-top.visible{display:block}
body.zl-dark{--paper:#151715;--ink:#f2f0e9;--muted:#aaa99f;--line:#41443e;--white:#20231f;background:var(--paper);color:var(--ink)}
body.zl-dark .site-header{background:#151715ed}
body.zl-dark .tool,body.zl-dark .lesson{background:var(--white)}
body.zl-dark .tool input,body.zl-dark .tool textarea,body.zl-dark .tool select{background:#191c19;color:var(--ink)}
body.zl-dark .tool-output,body.zl-dark .notice{background:#252923;color:var(--ink)}
body.zl-dark #zl-search-box{background:var(--paper)}
body.zl-dark #zl-search-box input{background:var(--white);color:var(--ink)}
@media(max-width:850px){#zl-controls{margin-left:auto}.zl-control{padding:8px}.site-header{flex-wrap:wrap}}
`;document.head.appendChild(style);
const progress=document.createElement('div');progress.id='zl-progress';document.body.appendChild(progress);
const header=document.querySelector('.site-header');if(header){const controls=document.createElement('div');controls.id='zl-controls';controls.innerHTML='<button class="zl-control" id="zl-search-open" aria-label="Open site search">SEARCH ⌕</button><button class="zl-control" id="zl-theme" aria-label="Toggle dark theme">◐ THEME</button>';header.insertBefore(controls,header.querySelector('.menu-toggle'));}
const panel=document.createElement('div');panel.id='zl-search-panel';panel.innerHTML='<div id="zl-search-box" role="dialog" aria-modal="true" aria-label="Search ZERO LABS"><div class="eyebrow">ZERO LABS / QUICK SEARCH</div><input id="zl-search-input" type="search" placeholder="Search courses, tools, labs, services…" autocomplete="off"><div id="zl-search-results"></div><p style="font:10px var(--mono);color:var(--muted);margin:14px 0 0">Press ESC to close · Ctrl/⌘ + K to open</p></div>';document.body.appendChild(panel);
const pages=[['Home','index.html','Platform overview and featured learning paths'],['Academy','academy.html','Start learning cybersecurity'],['Courses','courses.html','Browse six learning tracks'],['Practice Labs','labs.html','Safe browser-based simulations'],['Security Tools','tools.html','Password pattern demo and URL parser'],['Research Desk','research.html','Defensive explainers and research'],['Services','services.html','Authorized security reviews'],['About','about.html','Mission and founder'],['Trust Center','trust.html','Privacy, scope and responsible disclosure'],['Contact','contact.html','Email and WhatsApp contact']];
const input=panel.querySelector('input'),results=panel.querySelector('#zl-search-results');
function render(q=''){const matches=pages.filter(x=>(x[0]+' '+x[2]).toLowerCase().includes(q.toLowerCase()));results.innerHTML=matches.length?matches.map(x=>'<a href="'+x[1]+'"><strong>'+x[0]+'</strong><br><span style="opacity:.7">'+x[2]+'</span></a>').join(''):'<p style="font:12px var(--mono)">No matching pages. Try another keyword.</p>';}
function openSearch(){panel.classList.add('open');render(input.value);setTimeout(()=>input.focus(),30)}
function closeSearch(){panel.classList.remove('open')}
render();document.getElementById('zl-search-open')?.addEventListener('click',openSearch);panel.addEventListener('click',e=>{if(e.target===panel)closeSearch()});input.addEventListener('input',()=>render(input.value));document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape')closeSearch()});
const theme=document.getElementById('zl-theme');if(localStorage.getItem('zl-theme')==='dark')document.body.classList.add('zl-dark');theme?.addEventListener('click',()=>{document.body.classList.toggle('zl-dark');localStorage.setItem('zl-theme',document.body.classList.contains('zl-dark')?'dark':'light')});
const top=document.createElement('button');top.id='zl-top';top.type='button';top.textContent='↑ TOP';top.setAttribute('aria-label','Back to top');document.body.appendChild(top);top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
function scroll(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';top.classList.toggle('visible',window.scrollY>500)}window.addEventListener('scroll',scroll,{passive:true});scroll();
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();})();