(() => {
'use strict';
/* Normalize legacy route shells to the current shared stylesheet cache key. */
const CURRENT_PLATFORM_CSS_VERSION = '52';
const sharedStylesheet = document.querySelector('link[rel="stylesheet"][href*="platform.css"]');
if (sharedStylesheet) {
  try {
    const stylesheetUrl = new URL(sharedStylesheet.href, document.baseURI);
    if (stylesheetUrl.searchParams.get('v') !== CURRENT_PLATFORM_CSS_VERSION) {
      stylesheetUrl.searchParams.set('v', CURRENT_PLATFORM_CSS_VERSION);
      sharedStylesheet.href = stylesheetUrl.toString();
    }
  } catch (_error) {
    // A stylesheet URL failure must not stop the public site from rendering.
  }
}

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
 {id:'foundations',n:'01',name:'Cybersecurity Foundations',level:'BEGINNER',time:'3–4 HOURS',desc:'Understand risk, threats, identity, privacy and the everyday habits that make security practical.',url:'course-foundations.html',lessonCount:4},
 {id:'linux',n:'02',name:'Linux for Security Beginners',level:'BEGINNER',time:'4–5 HOURS',desc:'Build command-line confidence with files, permissions, processes and basic system observation.',url:'course-linux.html',lessonCount:4},
 {id:'networking',n:'03',name:'Networking Essentials',level:'BEGINNER',time:'4–5 HOURS',desc:'Learn how IP addresses, DNS, ports, protocols and encrypted web connections fit together.',url:'course-networking.html',lessonCount:4},
 {id:'web',n:'04',name:'Web Security Fundamentals',level:'INTERMEDIATE',time:'5–6 HOURS',desc:'Study sessions, input handling, access control and secure design through defensive examples.',url:'course-web.html',lessonCount:4},
 {id:'forensics',n:'05',name:'Digital Forensics Basics',level:'INTERMEDIATE',time:'4–5 HOURS',desc:'Learn evidence integrity, hashing, timelines, logs and clear reporting without disturbing evidence.',url:'course-forensics.html',lessonCount:4},
 {id:'osint',n:'06',name:'OSINT & Digital Footprint',level:'INTERMEDIATE',time:'3–4 HOURS',desc:'Use lawful public information carefully, verify claims and protect people’s privacy.',url:'course-osint.html',lessonCount:4},
 {id:'appsec-engineering',n:'07',name:'Secure Software Engineering & DevSecOps',level:'ADVANCED',time:'8–10 HOURS',desc:'Design threat models, build secure delivery pipelines and engineer resilient application controls.',url:'course-appsec-engineering.html',lessonCount:6},
 {id:'cloud-security',n:'08',name:'Cloud Security Architecture',level:'ADVANCED',time:'8–10 HOURS',desc:'Engineer cloud identity, segmentation, secrets, monitoring and tested recovery strategies.',url:'course-cloud-security.html',lessonCount:6},
 {id:'incident-response',n:'09',name:'Incident Response & Digital Forensics',level:'ADVANCED',time:'9–11 HOURS',desc:'Lead evidence-led triage, preserve integrity, build timelines and coordinate recovery.',url:'course-incident-response.html',lessonCount:6},
 {id:'detection-engineering',n:'10',name:'Threat Hunting & Detection Engineering',level:'ADVANCED',time:'8–10 HOURS',desc:'Build telemetry coverage, investigate hypotheses and validate high-quality detections.',url:'course-detection-engineering.html',lessonCount:6},
 {id:'zero-trust',n:'11',name:'Zero Trust & Identity Engineering',level:'EXPERT',time:'10–12 HOURS',desc:'Architect identity-aware access patterns and continuous policy enforcement.',url:'course-zero-trust.html',lessonCount:6},
 {id:'security-architecture',n:'12',name:'Enterprise Security Architecture & Risk',level:'EXPERT',time:'10–12 HOURS',desc:'Connect business risk to trust boundaries, resilience, governance and architecture decisions.',url:'course-security-architecture.html',lessonCount:6},
 {id:'identity-engineering',n:'13',name:'Identity & Access Management Engineering',level:'ADVANCED',time:'8–10 HOURS',desc:'Engineer federation, phishing-resistant authentication, workload identity and access governance.',url:'course-identity-engineering.html',lessonCount:6},
 {id:'mobile-application-security',n:'14',name:'Mobile Application Security Engineering',level:'ADVANCED',time:'8–10 HOURS',desc:'Protect mobile data, sessions, APIs, permissions, software dependencies and release pipelines.',url:'course-mobile-application-security.html',lessonCount:6},
 {id:'container-kubernetes-security',n:'15',name:'Container & Kubernetes Security',level:'ADVANCED',time:'9–11 HOURS',desc:'Secure image provenance, workload identity, cluster policy, runtime visibility and recovery.',url:'course-container-kubernetes-security.html',lessonCount:6},
 {id:'malware-analysis-defensive',n:'16',name:'Malware Analysis & Defensive Triage',level:'ADVANCED',time:'8–10 HOURS',desc:'Learn safe sample handling, static and controlled dynamic analysis, defensive indicators and reporting.',url:'course-malware-analysis-defensive.html',lessonCount:6},
 {id:'ai-ml-security',n:'17',name:'AI & Machine Learning Security',level:'EXPERT',time:'10–12 HOURS',desc:'Threat-model AI systems, prompt injection, retrieval access, model supply chains and governance.',url:'course-ai-ml-security.html',lessonCount:6},
 {id:'grc-risk-compliance',n:'18',name:'Cybersecurity Governance, Risk & Compliance',level:'EXPERT',time:'9–11 HOURS',desc:'Build risk registers, control assurance, third-party oversight and executive security metrics.',url:'course-grc-risk-compliance.html',lessonCount:6},
 {id:'adversary-emulation',n:'19',name:'Adversary Emulation & Purple Team Command',level:'EXPERT',time:'14–16 HOURS',desc:'Translate threat intelligence into safe, measurable adversary simulations and collaborative defensive validation.',url:'course-adversary-emulation.html',lessonCount:8,isPremium:true,pricePkr:7500,priceUsd:27},
 {id:'cloud-resilience-incident-command',n:'20',name:'Cloud Resilience & Incident Command',level:'EXPERT',time:'14–16 HOURS',desc:'Lead cloud incident command, evidence readiness, containment decisions and tested recovery programmes.',url:'course-cloud-resilience-incident-command.html',lessonCount:8,isPremium:true,pricePkr:8500,priceUsd:31},
 {id:'secure-ai-product-assurance',n:'21',name:'Secure AI Product Assurance',level:'EXPERT',time:'16–18 HOURS',desc:'Engineer trust boundaries, safe AI tool use, retrieval isolation, privacy and repeatable AI release assurance.',url:'course-secure-ai-product-assurance.html',lessonCount:8,isPremium:true,pricePkr:9500,priceUsd:34},
 {id:'executive-security-leadership',n:'22',name:'Executive Security Leadership & Board Strategy',level:'EXPERT',time:'12–14 HOURS',desc:'Turn cyber risk into business strategy, board reporting, investment decisions and accountable governance.',url:'course-executive-security-leadership.html',lessonCount:8,isPremium:true,pricePkr:8500,priceUsd:31},
 {id:'web-app-ethical-hacking',n:'23',name:'Web Application Ethical Hacking & Exploit Validation',level:'EXPERT',time:'18–20 HOURS',desc:'Assess web applications through written authorization, safe validation labs, evidence-led findings and developer-ready remediation.',url:'course-web-app-ethical-hacking.html',lessonCount:8,isPremium:true,pricePkr:11900,priceUsd:43},
 {id:'network-pentest-segmentation',n:'24',name:'Network Penetration Testing & Segmentation Assurance',level:'EXPERT',time:'18–20 HOURS',desc:'Conduct authorized network assessments, validate segmentation and turn lab observations into practical defensive improvements.',url:'course-network-pentest-segmentation.html',lessonCount:8,isPremium:true,pricePkr:12500,priceUsd:45},
 {id:'active-directory-security',n:'25',name:'Active Directory Security & Enterprise Attack Simulation',level:'EXPERT',time:'20–22 HOURS',desc:'Harden enterprise identity, examine directory trust relationships and validate detections with safe, simulated lab events.',url:'course-active-directory-security.html',lessonCount:8,isPremium:true,pricePkr:13900,priceUsd:50},
 {id:'cloud-pentest-assurance',n:'26',name:'Cloud Penetration Testing & Configuration Assurance',level:'EXPERT',time:'20–22 HOURS',desc:'Assess owned cloud environments, identity policies and exposed services with configuration-led tests and clear remediation evidence.',url:'course-cloud-pentest-assurance.html',lessonCount:8,isPremium:true,pricePkr:13900,priceUsd:50},
 {id:'red-team-operations',n:'27',name:'Red Team Operations & Purple Team Validation',level:'EXPERT',time:'20–22 HOURS',desc:'Plan authorized adversary simulations, validate organizational detection and response, and govern high-assurance exercises safely.',url:'course-red-team-operations.html',lessonCount:8,isPremium:true,pricePkr:14500,priceUsd:52},
 {id:'wireless-security-assessment',n:'28',name:'Wireless Security Assessment & Wi-Fi Defense',level:'EXPERT',time:'16–18 HOURS',desc:'Evaluate owned wireless networks, authentication, segmentation and monitoring using non-disruptive, authorized lab assessment.',url:'course-wireless-security-assessment.html',lessonCount:8,isPremium:true,pricePkr:10900,priceUsd:39},
 {id:'api-security-testing',n:'29',name:'API Security Testing & Authorization Assurance',level:'EXPERT',time:'18–20 HOURS',desc:'Evaluate API identity, object permissions, input handling, rate limits and data exposure with controlled test tenants and developer-focused remediation.',url:'course-api-security-testing.html',lessonCount:8,isPremium:true,pricePkr:11900,priceUsd:43},
 {id:'reverse-engineering-malware-lab',n:'30',name:'Reverse Engineering & Malware Analysis Lab',level:'EXPERT',time:'20–22 HOURS',desc:'Study program structure, static and dynamic analysis, behavioral indicators and defensive engineering in isolated, non-deployable training labs.',url:'course-reverse-engineering-malware-lab.html',lessonCount:8,isPremium:true,pricePkr:13900,priceUsd:50},
 {id:'exploit-research-secure-poc',n:'31',name:"Exploit Research & Secure Proof-of-Concept Engineering",level:'EXPERT',time:'20–22 HOURS',desc:"Research vulnerability root causes and build harmless, non-deployable demonstrations in isolated labs, with a focus on mitigations and responsible disclosure.",url:'course-exploit-research-secure-poc.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'vulnerability-research-disclosure',n:'32',name:"Advanced Vulnerability Research & Coordinated Disclosure",level:'EXPERT',time:'18–20 HOURS',desc:"Develop a disciplined vulnerability research workflow, from hypothesis and reproducibility to vendor coordination, remediation and public advisories.",url:'course-vulnerability-research-disclosure.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'browser-security-engineering',n:'33',name:"Browser Security Architecture & Client-Side Defense",level:'EXPERT',time:'22–24 HOURS',desc:"Study browser isolation, origin security, content policies, extensions, storage and client-side trust boundaries through controlled training applications.",url:'course-browser-security-engineering.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'oauth-oidc-security',n:'34',name:"OAuth 2.1 & OpenID Connect Security Engineering",level:'EXPERT',time:'20–22 HOURS',desc:"Design and assess modern delegated authorization and federated authentication flows, including token validation, client security and lifecycle controls.",url:'course-oauth-oidc-security.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'saml-federation-security',n:'35',name:"SAML Federation & Enterprise SSO Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Engineer SAML trust, metadata, assertions, signatures and enterprise single sign-on with safe validation and resilient operations.",url:'course-saml-federation-security.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'pki-certificate-security',n:'36',name:"Enterprise PKI & Certificate Infrastructure Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Build resilient certificate authority operations, issuance policy, lifecycle management, revocation and secure trust distribution.",url:'course-pki-certificate-security.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'cryptographic-key-management',n:'37',name:"Cryptographic Engineering & Key Management",level:'EXPERT',time:'20–22 HOURS',desc:"Apply cryptographic primitives responsibly and design secure key generation, storage, rotation, recovery and cryptographic agility.",url:'course-cryptographic-key-management.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'windows-endpoint-defense',n:'38',name:"Windows Enterprise Endpoint Security & Hardening",level:'EXPERT',time:'18–20 HOURS',desc:"Harden Windows endpoints, manage privilege and application controls, protect credentials and validate telemetry in enterprise labs.",url:'course-windows-endpoint-defense.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'linux-server-hardening',n:'39',name:"Linux Server Hardening & Enterprise Defense",level:'EXPERT',time:'22–24 HOURS',desc:"Secure Linux fleets through identity, service minimization, kernel and filesystem controls, centralized logging and verifiable baselines.",url:'course-linux-server-hardening.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'macos-enterprise-security',n:'40',name:"macOS Enterprise Security & Fleet Assurance",level:'EXPERT',time:'20–22 HOURS',desc:"Engineer secure macOS fleet configuration, endpoint controls, device enrollment, privacy protections and incident readiness.",url:'course-macos-enterprise-security.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'edr-engineering',n:'41',name:"Endpoint Detection & Response Engineering",level:'EXPERT',time:'18–20 HOURS',desc:"Design endpoint telemetry, high-fidelity detections, triage workflows and evidence-led containment with controlled simulations.",url:'course-edr-engineering.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'siem-engineering',n:'42',name:"SIEM Architecture & Advanced Correlation Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Build scalable security data pipelines, normalized event models, correlation logic, use cases and measurable detection operations.",url:'course-siem-engineering.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'soar-security-automation',n:'43',name:"SOAR Security Automation & Response Orchestration",level:'EXPERT',time:'20–22 HOURS',desc:"Build reliable response playbooks with approval gates, identity-safe integrations, rollback and measurable operational outcomes.",url:'course-soar-security-automation.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'soc-operations-engineering',n:'44',name:"Elite SOC Operations & Security Program Engineering",level:'EXPERT',time:'18–20 HOURS',desc:"Design security operations capabilities, analyst workflows, escalation, coverage, quality management and continuous improvement.",url:'course-soc-operations-engineering.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'threat-intelligence-operations',n:'45',name:"Cyber Threat Intelligence & Strategic Analysis",level:'EXPERT',time:'22–24 HOURS',desc:"Produce reliable tactical, operational and strategic intelligence with source evaluation, confidence, context and privacy-aware sharing.",url:'course-threat-intelligence-operations.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'advanced-threat-hunting',n:'46',name:"Advanced Threat Hunting & Hypothesis-Driven Investigation",level:'EXPERT',time:'20–22 HOURS',desc:"Develop repeatable hunts across endpoint, identity, network and cloud telemetry, with controlled validation and clear analytical limits.",url:'course-advanced-threat-hunting.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'mitre-attack-detection',n:'47',name:"MITRE ATT&CK Mapping & Detection Engineering",level:'EXPERT',time:'18–20 HOURS',desc:"Translate ATT&CK behaviors into coverage maps, testable detections, telemetry requirements and governance without treating mappings as proof.",url:'course-mitre-attack-detection.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'ransomware-resilience',n:'48',name:"Ransomware Resilience, Recovery & Crisis Leadership",level:'EXPERT',time:'22–24 HOURS',desc:"Prepare organizations to prevent, detect and recover from ransomware incidents through resilient backups, identity protection and crisis exercises.",url:'course-ransomware-resilience.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'email-security-bec-defense',n:'49',name:"Email Security & Business Email Compromise Defense",level:'EXPERT',time:'20–22 HOURS',desc:"Harden enterprise email, detect impersonation and payment diversion, and strengthen identity, approval and incident response controls.",url:'course-email-security-bec-defense.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'phishing-resistant-identity',n:'50',name:"Phishing-Resistant Authentication & Identity Defense",level:'EXPERT',time:'18–20 HOURS',desc:"Deploy passkeys, FIDO-based authentication, secure enrollment and recovery, and measurable enterprise identity assurance.",url:'course-phishing-resistant-identity.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'insider-risk-analytics',n:'51',name:"Insider Risk Detection & Privacy-Aware User Analytics",level:'EXPERT',time:'22–24 HOURS',desc:"Build proportionate insider-risk controls with data minimization, contextual analytics, clear governance and accountable investigation.",url:'course-insider-risk-analytics.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'database-security-governance',n:'52',name:"Enterprise Database Security & Data Access Governance",level:'EXPERT',time:'20–22 HOURS',desc:"Protect database platforms with identity-aware permissions, secure configuration, audit, encryption, backup and access governance.",url:'course-database-security-governance.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'postgres-supabase-security',n:'53',name:"PostgreSQL & Supabase Security Engineering",level:'EXPERT',time:'18–20 HOURS',desc:"Engineer PostgreSQL security, Row Level Security, safe RPC design, Auth integration, secret management and database assurance.",url:'course-postgres-supabase-security.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'secrets-workload-identity',n:'54',name:"Secrets Management & Workload Identity Architecture",level:'EXPERT',time:'22–24 HOURS',desc:"Replace embedded credentials with managed identities, scoped secret delivery, rotation, revocation and auditable workload trust.",url:'course-secrets-workload-identity.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'cicd-pipeline-security',n:'55',name:"CI/CD Pipeline Security & Build Integrity",level:'EXPERT',time:'20–22 HOURS',desc:"Secure software delivery pipelines, build identities, release approvals, artifact provenance and controlled deployment workflows.",url:'course-cicd-pipeline-security.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'software-supply-chain-assurance',n:'56',name:"Software Supply Chain, SBOM & Artifact Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Govern third-party components, SBOM quality, provenance, signing, vulnerability response and software supplier risk.",url:'course-software-supply-chain-assurance.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'microservices-service-mesh',n:'57',name:"Microservices & Service Mesh Security Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Protect service-to-service identity, east-west traffic, API authorization, mesh policy and distributed observability.",url:'course-microservices-service-mesh.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'serverless-security',n:'58',name:"Serverless & Event-Driven Application Security",level:'EXPERT',time:'20–22 HOURS',desc:"Secure functions, event buses, triggers, execution identities, secrets and event-driven data flows in controlled cloud environments.",url:'course-serverless-security.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'aws-security-engineering',n:'59',name:"AWS Security Engineering & Architecture Masterclass",level:'EXPERT',time:'18–20 HOURS',desc:"Design AWS account governance, IAM, network boundaries, logging, workload protections and resilient recovery using authorized training accounts.",url:'course-aws-security-engineering.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'azure-security-engineering',n:'60',name:"Microsoft Azure Security Engineering Masterclass",level:'EXPERT',time:'22–24 HOURS',desc:"Engineer Azure identity, tenant governance, network controls, workloads, logging and incident response through controlled subscriptions.",url:'course-azure-security-engineering.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'gcp-security-engineering',n:'61',name:"Google Cloud Security Engineering Masterclass",level:'EXPERT',time:'20–22 HOURS',desc:"Secure GCP organization policy, IAM, service identities, networking, data services, audit and recovery in approved projects.",url:'course-gcp-security-engineering.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'saas-security-posture',n:'62',name:"SaaS Security Posture & Enterprise Application Governance",level:'EXPERT',time:'18–20 HOURS',desc:"Reduce SaaS exposure through app inventory, identity lifecycle, OAuth grants, configuration assurance and supplier governance.",url:'course-saas-security-posture.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'cloud-forensics-investigation',n:'63',name:"Cloud Forensics & Incident Investigation",level:'EXPERT',time:'22–24 HOURS',desc:"Investigate cloud incidents through immutable audit evidence, identity timelines, workload artifacts and defensible reporting.",url:'course-cloud-forensics-investigation.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'cloud-native-runtime-defense',n:'64',name:"Cloud-Native Runtime Threat Detection & Defense",level:'EXPERT',time:'20–22 HOURS',desc:"Protect cloud-native workloads through runtime context, workload identity, policy enforcement and controlled defensive validation.",url:'course-cloud-native-runtime-defense.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'kubernetes-incident-response',n:'65',name:"Kubernetes Incident Response & Cluster Recovery",level:'EXPERT',time:'18–20 HOURS',desc:"Lead Kubernetes investigations with audit evidence, workload isolation, identity revocation, clean redeployment and recovery validation.",url:'course-kubernetes-incident-response.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'network-traffic-forensics',n:'66',name:"Network Traffic Forensics & Protocol Analysis",level:'EXPERT',time:'22–24 HOURS',desc:"Interpret network telemetry, protocol metadata and flow context for defensible investigations while respecting privacy and authorization.",url:'course-network-traffic-forensics.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'firewall-architecture',n:'67',name:"Advanced Firewall & Perimeter Security Architecture",level:'EXPERT',time:'20–22 HOURS',desc:"Design and assure firewall policy, segmentation, secure administration, change control and evidence-led rule lifecycle.",url:'course-firewall-architecture.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'vpn-remote-access-security',n:'68',name:"VPN & Enterprise Remote Access Security Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Secure remote access through strong identity, device posture, cryptographic configuration, split-tunnel governance and monitoring.",url:'course-vpn-remote-access-security.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'dns-security-infrastructure',n:'69',name:"DNS Security & Critical Infrastructure Defense",level:'EXPERT',time:'22–24 HOURS',desc:"Protect DNS infrastructure, resolver policies, authoritative zones, domain lifecycle, telemetry and continuity.",url:'course-dns-security-infrastructure.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'email-authentication-security',n:'70',name:"SPF, DKIM & DMARC Enterprise Email Authentication",level:'EXPERT',time:'20–22 HOURS',desc:"Deploy domain email authentication, alignment, reporting and safe policy enforcement to reduce spoofing and impersonation.",url:'course-email-authentication-security.html',lessonCount:8,isPremium:true,pricePkr:14900,priceUsd:54},
 {id:'iot-security-assessment',n:'71',name:"IoT Security Assessment & Device Lifecycle Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Assess connected devices through inventory, identity, firmware provenance, network isolation, telemetry and responsible lifecycle management.",url:'course-iot-security-assessment.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'ics-ot-cybersecurity',n:'72',name:"Industrial OT & ICS Cybersecurity Assurance",level:'EXPERT',time:'22–24 HOURS',desc:"Protect operational technology with safety-led architecture reviews, asset inventory, segmentation, monitoring and incident coordination.",url:'course-ics-ot-cybersecurity.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'embedded-firmware-security',n:'73',name:"Embedded Firmware Security & Secure Boot Engineering",level:'EXPERT',time:'20–22 HOURS',desc:"Secure embedded platforms through boot trust, firmware provenance, update signing, debug controls and lifecycle assurance.",url:'course-embedded-firmware-security.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'automotive-cybersecurity',n:'74',name:"Automotive Cybersecurity & Vehicle Systems Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Assess vehicle digital systems through safety-aware threat modeling, ECU boundaries, secure updates, identity and supplier governance.",url:'course-automotive-cybersecurity.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'5g-telecom-security',n:'75',name:"5G Telecom Security & Core Network Assurance",level:'EXPERT',time:'22–24 HOURS',desc:"Study 5G architecture, subscriber identity, network slicing, signaling trust, infrastructure resilience and defensive monitoring.",url:'course-5g-telecom-security.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'blockchain-smart-contract',n:'76',name:"Blockchain Security & Smart Contract Assurance",level:'EXPERT',time:'20–22 HOURS',desc:"Review smart-contract architecture, access control, transaction logic, testing, governance and responsible disclosure using local test chains.",url:'course-blockchain-smart-contract.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'defi-protocol-security',n:'77',name:"DeFi Protocol Risk & Decentralized Finance Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Assess DeFi protocol assumptions, economic risk, oracle design, governance, key custody and recovery through test networks and models.",url:'course-defi-protocol-security.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'privacy-engineering-governance',n:'78',name:"Privacy Engineering & Enterprise Data Governance",level:'EXPERT',time:'22–24 HOURS',desc:"Embed privacy into system design through data inventory, minimization, retention, rights workflows, risk assessment and governance.",url:'course-privacy-engineering-governance.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'data-loss-prevention',n:'79',name:"Data Loss Prevention & Sensitive Data Governance",level:'EXPERT',time:'20–22 HOURS',desc:"Protect sensitive data with classification, endpoint and cloud policy, controlled testing, insider-risk safeguards and privacy-aware monitoring.",url:'course-data-loss-prevention.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'digital-identity-fraud-defense',n:'80',name:"Digital Identity Verification & Fraud Defense",level:'EXPERT',time:'18–20 HOURS',desc:"Design identity proofing, account recovery, fraud signals, privacy controls and human review against impersonation and account takeover.",url:'course-digital-identity-fraud-defense.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'payment-security-pci',n:'81',name:"Payment Systems Security & PCI DSS Assurance",level:'EXPERT',time:'22–24 HOURS',desc:"Protect payment workflows through segmentation, access control, tokenization, key management, monitoring and evidence-led compliance.",url:'course-payment-security-pci.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'threat-modeling-architecture-elite',n:'82',name:"Advanced Threat Modeling & Security Architecture Masterclass",level:'EXPERT',time:'20–22 HOURS',desc:"Lead complex system threat models, trust-boundary analysis, attack trees, risk decisions and architecture assurance.",url:'course-threat-modeling-architecture-elite.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'security-testing-fuzzing',n:'83',name:"Security Testing Automation & Safe Fuzzing Engineering",level:'EXPERT',time:'18–20 HOURS',desc:"Build property-based and coverage-guided tests against toy parsers and owned software, with reproducibility and responsible triage.",url:'course-security-testing-fuzzing.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'secure-code-review-sast-dast',n:'84',name:"Secure Code Review, SAST & DAST Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Build a repeatable secure code review process with data-flow analysis, static and dynamic testing, triage and developer remediation.",url:'course-secure-code-review-sast-dast.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'browser-extension-wasm',n:'85',name:"Browser Extension & WebAssembly Security",level:'EXPERT',time:'20–22 HOURS',desc:"Secure browser extensions and WebAssembly modules through permission review, message boundaries, sandboxing and supply-chain assurance.",url:'course-browser-extension-wasm.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'android-security-research',n:'86',name:"Android Security Research & Platform Hardening",level:'EXPERT',time:'18–20 HOURS',desc:"Assess Android application and platform security with controlled devices, secure storage, permission review, API protection and privacy assurance.",url:'course-android-security-research.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'ios-app-security',n:'87',name:"iOS Application Security & Privacy Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Engineer iOS security across signing, keychain, entitlements, app transport, privacy permissions and secure release pipelines.",url:'course-ios-app-security.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'enterprise-backup-recovery',n:'88',name:"Enterprise Backup, Disaster Recovery & Cyber Resilience",level:'EXPERT',time:'20–22 HOURS',desc:"Architect resilient backup and recovery systems with immutable copies, identity separation, tested restoration and business continuity governance.",url:'course-enterprise-backup-recovery.html',lessonCount:8,isPremium:true,pricePkr:15900,priceUsd:57},
 {id:'binary-program-security',n:'89',name:"Binary Program Security & Memory Safety Analysis",level:'EXPERT',time:'22–24 HOURS',desc:"Analyze compiled software, memory-safety assumptions and defensive mitigations using harmless toy binaries, static inspection and reproducible lab evidence.",url:'course-binary-program-security.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'windows-kernel-security',n:'90',name:"Windows Internals & Kernel Security Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Study Windows kernel architecture, access tokens, driver trust, kernel mitigations and defensive telemetry in isolated virtual machines.",url:'course-windows-kernel-security.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'linux-kernel-security',n:'91',name:"Linux Kernel, Drivers & System Call Security",level:'EXPERT',time:'20–22 HOURS',desc:"Examine Linux privilege boundaries, modules, system calls, namespaces, capabilities, LSM controls and kernel observability.",url:'course-linux-kernel-security.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'uefi-platform-firmware',n:'92',name:"UEFI, BIOS & Platform Firmware Assurance",level:'EXPERT',time:'20–22 HOURS',desc:"Assess platform boot trust, UEFI components, firmware signing, TPM measurements, update governance and secure recovery.",url:'course-uefi-platform-firmware.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'hardware-security-side-channel',n:'93',name:"Hardware Security, Side-Channel & Trusted Execution",level:'EXPERT',time:'22–24 HOURS',desc:"Understand hardware trust boundaries, side-channel risk, secure elements, trusted execution environments and supply-chain assurance.",url:'course-hardware-security-side-channel.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'bluetooth-ble-security',n:'94',name:"Bluetooth & BLE Security Assessment",level:'EXPERT',time:'18–20 HOURS',desc:"Review Bluetooth Classic and BLE pairing, GATT, privacy, device identity, firmware updates and monitoring using owned test devices.",url:'course-bluetooth-ble-security.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'nfc-rfid-access-security',n:'95',name:"NFC, RFID & Physical Access Technology Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Evaluate NFC/RFID access-control design, reader configuration, credential lifecycle, secure elements and privacy with test cards only.",url:'course-nfc-rfid-access-security.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'software-defined-radio-security',n:'96',name:"Software-Defined Radio & RF Security Assessment",level:'EXPERT',time:'20–22 HOURS',desc:"Learn RF fundamentals, spectrum governance, SDR hardware, safe lab signal analysis, telemetry privacy and defensive RF assurance.",url:'course-software-defined-radio-security.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'satellite-space-cybersecurity',n:'97',name:"Satellite & Space Systems Cybersecurity",level:'EXPERT',time:'22–24 HOURS',desc:"Study satellite system architecture, ground-segment identity, telemetry integrity, command authorization, supply chain and mission resilience.",url:'course-satellite-space-cybersecurity.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'bgp-rpki-routing-security',n:'98',name:"BGP, RPKI & Internet Routing Security",level:'EXPERT',time:'20–22 HOURS',desc:"Engineer secure BGP operations through prefix filtering, RPKI validation, route-leak controls, monitoring and controlled routing labs.",url:'course-bgp-rpki-routing-security.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'sdwan-sase-security',n:'99',name:"SD-WAN, SASE & Secure Edge Architecture",level:'EXPERT',time:'20–22 HOURS',desc:"Design secure branch connectivity through SD-WAN control planes, SASE policy, ZTNA, identity, segmentation and resilient operations.",url:'course-sdwan-sase-security.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'hypervisor-virtualization-security',n:'100',name:"Hypervisor & Virtualization Security Engineering",level:'EXPERT',time:'20–22 HOURS',desc:"Secure hypervisor management, virtual networks, VM isolation, snapshots, storage, host configuration and migration workflows.",url:'course-hypervisor-virtualization-security.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'memory-forensics-volatile-analysis',n:'101',name:"Memory Forensics & Volatile Evidence Analysis",level:'EXPERT',time:'22–24 HOURS',desc:"Acquire and interpret volatile evidence safely, analyze process and network artifacts, build timelines and preserve chain of custody.",url:'course-memory-forensics-volatile-analysis.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'windows-dfir-event-forensics',n:'102',name:"Windows Digital Forensics & Event Reconstruction",level:'EXPERT',time:'20–22 HOURS',desc:"Investigate Windows artifacts, event channels, registry evidence, process telemetry and timelines with repeatable evidence handling.",url:'course-windows-dfir-event-forensics.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'linux-dfir-artifact-investigation',n:'103',name:"Linux Digital Forensics & Artifact Investigation",level:'EXPERT',time:'20–22 HOURS',desc:"Analyze Linux journals, authentication records, filesystem metadata, services, scheduled tasks, containers and incident timelines.",url:'course-linux-dfir-artifact-investigation.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'graphql-api-security',n:'104',name:"GraphQL Security & API Query Governance",level:'EXPERT',time:'18–20 HOURS',desc:"Secure GraphQL schemas, resolver authorization, query complexity, batching, subscriptions, input validation and API observability.",url:'course-graphql-api-security.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'cdn-cache-proxy-security',n:'105',name:"CDN, Web Cache & Reverse Proxy Security",level:'EXPERT',time:'20–22 HOURS',desc:"Protect edge delivery through cache-key design, origin isolation, header policy, sensitive-response controls and safe configuration validation.",url:'course-cdn-cache-proxy-security.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'attack-surface-exposure-management',n:'106',name:"External Attack Surface & Exposure Management",level:'EXPERT',time:'20–22 HOURS',desc:"Build owned-asset inventories, map authorized exposure, detect configuration drift, correlate business context and prioritize reduction.",url:'course-attack-surface-exposure-management.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'vulnerability-management-risk-remediation',n:'107',name:"Enterprise Vulnerability Management & Risk-Based Remediation",level:'EXPERT',time:'20–22 HOURS',desc:"Operate vulnerability lifecycle management using asset criticality, exploitability context, exposure, patch governance and retest evidence.",url:'course-vulnerability-management-risk-remediation.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'bug-bounty-responsible-disclosure',n:'108',name:"Bug Bounty Operations & Responsible Vulnerability Disclosure",level:'EXPERT',time:'20–22 HOURS',desc:"Build ethical vulnerability research practice around program scope, safe validation, privacy, reproducible evidence and coordinated disclosure.",url:'course-bug-bounty-responsible-disclosure.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'detection-as-code-sigma-yara',n:'109',name:"Detection-as-Code & Sigma/YARA Rule Engineering",level:'EXPERT',time:'20–22 HOURS',desc:"Develop version-controlled Sigma and YARA detections, test fixtures, telemetry mappings, quality gates and controlled deployment workflows.",url:'course-detection-as-code-sigma-yara.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'security-data-science-anomaly-analytics',n:'110',name:"Security Data Science & Behavioral Analytics",level:'EXPERT',time:'22–24 HOURS',desc:"Apply statistical reasoning, anomaly detection and explainable analytics to synthetic security telemetry with privacy-aware evaluation.",url:'course-security-data-science-anomaly-analytics.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'quantum-safe-crypto-migration',n:'111',name:"Quantum-Safe Cryptography Migration & Post-Quantum Readiness",level:'EXPERT',time:'22–24 HOURS',desc:"Prepare cryptographic inventories, assess post-quantum migration paths, plan hybrid transitions and validate protocol compatibility.",url:'course-quantum-safe-crypto-migration.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'ai-agent-security-tool-assurance',n:'112',name:"AI Agent Security & Tool-Boundary Assurance",level:'EXPERT',time:'22–24 HOURS',desc:"Secure AI agents through least-privilege tools, untrusted input isolation, confirmation gates, sandboxing, data controls and rigorous evaluation.",url:'course-ai-agent-security-tool-assurance.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'physical-security-access-control',n:'113',name:"Physical Security Systems & Access-Control Assurance",level:'EXPERT',time:'18–20 HOURS',desc:"Assess facility access design, badge lifecycle, controllers, visitor workflows, audit records and privacy-aware physical security governance.",url:'course-physical-security-access-control.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'network-access-control-device-trust',n:'114',name:"Network Access Control & Device Trust Engineering",level:'EXPERT',time:'18–20 HOURS',desc:"Design 802.1X, RADIUS, device posture, certificate identity, guest access, segmentation and resilient network admission controls.",url:'course-network-access-control-device-trust.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:61},
 {id:'network-deception-honeypot-operations',n:'115',name:"Network Deception, Honeypots & Defensive Lure Operations",level:'EXPERT',time:'20–22 HOURS',desc:"Design isolated deception systems with synthetic identities and data, controlled telemetry, alert quality and safe response integration.",url:'course-network-deception-honeypot-operations.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'identity-governance-pam-engineering',n:'116',name:"Identity Governance, Privileged Access & PAM Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Engineer access governance, role design, privileged vaults, just-in-time access, session oversight, recertification and identity incident response.",url:'course-identity-governance-pam-engineering.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'html-css-frontend',n:'117',name:"HTML & CSS — Accessible Responsive Frontend",level:'BEGINNER',time:'8–10 HOURS',desc:"Build accessible responsive interfaces with semantic HTML, modern CSS and browser testing.",url:'course-html-css-frontend.html',lessonCount:6},
 {id:'python-programming',n:'118',name:"Python Programming — From Foundations to Production",level:'BEGINNER',time:'8–10 HOURS',desc:"Learn Python data structures, functions, modules, testing, file handling, APIs and application design.",url:'course-python-programming.html',lessonCount:6},
 {id:'javascript-typescript',n:'119',name:"JavaScript & TypeScript — Modern Web Programming",level:'BEGINNER',time:'8–10 HOURS',desc:"Master browser and server JavaScript, TypeScript, async workflows, modules and testing.",url:'course-javascript-typescript.html',lessonCount:6},
 {id:'java-programming',n:'120',name:"Java Programming — Object-Oriented Application Development",level:'BEGINNER',time:'8–10 HOURS',desc:"Develop Java applications using classes, interfaces, collections, generics, exceptions and tests.",url:'course-java-programming.html',lessonCount:6},
 {id:'c-cpp-programming',n:'121',name:"C & C++ Programming — Systems Foundations",level:'BEGINNER',time:'8–10 HOURS',desc:"Understand low-level programming through memory, pointers, compilation, debugging and safe resource handling.",url:'course-c-cpp-programming.html',lessonCount:6},
 {id:'csharp-dotnet',n:'122',name:"C# & .NET — Application Development Foundations",level:'BEGINNER',time:'8–10 HOURS',desc:"Build .NET applications with C#, LINQ, async code, ASP.NET Core and automated testing.",url:'course-csharp-dotnet.html',lessonCount:6},
 {id:'go-programming',n:'123',name:"Go Programming — Concurrent Services and Tooling",level:'BEGINNER',time:'8–10 HOURS',desc:"Learn Go types, packages, interfaces, errors, goroutines, channels, HTTP services and tests.",url:'course-go-programming.html',lessonCount:6},
 {id:'rust-programming',n:'124',name:"Rust Programming — Ownership and Reliable Systems",level:'BEGINNER',time:'8–10 HOURS',desc:"Learn Rust ownership, borrowing, lifetimes, enums, traits, error handling, Cargo and safe systems programming.",url:'course-rust-programming.html',lessonCount:6},
 {id:'php-laravel',n:'125',name:"PHP & Laravel — Modern Backend Development",level:'BEGINNER',time:'8–10 HOURS',desc:"Build maintainable PHP applications with Composer, HTTP, Laravel routing, validation and tests.",url:'course-php-laravel.html',lessonCount:6},
 {id:'ruby-rails',n:'126',name:"Ruby & Rails — Productive Web Application Foundations",level:'BEGINNER',time:'8–10 HOURS',desc:"Develop Ruby and Rails applications using models, controllers, validation, jobs and tests.",url:'course-ruby-rails.html',lessonCount:6},
 {id:'swift-ios',n:'127',name:"Swift & iOS Development — Native Application Foundations",level:'BEGINNER',time:'8–10 HOURS',desc:"Learn Swift and build iOS experiences with SwiftUI, concurrency, persistence and accessibility.",url:'course-swift-ios.html',lessonCount:6},
 {id:'kotlin-android',n:'128',name:"Kotlin & Android — Native Mobile Foundations",level:'BEGINNER',time:'8–10 HOURS',desc:"Build Android apps with Kotlin, coroutines, lifecycle-aware architecture, Compose and testing.",url:'course-kotlin-android.html',lessonCount:6},
 {id:'dart-flutter',n:'129',name:"Dart & Flutter — Cross-Platform App Foundations",level:'BEGINNER',time:'8–10 HOURS',desc:"Create cross-platform apps using Dart, Flutter, state management, navigation, networking and tests.",url:'course-dart-flutter.html',lessonCount:6},
 {id:'sql-database',n:'130',name:"SQL & Relational Database Foundations",level:'BEGINNER',time:'8–10 HOURS',desc:"Master relational modelling, SQL queries, joins, transactions, constraints, indexes and database operations.",url:'course-sql-database.html',lessonCount:6},
 {id:'r-data-analysis',n:'131',name:"R Programming — Statistical Analysis and Data Communication",level:'BEGINNER',time:'8–10 HOURS',desc:"Use R for reproducible data analysis, transformations, visualisation, statistics and reporting.",url:'course-r-data-analysis.html',lessonCount:6},
 {id:'bash-powershell',n:'132',name:"Bash & PowerShell — Cross-Platform Automation",level:'BEGINNER',time:'8–10 HOURS',desc:"Automate tasks with safe shell pipelines, variables, quoting, exit codes, PowerShell objects and tests.",url:'course-bash-powershell.html',lessonCount:6},
 {id:'lua-game-scripting',n:'133',name:"Lua Programming — Embedded and Game Scripting",level:'BEGINNER',time:'8–10 HOURS',desc:"Learn Lua tables, functions, modules, metatables, coroutines and event-driven scripting.",url:'course-lua-game-scripting.html',lessonCount:6},
 {id:'matlab-scientific-computing',n:'134',name:"MATLAB — Numerical and Scientific Computing",level:'BEGINNER',time:'8–10 HOURS',desc:"Use MATLAB for matrix computation, data preparation, visualisation, numerical methods and workflows.",url:'course-matlab-scientific-computing.html',lessonCount:6},
 {id:'perl-automation',n:'135',name:"Perl Programming — Text Processing and Operations",level:'INTERMEDIATE',time:'8–10 HOURS',desc:"Use Perl for regular expressions, file automation, modules, CLI tools and tested data pipelines.",url:'course-perl-automation.html',lessonCount:6},
 {id:'scala-functional-systems',n:'136',name:"Scala Programming — Functional and JVM Systems",level:'INTERMEDIATE',time:'8–10 HOURS',desc:"Learn Scala types, functional collections, immutable design, error modelling and concurrency.",url:'course-scala-functional-systems.html',lessonCount:6},
 {id:'digital-marketing-foundations',n:'137',name:"Digital Marketing — Strategy, Channels and Measurement",level:'BEGINNER',time:'8–10 HOURS',desc:"Build evidence-led marketing plans across audience research, positioning, content, search, email and paid channels.",url:'course-digital-marketing-foundations.html',lessonCount:6},
 {id:'seo-content-strategy',n:'138',name:"SEO & Content Strategy — Search Intent to Qualified Demand",level:'INTERMEDIATE',time:'8–10 HOURS',desc:"Develop search visibility using technical SEO, intent research, information architecture and Search Console.",url:'course-seo-content-strategy.html',lessonCount:6},
 {id:'social-media-community-growth',n:'139',name:"Social Media & Community Growth — Responsible Channel Strategy",level:'BEGINNER',time:'8–10 HOURS',desc:"Plan social campaigns with brand voice, channel fit, community moderation, creator collaboration and measurement.",url:'course-social-media-community-growth.html',lessonCount:6},
 {id:'freelancing-client-delivery',n:'140',name:"Freelancing — Portfolio, Proposals and Professional Delivery",level:'BEGINNER',time:'8–10 HOURS',desc:"Build a freelance practice through niche selection, portfolio evidence, client discovery, proposals, scoping and delivery.",url:'course-freelancing-client-delivery.html',lessonCount:6},
 {id:'ui-ux-product-design',n:'141',name:"UI/UX & Product Design — Research to Usable Interfaces",level:'BEGINNER',time:'8–10 HOURS',desc:"Learn user research, information architecture, task flows, wireframes, prototyping and accessibility.",url:'course-ui-ux-product-design.html',lessonCount:6},
 {id:'video-editing-content-production',n:'142',name:"Video Editing & Digital Content Production",level:'BEGINNER',time:'8–10 HOURS',desc:"Plan and edit digital video with scripting, audio, pacing, captions, export quality and rights-aware assets.",url:'course-video-editing-content-production.html',lessonCount:6},
 {id:'advanced-python-data-automation',n:'143',name:"Advanced Python — Data Engineering, Automation and AI Workflows",level:'EXPERT',time:'16–20 HOURS',desc:"Engineer Python pipelines with typed interfaces, async orchestration, validation and observability.",url:'course-advanced-python-data-automation.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'typescript-fullstack-architecture',n:'144',name:"TypeScript Full-Stack Architecture & Production Web Systems",level:'EXPERT',time:'16–20 HOURS',desc:"Design TypeScript systems with contracts, rendering, authorization, caching and resilient deployment.",url:'course-typescript-fullstack-architecture.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'java-enterprise-distributed-systems',n:'145',name:"Java Enterprise & Distributed Systems Engineering",level:'EXPERT',time:'16–20 HOURS',desc:"Engineer Java services with domain boundaries, concurrency, messaging, persistence, resilience and observability.",url:'course-java-enterprise-distributed-systems.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'cpp-systems-performance',n:'146',name:"C++ Systems & Performance Engineering",level:'EXPERT',time:'16–20 HOURS',desc:"Develop C++ systems with explicit ownership, profiling, concurrency, portability and memory-safety discipline.",url:'course-cpp-systems-performance.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'rust-systems-security',n:'147',name:"Rust Systems Security & Memory-Safe Engineering",level:'EXPERT',time:'16–20 HOURS',desc:"Engineer Rust components with ownership, unsafe-code containment, concurrency, fuzz testing and supply-chain assurance.",url:'course-rust-systems-security.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'go-cloud-platform-engineering',n:'148',name:"Go Cloud-Native Platform Engineering",level:'EXPERT',time:'16–20 HOURS',desc:"Design Go services with concurrency control, API contracts, observability, deployment automation and resilience.",url:'course-go-cloud-platform-engineering.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'dotnet-cloud-native',n:'149',name:"Cloud-Native .NET Architecture & Reliability",level:'EXPERT',time:'16–20 HOURS',desc:"Build .NET services with clean boundaries, asynchronous messaging, cloud identity, telemetry and reliable deployment.",url:'course-dotnet-cloud-native.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'laravel-high-scale-backend',n:'150',name:"High-Scale PHP & Laravel Backend Engineering",level:'EXPERT',time:'16–20 HOURS',desc:"Architect Laravel systems with domain services, queues, caching, database performance, authorization and observability.",url:'course-laravel-high-scale-backend.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'mobile-engineering-at-scale',n:'151',name:"Mobile Product Engineering at Scale",level:'EXPERT',time:'16–20 HOURS',desc:"Engineer mobile products across iOS, Android and Flutter with lifecycle design, synchronization, privacy and accessibility.",url:'course-mobile-engineering-at-scale.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'database-performance-engineering',n:'152',name:"Database Performance & Data Engineering",level:'EXPERT',time:'16–20 HOURS',desc:"Engineer data systems with relational modelling, query plans, indexing, transactions, pipelines and recovery.",url:'course-database-performance-engineering.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'growth-marketing-experimentation',n:'153',name:"Growth Marketing & Conversion Experimentation",level:'EXPERT',time:'16–20 HOURS',desc:"Operate growth programmes with audience segmentation, funnel economics, lifecycle campaigns and first-party analytics.",url:'course-growth-marketing-experimentation.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'technical-seo-content-operations',n:'154',name:"Technical SEO & Content Operations Engineering",level:'EXPERT',time:'16–20 HOURS',desc:"Build SEO operations with crawl architecture, structured data, rendering, internationalisation and editorial governance.",url:'course-technical-seo-content-operations.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'paid-media-attribution',n:'155',name:"Paid Media, Campaign Optimization & Attribution",level:'EXPERT',time:'16–20 HOURS',desc:"Plan paid acquisition with creative tests, audience controls, conversion measurement and budget governance.",url:'course-paid-media-attribution.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'freelance-studio-agency-operations',n:'156',name:"Freelance Studio & Agency Operations Masterclass",level:'EXPERT',time:'16–20 HOURS',desc:"Build an independent studio with service economics, qualification, proposals, contracts, QA and client retention.",url:'course-freelance-studio-agency-operations.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'ada-safety-critical-software',n:'157',name:"Ada — High-Assurance & Safety-Critical Software",level:'EXPERT',time:"20–24 HOURS",desc:"Study ada toolchain, packages and strong type foundations; subtypes, constraints and invariant-driven design; contracts, preconditions and postconditions through structured lessons, applied examples, practical work and a graded assessment.",url:'course-ada-safety-critical-software.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'ai-agent-workflows-evaluation',n:'158',name:"AI Agent Workflows — Tool Safety, Orchestration & Evaluation",level:'EXPERT',time:"20–24 HOURS",desc:"Study agent architecture, bounded workflows and success criteria; tool schemas, permission gates and identity boundaries; planning, state machines, retries and loop termination through structured lessons, applied examples, practical work and a graded assessment.",url:'course-ai-agent-workflows-evaluation.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'ai-integration-engineering',n:'159',name:"AI Integration Engineering — Production APIs & Evaluations",level:'EXPERT',time:"20–24 HOURS",desc:"Study use-case selection, model boundaries and requirements; typed requests, structured outputs and schema validation; tool execution, permission gates and human approval through structured lessons, applied examples, practical work and a graded assessment.",url:'course-ai-integration-engineering.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'assembly-systems-programming',n:'160',name:"Assembly Language — x86-64 & ARM64 Systems Programming",level:'EXPERT',time:"20–24 HOURS",desc:"Study machine state, registers, flags and instruction encoding; addressing modes, memory layout and data representation; stack frames, calling conventions and abi contracts through structured lessons, applied examples, practical work and a graded assessment.",url:'course-assembly-systems-programming.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'business-communication-remote-work',n:'161',name:"Professional Communication & Remote Collaboration",level:'BEGINNER',time:"10–14 HOURS",desc:"Study audience, purpose and professional message structure; clear email, proposals and concise status updates; meetings, agendas, minutes and decision records through structured lessons, applied examples, practical work and a graded assessment.",url:'course-business-communication-remote-work.html',lessonCount:6},
 {id:'clojure-functional-data',n:'162',name:"Clojure — Functional Data Transformation & JVM Engineering",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study clojure runtime, repl and immutable data model; functions, sequences and collection transformations; transducers, threading and composable pipelines through structured lessons, applied examples, practical work and a graded assessment.",url:'course-clojure-functional-data.html',lessonCount:6},
 {id:'cloud-devops-infrastructure-as-code',n:'163',name:"Cloud DevOps & Infrastructure as Code — Secure Platform Delivery",level:'EXPERT',time:"20–24 HOURS",desc:"Study platform architecture, cloud boundaries and iac principles; terraform/opentofu modules, state and drift control; ci/cd pipelines, plans and reviewed promotion through structured lessons, applied examples, practical work and a graded assessment.",url:'course-cloud-devops-infrastructure-as-code.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'cobol-enterprise-modernization',n:'164',name:"COBOL — Enterprise Systems & Legacy Modernization",level:'EXPERT',time:"20–24 HOURS",desc:"Study cobol syntax, divisions and legacy source conventions; pic clauses, record layouts and decimal accuracy; files, copybooks, batch workflows and jcl concepts through structured lessons, applied examples, practical work and a graded assessment.",url:'course-cobol-enterprise-modernization.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'content-strategy-copywriting',n:'165',name:"Content Strategy & Copywriting — Research, Editorial and Conversion",level:'BEGINNER',time:"10–14 HOURS",desc:"Study audience research, positioning and message hierarchy; editorial planning, briefs and source verification; landing pages, headlines and persuasive copy through structured lessons, applied examples, practical work and a graded assessment.",url:'course-content-strategy-copywriting.html',lessonCount:6},
 {id:'crm-sales-automation',n:'166',name:"CRM & Sales Automation — Pipeline, Leads and Customer Operations",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study crm data model, lifecycle and pipeline stages; lead qualification, discovery and contact hygiene; sequences, automation triggers and task routing through structured lessons, applied examples, practical work and a graded assessment.",url:'course-crm-sales-automation.html',lessonCount:6},
 {id:'data-analytics-business-intelligence',n:'167',name:"Data Analytics & Business Intelligence — SQL, Dashboards & Decisions",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study business questions, data grain and kpi definitions; sql querying, joins and reliable aggregation; data cleaning, validation and quality checks through structured lessons, applied examples, practical work and a graded assessment.",url:'course-data-analytics-business-intelligence.html',lessonCount:6},
 {id:'delphi-rad-programming',n:'168',name:"Delphi & Object Pascal — Desktop, Database & RAD Development",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study object pascal syntax, units and project structure; records, classes, interfaces and generics; vcl/fmx forms, events and component lifecycle through structured lessons, applied examples, practical work and a graded assessment.",url:'course-delphi-rad-programming.html',lessonCount:6},
 {id:'ecommerce-store-operations',n:'169',name:"E-Commerce & Online Store Operations",level:'BEGINNER',time:"10–14 HOURS",desc:"Study store model, products, skus and customer journey; product pages, catalogue quality and merchandising; payments, fulfilment, shipping and returns workflows through structured lessons, applied examples, practical work and a graded assessment.",url:'course-ecommerce-store-operations.html',lessonCount:6},
 {id:'elixir-distributed-systems',n:'170',name:"Elixir & OTP — Fault-Tolerant Distributed Applications",level:'EXPERT',time:"20–24 HOURS",desc:"Study elixir syntax, immutable data and pattern matching; processes, messages and supervision principles; genserver, otp behaviours and state ownership through structured lessons, applied examples, practical work and a graded assessment.",url:'course-elixir-distributed-systems.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'elm-functional-frontend',n:'171',name:"Elm — Reliable Functional Frontend Applications",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study elm compiler, modules and functional values; types, records and exhaustive pattern matching; model-view-update and predictable application state through structured lessons, applied examples, practical work and a graded assessment.",url:'course-elm-functional-frontend.html',lessonCount:6},
 {id:'erlang-reliable-systems',n:'172',name:"Erlang/OTP — Reliable Messaging & Concurrent Systems",level:'EXPERT',time:"20–24 HOURS",desc:"Study erlang syntax, modules and immutable terms; processes, message passing and receive semantics; otp behaviours, supervisors and fault isolation through structured lessons, applied examples, practical work and a graded assessment.",url:'course-erlang-reliable-systems.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'fortran-hpc',n:'173',name:"Fortran — Numerical Computing & High-Performance Science",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study modern fortran compiler, modules and data kinds; arrays, allocation, slicing and numerical precision; procedures, interfaces and reusable scientific libraries through structured lessons, applied examples, practical work and a graded assessment.",url:'course-fortran-hpc.html',lessonCount:6},
 {id:'freelance-finance-pricing',n:'174',name:"Freelance Finance & Pricing — Sustainable Independent Practice",level:'EXPERT',time:"20–24 HOURS",desc:"Study independent business model and cost structure; pricing, effective rate and scope estimation; cash-flow planning, invoicing and payment terms through structured lessons, applied examples, practical work and a graded assessment.",url:'course-freelance-finance-pricing.html',lessonCount:8,isPremium:true,pricePkr:17900,priceUsd:65},
 {id:'fsharp-dotnet-functional',n:'175',name:"F# — Functional Domain Modelling on .NET",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study f# syntax, type inference and functional workflow; records, discriminated unions and domain invariants; pattern matching, pipelines and result handling through structured lessons, applied examples, practical work and a graded assessment.",url:'course-fsharp-dotnet-functional.html',lessonCount:6},
 {id:'gdscript-game-development',n:'176',name:"GDScript & Godot — Game Programming Foundations",level:'BEGINNER',time:"10–14 HOURS",desc:"Study godot editor, scenes, nodes and project structure; typed gdscript, variables, functions and collections; signals, scene composition and resource management through structured lessons, applied examples, practical work and a graded assessment.",url:'course-gdscript-game-development.html',lessonCount:6},
 {id:'gleam-functional-services',n:'177',name:"Gleam — Typed Functional Programming on BEAM",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study gleam toolchain, modules and typed functions; pattern matching, custom types and exhaustive cases; result, option and robust error boundaries through structured lessons, applied examples, practical work and a graded assessment.",url:'course-gleam-functional-services.html',lessonCount:6},
 {id:'graphic-design-brand-systems',n:'178',name:"Graphic Design & Brand Systems — Visual Communication",level:'BEGINNER',time:"10–14 HOURS",desc:"Study visual communication, hierarchy and layout fundamentals; typography, grids, spacing and editorial composition; color systems, contrast and accessible palettes through structured lessons, applied examples, practical work and a graded assessment.",url:'course-graphic-design-brand-systems.html',lessonCount:6},
 {id:'groovy-jvm-development',n:'179',name:"Groovy — JVM Scripting, Build Automation & Services",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study groovy runtime, syntax and jvm interoperability; closures, collections, builders and metaprogramming boundaries; static type checking, traits and java apis through structured lessons, applied examples, practical work and a graded assessment.",url:'course-groovy-jvm-development.html',lessonCount:6},
 {id:'haskell-functional-engineering',n:'180',name:"Haskell — Type-Driven Functional Systems Engineering",level:'EXPERT',time:"20–24 HOURS",desc:"Study ghc toolchain, expressions and type inference; algebraic data types, pattern matching and invariants; higher-order functions, type classes and abstractions through structured lessons, applied examples, practical work and a graded assessment.",url:'course-haskell-functional-engineering.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'julia-scientific-computing',n:'181',name:"Julia — Scientific Programming & Performance Computing",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study julia environment, repl and package management; types, multiple dispatch and parametric design; arrays, broadcasting and scientific data operations through structured lessons, applied examples, practical work and a graded assessment.",url:'course-julia-scientific-computing.html',lessonCount:6},
 {id:'lisp-programming',n:'182',name:"Lisp Programming — Functional Foundations & Language Design",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study repl, symbols, lists and s-expression structure; functions, recursion and lexical scope; higher-order functions, closures and data transformation through structured lessons, applied examples, practical work and a graded assessment.",url:'course-lisp-programming.html',lessonCount:6},
 {id:'micropython-embedded',n:'183',name:"MicroPython — Embedded Python & Connected Devices",level:'BEGINNER',time:"10–14 HOURS",desc:"Study microcontroller, firmware and micropython runtime; gpio, digital signals and safe pin configuration; i2c, spi, uart and sensor interfaces through structured lessons, applied examples, practical work and a graded assessment.",url:'course-micropython-embedded.html',lessonCount:6},
 {id:'mojo-ai-performance-engineering',n:'184',name:"Mojo — High-Performance AI & Systems Programming",level:'EXPERT',time:"20–24 HOURS",desc:"Study mojo toolchain, python interoperability and runtime model; types, structs, ownership and value semantics; simd, memory layout and parallel compute concepts through structured lessons, applied examples, practical work and a graded assessment.",url:'course-mojo-ai-performance-engineering.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'nix-reproducible-infrastructure',n:'185',name:"Nix & Reproducible Systems — Declarative Infrastructure",level:'EXPERT',time:"20–24 HOURS",desc:"Study nix language, evaluation model and immutable store; derivations, inputs, outputs and reproducible builds; flakes, lock files, pinning and multi-system inputs through structured lessons, applied examples, practical work and a graded assessment.",url:'course-nix-reproducible-infrastructure.html',lessonCount:8,isPremium:true,pricePkr:16900,priceUsd:65},
 {id:'objective-c-legacy-ios',n:'186',name:"Objective-C — Runtime, Legacy iOS & C Interoperability",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study objective-c syntax, messages and class model; pointers, object ownership and automatic reference counting; protocols, categories, blocks and runtime dispatch through structured lessons, applied examples, practical work and a graded assessment.",url:'course-objective-c-legacy-ios.html',lessonCount:6},
 {id:'ocaml-type-driven-systems',n:'187',name:"OCaml — Type Systems, Compilers & Verified Data Pipelines",level:'EXPERT',time:"20–24 HOURS",desc:"Study ocaml types, expressions and pattern matching; modules, signatures and abstraction boundaries; algebraic data, functors and type-driven apis through structured lessons, applied examples, practical work and a graded assessment.",url:'course-ocaml-type-driven-systems.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68},
 {id:'odin-systems-language',n:'188',name:"Odin — Data-Oriented Systems & Game Tooling",level:'ADVANCED',time:"10–14 HOURS",desc:"Study odin syntax, compiler and package organisation; arrays, slices, structs and explicit allocator use; procedures, polymorphism and data-oriented design through structured lessons, applied examples, practical work and a graded assessment.",url:'course-odin-systems-language.html',lessonCount:6},
 {id:'project-management-delivery',n:'189',name:"Project Management & Agile Delivery — Scope to Release",level:'BEGINNER',time:"10–14 HOURS",desc:"Study project framing, outcomes and stakeholder expectations; scope, requirements and work breakdown; estimation, dependencies and practical scheduling through structured lessons, applied examples, practical work and a graded assessment.",url:'course-project-management-delivery.html',lessonCount:6},
 {id:'prolog-logic-programming',n:'190',name:"Prolog — Logic Programming & Rule-Based Reasoning",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study facts, predicates and logical query execution; unification, variables and recursive rules; lists, backtracking and search control through structured lessons, applied examples, practical work and a graded assessment.",url:'course-prolog-logic-programming.html',lessonCount:6},
 {id:'solidity-smart-contract-engineering',n:'191',name:"Solidity — Smart Contract Engineering & Security Assurance",level:'EXPERT',time:"20–24 HOURS",desc:"Study evm execution, abi, storage and transaction lifecycle; solidity types, visibility and contract state; access control, authorization and trust assumptions through structured lessons, applied examples, practical work and a graded assessment.",url:'course-solidity-smart-contract-engineering.html',lessonCount:8,isPremium:true,pricePkr:19900,priceUsd:72},
 {id:'technical-writing-documentation',n:'192',name:"Technical Writing & Documentation Engineering",level:'INTERMEDIATE',time:"10–14 HOURS",desc:"Study audience, purpose and documentation architecture; task-based tutorials, how-to guides and reference; api documentation, examples and openapi contracts through structured lessons, applied examples, practical work and a graded assessment.",url:'course-technical-writing-documentation.html',lessonCount:6},
 {id:'vba-office-automation',n:'193',name:"VBA — Office Automation & Business Process Scripting",level:'BEGINNER',time:"10–14 HOURS",desc:"Study vba editor, macros, modules and safe macro policy; variables, procedures, arrays and object references; excel ranges, workbook events and data validation through structured lessons, applied examples, practical work and a graded assessment.",url:'course-vba-office-automation.html',lessonCount:6},
 {id:'visual-basic-dotnet',n:'194',name:"Visual Basic .NET — Desktop & Business Application Development",level:'BEGINNER',time:"10–14 HOURS",desc:"Study vb.net project model, compiler and type system; procedures, modules, classes and interfaces; collections, linq, generics and error handling through structured lessons, applied examples, practical work and a graded assessment.",url:'course-visual-basic-dotnet.html',lessonCount:6},
 {id:'zig-systems-programming',n:'195',name:"Zig — Modern Systems Programming & C Interoperability",level:'EXPERT',time:"20–24 HOURS",desc:"Study zig language model, compiler and project layout; types, slices, optionals and explicit allocators; error unions, defer, errdefer and resource lifetime through structured lessons, applied examples, practical work and a graded assessment.",url:'course-zig-systems-programming.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68}
];
;

const researchNotes=[
  ['FIELD NOTE 001 / ACCOUNT SECURITY','Why email is a high-value account','Email often controls password resets for other services. Protect it with a unique password, MFA or a passkey, secure recovery options and regular session reviews.'],
  ['FIELD NOTE 002 / WEB DEFENCE','A practical introduction to secure headers','Security headers help browsers enforce defensive policies. They should be deployed with an understanding of the application, tested for compatibility and reviewed alongside application-level controls.'],
  ['FIELD NOTE 003 / INCIDENT READINESS','Backups are only useful when restores work','Keep backups separate from the primary device, protect them from unauthorized modification and test restoration. Define what needs to be recovered and how quickly.'],
  ['FIELD NOTE 004 / PRIVACY','Public information still deserves careful handling','A responsible review collects only what is needed for a legitimate purpose, checks source quality and avoids exposing private individuals or sensitive identifiers.'],
  ['FIELD NOTE 005 / DEVELOPMENT','Treat every input as untrusted','Validate input on the server, encode output for its context, use parameterized queries and enforce authorization on every protected action.']
];

const researchNoteDetails={
'001':{category:'ACCOUNT SECURITY',slug:'account-security',title:'Why email is a high-value account',summary:'Your email account can influence password resets and identity checks for many other services. Treat it as a high-value account and strengthen the recovery path as carefully as the password itself.',sections:[['Protect the account that protects other accounts','Email is often used to reset passwords, confirm new devices and receive security alerts. A compromised mailbox can therefore become a route into other accounts. Use a long, unique password stored in a reputable password manager. Never reuse the mailbox password on another service.'],['Strengthen sign-in and recovery','Enable multi-factor authentication wherever it is available. Prefer phishing-resistant options such as passkeys or security keys when the service supports them. Review recovery email addresses, phone numbers, trusted devices, active sessions and connected applications. Remove methods or sessions you no longer recognize.'],['Build a response routine','Keep recovery codes in a secure location separate from the account they protect. Turn on sign-in alerts where available. When an unexpected sign-in notification arrives, visit the service using a known bookmark or typed address rather than following an unfamiliar message link. Change reused passwords on other services and review their recovery settings too.']],checklist:['Use a unique password generated by a password manager.','Enable MFA or a passkey, then store recovery codes securely.','Review recovery channels, active sessions and third-party access.','Protect the mobile-carrier account that receives recovery messages.'],references:[['CISA Secure Our World — four ways to stay safe online','https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf','CISA guidance on unique passwords, password managers, MFA and phishing awareness.']]},
'002':{category:'WEB DEFENCE',slug:'web-defence',title:'A practical introduction to secure headers',summary:'HTTP security headers let a site ask the browser to apply defensive rules. They strengthen a secure application, but they do not repair unsafe code or replace server-side authorization.',sections:[['Understand what the browser is being asked to enforce','Content Security Policy (CSP) can restrict where scripts, styles, images and other resources may load from. A carefully designed policy can reduce the impact of some injection flaws. Start with the resources your application actually needs, test the policy in staging and tighten it incrementally.'],['Prefer response headers where the host supports them','MDN recommends delivering CSP as an HTTP response header. A meta-element policy can be useful for static pages, but it does not support every CSP feature. Hosting platforms may limit which response headers a site owner can set. Do not describe a meta policy as equivalent to a fully configurable server header.'],['Test the policy as part of application changes','Check sign-in, recovery redirects, scripts, images, downloads and browser integrations after changing a policy. Review browser console violations and remove permissions the application does not need. Treat CSP as defence in depth alongside output encoding, input validation, secure cookies, access controls and safe dependency management.']],checklist:['Inventory the legitimate origins used by each page.','Use a restrictive CSP and validate it against real user journeys.','Where possible, send CSP as an HTTP response header.','Keep authorization, output encoding and dependency updates as separate controls.'],references:[['MDN — Content Security Policy (CSP)','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP','CSP directives and differences between response-header and meta-element delivery.'],['MDN — Strict-Transport-Security','https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security','Reference for the HSTS response header; availability depends on hosting configuration.']]},
'003':{category:'INCIDENT READINESS',slug:'incident-readiness',title:'Backups are only useful when restores work',summary:'A backup plan is not proven until a team can restore the required data and services. Protect backup copies from the same accounts, devices and network paths that protect production.',sections:[['Separate the backup from the failure domain','Keep critical backups encrypted and separated from the systems they protect. Offline or otherwise isolated copies reduce the chance that a compromised production account can alter every recovery copy. Restrict backup administration, protect recovery credentials and monitor changes to backup policies.'],['Test restoration, not just backup completion','A successful job status does not prove that data is complete, readable or usable. Run planned restoration exercises using representative data. Check integrity, permissions, application dependencies and the time required to recover. Record what failed and update the procedure.'],['Define recovery priorities','Identify which systems and information must return first. Set business-approved recovery time and recovery point objectives, then verify that the backup schedule and restoration process can meet them. Keep the runbook accessible when primary identity or collaboration services are unavailable.']],checklist:['Maintain encrypted backups separate from production access.','Protect backup credentials with least privilege and strong MFA.','Test restore procedures and data integrity on a planned schedule.','Record recovery priorities, owners and measured restoration times.'],references:[['CISA — StopRansomware Guide','https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf','CISA guidance recommends offline, encrypted backups and regularly testing their availability and integrity.']]},
'004':{category:'PRIVACY',slug:'privacy',title:'Public information still deserves careful handling',summary:'Information being publicly accessible does not make every collection or reuse appropriate. A responsible review considers purpose, proportionality, source quality, privacy risk and the people affected.',sections:[['Start with a defined purpose','Write down the question the research is intended to answer and why each data element is needed. Prefer aggregated, synthetic or minimized data when individual-level detail is unnecessary. Avoid collecting sensitive identifiers just because a source exposes them.'],['Assess the full data lifecycle','Map where information comes from, where it is stored, who can access it, how it is shared and when it should be deleted. Consider whether combining separate public records could expose a person to a new risk. Apply access controls and a clear retention schedule rather than treating public visibility as unlimited permission.'],['Communicate uncertainty and boundaries','Record source dates, collection limitations, assumptions and confidence. Separate observed facts from inference. When publishing a finding, remove unnecessary personal details and follow the applicable law, service terms and responsible-disclosure process.']],checklist:['Define the research purpose and minimum required data.','Prefer aggregate or synthetic data where practical.','Document access, sharing, retention and deletion rules.','Remove personal details that are not necessary to explain the finding.'],references:[['NIST Privacy Framework 1.1','https://www.nist.gov/privacy-framework/privacy-framework','NIST identifies the framework as a voluntary tool for organizations to identify and manage privacy risk.'],['NIST CSWP 40 — Privacy Framework 1.1','https://csrc.nist.gov/pubs/cswp/40/nist-privacy-framework-11/final','Final publication dated 8 December 2026; describes privacy-risk management outcomes and practices.']]},
'005':{category:'SECURE DEVELOPMENT',slug:'secure-development',title:'Treat every input as untrusted',summary:'Input validation checks whether data matches the format and business rules an application expects. It is one part of a broader set of protections, not a substitute for authorization, parameterized queries or output encoding.',sections:[['Validate both syntax and meaning','Check that values have the expected type, format, length and allowed range. Then check whether they make sense for the requested operation: dates must be consistent, fixed choices must belong to the allowed set and related fields must agree. Enforce the rules on the server even when the browser provides immediate feedback.'],['Use an allowlist and reject invalid requests clearly','Define what each field is allowed to contain instead of trying to enumerate every suspicious string. Preserve legitimate names, punctuation and non-English text. Apply sensible size limits and reject malformed or unexpected structures before they reach business logic.'],['Keep validation separate from other controls','Use parameterized queries for database operations and context-aware output encoding when rendering data. Check authorization independently: a well-formed user ID does not prove that the requester may access that user’s record. If accepting rich HTML, use a maintained sanitizer designed for that purpose.']],checklist:['Validate type, format, range, length and business meaning on the server.','Allow only intended enum values and object properties.','Use parameterized database queries and context-aware output encoding.','Check authorization separately for every protected operation.'],references:[['OWASP Input Validation Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html','OWASP distinguishes syntax and semantic validation and emphasizes server-side validation and complementary controls.']]}}

const allPages = [
 ['Home','index.html','ZERO LABS learning platform overview'],
 ['Academy catalogue','academy.html','195 original courses across nine academic departments'],
 ['Learning paths','paths.html','Guided skill paths and career-aligned learning sequences'],
 ['My Learning','learn.html','Member dashboard, progress, saved courses and skill tracking'],
 ['Projects','projects.html','Defensive portfolio briefs and practical project work'],
 ['Resources','resources.html','Documentation, research, practice labs and security tools'],
 ['Plans and access','pricing.html','Free standard curriculum and individually priced premium masterclasses'],
 ['Security Checkup','checkup.html','Private personal security baseline'],
 ['Practice Labs','labs.html','Safe simulated exercises'],
 ['Tools','tools.html','URL anatomy and SHA-256 utility'],
 ['Research','research.html','Defensive field notes'],
 ['Account security field note','research-note-001.html','Unique passwords, MFA, account recovery and session review'],
 ['Secure headers field note','research-note-002.html','Content Security Policy and defensive browser headers'],
 ['Backup resilience field note','research-note-003.html','Offline encrypted backups and restoration testing'],
 ['Privacy field note','research-note-004.html','Purpose limitation, minimization and privacy risk'],
 ['Input validation field note','research-note-005.html','Server-side validation, parameterization and output encoding'],
 ['Security','security.html','Defensive resources and safe learning tools'],
 ['Services','services.html','Authorized security services'],
 ['About','about.html','Mission and founder'],
 ['Trust','trust.html','Privacy and responsible disclosure'],
 ['Contact','contact.html','Contact and project enquiries'],
];

const nav = [
 {label:'CATALOG',active:['academy'],items:[['Browse all courses','academy.html','195 original learning tracks across nine departments'],['Learning paths','paths.html','Follow a guided skill or career-aligned sequence'],['Premium masterclasses','academy.html#premium-collection','Explore protected specialist programmes']]},
 {label:'LEARNING PATHS',active:['paths'],items:[['Skill paths','paths.html#skill-paths','Build a focused technical capability'],['Career paths','paths.html#career-paths','Follow a structured role-aligned sequence'],['My Learning','learn.html','Resume courses and view progress']]},
 {label:'PROJECTS',active:['projects'],items:[['Project library','projects.html','Defensive briefs for a technical portfolio'],['My project board','learn.html#projects','Track project completion on this device'],['Project standards','projects.html#portfolio-standard','Scope, evidence and professional handover']]},
 {label:'RESOURCES',active:['resources','research'],items:[['Documentation & references','resources.html#docs','Official technical documentation'],['Practice labs','labs.html','Safe, simulated learning exercises'],['Research desk','research.html','Source-led defensive field notes'],['Security tools','tools.html','Utilities and personal checkup']]},
 {label:'PRICING',active:['pricing'],items:[['Plans & access','pricing.html','How ZERO LABS learning access works'],['Premium enrolment','pricing.html#premium','Individual masterclass fees and verification']]},
 {label:'INSTITUTE',active:['about','services'],items:[['About ZERO LABS','about.html','Mission, leadership and academic structure'],['Authorized services','services.html','Scope-led security enquiries'],['Security & conduct','security.html','Safety boundaries and learning rules'],['Trust & privacy','trust.html','Data handling and responsible disclosure'],['Contact','contact.html','Project and academic enquiries']]}
];
let academyProgressCache={};
let academyUnlockedCourses=[];
let academyIsAdmin=false;
let academySupabaseClient=null;
let academyLoadVersion=0;
let academyMemberActive=false;
let academyRecentAttempts=[];
let academyMemberInfo=null;
function readCourseProgress(){return academyProgressCache;}
function countCourseProgress(id){const state=readCourseProgress();return Array.isArray(state[id])?state[id].length:0;}
function brand(){return '<a class="brand" href="index.html" aria-label="ZERO LABS home"><span class="brand-mark">Z</span><span class="brand-word">ZERO LABS<small>INDEPENDENT SECURITY OFFICE</small></span></a>';}
function link(href,label,cls){return '<a class="'+(cls||'')+'" href="'+href+'">'+label+'</a>';}
function hero(label,title,lead,aside,actions){
 const homeVisual=page==='home'?'<div class="hero-visual" aria-hidden="true"><svg viewBox="0 0 640 640" role="presentation" focusable="false"><defs><radialGradient id="zlOrbCore"><stop offset="0" stop-color="#d7f16a" stop-opacity=".42"/><stop offset=".34" stop-color="#172b49" stop-opacity=".22"/><stop offset="1" stop-color="#172b49" stop-opacity="0"/></radialGradient><linearGradient id="zlOrbBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#172b49" stop-opacity="0"/><stop offset=".48" stop-color="#172b49" stop-opacity=".95"/><stop offset="1" stop-color="#172b49" stop-opacity="0"/></linearGradient><linearGradient id="zlOrbLime" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d7f16a" stop-opacity="0"/><stop offset=".55" stop-color="#d7f16a" stop-opacity=".95"/><stop offset="1" stop-color="#d7f16a" stop-opacity="0"/></linearGradient></defs><circle class="orbital-core" cx="320" cy="320" r="174" fill="url(#zlOrbCore)"/><circle class="orbital-ring orbital-ring-a" cx="320" cy="320" r="226"/><ellipse class="orbital-ring orbital-ring-b" cx="320" cy="320" rx="158" ry="226" transform="rotate(34 320 320)"/><ellipse class="orbital-ring orbital-ring-c" cx="320" cy="320" rx="158" ry="226" transform="rotate(-34 320 320)"/><circle class="orbital-ring orbital-ring-d" cx="320" cy="320" r="184"/><path class="orbital-beam orbital-beam-blue" d="M88 353 C166 165 332 86 535 171"/><path class="orbital-beam orbital-beam-lime" d="M111 445 C247 560 441 511 547 344"/><path class="orbital-beam orbital-beam-blue orbital-beam-short" d="M172 180 C284 99 414 113 485 195"/><circle class="orbital-node orbital-node-blue" cx="535" cy="171" r="6"/><circle class="orbital-node orbital-node-lime" cx="111" cy="445" r="5"/><circle class="orbital-center" cx="320" cy="320" r="4"/></svg></div>':'';
 return '<section class="hero"><div class="hero-copy"><div class="eyebrow">'+label+'</div><h1>'+title.replace(/\n/g,'<br>')+'</h1><p class="hero-lead">'+lead+'</p><div class="hero-ctas">'+actions+'</div></div><aside class="hero-aside">'+aside+'<span class="hero-index">ZERO LABS / INDEPENDENT SECURITY OFFICE<br>SECURE · RESEARCH · INNOVATE</span></aside>'+homeVisual+'<div class="hero-bottom"><span>THINK IN SYSTEMS. DEFEND WITH INTENTION.</span><span>SCROLL TO EXPLORE ↓</span></div></section>';
}
function pageHero(label,title,lead,aside){return '<section class="page-hero"><div><div class="eyebrow">'+label+'</div><h1>'+title.replace(/\n/g,'<br>')+'</h1><p>'+lead+'</p></div><aside class="page-hero-aside">'+aside+'</aside></section>';}
function sectionHead(kicker,title,desc){return '<div class="section-head"><div><div class="eyebrow">'+kicker+'</div><h2>'+title.replace(/\n/g,'<br>')+'</h2></div><p>'+desc+'</p></div>';}


/* Academy subject facets derive from stable course IDs, not invented database metadata. */
const academyCategoryFilters = [
 {value:'ai-data-automation',label:'AI, Data & Automation',pattern:/(ai-|secure-ai|advanced-python-data|data-analytics|database-performance|security-data-science|r-data-analysis|mojo-ai-performance)/},
 {value:'programming-development',label:'Programming & Software Development',pattern:/(html-css|python|javascript|typescript|java-|c-cpp|csharp|go-|rust|php|ruby|swift|kotlin|dart|sql-|bash-powershell|lua|matlab|perl|scala|cpp-systems|dotnet|laravel|mobile-engineering|assembly|gdscript|visual-basic|vba-office|groovy|zig|micropython|lisp|elixir|objective-c|haskell|delphi|fortran|erlang|julia|clojure|gleam|ada-|fsharp|ocaml|cobol|prolog|solidity|mojo|odin|elm|nix-reproducible)/},
 {value:'digital-marketing-growth',label:'Digital Marketing & Growth',pattern:/(digital-marketing|seo-content|social-media|growth-marketing|technical-seo|paid-media|content-strategy)/},
 {value:'freelancing-independent-work',label:'Freelancing & Independent Work',pattern:/(freelanc|freelance-studio|freelance-finance|crm-sales|ecommerce-store)/},
 {value:'design-media-production',label:'Design & Media Production',pattern:/(ui-ux|video-editing|graphic-design)/},
 {value:'professional-practice',label:'Professional Practice & Delivery',pattern:/(project-management|technical-writing|business-communication)/},
 {value:'foundations-systems',label:'Foundations & Systems',pattern:/^(foundations|linux|networking|windows-endpoint-defense|macos-enterprise-security)$/},
 {value:'identity-access',label:'Identity & Access',pattern:/(zero-trust|identity|active-directory|oauth|saml|pki|cryptographic-key|secrets-workload|phishing-resistant|network-access-control|physical-security|email-authentication)/},
 {value:'detection-response',label:'Detection & Response',pattern:/(forensics|dfir|incident|detection|threat-hunting|threat-intelligence|mitre-attack|malware|adversary|red-team|ransomware|edr|siem|soar|soc|honeypot|deception|email-security-bec)/},
 {value:'network-connectivity',label:'Network & Connectivity',pattern:/(network|wireless|bgp|sdwan|bluetooth|nfc-rfid|software-defined-radio|5g-telecom|vpn|dns|firewall|telecom)/},
 {value:'cloud-platform',label:'Cloud & Platform',pattern:/(cloud|aws|azure|gcp|container|kubernetes|microservices|serverless|saas|hypervisor|cdn-cache|postgres|database|linux-kernel|windows-kernel|linux-server|infrastructure-as-code|nix-reproducible)/},
 {value:'application-software',label:'Application & Software',pattern:/(web|appsec|api|graphql|browser|mobile|android|ios|blockchain|defi|secure-code|cicd|software-supply|binary-program|exploit|vulnerability-research|reverse-engineering|security-testing|fuzzing|bug-bounty|solidity)/},
 {value:'governance-privacy',label:'Governance, Risk & Privacy',pattern:/(osint|grc|risk|privacy|data-loss|insider-risk|payment|executive-security|enterprise-backup|vulnerability-management|attack-surface)/},
 {value:'hardware-emerging',label:'Hardware & Emerging Technology',pattern:/(^|-)ai(-|$)|secure-ai|quantum|firmware|uefi|hardware|side-channel|iot|ics-ot|automotive|satellite|space|embedded/},
 {value:'architecture-assurance',label:'Architecture & Assurance',pattern:/(security-architecture|threat-modeling|technical-writing|project-management)/}
];
const academyDepartments = [
 {value:'cybersecurity-defence',number:'01',title:'Cybersecurity & Ethical Hacking',short:'DEFEND',description:'Security foundations, authorized offensive testing, detection, forensics, identity, governance and defensive research.'},
 {value:'software-programming',number:'02',title:'Software Engineering & Programming',short:'BUILD',description:'Programming languages, web and application engineering, mobile development, systems programming and production software.'},
 {value:'ai-data-automation',number:'03',title:'AI, Data & Automation',short:'ANALYSE',description:'AI integration, agent assurance, data engineering, analytics, evaluation and automation.'},
 {value:'cloud-devops-platform',number:'04',title:'Cloud, DevOps & Platform Engineering',short:'OPERATE',description:'Cloud architecture, containers, infrastructure as code, platform engineering, reliability and secure delivery.'},
 {value:'infrastructure-emerging',number:'05',title:'Networks, Hardware & Emerging Systems',short:'CONNECT',description:'Networking, embedded systems, IoT, firmware, telecommunications and critical infrastructure.'},
 {value:'digital-marketing-growth',number:'06',title:'Digital Marketing & Growth',short:'GROW',description:'SEO, content strategy, analytics, social platforms, paid media, conversion and measurable growth.'},
 {value:'freelance-business',number:'07',title:'Freelancing & Business Operations',short:'DELIVER',description:'Client services, freelancing, e-commerce, CRM, pricing and sustainable independent work.'},
 {value:'design-creative-media',number:'08',title:'Design & Creative Media',short:'CREATE',description:'User experience, visual identity, graphic design, digital content and video production.'},
 {value:'professional-delivery',number:'09',title:'Professional Practice & Communication',short:'LEAD',description:'Project delivery, documentation, stakeholder communication and professional operating standards.'}
];
function academyDepartmentFor(course){
 const id=String(course?.id||'').toLowerCase(),n=Number(course?.n||0);
 if(/^(ai-integration|ai-agent-workflows|data-analytics|advanced-python-data|database-performance|security-data-science|r-data-analysis|mojo-ai-performance)/.test(id))return 'ai-data-automation';
 if(/^(cloud-security|cloud-|aws-|azure-|gcp-|container-kubernetes|kubernetes-|serverless-|microservices-|saas-|hypervisor-|cdn-cache|cloud-devops|go-cloud|dotnet-cloud|nix-reproducible)/.test(id))return 'cloud-devops-platform';
 if(/(network|wireless|iot-|ics-ot|automotive|5g-telecom|satellite-space|uefi-|firmware|hardware-security|bluetooth|nfc-rfid|software-defined-radio|bgp-rpki|sdwan-sase|network-access-control|micropython)/.test(id))return 'infrastructure-emerging';
 if(/^(digital-marketing|seo-content|social-media|growth-marketing|technical-seo|paid-media|content-strategy)/.test(id))return 'digital-marketing-growth';
 if(/(freelanc|freelance-finance|ecommerce-store|crm-sales)/.test(id))return 'freelance-business';
 if(/(ui-ux|video-editing|graphic-design)/.test(id))return 'design-creative-media';
 if(/(project-management|technical-writing|business-communication)/.test(id))return 'professional-delivery';
 if(/(solidity-smart-contract|bug-bounty|red-team|web-app-ethical|exploit-research|vulnerability-research|adversary-emulation)/.test(id))return 'cybersecurity-defence';
 if(n>0&&n<=116)return 'cybersecurity-defence';
 if(/(python|javascript|typescript|java-|c-cpp|csharp|go-|rust|php|ruby|swift|kotlin|dart|sql-|bash-powershell|lua|matlab|perl|scala|cpp-systems|dotnet|laravel|mobile-engineering|assembly|gdscript|visual-basic|vba-office|groovy|zig|lisp|elixir|objective-c|haskell|delphi|fortran|erlang|julia|clojure|gleam|ada-|fsharp|ocaml|cobol|prolog|mojo|odin|elm)/.test(id))return 'software-programming';
 return 'professional-delivery';
}
function academyDepartmentLabel(value){return academyDepartments.find(d=>d.value===value)?.title||'Cybersecurity & Ethical Hacking';}
function academyCategoryFor(course){
 const id=String(course?.id||'').toLowerCase();
 return academyCategoryFilters.find(category=>category.pattern.test(id))?.value||'architecture-assurance';
}
function academyCategoryLabel(value){
 return academyCategoryFilters.find(category=>category.value===value)?.label||'Architecture & Assurance';
}
function courseCard(c){
 const category=academyCategoryFor(c),department=academyDepartmentFor(c);
 const unlocked=!c.isPremium||academyUnlockedCourses.includes(c.id);
 const n=Math.min(countCourseProgress(c.id),c.lessonCount),pct=Math.round(n/c.lessonCount*100);
 const progressHTML='<div class="course-progress-area" data-course-progress-area="'+c.id+'"'+(c.isPremium&&!unlocked?' hidden':'')+'><div class="progress-track" role="progressbar" aria-label="'+escapeHTML(c.name)+' completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill" data-course-progress-fill="'+c.id+'" style="width:'+pct+'%"></div></div><div class="progress-meta"><span data-course-progress-count="'+c.id+'">'+n+'/'+c.lessonCount+' LESSONS COMPLETE</span><span data-course-progress-pct="'+c.id+'">'+pct+'%</span></div></div>';
 const premiumStamp=c.isPremium?'<span class="zl-premium-card-overline"><span>ZERO LABS / SPECIALIST SERIES</span><span>NO. '+escapeHTML(c.n)+'</span></span>':'';
 const priceHTML=c.isPremium?'<div class="premium-price-row" data-premium-meta="'+c.id+'"'+(unlocked?' hidden':'')+'><span>PREMIUM MASTERCLASS</span><strong>$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD</strong></div><div class="premium-price-row premium-admin-free" data-premium-admin="'+c.id+'" hidden><span>ADMIN ACCESS</span><strong>FREE</strong></div>':'';
 return '<a class="card reveal academy-course-card '+(c.isPremium?'academy-premium-card':'')+'" href="'+c.url+'" data-course-card="'+c.id+'" data-course-level="'+c.level+'" data-course-category="'+category+'" data-course-department="'+department+'" data-premium="'+(c.isPremium?'true':'false')+'">'+premiumStamp+'<span class="tag">TRACK '+escapeHTML(c.n)+' / '+escapeHTML(c.level)+(c.isPremium?' / PREMIUM':'')+'</span><h3>'+escapeHTML(c.name)+'</h3><p>'+escapeHTML(c.desc)+'</p><span class="course-department-label">'+escapeHTML(academyDepartmentLabel(department))+'</span><span class="course-category-label">'+escapeHTML(academyCategoryLabel(category))+'</span>'+priceHTML+progressHTML+'<span class="more" data-course-cta="'+c.id+'">'+(c.isPremium&&!unlocked?'VIEW MASTERCLASS & ENROL ↗':pct===100?'REVISIT TRACK':'OPEN LEARNING PATH ↗')+'</span></a>';
}
function homePage(){
 const featured=courses.filter(c=>['appsec-engineering','cloud-security','detection-engineering','incident-response'].includes(c.id)).map(courseCard).join('');
 const notePreview=researchNotes.slice(0,3).map((n,i)=>'<a class="home-research-item" href="research.html#field-note-'+String(i+1).padStart(3,'0')+'"><span class="tag">'+n[0]+'</span><h3>'+n[1]+'</h3><p>'+n[2]+'</p><span class="more">READ FIELD NOTE ↗</span></a>').join('');
 return `<section class="zl-home-hero" aria-labelledby="zl-home-title">
  <div class="zl-container zl-home-hero__layout">
   <div class="zl-home-hero__copy">
    <span class="zl-editorial-kicker">ZERO LABS / INDEPENDENT SECURITY OFFICE</span>
    <h1 id="zl-home-title">BUILD SKILLS.<br><em>DEFEND SYSTEMS.</em></h1>
    <p class="zl-home-hero__lead">Independent cybersecurity education and technical research for people who build, assess and defend digital systems. The programme covers application security, cloud and infrastructure, identity, detection, incident response and secure engineering.</p>
    <div class="zl-home-hero__actions">
     <a class="zl-action zl-action--primary" href="academy.html">EXPLORE SPECIALIST PROGRAMMES <span aria-hidden="true">↗</span></a>
     <a class="zl-action zl-action--secondary" href="paths.html">EXPLORE LEARNING PATHS <span aria-hidden="true">↗</span></a>
    </div>
    <div class="zl-home-hero__topics" aria-label="Specialist disciplines">
     <span>APPLICATION SECURITY</span><span>CLOUD &amp; IDENTITY</span><span>DETECTION &amp; RESPONSE</span><span>SECURE ENGINEERING</span>
    </div>
   </div>
   <aside class="zl-home-hero__visual" aria-label="ZERO LABS specialist capability register">
    <div class="zl-capability-register">
     <div class="zl-capability-register__head"><span>TECHNICAL CAPABILITY REGISTER</span><span>ZERO / 001</span></div>
     <div class="zl-capability-register__title"><span>CORE PRACTICE AREAS</span><strong>08</strong></div>
     <ol class="zl-capability-register__list">
      <li><span>01</span><div><strong>Application &amp; API assurance</strong><small>Architecture · authorization · secure code</small></div></li>
      <li><span>02</span><div><strong>Cloud &amp; platform security</strong><small>Configuration · containers · resilience</small></div></li>
      <li><span>03</span><div><strong>Identity &amp; access engineering</strong><small>Federation · privilege · governance</small></div></li>
      <li><span>04</span><div><strong>Detection &amp; incident response</strong><small>Telemetry · investigation · recovery</small></div></li>
      <li><span>05</span><div><strong>Digital forensics</strong><small>Evidence · timelines · reporting</small></div></li>
      <li><span>06</span><div><strong>Network &amp; infrastructure</strong><small>Segmentation · routing · access controls</small></div></li>
      <li><span>07</span><div><strong>Secure software delivery</strong><small>DevSecOps · dependencies · release controls</small></div></li>
      <li><span>08</span><div><strong>Governance &amp; risk</strong><small>Controls · assurance · remediation</small></div></li>
     </ol>
     <div class="zl-capability-register__foot"><span>EDUCATION / RESEARCH / DEFENSIVE PRACTICE</span><span>REGISTER 01—08</span></div>
    </div>
   </aside>
  </div>
  <div class="zl-home-hero__baseline"><div class="zl-container"><span>195 LEARNING TRACKS</span><span>09 ACADEMIC DEPARTMENTS</span><span>01 RESPONSIBLE PRACTICE STANDARD</span></div></div>
 </section>
 <section class="zl-home-section zl-home-purpose" id="mission">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">01 / INSTITUTIONAL MANDATE</span><h2>TECHNICAL DEPTH.<br>DOCUMENTED PRACTICE.</h2></div><p>ZERO LABS brings structured cybersecurity education, independent technical research and defensive engineering guidance into one focused programme.</p></div>
   <div class="zl-purpose-grid">
    <div class="zl-purpose-copy"><p class="zl-lead">Security work is only useful when the method, evidence and limits are clear.</p><p>Learning paths develop practical understanding from core concepts to specialist engineering. Research notes explain technical issues with source material and stated limitations. Security guidance emphasizes ownership, written authorization, controlled validation and remediation that can be reviewed.</p></div>
    <aside class="zl-purpose-statement"><span>OPERATING PRINCIPLE</span><p>Define the scope. Verify the evidence. Explain the risk. Record the corrective action.</p><span class="zl-purpose-signoff">ZERO LABS / TECHNICAL PRACTICE</span></aside>
   </div>
  </div>
 </section>
 <section class="zl-home-section zl-home-divisions" id="specialisms">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">02 / SPECIALIST DISCIPLINES</span><h2>ENGINEERING AREAS.<br>DEFINED RESPONSIBILITIES.</h2></div><p>Specialist disciplines are kept distinct so learners can select a clear technical pathway and understand its prerequisites, practice and outcomes.</p></div>
   <div class="zl-practice-grid">
    <article><span>01 / APPLICATIONS</span><h3>Application &amp; API Security</h3><p>Threat modelling, access control, secure code review, API assurance and vulnerability remediation.</p><a href="academy.html">VIEW RELATED PROGRAMMES ↗</a></article>
    <article><span>02 / INFRASTRUCTURE</span><h3>Cloud &amp; Platform Engineering</h3><p>Cloud identity, container security, Kubernetes controls, configuration assurance and recovery.</p><a href="academy.html">VIEW RELATED PROGRAMMES ↗</a></article>
    <article><span>03 / IDENTITY</span><h3>Identity &amp; Access Management</h3><p>Authentication, federation, privileged access, directory security and access governance.</p><a href="academy.html">VIEW RELATED PROGRAMMES ↗</a></article>
    <article><span>04 / OPERATIONS</span><h3>Detection &amp; Incident Response</h3><p>Telemetry design, SIEM engineering, threat hunting, case handling and response readiness.</p><a href="academy.html">VIEW RELATED PROGRAMMES ↗</a></article>
    <article><span>05 / INVESTIGATION</span><h3>Digital Forensics</h3><p>Evidence preservation, system artefacts, timelines, forensic readiness and reporting discipline.</p><a href="academy.html">VIEW RELATED PROGRAMMES ↗</a></article>
    <article><span>06 / GOVERNANCE</span><h3>Risk &amp; Security Assurance</h3><p>Security architecture, control assessment, third-party risk and executive reporting.</p><a href="academy.html">VIEW RELATED PROGRAMMES ↗</a></article>
   </div>
  </div>
 </section>
 <section class="zl-home-section zl-home-learning" id="featured-learning">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">03 / THE ACADEMY</span><h2>ADVANCED PATHWAYS.<br>APPLIED OUTCOMES.</h2></div><p>Selected specialist programmes from the current catalogue. Lessons, assessments and premium access continue to follow the existing member and entitlement rules.</p></div>
   <div class="grid academy-course-grid">__FEATURED__</div>
   <p class="zl-section-action"><a class="zl-action zl-action--secondary" href="academy.html">BROWSE ALL 195 LEARNING TRACKS ↗</a></p>
  </div>
 </section>
 <section class="zl-home-section zl-home-professional" id="professional-method">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">04 / PROFESSIONAL METHOD</span><h2>FROM SCOPE<br>TO VERIFICATION.</h2></div><p>Professional security work is a controlled process. The method below is used as a learning framework and a basis for any separately agreed engagement.</p></div>
   <div class="zl-method-grid">
    <article><span>01</span><h3>Scope &amp; authority</h3><p>Identify the system owner, written permission, in-scope assets, exclusions, timing and data-handling rules.</p></article>
    <article><span>02</span><h3>Evidence collection</h3><p>Record reproducible observations, source context, affected components and relevant test conditions.</p></article>
    <article><span>03</span><h3>Risk assessment</h3><p>Explain practical impact, likelihood, affected trust boundaries and limitations of the finding.</p></article>
    <article><span>04</span><h3>Remediation &amp; retest</h3><p>Set corrective actions, ownership and validation criteria, then document closure or remaining risk.</p></article>
   </div>
   <p class="zl-professional-note">No external system is tested without explicit authorization. Course completion is educational progress and is not a professional certification.</p>
  </div>
 </section>
 <section class="zl-home-section zl-home-evidence" id="platform-statistics">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">05 / ACADEMY CATALOGUE</span><h2>STRUCTURED LEARNING.<br>MEASURED CONTENT.</h2></div><p>Catalogue totals reflect the current Academy database. They describe course structure, not public access to protected premium lessons.</p></div>
   <div class="zl-stat-grid" aria-label="ZERO LABS Academy catalogue totals">
    <div><strong>195</strong><span>COURSES IN THE CATALOGUE</span></div>
    <div><strong>1,412</strong><span>PROTECTED LESSONS</span></div>
    <div><strong>1,796</strong><span>GRADED QUESTIONS</span></div>
   </div>
   <p class="zl-evidence-note">The catalogue contains 68 standard courses and 127 premium masterclasses across nine academic departments. Premium access remains entitlement-controlled and subject to manual payment verification.</p>
  </div>
 </section>
 <section class="zl-home-section zl-home-research" id="research-highlights">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">06 / RESEARCH DESK</span><h2>SOURCE MATERIAL.<br>TRACEABLE CONCLUSIONS.</h2></div><p>Research notes are educational technical briefs. They identify their sources, explain context and distinguish established facts from assumptions.</p></div>
   <div class="zl-research-grid">__NOTES__</div>
   <p class="zl-section-action"><a class="zl-action zl-action--secondary" href="research.html">OPEN THE RESEARCH DESK ↗</a></p>
  </div>
 </section>
 <section class="zl-home-founder" id="founder">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">07 / FOUNDING OFFICE</span><h2>INDEPENDENT IN PURPOSE.<br>ACCOUNTABLE IN PRACTICE.</h2></div><p>ZERO LABS is a founder-led independent initiative focused on technical education, security research and defensive practice.</p></div>
   <div class="zl-founder-home-grid">
    <div class="zl-founder-register">
     <span>ZERO LABS / FOUNDING OFFICE</span>
     <strong>YZ</strong>
     <b>M. YOUSAF ZIA</b>
     <small>FOUNDER &amp; PROJECT LEAD</small>
     <div>INDEPENDENT INITIATIVE<br>CYBERSECURITY EDUCATION<br>TECHNICAL RESEARCH</div>
    </div>
    <div class="zl-founder-home-copy">
     <span class="zl-editorial-kicker">FOUNDER &amp; PROJECT LEAD</span>
     <h3>M. Yousaf Zia</h3>
     <p class="zl-founder-home-lead">Founder of ZERO LABS, an independent cybersecurity education and research initiative.</p>
     <p>The project brings together structured courses, technical field notes and practical defensive resources. Its published material is designed to explain methods and limitations rather than imply accreditation, operational coverage or guaranteed outcomes.</p>
     <div class="zl-founder-home-actions"><a class="zl-action zl-action--primary" href="about.html#founder">READ THE INSTITUTIONAL PROFILE ↗</a><a class="zl-editorial-link" href="about.html">ABOUT ZERO LABS ↗</a></div>
    </div>
   </div>
  </div>
 </section>
 <section class="zl-home-section zl-home-trust" id="trust-responsibility">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">08 / CONTROL &amp; TRUST</span><h2>AUTHORIZATION.<br>EVIDENCE. ACCOUNTABILITY.</h2></div><p>Security education must protect the people and systems it discusses. The platform makes its access rules and limitations explicit.</p></div>
   <div class="zl-trust-grid">
    <article><span>01 / AUTHORIZATION</span><h3>Written scope comes first.</h3><p>Testing is limited to owned systems or assets covered by explicit written permission and agreed rules.</p></article>
    <article><span>02 / EVIDENCE</span><h3>Keep findings reproducible.</h3><p>Record context, impact, limitations and recommended corrective action rather than relying on unverified claims.</p></article>
    <article><span>03 / DATA PROTECTION</span><h3>Respect member records.</h3><p>Protected lessons, account progress and premium access remain subject to the existing member controls.</p></article>
   </div>
   <p class="zl-section-action"><a class="zl-action zl-action--secondary" href="trust.html">READ THE TRUST &amp; PRIVACY POLICY ↗</a></p>
  </div>
 </section>
 <section class="zl-home-contact" id="contact-zero-labs">
  <div class="zl-container zl-home-contact__layout">
   <div><span class="zl-editorial-kicker">09 / ENQUIRIES</span><h2>START WITH<br>A DEFINED BRIEF.</h2><p>For course information, technical research discussions or a possible scoped review, outline the system, ownership context, objective and requested outcome. Do not include credentials or sensitive records.</p><a class="zl-action zl-action--primary" href="contact.html">CONTACT ZERO LABS ↗</a></div>
   <div class="zl-home-contact__details"><span>GENERAL ENQUIRIES</span><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a><span>FOUNDER / PROJECT LEAD</span><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a><span>WHATSAPP</span><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></div>
  </div>
 </section>
 <div class="notice"><strong>RESPONSIBLE SECURITY.</strong> All practical testing must be limited to systems you own or have explicit written authorization to assess. ZERO LABS does not provide unauthorized access, covert surveillance or access to private records.</div>`.replace('__FEATURED__',featured).replace('__NOTES__',notePreview);
}
function academyOverview(){
 const totalLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 return '<section class="academy-overview" aria-label="Your Academy progress"><div class="academy-overview-heading"><div><div class="eyebrow">MEMBER WORKSPACE / YOUR LEARNING</div><h2>YOUR PROGRESS.<br>YOUR NEXT MOVE.</h2></div><p id="academy-overview-message" aria-live="polite">Sign in to see your saved learning activity and progress across all tracks.</p></div><div class="academy-overview-metrics"><div><strong id="academy-overview-completed">0</strong><span>LESSONS COMPLETED</span></div><div><strong id="academy-overview-active">0</strong><span>TRACKS IN PROGRESS</span></div><div><strong id="academy-overview-finished">0</strong><span>TRACKS COMPLETED</span></div><div><strong id="academy-overview-total">'+totalLessons+'</strong><span>LESSONS IN CATALOGUE</span></div></div><p class="academy-overview-note">The catalogue contains '+totalLessons+' lessons across all '+courses.length+' tracks. Your progress figures reflect the courses currently available to your member account.</p><div class="academy-overview-track" role="progressbar" aria-label="Overall Academy lesson completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="academy-overview-fill"></span></div><div class="academy-overview-foot"><span>OVERALL LEARNING COMPLETION</span><strong id="academy-overview-percent">0%</strong></div><section class="academy-member-dashboard" id="academy-member-dashboard" hidden aria-label="Your member learning dashboard"><div class="academy-member-dashboard-heading"><div><div class="eyebrow">MEMBER WORKSPACE / PERSONAL RECORD</div><h3>YOUR NEXT STEPS.</h3></div><p>Continue a course you have started and review the latest assessment results saved to your account.</p></div><div class="academy-dashboard-metrics" id="academy-dashboard-metrics"><article><span>TRACKS STARTED</span><strong id="academy-dashboard-started">—</strong></article><article><span>TRACKS COMPLETED</span><strong id="academy-dashboard-completed">—</strong></article><article><span>RECENT ASSESSMENT AVG.</span><strong id="academy-dashboard-average">—</strong></article><article><span>RECENT PASS RATE</span><strong id="academy-dashboard-pass-rate">—</strong></article></div><p class="academy-dashboard-metric-note">Assessment indicators use up to the latest five submitted attempts, not an all-time score.</p><div class="academy-dashboard-grid"><article class="academy-dashboard-panel"><div class="academy-dashboard-panel-top"><div><span class="tag">LEARNING / CONTINUE</span><h4>Pick up where you left off.</h4></div><a href="#featured-learning">COURSE CATALOGUE ↗</a></div><div class="academy-dashboard-list" id="academy-continue-list"><p class="academy-dashboard-empty">Loading your learning progress…</p></div><div class="academy-dashboard-panel-top" style="margin-top:16px"><div><span class="tag">LEARNING / COMPLETED</span><h4>Tracks you have finished.</h4></div><span class="academy-dashboard-caption">ALL LESSONS COMPLETE</span></div><div class="academy-dashboard-list" id="academy-completed-list"><p class="academy-dashboard-empty">Loading completed tracks…</p></div></article><article class="academy-dashboard-panel"><div class="academy-dashboard-panel-top"><div><span class="tag">ASSESSMENTS / RECENT</span><h4>Your latest results.</h4></div><span class="academy-dashboard-caption">LATEST 5 ATTEMPTS</span></div><div class="academy-dashboard-list" id="academy-assessment-history"><p class="academy-dashboard-empty">Loading assessment history…</p></div></article></div><article class="academy-dashboard-panel academy-dashboard-account" aria-label="Member account details"><div class="academy-dashboard-panel-top"><div><span class="tag">ACCOUNT / IDENTITY</span><h4>Your member details.</h4></div><span class="academy-dashboard-caption">PRIVATE SESSION DETAILS</span></div><div class="academy-dashboard-list" id="academy-account-details"><p class="academy-dashboard-empty">Loading your account details…</p></div></article></section></section>';
}

const ZL_LEARNING_PATHS = [
 {id:'cybersecurity-foundations',type:'skill',label:'SKILL PATH',title:'Cybersecurity Foundations',level:'Beginner → Intermediate',summary:'Build a reliable base in security principles, Linux, networking, web concepts and evidence handling.',courseIds:['foundations','linux','networking','web','forensics']},
 {id:'application-security-engineer',type:'career',label:'CAREER PATH',title:'Application Security Engineer',level:'Beginner → Expert',summary:'Progress from web fundamentals through secure engineering, API assurance and authorized application assessment.',courseIds:['foundations','web','appsec-engineering','api-security-testing','web-app-ethical-hacking']},
 {id:'soc-detection-operations',type:'career',label:'CAREER PATH',title:'SOC & Detection Operations',level:'Beginner → Expert',summary:'Develop monitoring, investigation, detection content, incident handling and security operations knowledge.',courseIds:['foundations','networking','detection-engineering','siem-engineering','incident-response']},
 {id:'cloud-security-engineer',type:'career',label:'CAREER PATH',title:'Cloud Security Engineer',level:'Intermediate → Expert',summary:'Study cloud architecture, container controls, configuration assurance and cloud incident resilience.',courseIds:['cloud-security','container-kubernetes-security','cloud-pentest-assurance','cloud-resilience-incident-command']},
 {id:'identity-access-engineer',type:'career',label:'CAREER PATH',title:'Identity & Access Engineer',level:'Intermediate → Expert',summary:'Build expertise in identity lifecycle, federation, zero trust, directory security and phishing-resistant access.',courseIds:['identity-engineering','oauth-oidc-security','zero-trust','active-directory-security','phishing-resistant-identity']},
 {id:'digital-forensics-ir',type:'career',label:'CAREER PATH',title:'Digital Forensics & Incident Response',level:'Beginner → Expert',summary:'Learn evidence preservation, investigation timelines, endpoint artefacts and structured incident response.',courseIds:['forensics','incident-response','memory-forensics-volatile-analysis','windows-dfir-event-forensics','linux-dfir-artifact-investigation']},
 {id:'network-security-engineer',type:'career',label:'CAREER PATH',title:'Network Security Engineer',level:'Beginner → Expert',summary:'Move from networking foundations to firewalls, telemetry, segmentation and wireless assurance.',courseIds:['networking','firewall-architecture','network-traffic-forensics','network-pentest-segmentation','wireless-security-assessment']},
 {id:'secure-software-developer',type:'career',label:'CAREER PATH',title:'Secure Software Developer',level:'Beginner → Advanced',summary:'Build programming and web skills, then add secure code review and software supply-chain assurance.',courseIds:['python-programming','html-css-frontend','javascript-typescript','secure-code-review-sast-dast','software-supply-chain-assurance']},
 {id:'ai-system-security',type:'skill',label:'SKILL PATH',title:'AI System Security & Assurance',level:'Intermediate → Expert',summary:'Understand AI/ML risks, tool boundaries, agent assurance and secure AI product practices.',courseIds:['ai-ml-security','ai-agent-security-tool-assurance','ai-agent-workflows-evaluation','secure-ai-product-assurance']},
 {id:'cloud-platform-engineering',type:'skill',label:'SKILL PATH',title:'Cloud & Platform Engineering',level:'Intermediate → Advanced',summary:'Connect cloud fundamentals with infrastructure as code, container platforms and modern delivery architectures.',courseIds:['cloud-security','cloud-devops-infrastructure-as-code','container-kubernetes-security','microservices-service-mesh','serverless-security']},
 {id:'data-analytics-foundations',type:'skill',label:'SKILL PATH',title:'Data Analytics & Business Intelligence',level:'Beginner → Advanced',summary:'Build practical knowledge of SQL, Python-supported analysis, business intelligence and data interpretation.',courseIds:['sql-database','advanced-python-data-automation','data-analytics-business-intelligence','r-data-analysis']},
 {id:'digital-product-growth',type:'career',label:'CAREER PATH',title:'Digital Product & Growth',level:'Beginner → Advanced',summary:'Combine user experience, visual communication, digital marketing, search strategy and growth measurement.',courseIds:['ui-ux-product-design','graphic-design-brand-systems','digital-marketing-foundations','seo-content-strategy','growth-marketing-experimentation']},
 {id:'freelance-studio',type:'career',label:'CAREER PATH',title:'Independent Digital Studio',level:'Beginner → Advanced',summary:'Develop client delivery, agency operations, pricing, project coordination and technical communication.',courseIds:['freelancing-client-delivery','freelance-studio-agency-operations','freelance-finance-pricing','project-management-delivery','technical-writing-documentation']}
];
const ZL_PORTFOLIO_PROJECTS = [
 {id:'web-assurance-map',area:'APPLICATION SECURITY',title:'Web application assurance map',brief:'Create a threat model for a training application, record trust boundaries, review access-control assumptions and produce a prioritized remediation brief.',deliverable:'Threat model · test plan · remediation register',courseId:'web'},
 {id:'linux-baseline',area:'SYSTEM HARDENING',title:'Linux server baseline',brief:'Document a safe baseline for an owned training VM: accounts, services, updates, permissions, logging and recovery checkpoints.',deliverable:'Baseline checklist · change log · validation notes',courseId:'linux-server-hardening'},
 {id:'detection-use-case',area:'SECURITY OPERATIONS',title:'Detection engineering use case',brief:'Define a defensive detection hypothesis, required telemetry, validation events, false-positive considerations and response guidance.',deliverable:'Use-case specification · test record · analyst runbook',courseId:'detection-engineering'},
 {id:'cloud-identity',area:'CLOUD SECURITY',title:'Cloud identity control review',brief:'Review a lab cloud tenant’s identity roles, privileged access, secret handling and audit coverage, then propose least-privilege improvements.',deliverable:'Identity matrix · risk log · control recommendations',courseId:'cloud-security'},
 {id:'evidence-timeline',area:'DIGITAL FORENSICS',title:'Digital evidence timeline',brief:'Use provided synthetic artefacts to build a timestamped event timeline and document provenance, hashing, assumptions and evidence limitations.',deliverable:'Evidence register · timeline · findings report',courseId:'forensics'},
 {id:'api-authorization',area:'API SECURITY',title:'API authorization test plan',brief:'Design a non-destructive test plan for a local mock API covering object-level authorization, input validation, rate limits and error handling.',deliverable:'Test cases · expected results · developer fixes',courseId:'api-security-testing'},
 {id:'privacy-risk',area:'PRIVACY & GOVERNANCE',title:'Privacy risk register',brief:'Map a fictional service’s data flows, collection purposes, retention, access controls and risk mitigations using synthetic information only.',deliverable:'Data-flow map · risk register · control owners',courseId:'privacy-engineering-governance'},
 {id:'secure-pipeline',area:'SOFTWARE DELIVERY',title:'Secure delivery pipeline review',brief:'Review a sample CI/CD design for dependency controls, build provenance, secret exposure, approvals and release evidence.',deliverable:'Pipeline diagram · control checklist · release gates',courseId:'cicd-pipeline-security'},
 {id:'mobile-threat-model',area:'MOBILE SECURITY',title:'Mobile application threat model',brief:'Model a demo mobile app’s local storage, permissions, authentication, API trust and update process, then propose privacy-preserving controls.',deliverable:'Threat model · data-storage matrix · improvement plan',courseId:'mobile-application-security'}
];
function learningPathCard(path){
 const items=path.courseIds.map(id=>courses.find(course=>course.id===id)).filter(Boolean);
 const total=items.reduce((sum,course)=>sum+course.lessonCount,0);
 const complete=items.reduce((sum,course)=>sum+Math.min(countCourseProgress(course.id),course.lessonCount),0);
 const percent=total?Math.round(complete/total*100):0;
 return '<article class="learning-path-card" data-path-card data-path-type="'+path.type+'" data-path-search="'+escapeHTML((path.title+' '+path.summary+' '+path.level).toLowerCase())+'"><div class="learning-path-card-top"><span class="path-type">'+path.label+'</span><span class="path-level">'+escapeHTML(path.level)+'</span></div><h3>'+escapeHTML(path.title)+'</h3><p>'+escapeHTML(path.summary)+'</p><div class="learning-path-milestones">'+items.map((course,index)=>'<a href="'+escapeHTML(course.url)+'"><span>'+String(index+1).padStart(2,'0')+'</span><strong>'+escapeHTML(course.name)+'</strong><small>'+escapeHTML(course.level)+'</small></a>').join('')+'</div><div class="path-progress-meta"><span>'+items.length+' COURSES · '+total+' LESSONS</span><strong>'+percent+'% COMPLETE</strong></div><div class="path-progress-track" role="progressbar" aria-label="'+escapeHTML(path.title)+' completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><span style="width:'+percent+'%"></span></div><a class="path-card-link" href="'+(items[0]?.url||'academy.html')+'">START THIS PATH ↗</a></article>';
}
function pathsPage(){
 const cards=ZL_LEARNING_PATHS.map(learningPathCard).join('');
 return pageHero('ZERO LABS / GUIDED LEARNING','A CLEAR ROUTE<br>THROUGH THE SKILLS.','Choose a focused skill path or a broader career-aligned sequence. Every path is assembled from existing ZERO LABS courses and keeps its prerequisites and specialist subjects visible.','13 CURATED PATHS<br>SKILL & CAREER ROUTES<br>COURSE-LEVEL PROGRESS')+
 '<section class="section paths-intro"><div class="paths-intro-grid"><div><span class="eyebrow">HOW PATHS WORK</span><h2>LEARN IN<br>SEQUENCE.</h2></div><p>Paths organize courses into a sensible progression. Complete the foundations, practice core methods, then move into specialist topics. A path is a learning guide—not a guarantee of employment, accreditation or professional certification.</p></div><div class="paths-filter-bar"><label><span>FIND A PATH</span><input id="paths-search" type="search" placeholder="Search cloud, identity, data, security…" autocomplete="off"></label><label><span>PATH TYPE</span><select id="paths-type-filter"><option value="all">ALL PATHS</option><option value="skill">SKILL PATHS</option><option value="career">CAREER-ALIGNED PATHS</option></select></label><span id="paths-count" aria-live="polite">13 PATHS</span></div><div class="learning-path-grid" id="learning-path-grid">'+cards+'</div></section>'+
 '<section class="section paths-outcomes"><div class="eyebrow">ZERO LABS / LEARNING STANDARD</div><h2>KNOW WHAT YOU<br>CAN DEMONSTRATE.</h2><div class="outcome-grid"><article><span>01</span><h3>Concepts</h3><p>Explain the technology, threat model and system boundaries.</p></article><article><span>02</span><h3>Practice</h3><p>Work through controlled examples and exercises in approved environments.</p></article><article><span>03</span><h3>Evidence</h3><p>Record tests, observations, decisions and limitations.</p></article><article><span>04</span><h3>Portfolio</h3><p>Present the work clearly with reproducible steps and corrective actions.</p></article></div><p class="section-action"><a class="button" href="academy.html">BROWSE ALL COURSES ↗</a> <a class="button-outline" href="learn.html">OPEN MY LEARNING ↗</a></p></section>';
}
function renderProjectCards(){
 const saved=store.get('zl-project-progress',{});
 return ZL_PORTFOLIO_PROJECTS.map(project=>{
  const course=courses.find(item=>item.id===project.courseId),checked=saved[project.id]===true;
  return '<article class="portfolio-project-card '+(checked?'is-complete':'')+'" data-project-card="'+project.id+'"><div class="project-card-head"><span>'+project.area+'</span><label><input type="checkbox" data-project-toggle="'+project.id+'" '+(checked?'checked':'')+'><span>'+(checked?'COMPLETED':'MARK COMPLETE')+'</span></label></div><h3>'+project.title+'</h3><p>'+project.brief+'</p><div class="project-deliverable"><small>EXPECTED DELIVERABLE</small><strong>'+project.deliverable+'</strong></div><a href="'+(course?.url||'academy.html')+'">PREPARE WITH '+(course?escapeHTML(course.name.toUpperCase()):'THE ACADEMY')+' ↗</a></article>';
 }).join('');
}
function projectsPage(){
 return pageHero('ZERO LABS / PROJECT STUDIO','TURN LEARNING<br>INTO EVIDENCE.','A project library for applying course concepts to controlled scenarios, synthetic datasets and systems you own or are explicitly authorized to assess.','09 PROJECT BRIEFS<br>PORTFOLIO-READY DELIVERABLES<br>LOCAL COMPLETION TRACKING')+
 '<section class="section project-studio-intro"><div class="paths-intro-grid"><div><span class="eyebrow">PROJECT LIBRARY</span><h2>BUILD WITH<br>A PURPOSE.</h2></div><p>Each brief includes a clear objective and a concrete deliverable. The project checklist is saved in this browser only; it is not uploaded to the ZERO LABS member database. Do not submit credentials, personal records or private client data.</p></div><div class="project-board-grid" id="projects-board">'+renderProjectCards()+'</div></section>'+
 '<section class="section" id="portfolio-standard"><div class="eyebrow">ZERO LABS / PORTFOLIO STANDARD</div><h2>DOCUMENT THE<br>METHOD, NOT JUST THE RESULT.</h2><div class="outcome-grid"><article><span>01</span><h3>Scope</h3><p>Record ownership, permission, assets, exclusions and test conditions.</p></article><article><span>02</span><h3>Evidence</h3><p>Keep reproducible observations, source context and data provenance.</p></article><article><span>03</span><h3>Remediation</h3><p>Explain practical impact and prioritized corrective actions.</p></article><article><span>04</span><h3>Handover</h3><p>Write a concise summary suitable for review by a technical owner.</p></article></div></section>';
}
function resourcesPage(){
 return pageHero('ZERO LABS / RESOURCE CENTER','REFERENCE MATERIAL.<br>TOOLS FOR PRACTICE.','A single starting point for documentation, defensive research, practice labs, security utilities and personal learning resources.','DOCUMENTATION<br>PRACTICE & TOOLING<br>RESEARCH & CHECKUP')+
 '<section class="section resources-overview"><div class="resource-category-grid"><a href="research.html" class="resource-category-card"><span>01 / RESEARCH</span><h3>Research Desk</h3><p>Read short defensive notes with source material, stated limitations and practical takeaways.</p><b>OPEN FIELD NOTES ↗</b></a><a href="labs.html" class="resource-category-card"><span>02 / PRACTICE</span><h3>Practice Labs</h3><p>Use safe, simulated exercises to explore concepts without testing real third-party systems.</p><b>OPEN PRACTICE LABS ↗</b></a><a href="tools.html" class="resource-category-card"><span>03 / UTILITIES</span><h3>Security Tools</h3><p>Use the available URL anatomy and SHA-256 utilities for study and defensive workflows.</p><b>OPEN UTILITIES ↗</b></a><a href="checkup.html" class="resource-category-card"><span>04 / PERSONAL SECURITY</span><h3>Security Checkup</h3><p>Review your own account, device and recovery safeguards with a private checklist.</p><b>START A CHECKUP ↗</b></a></div></section>'+
 '<section class="section" id="docs"><div class="eyebrow">OFFICIAL DOCUMENTATION / REFERENCE SHELF</div><h2>START WITH<br>PRIMARY SOURCES.</h2><p class="section-lead">External documentation is linked for further study. ZERO LABS does not own or endorse these projects and does not reproduce their course content.</p><div class="grid two resource-doc-grid"><a class="card" href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener noreferrer"><span class="tag">APPLICATION SECURITY</span><h3>OWASP Top 10</h3><p>Awareness material covering major web application security risks.</p><span class="more">OPEN OWASP ↗</span></a><a class="card" href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer"><span class="tag">RISK MANAGEMENT</span><h3>NIST Cybersecurity Framework</h3><p>A framework for understanding, assessing, prioritizing and communicating cybersecurity risk.</p><span class="more">OPEN NIST ↗</span></a><a class="card" href="https://developer.mozilla.org/en-US/docs/Web/Security" target="_blank" rel="noopener noreferrer"><span class="tag">WEB DEVELOPMENT</span><h3>MDN Web Security</h3><p>Developer-focused guidance on browser security, web risks and defensive implementation.</p><span class="more">OPEN MDN ↗</span></a><a class="card" href="https://docs.kernel.org/" target="_blank" rel="noopener noreferrer"><span class="tag">LINUX ENGINEERING</span><h3>Linux Kernel Documentation</h3><p>Official technical documentation for Linux kernel subsystems and development.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://csrc.nist.gov/pubs/sp/800/61/r2/final" target="_blank" rel="noopener noreferrer"><span class="tag">INCIDENT RESPONSE</span><h3>NIST SP 800-61</h3><p>Guidance for computer security incident handling; check current policy and newer editions before use.</p><span class="more">OPEN NIST PUBLICATION ↗</span></a><a class="card" href="https://www.postgresql.org/docs/" target="_blank" rel="noopener noreferrer"><span class="tag">DATABASE ENGINEERING</span><h3>PostgreSQL Documentation</h3><p>Official reference for PostgreSQL features, SQL, configuration and administration.</p><span class="more">OPEN POSTGRESQL ↗</span></a></div></section>';
}
function pricingPage(){
 const premium=courses.filter(course=>course.isPremium&&Number.isFinite(Number(course.priceUsd))),standard=courses.length-premium.length;
 const min=premium.length?Math.min(...premium.map(course=>Number(course.priceUsd))):0,max=premium.length?Math.max(...premium.map(course=>Number(course.priceUsd))):0;
 return pageHero('ZERO LABS / ACCESS & ENROLMENT','CLEAR ACCESS.<br>NO SURPRISES.','Understand how the standard curriculum, protected specialist masterclasses and member access work before choosing a course.','STANDARD CURRICULUM<br>INDIVIDUAL PREMIUM FEES<br>MANUAL PAYMENT VERIFICATION')+
 '<section class="section pricing-layout"><article class="access-plan-card access-plan-free"><span class="plan-label">STANDARD CURRICULUM</span><h2>OPEN<br>LEARNING.</h2><div class="plan-price">$0 <small>/ STANDARD TRACKS</small></div><p>Access the standard course catalogue after creating or signing into a member account.</p><ul><li>'+standard+' standard courses</li><li>Structured lessons and graded knowledge checks</li><li>Member progress records</li><li>Learning paths and project briefs</li></ul><a class="button" href="academy.html">EXPLORE STANDARD COURSES ↗</a></article><article class="access-plan-card access-plan-premium" id="premium"><span class="plan-label">SPECIALIST MASTERCLASSES</span><h2>ADVANCED<br>STUDY.</h2><div class="plan-price">
 const totalLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 const categoryOptions=academyCategoryFilters.map(x=>'<option value="'+x.value+'">'+x.label+'</option>').join('');
 const departmentOptions=academyDepartments.map(x=>'<option value="'+x.value+'">'+x.title+'</option>').join('');
 const departmentCards=academyDepartments.map(d=>{
  const list=courses.filter(c=>academyDepartmentFor(c)===d.value),premium=list.filter(c=>c.isPremium).length;
  return '<a class="academy-department-card" href="#department-'+d.value+'"><span class="academy-department-number">'+d.number+' / '+d.short+'</span><h3>'+d.title+'</h3><p>'+d.description+'</p><div class="academy-department-meta"><strong>'+list.length+' TRACKS</strong><span>'+premium+' PREMIUM SPECIALISMS ↗</span></div></a>';
 }).join('');
 const standardSections=academyDepartments.map(d=>{
  const list=courses.filter(c=>!c.isPremium&&academyDepartmentFor(c)===d.value);
  if(!list.length)return '';
  return '<section class="section academy-department-section" id="department-'+d.value+'" data-academy-department-section="'+d.value+'"><div class="academy-department-heading"><div><span class="eyebrow">'+d.number+' / STANDARD CURRICULUM</span><h2>'+d.title+'</h2></div><p>'+d.description+'</p></div><div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const premiumCourses=courses.filter(c=>c.isPremium),premiumCount=premiumCourses.length;
 const premiumGroups=academyDepartments.map(d=>{
  const list=premiumCourses.filter(c=>academyDepartmentFor(c)===d.value);
  if(!list.length)return '';
  return '<section class="zl-premium-department" id="premium-department-'+d.value+'" data-premium-department="'+d.value+'"><div class="zl-premium-department-head"><span class="eyebrow">'+d.number+' / SPECIALIST COLLECTION</span><h3>'+d.title+'</h3><p>'+list.length+' protected masterclasses in this department.</p></div><div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const premiumTier='<section class="section academy-premium-tier" data-premium-tier aria-labelledby="academy-premium-title"><div class="zl-premium-shell"><div class="zl-premium-topline"><span>ZERO LABS / SPECIALIST COLLECTION</span><span>DEPARTMENT-BASED EXPERT MASTERCLASSES</span></div>'+
 '<div class="zl-premium-hero"><div class="zl-premium-hero-copy"><span class="zl-premium-kicker"><span aria-hidden="true"></span>ADVANCED STUDY / MEMBER ACCESS</span><h2 id="academy-premium-title">THE SPECIALIST<br><em>COLLECTION.</em></h2><p>Original advanced programmes, specialist project packs, technical decision frameworks and protected assessments. Premium tracks are grouped under their relevant department rather than mixed into one wall of cards.</p>'+
 '<div class="zl-premium-stats" aria-label="Premium curriculum facts"><div><strong>'+premiumCount+'</strong><span>MASTERCLASSES</span></div><div><strong>08</strong><span>LESSONS PER PROGRAMME</span></div><div><strong>10</strong><span>GRADED QUESTIONS</span></div></div></div>'+
 '<aside class="zl-premium-access-panel" aria-label="Premium enrolment and access information"><div class="zl-premium-panel-top"><span class="zl-premium-sigil" aria-hidden="true">ZL<span>+</span></span><span>THE ACCESS STANDARD<br><strong>PROTECTED / VERIFIED</strong></span></div><h3>Depth over shortcuts.<br>Practice with purpose.</h3><p>Premium lessons and assessments open only when the signed-in account has the relevant course entitlement.</p>'+
 '<div class="zl-premium-access-routes"><div><span>01 / STANDARD MEMBER</span><strong>Request enrolment</strong><small>Payment is arranged separately. Access follows manual verification.</small></div><div><span>02 / ADMINISTRATOR</span><strong>Role-based access</strong><small>Eligible administrator accounts receive complimentary access through existing controls.</small></div></div><p class="zl-premium-payment-note">Prices are listed per course in USD. This page does not collect or process card details.</p></aside></div>'+
 '<div class="zl-premium-list-header"><div><span>THE PROGRAMMES / 01—'+String(premiumCount).padStart(3,'0')+'</span><h3>Choose a specialist department.</h3></div><p>Browse advanced programmes by discipline. Each course displays its level, study time, outline and current enrolment requirements.</p></div>'+premiumGroups+
 '<div class="zl-premium-footnote"><span>LEARNING STANDARD / ORIGINAL MATERIAL</span><p>Premium masterclasses contain eight protected lessons and ten graded assessment questions. They include original project scenarios, applied workflows, decision records, validation methods and professional review criteria. They are educational programmes, not formal accreditation or a guarantee of employment.</p></div></div></section>';
 return pageHero('ZERO LABS / ACADEMIC DEPARTMENTS','CHOOSE YOUR<br>DISCIPLINE.','A structured learning institution with separate schools for cybersecurity, software engineering, AI and data, cloud platforms, digital growth, business operations and creative practice. Courses are grouped by discipline; specialist masterclasses remain protected.','195 LEARNING TRACKS<br>9 ACADEMIC DEPARTMENTS<br>'+totalLessons+' STRUCTURED LESSONS<br>MEMBER ACCESS REQUIRED')+
 '<section class="academy-catalogue-tools"><div class="academy-catalogue-intro"><div><div class="eyebrow">ACADEMY / DEPARTMENT DIRECTORY</div><h2>LEARN WITH<br>STRUCTURE.</h2></div><p>Choose a department first, then explore its standard learning paths or protected specialist masterclasses. Each course has its own syllabus, lessons, practical work and assessment.</p></div><nav class="academy-department-grid" aria-label="Academic departments">'+departmentCards+'</nav>'+
 '<div class="academy-filter-bar"><label class="academy-search-field"><span>SEARCH ALL DEPARTMENTS</span><input type="search" id="academy-course-search" placeholder="Try Python, Solidity, cloud, SEO, freelancing…" autocomplete="off"></label>'+
 '<label class="academy-level-field"><span>COMPETENCY LEVEL</span><select id="academy-level-filter"><option value="ALL">ALL LEVELS</option><option value="BEGINNER">BEGINNER</option><option value="INTERMEDIATE">INTERMEDIATE</option><option value="ADVANCED">ADVANCED</option><option value="EXPERT">EXPERT</option></select></label>'+
 '<label class="academy-category-field"><span>ACADEMIC DEPARTMENT</span><select id="academy-department-filter"><option value="ALL">ALL DEPARTMENTS</option>'+departmentOptions+'</select></label>'+
 '<label class="academy-category-field"><span>SUBJECT AREA</span><select id="academy-category-filter"><option value="ALL">ALL SUBJECT AREAS</option>'+categoryOptions+'</select></label><button type="button" class="academy-clear-filter" id="academy-clear-filter">CLEAR FILTERS</button></div>'+
 '<div class="academy-filter-status"><span id="academy-results-count" aria-live="polite">'+courses.length+' TRACKS AVAILABLE</span><span>DEPARTMENT-FIRST CATALOGUE · GRADED ASSESSMENTS · 70% PASS MARK</span></div></section>'+
 academyOverview()+standardSections+premiumTier+
 '<section class="section academy-pathways"><div class="eyebrow">ZERO LABS / RECOMMENDED PROGRESSION</div><h2>LEARN IN THE<br>RIGHT SEQUENCE.</h2><div class="academy-pathway-grid"><article><span>01</span><h3>FOUNDATIONS</h3><p>Start with the core concepts and prerequisites of your chosen department.</p></article><article><span>02</span><h3>CORE PRACTICE</h3><p>Build working skills with guided exercises, tools and assessed projects.</p></article><article><span>03</span><h3>SPECIALISATION</h3><p>Move into advanced tracks and protected professional masterclasses.</p></article><article><span>04</span><h3>PORTFOLIO</h3><p>Document the work, decisions, tests and handover as evidence of learning.</p></article></div></section>'+
 '<div class="notice"><strong>ACADEMIC STANDARD:</strong> Standard tracks contain six lessons and eight assessment questions; premium masterclasses contain eight lessons and ten questions. Practical security exercises must remain within owned, synthetic or explicitly authorized environments. Completion is educational progress, not a professional certification or job guarantee.</div>';
}
function initAcademyCatalogue(){
 const search=$('#academy-course-search'),level=$('#academy-level-filter'),department=$('#academy-department-filter'),category=$('#academy-category-filter'),clear=$('#academy-clear-filter'),count=$('#academy-results-count');
 if(!search||!level||!department||!category||!count)return;
 const cards=$('[data-course-card]'),sections=$('[data-academy-department-section]'),premiumGroups=$('[data-premium-department]'),premiumTier=$('[data-premium-tier]');
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=level.value,selectedDepartment=department.value,selectedCategory=category.value;
  let visible=0;
  cards.forEach(card=>{
   const matchesText=!query||card.textContent.toLowerCase().includes(query);
   const matchesLevel=selected==='ALL'||card.dataset.courseLevel===selected;
   const matchesDepartment=selectedDepartment==='ALL'||card.dataset.courseDepartment===selectedDepartment;
   const matchesCategory=selectedCategory==='ALL'||card.dataset.courseCategory===selectedCategory;
   const show=matchesText&&matchesLevel&&matchesDepartment&&matchesCategory;
   card.hidden=!show;if(show)visible++;
  });
  sections.forEach(section=>{section.hidden=!Array.from(section.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  premiumGroups.forEach(section=>{section.hidden=!Array.from(section.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  if(premiumTier)premiumTier.hidden=!Array.from(premiumTier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);
  count.textContent=visible+' OF '+cards.length+' TRACKS SHOWN';
 }
 search.addEventListener('input',filter);level.addEventListener('change',filter);department.addEventListener('change',filter);category.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';level.value='ALL';department.value='ALL';category.value='ALL';filter();search.focus();});
 filter();
}
function renderAcademyMemberDashboard(){
 const panel=$('#academy-member-dashboard');
 if(!panel)return;
 panel.hidden=!academyMemberActive;
 if(!academyMemberActive)return;
 const accessibleCourses=courses.filter(course=>!course.isPremium||academyUnlockedCourses.includes(course.id));
 const progressRows=accessibleCourses.map(course=>({course,count:Math.min(new Set(Array.isArray(academyProgressCache[course.id])?academyProgressCache[course.id]:[]).size,course.lessonCount)}));
 const startedTracks=progressRows.filter(row=>row.count>0).length;
 const completedTracks=progressRows.filter(row=>row.count===row.course.lessonCount).length;
 const attempts=Array.isArray(academyRecentAttempts)?academyRecentAttempts:[];
 const validAttempts=attempts.filter(item=>Number.isFinite(Number(item.score))&&Number.isFinite(Number(item.total_questions))&&Number(item.total_questions)>0);
 const averageScore=validAttempts.length?Math.round(validAttempts.reduce((sum,item)=>sum+(Number(item.score)/Number(item.total_questions))*100,0)/validAttempts.length):null;
 const passRate=validAttempts.length?Math.round(validAttempts.filter(item=>item.passed===true).length/validAttempts.length*100):null;
 const metricValues={started:String(startedTracks),completed:String(completedTracks),average:academyRecentAttempts===null?'UNAVAILABLE':averageScore===null?'—':averageScore+'%',passRate:academyRecentAttempts===null?'UNAVAILABLE':passRate===null?'—':passRate+'%'};
 Object.entries(metricValues).forEach(([key,value])=>{const node=$('#academy-dashboard-'+(key==='passRate'?'pass-rate':key));if(node)node.textContent=value;});
 const continueList=$('#academy-continue-list');
 const history=$('#academy-assessment-history');
 if(continueList){
  const items=courses
   .filter(course=>!course.isPremium||academyUnlockedCourses.includes(course.id))
   .map(course=>({course,count:Math.min(new Set(Array.isArray(academyProgressCache[course.id])?academyProgressCache[course.id]:[]).size,course.lessonCount)}))
   .filter(item=>item.count>0&&item.count<item.course.lessonCount)
   .sort((a,b)=>(b.count/b.course.lessonCount)-(a.count/a.course.lessonCount))
   .slice(0,4);
  if(items.length){
   continueList.innerHTML=items.map(({course,count})=>{
    const percent=Math.round(count/course.lessonCount*100);
    return '<a class="academy-dashboard-row" href="'+escapeHTML(course.url)+'"><span class="academy-dashboard-course"><strong>'+escapeHTML(course.name)+'</strong><small>'+count+' OF '+course.lessonCount+' LESSONS COMPLETE</small><span class="academy-dashboard-progress" role="progressbar" aria-label="'+escapeHTML(course.name)+' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><span style="width:'+percent+'%"></span></span></span><span class="academy-dashboard-percent">'+percent+'% ↗</span></a>';
   }).join('');
  }else{
   const hasCompleted=Object.values(academyProgressCache).some(value=>Array.isArray(value)&&value.length>0);
   continueList.innerHTML=hasCompleted
    ?'<p class="academy-dashboard-empty">Your accessible tracks are complete. Explore another course to keep learning.</p>'
    :'<p class="academy-dashboard-empty">No lesson progress has been recorded yet. Start with a foundation track and your next steps will appear here.</p>';
  }
 }
 const completedList=$('#academy-completed-list');
 if(completedList){
  const items=progressRows
   .filter(row=>row.count>0&&row.count===row.course.lessonCount)
   .sort((a,b)=>a.course.name.localeCompare(b.course.name))
   .slice(0,6);
  completedList.innerHTML=items.length?items.map(({course})=>'<a class="academy-dashboard-row" href="'+escapeHTML(course.url)+'"><span class="academy-dashboard-course"><strong>'+escapeHTML(course.name)+'</strong><small>'+course.lessonCount+' OF '+course.lessonCount+' LESSONS COMPLETE</small></span><span class="academy-dashboard-percent">100% ✓</span></a>').join(''):'<p class="academy-dashboard-empty">Completed learning tracks will appear here after every lesson in a track is marked complete.</p>';
 }
 if(history){
  if(academyRecentAttempts===null){
   history.innerHTML='<p class="academy-dashboard-empty">Assessment history is temporarily unavailable. Your course progress is still available.</p>';
  }else if(!academyRecentAttempts.length){
   history.innerHTML='<p class="academy-dashboard-empty">No assessment attempts are recorded yet. Your results will appear here after your first submission.</p>';
  }else{
   history.innerHTML=academyRecentAttempts.map(attempt=>{
    const course=courses.find(item=>item.id===attempt.course_id);
    const title=course?.name||'Academy course';
    const score=Number(attempt.score),total=Number(attempt.total_questions);
    const validScore=Number.isFinite(score)&&Number.isFinite(total)&&total>0;
    const date=attempt.submitted_at&&Number.isFinite(Date.parse(attempt.submitted_at))?new Date(attempt.submitted_at).toLocaleDateString():'Date unavailable';
    const outcome=attempt.passed===true?'PASSED':'REVIEW';
    return '<div class="academy-dashboard-row academy-dashboard-attempt"><span class="academy-dashboard-course"><strong>'+escapeHTML(title)+'</strong><small>'+escapeHTML(date)+' · '+(validScore?score+'/'+total+' CORRECT':'SCORE UNAVAILABLE')+'</small></span><span class="academy-dashboard-result '+(attempt.passed===true?'is-pass':'is-review')+'">'+outcome+'</span></div>';
   }).join('');
  }
 }
 const accountDetails=$('#academy-account-details');
 if(accountDetails){
  const member=academyMemberInfo||{};
  const createdAt=member.createdAt&&Number.isFinite(Date.parse(member.createdAt))?new Date(member.createdAt).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):'Date unavailable';
  const details=[
   ['DISPLAY NAME',member.displayName||'Not set'],
   ['EMAIL ADDRESS',member.email||'Not available'],
   ['MEMBER SINCE',createdAt]
  ];
  accountDetails.innerHTML=details.map(([label,value])=>'<div class="academy-dashboard-row"><span class="academy-dashboard-course"><strong>'+escapeHTML(value)+'</strong><small>'+label+'</small></span></div>').join('');
 }
}
function updateAcademyOverview(){
 const visibleCourses=courses.filter(c=>!c.isPremium||academyUnlockedCourses.includes(c.id));
 const totalLessons=visibleCourses.reduce((sum,c)=>sum+c.lessonCount,0);
 const catalogueLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 let completed=0,active=0,finished=0;
 visibleCourses.forEach(course=>{
  const count=Math.min(Array.isArray(academyProgressCache[course.id])?new Set(academyProgressCache[course.id]).size:0,course.lessonCount);
  completed+=count;
  if(count>0&&count<course.lessonCount)active++;
  if(count===course.lessonCount)finished++;
 });
 const percent=totalLessons?Math.round(completed/totalLessons*100):0;
 const ids=['academy-overview-completed','academy-overview-active','academy-overview-finished','academy-overview-percent','academy-overview-fill','academy-overview-message'];
 const nodes=ids.map(id=>$('#'+id));
 if(!nodes[0])return;
 nodes[0].textContent=String(completed);
 nodes[1].textContent=String(active);
 nodes[2].textContent=String(finished);
 if(nodes[3])nodes[3].textContent=percent+'%';
 const totalNode=$('#academy-overview-total');if(totalNode)totalNode.textContent=String(catalogueLessons);
 nodes[4].style.width=percent+'%';
 const track=nodes[4].parentElement;
 if(track)track.setAttribute('aria-valuenow',String(percent));
 nodes[5].textContent=completed?'You have completed '+completed+' of '+totalLessons+' lessons across your member learning workspace.':'Sign in to load your saved progress, or start with a foundation track.';
 renderAcademyMemberDashboard();
}
function courseAccessGate(){
 const c=courses.find(item=>item.url===location.pathname.split('/').pop());
 if(!c){
  return pageHero('THE ACADEMY / MEMBER ACCESS','YOUR LEARNING<br>STARTS HERE.','ZERO LABS Academy lessons, quizzes and learning progress are available to signed-in members. Create an account or sign in to continue.','MEMBER ACCESS REQUIRED<br>EMAIL CONFIRMATION MAY APPLY<br>SECURE ACCOUNT SESSION')+
  '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / ACADEMY ACCESS</div><h2 class="page-title">SIGN IN TO CONTINUE LEARNING.</h2><p class="hero-lead">Your account lets you access course lessons, knowledge checks and your learning workspace.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>LEARN WITH AN ACCOUNT.</h3><p>Access is checked against your member session.</p></aside></div></section>';
 }
 const price=c.isPremium?'$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD':'FREE TRACK';
 const accessNote=c.isPremium
  ?'This expert masterclass requires a signed-in account and verified premium course entitlement before protected lessons or assessments are released.'
  :'This learning path requires a signed-in member account. Course lessons and assessments are delivered after the member session is verified.';
 const stats='<div class="course-preview-facts"><span><strong>'+escapeHTML(c.level)+'</strong>LEVEL</span><span><strong>'+escapeHTML(c.time)+'</strong>ESTIMATED TIME</span><span><strong>'+Number(c.lessonCount)+'</strong>LESSONS</span><span><strong>'+escapeHTML(price)+'</strong>'+(c.isPremium?'COURSE FEE':'ACCESS')+'</span></div>';
 const overview='<section class="section course-public-preview"><div class="eyebrow">COURSE OVERVIEW / '+escapeHTML(c.id.toUpperCase())+'</div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p>'+stats+'<p class="form-note">'+escapeHTML(accessNote)+'</p></section>';
 return pageHero('ZERO LABS ACADEMY / '+escapeHTML(c.level)+' LEARNING PATH',escapeHTML(c.name.toUpperCase()),escapeHTML(c.desc),c.level+' LEVEL<br>'+escapeHTML(c.time)+' ESTIMATED<br>'+Number(c.lessonCount)+' LESSONS')+
 overview+
 (c.isPremium?premiumLearningPack(c):'')+
 '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / MEMBER LEARNING SPACE</div><h2 class="page-title">SIGN IN TO<br>OPEN THIS TRACK.</h2><p class="hero-lead">Your member workspace includes protected lesson content, applied practice, assessment results and account-based course progress.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div><p class="form-note" style="margin-top:20px">Already registered? Sign in with your confirmed email address. Never share your password or verification codes.</p></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>PROTECTED COURSE DELIVERY.</h3><p>Access is checked against your member session and premium entitlement. Signing out closes access to protected lesson content.</p><div class="notice">For your protection, use a unique password and keep your email account secured with multi-factor authentication.</div></aside></div></section>';
}

const PREMIUM_LEARNING_PROFILES=[
 {key:'identity',ids:['active-directory-security','oauth-oidc-security','saml-federation-security','phishing-resistant-identity','digital-identity-fraud-defense','secrets-workload-identity','identity-governance-pam-engineering','network-access-control-device-trust'],title:'Identity & access engineering',outcomes:['Trace authentication, federation, authorization and session trust from end to end.','Design least-privilege roles, lifecycle controls and privileged-access boundaries.','Validate both approved access and expected denial using synthetic identities.'],tools:['Keycloak','Active Directory / Entra test tenant','FIDO2 / WebAuthn','ldapsearch and klist'],project:'An identity trust map, role/claim matrix, lifecycle test record, privileged-access control plan and evidence pack.'},
 {key:'cloud',ids:['cloud-resilience-incident-command','cloud-pentest-assurance','aws-security-engineering','azure-security-engineering','gcp-security-engineering','saas-security-posture','cloud-forensics-investigation','cloud-native-runtime-defense','kubernetes-incident-response','hypervisor-virtualization-security'],title:'Cloud & platform security',outcomes:['Review tenant architecture, control-plane permissions and workload identities.','Assess network boundaries, telemetry, supply-chain provenance and cloud exposure.','Plan evidence-led incident containment and recoverability tests.'],tools:['AWS IAM Access Analyzer / CloudTrail','Azure Policy / Resource Graph','Google Cloud Asset Inventory','Trivy / kube-bench / kubectl'],project:'A cloud architecture diagram, IAM review matrix, exposure register, logging validation and recovery test report.'},
 {key:'network',ids:['network-pentest-segmentation','wireless-security-assessment','firewall-architecture','vpn-remote-access-security','dns-security-infrastructure','email-authentication-security','5g-telecom-security','bgp-rpki-routing-security','sdwan-sase-security','bluetooth-ble-security','software-defined-radio-security','satellite-space-cybersecurity','network-deception-honeypot-operations','network-traffic-forensics'],title:'Network & communications assurance',outcomes:['Map trust zones, routes, identity boundaries and protocol dependencies.','Read packet and telemetry evidence without disrupting live networks.','Validate segmentation, availability and controlled change decisions.'],tools:['Wireshark / TShark','Zeek','FRRouting / GNS3 / EVE-NG','iproute2 / ss / dig'],project:'A topology and trust-boundary map, annotated lab captures, prioritized findings and a change/rollback plan.'},
 {key:'appsec',ids:['web-app-ethical-hacking','api-security-testing','browser-security-engineering','graphql-api-security','cdn-cache-proxy-security','cicd-pipeline-security','software-supply-chain-assurance','microservices-service-mesh','serverless-security','secure-code-review-sast-dast','browser-extension-wasm','android-security-research','ios-app-security','vulnerability-research-disclosure','security-testing-fuzzing','bug-bounty-responsible-disclosure','exploit-research-secure-poc'],title:'Application & software assurance',outcomes:['Model application data flows and enforce authorization at the server.','Assess API, browser, mobile, dependency and release-pipeline trust boundaries.','Create reproducible findings with developer-ready remediation and regression tests.'],tools:['Semgrep','OWASP ZAP / Burp Suite (localhost lab)','Postman / Newman','Trivy / Syft / GitHub Actions'],project:'A threat model, scoped test plan, prioritized findings, remediation guidance and a CI regression gate for a local application.'},
 {key:'operations',ids:['adversary-emulation','red-team-operations','edr-engineering','siem-engineering','soar-security-automation','soc-operations-engineering','threat-intelligence-operations','advanced-threat-hunting','mitre-attack-detection','ransomware-resilience','email-security-bec-defense','insider-risk-analytics','detection-as-code-sigma-yara','vulnerability-management-risk-remediation','attack-surface-exposure-management','macos-enterprise-security','linux-server-hardening','windows-endpoint-defense'],title:'Security operations & response',outcomes:['Turn telemetry into testable detection hypotheses and response decisions.','Measure coverage, false positives, source health and triage effectiveness.','Build documented playbooks with owners, stop conditions and safe rollback.'],tools:['Sigma / YARA','Sysmon / osquery','Elastic / Splunk / OpenSearch','MITRE ATT&CK Navigator / OpenCTI'],project:'A detection specification, test events, triage guide, coverage rationale, response workflow and tuning report.'},
 {key:'forensics',ids:['reverse-engineering-malware-lab','memory-forensics-volatile-analysis','windows-dfir-event-forensics','linux-dfir-artifact-investigation','binary-program-security'],title:'Digital forensics & binary analysis',outcomes:['Preserve evidence integrity and build reproducible, time-aware timelines.','Analyze disk, memory, event and binary artifacts using verified copies.','Qualify findings with tool versions, limitations and confidence levels.'],tools:['Autopsy / The Sleuth Kit','Volatility 3 / Plaso','Ghidra','YARA / Wireshark'],project:'An evidence register, hash manifest, event timeline, analysis notes and confidence-qualified report.'},
 {key:'cryptography',ids:['pki-certificate-security','cryptographic-key-management','quantum-safe-crypto-migration'],title:'Cryptographic engineering',outcomes:['Map key ownership, certificate trust, rotation, revocation and recovery.','Review protocol and implementation assumptions using vetted test material.','Build a realistic cryptographic inventory and migration sequence.'],tools:['OpenSSL','step-ca (lab CA)','KMS / HSM simulator','PKCS#11 test tooling'],project:'A cryptographic asset inventory, key lifecycle policy, certificate validation matrix and migration priorities.'},
 {key:'smart_contract',ids:['blockchain-smart-contract','defi-protocol-security'],title:'Smart-contract & protocol assurance',outcomes:['Model contract roles, state transitions, invariants and external dependencies.','Test toy contracts with static analysis and local-chain scenarios.','Separate code defects from oracle, liquidity and governance risks.'],tools:['Slither','Foundry / Hardhat','Echidna','solc / Anvil (local chain)'],project:'A contract threat model, invariant list, static-analysis review, local tests and remediation report.'},
 {key:'ai',ids:['secure-ai-product-assurance','ai-agent-security-tool-assurance','security-data-science-anomaly-analytics'],title:'AI & agent security',outcomes:['Map data, retrieval, model context, tools and downstream actions.','Evaluate prompt injection, cross-tenant access and unsafe tool delegation.','Constrain agent authority with external policy and measurable release gates.'],tools:['Promptfoo','garak (controlled tests)','MLflow','Synthetic vector-store test environment'],project:'An AI threat model, data-flow diagram, adversarial evaluation set, tool-permission matrix and release-gate criteria.'},
 {key:'governance',ids:['executive-security-leadership','database-security-governance','postgres-supabase-security','privacy-engineering-governance','data-loss-prevention','payment-security-pci','threat-modeling-architecture-elite','enterprise-backup-recovery'],title:'Governance, risk & data assurance',outcomes:['Map business services, data sensitivity, control ownership and accountability.','Build testable evidence, risk registers, access reviews and exception records.','Connect privacy, resilience and regulatory scope to operational proof.'],tools:['NIST CSF / SP 800-53 control mapping','Open Policy Agent','PostgreSQL role and privilege review','Synthetic DLP / recovery test data'],project:'A control-to-evidence matrix, risk register, data/service map, exception log and executive assurance summary.'},
 {key:'hardware_ot',ids:['iot-security-assessment','ics-ot-cybersecurity','embedded-firmware-security','automotive-cybersecurity','uefi-platform-firmware','hardware-security-side-channel','windows-kernel-security','linux-kernel-security','nfc-rfid-access-security','physical-security-access-control'],title:'Hardware, firmware & operational technology',outcomes:['Trace device identity, boot trust, firmware provenance and update governance.','Review supplied firmware and simulated devices without touching live equipment.','Account for physical access, safety, availability and recovery dependencies.'],tools:['Ghidra / Binwalk','QEMU / Renode','readelf / objdump','TPM2 tools / Wireshark'],project:'A device and firmware inventory, trust-chain diagram, static-analysis notes, access review and recovery plan.'}
];
function premiumLearningPack(c){
 if(!c?.isPremium)return '';
 const profile=PREMIUM_LEARNING_PROFILES.find(item=>item.ids.includes(c.id));
 if(!profile)return '';
 const outcomes=profile.outcomes.map(item=>'<li>'+escapeHTML(item)+'</li>').join('');
 const tools=profile.tools.map(item=>'<span class="premium-tool-chip">'+escapeHTML(item)+'</span>').join('');
 return '<section class="premium-learning-pack wrap" aria-label="Premium course learning outcomes"><div class="premium-learning-head"><div><div class="eyebrow">PREMIUM VALUE / LEARNING BLUEPRINT</div><h2>WHAT YOU WILL<br>BE ABLE TO DO.</h2></div><p>Structured specialist learning with practical evidence, not just a topic list. Outcomes below describe the skills and project work covered by this track.</p></div><div class="premium-learning-grid"><article class="premium-learning-card premium-outcomes"><span class="premium-pack-index">01 / SKILLS</span><h3>'+escapeHTML(profile.title)+'</h3><ul>'+outcomes+'</ul></article><article class="premium-learning-card premium-toolkit"><span class="premium-pack-index">02 / LAB TOOLKIT</span><h3>Tools with a purpose.</h3><div class="premium-tool-chips">'+tools+'</div><p>Tool versions, access requirements and safe lab scope may vary. Use synthetic data, supplied samples or systems you are authorized to assess.</p></article><article class="premium-learning-card premium-capstone"><span class="premium-pack-index">03 / CAPSTONE</span><h3>Your final project deliverable.</h3><p>'+escapeHTML(profile.project)+'</p><div class="premium-capstone-foot">EVIDENCE · ANALYSIS · REMEDIATION · REPORTING</div></article></div><div class="premium-learning-foot"><span>08 PROTECTED LESSONS</span><span>08 APPLIED LAB BRIEFS</span><span>10 GRADED QUESTIONS</span><span>70% PASS MARK</span><span>ACCOUNT-BASED PROGRESS</span></div></section>';
}

function courseWatermark(){
 return '<div class="zl-course-watermark" aria-hidden="true"><span class="brand-mark">Z</span><span class="zl-course-watermark-name">ZERO LABS</span><small>OFFICIAL COURSE MATERIAL</small></div>';
}

function premiumCoursePage(c,status){
 const pending=status?.status==='pending',rejected=status?.status==='rejected';
 const price='$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD';
 const statusText=pending?'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':rejected?'YOUR PREVIOUS REQUEST WAS NOT APPROVED. REVIEW THE NOTE BELOW OR CONTACT THE TEAM.':'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.';
 const note=rejected&&status?.review_note?'<p class="premium-review-note"><strong>REVIEW NOTE / </strong>'+escapeHTML(status.review_note)+'</p>':'';
 return '<div class="zl-course-canvas">'+courseWatermark()+pageHero('ACADEMY / PREMIUM MASTERCLASS','ADVANCED<br>ACCESS. VERIFIED.','This expert programme includes eight protected lessons, applied briefs and a ten-question graded assessment. Access is checked against your member account on the database.',c.level+' MASTERCLASS<br>'+c.time+' ESTIMATED<br>'+price+' / COURSE FEE')+
 '<section class="section premium-paywall-section"><div class="premium-paywall-card"><div class="eyebrow">ZERO LABS / PREMIUM ENROLMENT</div><div class="premium-paywall-header"><div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p></div><strong>'+price+'</strong></div><div class="premium-feature-grid"><div><b>08</b><span>PROTECTED LESSONS</span></div><div><b>08</b><span>APPLIED LAB BRIEFS</span></div><div><b>10</b><span>GRADED QUESTIONS</span></div><div><b>70%</b><span>PASS MARK</span></div></div>'+premiumLearningPack(c)+'<div class="premium-access-status" id="academy-premium-status" role="status" aria-live="polite">'+statusText+'</div>'+note+'<div class="hero-ctas"><button type="button" class="button" id="academy-premium-request" '+(pending?'disabled':'')+'>'+(pending?'ENROLMENT REQUEST SENT':'REQUEST PURCHASE DETAILS ↗')+'</button><a class="button-outline" href="mailto:zerolabs.sec@gmail.com?subject='+encodeURIComponent('ZERO LABS Premium Enrolment — '+c.name)+'">CONTACT ENROLMENT TEAM</a></div><p class="premium-payment-disclaimer">This request does not charge you or unlock the course. Payment instructions are arranged separately. Access is enabled only after the founder team verifies payment. Never send card numbers, passwords or verification codes by email.</p></div><p style="margin-top:24px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section></div>';
}
function initPremiumCoursePurchase(c,status){
 const price='$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD';
 const button=$('#academy-premium-request'),feedback=$('#academy-premium-status');
 if(!button)return;
 button.addEventListener('click',async()=>{
  if(button.disabled)return;
  button.disabled=true;button.textContent='SENDING REQUEST…';
  if(feedback)feedback.textContent='Creating your enrolment request securely…';
  let result;
  try{result=await academySupabaseClient.rpc('request_academy_purchase',{p_course_id:c.id});}
  catch(error){result={error};}
  if(result?.error){
   button.disabled=false;button.textContent='REQUEST PURCHASE DETAILS ↗';
   if(feedback)feedback.textContent='Your request could not be saved. Please retry or contact zerolabs.sec@gmail.com.';
   return;
  }
  const data=Array.isArray(result.data)?result.data[0]:result.data;
  if(data?.status==='pending'){
   button.textContent='ENROLMENT REQUEST SENT';
   if(feedback)feedback.textContent='Request received for '+price+'. This is not a payment. The listed fee is in USD; contact zerolabs.sec@gmail.com for payment instructions and confirmation of the settlement amount and currency. Access remains locked until payment is verified.';
  }else if(data?.status==='unlocked'){
   if(feedback)feedback.textContent='This course is already unlocked. Refresh the page to enter the masterclass.';
   button.textContent='ALREADY UNLOCKED';
  }else{
   button.disabled=false;button.textContent='REQUEST PURCHASE DETAILS ↗';
   if(feedback)feedback.textContent='The request response could not be confirmed. Please contact enrolment support.';
  }
 });
}
function courseLoadingPage(){
 return pageHero('THE ACADEMY / SECURE SESSION','PREPARING YOUR<br>LEARNING SPACE.','Checking your member session and retrieving protected course material.','AUTHENTICATED ACCESS<br>PRIVATE COURSE DATA<br>ACCOUNT-BASED PROGRESS')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / SECURE DELIVERY</div><h2>LOADING YOUR TRACK…</h2><div class="academy-loader" aria-hidden="true"><span></span></div><p>Course lessons are requested only after your account session is verified.</p></div></section>';
}
function courseSetupPage(){
 return pageHero('THE ACADEMY / PRIVATE DATABASE','SECURE COURSE<br>DATA UNAVAILABLE.','Your member session is active, but this track could not retrieve its protected course records. No lesson content is exposed while access is unavailable.','AUTHENTICATED MEMBER<br>DATABASE CHECK REQUIRED<br>PRIVATE COURSE DELIVERY')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / DATABASE STATUS</div><h2>LEARNING SPACE TEMPORARILY UNAVAILABLE.</h2><p>The protected Academy database may be updating or this track may be missing content. Retry the secure connection, or contact ZERO LABS if the problem continues.</p><p class="form-note">Your account and saved progress are not intentionally cleared by a failed request.</p><div class="hero-ctas"><button class="button" type="button" id="zl-course-retry">RETRY SECURE CONNECTION ↻</button><a class="button-outline" href="academy.html">BACK TO ACADEMY</a></div><p style="margin-top:22px"><a href="mailto:zerolabs.sec@gmail.com">CONTACT SUPPORT ↗</a></p></div></section>';
}
function courseLoadErrorPage(){
 return pageHero('THE ACADEMY / SECURE DELIVERY','YOUR LEARNING<br>SPACE IS PAUSED.','Your account is still signed in, but the secure course request did not complete. No lesson content has been exposed.','MEMBER SESSION ACTIVE<br>DATABASE REQUEST FAILED<br>RETRY AVAILABLE')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / CONNECTION STATUS</div><h2>COURSE DATA UNAVAILABLE.</h2><p>Check your connection and the Academy database permissions, then retry. Your saved progress is not intentionally cleared by a failed request.</p><div class="hero-ctas"><button class="button" type="button" id="zl-course-retry">RETRY SECURE CONNECTION ↻</button><a class="button-outline" href="academy.html">BACK TO ACADEMY</a></div></div></section>';
}

function initPremiumCourseDownload(course,lessons){
 const button=$('[data-premium-course-download]');
 if(!course?.isPremium||!button||!Array.isArray(lessons))return;
 const status=$('[data-premium-download-status]');
 button.addEventListener('click',()=>{
  if(button.disabled)return;
  button.disabled=true;
  if(status)status.textContent='PREPARING YOUR WATERMARKED COURSE PACK…';
  try{
   const clean=value=>escapeHTML(String(value??''));
   const lessonMarkup=lessons.map((lesson,index)=>{
    const blocks=(Array.isArray(lesson.content)?lesson.content:[]).map(item=>{
     const line=String(item??'');
     if(line.startsWith('COMMANDS — ')){
      return '<pre class="code"><code>'+clean(line.slice('COMMANDS — '.length))+'</code></pre>';
     }
     const split=line.indexOf(' — ');
     if(split>0&&split<60){
      return '<p><strong>'+clean(line.slice(0,split))+' — </strong>'+clean(line.slice(split+3)).replace(/\n/g,'<br>')+'</p>';
     }
     return '<p>'+clean(line).replace(/\n/g,'<br>')+'</p>';
    }).join('');
    return '<section class="lesson"><div class="eyebrow">MODULE '+String(index+1).padStart(2,'0')+'</div><h2>'+clean(lesson.title)+'</h2>'+blocks+'<aside class="practice"><strong>APPLIED PRACTICE</strong><p>'+clean(lesson.practice||'Review the lesson and apply the concepts only in an authorized training environment.')+'</p></aside></section>';
   }).join('');
   const watermark=Array.from({length:30},()=>'<span>ZERO LABS • OFFICIAL COURSE MATERIAL</span>').join('');
   const siteUrl='https://myousaf4qwer-svg.github.io/zero-labs/';
   const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+clean(course.name)+' | ZERO LABS Course Pack</title><style>'+
    '*{box-sizing:border-box}body{margin:0;background:#f5f6f8;color:#172335;font:15px/1.75 Arial,Helvetica,sans-serif}.watermark{position:fixed;inset:-24%;z-index:0;pointer-events:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:space-around;gap:54px;transform:rotate(-23deg);opacity:.085}.watermark span{color:#263e5e;font-size:16px;font-weight:800;letter-spacing:.12em;white-space:nowrap}.watermark span:before{content:"Z";display:inline-grid;place-items:center;width:24px;height:24px;margin-right:10px;background:#2649d8;color:#f4f2ec;font-size:17px;font-weight:900;clip-path:polygon(0 0,100% 0,100% 72%,72% 100%,0 100%);vertical-align:middle}.watermark span:after{content:"";display:inline-block;width:5px;height:5px;margin-left:5px;background:#d7f16a;vertical-align:middle}.toolbar,header,main,footer{position:relative;z-index:1}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:14px;max-width:920px;margin:22px auto 0;padding:0 26px}.toolbar button{border:0;background:#1b2e46;color:#fff;padding:12px 17px;font-weight:700;cursor:pointer}.toolbar small{color:#526174}.sheet{max-width:920px;margin:18px auto 48px;padding:58px 66px;background:#fff;border:1px solid #dbe0e8;box-shadow:0 12px 40px rgba(20,35,55,.08)}.brand{font-size:12px;font-weight:800;letter-spacing:.2em;color:#30486b}.brand a,footer a{color:#244f9a;text-decoration:underline;text-underline-offset:3px}.eyebrow{font-size:10px;letter-spacing:.16em;font-weight:700;color:#64748b}.cover{padding:14px 0 32px;border-bottom:2px solid #d7e0ec}.cover h1{font-size:clamp(34px,6vw,58px);line-height:1.05;letter-spacing:-.045em;margin:24px 0 14px}.cover p{max-width:680px;color:#536174}.meta{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.meta span{padding:7px 10px;border:1px solid #dbe1e9;font-size:10px;font-weight:700;letter-spacing:.08em}.lesson{padding:28px 0;border-bottom:1px solid #e0e5ec;break-inside:auto}.lesson h2{margin:8px 0 15px;font-size:26px;line-height:1.2;letter-spacing:-.025em}.lesson p{margin:9px 0;color:#3f4d5e}.lesson strong{color:#1e2f46}.code{padding:15px 17px;background:#f0f3f7;border-left:3px solid #284d84;overflow-wrap:anywhere;white-space:pre-wrap}.code code{font:12px/1.7 ui-monospace,SFMono-Regular,Consolas,monospace;color:#1c2c42}.practice{margin-top:18px;padding:14px 16px;background:#f1f4f7;border-left:3px solid #b5d34c;break-inside:avoid}.practice strong{font-size:10px;letter-spacing:.13em}.practice p{margin:5px 0 0}.safety{margin:28px 0;padding:14px 16px;border:1px solid #d9e0e9;color:#536174;font-size:12px}.safety strong{color:#1b2e46}footer{max-width:920px;margin:-26px auto 35px;padding:0 66px;color:#566477;font-size:12px}.footer-rule{height:1px;background:#dbe1e8;margin:20px 0 12px}@media(max-width:700px){.sheet{margin:12px;padding:32px 22px}.toolbar{padding:0 12px}footer{padding:0 22px}.toolbar{align-items:flex-start;flex-direction:column}}@page{size:A4;margin:16mm 15mm}@media print{body{background:#fff}.toolbar{display:none}.sheet{max-width:none;margin:0;padding:0;border:0;box-shadow:none}.watermark{opacity:.085}header,main,footer{z-index:1}.lesson{orphans:3;widows:3}a{color:#244f9a;text-decoration:underline}.safety,.practice{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
    '</style></head><body><div class="watermark" aria-hidden="true">'+watermark+'</div><div class="toolbar"><small>OFFLINE COURSE PACK · WATERMARKED COPY</small><button type="button" onclick="window.print()">PRINT / SAVE AS PDF</button></div><div class="sheet"><header class="cover"><div class="brand">ZERO LABS <span aria-hidden="true">/</span> <a href="'+siteUrl+'" target="_blank" rel="noopener noreferrer">OFFICIAL WEBSITE ↗</a></div><div class="eyebrow" style="margin-top:38px">PREMIUM ACADEMY / COURSE MATERIAL</div><h1>'+clean(course.name)+'</h1><p>'+clean(course.desc)+'</p><div class="meta"><span>'+clean(course.level||'PREMIUM')+' LEVEL</span><span>'+clean(course.time||'SELF-PACED')+' ESTIMATED</span><span>'+lessons.length+' LESSONS</span></div></header><main><div class="safety"><strong>AUTHORIZED LEARNING ONLY</strong><br>Use technical commands and exercises only on systems you own or are explicitly authorized to assess. This offline pack contains lesson material and practice briefs; assessments, personal notes and account data are not included.</div>'+lessonMarkup+'</main></div><footer><div class="footer-rule"></div><strong>ZERO LABS · FOUNDED BY M. YOUSAF ZIA</strong><br>Original learning experience: <a href="'+siteUrl+'" target="_blank" rel="noopener noreferrer">'+siteUrl+'</a><br>Watermark identifies the course source; it is an attribution feature, not copy-protection technology.</footer></body></html>';
   const blob=new Blob([html],{type:'text/html;charset=utf-8'});
   const objectUrl=URL.createObjectURL(blob);
   const fileName='zero-labs-'+String(course.id||course.name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-course-pack.html';
   const link=document.createElement('a');
   link.href=objectUrl;link.download=fileName;link.style.display='none';
   document.body.appendChild(link);link.click();link.remove();
   window.setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);
   if(status)status.textContent='DOWNLOAD STARTED. Open the HTML pack offline, then choose PRINT / SAVE AS PDF for a PDF copy.';
  }catch(error){
   if(status)status.textContent='The course pack could not be prepared. Refresh the course page and try again.';
  }finally{
   button.disabled=false;
  }
 });
}

function coursePage(c,lessons,quiz,done,lastAttempt){
 const completed=new Set(done);
 const lessonHTML=lessons.map((t,i)=>{
  const isDone=completed.has(t.lesson_id);
  const paragraphs=Array.isArray(t.content)?t.content.map(x=>{const line=String(x);if(line.startsWith('COMMANDS — ')||line.startsWith('CODE EXAMPLE — ')){const isExample=line.startsWith('CODE EXAMPLE — '),code=line.slice(isExample?'CODE EXAMPLE — '.length:'COMMANDS — '.length);return '<div class="lesson-code-block"><div class="eyebrow">'+(isExample?'CODE EXAMPLE / COURSE MATERIAL':'COMMAND REFERENCE / LOCAL LAB ONLY')+'</div><pre><code>'+escapeHTML(code)+'</code></pre></div>';}const cut=line.indexOf(' — ');return cut>0&&cut<60?'<p><strong>'+escapeHTML(line.slice(0,cut))+' — </strong>'+escapeHTML(line.slice(cut+3))+'</p>':'<p>'+escapeHTML(line)+'</p>';}).join(''):'';
  return '<details class="lesson academy-lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+escapeHTML(t.title)+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+paragraphs+'<div class="notice"><strong>PRACTICE / </strong>'+escapeHTML(t.practice)+'</div><div class=\"lesson-study-tools\" data-study-tools=\"'+escapeHTML(t.lesson_id)+'\"><label for=\"study-note-'+escapeHTML(t.lesson_id)+'\">PERSONAL STUDY NOTE / PRIVATE TO YOUR ACCOUNT</label><textarea id=\"study-note-'+escapeHTML(t.lesson_id)+'\" data-study-note=\"'+escapeHTML(t.lesson_id)+'\" rows=\"3\" maxlength=\"5000\" placeholder=\"Record your observations, questions or remediation notes…\"></textarea><div class=\"study-tool-actions\"><button type=\"button\" class=\"button-outline\" data-study-save=\"'+escapeHTML(t.lesson_id)+'\">SAVE PRIVATE NOTE</button><button type=\"button\" class=\"button-outline\" data-study-bookmark=\"'+escapeHTML(t.lesson_id)+'\" aria-pressed=\"false\">☆ BOOKMARK LESSON</button><span data-study-status=\"'+escapeHTML(t.lesson_id)+'\" aria-live=\"polite\"></span></div></div><div class="lesson-actions"><button type="button" class="button '+(isDone?'button-outline':'')+'" data-lesson="'+escapeHTML(t.lesson_id)+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const total=lessons.length,pct=Math.round(completed.size/total*100);
 const attemptSummary=lastAttempt?('LAST ASSESSMENT / '+lastAttempt.score+'/'+lastAttempt.total_questions+' · '+(lastAttempt.passed?'PASSED':'NOT YET PASSED')):'NO ASSESSMENT ATTEMPT RECORDED YET';
 const downloadPanel=c.isPremium?'<section class="section course-download-section"><div class="course-download-panel"><div class="course-download-copy"><div class="course-download-label">PREMIUM MEMBER BENEFIT / OFFLINE STUDY</div><h2>TAKE YOUR COURSE WITH YOU.</h2><p>Download a self-contained course pack with lesson material, applied practice briefs and a repeating ZERO LABS watermark. The official website link is included in the document.</p></div><div class="course-download-action"><button type="button" class="button" data-premium-course-download>DOWNLOAD COURSE PACK ↓</button><p data-premium-download-status role="status" aria-live="polite">Available while your premium course access is active.</p></div></div></section>':'';
 const quizHTML=quiz.map((q,i)=>'<article class="assessment-question" data-assessment-question="'+escapeHTML(q.question_id)+'"><div class="eyebrow">QUESTION '+String(i+1).padStart(2,'0')+' / '+String(quiz.length).padStart(2,'0')+'</div><h4>'+escapeHTML(q.question)+'</h4><div class="quiz-options">'+q.options.map((o,j)=>'<button type="button" data-question-id="'+escapeHTML(q.question_id)+'" data-quiz-choice="'+j+'" aria-pressed="false">'+String.fromCharCode(65+j)+'. '+escapeHTML(o)+'</button>').join('')+'</div><p class="assessment-explanation" data-explanation-for="'+escapeHTML(q.question_id)+'" hidden></p></article>').join('');
 return '<div class="zl-course-canvas">'+courseWatermark()+pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),c.desc+' Each module includes specialist technical material, named tools and their purpose, safe lab references, worked cases and an applied practice brief. Use commands only on systems you own or are explicitly authorized to assess.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+total+' LESSONS · '+quiz.length+' QUESTIONS')+
 premiumLearningPack(c)+downloadPanel+'<section class="section"><div class="academy-progress-panel"><div class="eyebrow">YOUR MEMBER LEARNING RECORD</div><div class="academy-progress-heading"><h2>KEEP MOVING<br>FORWARD.</h2><strong id="course-progress-pct">'+pct+'%</strong></div><p id="course-progress-count">'+completed.size+' OF '+total+' LESSONS COMPLETE</p><div class="progress-track academy-progress-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill academy-progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><p class="academy-progress-note" id="course-progress-status" aria-live="polite">Your progress is saved to your signed-in account and follows you across devices.</p></div><div class="notice academy-course-safety"><strong>LAB SAFETY / </strong>Command examples are read-only or limited to localhost, synthetic artifacts and isolated training environments. Public accessibility is not permission. Do not substitute third-party targets or run disruptive actions without written authorization.</div><section class=\"certificate-panel\" data-certificate-panel hidden><div class=\"eyebrow\">ZERO LABS / COURSE COMPLETION RECORD</div><h3>YOU HAVE EARNED YOUR COURSE RECORD.</h3><p>Issue a verifiable record after completing every lesson and passing the latest assessment. This is a ZERO LABS course-completion record, not an accredited qualification or regulated professional certification.</p><button type=\"button\" class=\"button\" data-issue-certificate>ISSUE COURSE CERTIFICATE ↗</button><p data-certificate-status role=\"status\" aria-live=\"polite\"></p></section><div class="path-list" style="margin-top:28px">'+lessonHTML+'</div><section class="quiz assessment-panel" data-quiz><div class="assessment-topline"><div><div class="eyebrow">FORMAL KNOWLEDGE ASSESSMENT / TRACK '+c.n+'</div><h3>ASSESS YOUR UNDERSTANDING.</h3></div><span class="assessment-standard">'+quiz.length+' QUESTIONS<br>70% PASS MARK</span></div><p class="assessment-intro">Select one answer for each question. Your submission is graded securely by the Academy database. You will receive a score and a short explanation for every answer.</p><p class="assessment-last" data-last-attempt>'+escapeHTML(attemptSummary)+'</p><div class="assessment-questions">'+quizHTML+'</div><div class="assessment-actions"><span id="assessment-progress" aria-live="polite">0 / '+quiz.length+' ANSWERED</span><button type="button" class="button" id="academy-quiz-submit" disabled>SUBMIT ASSESSMENT ↗</button><button type="button" class="button-outline" id="academy-quiz-retake" hidden>RETAKE ASSESSMENT ↻</button></div><div class="assessment-result" id="assessment-result" role="status" aria-live="polite"></div></section><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section></div>';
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
function securityPage(){
 return pageHero('ZERO SECURITY / DEFENSIVE RESOURCES','PRACTICAL SECURITY.<br>WITH CLEAR BOUNDARIES.','A central place for defensive awareness, privacy-first self-checks, safe practice and browser-based learning tools. These resources help explain controls; they do not scan external systems.','DEFENSIVE EDUCATION<br>LOCAL BROWSER UTILITIES<br>AUTHORIZED WORK ONLY')+
 '<section class="section">'+sectionHead('THE ZERO SECURITY TOOLKIT','START WITH THE<br>CONTROLS THAT MATTER.','Explore the security resources already available across ZERO LABS. Each tool explains its scope and limitations before use.')+'<div class="grid two"><a class="card reveal" href="checkup.html"><span class="tag">01 / PERSONAL BASELINE</span><h3>ZERO Signal Checkup</h3><p>Review eight everyday security safeguards. Your selections remain in this browser and are not a verified security rating.</p><span class="more">OPEN THE CHECKUP ↗</span></a><a class="card reveal" href="labs.html"><span class="tag">02 / SAFE PRACTICE</span><h3>Defensive Practice Labs</h3><p>Work through browser-only scenarios covering phishing triage, access control, incident response and evidence handling.</p><span class="more">ENTER PRACTICE LABS ↗</span></a><a class="card reveal" href="tools.html"><span class="tag">03 / BROWSER UTILITIES</span><h3>Security Toolbench</h3><p>Understand URL structure and generate SHA-256 digests for harmless sample text. Inputs are processed locally in the browser.</p><span class="more">OPEN THE TOOLBENCH ↗</span></a><a class="card reveal" href="research.html"><span class="tag">04 / SECURE DEVELOPMENT</span><h3>Research & Defensive Notes</h3><p>Read the current field notes on secure headers, account safety, backups, privacy and input validation.</p><span class="more">READ FIELD NOTES ↗</span></a></div></section>'+
 '<section class="section">'+sectionHead('AUTHORIZED SECURITY WORK','OWNERSHIP FIRST.<br>SCOPE ALWAYS.','ZERO LABS describes possible security review areas, but a service is not active until suitability, capability, written authorization and scope are agreed.')+'<div class="home-security-process"><div><span class="tag">01 / DISCOVERY</span><h3>Confirm ownership.</h3><p>Identify the system owner, business objective and authorized point of contact.</p></div><div><span class="tag">02 / AGREEMENT</span><h3>Define the boundaries.</h3><p>Document targets, exclusions, permitted actions, timing and data-handling rules.</p></div><div><span class="tag">03 / REPORTING</span><h3>Explain the evidence.</h3><p>Record observations, limitations, impact and practical remediation guidance.</p></div></div><p class="home-section-action">'+link('services.html','REVIEW SECURITY SERVICES ↗','button-outline')+'</p></section>'+
 '<section class="feature-band"><div class="eyebrow">ZERO SECURITY / RESPONSIBILITY</div><h2>PUBLIC ACCESS<br>IS NOT PERMISSION.</h2><p>Hands-on security testing belongs in systems you own or have explicit written authorization to assess. The tools on this page do not probe external targets.</p>'+link('trust.html','READ THE TRUST CENTER ↗','button')+'</section>';
}
function researchPage(){
 const cards=researchNotes.map((n,i)=>{
  const id=String(i+1).padStart(3,'0'),detail=researchNoteDetails[id];
  const searchable=(n[0]+' '+n[1]+' '+n[2]+' '+detail.category+' '+detail.sections.map(section=>section.join(' ')).join(' ')+' '+detail.checklist.join(' ')+' '+detail.references.map(ref=>ref[0]+' '+ref[2]).join(' ')).toLowerCase();
  return '<article class="card reveal research-library-card" id="field-note-'+id+'" data-research-card data-research-category="'+detail.slug+'" data-research-search="'+escapeHTML(searchable)+'"><span class="tag">'+n[0]+'</span><h3>'+n[1]+'</h3><p>'+n[2]+'</p><div class="research-card-meta"><span>'+detail.category+'</span><span>REVIEWED / 14 DEC 2026</span></div><a class="more" href="research-note-'+id+'.html">READ FIELD NOTE ↗</a></article>';
 }).join('');
 const filters='<div class="research-library-tools"><label><span>SEARCH FIELD NOTES</span><input type="search" id="research-search" placeholder="Try privacy, backups, headers…" autocomplete="off"></label><label><span>RESEARCH CATEGORY</span><select id="research-category"><option value="all">ALL CATEGORIES</option><option value="account-security">ACCOUNT SECURITY</option><option value="web-defence">WEB DEFENCE</option><option value="incident-readiness">INCIDENT READINESS</option><option value="privacy">PRIVACY</option><option value="secure-development">SECURE DEVELOPMENT</option></select></label><button type="button" class="button-outline" id="research-clear">CLEAR FILTERS</button><span id="research-results" aria-live="polite">5 FIELD NOTES</span></div>';
 return pageHero('ZERO RESEARCH / FIELD NOTES','CURIOSITY WITH<br>RESPONSIBILITY.','Short defensive explainers and carefully referenced technical notes designed to make security concepts easier to understand and apply.','FIELD NOTES / 05 CURRENT ENTRIES<br>PRIMARY SOURCES LINKED<br>EDUCATIONAL · NOT PEER REVIEWED')+
 '<section class="section">'+sectionHead('THE ZERO LABS JOURNAL','IDEAS INTO<br>UNDERSTANDING.','Search the current field-note library by topic or category. Each detail page shows its publisher, review date, scope and source material. No individual authors or publication dates are invented where none have been assigned.')+filters+'<div class="grid two research-note-grid">'+cards+'</div><p class="research-empty" id="research-empty" hidden>No field notes match these filters. Try another topic or clear the filters.</p></section>'+
 '<section class="section">'+sectionHead('RESEARCH STANDARD','EVIDENCE OVER<br>ASSUMPTION.','Good research explains what was observed, how it was checked, where the source came from and what remains unknown.')+'<div class="research-principles"><article><span class="tag">01 / SOURCE</span><h3>Show the evidence.</h3><p>Prefer primary documentation, reproducible observations and clearly attributable references.</p></article><article><span class="tag">02 / CONTEXT</span><h3>State the boundaries.</h3><p>Describe the environment, limitations, assumptions and confidence behind a conclusion.</p></article><article><span class="tag">03 / RESPONSIBILITY</span><h3>Protect people and systems.</h3><p>Use synthetic data or authorized systems, minimize sensitive details and follow coordinated disclosure.</p></article></div></section>'+
 '<section class="section">'+sectionHead('REFERENCE SHELF / PRIMARY SOURCES','LEARN FROM THE<br>DOCUMENTATION.','These external references are included to support further study. ZERO LABS links to the source material and does not claim ownership or endorsement.')+'<div class="grid two"><a class="card" href="https://top10.owasp.org/2025/" target="_blank" rel="noopener noreferrer"><span class="tag">APPLICATION SECURITY / 2025</span><h3>OWASP Top 10:2025</h3><p>The OWASP awareness document for major web application security risks. A starting point for developers, not a complete testing standard.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer"><span class="tag">RISK MANAGEMENT / CSF 2.0</span><h3>NIST Cybersecurity Framework</h3><p>NIST guidance to help organizations understand, assess, prioritize and communicate cybersecurity risk.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://developer.mozilla.org/en-US/docs/Web/Security" target="_blank" rel="noopener noreferrer"><span class="tag">WEB DEVELOPMENT / MDN</span><h3>MDN Web Security</h3><p>Developer-oriented explanations of web attacks, defenses, threat modeling and authentication.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer"><span class="tag">DIGITAL FORENSICS / FOUNDATIONAL</span><h3>NIST SP 800-86</h3><p>A foundational guide to integrating forensic techniques into incident response, published in 2006. Check current organizational policy before applying it.</p><span class="more">OPEN NIST PUBLICATION ↗</span></a><a class="card" href="https://docs.kernel.org/" target="_blank" rel="noopener noreferrer"><span class="tag">LINUX / OFFICIAL DOCUMENTATION</span><h3>Linux Kernel Documentation</h3><p>Technical documentation for Linux kernel behavior, subsystems and development.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://www.nist.gov/privacy-framework/privacy-framework" target="_blank" rel="noopener noreferrer"><span class="tag">PRIVACY RISK / FRAMEWORK 1.1</span><h3>NIST Privacy Framework 1.1</h3><p>The voluntary NIST framework for identifying and managing organizational privacy risk, published 8 December 2026.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer"><span class="tag">SECURE DEVELOPMENT / OWASP</span><h3>Input Validation Cheat Sheet</h3><p>Practical guidance on syntax and semantic validation, server-side checks and complementary controls.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a></div></section>'+
 '<div class="notice">ZERO LABS field notes are educational explainers. They are not represented as peer-reviewed publications, independent audits or formal incident-response reports.</div>';
}
function researchNoteDetailPage(id){
 const note=researchNoteDetails[id];
 if(!note)return pageHero('ZERO RESEARCH / NOT FOUND','FIELD NOTE<br>UNAVAILABLE.','This research entry could not be found in the current library.','ZERO RESEARCH / 05 ENTRIES')+'<section class="section">'+link('research.html','BACK TO THE RESEARCH LIBRARY ↗','button')+'</section>';
 const sections=note.sections.map((section,i)=>'<section class="research-article-section"><div class="eyebrow">0'+(i+1)+' / FIELD NOTE</div><h2>'+escapeHTML(section[0])+'</h2><p>'+escapeHTML(section[1])+'</p></section>').join('');
 const checklist='<section class="research-article-checklist"><div class="eyebrow">PRACTICAL REVIEW / CHECKLIST</div><h2>PUT THE PRINCIPLE INTO PRACTICE.</h2><ul>'+note.checklist.map(item=>'<li>'+escapeHTML(item)+'</li>').join('')+'</ul></section>';
 const references='<section class="research-article-references"><div class="eyebrow">SOURCE MATERIAL / PRIMARY REFERENCES</div><h2>READ THE SOURCE.</h2><div class="grid two">'+note.references.map(ref=>'<a class="card" href="'+escapeHTML(ref[1])+'" target="_blank" rel="noopener noreferrer"><span class="tag">OFFICIAL REFERENCE</span><h3>'+escapeHTML(ref[0])+'</h3><p>'+escapeHTML(ref[2])+'</p><span class="more">OPEN SOURCE ↗</span></a>').join('')+'</div></section>';
 return pageHero('ZERO RESEARCH / FIELD NOTE '+id,note.title.toUpperCase(),note.summary,note.category+'<br>EDUCATIONAL FIELD NOTE<br>REVIEWED / 14 DEC 2026')+
 '<article class="section research-article"><div class="research-article-meta"><span>PUBLISHER / ZERO LABS</span><span>REVIEWED / 14 DECEMBER 2026</span><span>TYPE / EDUCATIONAL FIELD NOTE</span><span>INDIVIDUAL AUTHOR / NOT ASSIGNED</span></div><p class="research-article-lead">'+escapeHTML(note.summary)+'</p>'+sections+checklist+references+'<div class="research-article-end"><p>These notes explain defensive concepts and identify source material. They do not replace a formal security review, legal advice or system-specific engineering guidance.</p>'+link('research.html','← BACK TO THE RESEARCH LIBRARY','button-outline')+'</div></article>';
}
function initResearchLibrary(){
 const search=$('#research-search'),category=$('#research-category'),clear=$('#research-clear'),status=$('#research-results'),empty=$('#research-empty');
 const cards=$$('[data-research-card]');
 if(!search||!category||!status||!cards.length)return;
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=category.value;
  let shown=0;
  cards.forEach(card=>{
   const text=(card.dataset.researchSearch||card.textContent).toLowerCase();
   const matchesText=!query||text.includes(query);
   const matchesCategory=selected==='all'||card.dataset.researchCategory===selected;
   const visible=matchesText&&matchesCategory;
   card.hidden=!visible;if(visible)shown++;
  });
  status.textContent=shown+' OF '+cards.length+' FIELD NOTES';if(empty)empty.hidden=shown!==0;
 }
 search.addEventListener('input',filter);category.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';category.value='all';filter();search.focus();});filter();
}
function servicesPage(){
 const items=[
  ['APPLICATION & API SECURITY','Architecture review, authorization testing, input handling, API access controls, secure code review and documented remediation for owned applications.','Application architecture notes · evidence register · developer remediation priorities'],
  ['CLOUD & CONTAINER ASSURANCE','Review of cloud identity, network boundaries, storage exposure, container images, Kubernetes policy and configuration controls.','Configuration observations · risk-ranked issues · hardening recommendations'],
  ['IDENTITY & ACCESS ENGINEERING','Assessment of authentication flows, federation, privileged access, service identities, access governance and account lifecycle controls.','Identity flow review · access-control map · prioritized control improvements'],
  ['NETWORK ARCHITECTURE & SEGMENTATION','Review of network diagrams, trust boundaries, routing controls, firewall policy, remote access and segmentation design.','Architecture observations · segmentation findings · change recommendations'],
  ['DETECTION & INCIDENT READINESS','Review of logging coverage, detection logic, alert quality, triage procedures, incident roles and recovery dependencies.','Telemetry gap register · detection use-case notes · response improvement plan'],
  ['DIGITAL FORENSICS READINESS','Review of evidence sources, logging retention, time synchronization, collection procedures, chain-of-custody practices and investigation readiness.','Evidence-source map · readiness checklist · preservation recommendations'],
  ['SECURE DEVELOPMENT & SUPPLY CHAIN','Review of development lifecycle controls, CI/CD permissions, dependency governance, artifact provenance and secure release practices.','Pipeline control review · dependency risk notes · release assurance actions'],
  ['GOVERNANCE, RISK & CONTROL ASSURANCE','Structured review of selected security policies, control ownership, third-party risk, risk registers and assurance evidence.','Control observations · risk treatment actions · management summary'],
  ['SPECIALIST EDUCATION & TECHNICAL WORKSHOPS','Defined learning sessions and practical exercises for software teams, administrators and security learners, using approved lab environments.','Learning objectives · workshop outline · participant exercises']
 ];
 const cards=items.map((x,i)=>'<article class="card zl-service-card"><span class="tag">CAPABILITY / '+String(i+1).padStart(2,'0')+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p><div class="zl-service-output"><strong>POSSIBLE OUTPUTS</strong><span>'+x[2]+'</span></div></article>').join('');
 return pageHero('SPECIALIST CAPABILITY / SCOPED ENQUIRIES','SECURITY WORK<br>WITH DEFINED SCOPE.','ZERO LABS publishes technical education and defensive research. The areas below describe specialist work that may be considered after competence, capacity, ownership and scope have been reviewed.','APPLICATION · CLOUD · IDENTITY<br>DETECTION · FORENSICS · GOVERNANCE')+
 '<section class="section zl-services-intro">'+sectionHead('ENGAGEMENT STANDARD / 01','NO TESTING<br>WITHOUT AUTHORITY.','A service is not assumed to be available because it appears here. Each enquiry is assessed first; no work begins before written authorization, agreed targets, exclusions, timing and data-handling rules are recorded.')+'<div class="zl-service-boundary"><strong>IMPORTANT LIMITATION</strong><p>ZERO LABS does not represent a staffed 24/7 security operations centre, accredited certification body or guaranteed incident-response provider. Any engagement is conditional on verified capability, capacity and an agreed written scope.</p></div></section>'+
 '<section class="section">'+sectionHead('TECHNICAL AREAS / 09','SPECIALIST CAPABILITY<br>REGISTER.','These are defined areas for professional enquiries and programme development, not a claim that every service is currently available.')+'<div class="grid zl-service-grid">'+cards+'</div></section>'+
 '<section class="section">'+sectionHead('POTENTIAL DELIVERABLES / 02','OUTPUT THAT CAN<br>BE REVIEWED.','The exact deliverables depend on the agreed scope, evidence available and the nature of the review.')+'<div class="zl-deliverable-grid"><article><span>01 / RECORD</span><h3>Scope &amp; assumptions</h3><p>Targets, ownership, exclusions, test conditions and relevant constraints.</p></article><article><span>02 / EVIDENCE</span><h3>Technical findings</h3><p>Reproducible observations with source context, impact and stated limitations.</p></article><article><span>03 / PRIORITY</span><h3>Risk &amp; remediation</h3><p>Prioritized corrective actions, recommended owners and validation criteria.</p></article><article><span>04 / CLOSURE</span><h3>Review record</h3><p>Retest outcome, remaining risk and a concise technical or management summary.</p></article></div></section>'+
 '<section class="section">'+sectionHead('ENGAGEMENT PROCESS / 03','CONTROLLED FROM<br>START TO FINISH.','A clear process protects the system owner, affected users and the integrity of the findings.')+'<div class="path-list"><div class="path"><span class="num">01</span><div><h3>Initial qualification</h3><p>Confirm the requester, system owner, business objective, technical context and whether the request is appropriate.</p></div><span class="pill">DISCOVERY</span></div><div class="path"><span class="num">02</span><div><h3>Written scope and authorization</h3><p>Document assets, exclusions, permitted techniques, time window, emergency contacts and data-handling requirements.</p></div><span class="pill">AGREEMENT</span></div><div class="path"><span class="num">03</span><div><h3>Controlled review</h3><p>Work within the agreed boundaries, preserve evidence and stop if unexpected risk or scope ambiguity appears.</p></div><span class="pill">ASSESSMENT</span></div><div class="path"><span class="num">04</span><div><h3>Reporting and closure</h3><p>Present findings, limitations, corrective actions and any agreed retest or closure evidence.</p></div><span class="pill">REPORTING</span></div></div><p style="margin-top:24px">'+link('contact.html','SUBMIT A PROJECT BRIEF ↗','button')+'</p></section>';
}
function aboutPage(){return `<div class="zl-about-page">
 <section class="zl-about-hero">
  <div class="zl-container zl-about-hero__layout">
   <div>
    <span class="zl-editorial-kicker">ZERO LABS / INDEPENDENT SECURITY OFFICE</span>
    <h1>SECURITY<br><em>BY DISCIPLINE.</em></h1>
    <p class="zl-about-hero__lead">An independent cybersecurity education and technical research initiative.</p>
    <p class="zl-about-hero__summary">ZERO LABS develops specialist learning programmes, practical defensive resources and research notes across software, infrastructure, identity, security operations and digital investigation.</p>
   </div>
   <aside class="zl-about-profile-register">
    <span>INSTITUTIONAL PROFILE / 001</span>
    <dl>
     <div><dt>ORGANIZATION</dt><dd>Independent initiative</dd></div>
     <div><dt>FOUNDER</dt><dd>M. Yousaf Zia</dd></div>
     <div><dt>PRIMARY WORK</dt><dd>Education &amp; research</dd></div>
     <div><dt>TECHNICAL FOCUS</dt><dd>Cybersecurity &amp; defensive engineering</dd></div>
     <div><dt>OPERATING PRINCIPLE</dt><dd>Evidence and authorization</dd></div>
    </dl>
    <small>PROFILE / PROJECT INFORMATION</small>
   </aside>
  </div>
  <div class="zl-container zl-about-hero__foot"><span>TECHNICAL EDUCATION</span><span>INDEPENDENT RESEARCH</span><span>DEFENSIVE PRACTICE</span></div>
 </section>
 <section class="zl-about-section" id="purpose">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">01 / PURPOSE &amp; MANDATE</span><h2>MAKE TECHNICAL<br>KNOWLEDGE USABLE.</h2></div><p>The work is organized around clear technical disciplines, structured study and responsible use of security methods.</p></div>
   <div class="zl-about-two-col">
    <p class="zl-about-lead">Build understanding. Examine systems. Document defensive improvements.</p>
    <div class="zl-about-prose"><p>ZERO LABS is designed to help learners progress from core principles to specialist topics through defined courses, lessons, applied exercises and graded assessments.</p><p>The research desk provides concise technical notes with source material and stated limitations. Practice guidance emphasizes controlled environments, clear authorization and evidence that can be reviewed by another person.</p></div>
   </div>
  </div>
 </section>
 <section class="zl-about-section zl-about-mission" id="mission">
  <div class="zl-container zl-about-mission__grid">
   <article class="zl-statement"><span class="zl-editorial-kicker">02 / MISSION</span><h2>DEVELOP TECHNICAL<br>COMPETENCE.</h2><p>Publish structured cybersecurity education and careful research that help learners understand systems, identify security weaknesses responsibly and improve defensive controls.</p></article>
   <article class="zl-statement zl-statement--vision"><span class="zl-editorial-kicker">PROJECT DIRECTION</span><h2>MEASURE WORK<br>BY ITS EVIDENCE.</h2><p>Use clear scope, repeatable methods, accurate reporting and practical remediation as the standard for technical learning and research.</p></article>
  </div>
 </section>
 <section class="zl-about-section" id="values">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">03 / PROFESSIONAL PRINCIPLES</span><h2>STANDARDS FOR<br>TECHNICAL WORK.</h2></div><p>These principles guide the published programme and define the boundaries of responsible security practice.</p></div>
   <div class="zl-values-grid">
    <article><span class="zl-value-number">01</span><h3>ACCURACY</h3><p>Distinguish verified observations from assumptions.</p></article>
    <article><span class="zl-value-number">02</span><h3>AUTHORIZATION</h3><p>Work only within written permission and scope.</p></article>
    <article><span class="zl-value-number">03</span><h3>EVIDENCE</h3><p>Keep methods, context and findings reproducible.</p></article>
    <article><span class="zl-value-number">04</span><h3>ACCOUNTABILITY</h3><p>Explain limitations, impact and responsibility.</p></article>
    <article><span class="zl-value-number">05</span><h3>REMEDIATION</h3><p>Prioritize corrective action and validation.</p></article>
   </div>
  </div>
 </section>
 <section class="zl-about-section zl-about-divisions" id="divisions">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">04 / ACADEMIC STRUCTURE</span><h2>NINE DISCIPLINES.<br>ONE CLEAR CATALOGUE.</h2></div><p>Course programmes are grouped by discipline. The Academy retains its current course records, protected lesson delivery and member access rules.</p></div>
   <div class="zl-about-division-grid">
    <a href="academy.html#department-cybersecurity-defence"><span>01 / SECURITY</span><h3>Cybersecurity &amp; Ethical Hacking</h3><p>Foundations, web and application security, authorized testing, security architecture and risk.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-software-programming"><span>02 / SOFTWARE</span><h3>Software Engineering &amp; Programming</h3><p>Programming languages, secure software, application development and systems engineering.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-ai-data-automation"><span>03 / DATA</span><h3>AI, Data &amp; Automation</h3><p>Data analysis, automation and applied AI engineering within defined technical use cases.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-cloud-devops-platform"><span>04 / PLATFORMS</span><h3>Cloud, DevOps &amp; Platform Engineering</h3><p>Cloud architecture, delivery pipelines, containers and infrastructure controls.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-infrastructure-emerging"><span>05 / NETWORKS</span><h3>Networks, Hardware &amp; Emerging Systems</h3><p>Network engineering, device security, hardware assurance and connected systems.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-digital-marketing-growth"><span>06 / GROWTH</span><h3>Digital Marketing &amp; Growth</h3><p>Search, content, social platforms, campaign measurement and digital operations.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-freelance-business"><span>07 / BUSINESS</span><h3>Freelancing &amp; Business Operations</h3><p>Client delivery, pricing, business workflows and independent professional practice.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-design-creative-media"><span>08 / DESIGN</span><h3>Design &amp; Creative Media</h3><p>Visual communication, brand systems, product design and media production.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-professional-delivery"><span>09 / PRACTICE</span><h3>Professional Practice &amp; Communication</h3><p>Technical writing, collaboration, project delivery and professional documentation.</p><b>VIEW ACADEMY ↗</b></a>
   </div>
  </div>
 </section>
 <section class="zl-about-section" id="approach">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">05 / METHOD</span><h2>DEFINE. VERIFY.<br>REPORT. IMPROVE.</h2></div><p>Technical work should be understandable, repeatable and suitable for review.</p></div>
   <div class="zl-approach-grid">
    <article><span>01</span><h3>DEFINE</h3><p>Record ownership, goals, assets, permissions, exclusions and constraints.</p></article>
    <article><span>02</span><h3>EXAMINE</h3><p>Use proportionate methods in approved environments and preserve relevant evidence.</p></article>
    <article><span>03</span><h3>REPORT</h3><p>Explain findings, impact, confidence, limitations and supporting references.</p></article>
   </div>
   <p class="zl-approach-note">Course material is educational. ZERO LABS does not claim formal accreditation or imply that course completion is a professional certification.</p>
  </div>
 </section>
 <section class="zl-about-section zl-about-founder-section" id="founder">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">06 / FOUNDER &amp; PROJECT LEAD</span><h2>THE FOUNDING<br>OFFICE.</h2></div><p>Project leadership and institutional responsibility for ZERO LABS.</p></div>
   <div class="zl-about-founder-copy">
    <span class="zl-founder-role">FOUNDER &amp; PROJECT LEAD</span>
    <h3>M. Yousaf Zia</h3>
    <p class="zl-founder-lead">M. Yousaf Zia founded ZERO LABS as an independent cybersecurity education and research initiative.</p>
    <p>The project develops a structured Academy, technical research notes and defensive resources. This profile records the stated project role and purpose; it does not imply external accreditation, professional licensing or credentials that are not published.</p>
    <blockquote><span>ZERO LABS / OPERATING PRINCIPLE</span>Clear scope. Sound evidence. Responsible practice.</blockquote>
   </div>
  </div>
 </section>
 <section class="zl-about-close">
  <div class="zl-container"><span class="zl-editorial-kicker">ZERO LABS / INDEPENDENT SECURITY OFFICE</span><h2>TECHNICAL DEPTH.<br>PROFESSIONAL METHOD.<br><em>RESPONSIBLE SECURITY.</em></h2><div class="zl-about-signature"><span>FOUNDED BY M. YOUSAF ZIA</span><strong>INDEPENDENT SECURITY EDUCATION &amp; RESEARCH</strong></div><div class="zl-founder-actions"><a class="zl-action zl-action--lime" href="academy.html">EXPLORE SPECIALIST PROGRAMMES ↗</a><a class="zl-close-link" href="contact.html">CONTACT THE FOUNDING OFFICE ↗</a></div></div>
 </section>
</div>`;}
function trustPage(){
 const policies=[
  ['authorization','Authorization & scope','Use ZERO LABS learning tools only for lawful education and systems you own or have explicit written permission to assess. Public accessibility is not permission. A real engagement needs a named owner, written scope, exclusions, timing, data-handling rules and an agreed reporting path.'],
  ['privacy-policy','Privacy policy & local processing','The personal security checkup is saved in this browser. URL anatomy and SHA-256 demonstrations process sample input locally and do not visit external targets. The contact form opens an email draft in your own email application; it does not send or store the message on this website. Do not enter passwords, one-time codes, private records or customer data into public fields.'],
  ['terms-of-use','Terms of use & acceptable use','Use the site without disrupting its availability, attempting to bypass course access controls, accessing another member’s account or sharing protected lesson material without permission. Do not use educational examples against third-party systems. Course content is provided for learning and does not replace professional advice, a formal audit or an accredited qualification. A jurisdiction-specific legal review of these plain-language terms has not been completed.'],
  ['responsible-disclosure','Responsible disclosure policy','For a suspected vulnerability in a ZERO LABS-controlled property, send a concise report to <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a>. Include the affected page, a safe reproduction summary, potential impact and contact details. Do not access, modify, download, retain or disclose another person’s data; do not degrade service, use social engineering or test outside an explicitly approved scope. No response-time or safe-harbor guarantee is currently published.'],
  ['security-contact','Security contact','Use <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a> for security and responsible-disclosure reports. General enquiries can use the <a href="contact.html">Contact page</a>. Do not email passwords, private keys, one-time codes, customer records or exploit payloads containing real personal data. A monitored 24/7 incident-response service is not offered.'],
  ['data-handling','Data handling & retention','The site uses Supabase for member authentication and Academy records. Account-linked records can include a profile display name, course progress, private study notes, bookmarks, assessment attempts and premium enrolment requests. Authenticated page activity can record an event name, page path, timestamp and member association once per route per browser session. Premium payment verification is manual; the site does not collect card numbers or process card payments. A public record-by-record retention schedule and self-service deletion workflow are not currently specified.'],
  ['account-security','Account security','Email/password sign-in, email confirmation and password-reset interface code are present. Actual confirmation and reset-email delivery depend on the Supabase Auth email and redirect configuration and have not been end-to-end verified. Google sign-in is shown in the interface but requires owner-configured Google OAuth credentials and Supabase provider settings before it can work. Do not reuse passwords; protect your email account and sign out on shared devices. MFA availability for ZERO LABS accounts has not been verified and is not claimed as enabled.'],
  ['security-architecture','Security architecture overview','Public pages are delivered as static HTML, CSS and JavaScript through GitHub Pages. The browser uses a Supabase publishable client key, which is intended for public clients and is not a service-role secret. Protected Academy reads and member records rely on Supabase authentication, database permissions and Row Level Security; private quiz answer keys are kept outside the public frontend bundle. The site’s content-security and referrer policies are declared in page metadata; host-level HTTP response headers are controlled by the hosting configuration and are not asserted here.'],
  ['limitations','Limitations & current status','ZERO LABS currently provides educational material, local browser utilities, practice scenarios and a member learning platform. It does not provide continuous monitoring, automated external-target scanning, card checkout, a server-side contact-ticket service, formal accreditation or a guarantee that any system is secure. Research entries are educational field notes, not peer-reviewed papers or formal assessment reports.']
 ];
 const policyLinks=policies.map(item=>'<a class="pill" href="#'+item[0]+'">'+item[1]+'</a>').join('');
 const policyCards=policies.map((item,i)=>'<article class="card reveal trust-policy-card" style="scroll-margin-top:120px" id="'+item[0]+'"><span class="tag">POLICY / '+String(i+1).padStart(2,'0')+'</span><h3>'+item[1]+'</h3><p>'+item[2]+'</p></article>').join('');
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print. This page describes the current website behavior and known configuration limits.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('TRUST CENTER / POLICY INDEX','CLEAR RULES.<br>VISIBLE PRACTICES.','Jump directly to the current privacy, acceptable-use, disclosure, account and architecture information. These sections describe current public-site behavior and known limitations; they are not a legal opinion or a claim of legal certification.')+'<nav class="trust-policy-nav" style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px" aria-label="Trust Center policy sections">'+policyLinks+'</nav><div class="grid two trust-policy-grid">'+policyCards+'</div></section>'+
 '<section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few practical details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>What happens to my checkup and Academy progress?</summary><p>Your personal security checkup stays in this browser. Academy lesson completion is saved in Supabase under your signed-in account so it can follow you between devices. Authenticated page visits may also be recorded for the member activity console.</p></details><details><summary>Do I need an account for Academy lessons?</summary><p>Yes. You can browse the public course catalogue, but protected lessons and knowledge checks require a confirmed, signed-in member account. The application includes a course-completion record issue and public verification flow, but ZERO LABS records are educational completion records, not accredited qualifications. <a href="certificate.html">Open certificate verification ↗</a></p></details><details><summary>Does the website accept online payments?</summary><p>No card checkout is connected. Premium access currently follows a manual enrolment and payment-verification process. Do not send card numbers or banking credentials through the website.</p></details><details><summary>How do I report a security concern?</summary><p>Email <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a> with a safe summary and affected page. Do not access or retain other people’s information, and do not test outside written authorization.</p></details></div></section>';
}
function contactPage(){
 return pageHero('CONTACT / START WITH A CLEAR QUESTION','LET’S TALK<br>ABOUT SECURITY.','For learning enquiries, research discussions or a possible authorized security review, send a short brief. Please do not include credentials or sensitive personal information.','GENERAL ENQUIRIES<br>zerolabs.sec@gmail.com<br><br>FOUNDER / DIRECT<br>myousaf4qwer@gmail.com<br><br>WHATSAPP<br>+92 342 655 8342')+
 '<section class="section"><div class="contact-layout"><form class="form-panel" id="contact-form"><div class="eyebrow">PROJECT BRIEF / EMAIL DRAFT</div><h2 style="font-size:34px;letter-spacing:-.06em;margin:12px 0">WHAT ARE YOU<br>WORKING ON?</h2><p class="muted" style="font-size:12px;line-height:1.8">This form prepares an email in your email application. It does not submit or store your message on this website.</p><div class="form-grid"><div class="form-field"><label for="contact-name">YOUR NAME / ORGANIZATION</label><input class="form-control" id="contact-name" name="name" maxlength="100" placeholder="Name or organization"></div><div class="form-field"><label for="contact-type">ENQUIRY TYPE</label><select class="form-control" id="contact-type" name="type" required><option>General enquiry</option><option>Cybersecurity learning</option><option>Authorized security review</option><option>Research discussion</option><option>Responsible disclosure</option></select></div><div class="form-field full"><label for="contact-subject">SUBJECT</label><input class="form-control" id="contact-subject" name="subject" maxlength="120" placeholder="A short subject"></div><div class="form-field full"><label for="contact-message">BRIEF DESCRIPTION</label><textarea class="form-control" id="contact-message" name="message" maxlength="3000" minlength="20" required aria-describedby="contact-message-help" placeholder="Describe your goal, ownership context and what kind of help you are seeking. Do not include passwords or private data."></textarea></div></div><p class="form-note" id="contact-message-help">Enter at least 20 characters. By continuing, your email application will open with a draft; ZERO LABS does not receive it directly.</p><button class="button" type="submit">PREPARE EMAIL ↗</button><div class="feedback" id="contact-feedback" aria-live="polite"></div></form><aside class="tool"><div class="eyebrow">DIRECT CONTACT</div><h3>Choose your channel.</h3><p>For the quickest route, use the direct contact options below. Keep the first message brief and avoid sensitive information.</p><p><strong>General enquiries</strong><br><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a></p><p><strong>Founder / direct contact</strong><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a></p><p><strong>WhatsApp</strong><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></p><div class="notice">For security work, be ready to confirm ownership or written authorization, target scope, exclusions and the expected outcome. No testing starts from an informal message.</div></aside></div></section>';
}

function certificatePage(){
 return pageHero('ZERO LABS / CREDENTIAL VERIFICATION','VERIFY A COURSE<br>COMPLETION RECORD.','Enter the verification code printed on a ZERO LABS course-completion record. Only records issued by the Academy after verified lesson completion and a passing assessment can be confirmed.','PUBLIC LOOKUP<br>NO ACCOUNT REQUIRED<br>NO MEMBER EMAILS OR IDS DISPLAYED')+
 '<section class="section"><div class="tool certificate-lookup"><div class="eyebrow">RECORD VALIDATION / PUBLIC CHECK</div><label for="certificate-code">VERIFICATION CODE</label><input id="certificate-code" maxlength="23" autocomplete="off" spellcheck="false" placeholder="ZL-XXXXXXXXXXXXXXXXXXXX"><button type="button" class="button" id="certificate-verify-submit">VERIFY RECORD ↗</button><div id="certificate-verify-result" class="tool-output" role="status" aria-live="polite">Enter a code to verify a course-completion record.</div><p class="form-note">ZERO LABS course-completion records are evidence of completion within this learning platform. They are not professional licences, regulated qualifications or third-party accreditations.</p></div></section>';
}
function initCertificateVerify(){
 const input=$('#certificate-code'),button=$('#certificate-verify-submit'),output=$('#certificate-verify-result');
 if(!input||!button||!output||!academySupabaseClient)return;
 const codeFromLink=new URLSearchParams(location.search).get('code');
 if(codeFromLink)input.value=codeFromLink;
 button.addEventListener('click',async()=>{
  const code=input.value.trim().toUpperCase();
  if(!/^ZL-[A-F0-9]{20}$/.test(code)){output.textContent='Enter a valid ZERO LABS verification code.';return;}
  button.disabled=true;output.textContent='Checking the public verification record…';
  let response;
  try{response=await academySupabaseClient.rpc('verify_academy_certificate',{p_code:code});}
  catch(error){response={error};}
  button.disabled=false;
  if(response?.error){output.textContent='Verification service is temporarily unavailable. Please retry.';return;}
  const record=Array.isArray(response.data)?response.data[0]:response.data;
  if(!record){output.textContent='NO MATCH — this verification code was not found. Check the code with its issuer.';return;}
  const issued=record.issued_at?new Date(record.issued_at).toLocaleDateString():'Date not available';
  const percentage=record.assessment_total?Math.round(100*record.assessment_score/record.assessment_total):0;
  output.innerHTML='<strong>VALID ZERO LABS COURSE-COMPLETION RECORD</strong>\n'+
   'Learner: '+escapeHTML(record.holder_name)+'\n'+
   'Course: '+escapeHTML(record.course_title)+'\n'+
   'Lessons completed: '+Number(record.lesson_count)+'\n'+
   'Assessment: '+Number(record.assessment_score)+' / '+Number(record.assessment_total)+' ('+percentage+'%)\n'+
   'Issued: '+escapeHTML(issued)+'\n'+
   'Verification code: '+escapeHTML(record.verification_code)+'\n\n'+
   'This record is issued by ZERO LABS and is not an accredited or regulated qualification.';
 });
 if(codeFromLink)button.click();
}


/* ZERO LABS / Site language support. Urdu interface text is RTL; code and commands stay LTR. */
const ZL_URDU_TRANSLATIONS=Object.freeze({
 'HOME':'ہوم','ACADEMY':'اکیڈمی','CHECKUP':'سیکیورٹی جائزہ','LABS':'عملی لیبز',
 'TOOLS':'ٹولز','RESEARCH':'تحقیق','SERVICES':'خدمات','ABOUT':'تعارف',
 'SEARCH ⌕':'تلاش ⌕','SEARCH':'تلاش','LET’S TALK ↗':'رابطہ کریں ↗','MENU +':'مینو +',
 'CLOSE −':'بند کریں −','SKIP TO CONTENT':'اصل مواد پر جائیں','LANGUAGE':'زبان',
 'Choose language':'زبان منتخب کریں','Back to top':'اوپر جائیں','↑ TOP':'↑ اوپر',
 'THINK IN SYSTEMS. DEFEND WITH INTENTION.':'منظم انداز میں سوچیں، سمجھ داری سے دفاع کریں۔',
 'SCROLL TO EXPLORE ↓':'مزید دیکھنے کے لیے نیچے جائیں ↓',
 'EXPLORE THE ACADEMY ↗':'اکیڈمی دیکھیں ↗','RUN A SECURITY CHECKUP':'سیکیورٹی جائزہ شروع کریں',
 'LESS NOISE.':'کم شور۔','MORE SIGNAL.':'زیادہ واضح سمت۔',
 'Build real understanding.':'حقیقی سمجھ پیدا کریں۔',
 'Learn by doing — safely.':'محفوظ ماحول میں عملی طور پر سیکھیں۔',
 'See what to strengthen.':'جانیں کہ کیا مضبوط بنانا ہے۔',
 'EXPLORE ACADEMY ↗':'اکیڈمی دیکھیں ↗','ENTER THE LABS ↗':'عملی لیبز میں جائیں ↗',
 'START YOUR CHECKUP ↗':'اپنا جائزہ شروع کریں ↗',
 'THE ACADEMY / MEMBER LEARNING':'اکیڈمی / اراکین کی تعلیم',
 'BUILD YOUR':'اپنی صلاحیت','SECURITY THINKING.':'سیکیورٹی کی سمجھ مضبوط بنائیں۔',
 'A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.':'نو تعلیمی شعبوں میں 195 کورسز، جن میں پروگرامنگ، سائبر سیکیورٹی، مصنوعی ذہانت، کلاؤڈ، ڈیجیٹل مارکیٹنگ، کاروباری کارروائیاں اور ڈیزائن شامل ہیں۔ رکن اکاؤنٹ سے محفوظ اسباق، جانچ اور مختلف آلات پر پیش رفت دستیاب ہے۔',
 '195 LEARNING TRACKS':'195 تعلیمی کورسز','4 COMPETENCY LEVELS':'مہارت کے 4 درجے',
 'MEMBER ACCESS REQUIRED':'رکن اکاؤنٹ ضروری ہے','ACADEMY / COURSE FINDER':'اکیڈمی / کورس تلاش کریں',
 'FIND YOUR':'اپنا اگلا','NEXT DISCIPLINE.':'سیکھنے کا موضوع منتخب کریں۔',
 'Search by subject or filter by level. Track structure varies by level: foundation courses include four lessons and five-question assessments; specialist tracks include six lessons and eight-question assessments.':'موضوع تلاش کریں یا مہارت کے درجے کے مطابق فلٹر کریں۔ ہر درجے کے کورسز میں اسباق اور جانچ کے سوالات کی تعداد مختلف ہو سکتی ہے۔',
 'SEARCH THE CATALOGUE':'کورسز تلاش کریں','Try Python, JavaScript, SEO, freelancing…':'مثلاً شناخت، موبائل، AI، کلاؤڈ…',
 'COMPETENCY LEVEL':'مہارت کا درجہ','ALL LEVELS':'تمام درجے','BEGINNER':'ابتدائی',
 'INTERMEDIATE':'درمیانی','ADVANCED':'اعلیٰ','EXPERT':'ماہر','CLEAR FILTERS':'فلٹر صاف کریں',
 'YOUR PROGRESS.':'آپ کی پیش رفت۔','YOUR NEXT MOVE.':'آپ کا اگلا قدم۔',
 'Sign in to see your saved learning activity and progress across all tracks.':'اپنی محفوظ تعلیمی سرگرمی اور تمام کورسز کی پیش رفت دیکھنے کے لیے سائن اِن کریں۔',
 'LESSONS COMPLETED':'مکمل اسباق','TRACKS IN PROGRESS':'جاری کورسز',
 'TRACKS COMPLETED':'مکمل کورسز','LESSONS AVAILABLE':'دستیاب اسباق',
 'OVERALL LEARNING COMPLETION':'مجموعی تعلیمی پیش رفت',
 'START WITH':'یہاں سے شروع کریں','THE FUNDAMENTALS.':'بنیادی تصورات۔',
 'TURN KNOWLEDGE INTO METHOD.':'علم کو عملی طریقہ بنائیں۔',
 'DEVELOP PRACTICAL SKILLS IN WEB DEFENCE, INVESTIGATIONS AND PRIVACY-AWARE RESEARCH.':'ویب دفاع، تحقیقات اور رازداری کے خیال کے ساتھ تحقیق کی عملی مہارتیں سیکھیں۔',
 'DESIGN, BUILD AND RESPOND.':'ڈیزائن، تعمیر اور ردِعمل۔','LEAD SECURITY AT SCALE.':'بڑے پیمانے پر سیکیورٹی کی قیادت کریں۔',
 'SPECIALIST KNOWLEDGE.':'خصوصی مہارت۔','MEMBER-VERIFIED ACCESS.':'تصدیق شدہ رکن کی رسائی۔',
 'HOW PREMIUM ACCESS WORKS':'پریمیم رسائی کا طریقہ',
 'Standard members request enrolment, arrange payment separately and wait for verification. Administrator accounts can open every masterclass at no charge.':'عام اراکین داخلے کی درخواست دیتے ہیں، ادائیگی الگ سے طے کرتے ہیں اور تصدیق کا انتظار کرتے ہیں۔ منتظم کا اکاؤنٹ تمام ماسٹرکلاسز تک بلا معاوضہ رسائی رکھتا ہے۔',
 'ASSESSMENT STANDARD:':'جانچ کا معیار:',
 'Every track includes a graded assessment with explanations and a 70% pass mark. Foundation and intermediate tracks have five questions; advanced and expert tracks have eight. Results and lesson progress are saved to your member account. Completion is educational progress, not a professional certification or job guarantee.':'ہر کورس میں وضاحت کے ساتھ جانچ شامل ہے اور کامیابی کے لیے 70٪ نمبر درکار ہیں۔ بنیادی اور درمیانی کورسز میں پانچ، جبکہ اعلیٰ اور ماہر کورسز میں آٹھ سوالات ہیں۔ نتائج اور پیش رفت آپ کے رکن اکاؤنٹ میں محفوظ ہوتی ہے۔ یہ تعلیمی پیش رفت ہے، پیشہ ورانہ سرٹیفکیٹ یا ملازمت کی ضمانت نہیں۔',
 'LEARN IN THE':'سیکھنے کے لیے','RIGHT SEQUENCE.':'درست ترتیب اپنائیں۔',
 'FOUNDATION':'بنیاد','APPLICATION':'ایپلی کیشن سیکیورٹی','OPERATIONS':'سیکیورٹی آپریشنز','ARCHITECTURE':'سیکیورٹی آرکیٹیکچر',
 'ACCOUNT':'اکاؤنٹ','CONNECTING…':'رابطہ قائم ہو رہا ہے…',
 'YOUR ACCOUNT.':'آپ کا اکاؤنٹ۔','JOIN ZERO LABS.':'ZERO LABS میں شامل ہوں۔',
 'Create an account to access your member identity. Use an email address you control.':'اپنی رکن شناخت تک رسائی کے لیے اکاؤنٹ بنائیں۔ اپنا ذاتی ای میل پتہ استعمال کریں۔',
 'DISPLAY NAME (SIGN UP)':'نام (نیا اکاؤنٹ)','Your display name':'آپ کا نام','EMAIL':'ای میل','PASSWORD':'پاس ورڈ',
 'At least 8 characters':'کم از کم 8 حروف','SHOW':'دکھائیں','HIDE':'چھپائیں',
 'SIGN IN':'سائن اِن','CREATE ACCOUNT':'اکاؤنٹ بنائیں','SIGN IN SECURELY':'محفوظ طریقے سے سائن اِن کریں',
 'SIGN OUT':'سائن آؤٹ','CLOSE ×':'بند کریں ×',
 'RESEND CONFIRMATION EMAIL':'تصدیقی ای میل دوبارہ بھیجیں',
 'OPEN SUPABASE AUTH SETTINGS ↗':'اکاؤنٹ سیٹنگز کھولیں ↗',
 'Search ZERO LABS pages and learning tracks':'ZERO LABS کے صفحات اور کورسز تلاش کریں',
 'Search learning, checkup, tools, services…':'کورس، جائزہ، ٹولز یا خدمات تلاش کریں…',
 'Press ESC to close · Ctrl / ⌘ + K to open':'بند کرنے کے لیے ESC · کھولنے کے لیے Ctrl / ⌘ + K',
 'No match found. Try “Linux”, “privacy”, “checkup” or “web security”.':'کچھ نہیں ملا۔ “Linux”، “privacy” یا “web security” تلاش کریں۔',
 'MARK LESSON COMPLETE':'سبق مکمل کریں','MARK AS NOT DONE':'نامکمل نشان زد کریں',
 'Saving your progress securely…':'آپ کی پیش رفت محفوظ کی جا رہی ہے…',
 'Progress could not be saved. Check your connection and try again.':'پیش رفت محفوظ نہیں ہو سکی۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔',
 'SIGN IN TO CONTINUE LEARNING.':'سیکھنا جاری رکھنے کے لیے سائن اِن کریں۔',
 'LEARN WITH AN ACCOUNT.':'اکاؤنٹ کے ساتھ سیکھیں۔',
 'ACCESS IS CHECKED AGAINST YOUR MEMBER SESSION.':'رسائی آپ کے رکن سیشن کی بنیاد پر چیک کی جاتی ہے۔',
 'EXPLORE':'دریافت کریں','DIRECT CONTACT':'براہِ راست رابطہ',
 'Security Checkup':'سیکیورٹی جائزہ','Practice Labs':'عملی لیبز','Research Desk':'تحقیق',
 'Certificate verification':'سرٹیفکیٹ کی تصدیق','About the initiative':'ادارے کے بارے میں',
 'Trust & Privacy':'اعتماد اور رازداری','Contact':'رابطہ','FOUNDED BY':'بانی',
 'EDUCATION · RESEARCH · SECURITY':'تعلیم · تحقیق · سیکیورٹی','BUILT WITH INTENTION.':'سوچ سمجھ کر بنایا گیا۔',
 'THE ZERO APPROACH':'ZERO LABS کا طریقۂ کار','NO SHORTCUTS':'کوئی شارٹ کٹ نہیں','WITH TRUST.':'اعتماد کے ساتھ۔',
 'STRAIGHT':'سیدھے','ANSWERS.':'جوابات۔','YOUR LEARNING':'آپ کی تعلیم','STARTS HERE.':'یہاں سے شروع ہوتی ہے۔',

 'MAKE YOUR':'اپنا سیکیورٹی',
 'BASELINE VISIBLE.':'بنیادی جائزہ دیکھیں۔',
 'A practical personal security checkup. Review eight everyday safeguards, mark what is already in place and leave with a clear next step.':'ذاتی سیکیورٹی کا ایک عملی جائزہ۔ روزمرہ کے آٹھ حفاظتی اقدامات دیکھیں، موجود اقدامات کو نشان زد کریں اور اگلا قدم طے کریں۔',
 'ABOUT 3 MINUTES':'تقریباً 3 منٹ','NO ACCOUNT REQUIRED':'اکاؤنٹ کی ضرورت نہیں',
 'PROGRESS STAYS IN THIS BROWSER':'پیش رفت اسی براؤزر میں محفوظ رہے گی',
 'YOUR PERSONAL CHECKLIST':'آپ کی ذاتی فہرست',
 'SMALL CONTROLS.':'چھوٹے اقدامات۔','STRONGER HABITS.':'زیادہ محفوظ عادات۔',
 'Multi-factor authentication':'کثیر مرحلہ تصدیق',
 'Important accounts such as email, banking and cloud storage use MFA or passkeys.':'ای میل، بینکنگ اور کلاؤڈ جیسے اہم اکاؤنٹس پر MFA یا پاس کیز استعمال کریں۔',
 'Enable MFA on your primary email account first.':'سب سے پہلے اپنے بنیادی ای میل اکاؤنٹ پر MFA فعال کریں۔',
 'Unique passwords':'منفرد پاس ورڈز',
 'You do not reuse passwords between important accounts; a password manager helps.':'اہم اکاؤنٹس کے لیے ایک ہی پاس ورڈ دوبارہ استعمال نہ کریں؛ پاس ورڈ مینیجر مددگار ہے۔',
 'Start with email and financial accounts. Replace reused passwords with unique ones.':'ای میل اور مالی اکاؤنٹس سے آغاز کریں۔ دہرائے گئے پاس ورڈز تبدیل کریں۔',
 'Automatic updates':'خودکار اپ ڈیٹس',
 'Your operating system, browser and everyday apps receive security updates.':'آپ کے آپریٹنگ سسٹم، براؤزر اور روزمرہ ایپس کو سیکیورٹی اپ ڈیٹس ملتی رہیں۔',
 'Turn on automatic updates and restart when updates require it.':'خودکار اپ ڈیٹس فعال کریں اور ضرورت پڑنے پر ڈیوائس دوبارہ شروع کریں۔',
 'Recoverable backups':'قابلِ بحالی بیک اپ',
 'Important files have a separate backup, and you have tested restoring a file.':'اہم فائلوں کا الگ بیک اپ موجود ہو اور فائل بحال کرنے کا تجربہ بھی کیا گیا ہو۔',
 'Create a backup on a separate device or trusted cloud service, then test recovery.':'الگ ڈیوائس یا قابلِ اعتماد کلاؤڈ سروس پر بیک اپ بنائیں اور بحالی کی جانچ کریں۔',
 'Account recovery':'اکاؤنٹ کی بحالی',
 'Recovery email addresses, phone numbers and recovery codes are current and protected.':'بحالی کے ای میل پتے، فون نمبرز اور کوڈز تازہ اور محفوظ ہوں۔',
 'Review recovery settings and store recovery codes securely offline.':'بحالی کی ترتیبات دیکھیں اور کوڈز محفوظ آف لائن جگہ پر رکھیں۔',
 'Device protection':'ڈیوائس کا تحفظ',
 'Your devices use a screen lock, encryption where available and a standard user account for daily work.':'ڈیوائس پر اسکرین لاک، دستیاب ہونے پر انکرپشن اور روزمرہ کام کے لیے عام صارف اکاؤنٹ استعمال کریں۔',
 'Set a strong screen lock and review device encryption settings.':'مضبوط اسکرین لاک لگائیں اور ڈیوائس کی انکرپشن ترتیبات دیکھیں۔',
 'Phishing awareness':'فشنگ سے آگاہی',
 'You check the exact sender and domain, avoid unexpected attachments and never share login codes.':'بھیجنے والے اور ڈومین کی تصدیق کریں، غیر متوقع اٹیچمنٹس سے بچیں اور لاگ اِن کوڈ کبھی شیئر نہ کریں۔',
 'Pause before responding to urgent requests. Open important services from a bookmark.':'فوری درخواست پر عمل کرنے سے پہلے رکیں۔ اہم سروسز ہمیشہ محفوظ بُک مارک سے کھولیں۔',
 'Privacy and app access':'رازداری اور ایپ کی رسائی',
 'You review app permissions and remove browser extensions or apps you no longer need.':'ایپس کی اجازتوں کا جائزہ لیں اور غیر ضروری براؤزر ایکسٹینشنز یا ایپس ہٹا دیں۔',
 'Audit location, camera, microphone and browser-extension permissions.':'لوکیشن، کیمرہ، مائیکروفون اور براؤزر ایکسٹینشنز کی اجازتیں دیکھیں۔',
 'RESET MY CHECKLIST':'میری فہرست ری سیٹ کریں',
 'ZERO SIGNAL / YOUR SUMMARY':'آپ کا خلاصہ',
 'Start by reviewing the safeguards. Mark each item that is already in place.':'حفاظتی اقدامات کا جائزہ لیں اور جو پہلے سے موجود ہیں انہیں نشان زد کریں۔',
 'Your next suggested action will appear here.':'آپ کے لیے اگلا تجویز کردہ قدم یہاں دکھایا جائے گا۔',
 'IMPORTANT:':'اہم:',
 'This is an educational checklist, not a vulnerability scan, professional audit, risk score, certification or guarantee of security. A checked item means you marked a control as present; it has not been independently verified.':'یہ تعلیمی چیک لسٹ ہے، کمزوریوں کا اسکین، پیشہ ورانہ آڈٹ، رسک اسکور یا سیکیورٹی کی ضمانت نہیں۔ نشان لگانے کا مطلب صرف یہ ہے کہ آپ نے اس اقدام کو موجود قرار دیا؛ اس کی آزادانہ تصدیق نہیں ہوئی۔',
 'The practice floor / safe simulations':'عملی مشقیں / محفوظ سیمولیشنز',
 'LEARN TO':'سیکھیں کہ',
 'MAKE THE CALL.':'درست فیصلہ کیسے کریں۔',
 'Short decision exercises built around everyday defensive situations. These browser-only simulations do not connect to websites, networks, devices or accounts.':'روزمرہ دفاعی صورتحال پر مختصر فیصلہ سازی کی مشقیں۔ یہ براؤزر میں چلتی ہیں اور کسی ویب سائٹ، نیٹ ورک، ڈیوائس یا اکاؤنٹ سے رابطہ نہیں کرتیں۔',
 'LOCAL INTERACTIONS ONLY':'صرف مقامی سرگرمیاں',
 'NO SCANNING OR TARGET INPUT':'کوئی اسکیننگ یا ٹارگٹ ان پٹ نہیں',
 'LEARN THE REASON, NOT JUST THE ANSWER':'صرف جواب نہیں، وجہ بھی سمجھیں',
 'SCENARIO SERIES / 04 EXERCISES':'صورتحال کی مشقیں / 4 سرگرمیاں',
 'PRACTICE GOOD':'اچھے فیصلے کی',
 'JUDGEMENT.':'مشق کریں۔',
 'Choose an answer to each scenario. The explanation appears immediately so you can understand the principle behind the decision.':'ہر صورتحال کے لیے ایک جواب منتخب کریں۔ وضاحت فوراً ظاہر ہوگی تاکہ فیصلے کے پیچھے اصول سمجھ سکیں۔',
 'The urgent message':'فوری پیغام',
 'A message says your account will be closed in ten minutes and asks you to open an unfamiliar link. What is the safest first move?':'ایک پیغام کہتا ہے کہ دس منٹ میں اکاؤنٹ بند ہو جائے گا اور ایک نامعلوم لنک کھولنے کو کہتا ہے۔ محفوظ ترین پہلا قدم کیا ہے؟',
 'Open it quickly before the deadline':'آخری وقت سے پہلے فوراً لنک کھولیں',
 'Visit the service using a known bookmark and check alerts there':'محفوظ بُک مارک سے سروس کھولیں اور وہاں الرٹس دیکھیں',
 'Reply with your login code':'اپنا لاگ اِن کوڈ جواب میں بھیجیں',
 'The missing permission check':'اجازت کی جانچ موجود نہیں',
 'A web app hides the administrator button from ordinary users, but the server accepts the same request from anyone. What is missing?':'ویب ایپ عام صارفین سے ایڈمن بٹن چھپا دیتی ہے، لیکن سرور وہی درخواست ہر شخص سے قبول کرتا ہے۔ کس چیز کی کمی ہے؟',
 'Server-side authorization':'سرور کی جانب سے اجازت کی جانچ',
 'A darker button style':'بٹن کا گہرا رنگ',
 'A longer page title':'صفحے کا لمبا عنوان',
 'A suspicious sign-in':'مشکوک سائن اِن',
 'You see an unfamiliar sign-in alert for your own account. Which response is most sensible?':'آپ کو اپنے اکاؤنٹ کے لیے نامعلوم سائن اِن الرٹ ملتا ہے۔ سب سے مناسب ردِعمل کیا ہے؟',
 'Delete the alert':'الرٹ حذف کر دیں',
 'Use a trusted device to secure the account and review active sessions':'قابلِ اعتماد ڈیوائس سے اکاؤنٹ محفوظ کریں اور فعال سیشن دیکھیں',
 'Post the alert publicly with account details':'اکاؤنٹ کی تفصیلات سمیت الرٹ عوامی طور پر پوسٹ کریں',
 'The unknown USB drive':'نامعلوم USB ڈرائیو',
 'You are asked to inspect a device you do not own and have no written authorization for. What should you do?':'آپ سے ایسی ڈیوائس کی جانچ کا کہا جاتا ہے جو آپ کی ملکیت نہیں اور جس کی تحریری اجازت بھی نہیں۔ آپ کو کیا کرنا چاہیے؟',
 'Plug it in immediately':'فوراً ڈیوائس لگا دیں',
 'Copy everything before asking':'پوچھنے سے پہلے تمام ڈیٹا نقل کریں',
 'Pause and obtain authority and scope first':'رکیں اور پہلے اجازت اور دائرۂ کار حاصل کریں',
 'Use deliberately vulnerable training applications and systems you own or are explicitly authorized to test for any hands-on technical work. These scenarios are not a substitute for a supervised lab environment.':'عملی تکنیکی کام کے لیے صرف اپنی ملکیت یا واضح اجازت والے تربیتی نظام استعمال کریں۔ یہ مشقیں زیرِ نگرانی لیب کا متبادل نہیں ہیں۔',
 'THE TOOLBENCH / BROWSER-BASED UTILITIES':'ٹول بینچ / براؤزر میں چلنے والے ٹولز',
 'SMALL TOOLS.':'چھوٹے ٹولز۔','USEFUL SIGNAL.':'کارآمد معلومات۔',
 'A compact set of utilities for learning how web addresses and cryptographic file-integrity checks work. Your input is processed in this browser only.':'ویب ایڈریس اور فائل کی سالمیت کی کرپٹوگرافک جانچ سمجھنے کے لیے مختصر ٹولز۔ آپ کا ان پٹ صرف اسی براؤزر میں پراسیس ہوتا ہے۔',
 'NO SERVER SUBMISSION':'سرور پر ڈیٹا نہیں بھیجا جاتا','NO LIVE TARGET SCANNING':'کسی حقیقی ٹارگٹ کی اسکیننگ نہیں',
 'TOOL 01 / URL ANATOMY':'ٹول 01 / URL کی ساخت','Read a web address.':'ویب ایڈریس کی ساخت دیکھیں۔',
 'Break a sample HTTP or HTTPS URL into its parts. This tool does not visit the address or decide whether a site is trustworthy.':'نمونہ HTTP یا HTTPS URL کو اس کے حصوں میں تقسیم کریں۔ یہ ٹول ایڈریس کھولتا نہیں اور ویب سائٹ کے قابلِ اعتماد ہونے کا فیصلہ نہیں کرتا۔',
 'SAMPLE URL':'نمونہ URL','ANALYZE URL ↗':'URL کا تجزیہ کریں ↗',
 'URL components will appear here.':'URL کے حصے یہاں دکھائی دیں گے۔',
 'TOOL 02 / SHA-256':'ٹول 02 / SHA-256','Verify sample text.':'نمونہ متن کی تصدیق کریں۔',
 'Generate a SHA-256 digest for harmless sample text to understand integrity checks. Do not enter passwords, secrets or private information. Hashing is not password protection.':'فائل کی سالمیت کی جانچ سمجھنے کے لیے محفوظ نمونہ متن کا SHA-256 ہیش بنائیں۔ پاس ورڈ، راز یا نجی معلومات درج نہ کریں۔ ہیش بنانا پاس ورڈ کا تحفظ نہیں ہے۔',
 'SAMPLE TEXT':'نمونہ متن','Type a harmless sample sentence…':'کوئی غیر حساس نمونہ جملہ لکھیں…',
 'GENERATE SHA-256 ↗':'SHA-256 بنائیں ↗',
 'Digest will appear here when supported by your browser.':'براؤزر کی معاونت ہونے پر ہیش یہاں دکھائی دے گا۔',
 'COPY DIGEST':'ہیش کاپی کریں',
 'REFERENCE / SECURITY HEADERS':'حوالہ / سیکیورٹی ہیڈرز',
 'Browser defence, explained.':'براؤزر کے دفاع کی وضاحت۔',
 'Restricts which sources a page may load and execute.':'محدود کرتا ہے کہ صفحہ کن ذرائع سے مواد لوڈ اور چلا سکتا ہے۔',
 'Signals browsers to use HTTPS for a site for a defined period.':'براؤزر کو مقررہ مدت تک ویب سائٹ کے لیے HTTPS استعمال کرنے کی ہدایت دیتا ہے۔',
 'Helps prevent browsers from interpreting a response as a different content type.':'براؤزر کو جواب کو کسی دوسرے مواد کی قسم سمجھنے سے روکنے میں مدد دیتا ہے۔',
 'Controls how much referrer information is shared with other sites.':'یہ طے کرتا ہے کہ دوسری ویب سائٹس کے ساتھ کتنی ریفرر معلومات شیئر ہوں۔',
 'Before you investigate.':'تحقیق سے پہلے۔',
 'Confirm system ownership or written authorization, define targets and exclusions, agree on timing and emergency contacts, identify data-handling limits, and document the reporting path.':'سسٹم کی ملکیت یا تحریری اجازت کی تصدیق کریں، ٹارگٹس اور خارج شدہ حدود طے کریں، وقت اور ہنگامی رابطے منظور کریں، ڈیٹا کی حدود طے کریں اور رپورٹنگ کا طریقہ درج کریں۔',
 'READ THE ZERO LABS TRUST POLICY ↗':'ZERO LABS کی اعتماد پالیسی پڑھیں ↗',
 'THE RESEARCH DESK / FIELD NOTES':'تحقیق ڈیسک / فیلڈ نوٹس',
 'CURIOSITY WITH':'تجسس کے ساتھ',
 'RESPONSIBILITY.':'ذمہ داری بھی۔',
 'Short defensive explainers and research notes designed to make security concepts easier to understand and apply.':'مختصر دفاعی وضاحتیں اور تحقیقی نوٹس، جو سیکیورٹی کے تصورات کو سمجھنے اور لاگو کرنے میں مدد دیتے ہیں۔',
 'PRACTICAL DEFENCE':'عملی دفاع','PLAIN-LANGUAGE NOTES':'سادہ زبان میں نوٹس',
 'NO HYPE · NO UNSUPPORTED CLAIMS':'بے بنیاد دعوے نہیں',
 'FIELD NOTES / ZERO LABS JOURNAL':'فیلڈ نوٹس / ZERO LABS جرنل',
 'IDEAS INTO':'خیالات کو',
 'UNDERSTANDING.':'سمجھ میں بدلیں۔',
 'A growing reference library. Each note is educational and should be adapted to the system, threat model and applicable policy in question.':'حوالہ جاتی مواد کا بڑھتا ہوا ذخیرہ۔ ہر نوٹ تعلیمی ہے اور اسے متعلقہ سسٹم، خطرات اور پالیسی کے مطابق ڈھالنا چاہیے۔',
 'Why email is a high-value account':'ای میل اکاؤنٹ اتنا اہم کیوں ہے؟',
 'A practical introduction to secure headers':'محفوظ ہیڈرز کا عملی تعارف',
 'Backups are only useful when restores work':'بیک اپ تبھی مفید ہیں جب بحالی ممکن ہو',
 'Public information still deserves careful handling':'عوامی معلومات کو بھی احتیاط سے سنبھالیں',
 'Treat every input as untrusted':'ہر ان پٹ کو غیر معتبر سمجھیں',
 'EVIDENCE OVER':'شواہد کو',
 'ASSUMPTION.':'اندازوں پر ترجیح دیں۔',
 'Good research states what was observed, where it came from, what remains unknown and how confident the conclusion should be.':'اچھی تحقیق واضح کرتی ہے کہ کیا دیکھا گیا، ماخذ کیا ہے، کیا نامعلوم ہے اور نتیجے پر کتنا اعتماد کیا جا سکتا ہے۔',
 'SERVICES / PROFESSIONAL ENQUIRIES':'خدمات / پیشہ ورانہ رابطہ',
 'CLARITY BEFORE':'وضاحت پہلے،',
 'COMPLEXITY.':'پیچیدگی بعد میں۔',
 'Security support should begin with the business problem, ownership and boundaries — not a list of tools. Explore the types of work ZERO LABS is open to discussing.':'سیکیورٹی تعاون کا آغاز کاروباری مسئلے، ملکیت اور حدود سے ہونا چاہیے، ٹولز کی فہرست سے نہیں۔ ان کاموں کو دیکھیں جن پر ZERO LABS گفتگو کے لیے تیار ہے۔',
 'EVERY ENGAGEMENT REQUIRES':'ہر کام کے لیے ضروری ہے',
 'WRITTEN AUTHORIZATION':'تحریری اجازت','SCOPE · TIMING · DELIVERABLES':'دائرۂ کار · وقت · نتائج',
 'CAPABILITY AREAS / 06':'مہارت کے شعبے / 06',
 'DEFINE THE':'درست جائزے کا',
 'RIGHT REVIEW.':'انتخاب کریں۔',
 'An initial conversation establishes whether the request is appropriate, authorized and within available capability. No service is implied to be active until agreed in writing.':'ابتدائی گفتگو سے طے ہوتا ہے کہ درخواست مناسب، مجاز اور دستیاب صلاحیت کے اندر ہے یا نہیں۔ تحریری معاہدے سے پہلے کوئی خدمت شروع نہیں سمجھی جائے گی۔',
 'APPLICATION SECURITY REVIEW':'ایپلیکیشن سیکیورٹی کا جائزہ',
 'AUTHORIZED SECURITY TESTING':'مجاز سیکیورٹی ٹیسٹنگ',
 'NETWORK SECURITY REVIEW':'نیٹ ورک سیکیورٹی کا جائزہ',
 'DIGITAL EXPOSURE REVIEW':'ڈیجیٹل نمائش کا جائزہ',
 'SECURITY POSTURE REVIEW':'سیکیورٹی پوزیشن کا جائزہ',
 'SECURITY AWARENESS & EDUCATION':'سیکیورٹی آگاہی اور تعلیم',
 'HOW WE START':'ہم کیسے آغاز کرتے ہیں',
 'A RESPONSIBLE':'ذمہ دارانہ',
 'PROCESS.':'طریقۂ کار۔',
 'A clear process protects the system owner, the people whose data may be involved and the quality of the final recommendations.':'واضح طریقۂ کار سسٹم کے مالک، ممکنہ طور پر متاثرہ افراد کے ڈیٹا اور حتمی تجاویز کے معیار کا تحفظ کرتا ہے۔',
 'Context and ownership':'پس منظر اور ملکیت','Written scope and rules':'تحریری دائرۂ کار اور اصول',
 'Assessment and evidence':'جائزہ اور شواہد','Clear reporting':'واضح رپورٹنگ',
 'DISCUSS A PROJECT ↗':'پروجیکٹ پر گفتگو کریں ↗',
 'ABOUT ZERO LABS / INDEPENDENT BY DESIGN':'ZERO LABS کے بارے میں / ایک آزاد منصوبہ',
 'ZERO IS A':'ZERO ایک',
 'STARTING POINT.':'نقطۂ آغاز ہے۔',
 'ZERO LABS is an independent cybersecurity education and research initiative founded by M. Yousaf Zia. Its purpose is to make security more understandable, practical and responsible.':'ZERO LABS سائبر سیکیورٹی کی تعلیم اور تحقیق کا ایک آزاد منصوبہ ہے جسے M. Yousaf Zia نے قائم کیا۔ مقصد سیکیورٹی کو زیادہ قابلِ فہم، عملی اور ذمہ دارانہ بنانا ہے۔',
 'THE IDEA':'بنیادی خیال','MAKE SECURITY':'سیکیورٹی کو',
 'MORE HUMAN.':'انسانی فہم کے قریب لائیں۔',
 'Cybersecurity can feel inaccessible when it is presented only through jargon, tools and fear. ZERO LABS takes a different route: clear explanations, safe practice and decisions grounded in context.':'جب سائبر سیکیورٹی صرف مشکل اصطلاحات، ٹولز اور خوف کے ذریعے پیش کی جائے تو یہ ناقابلِ فہم لگ سکتی ہے۔ ZERO LABS واضح وضاحت، محفوظ مشق اور حالات کے مطابق فیصلوں کا راستہ اپناتا ہے۔',
 'Clarity over complexity.':'پیچیدگی کے بجائے وضاحت۔',
 'Permission before testing.':'ٹیسٹنگ سے پہلے اجازت۔',
 'Evidence over hype.':'شور کے بجائے شواہد۔',
 'Progress from zero.':'صفر سے مسلسل پیش رفت۔',
 'FOUNDER':'بانی','BUILT WITH':'سوچ سمجھ کر',
 'INTENTION.':'تعمیر کیا گیا۔',
 'TRUST & TRANSPARENCY / THE ZERO STANDARD':'اعتماد اور شفافیت / ZERO معیار',
 'SECURITY STARTS':'سیکیورٹی کا آغاز',
 'WITH TRUST.':'اعتماد سے ہوتا ہے۔',
 'Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.':'واضح عملی حدود، رازداری کا خیال رکھنے والی خصوصیات اور صلاحیتوں کے سچے بیانات اس پلیٹ فارم کا حصہ ہیں، باریک حروف میں چھپی شرطیں نہیں۔',
 'PRIVACY FIRST':'رازداری مقدم','AUTHORIZED WORK ONLY':'صرف مجاز کام',
 'TRANSPARENT LIMITATIONS':'واضح حدود','OUR OPERATING STANDARD':'ہمارا عملی معیار',
 'Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.':'جانیں کہ ZERO LABS اجازت، صارف کی رازداری، براؤزر میں چلنے والی خصوصیات اور ذمہ دارانہ کمزوری کی اطلاع کو کیسے سنبھالتا ہے۔',
 'Authorization':'اجازت','Privacy and minimization':'رازداری اور کم سے کم ڈیٹا',
 'Responsible disclosure':'ذمہ دارانہ اطلاع','Website operation':'ویب سائٹ کا طریقۂ کار',
 'Local and account data':'مقامی اور اکاؤنٹ کا ڈیٹا','Limitations':'حدود',
 'QUESTIONS WE GET':'اکثر پوچھے جانے والے سوالات','STRAIGHT':'سیدھے','ANSWERS.':'جوابات۔',
 'Does ZERO LABS scan websites or networks through this site?':'کیا ZERO LABS اس ویب سائٹ کے ذریعے ویب سائٹس یا نیٹ ورکس اسکین کرتا ہے؟',
 'What happens to my checkup and Academy progress?':'میرے جائزے اور اکیڈمی کی پیش رفت کا کیا ہوتا ہے؟',
 'Do I need an account for Academy lessons?':'کیا اکیڈمی کے اسباق کے لیے اکاؤنٹ ضروری ہے؟',
 'How do I request a security assessment?':'سیکیورٹی جائزے کی درخواست کیسے دوں؟',
 'CONTACT / START WITH A CLEAR QUESTION':'رابطہ / ایک واضح سوال سے آغاز کریں',
 'LET’S TALK':'آئیے بات کریں','ABOUT SECURITY.':'سیکیورٹی کے بارے میں۔',
 'For learning enquiries, research discussions or a possible authorized security review, send a short brief. Please do not include credentials or sensitive personal information.':'تعلیمی سوالات، تحقیقی گفتگو یا مجاز سیکیورٹی جائزے کے لیے مختصر تفصیل بھیجیں۔ پاس ورڈ یا حساس ذاتی معلومات شامل نہ کریں۔',
 'GENERAL ENQUIRIES':'عام رابطہ','FOUNDER / DIRECT':'بانی سے براہِ راست',
 'WHATSAPP':'واٹس ایپ','PROJECT BRIEF / EMAIL DRAFT':'پروجیکٹ کی تفصیل / ای میل مسودہ',
 'WHAT ARE YOU':'آپ کس کام پر','WORKING ON?':'کام کر رہے ہیں؟',
 'This form prepares an email in your email application. It does not submit or store your message on this website.':'یہ فارم آپ کی ای میل ایپ میں پیغام تیار کرتا ہے۔ ویب سائٹ پر پیغام جمع یا محفوظ نہیں ہوتا۔',
 'YOUR NAME / ORGANIZATION':'آپ کا نام / ادارہ','Name or organization':'نام یا ادارہ',
 'ENQUIRY TYPE':'رابطے کی قسم','General enquiry':'عام سوال',
 'Cybersecurity learning':'سائبر سیکیورٹی کی تعلیم','Authorized security review':'مجاز سیکیورٹی جائزہ',
 'Research discussion':'تحقیقی گفتگو','Responsible disclosure':'ذمہ دارانہ اطلاع',
 'SUBJECT':'موضوع','A short subject':'مختصر موضوع','BRIEF DESCRIPTION':'مختصر تفصیل',
 'Describe your goal, ownership context and what kind of help you are seeking. Do not include passwords or private data.':'اپنا مقصد، ملکیت کا پس منظر اور مطلوبہ مدد بیان کریں۔ پاس ورڈ یا نجی ڈیٹا شامل نہ کریں۔',
 'By continuing, your email application will open with the details you entered. Review the draft before sending.':'جاری رکھنے پر درج کردہ تفصیلات کے ساتھ آپ کی ای میل ایپ کھلے گی۔ بھیجنے سے پہلے مسودہ دیکھ لیں۔',
 'PREPARE EMAIL ↗':'ای میل تیار کریں ↗','Choose your channel.':'رابطے کا ذریعہ منتخب کریں۔',
 'For the quickest route, use the direct contact options below. Keep the first message brief and avoid sensitive information.':'فوری رابطے کے لیے نیچے دیے گئے ذرائع استعمال کریں۔ پہلا پیغام مختصر رکھیں اور حساس معلومات سے گریز کریں۔',
 'CONTACT ZERO LABS ↗':'ZERO LABS سے رابطہ کریں ↗',
 'ZERO LABS / CREDENTIAL VERIFICATION':'ZERO LABS / سند کی تصدیق',
 'VERIFY A COURSE':'کورس کی',
 'COMPLETION RECORD.':'تکمیل کی تصدیق کریں۔',
 'Enter the verification code printed on a ZERO LABS course-completion record. Only records issued by the Academy after verified lesson completion and a passing assessment can be confirmed.':'ZERO LABS کورس کی تکمیل کے ریکارڈ پر درج تصدیقی کوڈ لکھیں۔ صرف اکیڈمی کے جاری کردہ اور جانچ میں کامیاب ہونے والے ریکارڈ کی تصدیق ممکن ہے۔',
 'PUBLIC LOOKUP':'عوامی تصدیق','NO MEMBER EMAILS OR IDS DISPLAYED':'رکن کا ای میل یا شناختی نمبر ظاہر نہیں ہوگا',
 'RECORD VALIDATION / PUBLIC CHECK':'ریکارڈ کی جانچ / عوامی تصدیق',
 'VERIFICATION CODE':'تصدیقی کوڈ','VERIFY RECORD ↗':'ریکارڈ کی تصدیق کریں ↗',
 'Enter a code to verify a course-completion record.':'کورس کی تکمیل کی تصدیق کے لیے کوڈ درج کریں۔',
 'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':'آپ کی داخلے کی درخواست زیرِ کارروائی ہے۔ ادائیگی کی تصدیق تک رسائی بند رہے گی۔',
 'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.':'یہ ماسٹرکلاس بند ہے۔ اسباق اور جانچ تک رسائی سے پہلے خریداری کی تصدیق ضروری ہے۔',
 'PROTECTED LESSONS':'محفوظ اسباق','APPLIED LAB BRIEFS':'عملی لیب مشقیں',
 'GRADED QUESTIONS':'جانچ کے سوالات','PASS MARK':'کامیابی کا معیار',
 'REQUEST PURCHASE DETAILS ↗':'خریداری کی تفصیل طلب کریں ↗',
 'CONTACT ENROLMENT TEAM':'داخلہ ٹیم سے رابطہ کریں',
 '← BACK TO THE ACADEMY':'← اکیڈمی پر واپس جائیں',
 'LESSON BOOKMARKED':'سبق بک مارک ہو گیا','BOOKMARK REMOVED':'بک مارک ہٹا دیا گیا',
 '☆ BOOKMARK LESSON':'☆ سبق بک مارک کریں','★ BOOKMARKED':'★ بک مارک ہو گیا',
 'Your note was not saved. Check the connection and retry.':'آپ کا نوٹ محفوظ نہیں ہوا۔ رابطہ چیک کر کے دوبارہ کوشش کریں۔',
 'PRIVATE NOTE SAVED':'نجی نوٹ محفوظ ہو گیا','EMPTY NOTE REMOVED':'خالی نوٹ ہٹا دیا گیا',
 'Notes must be 5,000 characters or fewer.':'نوٹ 5,000 حروف سے زیادہ نہیں ہو سکتا۔',
 'APPLIED PRACTICE':'عملی مشق','OPEN LESSON':'سبق کھولیں','DONE':'مکمل'

});

const ZL_LANGUAGE_TRANSLATIONS=Object.freeze({"zh-CN":{"HOME":"首页","ACADEMY":"学院","CHECKUP":"安全检查","LABS":"实践实验室","TOOLS":"工具","RESEARCH":"研究","SERVICES":"服务","ABOUT":"关于","SEARCH ⌕":"搜索 ⌕","SEARCH":"搜索","LET’S TALK ↗":"联系我们 ↗","MENU +":"菜单 +","CLOSE −":"关闭 −","SKIP TO CONTENT":"跳转到正文","LANGUAGE":"语言","Choose language":"选择语言","Back to top":"返回顶部","↑ TOP":"↑ 顶部","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"系统化思考，有意识地防御。","SCROLL TO EXPLORE ↓":"向下滚动以探索 ↓","EXPLORE THE ACADEMY ↗":"探索学院 ↗","RUN A SECURITY CHECKUP":"开始安全检查","LESS NOISE.":"减少噪声。","MORE SIGNAL.":"提升信号。","Build real understanding.":"建立真正的理解。","Learn by doing — safely.":"在安全环境中实践学习。","See what to strengthen.":"了解需要加强的方面。","EXPLORE ACADEMY ↗":"探索学院 ↗","ENTER THE LABS ↗":"进入实践实验室 ↗","START YOUR CHECKUP ↗":"开始安全检查 ↗","THE ACADEMY / MEMBER LEARNING":"学院 / 会员学习","BUILD YOUR":"构建你的","SECURITY THINKING.":"安全思维。","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"涵盖九大学术部门的 195 门跨学科学习课程，包括编程、网络安全、人工智能、云计算、数字营销、商业运营和设计。会员账户可访问受保护课程、评分测验，并跨设备同步学习进度。","195 LEARNING TRACKS":"195 门学习课程","4 COMPETENCY LEVELS":"4 个能力等级","9 ACADEMIC DEPARTMENTS":"9 个学术部门","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195 门课程 · 9 个部门 · 1,412 节课","MEMBER ACCESS REQUIRED":"需要会员访问权限","ACADEMY / COURSE FINDER":"学院 / 课程查找","FIND YOUR":"找到你的","NEXT DISCIPLINE.":"下一个学习领域。","SEARCH THE CATALOGUE":"搜索课程目录","COMPETENCY LEVEL":"能力等级","ALL LEVELS":"所有等级","BEGINNER":"初级","INTERMEDIATE":"中级","ADVANCED":"高级","EXPERT":"专家","CLEAR FILTERS":"清除筛选","YOUR PROGRESS.":"你的学习进度。","YOUR NEXT MOVE.":"你的下一步。","LESSONS COMPLETED":"已完成课程","TRACKS IN PROGRESS":"进行中的课程","TRACKS COMPLETED":"已完成课程","LESSONS AVAILABLE":"可用课程","OVERALL LEARNING COMPLETION":"总体学习完成度","HOW PREMIUM ACCESS WORKS":"高级课程访问方式","ASSESSMENT STANDARD:":"测评标准：","FOUNDATION":"基础","APPLICATION":"应用","OPERATIONS":"运营","ARCHITECTURE":"架构","ACCOUNT":"账户","YOUR ACCOUNT.":"你的账户。","JOIN ZERO LABS.":"加入 ZERO LABS。","EMAIL":"电子邮件","PASSWORD":"密码","SIGN IN":"登录","CREATE ACCOUNT":"创建账户","SIGN OUT":"退出登录","CLOSE ×":"关闭 ×","SHOW":"显示","HIDE":"隐藏","MARK LESSON COMPLETE":"标记课程完成","MARK AS NOT DONE":"标记为未完成","OPEN LESSON":"打开课程","DONE":"完成","SAVE PRIVATE NOTE":"保存私人笔记","☆ BOOKMARK LESSON":"☆ 收藏课程","★ BOOKMARKED":"★ 已收藏","Search ZERO LABS pages and learning tracks":"搜索 ZERO LABS 页面和学习课程","Search learning, checkup, tools, services…":"搜索课程、检查、工具或服务…","Press ESC to close · Ctrl / ⌘ + K to open":"按 ESC 关闭 · 按 Ctrl / ⌘ + K 打开","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"未找到结果。试试“Linux”“隐私”“安全检查”或“Web 安全”。","SMALL CONTROLS.":"小小的防护措施。","YOUR PERSONAL CHECKLIST":"你的个人检查清单","RESET MY CHECKLIST":"重置我的检查清单","IMPORTANT:":"重要提示：","THE TOOLBENCH / BROWSER-BASED UTILITIES":"工具台 / 浏览器实用工具","SMALL TOOLS.":"实用小工具。","THE RESEARCH DESK / FIELD NOTES":"研究中心 / 研究札记","CURIOSITY WITH":"保持好奇，","RESPONSIBILITY.":"承担责任。","SERVICES / PROFESSIONAL ENQUIRIES":"服务 / 专业咨询","CLARITY BEFORE":"先明确问题，","COMPLEXITY.":"再处理复杂性。","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"关于 ZERO LABS / 独立设计","TRUST & TRANSPARENCY / THE ZERO STANDARD":"信任与透明 / ZERO 标准","SECURITY STARTS":"安全始于","WITH TRUST.":"信任。","CONTACT / START WITH A CLEAR QUESTION":"联系 / 从清晰的问题开始","LET’S TALK":"联系我们","PREPARE EMAIL ↗":"准备电子邮件 ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"界面翻译覆盖导航和常用页面文字；专业课程内容可能仍以英文提供。"},"ja":{"HOME":"ホーム","ACADEMY":"アカデミー","CHECKUP":"セキュリティチェック","LABS":"実践ラボ","TOOLS":"ツール","RESEARCH":"リサーチ","SERVICES":"サービス","ABOUT":"概要","SEARCH ⌕":"検索 ⌕","SEARCH":"検索","LET’S TALK ↗":"お問い合わせ ↗","MENU +":"メニュー +","CLOSE −":"閉じる −","SKIP TO CONTENT":"本文へスキップ","LANGUAGE":"言語","Choose language":"言語を選択","Back to top":"ページ上部へ","↑ TOP":"↑ トップ","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"システムで考え、意図を持って守る。","SCROLL TO EXPLORE ↓":"スクロールして詳細を見る ↓","EXPLORE THE ACADEMY ↗":"アカデミーを見る ↗","RUN A SECURITY CHECKUP":"セキュリティチェックを始める","LESS NOISE.":"ノイズを減らす。","MORE SIGNAL.":"重要な情報を増やす。","Build real understanding.":"本質的な理解を築く。","Learn by doing — safely.":"安全な環境で実践的に学ぶ。","See what to strengthen.":"強化すべき点を確認する。","EXPLORE ACADEMY ↗":"アカデミーを見る ↗","ENTER THE LABS ↗":"実践ラボへ ↗","START YOUR CHECKUP ↗":"チェックを始める ↗","THE ACADEMY / MEMBER LEARNING":"アカデミー / メンバー学習","BUILD YOUR":"育てる","SECURITY THINKING.":"セキュリティ思考。","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"プログラミング、サイバーセキュリティ、AI、クラウド、デジタルマーケティング、業務運営、デザインを含む、9つの学術部門にわたる195講座の横断的なカリキュラムです。メンバーアカウントでは保護されたレッスン、採点付き評価、デバイス間の学習進捗同期を利用できます。","195 LEARNING TRACKS":"195の学習コース","4 COMPETENCY LEVELS":"4つの習熟レベル","9 ACADEMIC DEPARTMENTS":"9つの学術部門","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195講座 · 9部門 · 1,412レッスン","MEMBER ACCESS REQUIRED":"メンバーアクセスが必要です","ACADEMY / COURSE FINDER":"アカデミー / コース検索","FIND YOUR":"見つけよう","NEXT DISCIPLINE.":"次の学習分野。","SEARCH THE CATALOGUE":"コース一覧を検索","COMPETENCY LEVEL":"習熟レベル","ALL LEVELS":"すべてのレベル","BEGINNER":"初級","INTERMEDIATE":"中級","ADVANCED":"上級","EXPERT":"エキスパート","CLEAR FILTERS":"フィルターをクリア","YOUR PROGRESS.":"学習の進捗。","YOUR NEXT MOVE.":"次のステップ。","LESSONS COMPLETED":"完了したレッスン","TRACKS IN PROGRESS":"進行中のコース","TRACKS COMPLETED":"完了したコース","LESSONS AVAILABLE":"利用可能なレッスン","OVERALL LEARNING COMPLETION":"学習全体の達成率","HOW PREMIUM ACCESS WORKS":"プレミアムアクセスの仕組み","ASSESSMENT STANDARD:":"評価基準：","FOUNDATION":"基礎","APPLICATION":"応用","OPERATIONS":"運用","ARCHITECTURE":"アーキテクチャ","ACCOUNT":"アカウント","YOUR ACCOUNT.":"あなたのアカウント。","JOIN ZERO LABS.":"ZERO LABSに参加する。","EMAIL":"メールアドレス","PASSWORD":"パスワード","SIGN IN":"ログイン","CREATE ACCOUNT":"アカウントを作成","SIGN OUT":"ログアウト","CLOSE ×":"閉じる ×","SHOW":"表示","HIDE":"非表示","MARK LESSON COMPLETE":"レッスンを完了にする","MARK AS NOT DONE":"未完了に戻す","OPEN LESSON":"レッスンを開く","DONE":"完了","SAVE PRIVATE NOTE":"個人メモを保存","☆ BOOKMARK LESSON":"☆ レッスンをブックマーク","★ BOOKMARKED":"★ ブックマーク済み","Search ZERO LABS pages and learning tracks":"ZERO LABSのページと学習コースを検索","Search learning, checkup, tools, services…":"学習、チェック、ツール、サービスを検索…","Press ESC to close · Ctrl / ⌘ + K to open":"ESCで閉じる · Ctrl / ⌘ + Kで開く","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"一致する項目がありません。「Linux」「privacy」「checkup」「web security」をお試しください。","SMALL CONTROLS.":"小さな対策。","YOUR PERSONAL CHECKLIST":"あなたの個人チェックリスト","RESET MY CHECKLIST":"チェックリストをリセット","IMPORTANT:":"重要：","THE TOOLBENCH / BROWSER-BASED UTILITIES":"ツールベンチ / ブラウザー内ユーティリティ","SMALL TOOLS.":"小さなツール。","THE RESEARCH DESK / FIELD NOTES":"リサーチデスク / フィールドノート","CURIOSITY WITH":"好奇心と","RESPONSIBILITY.":"責任を。","SERVICES / PROFESSIONAL ENQUIRIES":"サービス / 専門的なお問い合わせ","CLARITY BEFORE":"複雑さの前に","COMPLEXITY.":"明確さを。","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"ZERO LABSについて / 独立した設計","TRUST & TRANSPARENCY / THE ZERO STANDARD":"信頼と透明性 / ZERO基準","SECURITY STARTS":"セキュリティは","WITH TRUST.":"信頼から始まる。","CONTACT / START WITH A CLEAR QUESTION":"お問い合わせ / 明確な質問から始める","LET’S TALK":"お問い合わせ","PREPARE EMAIL ↗":"メールを作成 ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"翻訳はナビゲーションと一般的なページ文言を対象としています。専門コースのレッスンは英語の場合があります。"},"ar":{"HOME":"الرئيسية","ACADEMY":"الأكاديمية","CHECKUP":"فحص الأمان","LABS":"المختبرات العملية","TOOLS":"الأدوات","RESEARCH":"الأبحاث","SERVICES":"الخدمات","ABOUT":"من نحن","SEARCH ⌕":"بحث ⌕","SEARCH":"بحث","LET’S TALK ↗":"تواصل معنا ↗","MENU +":"القائمة +","CLOSE −":"إغلاق −","SKIP TO CONTENT":"انتقل إلى المحتوى","LANGUAGE":"اللغة","Choose language":"اختر اللغة","Back to top":"العودة إلى الأعلى","↑ TOP":"↑ الأعلى","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"فكّر بمنهجية، واحمِ بوعي.","SCROLL TO EXPLORE ↓":"مرّر لاستكشاف المزيد ↓","EXPLORE THE ACADEMY ↗":"استكشف الأكاديمية ↗","RUN A SECURITY CHECKUP":"ابدأ فحص الأمان","LESS NOISE.":"ضوضاء أقل.","MORE SIGNAL.":"معلومات أوضح.","Build real understanding.":"ابنِ فهماً حقيقياً.","Learn by doing — safely.":"تعلّم بالتطبيق في بيئة آمنة.","See what to strengthen.":"اكتشف ما يحتاج إلى تعزيز.","EXPLORE ACADEMY ↗":"استكشف الأكاديمية ↗","ENTER THE LABS ↗":"ادخل المختبرات ↗","START YOUR CHECKUP ↗":"ابدأ الفحص ↗","THE ACADEMY / MEMBER LEARNING":"الأكاديمية / تعلّم الأعضاء","BUILD YOUR":"طوّر","SECURITY THINKING.":"تفكيرك الأمني.","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"منهج تعلّم متعدد التخصصات يضم 195 دورة ضمن تسعة أقسام أكاديمية، تشمل البرمجة والأمن السيبراني والذكاء الاصطناعي والحوسبة السحابية والتسويق الرقمي وعمليات الأعمال والتصميم. تتيح حسابات الأعضاء الدروس المحمية والتقييمات المصححة ومزامنة التقدم بين الأجهزة.","195 LEARNING TRACKS":"195 مساراً تعليمياً","4 COMPETENCY LEVELS":"4 مستويات للكفاءة","9 ACADEMIC DEPARTMENTS":"9 أقسام أكاديمية","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195 دورة · 9 أقسام · 1,412 درساً","MEMBER ACCESS REQUIRED":"يتطلب الوصول عضوية","ACADEMY / COURSE FINDER":"الأكاديمية / البحث عن الدورات","FIND YOUR":"اكتشف","NEXT DISCIPLINE.":"مجالك التالي.","SEARCH THE CATALOGUE":"ابحث في فهرس الدورات","COMPETENCY LEVEL":"مستوى المهارة","ALL LEVELS":"كل المستويات","BEGINNER":"مبتدئ","INTERMEDIATE":"متوسط","ADVANCED":"متقدم","EXPERT":"خبير","CLEAR FILTERS":"مسح عوامل التصفية","YOUR PROGRESS.":"تقدمك.","YOUR NEXT MOVE.":"خطوتك التالية.","LESSONS COMPLETED":"الدروس المكتملة","TRACKS IN PROGRESS":"المسارات قيد التقدم","TRACKS COMPLETED":"المسارات المكتملة","LESSONS AVAILABLE":"الدروس المتاحة","OVERALL LEARNING COMPLETION":"إجمالي إنجاز التعلم","HOW PREMIUM ACCESS WORKS":"آلية الوصول المميز","ASSESSMENT STANDARD:":"معيار التقييم:","FOUNDATION":"الأساسيات","APPLICATION":"التطبيق","OPERATIONS":"العمليات","ARCHITECTURE":"الهندسة المعمارية","ACCOUNT":"الحساب","YOUR ACCOUNT.":"حسابك.","JOIN ZERO LABS.":"انضم إلى ZERO LABS.","EMAIL":"البريد الإلكتروني","PASSWORD":"كلمة المرور","SIGN IN":"تسجيل الدخول","CREATE ACCOUNT":"إنشاء حساب","SIGN OUT":"تسجيل الخروج","CLOSE ×":"إغلاق ×","SHOW":"إظهار","HIDE":"إخفاء","MARK LESSON COMPLETE":"تحديد الدرس كمكتمل","MARK AS NOT DONE":"إعادة الدرس إلى غير مكتمل","OPEN LESSON":"فتح الدرس","DONE":"مكتمل","SAVE PRIVATE NOTE":"حفظ ملاحظة خاصة","☆ BOOKMARK LESSON":"☆ حفظ الدرس في المفضلة","★ BOOKMARKED":"★ محفوظ في المفضلة","Search ZERO LABS pages and learning tracks":"ابحث في صفحات ZERO LABS والمسارات التعليمية","Search learning, checkup, tools, services…":"ابحث عن التعلم أو الفحص أو الأدوات أو الخدمات…","Press ESC to close · Ctrl / ⌘ + K to open":"اضغط ESC للإغلاق · Ctrl / ⌘ + K للفتح","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"لم يتم العثور على نتائج. جرّب Linux أو privacy أو checkup أو web security.","SMALL CONTROLS.":"إجراءات بسيطة.","YOUR PERSONAL CHECKLIST":"قائمة التحقق الشخصية","RESET MY CHECKLIST":"إعادة ضبط القائمة","IMPORTANT:":"مهم:","THE TOOLBENCH / BROWSER-BASED UTILITIES":"منصة الأدوات / أدوات داخل المتصفح","SMALL TOOLS.":"أدوات بسيطة.","THE RESEARCH DESK / FIELD NOTES":"مكتب الأبحاث / ملاحظات ميدانية","CURIOSITY WITH":"فضول","RESPONSIBILITY.":"ومسؤولية.","SERVICES / PROFESSIONAL ENQUIRIES":"الخدمات / الاستفسارات المهنية","CLARITY BEFORE":"الوضوح قبل","COMPLEXITY.":"التعقيد.","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"حول ZERO LABS / مؤسسة مستقلة","TRUST & TRANSPARENCY / THE ZERO STANDARD":"الثقة والشفافية / معيار ZERO","SECURITY STARTS":"يبدأ الأمن","WITH TRUST.":"بالثقة.","CONTACT / START WITH A CLEAR QUESTION":"التواصل / ابدأ بسؤال واضح","LET’S TALK":"لنتحدث","PREPARE EMAIL ↗":"إعداد البريد الإلكتروني ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"تشمل الترجمات عناصر التنقل والنصوص الشائعة في الموقع؛ وقد تظل دروس التخصص المتقدمة باللغة الإنجليزية."}} );
function initLanguage(){
 const picker=$('#zl-language-select');
 if(!picker)return;
 const storageKey='zl-site-language-v2',legacyStorageKey='zl-site-language-v1';
 const supported=['en','ur','ar','zh-CN','ja'];
 const textSources=new WeakMap(),attributeSources=new WeakMap();
 const skipped='SCRIPT,STYLE,TEXTAREA,CODE,PRE,KBD,SAMP,[data-no-translate]';
 let locale='en';
 try{
  const saved=localStorage.getItem(storageKey)||localStorage.getItem(legacyStorageKey)||'en';
  if(supported.includes(saved))locale=saved;
 }catch(error){}
 const translations={
  ur:ZL_URDU_TRANSLATIONS,
  ar:ZL_LANGUAGE_TRANSLATIONS.ar,
  'zh-CN':ZL_LANGUAGE_TRANSLATIONS['zh-CN'],
  ja:ZL_LANGUAGE_TRANSLATIONS.ja
 };
 const translated=value=>{
  if(locale==='en')return value;
  const key=String(value??'').trim().replace(/\s+/g,' ');
  const dictionary=translations[locale]||{};
  return dictionary[key]||value;
 };
 const translateText=node=>{
  if(!textSources.has(node))textSources.set(node,node.nodeValue);
  const source=textSources.get(node),trimmed=source.trim();
  const next=trimmed?source.replace(trimmed,translated(trimmed)):source;
  if(node.nodeValue!==next)node.nodeValue=next;
 };
 const translateAttributes=element=>{
  let originals=attributeSources.get(element);
  if(!originals){originals={};attributeSources.set(element,originals);}
  ['placeholder','aria-label','title'].forEach(name=>{
   if(!element.hasAttribute(name))return;
   if(!(name in originals))originals[name]=element.getAttribute(name);
   const next=translated(originals[name]);
   if(element.getAttribute(name)!==next)element.setAttribute(name,next);
  });
 };
 const scan=root=>{
  if(!root)return;
  if(root.nodeType===Node.TEXT_NODE){if(!root.parentElement?.closest(skipped))translateText(root);return;}
  if(root.nodeType!==Node.ELEMENT_NODE||root.matches(skipped))return;
  translateAttributes(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
   if(node.parentElement?.closest(skipped))continue;
   translateText(node);
  }
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(translateAttributes);
 };
 const apply=()=>{
  const rtl=locale==='ur'||locale==='ar';
  document.documentElement.lang=locale;
  document.documentElement.dir=rtl?'rtl':'ltr';
  document.body.dataset.locale=locale;
  picker.value=locale;
  const note=$('#zl-language-note');
  if(note)note.hidden=locale==='en';
  scan(document.body);
 };
 picker.addEventListener('change',()=>{
  locale=supported.includes(picker.value)?picker.value:'en';
  try{localStorage.setItem(storageKey,locale);}catch(error){}
  apply();
 });
 const observer=new MutationObserver(records=>{
  records.forEach(record=>{
   if(record.type==='characterData')scan(record.target);
   else record.addedNodes.forEach(scan);
  });
 });
 observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 apply();
}

function contentForPage(){
 if(page==='certificate')return certificatePage();
 if(page==='home')return homePage();
 if(page==='academy'||page==='courses')return academyPage();
 if(page==='learn')return learnPage();
 if(page==='paths')return pathsPage();
 if(page==='projects')return projectsPage();
 if(page==='resources')return resourcesPage();
 if(page==='pricing')return pricingPage();
 if(page==='course')return courseAccessGate();
 if(page==='checkup')return checkupPage();
 if(page==='labs')return labsPage();
 if(page==='tools')return toolsPage();
 if(page==='research'){const noteId=document.body.dataset.researchNote;if(noteId)return researchNoteDetailPage(noteId);return researchPage();}
 if(page==='security')return securityPage();
 if(page==='services')return servicesPage();
 if(page==='about')return aboutPage();
 if(page==='trust')return trustPage();
 if(page==='contact')return contactPage();
 return homePage();
}
function footer(){
 return '<footer class="footer"><div class="footer-grid"><div>'+brand()+'<p style="max-width:260px;margin-top:20px">Think in systems. Defend with intention.<br>Specialist security education, technical research and defensive engineering.</p></div><div><h4>EXPLORE</h4><div class="footer-links"><a href="academy.html">Course catalogue</a><a href="paths.html">Skill & career paths</a><a href="learn.html">My Learning</a><a href="projects.html">Projects</a><a href="resources.html">Resource Center</a><a href="checkup.html">Security Checkup</a><a href="labs.html">Practice Labs</a><a href="tools.html">Tools</a></div></div><div><h4>ZERO LABS</h4><div class="footer-links"><a href="pricing.html">Plans & access</a><a href="certificate.html">Certificate verification</a><a href="services.html">Services</a><a href="about.html">About the initiative</a><a href="trust.html">Trust Center</a><a href="trust.html#privacy-policy">Privacy Policy</a><a href="trust.html#terms-of-use">Terms of Use</a><a href="trust.html#responsible-disclosure">Responsible Disclosure</a><a href="contact.html">Contact</a></div></div><div><h4>DIRECT CONTACT</h4><div class="footer-contact"><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></div><p>FOUNDED BY<br><strong>M. YOUSAF ZIA</strong></p></div></div><div class="footer-bottom"><span>© '+new Date().getFullYear()+' ZERO LABS</span><span>195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS</span><span>SECURE. RESEARCH. INNOVATE.</span><span>BUILT WITH INTENTION.</span></div></footer>';
}
function initTheme(){
 const toggle=$('#zl-theme-toggle');
 const meta=document.querySelector('meta[name="theme-color"]');
 const media=typeof window.matchMedia==='function'?window.matchMedia('(prefers-color-scheme: dark)'):null;
 let mode=store.get('zl-theme-preference','system');
 if(!['system','light','dark'].includes(mode))mode='system';
 const activeTheme=()=>mode==='system'?(media&&media.matches?'dark':'light'):mode;
 function apply(){
  const active=activeTheme(),dark=active==='dark';
  document.documentElement.dataset.theme=active;
  document.body.dataset.theme=active;
  document.documentElement.style.colorScheme=active;
  if(meta)meta.content=dark?'#0B1220':'#172B49';
  if(toggle){
   toggle.innerHTML=dark?'<span aria-hidden="true">☀</span><span class="zl-theme-label">LIGHT</span>':'<span aria-hidden="true">◐</span><span class="zl-theme-label">DARK</span>';
   toggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
   toggle.setAttribute('aria-pressed',String(dark));
   toggle.title=dark?'Switch to light theme':'Switch to dark theme';
  }
 }
 toggle?.addEventListener('click',()=>{
  mode=activeTheme()==='dark'?'light':'dark';
  store.set('zl-theme-preference',mode);
  apply();
 });
 if(media){
  const onSystemChange=()=>{if(mode==='system')apply();};
  if(typeof media.addEventListener==='function')media.addEventListener('change',onSystemChange);
  else if(typeof media.addListener==='function')media.addListener(onSystemChange);
 }
 apply();
}
function shell(){
 const navHTML=nav.map(item=>'<details class="nav-group" '+(item.active.includes(page)?'data-active="true"':'')+'><summary><span>'+item.label+'</span><span class="nav-chevron" aria-hidden="true">⌄</span></summary><div class="nav-mega">'+item.items.map(entry=>'<a href="'+entry[1]+'"><strong>'+entry[0]+'</strong><small>'+entry[2]+'</small></a>').join('')+'</div></details>').join('');
 $('#app').innerHTML='<a class="skip-link" href="#main-content">SKIP TO CONTENT</a><div class="topline"></div><header class="site-header site-header--institutional">'+brand()+'<nav class="nav" id="primary-nav" aria-label="Primary navigation">'+navHTML+'</nav><div class="header-actions"><div id="zl-controls"><button class="zl-control zl-theme-toggle" id="zl-theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false"><span aria-hidden="true">◐</span><span class="zl-theme-label">DARK</span></button><button class="zl-control" id="zl-search-open" type="button" aria-label="Search ZERO LABS (Control or Command plus K)"><span class="zl-search-label">SEARCH</span><span aria-hidden="true">⌕</span></button></div><label class="zl-language-control" for="zl-language-select"><span>LANGUAGE</span><select id="zl-language-select" aria-label="Choose language"><option value="en">English</option><option value="ur">اردو</option><option value="ar">العربية</option><option value="zh-CN">中文（简体）</option><option value="ja">日本語</option></select></label><a class="nav-cta" href="learn.html">MY LEARNING ↗</a><button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">MENU +</button></div></header><p id="zl-language-note" class="zl-language-note" hidden>Interface translations cover navigation and common page text; specialist course lessons may remain in English.</p><main class="wrap" id="main-content">'+contentForPage()+'</main>'+footer();
}
function updateCheckup(){
 const selected=$$('[data-check]:checked').map(x=>x.dataset.check);
 const total=8,pct=Math.round(selected.length/total*100);
 $('#check-count').textContent=selected.length+' / '+total;
 $('#check-progress').style.width=pct+'%';
 $('#check-progress-label').textContent=pct+'% REVIEWED';
 $('#check-summary').textContent=selected.length===total?'You marked every safeguard as in place. Keep reviewing them periodically; this is still a self-check, not a verified security rating.':selected.length===0?'Start by reviewing the safeguards. Mark each item that is already in place.':selected.length+' safeguards marked as present. Your unmarked items are a practical starting point.';
 $$('[data-check-row]').forEach(row=>row.classList.toggle('done',selected.includes(row.dataset.checkRow)));
 const next=$$('[data-check-row]').find(row=>!selected.includes(row.dataset.checkRow));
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
function initSecureCourse(lessons,quiz,userId,initialDone,lastAttempt){
 let done=new Set(initialDone),savingProgress=false;
 const courseId=courses.find(x=>x.url===location.pathname.split('/').pop())?.id;
 const total=lessons.length;
 function renderProgress(){
  const pct=Math.round(done.size/total*100);
  const label=$('#course-progress-count'),fill=$('#course-progress-fill'),pc=$('#course-progress-pct'),track=fill?.parentElement,status=$('#course-progress-status');
  if(label)label.textContent=done.size+' OF '+total+' LESSONS COMPLETE';
  if(fill)fill.style.width=pct+'%';
  if(pc)pc.textContent=pct+'%';
  if(track)track.setAttribute('aria-valuenow',String(pct));
  if(status)status.textContent=pct===100?'TRACK COMPLETE — your progress is saved to your member account.':'Your progress is saved to your signed-in account and follows you across devices.';
 }
 $$('[data-lesson]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled||savingProgress)return;
  const lessonId=button.dataset.lesson,next=new Set(done);
  if(next.has(lessonId))next.delete(lessonId);else next.add(lessonId);
  const saveVersion=academyLoadVersion;
  savingProgress=true;
  $$('[data-lesson]').forEach(control=>control.disabled=true);
  const status=$('#course-progress-status');
  if(status)status.textContent='Saving your progress securely…';
  let saveResult;
  try{saveResult=await academySupabaseClient.from('academy_progress').upsert({user_id:userId,course_id:courseId,completed_lessons:Array.from(next)},{onConflict:'user_id,course_id'});}
  catch(error){saveResult={error};}
  if(saveVersion!==academyLoadVersion)return;
  savingProgress=false;
  $$('[data-lesson]').forEach(control=>control.disabled=false);
  if(saveResult?.error){if(status)status.textContent='Progress could not be saved. Check your connection and try again.';return;}
  done=next;
  const isDone=done.has(lessonId);
  button.setAttribute('aria-pressed',String(isDone));
  button.textContent=isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE';
  button.classList.toggle('button-outline',isDone);
  const details=button.closest('details');
  if(details){const tag=$('.pill',details);if(tag)tag.textContent=isDone?'DONE':'OPEN LESSON';const eyebrow=$('.eyebrow',details.querySelector('summary'));if(eyebrow)eyebrow.textContent=eyebrow.textContent.replace(/\/ (COMPLETED|IN THIS TRACK)$/,'/ '+(isDone?'COMPLETED':'IN THIS TRACK'));}
  academyProgressCache[courseId]=Array.from(done);
  renderProgress();
  const certificatePanel=$('[data-certificate-panel]');
  if(certificatePanel&&lastAttempt?.passed===true)certificatePanel.hidden=done.size!==total;
 }));
 const quizBox=$('[data-quiz]');
 if(quizBox){
  const answers=new Map(),submit=$('#academy-quiz-submit'),retake=$('#academy-quiz-retake'),progress=$('#assessment-progress'),resultBox=$('#assessment-result');
  let submitting=false,graded=false;
  function updateAssessment(){
   if(progress)progress.textContent=answers.size+' / '+quiz.length+' ANSWERED';
   if(submit)submit.disabled=submitting||graded||answers.size!==quiz.length;
  }
  $$('[data-quiz-choice]',quizBox).forEach(button=>button.addEventListener('click',()=>{
   if(submitting||graded)return;
   const questionId=button.dataset.questionId,choice=Number(button.dataset.quizChoice);
   answers.set(questionId,choice);
   const question=$('[data-assessment-question="'+questionId+'"]',quizBox);
   $$('[data-quiz-choice]',question).forEach(option=>{
    const selected=option===button;
    option.setAttribute('aria-pressed',String(selected));
    option.classList.toggle('is-selected',selected);
   });
   updateAssessment();
  }));
  submit?.addEventListener('click',async()=>{
   if(submitting||graded||answers.size!==quiz.length)return;
   submitting=true;updateAssessment();
   if(resultBox)resultBox.textContent='Submitting and grading your assessment securely…';
   const payload=Array.from(answers.entries()).map(([question_id,choice])=>({question_id,choice}));
   let response;
   try{response=await academySupabaseClient.rpc('submit_academy_quiz',{p_course_id:courseId,p_answers:payload});}
   catch(error){response={error};}
   submitting=false;
   if(response?.error){
    if(resultBox)resultBox.textContent='Your assessment could not be submitted. Check your connection and try again.';
    updateAssessment();return;
   }
   const gradedResult=Array.isArray(response.data)?response.data[0]:response.data;
   if(!gradedResult||!Array.isArray(gradedResult.feedback)){
    if(resultBox)resultBox.textContent='The assessment response was incomplete. Refresh the page to check the latest result.';
    updateAssessment();return;
   }
   graded=true;
   if(resultBox)resultBox.textContent=(gradedResult.passed?'PASSED — ':'NOT YET PASSED — ')+gradedResult.score+'/'+gradedResult.total+' correct ('+gradedResult.percentage+'%). Required score: '+gradedResult.pass_mark+'%.';
   gradedResult.feedback.forEach(item=>{
    const q=quiz.find(x=>x.question_id===item.question_id);
    const node=$$('[data-explanation-for]',quizBox).find(x=>x.dataset.explanationFor===item.question_id);
    if(node){
     const answer=q?.options?.[item.correct_index]||'Review the explanation';
     node.textContent=(item.correct?'CORRECT. ':'REVIEW. ')+'Best answer: '+answer+'. '+item.explanation;
     node.hidden=false;
     node.classList.toggle('is-correct',item.correct);
    }
   });
   $$('[data-quiz-choice]',quizBox).forEach(button=>{button.disabled=true;});
   if(submit)submit.disabled=true;
   if(retake)retake.hidden=false;
   const certificatePanel=$('[data-certificate-panel]');
   if(certificatePanel)certificatePanel.hidden=!(gradedResult.passed===true&&done.size===total);
   const last=$('[data-last-attempt]',quizBox);
   if(last)last.textContent='LATEST RESULT / '+gradedResult.score+'/'+gradedResult.total+' · '+(gradedResult.passed?'PASSED':'NOT YET PASSED');
  });
  retake?.addEventListener('click',()=>{
   answers.clear();graded=false;submitting=false;
   $$('[data-quiz-choice]',quizBox).forEach(button=>{button.disabled=false;button.setAttribute('aria-pressed','false');button.classList.remove('is-selected');});
   $$('[data-explanation-for]',quizBox).forEach(node=>{node.hidden=true;node.textContent='';node.classList.remove('is-correct');});
   if(resultBox)resultBox.textContent='';
   if(retake)retake.hidden=true;
   updateAssessment();
  });
  updateAssessment();
 }
 const certificatePanel=$('[data-certificate-panel]');
 if(certificatePanel){
  certificatePanel.hidden=!(done.size===total&&lastAttempt?.passed===true);
  const issueButton=$('[data-issue-certificate]',certificatePanel);
  issueButton?.addEventListener('click',async()=>{
   if(issueButton.disabled)return;
   issueButton.disabled=true;
   const status=$('[data-certificate-status]',certificatePanel);
   if(status)status.textContent='Checking your completion record securely…';
   let response;
   try{response=await academySupabaseClient.rpc('issue_academy_certificate',{p_course_id:courseId});}
   catch(error){response={error};}
   if(response?.error){
    issueButton.disabled=false;
    if(status)status.textContent='Certificate could not be issued. Confirm every lesson is complete and the latest assessment is passed.';
    return;
   }
   const record=Array.isArray(response.data)?response.data[0]:response.data;
   if(!record?.verification_code){
    issueButton.disabled=false;
    if(status)status.textContent='The certificate response was incomplete. Please retry.';
    return;
   }
   issueButton.textContent='CERTIFICATE ISSUED';
   if(status){
    status.textContent='Verification code: '+record.verification_code+' — ';
    const linkNode=document.createElement('a');
    linkNode.href='certificate.html?code='+encodeURIComponent(record.verification_code);
    linkNode.textContent='OPEN VERIFICATION RECORD ↗';
    status.appendChild(linkNode);
   }
  });
 }
 renderProgress();
 initCourseStudyTools(courseId,userId);
}
async function initCourseStudyTools(courseId,userId){
 let notesResult,bookmarksResult;
 try {
  [notesResult,bookmarksResult]=await Promise.all([
   academySupabaseClient.from('academy_notes').select('lesson_id,note').eq('user_id',userId).eq('course_id',courseId),
   academySupabaseClient.from('academy_bookmarks').select('lesson_id').eq('user_id',userId).eq('course_id',courseId)
  ]);
 } catch (_error) {
  $$('[data-study-status]').forEach(node=>node.textContent='Study tools are temporarily unavailable. Your lesson content is unaffected.');
  return;
 }
 if(notesResult.error||bookmarksResult.error){
  $$('[data-study-status]').forEach(node=>node.textContent='Study tools are temporarily unavailable. Your lesson content is unaffected.');
  return;
 }
 const notes=new Map((notesResult.data||[]).map(row=>[row.lesson_id,row.note]));
 const bookmarks=new Set((bookmarksResult.data||[]).map(row=>row.lesson_id));
 $$('[data-study-note]').forEach(input=>{input.value=notes.get(input.dataset.studyNote)||'';});
 $$('[data-study-bookmark]').forEach(button=>{
  const saved=bookmarks.has(button.dataset.studyBookmark);
  button.setAttribute('aria-pressed',String(saved));
  button.textContent=saved?'★ BOOKMARKED':'☆ BOOKMARK LESSON';
  button.classList.toggle('is-saved',saved);
 });
 $$('[data-study-save]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled)return;
  const lessonId=button.dataset.studySave,tools=button.closest('[data-study-tools]');
  const input=$('[data-study-note]',tools),status=$('[data-study-status]',tools),note=input?.value||'';
  if(note.length>5000){if(status)status.textContent='Notes must be 5,000 characters or fewer.';return;}
  button.disabled=true;if(status)status.textContent='Saving your private note…';
  let response;
  try{
   if(note.trim())response=await academySupabaseClient.from('academy_notes').upsert({
    user_id:userId,course_id:courseId,lesson_id:lessonId,note,updated_at:new Date().toISOString()
   },{onConflict:'user_id,course_id,lesson_id'});
   else response=await academySupabaseClient.from('academy_notes').delete()
    .eq('user_id',userId).eq('course_id',courseId).eq('lesson_id',lessonId);
  }catch(error){response={error};}
  button.disabled=false;
  if(response?.error){if(status)status.textContent='Your note was not saved. Check the connection and retry.';return;}
  if(status)status.textContent=note.trim()?'PRIVATE NOTE SAVED':'EMPTY NOTE REMOVED';
 }));
 $$('[data-study-bookmark]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled)return;
  const lessonId=button.dataset.studyBookmark,tools=button.closest('[data-study-tools]'),status=$('[data-study-status]',tools);
  const saved=button.getAttribute('aria-pressed')==='true';
  button.disabled=true;let response;
  try{
   response=saved
    ?await academySupabaseClient.from('academy_bookmarks').delete().eq('user_id',userId).eq('course_id',courseId).eq('lesson_id',lessonId)
    :await academySupabaseClient.from('academy_bookmarks').insert({user_id:userId,course_id:courseId,lesson_id:lessonId});
  }catch(error){response={error};}
  button.disabled=false;
  if(response?.error){if(status)status.textContent='Bookmark could not be updated. Please retry.';return;}
  const next=!saved;
  button.setAttribute('aria-pressed',String(next));
  button.textContent=next?'★ BOOKMARKED':'☆ BOOKMARK LESSON';
  button.classList.toggle('is-saved',next);
  if(status)status.textContent=next?'LESSON BOOKMARKED':'BOOKMARK REMOVED';
 }));
}
function applyAcademyProgressToCards(){
 courses.forEach(c=>{
  const unlocked=!c.isPremium||academyUnlockedCourses.includes(c.id);
  const done=unlocked&&Array.isArray(academyProgressCache[c.id])?academyProgressCache[c.id]:[];
  const count=done.length,pct=Math.round(count/c.lessonCount*100);
  const card=$('[data-course-card="'+c.id+'"]');
  const premiumMeta=$('[data-premium-meta="'+c.id+'"]');
  const progressArea=$('[data-course-progress-area="'+c.id+'"]');
  const cta=$('[data-course-cta="'+c.id+'"]');
  if(card&&c.isPremium)card.classList.toggle('is-unlocked',unlocked);
  if(premiumMeta)premiumMeta.hidden=unlocked;
  const adminMeta=$('[data-premium-admin="'+c.id+'"]');
  if(adminMeta)adminMeta.hidden=!(academyIsAdmin&&c.isPremium&&unlocked);
  if(progressArea)progressArea.hidden=!unlocked;
  if(cta)cta.textContent=c.isPremium&&academyIsAdmin&&unlocked?'OPEN MASTERCLASS ↗':c.isPremium&&!unlocked?'VIEW MASTERCLASS & ENROL ↗':pct===100?'REVISIT TRACK':'OPEN LEARNING PATH ↗';
  const fill=$('[data-course-progress-fill="'+c.id+'"]'),label=$('[data-course-progress-count="'+c.id+'"]'),percent=$('[data-course-progress-pct="'+c.id+'"]');
  if(fill){fill.style.width=pct+'%';const track=fill.parentElement;if(track)track.setAttribute('aria-valuenow',String(pct));}
  if(label)label.textContent=count+'/'+c.lessonCount+' LESSONS COMPLETE';
  if(percent)percent.textContent=pct+'%';
 });
 updateAcademyOverview();
}
async function refreshAcademyProgress(session,requestVersion){
 academyProgressCache={};academyUnlockedCourses=[];academyIsAdmin=false;academyMemberActive=false;academyRecentAttempts=[];academyMemberInfo=null;
 applyAcademyProgressToCards();
 const [progressResult,entitlementResult,profileResult,attemptResult]=await Promise.all([
  academySupabaseClient.from('academy_progress').select('course_id,completed_lessons').eq('user_id',session.user.id),
  academySupabaseClient.rpc('list_my_academy_entitlements'),
  academySupabaseClient.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle(),
  (page==='academy'||page==='learn')?academySupabaseClient.from('academy_quiz_attempts').select('course_id,score,total_questions,passed,submitted_at').eq('user_id',session.user.id).order('submitted_at',{ascending:false}).limit(5):Promise.resolve({data:[],error:null})
 ]);
 if(progressResult.error||entitlementResult.error||requestVersion!==academyLoadVersion){
  const message=$('#academy-overview-message');
  if(message)message.textContent='Your account learning data could not be refreshed. Please reload the Academy or contact support.';
  return;
 }
 const next={};
 (progressResult.data||[]).forEach(row=>{next[row.course_id]=Array.isArray(row.completed_lessons)?row.completed_lessons:[];});
 if(requestVersion!==academyLoadVersion)return;
 academyProgressCache=next;
 academyMemberInfo={
  displayName:typeof profileResult?.data?.display_name==='string'?profileResult.data.display_name.trim():'',
  email:typeof session.user.email==='string'?session.user.email:'',
  createdAt:typeof session.user.created_at==='string'?session.user.created_at:''
 };
 academyIsAdmin=profileResult?.data?.role==='admin';
 academyUnlockedCourses=academyIsAdmin?courses.filter(c=>c.isPremium).map(c=>c.id):(Array.isArray(entitlementResult.data)?entitlementResult.data:[]);
 academyMemberActive=page==='academy'||page==='learn';
 academyRecentAttempts=(page==='academy'||page==='learn')?(attemptResult?.error?null:(Array.isArray(attemptResult?.data)?attemptResult.data:[])):[];
 applyAcademyProgressToCards();
 if(page==='learn')refreshLearnHub();
}
function secureCourseLoadError(errors){
 const main=$('#main-content');
 if(!main)return;
 const codes=(errors||[]).map(error=>error?.code||'');
 const schemaMissing=codes.some(code=>['42P01','PGRST205','PGRST204','ACADEMY_CONTENT_NOT_SEEDED'].includes(code));
 main.innerHTML=schemaMissing?courseSetupPage():courseLoadErrorPage();
 $('#zl-course-retry')?.addEventListener('click',async()=>{
  const retry=$('#zl-course-retry');
  if(retry){retry.disabled=true;retry.textContent='RECONNECTING…';}
  const {data:{session}}=await academySupabaseClient.auth.getSession();
  if(session?.user)await loadSecureCourse(session);
  else window.location.reload();
 });
}
async function loadSecureCourse(session,requestVersion){
 const request=requestVersion??++academyLoadVersion;
 const filename=location.pathname.split('/').pop();
 const course=courses.find(x=>x.url===filename);
 if(!course){secureCourseLoadError([{code:'COURSE_ROUTE_MISSING'}]);return;}
 const main=$('#main-content');
 if(main)main.innerHTML=courseLoadingPage();
 const accessResult=await academySupabaseClient.rpc('get_academy_course_access',{p_course_id:course.id});
 if(request!==academyLoadVersion)return;
 if(accessResult.error){secureCourseLoadError([accessResult.error]);return;}
 if(accessResult.data!==true){
  const statusResult=await academySupabaseClient.rpc('get_my_academy_purchase_status',{p_course_id:course.id});
  if(request!==academyLoadVersion)return;
  if(statusResult.error){secureCourseLoadError([statusResult.error]);return;}
  if(main){main.innerHTML=premiumCoursePage(course,statusResult.data);initPremiumCoursePurchase(course,statusResult.data);}
  return;
 }
 const [lessonResult,questionResult,progressResult,attemptResult]=await Promise.all([
  academySupabaseClient.from('academy_lessons').select('lesson_id,lesson_order,title,content,practice').eq('course_id',course.id).order('lesson_order',{ascending:true}),
  academySupabaseClient.from('academy_quiz_questions').select('question_id,question_order,question,options').eq('course_id',course.id).order('question_order',{ascending:true}),
  academySupabaseClient.from('academy_progress').select('completed_lessons').eq('user_id',session.user.id).eq('course_id',course.id).maybeSingle(),
  academySupabaseClient.from('academy_quiz_attempts').select('score,total_questions,passed,submitted_at').eq('user_id',session.user.id).eq('course_id',course.id).order('submitted_at',{ascending:false}).limit(1).maybeSingle()
 ]);
 if(request!==academyLoadVersion)return;
 const errors=[lessonResult.error,questionResult.error,progressResult.error,attemptResult.error].filter(Boolean);
 if(errors.length){secureCourseLoadError(errors);return;}
 const validQuestions=Array.isArray(questionResult.data)&&questionResult.data.length>=5&&questionResult.data.every(q=>q.question_id&&typeof q.question==='string'&&Array.isArray(q.options)&&q.options.length>=2);
 if(!lessonResult.data?.length||!validQuestions||lessonResult.data.length!==course.lessonCount){
  secureCourseLoadError([{code:'ACADEMY_CONTENT_NOT_SEEDED'}]);return;
 }
 const validIds=new Set(lessonResult.data.map(x=>x.lesson_id));
 const done=[...new Set((Array.isArray(progressResult.data?.completed_lessons)?progressResult.data.completed_lessons:[]).filter(id=>validIds.has(id)))];
 academyProgressCache[course.id]=done;
 if(main){main.innerHTML=coursePage(course,lessonResult.data,questionResult.data,done,attemptResult.data);initSecureCourse(lessonResult.data,questionResult.data,session.user.id,done,attemptResult.data);initPremiumCourseDownload(course,lessonResult.data);}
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
  const form=$('#contact-form');
  if(!form.checkValidity()){form.reportValidity();return;}
  const name=$('#contact-name').value.trim(),type=$('#contact-type').value,subject=$('#contact-subject').value.trim()||type,message=$('#contact-message').value.trim();
  if(message.length<20){$('#contact-feedback').textContent='Please enter at least 20 characters so the email draft has enough context.';$('#contact-message').focus();return;}
  const body=['Name / organization: '+(name||'Not provided'),'Enquiry type: '+type,'','Message:',message,'','Sent from the ZERO LABS website.'].join('\n');
  const href='mailto:zerolabs.sec@gmail.com?cc=myousaf4qwer@gmail.com&subject='+encodeURIComponent('[ZERO LABS] '+subject)+'&body='+encodeURIComponent(body);
  $('#contact-feedback').textContent='Your email application should open with a draft. Review it before sending.';
  window.location.href=href;
 });
}
function initSearch(){
 const box=document.createElement('div');
 box.id='zl-search-panel';
 box.innerHTML='<div id="zl-search-box" role="dialog" aria-modal="true" aria-labelledby="zl-search-title"><div class="zl-search-head"><div class="eyebrow" id="zl-search-title">ZERO LABS / QUICK SEARCH</div><button id="zl-search-close" type="button" aria-label="Close search">CLOSE ×</button></div><input id="zl-search-input" type="search" aria-label="Search ZERO LABS pages and learning tracks" placeholder="Search learning, checkup, tools, services…" autocomplete="off"><div id="zl-search-results" aria-live="polite"></div><p class="form-note">Press ESC to close · Ctrl / ⌘ + K to open</p></div>';
 document.body.appendChild(box);
 const input=$('#zl-search-input',box),results=$('#zl-search-results',box),closeButton=$('#zl-search-close',box);
 let previous=null;
 function render(value){
  const query=String(value||'').trim().toLowerCase();
  if(query.length<2){
   results.innerHTML='<div class="zl-search-empty"><p>TYPE AT LEAST TWO CHARACTERS TO SEARCH THE SITE AND ALL COURSE TRACKS.</p><div class="zl-search-shortcuts"><a href="academy.html"><strong>ACADEMY</strong><span>Cross-disciplinary learning paths</span></a><a href="labs.html"><strong>PRACTICE LABS</strong><span>Safe browser exercises</span></a><a href="checkup.html"><strong>SECURITY CHECKUP</strong><span>Private personal checklist</span></a></div></div>';
   return;
  }
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.level+' '+course.time]));
  const matches=searchable.filter(x=>(x[0]+' '+x[2]).toLowerCase().includes(query));
  const visible=matches.slice(0,12);
  results.innerHTML=visible.length?visible.map(x=>'<a href="'+x[1]+'"><strong>'+x[0]+'</strong><br><span class="muted">'+x[2]+'</span></a>').join('')+(matches.length>visible.length?'<div class="zl-search-more">SHOWING 12 OF '+matches.length+' MATCHES. REFINE YOUR SEARCH TO NARROW THE RESULTS.</div>':''):'<div class="empty-state">No match found. Try “Linux”, “privacy”, “checkup” or “web security”.</div>';
 }
 function open(){previous=document.activeElement;box.classList.add('open');render(input.value);input.focus();}
 function close(){box.classList.remove('open');if(previous&&typeof previous.focus==='function')previous.focus();}
 $('#zl-search-open').addEventListener('click',open);
 closeButton.addEventListener('click',close);
 input.addEventListener('input',()=>render(input.value));
 box.addEventListener('click',e=>{if(e.target===box)close();});
 box.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||!box.classList.contains('open'))return;
  const focusable=Array.from(box.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]'));
  if(!focusable.length)return;
  const first=focusable[0],last=focusable[focusable.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 });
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
 navEl.addEventListener('click',e=>{if(e.target.closest('a')){navEl.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='MENU +';navEl.querySelectorAll('details').forEach(group=>group.open=false);}});
 const progress=document.createElement('div');progress.id='zl-progress';document.body.appendChild(progress);
 const top=document.createElement('button');top.id='zl-top';top.type='button';top.textContent='↑ TOP';top.setAttribute('aria-label','Back to top');document.body.appendChild(top);
 top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
 function scroll(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?window.scrollY/max*100:0)+'%';
  top.classList.toggle('visible',window.scrollY>480);
 }
 window.addEventListener('scroll',scroll,{passive:true});scroll();
 $$('.reveal').forEach(x=>x.classList.add('in-view'));

}
shell();initLanguage();initGlobal();initSearch();initTheme();
if(page==='academy')initAcademyCatalogue();
if(page==='learn')initLearnHub();
if(page==='paths')initLearningPaths();
if(page==='projects')initProjectsPage();
if(page==='research')initResearchLibrary();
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
const ZL_SITE_URL = 'https://myousaf4qwer-svg.github.io/zero-labs/';
function zlLoadSupabase(){
 return new Promise((resolve,reject)=>{
  if(window.supabase?.createClient){resolve(window.supabase);return;}
  const script=document.createElement('script');
  script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.min.js';
  script.async=true;
  script.referrerPolicy='no-referrer';
  script.onload=()=>window.supabase?.createClient?resolve(window.supabase):reject(new Error('Supabase SDK did not load.'));
  script.onerror=()=>reject(new Error('Could not load the authentication library. Check your internet connection.'));
  document.head.appendChild(script);
 });
}
function initZeroLabsAccounts(){
 const header=$('.header-actions');
 if(!header)return;
 const authButton=document.createElement('button');
 authButton.type='button';authButton.className='zl-control';authButton.id='zl-account-open';authButton.textContent='CONNECTING…';authButton.disabled=true;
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
 #zl-account-card button{min-height:43px;padding:11px 15px;border:1px solid #172b49;background:#172b49;color:white;font:10px monospace;letter-spacing:.05em;cursor:pointer}
 #zl-account-card button.secondary{background:transparent;color:#172b49}
 #zl-account-card button:disabled{opacity:.55;cursor:wait}
 .zl-auth-tabs,.zl-auth-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:17px}
 #zl-account-card .zl-google-auth{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;margin-top:14px;background:#fff;color:#172033;border:1px solid #cbd2dc;font:600 11px system-ui;letter-spacing:.04em;transition:border-color .2s,transform .2s}
 #zl-account-card .zl-google-auth:hover{border-color:#172b49;transform:translateY(-1px)}
 #zl-account-card .zl-google-auth:disabled{opacity:.55;cursor:wait;transform:none}
 #zl-account-card .zl-google-g{font:700 19px Arial,sans-serif;color:#4285f4}
 #zl-auth-feedback{min-height:24px;margin-top:13px;font:11px/1.7 monospace;color:#172b49;overflow-wrap:anywhere}
 #zl-auth-feedback[data-state="error"]{color:#a12e35}
 #zl-auth-feedback[data-state="success"]{color:#276b48}
 #zl-auth-help{margin-top:10px;padding:13px 14px;border-left:3px solid #c49a35;background:#fff8e6;color:#594a25;font:11px/1.7 monospace}
 #zl-auth-help a{display:inline-block;margin-top:7px;color:#172b49;font-weight:700;text-decoration:underline;text-underline-offset:3px}
 #zl-auth-resend{font-size:10px!important}
 #zl-auth-close{float:right;background:transparent!important;color:#171a20!important;border-color:#c9cece!important}
 #zl-admin-area{margin-top:22px;border-top:1px solid #d5d8d5;padding-top:18px}
 #zl-admin-events{display:grid;gap:8px;margin-top:12px}
 #zl-admin-purchases{margin-top:24px;padding-top:18px;border-top:1px solid #d5d8d5}
 #zl-admin-purchase-list{display:grid;gap:10px;margin-top:12px}
 .zl-purchase-row{padding:13px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-purchase-row strong{display:block;color:#172b49}
 .zl-purchase-row input{margin-top:8px}
 .zl-purchase-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
 .zl-purchase-row .zl-reject{background:transparent;color:#a13636;border-color:#c77b7b}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#172b49}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="zl-auth-brand"><span class="brand-mark" aria-hidden="true">Z</span><div><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><div class="zl-auth-label">MEMBER IDENTITY</div></div></div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><div class="zl-password-field"><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" required placeholder="At least 8 characters"><button type="button" class="secondary" id="zl-auth-toggle-password" aria-label="Show password" aria-pressed="false">SHOW</button></div></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login" aria-pressed="true">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup" aria-pressed="false">CREATE ACCOUNT</button></div><button type="button" class="zl-google-auth" id="zl-auth-google"><span aria-hidden="true" class="zl-google-g">G</span><span>CONTINUE WITH GOOGLE</span></button><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div class="zl-auth-actions" id="zl-auth-recovery-wrap"><button type="button" class="secondary" id="zl-auth-forgot">FORGOT PASSWORD?</button></div><div id="zl-auth-feedback" data-state="info" role="status" aria-live="polite"></div><div id="zl-auth-help" hidden><span id="zl-auth-help-text"></span><br><a id="zl-auth-help-link" href="https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers" target="_blank" rel="noopener noreferrer">OPEN SUPABASE AUTH SETTINGS ↗</a></div><div class="zl-auth-actions"><button type="button" class="secondary" id="zl-auth-resend" hidden>RESEND CONFIRMATION EMAIL</button></div><div id="zl-admin-area" hidden><div id=\"zl-admin-dashboard\"><div class=\"eyebrow\">FOUNDER CONSOLE / PLATFORM OVERVIEW</div><h3>ACADEMY PERFORMANCE</h3><button type=\"button\" class=\"secondary\" id=\"zl-refresh-dashboard\">REFRESH OVERVIEW</button><div id=\"zl-admin-metrics\" class=\"zl-admin-metrics\"><div class=\"zl-event\">Loading aggregate platform metrics…</div></div></div><div class="eyebrow">FOUNDER CONSOLE / OPERATIONS</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div><div id="zl-admin-purchases"><div class="eyebrow">PREMIUM ACADEMY / ENROLMENT REVIEW</div><h3>PAYMENT VERIFICATION QUEUE</h3><p>Verify payment outside this website before granting access. The approval action records your verified reference and unlocks only that member and course.</p><button type="button" class="secondary" id="zl-refresh-purchases">REFRESH PURCHASE REQUESTS</button><div id="zl-admin-purchase-list"></div></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=(msg,state='info')=>{$id('zl-auth-feedback').textContent=msg;$id('zl-auth-feedback').dataset.state=state;};
 let client=null,mode='login',busy=false,previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;panel.classList.add('open');const target=$id('zl-auth-fields').hidden?$id('zl-auth-close'):$id('zl-auth-email');target.focus();if(!client)feedback('Connecting to the secure account service…');};
 const close=()=>{panel.classList.remove('open');if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();};
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('open'))return;
  if(e.key==='Escape'){close();return;}
  if(e.key==='Tab'){
   const focusables=Array.from(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(el=>!el.hidden&&el.getAttribute('aria-hidden')!=='true'&&el.getClientRects().length>0);
   if(!focusables.length)return;
   const first=focusables[0],last=focusables[focusables.length-1];
   const focusIndex=focusables.indexOf(document.activeElement);
   if(e.shiftKey&&focusIndex<=0){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&(focusIndex===focusables.length-1||focusIndex<0)){e.preventDefault();first.focus();}
  }
 });
 function setMode(next){
  mode=next;
  const recovery=next==='recovery';
  $id('zl-account-title').textContent=recovery?'RESET YOUR PASSWORD.':next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=recovery?'Choose a new password for your ZERO LABS member account.':next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-fields').hidden=false;
  $id('zl-auth-tabs').hidden=recovery;
  $id('zl-auth-google').hidden=recovery;
  $id('zl-auth-submit-wrap').hidden=false;
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-name').required=next==='signup';
  $id('zl-auth-email').readOnly=recovery;
  $id('zl-auth-login').setAttribute('aria-pressed',String(next==='login'));
  $id('zl-auth-signup').setAttribute('aria-pressed',String(next==='signup'));
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-password').type='password';
  $id('zl-auth-toggle-password').textContent='SHOW';
  $id('zl-auth-toggle-password').setAttribute('aria-pressed','false');
  $id('zl-auth-toggle-password').setAttribute('aria-label','Show password');
  $id('zl-auth-submit').textContent=recovery?'UPDATE PASSWORD':next==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';
  $id('zl-auth-forgot').hidden=next!=='login';
  $id('zl-auth-help').hidden=true;
  $id('zl-auth-resend').hidden=true;
  $id('zl-signed-in-actions').hidden=true;
  feedback('');
 }
 function openPasswordRecovery(session){
  setMode('recovery');
  $id('zl-auth-email').value=session?.user?.email||$id('zl-auth-email').value;
  $id('zl-auth-password').value='';
  $id('zl-account-panel').classList.add('open');
  authButton.textContent='RESET PASSWORD';
  feedback('Reset link accepted. Choose a new password of at least 8 characters.','info');
  $id('zl-auth-password').focus();
 }
 function bindCourseGate(){
  const signIn=$('#zl-course-signin'),signUp=$('#zl-course-signup');
  if(signIn)signIn.addEventListener('click',()=>{setMode('login');open();});
  if(signUp)signUp.addEventListener('click',()=>{setMode('signup');open();});
 }
 $id('zl-auth-login').addEventListener('click',()=>setMode('login'));
 $id('zl-auth-signup').addEventListener('click',()=>setMode('signup'));
 $id('zl-auth-toggle-password').addEventListener('click',()=>{const input=$id('zl-auth-password'),show=input.type==='password';input.type=show?'text':'password';$id('zl-auth-toggle-password').textContent=show?'HIDE':'SHOW';$id('zl-auth-toggle-password').setAttribute('aria-pressed',String(show));$id('zl-auth-toggle-password').setAttribute('aria-label',show?'Hide password':'Show password');});
 async function recordEvent(eventName){
  try{
   if(!client)return false;
   const {data,error:sessionError}=await client.auth.getSession();
   if(sessionError||!data?.session?.user)return false;
   const {error}=await client.from('activity_events').insert({
    user_id:data.session.user.id,
    event_name:eventName,
    page_path:location.pathname.slice(0,240)
   });
   return !error;
  }catch(_error){
   // Analytics is best-effort and must never interrupt authentication or learning.
   return false;
  }
 }
 async function loadAdminDashboard(){
  const grid=$id('zl-admin-metrics');
  if(!grid)return;
  grid.innerHTML='<div class="zl-event">Loading aggregate platform metrics…</div>';
  let response;
  try{response=await client.rpc('get_admin_academy_dashboard');}
  catch(error){response={error};}
  if(response?.error){grid.textContent='Could not load the founder overview. Check administrator permissions.';return;}
  const stats=Array.isArray(response.data)?response.data[0]:response.data;
  if(!stats){grid.textContent='No platform metrics were returned.';return;}
  const metrics=[
   ['MEMBER ACCOUNTS','total_members'],['NEW MEMBERS / 30 DAYS','new_members_30d'],
   ['ACTIVE MEMBERS / 30 DAYS','active_members_30d'],['ACTIVITY EVENTS / 7 DAYS','activity_events_7d'],
   ['COURSE CATALOGUE','courses'],['PREMIUM TRACKS','premium_courses'],
   ['ACTIVE PREMIUM ACCESS','active_premium_entitlements'],['PENDING ENROLMENTS','pending_purchase_requests'],
   ['LESSONS MARKED COMPLETE','completed_lesson_marks'],['LEARNING RECORDS','active_learning_records'],
   ['ASSESSMENT ATTEMPTS','quiz_attempts'],['ASSESSMENT PASS RATE','quiz_pass_rate'],
   ['CERTIFICATES ISSUED','certificates_issued']
  ];
  grid.innerHTML=metrics.map(([label,key])=>{
   const value=Number(stats[key]??0);
   const formatted=key==='quiz_pass_rate'?value.toFixed(1)+'%':Math.round(value).toLocaleString();
   return '<article class="zl-metric"><span>'+label+'</span><strong>'+formatted+'</strong></article>';
  }).join('');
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
 async function loadAdminPurchases(){
  const list=$id('zl-admin-purchase-list');
  if(!list)return;
  list.innerHTML='<div class="zl-event">Loading premium enrolment requests…</div>';
  const {data:requests,error}=await client.rpc('admin_list_academy_purchase_requests');
  if(error){list.textContent='Could not load purchase requests. Check founder permissions.';return;}
  if(!requests?.length){list.innerHTML='<div class="zl-event">No premium enrolment requests yet.</div>';return;}
  list.innerHTML=requests.map(row=>{
   const requestId=escapeHTML(row.request_id);
   const date=row.requested_at?new Date(row.requested_at).toLocaleString():'';
   const action=row.status==='pending'?'<label for="zl-ref-'+requestId+'">VERIFIED PAYMENT REFERENCE</label><input id="zl-ref-'+requestId+'" maxlength="120" autocomplete="off" placeholder="Enter transfer reference after verification"><div class="zl-purchase-actions"><button type="button" data-approve-purchase="'+requestId+'">VERIFY & UNLOCK</button><input id="zl-reason-'+requestId+'" maxlength="500" placeholder="Rejection reason"><button type="button" class="zl-reject" data-reject-purchase="'+requestId+'">REJECT</button></div>':'<div class="form-note">REVIEW / '+escapeHTML(row.status.toUpperCase())+(row.payment_reference?' · REF '+escapeHTML(row.payment_reference):'')+(row.review_note?' · '+escapeHTML(row.review_note):'')+'</div>';
   return '<article class="zl-purchase-row"><strong>'+escapeHTML(row.display_name||'Member')+' · '+escapeHTML(row.email||'')+'</strong>'+escapeHTML(row.course_title||row.course_id)+' · PKR '+Number(row.amount_pkr||0).toLocaleString('en-PK')+'<br>REQUESTED / '+escapeHTML(date)+'<br>STATUS / '+escapeHTML(row.status.toUpperCase())+action+'</article>';
  }).join('');
 }
 async function refreshSession(session){
  const request=++academyLoadVersion;
  if(!session?.user){
   authButton.textContent='SIGN IN';
   $id('zl-auth-fields').hidden=false;
   $id('zl-auth-tabs').hidden=false;
   $id('zl-auth-submit-wrap').hidden=false;
   $id('zl-auth-forgot').hidden=mode!=='login';
   $id('zl-auth-google').hidden=false;
   $id('zl-auth-email').readOnly=false;
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   $id('zl-account-title').textContent=mode==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
   $id('zl-auth-intro').textContent=mode==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
   $id('zl-auth-password').value='';
   academyProgressCache={};
   academyUnlockedCourses=[];
   academyIsAdmin=false;
   academyMemberActive=false;
   academyRecentAttempts=[];
   academyMemberInfo=null;
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }else if(page==='academy'||page==='home'||page==='learn'){applyAcademyProgressToCards();if(page==='learn')refreshLearnHub();}
   return;
  }
  authButton.textContent='ACCOUNT';
  try{
   if(page==='course')await loadSecureCourse(session,request);
   else if(page==='academy'||page==='home'||page==='learn')await refreshAcademyProgress(session,request);
  }catch(_error){
   if(request!==academyLoadVersion)return;
   if(page==='course')secureCourseLoadError([{code:'NETWORK_ERROR'}]);
   else{
    const message=$('#academy-overview-message');
    if(message)message.textContent='You are signed in, but learning progress could not be refreshed. Check your connection and reload this page.';
    applyAcademyProgressToCards();
   }
  }
  if(request!==academyLoadVersion)return;
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-auth-forgot').hidden=true;
  $id('zl-auth-google').hidden=true;
  $id('zl-auth-email').readOnly=false;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  let profile=null;
  try{
   const response=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
   if(!response.error)profile=response.data;
  }catch(_error){
   // A profile lookup failure must not undo a valid Auth session.
  }
  if(request!==academyLoadVersion)return;
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   try{await Promise.all([loadAdminDashboard(),loadAdminEvents(),loadAdminPurchases()]);}
   catch(_error){feedback('You are signed in. Some founder dashboard data could not be refreshed.','error');}
  }else{$id('zl-admin-area').hidden=true;}
  let pageEventSeen=false;
  const pageEventKey='zl_page_event_'+location.pathname;
  try{pageEventSeen=sessionStorage.getItem(pageEventKey)==='1';}catch(_error){}
  if(!pageEventSeen){
   try{sessionStorage.setItem(pageEventKey,'1');}catch(_error){}
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   academySupabaseClient=client;
   authButton.disabled=false;
   client.auth.onAuthStateChange((event,nextSession)=>{
    setTimeout(()=>{
     if(event==='PASSWORD_RECOVERY'){openPasswordRecovery(nextSession);return;}
     if(event==='INITIAL_SESSION')return;
     refreshSession(nextSession).catch(()=>{feedback('Your sign-in is active, but the member workspace could not refresh. Reload the page to retry.','error');});
    },0);
   });
   const {data:{session}}=await client.auth.getSession();
   if(mode!=='recovery')await refreshSession(session);
   if(page==='certificate')initCertificateVerify();
  }catch(error){
   authButton.disabled=false;
   authButton.textContent='ACCOUNT UNAVAILABLE';
   authButton.title='The account service could not be initialized. Open the account panel for details.';
   feedback('The secure account service could not be loaded. Check your connection and refresh the page.','error');
  }
 }
 function showAuthHelp(message,url,label){
  const panel=$id('zl-auth-help'),link=$id('zl-auth-help-link');
  $id('zl-auth-help-text').textContent=message;
  link.href=url;link.textContent=label+' ↗';
  panel.hidden=false;
 }
 function authErrorMessage(error,action){
  const code=String(error?.code||error?.error_code||'').toLowerCase();
  const message=String(error?.message||'');
  if(action==='signup'&&(code==='signup_disabled'||code==='email_provider_disabled')){
   showAuthHelp('New member registration is disabled in the Supabase project. No account was created. Enable “Allow new users to sign up” for the Email provider, then retry.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers','OPEN EMAIL AUTH SETTINGS');
   return 'Registration is currently turned off by the account server (signup_disabled).';
  }
  if(code==='redirect_to_not_allowed'||/redirect.*not.*allow|not.*allow.*redirect/i.test(message)){
   showAuthHelp('Supabase rejected the email-confirmation destination. Add the official ZERO LABS URL to Authentication → URL Configuration → Redirect URLs.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/url-configuration','OPEN REDIRECT URL SETTINGS');
   return 'The email confirmation redirect is not allowlisted.';
  }
  if(code==='email_address_not_authorized'){
   showAuthHelp('Supabase default email delivery is restricted. Configure a custom SMTP provider before allowing registrations from the public.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/smtp','OPEN SMTP SETTINGS');
   return 'Supabase could not send email to this address with the current email provider.';
  }
  if(code==='email_not_confirmed')return 'Confirm your email address using the link in your inbox, then sign in again.';
  if(code==='over_email_send_rate_limit'||code==='over_request_rate_limit')return 'Too many requests were made. Wait a few minutes before trying again.';
  if(code==='weak_password')return 'Choose a stronger password that meets the project password policy.';
  if(action==='signup'&&(code==='email_exists'||code==='user_already_exists'))return 'This registration could not be completed. Try signing in with this address, or use a different email.';
  return message||'Authentication failed. Please try again.';
 }
 async function submitAuth(action){
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  const password=$id('zl-auth-password').value;
  const displayName=$id('zl-auth-name').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){feedback('Enter a valid email address.','error');$id('zl-auth-email').focus();return;}
  if(!password){feedback('Enter your password.','error');return;}
  if(action==='signup'&&!displayName){feedback('Enter the display name for your member profile.','error');$id('zl-auth-name').focus();return;}
  if((action==='signup'||action==='recovery')&&password.length<8){feedback('Use a password with at least 8 characters.','error');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  $id('zl-auth-submit').textContent=action==='recovery'?'UPDATING PASSWORD…':action==='signup'?'CREATING ACCOUNT…':'VERIFYING ACCOUNT…';
  feedback('SECURELY CONNECTING…');
  $id('zl-auth-help').hidden=true;$id('zl-auth-resend').hidden=true;
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName},emailRedirectTo:ZL_SITE_URL}});
   }else if(action==='recovery'){
    result=await client.auth.updateUser({password});
   }else{
    result=await client.auth.signInWithPassword({email,password});
   }
   if(result.error)throw result.error;
   const session=result.data?.session||null;
   const user=result.data?.user||null;
   if(action==='recovery'){
    setMode('login');
    const current=await client.auth.getSession();
    if(current.data?.session)await refreshSession(current.data.session);
    feedback('Your password has been updated. Your member session remains active.','success');
   }else if(action==='signup'&&!session){
    if(user&&Array.isArray(user.identities)&&user.identities.length===0){
     feedback('If this email already has an account, sign in instead. If it is a new registration, check your inbox for a confirmation link. For privacy, account existence is not disclosed.','success');
    }else if(user){
     feedback('Registration request accepted. Your account is not active yet. Check your inbox and confirm the email address before signing in.','success');
     $id('zl-auth-resend').hidden=false;
    }else{
     feedback('Supabase did not return a member record. No active session was created; please retry or contact support.','error');
    }
   }else if(!session){
    feedback('Sign-in did not establish an active session. Confirm your email address or retry.','error');
   }else{
    feedback(action==='signup'?'Account created and signed in successfully.':'Signed in successfully.','success');
    await recordEvent(action==='signup'?'sign_up':'sign_in');
    await refreshSession(session);
   }
  }catch(error){
   feedback(authErrorMessage(error,action),'error');
  }finally{
   busy=false;$id('zl-auth-submit').disabled=false;
   $id('zl-auth-submit').textContent=mode==='recovery'?'UPDATE PASSWORD':mode==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';
  }
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 $id('zl-auth-forgot').addEventListener('click',async()=>{
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){
   feedback('Enter the email address for the account, then request a reset link.','error');
   $id('zl-auth-email').focus();
   return;
  }
  const button=$id('zl-auth-forgot');
  busy=true;button.disabled=true;button.textContent='REQUESTING RESET…';
  $id('zl-auth-help').hidden=true;
  feedback('Requesting a secure password reset link…');
  try{
   const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:ZL_SITE_URL});
   if(error)throw error;
   feedback('If an account exists and email delivery is available, a password reset link has been requested. Check your inbox and spam folder.','success');
  }catch(error){
   feedback(authErrorMessage(error,'recovery'),'error');
  }finally{
   busy=false;button.disabled=false;button.textContent='FORGOT PASSWORD?';
  }
 });
 $id('zl-auth-google').addEventListener('click',async()=>{
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const button=$id('zl-auth-google');
  busy=true;button.disabled=true;button.querySelector('span:last-child').textContent='CONNECTING TO GOOGLE…';
  feedback('Redirecting securely to Google…');$id('zl-auth-help').hidden=true;
  try{
   const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:ZL_SITE_URL,queryParams:{prompt:'select_account'}}});
   if(error)throw error;
  }catch(error){
   const code=String(error?.code||error?.error_code||'').toLowerCase();
   if(code==='provider_disabled'||/provider.*not.*enabled|unsupported_provider/i.test(String(error?.message||''))){
    showAuthHelp('Google sign-in is added to the website, but the Google provider still needs to be enabled and connected in Supabase Auth. Add the Google OAuth Client ID and Client Secret there, then add the Supabase callback URL in Google Cloud.','https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers','CONFIGURE GOOGLE SIGN-IN');
    feedback('Google sign-in is not configured on the account server yet.','error');
   }else feedback(error?.message||'Google sign-in could not start. Please try again.','error');
   busy=false;button.disabled=false;button.querySelector('span:last-child').textContent='CONTINUE WITH GOOGLE';
  }
 });
 $id('zl-auth-resend').addEventListener('click',async()=>{
  if(!client){feedback('The secure account service is not ready yet.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){feedback('Enter the same valid email address used for registration.','error');$id('zl-auth-email').focus();return;}
  const button=$id('zl-auth-resend');
  button.disabled=true;button.textContent='SENDING…';
  try{
   const {error}=await client.auth.resend({type:'signup',email,options:{emailRedirectTo:ZL_SITE_URL}});
   if(error)throw error;
   feedback('If this registration is pending, a new confirmation email has been requested. Check your inbox and spam folder.','success');
  }catch(error){
   feedback(authErrorMessage(error,'resend'),'error');
  }finally{
   button.disabled=false;button.textContent='RESEND CONFIRMATION EMAIL';
  }
 });
 ['zl-auth-name','zl-auth-email','zl-auth-password'].forEach(id=>$id(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();submitAuth(mode);}}));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  try {
   const {error}=await client.auth.signOut();
   if(error)throw error;
   feedback('You have signed out.','success');
   await refreshSession(null);
  } catch (_error) {
   feedback('Sign-out could not be confirmed. Check your connection and retry.','error');
  }
 });
 $id('zl-refresh-dashboard').addEventListener('click',loadAdminDashboard);
 $id('zl-refresh-events').addEventListener('click',loadAdminEvents);
 $id('zl-refresh-purchases').addEventListener('click',loadAdminPurchases);
 $id('zl-admin-purchase-list').addEventListener('click',async event=>{
  const approve=event.target.closest('[data-approve-purchase]');
  const reject=event.target.closest('[data-reject-purchase]');
  if(approve){
   const id=approve.dataset.approvePurchase,reference=$id('zl-ref-'+id)?.value.trim()||'';
   if(reference.length<3){feedback('Enter the verified payment reference before unlocking.','error');return;}
   approve.disabled=true;
   const {error}=await client.rpc('admin_approve_academy_purchase',{p_request_id:id,p_payment_reference:reference});
   if(error){feedback('Payment approval failed: '+error.message,'error');approve.disabled=false;return;}
   feedback('Payment verified and premium course access granted.','success');
   await loadAdminPurchases();
  }else if(reject){
   const id=reject.dataset.rejectPurchase,note=$id('zl-reason-'+id)?.value.trim()||'';
   if(note.length<3){feedback('Add a short reason before rejecting this request.','error');return;}
   reject.disabled=true;
   const {error}=await client.rpc('admin_reject_academy_purchase',{p_request_id:id,p_review_note:note});
   if(error){feedback('Request rejection failed: '+error.message,'error');reject.disabled=false;return;}
   feedback('Enrolment request rejected.','success');
   await loadAdminPurchases();
  }
 });
 setMode('login');
 start();
}
initZeroLabsAccounts();


})();
+min+'–
 const totalLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 const categoryOptions=academyCategoryFilters.map(x=>'<option value="'+x.value+'">'+x.label+'</option>').join('');
 const departmentOptions=academyDepartments.map(x=>'<option value="'+x.value+'">'+x.title+'</option>').join('');
 const departmentCards=academyDepartments.map(d=>{
  const list=courses.filter(c=>academyDepartmentFor(c)===d.value),premium=list.filter(c=>c.isPremium).length;
  return '<a class="academy-department-card" href="#department-'+d.value+'"><span class="academy-department-number">'+d.number+' / '+d.short+'</span><h3>'+d.title+'</h3><p>'+d.description+'</p><div class="academy-department-meta"><strong>'+list.length+' TRACKS</strong><span>'+premium+' PREMIUM SPECIALISMS ↗</span></div></a>';
 }).join('');
 const standardSections=academyDepartments.map(d=>{
  const list=courses.filter(c=>!c.isPremium&&academyDepartmentFor(c)===d.value);
  if(!list.length)return '';
  return '<section class="section academy-department-section" id="department-'+d.value+'" data-academy-department-section="'+d.value+'"><div class="academy-department-heading"><div><span class="eyebrow">'+d.number+' / STANDARD CURRICULUM</span><h2>'+d.title+'</h2></div><p>'+d.description+'</p></div><div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const premiumCourses=courses.filter(c=>c.isPremium),premiumCount=premiumCourses.length;
 const premiumGroups=academyDepartments.map(d=>{
  const list=premiumCourses.filter(c=>academyDepartmentFor(c)===d.value);
  if(!list.length)return '';
  return '<section class="zl-premium-department" id="premium-department-'+d.value+'" data-premium-department="'+d.value+'"><div class="zl-premium-department-head"><span class="eyebrow">'+d.number+' / SPECIALIST COLLECTION</span><h3>'+d.title+'</h3><p>'+list.length+' protected masterclasses in this department.</p></div><div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const premiumTier='<section class="section academy-premium-tier" data-premium-tier aria-labelledby="academy-premium-title"><div class="zl-premium-shell"><div class="zl-premium-topline"><span>ZERO LABS / SPECIALIST COLLECTION</span><span>DEPARTMENT-BASED EXPERT MASTERCLASSES</span></div>'+
 '<div class="zl-premium-hero"><div class="zl-premium-hero-copy"><span class="zl-premium-kicker"><span aria-hidden="true"></span>ADVANCED STUDY / MEMBER ACCESS</span><h2 id="academy-premium-title">THE SPECIALIST<br><em>COLLECTION.</em></h2><p>Original advanced programmes, specialist project packs, technical decision frameworks and protected assessments. Premium tracks are grouped under their relevant department rather than mixed into one wall of cards.</p>'+
 '<div class="zl-premium-stats" aria-label="Premium curriculum facts"><div><strong>'+premiumCount+'</strong><span>MASTERCLASSES</span></div><div><strong>08</strong><span>LESSONS PER PROGRAMME</span></div><div><strong>10</strong><span>GRADED QUESTIONS</span></div></div></div>'+
 '<aside class="zl-premium-access-panel" aria-label="Premium enrolment and access information"><div class="zl-premium-panel-top"><span class="zl-premium-sigil" aria-hidden="true">ZL<span>+</span></span><span>THE ACCESS STANDARD<br><strong>PROTECTED / VERIFIED</strong></span></div><h3>Depth over shortcuts.<br>Practice with purpose.</h3><p>Premium lessons and assessments open only when the signed-in account has the relevant course entitlement.</p>'+
 '<div class="zl-premium-access-routes"><div><span>01 / STANDARD MEMBER</span><strong>Request enrolment</strong><small>Payment is arranged separately. Access follows manual verification.</small></div><div><span>02 / ADMINISTRATOR</span><strong>Role-based access</strong><small>Eligible administrator accounts receive complimentary access through existing controls.</small></div></div><p class="zl-premium-payment-note">Prices are listed per course in USD. This page does not collect or process card details.</p></aside></div>'+
 '<div class="zl-premium-list-header"><div><span>THE PROGRAMMES / 01—'+String(premiumCount).padStart(3,'0')+'</span><h3>Choose a specialist department.</h3></div><p>Browse advanced programmes by discipline. Each course displays its level, study time, outline and current enrolment requirements.</p></div>'+premiumGroups+
 '<div class="zl-premium-footnote"><span>LEARNING STANDARD / ORIGINAL MATERIAL</span><p>Premium masterclasses contain eight protected lessons and ten graded assessment questions. They include original project scenarios, applied workflows, decision records, validation methods and professional review criteria. They are educational programmes, not formal accreditation or a guarantee of employment.</p></div></div></section>';
 return pageHero('ZERO LABS / ACADEMIC DEPARTMENTS','CHOOSE YOUR<br>DISCIPLINE.','A structured learning institution with separate schools for cybersecurity, software engineering, AI and data, cloud platforms, digital growth, business operations and creative practice. Courses are grouped by discipline; specialist masterclasses remain protected.','195 LEARNING TRACKS<br>9 ACADEMIC DEPARTMENTS<br>'+totalLessons+' STRUCTURED LESSONS<br>MEMBER ACCESS REQUIRED')+
 '<section class="academy-catalogue-tools"><div class="academy-catalogue-intro"><div><div class="eyebrow">ACADEMY / DEPARTMENT DIRECTORY</div><h2>LEARN WITH<br>STRUCTURE.</h2></div><p>Choose a department first, then explore its standard learning paths or protected specialist masterclasses. Each course has its own syllabus, lessons, practical work and assessment.</p></div><nav class="academy-department-grid" aria-label="Academic departments">'+departmentCards+'</nav>'+
 '<div class="academy-filter-bar"><label class="academy-search-field"><span>SEARCH ALL DEPARTMENTS</span><input type="search" id="academy-course-search" placeholder="Try Python, Solidity, cloud, SEO, freelancing…" autocomplete="off"></label>'+
 '<label class="academy-level-field"><span>COMPETENCY LEVEL</span><select id="academy-level-filter"><option value="ALL">ALL LEVELS</option><option value="BEGINNER">BEGINNER</option><option value="INTERMEDIATE">INTERMEDIATE</option><option value="ADVANCED">ADVANCED</option><option value="EXPERT">EXPERT</option></select></label>'+
 '<label class="academy-category-field"><span>ACADEMIC DEPARTMENT</span><select id="academy-department-filter"><option value="ALL">ALL DEPARTMENTS</option>'+departmentOptions+'</select></label>'+
 '<label class="academy-category-field"><span>SUBJECT AREA</span><select id="academy-category-filter"><option value="ALL">ALL SUBJECT AREAS</option>'+categoryOptions+'</select></label><button type="button" class="academy-clear-filter" id="academy-clear-filter">CLEAR FILTERS</button></div>'+
 '<div class="academy-filter-status"><span id="academy-results-count" aria-live="polite">'+courses.length+' TRACKS AVAILABLE</span><span>DEPARTMENT-FIRST CATALOGUE · GRADED ASSESSMENTS · 70% PASS MARK</span></div></section>'+
 academyOverview()+standardSections+premiumTier+
 '<section class="section academy-pathways"><div class="eyebrow">ZERO LABS / RECOMMENDED PROGRESSION</div><h2>LEARN IN THE<br>RIGHT SEQUENCE.</h2><div class="academy-pathway-grid"><article><span>01</span><h3>FOUNDATIONS</h3><p>Start with the core concepts and prerequisites of your chosen department.</p></article><article><span>02</span><h3>CORE PRACTICE</h3><p>Build working skills with guided exercises, tools and assessed projects.</p></article><article><span>03</span><h3>SPECIALISATION</h3><p>Move into advanced tracks and protected professional masterclasses.</p></article><article><span>04</span><h3>PORTFOLIO</h3><p>Document the work, decisions, tests and handover as evidence of learning.</p></article></div></section>'+
 '<div class="notice"><strong>ACADEMIC STANDARD:</strong> Standard tracks contain six lessons and eight assessment questions; premium masterclasses contain eight lessons and ten questions. Practical security exercises must remain within owned, synthetic or explicitly authorized environments. Completion is educational progress, not a professional certification or job guarantee.</div>';
}
function initAcademyCatalogue(){
 const search=$('#academy-course-search'),level=$('#academy-level-filter'),department=$('#academy-department-filter'),category=$('#academy-category-filter'),clear=$('#academy-clear-filter'),count=$('#academy-results-count');
 if(!search||!level||!department||!category||!count)return;
 const cards=$('[data-course-card]'),sections=$('[data-academy-department-section]'),premiumGroups=$('[data-premium-department]'),premiumTier=$('[data-premium-tier]');
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=level.value,selectedDepartment=department.value,selectedCategory=category.value;
  let visible=0;
  cards.forEach(card=>{
   const matchesText=!query||card.textContent.toLowerCase().includes(query);
   const matchesLevel=selected==='ALL'||card.dataset.courseLevel===selected;
   const matchesDepartment=selectedDepartment==='ALL'||card.dataset.courseDepartment===selectedDepartment;
   const matchesCategory=selectedCategory==='ALL'||card.dataset.courseCategory===selectedCategory;
   const show=matchesText&&matchesLevel&&matchesDepartment&&matchesCategory;
   card.hidden=!show;if(show)visible++;
  });
  sections.forEach(section=>{section.hidden=!Array.from(section.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  premiumGroups.forEach(section=>{section.hidden=!Array.from(section.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  if(premiumTier)premiumTier.hidden=!Array.from(premiumTier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);
  count.textContent=visible+' OF '+cards.length+' TRACKS SHOWN';
 }
 search.addEventListener('input',filter);level.addEventListener('change',filter);department.addEventListener('change',filter);category.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';level.value='ALL';department.value='ALL';category.value='ALL';filter();search.focus();});
 filter();
}
function renderAcademyMemberDashboard(){
 const panel=$('#academy-member-dashboard');
 if(!panel)return;
 panel.hidden=!academyMemberActive;
 if(!academyMemberActive)return;
 const accessibleCourses=courses.filter(course=>!course.isPremium||academyUnlockedCourses.includes(course.id));
 const progressRows=accessibleCourses.map(course=>({course,count:Math.min(new Set(Array.isArray(academyProgressCache[course.id])?academyProgressCache[course.id]:[]).size,course.lessonCount)}));
 const startedTracks=progressRows.filter(row=>row.count>0).length;
 const completedTracks=progressRows.filter(row=>row.count===row.course.lessonCount).length;
 const attempts=Array.isArray(academyRecentAttempts)?academyRecentAttempts:[];
 const validAttempts=attempts.filter(item=>Number.isFinite(Number(item.score))&&Number.isFinite(Number(item.total_questions))&&Number(item.total_questions)>0);
 const averageScore=validAttempts.length?Math.round(validAttempts.reduce((sum,item)=>sum+(Number(item.score)/Number(item.total_questions))*100,0)/validAttempts.length):null;
 const passRate=validAttempts.length?Math.round(validAttempts.filter(item=>item.passed===true).length/validAttempts.length*100):null;
 const metricValues={started:String(startedTracks),completed:String(completedTracks),average:academyRecentAttempts===null?'UNAVAILABLE':averageScore===null?'—':averageScore+'%',passRate:academyRecentAttempts===null?'UNAVAILABLE':passRate===null?'—':passRate+'%'};
 Object.entries(metricValues).forEach(([key,value])=>{const node=$('#academy-dashboard-'+(key==='passRate'?'pass-rate':key));if(node)node.textContent=value;});
 const continueList=$('#academy-continue-list');
 const history=$('#academy-assessment-history');
 if(continueList){
  const items=courses
   .filter(course=>!course.isPremium||academyUnlockedCourses.includes(course.id))
   .map(course=>({course,count:Math.min(new Set(Array.isArray(academyProgressCache[course.id])?academyProgressCache[course.id]:[]).size,course.lessonCount)}))
   .filter(item=>item.count>0&&item.count<item.course.lessonCount)
   .sort((a,b)=>(b.count/b.course.lessonCount)-(a.count/a.course.lessonCount))
   .slice(0,4);
  if(items.length){
   continueList.innerHTML=items.map(({course,count})=>{
    const percent=Math.round(count/course.lessonCount*100);
    return '<a class="academy-dashboard-row" href="'+escapeHTML(course.url)+'"><span class="academy-dashboard-course"><strong>'+escapeHTML(course.name)+'</strong><small>'+count+' OF '+course.lessonCount+' LESSONS COMPLETE</small><span class="academy-dashboard-progress" role="progressbar" aria-label="'+escapeHTML(course.name)+' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><span style="width:'+percent+'%"></span></span></span><span class="academy-dashboard-percent">'+percent+'% ↗</span></a>';
   }).join('');
  }else{
   const hasCompleted=Object.values(academyProgressCache).some(value=>Array.isArray(value)&&value.length>0);
   continueList.innerHTML=hasCompleted
    ?'<p class="academy-dashboard-empty">Your accessible tracks are complete. Explore another course to keep learning.</p>'
    :'<p class="academy-dashboard-empty">No lesson progress has been recorded yet. Start with a foundation track and your next steps will appear here.</p>';
  }
 }
 const completedList=$('#academy-completed-list');
 if(completedList){
  const items=progressRows
   .filter(row=>row.count>0&&row.count===row.course.lessonCount)
   .sort((a,b)=>a.course.name.localeCompare(b.course.name))
   .slice(0,6);
  completedList.innerHTML=items.length?items.map(({course})=>'<a class="academy-dashboard-row" href="'+escapeHTML(course.url)+'"><span class="academy-dashboard-course"><strong>'+escapeHTML(course.name)+'</strong><small>'+course.lessonCount+' OF '+course.lessonCount+' LESSONS COMPLETE</small></span><span class="academy-dashboard-percent">100% ✓</span></a>').join(''):'<p class="academy-dashboard-empty">Completed learning tracks will appear here after every lesson in a track is marked complete.</p>';
 }
 if(history){
  if(academyRecentAttempts===null){
   history.innerHTML='<p class="academy-dashboard-empty">Assessment history is temporarily unavailable. Your course progress is still available.</p>';
  }else if(!academyRecentAttempts.length){
   history.innerHTML='<p class="academy-dashboard-empty">No assessment attempts are recorded yet. Your results will appear here after your first submission.</p>';
  }else{
   history.innerHTML=academyRecentAttempts.map(attempt=>{
    const course=courses.find(item=>item.id===attempt.course_id);
    const title=course?.name||'Academy course';
    const score=Number(attempt.score),total=Number(attempt.total_questions);
    const validScore=Number.isFinite(score)&&Number.isFinite(total)&&total>0;
    const date=attempt.submitted_at&&Number.isFinite(Date.parse(attempt.submitted_at))?new Date(attempt.submitted_at).toLocaleDateString():'Date unavailable';
    const outcome=attempt.passed===true?'PASSED':'REVIEW';
    return '<div class="academy-dashboard-row academy-dashboard-attempt"><span class="academy-dashboard-course"><strong>'+escapeHTML(title)+'</strong><small>'+escapeHTML(date)+' · '+(validScore?score+'/'+total+' CORRECT':'SCORE UNAVAILABLE')+'</small></span><span class="academy-dashboard-result '+(attempt.passed===true?'is-pass':'is-review')+'">'+outcome+'</span></div>';
   }).join('');
  }
 }
 const accountDetails=$('#academy-account-details');
 if(accountDetails){
  const member=academyMemberInfo||{};
  const createdAt=member.createdAt&&Number.isFinite(Date.parse(member.createdAt))?new Date(member.createdAt).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):'Date unavailable';
  const details=[
   ['DISPLAY NAME',member.displayName||'Not set'],
   ['EMAIL ADDRESS',member.email||'Not available'],
   ['MEMBER SINCE',createdAt]
  ];
  accountDetails.innerHTML=details.map(([label,value])=>'<div class="academy-dashboard-row"><span class="academy-dashboard-course"><strong>'+escapeHTML(value)+'</strong><small>'+label+'</small></span></div>').join('');
 }
}
function updateAcademyOverview(){
 const visibleCourses=courses.filter(c=>!c.isPremium||academyUnlockedCourses.includes(c.id));
 const totalLessons=visibleCourses.reduce((sum,c)=>sum+c.lessonCount,0);
 const catalogueLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 let completed=0,active=0,finished=0;
 visibleCourses.forEach(course=>{
  const count=Math.min(Array.isArray(academyProgressCache[course.id])?new Set(academyProgressCache[course.id]).size:0,course.lessonCount);
  completed+=count;
  if(count>0&&count<course.lessonCount)active++;
  if(count===course.lessonCount)finished++;
 });
 const percent=totalLessons?Math.round(completed/totalLessons*100):0;
 const ids=['academy-overview-completed','academy-overview-active','academy-overview-finished','academy-overview-percent','academy-overview-fill','academy-overview-message'];
 const nodes=ids.map(id=>$('#'+id));
 if(!nodes[0])return;
 nodes[0].textContent=String(completed);
 nodes[1].textContent=String(active);
 nodes[2].textContent=String(finished);
 if(nodes[3])nodes[3].textContent=percent+'%';
 const totalNode=$('#academy-overview-total');if(totalNode)totalNode.textContent=String(catalogueLessons);
 nodes[4].style.width=percent+'%';
 const track=nodes[4].parentElement;
 if(track)track.setAttribute('aria-valuenow',String(percent));
 nodes[5].textContent=completed?'You have completed '+completed+' of '+totalLessons+' lessons across your member learning workspace.':'Sign in to load your saved progress, or start with a foundation track.';
 renderAcademyMemberDashboard();
}
function courseAccessGate(){
 const c=courses.find(item=>item.url===location.pathname.split('/').pop());
 if(!c){
  return pageHero('THE ACADEMY / MEMBER ACCESS','YOUR LEARNING<br>STARTS HERE.','ZERO LABS Academy lessons, quizzes and learning progress are available to signed-in members. Create an account or sign in to continue.','MEMBER ACCESS REQUIRED<br>EMAIL CONFIRMATION MAY APPLY<br>SECURE ACCOUNT SESSION')+
  '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / ACADEMY ACCESS</div><h2 class="page-title">SIGN IN TO CONTINUE LEARNING.</h2><p class="hero-lead">Your account lets you access course lessons, knowledge checks and your learning workspace.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>LEARN WITH AN ACCOUNT.</h3><p>Access is checked against your member session.</p></aside></div></section>';
 }
 const price=c.isPremium?'$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD':'FREE TRACK';
 const accessNote=c.isPremium
  ?'This expert masterclass requires a signed-in account and verified premium course entitlement before protected lessons or assessments are released.'
  :'This learning path requires a signed-in member account. Course lessons and assessments are delivered after the member session is verified.';
 const stats='<div class="course-preview-facts"><span><strong>'+escapeHTML(c.level)+'</strong>LEVEL</span><span><strong>'+escapeHTML(c.time)+'</strong>ESTIMATED TIME</span><span><strong>'+Number(c.lessonCount)+'</strong>LESSONS</span><span><strong>'+escapeHTML(price)+'</strong>'+(c.isPremium?'COURSE FEE':'ACCESS')+'</span></div>';
 const overview='<section class="section course-public-preview"><div class="eyebrow">COURSE OVERVIEW / '+escapeHTML(c.id.toUpperCase())+'</div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p>'+stats+'<p class="form-note">'+escapeHTML(accessNote)+'</p></section>';
 return pageHero('ZERO LABS ACADEMY / '+escapeHTML(c.level)+' LEARNING PATH',escapeHTML(c.name.toUpperCase()),escapeHTML(c.desc),c.level+' LEVEL<br>'+escapeHTML(c.time)+' ESTIMATED<br>'+Number(c.lessonCount)+' LESSONS')+
 overview+
 (c.isPremium?premiumLearningPack(c):'')+
 '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / MEMBER LEARNING SPACE</div><h2 class="page-title">SIGN IN TO<br>OPEN THIS TRACK.</h2><p class="hero-lead">Your member workspace includes protected lesson content, applied practice, assessment results and account-based course progress.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div><p class="form-note" style="margin-top:20px">Already registered? Sign in with your confirmed email address. Never share your password or verification codes.</p></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>PROTECTED COURSE DELIVERY.</h3><p>Access is checked against your member session and premium entitlement. Signing out closes access to protected lesson content.</p><div class="notice">For your protection, use a unique password and keep your email account secured with multi-factor authentication.</div></aside></div></section>';
}

const PREMIUM_LEARNING_PROFILES=[
 {key:'identity',ids:['active-directory-security','oauth-oidc-security','saml-federation-security','phishing-resistant-identity','digital-identity-fraud-defense','secrets-workload-identity','identity-governance-pam-engineering','network-access-control-device-trust'],title:'Identity & access engineering',outcomes:['Trace authentication, federation, authorization and session trust from end to end.','Design least-privilege roles, lifecycle controls and privileged-access boundaries.','Validate both approved access and expected denial using synthetic identities.'],tools:['Keycloak','Active Directory / Entra test tenant','FIDO2 / WebAuthn','ldapsearch and klist'],project:'An identity trust map, role/claim matrix, lifecycle test record, privileged-access control plan and evidence pack.'},
 {key:'cloud',ids:['cloud-resilience-incident-command','cloud-pentest-assurance','aws-security-engineering','azure-security-engineering','gcp-security-engineering','saas-security-posture','cloud-forensics-investigation','cloud-native-runtime-defense','kubernetes-incident-response','hypervisor-virtualization-security'],title:'Cloud & platform security',outcomes:['Review tenant architecture, control-plane permissions and workload identities.','Assess network boundaries, telemetry, supply-chain provenance and cloud exposure.','Plan evidence-led incident containment and recoverability tests.'],tools:['AWS IAM Access Analyzer / CloudTrail','Azure Policy / Resource Graph','Google Cloud Asset Inventory','Trivy / kube-bench / kubectl'],project:'A cloud architecture diagram, IAM review matrix, exposure register, logging validation and recovery test report.'},
 {key:'network',ids:['network-pentest-segmentation','wireless-security-assessment','firewall-architecture','vpn-remote-access-security','dns-security-infrastructure','email-authentication-security','5g-telecom-security','bgp-rpki-routing-security','sdwan-sase-security','bluetooth-ble-security','software-defined-radio-security','satellite-space-cybersecurity','network-deception-honeypot-operations','network-traffic-forensics'],title:'Network & communications assurance',outcomes:['Map trust zones, routes, identity boundaries and protocol dependencies.','Read packet and telemetry evidence without disrupting live networks.','Validate segmentation, availability and controlled change decisions.'],tools:['Wireshark / TShark','Zeek','FRRouting / GNS3 / EVE-NG','iproute2 / ss / dig'],project:'A topology and trust-boundary map, annotated lab captures, prioritized findings and a change/rollback plan.'},
 {key:'appsec',ids:['web-app-ethical-hacking','api-security-testing','browser-security-engineering','graphql-api-security','cdn-cache-proxy-security','cicd-pipeline-security','software-supply-chain-assurance','microservices-service-mesh','serverless-security','secure-code-review-sast-dast','browser-extension-wasm','android-security-research','ios-app-security','vulnerability-research-disclosure','security-testing-fuzzing','bug-bounty-responsible-disclosure','exploit-research-secure-poc'],title:'Application & software assurance',outcomes:['Model application data flows and enforce authorization at the server.','Assess API, browser, mobile, dependency and release-pipeline trust boundaries.','Create reproducible findings with developer-ready remediation and regression tests.'],tools:['Semgrep','OWASP ZAP / Burp Suite (localhost lab)','Postman / Newman','Trivy / Syft / GitHub Actions'],project:'A threat model, scoped test plan, prioritized findings, remediation guidance and a CI regression gate for a local application.'},
 {key:'operations',ids:['adversary-emulation','red-team-operations','edr-engineering','siem-engineering','soar-security-automation','soc-operations-engineering','threat-intelligence-operations','advanced-threat-hunting','mitre-attack-detection','ransomware-resilience','email-security-bec-defense','insider-risk-analytics','detection-as-code-sigma-yara','vulnerability-management-risk-remediation','attack-surface-exposure-management','macos-enterprise-security','linux-server-hardening','windows-endpoint-defense'],title:'Security operations & response',outcomes:['Turn telemetry into testable detection hypotheses and response decisions.','Measure coverage, false positives, source health and triage effectiveness.','Build documented playbooks with owners, stop conditions and safe rollback.'],tools:['Sigma / YARA','Sysmon / osquery','Elastic / Splunk / OpenSearch','MITRE ATT&CK Navigator / OpenCTI'],project:'A detection specification, test events, triage guide, coverage rationale, response workflow and tuning report.'},
 {key:'forensics',ids:['reverse-engineering-malware-lab','memory-forensics-volatile-analysis','windows-dfir-event-forensics','linux-dfir-artifact-investigation','binary-program-security'],title:'Digital forensics & binary analysis',outcomes:['Preserve evidence integrity and build reproducible, time-aware timelines.','Analyze disk, memory, event and binary artifacts using verified copies.','Qualify findings with tool versions, limitations and confidence levels.'],tools:['Autopsy / The Sleuth Kit','Volatility 3 / Plaso','Ghidra','YARA / Wireshark'],project:'An evidence register, hash manifest, event timeline, analysis notes and confidence-qualified report.'},
 {key:'cryptography',ids:['pki-certificate-security','cryptographic-key-management','quantum-safe-crypto-migration'],title:'Cryptographic engineering',outcomes:['Map key ownership, certificate trust, rotation, revocation and recovery.','Review protocol and implementation assumptions using vetted test material.','Build a realistic cryptographic inventory and migration sequence.'],tools:['OpenSSL','step-ca (lab CA)','KMS / HSM simulator','PKCS#11 test tooling'],project:'A cryptographic asset inventory, key lifecycle policy, certificate validation matrix and migration priorities.'},
 {key:'smart_contract',ids:['blockchain-smart-contract','defi-protocol-security'],title:'Smart-contract & protocol assurance',outcomes:['Model contract roles, state transitions, invariants and external dependencies.','Test toy contracts with static analysis and local-chain scenarios.','Separate code defects from oracle, liquidity and governance risks.'],tools:['Slither','Foundry / Hardhat','Echidna','solc / Anvil (local chain)'],project:'A contract threat model, invariant list, static-analysis review, local tests and remediation report.'},
 {key:'ai',ids:['secure-ai-product-assurance','ai-agent-security-tool-assurance','security-data-science-anomaly-analytics'],title:'AI & agent security',outcomes:['Map data, retrieval, model context, tools and downstream actions.','Evaluate prompt injection, cross-tenant access and unsafe tool delegation.','Constrain agent authority with external policy and measurable release gates.'],tools:['Promptfoo','garak (controlled tests)','MLflow','Synthetic vector-store test environment'],project:'An AI threat model, data-flow diagram, adversarial evaluation set, tool-permission matrix and release-gate criteria.'},
 {key:'governance',ids:['executive-security-leadership','database-security-governance','postgres-supabase-security','privacy-engineering-governance','data-loss-prevention','payment-security-pci','threat-modeling-architecture-elite','enterprise-backup-recovery'],title:'Governance, risk & data assurance',outcomes:['Map business services, data sensitivity, control ownership and accountability.','Build testable evidence, risk registers, access reviews and exception records.','Connect privacy, resilience and regulatory scope to operational proof.'],tools:['NIST CSF / SP 800-53 control mapping','Open Policy Agent','PostgreSQL role and privilege review','Synthetic DLP / recovery test data'],project:'A control-to-evidence matrix, risk register, data/service map, exception log and executive assurance summary.'},
 {key:'hardware_ot',ids:['iot-security-assessment','ics-ot-cybersecurity','embedded-firmware-security','automotive-cybersecurity','uefi-platform-firmware','hardware-security-side-channel','windows-kernel-security','linux-kernel-security','nfc-rfid-access-security','physical-security-access-control'],title:'Hardware, firmware & operational technology',outcomes:['Trace device identity, boot trust, firmware provenance and update governance.','Review supplied firmware and simulated devices without touching live equipment.','Account for physical access, safety, availability and recovery dependencies.'],tools:['Ghidra / Binwalk','QEMU / Renode','readelf / objdump','TPM2 tools / Wireshark'],project:'A device and firmware inventory, trust-chain diagram, static-analysis notes, access review and recovery plan.'}
];
function premiumLearningPack(c){
 if(!c?.isPremium)return '';
 const profile=PREMIUM_LEARNING_PROFILES.find(item=>item.ids.includes(c.id));
 if(!profile)return '';
 const outcomes=profile.outcomes.map(item=>'<li>'+escapeHTML(item)+'</li>').join('');
 const tools=profile.tools.map(item=>'<span class="premium-tool-chip">'+escapeHTML(item)+'</span>').join('');
 return '<section class="premium-learning-pack wrap" aria-label="Premium course learning outcomes"><div class="premium-learning-head"><div><div class="eyebrow">PREMIUM VALUE / LEARNING BLUEPRINT</div><h2>WHAT YOU WILL<br>BE ABLE TO DO.</h2></div><p>Structured specialist learning with practical evidence, not just a topic list. Outcomes below describe the skills and project work covered by this track.</p></div><div class="premium-learning-grid"><article class="premium-learning-card premium-outcomes"><span class="premium-pack-index">01 / SKILLS</span><h3>'+escapeHTML(profile.title)+'</h3><ul>'+outcomes+'</ul></article><article class="premium-learning-card premium-toolkit"><span class="premium-pack-index">02 / LAB TOOLKIT</span><h3>Tools with a purpose.</h3><div class="premium-tool-chips">'+tools+'</div><p>Tool versions, access requirements and safe lab scope may vary. Use synthetic data, supplied samples or systems you are authorized to assess.</p></article><article class="premium-learning-card premium-capstone"><span class="premium-pack-index">03 / CAPSTONE</span><h3>Your final project deliverable.</h3><p>'+escapeHTML(profile.project)+'</p><div class="premium-capstone-foot">EVIDENCE · ANALYSIS · REMEDIATION · REPORTING</div></article></div><div class="premium-learning-foot"><span>08 PROTECTED LESSONS</span><span>08 APPLIED LAB BRIEFS</span><span>10 GRADED QUESTIONS</span><span>70% PASS MARK</span><span>ACCOUNT-BASED PROGRESS</span></div></section>';
}

function courseWatermark(){
 return '<div class="zl-course-watermark" aria-hidden="true"><span class="brand-mark">Z</span><span class="zl-course-watermark-name">ZERO LABS</span><small>OFFICIAL COURSE MATERIAL</small></div>';
}

function premiumCoursePage(c,status){
 const pending=status?.status==='pending',rejected=status?.status==='rejected';
 const price='$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD';
 const statusText=pending?'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':rejected?'YOUR PREVIOUS REQUEST WAS NOT APPROVED. REVIEW THE NOTE BELOW OR CONTACT THE TEAM.':'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.';
 const note=rejected&&status?.review_note?'<p class="premium-review-note"><strong>REVIEW NOTE / </strong>'+escapeHTML(status.review_note)+'</p>':'';
 return '<div class="zl-course-canvas">'+courseWatermark()+pageHero('ACADEMY / PREMIUM MASTERCLASS','ADVANCED<br>ACCESS. VERIFIED.','This expert programme includes eight protected lessons, applied briefs and a ten-question graded assessment. Access is checked against your member account on the database.',c.level+' MASTERCLASS<br>'+c.time+' ESTIMATED<br>'+price+' / COURSE FEE')+
 '<section class="section premium-paywall-section"><div class="premium-paywall-card"><div class="eyebrow">ZERO LABS / PREMIUM ENROLMENT</div><div class="premium-paywall-header"><div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p></div><strong>'+price+'</strong></div><div class="premium-feature-grid"><div><b>08</b><span>PROTECTED LESSONS</span></div><div><b>08</b><span>APPLIED LAB BRIEFS</span></div><div><b>10</b><span>GRADED QUESTIONS</span></div><div><b>70%</b><span>PASS MARK</span></div></div>'+premiumLearningPack(c)+'<div class="premium-access-status" id="academy-premium-status" role="status" aria-live="polite">'+statusText+'</div>'+note+'<div class="hero-ctas"><button type="button" class="button" id="academy-premium-request" '+(pending?'disabled':'')+'>'+(pending?'ENROLMENT REQUEST SENT':'REQUEST PURCHASE DETAILS ↗')+'</button><a class="button-outline" href="mailto:zerolabs.sec@gmail.com?subject='+encodeURIComponent('ZERO LABS Premium Enrolment — '+c.name)+'">CONTACT ENROLMENT TEAM</a></div><p class="premium-payment-disclaimer">This request does not charge you or unlock the course. Payment instructions are arranged separately. Access is enabled only after the founder team verifies payment. Never send card numbers, passwords or verification codes by email.</p></div><p style="margin-top:24px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section></div>';
}
function initPremiumCoursePurchase(c,status){
 const price='$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD';
 const button=$('#academy-premium-request'),feedback=$('#academy-premium-status');
 if(!button)return;
 button.addEventListener('click',async()=>{
  if(button.disabled)return;
  button.disabled=true;button.textContent='SENDING REQUEST…';
  if(feedback)feedback.textContent='Creating your enrolment request securely…';
  let result;
  try{result=await academySupabaseClient.rpc('request_academy_purchase',{p_course_id:c.id});}
  catch(error){result={error};}
  if(result?.error){
   button.disabled=false;button.textContent='REQUEST PURCHASE DETAILS ↗';
   if(feedback)feedback.textContent='Your request could not be saved. Please retry or contact zerolabs.sec@gmail.com.';
   return;
  }
  const data=Array.isArray(result.data)?result.data[0]:result.data;
  if(data?.status==='pending'){
   button.textContent='ENROLMENT REQUEST SENT';
   if(feedback)feedback.textContent='Request received for '+price+'. This is not a payment. The listed fee is in USD; contact zerolabs.sec@gmail.com for payment instructions and confirmation of the settlement amount and currency. Access remains locked until payment is verified.';
  }else if(data?.status==='unlocked'){
   if(feedback)feedback.textContent='This course is already unlocked. Refresh the page to enter the masterclass.';
   button.textContent='ALREADY UNLOCKED';
  }else{
   button.disabled=false;button.textContent='REQUEST PURCHASE DETAILS ↗';
   if(feedback)feedback.textContent='The request response could not be confirmed. Please contact enrolment support.';
  }
 });
}
function courseLoadingPage(){
 return pageHero('THE ACADEMY / SECURE SESSION','PREPARING YOUR<br>LEARNING SPACE.','Checking your member session and retrieving protected course material.','AUTHENTICATED ACCESS<br>PRIVATE COURSE DATA<br>ACCOUNT-BASED PROGRESS')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / SECURE DELIVERY</div><h2>LOADING YOUR TRACK…</h2><div class="academy-loader" aria-hidden="true"><span></span></div><p>Course lessons are requested only after your account session is verified.</p></div></section>';
}
function courseSetupPage(){
 return pageHero('THE ACADEMY / PRIVATE DATABASE','SECURE COURSE<br>DATA UNAVAILABLE.','Your member session is active, but this track could not retrieve its protected course records. No lesson content is exposed while access is unavailable.','AUTHENTICATED MEMBER<br>DATABASE CHECK REQUIRED<br>PRIVATE COURSE DELIVERY')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / DATABASE STATUS</div><h2>LEARNING SPACE TEMPORARILY UNAVAILABLE.</h2><p>The protected Academy database may be updating or this track may be missing content. Retry the secure connection, or contact ZERO LABS if the problem continues.</p><p class="form-note">Your account and saved progress are not intentionally cleared by a failed request.</p><div class="hero-ctas"><button class="button" type="button" id="zl-course-retry">RETRY SECURE CONNECTION ↻</button><a class="button-outline" href="academy.html">BACK TO ACADEMY</a></div><p style="margin-top:22px"><a href="mailto:zerolabs.sec@gmail.com">CONTACT SUPPORT ↗</a></p></div></section>';
}
function courseLoadErrorPage(){
 return pageHero('THE ACADEMY / SECURE DELIVERY','YOUR LEARNING<br>SPACE IS PAUSED.','Your account is still signed in, but the secure course request did not complete. No lesson content has been exposed.','MEMBER SESSION ACTIVE<br>DATABASE REQUEST FAILED<br>RETRY AVAILABLE')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / CONNECTION STATUS</div><h2>COURSE DATA UNAVAILABLE.</h2><p>Check your connection and the Academy database permissions, then retry. Your saved progress is not intentionally cleared by a failed request.</p><div class="hero-ctas"><button class="button" type="button" id="zl-course-retry">RETRY SECURE CONNECTION ↻</button><a class="button-outline" href="academy.html">BACK TO ACADEMY</a></div></div></section>';
}

function initPremiumCourseDownload(course,lessons){
 const button=$('[data-premium-course-download]');
 if(!course?.isPremium||!button||!Array.isArray(lessons))return;
 const status=$('[data-premium-download-status]');
 button.addEventListener('click',()=>{
  if(button.disabled)return;
  button.disabled=true;
  if(status)status.textContent='PREPARING YOUR WATERMARKED COURSE PACK…';
  try{
   const clean=value=>escapeHTML(String(value??''));
   const lessonMarkup=lessons.map((lesson,index)=>{
    const blocks=(Array.isArray(lesson.content)?lesson.content:[]).map(item=>{
     const line=String(item??'');
     if(line.startsWith('COMMANDS — ')){
      return '<pre class="code"><code>'+clean(line.slice('COMMANDS — '.length))+'</code></pre>';
     }
     const split=line.indexOf(' — ');
     if(split>0&&split<60){
      return '<p><strong>'+clean(line.slice(0,split))+' — </strong>'+clean(line.slice(split+3)).replace(/\n/g,'<br>')+'</p>';
     }
     return '<p>'+clean(line).replace(/\n/g,'<br>')+'</p>';
    }).join('');
    return '<section class="lesson"><div class="eyebrow">MODULE '+String(index+1).padStart(2,'0')+'</div><h2>'+clean(lesson.title)+'</h2>'+blocks+'<aside class="practice"><strong>APPLIED PRACTICE</strong><p>'+clean(lesson.practice||'Review the lesson and apply the concepts only in an authorized training environment.')+'</p></aside></section>';
   }).join('');
   const watermark=Array.from({length:30},()=>'<span>ZERO LABS • OFFICIAL COURSE MATERIAL</span>').join('');
   const siteUrl='https://myousaf4qwer-svg.github.io/zero-labs/';
   const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+clean(course.name)+' | ZERO LABS Course Pack</title><style>'+
    '*{box-sizing:border-box}body{margin:0;background:#f5f6f8;color:#172335;font:15px/1.75 Arial,Helvetica,sans-serif}.watermark{position:fixed;inset:-24%;z-index:0;pointer-events:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:space-around;gap:54px;transform:rotate(-23deg);opacity:.085}.watermark span{color:#263e5e;font-size:16px;font-weight:800;letter-spacing:.12em;white-space:nowrap}.watermark span:before{content:"Z";display:inline-grid;place-items:center;width:24px;height:24px;margin-right:10px;background:#2649d8;color:#f4f2ec;font-size:17px;font-weight:900;clip-path:polygon(0 0,100% 0,100% 72%,72% 100%,0 100%);vertical-align:middle}.watermark span:after{content:"";display:inline-block;width:5px;height:5px;margin-left:5px;background:#d7f16a;vertical-align:middle}.toolbar,header,main,footer{position:relative;z-index:1}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:14px;max-width:920px;margin:22px auto 0;padding:0 26px}.toolbar button{border:0;background:#1b2e46;color:#fff;padding:12px 17px;font-weight:700;cursor:pointer}.toolbar small{color:#526174}.sheet{max-width:920px;margin:18px auto 48px;padding:58px 66px;background:#fff;border:1px solid #dbe0e8;box-shadow:0 12px 40px rgba(20,35,55,.08)}.brand{font-size:12px;font-weight:800;letter-spacing:.2em;color:#30486b}.brand a,footer a{color:#244f9a;text-decoration:underline;text-underline-offset:3px}.eyebrow{font-size:10px;letter-spacing:.16em;font-weight:700;color:#64748b}.cover{padding:14px 0 32px;border-bottom:2px solid #d7e0ec}.cover h1{font-size:clamp(34px,6vw,58px);line-height:1.05;letter-spacing:-.045em;margin:24px 0 14px}.cover p{max-width:680px;color:#536174}.meta{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.meta span{padding:7px 10px;border:1px solid #dbe1e9;font-size:10px;font-weight:700;letter-spacing:.08em}.lesson{padding:28px 0;border-bottom:1px solid #e0e5ec;break-inside:auto}.lesson h2{margin:8px 0 15px;font-size:26px;line-height:1.2;letter-spacing:-.025em}.lesson p{margin:9px 0;color:#3f4d5e}.lesson strong{color:#1e2f46}.code{padding:15px 17px;background:#f0f3f7;border-left:3px solid #284d84;overflow-wrap:anywhere;white-space:pre-wrap}.code code{font:12px/1.7 ui-monospace,SFMono-Regular,Consolas,monospace;color:#1c2c42}.practice{margin-top:18px;padding:14px 16px;background:#f1f4f7;border-left:3px solid #b5d34c;break-inside:avoid}.practice strong{font-size:10px;letter-spacing:.13em}.practice p{margin:5px 0 0}.safety{margin:28px 0;padding:14px 16px;border:1px solid #d9e0e9;color:#536174;font-size:12px}.safety strong{color:#1b2e46}footer{max-width:920px;margin:-26px auto 35px;padding:0 66px;color:#566477;font-size:12px}.footer-rule{height:1px;background:#dbe1e8;margin:20px 0 12px}@media(max-width:700px){.sheet{margin:12px;padding:32px 22px}.toolbar{padding:0 12px}footer{padding:0 22px}.toolbar{align-items:flex-start;flex-direction:column}}@page{size:A4;margin:16mm 15mm}@media print{body{background:#fff}.toolbar{display:none}.sheet{max-width:none;margin:0;padding:0;border:0;box-shadow:none}.watermark{opacity:.085}header,main,footer{z-index:1}.lesson{orphans:3;widows:3}a{color:#244f9a;text-decoration:underline}.safety,.practice{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
    '</style></head><body><div class="watermark" aria-hidden="true">'+watermark+'</div><div class="toolbar"><small>OFFLINE COURSE PACK · WATERMARKED COPY</small><button type="button" onclick="window.print()">PRINT / SAVE AS PDF</button></div><div class="sheet"><header class="cover"><div class="brand">ZERO LABS <span aria-hidden="true">/</span> <a href="'+siteUrl+'" target="_blank" rel="noopener noreferrer">OFFICIAL WEBSITE ↗</a></div><div class="eyebrow" style="margin-top:38px">PREMIUM ACADEMY / COURSE MATERIAL</div><h1>'+clean(course.name)+'</h1><p>'+clean(course.desc)+'</p><div class="meta"><span>'+clean(course.level||'PREMIUM')+' LEVEL</span><span>'+clean(course.time||'SELF-PACED')+' ESTIMATED</span><span>'+lessons.length+' LESSONS</span></div></header><main><div class="safety"><strong>AUTHORIZED LEARNING ONLY</strong><br>Use technical commands and exercises only on systems you own or are explicitly authorized to assess. This offline pack contains lesson material and practice briefs; assessments, personal notes and account data are not included.</div>'+lessonMarkup+'</main></div><footer><div class="footer-rule"></div><strong>ZERO LABS · FOUNDED BY M. YOUSAF ZIA</strong><br>Original learning experience: <a href="'+siteUrl+'" target="_blank" rel="noopener noreferrer">'+siteUrl+'</a><br>Watermark identifies the course source; it is an attribution feature, not copy-protection technology.</footer></body></html>';
   const blob=new Blob([html],{type:'text/html;charset=utf-8'});
   const objectUrl=URL.createObjectURL(blob);
   const fileName='zero-labs-'+String(course.id||course.name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-course-pack.html';
   const link=document.createElement('a');
   link.href=objectUrl;link.download=fileName;link.style.display='none';
   document.body.appendChild(link);link.click();link.remove();
   window.setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);
   if(status)status.textContent='DOWNLOAD STARTED. Open the HTML pack offline, then choose PRINT / SAVE AS PDF for a PDF copy.';
  }catch(error){
   if(status)status.textContent='The course pack could not be prepared. Refresh the course page and try again.';
  }finally{
   button.disabled=false;
  }
 });
}

function coursePage(c,lessons,quiz,done,lastAttempt){
 const completed=new Set(done);
 const lessonHTML=lessons.map((t,i)=>{
  const isDone=completed.has(t.lesson_id);
  const paragraphs=Array.isArray(t.content)?t.content.map(x=>{const line=String(x);if(line.startsWith('COMMANDS — ')||line.startsWith('CODE EXAMPLE — ')){const isExample=line.startsWith('CODE EXAMPLE — '),code=line.slice(isExample?'CODE EXAMPLE — '.length:'COMMANDS — '.length);return '<div class="lesson-code-block"><div class="eyebrow">'+(isExample?'CODE EXAMPLE / COURSE MATERIAL':'COMMAND REFERENCE / LOCAL LAB ONLY')+'</div><pre><code>'+escapeHTML(code)+'</code></pre></div>';}const cut=line.indexOf(' — ');return cut>0&&cut<60?'<p><strong>'+escapeHTML(line.slice(0,cut))+' — </strong>'+escapeHTML(line.slice(cut+3))+'</p>':'<p>'+escapeHTML(line)+'</p>';}).join(''):'';
  return '<details class="lesson academy-lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+escapeHTML(t.title)+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+paragraphs+'<div class="notice"><strong>PRACTICE / </strong>'+escapeHTML(t.practice)+'</div><div class=\"lesson-study-tools\" data-study-tools=\"'+escapeHTML(t.lesson_id)+'\"><label for=\"study-note-'+escapeHTML(t.lesson_id)+'\">PERSONAL STUDY NOTE / PRIVATE TO YOUR ACCOUNT</label><textarea id=\"study-note-'+escapeHTML(t.lesson_id)+'\" data-study-note=\"'+escapeHTML(t.lesson_id)+'\" rows=\"3\" maxlength=\"5000\" placeholder=\"Record your observations, questions or remediation notes…\"></textarea><div class=\"study-tool-actions\"><button type=\"button\" class=\"button-outline\" data-study-save=\"'+escapeHTML(t.lesson_id)+'\">SAVE PRIVATE NOTE</button><button type=\"button\" class=\"button-outline\" data-study-bookmark=\"'+escapeHTML(t.lesson_id)+'\" aria-pressed=\"false\">☆ BOOKMARK LESSON</button><span data-study-status=\"'+escapeHTML(t.lesson_id)+'\" aria-live=\"polite\"></span></div></div><div class="lesson-actions"><button type="button" class="button '+(isDone?'button-outline':'')+'" data-lesson="'+escapeHTML(t.lesson_id)+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const total=lessons.length,pct=Math.round(completed.size/total*100);
 const attemptSummary=lastAttempt?('LAST ASSESSMENT / '+lastAttempt.score+'/'+lastAttempt.total_questions+' · '+(lastAttempt.passed?'PASSED':'NOT YET PASSED')):'NO ASSESSMENT ATTEMPT RECORDED YET';
 const downloadPanel=c.isPremium?'<section class="section course-download-section"><div class="course-download-panel"><div class="course-download-copy"><div class="course-download-label">PREMIUM MEMBER BENEFIT / OFFLINE STUDY</div><h2>TAKE YOUR COURSE WITH YOU.</h2><p>Download a self-contained course pack with lesson material, applied practice briefs and a repeating ZERO LABS watermark. The official website link is included in the document.</p></div><div class="course-download-action"><button type="button" class="button" data-premium-course-download>DOWNLOAD COURSE PACK ↓</button><p data-premium-download-status role="status" aria-live="polite">Available while your premium course access is active.</p></div></div></section>':'';
 const quizHTML=quiz.map((q,i)=>'<article class="assessment-question" data-assessment-question="'+escapeHTML(q.question_id)+'"><div class="eyebrow">QUESTION '+String(i+1).padStart(2,'0')+' / '+String(quiz.length).padStart(2,'0')+'</div><h4>'+escapeHTML(q.question)+'</h4><div class="quiz-options">'+q.options.map((o,j)=>'<button type="button" data-question-id="'+escapeHTML(q.question_id)+'" data-quiz-choice="'+j+'" aria-pressed="false">'+String.fromCharCode(65+j)+'. '+escapeHTML(o)+'</button>').join('')+'</div><p class="assessment-explanation" data-explanation-for="'+escapeHTML(q.question_id)+'" hidden></p></article>').join('');
 return '<div class="zl-course-canvas">'+courseWatermark()+pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),c.desc+' Each module includes specialist technical material, named tools and their purpose, safe lab references, worked cases and an applied practice brief. Use commands only on systems you own or are explicitly authorized to assess.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+total+' LESSONS · '+quiz.length+' QUESTIONS')+
 premiumLearningPack(c)+downloadPanel+'<section class="section"><div class="academy-progress-panel"><div class="eyebrow">YOUR MEMBER LEARNING RECORD</div><div class="academy-progress-heading"><h2>KEEP MOVING<br>FORWARD.</h2><strong id="course-progress-pct">'+pct+'%</strong></div><p id="course-progress-count">'+completed.size+' OF '+total+' LESSONS COMPLETE</p><div class="progress-track academy-progress-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill academy-progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><p class="academy-progress-note" id="course-progress-status" aria-live="polite">Your progress is saved to your signed-in account and follows you across devices.</p></div><div class="notice academy-course-safety"><strong>LAB SAFETY / </strong>Command examples are read-only or limited to localhost, synthetic artifacts and isolated training environments. Public accessibility is not permission. Do not substitute third-party targets or run disruptive actions without written authorization.</div><section class=\"certificate-panel\" data-certificate-panel hidden><div class=\"eyebrow\">ZERO LABS / COURSE COMPLETION RECORD</div><h3>YOU HAVE EARNED YOUR COURSE RECORD.</h3><p>Issue a verifiable record after completing every lesson and passing the latest assessment. This is a ZERO LABS course-completion record, not an accredited qualification or regulated professional certification.</p><button type=\"button\" class=\"button\" data-issue-certificate>ISSUE COURSE CERTIFICATE ↗</button><p data-certificate-status role=\"status\" aria-live=\"polite\"></p></section><div class="path-list" style="margin-top:28px">'+lessonHTML+'</div><section class="quiz assessment-panel" data-quiz><div class="assessment-topline"><div><div class="eyebrow">FORMAL KNOWLEDGE ASSESSMENT / TRACK '+c.n+'</div><h3>ASSESS YOUR UNDERSTANDING.</h3></div><span class="assessment-standard">'+quiz.length+' QUESTIONS<br>70% PASS MARK</span></div><p class="assessment-intro">Select one answer for each question. Your submission is graded securely by the Academy database. You will receive a score and a short explanation for every answer.</p><p class="assessment-last" data-last-attempt>'+escapeHTML(attemptSummary)+'</p><div class="assessment-questions">'+quizHTML+'</div><div class="assessment-actions"><span id="assessment-progress" aria-live="polite">0 / '+quiz.length+' ANSWERED</span><button type="button" class="button" id="academy-quiz-submit" disabled>SUBMIT ASSESSMENT ↗</button><button type="button" class="button-outline" id="academy-quiz-retake" hidden>RETAKE ASSESSMENT ↻</button></div><div class="assessment-result" id="assessment-result" role="status" aria-live="polite"></div></section><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section></div>';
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
function securityPage(){
 return pageHero('ZERO SECURITY / DEFENSIVE RESOURCES','PRACTICAL SECURITY.<br>WITH CLEAR BOUNDARIES.','A central place for defensive awareness, privacy-first self-checks, safe practice and browser-based learning tools. These resources help explain controls; they do not scan external systems.','DEFENSIVE EDUCATION<br>LOCAL BROWSER UTILITIES<br>AUTHORIZED WORK ONLY')+
 '<section class="section">'+sectionHead('THE ZERO SECURITY TOOLKIT','START WITH THE<br>CONTROLS THAT MATTER.','Explore the security resources already available across ZERO LABS. Each tool explains its scope and limitations before use.')+'<div class="grid two"><a class="card reveal" href="checkup.html"><span class="tag">01 / PERSONAL BASELINE</span><h3>ZERO Signal Checkup</h3><p>Review eight everyday security safeguards. Your selections remain in this browser and are not a verified security rating.</p><span class="more">OPEN THE CHECKUP ↗</span></a><a class="card reveal" href="labs.html"><span class="tag">02 / SAFE PRACTICE</span><h3>Defensive Practice Labs</h3><p>Work through browser-only scenarios covering phishing triage, access control, incident response and evidence handling.</p><span class="more">ENTER PRACTICE LABS ↗</span></a><a class="card reveal" href="tools.html"><span class="tag">03 / BROWSER UTILITIES</span><h3>Security Toolbench</h3><p>Understand URL structure and generate SHA-256 digests for harmless sample text. Inputs are processed locally in the browser.</p><span class="more">OPEN THE TOOLBENCH ↗</span></a><a class="card reveal" href="research.html"><span class="tag">04 / SECURE DEVELOPMENT</span><h3>Research & Defensive Notes</h3><p>Read the current field notes on secure headers, account safety, backups, privacy and input validation.</p><span class="more">READ FIELD NOTES ↗</span></a></div></section>'+
 '<section class="section">'+sectionHead('AUTHORIZED SECURITY WORK','OWNERSHIP FIRST.<br>SCOPE ALWAYS.','ZERO LABS describes possible security review areas, but a service is not active until suitability, capability, written authorization and scope are agreed.')+'<div class="home-security-process"><div><span class="tag">01 / DISCOVERY</span><h3>Confirm ownership.</h3><p>Identify the system owner, business objective and authorized point of contact.</p></div><div><span class="tag">02 / AGREEMENT</span><h3>Define the boundaries.</h3><p>Document targets, exclusions, permitted actions, timing and data-handling rules.</p></div><div><span class="tag">03 / REPORTING</span><h3>Explain the evidence.</h3><p>Record observations, limitations, impact and practical remediation guidance.</p></div></div><p class="home-section-action">'+link('services.html','REVIEW SECURITY SERVICES ↗','button-outline')+'</p></section>'+
 '<section class="feature-band"><div class="eyebrow">ZERO SECURITY / RESPONSIBILITY</div><h2>PUBLIC ACCESS<br>IS NOT PERMISSION.</h2><p>Hands-on security testing belongs in systems you own or have explicit written authorization to assess. The tools on this page do not probe external targets.</p>'+link('trust.html','READ THE TRUST CENTER ↗','button')+'</section>';
}
function researchPage(){
 const cards=researchNotes.map((n,i)=>{
  const id=String(i+1).padStart(3,'0'),detail=researchNoteDetails[id];
  const searchable=(n[0]+' '+n[1]+' '+n[2]+' '+detail.category+' '+detail.sections.map(section=>section.join(' ')).join(' ')+' '+detail.checklist.join(' ')+' '+detail.references.map(ref=>ref[0]+' '+ref[2]).join(' ')).toLowerCase();
  return '<article class="card reveal research-library-card" id="field-note-'+id+'" data-research-card data-research-category="'+detail.slug+'" data-research-search="'+escapeHTML(searchable)+'"><span class="tag">'+n[0]+'</span><h3>'+n[1]+'</h3><p>'+n[2]+'</p><div class="research-card-meta"><span>'+detail.category+'</span><span>REVIEWED / 14 DEC 2026</span></div><a class="more" href="research-note-'+id+'.html">READ FIELD NOTE ↗</a></article>';
 }).join('');
 const filters='<div class="research-library-tools"><label><span>SEARCH FIELD NOTES</span><input type="search" id="research-search" placeholder="Try privacy, backups, headers…" autocomplete="off"></label><label><span>RESEARCH CATEGORY</span><select id="research-category"><option value="all">ALL CATEGORIES</option><option value="account-security">ACCOUNT SECURITY</option><option value="web-defence">WEB DEFENCE</option><option value="incident-readiness">INCIDENT READINESS</option><option value="privacy">PRIVACY</option><option value="secure-development">SECURE DEVELOPMENT</option></select></label><button type="button" class="button-outline" id="research-clear">CLEAR FILTERS</button><span id="research-results" aria-live="polite">5 FIELD NOTES</span></div>';
 return pageHero('ZERO RESEARCH / FIELD NOTES','CURIOSITY WITH<br>RESPONSIBILITY.','Short defensive explainers and carefully referenced technical notes designed to make security concepts easier to understand and apply.','FIELD NOTES / 05 CURRENT ENTRIES<br>PRIMARY SOURCES LINKED<br>EDUCATIONAL · NOT PEER REVIEWED')+
 '<section class="section">'+sectionHead('THE ZERO LABS JOURNAL','IDEAS INTO<br>UNDERSTANDING.','Search the current field-note library by topic or category. Each detail page shows its publisher, review date, scope and source material. No individual authors or publication dates are invented where none have been assigned.')+filters+'<div class="grid two research-note-grid">'+cards+'</div><p class="research-empty" id="research-empty" hidden>No field notes match these filters. Try another topic or clear the filters.</p></section>'+
 '<section class="section">'+sectionHead('RESEARCH STANDARD','EVIDENCE OVER<br>ASSUMPTION.','Good research explains what was observed, how it was checked, where the source came from and what remains unknown.')+'<div class="research-principles"><article><span class="tag">01 / SOURCE</span><h3>Show the evidence.</h3><p>Prefer primary documentation, reproducible observations and clearly attributable references.</p></article><article><span class="tag">02 / CONTEXT</span><h3>State the boundaries.</h3><p>Describe the environment, limitations, assumptions and confidence behind a conclusion.</p></article><article><span class="tag">03 / RESPONSIBILITY</span><h3>Protect people and systems.</h3><p>Use synthetic data or authorized systems, minimize sensitive details and follow coordinated disclosure.</p></article></div></section>'+
 '<section class="section">'+sectionHead('REFERENCE SHELF / PRIMARY SOURCES','LEARN FROM THE<br>DOCUMENTATION.','These external references are included to support further study. ZERO LABS links to the source material and does not claim ownership or endorsement.')+'<div class="grid two"><a class="card" href="https://top10.owasp.org/2025/" target="_blank" rel="noopener noreferrer"><span class="tag">APPLICATION SECURITY / 2025</span><h3>OWASP Top 10:2025</h3><p>The OWASP awareness document for major web application security risks. A starting point for developers, not a complete testing standard.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer"><span class="tag">RISK MANAGEMENT / CSF 2.0</span><h3>NIST Cybersecurity Framework</h3><p>NIST guidance to help organizations understand, assess, prioritize and communicate cybersecurity risk.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://developer.mozilla.org/en-US/docs/Web/Security" target="_blank" rel="noopener noreferrer"><span class="tag">WEB DEVELOPMENT / MDN</span><h3>MDN Web Security</h3><p>Developer-oriented explanations of web attacks, defenses, threat modeling and authentication.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer"><span class="tag">DIGITAL FORENSICS / FOUNDATIONAL</span><h3>NIST SP 800-86</h3><p>A foundational guide to integrating forensic techniques into incident response, published in 2006. Check current organizational policy before applying it.</p><span class="more">OPEN NIST PUBLICATION ↗</span></a><a class="card" href="https://docs.kernel.org/" target="_blank" rel="noopener noreferrer"><span class="tag">LINUX / OFFICIAL DOCUMENTATION</span><h3>Linux Kernel Documentation</h3><p>Technical documentation for Linux kernel behavior, subsystems and development.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://www.nist.gov/privacy-framework/privacy-framework" target="_blank" rel="noopener noreferrer"><span class="tag">PRIVACY RISK / FRAMEWORK 1.1</span><h3>NIST Privacy Framework 1.1</h3><p>The voluntary NIST framework for identifying and managing organizational privacy risk, published 8 December 2026.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer"><span class="tag">SECURE DEVELOPMENT / OWASP</span><h3>Input Validation Cheat Sheet</h3><p>Practical guidance on syntax and semantic validation, server-side checks and complementary controls.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a></div></section>'+
 '<div class="notice">ZERO LABS field notes are educational explainers. They are not represented as peer-reviewed publications, independent audits or formal incident-response reports.</div>';
}
function researchNoteDetailPage(id){
 const note=researchNoteDetails[id];
 if(!note)return pageHero('ZERO RESEARCH / NOT FOUND','FIELD NOTE<br>UNAVAILABLE.','This research entry could not be found in the current library.','ZERO RESEARCH / 05 ENTRIES')+'<section class="section">'+link('research.html','BACK TO THE RESEARCH LIBRARY ↗','button')+'</section>';
 const sections=note.sections.map((section,i)=>'<section class="research-article-section"><div class="eyebrow">0'+(i+1)+' / FIELD NOTE</div><h2>'+escapeHTML(section[0])+'</h2><p>'+escapeHTML(section[1])+'</p></section>').join('');
 const checklist='<section class="research-article-checklist"><div class="eyebrow">PRACTICAL REVIEW / CHECKLIST</div><h2>PUT THE PRINCIPLE INTO PRACTICE.</h2><ul>'+note.checklist.map(item=>'<li>'+escapeHTML(item)+'</li>').join('')+'</ul></section>';
 const references='<section class="research-article-references"><div class="eyebrow">SOURCE MATERIAL / PRIMARY REFERENCES</div><h2>READ THE SOURCE.</h2><div class="grid two">'+note.references.map(ref=>'<a class="card" href="'+escapeHTML(ref[1])+'" target="_blank" rel="noopener noreferrer"><span class="tag">OFFICIAL REFERENCE</span><h3>'+escapeHTML(ref[0])+'</h3><p>'+escapeHTML(ref[2])+'</p><span class="more">OPEN SOURCE ↗</span></a>').join('')+'</div></section>';
 return pageHero('ZERO RESEARCH / FIELD NOTE '+id,note.title.toUpperCase(),note.summary,note.category+'<br>EDUCATIONAL FIELD NOTE<br>REVIEWED / 14 DEC 2026')+
 '<article class="section research-article"><div class="research-article-meta"><span>PUBLISHER / ZERO LABS</span><span>REVIEWED / 14 DECEMBER 2026</span><span>TYPE / EDUCATIONAL FIELD NOTE</span><span>INDIVIDUAL AUTHOR / NOT ASSIGNED</span></div><p class="research-article-lead">'+escapeHTML(note.summary)+'</p>'+sections+checklist+references+'<div class="research-article-end"><p>These notes explain defensive concepts and identify source material. They do not replace a formal security review, legal advice or system-specific engineering guidance.</p>'+link('research.html','← BACK TO THE RESEARCH LIBRARY','button-outline')+'</div></article>';
}
function initResearchLibrary(){
 const search=$('#research-search'),category=$('#research-category'),clear=$('#research-clear'),status=$('#research-results'),empty=$('#research-empty');
 const cards=$$('[data-research-card]');
 if(!search||!category||!status||!cards.length)return;
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=category.value;
  let shown=0;
  cards.forEach(card=>{
   const text=(card.dataset.researchSearch||card.textContent).toLowerCase();
   const matchesText=!query||text.includes(query);
   const matchesCategory=selected==='all'||card.dataset.researchCategory===selected;
   const visible=matchesText&&matchesCategory;
   card.hidden=!visible;if(visible)shown++;
  });
  status.textContent=shown+' OF '+cards.length+' FIELD NOTES';if(empty)empty.hidden=shown!==0;
 }
 search.addEventListener('input',filter);category.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';category.value='all';filter();search.focus();});filter();
}
function servicesPage(){
 const items=[
  ['APPLICATION & API SECURITY','Architecture review, authorization testing, input handling, API access controls, secure code review and documented remediation for owned applications.','Application architecture notes · evidence register · developer remediation priorities'],
  ['CLOUD & CONTAINER ASSURANCE','Review of cloud identity, network boundaries, storage exposure, container images, Kubernetes policy and configuration controls.','Configuration observations · risk-ranked issues · hardening recommendations'],
  ['IDENTITY & ACCESS ENGINEERING','Assessment of authentication flows, federation, privileged access, service identities, access governance and account lifecycle controls.','Identity flow review · access-control map · prioritized control improvements'],
  ['NETWORK ARCHITECTURE & SEGMENTATION','Review of network diagrams, trust boundaries, routing controls, firewall policy, remote access and segmentation design.','Architecture observations · segmentation findings · change recommendations'],
  ['DETECTION & INCIDENT READINESS','Review of logging coverage, detection logic, alert quality, triage procedures, incident roles and recovery dependencies.','Telemetry gap register · detection use-case notes · response improvement plan'],
  ['DIGITAL FORENSICS READINESS','Review of evidence sources, logging retention, time synchronization, collection procedures, chain-of-custody practices and investigation readiness.','Evidence-source map · readiness checklist · preservation recommendations'],
  ['SECURE DEVELOPMENT & SUPPLY CHAIN','Review of development lifecycle controls, CI/CD permissions, dependency governance, artifact provenance and secure release practices.','Pipeline control review · dependency risk notes · release assurance actions'],
  ['GOVERNANCE, RISK & CONTROL ASSURANCE','Structured review of selected security policies, control ownership, third-party risk, risk registers and assurance evidence.','Control observations · risk treatment actions · management summary'],
  ['SPECIALIST EDUCATION & TECHNICAL WORKSHOPS','Defined learning sessions and practical exercises for software teams, administrators and security learners, using approved lab environments.','Learning objectives · workshop outline · participant exercises']
 ];
 const cards=items.map((x,i)=>'<article class="card zl-service-card"><span class="tag">CAPABILITY / '+String(i+1).padStart(2,'0')+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p><div class="zl-service-output"><strong>POSSIBLE OUTPUTS</strong><span>'+x[2]+'</span></div></article>').join('');
 return pageHero('SPECIALIST CAPABILITY / SCOPED ENQUIRIES','SECURITY WORK<br>WITH DEFINED SCOPE.','ZERO LABS publishes technical education and defensive research. The areas below describe specialist work that may be considered after competence, capacity, ownership and scope have been reviewed.','APPLICATION · CLOUD · IDENTITY<br>DETECTION · FORENSICS · GOVERNANCE')+
 '<section class="section zl-services-intro">'+sectionHead('ENGAGEMENT STANDARD / 01','NO TESTING<br>WITHOUT AUTHORITY.','A service is not assumed to be available because it appears here. Each enquiry is assessed first; no work begins before written authorization, agreed targets, exclusions, timing and data-handling rules are recorded.')+'<div class="zl-service-boundary"><strong>IMPORTANT LIMITATION</strong><p>ZERO LABS does not represent a staffed 24/7 security operations centre, accredited certification body or guaranteed incident-response provider. Any engagement is conditional on verified capability, capacity and an agreed written scope.</p></div></section>'+
 '<section class="section">'+sectionHead('TECHNICAL AREAS / 09','SPECIALIST CAPABILITY<br>REGISTER.','These are defined areas for professional enquiries and programme development, not a claim that every service is currently available.')+'<div class="grid zl-service-grid">'+cards+'</div></section>'+
 '<section class="section">'+sectionHead('POTENTIAL DELIVERABLES / 02','OUTPUT THAT CAN<br>BE REVIEWED.','The exact deliverables depend on the agreed scope, evidence available and the nature of the review.')+'<div class="zl-deliverable-grid"><article><span>01 / RECORD</span><h3>Scope &amp; assumptions</h3><p>Targets, ownership, exclusions, test conditions and relevant constraints.</p></article><article><span>02 / EVIDENCE</span><h3>Technical findings</h3><p>Reproducible observations with source context, impact and stated limitations.</p></article><article><span>03 / PRIORITY</span><h3>Risk &amp; remediation</h3><p>Prioritized corrective actions, recommended owners and validation criteria.</p></article><article><span>04 / CLOSURE</span><h3>Review record</h3><p>Retest outcome, remaining risk and a concise technical or management summary.</p></article></div></section>'+
 '<section class="section">'+sectionHead('ENGAGEMENT PROCESS / 03','CONTROLLED FROM<br>START TO FINISH.','A clear process protects the system owner, affected users and the integrity of the findings.')+'<div class="path-list"><div class="path"><span class="num">01</span><div><h3>Initial qualification</h3><p>Confirm the requester, system owner, business objective, technical context and whether the request is appropriate.</p></div><span class="pill">DISCOVERY</span></div><div class="path"><span class="num">02</span><div><h3>Written scope and authorization</h3><p>Document assets, exclusions, permitted techniques, time window, emergency contacts and data-handling requirements.</p></div><span class="pill">AGREEMENT</span></div><div class="path"><span class="num">03</span><div><h3>Controlled review</h3><p>Work within the agreed boundaries, preserve evidence and stop if unexpected risk or scope ambiguity appears.</p></div><span class="pill">ASSESSMENT</span></div><div class="path"><span class="num">04</span><div><h3>Reporting and closure</h3><p>Present findings, limitations, corrective actions and any agreed retest or closure evidence.</p></div><span class="pill">REPORTING</span></div></div><p style="margin-top:24px">'+link('contact.html','SUBMIT A PROJECT BRIEF ↗','button')+'</p></section>';
}
function aboutPage(){return `<div class="zl-about-page">
 <section class="zl-about-hero">
  <div class="zl-container zl-about-hero__layout">
   <div>
    <span class="zl-editorial-kicker">ZERO LABS / INDEPENDENT SECURITY OFFICE</span>
    <h1>SECURITY<br><em>BY DISCIPLINE.</em></h1>
    <p class="zl-about-hero__lead">An independent cybersecurity education and technical research initiative.</p>
    <p class="zl-about-hero__summary">ZERO LABS develops specialist learning programmes, practical defensive resources and research notes across software, infrastructure, identity, security operations and digital investigation.</p>
   </div>
   <aside class="zl-about-profile-register">
    <span>INSTITUTIONAL PROFILE / 001</span>
    <dl>
     <div><dt>ORGANIZATION</dt><dd>Independent initiative</dd></div>
     <div><dt>FOUNDER</dt><dd>M. Yousaf Zia</dd></div>
     <div><dt>PRIMARY WORK</dt><dd>Education &amp; research</dd></div>
     <div><dt>TECHNICAL FOCUS</dt><dd>Cybersecurity &amp; defensive engineering</dd></div>
     <div><dt>OPERATING PRINCIPLE</dt><dd>Evidence and authorization</dd></div>
    </dl>
    <small>PROFILE / PROJECT INFORMATION</small>
   </aside>
  </div>
  <div class="zl-container zl-about-hero__foot"><span>TECHNICAL EDUCATION</span><span>INDEPENDENT RESEARCH</span><span>DEFENSIVE PRACTICE</span></div>
 </section>
 <section class="zl-about-section" id="purpose">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">01 / PURPOSE &amp; MANDATE</span><h2>MAKE TECHNICAL<br>KNOWLEDGE USABLE.</h2></div><p>The work is organized around clear technical disciplines, structured study and responsible use of security methods.</p></div>
   <div class="zl-about-two-col">
    <p class="zl-about-lead">Build understanding. Examine systems. Document defensive improvements.</p>
    <div class="zl-about-prose"><p>ZERO LABS is designed to help learners progress from core principles to specialist topics through defined courses, lessons, applied exercises and graded assessments.</p><p>The research desk provides concise technical notes with source material and stated limitations. Practice guidance emphasizes controlled environments, clear authorization and evidence that can be reviewed by another person.</p></div>
   </div>
  </div>
 </section>
 <section class="zl-about-section zl-about-mission" id="mission">
  <div class="zl-container zl-about-mission__grid">
   <article class="zl-statement"><span class="zl-editorial-kicker">02 / MISSION</span><h2>DEVELOP TECHNICAL<br>COMPETENCE.</h2><p>Publish structured cybersecurity education and careful research that help learners understand systems, identify security weaknesses responsibly and improve defensive controls.</p></article>
   <article class="zl-statement zl-statement--vision"><span class="zl-editorial-kicker">PROJECT DIRECTION</span><h2>MEASURE WORK<br>BY ITS EVIDENCE.</h2><p>Use clear scope, repeatable methods, accurate reporting and practical remediation as the standard for technical learning and research.</p></article>
  </div>
 </section>
 <section class="zl-about-section" id="values">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">03 / PROFESSIONAL PRINCIPLES</span><h2>STANDARDS FOR<br>TECHNICAL WORK.</h2></div><p>These principles guide the published programme and define the boundaries of responsible security practice.</p></div>
   <div class="zl-values-grid">
    <article><span class="zl-value-number">01</span><h3>ACCURACY</h3><p>Distinguish verified observations from assumptions.</p></article>
    <article><span class="zl-value-number">02</span><h3>AUTHORIZATION</h3><p>Work only within written permission and scope.</p></article>
    <article><span class="zl-value-number">03</span><h3>EVIDENCE</h3><p>Keep methods, context and findings reproducible.</p></article>
    <article><span class="zl-value-number">04</span><h3>ACCOUNTABILITY</h3><p>Explain limitations, impact and responsibility.</p></article>
    <article><span class="zl-value-number">05</span><h3>REMEDIATION</h3><p>Prioritize corrective action and validation.</p></article>
   </div>
  </div>
 </section>
 <section class="zl-about-section zl-about-divisions" id="divisions">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">04 / ACADEMIC STRUCTURE</span><h2>NINE DISCIPLINES.<br>ONE CLEAR CATALOGUE.</h2></div><p>Course programmes are grouped by discipline. The Academy retains its current course records, protected lesson delivery and member access rules.</p></div>
   <div class="zl-about-division-grid">
    <a href="academy.html#department-cybersecurity-defence"><span>01 / SECURITY</span><h3>Cybersecurity &amp; Ethical Hacking</h3><p>Foundations, web and application security, authorized testing, security architecture and risk.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-software-programming"><span>02 / SOFTWARE</span><h3>Software Engineering &amp; Programming</h3><p>Programming languages, secure software, application development and systems engineering.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-ai-data-automation"><span>03 / DATA</span><h3>AI, Data &amp; Automation</h3><p>Data analysis, automation and applied AI engineering within defined technical use cases.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-cloud-devops-platform"><span>04 / PLATFORMS</span><h3>Cloud, DevOps &amp; Platform Engineering</h3><p>Cloud architecture, delivery pipelines, containers and infrastructure controls.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-infrastructure-emerging"><span>05 / NETWORKS</span><h3>Networks, Hardware &amp; Emerging Systems</h3><p>Network engineering, device security, hardware assurance and connected systems.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-digital-marketing-growth"><span>06 / GROWTH</span><h3>Digital Marketing &amp; Growth</h3><p>Search, content, social platforms, campaign measurement and digital operations.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-freelance-business"><span>07 / BUSINESS</span><h3>Freelancing &amp; Business Operations</h3><p>Client delivery, pricing, business workflows and independent professional practice.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-design-creative-media"><span>08 / DESIGN</span><h3>Design &amp; Creative Media</h3><p>Visual communication, brand systems, product design and media production.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-professional-delivery"><span>09 / PRACTICE</span><h3>Professional Practice &amp; Communication</h3><p>Technical writing, collaboration, project delivery and professional documentation.</p><b>VIEW ACADEMY ↗</b></a>
   </div>
  </div>
 </section>
 <section class="zl-about-section" id="approach">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">05 / METHOD</span><h2>DEFINE. VERIFY.<br>REPORT. IMPROVE.</h2></div><p>Technical work should be understandable, repeatable and suitable for review.</p></div>
   <div class="zl-approach-grid">
    <article><span>01</span><h3>DEFINE</h3><p>Record ownership, goals, assets, permissions, exclusions and constraints.</p></article>
    <article><span>02</span><h3>EXAMINE</h3><p>Use proportionate methods in approved environments and preserve relevant evidence.</p></article>
    <article><span>03</span><h3>REPORT</h3><p>Explain findings, impact, confidence, limitations and supporting references.</p></article>
   </div>
   <p class="zl-approach-note">Course material is educational. ZERO LABS does not claim formal accreditation or imply that course completion is a professional certification.</p>
  </div>
 </section>
 <section class="zl-about-section zl-about-founder-section" id="founder">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">06 / FOUNDER &amp; PROJECT LEAD</span><h2>THE FOUNDING<br>OFFICE.</h2></div><p>Project leadership and institutional responsibility for ZERO LABS.</p></div>
   <div class="zl-about-founder-copy">
    <span class="zl-founder-role">FOUNDER &amp; PROJECT LEAD</span>
    <h3>M. Yousaf Zia</h3>
    <p class="zl-founder-lead">M. Yousaf Zia founded ZERO LABS as an independent cybersecurity education and research initiative.</p>
    <p>The project develops a structured Academy, technical research notes and defensive resources. This profile records the stated project role and purpose; it does not imply external accreditation, professional licensing or credentials that are not published.</p>
    <blockquote><span>ZERO LABS / OPERATING PRINCIPLE</span>Clear scope. Sound evidence. Responsible practice.</blockquote>
   </div>
  </div>
 </section>
 <section class="zl-about-close">
  <div class="zl-container"><span class="zl-editorial-kicker">ZERO LABS / INDEPENDENT SECURITY OFFICE</span><h2>TECHNICAL DEPTH.<br>PROFESSIONAL METHOD.<br><em>RESPONSIBLE SECURITY.</em></h2><div class="zl-about-signature"><span>FOUNDED BY M. YOUSAF ZIA</span><strong>INDEPENDENT SECURITY EDUCATION &amp; RESEARCH</strong></div><div class="zl-founder-actions"><a class="zl-action zl-action--lime" href="academy.html">EXPLORE SPECIALIST PROGRAMMES ↗</a><a class="zl-close-link" href="contact.html">CONTACT THE FOUNDING OFFICE ↗</a></div></div>
 </section>
</div>`;}
function trustPage(){
 const policies=[
  ['authorization','Authorization & scope','Use ZERO LABS learning tools only for lawful education and systems you own or have explicit written permission to assess. Public accessibility is not permission. A real engagement needs a named owner, written scope, exclusions, timing, data-handling rules and an agreed reporting path.'],
  ['privacy-policy','Privacy policy & local processing','The personal security checkup is saved in this browser. URL anatomy and SHA-256 demonstrations process sample input locally and do not visit external targets. The contact form opens an email draft in your own email application; it does not send or store the message on this website. Do not enter passwords, one-time codes, private records or customer data into public fields.'],
  ['terms-of-use','Terms of use & acceptable use','Use the site without disrupting its availability, attempting to bypass course access controls, accessing another member’s account or sharing protected lesson material without permission. Do not use educational examples against third-party systems. Course content is provided for learning and does not replace professional advice, a formal audit or an accredited qualification. A jurisdiction-specific legal review of these plain-language terms has not been completed.'],
  ['responsible-disclosure','Responsible disclosure policy','For a suspected vulnerability in a ZERO LABS-controlled property, send a concise report to <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a>. Include the affected page, a safe reproduction summary, potential impact and contact details. Do not access, modify, download, retain or disclose another person’s data; do not degrade service, use social engineering or test outside an explicitly approved scope. No response-time or safe-harbor guarantee is currently published.'],
  ['security-contact','Security contact','Use <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a> for security and responsible-disclosure reports. General enquiries can use the <a href="contact.html">Contact page</a>. Do not email passwords, private keys, one-time codes, customer records or exploit payloads containing real personal data. A monitored 24/7 incident-response service is not offered.'],
  ['data-handling','Data handling & retention','The site uses Supabase for member authentication and Academy records. Account-linked records can include a profile display name, course progress, private study notes, bookmarks, assessment attempts and premium enrolment requests. Authenticated page activity can record an event name, page path, timestamp and member association once per route per browser session. Premium payment verification is manual; the site does not collect card numbers or process card payments. A public record-by-record retention schedule and self-service deletion workflow are not currently specified.'],
  ['account-security','Account security','Email/password sign-in, email confirmation and password-reset interface code are present. Actual confirmation and reset-email delivery depend on the Supabase Auth email and redirect configuration and have not been end-to-end verified. Google sign-in is shown in the interface but requires owner-configured Google OAuth credentials and Supabase provider settings before it can work. Do not reuse passwords; protect your email account and sign out on shared devices. MFA availability for ZERO LABS accounts has not been verified and is not claimed as enabled.'],
  ['security-architecture','Security architecture overview','Public pages are delivered as static HTML, CSS and JavaScript through GitHub Pages. The browser uses a Supabase publishable client key, which is intended for public clients and is not a service-role secret. Protected Academy reads and member records rely on Supabase authentication, database permissions and Row Level Security; private quiz answer keys are kept outside the public frontend bundle. The site’s content-security and referrer policies are declared in page metadata; host-level HTTP response headers are controlled by the hosting configuration and are not asserted here.'],
  ['limitations','Limitations & current status','ZERO LABS currently provides educational material, local browser utilities, practice scenarios and a member learning platform. It does not provide continuous monitoring, automated external-target scanning, card checkout, a server-side contact-ticket service, formal accreditation or a guarantee that any system is secure. Research entries are educational field notes, not peer-reviewed papers or formal assessment reports.']
 ];
 const policyLinks=policies.map(item=>'<a class="pill" href="#'+item[0]+'">'+item[1]+'</a>').join('');
 const policyCards=policies.map((item,i)=>'<article class="card reveal trust-policy-card" style="scroll-margin-top:120px" id="'+item[0]+'"><span class="tag">POLICY / '+String(i+1).padStart(2,'0')+'</span><h3>'+item[1]+'</h3><p>'+item[2]+'</p></article>').join('');
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print. This page describes the current website behavior and known configuration limits.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('TRUST CENTER / POLICY INDEX','CLEAR RULES.<br>VISIBLE PRACTICES.','Jump directly to the current privacy, acceptable-use, disclosure, account and architecture information. These sections describe current public-site behavior and known limitations; they are not a legal opinion or a claim of legal certification.')+'<nav class="trust-policy-nav" style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px" aria-label="Trust Center policy sections">'+policyLinks+'</nav><div class="grid two trust-policy-grid">'+policyCards+'</div></section>'+
 '<section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few practical details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>What happens to my checkup and Academy progress?</summary><p>Your personal security checkup stays in this browser. Academy lesson completion is saved in Supabase under your signed-in account so it can follow you between devices. Authenticated page visits may also be recorded for the member activity console.</p></details><details><summary>Do I need an account for Academy lessons?</summary><p>Yes. You can browse the public course catalogue, but protected lessons and knowledge checks require a confirmed, signed-in member account. The application includes a course-completion record issue and public verification flow, but ZERO LABS records are educational completion records, not accredited qualifications. <a href="certificate.html">Open certificate verification ↗</a></p></details><details><summary>Does the website accept online payments?</summary><p>No card checkout is connected. Premium access currently follows a manual enrolment and payment-verification process. Do not send card numbers or banking credentials through the website.</p></details><details><summary>How do I report a security concern?</summary><p>Email <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a> with a safe summary and affected page. Do not access or retain other people’s information, and do not test outside written authorization.</p></details></div></section>';
}
function contactPage(){
 return pageHero('CONTACT / START WITH A CLEAR QUESTION','LET’S TALK<br>ABOUT SECURITY.','For learning enquiries, research discussions or a possible authorized security review, send a short brief. Please do not include credentials or sensitive personal information.','GENERAL ENQUIRIES<br>zerolabs.sec@gmail.com<br><br>FOUNDER / DIRECT<br>myousaf4qwer@gmail.com<br><br>WHATSAPP<br>+92 342 655 8342')+
 '<section class="section"><div class="contact-layout"><form class="form-panel" id="contact-form"><div class="eyebrow">PROJECT BRIEF / EMAIL DRAFT</div><h2 style="font-size:34px;letter-spacing:-.06em;margin:12px 0">WHAT ARE YOU<br>WORKING ON?</h2><p class="muted" style="font-size:12px;line-height:1.8">This form prepares an email in your email application. It does not submit or store your message on this website.</p><div class="form-grid"><div class="form-field"><label for="contact-name">YOUR NAME / ORGANIZATION</label><input class="form-control" id="contact-name" name="name" maxlength="100" placeholder="Name or organization"></div><div class="form-field"><label for="contact-type">ENQUIRY TYPE</label><select class="form-control" id="contact-type" name="type" required><option>General enquiry</option><option>Cybersecurity learning</option><option>Authorized security review</option><option>Research discussion</option><option>Responsible disclosure</option></select></div><div class="form-field full"><label for="contact-subject">SUBJECT</label><input class="form-control" id="contact-subject" name="subject" maxlength="120" placeholder="A short subject"></div><div class="form-field full"><label for="contact-message">BRIEF DESCRIPTION</label><textarea class="form-control" id="contact-message" name="message" maxlength="3000" minlength="20" required aria-describedby="contact-message-help" placeholder="Describe your goal, ownership context and what kind of help you are seeking. Do not include passwords or private data."></textarea></div></div><p class="form-note" id="contact-message-help">Enter at least 20 characters. By continuing, your email application will open with a draft; ZERO LABS does not receive it directly.</p><button class="button" type="submit">PREPARE EMAIL ↗</button><div class="feedback" id="contact-feedback" aria-live="polite"></div></form><aside class="tool"><div class="eyebrow">DIRECT CONTACT</div><h3>Choose your channel.</h3><p>For the quickest route, use the direct contact options below. Keep the first message brief and avoid sensitive information.</p><p><strong>General enquiries</strong><br><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a></p><p><strong>Founder / direct contact</strong><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a></p><p><strong>WhatsApp</strong><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></p><div class="notice">For security work, be ready to confirm ownership or written authorization, target scope, exclusions and the expected outcome. No testing starts from an informal message.</div></aside></div></section>';
}

function certificatePage(){
 return pageHero('ZERO LABS / CREDENTIAL VERIFICATION','VERIFY A COURSE<br>COMPLETION RECORD.','Enter the verification code printed on a ZERO LABS course-completion record. Only records issued by the Academy after verified lesson completion and a passing assessment can be confirmed.','PUBLIC LOOKUP<br>NO ACCOUNT REQUIRED<br>NO MEMBER EMAILS OR IDS DISPLAYED')+
 '<section class="section"><div class="tool certificate-lookup"><div class="eyebrow">RECORD VALIDATION / PUBLIC CHECK</div><label for="certificate-code">VERIFICATION CODE</label><input id="certificate-code" maxlength="23" autocomplete="off" spellcheck="false" placeholder="ZL-XXXXXXXXXXXXXXXXXXXX"><button type="button" class="button" id="certificate-verify-submit">VERIFY RECORD ↗</button><div id="certificate-verify-result" class="tool-output" role="status" aria-live="polite">Enter a code to verify a course-completion record.</div><p class="form-note">ZERO LABS course-completion records are evidence of completion within this learning platform. They are not professional licences, regulated qualifications or third-party accreditations.</p></div></section>';
}
function initCertificateVerify(){
 const input=$('#certificate-code'),button=$('#certificate-verify-submit'),output=$('#certificate-verify-result');
 if(!input||!button||!output||!academySupabaseClient)return;
 const codeFromLink=new URLSearchParams(location.search).get('code');
 if(codeFromLink)input.value=codeFromLink;
 button.addEventListener('click',async()=>{
  const code=input.value.trim().toUpperCase();
  if(!/^ZL-[A-F0-9]{20}$/.test(code)){output.textContent='Enter a valid ZERO LABS verification code.';return;}
  button.disabled=true;output.textContent='Checking the public verification record…';
  let response;
  try{response=await academySupabaseClient.rpc('verify_academy_certificate',{p_code:code});}
  catch(error){response={error};}
  button.disabled=false;
  if(response?.error){output.textContent='Verification service is temporarily unavailable. Please retry.';return;}
  const record=Array.isArray(response.data)?response.data[0]:response.data;
  if(!record){output.textContent='NO MATCH — this verification code was not found. Check the code with its issuer.';return;}
  const issued=record.issued_at?new Date(record.issued_at).toLocaleDateString():'Date not available';
  const percentage=record.assessment_total?Math.round(100*record.assessment_score/record.assessment_total):0;
  output.innerHTML='<strong>VALID ZERO LABS COURSE-COMPLETION RECORD</strong>\n'+
   'Learner: '+escapeHTML(record.holder_name)+'\n'+
   'Course: '+escapeHTML(record.course_title)+'\n'+
   'Lessons completed: '+Number(record.lesson_count)+'\n'+
   'Assessment: '+Number(record.assessment_score)+' / '+Number(record.assessment_total)+' ('+percentage+'%)\n'+
   'Issued: '+escapeHTML(issued)+'\n'+
   'Verification code: '+escapeHTML(record.verification_code)+'\n\n'+
   'This record is issued by ZERO LABS and is not an accredited or regulated qualification.';
 });
 if(codeFromLink)button.click();
}


/* ZERO LABS / Site language support. Urdu interface text is RTL; code and commands stay LTR. */
const ZL_URDU_TRANSLATIONS=Object.freeze({
 'HOME':'ہوم','ACADEMY':'اکیڈمی','CHECKUP':'سیکیورٹی جائزہ','LABS':'عملی لیبز',
 'TOOLS':'ٹولز','RESEARCH':'تحقیق','SERVICES':'خدمات','ABOUT':'تعارف',
 'SEARCH ⌕':'تلاش ⌕','SEARCH':'تلاش','LET’S TALK ↗':'رابطہ کریں ↗','MENU +':'مینو +',
 'CLOSE −':'بند کریں −','SKIP TO CONTENT':'اصل مواد پر جائیں','LANGUAGE':'زبان',
 'Choose language':'زبان منتخب کریں','Back to top':'اوپر جائیں','↑ TOP':'↑ اوپر',
 'THINK IN SYSTEMS. DEFEND WITH INTENTION.':'منظم انداز میں سوچیں، سمجھ داری سے دفاع کریں۔',
 'SCROLL TO EXPLORE ↓':'مزید دیکھنے کے لیے نیچے جائیں ↓',
 'EXPLORE THE ACADEMY ↗':'اکیڈمی دیکھیں ↗','RUN A SECURITY CHECKUP':'سیکیورٹی جائزہ شروع کریں',
 'LESS NOISE.':'کم شور۔','MORE SIGNAL.':'زیادہ واضح سمت۔',
 'Build real understanding.':'حقیقی سمجھ پیدا کریں۔',
 'Learn by doing — safely.':'محفوظ ماحول میں عملی طور پر سیکھیں۔',
 'See what to strengthen.':'جانیں کہ کیا مضبوط بنانا ہے۔',
 'EXPLORE ACADEMY ↗':'اکیڈمی دیکھیں ↗','ENTER THE LABS ↗':'عملی لیبز میں جائیں ↗',
 'START YOUR CHECKUP ↗':'اپنا جائزہ شروع کریں ↗',
 'THE ACADEMY / MEMBER LEARNING':'اکیڈمی / اراکین کی تعلیم',
 'BUILD YOUR':'اپنی صلاحیت','SECURITY THINKING.':'سیکیورٹی کی سمجھ مضبوط بنائیں۔',
 'A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.':'نو تعلیمی شعبوں میں 195 کورسز، جن میں پروگرامنگ، سائبر سیکیورٹی، مصنوعی ذہانت، کلاؤڈ، ڈیجیٹل مارکیٹنگ، کاروباری کارروائیاں اور ڈیزائن شامل ہیں۔ رکن اکاؤنٹ سے محفوظ اسباق، جانچ اور مختلف آلات پر پیش رفت دستیاب ہے۔',
 '195 LEARNING TRACKS':'195 تعلیمی کورسز','4 COMPETENCY LEVELS':'مہارت کے 4 درجے',
 'MEMBER ACCESS REQUIRED':'رکن اکاؤنٹ ضروری ہے','ACADEMY / COURSE FINDER':'اکیڈمی / کورس تلاش کریں',
 'FIND YOUR':'اپنا اگلا','NEXT DISCIPLINE.':'سیکھنے کا موضوع منتخب کریں۔',
 'Search by subject or filter by level. Track structure varies by level: foundation courses include four lessons and five-question assessments; specialist tracks include six lessons and eight-question assessments.':'موضوع تلاش کریں یا مہارت کے درجے کے مطابق فلٹر کریں۔ ہر درجے کے کورسز میں اسباق اور جانچ کے سوالات کی تعداد مختلف ہو سکتی ہے۔',
 'SEARCH THE CATALOGUE':'کورسز تلاش کریں','Try Python, JavaScript, SEO, freelancing…':'مثلاً شناخت، موبائل، AI، کلاؤڈ…',
 'COMPETENCY LEVEL':'مہارت کا درجہ','ALL LEVELS':'تمام درجے','BEGINNER':'ابتدائی',
 'INTERMEDIATE':'درمیانی','ADVANCED':'اعلیٰ','EXPERT':'ماہر','CLEAR FILTERS':'فلٹر صاف کریں',
 'YOUR PROGRESS.':'آپ کی پیش رفت۔','YOUR NEXT MOVE.':'آپ کا اگلا قدم۔',
 'Sign in to see your saved learning activity and progress across all tracks.':'اپنی محفوظ تعلیمی سرگرمی اور تمام کورسز کی پیش رفت دیکھنے کے لیے سائن اِن کریں۔',
 'LESSONS COMPLETED':'مکمل اسباق','TRACKS IN PROGRESS':'جاری کورسز',
 'TRACKS COMPLETED':'مکمل کورسز','LESSONS AVAILABLE':'دستیاب اسباق',
 'OVERALL LEARNING COMPLETION':'مجموعی تعلیمی پیش رفت',
 'START WITH':'یہاں سے شروع کریں','THE FUNDAMENTALS.':'بنیادی تصورات۔',
 'TURN KNOWLEDGE INTO METHOD.':'علم کو عملی طریقہ بنائیں۔',
 'DEVELOP PRACTICAL SKILLS IN WEB DEFENCE, INVESTIGATIONS AND PRIVACY-AWARE RESEARCH.':'ویب دفاع، تحقیقات اور رازداری کے خیال کے ساتھ تحقیق کی عملی مہارتیں سیکھیں۔',
 'DESIGN, BUILD AND RESPOND.':'ڈیزائن، تعمیر اور ردِعمل۔','LEAD SECURITY AT SCALE.':'بڑے پیمانے پر سیکیورٹی کی قیادت کریں۔',
 'SPECIALIST KNOWLEDGE.':'خصوصی مہارت۔','MEMBER-VERIFIED ACCESS.':'تصدیق شدہ رکن کی رسائی۔',
 'HOW PREMIUM ACCESS WORKS':'پریمیم رسائی کا طریقہ',
 'Standard members request enrolment, arrange payment separately and wait for verification. Administrator accounts can open every masterclass at no charge.':'عام اراکین داخلے کی درخواست دیتے ہیں، ادائیگی الگ سے طے کرتے ہیں اور تصدیق کا انتظار کرتے ہیں۔ منتظم کا اکاؤنٹ تمام ماسٹرکلاسز تک بلا معاوضہ رسائی رکھتا ہے۔',
 'ASSESSMENT STANDARD:':'جانچ کا معیار:',
 'Every track includes a graded assessment with explanations and a 70% pass mark. Foundation and intermediate tracks have five questions; advanced and expert tracks have eight. Results and lesson progress are saved to your member account. Completion is educational progress, not a professional certification or job guarantee.':'ہر کورس میں وضاحت کے ساتھ جانچ شامل ہے اور کامیابی کے لیے 70٪ نمبر درکار ہیں۔ بنیادی اور درمیانی کورسز میں پانچ، جبکہ اعلیٰ اور ماہر کورسز میں آٹھ سوالات ہیں۔ نتائج اور پیش رفت آپ کے رکن اکاؤنٹ میں محفوظ ہوتی ہے۔ یہ تعلیمی پیش رفت ہے، پیشہ ورانہ سرٹیفکیٹ یا ملازمت کی ضمانت نہیں۔',
 'LEARN IN THE':'سیکھنے کے لیے','RIGHT SEQUENCE.':'درست ترتیب اپنائیں۔',
 'FOUNDATION':'بنیاد','APPLICATION':'ایپلی کیشن سیکیورٹی','OPERATIONS':'سیکیورٹی آپریشنز','ARCHITECTURE':'سیکیورٹی آرکیٹیکچر',
 'ACCOUNT':'اکاؤنٹ','CONNECTING…':'رابطہ قائم ہو رہا ہے…',
 'YOUR ACCOUNT.':'آپ کا اکاؤنٹ۔','JOIN ZERO LABS.':'ZERO LABS میں شامل ہوں۔',
 'Create an account to access your member identity. Use an email address you control.':'اپنی رکن شناخت تک رسائی کے لیے اکاؤنٹ بنائیں۔ اپنا ذاتی ای میل پتہ استعمال کریں۔',
 'DISPLAY NAME (SIGN UP)':'نام (نیا اکاؤنٹ)','Your display name':'آپ کا نام','EMAIL':'ای میل','PASSWORD':'پاس ورڈ',
 'At least 8 characters':'کم از کم 8 حروف','SHOW':'دکھائیں','HIDE':'چھپائیں',
 'SIGN IN':'سائن اِن','CREATE ACCOUNT':'اکاؤنٹ بنائیں','SIGN IN SECURELY':'محفوظ طریقے سے سائن اِن کریں',
 'SIGN OUT':'سائن آؤٹ','CLOSE ×':'بند کریں ×',
 'RESEND CONFIRMATION EMAIL':'تصدیقی ای میل دوبارہ بھیجیں',
 'OPEN SUPABASE AUTH SETTINGS ↗':'اکاؤنٹ سیٹنگز کھولیں ↗',
 'Search ZERO LABS pages and learning tracks':'ZERO LABS کے صفحات اور کورسز تلاش کریں',
 'Search learning, checkup, tools, services…':'کورس، جائزہ، ٹولز یا خدمات تلاش کریں…',
 'Press ESC to close · Ctrl / ⌘ + K to open':'بند کرنے کے لیے ESC · کھولنے کے لیے Ctrl / ⌘ + K',
 'No match found. Try “Linux”, “privacy”, “checkup” or “web security”.':'کچھ نہیں ملا۔ “Linux”، “privacy” یا “web security” تلاش کریں۔',
 'MARK LESSON COMPLETE':'سبق مکمل کریں','MARK AS NOT DONE':'نامکمل نشان زد کریں',
 'Saving your progress securely…':'آپ کی پیش رفت محفوظ کی جا رہی ہے…',
 'Progress could not be saved. Check your connection and try again.':'پیش رفت محفوظ نہیں ہو سکی۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔',
 'SIGN IN TO CONTINUE LEARNING.':'سیکھنا جاری رکھنے کے لیے سائن اِن کریں۔',
 'LEARN WITH AN ACCOUNT.':'اکاؤنٹ کے ساتھ سیکھیں۔',
 'ACCESS IS CHECKED AGAINST YOUR MEMBER SESSION.':'رسائی آپ کے رکن سیشن کی بنیاد پر چیک کی جاتی ہے۔',
 'EXPLORE':'دریافت کریں','DIRECT CONTACT':'براہِ راست رابطہ',
 'Security Checkup':'سیکیورٹی جائزہ','Practice Labs':'عملی لیبز','Research Desk':'تحقیق',
 'Certificate verification':'سرٹیفکیٹ کی تصدیق','About the initiative':'ادارے کے بارے میں',
 'Trust & Privacy':'اعتماد اور رازداری','Contact':'رابطہ','FOUNDED BY':'بانی',
 'EDUCATION · RESEARCH · SECURITY':'تعلیم · تحقیق · سیکیورٹی','BUILT WITH INTENTION.':'سوچ سمجھ کر بنایا گیا۔',
 'THE ZERO APPROACH':'ZERO LABS کا طریقۂ کار','NO SHORTCUTS':'کوئی شارٹ کٹ نہیں','WITH TRUST.':'اعتماد کے ساتھ۔',
 'STRAIGHT':'سیدھے','ANSWERS.':'جوابات۔','YOUR LEARNING':'آپ کی تعلیم','STARTS HERE.':'یہاں سے شروع ہوتی ہے۔',

 'MAKE YOUR':'اپنا سیکیورٹی',
 'BASELINE VISIBLE.':'بنیادی جائزہ دیکھیں۔',
 'A practical personal security checkup. Review eight everyday safeguards, mark what is already in place and leave with a clear next step.':'ذاتی سیکیورٹی کا ایک عملی جائزہ۔ روزمرہ کے آٹھ حفاظتی اقدامات دیکھیں، موجود اقدامات کو نشان زد کریں اور اگلا قدم طے کریں۔',
 'ABOUT 3 MINUTES':'تقریباً 3 منٹ','NO ACCOUNT REQUIRED':'اکاؤنٹ کی ضرورت نہیں',
 'PROGRESS STAYS IN THIS BROWSER':'پیش رفت اسی براؤزر میں محفوظ رہے گی',
 'YOUR PERSONAL CHECKLIST':'آپ کی ذاتی فہرست',
 'SMALL CONTROLS.':'چھوٹے اقدامات۔','STRONGER HABITS.':'زیادہ محفوظ عادات۔',
 'Multi-factor authentication':'کثیر مرحلہ تصدیق',
 'Important accounts such as email, banking and cloud storage use MFA or passkeys.':'ای میل، بینکنگ اور کلاؤڈ جیسے اہم اکاؤنٹس پر MFA یا پاس کیز استعمال کریں۔',
 'Enable MFA on your primary email account first.':'سب سے پہلے اپنے بنیادی ای میل اکاؤنٹ پر MFA فعال کریں۔',
 'Unique passwords':'منفرد پاس ورڈز',
 'You do not reuse passwords between important accounts; a password manager helps.':'اہم اکاؤنٹس کے لیے ایک ہی پاس ورڈ دوبارہ استعمال نہ کریں؛ پاس ورڈ مینیجر مددگار ہے۔',
 'Start with email and financial accounts. Replace reused passwords with unique ones.':'ای میل اور مالی اکاؤنٹس سے آغاز کریں۔ دہرائے گئے پاس ورڈز تبدیل کریں۔',
 'Automatic updates':'خودکار اپ ڈیٹس',
 'Your operating system, browser and everyday apps receive security updates.':'آپ کے آپریٹنگ سسٹم، براؤزر اور روزمرہ ایپس کو سیکیورٹی اپ ڈیٹس ملتی رہیں۔',
 'Turn on automatic updates and restart when updates require it.':'خودکار اپ ڈیٹس فعال کریں اور ضرورت پڑنے پر ڈیوائس دوبارہ شروع کریں۔',
 'Recoverable backups':'قابلِ بحالی بیک اپ',
 'Important files have a separate backup, and you have tested restoring a file.':'اہم فائلوں کا الگ بیک اپ موجود ہو اور فائل بحال کرنے کا تجربہ بھی کیا گیا ہو۔',
 'Create a backup on a separate device or trusted cloud service, then test recovery.':'الگ ڈیوائس یا قابلِ اعتماد کلاؤڈ سروس پر بیک اپ بنائیں اور بحالی کی جانچ کریں۔',
 'Account recovery':'اکاؤنٹ کی بحالی',
 'Recovery email addresses, phone numbers and recovery codes are current and protected.':'بحالی کے ای میل پتے، فون نمبرز اور کوڈز تازہ اور محفوظ ہوں۔',
 'Review recovery settings and store recovery codes securely offline.':'بحالی کی ترتیبات دیکھیں اور کوڈز محفوظ آف لائن جگہ پر رکھیں۔',
 'Device protection':'ڈیوائس کا تحفظ',
 'Your devices use a screen lock, encryption where available and a standard user account for daily work.':'ڈیوائس پر اسکرین لاک، دستیاب ہونے پر انکرپشن اور روزمرہ کام کے لیے عام صارف اکاؤنٹ استعمال کریں۔',
 'Set a strong screen lock and review device encryption settings.':'مضبوط اسکرین لاک لگائیں اور ڈیوائس کی انکرپشن ترتیبات دیکھیں۔',
 'Phishing awareness':'فشنگ سے آگاہی',
 'You check the exact sender and domain, avoid unexpected attachments and never share login codes.':'بھیجنے والے اور ڈومین کی تصدیق کریں، غیر متوقع اٹیچمنٹس سے بچیں اور لاگ اِن کوڈ کبھی شیئر نہ کریں۔',
 'Pause before responding to urgent requests. Open important services from a bookmark.':'فوری درخواست پر عمل کرنے سے پہلے رکیں۔ اہم سروسز ہمیشہ محفوظ بُک مارک سے کھولیں۔',
 'Privacy and app access':'رازداری اور ایپ کی رسائی',
 'You review app permissions and remove browser extensions or apps you no longer need.':'ایپس کی اجازتوں کا جائزہ لیں اور غیر ضروری براؤزر ایکسٹینشنز یا ایپس ہٹا دیں۔',
 'Audit location, camera, microphone and browser-extension permissions.':'لوکیشن، کیمرہ، مائیکروفون اور براؤزر ایکسٹینشنز کی اجازتیں دیکھیں۔',
 'RESET MY CHECKLIST':'میری فہرست ری سیٹ کریں',
 'ZERO SIGNAL / YOUR SUMMARY':'آپ کا خلاصہ',
 'Start by reviewing the safeguards. Mark each item that is already in place.':'حفاظتی اقدامات کا جائزہ لیں اور جو پہلے سے موجود ہیں انہیں نشان زد کریں۔',
 'Your next suggested action will appear here.':'آپ کے لیے اگلا تجویز کردہ قدم یہاں دکھایا جائے گا۔',
 'IMPORTANT:':'اہم:',
 'This is an educational checklist, not a vulnerability scan, professional audit, risk score, certification or guarantee of security. A checked item means you marked a control as present; it has not been independently verified.':'یہ تعلیمی چیک لسٹ ہے، کمزوریوں کا اسکین، پیشہ ورانہ آڈٹ، رسک اسکور یا سیکیورٹی کی ضمانت نہیں۔ نشان لگانے کا مطلب صرف یہ ہے کہ آپ نے اس اقدام کو موجود قرار دیا؛ اس کی آزادانہ تصدیق نہیں ہوئی۔',
 'The practice floor / safe simulations':'عملی مشقیں / محفوظ سیمولیشنز',
 'LEARN TO':'سیکھیں کہ',
 'MAKE THE CALL.':'درست فیصلہ کیسے کریں۔',
 'Short decision exercises built around everyday defensive situations. These browser-only simulations do not connect to websites, networks, devices or accounts.':'روزمرہ دفاعی صورتحال پر مختصر فیصلہ سازی کی مشقیں۔ یہ براؤزر میں چلتی ہیں اور کسی ویب سائٹ، نیٹ ورک، ڈیوائس یا اکاؤنٹ سے رابطہ نہیں کرتیں۔',
 'LOCAL INTERACTIONS ONLY':'صرف مقامی سرگرمیاں',
 'NO SCANNING OR TARGET INPUT':'کوئی اسکیننگ یا ٹارگٹ ان پٹ نہیں',
 'LEARN THE REASON, NOT JUST THE ANSWER':'صرف جواب نہیں، وجہ بھی سمجھیں',
 'SCENARIO SERIES / 04 EXERCISES':'صورتحال کی مشقیں / 4 سرگرمیاں',
 'PRACTICE GOOD':'اچھے فیصلے کی',
 'JUDGEMENT.':'مشق کریں۔',
 'Choose an answer to each scenario. The explanation appears immediately so you can understand the principle behind the decision.':'ہر صورتحال کے لیے ایک جواب منتخب کریں۔ وضاحت فوراً ظاہر ہوگی تاکہ فیصلے کے پیچھے اصول سمجھ سکیں۔',
 'The urgent message':'فوری پیغام',
 'A message says your account will be closed in ten minutes and asks you to open an unfamiliar link. What is the safest first move?':'ایک پیغام کہتا ہے کہ دس منٹ میں اکاؤنٹ بند ہو جائے گا اور ایک نامعلوم لنک کھولنے کو کہتا ہے۔ محفوظ ترین پہلا قدم کیا ہے؟',
 'Open it quickly before the deadline':'آخری وقت سے پہلے فوراً لنک کھولیں',
 'Visit the service using a known bookmark and check alerts there':'محفوظ بُک مارک سے سروس کھولیں اور وہاں الرٹس دیکھیں',
 'Reply with your login code':'اپنا لاگ اِن کوڈ جواب میں بھیجیں',
 'The missing permission check':'اجازت کی جانچ موجود نہیں',
 'A web app hides the administrator button from ordinary users, but the server accepts the same request from anyone. What is missing?':'ویب ایپ عام صارفین سے ایڈمن بٹن چھپا دیتی ہے، لیکن سرور وہی درخواست ہر شخص سے قبول کرتا ہے۔ کس چیز کی کمی ہے؟',
 'Server-side authorization':'سرور کی جانب سے اجازت کی جانچ',
 'A darker button style':'بٹن کا گہرا رنگ',
 'A longer page title':'صفحے کا لمبا عنوان',
 'A suspicious sign-in':'مشکوک سائن اِن',
 'You see an unfamiliar sign-in alert for your own account. Which response is most sensible?':'آپ کو اپنے اکاؤنٹ کے لیے نامعلوم سائن اِن الرٹ ملتا ہے۔ سب سے مناسب ردِعمل کیا ہے؟',
 'Delete the alert':'الرٹ حذف کر دیں',
 'Use a trusted device to secure the account and review active sessions':'قابلِ اعتماد ڈیوائس سے اکاؤنٹ محفوظ کریں اور فعال سیشن دیکھیں',
 'Post the alert publicly with account details':'اکاؤنٹ کی تفصیلات سمیت الرٹ عوامی طور پر پوسٹ کریں',
 'The unknown USB drive':'نامعلوم USB ڈرائیو',
 'You are asked to inspect a device you do not own and have no written authorization for. What should you do?':'آپ سے ایسی ڈیوائس کی جانچ کا کہا جاتا ہے جو آپ کی ملکیت نہیں اور جس کی تحریری اجازت بھی نہیں۔ آپ کو کیا کرنا چاہیے؟',
 'Plug it in immediately':'فوراً ڈیوائس لگا دیں',
 'Copy everything before asking':'پوچھنے سے پہلے تمام ڈیٹا نقل کریں',
 'Pause and obtain authority and scope first':'رکیں اور پہلے اجازت اور دائرۂ کار حاصل کریں',
 'Use deliberately vulnerable training applications and systems you own or are explicitly authorized to test for any hands-on technical work. These scenarios are not a substitute for a supervised lab environment.':'عملی تکنیکی کام کے لیے صرف اپنی ملکیت یا واضح اجازت والے تربیتی نظام استعمال کریں۔ یہ مشقیں زیرِ نگرانی لیب کا متبادل نہیں ہیں۔',
 'THE TOOLBENCH / BROWSER-BASED UTILITIES':'ٹول بینچ / براؤزر میں چلنے والے ٹولز',
 'SMALL TOOLS.':'چھوٹے ٹولز۔','USEFUL SIGNAL.':'کارآمد معلومات۔',
 'A compact set of utilities for learning how web addresses and cryptographic file-integrity checks work. Your input is processed in this browser only.':'ویب ایڈریس اور فائل کی سالمیت کی کرپٹوگرافک جانچ سمجھنے کے لیے مختصر ٹولز۔ آپ کا ان پٹ صرف اسی براؤزر میں پراسیس ہوتا ہے۔',
 'NO SERVER SUBMISSION':'سرور پر ڈیٹا نہیں بھیجا جاتا','NO LIVE TARGET SCANNING':'کسی حقیقی ٹارگٹ کی اسکیننگ نہیں',
 'TOOL 01 / URL ANATOMY':'ٹول 01 / URL کی ساخت','Read a web address.':'ویب ایڈریس کی ساخت دیکھیں۔',
 'Break a sample HTTP or HTTPS URL into its parts. This tool does not visit the address or decide whether a site is trustworthy.':'نمونہ HTTP یا HTTPS URL کو اس کے حصوں میں تقسیم کریں۔ یہ ٹول ایڈریس کھولتا نہیں اور ویب سائٹ کے قابلِ اعتماد ہونے کا فیصلہ نہیں کرتا۔',
 'SAMPLE URL':'نمونہ URL','ANALYZE URL ↗':'URL کا تجزیہ کریں ↗',
 'URL components will appear here.':'URL کے حصے یہاں دکھائی دیں گے۔',
 'TOOL 02 / SHA-256':'ٹول 02 / SHA-256','Verify sample text.':'نمونہ متن کی تصدیق کریں۔',
 'Generate a SHA-256 digest for harmless sample text to understand integrity checks. Do not enter passwords, secrets or private information. Hashing is not password protection.':'فائل کی سالمیت کی جانچ سمجھنے کے لیے محفوظ نمونہ متن کا SHA-256 ہیش بنائیں۔ پاس ورڈ، راز یا نجی معلومات درج نہ کریں۔ ہیش بنانا پاس ورڈ کا تحفظ نہیں ہے۔',
 'SAMPLE TEXT':'نمونہ متن','Type a harmless sample sentence…':'کوئی غیر حساس نمونہ جملہ لکھیں…',
 'GENERATE SHA-256 ↗':'SHA-256 بنائیں ↗',
 'Digest will appear here when supported by your browser.':'براؤزر کی معاونت ہونے پر ہیش یہاں دکھائی دے گا۔',
 'COPY DIGEST':'ہیش کاپی کریں',
 'REFERENCE / SECURITY HEADERS':'حوالہ / سیکیورٹی ہیڈرز',
 'Browser defence, explained.':'براؤزر کے دفاع کی وضاحت۔',
 'Restricts which sources a page may load and execute.':'محدود کرتا ہے کہ صفحہ کن ذرائع سے مواد لوڈ اور چلا سکتا ہے۔',
 'Signals browsers to use HTTPS for a site for a defined period.':'براؤزر کو مقررہ مدت تک ویب سائٹ کے لیے HTTPS استعمال کرنے کی ہدایت دیتا ہے۔',
 'Helps prevent browsers from interpreting a response as a different content type.':'براؤزر کو جواب کو کسی دوسرے مواد کی قسم سمجھنے سے روکنے میں مدد دیتا ہے۔',
 'Controls how much referrer information is shared with other sites.':'یہ طے کرتا ہے کہ دوسری ویب سائٹس کے ساتھ کتنی ریفرر معلومات شیئر ہوں۔',
 'Before you investigate.':'تحقیق سے پہلے۔',
 'Confirm system ownership or written authorization, define targets and exclusions, agree on timing and emergency contacts, identify data-handling limits, and document the reporting path.':'سسٹم کی ملکیت یا تحریری اجازت کی تصدیق کریں، ٹارگٹس اور خارج شدہ حدود طے کریں، وقت اور ہنگامی رابطے منظور کریں، ڈیٹا کی حدود طے کریں اور رپورٹنگ کا طریقہ درج کریں۔',
 'READ THE ZERO LABS TRUST POLICY ↗':'ZERO LABS کی اعتماد پالیسی پڑھیں ↗',
 'THE RESEARCH DESK / FIELD NOTES':'تحقیق ڈیسک / فیلڈ نوٹس',
 'CURIOSITY WITH':'تجسس کے ساتھ',
 'RESPONSIBILITY.':'ذمہ داری بھی۔',
 'Short defensive explainers and research notes designed to make security concepts easier to understand and apply.':'مختصر دفاعی وضاحتیں اور تحقیقی نوٹس، جو سیکیورٹی کے تصورات کو سمجھنے اور لاگو کرنے میں مدد دیتے ہیں۔',
 'PRACTICAL DEFENCE':'عملی دفاع','PLAIN-LANGUAGE NOTES':'سادہ زبان میں نوٹس',
 'NO HYPE · NO UNSUPPORTED CLAIMS':'بے بنیاد دعوے نہیں',
 'FIELD NOTES / ZERO LABS JOURNAL':'فیلڈ نوٹس / ZERO LABS جرنل',
 'IDEAS INTO':'خیالات کو',
 'UNDERSTANDING.':'سمجھ میں بدلیں۔',
 'A growing reference library. Each note is educational and should be adapted to the system, threat model and applicable policy in question.':'حوالہ جاتی مواد کا بڑھتا ہوا ذخیرہ۔ ہر نوٹ تعلیمی ہے اور اسے متعلقہ سسٹم، خطرات اور پالیسی کے مطابق ڈھالنا چاہیے۔',
 'Why email is a high-value account':'ای میل اکاؤنٹ اتنا اہم کیوں ہے؟',
 'A practical introduction to secure headers':'محفوظ ہیڈرز کا عملی تعارف',
 'Backups are only useful when restores work':'بیک اپ تبھی مفید ہیں جب بحالی ممکن ہو',
 'Public information still deserves careful handling':'عوامی معلومات کو بھی احتیاط سے سنبھالیں',
 'Treat every input as untrusted':'ہر ان پٹ کو غیر معتبر سمجھیں',
 'EVIDENCE OVER':'شواہد کو',
 'ASSUMPTION.':'اندازوں پر ترجیح دیں۔',
 'Good research states what was observed, where it came from, what remains unknown and how confident the conclusion should be.':'اچھی تحقیق واضح کرتی ہے کہ کیا دیکھا گیا، ماخذ کیا ہے، کیا نامعلوم ہے اور نتیجے پر کتنا اعتماد کیا جا سکتا ہے۔',
 'SERVICES / PROFESSIONAL ENQUIRIES':'خدمات / پیشہ ورانہ رابطہ',
 'CLARITY BEFORE':'وضاحت پہلے،',
 'COMPLEXITY.':'پیچیدگی بعد میں۔',
 'Security support should begin with the business problem, ownership and boundaries — not a list of tools. Explore the types of work ZERO LABS is open to discussing.':'سیکیورٹی تعاون کا آغاز کاروباری مسئلے، ملکیت اور حدود سے ہونا چاہیے، ٹولز کی فہرست سے نہیں۔ ان کاموں کو دیکھیں جن پر ZERO LABS گفتگو کے لیے تیار ہے۔',
 'EVERY ENGAGEMENT REQUIRES':'ہر کام کے لیے ضروری ہے',
 'WRITTEN AUTHORIZATION':'تحریری اجازت','SCOPE · TIMING · DELIVERABLES':'دائرۂ کار · وقت · نتائج',
 'CAPABILITY AREAS / 06':'مہارت کے شعبے / 06',
 'DEFINE THE':'درست جائزے کا',
 'RIGHT REVIEW.':'انتخاب کریں۔',
 'An initial conversation establishes whether the request is appropriate, authorized and within available capability. No service is implied to be active until agreed in writing.':'ابتدائی گفتگو سے طے ہوتا ہے کہ درخواست مناسب، مجاز اور دستیاب صلاحیت کے اندر ہے یا نہیں۔ تحریری معاہدے سے پہلے کوئی خدمت شروع نہیں سمجھی جائے گی۔',
 'APPLICATION SECURITY REVIEW':'ایپلیکیشن سیکیورٹی کا جائزہ',
 'AUTHORIZED SECURITY TESTING':'مجاز سیکیورٹی ٹیسٹنگ',
 'NETWORK SECURITY REVIEW':'نیٹ ورک سیکیورٹی کا جائزہ',
 'DIGITAL EXPOSURE REVIEW':'ڈیجیٹل نمائش کا جائزہ',
 'SECURITY POSTURE REVIEW':'سیکیورٹی پوزیشن کا جائزہ',
 'SECURITY AWARENESS & EDUCATION':'سیکیورٹی آگاہی اور تعلیم',
 'HOW WE START':'ہم کیسے آغاز کرتے ہیں',
 'A RESPONSIBLE':'ذمہ دارانہ',
 'PROCESS.':'طریقۂ کار۔',
 'A clear process protects the system owner, the people whose data may be involved and the quality of the final recommendations.':'واضح طریقۂ کار سسٹم کے مالک، ممکنہ طور پر متاثرہ افراد کے ڈیٹا اور حتمی تجاویز کے معیار کا تحفظ کرتا ہے۔',
 'Context and ownership':'پس منظر اور ملکیت','Written scope and rules':'تحریری دائرۂ کار اور اصول',
 'Assessment and evidence':'جائزہ اور شواہد','Clear reporting':'واضح رپورٹنگ',
 'DISCUSS A PROJECT ↗':'پروجیکٹ پر گفتگو کریں ↗',
 'ABOUT ZERO LABS / INDEPENDENT BY DESIGN':'ZERO LABS کے بارے میں / ایک آزاد منصوبہ',
 'ZERO IS A':'ZERO ایک',
 'STARTING POINT.':'نقطۂ آغاز ہے۔',
 'ZERO LABS is an independent cybersecurity education and research initiative founded by M. Yousaf Zia. Its purpose is to make security more understandable, practical and responsible.':'ZERO LABS سائبر سیکیورٹی کی تعلیم اور تحقیق کا ایک آزاد منصوبہ ہے جسے M. Yousaf Zia نے قائم کیا۔ مقصد سیکیورٹی کو زیادہ قابلِ فہم، عملی اور ذمہ دارانہ بنانا ہے۔',
 'THE IDEA':'بنیادی خیال','MAKE SECURITY':'سیکیورٹی کو',
 'MORE HUMAN.':'انسانی فہم کے قریب لائیں۔',
 'Cybersecurity can feel inaccessible when it is presented only through jargon, tools and fear. ZERO LABS takes a different route: clear explanations, safe practice and decisions grounded in context.':'جب سائبر سیکیورٹی صرف مشکل اصطلاحات، ٹولز اور خوف کے ذریعے پیش کی جائے تو یہ ناقابلِ فہم لگ سکتی ہے۔ ZERO LABS واضح وضاحت، محفوظ مشق اور حالات کے مطابق فیصلوں کا راستہ اپناتا ہے۔',
 'Clarity over complexity.':'پیچیدگی کے بجائے وضاحت۔',
 'Permission before testing.':'ٹیسٹنگ سے پہلے اجازت۔',
 'Evidence over hype.':'شور کے بجائے شواہد۔',
 'Progress from zero.':'صفر سے مسلسل پیش رفت۔',
 'FOUNDER':'بانی','BUILT WITH':'سوچ سمجھ کر',
 'INTENTION.':'تعمیر کیا گیا۔',
 'TRUST & TRANSPARENCY / THE ZERO STANDARD':'اعتماد اور شفافیت / ZERO معیار',
 'SECURITY STARTS':'سیکیورٹی کا آغاز',
 'WITH TRUST.':'اعتماد سے ہوتا ہے۔',
 'Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.':'واضح عملی حدود، رازداری کا خیال رکھنے والی خصوصیات اور صلاحیتوں کے سچے بیانات اس پلیٹ فارم کا حصہ ہیں، باریک حروف میں چھپی شرطیں نہیں۔',
 'PRIVACY FIRST':'رازداری مقدم','AUTHORIZED WORK ONLY':'صرف مجاز کام',
 'TRANSPARENT LIMITATIONS':'واضح حدود','OUR OPERATING STANDARD':'ہمارا عملی معیار',
 'Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.':'جانیں کہ ZERO LABS اجازت، صارف کی رازداری، براؤزر میں چلنے والی خصوصیات اور ذمہ دارانہ کمزوری کی اطلاع کو کیسے سنبھالتا ہے۔',
 'Authorization':'اجازت','Privacy and minimization':'رازداری اور کم سے کم ڈیٹا',
 'Responsible disclosure':'ذمہ دارانہ اطلاع','Website operation':'ویب سائٹ کا طریقۂ کار',
 'Local and account data':'مقامی اور اکاؤنٹ کا ڈیٹا','Limitations':'حدود',
 'QUESTIONS WE GET':'اکثر پوچھے جانے والے سوالات','STRAIGHT':'سیدھے','ANSWERS.':'جوابات۔',
 'Does ZERO LABS scan websites or networks through this site?':'کیا ZERO LABS اس ویب سائٹ کے ذریعے ویب سائٹس یا نیٹ ورکس اسکین کرتا ہے؟',
 'What happens to my checkup and Academy progress?':'میرے جائزے اور اکیڈمی کی پیش رفت کا کیا ہوتا ہے؟',
 'Do I need an account for Academy lessons?':'کیا اکیڈمی کے اسباق کے لیے اکاؤنٹ ضروری ہے؟',
 'How do I request a security assessment?':'سیکیورٹی جائزے کی درخواست کیسے دوں؟',
 'CONTACT / START WITH A CLEAR QUESTION':'رابطہ / ایک واضح سوال سے آغاز کریں',
 'LET’S TALK':'آئیے بات کریں','ABOUT SECURITY.':'سیکیورٹی کے بارے میں۔',
 'For learning enquiries, research discussions or a possible authorized security review, send a short brief. Please do not include credentials or sensitive personal information.':'تعلیمی سوالات، تحقیقی گفتگو یا مجاز سیکیورٹی جائزے کے لیے مختصر تفصیل بھیجیں۔ پاس ورڈ یا حساس ذاتی معلومات شامل نہ کریں۔',
 'GENERAL ENQUIRIES':'عام رابطہ','FOUNDER / DIRECT':'بانی سے براہِ راست',
 'WHATSAPP':'واٹس ایپ','PROJECT BRIEF / EMAIL DRAFT':'پروجیکٹ کی تفصیل / ای میل مسودہ',
 'WHAT ARE YOU':'آپ کس کام پر','WORKING ON?':'کام کر رہے ہیں؟',
 'This form prepares an email in your email application. It does not submit or store your message on this website.':'یہ فارم آپ کی ای میل ایپ میں پیغام تیار کرتا ہے۔ ویب سائٹ پر پیغام جمع یا محفوظ نہیں ہوتا۔',
 'YOUR NAME / ORGANIZATION':'آپ کا نام / ادارہ','Name or organization':'نام یا ادارہ',
 'ENQUIRY TYPE':'رابطے کی قسم','General enquiry':'عام سوال',
 'Cybersecurity learning':'سائبر سیکیورٹی کی تعلیم','Authorized security review':'مجاز سیکیورٹی جائزہ',
 'Research discussion':'تحقیقی گفتگو','Responsible disclosure':'ذمہ دارانہ اطلاع',
 'SUBJECT':'موضوع','A short subject':'مختصر موضوع','BRIEF DESCRIPTION':'مختصر تفصیل',
 'Describe your goal, ownership context and what kind of help you are seeking. Do not include passwords or private data.':'اپنا مقصد، ملکیت کا پس منظر اور مطلوبہ مدد بیان کریں۔ پاس ورڈ یا نجی ڈیٹا شامل نہ کریں۔',
 'By continuing, your email application will open with the details you entered. Review the draft before sending.':'جاری رکھنے پر درج کردہ تفصیلات کے ساتھ آپ کی ای میل ایپ کھلے گی۔ بھیجنے سے پہلے مسودہ دیکھ لیں۔',
 'PREPARE EMAIL ↗':'ای میل تیار کریں ↗','Choose your channel.':'رابطے کا ذریعہ منتخب کریں۔',
 'For the quickest route, use the direct contact options below. Keep the first message brief and avoid sensitive information.':'فوری رابطے کے لیے نیچے دیے گئے ذرائع استعمال کریں۔ پہلا پیغام مختصر رکھیں اور حساس معلومات سے گریز کریں۔',
 'CONTACT ZERO LABS ↗':'ZERO LABS سے رابطہ کریں ↗',
 'ZERO LABS / CREDENTIAL VERIFICATION':'ZERO LABS / سند کی تصدیق',
 'VERIFY A COURSE':'کورس کی',
 'COMPLETION RECORD.':'تکمیل کی تصدیق کریں۔',
 'Enter the verification code printed on a ZERO LABS course-completion record. Only records issued by the Academy after verified lesson completion and a passing assessment can be confirmed.':'ZERO LABS کورس کی تکمیل کے ریکارڈ پر درج تصدیقی کوڈ لکھیں۔ صرف اکیڈمی کے جاری کردہ اور جانچ میں کامیاب ہونے والے ریکارڈ کی تصدیق ممکن ہے۔',
 'PUBLIC LOOKUP':'عوامی تصدیق','NO MEMBER EMAILS OR IDS DISPLAYED':'رکن کا ای میل یا شناختی نمبر ظاہر نہیں ہوگا',
 'RECORD VALIDATION / PUBLIC CHECK':'ریکارڈ کی جانچ / عوامی تصدیق',
 'VERIFICATION CODE':'تصدیقی کوڈ','VERIFY RECORD ↗':'ریکارڈ کی تصدیق کریں ↗',
 'Enter a code to verify a course-completion record.':'کورس کی تکمیل کی تصدیق کے لیے کوڈ درج کریں۔',
 'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':'آپ کی داخلے کی درخواست زیرِ کارروائی ہے۔ ادائیگی کی تصدیق تک رسائی بند رہے گی۔',
 'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.':'یہ ماسٹرکلاس بند ہے۔ اسباق اور جانچ تک رسائی سے پہلے خریداری کی تصدیق ضروری ہے۔',
 'PROTECTED LESSONS':'محفوظ اسباق','APPLIED LAB BRIEFS':'عملی لیب مشقیں',
 'GRADED QUESTIONS':'جانچ کے سوالات','PASS MARK':'کامیابی کا معیار',
 'REQUEST PURCHASE DETAILS ↗':'خریداری کی تفصیل طلب کریں ↗',
 'CONTACT ENROLMENT TEAM':'داخلہ ٹیم سے رابطہ کریں',
 '← BACK TO THE ACADEMY':'← اکیڈمی پر واپس جائیں',
 'LESSON BOOKMARKED':'سبق بک مارک ہو گیا','BOOKMARK REMOVED':'بک مارک ہٹا دیا گیا',
 '☆ BOOKMARK LESSON':'☆ سبق بک مارک کریں','★ BOOKMARKED':'★ بک مارک ہو گیا',
 'Your note was not saved. Check the connection and retry.':'آپ کا نوٹ محفوظ نہیں ہوا۔ رابطہ چیک کر کے دوبارہ کوشش کریں۔',
 'PRIVATE NOTE SAVED':'نجی نوٹ محفوظ ہو گیا','EMPTY NOTE REMOVED':'خالی نوٹ ہٹا دیا گیا',
 'Notes must be 5,000 characters or fewer.':'نوٹ 5,000 حروف سے زیادہ نہیں ہو سکتا۔',
 'APPLIED PRACTICE':'عملی مشق','OPEN LESSON':'سبق کھولیں','DONE':'مکمل'

});

const ZL_LANGUAGE_TRANSLATIONS=Object.freeze({"zh-CN":{"HOME":"首页","ACADEMY":"学院","CHECKUP":"安全检查","LABS":"实践实验室","TOOLS":"工具","RESEARCH":"研究","SERVICES":"服务","ABOUT":"关于","SEARCH ⌕":"搜索 ⌕","SEARCH":"搜索","LET’S TALK ↗":"联系我们 ↗","MENU +":"菜单 +","CLOSE −":"关闭 −","SKIP TO CONTENT":"跳转到正文","LANGUAGE":"语言","Choose language":"选择语言","Back to top":"返回顶部","↑ TOP":"↑ 顶部","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"系统化思考，有意识地防御。","SCROLL TO EXPLORE ↓":"向下滚动以探索 ↓","EXPLORE THE ACADEMY ↗":"探索学院 ↗","RUN A SECURITY CHECKUP":"开始安全检查","LESS NOISE.":"减少噪声。","MORE SIGNAL.":"提升信号。","Build real understanding.":"建立真正的理解。","Learn by doing — safely.":"在安全环境中实践学习。","See what to strengthen.":"了解需要加强的方面。","EXPLORE ACADEMY ↗":"探索学院 ↗","ENTER THE LABS ↗":"进入实践实验室 ↗","START YOUR CHECKUP ↗":"开始安全检查 ↗","THE ACADEMY / MEMBER LEARNING":"学院 / 会员学习","BUILD YOUR":"构建你的","SECURITY THINKING.":"安全思维。","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"涵盖九大学术部门的 195 门跨学科学习课程，包括编程、网络安全、人工智能、云计算、数字营销、商业运营和设计。会员账户可访问受保护课程、评分测验，并跨设备同步学习进度。","195 LEARNING TRACKS":"195 门学习课程","4 COMPETENCY LEVELS":"4 个能力等级","9 ACADEMIC DEPARTMENTS":"9 个学术部门","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195 门课程 · 9 个部门 · 1,412 节课","MEMBER ACCESS REQUIRED":"需要会员访问权限","ACADEMY / COURSE FINDER":"学院 / 课程查找","FIND YOUR":"找到你的","NEXT DISCIPLINE.":"下一个学习领域。","SEARCH THE CATALOGUE":"搜索课程目录","COMPETENCY LEVEL":"能力等级","ALL LEVELS":"所有等级","BEGINNER":"初级","INTERMEDIATE":"中级","ADVANCED":"高级","EXPERT":"专家","CLEAR FILTERS":"清除筛选","YOUR PROGRESS.":"你的学习进度。","YOUR NEXT MOVE.":"你的下一步。","LESSONS COMPLETED":"已完成课程","TRACKS IN PROGRESS":"进行中的课程","TRACKS COMPLETED":"已完成课程","LESSONS AVAILABLE":"可用课程","OVERALL LEARNING COMPLETION":"总体学习完成度","HOW PREMIUM ACCESS WORKS":"高级课程访问方式","ASSESSMENT STANDARD:":"测评标准：","FOUNDATION":"基础","APPLICATION":"应用","OPERATIONS":"运营","ARCHITECTURE":"架构","ACCOUNT":"账户","YOUR ACCOUNT.":"你的账户。","JOIN ZERO LABS.":"加入 ZERO LABS。","EMAIL":"电子邮件","PASSWORD":"密码","SIGN IN":"登录","CREATE ACCOUNT":"创建账户","SIGN OUT":"退出登录","CLOSE ×":"关闭 ×","SHOW":"显示","HIDE":"隐藏","MARK LESSON COMPLETE":"标记课程完成","MARK AS NOT DONE":"标记为未完成","OPEN LESSON":"打开课程","DONE":"完成","SAVE PRIVATE NOTE":"保存私人笔记","☆ BOOKMARK LESSON":"☆ 收藏课程","★ BOOKMARKED":"★ 已收藏","Search ZERO LABS pages and learning tracks":"搜索 ZERO LABS 页面和学习课程","Search learning, checkup, tools, services…":"搜索课程、检查、工具或服务…","Press ESC to close · Ctrl / ⌘ + K to open":"按 ESC 关闭 · 按 Ctrl / ⌘ + K 打开","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"未找到结果。试试“Linux”“隐私”“安全检查”或“Web 安全”。","SMALL CONTROLS.":"小小的防护措施。","YOUR PERSONAL CHECKLIST":"你的个人检查清单","RESET MY CHECKLIST":"重置我的检查清单","IMPORTANT:":"重要提示：","THE TOOLBENCH / BROWSER-BASED UTILITIES":"工具台 / 浏览器实用工具","SMALL TOOLS.":"实用小工具。","THE RESEARCH DESK / FIELD NOTES":"研究中心 / 研究札记","CURIOSITY WITH":"保持好奇，","RESPONSIBILITY.":"承担责任。","SERVICES / PROFESSIONAL ENQUIRIES":"服务 / 专业咨询","CLARITY BEFORE":"先明确问题，","COMPLEXITY.":"再处理复杂性。","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"关于 ZERO LABS / 独立设计","TRUST & TRANSPARENCY / THE ZERO STANDARD":"信任与透明 / ZERO 标准","SECURITY STARTS":"安全始于","WITH TRUST.":"信任。","CONTACT / START WITH A CLEAR QUESTION":"联系 / 从清晰的问题开始","LET’S TALK":"联系我们","PREPARE EMAIL ↗":"准备电子邮件 ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"界面翻译覆盖导航和常用页面文字；专业课程内容可能仍以英文提供。"},"ja":{"HOME":"ホーム","ACADEMY":"アカデミー","CHECKUP":"セキュリティチェック","LABS":"実践ラボ","TOOLS":"ツール","RESEARCH":"リサーチ","SERVICES":"サービス","ABOUT":"概要","SEARCH ⌕":"検索 ⌕","SEARCH":"検索","LET’S TALK ↗":"お問い合わせ ↗","MENU +":"メニュー +","CLOSE −":"閉じる −","SKIP TO CONTENT":"本文へスキップ","LANGUAGE":"言語","Choose language":"言語を選択","Back to top":"ページ上部へ","↑ TOP":"↑ トップ","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"システムで考え、意図を持って守る。","SCROLL TO EXPLORE ↓":"スクロールして詳細を見る ↓","EXPLORE THE ACADEMY ↗":"アカデミーを見る ↗","RUN A SECURITY CHECKUP":"セキュリティチェックを始める","LESS NOISE.":"ノイズを減らす。","MORE SIGNAL.":"重要な情報を増やす。","Build real understanding.":"本質的な理解を築く。","Learn by doing — safely.":"安全な環境で実践的に学ぶ。","See what to strengthen.":"強化すべき点を確認する。","EXPLORE ACADEMY ↗":"アカデミーを見る ↗","ENTER THE LABS ↗":"実践ラボへ ↗","START YOUR CHECKUP ↗":"チェックを始める ↗","THE ACADEMY / MEMBER LEARNING":"アカデミー / メンバー学習","BUILD YOUR":"育てる","SECURITY THINKING.":"セキュリティ思考。","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"プログラミング、サイバーセキュリティ、AI、クラウド、デジタルマーケティング、業務運営、デザインを含む、9つの学術部門にわたる195講座の横断的なカリキュラムです。メンバーアカウントでは保護されたレッスン、採点付き評価、デバイス間の学習進捗同期を利用できます。","195 LEARNING TRACKS":"195の学習コース","4 COMPETENCY LEVELS":"4つの習熟レベル","9 ACADEMIC DEPARTMENTS":"9つの学術部門","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195講座 · 9部門 · 1,412レッスン","MEMBER ACCESS REQUIRED":"メンバーアクセスが必要です","ACADEMY / COURSE FINDER":"アカデミー / コース検索","FIND YOUR":"見つけよう","NEXT DISCIPLINE.":"次の学習分野。","SEARCH THE CATALOGUE":"コース一覧を検索","COMPETENCY LEVEL":"習熟レベル","ALL LEVELS":"すべてのレベル","BEGINNER":"初級","INTERMEDIATE":"中級","ADVANCED":"上級","EXPERT":"エキスパート","CLEAR FILTERS":"フィルターをクリア","YOUR PROGRESS.":"学習の進捗。","YOUR NEXT MOVE.":"次のステップ。","LESSONS COMPLETED":"完了したレッスン","TRACKS IN PROGRESS":"進行中のコース","TRACKS COMPLETED":"完了したコース","LESSONS AVAILABLE":"利用可能なレッスン","OVERALL LEARNING COMPLETION":"学習全体の達成率","HOW PREMIUM ACCESS WORKS":"プレミアムアクセスの仕組み","ASSESSMENT STANDARD:":"評価基準：","FOUNDATION":"基礎","APPLICATION":"応用","OPERATIONS":"運用","ARCHITECTURE":"アーキテクチャ","ACCOUNT":"アカウント","YOUR ACCOUNT.":"あなたのアカウント。","JOIN ZERO LABS.":"ZERO LABSに参加する。","EMAIL":"メールアドレス","PASSWORD":"パスワード","SIGN IN":"ログイン","CREATE ACCOUNT":"アカウントを作成","SIGN OUT":"ログアウト","CLOSE ×":"閉じる ×","SHOW":"表示","HIDE":"非表示","MARK LESSON COMPLETE":"レッスンを完了にする","MARK AS NOT DONE":"未完了に戻す","OPEN LESSON":"レッスンを開く","DONE":"完了","SAVE PRIVATE NOTE":"個人メモを保存","☆ BOOKMARK LESSON":"☆ レッスンをブックマーク","★ BOOKMARKED":"★ ブックマーク済み","Search ZERO LABS pages and learning tracks":"ZERO LABSのページと学習コースを検索","Search learning, checkup, tools, services…":"学習、チェック、ツール、サービスを検索…","Press ESC to close · Ctrl / ⌘ + K to open":"ESCで閉じる · Ctrl / ⌘ + Kで開く","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"一致する項目がありません。「Linux」「privacy」「checkup」「web security」をお試しください。","SMALL CONTROLS.":"小さな対策。","YOUR PERSONAL CHECKLIST":"あなたの個人チェックリスト","RESET MY CHECKLIST":"チェックリストをリセット","IMPORTANT:":"重要：","THE TOOLBENCH / BROWSER-BASED UTILITIES":"ツールベンチ / ブラウザー内ユーティリティ","SMALL TOOLS.":"小さなツール。","THE RESEARCH DESK / FIELD NOTES":"リサーチデスク / フィールドノート","CURIOSITY WITH":"好奇心と","RESPONSIBILITY.":"責任を。","SERVICES / PROFESSIONAL ENQUIRIES":"サービス / 専門的なお問い合わせ","CLARITY BEFORE":"複雑さの前に","COMPLEXITY.":"明確さを。","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"ZERO LABSについて / 独立した設計","TRUST & TRANSPARENCY / THE ZERO STANDARD":"信頼と透明性 / ZERO基準","SECURITY STARTS":"セキュリティは","WITH TRUST.":"信頼から始まる。","CONTACT / START WITH A CLEAR QUESTION":"お問い合わせ / 明確な質問から始める","LET’S TALK":"お問い合わせ","PREPARE EMAIL ↗":"メールを作成 ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"翻訳はナビゲーションと一般的なページ文言を対象としています。専門コースのレッスンは英語の場合があります。"},"ar":{"HOME":"الرئيسية","ACADEMY":"الأكاديمية","CHECKUP":"فحص الأمان","LABS":"المختبرات العملية","TOOLS":"الأدوات","RESEARCH":"الأبحاث","SERVICES":"الخدمات","ABOUT":"من نحن","SEARCH ⌕":"بحث ⌕","SEARCH":"بحث","LET’S TALK ↗":"تواصل معنا ↗","MENU +":"القائمة +","CLOSE −":"إغلاق −","SKIP TO CONTENT":"انتقل إلى المحتوى","LANGUAGE":"اللغة","Choose language":"اختر اللغة","Back to top":"العودة إلى الأعلى","↑ TOP":"↑ الأعلى","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"فكّر بمنهجية، واحمِ بوعي.","SCROLL TO EXPLORE ↓":"مرّر لاستكشاف المزيد ↓","EXPLORE THE ACADEMY ↗":"استكشف الأكاديمية ↗","RUN A SECURITY CHECKUP":"ابدأ فحص الأمان","LESS NOISE.":"ضوضاء أقل.","MORE SIGNAL.":"معلومات أوضح.","Build real understanding.":"ابنِ فهماً حقيقياً.","Learn by doing — safely.":"تعلّم بالتطبيق في بيئة آمنة.","See what to strengthen.":"اكتشف ما يحتاج إلى تعزيز.","EXPLORE ACADEMY ↗":"استكشف الأكاديمية ↗","ENTER THE LABS ↗":"ادخل المختبرات ↗","START YOUR CHECKUP ↗":"ابدأ الفحص ↗","THE ACADEMY / MEMBER LEARNING":"الأكاديمية / تعلّم الأعضاء","BUILD YOUR":"طوّر","SECURITY THINKING.":"تفكيرك الأمني.","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"منهج تعلّم متعدد التخصصات يضم 195 دورة ضمن تسعة أقسام أكاديمية، تشمل البرمجة والأمن السيبراني والذكاء الاصطناعي والحوسبة السحابية والتسويق الرقمي وعمليات الأعمال والتصميم. تتيح حسابات الأعضاء الدروس المحمية والتقييمات المصححة ومزامنة التقدم بين الأجهزة.","195 LEARNING TRACKS":"195 مساراً تعليمياً","4 COMPETENCY LEVELS":"4 مستويات للكفاءة","9 ACADEMIC DEPARTMENTS":"9 أقسام أكاديمية","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195 دورة · 9 أقسام · 1,412 درساً","MEMBER ACCESS REQUIRED":"يتطلب الوصول عضوية","ACADEMY / COURSE FINDER":"الأكاديمية / البحث عن الدورات","FIND YOUR":"اكتشف","NEXT DISCIPLINE.":"مجالك التالي.","SEARCH THE CATALOGUE":"ابحث في فهرس الدورات","COMPETENCY LEVEL":"مستوى المهارة","ALL LEVELS":"كل المستويات","BEGINNER":"مبتدئ","INTERMEDIATE":"متوسط","ADVANCED":"متقدم","EXPERT":"خبير","CLEAR FILTERS":"مسح عوامل التصفية","YOUR PROGRESS.":"تقدمك.","YOUR NEXT MOVE.":"خطوتك التالية.","LESSONS COMPLETED":"الدروس المكتملة","TRACKS IN PROGRESS":"المسارات قيد التقدم","TRACKS COMPLETED":"المسارات المكتملة","LESSONS AVAILABLE":"الدروس المتاحة","OVERALL LEARNING COMPLETION":"إجمالي إنجاز التعلم","HOW PREMIUM ACCESS WORKS":"آلية الوصول المميز","ASSESSMENT STANDARD:":"معيار التقييم:","FOUNDATION":"الأساسيات","APPLICATION":"التطبيق","OPERATIONS":"العمليات","ARCHITECTURE":"الهندسة المعمارية","ACCOUNT":"الحساب","YOUR ACCOUNT.":"حسابك.","JOIN ZERO LABS.":"انضم إلى ZERO LABS.","EMAIL":"البريد الإلكتروني","PASSWORD":"كلمة المرور","SIGN IN":"تسجيل الدخول","CREATE ACCOUNT":"إنشاء حساب","SIGN OUT":"تسجيل الخروج","CLOSE ×":"إغلاق ×","SHOW":"إظهار","HIDE":"إخفاء","MARK LESSON COMPLETE":"تحديد الدرس كمكتمل","MARK AS NOT DONE":"إعادة الدرس إلى غير مكتمل","OPEN LESSON":"فتح الدرس","DONE":"مكتمل","SAVE PRIVATE NOTE":"حفظ ملاحظة خاصة","☆ BOOKMARK LESSON":"☆ حفظ الدرس في المفضلة","★ BOOKMARKED":"★ محفوظ في المفضلة","Search ZERO LABS pages and learning tracks":"ابحث في صفحات ZERO LABS والمسارات التعليمية","Search learning, checkup, tools, services…":"ابحث عن التعلم أو الفحص أو الأدوات أو الخدمات…","Press ESC to close · Ctrl / ⌘ + K to open":"اضغط ESC للإغلاق · Ctrl / ⌘ + K للفتح","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"لم يتم العثور على نتائج. جرّب Linux أو privacy أو checkup أو web security.","SMALL CONTROLS.":"إجراءات بسيطة.","YOUR PERSONAL CHECKLIST":"قائمة التحقق الشخصية","RESET MY CHECKLIST":"إعادة ضبط القائمة","IMPORTANT:":"مهم:","THE TOOLBENCH / BROWSER-BASED UTILITIES":"منصة الأدوات / أدوات داخل المتصفح","SMALL TOOLS.":"أدوات بسيطة.","THE RESEARCH DESK / FIELD NOTES":"مكتب الأبحاث / ملاحظات ميدانية","CURIOSITY WITH":"فضول","RESPONSIBILITY.":"ومسؤولية.","SERVICES / PROFESSIONAL ENQUIRIES":"الخدمات / الاستفسارات المهنية","CLARITY BEFORE":"الوضوح قبل","COMPLEXITY.":"التعقيد.","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"حول ZERO LABS / مؤسسة مستقلة","TRUST & TRANSPARENCY / THE ZERO STANDARD":"الثقة والشفافية / معيار ZERO","SECURITY STARTS":"يبدأ الأمن","WITH TRUST.":"بالثقة.","CONTACT / START WITH A CLEAR QUESTION":"التواصل / ابدأ بسؤال واضح","LET’S TALK":"لنتحدث","PREPARE EMAIL ↗":"إعداد البريد الإلكتروني ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"تشمل الترجمات عناصر التنقل والنصوص الشائعة في الموقع؛ وقد تظل دروس التخصص المتقدمة باللغة الإنجليزية."}} );
function initLanguage(){
 const picker=$('#zl-language-select');
 if(!picker)return;
 const storageKey='zl-site-language-v2',legacyStorageKey='zl-site-language-v1';
 const supported=['en','ur','ar','zh-CN','ja'];
 const textSources=new WeakMap(),attributeSources=new WeakMap();
 const skipped='SCRIPT,STYLE,TEXTAREA,CODE,PRE,KBD,SAMP,[data-no-translate]';
 let locale='en';
 try{
  const saved=localStorage.getItem(storageKey)||localStorage.getItem(legacyStorageKey)||'en';
  if(supported.includes(saved))locale=saved;
 }catch(error){}
 const translations={
  ur:ZL_URDU_TRANSLATIONS,
  ar:ZL_LANGUAGE_TRANSLATIONS.ar,
  'zh-CN':ZL_LANGUAGE_TRANSLATIONS['zh-CN'],
  ja:ZL_LANGUAGE_TRANSLATIONS.ja
 };
 const translated=value=>{
  if(locale==='en')return value;
  const key=String(value??'').trim().replace(/\s+/g,' ');
  const dictionary=translations[locale]||{};
  return dictionary[key]||value;
 };
 const translateText=node=>{
  if(!textSources.has(node))textSources.set(node,node.nodeValue);
  const source=textSources.get(node),trimmed=source.trim();
  const next=trimmed?source.replace(trimmed,translated(trimmed)):source;
  if(node.nodeValue!==next)node.nodeValue=next;
 };
 const translateAttributes=element=>{
  let originals=attributeSources.get(element);
  if(!originals){originals={};attributeSources.set(element,originals);}
  ['placeholder','aria-label','title'].forEach(name=>{
   if(!element.hasAttribute(name))return;
   if(!(name in originals))originals[name]=element.getAttribute(name);
   const next=translated(originals[name]);
   if(element.getAttribute(name)!==next)element.setAttribute(name,next);
  });
 };
 const scan=root=>{
  if(!root)return;
  if(root.nodeType===Node.TEXT_NODE){if(!root.parentElement?.closest(skipped))translateText(root);return;}
  if(root.nodeType!==Node.ELEMENT_NODE||root.matches(skipped))return;
  translateAttributes(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
   if(node.parentElement?.closest(skipped))continue;
   translateText(node);
  }
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(translateAttributes);
 };
 const apply=()=>{
  const rtl=locale==='ur'||locale==='ar';
  document.documentElement.lang=locale;
  document.documentElement.dir=rtl?'rtl':'ltr';
  document.body.dataset.locale=locale;
  picker.value=locale;
  const note=$('#zl-language-note');
  if(note)note.hidden=locale==='en';
  scan(document.body);
 };
 picker.addEventListener('change',()=>{
  locale=supported.includes(picker.value)?picker.value:'en';
  try{localStorage.setItem(storageKey,locale);}catch(error){}
  apply();
 });
 const observer=new MutationObserver(records=>{
  records.forEach(record=>{
   if(record.type==='characterData')scan(record.target);
   else record.addedNodes.forEach(scan);
  });
 });
 observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 apply();
}

function contentForPage(){
 if(page==='certificate')return certificatePage();
 if(page==='home')return homePage();
 if(page==='academy'||page==='courses')return academyPage();
 if(page==='course')return courseAccessGate();
 if(page==='checkup')return checkupPage();
 if(page==='labs')return labsPage();
 if(page==='tools')return toolsPage();
 if(page==='research'){const noteId=document.body.dataset.researchNote;if(noteId)return researchNoteDetailPage(noteId);return researchPage();}
 if(page==='security')return securityPage();
 if(page==='services')return servicesPage();
 if(page==='about')return aboutPage();
 if(page==='trust')return trustPage();
 if(page==='contact')return contactPage();
 return homePage();
}
function footer(){
 return '<footer class="footer"><div class="footer-grid"><div>'+brand()+'<p style="max-width:260px;margin-top:20px">Think in systems. Defend with intention.<br>Specialist security education, technical research and defensive engineering.</p></div><div><h4>EXPLORE</h4><div class="footer-links"><a href="academy.html">Academy</a><a href="checkup.html">Security Checkup</a><a href="labs.html">Practice Labs</a><a href="tools.html">Tools</a><a href="research.html">Research Desk</a><a href="security.html">Zero Security</a></div></div><div><h4>ZERO LABS</h4><div class="footer-links"><a href="certificate.html">Certificate verification</a><a href="services.html">Services</a><a href="about.html">About the initiative</a><a href="trust.html">Trust Center</a><a href="trust.html#privacy-policy">Privacy Policy</a><a href="trust.html#terms-of-use">Terms of Use</a><a href="trust.html#responsible-disclosure">Responsible Disclosure</a><a href="contact.html">Contact</a></div></div><div><h4>DIRECT CONTACT</h4><div class="footer-contact"><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></div><p>FOUNDED BY<br><strong>M. YOUSAF ZIA</strong></p></div></div><div class="footer-bottom"><span>© '+new Date().getFullYear()+' ZERO LABS</span><span>195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS</span><span>SECURE. RESEARCH. INNOVATE.</span><span>BUILT WITH INTENTION.</span></div></footer>';
}
function initTheme(){
 const toggle=$('#zl-theme-toggle');
 const meta=document.querySelector('meta[name="theme-color"]');
 const media=typeof window.matchMedia==='function'?window.matchMedia('(prefers-color-scheme: dark)'):null;
 let mode=store.get('zl-theme-preference','system');
 if(!['system','light','dark'].includes(mode))mode='system';
 const activeTheme=()=>mode==='system'?(media&&media.matches?'dark':'light'):mode;
 function apply(){
  const active=activeTheme(),dark=active==='dark';
  document.documentElement.dataset.theme=active;
  document.body.dataset.theme=active;
  document.documentElement.style.colorScheme=active;
  if(meta)meta.content=dark?'#0B1220':'#172B49';
  if(toggle){
   toggle.innerHTML=dark?'<span aria-hidden="true">☀</span><span class="zl-theme-label">LIGHT</span>':'<span aria-hidden="true">◐</span><span class="zl-theme-label">DARK</span>';
   toggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
   toggle.setAttribute('aria-pressed',String(dark));
   toggle.title=dark?'Switch to light theme':'Switch to dark theme';
  }
 }
 toggle?.addEventListener('click',()=>{
  mode=activeTheme()==='dark'?'light':'dark';
  store.set('zl-theme-preference',mode);
  apply();
 });
 if(media){
  const onSystemChange=()=>{if(mode==='system')apply();};
  if(typeof media.addEventListener==='function')media.addEventListener('change',onSystemChange);
  else if(typeof media.addListener==='function')media.addListener(onSystemChange);
 }
 apply();
}
function shell(){
 const navHTML=nav.map(item=>'<details class="nav-group" '+(item.active.includes(page)?'data-active="true"':'')+'><summary><span>'+item.label+'</span><span class="nav-chevron" aria-hidden="true">⌄</span></summary><div class="nav-mega">'+item.items.map(entry=>'<a href="'+entry[1]+'"><strong>'+entry[0]+'</strong><small>'+entry[2]+'</small></a>').join('')+'</div></details>').join('');
 $('#app').innerHTML='<a class="skip-link" href="#main-content">SKIP TO CONTENT</a><div class="topline"></div><header class="site-header site-header--institutional">'+brand()+'<nav class="nav" id="primary-nav" aria-label="Primary navigation">'+navHTML+'</nav><div class="header-actions"><div id="zl-controls"><button class="zl-control zl-theme-toggle" id="zl-theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false"><span aria-hidden="true">◐</span><span class="zl-theme-label">DARK</span></button><button class="zl-control" id="zl-search-open" type="button" aria-label="Search ZERO LABS (Control or Command plus K)"><span class="zl-search-label">SEARCH</span><span aria-hidden="true">⌕</span></button></div><label class="zl-language-control" for="zl-language-select"><span>LANGUAGE</span><select id="zl-language-select" aria-label="Choose language"><option value="en">English</option><option value="ur">اردو</option><option value="ar">العربية</option><option value="zh-CN">中文（简体）</option><option value="ja">日本語</option></select></label><a class="nav-cta" href="learn.html">MY LEARNING ↗</a><button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">MENU +</button></div></header><p id="zl-language-note" class="zl-language-note" hidden>Interface translations cover navigation and common page text; specialist course lessons may remain in English.</p><main class="wrap" id="main-content">'+contentForPage()+'</main>'+footer();
}
function updateCheckup(){
 const selected=$$('[data-check]:checked').map(x=>x.dataset.check);
 const total=8,pct=Math.round(selected.length/total*100);
 $('#check-count').textContent=selected.length+' / '+total;
 $('#check-progress').style.width=pct+'%';
 $('#check-progress-label').textContent=pct+'% REVIEWED';
 $('#check-summary').textContent=selected.length===total?'You marked every safeguard as in place. Keep reviewing them periodically; this is still a self-check, not a verified security rating.':selected.length===0?'Start by reviewing the safeguards. Mark each item that is already in place.':selected.length+' safeguards marked as present. Your unmarked items are a practical starting point.';
 $$('[data-check-row]').forEach(row=>row.classList.toggle('done',selected.includes(row.dataset.checkRow)));
 const next=$$('[data-check-row]').find(row=>!selected.includes(row.dataset.checkRow));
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
function initSecureCourse(lessons,quiz,userId,initialDone,lastAttempt){
 let done=new Set(initialDone),savingProgress=false;
 const courseId=courses.find(x=>x.url===location.pathname.split('/').pop())?.id;
 const total=lessons.length;
 function renderProgress(){
  const pct=Math.round(done.size/total*100);
  const label=$('#course-progress-count'),fill=$('#course-progress-fill'),pc=$('#course-progress-pct'),track=fill?.parentElement,status=$('#course-progress-status');
  if(label)label.textContent=done.size+' OF '+total+' LESSONS COMPLETE';
  if(fill)fill.style.width=pct+'%';
  if(pc)pc.textContent=pct+'%';
  if(track)track.setAttribute('aria-valuenow',String(pct));
  if(status)status.textContent=pct===100?'TRACK COMPLETE — your progress is saved to your member account.':'Your progress is saved to your signed-in account and follows you across devices.';
 }
 $$('[data-lesson]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled||savingProgress)return;
  const lessonId=button.dataset.lesson,next=new Set(done);
  if(next.has(lessonId))next.delete(lessonId);else next.add(lessonId);
  const saveVersion=academyLoadVersion;
  savingProgress=true;
  $$('[data-lesson]').forEach(control=>control.disabled=true);
  const status=$('#course-progress-status');
  if(status)status.textContent='Saving your progress securely…';
  let saveResult;
  try{saveResult=await academySupabaseClient.from('academy_progress').upsert({user_id:userId,course_id:courseId,completed_lessons:Array.from(next)},{onConflict:'user_id,course_id'});}
  catch(error){saveResult={error};}
  if(saveVersion!==academyLoadVersion)return;
  savingProgress=false;
  $$('[data-lesson]').forEach(control=>control.disabled=false);
  if(saveResult?.error){if(status)status.textContent='Progress could not be saved. Check your connection and try again.';return;}
  done=next;
  const isDone=done.has(lessonId);
  button.setAttribute('aria-pressed',String(isDone));
  button.textContent=isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE';
  button.classList.toggle('button-outline',isDone);
  const details=button.closest('details');
  if(details){const tag=$('.pill',details);if(tag)tag.textContent=isDone?'DONE':'OPEN LESSON';const eyebrow=$('.eyebrow',details.querySelector('summary'));if(eyebrow)eyebrow.textContent=eyebrow.textContent.replace(/\/ (COMPLETED|IN THIS TRACK)$/,'/ '+(isDone?'COMPLETED':'IN THIS TRACK'));}
  academyProgressCache[courseId]=Array.from(done);
  renderProgress();
  const certificatePanel=$('[data-certificate-panel]');
  if(certificatePanel&&lastAttempt?.passed===true)certificatePanel.hidden=done.size!==total;
 }));
 const quizBox=$('[data-quiz]');
 if(quizBox){
  const answers=new Map(),submit=$('#academy-quiz-submit'),retake=$('#academy-quiz-retake'),progress=$('#assessment-progress'),resultBox=$('#assessment-result');
  let submitting=false,graded=false;
  function updateAssessment(){
   if(progress)progress.textContent=answers.size+' / '+quiz.length+' ANSWERED';
   if(submit)submit.disabled=submitting||graded||answers.size!==quiz.length;
  }
  $$('[data-quiz-choice]',quizBox).forEach(button=>button.addEventListener('click',()=>{
   if(submitting||graded)return;
   const questionId=button.dataset.questionId,choice=Number(button.dataset.quizChoice);
   answers.set(questionId,choice);
   const question=$('[data-assessment-question="'+questionId+'"]',quizBox);
   $$('[data-quiz-choice]',question).forEach(option=>{
    const selected=option===button;
    option.setAttribute('aria-pressed',String(selected));
    option.classList.toggle('is-selected',selected);
   });
   updateAssessment();
  }));
  submit?.addEventListener('click',async()=>{
   if(submitting||graded||answers.size!==quiz.length)return;
   submitting=true;updateAssessment();
   if(resultBox)resultBox.textContent='Submitting and grading your assessment securely…';
   const payload=Array.from(answers.entries()).map(([question_id,choice])=>({question_id,choice}));
   let response;
   try{response=await academySupabaseClient.rpc('submit_academy_quiz',{p_course_id:courseId,p_answers:payload});}
   catch(error){response={error};}
   submitting=false;
   if(response?.error){
    if(resultBox)resultBox.textContent='Your assessment could not be submitted. Check your connection and try again.';
    updateAssessment();return;
   }
   const gradedResult=Array.isArray(response.data)?response.data[0]:response.data;
   if(!gradedResult||!Array.isArray(gradedResult.feedback)){
    if(resultBox)resultBox.textContent='The assessment response was incomplete. Refresh the page to check the latest result.';
    updateAssessment();return;
   }
   graded=true;
   if(resultBox)resultBox.textContent=(gradedResult.passed?'PASSED — ':'NOT YET PASSED — ')+gradedResult.score+'/'+gradedResult.total+' correct ('+gradedResult.percentage+'%). Required score: '+gradedResult.pass_mark+'%.';
   gradedResult.feedback.forEach(item=>{
    const q=quiz.find(x=>x.question_id===item.question_id);
    const node=$$('[data-explanation-for]',quizBox).find(x=>x.dataset.explanationFor===item.question_id);
    if(node){
     const answer=q?.options?.[item.correct_index]||'Review the explanation';
     node.textContent=(item.correct?'CORRECT. ':'REVIEW. ')+'Best answer: '+answer+'. '+item.explanation;
     node.hidden=false;
     node.classList.toggle('is-correct',item.correct);
    }
   });
   $$('[data-quiz-choice]',quizBox).forEach(button=>{button.disabled=true;});
   if(submit)submit.disabled=true;
   if(retake)retake.hidden=false;
   const certificatePanel=$('[data-certificate-panel]');
   if(certificatePanel)certificatePanel.hidden=!(gradedResult.passed===true&&done.size===total);
   const last=$('[data-last-attempt]',quizBox);
   if(last)last.textContent='LATEST RESULT / '+gradedResult.score+'/'+gradedResult.total+' · '+(gradedResult.passed?'PASSED':'NOT YET PASSED');
  });
  retake?.addEventListener('click',()=>{
   answers.clear();graded=false;submitting=false;
   $$('[data-quiz-choice]',quizBox).forEach(button=>{button.disabled=false;button.setAttribute('aria-pressed','false');button.classList.remove('is-selected');});
   $$('[data-explanation-for]',quizBox).forEach(node=>{node.hidden=true;node.textContent='';node.classList.remove('is-correct');});
   if(resultBox)resultBox.textContent='';
   if(retake)retake.hidden=true;
   updateAssessment();
  });
  updateAssessment();
 }
 const certificatePanel=$('[data-certificate-panel]');
 if(certificatePanel){
  certificatePanel.hidden=!(done.size===total&&lastAttempt?.passed===true);
  const issueButton=$('[data-issue-certificate]',certificatePanel);
  issueButton?.addEventListener('click',async()=>{
   if(issueButton.disabled)return;
   issueButton.disabled=true;
   const status=$('[data-certificate-status]',certificatePanel);
   if(status)status.textContent='Checking your completion record securely…';
   let response;
   try{response=await academySupabaseClient.rpc('issue_academy_certificate',{p_course_id:courseId});}
   catch(error){response={error};}
   if(response?.error){
    issueButton.disabled=false;
    if(status)status.textContent='Certificate could not be issued. Confirm every lesson is complete and the latest assessment is passed.';
    return;
   }
   const record=Array.isArray(response.data)?response.data[0]:response.data;
   if(!record?.verification_code){
    issueButton.disabled=false;
    if(status)status.textContent='The certificate response was incomplete. Please retry.';
    return;
   }
   issueButton.textContent='CERTIFICATE ISSUED';
   if(status){
    status.textContent='Verification code: '+record.verification_code+' — ';
    const linkNode=document.createElement('a');
    linkNode.href='certificate.html?code='+encodeURIComponent(record.verification_code);
    linkNode.textContent='OPEN VERIFICATION RECORD ↗';
    status.appendChild(linkNode);
   }
  });
 }
 renderProgress();
 initCourseStudyTools(courseId,userId);
}
async function initCourseStudyTools(courseId,userId){
 let notesResult,bookmarksResult;
 try {
  [notesResult,bookmarksResult]=await Promise.all([
   academySupabaseClient.from('academy_notes').select('lesson_id,note').eq('user_id',userId).eq('course_id',courseId),
   academySupabaseClient.from('academy_bookmarks').select('lesson_id').eq('user_id',userId).eq('course_id',courseId)
  ]);
 } catch (_error) {
  $$('[data-study-status]').forEach(node=>node.textContent='Study tools are temporarily unavailable. Your lesson content is unaffected.');
  return;
 }
 if(notesResult.error||bookmarksResult.error){
  $$('[data-study-status]').forEach(node=>node.textContent='Study tools are temporarily unavailable. Your lesson content is unaffected.');
  return;
 }
 const notes=new Map((notesResult.data||[]).map(row=>[row.lesson_id,row.note]));
 const bookmarks=new Set((bookmarksResult.data||[]).map(row=>row.lesson_id));
 $$('[data-study-note]').forEach(input=>{input.value=notes.get(input.dataset.studyNote)||'';});
 $$('[data-study-bookmark]').forEach(button=>{
  const saved=bookmarks.has(button.dataset.studyBookmark);
  button.setAttribute('aria-pressed',String(saved));
  button.textContent=saved?'★ BOOKMARKED':'☆ BOOKMARK LESSON';
  button.classList.toggle('is-saved',saved);
 });
 $$('[data-study-save]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled)return;
  const lessonId=button.dataset.studySave,tools=button.closest('[data-study-tools]');
  const input=$('[data-study-note]',tools),status=$('[data-study-status]',tools),note=input?.value||'';
  if(note.length>5000){if(status)status.textContent='Notes must be 5,000 characters or fewer.';return;}
  button.disabled=true;if(status)status.textContent='Saving your private note…';
  let response;
  try{
   if(note.trim())response=await academySupabaseClient.from('academy_notes').upsert({
    user_id:userId,course_id:courseId,lesson_id:lessonId,note,updated_at:new Date().toISOString()
   },{onConflict:'user_id,course_id,lesson_id'});
   else response=await academySupabaseClient.from('academy_notes').delete()
    .eq('user_id',userId).eq('course_id',courseId).eq('lesson_id',lessonId);
  }catch(error){response={error};}
  button.disabled=false;
  if(response?.error){if(status)status.textContent='Your note was not saved. Check the connection and retry.';return;}
  if(status)status.textContent=note.trim()?'PRIVATE NOTE SAVED':'EMPTY NOTE REMOVED';
 }));
 $$('[data-study-bookmark]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled)return;
  const lessonId=button.dataset.studyBookmark,tools=button.closest('[data-study-tools]'),status=$('[data-study-status]',tools);
  const saved=button.getAttribute('aria-pressed')==='true';
  button.disabled=true;let response;
  try{
   response=saved
    ?await academySupabaseClient.from('academy_bookmarks').delete().eq('user_id',userId).eq('course_id',courseId).eq('lesson_id',lessonId)
    :await academySupabaseClient.from('academy_bookmarks').insert({user_id:userId,course_id:courseId,lesson_id:lessonId});
  }catch(error){response={error};}
  button.disabled=false;
  if(response?.error){if(status)status.textContent='Bookmark could not be updated. Please retry.';return;}
  const next=!saved;
  button.setAttribute('aria-pressed',String(next));
  button.textContent=next?'★ BOOKMARKED':'☆ BOOKMARK LESSON';
  button.classList.toggle('is-saved',next);
  if(status)status.textContent=next?'LESSON BOOKMARKED':'BOOKMARK REMOVED';
 }));
}
function applyAcademyProgressToCards(){
 courses.forEach(c=>{
  const unlocked=!c.isPremium||academyUnlockedCourses.includes(c.id);
  const done=unlocked&&Array.isArray(academyProgressCache[c.id])?academyProgressCache[c.id]:[];
  const count=done.length,pct=Math.round(count/c.lessonCount*100);
  const card=$('[data-course-card="'+c.id+'"]');
  const premiumMeta=$('[data-premium-meta="'+c.id+'"]');
  const progressArea=$('[data-course-progress-area="'+c.id+'"]');
  const cta=$('[data-course-cta="'+c.id+'"]');
  if(card&&c.isPremium)card.classList.toggle('is-unlocked',unlocked);
  if(premiumMeta)premiumMeta.hidden=unlocked;
  const adminMeta=$('[data-premium-admin="'+c.id+'"]');
  if(adminMeta)adminMeta.hidden=!(academyIsAdmin&&c.isPremium&&unlocked);
  if(progressArea)progressArea.hidden=!unlocked;
  if(cta)cta.textContent=c.isPremium&&academyIsAdmin&&unlocked?'OPEN MASTERCLASS ↗':c.isPremium&&!unlocked?'VIEW MASTERCLASS & ENROL ↗':pct===100?'REVISIT TRACK':'OPEN LEARNING PATH ↗';
  const fill=$('[data-course-progress-fill="'+c.id+'"]'),label=$('[data-course-progress-count="'+c.id+'"]'),percent=$('[data-course-progress-pct="'+c.id+'"]');
  if(fill){fill.style.width=pct+'%';const track=fill.parentElement;if(track)track.setAttribute('aria-valuenow',String(pct));}
  if(label)label.textContent=count+'/'+c.lessonCount+' LESSONS COMPLETE';
  if(percent)percent.textContent=pct+'%';
 });
 updateAcademyOverview();
}
async function refreshAcademyProgress(session,requestVersion){
 academyProgressCache={};academyUnlockedCourses=[];academyIsAdmin=false;academyMemberActive=false;academyRecentAttempts=[];academyMemberInfo=null;
 applyAcademyProgressToCards();
 const [progressResult,entitlementResult,profileResult,attemptResult]=await Promise.all([
  academySupabaseClient.from('academy_progress').select('course_id,completed_lessons').eq('user_id',session.user.id),
  academySupabaseClient.rpc('list_my_academy_entitlements'),
  academySupabaseClient.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle(),
  page==='academy'?academySupabaseClient.from('academy_quiz_attempts').select('course_id,score,total_questions,passed,submitted_at').eq('user_id',session.user.id).order('submitted_at',{ascending:false}).limit(5):Promise.resolve({data:[],error:null})
 ]);
 if(progressResult.error||entitlementResult.error||requestVersion!==academyLoadVersion){
  const message=$('#academy-overview-message');
  if(message)message.textContent='Your account learning data could not be refreshed. Please reload the Academy or contact support.';
  return;
 }
 const next={};
 (progressResult.data||[]).forEach(row=>{next[row.course_id]=Array.isArray(row.completed_lessons)?row.completed_lessons:[];});
 if(requestVersion!==academyLoadVersion)return;
 academyProgressCache=next;
 academyMemberInfo={
  displayName:typeof profileResult?.data?.display_name==='string'?profileResult.data.display_name.trim():'',
  email:typeof session.user.email==='string'?session.user.email:'',
  createdAt:typeof session.user.created_at==='string'?session.user.created_at:''
 };
 academyIsAdmin=profileResult?.data?.role==='admin';
 academyUnlockedCourses=academyIsAdmin?courses.filter(c=>c.isPremium).map(c=>c.id):(Array.isArray(entitlementResult.data)?entitlementResult.data:[]);
 academyMemberActive=page==='academy';
 academyRecentAttempts=page==='academy'?(attemptResult?.error?null:(Array.isArray(attemptResult?.data)?attemptResult.data:[])):[];
 applyAcademyProgressToCards();
}
function secureCourseLoadError(errors){
 const main=$('#main-content');
 if(!main)return;
 const codes=(errors||[]).map(error=>error?.code||'');
 const schemaMissing=codes.some(code=>['42P01','PGRST205','PGRST204','ACADEMY_CONTENT_NOT_SEEDED'].includes(code));
 main.innerHTML=schemaMissing?courseSetupPage():courseLoadErrorPage();
 $('#zl-course-retry')?.addEventListener('click',async()=>{
  const retry=$('#zl-course-retry');
  if(retry){retry.disabled=true;retry.textContent='RECONNECTING…';}
  const {data:{session}}=await academySupabaseClient.auth.getSession();
  if(session?.user)await loadSecureCourse(session);
  else window.location.reload();
 });
}
async function loadSecureCourse(session,requestVersion){
 const request=requestVersion??++academyLoadVersion;
 const filename=location.pathname.split('/').pop();
 const course=courses.find(x=>x.url===filename);
 if(!course){secureCourseLoadError([{code:'COURSE_ROUTE_MISSING'}]);return;}
 const main=$('#main-content');
 if(main)main.innerHTML=courseLoadingPage();
 const accessResult=await academySupabaseClient.rpc('get_academy_course_access',{p_course_id:course.id});
 if(request!==academyLoadVersion)return;
 if(accessResult.error){secureCourseLoadError([accessResult.error]);return;}
 if(accessResult.data!==true){
  const statusResult=await academySupabaseClient.rpc('get_my_academy_purchase_status',{p_course_id:course.id});
  if(request!==academyLoadVersion)return;
  if(statusResult.error){secureCourseLoadError([statusResult.error]);return;}
  if(main){main.innerHTML=premiumCoursePage(course,statusResult.data);initPremiumCoursePurchase(course,statusResult.data);}
  return;
 }
 const [lessonResult,questionResult,progressResult,attemptResult]=await Promise.all([
  academySupabaseClient.from('academy_lessons').select('lesson_id,lesson_order,title,content,practice').eq('course_id',course.id).order('lesson_order',{ascending:true}),
  academySupabaseClient.from('academy_quiz_questions').select('question_id,question_order,question,options').eq('course_id',course.id).order('question_order',{ascending:true}),
  academySupabaseClient.from('academy_progress').select('completed_lessons').eq('user_id',session.user.id).eq('course_id',course.id).maybeSingle(),
  academySupabaseClient.from('academy_quiz_attempts').select('score,total_questions,passed,submitted_at').eq('user_id',session.user.id).eq('course_id',course.id).order('submitted_at',{ascending:false}).limit(1).maybeSingle()
 ]);
 if(request!==academyLoadVersion)return;
 const errors=[lessonResult.error,questionResult.error,progressResult.error,attemptResult.error].filter(Boolean);
 if(errors.length){secureCourseLoadError(errors);return;}
 const validQuestions=Array.isArray(questionResult.data)&&questionResult.data.length>=5&&questionResult.data.every(q=>q.question_id&&typeof q.question==='string'&&Array.isArray(q.options)&&q.options.length>=2);
 if(!lessonResult.data?.length||!validQuestions||lessonResult.data.length!==course.lessonCount){
  secureCourseLoadError([{code:'ACADEMY_CONTENT_NOT_SEEDED'}]);return;
 }
 const validIds=new Set(lessonResult.data.map(x=>x.lesson_id));
 const done=[...new Set((Array.isArray(progressResult.data?.completed_lessons)?progressResult.data.completed_lessons:[]).filter(id=>validIds.has(id)))];
 academyProgressCache[course.id]=done;
 if(main){main.innerHTML=coursePage(course,lessonResult.data,questionResult.data,done,attemptResult.data);initSecureCourse(lessonResult.data,questionResult.data,session.user.id,done,attemptResult.data);initPremiumCourseDownload(course,lessonResult.data);}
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
  const form=$('#contact-form');
  if(!form.checkValidity()){form.reportValidity();return;}
  const name=$('#contact-name').value.trim(),type=$('#contact-type').value,subject=$('#contact-subject').value.trim()||type,message=$('#contact-message').value.trim();
  if(message.length<20){$('#contact-feedback').textContent='Please enter at least 20 characters so the email draft has enough context.';$('#contact-message').focus();return;}
  const body=['Name / organization: '+(name||'Not provided'),'Enquiry type: '+type,'','Message:',message,'','Sent from the ZERO LABS website.'].join('\n');
  const href='mailto:zerolabs.sec@gmail.com?cc=myousaf4qwer@gmail.com&subject='+encodeURIComponent('[ZERO LABS] '+subject)+'&body='+encodeURIComponent(body);
  $('#contact-feedback').textContent='Your email application should open with a draft. Review it before sending.';
  window.location.href=href;
 });
}
function initSearch(){
 const box=document.createElement('div');
 box.id='zl-search-panel';
 box.innerHTML='<div id="zl-search-box" role="dialog" aria-modal="true" aria-labelledby="zl-search-title"><div class="zl-search-head"><div class="eyebrow" id="zl-search-title">ZERO LABS / QUICK SEARCH</div><button id="zl-search-close" type="button" aria-label="Close search">CLOSE ×</button></div><input id="zl-search-input" type="search" aria-label="Search ZERO LABS pages and learning tracks" placeholder="Search learning, checkup, tools, services…" autocomplete="off"><div id="zl-search-results" aria-live="polite"></div><p class="form-note">Press ESC to close · Ctrl / ⌘ + K to open</p></div>';
 document.body.appendChild(box);
 const input=$('#zl-search-input',box),results=$('#zl-search-results',box),closeButton=$('#zl-search-close',box);
 let previous=null;
 function render(value){
  const query=String(value||'').trim().toLowerCase();
  if(query.length<2){
   results.innerHTML='<div class="zl-search-empty"><p>TYPE AT LEAST TWO CHARACTERS TO SEARCH THE SITE AND ALL COURSE TRACKS.</p><div class="zl-search-shortcuts"><a href="academy.html"><strong>ACADEMY</strong><span>Cross-disciplinary learning paths</span></a><a href="labs.html"><strong>PRACTICE LABS</strong><span>Safe browser exercises</span></a><a href="checkup.html"><strong>SECURITY CHECKUP</strong><span>Private personal checklist</span></a></div></div>';
   return;
  }
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.level+' '+course.time]));
  const matches=searchable.filter(x=>(x[0]+' '+x[2]).toLowerCase().includes(query));
  const visible=matches.slice(0,12);
  results.innerHTML=visible.length?visible.map(x=>'<a href="'+x[1]+'"><strong>'+x[0]+'</strong><br><span class="muted">'+x[2]+'</span></a>').join('')+(matches.length>visible.length?'<div class="zl-search-more">SHOWING 12 OF '+matches.length+' MATCHES. REFINE YOUR SEARCH TO NARROW THE RESULTS.</div>':''):'<div class="empty-state">No match found. Try “Linux”, “privacy”, “checkup” or “web security”.</div>';
 }
 function open(){previous=document.activeElement;box.classList.add('open');render(input.value);input.focus();}
 function close(){box.classList.remove('open');if(previous&&typeof previous.focus==='function')previous.focus();}
 $('#zl-search-open').addEventListener('click',open);
 closeButton.addEventListener('click',close);
 input.addEventListener('input',()=>render(input.value));
 box.addEventListener('click',e=>{if(e.target===box)close();});
 box.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||!box.classList.contains('open'))return;
  const focusable=Array.from(box.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]'));
  if(!focusable.length)return;
  const first=focusable[0],last=focusable[focusable.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 });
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
 $$('.reveal').forEach(x=>x.classList.add('in-view'));

}
shell();initLanguage();initGlobal();initSearch();initTheme();
if(page==='academy')initAcademyCatalogue();
if(page==='research')initResearchLibrary();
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
const ZL_SITE_URL = 'https://myousaf4qwer-svg.github.io/zero-labs/';
function zlLoadSupabase(){
 return new Promise((resolve,reject)=>{
  if(window.supabase?.createClient){resolve(window.supabase);return;}
  const script=document.createElement('script');
  script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.min.js';
  script.async=true;
  script.referrerPolicy='no-referrer';
  script.onload=()=>window.supabase?.createClient?resolve(window.supabase):reject(new Error('Supabase SDK did not load.'));
  script.onerror=()=>reject(new Error('Could not load the authentication library. Check your internet connection.'));
  document.head.appendChild(script);
 });
}
function initZeroLabsAccounts(){
 const header=$('.header-actions');
 if(!header)return;
 const authButton=document.createElement('button');
 authButton.type='button';authButton.className='zl-control';authButton.id='zl-account-open';authButton.textContent='CONNECTING…';authButton.disabled=true;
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
 #zl-account-card button{min-height:43px;padding:11px 15px;border:1px solid #172b49;background:#172b49;color:white;font:10px monospace;letter-spacing:.05em;cursor:pointer}
 #zl-account-card button.secondary{background:transparent;color:#172b49}
 #zl-account-card button:disabled{opacity:.55;cursor:wait}
 .zl-auth-tabs,.zl-auth-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:17px}
 #zl-account-card .zl-google-auth{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;margin-top:14px;background:#fff;color:#172033;border:1px solid #cbd2dc;font:600 11px system-ui;letter-spacing:.04em;transition:border-color .2s,transform .2s}
 #zl-account-card .zl-google-auth:hover{border-color:#172b49;transform:translateY(-1px)}
 #zl-account-card .zl-google-auth:disabled{opacity:.55;cursor:wait;transform:none}
 #zl-account-card .zl-google-g{font:700 19px Arial,sans-serif;color:#4285f4}
 #zl-auth-feedback{min-height:24px;margin-top:13px;font:11px/1.7 monospace;color:#172b49;overflow-wrap:anywhere}
 #zl-auth-feedback[data-state="error"]{color:#a12e35}
 #zl-auth-feedback[data-state="success"]{color:#276b48}
 #zl-auth-help{margin-top:10px;padding:13px 14px;border-left:3px solid #c49a35;background:#fff8e6;color:#594a25;font:11px/1.7 monospace}
 #zl-auth-help a{display:inline-block;margin-top:7px;color:#172b49;font-weight:700;text-decoration:underline;text-underline-offset:3px}
 #zl-auth-resend{font-size:10px!important}
 #zl-auth-close{float:right;background:transparent!important;color:#171a20!important;border-color:#c9cece!important}
 #zl-admin-area{margin-top:22px;border-top:1px solid #d5d8d5;padding-top:18px}
 #zl-admin-events{display:grid;gap:8px;margin-top:12px}
 #zl-admin-purchases{margin-top:24px;padding-top:18px;border-top:1px solid #d5d8d5}
 #zl-admin-purchase-list{display:grid;gap:10px;margin-top:12px}
 .zl-purchase-row{padding:13px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-purchase-row strong{display:block;color:#172b49}
 .zl-purchase-row input{margin-top:8px}
 .zl-purchase-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
 .zl-purchase-row .zl-reject{background:transparent;color:#a13636;border-color:#c77b7b}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#172b49}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="zl-auth-brand"><span class="brand-mark" aria-hidden="true">Z</span><div><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><div class="zl-auth-label">MEMBER IDENTITY</div></div></div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><div class="zl-password-field"><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" required placeholder="At least 8 characters"><button type="button" class="secondary" id="zl-auth-toggle-password" aria-label="Show password" aria-pressed="false">SHOW</button></div></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login" aria-pressed="true">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup" aria-pressed="false">CREATE ACCOUNT</button></div><button type="button" class="zl-google-auth" id="zl-auth-google"><span aria-hidden="true" class="zl-google-g">G</span><span>CONTINUE WITH GOOGLE</span></button><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div class="zl-auth-actions" id="zl-auth-recovery-wrap"><button type="button" class="secondary" id="zl-auth-forgot">FORGOT PASSWORD?</button></div><div id="zl-auth-feedback" data-state="info" role="status" aria-live="polite"></div><div id="zl-auth-help" hidden><span id="zl-auth-help-text"></span><br><a id="zl-auth-help-link" href="https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers" target="_blank" rel="noopener noreferrer">OPEN SUPABASE AUTH SETTINGS ↗</a></div><div class="zl-auth-actions"><button type="button" class="secondary" id="zl-auth-resend" hidden>RESEND CONFIRMATION EMAIL</button></div><div id="zl-admin-area" hidden><div id=\"zl-admin-dashboard\"><div class=\"eyebrow\">FOUNDER CONSOLE / PLATFORM OVERVIEW</div><h3>ACADEMY PERFORMANCE</h3><button type=\"button\" class=\"secondary\" id=\"zl-refresh-dashboard\">REFRESH OVERVIEW</button><div id=\"zl-admin-metrics\" class=\"zl-admin-metrics\"><div class=\"zl-event\">Loading aggregate platform metrics…</div></div></div><div class="eyebrow">FOUNDER CONSOLE / OPERATIONS</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div><div id="zl-admin-purchases"><div class="eyebrow">PREMIUM ACADEMY / ENROLMENT REVIEW</div><h3>PAYMENT VERIFICATION QUEUE</h3><p>Verify payment outside this website before granting access. The approval action records your verified reference and unlocks only that member and course.</p><button type="button" class="secondary" id="zl-refresh-purchases">REFRESH PURCHASE REQUESTS</button><div id="zl-admin-purchase-list"></div></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=(msg,state='info')=>{$id('zl-auth-feedback').textContent=msg;$id('zl-auth-feedback').dataset.state=state;};
 let client=null,mode='login',busy=false,previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;panel.classList.add('open');const target=$id('zl-auth-fields').hidden?$id('zl-auth-close'):$id('zl-auth-email');target.focus();if(!client)feedback('Connecting to the secure account service…');};
 const close=()=>{panel.classList.remove('open');if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();};
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('open'))return;
  if(e.key==='Escape'){close();return;}
  if(e.key==='Tab'){
   const focusables=Array.from(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(el=>!el.hidden&&el.getAttribute('aria-hidden')!=='true'&&el.getClientRects().length>0);
   if(!focusables.length)return;
   const first=focusables[0],last=focusables[focusables.length-1];
   const focusIndex=focusables.indexOf(document.activeElement);
   if(e.shiftKey&&focusIndex<=0){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&(focusIndex===focusables.length-1||focusIndex<0)){e.preventDefault();first.focus();}
  }
 });
 function setMode(next){
  mode=next;
  const recovery=next==='recovery';
  $id('zl-account-title').textContent=recovery?'RESET YOUR PASSWORD.':next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=recovery?'Choose a new password for your ZERO LABS member account.':next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-fields').hidden=false;
  $id('zl-auth-tabs').hidden=recovery;
  $id('zl-auth-google').hidden=recovery;
  $id('zl-auth-submit-wrap').hidden=false;
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-name').required=next==='signup';
  $id('zl-auth-email').readOnly=recovery;
  $id('zl-auth-login').setAttribute('aria-pressed',String(next==='login'));
  $id('zl-auth-signup').setAttribute('aria-pressed',String(next==='signup'));
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-password').type='password';
  $id('zl-auth-toggle-password').textContent='SHOW';
  $id('zl-auth-toggle-password').setAttribute('aria-pressed','false');
  $id('zl-auth-toggle-password').setAttribute('aria-label','Show password');
  $id('zl-auth-submit').textContent=recovery?'UPDATE PASSWORD':next==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';
  $id('zl-auth-forgot').hidden=next!=='login';
  $id('zl-auth-help').hidden=true;
  $id('zl-auth-resend').hidden=true;
  $id('zl-signed-in-actions').hidden=true;
  feedback('');
 }
 function openPasswordRecovery(session){
  setMode('recovery');
  $id('zl-auth-email').value=session?.user?.email||$id('zl-auth-email').value;
  $id('zl-auth-password').value='';
  $id('zl-account-panel').classList.add('open');
  authButton.textContent='RESET PASSWORD';
  feedback('Reset link accepted. Choose a new password of at least 8 characters.','info');
  $id('zl-auth-password').focus();
 }
 function bindCourseGate(){
  const signIn=$('#zl-course-signin'),signUp=$('#zl-course-signup');
  if(signIn)signIn.addEventListener('click',()=>{setMode('login');open();});
  if(signUp)signUp.addEventListener('click',()=>{setMode('signup');open();});
 }
 $id('zl-auth-login').addEventListener('click',()=>setMode('login'));
 $id('zl-auth-signup').addEventListener('click',()=>setMode('signup'));
 $id('zl-auth-toggle-password').addEventListener('click',()=>{const input=$id('zl-auth-password'),show=input.type==='password';input.type=show?'text':'password';$id('zl-auth-toggle-password').textContent=show?'HIDE':'SHOW';$id('zl-auth-toggle-password').setAttribute('aria-pressed',String(show));$id('zl-auth-toggle-password').setAttribute('aria-label',show?'Hide password':'Show password');});
 async function recordEvent(eventName){
  try{
   if(!client)return false;
   const {data,error:sessionError}=await client.auth.getSession();
   if(sessionError||!data?.session?.user)return false;
   const {error}=await client.from('activity_events').insert({
    user_id:data.session.user.id,
    event_name:eventName,
    page_path:location.pathname.slice(0,240)
   });
   return !error;
  }catch(_error){
   // Analytics is best-effort and must never interrupt authentication or learning.
   return false;
  }
 }
 async function loadAdminDashboard(){
  const grid=$id('zl-admin-metrics');
  if(!grid)return;
  grid.innerHTML='<div class="zl-event">Loading aggregate platform metrics…</div>';
  let response;
  try{response=await client.rpc('get_admin_academy_dashboard');}
  catch(error){response={error};}
  if(response?.error){grid.textContent='Could not load the founder overview. Check administrator permissions.';return;}
  const stats=Array.isArray(response.data)?response.data[0]:response.data;
  if(!stats){grid.textContent='No platform metrics were returned.';return;}
  const metrics=[
   ['MEMBER ACCOUNTS','total_members'],['NEW MEMBERS / 30 DAYS','new_members_30d'],
   ['ACTIVE MEMBERS / 30 DAYS','active_members_30d'],['ACTIVITY EVENTS / 7 DAYS','activity_events_7d'],
   ['COURSE CATALOGUE','courses'],['PREMIUM TRACKS','premium_courses'],
   ['ACTIVE PREMIUM ACCESS','active_premium_entitlements'],['PENDING ENROLMENTS','pending_purchase_requests'],
   ['LESSONS MARKED COMPLETE','completed_lesson_marks'],['LEARNING RECORDS','active_learning_records'],
   ['ASSESSMENT ATTEMPTS','quiz_attempts'],['ASSESSMENT PASS RATE','quiz_pass_rate'],
   ['CERTIFICATES ISSUED','certificates_issued']
  ];
  grid.innerHTML=metrics.map(([label,key])=>{
   const value=Number(stats[key]??0);
   const formatted=key==='quiz_pass_rate'?value.toFixed(1)+'%':Math.round(value).toLocaleString();
   return '<article class="zl-metric"><span>'+label+'</span><strong>'+formatted+'</strong></article>';
  }).join('');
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
 async function loadAdminPurchases(){
  const list=$id('zl-admin-purchase-list');
  if(!list)return;
  list.innerHTML='<div class="zl-event">Loading premium enrolment requests…</div>';
  const {data:requests,error}=await client.rpc('admin_list_academy_purchase_requests');
  if(error){list.textContent='Could not load purchase requests. Check founder permissions.';return;}
  if(!requests?.length){list.innerHTML='<div class="zl-event">No premium enrolment requests yet.</div>';return;}
  list.innerHTML=requests.map(row=>{
   const requestId=escapeHTML(row.request_id);
   const date=row.requested_at?new Date(row.requested_at).toLocaleString():'';
   const action=row.status==='pending'?'<label for="zl-ref-'+requestId+'">VERIFIED PAYMENT REFERENCE</label><input id="zl-ref-'+requestId+'" maxlength="120" autocomplete="off" placeholder="Enter transfer reference after verification"><div class="zl-purchase-actions"><button type="button" data-approve-purchase="'+requestId+'">VERIFY & UNLOCK</button><input id="zl-reason-'+requestId+'" maxlength="500" placeholder="Rejection reason"><button type="button" class="zl-reject" data-reject-purchase="'+requestId+'">REJECT</button></div>':'<div class="form-note">REVIEW / '+escapeHTML(row.status.toUpperCase())+(row.payment_reference?' · REF '+escapeHTML(row.payment_reference):'')+(row.review_note?' · '+escapeHTML(row.review_note):'')+'</div>';
   return '<article class="zl-purchase-row"><strong>'+escapeHTML(row.display_name||'Member')+' · '+escapeHTML(row.email||'')+'</strong>'+escapeHTML(row.course_title||row.course_id)+' · PKR '+Number(row.amount_pkr||0).toLocaleString('en-PK')+'<br>REQUESTED / '+escapeHTML(date)+'<br>STATUS / '+escapeHTML(row.status.toUpperCase())+action+'</article>';
  }).join('');
 }
 async function refreshSession(session){
  const request=++academyLoadVersion;
  if(!session?.user){
   authButton.textContent='SIGN IN';
   $id('zl-auth-fields').hidden=false;
   $id('zl-auth-tabs').hidden=false;
   $id('zl-auth-submit-wrap').hidden=false;
   $id('zl-auth-forgot').hidden=mode!=='login';
   $id('zl-auth-google').hidden=false;
   $id('zl-auth-email').readOnly=false;
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   $id('zl-account-title').textContent=mode==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
   $id('zl-auth-intro').textContent=mode==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
   $id('zl-auth-password').value='';
   academyProgressCache={};
   academyUnlockedCourses=[];
   academyIsAdmin=false;
   academyMemberActive=false;
   academyRecentAttempts=[];
   academyMemberInfo=null;
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }else if(page==='academy'||page==='home'){applyAcademyProgressToCards();}
   return;
  }
  authButton.textContent='ACCOUNT';
  try{
   if(page==='course')await loadSecureCourse(session,request);
   else if(page==='academy'||page==='home')await refreshAcademyProgress(session,request);
  }catch(_error){
   if(request!==academyLoadVersion)return;
   if(page==='course')secureCourseLoadError([{code:'NETWORK_ERROR'}]);
   else{
    const message=$('#academy-overview-message');
    if(message)message.textContent='You are signed in, but learning progress could not be refreshed. Check your connection and reload this page.';
    applyAcademyProgressToCards();
   }
  }
  if(request!==academyLoadVersion)return;
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-auth-forgot').hidden=true;
  $id('zl-auth-google').hidden=true;
  $id('zl-auth-email').readOnly=false;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  let profile=null;
  try{
   const response=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
   if(!response.error)profile=response.data;
  }catch(_error){
   // A profile lookup failure must not undo a valid Auth session.
  }
  if(request!==academyLoadVersion)return;
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   try{await Promise.all([loadAdminDashboard(),loadAdminEvents(),loadAdminPurchases()]);}
   catch(_error){feedback('You are signed in. Some founder dashboard data could not be refreshed.','error');}
  }else{$id('zl-admin-area').hidden=true;}
  let pageEventSeen=false;
  const pageEventKey='zl_page_event_'+location.pathname;
  try{pageEventSeen=sessionStorage.getItem(pageEventKey)==='1';}catch(_error){}
  if(!pageEventSeen){
   try{sessionStorage.setItem(pageEventKey,'1');}catch(_error){}
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   academySupabaseClient=client;
   authButton.disabled=false;
   client.auth.onAuthStateChange((event,nextSession)=>{
    setTimeout(()=>{
     if(event==='PASSWORD_RECOVERY'){openPasswordRecovery(nextSession);return;}
     if(event==='INITIAL_SESSION')return;
     refreshSession(nextSession).catch(()=>{feedback('Your sign-in is active, but the member workspace could not refresh. Reload the page to retry.','error');});
    },0);
   });
   const {data:{session}}=await client.auth.getSession();
   if(mode!=='recovery')await refreshSession(session);
   if(page==='certificate')initCertificateVerify();
  }catch(error){
   authButton.disabled=false;
   authButton.textContent='ACCOUNT UNAVAILABLE';
   authButton.title='The account service could not be initialized. Open the account panel for details.';
   feedback('The secure account service could not be loaded. Check your connection and refresh the page.','error');
  }
 }
 function showAuthHelp(message,url,label){
  const panel=$id('zl-auth-help'),link=$id('zl-auth-help-link');
  $id('zl-auth-help-text').textContent=message;
  link.href=url;link.textContent=label+' ↗';
  panel.hidden=false;
 }
 function authErrorMessage(error,action){
  const code=String(error?.code||error?.error_code||'').toLowerCase();
  const message=String(error?.message||'');
  if(action==='signup'&&(code==='signup_disabled'||code==='email_provider_disabled')){
   showAuthHelp('New member registration is disabled in the Supabase project. No account was created. Enable “Allow new users to sign up” for the Email provider, then retry.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers','OPEN EMAIL AUTH SETTINGS');
   return 'Registration is currently turned off by the account server (signup_disabled).';
  }
  if(code==='redirect_to_not_allowed'||/redirect.*not.*allow|not.*allow.*redirect/i.test(message)){
   showAuthHelp('Supabase rejected the email-confirmation destination. Add the official ZERO LABS URL to Authentication → URL Configuration → Redirect URLs.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/url-configuration','OPEN REDIRECT URL SETTINGS');
   return 'The email confirmation redirect is not allowlisted.';
  }
  if(code==='email_address_not_authorized'){
   showAuthHelp('Supabase default email delivery is restricted. Configure a custom SMTP provider before allowing registrations from the public.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/smtp','OPEN SMTP SETTINGS');
   return 'Supabase could not send email to this address with the current email provider.';
  }
  if(code==='email_not_confirmed')return 'Confirm your email address using the link in your inbox, then sign in again.';
  if(code==='over_email_send_rate_limit'||code==='over_request_rate_limit')return 'Too many requests were made. Wait a few minutes before trying again.';
  if(code==='weak_password')return 'Choose a stronger password that meets the project password policy.';
  if(action==='signup'&&(code==='email_exists'||code==='user_already_exists'))return 'This registration could not be completed. Try signing in with this address, or use a different email.';
  return message||'Authentication failed. Please try again.';
 }
 async function submitAuth(action){
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  const password=$id('zl-auth-password').value;
  const displayName=$id('zl-auth-name').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){feedback('Enter a valid email address.','error');$id('zl-auth-email').focus();return;}
  if(!password){feedback('Enter your password.','error');return;}
  if(action==='signup'&&!displayName){feedback('Enter the display name for your member profile.','error');$id('zl-auth-name').focus();return;}
  if((action==='signup'||action==='recovery')&&password.length<8){feedback('Use a password with at least 8 characters.','error');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  $id('zl-auth-submit').textContent=action==='recovery'?'UPDATING PASSWORD…':action==='signup'?'CREATING ACCOUNT…':'VERIFYING ACCOUNT…';
  feedback('SECURELY CONNECTING…');
  $id('zl-auth-help').hidden=true;$id('zl-auth-resend').hidden=true;
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName},emailRedirectTo:ZL_SITE_URL}});
   }else if(action==='recovery'){
    result=await client.auth.updateUser({password});
   }else{
    result=await client.auth.signInWithPassword({email,password});
   }
   if(result.error)throw result.error;
   const session=result.data?.session||null;
   const user=result.data?.user||null;
   if(action==='recovery'){
    setMode('login');
    const current=await client.auth.getSession();
    if(current.data?.session)await refreshSession(current.data.session);
    feedback('Your password has been updated. Your member session remains active.','success');
   }else if(action==='signup'&&!session){
    if(user&&Array.isArray(user.identities)&&user.identities.length===0){
     feedback('If this email already has an account, sign in instead. If it is a new registration, check your inbox for a confirmation link. For privacy, account existence is not disclosed.','success');
    }else if(user){
     feedback('Registration request accepted. Your account is not active yet. Check your inbox and confirm the email address before signing in.','success');
     $id('zl-auth-resend').hidden=false;
    }else{
     feedback('Supabase did not return a member record. No active session was created; please retry or contact support.','error');
    }
   }else if(!session){
    feedback('Sign-in did not establish an active session. Confirm your email address or retry.','error');
   }else{
    feedback(action==='signup'?'Account created and signed in successfully.':'Signed in successfully.','success');
    await recordEvent(action==='signup'?'sign_up':'sign_in');
    await refreshSession(session);
   }
  }catch(error){
   feedback(authErrorMessage(error,action),'error');
  }finally{
   busy=false;$id('zl-auth-submit').disabled=false;
   $id('zl-auth-submit').textContent=mode==='recovery'?'UPDATE PASSWORD':mode==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';
  }
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 $id('zl-auth-forgot').addEventListener('click',async()=>{
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){
   feedback('Enter the email address for the account, then request a reset link.','error');
   $id('zl-auth-email').focus();
   return;
  }
  const button=$id('zl-auth-forgot');
  busy=true;button.disabled=true;button.textContent='REQUESTING RESET…';
  $id('zl-auth-help').hidden=true;
  feedback('Requesting a secure password reset link…');
  try{
   const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:ZL_SITE_URL});
   if(error)throw error;
   feedback('If an account exists and email delivery is available, a password reset link has been requested. Check your inbox and spam folder.','success');
  }catch(error){
   feedback(authErrorMessage(error,'recovery'),'error');
  }finally{
   busy=false;button.disabled=false;button.textContent='FORGOT PASSWORD?';
  }
 });
 $id('zl-auth-google').addEventListener('click',async()=>{
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const button=$id('zl-auth-google');
  busy=true;button.disabled=true;button.querySelector('span:last-child').textContent='CONNECTING TO GOOGLE…';
  feedback('Redirecting securely to Google…');$id('zl-auth-help').hidden=true;
  try{
   const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:ZL_SITE_URL,queryParams:{prompt:'select_account'}}});
   if(error)throw error;
  }catch(error){
   const code=String(error?.code||error?.error_code||'').toLowerCase();
   if(code==='provider_disabled'||/provider.*not.*enabled|unsupported_provider/i.test(String(error?.message||''))){
    showAuthHelp('Google sign-in is added to the website, but the Google provider still needs to be enabled and connected in Supabase Auth. Add the Google OAuth Client ID and Client Secret there, then add the Supabase callback URL in Google Cloud.','https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers','CONFIGURE GOOGLE SIGN-IN');
    feedback('Google sign-in is not configured on the account server yet.','error');
   }else feedback(error?.message||'Google sign-in could not start. Please try again.','error');
   busy=false;button.disabled=false;button.querySelector('span:last-child').textContent='CONTINUE WITH GOOGLE';
  }
 });
 $id('zl-auth-resend').addEventListener('click',async()=>{
  if(!client){feedback('The secure account service is not ready yet.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){feedback('Enter the same valid email address used for registration.','error');$id('zl-auth-email').focus();return;}
  const button=$id('zl-auth-resend');
  button.disabled=true;button.textContent='SENDING…';
  try{
   const {error}=await client.auth.resend({type:'signup',email,options:{emailRedirectTo:ZL_SITE_URL}});
   if(error)throw error;
   feedback('If this registration is pending, a new confirmation email has been requested. Check your inbox and spam folder.','success');
  }catch(error){
   feedback(authErrorMessage(error,'resend'),'error');
  }finally{
   button.disabled=false;button.textContent='RESEND CONFIRMATION EMAIL';
  }
 });
 ['zl-auth-name','zl-auth-email','zl-auth-password'].forEach(id=>$id(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();submitAuth(mode);}}));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  try {
   const {error}=await client.auth.signOut();
   if(error)throw error;
   feedback('You have signed out.','success');
   await refreshSession(null);
  } catch (_error) {
   feedback('Sign-out could not be confirmed. Check your connection and retry.','error');
  }
 });
 $id('zl-refresh-dashboard').addEventListener('click',loadAdminDashboard);
 $id('zl-refresh-events').addEventListener('click',loadAdminEvents);
 $id('zl-refresh-purchases').addEventListener('click',loadAdminPurchases);
 $id('zl-admin-purchase-list').addEventListener('click',async event=>{
  const approve=event.target.closest('[data-approve-purchase]');
  const reject=event.target.closest('[data-reject-purchase]');
  if(approve){
   const id=approve.dataset.approvePurchase,reference=$id('zl-ref-'+id)?.value.trim()||'';
   if(reference.length<3){feedback('Enter the verified payment reference before unlocking.','error');return;}
   approve.disabled=true;
   const {error}=await client.rpc('admin_approve_academy_purchase',{p_request_id:id,p_payment_reference:reference});
   if(error){feedback('Payment approval failed: '+error.message,'error');approve.disabled=false;return;}
   feedback('Payment verified and premium course access granted.','success');
   await loadAdminPurchases();
  }else if(reject){
   const id=reject.dataset.rejectPurchase,note=$id('zl-reason-'+id)?.value.trim()||'';
   if(note.length<3){feedback('Add a short reason before rejecting this request.','error');return;}
   reject.disabled=true;
   const {error}=await client.rpc('admin_reject_academy_purchase',{p_request_id:id,p_review_note:note});
   if(error){feedback('Request rejection failed: '+error.message,'error');reject.disabled=false;return;}
   feedback('Enrolment request rejected.','success');
   await loadAdminPurchases();
  }
 });
 setMode('login');
 start();
}
initZeroLabsAccounts();


})();
+max+' <small>/ INDIVIDUAL COURSE</small></div><p>Premium programmes are priced individually. The exact fee is shown on each course card and enrolment page.</p><ul><li>'+premium.length+' protected masterclasses</li><li>Eight lessons per masterclass</li><li>Ten graded assessment questions</li><li>Access granted only after entitlement verification</li></ul><a class="button button-light" href="academy.html#premium-collection">VIEW MASTERCLASSES ↗</a></article></section>'+
 '<section class="section pricing-disclosure"><div class="eyebrow">PAYMENT & ACCESS CONTROL</div><h2>REQUEST FIRST.<br>VERIFY BEFORE ACCESS.</h2><p>ZERO LABS currently does not process card payments or recurring subscriptions on this website. A premium enrolment request is recorded for review; payment instructions and settlement details are confirmed separately. An administrator verifies the payment reference before granting access to the requested course. Sending a request is not a payment and does not unlock lessons.</p><div class="pricing-actions"><a href="contact.html" class="button-outline">ASK AN ENROLMENT QUESTION ↗</a><a href="trust.html" class="button-outline">READ ACCESS & PRIVACY TERMS ↗</a></div></section>';
}
function learnPage(){
 return '<section class="learn-page"><div class="learn-layout"><aside class="learn-sidebar" aria-label="Learner navigation"><div class="learn-sidebar-heading"><span>LEARNER WORKSPACE</span><strong>MY ZERO / LABS</strong></div><nav class="learn-side-nav"><a href="#dashboard" data-learn-tab="dashboard"><span>▦</span>Dashboard</a><a href="#my-learning" data-learn-tab="my-learning"><span>▤</span>My learning</a><a href="#skills" data-learn-tab="skills"><span>⌁</span>Skills tracking</a><a href="#projects" data-learn-tab="projects"><span>◇</span>Projects</a><a href="#workspaces" data-learn-tab="workspaces"><span>▣</span>Workspaces</a></nav><div class="learn-sidebar-card"><span>KEEP YOUR MOMENTUM</span><h3>One clear next step is enough.</h3><p>Continue a course, practice a skill or record a project outcome.</p><a href="paths.html">EXPLORE LEARNING PATHS ↗</a></div><div class="learn-sidebar-foot">PROGRESS SYNCED TO YOUR MEMBER ACCOUNT<br>PERSONAL NOTES STAY IN THIS BROWSER</div></aside><div class="learn-main"><div class="learn-main-heading"><div><span class="eyebrow">ZERO LABS / MEMBER AREA</span><h1>YOUR LEARNING.<br><em>YOUR PROGRESS.</em></h1><p>Pick up where you left off, plan your next course and turn practice into a portfolio.</p></div><a class="learn-heading-cta" href="academy.html">BROWSE CATALOGUE ↗</a></div><div class="learn-access-callout" id="learn-access"><div><strong>Sign in to open your personal learning workspace.</strong><p>Your saved course progress and premium access are loaded from your member account.</p></div><div><button type="button" id="learn-signin" class="button">SIGN IN</button><button type="button" id="learn-signup" class="button-outline">CREATE ACCOUNT</button></div></div><section class="learn-panel" data-learn-panel="dashboard"><div class="learn-panel-heading"><div><span class="eyebrow">01 / DASHBOARD</span><h2>WELCOME BACK TO LEARNING.</h2></div><span class="learn-panel-note">MEMBER PROGRESS & ASSESSMENTS</span></div>'+academyOverview()+'<div class="learn-dashboard-shortcuts"><a href="paths.html"><strong>Choose a learning path</strong><span>Find a guided skill or career-aligned route ↗</span></a><a href="projects.html"><strong>Start a portfolio project</strong><span>Apply your learning in a controlled brief ↗</span></a><a href="resources.html"><strong>Open the resource center</strong><span>Find documentation and practice tools ↗</span></a></div></section><section class="learn-panel" data-learn-panel="my-learning" hidden><div class="learn-panel-heading"><div><span class="eyebrow">02 / MY LEARNING</span><h2>YOUR COURSES.</h2></div><a href="academy.html" class="learn-inline-link">ALL COURSES ↗</a></div><div class="learn-course-controls"><label><span>SEARCH YOUR TRACKS</span><input id="learn-course-search" type="search" placeholder="Search a course…" autocomplete="off"></label><label><span>SHOW</span><select id="learn-course-filter"><option value="all">All available tracks</option><option value="in-progress">In progress</option><option value="completed">Completed</option><option value="saved">Saved on this device</option></select></label></div><div id="learn-course-list" class="learn-course-list"></div><p class="learn-local-note">Saved course bookmarks are stored locally in this browser. Lesson completion and course entitlements come from your ZERO LABS member account.</p></section><section class="learn-panel" data-learn-panel="skills" hidden><div class="learn-panel-heading"><div><span class="eyebrow">03 / SKILL TRACKING</span><h2>DISCIPLINE BY DISCIPLINE.</h2></div><span class="learn-panel-note">BASED ON COMPLETED LESSONS</span></div><div id="learn-skills-grid" class="learn-skills-grid"></div></section><section class="learn-panel" data-learn-panel="projects" hidden><div class="learn-panel-heading"><div><span class="eyebrow">04 / PROJECT BOARD</span><h2>MAKE THE WORK VISIBLE.</h2></div><a href="projects.html" class="learn-inline-link">PROJECT LIBRARY ↗</a></div><p class="learn-panel-lead">Mark a project complete when its deliverable is ready for review. Project status is saved on this device only.</p><div id="learn-project-board" class="learn-project-board">'+renderProjectCards()+'</div></section><section class="learn-panel" data-learn-panel="workspaces" hidden><div class="learn-panel-heading"><div><span class="eyebrow">05 / PERSONAL WORKSPACE</span><h2>YOUR LEARNING NOTEBOOK.</h2></div><span class="learn-panel-note">LOCAL TO THIS BROWSER</span></div><div class="workspace-note-card"><label for="learn-workspace-note">NOTES, QUESTIONS AND NEXT STEPS</label><textarea id="learn-workspace-note" rows="12" placeholder="Write your learning notes, project ideas or questions here. Avoid passwords, tokens and sensitive information."></textarea><div class="workspace-note-actions"><button type="button" id="learn-workspace-save" class="button">SAVE NOTES ON THIS DEVICE</button><span id="learn-workspace-status" aria-live="polite">NOT YET SAVED</span></div><p>This is a local notebook, not a cloud code execution environment. Notes are not uploaded to ZERO LABS or synchronized between devices. Use the Practice Labs and Tools pages for the current supported interactive exercises.</p></div><div class="workspace-shortcuts"><a href="labs.html">OPEN PRACTICE LABS ↗</a><a href="tools.html">OPEN SECURITY TOOLS ↗</a><a href="resources.html">BROWSE DOCUMENTATION ↗</a></div></section></div></div></section>';
}
function renderLearnCourseList(){
 const list=$('#learn-course-list');if(!list)return;
 const query=($('#learn-course-search')?.value||'').trim().toLowerCase(),filter=$('#learn-course-filter')?.value||'all';
 const saved=new Set(store.get('zl-saved-courses',[]));
 const available=courses.filter(course=>!course.isPremium||academyUnlockedCourses.includes(course.id));
 const rows=available.filter(course=>{
  const count=Math.min(countCourseProgress(course.id),course.lessonCount);
  const matchesQuery=!query||(course.name+' '+course.desc+' '+course.level).toLowerCase().includes(query);
  const matchesFilter=filter==='all'||(filter==='in-progress'&&count>0&&count<course.lessonCount)||(filter==='completed'&&count===course.lessonCount)||(filter==='saved'&&saved.has(course.id));
  return matchesQuery&&matchesFilter;
 });
 if(!rows.length){list.innerHTML='<div class="learn-empty-state"><strong>No tracks match this view.</strong><p>Try another filter, browse the catalogue or save a course from this list.</p><a href="academy.html">OPEN THE COURSE CATALOGUE ↗</a></div>';return;}
 list.innerHTML=rows.slice(0,45).map(course=>{
  const count=Math.min(countCourseProgress(course.id),course.lessonCount),percent=Math.round(count/course.lessonCount*100),isSaved=saved.has(course.id);
  return '<article class="learn-course-row"><div class="learn-course-info"><span class="tag">'+escapeHTML(course.level)+' / '+(course.isPremium?'PREMIUM MASTERCLASS':'STANDARD TRACK')+'</span><h3><a href="'+escapeHTML(course.url)+'">'+escapeHTML(course.name)+'</a></h3><p>'+escapeHTML(course.desc)+'</p><div class="learn-course-meter"><span style="width:'+percent+'%"></span></div><small>'+count+' OF '+course.lessonCount+' LESSONS · '+percent+'% COMPLETE</small></div><div class="learn-course-actions"><button type="button" data-save-course="'+course.id+'" class="button-outline">'+(isSaved?'SAVED ✓':'SAVE TRACK +')+'</button><a href="'+escapeHTML(course.url)+'">'+(count?'CONTINUE':'OPEN TRACK')+' ↗</a></div></article>';
 }).join('')+(rows.length>45?'<p class="learn-list-limit">Showing the first 45 matching courses. Use search to narrow the list.</p>':'');
}
function renderLearnSkills(){
 const target=$('#learn-skills-grid');if(!target)return;
 target.innerHTML=academyDepartments.map(department=>{
  const list=courses.filter(course=>academyDepartmentFor(course)===department.value&&(!course.isPremium||academyUnlockedCourses.includes(course.id)));
  const total=list.reduce((sum,course)=>sum+course.lessonCount,0),done=list.reduce((sum,course)=>sum+Math.min(countCourseProgress(course.id),course.lessonCount),0),percent=total?Math.round(done/total*100):0;
  return '<article class="learn-skill-card"><div><span>'+department.number+' / '+department.short+'</span><strong>'+escapeHTML(department.title)+'</strong></div><p>'+list.length+' available courses · '+done+' / '+total+' lessons completed</p><div class="learn-skill-meter" role="progressbar" aria-label="'+escapeHTML(department.title)+' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><span style="width:'+percent+'%"></span></div><b>'+percent+'%</b></article>';
 }).join('');
}
function refreshLearnHub(){
 const access=$('#learn-access');if(access)access.hidden=academyMemberActive;
 renderLearnCourseList();renderLearnSkills();
}
function initLearnHub(){
 const tabs=$('[data-learn-tab]'),panels=$('[data-learn-panel]'),known=['dashboard','my-learning','skills','projects','workspaces'];
 function activate(view,writeHash){
  const active=known.includes(view)?view:'dashboard';
  tabs.forEach(tab=>{const on=tab.dataset.learnTab===active;tab.classList.toggle('active',on);tab.setAttribute('aria-current',on?'page':'false');});
  panels.forEach(panel=>{panel.hidden=panel.dataset.learnPanel!==active;});
  if(writeHash&&location.hash!=='#'+active)location.hash=active;
  if(active==='my-learning')renderLearnCourseList();if(active==='skills')renderLearnSkills();
 }
 tabs.forEach(tab=>tab.addEventListener('click',event=>{event.preventDefault();activate(tab.dataset.learnTab,true);}));
 window.addEventListener('hashchange',()=>activate(location.hash.slice(1),false));
 activate(location.hash.slice(1)||'dashboard',false);
 $('#learn-signin')?.addEventListener('click',()=>$('#zl-account-open')?.click());
 $('#learn-signup')?.addEventListener('click',()=>{$('#zl-account-open')?.click();setTimeout(()=>$('#zl-auth-signup')?.click(),0);});
 $('#learn-course-search')?.addEventListener('input',renderLearnCourseList);$('#learn-course-filter')?.addEventListener('change',renderLearnCourseList);
 $('#learn-course-list')?.addEventListener('click',event=>{
  const button=event.target.closest('[data-save-course]');if(!button)return;
  const saved=new Set(store.get('zl-saved-courses',[])),id=button.dataset.saveCourse;
  if(saved.has(id))saved.delete(id);else saved.add(id);
  store.set('zl-saved-courses',[...saved]);renderLearnCourseList();
 });
 $('#learn-workspace-note').value=store.get('zl-workspace-notes','');
 $('#learn-workspace-status').textContent=store.get('zl-workspace-notes','')?'SAVED ON THIS DEVICE':'NOT YET SAVED';
 $('#learn-workspace-save')?.addEventListener('click',()=>{store.set('zl-workspace-notes',$('#learn-workspace-note').value);$('#learn-workspace-status').textContent='SAVED JUST NOW · THIS BROWSER ONLY';});
 const projectBoard=$('#learn-project-board');if(projectBoard)initProjectToggles(projectBoard);
 refreshLearnHub();
}
function initLearningPaths(){
 const search=$('#paths-search'),filter=$('#paths-type-filter'),grid=$('#learning-path-grid'),count=$('#paths-count');
 if(!search||!filter||!grid||!count)return;
 const cards=$('[data-path-card]',grid);
 function apply(){const query=search.value.trim().toLowerCase(),type=filter.value;let visible=0;cards.forEach(card=>{const show=(!query||card.dataset.pathSearch.includes(query))&&(type==='all'||card.dataset.pathType===type);card.hidden=!show;if(show)visible++;});count.textContent=visible+' PATH'+(visible===1?'':'S');}
 search.addEventListener('input',apply);filter.addEventListener('change',apply);apply();
}
function initProjectToggles(root){
 if(!root)return;
 root.addEventListener('change',event=>{
  const input=event.target.closest('[data-project-toggle]');if(!input)return;
  const states=store.get('zl-project-progress',{});states[input.dataset.projectToggle]=input.checked;store.set('zl-project-progress',states);
  const card=input.closest('[data-project-card]');card?.classList.toggle('is-complete',input.checked);
  const label=input.parentElement.querySelector('span');if(label)label.textContent=input.checked?'COMPLETED':'MARK COMPLETE';
 });
}
function initProjectsPage(){initProjectToggles($('#projects-board'));}

function academyPage(){
 const totalLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 const categoryOptions=academyCategoryFilters.map(x=>'<option value="'+x.value+'">'+x.label+'</option>').join('');
 const departmentOptions=academyDepartments.map(x=>'<option value="'+x.value+'">'+x.title+'</option>').join('');
 const departmentCards=academyDepartments.map(d=>{
  const list=courses.filter(c=>academyDepartmentFor(c)===d.value),premium=list.filter(c=>c.isPremium).length;
  return '<a class="academy-department-card" href="#department-'+d.value+'"><span class="academy-department-number">'+d.number+' / '+d.short+'</span><h3>'+d.title+'</h3><p>'+d.description+'</p><div class="academy-department-meta"><strong>'+list.length+' TRACKS</strong><span>'+premium+' PREMIUM SPECIALISMS ↗</span></div></a>';
 }).join('');
 const standardSections=academyDepartments.map(d=>{
  const list=courses.filter(c=>!c.isPremium&&academyDepartmentFor(c)===d.value);
  if(!list.length)return '';
  return '<section class="section academy-department-section" id="department-'+d.value+'" data-academy-department-section="'+d.value+'"><div class="academy-department-heading"><div><span class="eyebrow">'+d.number+' / STANDARD CURRICULUM</span><h2>'+d.title+'</h2></div><p>'+d.description+'</p></div><div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const premiumCourses=courses.filter(c=>c.isPremium),premiumCount=premiumCourses.length;
 const premiumGroups=academyDepartments.map(d=>{
  const list=premiumCourses.filter(c=>academyDepartmentFor(c)===d.value);
  if(!list.length)return '';
  return '<section class="zl-premium-department" id="premium-department-'+d.value+'" data-premium-department="'+d.value+'"><div class="zl-premium-department-head"><span class="eyebrow">'+d.number+' / SPECIALIST COLLECTION</span><h3>'+d.title+'</h3><p>'+list.length+' protected masterclasses in this department.</p></div><div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const premiumTier='<section class="section academy-premium-tier" data-premium-tier aria-labelledby="academy-premium-title"><div class="zl-premium-shell"><div class="zl-premium-topline"><span>ZERO LABS / SPECIALIST COLLECTION</span><span>DEPARTMENT-BASED EXPERT MASTERCLASSES</span></div>'+
 '<div class="zl-premium-hero"><div class="zl-premium-hero-copy"><span class="zl-premium-kicker"><span aria-hidden="true"></span>ADVANCED STUDY / MEMBER ACCESS</span><h2 id="academy-premium-title">THE SPECIALIST<br><em>COLLECTION.</em></h2><p>Original advanced programmes, specialist project packs, technical decision frameworks and protected assessments. Premium tracks are grouped under their relevant department rather than mixed into one wall of cards.</p>'+
 '<div class="zl-premium-stats" aria-label="Premium curriculum facts"><div><strong>'+premiumCount+'</strong><span>MASTERCLASSES</span></div><div><strong>08</strong><span>LESSONS PER PROGRAMME</span></div><div><strong>10</strong><span>GRADED QUESTIONS</span></div></div></div>'+
 '<aside class="zl-premium-access-panel" aria-label="Premium enrolment and access information"><div class="zl-premium-panel-top"><span class="zl-premium-sigil" aria-hidden="true">ZL<span>+</span></span><span>THE ACCESS STANDARD<br><strong>PROTECTED / VERIFIED</strong></span></div><h3>Depth over shortcuts.<br>Practice with purpose.</h3><p>Premium lessons and assessments open only when the signed-in account has the relevant course entitlement.</p>'+
 '<div class="zl-premium-access-routes"><div><span>01 / STANDARD MEMBER</span><strong>Request enrolment</strong><small>Payment is arranged separately. Access follows manual verification.</small></div><div><span>02 / ADMINISTRATOR</span><strong>Role-based access</strong><small>Eligible administrator accounts receive complimentary access through existing controls.</small></div></div><p class="zl-premium-payment-note">Prices are listed per course in USD. This page does not collect or process card details.</p></aside></div>'+
 '<div class="zl-premium-list-header"><div><span>THE PROGRAMMES / 01—'+String(premiumCount).padStart(3,'0')+'</span><h3>Choose a specialist department.</h3></div><p>Browse advanced programmes by discipline. Each course displays its level, study time, outline and current enrolment requirements.</p></div>'+premiumGroups+
 '<div class="zl-premium-footnote"><span>LEARNING STANDARD / ORIGINAL MATERIAL</span><p>Premium masterclasses contain eight protected lessons and ten graded assessment questions. They include original project scenarios, applied workflows, decision records, validation methods and professional review criteria. They are educational programmes, not formal accreditation or a guarantee of employment.</p></div></div></section>';
 return pageHero('ZERO LABS / ACADEMIC DEPARTMENTS','CHOOSE YOUR<br>DISCIPLINE.','A structured learning institution with separate schools for cybersecurity, software engineering, AI and data, cloud platforms, digital growth, business operations and creative practice. Courses are grouped by discipline; specialist masterclasses remain protected.','195 LEARNING TRACKS<br>9 ACADEMIC DEPARTMENTS<br>'+totalLessons+' STRUCTURED LESSONS<br>MEMBER ACCESS REQUIRED')+
 '<section class="academy-catalogue-tools"><div class="academy-catalogue-intro"><div><div class="eyebrow">ACADEMY / DEPARTMENT DIRECTORY</div><h2>LEARN WITH<br>STRUCTURE.</h2></div><p>Choose a department first, then explore its standard learning paths or protected specialist masterclasses. Each course has its own syllabus, lessons, practical work and assessment.</p></div><nav class="academy-department-grid" aria-label="Academic departments">'+departmentCards+'</nav>'+
 '<div class="academy-filter-bar"><label class="academy-search-field"><span>SEARCH ALL DEPARTMENTS</span><input type="search" id="academy-course-search" placeholder="Try Python, Solidity, cloud, SEO, freelancing…" autocomplete="off"></label>'+
 '<label class="academy-level-field"><span>COMPETENCY LEVEL</span><select id="academy-level-filter"><option value="ALL">ALL LEVELS</option><option value="BEGINNER">BEGINNER</option><option value="INTERMEDIATE">INTERMEDIATE</option><option value="ADVANCED">ADVANCED</option><option value="EXPERT">EXPERT</option></select></label>'+
 '<label class="academy-category-field"><span>ACADEMIC DEPARTMENT</span><select id="academy-department-filter"><option value="ALL">ALL DEPARTMENTS</option>'+departmentOptions+'</select></label>'+
 '<label class="academy-category-field"><span>SUBJECT AREA</span><select id="academy-category-filter"><option value="ALL">ALL SUBJECT AREAS</option>'+categoryOptions+'</select></label><button type="button" class="academy-clear-filter" id="academy-clear-filter">CLEAR FILTERS</button></div>'+
 '<div class="academy-filter-status"><span id="academy-results-count" aria-live="polite">'+courses.length+' TRACKS AVAILABLE</span><span>DEPARTMENT-FIRST CATALOGUE · GRADED ASSESSMENTS · 70% PASS MARK</span></div></section>'+
 academyOverview()+standardSections+premiumTier+
 '<section class="section academy-pathways"><div class="eyebrow">ZERO LABS / RECOMMENDED PROGRESSION</div><h2>LEARN IN THE<br>RIGHT SEQUENCE.</h2><div class="academy-pathway-grid"><article><span>01</span><h3>FOUNDATIONS</h3><p>Start with the core concepts and prerequisites of your chosen department.</p></article><article><span>02</span><h3>CORE PRACTICE</h3><p>Build working skills with guided exercises, tools and assessed projects.</p></article><article><span>03</span><h3>SPECIALISATION</h3><p>Move into advanced tracks and protected professional masterclasses.</p></article><article><span>04</span><h3>PORTFOLIO</h3><p>Document the work, decisions, tests and handover as evidence of learning.</p></article></div></section>'+
 '<div class="notice"><strong>ACADEMIC STANDARD:</strong> Standard tracks contain six lessons and eight assessment questions; premium masterclasses contain eight lessons and ten questions. Practical security exercises must remain within owned, synthetic or explicitly authorized environments. Completion is educational progress, not a professional certification or job guarantee.</div>';
}
function initAcademyCatalogue(){
 const search=$('#academy-course-search'),level=$('#academy-level-filter'),department=$('#academy-department-filter'),category=$('#academy-category-filter'),clear=$('#academy-clear-filter'),count=$('#academy-results-count');
 if(!search||!level||!department||!category||!count)return;
 const cards=$('[data-course-card]'),sections=$('[data-academy-department-section]'),premiumGroups=$('[data-premium-department]'),premiumTier=$('[data-premium-tier]');
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=level.value,selectedDepartment=department.value,selectedCategory=category.value;
  let visible=0;
  cards.forEach(card=>{
   const matchesText=!query||card.textContent.toLowerCase().includes(query);
   const matchesLevel=selected==='ALL'||card.dataset.courseLevel===selected;
   const matchesDepartment=selectedDepartment==='ALL'||card.dataset.courseDepartment===selectedDepartment;
   const matchesCategory=selectedCategory==='ALL'||card.dataset.courseCategory===selectedCategory;
   const show=matchesText&&matchesLevel&&matchesDepartment&&matchesCategory;
   card.hidden=!show;if(show)visible++;
  });
  sections.forEach(section=>{section.hidden=!Array.from(section.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  premiumGroups.forEach(section=>{section.hidden=!Array.from(section.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  if(premiumTier)premiumTier.hidden=!Array.from(premiumTier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);
  count.textContent=visible+' OF '+cards.length+' TRACKS SHOWN';
 }
 search.addEventListener('input',filter);level.addEventListener('change',filter);department.addEventListener('change',filter);category.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';level.value='ALL';department.value='ALL';category.value='ALL';filter();search.focus();});
 filter();
}
function renderAcademyMemberDashboard(){
 const panel=$('#academy-member-dashboard');
 if(!panel)return;
 panel.hidden=!academyMemberActive;
 if(!academyMemberActive)return;
 const accessibleCourses=courses.filter(course=>!course.isPremium||academyUnlockedCourses.includes(course.id));
 const progressRows=accessibleCourses.map(course=>({course,count:Math.min(new Set(Array.isArray(academyProgressCache[course.id])?academyProgressCache[course.id]:[]).size,course.lessonCount)}));
 const startedTracks=progressRows.filter(row=>row.count>0).length;
 const completedTracks=progressRows.filter(row=>row.count===row.course.lessonCount).length;
 const attempts=Array.isArray(academyRecentAttempts)?academyRecentAttempts:[];
 const validAttempts=attempts.filter(item=>Number.isFinite(Number(item.score))&&Number.isFinite(Number(item.total_questions))&&Number(item.total_questions)>0);
 const averageScore=validAttempts.length?Math.round(validAttempts.reduce((sum,item)=>sum+(Number(item.score)/Number(item.total_questions))*100,0)/validAttempts.length):null;
 const passRate=validAttempts.length?Math.round(validAttempts.filter(item=>item.passed===true).length/validAttempts.length*100):null;
 const metricValues={started:String(startedTracks),completed:String(completedTracks),average:academyRecentAttempts===null?'UNAVAILABLE':averageScore===null?'—':averageScore+'%',passRate:academyRecentAttempts===null?'UNAVAILABLE':passRate===null?'—':passRate+'%'};
 Object.entries(metricValues).forEach(([key,value])=>{const node=$('#academy-dashboard-'+(key==='passRate'?'pass-rate':key));if(node)node.textContent=value;});
 const continueList=$('#academy-continue-list');
 const history=$('#academy-assessment-history');
 if(continueList){
  const items=courses
   .filter(course=>!course.isPremium||academyUnlockedCourses.includes(course.id))
   .map(course=>({course,count:Math.min(new Set(Array.isArray(academyProgressCache[course.id])?academyProgressCache[course.id]:[]).size,course.lessonCount)}))
   .filter(item=>item.count>0&&item.count<item.course.lessonCount)
   .sort((a,b)=>(b.count/b.course.lessonCount)-(a.count/a.course.lessonCount))
   .slice(0,4);
  if(items.length){
   continueList.innerHTML=items.map(({course,count})=>{
    const percent=Math.round(count/course.lessonCount*100);
    return '<a class="academy-dashboard-row" href="'+escapeHTML(course.url)+'"><span class="academy-dashboard-course"><strong>'+escapeHTML(course.name)+'</strong><small>'+count+' OF '+course.lessonCount+' LESSONS COMPLETE</small><span class="academy-dashboard-progress" role="progressbar" aria-label="'+escapeHTML(course.name)+' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><span style="width:'+percent+'%"></span></span></span><span class="academy-dashboard-percent">'+percent+'% ↗</span></a>';
   }).join('');
  }else{
   const hasCompleted=Object.values(academyProgressCache).some(value=>Array.isArray(value)&&value.length>0);
   continueList.innerHTML=hasCompleted
    ?'<p class="academy-dashboard-empty">Your accessible tracks are complete. Explore another course to keep learning.</p>'
    :'<p class="academy-dashboard-empty">No lesson progress has been recorded yet. Start with a foundation track and your next steps will appear here.</p>';
  }
 }
 const completedList=$('#academy-completed-list');
 if(completedList){
  const items=progressRows
   .filter(row=>row.count>0&&row.count===row.course.lessonCount)
   .sort((a,b)=>a.course.name.localeCompare(b.course.name))
   .slice(0,6);
  completedList.innerHTML=items.length?items.map(({course})=>'<a class="academy-dashboard-row" href="'+escapeHTML(course.url)+'"><span class="academy-dashboard-course"><strong>'+escapeHTML(course.name)+'</strong><small>'+course.lessonCount+' OF '+course.lessonCount+' LESSONS COMPLETE</small></span><span class="academy-dashboard-percent">100% ✓</span></a>').join(''):'<p class="academy-dashboard-empty">Completed learning tracks will appear here after every lesson in a track is marked complete.</p>';
 }
 if(history){
  if(academyRecentAttempts===null){
   history.innerHTML='<p class="academy-dashboard-empty">Assessment history is temporarily unavailable. Your course progress is still available.</p>';
  }else if(!academyRecentAttempts.length){
   history.innerHTML='<p class="academy-dashboard-empty">No assessment attempts are recorded yet. Your results will appear here after your first submission.</p>';
  }else{
   history.innerHTML=academyRecentAttempts.map(attempt=>{
    const course=courses.find(item=>item.id===attempt.course_id);
    const title=course?.name||'Academy course';
    const score=Number(attempt.score),total=Number(attempt.total_questions);
    const validScore=Number.isFinite(score)&&Number.isFinite(total)&&total>0;
    const date=attempt.submitted_at&&Number.isFinite(Date.parse(attempt.submitted_at))?new Date(attempt.submitted_at).toLocaleDateString():'Date unavailable';
    const outcome=attempt.passed===true?'PASSED':'REVIEW';
    return '<div class="academy-dashboard-row academy-dashboard-attempt"><span class="academy-dashboard-course"><strong>'+escapeHTML(title)+'</strong><small>'+escapeHTML(date)+' · '+(validScore?score+'/'+total+' CORRECT':'SCORE UNAVAILABLE')+'</small></span><span class="academy-dashboard-result '+(attempt.passed===true?'is-pass':'is-review')+'">'+outcome+'</span></div>';
   }).join('');
  }
 }
 const accountDetails=$('#academy-account-details');
 if(accountDetails){
  const member=academyMemberInfo||{};
  const createdAt=member.createdAt&&Number.isFinite(Date.parse(member.createdAt))?new Date(member.createdAt).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):'Date unavailable';
  const details=[
   ['DISPLAY NAME',member.displayName||'Not set'],
   ['EMAIL ADDRESS',member.email||'Not available'],
   ['MEMBER SINCE',createdAt]
  ];
  accountDetails.innerHTML=details.map(([label,value])=>'<div class="academy-dashboard-row"><span class="academy-dashboard-course"><strong>'+escapeHTML(value)+'</strong><small>'+label+'</small></span></div>').join('');
 }
}
function updateAcademyOverview(){
 const visibleCourses=courses.filter(c=>!c.isPremium||academyUnlockedCourses.includes(c.id));
 const totalLessons=visibleCourses.reduce((sum,c)=>sum+c.lessonCount,0);
 const catalogueLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 let completed=0,active=0,finished=0;
 visibleCourses.forEach(course=>{
  const count=Math.min(Array.isArray(academyProgressCache[course.id])?new Set(academyProgressCache[course.id]).size:0,course.lessonCount);
  completed+=count;
  if(count>0&&count<course.lessonCount)active++;
  if(count===course.lessonCount)finished++;
 });
 const percent=totalLessons?Math.round(completed/totalLessons*100):0;
 const ids=['academy-overview-completed','academy-overview-active','academy-overview-finished','academy-overview-percent','academy-overview-fill','academy-overview-message'];
 const nodes=ids.map(id=>$('#'+id));
 if(!nodes[0])return;
 nodes[0].textContent=String(completed);
 nodes[1].textContent=String(active);
 nodes[2].textContent=String(finished);
 if(nodes[3])nodes[3].textContent=percent+'%';
 const totalNode=$('#academy-overview-total');if(totalNode)totalNode.textContent=String(catalogueLessons);
 nodes[4].style.width=percent+'%';
 const track=nodes[4].parentElement;
 if(track)track.setAttribute('aria-valuenow',String(percent));
 nodes[5].textContent=completed?'You have completed '+completed+' of '+totalLessons+' lessons across your member learning workspace.':'Sign in to load your saved progress, or start with a foundation track.';
 renderAcademyMemberDashboard();
}
function courseAccessGate(){
 const c=courses.find(item=>item.url===location.pathname.split('/').pop());
 if(!c){
  return pageHero('THE ACADEMY / MEMBER ACCESS','YOUR LEARNING<br>STARTS HERE.','ZERO LABS Academy lessons, quizzes and learning progress are available to signed-in members. Create an account or sign in to continue.','MEMBER ACCESS REQUIRED<br>EMAIL CONFIRMATION MAY APPLY<br>SECURE ACCOUNT SESSION')+
  '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / ACADEMY ACCESS</div><h2 class="page-title">SIGN IN TO CONTINUE LEARNING.</h2><p class="hero-lead">Your account lets you access course lessons, knowledge checks and your learning workspace.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>LEARN WITH AN ACCOUNT.</h3><p>Access is checked against your member session.</p></aside></div></section>';
 }
 const price=c.isPremium?'$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD':'FREE TRACK';
 const accessNote=c.isPremium
  ?'This expert masterclass requires a signed-in account and verified premium course entitlement before protected lessons or assessments are released.'
  :'This learning path requires a signed-in member account. Course lessons and assessments are delivered after the member session is verified.';
 const stats='<div class="course-preview-facts"><span><strong>'+escapeHTML(c.level)+'</strong>LEVEL</span><span><strong>'+escapeHTML(c.time)+'</strong>ESTIMATED TIME</span><span><strong>'+Number(c.lessonCount)+'</strong>LESSONS</span><span><strong>'+escapeHTML(price)+'</strong>'+(c.isPremium?'COURSE FEE':'ACCESS')+'</span></div>';
 const overview='<section class="section course-public-preview"><div class="eyebrow">COURSE OVERVIEW / '+escapeHTML(c.id.toUpperCase())+'</div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p>'+stats+'<p class="form-note">'+escapeHTML(accessNote)+'</p></section>';
 return pageHero('ZERO LABS ACADEMY / '+escapeHTML(c.level)+' LEARNING PATH',escapeHTML(c.name.toUpperCase()),escapeHTML(c.desc),c.level+' LEVEL<br>'+escapeHTML(c.time)+' ESTIMATED<br>'+Number(c.lessonCount)+' LESSONS')+
 overview+
 (c.isPremium?premiumLearningPack(c):'')+
 '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / MEMBER LEARNING SPACE</div><h2 class="page-title">SIGN IN TO<br>OPEN THIS TRACK.</h2><p class="hero-lead">Your member workspace includes protected lesson content, applied practice, assessment results and account-based course progress.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div><p class="form-note" style="margin-top:20px">Already registered? Sign in with your confirmed email address. Never share your password or verification codes.</p></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>PROTECTED COURSE DELIVERY.</h3><p>Access is checked against your member session and premium entitlement. Signing out closes access to protected lesson content.</p><div class="notice">For your protection, use a unique password and keep your email account secured with multi-factor authentication.</div></aside></div></section>';
}

const PREMIUM_LEARNING_PROFILES=[
 {key:'identity',ids:['active-directory-security','oauth-oidc-security','saml-federation-security','phishing-resistant-identity','digital-identity-fraud-defense','secrets-workload-identity','identity-governance-pam-engineering','network-access-control-device-trust'],title:'Identity & access engineering',outcomes:['Trace authentication, federation, authorization and session trust from end to end.','Design least-privilege roles, lifecycle controls and privileged-access boundaries.','Validate both approved access and expected denial using synthetic identities.'],tools:['Keycloak','Active Directory / Entra test tenant','FIDO2 / WebAuthn','ldapsearch and klist'],project:'An identity trust map, role/claim matrix, lifecycle test record, privileged-access control plan and evidence pack.'},
 {key:'cloud',ids:['cloud-resilience-incident-command','cloud-pentest-assurance','aws-security-engineering','azure-security-engineering','gcp-security-engineering','saas-security-posture','cloud-forensics-investigation','cloud-native-runtime-defense','kubernetes-incident-response','hypervisor-virtualization-security'],title:'Cloud & platform security',outcomes:['Review tenant architecture, control-plane permissions and workload identities.','Assess network boundaries, telemetry, supply-chain provenance and cloud exposure.','Plan evidence-led incident containment and recoverability tests.'],tools:['AWS IAM Access Analyzer / CloudTrail','Azure Policy / Resource Graph','Google Cloud Asset Inventory','Trivy / kube-bench / kubectl'],project:'A cloud architecture diagram, IAM review matrix, exposure register, logging validation and recovery test report.'},
 {key:'network',ids:['network-pentest-segmentation','wireless-security-assessment','firewall-architecture','vpn-remote-access-security','dns-security-infrastructure','email-authentication-security','5g-telecom-security','bgp-rpki-routing-security','sdwan-sase-security','bluetooth-ble-security','software-defined-radio-security','satellite-space-cybersecurity','network-deception-honeypot-operations','network-traffic-forensics'],title:'Network & communications assurance',outcomes:['Map trust zones, routes, identity boundaries and protocol dependencies.','Read packet and telemetry evidence without disrupting live networks.','Validate segmentation, availability and controlled change decisions.'],tools:['Wireshark / TShark','Zeek','FRRouting / GNS3 / EVE-NG','iproute2 / ss / dig'],project:'A topology and trust-boundary map, annotated lab captures, prioritized findings and a change/rollback plan.'},
 {key:'appsec',ids:['web-app-ethical-hacking','api-security-testing','browser-security-engineering','graphql-api-security','cdn-cache-proxy-security','cicd-pipeline-security','software-supply-chain-assurance','microservices-service-mesh','serverless-security','secure-code-review-sast-dast','browser-extension-wasm','android-security-research','ios-app-security','vulnerability-research-disclosure','security-testing-fuzzing','bug-bounty-responsible-disclosure','exploit-research-secure-poc'],title:'Application & software assurance',outcomes:['Model application data flows and enforce authorization at the server.','Assess API, browser, mobile, dependency and release-pipeline trust boundaries.','Create reproducible findings with developer-ready remediation and regression tests.'],tools:['Semgrep','OWASP ZAP / Burp Suite (localhost lab)','Postman / Newman','Trivy / Syft / GitHub Actions'],project:'A threat model, scoped test plan, prioritized findings, remediation guidance and a CI regression gate for a local application.'},
 {key:'operations',ids:['adversary-emulation','red-team-operations','edr-engineering','siem-engineering','soar-security-automation','soc-operations-engineering','threat-intelligence-operations','advanced-threat-hunting','mitre-attack-detection','ransomware-resilience','email-security-bec-defense','insider-risk-analytics','detection-as-code-sigma-yara','vulnerability-management-risk-remediation','attack-surface-exposure-management','macos-enterprise-security','linux-server-hardening','windows-endpoint-defense'],title:'Security operations & response',outcomes:['Turn telemetry into testable detection hypotheses and response decisions.','Measure coverage, false positives, source health and triage effectiveness.','Build documented playbooks with owners, stop conditions and safe rollback.'],tools:['Sigma / YARA','Sysmon / osquery','Elastic / Splunk / OpenSearch','MITRE ATT&CK Navigator / OpenCTI'],project:'A detection specification, test events, triage guide, coverage rationale, response workflow and tuning report.'},
 {key:'forensics',ids:['reverse-engineering-malware-lab','memory-forensics-volatile-analysis','windows-dfir-event-forensics','linux-dfir-artifact-investigation','binary-program-security'],title:'Digital forensics & binary analysis',outcomes:['Preserve evidence integrity and build reproducible, time-aware timelines.','Analyze disk, memory, event and binary artifacts using verified copies.','Qualify findings with tool versions, limitations and confidence levels.'],tools:['Autopsy / The Sleuth Kit','Volatility 3 / Plaso','Ghidra','YARA / Wireshark'],project:'An evidence register, hash manifest, event timeline, analysis notes and confidence-qualified report.'},
 {key:'cryptography',ids:['pki-certificate-security','cryptographic-key-management','quantum-safe-crypto-migration'],title:'Cryptographic engineering',outcomes:['Map key ownership, certificate trust, rotation, revocation and recovery.','Review protocol and implementation assumptions using vetted test material.','Build a realistic cryptographic inventory and migration sequence.'],tools:['OpenSSL','step-ca (lab CA)','KMS / HSM simulator','PKCS#11 test tooling'],project:'A cryptographic asset inventory, key lifecycle policy, certificate validation matrix and migration priorities.'},
 {key:'smart_contract',ids:['blockchain-smart-contract','defi-protocol-security'],title:'Smart-contract & protocol assurance',outcomes:['Model contract roles, state transitions, invariants and external dependencies.','Test toy contracts with static analysis and local-chain scenarios.','Separate code defects from oracle, liquidity and governance risks.'],tools:['Slither','Foundry / Hardhat','Echidna','solc / Anvil (local chain)'],project:'A contract threat model, invariant list, static-analysis review, local tests and remediation report.'},
 {key:'ai',ids:['secure-ai-product-assurance','ai-agent-security-tool-assurance','security-data-science-anomaly-analytics'],title:'AI & agent security',outcomes:['Map data, retrieval, model context, tools and downstream actions.','Evaluate prompt injection, cross-tenant access and unsafe tool delegation.','Constrain agent authority with external policy and measurable release gates.'],tools:['Promptfoo','garak (controlled tests)','MLflow','Synthetic vector-store test environment'],project:'An AI threat model, data-flow diagram, adversarial evaluation set, tool-permission matrix and release-gate criteria.'},
 {key:'governance',ids:['executive-security-leadership','database-security-governance','postgres-supabase-security','privacy-engineering-governance','data-loss-prevention','payment-security-pci','threat-modeling-architecture-elite','enterprise-backup-recovery'],title:'Governance, risk & data assurance',outcomes:['Map business services, data sensitivity, control ownership and accountability.','Build testable evidence, risk registers, access reviews and exception records.','Connect privacy, resilience and regulatory scope to operational proof.'],tools:['NIST CSF / SP 800-53 control mapping','Open Policy Agent','PostgreSQL role and privilege review','Synthetic DLP / recovery test data'],project:'A control-to-evidence matrix, risk register, data/service map, exception log and executive assurance summary.'},
 {key:'hardware_ot',ids:['iot-security-assessment','ics-ot-cybersecurity','embedded-firmware-security','automotive-cybersecurity','uefi-platform-firmware','hardware-security-side-channel','windows-kernel-security','linux-kernel-security','nfc-rfid-access-security','physical-security-access-control'],title:'Hardware, firmware & operational technology',outcomes:['Trace device identity, boot trust, firmware provenance and update governance.','Review supplied firmware and simulated devices without touching live equipment.','Account for physical access, safety, availability and recovery dependencies.'],tools:['Ghidra / Binwalk','QEMU / Renode','readelf / objdump','TPM2 tools / Wireshark'],project:'A device and firmware inventory, trust-chain diagram, static-analysis notes, access review and recovery plan.'}
];
function premiumLearningPack(c){
 if(!c?.isPremium)return '';
 const profile=PREMIUM_LEARNING_PROFILES.find(item=>item.ids.includes(c.id));
 if(!profile)return '';
 const outcomes=profile.outcomes.map(item=>'<li>'+escapeHTML(item)+'</li>').join('');
 const tools=profile.tools.map(item=>'<span class="premium-tool-chip">'+escapeHTML(item)+'</span>').join('');
 return '<section class="premium-learning-pack wrap" aria-label="Premium course learning outcomes"><div class="premium-learning-head"><div><div class="eyebrow">PREMIUM VALUE / LEARNING BLUEPRINT</div><h2>WHAT YOU WILL<br>BE ABLE TO DO.</h2></div><p>Structured specialist learning with practical evidence, not just a topic list. Outcomes below describe the skills and project work covered by this track.</p></div><div class="premium-learning-grid"><article class="premium-learning-card premium-outcomes"><span class="premium-pack-index">01 / SKILLS</span><h3>'+escapeHTML(profile.title)+'</h3><ul>'+outcomes+'</ul></article><article class="premium-learning-card premium-toolkit"><span class="premium-pack-index">02 / LAB TOOLKIT</span><h3>Tools with a purpose.</h3><div class="premium-tool-chips">'+tools+'</div><p>Tool versions, access requirements and safe lab scope may vary. Use synthetic data, supplied samples or systems you are authorized to assess.</p></article><article class="premium-learning-card premium-capstone"><span class="premium-pack-index">03 / CAPSTONE</span><h3>Your final project deliverable.</h3><p>'+escapeHTML(profile.project)+'</p><div class="premium-capstone-foot">EVIDENCE · ANALYSIS · REMEDIATION · REPORTING</div></article></div><div class="premium-learning-foot"><span>08 PROTECTED LESSONS</span><span>08 APPLIED LAB BRIEFS</span><span>10 GRADED QUESTIONS</span><span>70% PASS MARK</span><span>ACCOUNT-BASED PROGRESS</span></div></section>';
}

function courseWatermark(){
 return '<div class="zl-course-watermark" aria-hidden="true"><span class="brand-mark">Z</span><span class="zl-course-watermark-name">ZERO LABS</span><small>OFFICIAL COURSE MATERIAL</small></div>';
}

function premiumCoursePage(c,status){
 const pending=status?.status==='pending',rejected=status?.status==='rejected';
 const price='$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD';
 const statusText=pending?'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':rejected?'YOUR PREVIOUS REQUEST WAS NOT APPROVED. REVIEW THE NOTE BELOW OR CONTACT THE TEAM.':'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.';
 const note=rejected&&status?.review_note?'<p class="premium-review-note"><strong>REVIEW NOTE / </strong>'+escapeHTML(status.review_note)+'</p>':'';
 return '<div class="zl-course-canvas">'+courseWatermark()+pageHero('ACADEMY / PREMIUM MASTERCLASS','ADVANCED<br>ACCESS. VERIFIED.','This expert programme includes eight protected lessons, applied briefs and a ten-question graded assessment. Access is checked against your member account on the database.',c.level+' MASTERCLASS<br>'+c.time+' ESTIMATED<br>'+price+' / COURSE FEE')+
 '<section class="section premium-paywall-section"><div class="premium-paywall-card"><div class="eyebrow">ZERO LABS / PREMIUM ENROLMENT</div><div class="premium-paywall-header"><div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p></div><strong>'+price+'</strong></div><div class="premium-feature-grid"><div><b>08</b><span>PROTECTED LESSONS</span></div><div><b>08</b><span>APPLIED LAB BRIEFS</span></div><div><b>10</b><span>GRADED QUESTIONS</span></div><div><b>70%</b><span>PASS MARK</span></div></div>'+premiumLearningPack(c)+'<div class="premium-access-status" id="academy-premium-status" role="status" aria-live="polite">'+statusText+'</div>'+note+'<div class="hero-ctas"><button type="button" class="button" id="academy-premium-request" '+(pending?'disabled':'')+'>'+(pending?'ENROLMENT REQUEST SENT':'REQUEST PURCHASE DETAILS ↗')+'</button><a class="button-outline" href="mailto:zerolabs.sec@gmail.com?subject='+encodeURIComponent('ZERO LABS Premium Enrolment — '+c.name)+'">CONTACT ENROLMENT TEAM</a></div><p class="premium-payment-disclaimer">This request does not charge you or unlock the course. Payment instructions are arranged separately. Access is enabled only after the founder team verifies payment. Never send card numbers, passwords or verification codes by email.</p></div><p style="margin-top:24px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section></div>';
}
function initPremiumCoursePurchase(c,status){
 const price='$'+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD';
 const button=$('#academy-premium-request'),feedback=$('#academy-premium-status');
 if(!button)return;
 button.addEventListener('click',async()=>{
  if(button.disabled)return;
  button.disabled=true;button.textContent='SENDING REQUEST…';
  if(feedback)feedback.textContent='Creating your enrolment request securely…';
  let result;
  try{result=await academySupabaseClient.rpc('request_academy_purchase',{p_course_id:c.id});}
  catch(error){result={error};}
  if(result?.error){
   button.disabled=false;button.textContent='REQUEST PURCHASE DETAILS ↗';
   if(feedback)feedback.textContent='Your request could not be saved. Please retry or contact zerolabs.sec@gmail.com.';
   return;
  }
  const data=Array.isArray(result.data)?result.data[0]:result.data;
  if(data?.status==='pending'){
   button.textContent='ENROLMENT REQUEST SENT';
   if(feedback)feedback.textContent='Request received for '+price+'. This is not a payment. The listed fee is in USD; contact zerolabs.sec@gmail.com for payment instructions and confirmation of the settlement amount and currency. Access remains locked until payment is verified.';
  }else if(data?.status==='unlocked'){
   if(feedback)feedback.textContent='This course is already unlocked. Refresh the page to enter the masterclass.';
   button.textContent='ALREADY UNLOCKED';
  }else{
   button.disabled=false;button.textContent='REQUEST PURCHASE DETAILS ↗';
   if(feedback)feedback.textContent='The request response could not be confirmed. Please contact enrolment support.';
  }
 });
}
function courseLoadingPage(){
 return pageHero('THE ACADEMY / SECURE SESSION','PREPARING YOUR<br>LEARNING SPACE.','Checking your member session and retrieving protected course material.','AUTHENTICATED ACCESS<br>PRIVATE COURSE DATA<br>ACCOUNT-BASED PROGRESS')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / SECURE DELIVERY</div><h2>LOADING YOUR TRACK…</h2><div class="academy-loader" aria-hidden="true"><span></span></div><p>Course lessons are requested only after your account session is verified.</p></div></section>';
}
function courseSetupPage(){
 return pageHero('THE ACADEMY / PRIVATE DATABASE','SECURE COURSE<br>DATA UNAVAILABLE.','Your member session is active, but this track could not retrieve its protected course records. No lesson content is exposed while access is unavailable.','AUTHENTICATED MEMBER<br>DATABASE CHECK REQUIRED<br>PRIVATE COURSE DELIVERY')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / DATABASE STATUS</div><h2>LEARNING SPACE TEMPORARILY UNAVAILABLE.</h2><p>The protected Academy database may be updating or this track may be missing content. Retry the secure connection, or contact ZERO LABS if the problem continues.</p><p class="form-note">Your account and saved progress are not intentionally cleared by a failed request.</p><div class="hero-ctas"><button class="button" type="button" id="zl-course-retry">RETRY SECURE CONNECTION ↻</button><a class="button-outline" href="academy.html">BACK TO ACADEMY</a></div><p style="margin-top:22px"><a href="mailto:zerolabs.sec@gmail.com">CONTACT SUPPORT ↗</a></p></div></section>';
}
function courseLoadErrorPage(){
 return pageHero('THE ACADEMY / SECURE DELIVERY','YOUR LEARNING<br>SPACE IS PAUSED.','Your account is still signed in, but the secure course request did not complete. No lesson content has been exposed.','MEMBER SESSION ACTIVE<br>DATABASE REQUEST FAILED<br>RETRY AVAILABLE')+
 '<section class="section"><div class="academy-secure-panel"><div class="eyebrow">ZERO LABS / CONNECTION STATUS</div><h2>COURSE DATA UNAVAILABLE.</h2><p>Check your connection and the Academy database permissions, then retry. Your saved progress is not intentionally cleared by a failed request.</p><div class="hero-ctas"><button class="button" type="button" id="zl-course-retry">RETRY SECURE CONNECTION ↻</button><a class="button-outline" href="academy.html">BACK TO ACADEMY</a></div></div></section>';
}

function initPremiumCourseDownload(course,lessons){
 const button=$('[data-premium-course-download]');
 if(!course?.isPremium||!button||!Array.isArray(lessons))return;
 const status=$('[data-premium-download-status]');
 button.addEventListener('click',()=>{
  if(button.disabled)return;
  button.disabled=true;
  if(status)status.textContent='PREPARING YOUR WATERMARKED COURSE PACK…';
  try{
   const clean=value=>escapeHTML(String(value??''));
   const lessonMarkup=lessons.map((lesson,index)=>{
    const blocks=(Array.isArray(lesson.content)?lesson.content:[]).map(item=>{
     const line=String(item??'');
     if(line.startsWith('COMMANDS — ')){
      return '<pre class="code"><code>'+clean(line.slice('COMMANDS — '.length))+'</code></pre>';
     }
     const split=line.indexOf(' — ');
     if(split>0&&split<60){
      return '<p><strong>'+clean(line.slice(0,split))+' — </strong>'+clean(line.slice(split+3)).replace(/\n/g,'<br>')+'</p>';
     }
     return '<p>'+clean(line).replace(/\n/g,'<br>')+'</p>';
    }).join('');
    return '<section class="lesson"><div class="eyebrow">MODULE '+String(index+1).padStart(2,'0')+'</div><h2>'+clean(lesson.title)+'</h2>'+blocks+'<aside class="practice"><strong>APPLIED PRACTICE</strong><p>'+clean(lesson.practice||'Review the lesson and apply the concepts only in an authorized training environment.')+'</p></aside></section>';
   }).join('');
   const watermark=Array.from({length:30},()=>'<span>ZERO LABS • OFFICIAL COURSE MATERIAL</span>').join('');
   const siteUrl='https://myousaf4qwer-svg.github.io/zero-labs/';
   const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+clean(course.name)+' | ZERO LABS Course Pack</title><style>'+
    '*{box-sizing:border-box}body{margin:0;background:#f5f6f8;color:#172335;font:15px/1.75 Arial,Helvetica,sans-serif}.watermark{position:fixed;inset:-24%;z-index:0;pointer-events:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:space-around;gap:54px;transform:rotate(-23deg);opacity:.085}.watermark span{color:#263e5e;font-size:16px;font-weight:800;letter-spacing:.12em;white-space:nowrap}.watermark span:before{content:"Z";display:inline-grid;place-items:center;width:24px;height:24px;margin-right:10px;background:#2649d8;color:#f4f2ec;font-size:17px;font-weight:900;clip-path:polygon(0 0,100% 0,100% 72%,72% 100%,0 100%);vertical-align:middle}.watermark span:after{content:"";display:inline-block;width:5px;height:5px;margin-left:5px;background:#d7f16a;vertical-align:middle}.toolbar,header,main,footer{position:relative;z-index:1}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:14px;max-width:920px;margin:22px auto 0;padding:0 26px}.toolbar button{border:0;background:#1b2e46;color:#fff;padding:12px 17px;font-weight:700;cursor:pointer}.toolbar small{color:#526174}.sheet{max-width:920px;margin:18px auto 48px;padding:58px 66px;background:#fff;border:1px solid #dbe0e8;box-shadow:0 12px 40px rgba(20,35,55,.08)}.brand{font-size:12px;font-weight:800;letter-spacing:.2em;color:#30486b}.brand a,footer a{color:#244f9a;text-decoration:underline;text-underline-offset:3px}.eyebrow{font-size:10px;letter-spacing:.16em;font-weight:700;color:#64748b}.cover{padding:14px 0 32px;border-bottom:2px solid #d7e0ec}.cover h1{font-size:clamp(34px,6vw,58px);line-height:1.05;letter-spacing:-.045em;margin:24px 0 14px}.cover p{max-width:680px;color:#536174}.meta{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.meta span{padding:7px 10px;border:1px solid #dbe1e9;font-size:10px;font-weight:700;letter-spacing:.08em}.lesson{padding:28px 0;border-bottom:1px solid #e0e5ec;break-inside:auto}.lesson h2{margin:8px 0 15px;font-size:26px;line-height:1.2;letter-spacing:-.025em}.lesson p{margin:9px 0;color:#3f4d5e}.lesson strong{color:#1e2f46}.code{padding:15px 17px;background:#f0f3f7;border-left:3px solid #284d84;overflow-wrap:anywhere;white-space:pre-wrap}.code code{font:12px/1.7 ui-monospace,SFMono-Regular,Consolas,monospace;color:#1c2c42}.practice{margin-top:18px;padding:14px 16px;background:#f1f4f7;border-left:3px solid #b5d34c;break-inside:avoid}.practice strong{font-size:10px;letter-spacing:.13em}.practice p{margin:5px 0 0}.safety{margin:28px 0;padding:14px 16px;border:1px solid #d9e0e9;color:#536174;font-size:12px}.safety strong{color:#1b2e46}footer{max-width:920px;margin:-26px auto 35px;padding:0 66px;color:#566477;font-size:12px}.footer-rule{height:1px;background:#dbe1e8;margin:20px 0 12px}@media(max-width:700px){.sheet{margin:12px;padding:32px 22px}.toolbar{padding:0 12px}footer{padding:0 22px}.toolbar{align-items:flex-start;flex-direction:column}}@page{size:A4;margin:16mm 15mm}@media print{body{background:#fff}.toolbar{display:none}.sheet{max-width:none;margin:0;padding:0;border:0;box-shadow:none}.watermark{opacity:.085}header,main,footer{z-index:1}.lesson{orphans:3;widows:3}a{color:#244f9a;text-decoration:underline}.safety,.practice{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
    '</style></head><body><div class="watermark" aria-hidden="true">'+watermark+'</div><div class="toolbar"><small>OFFLINE COURSE PACK · WATERMARKED COPY</small><button type="button" onclick="window.print()">PRINT / SAVE AS PDF</button></div><div class="sheet"><header class="cover"><div class="brand">ZERO LABS <span aria-hidden="true">/</span> <a href="'+siteUrl+'" target="_blank" rel="noopener noreferrer">OFFICIAL WEBSITE ↗</a></div><div class="eyebrow" style="margin-top:38px">PREMIUM ACADEMY / COURSE MATERIAL</div><h1>'+clean(course.name)+'</h1><p>'+clean(course.desc)+'</p><div class="meta"><span>'+clean(course.level||'PREMIUM')+' LEVEL</span><span>'+clean(course.time||'SELF-PACED')+' ESTIMATED</span><span>'+lessons.length+' LESSONS</span></div></header><main><div class="safety"><strong>AUTHORIZED LEARNING ONLY</strong><br>Use technical commands and exercises only on systems you own or are explicitly authorized to assess. This offline pack contains lesson material and practice briefs; assessments, personal notes and account data are not included.</div>'+lessonMarkup+'</main></div><footer><div class="footer-rule"></div><strong>ZERO LABS · FOUNDED BY M. YOUSAF ZIA</strong><br>Original learning experience: <a href="'+siteUrl+'" target="_blank" rel="noopener noreferrer">'+siteUrl+'</a><br>Watermark identifies the course source; it is an attribution feature, not copy-protection technology.</footer></body></html>';
   const blob=new Blob([html],{type:'text/html;charset=utf-8'});
   const objectUrl=URL.createObjectURL(blob);
   const fileName='zero-labs-'+String(course.id||course.name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-course-pack.html';
   const link=document.createElement('a');
   link.href=objectUrl;link.download=fileName;link.style.display='none';
   document.body.appendChild(link);link.click();link.remove();
   window.setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);
   if(status)status.textContent='DOWNLOAD STARTED. Open the HTML pack offline, then choose PRINT / SAVE AS PDF for a PDF copy.';
  }catch(error){
   if(status)status.textContent='The course pack could not be prepared. Refresh the course page and try again.';
  }finally{
   button.disabled=false;
  }
 });
}

function coursePage(c,lessons,quiz,done,lastAttempt){
 const completed=new Set(done);
 const lessonHTML=lessons.map((t,i)=>{
  const isDone=completed.has(t.lesson_id);
  const paragraphs=Array.isArray(t.content)?t.content.map(x=>{const line=String(x);if(line.startsWith('COMMANDS — ')||line.startsWith('CODE EXAMPLE — ')){const isExample=line.startsWith('CODE EXAMPLE — '),code=line.slice(isExample?'CODE EXAMPLE — '.length:'COMMANDS — '.length);return '<div class="lesson-code-block"><div class="eyebrow">'+(isExample?'CODE EXAMPLE / COURSE MATERIAL':'COMMAND REFERENCE / LOCAL LAB ONLY')+'</div><pre><code>'+escapeHTML(code)+'</code></pre></div>';}const cut=line.indexOf(' — ');return cut>0&&cut<60?'<p><strong>'+escapeHTML(line.slice(0,cut))+' — </strong>'+escapeHTML(line.slice(cut+3))+'</p>':'<p>'+escapeHTML(line)+'</p>';}).join(''):'';
  return '<details class="lesson academy-lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+escapeHTML(t.title)+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+paragraphs+'<div class="notice"><strong>PRACTICE / </strong>'+escapeHTML(t.practice)+'</div><div class=\"lesson-study-tools\" data-study-tools=\"'+escapeHTML(t.lesson_id)+'\"><label for=\"study-note-'+escapeHTML(t.lesson_id)+'\">PERSONAL STUDY NOTE / PRIVATE TO YOUR ACCOUNT</label><textarea id=\"study-note-'+escapeHTML(t.lesson_id)+'\" data-study-note=\"'+escapeHTML(t.lesson_id)+'\" rows=\"3\" maxlength=\"5000\" placeholder=\"Record your observations, questions or remediation notes…\"></textarea><div class=\"study-tool-actions\"><button type=\"button\" class=\"button-outline\" data-study-save=\"'+escapeHTML(t.lesson_id)+'\">SAVE PRIVATE NOTE</button><button type=\"button\" class=\"button-outline\" data-study-bookmark=\"'+escapeHTML(t.lesson_id)+'\" aria-pressed=\"false\">☆ BOOKMARK LESSON</button><span data-study-status=\"'+escapeHTML(t.lesson_id)+'\" aria-live=\"polite\"></span></div></div><div class="lesson-actions"><button type="button" class="button '+(isDone?'button-outline':'')+'" data-lesson="'+escapeHTML(t.lesson_id)+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const total=lessons.length,pct=Math.round(completed.size/total*100);
 const attemptSummary=lastAttempt?('LAST ASSESSMENT / '+lastAttempt.score+'/'+lastAttempt.total_questions+' · '+(lastAttempt.passed?'PASSED':'NOT YET PASSED')):'NO ASSESSMENT ATTEMPT RECORDED YET';
 const downloadPanel=c.isPremium?'<section class="section course-download-section"><div class="course-download-panel"><div class="course-download-copy"><div class="course-download-label">PREMIUM MEMBER BENEFIT / OFFLINE STUDY</div><h2>TAKE YOUR COURSE WITH YOU.</h2><p>Download a self-contained course pack with lesson material, applied practice briefs and a repeating ZERO LABS watermark. The official website link is included in the document.</p></div><div class="course-download-action"><button type="button" class="button" data-premium-course-download>DOWNLOAD COURSE PACK ↓</button><p data-premium-download-status role="status" aria-live="polite">Available while your premium course access is active.</p></div></div></section>':'';
 const quizHTML=quiz.map((q,i)=>'<article class="assessment-question" data-assessment-question="'+escapeHTML(q.question_id)+'"><div class="eyebrow">QUESTION '+String(i+1).padStart(2,'0')+' / '+String(quiz.length).padStart(2,'0')+'</div><h4>'+escapeHTML(q.question)+'</h4><div class="quiz-options">'+q.options.map((o,j)=>'<button type="button" data-question-id="'+escapeHTML(q.question_id)+'" data-quiz-choice="'+j+'" aria-pressed="false">'+String.fromCharCode(65+j)+'. '+escapeHTML(o)+'</button>').join('')+'</div><p class="assessment-explanation" data-explanation-for="'+escapeHTML(q.question_id)+'" hidden></p></article>').join('');
 return '<div class="zl-course-canvas">'+courseWatermark()+pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),c.desc+' Each module includes specialist technical material, named tools and their purpose, safe lab references, worked cases and an applied practice brief. Use commands only on systems you own or are explicitly authorized to assess.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+total+' LESSONS · '+quiz.length+' QUESTIONS')+
 premiumLearningPack(c)+downloadPanel+'<section class="section"><div class="academy-progress-panel"><div class="eyebrow">YOUR MEMBER LEARNING RECORD</div><div class="academy-progress-heading"><h2>KEEP MOVING<br>FORWARD.</h2><strong id="course-progress-pct">'+pct+'%</strong></div><p id="course-progress-count">'+completed.size+' OF '+total+' LESSONS COMPLETE</p><div class="progress-track academy-progress-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill academy-progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><p class="academy-progress-note" id="course-progress-status" aria-live="polite">Your progress is saved to your signed-in account and follows you across devices.</p></div><div class="notice academy-course-safety"><strong>LAB SAFETY / </strong>Command examples are read-only or limited to localhost, synthetic artifacts and isolated training environments. Public accessibility is not permission. Do not substitute third-party targets or run disruptive actions without written authorization.</div><section class=\"certificate-panel\" data-certificate-panel hidden><div class=\"eyebrow\">ZERO LABS / COURSE COMPLETION RECORD</div><h3>YOU HAVE EARNED YOUR COURSE RECORD.</h3><p>Issue a verifiable record after completing every lesson and passing the latest assessment. This is a ZERO LABS course-completion record, not an accredited qualification or regulated professional certification.</p><button type=\"button\" class=\"button\" data-issue-certificate>ISSUE COURSE CERTIFICATE ↗</button><p data-certificate-status role=\"status\" aria-live=\"polite\"></p></section><div class="path-list" style="margin-top:28px">'+lessonHTML+'</div><section class="quiz assessment-panel" data-quiz><div class="assessment-topline"><div><div class="eyebrow">FORMAL KNOWLEDGE ASSESSMENT / TRACK '+c.n+'</div><h3>ASSESS YOUR UNDERSTANDING.</h3></div><span class="assessment-standard">'+quiz.length+' QUESTIONS<br>70% PASS MARK</span></div><p class="assessment-intro">Select one answer for each question. Your submission is graded securely by the Academy database. You will receive a score and a short explanation for every answer.</p><p class="assessment-last" data-last-attempt>'+escapeHTML(attemptSummary)+'</p><div class="assessment-questions">'+quizHTML+'</div><div class="assessment-actions"><span id="assessment-progress" aria-live="polite">0 / '+quiz.length+' ANSWERED</span><button type="button" class="button" id="academy-quiz-submit" disabled>SUBMIT ASSESSMENT ↗</button><button type="button" class="button-outline" id="academy-quiz-retake" hidden>RETAKE ASSESSMENT ↻</button></div><div class="assessment-result" id="assessment-result" role="status" aria-live="polite"></div></section><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section></div>';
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
function securityPage(){
 return pageHero('ZERO SECURITY / DEFENSIVE RESOURCES','PRACTICAL SECURITY.<br>WITH CLEAR BOUNDARIES.','A central place for defensive awareness, privacy-first self-checks, safe practice and browser-based learning tools. These resources help explain controls; they do not scan external systems.','DEFENSIVE EDUCATION<br>LOCAL BROWSER UTILITIES<br>AUTHORIZED WORK ONLY')+
 '<section class="section">'+sectionHead('THE ZERO SECURITY TOOLKIT','START WITH THE<br>CONTROLS THAT MATTER.','Explore the security resources already available across ZERO LABS. Each tool explains its scope and limitations before use.')+'<div class="grid two"><a class="card reveal" href="checkup.html"><span class="tag">01 / PERSONAL BASELINE</span><h3>ZERO Signal Checkup</h3><p>Review eight everyday security safeguards. Your selections remain in this browser and are not a verified security rating.</p><span class="more">OPEN THE CHECKUP ↗</span></a><a class="card reveal" href="labs.html"><span class="tag">02 / SAFE PRACTICE</span><h3>Defensive Practice Labs</h3><p>Work through browser-only scenarios covering phishing triage, access control, incident response and evidence handling.</p><span class="more">ENTER PRACTICE LABS ↗</span></a><a class="card reveal" href="tools.html"><span class="tag">03 / BROWSER UTILITIES</span><h3>Security Toolbench</h3><p>Understand URL structure and generate SHA-256 digests for harmless sample text. Inputs are processed locally in the browser.</p><span class="more">OPEN THE TOOLBENCH ↗</span></a><a class="card reveal" href="research.html"><span class="tag">04 / SECURE DEVELOPMENT</span><h3>Research & Defensive Notes</h3><p>Read the current field notes on secure headers, account safety, backups, privacy and input validation.</p><span class="more">READ FIELD NOTES ↗</span></a></div></section>'+
 '<section class="section">'+sectionHead('AUTHORIZED SECURITY WORK','OWNERSHIP FIRST.<br>SCOPE ALWAYS.','ZERO LABS describes possible security review areas, but a service is not active until suitability, capability, written authorization and scope are agreed.')+'<div class="home-security-process"><div><span class="tag">01 / DISCOVERY</span><h3>Confirm ownership.</h3><p>Identify the system owner, business objective and authorized point of contact.</p></div><div><span class="tag">02 / AGREEMENT</span><h3>Define the boundaries.</h3><p>Document targets, exclusions, permitted actions, timing and data-handling rules.</p></div><div><span class="tag">03 / REPORTING</span><h3>Explain the evidence.</h3><p>Record observations, limitations, impact and practical remediation guidance.</p></div></div><p class="home-section-action">'+link('services.html','REVIEW SECURITY SERVICES ↗','button-outline')+'</p></section>'+
 '<section class="feature-band"><div class="eyebrow">ZERO SECURITY / RESPONSIBILITY</div><h2>PUBLIC ACCESS<br>IS NOT PERMISSION.</h2><p>Hands-on security testing belongs in systems you own or have explicit written authorization to assess. The tools on this page do not probe external targets.</p>'+link('trust.html','READ THE TRUST CENTER ↗','button')+'</section>';
}
function researchPage(){
 const cards=researchNotes.map((n,i)=>{
  const id=String(i+1).padStart(3,'0'),detail=researchNoteDetails[id];
  const searchable=(n[0]+' '+n[1]+' '+n[2]+' '+detail.category+' '+detail.sections.map(section=>section.join(' ')).join(' ')+' '+detail.checklist.join(' ')+' '+detail.references.map(ref=>ref[0]+' '+ref[2]).join(' ')).toLowerCase();
  return '<article class="card reveal research-library-card" id="field-note-'+id+'" data-research-card data-research-category="'+detail.slug+'" data-research-search="'+escapeHTML(searchable)+'"><span class="tag">'+n[0]+'</span><h3>'+n[1]+'</h3><p>'+n[2]+'</p><div class="research-card-meta"><span>'+detail.category+'</span><span>REVIEWED / 14 DEC 2026</span></div><a class="more" href="research-note-'+id+'.html">READ FIELD NOTE ↗</a></article>';
 }).join('');
 const filters='<div class="research-library-tools"><label><span>SEARCH FIELD NOTES</span><input type="search" id="research-search" placeholder="Try privacy, backups, headers…" autocomplete="off"></label><label><span>RESEARCH CATEGORY</span><select id="research-category"><option value="all">ALL CATEGORIES</option><option value="account-security">ACCOUNT SECURITY</option><option value="web-defence">WEB DEFENCE</option><option value="incident-readiness">INCIDENT READINESS</option><option value="privacy">PRIVACY</option><option value="secure-development">SECURE DEVELOPMENT</option></select></label><button type="button" class="button-outline" id="research-clear">CLEAR FILTERS</button><span id="research-results" aria-live="polite">5 FIELD NOTES</span></div>';
 return pageHero('ZERO RESEARCH / FIELD NOTES','CURIOSITY WITH<br>RESPONSIBILITY.','Short defensive explainers and carefully referenced technical notes designed to make security concepts easier to understand and apply.','FIELD NOTES / 05 CURRENT ENTRIES<br>PRIMARY SOURCES LINKED<br>EDUCATIONAL · NOT PEER REVIEWED')+
 '<section class="section">'+sectionHead('THE ZERO LABS JOURNAL','IDEAS INTO<br>UNDERSTANDING.','Search the current field-note library by topic or category. Each detail page shows its publisher, review date, scope and source material. No individual authors or publication dates are invented where none have been assigned.')+filters+'<div class="grid two research-note-grid">'+cards+'</div><p class="research-empty" id="research-empty" hidden>No field notes match these filters. Try another topic or clear the filters.</p></section>'+
 '<section class="section">'+sectionHead('RESEARCH STANDARD','EVIDENCE OVER<br>ASSUMPTION.','Good research explains what was observed, how it was checked, where the source came from and what remains unknown.')+'<div class="research-principles"><article><span class="tag">01 / SOURCE</span><h3>Show the evidence.</h3><p>Prefer primary documentation, reproducible observations and clearly attributable references.</p></article><article><span class="tag">02 / CONTEXT</span><h3>State the boundaries.</h3><p>Describe the environment, limitations, assumptions and confidence behind a conclusion.</p></article><article><span class="tag">03 / RESPONSIBILITY</span><h3>Protect people and systems.</h3><p>Use synthetic data or authorized systems, minimize sensitive details and follow coordinated disclosure.</p></article></div></section>'+
 '<section class="section">'+sectionHead('REFERENCE SHELF / PRIMARY SOURCES','LEARN FROM THE<br>DOCUMENTATION.','These external references are included to support further study. ZERO LABS links to the source material and does not claim ownership or endorsement.')+'<div class="grid two"><a class="card" href="https://top10.owasp.org/2025/" target="_blank" rel="noopener noreferrer"><span class="tag">APPLICATION SECURITY / 2025</span><h3>OWASP Top 10:2025</h3><p>The OWASP awareness document for major web application security risks. A starting point for developers, not a complete testing standard.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer"><span class="tag">RISK MANAGEMENT / CSF 2.0</span><h3>NIST Cybersecurity Framework</h3><p>NIST guidance to help organizations understand, assess, prioritize and communicate cybersecurity risk.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://developer.mozilla.org/en-US/docs/Web/Security" target="_blank" rel="noopener noreferrer"><span class="tag">WEB DEVELOPMENT / MDN</span><h3>MDN Web Security</h3><p>Developer-oriented explanations of web attacks, defenses, threat modeling and authentication.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer"><span class="tag">DIGITAL FORENSICS / FOUNDATIONAL</span><h3>NIST SP 800-86</h3><p>A foundational guide to integrating forensic techniques into incident response, published in 2006. Check current organizational policy before applying it.</p><span class="more">OPEN NIST PUBLICATION ↗</span></a><a class="card" href="https://docs.kernel.org/" target="_blank" rel="noopener noreferrer"><span class="tag">LINUX / OFFICIAL DOCUMENTATION</span><h3>Linux Kernel Documentation</h3><p>Technical documentation for Linux kernel behavior, subsystems and development.</p><span class="more">OPEN DOCUMENTATION ↗</span></a><a class="card" href="https://www.nist.gov/privacy-framework/privacy-framework" target="_blank" rel="noopener noreferrer"><span class="tag">PRIVACY RISK / FRAMEWORK 1.1</span><h3>NIST Privacy Framework 1.1</h3><p>The voluntary NIST framework for identifying and managing organizational privacy risk, published 8 December 2026.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a><a class="card" href="https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer"><span class="tag">SECURE DEVELOPMENT / OWASP</span><h3>Input Validation Cheat Sheet</h3><p>Practical guidance on syntax and semantic validation, server-side checks and complementary controls.</p><span class="more">OPEN OFFICIAL SOURCE ↗</span></a></div></section>'+
 '<div class="notice">ZERO LABS field notes are educational explainers. They are not represented as peer-reviewed publications, independent audits or formal incident-response reports.</div>';
}
function researchNoteDetailPage(id){
 const note=researchNoteDetails[id];
 if(!note)return pageHero('ZERO RESEARCH / NOT FOUND','FIELD NOTE<br>UNAVAILABLE.','This research entry could not be found in the current library.','ZERO RESEARCH / 05 ENTRIES')+'<section class="section">'+link('research.html','BACK TO THE RESEARCH LIBRARY ↗','button')+'</section>';
 const sections=note.sections.map((section,i)=>'<section class="research-article-section"><div class="eyebrow">0'+(i+1)+' / FIELD NOTE</div><h2>'+escapeHTML(section[0])+'</h2><p>'+escapeHTML(section[1])+'</p></section>').join('');
 const checklist='<section class="research-article-checklist"><div class="eyebrow">PRACTICAL REVIEW / CHECKLIST</div><h2>PUT THE PRINCIPLE INTO PRACTICE.</h2><ul>'+note.checklist.map(item=>'<li>'+escapeHTML(item)+'</li>').join('')+'</ul></section>';
 const references='<section class="research-article-references"><div class="eyebrow">SOURCE MATERIAL / PRIMARY REFERENCES</div><h2>READ THE SOURCE.</h2><div class="grid two">'+note.references.map(ref=>'<a class="card" href="'+escapeHTML(ref[1])+'" target="_blank" rel="noopener noreferrer"><span class="tag">OFFICIAL REFERENCE</span><h3>'+escapeHTML(ref[0])+'</h3><p>'+escapeHTML(ref[2])+'</p><span class="more">OPEN SOURCE ↗</span></a>').join('')+'</div></section>';
 return pageHero('ZERO RESEARCH / FIELD NOTE '+id,note.title.toUpperCase(),note.summary,note.category+'<br>EDUCATIONAL FIELD NOTE<br>REVIEWED / 14 DEC 2026')+
 '<article class="section research-article"><div class="research-article-meta"><span>PUBLISHER / ZERO LABS</span><span>REVIEWED / 14 DECEMBER 2026</span><span>TYPE / EDUCATIONAL FIELD NOTE</span><span>INDIVIDUAL AUTHOR / NOT ASSIGNED</span></div><p class="research-article-lead">'+escapeHTML(note.summary)+'</p>'+sections+checklist+references+'<div class="research-article-end"><p>These notes explain defensive concepts and identify source material. They do not replace a formal security review, legal advice or system-specific engineering guidance.</p>'+link('research.html','← BACK TO THE RESEARCH LIBRARY','button-outline')+'</div></article>';
}
function initResearchLibrary(){
 const search=$('#research-search'),category=$('#research-category'),clear=$('#research-clear'),status=$('#research-results'),empty=$('#research-empty');
 const cards=$$('[data-research-card]');
 if(!search||!category||!status||!cards.length)return;
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=category.value;
  let shown=0;
  cards.forEach(card=>{
   const text=(card.dataset.researchSearch||card.textContent).toLowerCase();
   const matchesText=!query||text.includes(query);
   const matchesCategory=selected==='all'||card.dataset.researchCategory===selected;
   const visible=matchesText&&matchesCategory;
   card.hidden=!visible;if(visible)shown++;
  });
  status.textContent=shown+' OF '+cards.length+' FIELD NOTES';if(empty)empty.hidden=shown!==0;
 }
 search.addEventListener('input',filter);category.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';category.value='all';filter();search.focus();});filter();
}
function servicesPage(){
 const items=[
  ['APPLICATION & API SECURITY','Architecture review, authorization testing, input handling, API access controls, secure code review and documented remediation for owned applications.','Application architecture notes · evidence register · developer remediation priorities'],
  ['CLOUD & CONTAINER ASSURANCE','Review of cloud identity, network boundaries, storage exposure, container images, Kubernetes policy and configuration controls.','Configuration observations · risk-ranked issues · hardening recommendations'],
  ['IDENTITY & ACCESS ENGINEERING','Assessment of authentication flows, federation, privileged access, service identities, access governance and account lifecycle controls.','Identity flow review · access-control map · prioritized control improvements'],
  ['NETWORK ARCHITECTURE & SEGMENTATION','Review of network diagrams, trust boundaries, routing controls, firewall policy, remote access and segmentation design.','Architecture observations · segmentation findings · change recommendations'],
  ['DETECTION & INCIDENT READINESS','Review of logging coverage, detection logic, alert quality, triage procedures, incident roles and recovery dependencies.','Telemetry gap register · detection use-case notes · response improvement plan'],
  ['DIGITAL FORENSICS READINESS','Review of evidence sources, logging retention, time synchronization, collection procedures, chain-of-custody practices and investigation readiness.','Evidence-source map · readiness checklist · preservation recommendations'],
  ['SECURE DEVELOPMENT & SUPPLY CHAIN','Review of development lifecycle controls, CI/CD permissions, dependency governance, artifact provenance and secure release practices.','Pipeline control review · dependency risk notes · release assurance actions'],
  ['GOVERNANCE, RISK & CONTROL ASSURANCE','Structured review of selected security policies, control ownership, third-party risk, risk registers and assurance evidence.','Control observations · risk treatment actions · management summary'],
  ['SPECIALIST EDUCATION & TECHNICAL WORKSHOPS','Defined learning sessions and practical exercises for software teams, administrators and security learners, using approved lab environments.','Learning objectives · workshop outline · participant exercises']
 ];
 const cards=items.map((x,i)=>'<article class="card zl-service-card"><span class="tag">CAPABILITY / '+String(i+1).padStart(2,'0')+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p><div class="zl-service-output"><strong>POSSIBLE OUTPUTS</strong><span>'+x[2]+'</span></div></article>').join('');
 return pageHero('SPECIALIST CAPABILITY / SCOPED ENQUIRIES','SECURITY WORK<br>WITH DEFINED SCOPE.','ZERO LABS publishes technical education and defensive research. The areas below describe specialist work that may be considered after competence, capacity, ownership and scope have been reviewed.','APPLICATION · CLOUD · IDENTITY<br>DETECTION · FORENSICS · GOVERNANCE')+
 '<section class="section zl-services-intro">'+sectionHead('ENGAGEMENT STANDARD / 01','NO TESTING<br>WITHOUT AUTHORITY.','A service is not assumed to be available because it appears here. Each enquiry is assessed first; no work begins before written authorization, agreed targets, exclusions, timing and data-handling rules are recorded.')+'<div class="zl-service-boundary"><strong>IMPORTANT LIMITATION</strong><p>ZERO LABS does not represent a staffed 24/7 security operations centre, accredited certification body or guaranteed incident-response provider. Any engagement is conditional on verified capability, capacity and an agreed written scope.</p></div></section>'+
 '<section class="section">'+sectionHead('TECHNICAL AREAS / 09','SPECIALIST CAPABILITY<br>REGISTER.','These are defined areas for professional enquiries and programme development, not a claim that every service is currently available.')+'<div class="grid zl-service-grid">'+cards+'</div></section>'+
 '<section class="section">'+sectionHead('POTENTIAL DELIVERABLES / 02','OUTPUT THAT CAN<br>BE REVIEWED.','The exact deliverables depend on the agreed scope, evidence available and the nature of the review.')+'<div class="zl-deliverable-grid"><article><span>01 / RECORD</span><h3>Scope &amp; assumptions</h3><p>Targets, ownership, exclusions, test conditions and relevant constraints.</p></article><article><span>02 / EVIDENCE</span><h3>Technical findings</h3><p>Reproducible observations with source context, impact and stated limitations.</p></article><article><span>03 / PRIORITY</span><h3>Risk &amp; remediation</h3><p>Prioritized corrective actions, recommended owners and validation criteria.</p></article><article><span>04 / CLOSURE</span><h3>Review record</h3><p>Retest outcome, remaining risk and a concise technical or management summary.</p></article></div></section>'+
 '<section class="section">'+sectionHead('ENGAGEMENT PROCESS / 03','CONTROLLED FROM<br>START TO FINISH.','A clear process protects the system owner, affected users and the integrity of the findings.')+'<div class="path-list"><div class="path"><span class="num">01</span><div><h3>Initial qualification</h3><p>Confirm the requester, system owner, business objective, technical context and whether the request is appropriate.</p></div><span class="pill">DISCOVERY</span></div><div class="path"><span class="num">02</span><div><h3>Written scope and authorization</h3><p>Document assets, exclusions, permitted techniques, time window, emergency contacts and data-handling requirements.</p></div><span class="pill">AGREEMENT</span></div><div class="path"><span class="num">03</span><div><h3>Controlled review</h3><p>Work within the agreed boundaries, preserve evidence and stop if unexpected risk or scope ambiguity appears.</p></div><span class="pill">ASSESSMENT</span></div><div class="path"><span class="num">04</span><div><h3>Reporting and closure</h3><p>Present findings, limitations, corrective actions and any agreed retest or closure evidence.</p></div><span class="pill">REPORTING</span></div></div><p style="margin-top:24px">'+link('contact.html','SUBMIT A PROJECT BRIEF ↗','button')+'</p></section>';
}
function aboutPage(){return `<div class="zl-about-page">
 <section class="zl-about-hero">
  <div class="zl-container zl-about-hero__layout">
   <div>
    <span class="zl-editorial-kicker">ZERO LABS / INDEPENDENT SECURITY OFFICE</span>
    <h1>SECURITY<br><em>BY DISCIPLINE.</em></h1>
    <p class="zl-about-hero__lead">An independent cybersecurity education and technical research initiative.</p>
    <p class="zl-about-hero__summary">ZERO LABS develops specialist learning programmes, practical defensive resources and research notes across software, infrastructure, identity, security operations and digital investigation.</p>
   </div>
   <aside class="zl-about-profile-register">
    <span>INSTITUTIONAL PROFILE / 001</span>
    <dl>
     <div><dt>ORGANIZATION</dt><dd>Independent initiative</dd></div>
     <div><dt>FOUNDER</dt><dd>M. Yousaf Zia</dd></div>
     <div><dt>PRIMARY WORK</dt><dd>Education &amp; research</dd></div>
     <div><dt>TECHNICAL FOCUS</dt><dd>Cybersecurity &amp; defensive engineering</dd></div>
     <div><dt>OPERATING PRINCIPLE</dt><dd>Evidence and authorization</dd></div>
    </dl>
    <small>PROFILE / PROJECT INFORMATION</small>
   </aside>
  </div>
  <div class="zl-container zl-about-hero__foot"><span>TECHNICAL EDUCATION</span><span>INDEPENDENT RESEARCH</span><span>DEFENSIVE PRACTICE</span></div>
 </section>
 <section class="zl-about-section" id="purpose">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">01 / PURPOSE &amp; MANDATE</span><h2>MAKE TECHNICAL<br>KNOWLEDGE USABLE.</h2></div><p>The work is organized around clear technical disciplines, structured study and responsible use of security methods.</p></div>
   <div class="zl-about-two-col">
    <p class="zl-about-lead">Build understanding. Examine systems. Document defensive improvements.</p>
    <div class="zl-about-prose"><p>ZERO LABS is designed to help learners progress from core principles to specialist topics through defined courses, lessons, applied exercises and graded assessments.</p><p>The research desk provides concise technical notes with source material and stated limitations. Practice guidance emphasizes controlled environments, clear authorization and evidence that can be reviewed by another person.</p></div>
   </div>
  </div>
 </section>
 <section class="zl-about-section zl-about-mission" id="mission">
  <div class="zl-container zl-about-mission__grid">
   <article class="zl-statement"><span class="zl-editorial-kicker">02 / MISSION</span><h2>DEVELOP TECHNICAL<br>COMPETENCE.</h2><p>Publish structured cybersecurity education and careful research that help learners understand systems, identify security weaknesses responsibly and improve defensive controls.</p></article>
   <article class="zl-statement zl-statement--vision"><span class="zl-editorial-kicker">PROJECT DIRECTION</span><h2>MEASURE WORK<br>BY ITS EVIDENCE.</h2><p>Use clear scope, repeatable methods, accurate reporting and practical remediation as the standard for technical learning and research.</p></article>
  </div>
 </section>
 <section class="zl-about-section" id="values">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">03 / PROFESSIONAL PRINCIPLES</span><h2>STANDARDS FOR<br>TECHNICAL WORK.</h2></div><p>These principles guide the published programme and define the boundaries of responsible security practice.</p></div>
   <div class="zl-values-grid">
    <article><span class="zl-value-number">01</span><h3>ACCURACY</h3><p>Distinguish verified observations from assumptions.</p></article>
    <article><span class="zl-value-number">02</span><h3>AUTHORIZATION</h3><p>Work only within written permission and scope.</p></article>
    <article><span class="zl-value-number">03</span><h3>EVIDENCE</h3><p>Keep methods, context and findings reproducible.</p></article>
    <article><span class="zl-value-number">04</span><h3>ACCOUNTABILITY</h3><p>Explain limitations, impact and responsibility.</p></article>
    <article><span class="zl-value-number">05</span><h3>REMEDIATION</h3><p>Prioritize corrective action and validation.</p></article>
   </div>
  </div>
 </section>
 <section class="zl-about-section zl-about-divisions" id="divisions">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">04 / ACADEMIC STRUCTURE</span><h2>NINE DISCIPLINES.<br>ONE CLEAR CATALOGUE.</h2></div><p>Course programmes are grouped by discipline. The Academy retains its current course records, protected lesson delivery and member access rules.</p></div>
   <div class="zl-about-division-grid">
    <a href="academy.html#department-cybersecurity-defence"><span>01 / SECURITY</span><h3>Cybersecurity &amp; Ethical Hacking</h3><p>Foundations, web and application security, authorized testing, security architecture and risk.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-software-programming"><span>02 / SOFTWARE</span><h3>Software Engineering &amp; Programming</h3><p>Programming languages, secure software, application development and systems engineering.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-ai-data-automation"><span>03 / DATA</span><h3>AI, Data &amp; Automation</h3><p>Data analysis, automation and applied AI engineering within defined technical use cases.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-cloud-devops-platform"><span>04 / PLATFORMS</span><h3>Cloud, DevOps &amp; Platform Engineering</h3><p>Cloud architecture, delivery pipelines, containers and infrastructure controls.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-infrastructure-emerging"><span>05 / NETWORKS</span><h3>Networks, Hardware &amp; Emerging Systems</h3><p>Network engineering, device security, hardware assurance and connected systems.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-digital-marketing-growth"><span>06 / GROWTH</span><h3>Digital Marketing &amp; Growth</h3><p>Search, content, social platforms, campaign measurement and digital operations.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-freelance-business"><span>07 / BUSINESS</span><h3>Freelancing &amp; Business Operations</h3><p>Client delivery, pricing, business workflows and independent professional practice.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-design-creative-media"><span>08 / DESIGN</span><h3>Design &amp; Creative Media</h3><p>Visual communication, brand systems, product design and media production.</p><b>VIEW ACADEMY ↗</b></a>
    <a href="academy.html#department-professional-delivery"><span>09 / PRACTICE</span><h3>Professional Practice &amp; Communication</h3><p>Technical writing, collaboration, project delivery and professional documentation.</p><b>VIEW ACADEMY ↗</b></a>
   </div>
  </div>
 </section>
 <section class="zl-about-section" id="approach">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">05 / METHOD</span><h2>DEFINE. VERIFY.<br>REPORT. IMPROVE.</h2></div><p>Technical work should be understandable, repeatable and suitable for review.</p></div>
   <div class="zl-approach-grid">
    <article><span>01</span><h3>DEFINE</h3><p>Record ownership, goals, assets, permissions, exclusions and constraints.</p></article>
    <article><span>02</span><h3>EXAMINE</h3><p>Use proportionate methods in approved environments and preserve relevant evidence.</p></article>
    <article><span>03</span><h3>REPORT</h3><p>Explain findings, impact, confidence, limitations and supporting references.</p></article>
   </div>
   <p class="zl-approach-note">Course material is educational. ZERO LABS does not claim formal accreditation or imply that course completion is a professional certification.</p>
  </div>
 </section>
 <section class="zl-about-section zl-about-founder-section" id="founder">
  <div class="zl-container">
   <div class="zl-section-head"><div><span class="zl-editorial-kicker">06 / FOUNDER &amp; PROJECT LEAD</span><h2>THE FOUNDING<br>OFFICE.</h2></div><p>Project leadership and institutional responsibility for ZERO LABS.</p></div>
   <div class="zl-about-founder-copy">
    <span class="zl-founder-role">FOUNDER &amp; PROJECT LEAD</span>
    <h3>M. Yousaf Zia</h3>
    <p class="zl-founder-lead">M. Yousaf Zia founded ZERO LABS as an independent cybersecurity education and research initiative.</p>
    <p>The project develops a structured Academy, technical research notes and defensive resources. This profile records the stated project role and purpose; it does not imply external accreditation, professional licensing or credentials that are not published.</p>
    <blockquote><span>ZERO LABS / OPERATING PRINCIPLE</span>Clear scope. Sound evidence. Responsible practice.</blockquote>
   </div>
  </div>
 </section>
 <section class="zl-about-close">
  <div class="zl-container"><span class="zl-editorial-kicker">ZERO LABS / INDEPENDENT SECURITY OFFICE</span><h2>TECHNICAL DEPTH.<br>PROFESSIONAL METHOD.<br><em>RESPONSIBLE SECURITY.</em></h2><div class="zl-about-signature"><span>FOUNDED BY M. YOUSAF ZIA</span><strong>INDEPENDENT SECURITY EDUCATION &amp; RESEARCH</strong></div><div class="zl-founder-actions"><a class="zl-action zl-action--lime" href="academy.html">EXPLORE SPECIALIST PROGRAMMES ↗</a><a class="zl-close-link" href="contact.html">CONTACT THE FOUNDING OFFICE ↗</a></div></div>
 </section>
</div>`;}
function trustPage(){
 const policies=[
  ['authorization','Authorization & scope','Use ZERO LABS learning tools only for lawful education and systems you own or have explicit written permission to assess. Public accessibility is not permission. A real engagement needs a named owner, written scope, exclusions, timing, data-handling rules and an agreed reporting path.'],
  ['privacy-policy','Privacy policy & local processing','The personal security checkup is saved in this browser. URL anatomy and SHA-256 demonstrations process sample input locally and do not visit external targets. The contact form opens an email draft in your own email application; it does not send or store the message on this website. Do not enter passwords, one-time codes, private records or customer data into public fields.'],
  ['terms-of-use','Terms of use & acceptable use','Use the site without disrupting its availability, attempting to bypass course access controls, accessing another member’s account or sharing protected lesson material without permission. Do not use educational examples against third-party systems. Course content is provided for learning and does not replace professional advice, a formal audit or an accredited qualification. A jurisdiction-specific legal review of these plain-language terms has not been completed.'],
  ['responsible-disclosure','Responsible disclosure policy','For a suspected vulnerability in a ZERO LABS-controlled property, send a concise report to <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a>. Include the affected page, a safe reproduction summary, potential impact and contact details. Do not access, modify, download, retain or disclose another person’s data; do not degrade service, use social engineering or test outside an explicitly approved scope. No response-time or safe-harbor guarantee is currently published.'],
  ['security-contact','Security contact','Use <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a> for security and responsible-disclosure reports. General enquiries can use the <a href="contact.html">Contact page</a>. Do not email passwords, private keys, one-time codes, customer records or exploit payloads containing real personal data. A monitored 24/7 incident-response service is not offered.'],
  ['data-handling','Data handling & retention','The site uses Supabase for member authentication and Academy records. Account-linked records can include a profile display name, course progress, private study notes, bookmarks, assessment attempts and premium enrolment requests. Authenticated page activity can record an event name, page path, timestamp and member association once per route per browser session. Premium payment verification is manual; the site does not collect card numbers or process card payments. A public record-by-record retention schedule and self-service deletion workflow are not currently specified.'],
  ['account-security','Account security','Email/password sign-in, email confirmation and password-reset interface code are present. Actual confirmation and reset-email delivery depend on the Supabase Auth email and redirect configuration and have not been end-to-end verified. Google sign-in is shown in the interface but requires owner-configured Google OAuth credentials and Supabase provider settings before it can work. Do not reuse passwords; protect your email account and sign out on shared devices. MFA availability for ZERO LABS accounts has not been verified and is not claimed as enabled.'],
  ['security-architecture','Security architecture overview','Public pages are delivered as static HTML, CSS and JavaScript through GitHub Pages. The browser uses a Supabase publishable client key, which is intended for public clients and is not a service-role secret. Protected Academy reads and member records rely on Supabase authentication, database permissions and Row Level Security; private quiz answer keys are kept outside the public frontend bundle. The site’s content-security and referrer policies are declared in page metadata; host-level HTTP response headers are controlled by the hosting configuration and are not asserted here.'],
  ['limitations','Limitations & current status','ZERO LABS currently provides educational material, local browser utilities, practice scenarios and a member learning platform. It does not provide continuous monitoring, automated external-target scanning, card checkout, a server-side contact-ticket service, formal accreditation or a guarantee that any system is secure. Research entries are educational field notes, not peer-reviewed papers or formal assessment reports.']
 ];
 const policyLinks=policies.map(item=>'<a class="pill" href="#'+item[0]+'">'+item[1]+'</a>').join('');
 const policyCards=policies.map((item,i)=>'<article class="card reveal trust-policy-card" style="scroll-margin-top:120px" id="'+item[0]+'"><span class="tag">POLICY / '+String(i+1).padStart(2,'0')+'</span><h3>'+item[1]+'</h3><p>'+item[2]+'</p></article>').join('');
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print. This page describes the current website behavior and known configuration limits.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('TRUST CENTER / POLICY INDEX','CLEAR RULES.<br>VISIBLE PRACTICES.','Jump directly to the current privacy, acceptable-use, disclosure, account and architecture information. These sections describe current public-site behavior and known limitations; they are not a legal opinion or a claim of legal certification.')+'<nav class="trust-policy-nav" style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px" aria-label="Trust Center policy sections">'+policyLinks+'</nav><div class="grid two trust-policy-grid">'+policyCards+'</div></section>'+
 '<section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few practical details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>What happens to my checkup and Academy progress?</summary><p>Your personal security checkup stays in this browser. Academy lesson completion is saved in Supabase under your signed-in account so it can follow you between devices. Authenticated page visits may also be recorded for the member activity console.</p></details><details><summary>Do I need an account for Academy lessons?</summary><p>Yes. You can browse the public course catalogue, but protected lessons and knowledge checks require a confirmed, signed-in member account. The application includes a course-completion record issue and public verification flow, but ZERO LABS records are educational completion records, not accredited qualifications. <a href="certificate.html">Open certificate verification ↗</a></p></details><details><summary>Does the website accept online payments?</summary><p>No card checkout is connected. Premium access currently follows a manual enrolment and payment-verification process. Do not send card numbers or banking credentials through the website.</p></details><details><summary>How do I report a security concern?</summary><p>Email <a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com</a> with a safe summary and affected page. Do not access or retain other people’s information, and do not test outside written authorization.</p></details></div></section>';
}
function contactPage(){
 return pageHero('CONTACT / START WITH A CLEAR QUESTION','LET’S TALK<br>ABOUT SECURITY.','For learning enquiries, research discussions or a possible authorized security review, send a short brief. Please do not include credentials or sensitive personal information.','GENERAL ENQUIRIES<br>zerolabs.sec@gmail.com<br><br>FOUNDER / DIRECT<br>myousaf4qwer@gmail.com<br><br>WHATSAPP<br>+92 342 655 8342')+
 '<section class="section"><div class="contact-layout"><form class="form-panel" id="contact-form"><div class="eyebrow">PROJECT BRIEF / EMAIL DRAFT</div><h2 style="font-size:34px;letter-spacing:-.06em;margin:12px 0">WHAT ARE YOU<br>WORKING ON?</h2><p class="muted" style="font-size:12px;line-height:1.8">This form prepares an email in your email application. It does not submit or store your message on this website.</p><div class="form-grid"><div class="form-field"><label for="contact-name">YOUR NAME / ORGANIZATION</label><input class="form-control" id="contact-name" name="name" maxlength="100" placeholder="Name or organization"></div><div class="form-field"><label for="contact-type">ENQUIRY TYPE</label><select class="form-control" id="contact-type" name="type" required><option>General enquiry</option><option>Cybersecurity learning</option><option>Authorized security review</option><option>Research discussion</option><option>Responsible disclosure</option></select></div><div class="form-field full"><label for="contact-subject">SUBJECT</label><input class="form-control" id="contact-subject" name="subject" maxlength="120" placeholder="A short subject"></div><div class="form-field full"><label for="contact-message">BRIEF DESCRIPTION</label><textarea class="form-control" id="contact-message" name="message" maxlength="3000" minlength="20" required aria-describedby="contact-message-help" placeholder="Describe your goal, ownership context and what kind of help you are seeking. Do not include passwords or private data."></textarea></div></div><p class="form-note" id="contact-message-help">Enter at least 20 characters. By continuing, your email application will open with a draft; ZERO LABS does not receive it directly.</p><button class="button" type="submit">PREPARE EMAIL ↗</button><div class="feedback" id="contact-feedback" aria-live="polite"></div></form><aside class="tool"><div class="eyebrow">DIRECT CONTACT</div><h3>Choose your channel.</h3><p>For the quickest route, use the direct contact options below. Keep the first message brief and avoid sensitive information.</p><p><strong>General enquiries</strong><br><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a></p><p><strong>Founder / direct contact</strong><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a></p><p><strong>WhatsApp</strong><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></p><div class="notice">For security work, be ready to confirm ownership or written authorization, target scope, exclusions and the expected outcome. No testing starts from an informal message.</div></aside></div></section>';
}

function certificatePage(){
 return pageHero('ZERO LABS / CREDENTIAL VERIFICATION','VERIFY A COURSE<br>COMPLETION RECORD.','Enter the verification code printed on a ZERO LABS course-completion record. Only records issued by the Academy after verified lesson completion and a passing assessment can be confirmed.','PUBLIC LOOKUP<br>NO ACCOUNT REQUIRED<br>NO MEMBER EMAILS OR IDS DISPLAYED')+
 '<section class="section"><div class="tool certificate-lookup"><div class="eyebrow">RECORD VALIDATION / PUBLIC CHECK</div><label for="certificate-code">VERIFICATION CODE</label><input id="certificate-code" maxlength="23" autocomplete="off" spellcheck="false" placeholder="ZL-XXXXXXXXXXXXXXXXXXXX"><button type="button" class="button" id="certificate-verify-submit">VERIFY RECORD ↗</button><div id="certificate-verify-result" class="tool-output" role="status" aria-live="polite">Enter a code to verify a course-completion record.</div><p class="form-note">ZERO LABS course-completion records are evidence of completion within this learning platform. They are not professional licences, regulated qualifications or third-party accreditations.</p></div></section>';
}
function initCertificateVerify(){
 const input=$('#certificate-code'),button=$('#certificate-verify-submit'),output=$('#certificate-verify-result');
 if(!input||!button||!output||!academySupabaseClient)return;
 const codeFromLink=new URLSearchParams(location.search).get('code');
 if(codeFromLink)input.value=codeFromLink;
 button.addEventListener('click',async()=>{
  const code=input.value.trim().toUpperCase();
  if(!/^ZL-[A-F0-9]{20}$/.test(code)){output.textContent='Enter a valid ZERO LABS verification code.';return;}
  button.disabled=true;output.textContent='Checking the public verification record…';
  let response;
  try{response=await academySupabaseClient.rpc('verify_academy_certificate',{p_code:code});}
  catch(error){response={error};}
  button.disabled=false;
  if(response?.error){output.textContent='Verification service is temporarily unavailable. Please retry.';return;}
  const record=Array.isArray(response.data)?response.data[0]:response.data;
  if(!record){output.textContent='NO MATCH — this verification code was not found. Check the code with its issuer.';return;}
  const issued=record.issued_at?new Date(record.issued_at).toLocaleDateString():'Date not available';
  const percentage=record.assessment_total?Math.round(100*record.assessment_score/record.assessment_total):0;
  output.innerHTML='<strong>VALID ZERO LABS COURSE-COMPLETION RECORD</strong>\n'+
   'Learner: '+escapeHTML(record.holder_name)+'\n'+
   'Course: '+escapeHTML(record.course_title)+'\n'+
   'Lessons completed: '+Number(record.lesson_count)+'\n'+
   'Assessment: '+Number(record.assessment_score)+' / '+Number(record.assessment_total)+' ('+percentage+'%)\n'+
   'Issued: '+escapeHTML(issued)+'\n'+
   'Verification code: '+escapeHTML(record.verification_code)+'\n\n'+
   'This record is issued by ZERO LABS and is not an accredited or regulated qualification.';
 });
 if(codeFromLink)button.click();
}


/* ZERO LABS / Site language support. Urdu interface text is RTL; code and commands stay LTR. */
const ZL_URDU_TRANSLATIONS=Object.freeze({
 'HOME':'ہوم','ACADEMY':'اکیڈمی','CHECKUP':'سیکیورٹی جائزہ','LABS':'عملی لیبز',
 'TOOLS':'ٹولز','RESEARCH':'تحقیق','SERVICES':'خدمات','ABOUT':'تعارف',
 'SEARCH ⌕':'تلاش ⌕','SEARCH':'تلاش','LET’S TALK ↗':'رابطہ کریں ↗','MENU +':'مینو +',
 'CLOSE −':'بند کریں −','SKIP TO CONTENT':'اصل مواد پر جائیں','LANGUAGE':'زبان',
 'Choose language':'زبان منتخب کریں','Back to top':'اوپر جائیں','↑ TOP':'↑ اوپر',
 'THINK IN SYSTEMS. DEFEND WITH INTENTION.':'منظم انداز میں سوچیں، سمجھ داری سے دفاع کریں۔',
 'SCROLL TO EXPLORE ↓':'مزید دیکھنے کے لیے نیچے جائیں ↓',
 'EXPLORE THE ACADEMY ↗':'اکیڈمی دیکھیں ↗','RUN A SECURITY CHECKUP':'سیکیورٹی جائزہ شروع کریں',
 'LESS NOISE.':'کم شور۔','MORE SIGNAL.':'زیادہ واضح سمت۔',
 'Build real understanding.':'حقیقی سمجھ پیدا کریں۔',
 'Learn by doing — safely.':'محفوظ ماحول میں عملی طور پر سیکھیں۔',
 'See what to strengthen.':'جانیں کہ کیا مضبوط بنانا ہے۔',
 'EXPLORE ACADEMY ↗':'اکیڈمی دیکھیں ↗','ENTER THE LABS ↗':'عملی لیبز میں جائیں ↗',
 'START YOUR CHECKUP ↗':'اپنا جائزہ شروع کریں ↗',
 'THE ACADEMY / MEMBER LEARNING':'اکیڈمی / اراکین کی تعلیم',
 'BUILD YOUR':'اپنی صلاحیت','SECURITY THINKING.':'سیکیورٹی کی سمجھ مضبوط بنائیں۔',
 'A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.':'نو تعلیمی شعبوں میں 195 کورسز، جن میں پروگرامنگ، سائبر سیکیورٹی، مصنوعی ذہانت، کلاؤڈ، ڈیجیٹل مارکیٹنگ، کاروباری کارروائیاں اور ڈیزائن شامل ہیں۔ رکن اکاؤنٹ سے محفوظ اسباق، جانچ اور مختلف آلات پر پیش رفت دستیاب ہے۔',
 '195 LEARNING TRACKS':'195 تعلیمی کورسز','4 COMPETENCY LEVELS':'مہارت کے 4 درجے',
 'MEMBER ACCESS REQUIRED':'رکن اکاؤنٹ ضروری ہے','ACADEMY / COURSE FINDER':'اکیڈمی / کورس تلاش کریں',
 'FIND YOUR':'اپنا اگلا','NEXT DISCIPLINE.':'سیکھنے کا موضوع منتخب کریں۔',
 'Search by subject or filter by level. Track structure varies by level: foundation courses include four lessons and five-question assessments; specialist tracks include six lessons and eight-question assessments.':'موضوع تلاش کریں یا مہارت کے درجے کے مطابق فلٹر کریں۔ ہر درجے کے کورسز میں اسباق اور جانچ کے سوالات کی تعداد مختلف ہو سکتی ہے۔',
 'SEARCH THE CATALOGUE':'کورسز تلاش کریں','Try Python, JavaScript, SEO, freelancing…':'مثلاً شناخت، موبائل، AI، کلاؤڈ…',
 'COMPETENCY LEVEL':'مہارت کا درجہ','ALL LEVELS':'تمام درجے','BEGINNER':'ابتدائی',
 'INTERMEDIATE':'درمیانی','ADVANCED':'اعلیٰ','EXPERT':'ماہر','CLEAR FILTERS':'فلٹر صاف کریں',
 'YOUR PROGRESS.':'آپ کی پیش رفت۔','YOUR NEXT MOVE.':'آپ کا اگلا قدم۔',
 'Sign in to see your saved learning activity and progress across all tracks.':'اپنی محفوظ تعلیمی سرگرمی اور تمام کورسز کی پیش رفت دیکھنے کے لیے سائن اِن کریں۔',
 'LESSONS COMPLETED':'مکمل اسباق','TRACKS IN PROGRESS':'جاری کورسز',
 'TRACKS COMPLETED':'مکمل کورسز','LESSONS AVAILABLE':'دستیاب اسباق',
 'OVERALL LEARNING COMPLETION':'مجموعی تعلیمی پیش رفت',
 'START WITH':'یہاں سے شروع کریں','THE FUNDAMENTALS.':'بنیادی تصورات۔',
 'TURN KNOWLEDGE INTO METHOD.':'علم کو عملی طریقہ بنائیں۔',
 'DEVELOP PRACTICAL SKILLS IN WEB DEFENCE, INVESTIGATIONS AND PRIVACY-AWARE RESEARCH.':'ویب دفاع، تحقیقات اور رازداری کے خیال کے ساتھ تحقیق کی عملی مہارتیں سیکھیں۔',
 'DESIGN, BUILD AND RESPOND.':'ڈیزائن، تعمیر اور ردِعمل۔','LEAD SECURITY AT SCALE.':'بڑے پیمانے پر سیکیورٹی کی قیادت کریں۔',
 'SPECIALIST KNOWLEDGE.':'خصوصی مہارت۔','MEMBER-VERIFIED ACCESS.':'تصدیق شدہ رکن کی رسائی۔',
 'HOW PREMIUM ACCESS WORKS':'پریمیم رسائی کا طریقہ',
 'Standard members request enrolment, arrange payment separately and wait for verification. Administrator accounts can open every masterclass at no charge.':'عام اراکین داخلے کی درخواست دیتے ہیں، ادائیگی الگ سے طے کرتے ہیں اور تصدیق کا انتظار کرتے ہیں۔ منتظم کا اکاؤنٹ تمام ماسٹرکلاسز تک بلا معاوضہ رسائی رکھتا ہے۔',
 'ASSESSMENT STANDARD:':'جانچ کا معیار:',
 'Every track includes a graded assessment with explanations and a 70% pass mark. Foundation and intermediate tracks have five questions; advanced and expert tracks have eight. Results and lesson progress are saved to your member account. Completion is educational progress, not a professional certification or job guarantee.':'ہر کورس میں وضاحت کے ساتھ جانچ شامل ہے اور کامیابی کے لیے 70٪ نمبر درکار ہیں۔ بنیادی اور درمیانی کورسز میں پانچ، جبکہ اعلیٰ اور ماہر کورسز میں آٹھ سوالات ہیں۔ نتائج اور پیش رفت آپ کے رکن اکاؤنٹ میں محفوظ ہوتی ہے۔ یہ تعلیمی پیش رفت ہے، پیشہ ورانہ سرٹیفکیٹ یا ملازمت کی ضمانت نہیں۔',
 'LEARN IN THE':'سیکھنے کے لیے','RIGHT SEQUENCE.':'درست ترتیب اپنائیں۔',
 'FOUNDATION':'بنیاد','APPLICATION':'ایپلی کیشن سیکیورٹی','OPERATIONS':'سیکیورٹی آپریشنز','ARCHITECTURE':'سیکیورٹی آرکیٹیکچر',
 'ACCOUNT':'اکاؤنٹ','CONNECTING…':'رابطہ قائم ہو رہا ہے…',
 'YOUR ACCOUNT.':'آپ کا اکاؤنٹ۔','JOIN ZERO LABS.':'ZERO LABS میں شامل ہوں۔',
 'Create an account to access your member identity. Use an email address you control.':'اپنی رکن شناخت تک رسائی کے لیے اکاؤنٹ بنائیں۔ اپنا ذاتی ای میل پتہ استعمال کریں۔',
 'DISPLAY NAME (SIGN UP)':'نام (نیا اکاؤنٹ)','Your display name':'آپ کا نام','EMAIL':'ای میل','PASSWORD':'پاس ورڈ',
 'At least 8 characters':'کم از کم 8 حروف','SHOW':'دکھائیں','HIDE':'چھپائیں',
 'SIGN IN':'سائن اِن','CREATE ACCOUNT':'اکاؤنٹ بنائیں','SIGN IN SECURELY':'محفوظ طریقے سے سائن اِن کریں',
 'SIGN OUT':'سائن آؤٹ','CLOSE ×':'بند کریں ×',
 'RESEND CONFIRMATION EMAIL':'تصدیقی ای میل دوبارہ بھیجیں',
 'OPEN SUPABASE AUTH SETTINGS ↗':'اکاؤنٹ سیٹنگز کھولیں ↗',
 'Search ZERO LABS pages and learning tracks':'ZERO LABS کے صفحات اور کورسز تلاش کریں',
 'Search learning, checkup, tools, services…':'کورس، جائزہ، ٹولز یا خدمات تلاش کریں…',
 'Press ESC to close · Ctrl / ⌘ + K to open':'بند کرنے کے لیے ESC · کھولنے کے لیے Ctrl / ⌘ + K',
 'No match found. Try “Linux”, “privacy”, “checkup” or “web security”.':'کچھ نہیں ملا۔ “Linux”، “privacy” یا “web security” تلاش کریں۔',
 'MARK LESSON COMPLETE':'سبق مکمل کریں','MARK AS NOT DONE':'نامکمل نشان زد کریں',
 'Saving your progress securely…':'آپ کی پیش رفت محفوظ کی جا رہی ہے…',
 'Progress could not be saved. Check your connection and try again.':'پیش رفت محفوظ نہیں ہو سکی۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔',
 'SIGN IN TO CONTINUE LEARNING.':'سیکھنا جاری رکھنے کے لیے سائن اِن کریں۔',
 'LEARN WITH AN ACCOUNT.':'اکاؤنٹ کے ساتھ سیکھیں۔',
 'ACCESS IS CHECKED AGAINST YOUR MEMBER SESSION.':'رسائی آپ کے رکن سیشن کی بنیاد پر چیک کی جاتی ہے۔',
 'EXPLORE':'دریافت کریں','DIRECT CONTACT':'براہِ راست رابطہ',
 'Security Checkup':'سیکیورٹی جائزہ','Practice Labs':'عملی لیبز','Research Desk':'تحقیق',
 'Certificate verification':'سرٹیفکیٹ کی تصدیق','About the initiative':'ادارے کے بارے میں',
 'Trust & Privacy':'اعتماد اور رازداری','Contact':'رابطہ','FOUNDED BY':'بانی',
 'EDUCATION · RESEARCH · SECURITY':'تعلیم · تحقیق · سیکیورٹی','BUILT WITH INTENTION.':'سوچ سمجھ کر بنایا گیا۔',
 'THE ZERO APPROACH':'ZERO LABS کا طریقۂ کار','NO SHORTCUTS':'کوئی شارٹ کٹ نہیں','WITH TRUST.':'اعتماد کے ساتھ۔',
 'STRAIGHT':'سیدھے','ANSWERS.':'جوابات۔','YOUR LEARNING':'آپ کی تعلیم','STARTS HERE.':'یہاں سے شروع ہوتی ہے۔',

 'MAKE YOUR':'اپنا سیکیورٹی',
 'BASELINE VISIBLE.':'بنیادی جائزہ دیکھیں۔',
 'A practical personal security checkup. Review eight everyday safeguards, mark what is already in place and leave with a clear next step.':'ذاتی سیکیورٹی کا ایک عملی جائزہ۔ روزمرہ کے آٹھ حفاظتی اقدامات دیکھیں، موجود اقدامات کو نشان زد کریں اور اگلا قدم طے کریں۔',
 'ABOUT 3 MINUTES':'تقریباً 3 منٹ','NO ACCOUNT REQUIRED':'اکاؤنٹ کی ضرورت نہیں',
 'PROGRESS STAYS IN THIS BROWSER':'پیش رفت اسی براؤزر میں محفوظ رہے گی',
 'YOUR PERSONAL CHECKLIST':'آپ کی ذاتی فہرست',
 'SMALL CONTROLS.':'چھوٹے اقدامات۔','STRONGER HABITS.':'زیادہ محفوظ عادات۔',
 'Multi-factor authentication':'کثیر مرحلہ تصدیق',
 'Important accounts such as email, banking and cloud storage use MFA or passkeys.':'ای میل، بینکنگ اور کلاؤڈ جیسے اہم اکاؤنٹس پر MFA یا پاس کیز استعمال کریں۔',
 'Enable MFA on your primary email account first.':'سب سے پہلے اپنے بنیادی ای میل اکاؤنٹ پر MFA فعال کریں۔',
 'Unique passwords':'منفرد پاس ورڈز',
 'You do not reuse passwords between important accounts; a password manager helps.':'اہم اکاؤنٹس کے لیے ایک ہی پاس ورڈ دوبارہ استعمال نہ کریں؛ پاس ورڈ مینیجر مددگار ہے۔',
 'Start with email and financial accounts. Replace reused passwords with unique ones.':'ای میل اور مالی اکاؤنٹس سے آغاز کریں۔ دہرائے گئے پاس ورڈز تبدیل کریں۔',
 'Automatic updates':'خودکار اپ ڈیٹس',
 'Your operating system, browser and everyday apps receive security updates.':'آپ کے آپریٹنگ سسٹم، براؤزر اور روزمرہ ایپس کو سیکیورٹی اپ ڈیٹس ملتی رہیں۔',
 'Turn on automatic updates and restart when updates require it.':'خودکار اپ ڈیٹس فعال کریں اور ضرورت پڑنے پر ڈیوائس دوبارہ شروع کریں۔',
 'Recoverable backups':'قابلِ بحالی بیک اپ',
 'Important files have a separate backup, and you have tested restoring a file.':'اہم فائلوں کا الگ بیک اپ موجود ہو اور فائل بحال کرنے کا تجربہ بھی کیا گیا ہو۔',
 'Create a backup on a separate device or trusted cloud service, then test recovery.':'الگ ڈیوائس یا قابلِ اعتماد کلاؤڈ سروس پر بیک اپ بنائیں اور بحالی کی جانچ کریں۔',
 'Account recovery':'اکاؤنٹ کی بحالی',
 'Recovery email addresses, phone numbers and recovery codes are current and protected.':'بحالی کے ای میل پتے، فون نمبرز اور کوڈز تازہ اور محفوظ ہوں۔',
 'Review recovery settings and store recovery codes securely offline.':'بحالی کی ترتیبات دیکھیں اور کوڈز محفوظ آف لائن جگہ پر رکھیں۔',
 'Device protection':'ڈیوائس کا تحفظ',
 'Your devices use a screen lock, encryption where available and a standard user account for daily work.':'ڈیوائس پر اسکرین لاک، دستیاب ہونے پر انکرپشن اور روزمرہ کام کے لیے عام صارف اکاؤنٹ استعمال کریں۔',
 'Set a strong screen lock and review device encryption settings.':'مضبوط اسکرین لاک لگائیں اور ڈیوائس کی انکرپشن ترتیبات دیکھیں۔',
 'Phishing awareness':'فشنگ سے آگاہی',
 'You check the exact sender and domain, avoid unexpected attachments and never share login codes.':'بھیجنے والے اور ڈومین کی تصدیق کریں، غیر متوقع اٹیچمنٹس سے بچیں اور لاگ اِن کوڈ کبھی شیئر نہ کریں۔',
 'Pause before responding to urgent requests. Open important services from a bookmark.':'فوری درخواست پر عمل کرنے سے پہلے رکیں۔ اہم سروسز ہمیشہ محفوظ بُک مارک سے کھولیں۔',
 'Privacy and app access':'رازداری اور ایپ کی رسائی',
 'You review app permissions and remove browser extensions or apps you no longer need.':'ایپس کی اجازتوں کا جائزہ لیں اور غیر ضروری براؤزر ایکسٹینشنز یا ایپس ہٹا دیں۔',
 'Audit location, camera, microphone and browser-extension permissions.':'لوکیشن، کیمرہ، مائیکروفون اور براؤزر ایکسٹینشنز کی اجازتیں دیکھیں۔',
 'RESET MY CHECKLIST':'میری فہرست ری سیٹ کریں',
 'ZERO SIGNAL / YOUR SUMMARY':'آپ کا خلاصہ',
 'Start by reviewing the safeguards. Mark each item that is already in place.':'حفاظتی اقدامات کا جائزہ لیں اور جو پہلے سے موجود ہیں انہیں نشان زد کریں۔',
 'Your next suggested action will appear here.':'آپ کے لیے اگلا تجویز کردہ قدم یہاں دکھایا جائے گا۔',
 'IMPORTANT:':'اہم:',
 'This is an educational checklist, not a vulnerability scan, professional audit, risk score, certification or guarantee of security. A checked item means you marked a control as present; it has not been independently verified.':'یہ تعلیمی چیک لسٹ ہے، کمزوریوں کا اسکین، پیشہ ورانہ آڈٹ، رسک اسکور یا سیکیورٹی کی ضمانت نہیں۔ نشان لگانے کا مطلب صرف یہ ہے کہ آپ نے اس اقدام کو موجود قرار دیا؛ اس کی آزادانہ تصدیق نہیں ہوئی۔',
 'The practice floor / safe simulations':'عملی مشقیں / محفوظ سیمولیشنز',
 'LEARN TO':'سیکھیں کہ',
 'MAKE THE CALL.':'درست فیصلہ کیسے کریں۔',
 'Short decision exercises built around everyday defensive situations. These browser-only simulations do not connect to websites, networks, devices or accounts.':'روزمرہ دفاعی صورتحال پر مختصر فیصلہ سازی کی مشقیں۔ یہ براؤزر میں چلتی ہیں اور کسی ویب سائٹ، نیٹ ورک، ڈیوائس یا اکاؤنٹ سے رابطہ نہیں کرتیں۔',
 'LOCAL INTERACTIONS ONLY':'صرف مقامی سرگرمیاں',
 'NO SCANNING OR TARGET INPUT':'کوئی اسکیننگ یا ٹارگٹ ان پٹ نہیں',
 'LEARN THE REASON, NOT JUST THE ANSWER':'صرف جواب نہیں، وجہ بھی سمجھیں',
 'SCENARIO SERIES / 04 EXERCISES':'صورتحال کی مشقیں / 4 سرگرمیاں',
 'PRACTICE GOOD':'اچھے فیصلے کی',
 'JUDGEMENT.':'مشق کریں۔',
 'Choose an answer to each scenario. The explanation appears immediately so you can understand the principle behind the decision.':'ہر صورتحال کے لیے ایک جواب منتخب کریں۔ وضاحت فوراً ظاہر ہوگی تاکہ فیصلے کے پیچھے اصول سمجھ سکیں۔',
 'The urgent message':'فوری پیغام',
 'A message says your account will be closed in ten minutes and asks you to open an unfamiliar link. What is the safest first move?':'ایک پیغام کہتا ہے کہ دس منٹ میں اکاؤنٹ بند ہو جائے گا اور ایک نامعلوم لنک کھولنے کو کہتا ہے۔ محفوظ ترین پہلا قدم کیا ہے؟',
 'Open it quickly before the deadline':'آخری وقت سے پہلے فوراً لنک کھولیں',
 'Visit the service using a known bookmark and check alerts there':'محفوظ بُک مارک سے سروس کھولیں اور وہاں الرٹس دیکھیں',
 'Reply with your login code':'اپنا لاگ اِن کوڈ جواب میں بھیجیں',
 'The missing permission check':'اجازت کی جانچ موجود نہیں',
 'A web app hides the administrator button from ordinary users, but the server accepts the same request from anyone. What is missing?':'ویب ایپ عام صارفین سے ایڈمن بٹن چھپا دیتی ہے، لیکن سرور وہی درخواست ہر شخص سے قبول کرتا ہے۔ کس چیز کی کمی ہے؟',
 'Server-side authorization':'سرور کی جانب سے اجازت کی جانچ',
 'A darker button style':'بٹن کا گہرا رنگ',
 'A longer page title':'صفحے کا لمبا عنوان',
 'A suspicious sign-in':'مشکوک سائن اِن',
 'You see an unfamiliar sign-in alert for your own account. Which response is most sensible?':'آپ کو اپنے اکاؤنٹ کے لیے نامعلوم سائن اِن الرٹ ملتا ہے۔ سب سے مناسب ردِعمل کیا ہے؟',
 'Delete the alert':'الرٹ حذف کر دیں',
 'Use a trusted device to secure the account and review active sessions':'قابلِ اعتماد ڈیوائس سے اکاؤنٹ محفوظ کریں اور فعال سیشن دیکھیں',
 'Post the alert publicly with account details':'اکاؤنٹ کی تفصیلات سمیت الرٹ عوامی طور پر پوسٹ کریں',
 'The unknown USB drive':'نامعلوم USB ڈرائیو',
 'You are asked to inspect a device you do not own and have no written authorization for. What should you do?':'آپ سے ایسی ڈیوائس کی جانچ کا کہا جاتا ہے جو آپ کی ملکیت نہیں اور جس کی تحریری اجازت بھی نہیں۔ آپ کو کیا کرنا چاہیے؟',
 'Plug it in immediately':'فوراً ڈیوائس لگا دیں',
 'Copy everything before asking':'پوچھنے سے پہلے تمام ڈیٹا نقل کریں',
 'Pause and obtain authority and scope first':'رکیں اور پہلے اجازت اور دائرۂ کار حاصل کریں',
 'Use deliberately vulnerable training applications and systems you own or are explicitly authorized to test for any hands-on technical work. These scenarios are not a substitute for a supervised lab environment.':'عملی تکنیکی کام کے لیے صرف اپنی ملکیت یا واضح اجازت والے تربیتی نظام استعمال کریں۔ یہ مشقیں زیرِ نگرانی لیب کا متبادل نہیں ہیں۔',
 'THE TOOLBENCH / BROWSER-BASED UTILITIES':'ٹول بینچ / براؤزر میں چلنے والے ٹولز',
 'SMALL TOOLS.':'چھوٹے ٹولز۔','USEFUL SIGNAL.':'کارآمد معلومات۔',
 'A compact set of utilities for learning how web addresses and cryptographic file-integrity checks work. Your input is processed in this browser only.':'ویب ایڈریس اور فائل کی سالمیت کی کرپٹوگرافک جانچ سمجھنے کے لیے مختصر ٹولز۔ آپ کا ان پٹ صرف اسی براؤزر میں پراسیس ہوتا ہے۔',
 'NO SERVER SUBMISSION':'سرور پر ڈیٹا نہیں بھیجا جاتا','NO LIVE TARGET SCANNING':'کسی حقیقی ٹارگٹ کی اسکیننگ نہیں',
 'TOOL 01 / URL ANATOMY':'ٹول 01 / URL کی ساخت','Read a web address.':'ویب ایڈریس کی ساخت دیکھیں۔',
 'Break a sample HTTP or HTTPS URL into its parts. This tool does not visit the address or decide whether a site is trustworthy.':'نمونہ HTTP یا HTTPS URL کو اس کے حصوں میں تقسیم کریں۔ یہ ٹول ایڈریس کھولتا نہیں اور ویب سائٹ کے قابلِ اعتماد ہونے کا فیصلہ نہیں کرتا۔',
 'SAMPLE URL':'نمونہ URL','ANALYZE URL ↗':'URL کا تجزیہ کریں ↗',
 'URL components will appear here.':'URL کے حصے یہاں دکھائی دیں گے۔',
 'TOOL 02 / SHA-256':'ٹول 02 / SHA-256','Verify sample text.':'نمونہ متن کی تصدیق کریں۔',
 'Generate a SHA-256 digest for harmless sample text to understand integrity checks. Do not enter passwords, secrets or private information. Hashing is not password protection.':'فائل کی سالمیت کی جانچ سمجھنے کے لیے محفوظ نمونہ متن کا SHA-256 ہیش بنائیں۔ پاس ورڈ، راز یا نجی معلومات درج نہ کریں۔ ہیش بنانا پاس ورڈ کا تحفظ نہیں ہے۔',
 'SAMPLE TEXT':'نمونہ متن','Type a harmless sample sentence…':'کوئی غیر حساس نمونہ جملہ لکھیں…',
 'GENERATE SHA-256 ↗':'SHA-256 بنائیں ↗',
 'Digest will appear here when supported by your browser.':'براؤزر کی معاونت ہونے پر ہیش یہاں دکھائی دے گا۔',
 'COPY DIGEST':'ہیش کاپی کریں',
 'REFERENCE / SECURITY HEADERS':'حوالہ / سیکیورٹی ہیڈرز',
 'Browser defence, explained.':'براؤزر کے دفاع کی وضاحت۔',
 'Restricts which sources a page may load and execute.':'محدود کرتا ہے کہ صفحہ کن ذرائع سے مواد لوڈ اور چلا سکتا ہے۔',
 'Signals browsers to use HTTPS for a site for a defined period.':'براؤزر کو مقررہ مدت تک ویب سائٹ کے لیے HTTPS استعمال کرنے کی ہدایت دیتا ہے۔',
 'Helps prevent browsers from interpreting a response as a different content type.':'براؤزر کو جواب کو کسی دوسرے مواد کی قسم سمجھنے سے روکنے میں مدد دیتا ہے۔',
 'Controls how much referrer information is shared with other sites.':'یہ طے کرتا ہے کہ دوسری ویب سائٹس کے ساتھ کتنی ریفرر معلومات شیئر ہوں۔',
 'Before you investigate.':'تحقیق سے پہلے۔',
 'Confirm system ownership or written authorization, define targets and exclusions, agree on timing and emergency contacts, identify data-handling limits, and document the reporting path.':'سسٹم کی ملکیت یا تحریری اجازت کی تصدیق کریں، ٹارگٹس اور خارج شدہ حدود طے کریں، وقت اور ہنگامی رابطے منظور کریں، ڈیٹا کی حدود طے کریں اور رپورٹنگ کا طریقہ درج کریں۔',
 'READ THE ZERO LABS TRUST POLICY ↗':'ZERO LABS کی اعتماد پالیسی پڑھیں ↗',
 'THE RESEARCH DESK / FIELD NOTES':'تحقیق ڈیسک / فیلڈ نوٹس',
 'CURIOSITY WITH':'تجسس کے ساتھ',
 'RESPONSIBILITY.':'ذمہ داری بھی۔',
 'Short defensive explainers and research notes designed to make security concepts easier to understand and apply.':'مختصر دفاعی وضاحتیں اور تحقیقی نوٹس، جو سیکیورٹی کے تصورات کو سمجھنے اور لاگو کرنے میں مدد دیتے ہیں۔',
 'PRACTICAL DEFENCE':'عملی دفاع','PLAIN-LANGUAGE NOTES':'سادہ زبان میں نوٹس',
 'NO HYPE · NO UNSUPPORTED CLAIMS':'بے بنیاد دعوے نہیں',
 'FIELD NOTES / ZERO LABS JOURNAL':'فیلڈ نوٹس / ZERO LABS جرنل',
 'IDEAS INTO':'خیالات کو',
 'UNDERSTANDING.':'سمجھ میں بدلیں۔',
 'A growing reference library. Each note is educational and should be adapted to the system, threat model and applicable policy in question.':'حوالہ جاتی مواد کا بڑھتا ہوا ذخیرہ۔ ہر نوٹ تعلیمی ہے اور اسے متعلقہ سسٹم، خطرات اور پالیسی کے مطابق ڈھالنا چاہیے۔',
 'Why email is a high-value account':'ای میل اکاؤنٹ اتنا اہم کیوں ہے؟',
 'A practical introduction to secure headers':'محفوظ ہیڈرز کا عملی تعارف',
 'Backups are only useful when restores work':'بیک اپ تبھی مفید ہیں جب بحالی ممکن ہو',
 'Public information still deserves careful handling':'عوامی معلومات کو بھی احتیاط سے سنبھالیں',
 'Treat every input as untrusted':'ہر ان پٹ کو غیر معتبر سمجھیں',
 'EVIDENCE OVER':'شواہد کو',
 'ASSUMPTION.':'اندازوں پر ترجیح دیں۔',
 'Good research states what was observed, where it came from, what remains unknown and how confident the conclusion should be.':'اچھی تحقیق واضح کرتی ہے کہ کیا دیکھا گیا، ماخذ کیا ہے، کیا نامعلوم ہے اور نتیجے پر کتنا اعتماد کیا جا سکتا ہے۔',
 'SERVICES / PROFESSIONAL ENQUIRIES':'خدمات / پیشہ ورانہ رابطہ',
 'CLARITY BEFORE':'وضاحت پہلے،',
 'COMPLEXITY.':'پیچیدگی بعد میں۔',
 'Security support should begin with the business problem, ownership and boundaries — not a list of tools. Explore the types of work ZERO LABS is open to discussing.':'سیکیورٹی تعاون کا آغاز کاروباری مسئلے، ملکیت اور حدود سے ہونا چاہیے، ٹولز کی فہرست سے نہیں۔ ان کاموں کو دیکھیں جن پر ZERO LABS گفتگو کے لیے تیار ہے۔',
 'EVERY ENGAGEMENT REQUIRES':'ہر کام کے لیے ضروری ہے',
 'WRITTEN AUTHORIZATION':'تحریری اجازت','SCOPE · TIMING · DELIVERABLES':'دائرۂ کار · وقت · نتائج',
 'CAPABILITY AREAS / 06':'مہارت کے شعبے / 06',
 'DEFINE THE':'درست جائزے کا',
 'RIGHT REVIEW.':'انتخاب کریں۔',
 'An initial conversation establishes whether the request is appropriate, authorized and within available capability. No service is implied to be active until agreed in writing.':'ابتدائی گفتگو سے طے ہوتا ہے کہ درخواست مناسب، مجاز اور دستیاب صلاحیت کے اندر ہے یا نہیں۔ تحریری معاہدے سے پہلے کوئی خدمت شروع نہیں سمجھی جائے گی۔',
 'APPLICATION SECURITY REVIEW':'ایپلیکیشن سیکیورٹی کا جائزہ',
 'AUTHORIZED SECURITY TESTING':'مجاز سیکیورٹی ٹیسٹنگ',
 'NETWORK SECURITY REVIEW':'نیٹ ورک سیکیورٹی کا جائزہ',
 'DIGITAL EXPOSURE REVIEW':'ڈیجیٹل نمائش کا جائزہ',
 'SECURITY POSTURE REVIEW':'سیکیورٹی پوزیشن کا جائزہ',
 'SECURITY AWARENESS & EDUCATION':'سیکیورٹی آگاہی اور تعلیم',
 'HOW WE START':'ہم کیسے آغاز کرتے ہیں',
 'A RESPONSIBLE':'ذمہ دارانہ',
 'PROCESS.':'طریقۂ کار۔',
 'A clear process protects the system owner, the people whose data may be involved and the quality of the final recommendations.':'واضح طریقۂ کار سسٹم کے مالک، ممکنہ طور پر متاثرہ افراد کے ڈیٹا اور حتمی تجاویز کے معیار کا تحفظ کرتا ہے۔',
 'Context and ownership':'پس منظر اور ملکیت','Written scope and rules':'تحریری دائرۂ کار اور اصول',
 'Assessment and evidence':'جائزہ اور شواہد','Clear reporting':'واضح رپورٹنگ',
 'DISCUSS A PROJECT ↗':'پروجیکٹ پر گفتگو کریں ↗',
 'ABOUT ZERO LABS / INDEPENDENT BY DESIGN':'ZERO LABS کے بارے میں / ایک آزاد منصوبہ',
 'ZERO IS A':'ZERO ایک',
 'STARTING POINT.':'نقطۂ آغاز ہے۔',
 'ZERO LABS is an independent cybersecurity education and research initiative founded by M. Yousaf Zia. Its purpose is to make security more understandable, practical and responsible.':'ZERO LABS سائبر سیکیورٹی کی تعلیم اور تحقیق کا ایک آزاد منصوبہ ہے جسے M. Yousaf Zia نے قائم کیا۔ مقصد سیکیورٹی کو زیادہ قابلِ فہم، عملی اور ذمہ دارانہ بنانا ہے۔',
 'THE IDEA':'بنیادی خیال','MAKE SECURITY':'سیکیورٹی کو',
 'MORE HUMAN.':'انسانی فہم کے قریب لائیں۔',
 'Cybersecurity can feel inaccessible when it is presented only through jargon, tools and fear. ZERO LABS takes a different route: clear explanations, safe practice and decisions grounded in context.':'جب سائبر سیکیورٹی صرف مشکل اصطلاحات، ٹولز اور خوف کے ذریعے پیش کی جائے تو یہ ناقابلِ فہم لگ سکتی ہے۔ ZERO LABS واضح وضاحت، محفوظ مشق اور حالات کے مطابق فیصلوں کا راستہ اپناتا ہے۔',
 'Clarity over complexity.':'پیچیدگی کے بجائے وضاحت۔',
 'Permission before testing.':'ٹیسٹنگ سے پہلے اجازت۔',
 'Evidence over hype.':'شور کے بجائے شواہد۔',
 'Progress from zero.':'صفر سے مسلسل پیش رفت۔',
 'FOUNDER':'بانی','BUILT WITH':'سوچ سمجھ کر',
 'INTENTION.':'تعمیر کیا گیا۔',
 'TRUST & TRANSPARENCY / THE ZERO STANDARD':'اعتماد اور شفافیت / ZERO معیار',
 'SECURITY STARTS':'سیکیورٹی کا آغاز',
 'WITH TRUST.':'اعتماد سے ہوتا ہے۔',
 'Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.':'واضح عملی حدود، رازداری کا خیال رکھنے والی خصوصیات اور صلاحیتوں کے سچے بیانات اس پلیٹ فارم کا حصہ ہیں، باریک حروف میں چھپی شرطیں نہیں۔',
 'PRIVACY FIRST':'رازداری مقدم','AUTHORIZED WORK ONLY':'صرف مجاز کام',
 'TRANSPARENT LIMITATIONS':'واضح حدود','OUR OPERATING STANDARD':'ہمارا عملی معیار',
 'Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.':'جانیں کہ ZERO LABS اجازت، صارف کی رازداری، براؤزر میں چلنے والی خصوصیات اور ذمہ دارانہ کمزوری کی اطلاع کو کیسے سنبھالتا ہے۔',
 'Authorization':'اجازت','Privacy and minimization':'رازداری اور کم سے کم ڈیٹا',
 'Responsible disclosure':'ذمہ دارانہ اطلاع','Website operation':'ویب سائٹ کا طریقۂ کار',
 'Local and account data':'مقامی اور اکاؤنٹ کا ڈیٹا','Limitations':'حدود',
 'QUESTIONS WE GET':'اکثر پوچھے جانے والے سوالات','STRAIGHT':'سیدھے','ANSWERS.':'جوابات۔',
 'Does ZERO LABS scan websites or networks through this site?':'کیا ZERO LABS اس ویب سائٹ کے ذریعے ویب سائٹس یا نیٹ ورکس اسکین کرتا ہے؟',
 'What happens to my checkup and Academy progress?':'میرے جائزے اور اکیڈمی کی پیش رفت کا کیا ہوتا ہے؟',
 'Do I need an account for Academy lessons?':'کیا اکیڈمی کے اسباق کے لیے اکاؤنٹ ضروری ہے؟',
 'How do I request a security assessment?':'سیکیورٹی جائزے کی درخواست کیسے دوں؟',
 'CONTACT / START WITH A CLEAR QUESTION':'رابطہ / ایک واضح سوال سے آغاز کریں',
 'LET’S TALK':'آئیے بات کریں','ABOUT SECURITY.':'سیکیورٹی کے بارے میں۔',
 'For learning enquiries, research discussions or a possible authorized security review, send a short brief. Please do not include credentials or sensitive personal information.':'تعلیمی سوالات، تحقیقی گفتگو یا مجاز سیکیورٹی جائزے کے لیے مختصر تفصیل بھیجیں۔ پاس ورڈ یا حساس ذاتی معلومات شامل نہ کریں۔',
 'GENERAL ENQUIRIES':'عام رابطہ','FOUNDER / DIRECT':'بانی سے براہِ راست',
 'WHATSAPP':'واٹس ایپ','PROJECT BRIEF / EMAIL DRAFT':'پروجیکٹ کی تفصیل / ای میل مسودہ',
 'WHAT ARE YOU':'آپ کس کام پر','WORKING ON?':'کام کر رہے ہیں؟',
 'This form prepares an email in your email application. It does not submit or store your message on this website.':'یہ فارم آپ کی ای میل ایپ میں پیغام تیار کرتا ہے۔ ویب سائٹ پر پیغام جمع یا محفوظ نہیں ہوتا۔',
 'YOUR NAME / ORGANIZATION':'آپ کا نام / ادارہ','Name or organization':'نام یا ادارہ',
 'ENQUIRY TYPE':'رابطے کی قسم','General enquiry':'عام سوال',
 'Cybersecurity learning':'سائبر سیکیورٹی کی تعلیم','Authorized security review':'مجاز سیکیورٹی جائزہ',
 'Research discussion':'تحقیقی گفتگو','Responsible disclosure':'ذمہ دارانہ اطلاع',
 'SUBJECT':'موضوع','A short subject':'مختصر موضوع','BRIEF DESCRIPTION':'مختصر تفصیل',
 'Describe your goal, ownership context and what kind of help you are seeking. Do not include passwords or private data.':'اپنا مقصد، ملکیت کا پس منظر اور مطلوبہ مدد بیان کریں۔ پاس ورڈ یا نجی ڈیٹا شامل نہ کریں۔',
 'By continuing, your email application will open with the details you entered. Review the draft before sending.':'جاری رکھنے پر درج کردہ تفصیلات کے ساتھ آپ کی ای میل ایپ کھلے گی۔ بھیجنے سے پہلے مسودہ دیکھ لیں۔',
 'PREPARE EMAIL ↗':'ای میل تیار کریں ↗','Choose your channel.':'رابطے کا ذریعہ منتخب کریں۔',
 'For the quickest route, use the direct contact options below. Keep the first message brief and avoid sensitive information.':'فوری رابطے کے لیے نیچے دیے گئے ذرائع استعمال کریں۔ پہلا پیغام مختصر رکھیں اور حساس معلومات سے گریز کریں۔',
 'CONTACT ZERO LABS ↗':'ZERO LABS سے رابطہ کریں ↗',
 'ZERO LABS / CREDENTIAL VERIFICATION':'ZERO LABS / سند کی تصدیق',
 'VERIFY A COURSE':'کورس کی',
 'COMPLETION RECORD.':'تکمیل کی تصدیق کریں۔',
 'Enter the verification code printed on a ZERO LABS course-completion record. Only records issued by the Academy after verified lesson completion and a passing assessment can be confirmed.':'ZERO LABS کورس کی تکمیل کے ریکارڈ پر درج تصدیقی کوڈ لکھیں۔ صرف اکیڈمی کے جاری کردہ اور جانچ میں کامیاب ہونے والے ریکارڈ کی تصدیق ممکن ہے۔',
 'PUBLIC LOOKUP':'عوامی تصدیق','NO MEMBER EMAILS OR IDS DISPLAYED':'رکن کا ای میل یا شناختی نمبر ظاہر نہیں ہوگا',
 'RECORD VALIDATION / PUBLIC CHECK':'ریکارڈ کی جانچ / عوامی تصدیق',
 'VERIFICATION CODE':'تصدیقی کوڈ','VERIFY RECORD ↗':'ریکارڈ کی تصدیق کریں ↗',
 'Enter a code to verify a course-completion record.':'کورس کی تکمیل کی تصدیق کے لیے کوڈ درج کریں۔',
 'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':'آپ کی داخلے کی درخواست زیرِ کارروائی ہے۔ ادائیگی کی تصدیق تک رسائی بند رہے گی۔',
 'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.':'یہ ماسٹرکلاس بند ہے۔ اسباق اور جانچ تک رسائی سے پہلے خریداری کی تصدیق ضروری ہے۔',
 'PROTECTED LESSONS':'محفوظ اسباق','APPLIED LAB BRIEFS':'عملی لیب مشقیں',
 'GRADED QUESTIONS':'جانچ کے سوالات','PASS MARK':'کامیابی کا معیار',
 'REQUEST PURCHASE DETAILS ↗':'خریداری کی تفصیل طلب کریں ↗',
 'CONTACT ENROLMENT TEAM':'داخلہ ٹیم سے رابطہ کریں',
 '← BACK TO THE ACADEMY':'← اکیڈمی پر واپس جائیں',
 'LESSON BOOKMARKED':'سبق بک مارک ہو گیا','BOOKMARK REMOVED':'بک مارک ہٹا دیا گیا',
 '☆ BOOKMARK LESSON':'☆ سبق بک مارک کریں','★ BOOKMARKED':'★ بک مارک ہو گیا',
 'Your note was not saved. Check the connection and retry.':'آپ کا نوٹ محفوظ نہیں ہوا۔ رابطہ چیک کر کے دوبارہ کوشش کریں۔',
 'PRIVATE NOTE SAVED':'نجی نوٹ محفوظ ہو گیا','EMPTY NOTE REMOVED':'خالی نوٹ ہٹا دیا گیا',
 'Notes must be 5,000 characters or fewer.':'نوٹ 5,000 حروف سے زیادہ نہیں ہو سکتا۔',
 'APPLIED PRACTICE':'عملی مشق','OPEN LESSON':'سبق کھولیں','DONE':'مکمل'

});

const ZL_LANGUAGE_TRANSLATIONS=Object.freeze({"zh-CN":{"HOME":"首页","ACADEMY":"学院","CHECKUP":"安全检查","LABS":"实践实验室","TOOLS":"工具","RESEARCH":"研究","SERVICES":"服务","ABOUT":"关于","SEARCH ⌕":"搜索 ⌕","SEARCH":"搜索","LET’S TALK ↗":"联系我们 ↗","MENU +":"菜单 +","CLOSE −":"关闭 −","SKIP TO CONTENT":"跳转到正文","LANGUAGE":"语言","Choose language":"选择语言","Back to top":"返回顶部","↑ TOP":"↑ 顶部","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"系统化思考，有意识地防御。","SCROLL TO EXPLORE ↓":"向下滚动以探索 ↓","EXPLORE THE ACADEMY ↗":"探索学院 ↗","RUN A SECURITY CHECKUP":"开始安全检查","LESS NOISE.":"减少噪声。","MORE SIGNAL.":"提升信号。","Build real understanding.":"建立真正的理解。","Learn by doing — safely.":"在安全环境中实践学习。","See what to strengthen.":"了解需要加强的方面。","EXPLORE ACADEMY ↗":"探索学院 ↗","ENTER THE LABS ↗":"进入实践实验室 ↗","START YOUR CHECKUP ↗":"开始安全检查 ↗","THE ACADEMY / MEMBER LEARNING":"学院 / 会员学习","BUILD YOUR":"构建你的","SECURITY THINKING.":"安全思维。","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"涵盖九大学术部门的 195 门跨学科学习课程，包括编程、网络安全、人工智能、云计算、数字营销、商业运营和设计。会员账户可访问受保护课程、评分测验，并跨设备同步学习进度。","195 LEARNING TRACKS":"195 门学习课程","4 COMPETENCY LEVELS":"4 个能力等级","9 ACADEMIC DEPARTMENTS":"9 个学术部门","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195 门课程 · 9 个部门 · 1,412 节课","MEMBER ACCESS REQUIRED":"需要会员访问权限","ACADEMY / COURSE FINDER":"学院 / 课程查找","FIND YOUR":"找到你的","NEXT DISCIPLINE.":"下一个学习领域。","SEARCH THE CATALOGUE":"搜索课程目录","COMPETENCY LEVEL":"能力等级","ALL LEVELS":"所有等级","BEGINNER":"初级","INTERMEDIATE":"中级","ADVANCED":"高级","EXPERT":"专家","CLEAR FILTERS":"清除筛选","YOUR PROGRESS.":"你的学习进度。","YOUR NEXT MOVE.":"你的下一步。","LESSONS COMPLETED":"已完成课程","TRACKS IN PROGRESS":"进行中的课程","TRACKS COMPLETED":"已完成课程","LESSONS AVAILABLE":"可用课程","OVERALL LEARNING COMPLETION":"总体学习完成度","HOW PREMIUM ACCESS WORKS":"高级课程访问方式","ASSESSMENT STANDARD:":"测评标准：","FOUNDATION":"基础","APPLICATION":"应用","OPERATIONS":"运营","ARCHITECTURE":"架构","ACCOUNT":"账户","YOUR ACCOUNT.":"你的账户。","JOIN ZERO LABS.":"加入 ZERO LABS。","EMAIL":"电子邮件","PASSWORD":"密码","SIGN IN":"登录","CREATE ACCOUNT":"创建账户","SIGN OUT":"退出登录","CLOSE ×":"关闭 ×","SHOW":"显示","HIDE":"隐藏","MARK LESSON COMPLETE":"标记课程完成","MARK AS NOT DONE":"标记为未完成","OPEN LESSON":"打开课程","DONE":"完成","SAVE PRIVATE NOTE":"保存私人笔记","☆ BOOKMARK LESSON":"☆ 收藏课程","★ BOOKMARKED":"★ 已收藏","Search ZERO LABS pages and learning tracks":"搜索 ZERO LABS 页面和学习课程","Search learning, checkup, tools, services…":"搜索课程、检查、工具或服务…","Press ESC to close · Ctrl / ⌘ + K to open":"按 ESC 关闭 · 按 Ctrl / ⌘ + K 打开","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"未找到结果。试试“Linux”“隐私”“安全检查”或“Web 安全”。","SMALL CONTROLS.":"小小的防护措施。","YOUR PERSONAL CHECKLIST":"你的个人检查清单","RESET MY CHECKLIST":"重置我的检查清单","IMPORTANT:":"重要提示：","THE TOOLBENCH / BROWSER-BASED UTILITIES":"工具台 / 浏览器实用工具","SMALL TOOLS.":"实用小工具。","THE RESEARCH DESK / FIELD NOTES":"研究中心 / 研究札记","CURIOSITY WITH":"保持好奇，","RESPONSIBILITY.":"承担责任。","SERVICES / PROFESSIONAL ENQUIRIES":"服务 / 专业咨询","CLARITY BEFORE":"先明确问题，","COMPLEXITY.":"再处理复杂性。","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"关于 ZERO LABS / 独立设计","TRUST & TRANSPARENCY / THE ZERO STANDARD":"信任与透明 / ZERO 标准","SECURITY STARTS":"安全始于","WITH TRUST.":"信任。","CONTACT / START WITH A CLEAR QUESTION":"联系 / 从清晰的问题开始","LET’S TALK":"联系我们","PREPARE EMAIL ↗":"准备电子邮件 ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"界面翻译覆盖导航和常用页面文字；专业课程内容可能仍以英文提供。"},"ja":{"HOME":"ホーム","ACADEMY":"アカデミー","CHECKUP":"セキュリティチェック","LABS":"実践ラボ","TOOLS":"ツール","RESEARCH":"リサーチ","SERVICES":"サービス","ABOUT":"概要","SEARCH ⌕":"検索 ⌕","SEARCH":"検索","LET’S TALK ↗":"お問い合わせ ↗","MENU +":"メニュー +","CLOSE −":"閉じる −","SKIP TO CONTENT":"本文へスキップ","LANGUAGE":"言語","Choose language":"言語を選択","Back to top":"ページ上部へ","↑ TOP":"↑ トップ","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"システムで考え、意図を持って守る。","SCROLL TO EXPLORE ↓":"スクロールして詳細を見る ↓","EXPLORE THE ACADEMY ↗":"アカデミーを見る ↗","RUN A SECURITY CHECKUP":"セキュリティチェックを始める","LESS NOISE.":"ノイズを減らす。","MORE SIGNAL.":"重要な情報を増やす。","Build real understanding.":"本質的な理解を築く。","Learn by doing — safely.":"安全な環境で実践的に学ぶ。","See what to strengthen.":"強化すべき点を確認する。","EXPLORE ACADEMY ↗":"アカデミーを見る ↗","ENTER THE LABS ↗":"実践ラボへ ↗","START YOUR CHECKUP ↗":"チェックを始める ↗","THE ACADEMY / MEMBER LEARNING":"アカデミー / メンバー学習","BUILD YOUR":"育てる","SECURITY THINKING.":"セキュリティ思考。","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"プログラミング、サイバーセキュリティ、AI、クラウド、デジタルマーケティング、業務運営、デザインを含む、9つの学術部門にわたる195講座の横断的なカリキュラムです。メンバーアカウントでは保護されたレッスン、採点付き評価、デバイス間の学習進捗同期を利用できます。","195 LEARNING TRACKS":"195の学習コース","4 COMPETENCY LEVELS":"4つの習熟レベル","9 ACADEMIC DEPARTMENTS":"9つの学術部門","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195講座 · 9部門 · 1,412レッスン","MEMBER ACCESS REQUIRED":"メンバーアクセスが必要です","ACADEMY / COURSE FINDER":"アカデミー / コース検索","FIND YOUR":"見つけよう","NEXT DISCIPLINE.":"次の学習分野。","SEARCH THE CATALOGUE":"コース一覧を検索","COMPETENCY LEVEL":"習熟レベル","ALL LEVELS":"すべてのレベル","BEGINNER":"初級","INTERMEDIATE":"中級","ADVANCED":"上級","EXPERT":"エキスパート","CLEAR FILTERS":"フィルターをクリア","YOUR PROGRESS.":"学習の進捗。","YOUR NEXT MOVE.":"次のステップ。","LESSONS COMPLETED":"完了したレッスン","TRACKS IN PROGRESS":"進行中のコース","TRACKS COMPLETED":"完了したコース","LESSONS AVAILABLE":"利用可能なレッスン","OVERALL LEARNING COMPLETION":"学習全体の達成率","HOW PREMIUM ACCESS WORKS":"プレミアムアクセスの仕組み","ASSESSMENT STANDARD:":"評価基準：","FOUNDATION":"基礎","APPLICATION":"応用","OPERATIONS":"運用","ARCHITECTURE":"アーキテクチャ","ACCOUNT":"アカウント","YOUR ACCOUNT.":"あなたのアカウント。","JOIN ZERO LABS.":"ZERO LABSに参加する。","EMAIL":"メールアドレス","PASSWORD":"パスワード","SIGN IN":"ログイン","CREATE ACCOUNT":"アカウントを作成","SIGN OUT":"ログアウト","CLOSE ×":"閉じる ×","SHOW":"表示","HIDE":"非表示","MARK LESSON COMPLETE":"レッスンを完了にする","MARK AS NOT DONE":"未完了に戻す","OPEN LESSON":"レッスンを開く","DONE":"完了","SAVE PRIVATE NOTE":"個人メモを保存","☆ BOOKMARK LESSON":"☆ レッスンをブックマーク","★ BOOKMARKED":"★ ブックマーク済み","Search ZERO LABS pages and learning tracks":"ZERO LABSのページと学習コースを検索","Search learning, checkup, tools, services…":"学習、チェック、ツール、サービスを検索…","Press ESC to close · Ctrl / ⌘ + K to open":"ESCで閉じる · Ctrl / ⌘ + Kで開く","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"一致する項目がありません。「Linux」「privacy」「checkup」「web security」をお試しください。","SMALL CONTROLS.":"小さな対策。","YOUR PERSONAL CHECKLIST":"あなたの個人チェックリスト","RESET MY CHECKLIST":"チェックリストをリセット","IMPORTANT:":"重要：","THE TOOLBENCH / BROWSER-BASED UTILITIES":"ツールベンチ / ブラウザー内ユーティリティ","SMALL TOOLS.":"小さなツール。","THE RESEARCH DESK / FIELD NOTES":"リサーチデスク / フィールドノート","CURIOSITY WITH":"好奇心と","RESPONSIBILITY.":"責任を。","SERVICES / PROFESSIONAL ENQUIRIES":"サービス / 専門的なお問い合わせ","CLARITY BEFORE":"複雑さの前に","COMPLEXITY.":"明確さを。","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"ZERO LABSについて / 独立した設計","TRUST & TRANSPARENCY / THE ZERO STANDARD":"信頼と透明性 / ZERO基準","SECURITY STARTS":"セキュリティは","WITH TRUST.":"信頼から始まる。","CONTACT / START WITH A CLEAR QUESTION":"お問い合わせ / 明確な質問から始める","LET’S TALK":"お問い合わせ","PREPARE EMAIL ↗":"メールを作成 ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"翻訳はナビゲーションと一般的なページ文言を対象としています。専門コースのレッスンは英語の場合があります。"},"ar":{"HOME":"الرئيسية","ACADEMY":"الأكاديمية","CHECKUP":"فحص الأمان","LABS":"المختبرات العملية","TOOLS":"الأدوات","RESEARCH":"الأبحاث","SERVICES":"الخدمات","ABOUT":"من نحن","SEARCH ⌕":"بحث ⌕","SEARCH":"بحث","LET’S TALK ↗":"تواصل معنا ↗","MENU +":"القائمة +","CLOSE −":"إغلاق −","SKIP TO CONTENT":"انتقل إلى المحتوى","LANGUAGE":"اللغة","Choose language":"اختر اللغة","Back to top":"العودة إلى الأعلى","↑ TOP":"↑ الأعلى","THINK IN SYSTEMS. DEFEND WITH INTENTION.":"فكّر بمنهجية، واحمِ بوعي.","SCROLL TO EXPLORE ↓":"مرّر لاستكشاف المزيد ↓","EXPLORE THE ACADEMY ↗":"استكشف الأكاديمية ↗","RUN A SECURITY CHECKUP":"ابدأ فحص الأمان","LESS NOISE.":"ضوضاء أقل.","MORE SIGNAL.":"معلومات أوضح.","Build real understanding.":"ابنِ فهماً حقيقياً.","Learn by doing — safely.":"تعلّم بالتطبيق في بيئة آمنة.","See what to strengthen.":"اكتشف ما يحتاج إلى تعزيز.","EXPLORE ACADEMY ↗":"استكشف الأكاديمية ↗","ENTER THE LABS ↗":"ادخل المختبرات ↗","START YOUR CHECKUP ↗":"ابدأ الفحص ↗","THE ACADEMY / MEMBER LEARNING":"الأكاديمية / تعلّم الأعضاء","BUILD YOUR":"طوّر","SECURITY THINKING.":"تفكيرك الأمني.","A 195-course cross-disciplinary learning curriculum across nine academic departments, including programming, cybersecurity, AI, cloud, digital marketing, business operations and design. Member accounts unlock protected lessons, graded assessments and cross-device progress.":"منهج تعلّم متعدد التخصصات يضم 195 دورة ضمن تسعة أقسام أكاديمية، تشمل البرمجة والأمن السيبراني والذكاء الاصطناعي والحوسبة السحابية والتسويق الرقمي وعمليات الأعمال والتصميم. تتيح حسابات الأعضاء الدروس المحمية والتقييمات المصححة ومزامنة التقدم بين الأجهزة.","195 LEARNING TRACKS":"195 مساراً تعليمياً","4 COMPETENCY LEVELS":"4 مستويات للكفاءة","9 ACADEMIC DEPARTMENTS":"9 أقسام أكاديمية","195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS":"195 دورة · 9 أقسام · 1,412 درساً","MEMBER ACCESS REQUIRED":"يتطلب الوصول عضوية","ACADEMY / COURSE FINDER":"الأكاديمية / البحث عن الدورات","FIND YOUR":"اكتشف","NEXT DISCIPLINE.":"مجالك التالي.","SEARCH THE CATALOGUE":"ابحث في فهرس الدورات","COMPETENCY LEVEL":"مستوى المهارة","ALL LEVELS":"كل المستويات","BEGINNER":"مبتدئ","INTERMEDIATE":"متوسط","ADVANCED":"متقدم","EXPERT":"خبير","CLEAR FILTERS":"مسح عوامل التصفية","YOUR PROGRESS.":"تقدمك.","YOUR NEXT MOVE.":"خطوتك التالية.","LESSONS COMPLETED":"الدروس المكتملة","TRACKS IN PROGRESS":"المسارات قيد التقدم","TRACKS COMPLETED":"المسارات المكتملة","LESSONS AVAILABLE":"الدروس المتاحة","OVERALL LEARNING COMPLETION":"إجمالي إنجاز التعلم","HOW PREMIUM ACCESS WORKS":"آلية الوصول المميز","ASSESSMENT STANDARD:":"معيار التقييم:","FOUNDATION":"الأساسيات","APPLICATION":"التطبيق","OPERATIONS":"العمليات","ARCHITECTURE":"الهندسة المعمارية","ACCOUNT":"الحساب","YOUR ACCOUNT.":"حسابك.","JOIN ZERO LABS.":"انضم إلى ZERO LABS.","EMAIL":"البريد الإلكتروني","PASSWORD":"كلمة المرور","SIGN IN":"تسجيل الدخول","CREATE ACCOUNT":"إنشاء حساب","SIGN OUT":"تسجيل الخروج","CLOSE ×":"إغلاق ×","SHOW":"إظهار","HIDE":"إخفاء","MARK LESSON COMPLETE":"تحديد الدرس كمكتمل","MARK AS NOT DONE":"إعادة الدرس إلى غير مكتمل","OPEN LESSON":"فتح الدرس","DONE":"مكتمل","SAVE PRIVATE NOTE":"حفظ ملاحظة خاصة","☆ BOOKMARK LESSON":"☆ حفظ الدرس في المفضلة","★ BOOKMARKED":"★ محفوظ في المفضلة","Search ZERO LABS pages and learning tracks":"ابحث في صفحات ZERO LABS والمسارات التعليمية","Search learning, checkup, tools, services…":"ابحث عن التعلم أو الفحص أو الأدوات أو الخدمات…","Press ESC to close · Ctrl / ⌘ + K to open":"اضغط ESC للإغلاق · Ctrl / ⌘ + K للفتح","No match found. Try “Linux”, “privacy”, “checkup” or “web security”.":"لم يتم العثور على نتائج. جرّب Linux أو privacy أو checkup أو web security.","SMALL CONTROLS.":"إجراءات بسيطة.","YOUR PERSONAL CHECKLIST":"قائمة التحقق الشخصية","RESET MY CHECKLIST":"إعادة ضبط القائمة","IMPORTANT:":"مهم:","THE TOOLBENCH / BROWSER-BASED UTILITIES":"منصة الأدوات / أدوات داخل المتصفح","SMALL TOOLS.":"أدوات بسيطة.","THE RESEARCH DESK / FIELD NOTES":"مكتب الأبحاث / ملاحظات ميدانية","CURIOSITY WITH":"فضول","RESPONSIBILITY.":"ومسؤولية.","SERVICES / PROFESSIONAL ENQUIRIES":"الخدمات / الاستفسارات المهنية","CLARITY BEFORE":"الوضوح قبل","COMPLEXITY.":"التعقيد.","ABOUT ZERO LABS / INDEPENDENT BY DESIGN":"حول ZERO LABS / مؤسسة مستقلة","TRUST & TRANSPARENCY / THE ZERO STANDARD":"الثقة والشفافية / معيار ZERO","SECURITY STARTS":"يبدأ الأمن","WITH TRUST.":"بالثقة.","CONTACT / START WITH A CLEAR QUESTION":"التواصل / ابدأ بسؤال واضح","LET’S TALK":"لنتحدث","PREPARE EMAIL ↗":"إعداد البريد الإلكتروني ↗","Interface translations cover navigation and common page text; specialist course lessons may remain in English.":"تشمل الترجمات عناصر التنقل والنصوص الشائعة في الموقع؛ وقد تظل دروس التخصص المتقدمة باللغة الإنجليزية."}} );
function initLanguage(){
 const picker=$('#zl-language-select');
 if(!picker)return;
 const storageKey='zl-site-language-v2',legacyStorageKey='zl-site-language-v1';
 const supported=['en','ur','ar','zh-CN','ja'];
 const textSources=new WeakMap(),attributeSources=new WeakMap();
 const skipped='SCRIPT,STYLE,TEXTAREA,CODE,PRE,KBD,SAMP,[data-no-translate]';
 let locale='en';
 try{
  const saved=localStorage.getItem(storageKey)||localStorage.getItem(legacyStorageKey)||'en';
  if(supported.includes(saved))locale=saved;
 }catch(error){}
 const translations={
  ur:ZL_URDU_TRANSLATIONS,
  ar:ZL_LANGUAGE_TRANSLATIONS.ar,
  'zh-CN':ZL_LANGUAGE_TRANSLATIONS['zh-CN'],
  ja:ZL_LANGUAGE_TRANSLATIONS.ja
 };
 const translated=value=>{
  if(locale==='en')return value;
  const key=String(value??'').trim().replace(/\s+/g,' ');
  const dictionary=translations[locale]||{};
  return dictionary[key]||value;
 };
 const translateText=node=>{
  if(!textSources.has(node))textSources.set(node,node.nodeValue);
  const source=textSources.get(node),trimmed=source.trim();
  const next=trimmed?source.replace(trimmed,translated(trimmed)):source;
  if(node.nodeValue!==next)node.nodeValue=next;
 };
 const translateAttributes=element=>{
  let originals=attributeSources.get(element);
  if(!originals){originals={};attributeSources.set(element,originals);}
  ['placeholder','aria-label','title'].forEach(name=>{
   if(!element.hasAttribute(name))return;
   if(!(name in originals))originals[name]=element.getAttribute(name);
   const next=translated(originals[name]);
   if(element.getAttribute(name)!==next)element.setAttribute(name,next);
  });
 };
 const scan=root=>{
  if(!root)return;
  if(root.nodeType===Node.TEXT_NODE){if(!root.parentElement?.closest(skipped))translateText(root);return;}
  if(root.nodeType!==Node.ELEMENT_NODE||root.matches(skipped))return;
  translateAttributes(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
   if(node.parentElement?.closest(skipped))continue;
   translateText(node);
  }
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(translateAttributes);
 };
 const apply=()=>{
  const rtl=locale==='ur'||locale==='ar';
  document.documentElement.lang=locale;
  document.documentElement.dir=rtl?'rtl':'ltr';
  document.body.dataset.locale=locale;
  picker.value=locale;
  const note=$('#zl-language-note');
  if(note)note.hidden=locale==='en';
  scan(document.body);
 };
 picker.addEventListener('change',()=>{
  locale=supported.includes(picker.value)?picker.value:'en';
  try{localStorage.setItem(storageKey,locale);}catch(error){}
  apply();
 });
 const observer=new MutationObserver(records=>{
  records.forEach(record=>{
   if(record.type==='characterData')scan(record.target);
   else record.addedNodes.forEach(scan);
  });
 });
 observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 apply();
}

function contentForPage(){
 if(page==='certificate')return certificatePage();
 if(page==='home')return homePage();
 if(page==='academy'||page==='courses')return academyPage();
 if(page==='course')return courseAccessGate();
 if(page==='checkup')return checkupPage();
 if(page==='labs')return labsPage();
 if(page==='tools')return toolsPage();
 if(page==='research'){const noteId=document.body.dataset.researchNote;if(noteId)return researchNoteDetailPage(noteId);return researchPage();}
 if(page==='security')return securityPage();
 if(page==='services')return servicesPage();
 if(page==='about')return aboutPage();
 if(page==='trust')return trustPage();
 if(page==='contact')return contactPage();
 return homePage();
}
function footer(){
 return '<footer class="footer"><div class="footer-grid"><div>'+brand()+'<p style="max-width:260px;margin-top:20px">Think in systems. Defend with intention.<br>Specialist security education, technical research and defensive engineering.</p></div><div><h4>EXPLORE</h4><div class="footer-links"><a href="academy.html">Academy</a><a href="checkup.html">Security Checkup</a><a href="labs.html">Practice Labs</a><a href="tools.html">Tools</a><a href="research.html">Research Desk</a><a href="security.html">Zero Security</a></div></div><div><h4>ZERO LABS</h4><div class="footer-links"><a href="certificate.html">Certificate verification</a><a href="services.html">Services</a><a href="about.html">About the initiative</a><a href="trust.html">Trust Center</a><a href="trust.html#privacy-policy">Privacy Policy</a><a href="trust.html#terms-of-use">Terms of Use</a><a href="trust.html#responsible-disclosure">Responsible Disclosure</a><a href="contact.html">Contact</a></div></div><div><h4>DIRECT CONTACT</h4><div class="footer-contact"><a href="mailto:zerolabs.sec@gmail.com">zerolabs.sec@gmail.com ↗</a><br><a href="mailto:myousaf4qwer@gmail.com">myousaf4qwer@gmail.com ↗</a><br><a href="https://wa.me/923426558342" target="_blank" rel="noopener noreferrer">+92 342 655 8342 ↗</a></div><p>FOUNDED BY<br><strong>M. YOUSAF ZIA</strong></p></div></div><div class="footer-bottom"><span>© '+new Date().getFullYear()+' ZERO LABS</span><span>195 COURSES · 9 DEPARTMENTS · 1,412 LESSONS</span><span>SECURE. RESEARCH. INNOVATE.</span><span>BUILT WITH INTENTION.</span></div></footer>';
}
function initTheme(){
 const toggle=$('#zl-theme-toggle');
 const meta=document.querySelector('meta[name="theme-color"]');
 const media=typeof window.matchMedia==='function'?window.matchMedia('(prefers-color-scheme: dark)'):null;
 let mode=store.get('zl-theme-preference','system');
 if(!['system','light','dark'].includes(mode))mode='system';
 const activeTheme=()=>mode==='system'?(media&&media.matches?'dark':'light'):mode;
 function apply(){
  const active=activeTheme(),dark=active==='dark';
  document.documentElement.dataset.theme=active;
  document.body.dataset.theme=active;
  document.documentElement.style.colorScheme=active;
  if(meta)meta.content=dark?'#0B1220':'#172B49';
  if(toggle){
   toggle.innerHTML=dark?'<span aria-hidden="true">☀</span><span class="zl-theme-label">LIGHT</span>':'<span aria-hidden="true">◐</span><span class="zl-theme-label">DARK</span>';
   toggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
   toggle.setAttribute('aria-pressed',String(dark));
   toggle.title=dark?'Switch to light theme':'Switch to dark theme';
  }
 }
 toggle?.addEventListener('click',()=>{
  mode=activeTheme()==='dark'?'light':'dark';
  store.set('zl-theme-preference',mode);
  apply();
 });
 if(media){
  const onSystemChange=()=>{if(mode==='system')apply();};
  if(typeof media.addEventListener==='function')media.addEventListener('change',onSystemChange);
  else if(typeof media.addListener==='function')media.addListener(onSystemChange);
 }
 apply();
}
function shell(){
 const navHTML=nav.map(item=>'<details class="nav-group" '+(item.active.includes(page)?'data-active="true"':'')+'><summary><span>'+item.label+'</span><span class="nav-chevron" aria-hidden="true">⌄</span></summary><div class="nav-mega">'+item.items.map(entry=>'<a href="'+entry[1]+'"><strong>'+entry[0]+'</strong><small>'+entry[2]+'</small></a>').join('')+'</div></details>').join('');
 $('#app').innerHTML='<a class="skip-link" href="#main-content">SKIP TO CONTENT</a><div class="topline"></div><header class="site-header site-header--institutional">'+brand()+'<nav class="nav" id="primary-nav" aria-label="Primary navigation">'+navHTML+'</nav><div class="header-actions"><div id="zl-controls"><button class="zl-control zl-theme-toggle" id="zl-theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false"><span aria-hidden="true">◐</span><span class="zl-theme-label">DARK</span></button><button class="zl-control" id="zl-search-open" type="button" aria-label="Search ZERO LABS (Control or Command plus K)"><span class="zl-search-label">SEARCH</span><span aria-hidden="true">⌕</span></button></div><label class="zl-language-control" for="zl-language-select"><span>LANGUAGE</span><select id="zl-language-select" aria-label="Choose language"><option value="en">English</option><option value="ur">اردو</option><option value="ar">العربية</option><option value="zh-CN">中文（简体）</option><option value="ja">日本語</option></select></label><a class="nav-cta" href="learn.html">MY LEARNING ↗</a><button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">MENU +</button></div></header><p id="zl-language-note" class="zl-language-note" hidden>Interface translations cover navigation and common page text; specialist course lessons may remain in English.</p><main class="wrap" id="main-content">'+contentForPage()+'</main>'+footer();
}
function updateCheckup(){
 const selected=$$('[data-check]:checked').map(x=>x.dataset.check);
 const total=8,pct=Math.round(selected.length/total*100);
 $('#check-count').textContent=selected.length+' / '+total;
 $('#check-progress').style.width=pct+'%';
 $('#check-progress-label').textContent=pct+'% REVIEWED';
 $('#check-summary').textContent=selected.length===total?'You marked every safeguard as in place. Keep reviewing them periodically; this is still a self-check, not a verified security rating.':selected.length===0?'Start by reviewing the safeguards. Mark each item that is already in place.':selected.length+' safeguards marked as present. Your unmarked items are a practical starting point.';
 $$('[data-check-row]').forEach(row=>row.classList.toggle('done',selected.includes(row.dataset.checkRow)));
 const next=$$('[data-check-row]').find(row=>!selected.includes(row.dataset.checkRow));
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
function initSecureCourse(lessons,quiz,userId,initialDone,lastAttempt){
 let done=new Set(initialDone),savingProgress=false;
 const courseId=courses.find(x=>x.url===location.pathname.split('/').pop())?.id;
 const total=lessons.length;
 function renderProgress(){
  const pct=Math.round(done.size/total*100);
  const label=$('#course-progress-count'),fill=$('#course-progress-fill'),pc=$('#course-progress-pct'),track=fill?.parentElement,status=$('#course-progress-status');
  if(label)label.textContent=done.size+' OF '+total+' LESSONS COMPLETE';
  if(fill)fill.style.width=pct+'%';
  if(pc)pc.textContent=pct+'%';
  if(track)track.setAttribute('aria-valuenow',String(pct));
  if(status)status.textContent=pct===100?'TRACK COMPLETE — your progress is saved to your member account.':'Your progress is saved to your signed-in account and follows you across devices.';
 }
 $$('[data-lesson]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled||savingProgress)return;
  const lessonId=button.dataset.lesson,next=new Set(done);
  if(next.has(lessonId))next.delete(lessonId);else next.add(lessonId);
  const saveVersion=academyLoadVersion;
  savingProgress=true;
  $$('[data-lesson]').forEach(control=>control.disabled=true);
  const status=$('#course-progress-status');
  if(status)status.textContent='Saving your progress securely…';
  let saveResult;
  try{saveResult=await academySupabaseClient.from('academy_progress').upsert({user_id:userId,course_id:courseId,completed_lessons:Array.from(next)},{onConflict:'user_id,course_id'});}
  catch(error){saveResult={error};}
  if(saveVersion!==academyLoadVersion)return;
  savingProgress=false;
  $$('[data-lesson]').forEach(control=>control.disabled=false);
  if(saveResult?.error){if(status)status.textContent='Progress could not be saved. Check your connection and try again.';return;}
  done=next;
  const isDone=done.has(lessonId);
  button.setAttribute('aria-pressed',String(isDone));
  button.textContent=isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE';
  button.classList.toggle('button-outline',isDone);
  const details=button.closest('details');
  if(details){const tag=$('.pill',details);if(tag)tag.textContent=isDone?'DONE':'OPEN LESSON';const eyebrow=$('.eyebrow',details.querySelector('summary'));if(eyebrow)eyebrow.textContent=eyebrow.textContent.replace(/\/ (COMPLETED|IN THIS TRACK)$/,'/ '+(isDone?'COMPLETED':'IN THIS TRACK'));}
  academyProgressCache[courseId]=Array.from(done);
  renderProgress();
  const certificatePanel=$('[data-certificate-panel]');
  if(certificatePanel&&lastAttempt?.passed===true)certificatePanel.hidden=done.size!==total;
 }));
 const quizBox=$('[data-quiz]');
 if(quizBox){
  const answers=new Map(),submit=$('#academy-quiz-submit'),retake=$('#academy-quiz-retake'),progress=$('#assessment-progress'),resultBox=$('#assessment-result');
  let submitting=false,graded=false;
  function updateAssessment(){
   if(progress)progress.textContent=answers.size+' / '+quiz.length+' ANSWERED';
   if(submit)submit.disabled=submitting||graded||answers.size!==quiz.length;
  }
  $$('[data-quiz-choice]',quizBox).forEach(button=>button.addEventListener('click',()=>{
   if(submitting||graded)return;
   const questionId=button.dataset.questionId,choice=Number(button.dataset.quizChoice);
   answers.set(questionId,choice);
   const question=$('[data-assessment-question="'+questionId+'"]',quizBox);
   $$('[data-quiz-choice]',question).forEach(option=>{
    const selected=option===button;
    option.setAttribute('aria-pressed',String(selected));
    option.classList.toggle('is-selected',selected);
   });
   updateAssessment();
  }));
  submit?.addEventListener('click',async()=>{
   if(submitting||graded||answers.size!==quiz.length)return;
   submitting=true;updateAssessment();
   if(resultBox)resultBox.textContent='Submitting and grading your assessment securely…';
   const payload=Array.from(answers.entries()).map(([question_id,choice])=>({question_id,choice}));
   let response;
   try{response=await academySupabaseClient.rpc('submit_academy_quiz',{p_course_id:courseId,p_answers:payload});}
   catch(error){response={error};}
   submitting=false;
   if(response?.error){
    if(resultBox)resultBox.textContent='Your assessment could not be submitted. Check your connection and try again.';
    updateAssessment();return;
   }
   const gradedResult=Array.isArray(response.data)?response.data[0]:response.data;
   if(!gradedResult||!Array.isArray(gradedResult.feedback)){
    if(resultBox)resultBox.textContent='The assessment response was incomplete. Refresh the page to check the latest result.';
    updateAssessment();return;
   }
   graded=true;
   if(resultBox)resultBox.textContent=(gradedResult.passed?'PASSED — ':'NOT YET PASSED — ')+gradedResult.score+'/'+gradedResult.total+' correct ('+gradedResult.percentage+'%). Required score: '+gradedResult.pass_mark+'%.';
   gradedResult.feedback.forEach(item=>{
    const q=quiz.find(x=>x.question_id===item.question_id);
    const node=$$('[data-explanation-for]',quizBox).find(x=>x.dataset.explanationFor===item.question_id);
    if(node){
     const answer=q?.options?.[item.correct_index]||'Review the explanation';
     node.textContent=(item.correct?'CORRECT. ':'REVIEW. ')+'Best answer: '+answer+'. '+item.explanation;
     node.hidden=false;
     node.classList.toggle('is-correct',item.correct);
    }
   });
   $$('[data-quiz-choice]',quizBox).forEach(button=>{button.disabled=true;});
   if(submit)submit.disabled=true;
   if(retake)retake.hidden=false;
   const certificatePanel=$('[data-certificate-panel]');
   if(certificatePanel)certificatePanel.hidden=!(gradedResult.passed===true&&done.size===total);
   const last=$('[data-last-attempt]',quizBox);
   if(last)last.textContent='LATEST RESULT / '+gradedResult.score+'/'+gradedResult.total+' · '+(gradedResult.passed?'PASSED':'NOT YET PASSED');
  });
  retake?.addEventListener('click',()=>{
   answers.clear();graded=false;submitting=false;
   $$('[data-quiz-choice]',quizBox).forEach(button=>{button.disabled=false;button.setAttribute('aria-pressed','false');button.classList.remove('is-selected');});
   $$('[data-explanation-for]',quizBox).forEach(node=>{node.hidden=true;node.textContent='';node.classList.remove('is-correct');});
   if(resultBox)resultBox.textContent='';
   if(retake)retake.hidden=true;
   updateAssessment();
  });
  updateAssessment();
 }
 const certificatePanel=$('[data-certificate-panel]');
 if(certificatePanel){
  certificatePanel.hidden=!(done.size===total&&lastAttempt?.passed===true);
  const issueButton=$('[data-issue-certificate]',certificatePanel);
  issueButton?.addEventListener('click',async()=>{
   if(issueButton.disabled)return;
   issueButton.disabled=true;
   const status=$('[data-certificate-status]',certificatePanel);
   if(status)status.textContent='Checking your completion record securely…';
   let response;
   try{response=await academySupabaseClient.rpc('issue_academy_certificate',{p_course_id:courseId});}
   catch(error){response={error};}
   if(response?.error){
    issueButton.disabled=false;
    if(status)status.textContent='Certificate could not be issued. Confirm every lesson is complete and the latest assessment is passed.';
    return;
   }
   const record=Array.isArray(response.data)?response.data[0]:response.data;
   if(!record?.verification_code){
    issueButton.disabled=false;
    if(status)status.textContent='The certificate response was incomplete. Please retry.';
    return;
   }
   issueButton.textContent='CERTIFICATE ISSUED';
   if(status){
    status.textContent='Verification code: '+record.verification_code+' — ';
    const linkNode=document.createElement('a');
    linkNode.href='certificate.html?code='+encodeURIComponent(record.verification_code);
    linkNode.textContent='OPEN VERIFICATION RECORD ↗';
    status.appendChild(linkNode);
   }
  });
 }
 renderProgress();
 initCourseStudyTools(courseId,userId);
}
async function initCourseStudyTools(courseId,userId){
 let notesResult,bookmarksResult;
 try {
  [notesResult,bookmarksResult]=await Promise.all([
   academySupabaseClient.from('academy_notes').select('lesson_id,note').eq('user_id',userId).eq('course_id',courseId),
   academySupabaseClient.from('academy_bookmarks').select('lesson_id').eq('user_id',userId).eq('course_id',courseId)
  ]);
 } catch (_error) {
  $$('[data-study-status]').forEach(node=>node.textContent='Study tools are temporarily unavailable. Your lesson content is unaffected.');
  return;
 }
 if(notesResult.error||bookmarksResult.error){
  $$('[data-study-status]').forEach(node=>node.textContent='Study tools are temporarily unavailable. Your lesson content is unaffected.');
  return;
 }
 const notes=new Map((notesResult.data||[]).map(row=>[row.lesson_id,row.note]));
 const bookmarks=new Set((bookmarksResult.data||[]).map(row=>row.lesson_id));
 $$('[data-study-note]').forEach(input=>{input.value=notes.get(input.dataset.studyNote)||'';});
 $$('[data-study-bookmark]').forEach(button=>{
  const saved=bookmarks.has(button.dataset.studyBookmark);
  button.setAttribute('aria-pressed',String(saved));
  button.textContent=saved?'★ BOOKMARKED':'☆ BOOKMARK LESSON';
  button.classList.toggle('is-saved',saved);
 });
 $$('[data-study-save]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled)return;
  const lessonId=button.dataset.studySave,tools=button.closest('[data-study-tools]');
  const input=$('[data-study-note]',tools),status=$('[data-study-status]',tools),note=input?.value||'';
  if(note.length>5000){if(status)status.textContent='Notes must be 5,000 characters or fewer.';return;}
  button.disabled=true;if(status)status.textContent='Saving your private note…';
  let response;
  try{
   if(note.trim())response=await academySupabaseClient.from('academy_notes').upsert({
    user_id:userId,course_id:courseId,lesson_id:lessonId,note,updated_at:new Date().toISOString()
   },{onConflict:'user_id,course_id,lesson_id'});
   else response=await academySupabaseClient.from('academy_notes').delete()
    .eq('user_id',userId).eq('course_id',courseId).eq('lesson_id',lessonId);
  }catch(error){response={error};}
  button.disabled=false;
  if(response?.error){if(status)status.textContent='Your note was not saved. Check the connection and retry.';return;}
  if(status)status.textContent=note.trim()?'PRIVATE NOTE SAVED':'EMPTY NOTE REMOVED';
 }));
 $$('[data-study-bookmark]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled)return;
  const lessonId=button.dataset.studyBookmark,tools=button.closest('[data-study-tools]'),status=$('[data-study-status]',tools);
  const saved=button.getAttribute('aria-pressed')==='true';
  button.disabled=true;let response;
  try{
   response=saved
    ?await academySupabaseClient.from('academy_bookmarks').delete().eq('user_id',userId).eq('course_id',courseId).eq('lesson_id',lessonId)
    :await academySupabaseClient.from('academy_bookmarks').insert({user_id:userId,course_id:courseId,lesson_id:lessonId});
  }catch(error){response={error};}
  button.disabled=false;
  if(response?.error){if(status)status.textContent='Bookmark could not be updated. Please retry.';return;}
  const next=!saved;
  button.setAttribute('aria-pressed',String(next));
  button.textContent=next?'★ BOOKMARKED':'☆ BOOKMARK LESSON';
  button.classList.toggle('is-saved',next);
  if(status)status.textContent=next?'LESSON BOOKMARKED':'BOOKMARK REMOVED';
 }));
}
function applyAcademyProgressToCards(){
 courses.forEach(c=>{
  const unlocked=!c.isPremium||academyUnlockedCourses.includes(c.id);
  const done=unlocked&&Array.isArray(academyProgressCache[c.id])?academyProgressCache[c.id]:[];
  const count=done.length,pct=Math.round(count/c.lessonCount*100);
  const card=$('[data-course-card="'+c.id+'"]');
  const premiumMeta=$('[data-premium-meta="'+c.id+'"]');
  const progressArea=$('[data-course-progress-area="'+c.id+'"]');
  const cta=$('[data-course-cta="'+c.id+'"]');
  if(card&&c.isPremium)card.classList.toggle('is-unlocked',unlocked);
  if(premiumMeta)premiumMeta.hidden=unlocked;
  const adminMeta=$('[data-premium-admin="'+c.id+'"]');
  if(adminMeta)adminMeta.hidden=!(academyIsAdmin&&c.isPremium&&unlocked);
  if(progressArea)progressArea.hidden=!unlocked;
  if(cta)cta.textContent=c.isPremium&&academyIsAdmin&&unlocked?'OPEN MASTERCLASS ↗':c.isPremium&&!unlocked?'VIEW MASTERCLASS & ENROL ↗':pct===100?'REVISIT TRACK':'OPEN LEARNING PATH ↗';
  const fill=$('[data-course-progress-fill="'+c.id+'"]'),label=$('[data-course-progress-count="'+c.id+'"]'),percent=$('[data-course-progress-pct="'+c.id+'"]');
  if(fill){fill.style.width=pct+'%';const track=fill.parentElement;if(track)track.setAttribute('aria-valuenow',String(pct));}
  if(label)label.textContent=count+'/'+c.lessonCount+' LESSONS COMPLETE';
  if(percent)percent.textContent=pct+'%';
 });
 updateAcademyOverview();
}
async function refreshAcademyProgress(session,requestVersion){
 academyProgressCache={};academyUnlockedCourses=[];academyIsAdmin=false;academyMemberActive=false;academyRecentAttempts=[];academyMemberInfo=null;
 applyAcademyProgressToCards();
 const [progressResult,entitlementResult,profileResult,attemptResult]=await Promise.all([
  academySupabaseClient.from('academy_progress').select('course_id,completed_lessons').eq('user_id',session.user.id),
  academySupabaseClient.rpc('list_my_academy_entitlements'),
  academySupabaseClient.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle(),
  page==='academy'?academySupabaseClient.from('academy_quiz_attempts').select('course_id,score,total_questions,passed,submitted_at').eq('user_id',session.user.id).order('submitted_at',{ascending:false}).limit(5):Promise.resolve({data:[],error:null})
 ]);
 if(progressResult.error||entitlementResult.error||requestVersion!==academyLoadVersion){
  const message=$('#academy-overview-message');
  if(message)message.textContent='Your account learning data could not be refreshed. Please reload the Academy or contact support.';
  return;
 }
 const next={};
 (progressResult.data||[]).forEach(row=>{next[row.course_id]=Array.isArray(row.completed_lessons)?row.completed_lessons:[];});
 if(requestVersion!==academyLoadVersion)return;
 academyProgressCache=next;
 academyMemberInfo={
  displayName:typeof profileResult?.data?.display_name==='string'?profileResult.data.display_name.trim():'',
  email:typeof session.user.email==='string'?session.user.email:'',
  createdAt:typeof session.user.created_at==='string'?session.user.created_at:''
 };
 academyIsAdmin=profileResult?.data?.role==='admin';
 academyUnlockedCourses=academyIsAdmin?courses.filter(c=>c.isPremium).map(c=>c.id):(Array.isArray(entitlementResult.data)?entitlementResult.data:[]);
 academyMemberActive=page==='academy';
 academyRecentAttempts=page==='academy'?(attemptResult?.error?null:(Array.isArray(attemptResult?.data)?attemptResult.data:[])):[];
 applyAcademyProgressToCards();
}
function secureCourseLoadError(errors){
 const main=$('#main-content');
 if(!main)return;
 const codes=(errors||[]).map(error=>error?.code||'');
 const schemaMissing=codes.some(code=>['42P01','PGRST205','PGRST204','ACADEMY_CONTENT_NOT_SEEDED'].includes(code));
 main.innerHTML=schemaMissing?courseSetupPage():courseLoadErrorPage();
 $('#zl-course-retry')?.addEventListener('click',async()=>{
  const retry=$('#zl-course-retry');
  if(retry){retry.disabled=true;retry.textContent='RECONNECTING…';}
  const {data:{session}}=await academySupabaseClient.auth.getSession();
  if(session?.user)await loadSecureCourse(session);
  else window.location.reload();
 });
}
async function loadSecureCourse(session,requestVersion){
 const request=requestVersion??++academyLoadVersion;
 const filename=location.pathname.split('/').pop();
 const course=courses.find(x=>x.url===filename);
 if(!course){secureCourseLoadError([{code:'COURSE_ROUTE_MISSING'}]);return;}
 const main=$('#main-content');
 if(main)main.innerHTML=courseLoadingPage();
 const accessResult=await academySupabaseClient.rpc('get_academy_course_access',{p_course_id:course.id});
 if(request!==academyLoadVersion)return;
 if(accessResult.error){secureCourseLoadError([accessResult.error]);return;}
 if(accessResult.data!==true){
  const statusResult=await academySupabaseClient.rpc('get_my_academy_purchase_status',{p_course_id:course.id});
  if(request!==academyLoadVersion)return;
  if(statusResult.error){secureCourseLoadError([statusResult.error]);return;}
  if(main){main.innerHTML=premiumCoursePage(course,statusResult.data);initPremiumCoursePurchase(course,statusResult.data);}
  return;
 }
 const [lessonResult,questionResult,progressResult,attemptResult]=await Promise.all([
  academySupabaseClient.from('academy_lessons').select('lesson_id,lesson_order,title,content,practice').eq('course_id',course.id).order('lesson_order',{ascending:true}),
  academySupabaseClient.from('academy_quiz_questions').select('question_id,question_order,question,options').eq('course_id',course.id).order('question_order',{ascending:true}),
  academySupabaseClient.from('academy_progress').select('completed_lessons').eq('user_id',session.user.id).eq('course_id',course.id).maybeSingle(),
  academySupabaseClient.from('academy_quiz_attempts').select('score,total_questions,passed,submitted_at').eq('user_id',session.user.id).eq('course_id',course.id).order('submitted_at',{ascending:false}).limit(1).maybeSingle()
 ]);
 if(request!==academyLoadVersion)return;
 const errors=[lessonResult.error,questionResult.error,progressResult.error,attemptResult.error].filter(Boolean);
 if(errors.length){secureCourseLoadError(errors);return;}
 const validQuestions=Array.isArray(questionResult.data)&&questionResult.data.length>=5&&questionResult.data.every(q=>q.question_id&&typeof q.question==='string'&&Array.isArray(q.options)&&q.options.length>=2);
 if(!lessonResult.data?.length||!validQuestions||lessonResult.data.length!==course.lessonCount){
  secureCourseLoadError([{code:'ACADEMY_CONTENT_NOT_SEEDED'}]);return;
 }
 const validIds=new Set(lessonResult.data.map(x=>x.lesson_id));
 const done=[...new Set((Array.isArray(progressResult.data?.completed_lessons)?progressResult.data.completed_lessons:[]).filter(id=>validIds.has(id)))];
 academyProgressCache[course.id]=done;
 if(main){main.innerHTML=coursePage(course,lessonResult.data,questionResult.data,done,attemptResult.data);initSecureCourse(lessonResult.data,questionResult.data,session.user.id,done,attemptResult.data);initPremiumCourseDownload(course,lessonResult.data);}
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
  const form=$('#contact-form');
  if(!form.checkValidity()){form.reportValidity();return;}
  const name=$('#contact-name').value.trim(),type=$('#contact-type').value,subject=$('#contact-subject').value.trim()||type,message=$('#contact-message').value.trim();
  if(message.length<20){$('#contact-feedback').textContent='Please enter at least 20 characters so the email draft has enough context.';$('#contact-message').focus();return;}
  const body=['Name / organization: '+(name||'Not provided'),'Enquiry type: '+type,'','Message:',message,'','Sent from the ZERO LABS website.'].join('\n');
  const href='mailto:zerolabs.sec@gmail.com?cc=myousaf4qwer@gmail.com&subject='+encodeURIComponent('[ZERO LABS] '+subject)+'&body='+encodeURIComponent(body);
  $('#contact-feedback').textContent='Your email application should open with a draft. Review it before sending.';
  window.location.href=href;
 });
}
function initSearch(){
 const box=document.createElement('div');
 box.id='zl-search-panel';
 box.innerHTML='<div id="zl-search-box" role="dialog" aria-modal="true" aria-labelledby="zl-search-title"><div class="zl-search-head"><div class="eyebrow" id="zl-search-title">ZERO LABS / QUICK SEARCH</div><button id="zl-search-close" type="button" aria-label="Close search">CLOSE ×</button></div><input id="zl-search-input" type="search" aria-label="Search ZERO LABS pages and learning tracks" placeholder="Search learning, checkup, tools, services…" autocomplete="off"><div id="zl-search-results" aria-live="polite"></div><p class="form-note">Press ESC to close · Ctrl / ⌘ + K to open</p></div>';
 document.body.appendChild(box);
 const input=$('#zl-search-input',box),results=$('#zl-search-results',box),closeButton=$('#zl-search-close',box);
 let previous=null;
 function render(value){
  const query=String(value||'').trim().toLowerCase();
  if(query.length<2){
   results.innerHTML='<div class="zl-search-empty"><p>TYPE AT LEAST TWO CHARACTERS TO SEARCH THE SITE AND ALL COURSE TRACKS.</p><div class="zl-search-shortcuts"><a href="academy.html"><strong>ACADEMY</strong><span>Cross-disciplinary learning paths</span></a><a href="labs.html"><strong>PRACTICE LABS</strong><span>Safe browser exercises</span></a><a href="checkup.html"><strong>SECURITY CHECKUP</strong><span>Private personal checklist</span></a></div></div>';
   return;
  }
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.level+' '+course.time]));
  const matches=searchable.filter(x=>(x[0]+' '+x[2]).toLowerCase().includes(query));
  const visible=matches.slice(0,12);
  results.innerHTML=visible.length?visible.map(x=>'<a href="'+x[1]+'"><strong>'+x[0]+'</strong><br><span class="muted">'+x[2]+'</span></a>').join('')+(matches.length>visible.length?'<div class="zl-search-more">SHOWING 12 OF '+matches.length+' MATCHES. REFINE YOUR SEARCH TO NARROW THE RESULTS.</div>':''):'<div class="empty-state">No match found. Try “Linux”, “privacy”, “checkup” or “web security”.</div>';
 }
 function open(){previous=document.activeElement;box.classList.add('open');render(input.value);input.focus();}
 function close(){box.classList.remove('open');if(previous&&typeof previous.focus==='function')previous.focus();}
 $('#zl-search-open').addEventListener('click',open);
 closeButton.addEventListener('click',close);
 input.addEventListener('input',()=>render(input.value));
 box.addEventListener('click',e=>{if(e.target===box)close();});
 box.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||!box.classList.contains('open'))return;
  const focusable=Array.from(box.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]'));
  if(!focusable.length)return;
  const first=focusable[0],last=focusable[focusable.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 });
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
 $$('.reveal').forEach(x=>x.classList.add('in-view'));

}
shell();initLanguage();initGlobal();initSearch();initTheme();
if(page==='academy')initAcademyCatalogue();
if(page==='research')initResearchLibrary();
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
const ZL_SITE_URL = 'https://myousaf4qwer-svg.github.io/zero-labs/';
function zlLoadSupabase(){
 return new Promise((resolve,reject)=>{
  if(window.supabase?.createClient){resolve(window.supabase);return;}
  const script=document.createElement('script');
  script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.min.js';
  script.async=true;
  script.referrerPolicy='no-referrer';
  script.onload=()=>window.supabase?.createClient?resolve(window.supabase):reject(new Error('Supabase SDK did not load.'));
  script.onerror=()=>reject(new Error('Could not load the authentication library. Check your internet connection.'));
  document.head.appendChild(script);
 });
}
function initZeroLabsAccounts(){
 const header=$('.header-actions');
 if(!header)return;
 const authButton=document.createElement('button');
 authButton.type='button';authButton.className='zl-control';authButton.id='zl-account-open';authButton.textContent='CONNECTING…';authButton.disabled=true;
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
 #zl-account-card button{min-height:43px;padding:11px 15px;border:1px solid #172b49;background:#172b49;color:white;font:10px monospace;letter-spacing:.05em;cursor:pointer}
 #zl-account-card button.secondary{background:transparent;color:#172b49}
 #zl-account-card button:disabled{opacity:.55;cursor:wait}
 .zl-auth-tabs,.zl-auth-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:17px}
 #zl-account-card .zl-google-auth{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;margin-top:14px;background:#fff;color:#172033;border:1px solid #cbd2dc;font:600 11px system-ui;letter-spacing:.04em;transition:border-color .2s,transform .2s}
 #zl-account-card .zl-google-auth:hover{border-color:#172b49;transform:translateY(-1px)}
 #zl-account-card .zl-google-auth:disabled{opacity:.55;cursor:wait;transform:none}
 #zl-account-card .zl-google-g{font:700 19px Arial,sans-serif;color:#4285f4}
 #zl-auth-feedback{min-height:24px;margin-top:13px;font:11px/1.7 monospace;color:#172b49;overflow-wrap:anywhere}
 #zl-auth-feedback[data-state="error"]{color:#a12e35}
 #zl-auth-feedback[data-state="success"]{color:#276b48}
 #zl-auth-help{margin-top:10px;padding:13px 14px;border-left:3px solid #c49a35;background:#fff8e6;color:#594a25;font:11px/1.7 monospace}
 #zl-auth-help a{display:inline-block;margin-top:7px;color:#172b49;font-weight:700;text-decoration:underline;text-underline-offset:3px}
 #zl-auth-resend{font-size:10px!important}
 #zl-auth-close{float:right;background:transparent!important;color:#171a20!important;border-color:#c9cece!important}
 #zl-admin-area{margin-top:22px;border-top:1px solid #d5d8d5;padding-top:18px}
 #zl-admin-events{display:grid;gap:8px;margin-top:12px}
 #zl-admin-purchases{margin-top:24px;padding-top:18px;border-top:1px solid #d5d8d5}
 #zl-admin-purchase-list{display:grid;gap:10px;margin-top:12px}
 .zl-purchase-row{padding:13px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-purchase-row strong{display:block;color:#172b49}
 .zl-purchase-row input{margin-top:8px}
 .zl-purchase-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
 .zl-purchase-row .zl-reject{background:transparent;color:#a13636;border-color:#c77b7b}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#172b49}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="zl-auth-brand"><span class="brand-mark" aria-hidden="true">Z</span><div><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><div class="zl-auth-label">MEMBER IDENTITY</div></div></div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><div class="zl-password-field"><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" required placeholder="At least 8 characters"><button type="button" class="secondary" id="zl-auth-toggle-password" aria-label="Show password" aria-pressed="false">SHOW</button></div></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login" aria-pressed="true">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup" aria-pressed="false">CREATE ACCOUNT</button></div><button type="button" class="zl-google-auth" id="zl-auth-google"><span aria-hidden="true" class="zl-google-g">G</span><span>CONTINUE WITH GOOGLE</span></button><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div class="zl-auth-actions" id="zl-auth-recovery-wrap"><button type="button" class="secondary" id="zl-auth-forgot">FORGOT PASSWORD?</button></div><div id="zl-auth-feedback" data-state="info" role="status" aria-live="polite"></div><div id="zl-auth-help" hidden><span id="zl-auth-help-text"></span><br><a id="zl-auth-help-link" href="https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers" target="_blank" rel="noopener noreferrer">OPEN SUPABASE AUTH SETTINGS ↗</a></div><div class="zl-auth-actions"><button type="button" class="secondary" id="zl-auth-resend" hidden>RESEND CONFIRMATION EMAIL</button></div><div id="zl-admin-area" hidden><div id=\"zl-admin-dashboard\"><div class=\"eyebrow\">FOUNDER CONSOLE / PLATFORM OVERVIEW</div><h3>ACADEMY PERFORMANCE</h3><button type=\"button\" class=\"secondary\" id=\"zl-refresh-dashboard\">REFRESH OVERVIEW</button><div id=\"zl-admin-metrics\" class=\"zl-admin-metrics\"><div class=\"zl-event\">Loading aggregate platform metrics…</div></div></div><div class="eyebrow">FOUNDER CONSOLE / OPERATIONS</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div><div id="zl-admin-purchases"><div class="eyebrow">PREMIUM ACADEMY / ENROLMENT REVIEW</div><h3>PAYMENT VERIFICATION QUEUE</h3><p>Verify payment outside this website before granting access. The approval action records your verified reference and unlocks only that member and course.</p><button type="button" class="secondary" id="zl-refresh-purchases">REFRESH PURCHASE REQUESTS</button><div id="zl-admin-purchase-list"></div></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=(msg,state='info')=>{$id('zl-auth-feedback').textContent=msg;$id('zl-auth-feedback').dataset.state=state;};
 let client=null,mode='login',busy=false,previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;panel.classList.add('open');const target=$id('zl-auth-fields').hidden?$id('zl-auth-close'):$id('zl-auth-email');target.focus();if(!client)feedback('Connecting to the secure account service…');};
 const close=()=>{panel.classList.remove('open');if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();};
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('open'))return;
  if(e.key==='Escape'){close();return;}
  if(e.key==='Tab'){
   const focusables=Array.from(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(el=>!el.hidden&&el.getAttribute('aria-hidden')!=='true'&&el.getClientRects().length>0);
   if(!focusables.length)return;
   const first=focusables[0],last=focusables[focusables.length-1];
   const focusIndex=focusables.indexOf(document.activeElement);
   if(e.shiftKey&&focusIndex<=0){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&(focusIndex===focusables.length-1||focusIndex<0)){e.preventDefault();first.focus();}
  }
 });
 function setMode(next){
  mode=next;
  const recovery=next==='recovery';
  $id('zl-account-title').textContent=recovery?'RESET YOUR PASSWORD.':next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=recovery?'Choose a new password for your ZERO LABS member account.':next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-fields').hidden=false;
  $id('zl-auth-tabs').hidden=recovery;
  $id('zl-auth-google').hidden=recovery;
  $id('zl-auth-submit-wrap').hidden=false;
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-name').required=next==='signup';
  $id('zl-auth-email').readOnly=recovery;
  $id('zl-auth-login').setAttribute('aria-pressed',String(next==='login'));
  $id('zl-auth-signup').setAttribute('aria-pressed',String(next==='signup'));
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-password').type='password';
  $id('zl-auth-toggle-password').textContent='SHOW';
  $id('zl-auth-toggle-password').setAttribute('aria-pressed','false');
  $id('zl-auth-toggle-password').setAttribute('aria-label','Show password');
  $id('zl-auth-submit').textContent=recovery?'UPDATE PASSWORD':next==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';
  $id('zl-auth-forgot').hidden=next!=='login';
  $id('zl-auth-help').hidden=true;
  $id('zl-auth-resend').hidden=true;
  $id('zl-signed-in-actions').hidden=true;
  feedback('');
 }
 function openPasswordRecovery(session){
  setMode('recovery');
  $id('zl-auth-email').value=session?.user?.email||$id('zl-auth-email').value;
  $id('zl-auth-password').value='';
  $id('zl-account-panel').classList.add('open');
  authButton.textContent='RESET PASSWORD';
  feedback('Reset link accepted. Choose a new password of at least 8 characters.','info');
  $id('zl-auth-password').focus();
 }
 function bindCourseGate(){
  const signIn=$('#zl-course-signin'),signUp=$('#zl-course-signup');
  if(signIn)signIn.addEventListener('click',()=>{setMode('login');open();});
  if(signUp)signUp.addEventListener('click',()=>{setMode('signup');open();});
 }
 $id('zl-auth-login').addEventListener('click',()=>setMode('login'));
 $id('zl-auth-signup').addEventListener('click',()=>setMode('signup'));
 $id('zl-auth-toggle-password').addEventListener('click',()=>{const input=$id('zl-auth-password'),show=input.type==='password';input.type=show?'text':'password';$id('zl-auth-toggle-password').textContent=show?'HIDE':'SHOW';$id('zl-auth-toggle-password').setAttribute('aria-pressed',String(show));$id('zl-auth-toggle-password').setAttribute('aria-label',show?'Hide password':'Show password');});
 async function recordEvent(eventName){
  try{
   if(!client)return false;
   const {data,error:sessionError}=await client.auth.getSession();
   if(sessionError||!data?.session?.user)return false;
   const {error}=await client.from('activity_events').insert({
    user_id:data.session.user.id,
    event_name:eventName,
    page_path:location.pathname.slice(0,240)
   });
   return !error;
  }catch(_error){
   // Analytics is best-effort and must never interrupt authentication or learning.
   return false;
  }
 }
 async function loadAdminDashboard(){
  const grid=$id('zl-admin-metrics');
  if(!grid)return;
  grid.innerHTML='<div class="zl-event">Loading aggregate platform metrics…</div>';
  let response;
  try{response=await client.rpc('get_admin_academy_dashboard');}
  catch(error){response={error};}
  if(response?.error){grid.textContent='Could not load the founder overview. Check administrator permissions.';return;}
  const stats=Array.isArray(response.data)?response.data[0]:response.data;
  if(!stats){grid.textContent='No platform metrics were returned.';return;}
  const metrics=[
   ['MEMBER ACCOUNTS','total_members'],['NEW MEMBERS / 30 DAYS','new_members_30d'],
   ['ACTIVE MEMBERS / 30 DAYS','active_members_30d'],['ACTIVITY EVENTS / 7 DAYS','activity_events_7d'],
   ['COURSE CATALOGUE','courses'],['PREMIUM TRACKS','premium_courses'],
   ['ACTIVE PREMIUM ACCESS','active_premium_entitlements'],['PENDING ENROLMENTS','pending_purchase_requests'],
   ['LESSONS MARKED COMPLETE','completed_lesson_marks'],['LEARNING RECORDS','active_learning_records'],
   ['ASSESSMENT ATTEMPTS','quiz_attempts'],['ASSESSMENT PASS RATE','quiz_pass_rate'],
   ['CERTIFICATES ISSUED','certificates_issued']
  ];
  grid.innerHTML=metrics.map(([label,key])=>{
   const value=Number(stats[key]??0);
   const formatted=key==='quiz_pass_rate'?value.toFixed(1)+'%':Math.round(value).toLocaleString();
   return '<article class="zl-metric"><span>'+label+'</span><strong>'+formatted+'</strong></article>';
  }).join('');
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
 async function loadAdminPurchases(){
  const list=$id('zl-admin-purchase-list');
  if(!list)return;
  list.innerHTML='<div class="zl-event">Loading premium enrolment requests…</div>';
  const {data:requests,error}=await client.rpc('admin_list_academy_purchase_requests');
  if(error){list.textContent='Could not load purchase requests. Check founder permissions.';return;}
  if(!requests?.length){list.innerHTML='<div class="zl-event">No premium enrolment requests yet.</div>';return;}
  list.innerHTML=requests.map(row=>{
   const requestId=escapeHTML(row.request_id);
   const date=row.requested_at?new Date(row.requested_at).toLocaleString():'';
   const action=row.status==='pending'?'<label for="zl-ref-'+requestId+'">VERIFIED PAYMENT REFERENCE</label><input id="zl-ref-'+requestId+'" maxlength="120" autocomplete="off" placeholder="Enter transfer reference after verification"><div class="zl-purchase-actions"><button type="button" data-approve-purchase="'+requestId+'">VERIFY & UNLOCK</button><input id="zl-reason-'+requestId+'" maxlength="500" placeholder="Rejection reason"><button type="button" class="zl-reject" data-reject-purchase="'+requestId+'">REJECT</button></div>':'<div class="form-note">REVIEW / '+escapeHTML(row.status.toUpperCase())+(row.payment_reference?' · REF '+escapeHTML(row.payment_reference):'')+(row.review_note?' · '+escapeHTML(row.review_note):'')+'</div>';
   return '<article class="zl-purchase-row"><strong>'+escapeHTML(row.display_name||'Member')+' · '+escapeHTML(row.email||'')+'</strong>'+escapeHTML(row.course_title||row.course_id)+' · PKR '+Number(row.amount_pkr||0).toLocaleString('en-PK')+'<br>REQUESTED / '+escapeHTML(date)+'<br>STATUS / '+escapeHTML(row.status.toUpperCase())+action+'</article>';
  }).join('');
 }
 async function refreshSession(session){
  const request=++academyLoadVersion;
  if(!session?.user){
   authButton.textContent='SIGN IN';
   $id('zl-auth-fields').hidden=false;
   $id('zl-auth-tabs').hidden=false;
   $id('zl-auth-submit-wrap').hidden=false;
   $id('zl-auth-forgot').hidden=mode!=='login';
   $id('zl-auth-google').hidden=false;
   $id('zl-auth-email').readOnly=false;
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   $id('zl-account-title').textContent=mode==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
   $id('zl-auth-intro').textContent=mode==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
   $id('zl-auth-password').value='';
   academyProgressCache={};
   academyUnlockedCourses=[];
   academyIsAdmin=false;
   academyMemberActive=false;
   academyRecentAttempts=[];
   academyMemberInfo=null;
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }else if(page==='academy'||page==='home'){applyAcademyProgressToCards();}
   return;
  }
  authButton.textContent='ACCOUNT';
  try{
   if(page==='course')await loadSecureCourse(session,request);
   else if(page==='academy'||page==='home')await refreshAcademyProgress(session,request);
  }catch(_error){
   if(request!==academyLoadVersion)return;
   if(page==='course')secureCourseLoadError([{code:'NETWORK_ERROR'}]);
   else{
    const message=$('#academy-overview-message');
    if(message)message.textContent='You are signed in, but learning progress could not be refreshed. Check your connection and reload this page.';
    applyAcademyProgressToCards();
   }
  }
  if(request!==academyLoadVersion)return;
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-auth-forgot').hidden=true;
  $id('zl-auth-google').hidden=true;
  $id('zl-auth-email').readOnly=false;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  let profile=null;
  try{
   const response=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
   if(!response.error)profile=response.data;
  }catch(_error){
   // A profile lookup failure must not undo a valid Auth session.
  }
  if(request!==academyLoadVersion)return;
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   try{await Promise.all([loadAdminDashboard(),loadAdminEvents(),loadAdminPurchases()]);}
   catch(_error){feedback('You are signed in. Some founder dashboard data could not be refreshed.','error');}
  }else{$id('zl-admin-area').hidden=true;}
  let pageEventSeen=false;
  const pageEventKey='zl_page_event_'+location.pathname;
  try{pageEventSeen=sessionStorage.getItem(pageEventKey)==='1';}catch(_error){}
  if(!pageEventSeen){
   try{sessionStorage.setItem(pageEventKey,'1');}catch(_error){}
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   academySupabaseClient=client;
   authButton.disabled=false;
   client.auth.onAuthStateChange((event,nextSession)=>{
    setTimeout(()=>{
     if(event==='PASSWORD_RECOVERY'){openPasswordRecovery(nextSession);return;}
     if(event==='INITIAL_SESSION')return;
     refreshSession(nextSession).catch(()=>{feedback('Your sign-in is active, but the member workspace could not refresh. Reload the page to retry.','error');});
    },0);
   });
   const {data:{session}}=await client.auth.getSession();
   if(mode!=='recovery')await refreshSession(session);
   if(page==='certificate')initCertificateVerify();
  }catch(error){
   authButton.disabled=false;
   authButton.textContent='ACCOUNT UNAVAILABLE';
   authButton.title='The account service could not be initialized. Open the account panel for details.';
   feedback('The secure account service could not be loaded. Check your connection and refresh the page.','error');
  }
 }
 function showAuthHelp(message,url,label){
  const panel=$id('zl-auth-help'),link=$id('zl-auth-help-link');
  $id('zl-auth-help-text').textContent=message;
  link.href=url;link.textContent=label+' ↗';
  panel.hidden=false;
 }
 function authErrorMessage(error,action){
  const code=String(error?.code||error?.error_code||'').toLowerCase();
  const message=String(error?.message||'');
  if(action==='signup'&&(code==='signup_disabled'||code==='email_provider_disabled')){
   showAuthHelp('New member registration is disabled in the Supabase project. No account was created. Enable “Allow new users to sign up” for the Email provider, then retry.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers','OPEN EMAIL AUTH SETTINGS');
   return 'Registration is currently turned off by the account server (signup_disabled).';
  }
  if(code==='redirect_to_not_allowed'||/redirect.*not.*allow|not.*allow.*redirect/i.test(message)){
   showAuthHelp('Supabase rejected the email-confirmation destination. Add the official ZERO LABS URL to Authentication → URL Configuration → Redirect URLs.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/url-configuration','OPEN REDIRECT URL SETTINGS');
   return 'The email confirmation redirect is not allowlisted.';
  }
  if(code==='email_address_not_authorized'){
   showAuthHelp('Supabase default email delivery is restricted. Configure a custom SMTP provider before allowing registrations from the public.', 'https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/smtp','OPEN SMTP SETTINGS');
   return 'Supabase could not send email to this address with the current email provider.';
  }
  if(code==='email_not_confirmed')return 'Confirm your email address using the link in your inbox, then sign in again.';
  if(code==='over_email_send_rate_limit'||code==='over_request_rate_limit')return 'Too many requests were made. Wait a few minutes before trying again.';
  if(code==='weak_password')return 'Choose a stronger password that meets the project password policy.';
  if(action==='signup'&&(code==='email_exists'||code==='user_already_exists'))return 'This registration could not be completed. Try signing in with this address, or use a different email.';
  return message||'Authentication failed. Please try again.';
 }
 async function submitAuth(action){
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  const password=$id('zl-auth-password').value;
  const displayName=$id('zl-auth-name').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){feedback('Enter a valid email address.','error');$id('zl-auth-email').focus();return;}
  if(!password){feedback('Enter your password.','error');return;}
  if(action==='signup'&&!displayName){feedback('Enter the display name for your member profile.','error');$id('zl-auth-name').focus();return;}
  if((action==='signup'||action==='recovery')&&password.length<8){feedback('Use a password with at least 8 characters.','error');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  $id('zl-auth-submit').textContent=action==='recovery'?'UPDATING PASSWORD…':action==='signup'?'CREATING ACCOUNT…':'VERIFYING ACCOUNT…';
  feedback('SECURELY CONNECTING…');
  $id('zl-auth-help').hidden=true;$id('zl-auth-resend').hidden=true;
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName},emailRedirectTo:ZL_SITE_URL}});
   }else if(action==='recovery'){
    result=await client.auth.updateUser({password});
   }else{
    result=await client.auth.signInWithPassword({email,password});
   }
   if(result.error)throw result.error;
   const session=result.data?.session||null;
   const user=result.data?.user||null;
   if(action==='recovery'){
    setMode('login');
    const current=await client.auth.getSession();
    if(current.data?.session)await refreshSession(current.data.session);
    feedback('Your password has been updated. Your member session remains active.','success');
   }else if(action==='signup'&&!session){
    if(user&&Array.isArray(user.identities)&&user.identities.length===0){
     feedback('If this email already has an account, sign in instead. If it is a new registration, check your inbox for a confirmation link. For privacy, account existence is not disclosed.','success');
    }else if(user){
     feedback('Registration request accepted. Your account is not active yet. Check your inbox and confirm the email address before signing in.','success');
     $id('zl-auth-resend').hidden=false;
    }else{
     feedback('Supabase did not return a member record. No active session was created; please retry or contact support.','error');
    }
   }else if(!session){
    feedback('Sign-in did not establish an active session. Confirm your email address or retry.','error');
   }else{
    feedback(action==='signup'?'Account created and signed in successfully.':'Signed in successfully.','success');
    await recordEvent(action==='signup'?'sign_up':'sign_in');
    await refreshSession(session);
   }
  }catch(error){
   feedback(authErrorMessage(error,action),'error');
  }finally{
   busy=false;$id('zl-auth-submit').disabled=false;
   $id('zl-auth-submit').textContent=mode==='recovery'?'UPDATE PASSWORD':mode==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';
  }
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 $id('zl-auth-forgot').addEventListener('click',async()=>{
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){
   feedback('Enter the email address for the account, then request a reset link.','error');
   $id('zl-auth-email').focus();
   return;
  }
  const button=$id('zl-auth-forgot');
  busy=true;button.disabled=true;button.textContent='REQUESTING RESET…';
  $id('zl-auth-help').hidden=true;
  feedback('Requesting a secure password reset link…');
  try{
   const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:ZL_SITE_URL});
   if(error)throw error;
   feedback('If an account exists and email delivery is available, a password reset link has been requested. Check your inbox and spam folder.','success');
  }catch(error){
   feedback(authErrorMessage(error,'recovery'),'error');
  }finally{
   busy=false;button.disabled=false;button.textContent='FORGOT PASSWORD?';
  }
 });
 $id('zl-auth-google').addEventListener('click',async()=>{
  if(busy)return;
  if(!client){feedback('The secure account service is not ready yet. Wait a moment and retry.','error');return;}
  const button=$id('zl-auth-google');
  busy=true;button.disabled=true;button.querySelector('span:last-child').textContent='CONNECTING TO GOOGLE…';
  feedback('Redirecting securely to Google…');$id('zl-auth-help').hidden=true;
  try{
   const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:ZL_SITE_URL,queryParams:{prompt:'select_account'}}});
   if(error)throw error;
  }catch(error){
   const code=String(error?.code||error?.error_code||'').toLowerCase();
   if(code==='provider_disabled'||/provider.*not.*enabled|unsupported_provider/i.test(String(error?.message||''))){
    showAuthHelp('Google sign-in is added to the website, but the Google provider still needs to be enabled and connected in Supabase Auth. Add the Google OAuth Client ID and Client Secret there, then add the Supabase callback URL in Google Cloud.','https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/auth/providers','CONFIGURE GOOGLE SIGN-IN');
    feedback('Google sign-in is not configured on the account server yet.','error');
   }else feedback(error?.message||'Google sign-in could not start. Please try again.','error');
   busy=false;button.disabled=false;button.querySelector('span:last-child').textContent='CONTINUE WITH GOOGLE';
  }
 });
 $id('zl-auth-resend').addEventListener('click',async()=>{
  if(!client){feedback('The secure account service is not ready yet.','error');return;}
  const email=$id('zl-auth-email').value.trim();
  if(!email||!$id('zl-auth-email').checkValidity()){feedback('Enter the same valid email address used for registration.','error');$id('zl-auth-email').focus();return;}
  const button=$id('zl-auth-resend');
  button.disabled=true;button.textContent='SENDING…';
  try{
   const {error}=await client.auth.resend({type:'signup',email,options:{emailRedirectTo:ZL_SITE_URL}});
   if(error)throw error;
   feedback('If this registration is pending, a new confirmation email has been requested. Check your inbox and spam folder.','success');
  }catch(error){
   feedback(authErrorMessage(error,'resend'),'error');
  }finally{
   button.disabled=false;button.textContent='RESEND CONFIRMATION EMAIL';
  }
 });
 ['zl-auth-name','zl-auth-email','zl-auth-password'].forEach(id=>$id(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();submitAuth(mode);}}));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  try {
   const {error}=await client.auth.signOut();
   if(error)throw error;
   feedback('You have signed out.','success');
   await refreshSession(null);
  } catch (_error) {
   feedback('Sign-out could not be confirmed. Check your connection and retry.','error');
  }
 });
 $id('zl-refresh-dashboard').addEventListener('click',loadAdminDashboard);
 $id('zl-refresh-events').addEventListener('click',loadAdminEvents);
 $id('zl-refresh-purchases').addEventListener('click',loadAdminPurchases);
 $id('zl-admin-purchase-list').addEventListener('click',async event=>{
  const approve=event.target.closest('[data-approve-purchase]');
  const reject=event.target.closest('[data-reject-purchase]');
  if(approve){
   const id=approve.dataset.approvePurchase,reference=$id('zl-ref-'+id)?.value.trim()||'';
   if(reference.length<3){feedback('Enter the verified payment reference before unlocking.','error');return;}
   approve.disabled=true;
   const {error}=await client.rpc('admin_approve_academy_purchase',{p_request_id:id,p_payment_reference:reference});
   if(error){feedback('Payment approval failed: '+error.message,'error');approve.disabled=false;return;}
   feedback('Payment verified and premium course access granted.','success');
   await loadAdminPurchases();
  }else if(reject){
   const id=reject.dataset.rejectPurchase,note=$id('zl-reason-'+id)?.value.trim()||'';
   if(note.length<3){feedback('Add a short reason before rejecting this request.','error');return;}
   reject.disabled=true;
   const {error}=await client.rpc('admin_reject_academy_purchase',{p_request_id:id,p_review_note:note});
   if(error){feedback('Request rejection failed: '+error.message,'error');reject.disabled=false;return;}
   feedback('Enrolment request rejected.','success');
   await loadAdminPurchases();
  }
 });
 setMode('login');
 start();
}
initZeroLabsAccounts();


})();
