(() => {
'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const page = document.body.dataset.page || 'home';
const store = {
  memory: {},
  get(key, fallback) { try { const v=localStorage.getItem(key); return v===null?fallback:JSON.parse(v); } catch(e) { return this.memory[key]===undefined?fallback:this.memory[key]; } },
  set(key, value) { this.memory[key]=value; try { localStorage.setItem(key,JSON.stringify(value)); } catch(e) {} }
};
const courses = [
 {id:'foundations',n:'01',name:'Cybersecurity Foundations',level:'BEGINNER',time:'3–4 HOURS',desc:'Understand risk, threats, identity, privacy and the everyday habits that make security practical.',url:'course-foundations.html',topics:[
  {id:'mindset',title:'Think in risk, not tools',text:['Cybersecurity is the practice of reducing the chance and impact of harm to systems, information and people. Tools are only useful after the problem is understood.','A threat is something that could cause harm. A vulnerability is a weakness that could be used. Risk combines likelihood and impact in a particular context.','Start with three questions: what matters, what could go wrong, and which control would reduce the risk most? Keep the answer proportional to the value of the asset.'],practice:'Choose one account you use regularly. Identify what would happen if it were taken over, then write down two controls that would reduce that risk.'},
  {id:'identity',title:'Protect identity and access',text:['Use a unique password for every important account. A reputable password manager can create and store long, random passwords so you do not have to reuse memorable ones.','Turn on multi-factor authentication, especially for email, financial accounts and cloud storage. Prefer passkeys or authenticator-based methods where available. Keep recovery codes somewhere separate and secure.','Never share one-time codes. A person asking for a login code is not automatically trustworthy, even when the request looks urgent.'],practice:'Review the recovery email and multi-factor settings on one important account. Do not share any codes or credentials during the exercise.'},
  {id:'devices',title:'Harden everyday devices',text:['Install operating-system and browser updates from their built-in update mechanisms. Updates often repair known security weaknesses.','Use a screen lock, device encryption where available, and a standard user account for routine work. Remove apps and browser extensions you no longer need.','Back up important files to a separate location and test that you can restore at least one file. A backup that has never been tested is an assumption, not a recovery plan.'],practice:'Check the update status and backup status of one device you own. Record the date of your last successful backup.'},
  {id:'response',title:'Respond calmly to incidents',text:['If you suspect an account compromise, use a trusted device to change the password, revoke unfamiliar sessions, review recovery details and enable multi-factor authentication.','Preserve useful evidence such as alert emails and timestamps. Avoid deleting logs or messages before you understand what happened.','For a work system, follow the organization’s incident process and notify the designated security contact. Do not investigate beyond your authority.'],practice:'Write a three-step response plan for a compromised personal email account. Keep it somewhere you can find without logging in.'}
 ],quiz:{q:'Which action most directly reduces the damage from password reuse?',opts:['Use one complicated password everywhere','Use a unique password for every account','Change every password on the same day'],correct:1,why:'Unique passwords prevent one breached service from automatically exposing other accounts.'}},
 {id:'linux',n:'02',name:'Linux for Security Beginners',level:'BEGINNER',time:'4–5 HOURS',desc:'Build command-line confidence with files, permissions, processes and basic system observation.',url:'course-linux.html',topics:[
  {id:'shell',title:'Understand the shell',text:['A shell reads commands and runs programs. A terminal is the interface window where you interact with a shell. Linux distributions may use Bash, Zsh or another shell.','Commands usually follow a pattern: a program name, options, and arguments. Read help output before running unfamiliar commands.','Start with harmless orientation commands: pwd shows your current directory, whoami shows the current account, and date displays the system date.'],practice:'Open a terminal on your own Linux machine and run pwd, whoami and date. Explain each result in your own words.'},
  {id:'files',title:'Navigate files and directories',text:['Linux represents files and directories in a hierarchical filesystem. An absolute path begins at /; a relative path is interpreted from your current directory.','Use ls to list files and cd to change directories. Use mkdir to create a practice folder and touch to create an empty file inside it.','Be careful with deletion and recursive options. Before changing or removing files, verify the current directory and the exact target.'],practice:'Create a folder named security-notes in your home directory and place an empty file named observations.txt inside it.'},
  {id:'permissions',title:'Read permissions',text:['Linux permissions describe what the owner, group and other users may read, write or execute. The familiar symbols are r, w and x.','The command ls -l displays permission information. chmod changes permissions; understand the target and effect before applying it.','Use the principle of least privilege: grant only the access needed. Avoid making sensitive files world-readable or using broad permission changes as a shortcut.'],practice:'Create a sample text file and inspect it with ls -l. Identify the owner, group and permission bits without changing system files.'},
  {id:'processes',title:'Observe processes and services',text:['A process is a running program with an identifier called a PID. Tools such as ps and top help you observe resource use and process activity.','Logs record events from applications and services. On systems using systemd, journalctl can display system journal entries; access may depend on permissions.','Do not terminate unfamiliar processes simply because the name looks unusual. Check ownership, parent process, package source and system context first.'],practice:'Use ps to list processes for your own account. Identify one process and look up which application started it.'}
 ],quiz:{q:'Which command prints the current working directory?',opts:['pwd','whoami','mkdir'],correct:0,why:'pwd means “print working directory” and shows the location of your current shell session.'}},
 {id:'networking',n:'03',name:'Networking Essentials',level:'BEGINNER',time:'4–5 HOURS',desc:'Learn how IP addresses, DNS, ports, protocols and encrypted web connections fit together.',url:'course-networking.html',topics:[
  {id:'addressing',title:'IP addresses and local networks',text:['An IP address identifies a network interface for communication using the Internet Protocol. IPv4 uses 32 bits; IPv6 uses 128 bits.','A private address is used within local networks and is not directly routable across the public internet. A router commonly connects a local network to an internet provider.','A subnet describes a range of addresses and is commonly written with CIDR notation, such as /24. The prefix length determines how many bits identify the network.'],practice:'Look at the network settings on a device you own. Identify whether its address is IPv4 or IPv6; do not publish your address.'},
  {id:'dns',title:'Understand DNS',text:['The Domain Name System translates human-readable names into records used by networked services. A DNS lookup can return address records, mail records and other information.','A resolver performs lookups on behalf of a client. Results may be cached, so a change can take time to appear everywhere.','A familiar brand name in a URL is not enough to prove a site is genuine. Read the hostname carefully and use known bookmarks for important services.'],practice:'Use a trusted DNS lookup tool or your operating system’s resolver for example.com. Record the record type and explain what an address record does.'},
  {id:'transport',title:'Ports and transport protocols',text:['TCP provides a reliable, ordered byte stream. UDP sends datagrams without the same built-in delivery guarantees. Applications choose a transport protocol to fit their needs.','A port helps a host direct incoming traffic to the correct application or service. Common examples include HTTPS on TCP port 443 and DNS on port 53, though configurations can vary.','A port number alone does not prove that a service is safe or unsafe. Context, configuration, exposure and patch status all matter.'],practice:'Draw a simple diagram showing a browser connecting to a web server through a router. Label the client, server, protocol and destination port.'},
  {id:'web',title:'HTTP, TLS and secure connections',text:['HTTP describes how clients and servers exchange requests and responses. HTTPS is HTTP carried inside a TLS-protected connection.','TLS helps protect confidentiality and integrity in transit and authenticates a server through its certificate chain. It does not guarantee that the website itself is honest or free of vulnerabilities.','Check the exact domain and browser security indicators. A lock icon means the connection is encrypted to that site; it is not a reputation rating.'],practice:'Open a trusted website and inspect its certificate information through your browser. Note the issued-to name and expiry date.'}
 ],quiz:{q:'What does HTTPS primarily add to HTTP?',opts:['A guarantee that the website is trustworthy','TLS protection for the connection','A guarantee that the server has no vulnerabilities'],correct:1,why:'HTTPS uses TLS to protect data in transit and authenticate the server identity represented by its certificate.'}},
 {id:'web',n:'04',name:'Web Security Fundamentals',level:'INTERMEDIATE',time:'5–6 HOURS',desc:'Study sessions, input handling, access control and secure design through defensive examples.',url:'course-web.html',topics:[
  {id:'architecture',title:'Map the web application',text:['A typical web application includes a browser, an application server, supporting services and a data store. Each boundary creates trust assumptions that should be documented.','Requests carry methods, paths, headers and sometimes a body. Servers should validate data on the server side, even when the browser already checks it.','Threat modeling makes assumptions visible. Identify assets, trust boundaries, entry points and plausible misuse before choosing controls.'],practice:'Sketch a fictional login flow. Mark the browser, application server, identity store and the trust boundaries between them.'},
  {id:'sessions',title:'Authentication and sessions',text:['Authentication establishes who a user is. Authorization decides what that authenticated user may do. These are related but different questions.','Session identifiers should be unpredictable and protected. Secure cookie attributes such as HttpOnly, Secure and an appropriate SameSite setting can reduce certain risks.','Use multi-factor authentication for sensitive access and design safe account recovery. Recovery paths are part of the security model, not an afterthought.'],practice:'Review the security settings of a demo application you own or a purpose-built training app. Identify where authentication ends and authorization begins.'},
  {id:'input',title:'Handle untrusted input',text:['Treat data from browsers, files, APIs and integrations as untrusted. Validate it against expected formats and encode it correctly for the context where it will be used.','Parameterized database queries separate data from SQL instructions. Context-aware output encoding helps prevent data from being interpreted as executable markup or script.','Do not rely on blacklists alone. Define what valid input looks like, reject unexpected states, and test both normal and boundary cases.'],practice:'In a local training app, compare a parameterized query example with unsafe string concatenation. Explain why separating query structure from data matters.'},
  {id:'access',title:'Authorization and secure defaults',text:['Access control should be enforced on the server for every protected action and object. Hiding a button in the browser is not an authorization control.','Use least privilege, deny by default, and re-check access when a user requests a resource. Test whether one user can access another user’s data in a dedicated lab only.','Keep dependencies current, remove debug endpoints from production and log security-relevant events without recording passwords or secrets.'],practice:'Create a small role matrix for a fictional application with visitor, member and administrator roles. Give each role only the permissions it needs.'}
 ],quiz:{q:'Where should access to a protected record be enforced?',opts:['Only by hiding the link in the browser','On the server for each protected request','Only when the user first signs in'],correct:1,why:'Authorization must be checked at the server for every protected action or object request.'}},
 {id:'forensics',n:'05',name:'Digital Forensics Basics',level:'INTERMEDIATE',time:'4–5 HOURS',desc:'Learn evidence integrity, hashing, timelines, logs and clear reporting without disturbing evidence.',url:'course-forensics.html',topics:[
  {id:'principles',title:'Preserve before analysis',text:['Digital evidence can be fragile. Opening files, changing settings or running tools against a live system may alter timestamps or other artifacts.','Follow a defined process: obtain authority, document the scene, preserve the original, work from a verified copy where possible, and record every action.','Chain of custody records who handled evidence, when, why and how it was transferred. Clear notes make later review possible.'],practice:'Design a one-page evidence intake form for a fictional USB drive. Include source, date, handler, condition and authorization.'},
  {id:'hashing',title:'Verify with hashes',text:['A cryptographic hash maps data to a fixed-length digest. SHA-256 is commonly used to check whether two byte sequences match.','A matching digest provides strong evidence that the compared data is unchanged, assuming the hash was computed correctly and the algorithm remains appropriate. A hash does not prove where a file came from.','Record the algorithm, tool version, date, source and output. Never treat a hash as a substitute for a signed chain of custody.'],practice:'Use the browser-based SHA-256 tool on a harmless sample phrase, then change one character and compare the outputs.'},
  {id:'timeline',title:'Build an event timeline',text:['A timeline places events in order so an investigator can understand what happened. Sources can include system logs, application records, file metadata and user-provided information.','Normalize timestamps to a common time zone and record the original time zone. Device clocks may drift and event sources may be incomplete.','Separate observed facts from interpretation. A timestamp can show when a system recorded an event; it does not automatically identify the person behind it.'],practice:'Create a fictional timeline with three events and include the source and confidence for each entry.'},
  {id:'reporting',title:'Write a defensible report',text:['A useful forensic report states the question, authority, scope, methods, evidence sources, limitations, observations and conclusions.','Use neutral language. Distinguish facts, assumptions and hypotheses. Explain uncertainty and avoid claiming more than the evidence supports.','Protect privacy by including only relevant information and handling reports through an approved secure channel.'],practice:'Write a short report summary for a fictional incident using only three verified observations and one clearly labeled limitation.'}
 ],quiz:{q:'What does a matching SHA-256 digest help establish?',opts:['Who created the file','That compared data is likely byte-for-byte unchanged','That the file is safe to open'],correct:1,why:'A matching cryptographic digest helps verify data integrity; it does not establish authorship or safety.'}},
 {id:'osint',n:'06',name:'OSINT & Digital Footprint',level:'INTERMEDIATE',time:'3–4 HOURS',desc:'Use lawful public information carefully, verify claims and protect people’s privacy.',url:'course-osint.html',topics:[
  {id:'scope',title:'Define an ethical boundary',text:['Open-source intelligence uses information that is publicly available or lawfully accessible. “Public” does not remove privacy expectations or make every use ethical.','Work only with a legitimate purpose and an appropriate scope. Avoid targeting private individuals, bypassing access controls, collecting sensitive identifiers or attempting to locate someone without consent.','Minimize collection. If a detail is not needed for the stated purpose, do not collect or retain it.'],practice:'Write a scope statement for reviewing the public-facing digital footprint of a fictional organization, not a private person.'},
  {id:'sources',title:'Evaluate sources',text:['Record where information came from, when it was observed and whether the source is primary or secondary. Search snippets and reposts can be misleading.','Prefer primary sources where possible, such as an organization’s own published documents or official records. Respect site terms, access restrictions and applicable law.','A public result can be stale, misattributed or taken out of context. Do not turn a single clue into a confident identity claim.'],practice:'Compare two public pages that describe the same fictional event. Record what each confirms and what remains unverified.'},
  {id:'verification',title:'Verify and corroborate',text:['Corroboration means checking a claim against independent evidence. Two websites copying the same original post are not independent sources.','Check dates, context, authorship and possible manipulation. Keep a record of alternative explanations and confidence levels.','Do not publish sensitive personal details merely because they can be found. Responsible reporting focuses on the relevant finding and its impact.'],practice:'Create a small evidence table with claim, source, date, corroboration and confidence for a fictional organization.'},
  {id:'report',title:'Reduce exposure responsibly',text:['A digital-footprint review should help an organization reduce unnecessary exposure. Focus on its own public assets, published contact routes and information it controls.','Recommend practical changes such as removing obsolete public documents, limiting excess metadata and publishing a clear security contact.','Provide findings privately to the owner. Avoid exposing personal data or turning a review into tracking or doxxing.'],practice:'Draft three privacy-preserving recommendations for a fictional small business website.'}
 ],quiz:{q:'Two sites repeat the same unverified claim. Is that independent corroboration?',opts:['Yes, because there are two URLs','No, they may share the same original source','Yes, if both use similar wording'],correct:1,why:'Independent corroboration requires evidence sources that do not simply repeat the same underlying claim.'}}
];
const allPages = [
 ['Home','index.html','Platform overview'],
 ['Academy','academy.html','Six cybersecurity learning paths'],
 ['Security Checkup','checkup.html','Private personal security baseline'],
 ['Practice Labs','labs.html','Safe simulated exercises'],
 ['Tools','tools.html','URL anatomy and SHA-256 utility'],
 ['Research','research.html','Defensive field notes'],
 ['Services','services.html','Authorized security services'],
 ['About','about.html','Mission and founder'],
 ['Trust','trust.html','Privacy and responsible disclosure'],
 ['Contact','contact.html','Contact and project enquiries']
];
const nav = [['HOME','index.html','home'],['ACADEMY','academy.html','academy'],['CHECKUP','checkup.html','checkup'],['LABS','labs.html','labs'],['TOOLS','tools.html','tools'],['RESEARCH','research.html','research'],['SERVICES','services.html','services'],['ABOUT','about.html','about']];
function readCourseProgress(){return store.get('zl-learning-v2',{});}
function countCourseProgress(id){const state=readCourseProgress();return Array.isArray(state[id])?state[id].length:0;}
function brand(){return '<a class="brand" href="index.html" aria-label="ZERO LABS home"><span class="brand-mark">Z</span><span class="brand-word">ZERO LABS<small>INDEPENDENT SECURITY OFFICE</small></span></a>';}
function link(href,label,cls){return '<a class="'+(cls||'')+'" href="'+href+'">'+label+'</a>';}
function hero(label,title,lead,aside,actions){return '<section class="hero"><div class="hero-copy"><div class="eyebrow">'+label+'</div><h1>'+title.replace(/\n/g,'<br>')+'</h1><p class="hero-lead">'+lead+'</p><div class="hero-ctas">'+actions+'</div></div><aside class="hero-aside">'+aside+'<span class="hero-index">ZERO LABS / FIELD OFFICE — PAKISTAN<br>INDEPENDENT · EDUCATION · RESEARCH</span></aside><div class="hero-visual" aria-hidden="true"><svg viewBox="0 0 420 420" fill="none"><circle cx="210" cy="210" r="166" stroke="#2649d8" stroke-opacity=".28"/><circle cx="210" cy="210" r="126" stroke="#2649d8" stroke-opacity=".35" stroke-dasharray="3 8"/><circle cx="210" cy="210" r="82" stroke="#2649d8" stroke-opacity=".18"/><path d="M210 18V402M18 210H402" stroke="#2649d8" stroke-opacity=".18"/><path d="M75 90L345 330M345 90L75 330" stroke="#2649d8" stroke-opacity=".12"/><circle cx="210" cy="210" r="42" fill="#2649d8"/><path d="M188 210L203 225L235 191" stroke="#d7f16a" stroke-width="8" stroke-linecap="square"/><circle class="signal-dot" cx="210" cy="44" r="7"/><circle class="signal-dot" cx="350" cy="210" r="7"/><circle class="signal-dot" cx="110" cy="327" r="7"/></svg></div><div class="hero-bottom"><span>THINK IN SYSTEMS. DEFEND WITH INTENTION.</span><span>SCROLL TO EXPLORE ↓</span></div></section>';}
function pageHero(label,title,lead,aside){return '<section class="page-hero"><div><div class="eyebrow">'+label+'</div><h1>'+title.replace(/\n/g,'<br>')+'</h1><p>'+lead+'</p></div><aside class="page-hero-aside">'+aside+'</aside></section>';}
function sectionHead(kicker,title,desc){return '<div class="section-head"><div><div class="eyebrow">'+kicker+'</div><h2>'+title.replace(/\n/g,'<br>')+'</h2></div><p>'+desc+'</p></div>';}
function courseCard(c){const n=countCourseProgress(c.id),pct=Math.round(n/c.topics.length*100);return '<a class="card reveal" href="'+c.url+'"><span class="tag">TRACK '+c.n+' / '+c.level+'</span><h3>'+c.name+'</h3><p>'+c.desc+'</p><div class="progress-track"><div class="progress-fill" style="width:'+pct+'%"></div></div><div class="progress-meta"><span>'+n+'/'+c.topics.length+' LESSONS COMPLETE</span><span>'+c.time+'</span></div><span class="more">'+(pct===100?'REVISIT TRACK':'OPEN LEARNING PATH')+' ↗</span></a>';}
function homePage(){
 const preview=courses.slice(0,3).map(courseCard).join('');
 return hero('ZERO LABS / INDEPENDENT SECURITY OFFICE','SECURITY<br>WITHOUT THE<br><em>NOISE.</em>','Cybersecurity is more than tools and terminal windows. ZERO LABS makes security easier to understand through practical learning, responsible research and clear defensive thinking.','A focused independent initiative for curious minds, developers and organizations that value clarity over hype.',link('academy.html','EXPLORE THE ACADEMY ↗','button')+link('checkup.html','RUN A SECURITY CHECKUP','button-outline'))+
 '<section class="section">'+sectionHead('01 / THE ZERO APPROACH','LESS NOISE.<br>MORE SIGNAL.','A deliberately focused platform: learn the foundations, practice safely, understand your exposure and make better security decisions.')+'<div class="grid"><a class="card reveal" href="academy.html"><span class="tag">01 / LEARN</span><h3>Build real understanding.</h3><p>Structured beginner-to-intermediate learning paths with plain-language lessons and knowledge checks.</p><span class="more">EXPLORE ACADEMY ↗</span></a><a class="card reveal" href="labs.html"><span class="tag">02 / PRACTICE</span><h3>Learn by doing — safely.</h3><p>Short browser-based scenarios that teach decision-making without touching real systems.</p><span class="more">ENTER THE LABS ↗</span></a><a class="card reveal" href="checkup.html"><span class="tag">03 / IMPROVE</span><h3>See what to strengthen.</h3><p>A privacy-first personal security checklist. Your selections stay in this browser.</p><span class="more">START YOUR CHECKUP ↗</span></a></div></section>'+
 '<div class="statrow"><div class="stat"><b>LOCAL</b><span>LEARNING PROGRESS / STORED ON THIS DEVICE</span></div><div class="stat"><b>PRIVATE</b><span>CHECKUP ANSWERS / NOT SENT TO ZERO LABS</span></div><div class="stat"><b>OFFLINE</b><span>CORE PAGES / AVAILABLE AFTER CACHING ON SUPPORTED BROWSERS</span></div></div>'+
 '<section class="section">'+sectionHead('02 / LEARNING SYSTEM','START WITH<br>THE FUNDAMENTALS.','Six learning tracks. Clear topics. Practical exercises. Sign in to access lessons, knowledge checks and your learning workspace.')+'<div class="grid">'+preview+'</div><p style="margin-top:22px">'+link('academy.html','VIEW ALL SIX LEARNING TRACKS ↗','button-outline')+'</p></section>'+
 '<section class="feature-band"><div class="eyebrow">ZERO SIGNAL / PRIVATE BY DESIGN</div><h2>YOUR NEXT STEP<br>SHOULD BE CLEAR.</h2><p>Run the ZERO LABS Security Baseline. Review everyday safeguards, mark what you already have in place and get a simple list of what to improve next. It is a learning checklist, not a certification or a formal security assessment.</p>'+link('checkup.html','START THE 3-MINUTE CHECKUP ↗','button')+'</section>'+
 '<section class="section">'+sectionHead('03 / SERVICES','THOUGHTFUL SECURITY.<br>DEFINED SCOPE.','For organizations and creators seeking practical security guidance. Every engagement starts with ownership, authorization, scope and a clear deliverable.')+'<div class="grid two"><a class="card reveal" href="services.html"><span class="tag">FOR ORGANIZATIONS</span><h3>Review the things that matter.</h3><p>Explore application, network and security-posture review options, subject to written authorization and capability fit.</p><span class="more">VIEW SERVICE APPROACH ↗</span></a><a class="card reveal" href="contact.html"><span class="tag">START A CONVERSATION</span><h3>Bring a clear question.</h3><p>Tell us what you want to learn or protect. We will start with context, boundaries and the right next step.</p><span class="more">CONTACT ZERO LABS ↗</span></a></div></section>'+
 '<div class="notice"><strong>ETHICS IS THE BASELINE.</strong> All security testing must be limited to systems you own or have explicit written permission to assess. ZERO LABS does not provide unauthorized access, covert tracking, subscriber lookups or private-data services.</div>';
}
function academyPage(){
 return pageHero('THE ACADEMY / LEARN WITH INTENTION','BUILD YOUR<br>SECURITY THINKING.','A structured learning library for people starting from zero and growing practical cybersecurity knowledge. Lessons are self-paced and designed to be approachable.','SIX LEARNING TRACKS<br>BEGINNER → INTERMEDIATE<br>MEMBER ACCESS REQUIRED')+
 '<section class="section">'+sectionHead('COURSE LIBRARY / 06 TRACKS','CHOOSE YOUR<br>STARTING POINT.','Explore all six learning tracks. Sign in or create an account to open lessons, complete knowledge checks and access your learning workspace.')+'<div class="grid">'+courses.map(courseCard).join('')+'</div></section>'+
 '<div class="notice">Learning estimates are approximate. Course pages provide introductory educational content, not professional certification or a guarantee of job readiness.</div>';
}
function courseAccessGate(){
 return pageHero('THE ACADEMY / MEMBER ACCESS','YOUR LEARNING<br>STARTS HERE.','ZERO LABS Academy lessons, quizzes and learning progress are available to signed-in members. Create an account or sign in to continue.','MEMBER ACCESS REQUIRED<br>EMAIL CONFIRMATION MAY APPLY<br>SECURE ACCOUNT SESSION')+
 '<section class="section"><div class="contact-layout"><div><div class="eyebrow">ZERO LABS / ACADEMY ACCESS</div><h2 class="page-title" style="font-size:clamp(34px,4.5vw,54px);margin:12px 0 18px">SIGN IN TO<br>CONTINUE LEARNING.</h2><p class="hero-lead">Your account lets you access course lessons, knowledge checks and your learning workspace.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div><p class="form-note" style="margin-top:20px">Already registered? Sign in with your confirmed email address. Never share your password or verification codes.</p></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>LEARN WITH AN ACCOUNT.</h3><p>Access is checked when this page loads and when your authentication session changes. Sign out to close access.</p><div class="notice">For your protection, use a unique password and keep your email account secured with multi-factor authentication.</div></aside></div></section>';
}
function coursePage(){
 const filename=location.pathname.split('/').pop();
 const c=courses.find(x=>x.url===filename)||courses[0];
 const complete=readCourseProgress();
 const done=Array.isArray(complete[c.id])?complete[c.id]:[];
 const lessons=c.topics.map((t,i)=>{
  const isDone=done.includes(t.id);
  return '<details class="lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+t.title+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+t.text.map(x=>'<p>'+x+'</p>').join('')+'<div class="notice"><strong>PRACTICE / </strong>'+t.practice+'</div><div class="lesson-actions"><button class="button '+(isDone?'button-outline':'')+'" data-lesson="'+t.id+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const pct=Math.round(done.length/c.topics.length*100);
 return pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),'A practical learning path with short lessons, clear explanations and exercises you can complete in your own time.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+c.topics.length+' LESSONS')+
 '<section class="section">'+sectionHead('YOUR LEARNING PROGRESS','KEEP MOVING<br>FORWARD.','Mark each lesson complete as you work through it. Your progress is stored locally in this browser.')+'<div class="progress-track"><div class="progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><div class="progress-meta"><span id="course-progress-count">'+done.length+' OF '+c.topics.length+' LESSONS COMPLETE</span><span id="course-progress-pct">'+pct+'%</span></div><div class="path-list" style="margin-top:28px">'+lessons+'</div><div class="quiz" data-quiz><div class="eyebrow">KNOWLEDGE CHECK / TRACK '+c.n+'</div><h3>'+c.quiz.q+'</h3><div class="quiz-options">'+c.quiz.opts.map((o,i)=>'<button type="button" data-quiz-choice="'+i+'" aria-pressed="false">'+o+'</button>').join('')+'</div><div class="feedback" aria-live="polite" data-quiz-feedback></div></div><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
}
function checkupPage(){
 const items=[
  ['mfa','Multi-factor authentication','Important accounts such as email, banking and cloud storage use MFA or passkeys.','Enable MFA on your primary email account first.'],
  ['unique','Unique passwords','You do not reuse passwords between important accounts; a password manager helps.','Start with email and financial accounts. Replace reused passwords with unique ones.'],
  ['updates','Automatic updates','Your operating system, browser and everyday apps receive security updates.','Turn on automatic updates and restart when updates require it.'],
  ['backup','Recoverable backups','Important files have a separate backup, and you have tested restoring a file.','Create a backup on a separate device or trusted cloud service, then test recovery.'],
  ['recovery','Account recovery','Recovery email addresses, phone numbers and recovery codes are current and protected.','Review recovery settings and store recovery codes securely offline.'],
  ['device','Device protection','Your devices use a screen lock, encryption where available and a standard user account for daily work.','Set a strong screen lock and review device encryption settings.'],
  ['phishing','Phishing awareness','You check the exact sender and domain, avoid unexpected attachments and never share login codes.','Pause before responding to urgent requests. Open important services from a bookmark.'],
  ['privacy','Privacy and app access','You review app permissions and remove browser extensions or apps you no longer need.','Audit location, camera, microphone and browser-extension permissions.']
 ];
 return pageHero('ZERO SIGNAL / PRIVATE SELF-CHECK','MAKE YOUR<br>BASELINE VISIBLE.','A practical personal security checkup. Review eight everyday safeguards, mark what is already in place and leave with a clear next step.','ABOUT 3 MINUTES<br>NO ACCOUNT REQUIRED<br>PROGRESS STAYS IN THIS BROWSER')+
 '<section class="section"><div class="contact-layout"><div><div class="eyebrow">YOUR PERSONAL CHECKLIST</div><h2 class="page-title" style="font-size:clamp(34px,4.5vw,54px);margin:12px 0 26px">SMALL CONTROLS.<br>STRONGER HABITS.</h2><div class="check-list">'+items.map(x=>'<label class="check-item" data-check-row="'+x[0]+'"><input type="checkbox" data-check="'+x[0]+'"><span><strong>'+x[1]+'</strong><small>'+x[2]+'</small></span></label>').join('')+'</div><p class="form-note" style="margin-top:16px">Your answers are stored in local browser storage on this device. They are not sent to ZERO LABS. Do not enter passwords, account details or personal identifiers.</p><button type="button" class="button-outline" id="reset-checkup">RESET MY CHECKLIST</button></div><aside class="check-dashboard"><div class="eyebrow">ZERO SIGNAL / YOUR SUMMARY</div><strong id="check-count">0 / 8</strong><p id="check-summary">Start by reviewing the safeguards. Mark each item that is already in place.</p><div class="progress-track"><div class="progress-fill" id="check-progress" style="width:0%"></div></div><div class="progress-meta" style="color:#aeb8c6"><span id="check-progress-label">0% REVIEWED</span><span>8 ITEMS</span></div><div id="check-next" style="margin-top:22px;font-size:11px;line-height:1.8;color:#d2d9e3">Your next suggested action will appear here.</div></aside></div></section><div class="notice"><strong>IMPORTANT:</strong> This is an educational checklist, not a vulnerability scan, professional audit, risk score, certification or guarantee of security. A checked item means you marked a control as present; it has not been independently verified.</div>';
}
function labsPage(){
 const labs=[
  ['01 / PHISHING TRIAGE','The urgent message','A message says your account will be closed in ten minutes and asks you to open an unfamiliar link. What is the safest first move?',['Open it quickly before the deadline','Visit the service using a known bookmark and check alerts there','Reply with your login code'],1,'Urgency is a common pressure tactic. Use a known route to the service and never share authentication codes.'],
  ['02 / ACCESS CONTROL','The missing permission check','A web app hides the administrator button from ordinary users, but the server accepts the same request from anyone. What is missing?',['Server-side authorization','A darker button style','A longer page title'],0,'Hiding interface elements is not access control. The server must verify authorization for each protected action.'],
  ['03 / INCIDENT RESPONSE','A suspicious sign-in','You see an unfamiliar sign-in alert for your own account. Which response is most sensible?',['Delete the alert','Use a trusted device to secure the account and review active sessions','Post the alert publicly with account details'],1,'Secure the account through a trusted route, revoke unfamiliar sessions and preserve the alert as evidence.'],
  ['04 / EVIDENCE HANDLING','The unknown USB drive','You are asked to inspect a device you do not own and have no written authorization for. What should you do?',['Plug it in immediately','Copy everything before asking','Pause and obtain authority and scope first'],2,'Authority and scope come before evidence handling or technical analysis.']
 ];
 return pageHero('THE PRACTICE FLOOR / SAFE SIMULATIONS','LEARN TO<br>MAKE THE CALL.','Short decision exercises built around everyday defensive situations. These browser-only simulations do not connect to websites, networks, devices or accounts.','LOCAL INTERACTIONS ONLY<br>NO SCANNING OR TARGET INPUT<br>LEARN THE REASON, NOT JUST THE ANSWER')+
 '<section class="section">'+sectionHead('SCENARIO SERIES / 04 EXERCISES','PRACTICE GOOD<br>JUDGEMENT.','Choose an answer to each scenario. The explanation appears immediately so you can understand the principle behind the decision.')+'<div class="grid two">'+labs.map((x,i)=>'<article class="tool reveal"><div class="eyebrow">'+x[0]+'</div><h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="quiz-options">'+x[3].map((o,j)=>'<button type="button" data-lab="'+i+'" data-choice="'+j+'">'+o+'</button>').join('')+'</div><div class="feedback" data-lab-feedback="'+i+'" aria-live="polite"></div></article>').join('')+'</div></section><div class="notice">Use deliberately vulnerable training applications and systems you own or are explicitly authorized to test for any hands-on technical work. These scenarios are not a substitute for a supervised lab environment.</div>';
}
function toolsPage(){
 return pageHero('THE TOOLBENCH / BROWSER-BASED UTILITIES','SMALL TOOLS.<br>USEFUL SIGNAL.','A compact set of utilities for learning how web addresses and cryptographic file-integrity checks work. Your input is processed in this browser only.','NO ACCOUNT<br>NO SERVER SUBMISSION<br>NO LIVE TARGET SCANNING')+
 '<section class="section"><div class="grid two"><article class="tool"><div class="eyebrow">TOOL 01 / URL ANATOMY</div><h3>Read a web address.</h3><p>Break a sample HTTP or HTTPS URL into its parts. This tool does not visit the address or decide whether a site is trustworthy.</p><label for="url-input">SAMPLE URL</label><input id="url-input" value="https://portal.example.com:443/account?tab=security#devices" autocomplete="off" spellcheck="false"><button class="button" id="parse-url">ANALYZE URL ↗</button><div class="tool-output" id="url-output" aria-live="polite">URL components will appear here.</div></article><article class="tool"><div class="eyebrow">TOOL 02 / SHA-256</div><h3>Verify sample text.</h3><p>Generate a SHA-256 digest for harmless sample text to understand integrity checks. Do not enter passwords, secrets or private information. Hashing is not password protection.</p><label for="hash-input">SAMPLE TEXT</label><textarea id="hash-input" rows="4" placeholder="Type a harmless sample sentence…"></textarea><button class="button" id="make-hash">GENERATE SHA-256 ↗</button><div class="tool-output" id="hash-output" aria-live="polite">Digest will appear here when supported by your browser.</div><button class="button-outline" id="copy-hash" type="button" style="margin-top:10px">COPY DIGEST</button></article><article class="tool"><div class="eyebrow">REFERENCE / SECURITY HEADERS</div><h3>Browser defence, explained.</h3><p><strong>Content-Security-Policy</strong><br>Restricts which sources a page may load and execute.</p><p><strong>Strict-Transport-Security</strong><br>Signals browsers to use HTTPS for a site for a defined period.</p><p><strong>X-Content-Type-Options</strong><br>Helps prevent browsers from interpreting a response as a different content type.</p><p><strong>Referrer-Policy</strong><br>Controls how much referrer information is shared with other sites.</p></article><article class="tool"><div class="eyebrow">REFERENCE / RESPONSE CHECKLIST</div><h3>Before you investigate.</h3><p>Confirm system ownership or written authorization, define targets and exclusions, agree on timing and emergency contacts, identify data-handling limits, and document the reporting path.</p>'+link('trust.html','READ THE ZERO LABS TRUST POLICY ↗','button-outline')+'</article></div></section>';
}
function researchPage(){
 const notes=[
  ['FIELD NOTE 001 / ACCOUNT SECURITY','Why email is a high-value account','Email often controls password resets for other services. Protect it with a unique password, MFA or a passkey, secure recovery options and regular session reviews.'],
  ['FIELD NOTE 002 / WEB DEFENCE','A practical introduction to secure headers','Security headers help browsers enforce defensive policies. They should be deployed with an understanding of the application, tested for compatibility and reviewed alongside application-level controls.'],
  ['FIELD NOTE 003 / INCIDENT READINESS','Backups are only useful when restores work','Keep backups separate from the primary device, protect them from unauthorized modification and test restoration. Define what needs to be recovered and how quickly.'],
  ['FIELD NOTE 004 / PRIVACY','Public information still deserves careful handling','A responsible review collects only what is needed for a legitimate purpose, checks source quality and avoids exposing private individuals or sensitive identifiers.'],
  ['FIELD NOTE 005 / DEVELOPMENT','Treat every input as untrusted','Validate input on the server, encode output for its context, use parameterized queries and enforce authorization on every protected action.']
 ];
 return pageHero('THE RESEARCH DESK / FIELD NOTES','CURIOSITY WITH<br>RESPONSIBILITY.','Short defensive explainers and research notes designed to make security concepts easier to understand and apply.','PRACTICAL DEFENCE<br>PLAIN-LANGUAGE NOTES<br>NO HYPE · NO UNSUPPORTED CLAIMS')+
 '<section class="section">'+sectionHead('FIELD NOTES / ZERO LABS JOURNAL','IDEAS INTO<br>UNDERSTANDING.','A growing reference library. Each note is educational and should be adapted to the system, threat model and applicable policy in question.')+'<div class="grid two">'+notes.map((n,i)=>'<article class="card reveal"><span class="tag">'+n[0]+'</span><h3>'+n[1]+'</h3><p>'+n[2]+'</p><span class="more">DEFENSIVE REFERENCE / 0'+(i+1)+'</span></article>').join('')+'</div></section><section class="section">'+sectionHead('RESEARCH STANDARD','EVIDENCE OVER<br>ASSUMPTION.','Good research states what was observed, where it came from, what remains unknown and how confident the conclusion should be.')+'<section class="section"><div class="section-head"><div><div class="eyebrow">REFERENCE SHELF / PRIMARY SOURCES</div><h2>LEARN FROM THE<br>DOCUMENTATION.</h2></div><p>Use these external references to deepen your understanding. ZERO LABS links to the source material and does not claim ownership or endorsement.</p></div><div class="grid two"><a class="card" href="https://top10.owasp.org/2025/" target="_blank" rel="noopener noreferrer"><span class="tag">APPLICATION SECURITY / 2025</span><h3>OWASP Top 10:2025</h3><p>The current OWASP awareness document for major web application security risks. A useful starting point for developers, not a complete testing standard.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer"><span class="tag">RISK MANAGEMENT / CSF 2.0</span><h3>NIST Cybersecurity Framework</h3><p>NIST guidance to help organizations understand, assess, prioritize and communicate cybersecurity risk.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://developer.mozilla.org/en-US/docs/Web/Security" target="_blank" rel="noopener noreferrer"><span class="tag">WEB DEVELOPMENT / MDN</span><h3>MDN Web Security</h3><p>Developer-oriented explanations of web attacks, defenses, threat modeling and authentication.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer"><span class="tag">DIGITAL FORENSICS / FOUNDATIONAL</span><h3>NIST SP 800-86</h3><p>A foundational guide to integrating forensic techniques into incident response, published in 2006. Check current organizational policy and applicable law before applying it.</p><span class="more">OPEN NIST PUBLICATION ↗</span></a><a class="card" href="https://docs.kernel.org/" target="_blank" rel="noopener noreferrer"><span class="tag">LINUX / OFFICIAL DOCUMENTATION</span><h3>Linux Kernel Documentation</h3><p>Technical documentation for Linux kernel behavior, subsystems and development. Best suited to readers ready for deeper technical material.</p><span class="more">OPEN DOCUMENTATION ↗</span></a></div></section><section class="section"><div class="section-head"><div><div class="eyebrow">RESEARCH STANDARD</div><h2>EVIDENCE OVER<br>ASSUMPTION.</h2></div><p>Good research states what was observed, where it came from, what remains unknown and how confident the conclusion should be.</p></div><div class="notice">ZERO LABS research content is educational, not a substitute for legal advice, a formal audit, incident-response retainer or vendor-specific security documentation. Verify operational details against the relevant product documentation before making changes.</div></section>';
}
function servicesPage(){
 const items=[
  ['APPLICATION SECURITY REVIEW','A scoped review of a web application or API, focused on architecture, access control, input handling and defensive configuration.'],
  ['AUTHORIZED SECURITY TESTING','Controlled testing only when the system owner has provided written authorization, defined targets, exclusions and a testing window.'],
  ['NETWORK SECURITY REVIEW','A structured discussion and review of network architecture, segmentation, exposed services and access-control practices.'],
  ['DIGITAL EXPOSURE REVIEW','A privacy-aware review of an organization’s own public-facing information and digital footprint, without targeting private individuals.'],
  ['SECURITY POSTURE REVIEW','A practical review of selected policies, configurations and controls, with prioritized recommendations and stated limitations.'],
  ['SECURITY AWARENESS & EDUCATION','Beginner-friendly workshops and learning sessions on digital safety, secure habits and foundational cybersecurity concepts.']
 ];
 return pageHero('SERVICES / PROFESSIONAL ENQUIRIES','CLARITY BEFORE<br>COMPLEXITY.','Security support should begin with the business problem, ownership and boundaries — not a list of tools. Explore the types of work ZERO LABS is open to discussing.','EVERY ENGAGEMENT REQUIRES<br>WRITTEN AUTHORIZATION<br>SCOPE · TIMING · DELIVERABLES')+
 '<section class="section">'+sectionHead('CAPABILITY AREAS / 06','DEFINE THE<br>RIGHT REVIEW.','An initial conversation establishes whether the request is appropriate, authorized and within available capability. No service is implied to be active until agreed in writing.')+'<div class="grid">'+items.map((x,i)=>'<article class="card reveal"><span class="tag">SERVICE / 0'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p><span class="more">SCOPE-LED · AUTHORIZATION FIRST</span></article>').join('')+'</div></section><section class="section">'+sectionHead('HOW WE START','A RESPONSIBLE<br>PROCESS.','A clear process protects the system owner, the people whose data may be involved and the quality of the final recommendations.')+'<div class="path-list"><div class="path"><span class="num">01</span><div><h3>Context and ownership</h3><p>Understand the organization, assets, business objective and the person authorized to approve work.</p></div><span class="pill">DISCOVERY</span></div><div class="path"><span class="num">02</span><div><h3>Written scope and rules</h3><p>Document targets, exclusions, permitted techniques, schedule, emergency contacts and data-handling expectations.</p></div><span class="pill">AGREEMENT</span></div><div class="path"><span class="num">03</span><div><h3>Assessment and evidence</h3><p>Work only within the agreed boundaries, record evidence and stop if unexpected risk or scope ambiguity appears.</p></div><span class="pill">CONTROLLED WORK</span></div><div class="path"><span class="num">04</span><div><h3>Clear reporting</h3><p>Explain observations, impact, limitations and practical remediation priorities.</p></div><span class="pill">DELIVERABLE</span></div></div><p style="margin-top:24px">'+link('contact.html','DISCUSS A PROJECT ↗','button')+'</p></section>';
}
function aboutPage(){
 return pageHero('ABOUT ZERO LABS / INDEPENDENT BY DESIGN','ZERO IS A<br>STARTING POINT.','ZERO LABS is an independent cybersecurity education and research initiative founded by M. Yousaf Zia. Its purpose is to make security more understandable, practical and responsible.','FOUNDED BY<br>M. YOUSAF ZIA<br>INDEPENDENT INITIATIVE')+
 '<section class="section">'+sectionHead('THE IDEA','MAKE SECURITY<br>MORE HUMAN.','Cybersecurity can feel inaccessible when it is presented only through jargon, tools and fear. ZERO LABS takes a different route: clear explanations, safe practice and decisions grounded in context.')+'<div class="grid two"><article class="card"><span class="tag">01 / PRINCIPLE</span><h3>Clarity over complexity.</h3><p>Explain the problem before recommending a tool. Use plain language and show the limits of each conclusion.</p></article><article class="card"><span class="tag">02 / PRINCIPLE</span><h3>Permission before testing.</h3><p>Respect ownership, scope, privacy and the people affected by security work.</p></article><article class="card"><span class="tag">03 / PRINCIPLE</span><h3>Evidence over hype.</h3><p>Separate what has been observed from what is assumed. Avoid exaggerated capabilities and unsupported claims.</p></article><article class="card"><span class="tag">04 / PRINCIPLE</span><h3>Progress from zero.</h3><p>Make learning approachable through structured lessons, practice and steady improvement.</p></article></div></section><section class="section">'+sectionHead('FOUNDER','BUILT WITH<br>INTENTION.','ZERO LABS is founded by M. Yousaf Zia. The initiative is presented transparently as an independent project, not as a large firm, certification body or established team.')+'<div class="feature-band"><div class="eyebrow">FOUNDER / ZERO LABS</div><h2>M. YOUSAF ZIA</h2><p>Founder of ZERO LABS — an independent initiative focused on cybersecurity learning, responsible research and authorized security work.</p>'+link('contact.html','CONTACT ZERO LABS ↗','button')+'</div></section>';
}
function trustPage(){
 const items=[
  ['Authorization','We do not test systems without explicit written permission from the owner and a defined scope. Public accessibility is not permission.'],
  ['Privacy and minimization','Do not send passwords, one-time codes, government identifiers, private records or customer data through public forms or chat. Collect only what is necessary for a legitimate task.'],
  ['Responsible disclosure','For a suspected issue in a ZERO LABS-owned property, send a concise report to the published email. Include a safe summary and impact. Do not access, alter, download or retain other people’s data.'],
  ['Website operation','This is a static GitHub Pages website. It has no user accounts, payment processing, server-side contact form or security scanner. Contact links open third-party email or WhatsApp services.'],
  ['Local browser features','Course progress and the self-checklist may be saved in local browser storage on your device. Tool inputs are processed in the browser and are not submitted to ZERO LABS by these utilities.'],
  ['Limitations','Educational content and tools are not a formal audit, certification, legal opinion, monitoring service or guarantee of security. Findings and recommendations must be validated for the real environment.']
 ];
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('OUR OPERATING STANDARD','NO SHORTCUTS<br>WITH TRUST.','Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.')+'<div class="grid two">'+items.map((x,i)=>'<article class="card reveal"><span class="tag">POLICY / 0'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div></section><section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few important details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>Is my checkup or course progress sent to ZERO LABS?</summary><p>No. Those features use local browser storage on your device. Clearing browser data may remove the saved progress.</p></details><details><summary>Can I receive a certificate or create a student account?</summary><p>Not currently. The academy is a static self-paced learning library without accounts, payments or certificates.</p></details><details><summary>How do I request a security assessment?</summary><p>Contact ZERO LABS with your organization, ownership context and objectives. Work can only proceed after suitability, written authorization and scope are agreed.</p></details></div></section>';
}
function contactPage(){
 return pageHero('CONTACT / START WITH A CLEAR QUESTION','LET’S TALK<br>ABOUT SECURITY.','For learning enquiries, research discussions or a possible authorized security review, send a short brief. Please do not include credentials or sensitive personal information.','GENERAL ENQUIRIES<br>zerolabs.sec@gmail.com<br><br>FOUNDER / DIRECT<br>myousaf4qwer@gmail.com<br><br>WHATSAPP<br>+92 342 655 8342')+
 '<section class="section"><div class="contact-layout"><form class="form-panel" id="contact-form"><div class="eyebrow">PROJECT BRIEF / EMAIL DRAFT</div><h2 style="font-size:34px;letter-spacing:-.06em;margin:12px 0">WHAT ARE YOU<br>WORKING ON?</h2><p class="muted" style="font-size:12px;line-height:1.8">This form prepares an email in your email application. It does not submit or store your message on this website.</p><div class="form-grid"><div class="form-field"><label for="contact-name">YOUR NAME / ORGANIZATION</label><input class="form-control" id="contact-name" name="name" maxlength="100" placeholder="Name or organization"></div><div class="form-field"><label for="contact-type">ENQUIRY TYPE</label><select class="form-control" id="contact-type" name="type"><option>General enquiry</option><option>Cybersecurity learning</option><option>Authorized security review</option><option>Research discussion</option><option>Responsible disclosure</option></select></div><div class="form-field full"><label for="contact-subject">SUBJECT</label><input class="form-control" id="contact-subject" name="subject" maxlength="120" placeholder="A short subject"></div><div class="form-field full"><label for="contact-message">BRIEF DESCRIPTION</label><textarea class="form-control" id="contact-message" name="message" maxlength="3000" placeholder="Describe your goal, ownership context and what kind of help you are seeking. Do not include passwords or private data."></textarea></div></div><p class="form-note">By continuing, your email application will open with the details you entered. Review the draft before sending.</p><button class="button" type="submit">PREPARE EMAIL ↗</button><div class="feedback" id="contact-feedback" aria-live="polite"></div></form><aside class="tool"><div class="eyebrow">DIRECT CONTACT</div><h3>Choose your channel.</h3><p>For the quickest route, use the direct contact options below. Keep the first message brief and avoid sensitive information.</p><p><strong>General enquiries</strong><br><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a></p><p><strong>Founder / direct contact</strong><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a></p><p><strong>WhatsApp</strong><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></p><div class="notice">For security work, be ready to confirm ownership or written authorization, target scope, exclusions and the expected outcome. No testing starts from an informal message.</div></aside></div></section>';
}
function contentForPage(){
 if(page==='home')return homePage();
 if(page==='academy'||page==='courses')return academyPage();
 if(page==='course')return courseAccessGate();
 if(page==='checkup')return checkupPage();
 if(page==='labs')return labsPage();
 if(page==='tools')return toolsPage();
 if(page==='research')return researchPage();
 if(page==='services')return servicesPage();
 if(page==='about')return aboutPage();
 if(page==='trust')return trustPage();
 if(page==='contact')return contactPage();
 return homePage();
}
function footer(){
 return '<footer class="footer"><div class="footer-grid"><div>'+brand()+'<p style="max-width:260px;margin-top:20px">Think in systems. Defend with intention.<br>Independent cybersecurity education and research.</p></div><div><h4>EXPLORE</h4><div class="footer-links"><a href="academy.html">Academy</a><a href="checkup.html">Security Checkup</a><a href="labs.html">Practice Labs</a><a href="tools.html">Tools</a><a href="research.html">Research Desk</a></div></div><div><h4>ZERO LABS</h4><div class="footer-links"><a href="services.html">Services</a><a href="about.html">About the initiative</a><a href="trust.html">Trust & Privacy</a><a href="contact.html">Contact</a></div></div><div><h4>DIRECT CONTACT</h4><div class="footer-contact"><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></div><p>FOUNDED BY<br><strong>M. YOUSAF ZIA</strong></p></div></div><div class="footer-bottom"><span>© '+new Date().getFullYear()+' ZERO LABS</span><span>EDUCATION · RESEARCH · SECURITY</span><span>BUILT WITH INTENTION.</span></div></footer>';
}
function shell(){
 const navHTML=nav.map(x=>'<a href="'+x[1]+'" '+(page===x[2]?'class="active" aria-current="page"':'')+'>'+x[0]+'</a>').join('');
 $('#app').innerHTML='<div class="site-ambient" aria-hidden="true"><span class="ambient-orb blue"></span><span class="ambient-orb lime"></span><span class="ambient-orb cyan"></span></div><a class="skip-link" href="#main-content">SKIP TO CONTENT</a><div class="topline"></div><header class="site-header">'+brand()+'<nav class="nav" id="primary-nav" aria-label="Primary navigation">'+navHTML+'</nav><div class="header-actions"><div id="zl-controls"><button class="zl-control" id="zl-search-open" type="button" aria-label="Search ZERO LABS (Control or Command plus K)">SEARCH ⌕</button></div><a class="nav-cta" href="contact.html">LET’S TALK ↗</a><button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">MENU +</button></div></header><main class="wrap" id="main-content">'+contentForPage()+'</main>'+footer();
}
function updateCheckup(){
 const selected=$$('[data-check]:checked').map(x=>x.dataset.check);
 const total=8,pct=Math.round(selected.length/total*100);
 $('#check-count').textContent=selected.length+' / '+total;
 $('#check-progress').style.width=pct+'%';
 $('#check-progress-label').textContent=pct+'% REVIEWED';
 $('#check-summary').textContent=selected.length===total?'You marked every safeguard as in place. Keep reviewing them periodically; this is still a self-check, not a verified security rating.':selected.length===0?'Start by reviewing the safeguards. Mark each item that is already in place.':selected.length+' safeguards marked as present. Your unmarked items are a practical starting point.';
 $('[data-check-row]').forEach(row=>row.classList.toggle('done',selected.includes(row.dataset.checkRow)));
 const next=$('[data-check-row]').find(row=>!selected.includes(row.dataset.checkRow));
 const labels={mfa:'Enable multi-factor authentication on your primary email account.',unique:'Replace reused passwords with unique ones using a password manager.',updates:'Turn on automatic operating-system and browser updates.',backup:'Create a separate backup and test restoring one file.',recovery:'Review recovery details and store recovery codes securely.',device:'Set a strong screen lock and review device encryption.',phishing:'Pause before urgent requests and check the real sender and domain.',privacy:'Review app permissions and remove unnecessary extensions.'};
 $('#check-next').textContent=next?('NEXT SUGGESTED ACTION / '+labels[next.dataset.checkRow]):'NEXT STEP / Revisit these safeguards after major account, device or work changes.';
 store.set('zl-checkup-v2',selected);
}
function initCheckup(){
 const saved=store.get('zl-checkup-v2',[]);
 $$('[data-check]').forEach(input=>{input.checked=Array.isArray(saved)&&saved.includes(input.dataset.check);input.addEventListener('change',updateCheckup);});
 updateCheckup();
 $('#reset-checkup').addEventListener('click',()=>{$$('[data-check]').forEach(x=>x.checked=false);updateCheckup();});
}
function initCourse(){
 $$('[data-lesson]').forEach(button=>button.addEventListener('click',()=>{
  const state=readCourseProgress(),id=button.dataset.course,lesson=button.dataset.lesson;
  state[id]=Array.isArray(state[id])?state[id]:[];
  const i=state[id].indexOf(lesson);
  if(i>=0)state[id].splice(i,1);else state[id].push(lesson);
  store.set('zl-learning-v2',state);
  const done=state[id].length,total=courses.find(x=>x.id===id).topics.length,pct=Math.round(done/total*100);
  button.setAttribute('aria-pressed',String(i<0));button.textContent=i>=0?'MARK LESSON COMPLETE':'MARK AS NOT DONE';
  button.classList.toggle('button-outline',i<0);
  const details=button.closest('details');
  if(details){const tag=$('.pill',details);if(tag)tag.textContent=i<0?'DONE':'OPEN LESSON';}
  const label=$('#course-progress-count');if(label)label.textContent=done+' OF '+total+' LESSONS COMPLETE';
  const fill=$('#course-progress-fill');if(fill)fill.style.width=pct+'%';
  const pc=$('#course-progress-pct');if(pc)pc.textContent=pct+'%';
 }));
 const quiz=$('[data-quiz]');
 if(quiz){
  const data=courses.find(x=>x.url===location.pathname.split('/').pop());
  $$('[data-quiz-choice]',quiz).forEach(btn=>btn.addEventListener('click',()=>{
   const choice=Number(btn.dataset.quizChoice);
   $$('[data-quiz-choice]',quiz).forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
   $('[data-quiz-feedback]',quiz).textContent=choice===data.quiz.correct?'CORRECT — '+data.quiz.why:'NOT QUITE — '+data.quiz.why;
  }));
 }
}
function initLabs(){
 const data=[
 ['Do not open the unfamiliar link. Use a known bookmark or type the official address yourself.',''],
 ['Enforce access checks server-side for each protected action and record security-relevant events.',''],
 ['Secure the account from a trusted device, revoke unfamiliar sessions, review recovery details and preserve the alert.',''],
 ['Pause and obtain written authority and scope before interacting with the device.','']
 ];
 $$('[data-lab]').forEach(btn=>btn.addEventListener('click',()=>{
  const i=Number(btn.dataset.lab),choice=Number(btn.dataset.choice),correct=[1,0,1,2][i],group=btn.closest('.tool');
  $$('[data-choice]',group).forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
  $('[data-lab-feedback="'+i+'"]').textContent=(choice===correct?'CORRECT — ':'REVIEW — ')+data[i][0];
 }));
}
function initTools(){
 $('#parse-url')?.addEventListener('click',()=>{
  const input=$('#url-input').value.trim(),out=$('#url-output');
  try{
   const url=new URL(input);
   if(!['http:','https:'].includes(url.protocol)){out.textContent='Only HTTP and HTTPS addresses are supported by this learning tool.';return;}
   const parts=['Protocol: '+url.protocol,'Hostname: '+url.hostname,'Port: '+(url.port||'default'),'Path: '+(url.pathname||'/'),'Query string: '+(url.search||'none'),'Fragment: '+(url.hash||'none'),'Username field present: '+(url.username?'yes':'no')];
   if(url.username||url.password)parts.push('CAUTION: This URL contains user-information fields. Do not share it.');
   if(url.protocol!=='https:')parts.push('NOTE: This address does not use HTTPS. This alone does not determine whether a website is malicious.');
   out.textContent=parts.join('\n');
  }catch(e){out.textContent='Could not parse that address. Include the full scheme, such as https://example.com.';}
 });
 $('#make-hash')?.addEventListener('click',async()=>{
  const text=$('#hash-input').value,out=$('#hash-output');
  if(!text){out.textContent='Enter a harmless sample phrase first.';return;}
  if(!window.crypto||!crypto.subtle){out.textContent='This browser does not expose the Web Crypto API on this connection. Try the secure HTTPS website.';return;}
  try{
   const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
   const hex=Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,'0')).join('');
   out.textContent=hex;
   $('#copy-hash').dataset.digest=hex;
  }catch(e){out.textContent='The digest could not be generated in this browser.';}
 });
 $('#copy-hash')?.addEventListener('click',async()=>{
  const digest=$('#copy-hash').dataset.digest||'';
  if(!digest){$('#hash-output').textContent='Generate a digest before copying.';return;}
  try{await navigator.clipboard.writeText(digest);$('#hash-output').textContent='Digest copied to clipboard: '+digest;}
  catch(e){$('#hash-output').textContent='Clipboard access is unavailable. Select and copy the digest manually.';}
 });
}
function initContact(){
 $('#contact-form')?.addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#contact-name').value.trim(),type=$('#contact-type').value,subject=$('#contact-subject').value.trim()||type,message=$('#contact-message').value.trim();
  if(!message){$('#contact-feedback').textContent='Please add a short description before preparing the email.';return;}
  const body=['Name / organization: '+(name||'Not provided'),'Enquiry type: '+type,'','Message:',message,'','Sent from the ZERO LABS website.'].join('\n');
  const href='mailto:zerolabs.sec@gmail.com?cc=myousaf4qwer@gmail.com&subject='+encodeURIComponent('[ZERO LABS] '+subject)+'&body='+encodeURIComponent(body);
  $('#contact-feedback').textContent='Your email application should open with a draft. Review it before sending.';
  window.location.href=href;
 });
}
function initSearch(){
 const box=document.createElement('div');box.id='zl-search-panel';box.innerHTML='<div id="zl-search-box" role="dialog" aria-modal="true" aria-label="Search ZERO LABS"><div class="eyebrow">ZERO LABS / QUICK SEARCH</div><input id="zl-search-input" type="search" aria-label="Search ZERO LABS pages and learning tracks" placeholder="Search learning, checkup, tools, services…" autocomplete="off"><div id="zl-search-results"></div><p class="form-note">Press ESC to close · Ctrl / ⌘ + K to open</p></div>';document.body.appendChild(box);
 const input=$('#zl-search-input',box),results=$('#zl-search-results',box);let previous=null;
 function render(q){
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.topics.map(topic=>topic.title).join(' ')]));
  const matches=searchable.filter(x=>(x[0]+' '+x[2]).toLowerCase().includes(q.toLowerCase()));
  results.innerHTML=matches.length?matches.map(x=>'<a href="'+x[1]+'"><strong>'+x[0]+'</strong><br><span class="muted">'+x[2]+'</span></a>').join(''):'<div class="empty-state">No match found. Try “Linux”, “privacy”, “checkup” or “web security”.</div>';
 }
 function open(){previous=document.activeElement;box.classList.add('open');render(input.value);input.focus();}
 function close(){box.classList.remove('open');if(previous)previous.focus();}
 $('#zl-search-open').addEventListener('click',open);
 input.addEventListener('input',()=>render(input.value));
 box.addEventListener('click',e=>{if(e.target===box)close();});
 document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open();}
  if(e.key==='Escape'&&box.classList.contains('open'))close();
 });
 render('');
}
function initGlobal(){
 const menu=$('#menu-toggle'),navEl=$('#primary-nav');
 menu.addEventListener('click',()=>{
  const open=navEl.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'CLOSE −':'MENU +';
 });
 navEl.addEventListener('click',e=>{if(e.target.closest('a')){navEl.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='MENU +';}});
 const progress=document.createElement('div');progress.id='zl-progress';document.body.appendChild(progress);
 const top=document.createElement('button');top.id='zl-top';top.type='button';top.textContent='↑ TOP';top.setAttribute('aria-label','Back to top');document.body.appendChild(top);
 top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
 function scroll(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?window.scrollY/max*100:0)+'%';
  top.classList.toggle('visible',window.scrollY>480);
 }
 window.addEventListener('scroll',scroll,{passive:true});scroll();
 if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in-view');io.unobserve(x.target);}}),{threshold:.08});
  $$('.reveal').forEach(x=>io.observe(x));
 }else{$$('.reveal').forEach(x=>x.classList.add('in-view'));}
}
shell();initGlobal();initSearch();
if(page==='checkup')initCheckup();
/* Course initialization runs only after an authenticated session is confirmed. */
if(page==='labs')initLabs();
if(page==='tools')initTools();
if(page==='contact')initContact();
if('serviceWorker' in navigator && location.protocol==='https:'){
 navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
}

/* ZERO LABS / Supabase authentication and privacy-conscious activity */
const ZL_SUPABASE_URL = 'https://zzteqqeidiznjvjvpimy.supabase.co';
const ZL_SUPABASE_KEY = 'sb_publishable_s5Z--XxipIBvHpK38bWH1w_LBkQlGAw';
function zlLoadSupabase(){
 return new Promise((resolve,reject)=>{
  if(window.supabase?.createClient){resolve(window.supabase);return;}
  const script=document.createElement('script');
  script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  script.async=true;
  script.onload=()=>window.supabase?.createClient?resolve(window.supabase):reject(new Error('Supabase SDK did not load.'));
  script.onerror=()=>reject(new Error('Could not load the authentication library. Check your internet connection.'));
  document.head.appendChild(script);
 });
}
function initZeroLabsAccounts(){
 const header=$('.header-actions');
 if(!header)return;
 const authButton=document.createElement('button');
 authButton.type='button';authButton.className='zl-control';authButton.id='zl-account-open';authButton.textContent='SIGN IN';
 header.insertBefore(authButton,header.querySelector('.nav-cta'));
 const style=document.createElement('style');
 style.textContent=`
 #zl-account-panel{position:fixed;inset:0;z-index:2100;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(10,17,29,.76);backdrop-filter:blur(8px)}
 #zl-account-panel.open{display:flex}
 #zl-account-card{width:min(620px,100%);max-height:86vh;overflow:auto;background:#f5f4ef;border:1px solid #d8d9d5;padding:clamp(22px,5vw,38px);box-shadow:0 25px 90px #0005;color:#171a20}
 #zl-account-card h2{font-size:clamp(30px,6vw,48px);letter-spacing:-.07em;line-height:1;margin:14px 0}
 #zl-account-card p{font-size:13px;line-height:1.8;color:#586372}
 #zl-account-card label{display:block;font:10px monospace;letter-spacing:.08em;margin:15px 0 6px;color:#4b5868}
 #zl-account-card input{width:100%;padding:13px;border:1px solid #d2d5d5;background:#fff;font:14px system-ui;color:#171a20}
 #zl-account-card button{min-height:43px;padding:11px 15px;border:1px solid #2348d8;background:#2348d8;color:white;font:10px monospace;letter-spacing:.05em;cursor:pointer}
 #zl-account-card button.secondary{background:transparent;color:#2348d8}
 #zl-account-card button:disabled{opacity:.55;cursor:wait}
 .zl-auth-tabs,.zl-auth-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:17px}
 #zl-auth-feedback{min-height:24px;margin-top:13px;font:11px/1.7 monospace;color:#2348d8;overflow-wrap:anywhere}
 #zl-auth-close{float:right;background:transparent!important;color:#171a20!important;border-color:#c9cece!important}
 #zl-admin-area{margin-top:22px;border-top:1px solid #d5d8d5;padding-top:18px}
 #zl-admin-events{display:grid;gap:8px;margin-top:12px}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#2348d8}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" placeholder="At least 8 characters"></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup">CREATE ACCOUNT</button></div><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div id="zl-auth-feedback" aria-live="polite"></div><div id="zl-admin-area" hidden><div class="eyebrow">FOUNDER CONSOLE / ACTIVITY</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=msg=>$id('zl-auth-feedback').textContent=msg;
 let client=null,mode='login',busy=false;
 const open=()=>{panel.classList.add('open');$id('zl-auth-email').focus();};
 const close=()=>panel.classList.remove('open');
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 function setMode(next){
  mode=next;
  $id('zl-account-title').textContent=next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-login').style.opacity=next==='login'?'1':'.55';
  $id('zl-auth-signup').style.opacity=next==='signup'?'1':'.55';
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-submit').textContent=next==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';
  feedback('');
 }
 function bindCourseGate(){
  const signIn=$('#zl-course-signin'),signUp=$('#zl-course-signup');
  if(signIn)signIn.addEventListener('click',()=>{setMode('login');open();});
  if(signUp)signUp.addEventListener('click',()=>{setMode('signup');open();});
 }
 $id('zl-auth-login').addEventListener('click',()=>setMode('login'));
 $id('zl-auth-signup').addEventListener('click',()=>setMode('signup'));
 async function recordEvent(eventName){
  if(!client)return;
  const {data:{session}}=await client.auth.getSession();
  if(!session?.user)return;
  await client.from('activity_events').insert({user_id:session.user.id,event_name:eventName,page_path:location.pathname.slice(0,240)});
 }
 async function loadAdminEvents(){
  const list=$id('zl-admin-events');
  list.innerHTML='<div class="zl-event">Loading activity…</div>';
  const {data:events,error}=await client.from('activity_events').select('id,user_id,event_name,page_path,created_at').order('created_at',{ascending:false}).limit(100);
  if(error){list.textContent='Could not load activity: '+error.message;return;}
  const ids=[...new Set((events||[]).map(x=>x.user_id))];
  let names={};
  if(ids.length){
   const {data:profiles}=await client.from('profiles').select('id,display_name').in('id',ids);
   (profiles||[]).forEach(p=>names[p.id]=p.display_name||p.id);
  }
  list.innerHTML=events?.length?events.map(ev=>'<div class="zl-event"><strong>'+escapeHTML(names[ev.user_id]||'Member')+' · '+escapeHTML(ev.event_name)+'</strong>'+escapeHTML(ev.page_path||'')+'<br>'+escapeHTML(new Date(ev.created_at).toLocaleString())+'</div>').join(''):'<div class="zl-event">No authenticated activity has been recorded yet.</div>';
 }
 async function refreshSession(session){
  if(!session?.user){
   authButton.textContent='SIGN IN';
   $id('zl-auth-fields').hidden=false;
   $id('zl-auth-tabs').hidden=false;
   $id('zl-auth-submit-wrap').hidden=false;
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }
   return;
  }
  authButton.textContent='ACCOUNT';
  if(page==='course'){
   const main=$('#main-content');
   if(main){main.innerHTML=coursePage();initCourse();}
  }
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  const {data:profile}=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   await loadAdminEvents();
  }else{$id('zl-admin-area').hidden=true;}
  if(!sessionStorage.getItem('zl_page_event_'+location.pathname)){
   sessionStorage.setItem('zl_page_event_'+location.pathname,'1');
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
   const {data:{session}}=await client.auth.getSession();
   await refreshSession(session);
   client.auth.onAuthStateChange((_event,nextSession)=>{setTimeout(()=>refreshSession(nextSession),0);});
  }catch(error){authButton.textContent='ACCOUNT UNAVAILABLE';authButton.title=error.message;}
 }
 async function submitAuth(action){
  if(busy||!client)return;
  const email=$id('zl-auth-email').value.trim();
  const password=$id('zl-auth-password').value;
  const displayName=$id('zl-auth-name').value.trim();
  if(!email||!password){feedback('Enter your email and password.');return;}
  if(password.length<8){feedback('Use a password with at least 8 characters.');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  feedback('SECURELY CONNECTING…');
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName}}});
   }else{result=await client.auth.signInWithPassword({email,password});}
   if(result.error)throw result.error;
   if(action==='signup'&&!result.data.session){
    feedback('Account created. Check your inbox for the confirmation email before signing in.');
   }else{
    feedback(action==='signup'?'Account created. You are signed in.':'Signed in successfully.');
    if(result.data.session){await recordEvent(action==='signup'?'sign_up':'sign_in');await refreshSession(result.data.session);}
   }
  }catch(error){feedback(error.message||'Authentication failed.');}
  finally{busy=false;$id('zl-auth-submit').disabled=false;}
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  const {error}=await client.auth.signOut();
  if(error){feedback(error.message);return;}
  feedback('You have signed out.');
  await refreshSession(null);
 });
 $id('zl-refresh-events').addEventListener('click',loadAdminEvents);
 setMode('login');
 start();
}
initZeroLabsAccounts();

})();