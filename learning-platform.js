(function(){
'use strict';
const body=document.body,page=body?.dataset?.page||'home';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const courses=Array.isArray(window.ZL_PLATFORM_COURSES)?window.ZL_PLATFORM_COURSES:[];
const departments=Array.isArray(window.ZL_PLATFORM_DEPARTMENTS)?window.ZL_PLATFORM_DEPARTMENTS:[];
const state=()=>window.ZL_GET_LEARNING_STATE?.()||({progress:{},unlocked:[],isMember:false,isAdmin:false,member:null});
const preferencesAllowed=()=>typeof window.ZL_HAS_COOKIE_CONSENT==='function'&&window.ZL_HAS_COOKIE_CONSENT('preferences');
const get=(k,d)=>{if(!preferencesAllowed())return d;try{const x=localStorage.getItem(k);return x===null?d:JSON.parse(x);}catch(_e){return d;}};
const set=(k,v)=>{if(!preferencesAllowed())return false;try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(_e){return false;}};
const done=c=>{const a=state().progress?.[c.id];return Array.isArray(a)?Math.min(new Set(a).size,c.lessonCount||0):0;};
const canOpen=c=>!c.isPremium||state().isAdmin||(state().unlocked||[]).includes(c.id);
const hero=(k,t,d,a)=>'<section class="page-hero learning-page-hero"><div><div class="eyebrow">'+k+'</div><h1>'+t+'</h1><p>'+d+'</p></div><aside class="page-hero-aside">'+a+'</aside></section>';
const link=(href,label,cls)=>'<a class="'+(cls||'button')+'" href="'+href+'">'+label+'</a>';
const menus=[
 {id:'catalog',label:'CATALOG',href:'academy.html',active:['academy'],items:[['All courses','academy.html','205 original courses across nine departments'],['Premium masterclasses','academy.html#premium-collection','Protected specialist programmes']]},
 {id:'paths',label:'LEARNING PATHS',href:'paths.html',active:['paths','career-center','certifications'],items:[['Career Center','career-center.html','Portfolio, interviews and role preparation'],['Certification maps','certifications.html','Independent study routes to external credentials']]},
 {id:'projects',label:'PROJECTS',href:'projects.html',active:['projects','studio','challenges'],items:[['Code challenges','challenges.html','Original practice prompts and self-checks'],['Practice Studio','studio.html','Sandboxed HTML and CSS workspace'],['My project board','learn.html#projects','Review your project checklist'],['Portfolio standard','projects.html#portfolio-standard','Scope, evidence and handover']]},
 {id:'resources',label:'RESOURCES',href:'resources.html',active:['resources','research','reference','labs','tools','checkup'],items:[['Quick references','reference.html','Technical notes and documentation'],['Research Desk','research.html','Source-led defensive field notes'],['Practice labs','labs.html','Safe simulated exercises'],['Security tools','tools.html','Browser utilities and personal checkup'],['Security Checkup','checkup.html','Private personal security baseline']]},
 {id:'pricing',label:'PRICING',href:'pricing.html',active:['pricing'],items:[['Premium enrolment','pricing.html#premium','Fees, access and verification']]},
 {id:'institute',label:'INSTITUTE',href:'about.html',active:['about','services','security','trust','contact'],items:[['About ZERO LABS','about.html','Mission and academic structure'],['Authorized services','services.html','Scope-led enquiries'],['Security & conduct','security.html','Responsible practice'],['Trust & privacy','trust.html','Data handling and disclosure'],['Contact','contact.html','Academic and project enquiries']]}
];
function navigation(){
 const nav=$('#primary-nav');
 if(nav){
  nav.innerHTML=menus.map(g=>{
   const panelId='zl-nav-panel-'+g.id,active=g.active.includes(page);
   return '<div class="nav-group" data-nav-group="'+g.id+'" '+(active?'data-active="true"':'')+'>'+
    '<div class="nav-group-top"><a class="nav-group-link" href="'+g.href+'" '+(active?'aria-current="page"':'')+'>'+g.label+'</a>'+
    '<button class="nav-group-toggle" type="button" data-nav-toggle="'+g.id+'" aria-expanded="false" aria-controls="'+panelId+'" aria-label="Open '+g.label.toLowerCase()+' menu"><span class="nav-chevron" aria-hidden="true">⌄</span></button></div>'+
    '<div class="nav-mega" id="'+panelId+'" hidden>'+g.items.map(i=>'<a href="'+i[1]+'"><strong>'+i[0]+'</strong><small>'+i[2]+'</small></a>').join('')+'</div></div>';
  }).join('');
  const groups=Array.from(nav.querySelectorAll('[data-nav-group]'));
  const closeMenus=(restoreFocus=false)=>{
   groups.forEach(group=>{
    const toggle=group.querySelector('[data-nav-toggle]');
    const panel=group.querySelector('.nav-mega');
    group.classList.remove('is-open');
    if(toggle){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open '+group.dataset.navGroup+' menu');}
    if(panel)panel.hidden=true;
   });
   if(restoreFocus){
    const last=groups.find(group=>group.contains(document.activeElement));
    if(last)last.querySelector('[data-nav-toggle]')?.focus();
   }
  };
  nav.addEventListener('click',event=>{
   const toggle=event.target.closest('[data-nav-toggle]');
   if(toggle){
    const group=toggle.closest('[data-nav-group]');
    const wasOpen=group&&group.classList.contains('is-open');
    closeMenus();
    if(group&&!wasOpen){
     const panel=group.querySelector('.nav-mega');
     group.classList.add('is-open');
     if(panel)panel.hidden=false;
     toggle.setAttribute('aria-expanded','true');
     toggle.setAttribute('aria-label','Close '+group.dataset.navGroup+' menu');
    }
    return;
   }
   if(event.target.closest('.nav-mega a'))closeMenus();
  });
  document.addEventListener('click',event=>{if(!nav.contains(event.target))closeMenus();});
  document.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&groups.some(group=>group.classList.contains('is-open'))){
    event.preventDefault();closeMenus(true);
   }
  });
 }
 const cta=$('.nav-cta');if(cta){cta.href='learn.html';cta.textContent='MY LEARNING ↗';}
}
const paths=[
 {type:'skill',name:'Cybersecurity Foundations',level:'Beginner → Intermediate',summary:'Build a reliable base in security principles, Linux, networking, web concepts and evidence handling.',ids:['foundations','linux','networking','web','forensics']},
 {type:'career',name:'Application Security Engineer',level:'Beginner → Expert',summary:'Progress from web fundamentals through secure engineering, API assurance and authorized application assessment.',ids:['foundations','web','appsec-engineering','api-security-testing','web-app-ethical-hacking']},
 {type:'career',name:'SOC & Detection Operations',level:'Beginner → Expert',summary:'Develop monitoring, investigation, detection content, incident handling and security operations knowledge.',ids:['foundations','networking','detection-engineering','siem-engineering','incident-response']},
 {type:'career',name:'Cloud Security Engineer',level:'Intermediate → Expert',summary:'Study cloud architecture, container controls, configuration assurance and cloud incident resilience.',ids:['cloud-security','container-kubernetes-security','cloud-pentest-assurance','cloud-resilience-incident-command']},
 {type:'career',name:'Identity & Access Engineer',level:'Intermediate → Expert',summary:'Build expertise in identity lifecycle, federation, zero trust, directory security and phishing-resistant access.',ids:['identity-engineering','oauth-oidc-security','zero-trust','active-directory-security','phishing-resistant-identity']},
 {type:'career',name:'Digital Forensics & Incident Response',level:'Beginner → Expert',summary:'Learn evidence preservation, investigation timelines, endpoint artefacts and structured incident response.',ids:['forensics','incident-response','memory-forensics-volatile-analysis','windows-dfir-event-forensics','linux-dfir-artifact-investigation']},
 {type:'career',name:'Network Security Engineer',level:'Beginner → Expert',summary:'Move from networking foundations to firewalls, telemetry, segmentation and wireless assurance.',ids:['networking','firewall-architecture','network-traffic-forensics','network-pentest-segmentation','wireless-security-assessment']},
 {type:'career',name:'Secure Software Developer',level:'Beginner → Advanced',summary:'Build programming and web skills, then add secure code review and software supply-chain assurance.',ids:['python-programming','html-css-frontend','javascript-typescript','secure-code-review-sast-dast','software-supply-chain-assurance']},
 {type:'skill',name:'AI System Security & Assurance',level:'Intermediate → Expert',summary:'Understand AI/ML risks, tool boundaries, agent assurance and secure AI product practices.',ids:['ai-ml-security','ai-agent-security-tool-assurance','ai-agent-workflows-evaluation','secure-ai-product-assurance']},
 {type:'skill',name:'Cloud & Platform Engineering',level:'Intermediate → Advanced',summary:'Connect cloud fundamentals with infrastructure as code, container platforms and modern delivery architectures.',ids:['cloud-security','cloud-devops-infrastructure-as-code','container-kubernetes-security','microservices-service-mesh','serverless-security']},
 {type:'skill',name:'Data Analytics & Business Intelligence',level:'Beginner → Advanced',summary:'Build practical knowledge of SQL, Python-supported analysis, business intelligence and data interpretation.',ids:['sql-database','advanced-python-data-automation','data-analytics-business-intelligence','r-data-analysis']},
 {type:'career',name:'Digital Product & Growth',level:'Beginner → Advanced',summary:'Combine user experience, visual communication, digital marketing, search strategy and growth measurement.',ids:['ui-ux-product-design','graphic-design-brand-systems','digital-marketing-foundations','seo-content-strategy','growth-marketing-experimentation']},
 {type:'career',name:'Independent Digital Studio',level:'Beginner → Advanced',summary:'Develop client delivery, agency operations, pricing, project coordination and technical communication.',ids:['freelancing-client-delivery','freelance-studio-agency-operations','freelance-finance-pricing','project-management-delivery','technical-writing-documentation']},
 {type:'skill',name:'Python Development & Data Workflows',level:'Beginner → Expert',summary:'Move from Python fundamentals into data processing, repeatable automation and responsible analytical workflows.',ids:['python-programming','advanced-python-data-automation','data-analytics-business-intelligence','r-data-analysis']},
 {type:'career',name:'Front-End Developer',level:'Beginner → Expert',summary:'Build accessible web interfaces from HTML and CSS foundations through modern JavaScript and production architecture.',ids:['html-css-frontend','javascript-typescript','typescript-fullstack-architecture','ui-ux-product-design']},
 {type:'career',name:'Data Analyst & BI Practitioner',level:'Beginner → Advanced',summary:'Develop SQL, analytical thinking, data preparation, visual interpretation and business communication.',ids:['sql-database','data-analytics-business-intelligence','advanced-python-data-automation','r-data-analysis']},
 {type:'career',name:'Cloud-Native Delivery Engineer',level:'Intermediate → Expert',summary:'Connect secure cloud foundations to containers, infrastructure as code, release controls and platform reliability.',ids:['cloud-security','cloud-devops-infrastructure-as-code','container-kubernetes-security','cicd-pipeline-security','cloud-native-runtime-defense']},
 {type:'skill',name:'Mobile & Cross-Platform Development',level:'Beginner → Expert',summary:'Compare native and cross-platform development, mobile product engineering and platform security.',ids:['swift-ios','dart-flutter','mobile-engineering-at-scale','mobile-application-security']},
 {type:'skill',name:'Game & Interactive Programming',level:'Beginner → Advanced',summary:'Explore game scripting, foundational programming and performance-minded systems concepts.',ids:['gdscript-game-development','lua-game-scripting','c-cpp-programming','cpp-systems-performance']}
,
 {type:'career',name:'React Interface Engineer',level:'Beginner → Advanced',summary:'Progress from semantic web foundations through component design, state management, accessibility and tested interfaces.',ids:['html-css-frontend','javascript-typescript','react-ui-engineering','typescript-fullstack-architecture','ui-ux-product-design']},
 {type:'skill',name:'Data Visualization & Storytelling',level:'Beginner → Advanced',summary:'Turn validated datasets into accurate charts, dashboards and evidence-led summaries.',ids:['sql-database','data-visualization-storytelling','data-analytics-business-intelligence','advanced-python-data-automation']},
 {type:'career',name:'Data Engineering Practitioner',level:'Intermediate → Expert',summary:'Study data contracts, ETL design, data quality, database performance, lineage and reliable pipelines.',ids:['sql-database','data-engineering-pipelines','database-performance-engineering','advanced-python-data-automation','postgres-supabase-security']},
 {type:'career',name:'Software Quality & Test Automation',level:'Beginner → Advanced',summary:'Build a quality workflow spanning test strategy, API validation, accessibility, browser automation and CI gates.',ids:['foundations','javascript-typescript','software-testing-qa-automation','cicd-pipeline-security','secure-code-review-sast-dast']},
 {type:'skill',name:'Algorithms & Technical Interview Preparation',level:'Intermediate → Advanced',summary:'Develop problem decomposition, complexity analysis, data structures, algorithmic reasoning and clear technical explanation.',ids:['python-programming','algorithms-interview-foundations','c-cpp-programming','java-programming']},
 {type:'career',name:'Node.js Back-End Engineer',level:'Beginner → Advanced',summary:'Connect programming foundations with HTTP, API design, databases, service testing and production operations.',ids:['javascript-typescript','node-backend-api-engineering','api-security-testing','database-performance-engineering','cicd-pipeline-security']},
 {type:'skill',name:'IT Operations & Support Foundations',level:'Beginner → Intermediate',summary:'Build a methodical approach to endpoint, network, identity, service and recovery troubleshooting.',ids:['it-operations-troubleshooting','linux','networking','windows-endpoint-defense','enterprise-backup-recovery']},
 {type:'skill',name:'Mathematics & Statistics for Computing',level:'Beginner → Intermediate',summary:'Build logical reasoning, discrete mathematics, probability, descriptive statistics and matrix fundamentals.',ids:['math-statistics-for-computing','python-programming','data-analytics-business-intelligence','data-visualization-storytelling']},
 {type:'skill',name:'Developer Workflow & Open Source',level:'Beginner → Advanced',summary:'Use Git, command-line tools, reproducible dependencies, debugging, documentation and responsible contribution.',ids:['developer-tooling-open-source','bash-powershell','python-programming','technical-writing-documentation','software-supply-chain-assurance']},
 {type:'skill',name:'Creative Coding & Game Design',level:'Beginner → Advanced',summary:'Combine programming, interaction design, canvas rendering, game-state modelling and accessible playtesting.',ids:['creative-coding-game-design','gdscript-game-development','lua-game-scripting','javascript-typescript']},

 {type:'career',name:'Java Application Developer',level:'Beginner → Advanced',summary:'Learn object-oriented Java, application structure and enterprise development patterns.',ids:['java-programming','java-enterprise-distributed-systems']},
 {type:'skill',name:'C & C++ Systems Programmer',level:'Beginner → Expert',summary:'Build programming foundations, reason about memory and study performance-conscious systems design.',ids:['c-cpp-programming','cpp-systems-performance','binary-program-security']},
 {type:'career',name:'Go Backend & Cloud Engineer',level:'Beginner → Advanced',summary:'Develop Go programming skills and progress into concurrent services and cloud-native platforms.',ids:['go-programming','go-cloud-platform-engineering']},
 {type:'career',name:'Rust Systems Programmer',level:'Beginner → Expert',summary:'Study ownership, borrowing, reliable systems and memory-conscious engineering.',ids:['rust-programming','rust-systems-security']},
 {type:'career',name:'PHP & Laravel Backend Developer',level:'Beginner → Advanced',summary:'Build modern server-side applications using PHP, Laravel and secure backend practices.',ids:['php-laravel']},
 {type:'career',name:'Ruby on Rails Developer',level:'Beginner → Advanced',summary:'Learn Ruby foundations, web application structure and maintainable Rails delivery.',ids:['ruby-rails']},
 {type:'skill',name:'Data Science Practitioner',level:'Beginner → Advanced',summary:'Combine Python, SQL, statistics, R and data visualization to form a responsible analytical workflow.',ids:['python-programming','sql-database','r-data-analysis','data-analytics-business-intelligence','data-visualization-storytelling','math-statistics-for-computing']},
 {type:'skill',name:'Machine Learning & AI Systems',level:'Intermediate → Expert',summary:'Connect machine-learning concepts, Python data workflows and AI system assurance.',ids:['ai-ml-security','advanced-python-data-automation','data-analytics-business-intelligence']},
 {type:'career',name:'DevOps & Platform Engineer',level:'Beginner → Expert',summary:'Progress from Linux and developer workflows to infrastructure as code, containers and secure delivery.',ids:['linux','cloud-devops-infrastructure-as-code','container-kubernetes-security','cicd-pipeline-security','developer-tooling-open-source']},
 {type:'career',name:'IT Operations & Support Specialist',level:'Beginner → Advanced',summary:'Develop structured troubleshooting across endpoints, operating systems, networking and recovery.',ids:['it-operations-troubleshooting','linux','networking','windows-endpoint-defense']},
 {type:'skill',name:'Game Developer & Interactive Programmer',level:'Beginner → Advanced',summary:'Explore Godot scripting, Lua, interactive logic and browser game programming.',ids:['gdscript-game-development','lua-game-scripting','creative-coding-game-design']},
 {type:'career',name:'Web & Product Designer',level:'Beginner → Advanced',summary:'Combine semantic web foundations, product research, interface design and visual communication.',ids:['html-css-frontend','ui-ux-product-design','graphic-design-brand-systems']},
 {type:'career',name:'Android & Cross-Platform Developer',level:'Beginner → Expert',summary:'Compare Kotlin and Flutter, then study mobile product engineering and application security.',ids:['kotlin-android','dart-flutter','mobile-engineering-at-scale','mobile-application-security']},
 {type:'career',name:'SQL & Data Engineering Specialist',level:'Beginner → Expert',summary:'Build relational database fluency, design dependable data pipelines and assess performance and access controls.',ids:['sql-database','data-engineering-pipelines','database-performance-engineering','postgres-supabase-security']}

];
const projects=[
 {id:'web-assurance-map',area:'APPLICATION SECURITY',title:'Web application assurance map',brief:'Create a threat model for a training application, record trust boundaries, review access-control assumptions and produce a prioritized remediation brief.',deliverable:'Threat model · test plan · remediation register',course:'web'},
 {id:'linux-baseline',area:'SYSTEM HARDENING',title:'Linux server baseline',brief:'Document a safe baseline for an owned training VM: accounts, services, updates, permissions, logging and recovery checkpoints.',deliverable:'Baseline checklist · change log · validation notes',course:'linux-server-hardening'},
 {id:'detection-use-case',area:'SECURITY OPERATIONS',title:'Detection engineering use case',brief:'Define a defensive detection hypothesis, required telemetry, validation events, false-positive considerations and response guidance.',deliverable:'Use-case specification · test record · analyst runbook',course:'detection-engineering'},
 {id:'cloud-identity',area:'CLOUD SECURITY',title:'Cloud identity control review',brief:'Review a lab cloud tenant’s identity roles, privileged access, secret handling and audit coverage, then propose least-privilege improvements.',deliverable:'Identity matrix · risk log · control recommendations',course:'cloud-security'},
 {id:'evidence-timeline',area:'DIGITAL FORENSICS',title:'Digital evidence timeline',brief:'Use synthetic artefacts to build a timestamped event timeline and document provenance, hashing, assumptions and limitations.',deliverable:'Evidence register · timeline · findings report',course:'forensics'},
 {id:'api-authorization',area:'API SECURITY',title:'API authorization test plan',brief:'Design a non-destructive test plan for a local mock API covering object-level authorization, input validation, rate limits and error handling.',deliverable:'Test cases · expected results · developer fixes',course:'api-security-testing'},
 {id:'privacy-risk',area:'PRIVACY & GOVERNANCE',title:'Privacy risk register',brief:'Map a fictional service’s data flows, purposes, retention, access controls and risk mitigations using synthetic information only.',deliverable:'Data-flow map · risk register · control owners',course:'privacy-engineering-governance'},
 {id:'secure-pipeline',area:'SOFTWARE DELIVERY',title:'Secure delivery pipeline review',brief:'Review a sample CI/CD design for dependency controls, build provenance, secret exposure, approvals and release evidence.',deliverable:'Pipeline diagram · control checklist · release gates',course:'cicd-pipeline-security'},
 {id:'mobile-threat-model',area:'MOBILE SECURITY',title:'Mobile application threat model',brief:'Model a demo mobile app’s local storage, permissions, authentication, API trust and update process, then propose privacy-preserving controls.',deliverable:'Threat model · data-storage matrix · improvement plan',course:'mobile-application-security'}
];
function pathCard(path){
 const list=path.ids.map(id=>courses.find(c=>c.id===id)).filter(Boolean),total=list.reduce((n,c)=>n+(c.lessonCount||0),0),doneCount=list.reduce((n,c)=>n+done(c),0),pct=total?Math.round(doneCount/total*100):0;
 const slug=path.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 return '<article id="path-'+slug+'" class="learning-path-card" data-path-card data-path-type="'+path.type+'" data-path-search="'+esc((path.name+' '+path.summary+' '+path.level).toLowerCase())+'"><div class="learning-path-card-top"><span class="path-type">'+(path.type==='career'?'CAREER PATH':'SKILL PATH')+'</span><span class="path-level">'+esc(path.level)+'</span></div><h3>'+esc(path.name)+'</h3><p>'+esc(path.summary)+'</p><div class="learning-path-milestones">'+list.map((c,i)=>'<a href="'+esc(c.url)+'"><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+esc(c.name)+'</strong><small>'+esc(c.level)+'</small></a>').join('')+'</div><div class="path-progress-meta"><span>'+list.length+' COURSES · '+total+' LESSONS</span><strong>'+pct+'% COMPLETE</strong></div><div class="path-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><span style="width:'+pct+'%"></span></div><a class="path-card-link" href="'+(list[0]?.url||'academy.html')+'">START THIS PATH ↗</a></article>';
}
function pathsPage(){
 return hero('ZERO LABS / GUIDED LEARNING','A CLEAR ROUTE<br>THROUGH THE SKILLS.','Choose a focused skill path or a broader career-aligned sequence. Each route is assembled from original ZERO LABS courses.','43 CURATED PATHS<br>SKILL & CAREER ROUTES<br>COURSE-LEVEL PROGRESS')+'<section class="section paths-intro"><section class="zl-pathfinder" aria-labelledby="zl-pathfinder-title"><div><span class="eyebrow">START HERE / ROUTE FINDER</span><h2 id="zl-pathfinder-title">FIND YOUR<br>STARTING POINT.</h2><p>Choose the kind of work that interests you. The route finder recommends a ZERO LABS path and links it to the original courses already in the catalogue.</p></div><form id="zl-pathfinder-form" class="zl-pathfinder-form"><label><span>WHAT WOULD YOU LIKE TO LEARN?</span><select id="zl-pathfinder-goal"><option value="security">Cybersecurity & defence</option><option value="web">Websites & software development</option><option value="cloud">Cloud & infrastructure</option><option value="data">Data analysis & programming</option><option value="ai">AI systems & assurance</option><option value="design">Design & digital growth</option><option value="business">Freelancing & business delivery</option><option value="programming">Programming & computer science</option><option value="systems">C & C++ systems programming</option><option value="go">Go backend development</option><option value="rust">Rust systems programming</option><option value="php">PHP & Laravel development</option><option value="ruby">Ruby on Rails development</option><option value="science">Data science</option><option value="ml">Machine learning & AI</option><option value="devops">DevOps & platform engineering</option><option value="it">IT operations</option><option value="game">Game development</option><option value="mobile">Android & mobile development</option><option value="sql">SQL & data engineering</option></select></label><label><span>YOUR CURRENT EXPERIENCE</span><select id="zl-pathfinder-level"><option value="beginner">I am starting out</option><option value="intermediate">I know the basics</option><option value="advanced">I already work in this area</option></select></label><button class="button" type="submit">SHOW MY RECOMMENDED PATH ↗</button><p id="zl-pathfinder-result" class="zl-pathfinder-result" aria-live="polite">Your recommendation will appear here. You can change it at any time.</p></form></section><div class="paths-intro-grid"><div><span class="eyebrow">HOW PATHS WORK</span><h2>LEARN IN<br>SEQUENCE.</h2></div><p>Complete the foundations, practise core methods, then move into specialist topics. A path is a guide—not a guarantee of employment, accreditation or certification.</p></div><div class="paths-filter-bar"><label><span>FIND A PATH</span><input id="paths-search" type="search" placeholder="Search cloud, identity, data, security…"></label><label><span>PATH TYPE</span><select id="paths-type-filter"><option value="all">ALL PATHS</option><option value="skill">SKILL PATHS</option><option value="career">CAREER-ALIGNED PATHS</option></select></label><span id="paths-count" aria-live="polite">43 PATHS</span></div><div class="learning-path-grid" id="learning-path-grid">'+paths.map(pathCard).join('')+'</div></section><section class="section"><div class="eyebrow">ZERO LABS / LEARNING STANDARD</div><h2>KNOW WHAT YOU<br>CAN DEMONSTRATE.</h2><div class="outcome-grid"><article><span>01</span><h3>Concepts</h3><p>Explain the technology, threat model and system boundaries.</p></article><article><span>02</span><h3>Practice</h3><p>Work in controlled examples and approved environments.</p></article><article><span>03</span><h3>Evidence</h3><p>Record tests, observations, decisions and limitations.</p></article><article><span>04</span><h3>Portfolio</h3><p>Present outcomes with reproducible steps and corrective actions.</p></article></div></section>';
}
function projectBoardInit(root){
 if(!root)return;
 root.addEventListener('change',event=>{
  const input=event.target.closest('[data-project-toggle]');if(!input)return;
  const values=get('zl-project-progress',{});values[input.dataset.projectToggle]=input.checked;set('zl-project-progress',values);
  const card=input.closest('[data-project-card]');if(card)card.classList.toggle('is-complete',input.checked);
  const label=input.parentElement.querySelector('span');if(label)label.textContent=input.checked?'COMPLETED':'MARK COMPLETE';
 });
}
function projectCard(project){
 const values=get('zl-project-progress',{}),checked=values[project.id]===true,course=courses.find(c=>c.id===project.course);
 return '<article class="portfolio-project-card '+(checked?'is-complete':'')+'" data-project-card="'+project.id+'"><div class="project-card-head"><span>'+project.area+'</span><label><input type="checkbox" data-project-toggle="'+project.id+'" '+(checked?'checked':'')+'><span>'+(checked?'COMPLETED':'MARK COMPLETE')+'</span></label></div><h3>'+project.title+'</h3><p>'+project.brief+'</p><div class="project-deliverable"><small>EXPECTED DELIVERABLE</small><strong>'+project.deliverable+'</strong></div><a href="'+(course?.url||'academy.html')+'">PREPARE WITH '+(course?esc(course.name.toUpperCase()):'THE ACADEMY')+' ↗</a></article>';
}
function projectsPage(){
 return hero('ZERO LABS / PROJECT STUDIO','TURN LEARNING<br>INTO EVIDENCE.','Apply course concepts to controlled scenarios, synthetic datasets and systems you own or are explicitly authorized to assess.','09 PROJECT BRIEFS<br>PORTFOLIO DELIVERABLES<br>LOCAL COMPLETION TRACKING')+'<section class="section"><div class="paths-intro-grid"><div><span class="eyebrow">PROJECT LIBRARY</span><h2>BUILD WITH<br>A PURPOSE.</h2></div><p>Project checklists are saved in this browser only; they are not uploaded to the member database. Do not submit credentials or private client data.</p></div><div class="project-board-grid" id="projects-board">'+projects.map(projectCard).join('')+'</div></section><section class="section" id="portfolio-standard"><div class="eyebrow">ZERO LABS / PORTFOLIO STANDARD</div><h2>DOCUMENT THE METHOD.</h2><div class="outcome-grid"><article><span>01</span><h3>Scope</h3><p>Record ownership, permission, assets, exclusions and test conditions.</p></article><article><span>02</span><h3>Evidence</h3><p>Keep reproducible observations and data provenance.</p></article><article><span>03</span><h3>Remediation</h3><p>Explain practical impact and corrective actions.</p></article><article><span>04</span><h3>Handover</h3><p>Write a concise summary for technical review.</p></article></div></section>';
}

function resourcesPage(){
 const docs=[
  ['OWASP Top 10','APPLICATION SECURITY','Awareness guidance for common web application security risks.','https://owasp.org/www-project-top-ten/','OPEN OWASP'],
  ['NIST Cybersecurity Framework','RISK MANAGEMENT','A framework for understanding and communicating cybersecurity risk.','https://www.nist.gov/cyberframework','OPEN NIST'],
  ['MDN Web Docs','WEB DEVELOPMENT','Primary documentation for HTML, CSS, JavaScript and browser APIs.','https://developer.mozilla.org/en-US/docs/Web','OPEN MDN'],
  ['Python Documentation','PROGRAMMING','Language reference, tutorials, standard library and version-specific notes.','https://docs.python.org/3/','OPEN PYTHON'],
  ['Git Book','DEVELOPER TOOLS','A practical reference for version control, branches and collaboration.','https://git-scm.com/book/en/v2','OPEN GIT BOOK'],
  ['Linux Kernel Documentation','SYSTEMS ENGINEERING','Primary technical documentation for Linux kernel subsystems.','https://docs.kernel.org/','OPEN DOCUMENTATION'],
  ['PostgreSQL Documentation','DATABASE ENGINEERING','Official reference for PostgreSQL, SQL and administration.','https://www.postgresql.org/docs/','OPEN POSTGRESQL'],
  ['Kubernetes Documentation','CLOUD & DEVOPS','Official concepts, tasks and reference material for Kubernetes.','https://kubernetes.io/docs/home/','OPEN KUBERNETES'],
  ['MITRE ATT&CK','THREAT KNOWLEDGE','A knowledge base of adversary tactics and techniques used for defensive analysis.','https://attack.mitre.org/','OPEN ATT&CK'],
  ['NIST Incident Response','INCIDENT RESPONSE','Guidance for preparing for and handling computer security incidents.','https://csrc.nist.gov/pubs/sp/800/61/r3/final','OPEN NIST'],
  ['Java Documentation','PROGRAMMING','The Java language, APIs, tooling and supported platform documentation.','https://dev.java/learn/','OPEN JAVA'],
  ['C# & .NET Documentation','PROGRAMMING','Official .NET and C# tutorials, API references and platform guidance.','https://learn.microsoft.com/dotnet/','OPEN .NET'],
  ['Go Documentation','PROGRAMMING','The Go language tour, standard library and official learning materials.','https://go.dev/doc/','OPEN GO'],
  ['Rust Documentation','PROGRAMMING','The Rust Book, standard library and official language references.','https://www.rust-lang.org/learn','OPEN RUST'],
  ['PHP Documentation','PROGRAMMING','Official PHP language reference and getting-started materials.','https://www.php.net/docs.php','OPEN PHP'],
  ['Ruby Documentation','PROGRAMMING','Official Ruby language guides, API documentation and tutorials.','https://www.ruby-lang.org/en/documentation/','OPEN RUBY'],
  ['Swift Documentation','MOBILE DEVELOPMENT','Official Swift language and platform documentation.','https://www.swift.org/documentation/','OPEN SWIFT'],
  ['Kotlin Documentation','MOBILE DEVELOPMENT','Official Kotlin language guides, API references and multiplatform resources.','https://kotlinlang.org/docs/home.html','OPEN KOTLIN'],
  ['Flutter Documentation','MOBILE DEVELOPMENT','Official Flutter tutorials, widget references and app development guides.','https://docs.flutter.dev/','OPEN FLUTTER'],
  ['R Manuals','DATA SCIENCE','Official manuals for the R statistical computing environment.','https://cran.r-project.org/manuals.html','OPEN R MANUALS'],
  ['Bash Reference Manual','DEVELOPER TOOLS','The GNU Bash shell reference and command language documentation.','https://www.gnu.org/software/bash/manual/','OPEN BASH'],
  ['Node.js Learn','WEB DEVELOPMENT','Official guides for Node.js, JavaScript runtime APIs and tooling.','https://nodejs.org/en/learn','OPEN NODE.JS'],
  ['Docker Documentation','CLOUD & DEVOPS','Official Docker concepts, tutorials and container reference material.','https://docs.docker.com/','OPEN DOCKER'],
  ['scikit-learn User Guide','MACHINE LEARNING','Practical reference for supervised learning, unsupervised learning and model evaluation.','https://scikit-learn.org/stable/user_guide.html','OPEN SCIKIT-LEARN'],
  ['Dart Documentation','MOBILE DEVELOPMENT','Official Dart language, libraries and tooling documentation.','https://dart.dev/guides','OPEN DART'],
  ['SQLite Documentation','DATABASE ENGINEERING','Official documentation for SQLite SQL, database design and operations.','https://www.sqlite.org/docs.html','OPEN SQLITE']
 ];
 const quickRefs=[
  ['01 / WEB REQUEST REVIEW','HTTP request checklist','Identify the method, host, path, authentication context, content type, input boundaries, response status and security headers. Record only the minimum evidence needed for a safe test.'],
  ['02 / SOURCE CONTROL','Git working cycle','Inspect the working tree, review diffs, stage only intended changes, run checks, commit a coherent unit and verify the remote branch. Never stage credentials or private configuration.'],
  ['03 / DATA QUERIES','SQL query structure','Use SELECT to choose fields, FROM to identify a source, WHERE to filter rows, GROUP BY to aggregate and explicit joins to combine related records. Parameterize user-supplied values.'],
  ['04 / LINUX OPERATIONS','Command-line orientation','Confirm the current directory, inspect help, understand whether a command changes state, check permissions and review the impact before running administrative commands.'],
  ['05 / SECURITY VALIDATION','Evidence and scope','Confirm written authorization, define assets and exclusions, use synthetic or owned data, preserve a test record and finish with a reproducible remediation note.'],
  ['06 / DATA HANDLING','Privacy-first workflow','Collect only necessary information, minimize retention, restrict access, avoid secrets in logs and notes, and document deletion or retention decisions.']
 ];
 const tiles=[
  ['reference.html','00 / QUICK REFERENCE','Study Reference Library','Original notes and concise technical checklists across the curriculum.','OPEN REFERENCES'],
  ['challenges.html','00 / PRACTICE','Code Challenges','Original programming and data prompts with hints and self-checks.','OPEN CHALLENGES'],
  ['research.html','01 / RESEARCH','Research Desk','Source-led technical field notes with limitations and practical takeaways.','OPEN FIELD NOTES'],
  ['studio.html','02 / BUILD','Practice Studio','Experiment with HTML and CSS in an isolated browser preview.','OPEN STUDIO'],
  ['labs.html','03 / PRACTICE','Practice Labs','Safe simulated exercises that do not test third-party systems.','OPEN PRACTICE LABS'],
  ['career-center.html','04 / CAREER','Career Center','Role maps, interview practice and portfolio standards.','OPEN CAREER CENTER'],
  ['certifications.html','05 / CERTIFICATION MAPS','External Credentials','Original study sequences that point to official vendor requirements.','VIEW STUDY MAPS'],
  ['tools.html','06 / UTILITIES','Security Tools','URL anatomy, hashing and personal security utilities.','OPEN UTILITIES']
 ];
 return hero('ZERO LABS / RESOURCE CENTER','REFERENCE MATERIAL.<br>TOOLS FOR PRACTICE.','A structured library for primary documentation, original study references, defensive research, practical learning tools and career development.','PRIMARY DOCUMENTATION<br>ORIGINAL STUDY REFERENCES<br>PRACTICE & CAREER PREPARATION')+
  `<section class="section"><div class="resource-category-grid">${tiles.map(x=>`<a href="${x[0]}" class="resource-category-card"><span>${x[1]}</span><h3>${x[2]}</h3><p>${x[3]}</p><b>${x[4]} ↗</b></a>`).join('')}</div></section>`+
  `<section class="section" id="docs"><div class="eyebrow">OFFICIAL DOCUMENTATION / REFERENCE SHELF</div><h2>START WITH<br>PRIMARY SOURCES.</h2><p class="section-lead">These external sources are maintained by their respective organizations. Check the version and date of any reference before using it in production work.</p><div class="grid two resource-doc-grid">${docs.map(c=>`<a class="card" href="${c[3]}" target="_blank" rel="noopener noreferrer"><span class="tag">${c[1]}</span><h3>${c[0]}</h3><p>${c[2]}</p><span class="more">${c[4]} ↗</span></a>`).join('')}</div></section>`+
  `<section class="section" id="cheatsheets"><div class="eyebrow">ZERO LABS / QUICK REFERENCES</div><h2>COMPACT NOTES.<br>ORIGINAL SUMMARIES.</h2><div class="zl-reference-grid">${quickRefs.map(x=>`<article><span>${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}</div><p class="zl-reference-note">These are ZERO LABS original learning summaries, not replacements for official specifications or vendor documentation.</p></section>`+
  `<section class="section" id="career-resources"><div class="eyebrow">CAREER & PROFESSIONAL PRACTICE</div><h2>PREPARE TO<br>SHOW YOUR WORK.</h2><div class="resource-category-grid"><a href="career-center.html#portfolio" class="resource-category-card"><span>PORTFOLIO</span><h3>Evidence-led project writing</h3><p>Document scope, design choices, tests, findings, limits and corrective action.</p><b>OPEN CAREER CENTER ↗</b></a><a href="career-center.html#interview-prep" class="resource-category-card"><span>INTERVIEW PRACTICE</span><h3>Technical interview preparation</h3><p>Review fundamentals, explain trade-offs and rehearse scenario-based responses.</p><b>PREPARE FOR INTERVIEWS ↗</b></a><a href="certifications.html" class="resource-category-card"><span>EXTERNAL CREDENTIALS</span><h3>Certification study maps</h3><p>Match learning tracks to current official certification blueprints.</p><b>VIEW STUDY MAPS ↗</b></a><a href="projects.html" class="resource-category-card"><span>APPLIED PRACTICE</span><h3>Project library</h3><p>Turn course topics into original, controlled portfolio briefs.</p><b>OPEN PROJECTS ↗</b></a></div></section>`;
}


function careerCenterPage(){
 const roles=[
  ['APPLICATION SECURITY','Application Security Engineer','Threat modelling, secure design, authorization review, code quality and remediation.','Application Security Engineer'],
  ['SECURITY OPERATIONS','SOC & Detection Analyst','Telemetry, alert triage, detection logic, investigation notes and incident handover.','SOC & Detection Operations'],
  ['CLOUD & PLATFORM','Cloud Security Engineer','Identity, secure configuration, platform controls, resilience and cloud investigation.','Cloud Security Engineer'],
  ['SOFTWARE ENGINEERING','Front-End / Software Developer','Programming foundations, web interfaces, testing, accessibility and production delivery.','Front-End Developer'],
  ['DATA & ANALYTICS','Data Analyst / BI Practitioner','SQL, data preparation, analytical reasoning, dashboards and communication.','Data Analyst & BI Practitioner'],
  ['DESIGN & GROWTH','Digital Product & Growth Specialist','User research, interface design, content strategy, SEO and measured growth.','Digital Product & Growth'],
  ['INDEPENDENT WORK','Freelance Digital Professional','Client discovery, proposals, delivery, pricing and clear documentation.','Independent Digital Studio'],
  ['PROGRAMMING','Java Application Developer','Object-oriented programming, application structure and enterprise development.','Java Application Developer'],
  ['PLATFORM ENGINEERING','DevOps & Platform Engineer','Linux, infrastructure as code, containers, delivery automation and reliability.','DevOps & Platform Engineer'],
  ['IT OPERATIONS','IT Operations & Support Specialist','Endpoint troubleshooting, system administration, networking and service recovery.','IT Operations & Support Specialist'],
  ['DATA SCIENCE','Data Science Practitioner','Python, SQL, statistics, data preparation and evidence-led visualization.','Data Science Practitioner']
 ];
 const roleCards=roles.map(r=>{
  const path=paths.find(p=>p.name===r[3]),slug=r[3].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return `<article class="zl-career-card"><span>${r[0]}</span><h3>${r[1]}</h3><p>${r[2]}</p><a href="${path?'paths.html#path-'+slug:'paths.html'}">VIEW RELATED LEARNING PATH ↗</a></article>`;
 }).join('');
 return hero('ZERO LABS / CAREER CENTER','BUILD SKILLS.<br>SHOW EVIDENCE.','A practical career-preparation area connecting learning paths, original projects, technical communication and interview practice. It is a preparation resource—not a recruitment service or job-placement promise.','ROLE-ALIGNED ROUTES<br>PORTFOLIO FRAMEWORK<br>INTERVIEW PRACTICE')+
  `<section class="section"><div class="paths-intro-grid"><div><span class="eyebrow">ROLE EXPLORER</span><h2>CHOOSE A<br>DIRECTION.</h2></div><p>Role names describe common work areas, not guaranteed job titles. Compare the skills and evidence expected, then use the linked ZERO LABS learning path to identify gaps.</p></div><div class="zl-career-grid">${roleCards}</div></section>`+
  `<section class="section" id="portfolio"><div class="eyebrow">PORTFOLIO / EVIDENCE STANDARD</div><h2>MAKE YOUR WORK<br>EASY TO REVIEW.</h2><div class="zl-career-steps"><article><span>01 / CONTEXT</span><h3>Problem & scope</h3><p>Describe the system or scenario, ownership, authorization, constraints and the exact question being answered.</p></article><article><span>02 / METHOD</span><h3>Approach & tools</h3><p>Explain the sequence, tools, versions, test data and why the method is appropriate.</p></article><article><span>03 / RESULTS</span><h3>Evidence & reasoning</h3><p>Show reproducible output, decisions, observations, validation and limitations without exposing private data.</p></article><article><span>04 / DELIVERY</span><h3>Recommendations</h3><p>Prioritize corrections, state owners and retest criteria, and write a concise executive summary.</p></article></div><div class="zl-career-template"><div><span class="eyebrow">ORIGINAL PORTFOLIO TEMPLATE</span><h3>Project record outline</h3><p>Use this structure for your next personal or lab project.</p></div><pre>PROJECT TITLE
Objective:
Scope and authorization:
Environment and versions:
Method:
Evidence collected:
Key findings:
Limitations:
Recommended actions:
Validation and retest:
What I learned:</pre></div></section>`+
  `<section class="section" id="interview-prep"><div class="eyebrow">INTERVIEW PREPARATION</div><h2>PRACTISE EXPLAINING<br>YOUR REASONING.</h2><p class="section-lead">These original prompts are for practice. They are not copied from any employer’s interview bank.</p><div class="zl-interview-grid"><details><summary>Security fundamentals</summary><p>How would you explain the difference between authentication and authorization? Give an example of a safe test that validates access boundaries.</p></details><details><summary>Networking & systems</summary><p>A service is reachable by IP but not by its hostname. Describe a safe, step-by-step diagnostic process and the evidence you would collect.</p></details><details><summary>Application engineering</summary><p>How would you review an API endpoint that returns records for a user? Explain object-level authorization, input validation and negative test cases.</p></details><details><summary>Cloud & identity</summary><p>A project grants broad permissions to a workload. How would you reduce privilege without interrupting the service?</p></details><details><summary>Data & analytics</summary><p>Describe how you would validate a dataset before reporting a trend. How would you handle missing values and possible bias?</p></details><details><summary>Behavioural / STAR method</summary><p>Describe a project where you changed your approach after discovering a risk or incorrect assumption. Explain the situation, task, action and result.</p></details></div></section>`+
  `<div class="zl-readiness-panel"><div><span class="eyebrow">PERSONAL READINESS / CHECKLIST</span><h3>MAKE YOUR NEXT STEP VISIBLE.</h3><p>This checklist is a self-review saved in this browser. It is not an employer assessment or job-placement score.</p></div><div class="zl-readiness-list"><label><input type="checkbox" data-career-check="role"><span>I can describe the role and its core responsibilities.</span></label><label><input type="checkbox" data-career-check="foundation"><span>I can explain the technical foundations expected for the role.</span></label><label><input type="checkbox" data-career-check="project"><span>I have completed an original project with documented evidence.</span></label><label><input type="checkbox" data-career-check="review"><span>I can explain design decisions, tests and limitations.</span></label><label><input type="checkbox" data-career-check="interview"><span>I have practised technical and behavioural interview responses.</span></label><label><input type="checkbox" data-career-check="privacy"><span>I can discuss safe data handling, authorization and professional conduct.</span></label></div><p id="zl-career-readiness-status" class="form-note" aria-live="polite">0 / 6 READINESS ITEMS COMPLETED · SAVED IN THIS BROWSER</p></div>`+
  `<section class="section"><div class="eyebrow">NEXT STEPS</div><h2>PLAN A PRACTICAL<br>DEVELOPMENT CYCLE.</h2><div class="resource-category-grid"><a href="paths.html" class="resource-category-card"><span>01 / LEARN</span><h3>Choose a guided path</h3><p>Build a structured sequence around the role you are exploring.</p><b>EXPLORE PATHS ↗</b></a><a href="projects.html" class="resource-category-card"><span>02 / APPLY</span><h3>Complete a project brief</h3><p>Create original work in a controlled environment.</p><b>OPEN PROJECTS ↗</b></a><a href="studio.html" class="resource-category-card"><span>03 / PRACTISE</span><h3>Use the Practice Studio</h3><p>Develop and preview a small web interface.</p><b>OPEN STUDIO ↗</b></a><a href="certifications.html" class="resource-category-card"><span>04 / PLAN</span><h3>Review certification routes</h3><p>Compare official requirements before registering for an exam.</p><b>VIEW CERTIFICATIONS ↗</b></a></div></section>`;
}

const challengeBank=[
 {topic:'PYTHON / DATA STRUCTURES',level:'BEGINNER',title:'Normalize a list of labels',time:'20 MIN',brief:'Given a list of user-entered labels, produce a normalized list with surrounding whitespace removed and case handled consistently.',requirements:['Preserve the original list unchanged.','Define how empty strings are handled.','Add tests for duplicate and mixed-case values.'],hint:'Separate normalization from filtering and state the output contract.',check:'Define an explicit normalization rule, preserve the source and test empty, whitespace-only and duplicate values.'},
 {topic:'PYTHON / ALGORITHMS',level:'INTERMEDIATE',title:'Find the first repeated value',time:'25 MIN',brief:'Given a sequence, return the earliest value whose second occurrence appears first in the scan.',requirements:['Handle an empty sequence.','Keep the result deterministic.','Explain time and space complexity.'],hint:'A set can record which values have already appeared.',check:'A linear scan with a membership set is O(n) expected time and O(n) additional space.'},
 {topic:'SQL / DATA QUALITY',level:'INTERMEDIATE',title:'Detect duplicate entity keys',time:'20 MIN',brief:'Write a query against a synthetic records table to identify keys that occur more than once and return their record counts.',requirements:['Group by the entity key.','Return only duplicates.','Sort the output by count and key.'],hint:'Use GROUP BY and HAVING rather than filtering individual rows first.',check:'The query groups by the identifier and uses HAVING COUNT(*) > 1.'},
 {topic:'JAVASCRIPT / ARRAYS',level:'BEGINNER',title:'Filter a course catalogue',time:'20 MIN',brief:'Create a pure function that receives course objects, a search phrase and a level, then returns matching courses without mutating the input.',requirements:['Search title text case-insensitively.','Support an all-levels option.','Return an empty array for no matches.'],hint:'Combine filter predicates and normalize the search phrase once.',check:'The function uses a pure filter pass and does not alter source objects.'},
 {topic:'WEB / ACCESSIBILITY',level:'BEGINNER',title:'Repair a labelled form',time:'25 MIN',brief:'Review a small contact-form mockup and define semantic labels, error association, focus order and keyboard behaviour.',requirements:['Use a label associated with each control.','Describe where validation errors are announced.','Define the expected tab sequence.'],hint:'Use native labels and built-in input semantics before introducing custom widgets.',check:'Use programmatic labels, accessible error text and logical keyboard focus order.'},
 {topic:'API / AUTHORIZATION',level:'ADVANCED',title:'Validate a record ownership rule',time:'30 MIN',brief:'For a fictional API, define the server-side check that prevents a user from reading another user’s private record.',requirements:['Identify the authenticated subject.','Check record ownership at the data access boundary.','Return a consistent denied response without leaking record existence.'],hint:'Do not rely on a client-supplied owner identifier as proof of authority.',check:'The server compares the authenticated identity to the stored owner and applies a non-disclosing denial policy.'},
 {topic:'DATA / VISUALIZATION',level:'INTERMEDIATE',title:'Choose a useful chart for a time series',time:'20 MIN',brief:'A synthetic dataset records daily support requests across 12 weeks. Recommend a chart and explain trend, seasonality and missing dates.',requirements:['State the unit and time interval.','Include a missing-date strategy.','Explain one misleading alternative.'],hint:'A line chart is usually useful for ordered time, but a gap must not silently imply zero.',check:'Show the time axis honestly and document how missing observations are represented.'},
 {topic:'GAME / GEOMETRY',level:'INTERMEDIATE',title:'Test rectangle collision boundaries',time:'25 MIN',brief:'Write a pure rectangle-overlap function and test separated, overlapping, edge-touching and identical rectangles.',requirements:['State whether edge touching counts as collision.','Test zero-size bounds.','Keep the function independent of rendering.'],hint:'Make the boundary convention explicit before writing comparison operators.',check:'Encode one consistent edge convention and test every boundary case.'},
 {topic:'DEVOPS / RELEASE',level:'INTERMEDIATE',title:'Design a small CI quality gate',time:'30 MIN',brief:'Create a release pipeline outline for a sample web application covering format, static analysis, unit tests, build, dependency review and artifact retention.',requirements:['Order checks sensibly.','Define a blocking failure condition.','Keep secrets out of logs.'],hint:'Use distinct stages so a failing check can be diagnosed quickly.',check:'A deterministic, permission-scoped pipeline produces a reviewable artifact and test report.'}
];
function challengesPage(){
 return hero('ZERO LABS / PRACTICE CHALLENGES','THINK CLEARLY.<br>PROVE THE RESULT.','Original short challenges for programming, data, web design, APIs, operations and problem-solving. Use your own editor or the limited HTML/CSS Practice Studio; this page does not execute submitted code.','08 ORIGINAL CHALLENGES<br>GUIDED SELF-CHECKS<br>NO SERVER-SIDE CODE EXECUTION')+
 '<section class="section"><div class="paths-intro-grid"><div><span class="eyebrow">PRACTICE / CHALLENGE INDEX</span><h2>SMALL PROBLEMS.<br>REAL ENGINEERING HABITS.</h2></div><p>Each prompt is written by ZERO LABS. Read the requirements, work locally or in a safe sandbox, test boundary conditions and compare your result with the self-check. Do not paste secrets, personal records or code from private projects.</p></div><div class="zl-challenge-filters"><label><span>SEARCH CHALLENGES</span><input id="zl-challenge-search" type="search" placeholder="Search Python, API, SQL, accessibility…"></label><label><span>LEVEL</span><select id="zl-challenge-level"><option value="ALL">ALL LEVELS</option><option>BEGINNER</option><option>INTERMEDIATE</option><option>ADVANCED</option></select></label><span id="zl-challenge-count" aria-live="polite">08 CHALLENGES</span></div><div class="zl-challenge-grid" id="zl-challenge-grid">'+challengeBank.map((c,i)=>'<article class="zl-challenge-card" data-challenge-level="'+c.level+'" data-challenge-search="'+esc((c.topic+' '+c.title+' '+c.brief).toLowerCase())+'"><div class="zl-challenge-top"><span>'+c.topic+'</span><span>'+c.time+'</span></div><h3>'+c.title+'</h3><p>'+c.brief+'</p><ul>'+c.requirements.map(r=>'<li>'+r+'</li>').join('')+'</ul><details><summary>SHOW A THINKING HINT</summary><p>'+c.hint+'</p></details><details class="zl-challenge-check"><summary>REVIEW THE SELF-CHECK</summary><p>'+c.check+'</p></details><button type="button" class="button-outline" data-challenge-done="'+i+'">MARK PRACTISED</button></article>').join('')+'</div><p class="zl-reference-note">Challenge completion is saved locally in this browser. ZERO LABS does not evaluate, execute or upload code from this page.</p></section>'+
 '<section class="section"><div class="eyebrow">HOW TO SUBMIT A GOOD SOLUTION</div><h2>SHOW THE METHOD.</h2><div class="outcome-grid"><article><span>01</span><h3>Contract</h3><p>Write the expected inputs, outputs and constraints.</p></article><article><span>02</span><h3>Implementation</h3><p>Make the smallest change that satisfies the contract.</p></article><article><span>03</span><h3>Tests</h3><p>Test normal, malformed, boundary and failure cases.</p></article><article><span>04</span><h3>Explanation</h3><p>Explain complexity, evidence and remaining limitations.</p></article></div></section>';
}
function initChallengesPage(){
 const search=$('#zl-challenge-search'),level=$('#zl-challenge-level'),grid=$('#zl-challenge-grid'),count=$('#zl-challenge-count');
 if(!search||!level||!grid||!count)return;
 const cards=$$('[data-challenge-search]',grid),doneSet=new Set(get('zl-practised-challenges',[]));
 function apply(){const q=search.value.trim().toLowerCase();let n=0;cards.forEach(card=>{const show=(!q||card.dataset.challengeSearch.includes(q))&&(level.value==='ALL'||card.dataset.challengeLevel===level.value);card.hidden=!show;if(show)n++;});count.textContent=String(n).padStart(2,'0')+' CHALLENGES';}
 search.addEventListener('input',apply);level.addEventListener('change',apply);apply();
 cards.forEach(card=>{const button=$('[data-challenge-done]',card),id=button?.dataset.challengeDone;if(!button)return;if(doneSet.has(id)){button.textContent='PRACTISED ✓';button.classList.add('is-done');}button.addEventListener('click',()=>{if(doneSet.has(id))doneSet.delete(id);else doneSet.add(id);set('zl-practised-challenges',[...doneSet]);button.textContent=doneSet.has(id)?'PRACTISED ✓':'MARK PRACTISED';button.classList.toggle('is-done',doneSet.has(id));});});
}
function pricingPage(){
 const premium=courses.filter(c=>c.isPremium).map(c=>({...c,price:Number(c.priceUsd)||0})).filter(c=>c.price>0).sort((a,b)=>a.price-b.price||a.name.localeCompare(b.name));
 const standard=courses.length-premium.length,prices=premium.map(c=>c.price);
 const low=prices.length?Math.min(...prices):0,high=prices.length?Math.max(...prices):0;
 const bands=[
  {label:'COURSE FEE / 01',name:'Entry specialisms',min:0,max:39},
  {label:'COURSE FEE / 02',name:'Specialist practice',min:40,max:54},
  {label:'COURSE FEE / 03',name:'Advanced assurance',min:55,max:65},
  {label:'COURSE FEE / 04',name:'Extended masterclasses',min:66,max:999}
 ];
 const bandCards=bands.map(b=>{
  const items=premium.filter(c=>c.price>=b.min&&c.price<=b.max);
  if(!items.length)return '';
  const a=Math.min(...items.map(c=>c.price)),z=Math.max(...items.map(c=>c.price));
  return '<article class="zl-price-band"><span>'+b.label+'</span><h3>'+b.name+'</h3><strong>$'+a+'–$'+z+'</strong><small>USD · '+items.length+' COURSES</small></article>';
 }).join('');
 const rows=premium.map(c=>{
  const search=(c.name+' '+c.desc+' '+c.level+' '+(c.departmentLabel||'')+' '+(c.categoryLabel||'')).toLowerCase();
  return '<a class="zl-price-course-row" data-zl-price-row data-price="'+c.price+'" data-title="'+esc(c.name.toLowerCase())+'" data-search="'+esc(search)+'" href="'+esc(c.url)+'">'+
   '<div class="zl-price-course-main"><span class="zl-price-course-meta">'+esc(c.level)+' / '+esc(c.time||'SPECIALIST STUDY')+' / '+esc(c.departmentLabel||'ZERO LABS ACADEMY')+'</span>'+
   '<h3>'+esc(c.name)+'</h3><p>'+esc(c.desc)+'</p></div>'+
   '<div class="zl-price-course-fee"><strong>$'+c.price+'</strong><span>USD / COURSE</span></div>'+
   '<span class="zl-price-course-open">VIEW PROGRAMME ↗</span></a>';
 }).join('');
 return hero('ZERO LABS / ACCESS & ENROLMENT','INVEST IN<br>REAL CAPABILITY.','A transparent course-by-course access model. Start with 78 standard learning tracks at no course fee, or choose a protected specialist masterclass with a clearly displayed individual price.','205 ORIGINAL COURSES<br>78 STANDARD TRACKS<br>127 PREMIUM MASTERCLASSES')+
 '<section class="zl-pricing-facts"><div><strong>'+standard+'</strong><span>STANDARD TRACKS</span></div><div><strong>'+premium.length+'</strong><span>PREMIUM MASTERCLASSES</span></div><div><strong>08</strong><span>PROTECTED LESSONS</span></div><div><strong>10</strong><span>GRADED QUESTIONS</span></div></section>'+
 '<section class="section zl-pricing-models"><div class="section-head"><div><div class="eyebrow">01 / COURSE ACCESS</div><h2>CHOOSE YOUR<br>LEARNING MODEL.</h2></div><p>Course fees are individual, not a recurring subscription. Your course page shows the exact fee before you submit an enrolment request.</p></div>'+
 '<div class="zl-pricing-model-grid"><article class="zl-pricing-model-card zl-pricing-model-standard"><div class="zl-pricing-model-index">01 / STANDARD</div><div class="zl-pricing-model-price">$0 <small>COURSE FEE</small></div><h3>Build your foundations.</h3><p>Structured learning paths for members starting a new subject or strengthening core skills.</p><ul><li>'+standard+' standard courses</li><li>Lessons and graded knowledge checks</li><li>Account-based learning progress</li><li>Guided paths and practice projects</li></ul><a class="zl-pricing-link" href="academy.html">EXPLORE STANDARD COURSES ↗</a></article>'+
 '<article class="zl-pricing-model-card zl-pricing-model-premium"><div class="zl-pricing-model-index">02 / SPECIALIST</div><div class="zl-pricing-model-price">$'+low+'–$'+high+' <small>USD / COURSE</small></div><h3>Go deeper with a specialist track.</h3><p>Protected masterclasses with defined outcomes, applied lab briefs and an assessed capstone direction.</p><ul><li>'+premium.length+' individually priced programmes</li><li>Eight protected lessons per masterclass</li><li>Eight applied lab briefs</li><li>Ten graded assessment questions</li></ul><a class="zl-pricing-link zl-pricing-link--light" href="#premium">COMPARE MASTERCLASSES ↓</a></article></div></section>'+
 '<section class="section zl-pricing-ladder"><div class="section-head"><div><div class="eyebrow">02 / PRICE STRUCTURE</div><h2>INDIVIDUAL FEES.<br>VISIBLE BEFORE REQUEST.</h2></div><p>Fees scale across the existing specialist curriculum. The band is a guide to the current catalogue only; the individual course listing is the final source for each price.</p></div><div class="zl-price-band-grid">'+bandCards+'</div><p class="zl-pricing-method-note">Pricing is set per course according to the current programme scope, specialist subject, estimated study time and applied work. A higher fee is not a promise of employment, accreditation or a professional certification.</p></section>'+
 '<section class="section zl-pricing-catalogue" id="premium"><div class="section-head"><div><div class="eyebrow">03 / SPECIALIST PRICE REGISTER</div><h2>COMPARE THE<br>MASTERCLASSES.</h2></div><p>Search all current premium programmes, compare their study time and open a course to review its detailed scope before requesting enrolment.</p></div>'+
 '<div class="zl-pricing-controls"><label><span>SEARCH BY COURSE OR SUBJECT</span><input id="zl-pricing-search" type="search" placeholder="Try web security, cloud, identity, forensics…" autocomplete="off"></label><label><span>PRICE BAND</span><select id="zl-pricing-band"><option value="all">All prices</option><option value="under40">Under $40</option><option value="40to54">$40–$54</option><option value="55to65">$55–$65</option><option value="66plus">$66 and above</option></select></label><label><span>SORT BY</span><select id="zl-pricing-sort"><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Course name</option></select></label></div>'+
 '<div class="zl-pricing-result-bar"><span id="zl-pricing-count" aria-live="polite">SHOWING '+premium.length+' MASTERCLASSES</span><span>USD · ONE-TIME COURSE FEE</span></div><div class="zl-pricing-course-list" id="zl-pricing-course-list">'+rows+'</div><p class="zl-pricing-empty" id="zl-pricing-empty" hidden>No masterclasses match those filters. Try another search or price band.</p></section>'+
 '<section class="section zl-pricing-process"><div class="section-head"><div><div class="eyebrow">04 / ENROLMENT PROCESS</div><h2>REQUEST.<br>VERIFY. BEGIN.</h2></div><p>The website currently uses a manual payment-verification process. It does not collect card details or automatically unlock a paid course.</p></div><div class="zl-pricing-steps"><article><span>01</span><h3>Review the course</h3><p>Read the outcomes, estimated study time, applied work and exact fee on the course page.</p></article><article><span>02</span><h3>Submit a request</h3><p>Sign in and request enrolment details. This records an interest/request only; it is not a payment.</p></article><article><span>03</span><h3>Confirm payment</h3><p>The enrolment team confirms payment instructions and the settlement amount and currency separately.</p></article><article><span>04</span><h3>Access is verified</h3><p>A founder administrator checks the payment reference and grants the matching course entitlement.</p></article></div><div class="zl-pricing-disclaimer"><strong>IMPORTANT</strong><p>Submitting a request does not charge you and does not unlock lessons. Never email card numbers, passwords or verification codes. Course completion is educational progress, not formal accreditation or a job guarantee.</p></div><div class="zl-pricing-actions"><a class="button" href="contact.html">ASK AN ENROLMENT QUESTION ↗</a><a class="button-outline" href="trust.html">READ ACCESS & PRIVACY TERMS ↗</a></div></section>';
}
function initPricingCatalogue(){
 const search=$('#zl-pricing-search'),band=$('#zl-pricing-band'),sort=$('#zl-pricing-sort');
 const list=$('#zl-pricing-course-list'),count=$('#zl-pricing-count'),empty=$('#zl-pricing-empty');
 if(!search||!band||!sort||!list||!count)return;
 const rows=$$('[data-zl-price-row]',list);
 function apply(){
  const query=search.value.trim().toLowerCase(),tier=band.value;
  const ordered=[...rows].sort((a,b)=>{
   if(sort.value==='name')return a.dataset.title.localeCompare(b.dataset.title);
   const diff=Number(a.dataset.price)-Number(b.dataset.price);
   return sort.value==='price-high'?-diff:diff;
  });
  ordered.forEach(row=>list.appendChild(row));
  let visible=0;
  rows.forEach(row=>{
   const price=Number(row.dataset.price);
   const tierMatch=tier==='all'||(tier==='under40'&&price<40)||(tier==='40to54'&&price>=40&&price<=54)||(tier==='55to65'&&price>=55&&price<=65)||(tier==='66plus'&&price>=66);
   const match=tierMatch&&(!query||row.dataset.search.includes(query));
   row.hidden=!match;
   if(match)visible++;
  });
  count.textContent='SHOWING '+visible+' / '+rows.length+' MASTERCLASSES';
  if(empty)empty.hidden=visible!==0;
 }
 search.addEventListener('input',apply);band.addEventListener('change',apply);sort.addEventListener('change',apply);apply();
}
function renderLearnerOverview(){
 const target=$('#learn-dashboard-content');if(!target)return;
 const current=state(),progress=current.progress||{},available=courses.filter(canOpen);
 const total=available.reduce((n,c)=>n+(Number(c.lessonCount)||0),0);let completedLessons=0,active=0,finished=0;
 available.forEach(c=>{const n=done(c);completedLessons+=n;if(n>0&&n<c.lessonCount)active++;if(n===c.lessonCount)finished++;});
 const pct=total?Math.round(completedLessons/total*100):0;
 const recent=available.filter(c=>done(c)>0).sort((a,b)=>done(b)-done(a)).slice(0,4);
 target.innerHTML='<div class="zl-stat-grid"><div><strong>'+completedLessons+'</strong><span>LESSONS COMPLETED</span></div><div><strong>'+active+'</strong><span>TRACKS IN PROGRESS</span></div><div><strong>'+finished+'</strong><span>TRACKS COMPLETED</span></div></div><div class="learn-progress-summary"><div><strong>'+pct+'%</strong><span>OVERALL LEARNING COMPLETION</span></div><div class="path-progress-track"><span style="width:'+pct+'%"></span></div></div><div class="learn-dashboard-shortcuts"><a href="paths.html"><strong>Choose a learning path</strong><span>Find a guided skill or career-aligned route ↗</span></a><a href="projects.html"><strong>Start a portfolio project</strong><span>Apply your learning in a controlled brief ↗</span></a><a href="resources.html"><strong>Open the resource center</strong><span>Find documentation and practice tools ↗</span></a></div><h3 class="learn-subheading">CONTINUE LEARNING</h3><div class="learn-course-list">'+(recent.length?recent.map(c=>'<article class="learn-course-row"><div class="learn-course-info"><span class="tag">'+esc(c.level)+'</span><h3><a href="'+esc(c.url)+'">'+esc(c.name)+'</a></h3><div class="learn-course-meter"><span style="width:'+Math.round(done(c)/c.lessonCount*100)+'%"></span></div><small>'+done(c)+' OF '+c.lessonCount+' LESSONS COMPLETE</small></div><div class="learn-course-actions"><a href="'+esc(c.url)+'">CONTINUE ↗</a></div></article>').join(''):'<div class="learn-empty-state"><strong>Your first learning step starts here.</strong><p>Choose a foundation course or a guided skill path to begin.</p><a href="academy.html">OPEN THE COURSE CATALOGUE ↗</a></div>')+'</div>';
}
function renderLearnerCourses(){
 const list=$('#learn-course-list');if(!list)return;
 const query=($('#learn-course-search')?.value||'').trim().toLowerCase(),filter=$('#learn-course-filter')?.value||'all',saved=new Set(get('zl-saved-courses',[]));
 const visible=courses.filter(canOpen).filter(c=>{
  const n=done(c),text=(c.name+' '+c.desc+' '+c.level+' '+c.departmentLabel).toLowerCase();
  return (!query||text.includes(query))&&(filter==='all'||(filter==='in-progress'&&n>0&&n<c.lessonCount)||(filter==='completed'&&n===c.lessonCount)||(filter==='saved'&&saved.has(c.id)));
 });
 list.innerHTML=visible.length?visible.slice(0,50).map(c=>{
  const n=done(c),pct=c.lessonCount?Math.round(n/c.lessonCount*100):0;
  return '<article class="learn-course-row"><div class="learn-course-info"><span class="tag">'+esc(c.level)+' / '+(c.isPremium?'PREMIUM MASTERCLASS':'STANDARD TRACK')+'</span><h3><a href="'+esc(c.url)+'">'+esc(c.name)+'</a></h3><p>'+esc(c.desc)+'</p><div class="learn-course-meter"><span style="width:'+pct+'%"></span></div><small>'+n+' OF '+c.lessonCount+' LESSONS · '+pct+'% COMPLETE</small></div><div class="learn-course-actions"><button type="button" class="button-outline" data-save-course="'+c.id+'">'+(saved.has(c.id)?'SAVED ✓':'SAVE TRACK +')+'</button><a href="'+esc(c.url)+'">'+(n?'CONTINUE':'OPEN TRACK')+' ↗</a></div></article>';
 }).join(''):'<div class="learn-empty-state"><strong>No tracks match this view.</strong><p>Try a different filter or browse the complete catalogue.</p><a href="academy.html">OPEN THE COURSE CATALOGUE ↗</a></div>';
}
function renderLearnerSkills(){
 const target=$('#learn-skills-grid');if(!target)return;
 target.innerHTML=departments.map(d=>{
  const list=courses.filter(c=>c.department===d.value&&canOpen(c)),total=list.reduce((n,c)=>n+(c.lessonCount||0),0),doneLessons=list.reduce((n,c)=>n+done(c),0),pct=total?Math.round(doneLessons/total*100):0;
  return '<article class="learn-skill-card"><div><span>'+d.number+' / '+d.short+'</span><strong>'+esc(d.title)+'</strong></div><p>'+list.length+' available courses · '+doneLessons+' / '+total+' lessons completed</p><div class="learn-skill-meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><span style="width:'+pct+'%"></span></div><b>'+pct+'%</b></article>';
 }).join('');
}
function initLearnPage(){
 const tabs=$$('[data-learn-tab]'),panels=$$('[data-learn-panel]');
 function activate(id,changeHash){
  const active=['dashboard','my-learning','skills','projects','workspaces'].includes(id)?id:'dashboard';
  tabs.forEach(tab=>{const on=tab.dataset.learnTab===active;tab.classList.toggle('active',on);if(on)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');});
  panels.forEach(panel=>{panel.hidden=panel.dataset.learnPanel!==active;});
  if(changeHash&&location.hash!=='#'+active)location.hash=active;
  if(active==='dashboard')renderLearnerOverview();if(active==='my-learning')renderLearnerCourses();if(active==='skills')renderLearnerSkills();
 }
 tabs.forEach(tab=>tab.addEventListener('click',e=>{e.preventDefault();activate(tab.dataset.learnTab,true);}));
 window.addEventListener('hashchange',()=>activate(location.hash.slice(1),false));
 activate(location.hash.slice(1)||'dashboard',false);
 $('#learn-signin')?.addEventListener('click',()=>$('#zl-account-open')?.click());
 $('#learn-signup')?.addEventListener('click',()=>{$('#zl-account-open')?.click();setTimeout(()=>$('#zl-auth-signup')?.click(),0);});
 $('#learn-course-search')?.addEventListener('input',renderLearnerCourses);$('#learn-course-filter')?.addEventListener('change',renderLearnerCourses);
 $('#learn-course-list')?.addEventListener('click',e=>{const btn=e.target.closest('[data-save-course]');if(!btn)return;const saved=new Set(get('zl-saved-courses',[]));saved.has(btn.dataset.saveCourse)?saved.delete(btn.dataset.saveCourse):saved.add(btn.dataset.saveCourse);set('zl-saved-courses',[...saved]);renderLearnerCourses();});
 $('#learn-workspace-note').value=get('zl-workspace-notes','');
 $('#learn-workspace-status').textContent=get('zl-workspace-notes','')?'SAVED ON THIS DEVICE':'NOT YET SAVED';
 $('#learn-workspace-save')?.addEventListener('click',()=>{$('#learn-workspace-status').textContent=set('zl-workspace-notes',$('#learn-workspace-note').value)?'SAVED JUST NOW · THIS BROWSER ONLY':'BROWSER STORAGE IS UNAVAILABLE';});
 projectBoardInit($('#learn-project-board'));
}
function initPathsPage(){
 const search=$('#paths-search'),filter=$('#paths-type-filter'),grid=$('#learning-path-grid'),count=$('#paths-count');if(!search||!filter||!grid||!count)return;
 const cards=$('[data-path-card]',grid);
 function apply(){const q=search.value.trim().toLowerCase(),type=filter.value;let n=0;cards.forEach(card=>{const show=(!q||card.dataset.pathSearch.includes(q))&&(type==='all'||card.dataset.pathType===type);card.hidden=!show;if(show)n++;});count.textContent=n+' PATH'+(n===1?'':'S');}
 search.addEventListener('input',apply);filter.addEventListener('change',apply);apply();
 const form=$('#zl-pathfinder-form'),goal=$('#zl-pathfinder-goal'),experience=$('#zl-pathfinder-level'),result=$('#zl-pathfinder-result');
 const recommendations={
  security:['Cybersecurity Foundations','Build your base in security, Linux, networking and web concepts.'],
  web:['Front-End Developer','Begin with HTML and CSS, then progress through JavaScript and interface engineering.'],
  cloud:['Cloud Security Engineer','Start with cloud foundations, then study containers, architecture and assurance.'],
  data:['Data Analyst & BI Practitioner','Start with SQL and analytical foundations, then add Python and data communication.'],
  ai:['AI System Security & Assurance','Study AI/ML risks, agent boundaries and product assurance.'],
  design:['Digital Product & Growth','Combine user experience, visual design, search and growth measurement.'],
  business:['Independent Digital Studio','Build client delivery, pricing, project coordination and communication skills.'],
  programming:['Java Application Developer','Begin with Java, then follow application and enterprise development concepts.'],
  systems:['C & C++ Systems Programmer','Build core programming and memory-aware systems foundations.'],
  go:['Go Backend & Cloud Engineer','Progress from Go foundations into concurrent cloud-native services.'],
  rust:['Rust Systems Programmer','Study ownership and reliable, memory-conscious systems design.'],
  php:['PHP & Laravel Backend Developer','Build server-side application foundations with PHP and Laravel.'],
  ruby:['Ruby on Rails Developer','Start with Ruby and extend the skills into web application delivery.'],
  science:['Data Science Practitioner','Combine Python, SQL, statistics, R and data visualization.'],
  ml:['Machine Learning & AI Systems','Connect data workflows with machine-learning concepts and AI assurance.'],
  devops:['DevOps & Platform Engineer','Progress through Linux, infrastructure as code, containers and secure delivery.'],
  it:['IT Operations & Support Specialist','Build a systematic approach to endpoint, network and service troubleshooting.'],
  game:['Game Developer & Interactive Programmer','Explore Godot, Lua and interactive programming foundations.'],
  mobile:['Android & Cross-Platform Developer','Study Kotlin, Flutter and mobile product engineering.'],
  sql:['SQL & Data Engineering Specialist','Build SQL, pipeline, database-performance and access-control knowledge.']
 };
 form?.addEventListener('submit',event=>{
  event.preventDefault();
  const item=recommendations[goal?.value]||recommendations.security;
  const path=paths.find(p=>p.name===item[0]);
  const slug=item[0].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const levelText=experience?.value==='beginner'?'Start with the first course and complete the foundation modules.':experience?.value==='intermediate'?'Review the first course prerequisites, then move through the sequence at your pace.':'Use the route as a gap-check and focus on the advanced modules relevant to your role.';
  result.innerHTML='<strong>RECOMMENDED / '+esc(item[0])+'</strong><span>'+esc(item[1])+' '+esc(levelText)+'</span><a href="#path-'+slug+'">VIEW THIS LEARNING PATH ↗</a>';
  const card=$('#path-'+slug);if(card){card.hidden=false;card.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});}
 });
}
function renderProjectGrid(selector){
 const root=$(selector);if(!root)return;
 root.innerHTML=projects.map(project=>{
  const saved=get('zl-project-progress',{}),checked=saved[project.id]===true,c=courses.find(x=>x.id===project.course);
  return '<article class="portfolio-project-card '+(checked?'is-complete':'')+'" data-project-card="'+project.id+'"><div class="project-card-head"><span>'+project.area+'</span><label><input type="checkbox" data-project-toggle="'+project.id+'" '+(checked?'checked':'')+'><span>'+(checked?'COMPLETED':'MARK COMPLETE')+'</span></label></div><h3>'+project.title+'</h3><p>'+project.brief+'</p><div class="project-deliverable"><small>EXPECTED DELIVERABLE</small><strong>'+project.deliverable+'</strong></div><a href="'+(c?.url||'academy.html')+'">PREPARE WITH '+(c?esc(c.name.toUpperCase()):'THE ACADEMY')+' ↗</a></article>';
 }).join('');
 const board=$(selector);
 board?.addEventListener('change',e=>{
  const input=e.target.closest('[data-project-toggle]');if(!input)return;
  const saved=get('zl-project-progress',{});saved[input.dataset.projectToggle]=input.checked;set('zl-project-progress',saved);
  const card=input.closest('[data-project-card]');card?.classList.toggle('is-complete',input.checked);
  const label=input.parentElement.querySelector('span');if(label)label.textContent=input.checked?'COMPLETED':'MARK COMPLETE';
 });
}
function certificationsPage(){
 const maps=[
  {vendor:'ISC2',name:'Certified in Cybersecurity (CC)',url:'https://www.isc2.org/certifications/cc',focus:'Security principles, business continuity, incident response, access controls and network security.',ids:['foundations','networking','linux','incident-response'],stage:'FOUNDATION'},
  {vendor:'CompTIA',name:'Security+',url:'https://www.comptia.org/certifications/security',focus:'Threats, architecture, security operations, governance, identity and incident handling.',ids:['foundations','networking','grc-risk-compliance','detection-engineering','incident-response'],stage:'FOUNDATION → INTERMEDIATE'},
  {vendor:'CompTIA',name:'Network+',url:'https://www.comptia.org/certifications/network',focus:'Networking concepts, implementation, operations, security and troubleshooting.',ids:['networking','firewall-architecture','network-traffic-forensics','wireless-security-assessment'],stage:'FOUNDATION → INTERMEDIATE'},
  {vendor:'AWS',name:'AWS Certification',url:'https://aws.amazon.com/certification/',focus:'Choose an official role-based AWS certification and follow its current exam guide and domain weighting.',ids:['cloud-security','aws-security-engineering','cloud-devops-infrastructure-as-code','cloud-resilience-incident-command'],stage:'CLOUD'},
  {vendor:'Microsoft',name:'Microsoft Credentials',url:'https://learn.microsoft.com/en-us/credentials/',focus:'Use the official role-based learning paths and current skills measured for each Microsoft credential.',ids:['cloud-security','azure-security-engineering','identity-engineering','zero-trust'],stage:'CLOUD & IDENTITY'},
  {vendor:'Cisco',name:'Cisco Certification',url:'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html',focus:'Compare current networking, cybersecurity and infrastructure certification paths and their exam topics.',ids:['networking','firewall-architecture','network-pentest-segmentation','detection-engineering'],stage:'NETWORKING'},
  {vendor:'Python Institute',name:'Python Entry-Level & Associate',url:'https://pythoninstitute.org/certification',focus:'Review the current Python Institute certification tracks, exam scope and sample syllabus before choosing a level.',ids:['python-programming','advanced-python-data-automation','data-analytics-business-intelligence'],stage:'PROGRAMMING'}
 ];
 const cards=maps.map(m=>{
  const related=m.ids.map(id=>courses.find(c=>c.id===id)).filter(Boolean);
  return '<article class="zl-cert-card"><div class="zl-cert-card-top"><span>'+m.vendor+'</span><span>'+m.stage+'</span></div><h3>'+m.name+'</h3><p>'+m.focus+'</p><div class="zl-cert-sequence"><span>SUGGESTED ZERO LABS STUDY SEQUENCE</span>'+related.map((c,i)=>'<a href="'+esc(c.url)+'"><small>'+String(i+1).padStart(2,'0')+'</small>'+esc(c.name)+' ↗</a>').join('')+'</div><a class="zl-cert-official" href="'+m.url+'" target="_blank" rel="noopener noreferrer">CHECK OFFICIAL REQUIREMENTS ↗</a></article>';
 }).join('');
 return hero('ZERO LABS / CERTIFICATION STUDY MAPS','PREPARE WITH<br>THE OFFICIAL BLUEPRINT.','Explore independent study sequences that connect ZERO LABS courses to external certification domains. Requirements and exams belong to the issuing organizations and can change; always verify the current official guide before registering.','7 PROVIDER ROUTES<br>ORIGINAL STUDY SEQUENCES<br>OFFICIAL REQUIREMENTS LINKED')+
 '<section class="section"><div class="paths-intro-grid"><div><span class="eyebrow">CREDENTIAL PLANNING</span><h2>STUDY THE<br>RIGHT SCOPE.</h2></div><p>These maps are suggested learning order, not approved training, exam vouchers, official practice tests or a claim that ZERO LABS awards the credentials shown. No proprietary or recalled exam questions are reproduced.</p></div><div class="zl-cert-grid">'+cards+'</div></section>'+
 '<section class="section"><div class="eyebrow">BEFORE YOU REGISTER</div><h2>VERIFY THE CURRENT<br>EXAM REQUIREMENTS.</h2><div class="zl-career-steps"><article><span>01</span><h3>Current version</h3><p>Check the exam code, retirement date and latest blueprint on the issuer’s official website.</p></article><article><span>02</span><h3>Eligibility</h3><p>Review prerequisites, experience requirements, renewal rules and any required membership.</p></article><article><span>03</span><h3>Practice</h3><p>Use the official objectives and legitimate practice material. Do not rely on leaked or recalled questions.</p></article><article><span>04</span><h3>Registration</h3><p>Register and pay through the issuing organization or its authorized testing provider.</p></article></div></section>';
}
function studioPage(){
 const starterHTML='<main class="demo-page"><header class="demo-header"><span>YOUR BRAND</span><nav><a href="#">Overview</a><a href="#">Work</a><a href="#">Contact</a></nav></header><section class="demo-hero"><p class="demo-kicker">A SMALL PROJECT / FIRST BUILD</p><h1>Build something<br><em>clear and useful.</em></h1><p>Use HTML to structure the page and CSS to shape the presentation. Preview runs in an isolated frame with scripts disabled.</p><a class="demo-link" href="#">Explore the project →</a></section><section class="demo-cards"><article><b>01</b><h2>Structure</h2><p>Use semantic headings, sections and links.</p></article><article><b>02</b><h2>Style</h2><p>Build hierarchy with spacing, colour and readable type.</p></article><article><b>03</b><h2>Refine</h2><p>Check the layout on a narrow screen before sharing it.</p></article></section><footer class="demo-footer">A simple, responsive web page.</footer></main>';
 const starterCSS='*{box-sizing:border-box}body{margin:0;background:#f2f4f8;color:#17243b;font:16px/1.6 system-ui,sans-serif}.demo-page{max-width:960px;margin:auto;padding:24px}.demo-header{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid #ccd4df}.demo-header span{font-weight:800;letter-spacing:.12em}.demo-header nav{display:flex;gap:14px;flex-wrap:wrap}.demo-header a,.demo-link{color:#244bd8;text-decoration:none;font-weight:650}.demo-hero{padding:58px 0 42px}.demo-kicker{font-size:11px;letter-spacing:.13em;font-weight:750;color:#526784}.demo-hero h1{font-size:clamp(38px,8vw,68px);line-height:1;letter-spacing:-.06em}.demo-hero h1 em{color:#315af2;font-style:normal}.demo-hero>p:not(.demo-kicker){max-width:580px;color:#4b5c74}.demo-link{display:inline-block;margin-top:10px;padding:11px 15px;border:1px solid #244bd8;border-radius:5px}.demo-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.demo-cards article{padding:18px;background:#fff;border:1px solid #dce2ea;border-radius:8px}.demo-cards b{color:#315af2}.demo-cards h2{font-size:18px}.demo-cards p{font-size:14px;color:#5e6c7f}.demo-footer{margin-top:30px;padding:18px 0;border-top:1px solid #ccd4df;color:#63718a}@media(max-width:600px){.demo-cards{grid-template-columns:1fr}.demo-header{align-items:flex-start;flex-direction:column}.demo-hero{padding:38px 0 28px}}';
 return hero('ZERO LABS / PRACTICE STUDIO','WRITE THE MARKUP.<br>SEE THE RESULT.','An original HTML and CSS workspace for practising semantic structure, responsive layout and interface presentation. The preview is isolated in a sandboxed frame; JavaScript execution and network access are not provided.','HTML & CSS PREVIEW<br>SANDBOXED DISPLAY<br>LOCAL TO THIS DEVICE')+
 '<section class="section"><div class="paths-intro-grid"><div><span class="eyebrow">BROWSER-BASED WEB PRACTICE</span><h2>BUILD A SMALL<br>INTERFACE.</h2></div><p>Choose a starter, edit the markup or styling, then refresh the preview. Your code stays in this browser and is not sent to ZERO LABS or a third-party execution service.</p></div><div class="zl-studio-samples"><span>STARTER PROJECTS</span><button type="button" data-studio-sample="profile">PROFILE CARD</button><button type="button" data-studio-sample="landing">LANDING PAGE</button><button type="button" data-studio-sample="article">ARTICLE LAYOUT</button><button type="button" id="zl-studio-reset" class="button-outline">RESET</button></div><div class="zl-studio-grid"><section class="zl-studio-editor"><label for="zl-studio-html"><span>01 / HTML</span><textarea id="zl-studio-html" spellcheck="false" rows="22" aria-label="HTML editor">'+starterHTML.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</textarea></label><label for="zl-studio-css"><span>02 / CSS</span><textarea id="zl-studio-css" spellcheck="false" rows="22" aria-label="CSS editor">'+starterCSS.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</textarea></label><div class="zl-studio-actions"><button type="button" id="zl-studio-run" class="button">UPDATE PREVIEW ↗</button><span id="zl-studio-status" aria-live="polite">PREVIEW READY · SCRIPTS DISABLED</span></div></section><section class="zl-studio-preview-panel"><div class="zl-studio-preview-head"><strong>LIVE PREVIEW</strong><span>ISOLATED / NO JAVASCRIPT</span></div><iframe id="zl-studio-preview" title="Sandboxed HTML and CSS preview" sandbox="" referrerpolicy="no-referrer"></iframe><p>Preview restrictions: scripts, forms, pop-ups and top-level navigation are disabled. This is an HTML/CSS practice surface, not a general-purpose code runner.</p></section></div></section>'+
 '<section class="section"><div class="eyebrow">PRACTICE CHECKLIST</div><h2>REVIEW THE DETAILS.</h2><div class="outcome-grid"><article><span>01</span><h3>Semantic structure</h3><p>Use meaningful sections and heading order.</p></article><article><span>02</span><h3>Accessible controls</h3><p>Give interactive elements understandable labels and focus states.</p></article><article><span>03</span><h3>Responsive layout</h3><p>Test at mobile, tablet and desktop widths.</p></article><article><span>04</span><h3>Maintainable CSS</h3><p>Use clear names, consistent spacing and reusable rules.</p></article></div></section>';
}
function initStudioPage(){
 const html=$('#zl-studio-html'),css=$('#zl-studio-css'),frame=$('#zl-studio-preview'),status=$('#zl-studio-status');if(!html||!css||!frame)return;
 const starters={
  profile:{
   html:'<main class="profile"><p class="eyebrow">DESIGN / PROFILE</p><h1>Meet Alex Morgan</h1><p class="lead">Designer, developer and curious problem solver.</p><div class="profile-grid"><section><h2>About</h2><p>I build clear digital experiences with practical, accessible design.</p></section><section><h2>Current focus</h2><p>Semantic HTML, responsive CSS and thoughtful interface details.</p></section></div><a href="#">View selected work →</a></main>',
   css:'body{margin:0;background:#eff3f8;color:#15243a;font:16px/1.6 system-ui,sans-serif}.profile{max-width:760px;margin:7vh auto;padding:34px;background:white;border:1px solid #d9e1eb;border-radius:12px;box-shadow:0 16px 48px #10203a12}.eyebrow{font-size:11px;letter-spacing:.14em;color:#315af2}.profile h1{font-size:clamp(34px,7vw,56px);line-height:1.02;letter-spacing:-.055em}.lead{font-size:20px;color:#51627b}.profile-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin:25px 0}.profile-grid section{padding:16px;background:#f4f6fa;border-radius:8px}.profile a{color:#244bd8;font-weight:700}@media(max-width:560px){.profile{margin:12px;padding:20px}.profile-grid{grid-template-columns:1fr}}'
  },
  landing:{
   html:'<main class="landing"><header><strong>NORTH / STUDIO</strong><nav><a href="#">Services</a><a href="#">About</a><a href="#">Contact</a></nav></header><section class="hero"><span>SMALL STUDIO / BIG IDEAS</span><h1>Design for the<br><em>next useful thing.</em></h1><p>Strategy, interface design and clear digital experiences for ambitious projects.</p><a href="#">Discuss a project →</a></section><section class="tiles"><article><b>01</b><h2>Strategy</h2><p>Make the problem clear before building.</p></article><article><b>02</b><h2>Design</h2><p>Turn the plan into a useful interface.</p></article><article><b>03</b><h2>Delivery</h2><p>Ship, measure and improve.</p></article></section></main>',
   css:'body{margin:0;background:#111e32;color:#f6f8fb;font:16px/1.6 system-ui,sans-serif}.landing{max-width:1000px;margin:auto;padding:26px}.landing header{display:flex;justify-content:space-between;gap:18px;align-items:center;border-bottom:1px solid #33435a;padding:12px 0}.landing nav{display:flex;gap:16px;flex-wrap:wrap}.landing a{color:#d9ec75;text-decoration:none}.hero{padding:70px 0 50px}.hero span{font-size:11px;letter-spacing:.16em;color:#9fb0c7}.hero h1{font-size:clamp(42px,8vw,76px);line-height:.98;letter-spacing:-.06em}.hero em{font-style:normal;color:#79b9ff}.hero p{max-width:560px;color:#c4cfdd}.hero>a{display:inline-block;margin-top:12px;padding:12px 16px;background:#d9ec75;color:#112033;border-radius:5px;font-weight:750}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.tiles article{padding:20px;border:1px solid #35465e;border-radius:8px;background:#172943}.tiles b{color:#d9ec75}.tiles p{color:#c4cfdd}@media(max-width:600px){.landing header{align-items:flex-start;flex-direction:column}.tiles{grid-template-columns:1fr}.hero{padding:42px 0}}'
  },
  article:{
   html:'<article class="article"><p class="eyebrow">FIELD NOTES / 01</p><h1>Write for the reader, not the layout.</h1><p class="meta">A short guide · 4 minute read</p><p class="intro">A useful article makes its purpose clear, supports each point and gives the reader a next step.</p><h2>Start with the question</h2><p>Define the problem and the audience. Use headings that describe what each section actually answers.</p><h2>Make the evidence visible</h2><p>Separate observations from interpretation. Add a source when a technical claim depends on external documentation.</p><blockquote>Clear writing is part of reliable engineering.</blockquote><a href="#">Read the reference →</a></article>',
   css:'body{margin:0;background:#f3f4ef;color:#172033;font:17px/1.75 Georgia,serif}.article{max-width:720px;margin:5vh auto;padding:32px;background:white;border:1px solid #dfe3dc}.article .eyebrow,.article .meta{font:700 11px/1.4 system-ui,sans-serif;letter-spacing:.1em;color:#586783}.article h1{font:750 clamp(38px,7vw,60px)/1.02 system-ui,sans-serif;letter-spacing:-.055em}.article h2{margin-top:30px;font:700 24px system-ui,sans-serif}.article .intro{font-size:21px;color:#45556b}.article blockquote{margin:28px 0;padding:16px 22px;border-left:4px solid #315af2;background:#f3f6ff;font-size:20px}.article a{color:#244bd8;font-family:system-ui,sans-serif;font-weight:700}@media(max-width:560px){.article{margin:10px;padding:20px}}'
  }
 };
 function cleanHTML(value){
  return String(value).replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'')
   .replace(/<(iframe|object|embed|form|base|meta|link)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'')
   .replace(/<(iframe|object|embed|form|base|meta|link)\b[^>]*\/?>/gi,'')
   .replace(/\son[a-z][\w:-]*\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'')
   .replace(/\s(href|src)\s*=\s*(["'])\s*javascript:[\s\S]*?\2/gi,'');
 }
 function cleanCSS(value){
  return String(value).replace(/@import[^;]*;?/gi,'').replace(/url\s*\([^)]*\)/gi,'none').replace(/expression\s*\([^)]*\)/gi,'').replace(/behavior\s*:[^;]+;?/gi,'');
 }
 function render(){
  const safeHTML=cleanHTML(html.value),safeCSS=cleanCSS(css.value).replace(/<\/style/gi,'<\\/style');
  frame.srcdoc='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; font-src \'none\'; connect-src \'none\'; form-action \'none\'; base-uri \'none\'"><style>'+safeCSS+'</style></head><body>'+safeHTML+'</body></html>';
  if(status)status.textContent='PREVIEW UPDATED · SANDBOXED / SCRIPTS DISABLED';
 }
 $('#zl-studio-run')?.addEventListener('click',render);
 $('#zl-studio-reset')?.addEventListener('click',()=>{html.value=starters.landing.html;css.value=starters.landing.css;render();});
 $$('[data-studio-sample]').forEach(button=>button.addEventListener('click',()=>{const sample=starters[button.dataset.studioSample];if(!sample)return;html.value=sample.html;css.value=sample.css;render();}));
 render();
}

function referencePage(){
 const guides=[
  {topic:'PROGRAMMING / PYTHON',title:'Python collection selection',body:'Use a list when order and duplicates matter; a tuple for a fixed record; a set for unique membership; and a dictionary for key-to-value lookup. Choose based on operations, not habit.',tags:'python collections list tuple set dictionary'},
  {topic:'PROGRAMMING / JAVASCRIPT',title:'JavaScript array workflow',body:'Use map to transform, filter to select, find to locate one item, some/every for predicates and reduce for aggregation. Prefer pure transformations when a source array should remain unchanged.',tags:'javascript arrays map filter find reduce'},
  {topic:'DATABASE / SQL',title:'SQL query reading order',body:'Read FROM and JOIN as the row source, WHERE as row filtering, GROUP BY as aggregation, HAVING as group filtering and ORDER BY as presentation. Parameterize user-supplied values.',tags:'sql select from where group by having order'},
  {topic:'WEB / HTTP',title:'HTTP request review',body:'Record method, origin, path, authentication context, content type, input boundaries, response status and relevant security headers. Keep test evidence minimal and redact sensitive values.',tags:'http web request security headers'},
  {topic:'WEB / ACCESSIBILITY',title:'Accessible form checklist',body:'Associate labels with controls; group related choices; explain required fields; associate validation errors; preserve visible focus; and test the sequence using only a keyboard.',tags:'html css accessibility labels forms keyboard'},
  {topic:'VERSION CONTROL / GIT',title:'Git change-review cycle',body:'Inspect the working tree, review diffs, stage only intended changes, run checks, commit a coherent unit and verify the resulting remote branch. Never stage credentials or private configuration.',tags:'git github source control commit branch'},
  {topic:'LINUX / SHELL',title:'Safe command-line workflow',body:'Confirm the current directory, inspect help, understand whether a command reads or changes state, check permissions and review the impact before running administrative commands.',tags:'linux bash shell permissions cli'},
  {topic:'DATA / STATISTICS',title:'Descriptive-statistics guide',body:'Mean is sensitive to extremes; median is more robust to skew; standard deviation describes spread around the mean; quantiles show distribution position. Always state sample size and units.',tags:'statistics mean median standard deviation quantiles data'},
  {topic:'DATA / VISUALIZATION',title:'Chart choice and honest axes',body:'Use position and length for accurate comparisons, line charts for ordered time, distributions for spread and scatterplots for relationships. Label units and do not imply missing values are zero.',tags:'data visualization charts line bar scatter'},
  {topic:'API / SECURITY',title:'Authorization test matrix',body:'Test the owner, another ordinary user, an administrator and an unauthenticated request. Check allowed and denied actions at the server boundary, not only in the interface.',tags:'api security authorization identity role'},
  {topic:'QUALITY / TESTING',title:'Test-case coverage map',body:'Include a normal case, empty or missing input, malformed data, boundary values, permission denial and a dependency failure. Link each test to an observable requirement.',tags:'testing qa quality test coverage'},
  {topic:'CLOUD / OPERATIONS',title:'Service-readiness record',body:'Document startup health, readiness checks, dependency availability, logging, resource limits, backup scope, restoration owner and rollback criteria before a production change.',tags:'cloud devops operations monitoring backup'}
 ];
 return hero('ZERO LABS / TECHNICAL REFERENCE LIBRARY','CLEAR NOTES.<br>BETTER DECISIONS.','Original quick-reference material for programming, web, databases, Linux, data, security, QA and operations. These summaries are learning aids; primary technical specifications remain the authority.','12 ORIGINAL REFERENCES<br>SUBJECT SEARCH<br>PRIMARY SOURCES LINKED')+
 '<section class="section"><div class="paths-intro-grid"><div><span class="eyebrow">REFERENCE / QUICK LOOKUP</span><h2>FIND A CONCEPT.<br>VERIFY THE SOURCE.</h2></div><p>These notes are independently written ZERO LABS study references. Use them to orient your learning, then check official documentation for version-specific details and production decisions.</p></div><div class="zl-reference-controls"><label><span>SEARCH NOTES</span><input type="search" id="zl-reference-search" placeholder="Try Python, HTTP, Git, testing…"></label><span id="zl-reference-count" aria-live="polite">12 REFERENCES</span></div><div class="zl-reference-grid" id="zl-reference-grid">'+guides.map(g=>'<article class="zl-reference-card" data-reference-search="'+esc((g.topic+' '+g.title+' '+g.body+' '+g.tags).toLowerCase())+'"><span>'+g.topic+'</span><h3>'+g.title+'</h3><p>'+g.body+'</p><button type="button" class="button-outline" data-reference-copy="'+encodeURIComponent(g.title+': '+g.body)+'">COPY NOTE</button></article>').join('')+'</div></section>'+
 '<section class="section" id="official-docs"><div class="eyebrow">OFFICIAL DOCUMENTATION</div><h2>PRIMARY SOURCES<br>FOR DEEPER STUDY.</h2><div class="resource-category-grid"><a class="resource-category-card" href="https://developer.mozilla.org/en-US/docs/Web" target="_blank" rel="noopener noreferrer"><span>WEB</span><h3>MDN Web Docs</h3><p>HTML, CSS, JavaScript and browser APIs.</p><b>OPEN MDN ↗</b></a><a class="resource-category-card" href="https://docs.python.org/3/" target="_blank" rel="noopener noreferrer"><span>PROGRAMMING</span><h3>Python Documentation</h3><p>Language reference, tutorials and standard library.</p><b>OPEN PYTHON ↗</b></a><a class="resource-category-card" href="https://www.postgresql.org/docs/" target="_blank" rel="noopener noreferrer"><span>DATABASE</span><h3>PostgreSQL Documentation</h3><p>SQL, data types, security and administration.</p><b>OPEN POSTGRESQL ↗</b></a><a class="resource-category-card" href="https://git-scm.com/book/en/v2" target="_blank" rel="noopener noreferrer"><span>DEVELOPER TOOLS</span><h3>Pro Git</h3><p>Version control concepts and workflows.</p><b>OPEN GIT BOOK ↗</b></a><a class="resource-category-card" href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener noreferrer"><span>SECURITY</span><h3>OWASP Top 10</h3><p>Awareness material on major web application risks.</p><b>OPEN OWASP ↗</b></a><a class="resource-category-card" href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer"><span>GOVERNANCE</span><h3>NIST Cybersecurity Framework</h3><p>A risk-management framework for cybersecurity outcomes.</p><b>OPEN NIST ↗</b></a></div></section>';
}
function initReferencePage(){
 const search=$('#zl-reference-search'),grid=$('#zl-reference-grid'),count=$('#zl-reference-count');if(!search||!grid||!count)return;
 const cards=$('[data-reference-search]',grid);
 function apply(){const q=search.value.trim().toLowerCase();let n=0;cards.forEach(card=>{const show=!q||card.dataset.referenceSearch.includes(q);card.hidden=!show;if(show)n++;});count.textContent=n+' REFERENCES';}
 search.addEventListener('input',apply);apply();
 grid.addEventListener('click',async event=>{const button=event.target.closest('[data-reference-copy]');if(!button)return;const note=decodeURIComponent(button.dataset.referenceCopy);try{await navigator.clipboard.writeText(note);button.textContent='COPIED ✓';}catch(_error){button.textContent='COPY UNAVAILABLE';}});
}
function renderPlatformPage(){
 const main=$('#main-content');if(!main)return;
 if(page==='learn'){
  main.innerHTML='<section class="learn-page"><div class="learn-layout"><aside class="learn-sidebar" aria-label="Learner navigation"><div class="learn-sidebar-heading"><span>LEARNER WORKSPACE</span><strong>MY ZERO / LABS</strong></div><nav class="learn-side-nav"><a href="#dashboard" data-learn-tab="dashboard"><span>▦</span>Dashboard</a><a href="#my-learning" data-learn-tab="my-learning"><span>▤</span>My learning</a><a href="#skills" data-learn-tab="skills"><span>⌁</span>Skills tracking</a><a href="#projects" data-learn-tab="projects"><span>◇</span>Projects</a><a href="#workspaces" data-learn-tab="workspaces"><span>▣</span>Workspaces</a></nav><div class="learn-sidebar-card"><span>KEEP YOUR MOMENTUM</span><h3>One clear next step is enough.</h3><p>Continue a course, practise a skill or record a project outcome.</p><a href="paths.html">EXPLORE LEARNING PATHS ↗</a></div><div class="learn-sidebar-foot">PROGRESS SYNCED TO YOUR MEMBER ACCOUNT<br>PERSONAL NOTES STAY IN THIS BROWSER</div></aside><div class="learn-main"><div class="learn-main-heading"><div><span class="eyebrow">ZERO LABS / MEMBER AREA</span><h1>YOUR LEARNING.<br><em>YOUR PROGRESS.</em></h1><p>Pick up where you left off, plan your next course and turn practice into a portfolio.</p></div><a class="learn-heading-cta" href="academy.html">BROWSE CATALOGUE ↗</a></div><div class="learn-access-callout" id="learn-access"><div><strong>Sign in to open your personal learning workspace.</strong><p>Your saved course progress and premium access are loaded from your member account.</p></div><div><button type="button" id="learn-signin" class="button">SIGN IN</button><button type="button" id="learn-signup" class="button-outline">CREATE ACCOUNT</button></div></div><section class="learn-panel" data-learn-panel="dashboard"><div class="learn-panel-heading"><div><span class="eyebrow">01 / DASHBOARD</span><h2>WELCOME BACK TO LEARNING.</h2></div><span class="learn-panel-note">MEMBER PROGRESS & ASSESSMENTS</span></div><div id="learn-dashboard-content"></div></section><section class="learn-panel" data-learn-panel="my-learning" hidden><div class="learn-panel-heading"><div><span class="eyebrow">02 / MY LEARNING</span><h2>YOUR COURSES.</h2></div><a href="academy.html" class="learn-inline-link">ALL COURSES ↗</a></div><div class="learn-course-controls"><label><span>SEARCH YOUR TRACKS</span><input id="learn-course-search" type="search" placeholder="Search a course…"></label><label><span>SHOW</span><select id="learn-course-filter"><option value="all">All available tracks</option><option value="in-progress">In progress</option><option value="completed">Completed</option><option value="saved">Saved on this device</option></select></label></div><div id="learn-course-list" class="learn-course-list"></div><p class="learn-local-note">Saved course bookmarks are stored locally in this browser. Lesson completion and course entitlements come from your ZERO LABS member account.</p></section><section class="learn-panel" data-learn-panel="skills" hidden><div class="learn-panel-heading"><div><span class="eyebrow">03 / SKILL TRACKING</span><h2>DISCIPLINE BY DISCIPLINE.</h2></div><span class="learn-panel-note">BASED ON COMPLETED LESSONS</span></div><div id="learn-skills-grid" class="learn-skills-grid"></div></section><section class="learn-panel" data-learn-panel="projects" hidden><div class="learn-panel-heading"><div><span class="eyebrow">04 / PROJECT BOARD</span><h2>MAKE THE WORK VISIBLE.</h2></div><a href="projects.html" class="learn-inline-link">PROJECT LIBRARY ↗</a></div><p class="learn-panel-lead">Project status is saved on this device only.</p><div id="learn-project-board" class="learn-project-board"></div></section><section class="learn-panel" data-learn-panel="workspaces" hidden><div class="learn-panel-heading"><div><span class="eyebrow">05 / PERSONAL WORKSPACE</span><h2>YOUR LEARNING NOTEBOOK.</h2></div><span class="learn-panel-note">LOCAL TO THIS BROWSER</span></div><div class="workspace-note-card"><label for="learn-workspace-note">NOTES, QUESTIONS AND NEXT STEPS</label><textarea id="learn-workspace-note" rows="12" placeholder="Write notes or project ideas here. Avoid passwords, tokens and private data."></textarea><div class="workspace-note-actions"><button type="button" id="learn-workspace-save" class="button">SAVE NOTES ON THIS DEVICE</button><span id="learn-workspace-status" aria-live="polite">NOT YET SAVED</span></div><p>This is a local notebook, not a cloud code execution environment. Notes are not uploaded or synchronized between devices.</p></div><div class="workspace-shortcuts"><a href="labs.html">OPEN PRACTICE LABS ↗</a><a href="tools.html">OPEN SECURITY TOOLS ↗</a><a href="resources.html">BROWSE DOCUMENTATION ↗</a></div></section></div></div></section>';
  initLearnPage();
 }else if(page==='paths'){
  main.innerHTML=pathsPage();initPathsPage();
 }else if(page==='projects'){
  main.innerHTML=hero('ZERO LABS / PROJECT STUDIO','TURN LEARNING<br>INTO EVIDENCE.','Apply course concepts to controlled scenarios, synthetic datasets and systems you own or are explicitly authorized to assess.','09 PROJECT BRIEFS<br>PORTFOLIO DELIVERABLES<br>LOCAL COMPLETION TRACKING')+'<section class="section"><div class="paths-intro-grid"><div><span class="eyebrow">PROJECT LIBRARY</span><h2>BUILD WITH<br>A PURPOSE.</h2></div><p>Project checklists are saved in this browser only; they are not uploaded to the member database. Do not submit credentials or private client data.</p></div><div class="project-board-grid" id="projects-board"></div></section><section class="section" id="portfolio-standard"><div class="eyebrow">ZERO LABS / PORTFOLIO STANDARD</div><h2>DOCUMENT THE METHOD.</h2><div class="outcome-grid"><article><span>01</span><h3>Scope</h3><p>Record ownership, permission, assets, exclusions and test conditions.</p></article><article><span>02</span><h3>Evidence</h3><p>Keep reproducible observations and data provenance.</p></article><article><span>03</span><h3>Remediation</h3><p>Explain practical impact and corrective actions.</p></article><article><span>04</span><h3>Handover</h3><p>Write a concise summary for technical review.</p></article></div></section>';
  renderProjectGrid('#projects-board');
 }else if(page==='resources'){
  main.innerHTML=resourcesPage();
 }else if(page==='pricing'){
  main.innerHTML=pricingPage();initPricingCatalogue();
 }else if(page==='career-center'){
  main.innerHTML=careerCenterPage();initCareerCenterPage();
 }else if(page==='certifications'){
  main.innerHTML=certificationsPage();
 }else if(page==='studio'){
  main.innerHTML=studioPage();initStudioPage();
 }else if(page==='challenges'){
  main.innerHTML=challengesPage();initChallengesPage();
 }else if(page==='reference'){
  main.innerHTML=referencePage();initReferencePage();
 }
}
function initCareerCenterPage(){
 const checks=$$('[data-career-check]'),saved=new Set(get('zl-career-readiness',[])),status=$('#zl-career-readiness-status');
 function refresh(){const doneItems=checks.filter(item=>item.checked).length;if(status)status.textContent=doneItems+' / '+checks.length+' READINESS ITEMS COMPLETED · SAVED IN THIS BROWSER';set('zl-career-readiness',checks.filter(item=>item.checked).map(item=>item.dataset.careerCheck));}
 checks.forEach(item=>{item.checked=saved.has(item.dataset.careerCheck);item.addEventListener('change',refresh);});
 refresh();
}
function refreshLearningPlatform(){
 if(page==='learn'){const access=$('#learn-access');if(access)access.hidden=!!state().isMember;renderLearnerOverview();renderLearnerCourses();renderLearnerSkills();}
 if(page==='paths'&&$('#learning-path-grid'))$('#learning-path-grid').innerHTML=paths.map(pathCard).join('');
 if(page==='projects')renderProjectGrid('#projects-board');
}
window.ZL_LEARNING_PLATFORM_REFRESH=refreshLearningPlatform;
function initHomeLearningLinks(){
 if(page!=='home')return;
 const target=$('.zl-home-hero');if(!target||$('.learning-home-shortcuts'))return;
 const section=document.createElement('section');section.className='section learning-home-shortcuts';
 section.innerHTML='<div class="section-head"><div><div class="eyebrow">ZERO LABS / LEARNING PLATFORM</div><h2>CHOOSE YOUR NEXT STEP.</h2></div><p>Explore the original course catalogue, follow a guided path, build in the browser, prepare for a role or review official certification requirements.</p></div><div class="resource-category-grid"><a href="academy.html" class="resource-category-card"><span>01 / CATALOGUE</span><h3>Course Catalogue</h3><p>Explore 205 original ZERO LABS learning tracks across nine departments.</p><b>BROWSE COURSES ↗</b></a><a href="paths.html" class="resource-category-card"><span>02 / PATHS</span><h3>Skill & Career Paths</h3><p>Choose from guided sequences and use the route finder to select a start.</p><b>EXPLORE PATHS ↗</b></a><a href="studio.html" class="resource-category-card"><span>03 / PRACTICE STUDIO</span><h3>HTML & CSS Workspace</h3><p>Write markup, style a page and preview it inside a sandbox.</p><b>OPEN STUDIO ↗</b></a><a href="projects.html" class="resource-category-card"><span>04 / PROJECT STUDIO</span><h3>Portfolio Projects</h3><p>Turn course knowledge into documented deliverables.</p><b>OPEN PROJECTS ↗</b></a><a href="career-center.html" class="resource-category-card"><span>05 / CAREER CENTER</span><h3>Prepare to Demonstrate Skills</h3><p>Explore roles, portfolio standards and original interview prompts.</p><b>OPEN CAREER CENTER ↗</b></a><a href="certifications.html" class="resource-category-card"><span>06 / CREDENTIAL MAPS</span><h3>Certification Study Maps</h3><p>Connect learning to official external certification blueprints.</p><b>VIEW STUDY MAPS ↗</b></a></div>';
 target.insertAdjacentElement('afterend',section);
}
function init(){
 navigation();
 if(page==='home')initHomeLearningLinks();
 renderPlatformPage();
 refreshLearningPlatform();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();