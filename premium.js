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
 {id:'identity-governance-pam-engineering',n:'116',name:"Identity Governance, Privileged Access & PAM Engineering",level:'EXPERT',time:'22–24 HOURS',desc:"Engineer access governance, role design, privileged vaults, just-in-time access, session oversight, recertification and identity incident response.",url:'course-identity-governance-pam-engineering.html',lessonCount:8,isPremium:true,pricePkr:18900,priceUsd:68}
];
;

const allPages = [
 ['Home','index.html','Platform overview'],
 ['Academy','academy.html','One hundred sixteen cybersecurity learning paths, including ninety-eight premium expert masterclasses'],
 ['Security Checkup','checkup.html','Private personal security baseline'],
 ['Practice Labs','labs.html','Safe simulated exercises'],
 ['Tools','tools.html','URL anatomy and SHA-256 utility'],
 ['Research','research.html','Defensive field notes'],
 ['Services','services.html','Authorized security services'],
 ['About','about.html','Mission and founder'],
 ['Trust','trust.html','Privacy and responsible disclosure'],
 ['Contact','contact.html','Contact and project enquiries'],
];

const nav = [['HOME','index.html','home'],['ACADEMY','academy.html','academy'],['CHECKUP','checkup.html','checkup'],['LABS','labs.html','labs'],['TOOLS','tools.html','tools'],['RESEARCH','research.html','research'],['SERVICES','services.html','services'],['ABOUT','about.html','about']];
let academyProgressCache={};
let academyUnlockedCourses=[];
let academyIsAdmin=false;
let academySupabaseClient=null;
let academyLoadVersion=0;
function readCourseProgress(){return academyProgressCache;}
function countCourseProgress(id){const state=readCourseProgress();return Array.isArray(state[id])?state[id].length:0;}
function brand(){return '<a class="brand" href="index.html" aria-label="ZERO LABS home"><span class="brand-mark">Z</span><span class="brand-word">ZERO LABS<small>INDEPENDENT SECURITY OFFICE</small></span></a>';}
function link(href,label,cls){return '<a class="'+(cls||'')+'" href="'+href+'">'+label+'</a>';}
function hero(label,title,lead,aside,actions){return '<section class="hero"><div class="hero-copy"><div class="eyebrow">'+label+'</div><h1>'+title.replace(/\n/g,'<br>')+'</h1><p class="hero-lead">'+lead+'</p><div class="hero-ctas">'+actions+'</div></div><aside class="hero-aside">'+aside+'<span class="hero-index">ZERO LABS / FIELD OFFICE — PAKISTAN<br>INDEPENDENT · EDUCATION · RESEARCH</span></aside><div class="hero-visual" aria-hidden="true"><svg viewBox="0 0 420 420" fill="none"><circle cx="210" cy="210" r="166" stroke="#2649d8" stroke-opacity=".28"/><circle cx="210" cy="210" r="126" stroke="#2649d8" stroke-opacity=".35" stroke-dasharray="3 8"/><circle cx="210" cy="210" r="82" stroke="#2649d8" stroke-opacity=".18"/><path d="M210 18V402M18 210H402" stroke="#2649d8" stroke-opacity=".18"/><path d="M75 90L345 330M345 90L75 330" stroke="#2649d8" stroke-opacity=".12"/><circle cx="210" cy="210" r="42" fill="#2649d8"/><path d="M188 210L203 225L235 191" stroke="#d7f16a" stroke-width="8" stroke-linecap="square"/><circle class="signal-dot" cx="210" cy="44" r="7"/><circle class="signal-dot" cx="350" cy="210" r="7"/><circle class="signal-dot" cx="110" cy="327" r="7"/></svg></div><div class="hero-bottom"><span>THINK IN SYSTEMS. DEFEND WITH INTENTION.</span><span>SCROLL TO EXPLORE ↓</span></div></section>';}
function pageHero(label,title,lead,aside){return '<section class="page-hero"><div><div class="eyebrow">'+label+'</div><h1>'+title.replace(/\n/g,'<br>')+'</h1><p>'+lead+'</p></div><aside class="page-hero-aside">'+aside+'</aside></section>';}
function sectionHead(kicker,title,desc){return '<div class="section-head"><div><div class="eyebrow">'+kicker+'</div><h2>'+title.replace(/\n/g,'<br>')+'</h2></div><p>'+desc+'</p></div>';}
function courseCard(c){
 const unlocked=!c.isPremium||academyUnlockedCourses.includes(c.id);
 const n=Math.min(countCourseProgress(c.id),c.lessonCount),pct=Math.round(n/c.lessonCount*100);
 const progressHTML='<div class="course-progress-area" data-course-progress-area="'+c.id+'"'+(c.isPremium&&!unlocked?' hidden':'')+'><div class="progress-track" role="progressbar" aria-label="'+c.name+' completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill" data-course-progress-fill="'+c.id+'" style="width:'+pct+'%"></div></div><div class="progress-meta"><span data-course-progress-count="'+c.id+'">'+n+'/'+c.lessonCount+' LESSONS COMPLETE</span><span data-course-progress-pct="'+c.id+'">'+pct+'%</span></div></div>';
 const priceHTML=c.isPremium?'<div class="premium-price-row" data-premium-meta="'+c.id+'"'+(unlocked?' hidden':'')+'><span>PREMIUM MASTERCLASS</span><strong></div><div class="premium-price-row premium-admin-free" data-premium-admin="'+c.id+'" hidden><span>ADMIN ACCESS</span><strong>FREE</strong></div>':'';
 return '<a class="card reveal academy-course-card '+(c.isPremium?'academy-premium-card':'')+'" href="'+c.url+'" data-course-card="'+c.id+'" data-course-level="'+c.level+'" data-premium="'+(c.isPremium?'true':'false')+'"><span class="tag">TRACK '+c.n+' / '+c.level+(c.isPremium?' / PREMIUM':'')+'</span><h3>'+c.name+'</h3><p>'+c.desc+'</p>'+priceHTML+progressHTML+'<span class="more" data-course-cta="'+c.id+'">'+(c.isPremium&&!unlocked?'VIEW MASTERCLASS & ENROL ↗':pct===100?'REVISIT TRACK':'OPEN LEARNING PATH ↗')+'</span></a>';
}
function homePage(){
 const preview=courses.filter(c=>['foundations','container-kubernetes-security','ai-ml-security'].includes(c.id)).map(courseCard).join('');
 return hero('ZERO LABS / INDEPENDENT SECURITY OFFICE','SECURITY<br>WITHOUT THE<br><em>NOISE.</em>','Cybersecurity is more than tools and terminal windows. ZERO LABS makes security easier to understand through practical learning, responsible research and clear defensive thinking.','A focused independent initiative for curious minds, developers and organizations that value clarity over hype.',link('academy.html','EXPLORE THE ACADEMY ↗','button')+link('checkup.html','RUN A SECURITY CHECKUP','button-outline'))+
 '<section class="section">'+sectionHead('01 / THE ZERO APPROACH','LESS NOISE.<br>MORE SIGNAL.','A deliberately focused platform: learn the foundations, practice safely, understand your exposure and make better security decisions.')+'<div class="grid"><a class="card reveal" href="academy.html"><span class="tag">01 / LEARN</span><h3>Build real understanding.</h3><p>One hundred sixteen structured learning paths from foundations to expert practice, with protected lessons and graded knowledge checks.</p><span class="more">EXPLORE ACADEMY ↗</span></a><a class="card reveal" href="labs.html"><span class="tag">02 / PRACTICE</span><h3>Learn by doing — safely.</h3><p>Short browser-based scenarios that teach decision-making without touching real systems.</p><span class="more">ENTER THE LABS ↗</span></a><a class="card reveal" href="checkup.html"><span class="tag">03 / IMPROVE</span><h3>See what to strengthen.</h3><p>A privacy-first personal security checklist. Your selections stay in this browser.</p><span class="more">START YOUR CHECKUP ↗</span></a></div></section>'+
 '<div class="statrow"><div class="stat"><b>ACCOUNT</b><span>ACADEMY PROGRESS / SAVED TO YOUR MEMBER PROFILE</span></div><div class="stat"><b>PRIVATE</b><span>CHECKUP ANSWERS / NOT SENT TO ZERO LABS</span></div><div class="stat"><b>OFFLINE</b><span>CORE PAGES / AVAILABLE AFTER CACHING ON SUPPORTED BROWSERS</span></div></div>'+
 '<section class="section">'+sectionHead('02 / LEARNING SYSTEM','START WITH<br>THE FUNDAMENTALS.','One hundred sixteen learning tracks. Clear topics. Practical exercises. Sign in to access protected lessons, graded assessments and your learning workspace.')+'<div class="grid">'+preview+'</div><p style="margin-top:22px">'+link('academy.html','VIEW ALL ONE HUNDRED SIXTEEN LEARNING TRACKS ↗','button-outline')+'</p></section>'+
 '<section class="section premium-home-section">'+sectionHead('03 / PREMIUM MASTERCLASSES','GO BEYOND THE<br>STANDARD CURRICULUM.','Expert programmes for advanced security engineering, controlled defensive validation, AI product assurance and executive leadership. Members purchase separately; administrator accounts receive complimentary access to every premium masterclass.')+'<div class="grid academy-course-grid">'+courses.filter(c=>c.isPremium).map(courseCard).join('')+'</div><p style="margin-top:22px">'+link('academy.html','EXPLORE ALL PREMIUM MASTERCLASSES ↗','button-outline')+'</p></section>'+
 '<section class="feature-band"><div class="eyebrow">ZERO SIGNAL / PRIVATE BY DESIGN</div><h2>YOUR NEXT STEP<br>SHOULD BE CLEAR.</h2><p>Run the ZERO LABS Security Baseline. Review everyday safeguards, mark what you already have in place and get a simple list of what to improve next. It is a learning checklist, not a certification or a formal security assessment.</p>'+link('checkup.html','START THE 3-MINUTE CHECKUP ↗','button')+'</section>'+
 '<section class="section">'+sectionHead('04 / SERVICES','THOUGHTFUL SECURITY.<br>DEFINED SCOPE.','For organizations and creators seeking practical security guidance. Every engagement starts with ownership, authorization, scope and a clear deliverable.')+'<div class="grid two"><a class="card reveal" href="services.html"><span class="tag">FOR ORGANIZATIONS</span><h3>Review the things that matter.</h3><p>Explore application, network and security-posture review options, subject to written authorization and capability fit.</p><span class="more">VIEW SERVICE APPROACH ↗</span></a><a class="card reveal" href="contact.html"><span class="tag">START A CONVERSATION</span><h3>Bring a clear question.</h3><p>Tell us what you want to learn or protect. We will start with context, boundaries and the right next step.</p><span class="more">CONTACT ZERO LABS ↗</span></a></div></section>'+
 '<div class="notice"><strong>ETHICS IS THE BASELINE.</strong> All security testing must be limited to systems you own or have explicit written permission to assess. ZERO LABS does not provide unauthorized access, covert tracking, subscriber lookups or private-data services.</div>';
}
function academyOverview(){
 const totalLessons=courses.filter(c=>!c.isPremium).reduce((sum,c)=>sum+c.lessonCount,0);
 return '<section class="academy-overview" aria-label="Your Academy progress"><div class="academy-overview-heading"><div><div class="eyebrow">MEMBER WORKSPACE / YOUR LEARNING</div><h2>YOUR PROGRESS.<br>YOUR NEXT MOVE.</h2></div><p id="academy-overview-message" aria-live="polite">Sign in to see your saved learning activity and progress across all tracks.</p></div><div class="academy-overview-metrics"><div><strong id="academy-overview-completed">0</strong><span>LESSONS COMPLETED</span></div><div><strong id="academy-overview-active">0</strong><span>TRACKS IN PROGRESS</span></div><div><strong id="academy-overview-finished">0</strong><span>TRACKS COMPLETED</span></div><div><strong id="academy-overview-total">'+totalLessons+'</strong><span>LESSONS AVAILABLE</span></div></div><div class="academy-overview-track" role="progressbar" aria-label="Overall Academy lesson completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="academy-overview-fill"></span></div><div class="academy-overview-foot"><span>OVERALL LEARNING COMPLETION</span><strong id="academy-overview-percent">0%</strong></div></section>';
}
function academyPage(){
 const levels=['BEGINNER','INTERMEDIATE','ADVANCED','EXPERT'];
 const labels={
  BEGINNER:['01 / BEGINNER / FOUNDATION / 03 TRACKS','BUILD YOUR FIRST SECURITY SKILLS.','Start with core concepts, Linux and networking. Establish a strong base before moving into specialist work.'],
  INTERMEDIATE:['02 / INTERMEDIATE / PRACTICE / 03 TRACKS','TURN KNOWLEDGE INTO METHOD.','Develop practical skills in web defence, investigations and privacy-aware research.'],
  ADVANCED:['03 / ADVANCED / ENGINEERING / 08 TRACKS','DESIGN, BUILD AND RESPOND.','Move into identity, application, mobile, cloud, container, detection and incident-response engineering.'],
  EXPERT:['04 / EXPERT / ARCHITECTURE / 04 STANDARD TRACKS','LEAD SECURITY AT SCALE.','Work through AI security, enterprise architecture, identity strategy and risk governance.']
 };
 const tiers=levels.map(level=>{
  const list=courses.filter(c=>!c.isPremium&&c.level===level);
  const meta=labels[level];
  return '<section class="section academy-tier" data-academy-tier="'+level+'">'+sectionHead(meta[0],meta[1],meta[2])+'<div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const totalLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 const premiumTier='<section class="section academy-premium-tier" data-premium-tier>'+sectionHead('05 / PREMIUM / EXPERT MASTERCLASSES','SPECIALIST KNOWLEDGE.<br>MEMBER-VERIFIED ACCESS.','Ninety-eight expert masterclasses, each with eight in-depth lessons and a ten-question graded assessment. Standard members complete the purchase-verification process; administrator accounts receive free access automatically.')+'<div class="grid academy-course-grid">'+courses.filter(c=>c.isPremium).map(courseCard).join('')+'</div><div class="premium-enrolment-note"><strong>HOW PREMIUM ACCESS WORKS</strong><span>Standard members request enrolment, arrange payment separately and wait for verification. Administrator accounts can open every masterclass at no charge.</span></div></section>';
 return pageHero('THE ACADEMY / MEMBER LEARNING','BUILD YOUR<br>SECURITY THINKING.','A 116-track cybersecurity curriculum, from first principles to advanced engineering and expert architecture. Member accounts unlock protected lessons, graded assessments and cross-device progress.','116 LEARNING TRACKS<br>4 COMPETENCY LEVELS<br>'+totalLessons+' STRUCTURED LESSONS<br>MEMBER ACCESS REQUIRED')+
 '<section class="academy-catalogue-tools"><div class="academy-catalogue-intro"><div><div class="eyebrow">ACADEMY / COURSE FINDER</div><h2>FIND YOUR<br>NEXT DISCIPLINE.</h2></div><p>Search by subject or filter by level. Track structure varies by level: foundation courses include four lessons and five-question assessments; specialist tracks include six lessons and eight-question assessments.</p></div><div class="academy-filter-bar"><label class="academy-search-field"><span>SEARCH THE CATALOGUE</span><input type="search" id="academy-course-search" placeholder="Try identity, mobile, AI, cloud…" autocomplete="off"></label><label class="academy-level-field"><span>COMPETENCY LEVEL</span><select id="academy-level-filter"><option value="ALL">ALL LEVELS</option><option value="BEGINNER">BEGINNER</option><option value="INTERMEDIATE">INTERMEDIATE</option><option value="ADVANCED">ADVANCED</option><option value="EXPERT">EXPERT</option></select></label><button type="button" class="academy-clear-filter" id="academy-clear-filter">CLEAR FILTERS</button></div><div class="academy-filter-status"><span id="academy-results-count" aria-live="polite">'+courses.length+' TRACKS AVAILABLE</span><span>MIXED TRACK LENGTHS · GRADED ASSESSMENTS · 70% PASS MARK</span></div></section>'+
 academyOverview()+tiers+premiumTier+
 '<section class="section academy-pathways"><div class="eyebrow">ZERO LABS / RECOMMENDED PROGRESSION</div><h2>LEARN IN THE<br>RIGHT SEQUENCE.</h2><div class="academy-pathway-grid"><article><span>01</span><h3>FOUNDATION</h3><p>Cybersecurity Foundations → Linux → Networking.</p></article><article><span>02</span><h3>APPLICATION</h3><p>Web Security → Secure Software Engineering → Mobile Security.</p></article><article><span>03</span><h3>OPERATIONS</h3><p>Forensics → Incident Response → Detection Engineering.</p></article><article><span>04</span><h3>ARCHITECTURE</h3><p>Identity → Cloud → Kubernetes → Zero Trust → AI Security → GRC.</p></article></div></section>'+
 '<div class="notice"><strong>ASSESSMENT STANDARD:</strong> Every track includes a graded assessment with explanations and a 70% pass mark. Foundation and intermediate tracks have five questions; advanced and expert tracks have eight. Results and lesson progress are saved to your member account. Completion is educational progress, not a professional certification or job guarantee.</div>';
}
function initAcademyCatalogue(){
 const search=$('#academy-course-search'),level=$('#academy-level-filter'),clear=$('#academy-clear-filter'),count=$('#academy-results-count');
 if(!search||!level||!count)return;
 const cards=$$('[data-course-card]');
 const tiers=$$('[data-academy-tier]');
 const premiumTier=$('[data-premium-tier]');
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=level.value;
  let visible=0;
  cards.forEach(card=>{
   const matchesText=!query||card.textContent.toLowerCase().includes(query);
   const matchesLevel=selected==='ALL'||card.dataset.courseLevel===selected;
   const show=matchesText&&matchesLevel;
   card.hidden=!show;
   if(show)visible++;
  });
  tiers.forEach(tier=>{tier.hidden=!Array.from(tier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  if(premiumTier)premiumTier.hidden=!Array.from(premiumTier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);
  count.textContent=visible+' OF '+cards.length+' TRACKS SHOWN';
 }
 search.addEventListener('input',filter);
 level.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';level.value='ALL';filter();search.focus();});
 filter();
}
function updateAcademyOverview(){
 const visibleCourses=courses.filter(c=>!c.isPremium||academyUnlockedCourses.includes(c.id));
 const totalLessons=visibleCourses.reduce((sum,c)=>sum+c.lessonCount,0);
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
 const totalNode=$('#academy-overview-total');if(totalNode)totalNode.textContent=String(totalLessons);
 nodes[4].style.width=percent+'%';
 const track=nodes[4].parentElement;
 if(track)track.setAttribute('aria-valuenow',String(percent));
 nodes[5].textContent=completed?'You have completed '+completed+' of '+totalLessons+' lessons across your member learning workspace.':'Sign in to load your saved progress, or start with a foundation track.';
}
function courseAccessGate(){
 return pageHero('THE ACADEMY / MEMBER ACCESS','YOUR LEARNING<br>STARTS HERE.','ZERO LABS Academy lessons, quizzes and learning progress are available to signed-in members. Create an account or sign in to continue.','MEMBER ACCESS REQUIRED<br>EMAIL CONFIRMATION MAY APPLY<br>SECURE ACCOUNT SESSION')+
 '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / ACADEMY ACCESS</div><h2 class="page-title" style="font-size:clamp(34px,4.5vw,54px);margin:12px 0 18px">SIGN IN TO<br>CONTINUE LEARNING.</h2><p class="hero-lead">Your account lets you access course lessons, knowledge checks and your learning workspace.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div><p class="form-note" style="margin-top:20px">Already registered? Sign in with your confirmed email address. Never share your password or verification codes.</p></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>LEARN WITH AN ACCOUNT.</h3><p>Access is checked when this page loads and when your authentication session changes. Sign out to close access.</p><div class="notice">For your protection, use a unique password and keep your email account secured with multi-factor authentication.</div></aside></div></section>';
}
function premiumCoursePage(c,status){
 const pending=status?.status==='pending',rejected=status?.status==='rejected';
 const price='
 const statusText=pending?'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':rejected?'YOUR PREVIOUS REQUEST WAS NOT APPROVED. REVIEW THE NOTE BELOW OR CONTACT THE TEAM.':'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.';
 const note=rejected&&status?.review_note?'<p class="premium-review-note"><strong>REVIEW NOTE / </strong>'+escapeHTML(status.review_note)+'</p>':'';
 return pageHero('ACADEMY / PREMIUM MASTERCLASS','ADVANCED<br>ACCESS. VERIFIED.','This expert programme includes eight protected lessons, applied briefs and a ten-question graded assessment. Access is checked against your member account on the database.',c.level+' MASTERCLASS<br>'+c.time+' ESTIMATED<br>'+price+' / COURSE FEE')+
 '<section class="section premium-paywall-section"><div class="premium-paywall-card"><div class="eyebrow">ZERO LABS / PREMIUM ENROLMENT</div><div class="premium-paywall-header"><div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p></div><strong>'+price+'</strong></div><div class="premium-feature-grid"><div><b>08</b><span>PROTECTED LESSONS</span></div><div><b>10</b><span>GRADED QUESTIONS</span></div><div><b>70%</b><span>PASS MARK</span></div><div><b>01</b><span>ACCOUNT-BOUND ENROLMENT</span></div></div><div class="premium-access-status" id="academy-premium-status" role="status" aria-live="polite">'+statusText+'</div>'+note+'<div class="hero-ctas"><button type="button" class="button" id="academy-premium-request" '+(pending?'disabled':'')+'>'+(pending?'ENROLMENT REQUEST SENT':'REQUEST PURCHASE DETAILS ↗')+'</button><a class="button-outline" href="mailto:zerolabs.sec@gmail.com?subject='+encodeURIComponent('ZERO LABS Premium Enrolment — '+c.name)+'">CONTACT ENROLMENT TEAM</a></div><p class="premium-payment-disclaimer">This request does not charge you or unlock the course. Payment instructions are arranged separately. Access is enabled only after the founder team verifies payment. Never send card numbers, passwords or verification codes by email.</p></div><p style="margin-top:24px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
}
function initPremiumCoursePurchase(c,status){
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
function coursePage(c,lessons,quiz,done,lastAttempt){
 const completed=new Set(done);
 const lessonHTML=lessons.map((t,i)=>{
  const isDone=completed.has(t.lesson_id);
  const paragraphs=Array.isArray(t.content)?t.content.map(x=>{const line=String(x);if(line.startsWith('COMMANDS — ')){const code=line.slice('COMMANDS — '.length);return '<div class="lesson-code-block"><div class="eyebrow">COMMAND REFERENCE / LOCAL LAB ONLY</div><pre><code>'+escapeHTML(code)+'</code></pre></div>';}const cut=line.indexOf(' — ');return cut>0&&cut<60?'<p><strong>'+escapeHTML(line.slice(0,cut))+' — </strong>'+escapeHTML(line.slice(cut+3))+'</p>':'<p>'+escapeHTML(line)+'</p>';}).join(''):'';
  return '<details class="lesson academy-lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+escapeHTML(t.title)+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+paragraphs+'<div class="notice"><strong>PRACTICE / </strong>'+escapeHTML(t.practice)+'</div><div class="lesson-actions"><button type="button" class="button '+(isDone?'button-outline':'')+'" data-lesson="'+escapeHTML(t.lesson_id)+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const total=lessons.length,pct=Math.round(completed.size/total*100);
 const attemptSummary=lastAttempt?('LAST ASSESSMENT / '+lastAttempt.score+'/'+lastAttempt.total_questions+' · '+(lastAttempt.passed?'PASSED':'NOT YET PASSED')):'NO ASSESSMENT ATTEMPT RECORDED YET';
 const quizHTML=quiz.map((q,i)=>'<article class="assessment-question" data-assessment-question="'+escapeHTML(q.question_id)+'"><div class="eyebrow">QUESTION '+String(i+1).padStart(2,'0')+' / '+String(quiz.length).padStart(2,'0')+'</div><h4>'+escapeHTML(q.question)+'</h4><div class="quiz-options">'+q.options.map((o,j)=>'<button type="button" data-question-id="'+escapeHTML(q.question_id)+'" data-quiz-choice="'+j+'" aria-pressed="false">'+String.fromCharCode(65+j)+'. '+escapeHTML(o)+'</button>').join('')+'</div><p class="assessment-explanation" data-explanation-for="'+escapeHTML(q.question_id)+'" hidden></p></article>').join('');
 return pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),c.desc+' Each module includes in-depth technical material, named tools and their purpose, local or read-only command examples, two worked cases and an applied practice brief. Use commands only on systems you own or are explicitly authorized to assess.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+total+' LESSONS · '+quiz.length+' QUESTIONS')+
 '<section class="section"><div class="academy-progress-panel"><div class="eyebrow">YOUR MEMBER LEARNING RECORD</div><div class="academy-progress-heading"><h2>KEEP MOVING<br>FORWARD.</h2><strong id="course-progress-pct">'+pct+'%</strong></div><p id="course-progress-count">'+completed.size+' OF '+total+' LESSONS COMPLETE</p><div class="progress-track academy-progress-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill academy-progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><p class="academy-progress-note" id="course-progress-status" aria-live="polite">Your progress is saved to your signed-in account and follows you across devices.</p></div><div class="notice academy-course-safety"><strong>LAB SAFETY / </strong>Command examples are read-only or limited to localhost, synthetic artifacts and isolated training environments. Public accessibility is not permission. Do not substitute third-party targets or run disruptive actions without written authorization.</div><div class="path-list" style="margin-top:28px">'+lessonHTML+'</div><section class="quiz assessment-panel" data-quiz><div class="assessment-topline"><div><div class="eyebrow">FORMAL KNOWLEDGE ASSESSMENT / TRACK '+c.n+'</div><h3>ASSESS YOUR UNDERSTANDING.</h3></div><span class="assessment-standard">'+quiz.length+' QUESTIONS<br>70% PASS MARK</span></div><p class="assessment-intro">Select one answer for each question. Your submission is graded securely by the Academy database. You will receive a score and a short explanation for every answer.</p><p class="assessment-last" data-last-attempt>'+escapeHTML(attemptSummary)+'</p><div class="assessment-questions">'+quizHTML+'</div><div class="assessment-actions"><span id="assessment-progress" aria-live="polite">0 / '+quiz.length+' ANSWERED</span><button type="button" class="button" id="academy-quiz-submit" disabled>SUBMIT ASSESSMENT ↗</button><button type="button" class="button-outline" id="academy-quiz-retake" hidden>RETAKE ASSESSMENT ↻</button></div><div class="assessment-result" id="assessment-result" role="status" aria-live="polite"></div></section><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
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
  ['Website operation','This is a static GitHub Pages front end connected to Supabase Auth and a PostgreSQL database for member access, private Academy content and member-owned course progress. Contact links open third-party email or WhatsApp services.'],
  ['Local and account data','The personal security self-check and browser utilities run locally. Academy lessons and quizzes are fetched from protected Supabase tables only for authenticated members; course progress is stored against the signed-in member account.'],
  ['Limitations','Educational content and tools are not a formal audit, certification, legal opinion, monitoring service or guarantee of security. Findings and recommendations must be validated for the real environment.']
 ];
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('OUR OPERATING STANDARD','NO SHORTCUTS<br>WITH TRUST.','Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.')+'<div class="grid two">'+items.map((x,i)=>'<article class="card reveal"><span class="tag">POLICY / 0'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div></section><section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few important details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>What happens to my checkup and Academy progress?</summary><p>Your personal security checkup stays in this browser. Academy lesson completion is saved in Supabase under your signed-in account so it can follow you between devices. Authenticated page visits may also be recorded for the member activity console.</p></details><details><summary>Do I need an account for Academy lessons?</summary><p>Yes. You can browse the public course catalogue, but lessons and knowledge checks require a confirmed, signed-in member account. Certificates are not currently offered.</p></details><details><summary>How do I request a security assessment?</summary><p>Contact ZERO LABS with your organization, ownership context and objectives. Work can only proceed after suitability, written authorization and scope are agreed.</p></details></div></section>';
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
function initSecureCourse(lessons,quiz,userId,initialDone){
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
 renderProgress();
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
 academyProgressCache={};academyUnlockedCourses=[];academyIsAdmin=false;
 applyAcademyProgressToCards();
 const [progressResult,entitlementResult,profileResult]=await Promise.all([
  academySupabaseClient.from('academy_progress').select('course_id,completed_lessons').eq('user_id',session.user.id),
  academySupabaseClient.rpc('list_my_academy_entitlements'),
  academySupabaseClient.from('profiles').select('role').eq('id',session.user.id).maybeSingle()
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
 academyIsAdmin=profileResult?.data?.role==='admin';
 academyUnlockedCourses=academyIsAdmin?courses.filter(c=>c.isPremium).map(c=>c.id):(Array.isArray(entitlementResult.data)?entitlementResult.data:[]);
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
 if(main){main.innerHTML=coursePage(course,lessonResult.data,questionResult.data,done,attemptResult.data);initSecureCourse(lessonResult.data,questionResult.data,session.user.id,done);}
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
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.level+' '+course.time]));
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
 const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(finePointer&&!reducedMotion){
  $$('.card').forEach(card=>{
   card.addEventListener('pointermove',event=>{
    const rect=card.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;
    card.style.setProperty('--spot-x',(x*100).toFixed(1)+'%');
    card.style.setProperty('--spot-y',(y*100).toFixed(1)+'%');
    card.style.setProperty('--tilt-x',((x-.5)*.7).toFixed(2)+'deg');
    card.style.setProperty('--tilt-y',((.5-y)*.7).toFixed(2)+'deg');
   },{passive:true});
   card.addEventListener('pointerleave',()=>{
    card.style.setProperty('--spot-x','50%');
    card.style.setProperty('--spot-y','50%');
    card.style.setProperty('--tilt-x','0deg');
    card.style.setProperty('--tilt-y','0deg');
   },{passive:true});
  });
 }
}
shell();initGlobal();initSearch();
if(page==='academy')initAcademyCatalogue();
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
 #zl-admin-purchases{margin-top:24px;padding-top:18px;border-top:1px solid #d5d8d5}
 #zl-admin-purchase-list{display:grid;gap:10px;margin-top:12px}
 .zl-purchase-row{padding:13px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-purchase-row strong{display:block;color:#2348d8}
 .zl-purchase-row input{margin-top:8px}
 .zl-purchase-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
 .zl-purchase-row .zl-reject{background:transparent;color:#a13636;border-color:#c77b7b}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#2348d8}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="zl-auth-brand"><span class="brand-mark" aria-hidden="true">Z</span><div><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><div class="zl-auth-label">MEMBER IDENTITY</div></div></div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><div class="zl-password-field"><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" required placeholder="At least 8 characters"><button type="button" class="secondary" id="zl-auth-toggle-password" aria-label="Show password" aria-pressed="false">SHOW</button></div></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login" aria-pressed="true">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup" aria-pressed="false">CREATE ACCOUNT</button></div><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div id="zl-auth-feedback" data-state="info" role="status" aria-live="polite"></div><div id="zl-admin-area" hidden><div class="eyebrow">FOUNDER CONSOLE / OPERATIONS</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div><div id="zl-admin-purchases"><div class="eyebrow">PREMIUM ACADEMY / ENROLMENT REVIEW</div><h3>PAYMENT VERIFICATION QUEUE</h3><p>Verify payment outside this website before granting access. The approval action records your verified reference and unlocks only that member and course.</p><button type="button" class="secondary" id="zl-refresh-purchases">REFRESH PURCHASE REQUESTS</button><div id="zl-admin-purchase-list"></div></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=(msg,state='info')=>{$id('zl-auth-feedback').textContent=msg;$id('zl-auth-feedback').dataset.state=state;};
 let client=null,mode='login',busy=false,previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;panel.classList.add('open');$id('zl-auth-email').focus();};
 const close=()=>{panel.classList.remove('open');if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();};
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('open'))return;
  if(e.key==='Escape'){close();return;}
  if(e.key==='Tab'){
   const focusables=Array.from(panel.querySelectorAll('button:not([disabled]),input:not([disabled])')).filter(el=>el.offsetParent!==null);
   if(!focusables.length)return;
   const first=focusables[0],last=focusables[focusables.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
 });
 function setMode(next){
  mode=next;
  $id('zl-account-title').textContent=next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-name').required=next==='signup';
  $id('zl-auth-login').setAttribute('aria-pressed',String(next==='login'));
  $id('zl-auth-signup').setAttribute('aria-pressed',String(next==='signup'));
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-password').type='password';
  $id('zl-auth-toggle-password').textContent='SHOW';
  $id('zl-auth-toggle-password').setAttribute('aria-pressed','false');
  $id('zl-auth-toggle-password').setAttribute('aria-label','Show password');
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
 $id('zl-auth-toggle-password').addEventListener('click',()=>{const input=$id('zl-auth-password'),show=input.type==='password';input.type=show?'text':'password';$id('zl-auth-toggle-password').textContent=show?'HIDE':'SHOW';$id('zl-auth-toggle-password').setAttribute('aria-pressed',String(show));$id('zl-auth-toggle-password').setAttribute('aria-label',show?'Hide password':'Show password');});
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
 async function loadAdminPurchases(){
  const list=$id('zl-admin-purchase-list');
  if(!list)return;
  list.innerHTML='<div class="zl-event">Loading premium enrolment requests…</div>';
  const {data:requests,error}=await client.rpc('admin_list_academy_purchase_requests');
  if(error){list.textContent='Could not load purchase requests. Check founder permissions.';return;}
  if(!requests?.length){list.innerHTML='<div class="zl-event">No premium enrolment requests yet.</div>';return;}
  list.innerHTML=requests.map(row=>{
   const date=row.requested_at?new Date(row.requested_at).toLocaleString():'';
   const action=row.status==='pending'?'<label for="zl-ref-'+row.request_id+'">VERIFIED PAYMENT REFERENCE</label><input id="zl-ref-'+row.request_id+'" maxlength="120" autocomplete="off" placeholder="Enter transfer reference after verification"><div class="zl-purchase-actions"><button type="button" data-approve-purchase="'+row.request_id+'">VERIFY & UNLOCK</button><input id="zl-reason-'+row.request_id+'" maxlength="500" placeholder="Rejection reason"><button type="button" class="zl-reject" data-reject-purchase="'+row.request_id+'">REJECT</button></div>':'<div class="form-note">REVIEW / '+escapeHTML(row.status.toUpperCase())+(row.payment_reference?' · REF '+escapeHTML(row.payment_reference):'')+(row.review_note?' · '+escapeHTML(row.review_note):'')+'</div>';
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
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   $id('zl-account-title').textContent=mode==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
   $id('zl-auth-intro').textContent=mode==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
   $id('zl-auth-password').value='';
   academyProgressCache={};
   academyUnlockedCourses=[];
   academyIsAdmin=false;
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }else if(page==='academy'||page==='home'){applyAcademyProgressToCards();}
   return;
  }
  authButton.textContent='ACCOUNT';
  if(page==='course')await loadSecureCourse(session,request);
  else if(page==='academy'||page==='home')await refreshAcademyProgress(session,request);
  if(request!==academyLoadVersion)return;
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  const {data:profile}=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
  if(request!==academyLoadVersion)return;
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   await Promise.all([loadAdminEvents(),loadAdminPurchases()]);
  }else{$id('zl-admin-area').hidden=true;}
  if(!sessionStorage.getItem('zl_page_event_'+location.pathname)){
   sessionStorage.setItem('zl_page_event_'+location.pathname,'1');
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   academySupabaseClient=client;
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
  if(!email||!password){feedback('Enter your email and password.','error');return;}
  if(action==='signup'&&!displayName){feedback('Enter the display name for your member profile.','error');return;}
  if(password.length<8){feedback('Use a password with at least 8 characters.','error');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  $id('zl-auth-submit').textContent=action==='signup'?'CREATING ACCOUNT…':'VERIFYING ACCOUNT…';
  feedback('SECURELY CONNECTING…');
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName}}});
   }else{result=await client.auth.signInWithPassword({email,password});}
   if(result.error)throw result.error;
   if(action==='signup'&&!result.data.session){
    feedback('Account created. Check your inbox for the confirmation email before signing in.','success');
   }else{
    feedback(action==='signup'?'Account created. You are signed in.':'Signed in successfully.','success');
    if(result.data.session){await recordEvent(action==='signup'?'sign_up':'sign_in');await refreshSession(result.data.session);}
   }
  }catch(error){feedback(error.message||'Authentication failed.','error');}
  finally{busy=false;$id('zl-auth-submit').disabled=false;$id('zl-auth-submit').textContent=mode==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';}
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 ['zl-auth-name','zl-auth-email','zl-auth-password'].forEach(id=>$id(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();submitAuth(mode);}}));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  const {error}=await client.auth.signOut();
  if(error){feedback(error.message);return;}
  feedback('You have signed out.');
  await refreshSession(null);
 });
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

})();+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD</strong></div><div class="premium-price-row premium-admin-free" data-premium-admin="'+c.id+'" hidden><span>ADMIN ACCESS</span><strong>FREE</strong></div>':'';
 return '<a class="card reveal academy-course-card '+(c.isPremium?'academy-premium-card':'')+'" href="'+c.url+'" data-course-card="'+c.id+'" data-course-level="'+c.level+'" data-premium="'+(c.isPremium?'true':'false')+'"><span class="tag">TRACK '+c.n+' / '+c.level+(c.isPremium?' / PREMIUM':'')+'</span><h3>'+c.name+'</h3><p>'+c.desc+'</p>'+priceHTML+progressHTML+'<span class="more" data-course-cta="'+c.id+'">'+(c.isPremium&&!unlocked?'VIEW MASTERCLASS & ENROL ↗':pct===100?'REVISIT TRACK':'OPEN LEARNING PATH ↗')+'</span></a>';
}
function homePage(){
 const preview=courses.filter(c=>['foundations','container-kubernetes-security','ai-ml-security'].includes(c.id)).map(courseCard).join('');
 return hero('ZERO LABS / INDEPENDENT SECURITY OFFICE','SECURITY<br>WITHOUT THE<br><em>NOISE.</em>','Cybersecurity is more than tools and terminal windows. ZERO LABS makes security easier to understand through practical learning, responsible research and clear defensive thinking.','A focused independent initiative for curious minds, developers and organizations that value clarity over hype.',link('academy.html','EXPLORE THE ACADEMY ↗','button')+link('checkup.html','RUN A SECURITY CHECKUP','button-outline'))+
 '<section class="section">'+sectionHead('01 / THE ZERO APPROACH','LESS NOISE.<br>MORE SIGNAL.','A deliberately focused platform: learn the foundations, practice safely, understand your exposure and make better security decisions.')+'<div class="grid"><a class="card reveal" href="academy.html"><span class="tag">01 / LEARN</span><h3>Build real understanding.</h3><p>One hundred sixteen structured learning paths from foundations to expert practice, with protected lessons and graded knowledge checks.</p><span class="more">EXPLORE ACADEMY ↗</span></a><a class="card reveal" href="labs.html"><span class="tag">02 / PRACTICE</span><h3>Learn by doing — safely.</h3><p>Short browser-based scenarios that teach decision-making without touching real systems.</p><span class="more">ENTER THE LABS ↗</span></a><a class="card reveal" href="checkup.html"><span class="tag">03 / IMPROVE</span><h3>See what to strengthen.</h3><p>A privacy-first personal security checklist. Your selections stay in this browser.</p><span class="more">START YOUR CHECKUP ↗</span></a></div></section>'+
 '<div class="statrow"><div class="stat"><b>ACCOUNT</b><span>ACADEMY PROGRESS / SAVED TO YOUR MEMBER PROFILE</span></div><div class="stat"><b>PRIVATE</b><span>CHECKUP ANSWERS / NOT SENT TO ZERO LABS</span></div><div class="stat"><b>OFFLINE</b><span>CORE PAGES / AVAILABLE AFTER CACHING ON SUPPORTED BROWSERS</span></div></div>'+
 '<section class="section">'+sectionHead('02 / LEARNING SYSTEM','START WITH<br>THE FUNDAMENTALS.','One hundred sixteen learning tracks. Clear topics. Practical exercises. Sign in to access protected lessons, graded assessments and your learning workspace.')+'<div class="grid">'+preview+'</div><p style="margin-top:22px">'+link('academy.html','VIEW ALL ONE HUNDRED SIXTEEN LEARNING TRACKS ↗','button-outline')+'</p></section>'+
 '<section class="section premium-home-section">'+sectionHead('03 / PREMIUM MASTERCLASSES','GO BEYOND THE<br>STANDARD CURRICULUM.','Expert programmes for advanced security engineering, controlled defensive validation, AI product assurance and executive leadership. Members purchase separately; administrator accounts receive complimentary access to every premium masterclass.')+'<div class="grid academy-course-grid">'+courses.filter(c=>c.isPremium).map(courseCard).join('')+'</div><p style="margin-top:22px">'+link('academy.html','EXPLORE ALL PREMIUM MASTERCLASSES ↗','button-outline')+'</p></section>'+
 '<section class="feature-band"><div class="eyebrow">ZERO SIGNAL / PRIVATE BY DESIGN</div><h2>YOUR NEXT STEP<br>SHOULD BE CLEAR.</h2><p>Run the ZERO LABS Security Baseline. Review everyday safeguards, mark what you already have in place and get a simple list of what to improve next. It is a learning checklist, not a certification or a formal security assessment.</p>'+link('checkup.html','START THE 3-MINUTE CHECKUP ↗','button')+'</section>'+
 '<section class="section">'+sectionHead('04 / SERVICES','THOUGHTFUL SECURITY.<br>DEFINED SCOPE.','For organizations and creators seeking practical security guidance. Every engagement starts with ownership, authorization, scope and a clear deliverable.')+'<div class="grid two"><a class="card reveal" href="services.html"><span class="tag">FOR ORGANIZATIONS</span><h3>Review the things that matter.</h3><p>Explore application, network and security-posture review options, subject to written authorization and capability fit.</p><span class="more">VIEW SERVICE APPROACH ↗</span></a><a class="card reveal" href="contact.html"><span class="tag">START A CONVERSATION</span><h3>Bring a clear question.</h3><p>Tell us what you want to learn or protect. We will start with context, boundaries and the right next step.</p><span class="more">CONTACT ZERO LABS ↗</span></a></div></section>'+
 '<div class="notice"><strong>ETHICS IS THE BASELINE.</strong> All security testing must be limited to systems you own or have explicit written permission to assess. ZERO LABS does not provide unauthorized access, covert tracking, subscriber lookups or private-data services.</div>';
}
function academyOverview(){
 const totalLessons=courses.filter(c=>!c.isPremium).reduce((sum,c)=>sum+c.lessonCount,0);
 return '<section class="academy-overview" aria-label="Your Academy progress"><div class="academy-overview-heading"><div><div class="eyebrow">MEMBER WORKSPACE / YOUR LEARNING</div><h2>YOUR PROGRESS.<br>YOUR NEXT MOVE.</h2></div><p id="academy-overview-message" aria-live="polite">Sign in to see your saved learning activity and progress across all tracks.</p></div><div class="academy-overview-metrics"><div><strong id="academy-overview-completed">0</strong><span>LESSONS COMPLETED</span></div><div><strong id="academy-overview-active">0</strong><span>TRACKS IN PROGRESS</span></div><div><strong id="academy-overview-finished">0</strong><span>TRACKS COMPLETED</span></div><div><strong id="academy-overview-total">'+totalLessons+'</strong><span>LESSONS AVAILABLE</span></div></div><div class="academy-overview-track" role="progressbar" aria-label="Overall Academy lesson completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="academy-overview-fill"></span></div><div class="academy-overview-foot"><span>OVERALL LEARNING COMPLETION</span><strong id="academy-overview-percent">0%</strong></div></section>';
}
function academyPage(){
 const levels=['BEGINNER','INTERMEDIATE','ADVANCED','EXPERT'];
 const labels={
  BEGINNER:['01 / BEGINNER / FOUNDATION / 03 TRACKS','BUILD YOUR FIRST SECURITY SKILLS.','Start with core concepts, Linux and networking. Establish a strong base before moving into specialist work.'],
  INTERMEDIATE:['02 / INTERMEDIATE / PRACTICE / 03 TRACKS','TURN KNOWLEDGE INTO METHOD.','Develop practical skills in web defence, investigations and privacy-aware research.'],
  ADVANCED:['03 / ADVANCED / ENGINEERING / 08 TRACKS','DESIGN, BUILD AND RESPOND.','Move into identity, application, mobile, cloud, container, detection and incident-response engineering.'],
  EXPERT:['04 / EXPERT / ARCHITECTURE / 04 STANDARD TRACKS','LEAD SECURITY AT SCALE.','Work through AI security, enterprise architecture, identity strategy and risk governance.']
 };
 const tiers=levels.map(level=>{
  const list=courses.filter(c=>!c.isPremium&&c.level===level);
  const meta=labels[level];
  return '<section class="section academy-tier" data-academy-tier="'+level+'">'+sectionHead(meta[0],meta[1],meta[2])+'<div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const totalLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 const premiumTier='<section class="section academy-premium-tier" data-premium-tier>'+sectionHead('05 / PREMIUM / EXPERT MASTERCLASSES','SPECIALIST KNOWLEDGE.<br>MEMBER-VERIFIED ACCESS.','Ninety-eight expert masterclasses, each with eight in-depth lessons and a ten-question graded assessment. Standard members complete the purchase-verification process; administrator accounts receive free access automatically.')+'<div class="grid academy-course-grid">'+courses.filter(c=>c.isPremium).map(courseCard).join('')+'</div><div class="premium-enrolment-note"><strong>HOW PREMIUM ACCESS WORKS</strong><span>Standard members request enrolment, arrange payment separately and wait for verification. Administrator accounts can open every masterclass at no charge.</span></div></section>';
 return pageHero('THE ACADEMY / MEMBER LEARNING','BUILD YOUR<br>SECURITY THINKING.','A 116-track cybersecurity curriculum, from first principles to advanced engineering and expert architecture. Member accounts unlock protected lessons, graded assessments and cross-device progress.','116 LEARNING TRACKS<br>4 COMPETENCY LEVELS<br>'+totalLessons+' STRUCTURED LESSONS<br>MEMBER ACCESS REQUIRED')+
 '<section class="academy-catalogue-tools"><div class="academy-catalogue-intro"><div><div class="eyebrow">ACADEMY / COURSE FINDER</div><h2>FIND YOUR<br>NEXT DISCIPLINE.</h2></div><p>Search by subject or filter by level. Track structure varies by level: foundation courses include four lessons and five-question assessments; specialist tracks include six lessons and eight-question assessments.</p></div><div class="academy-filter-bar"><label class="academy-search-field"><span>SEARCH THE CATALOGUE</span><input type="search" id="academy-course-search" placeholder="Try identity, mobile, AI, cloud…" autocomplete="off"></label><label class="academy-level-field"><span>COMPETENCY LEVEL</span><select id="academy-level-filter"><option value="ALL">ALL LEVELS</option><option value="BEGINNER">BEGINNER</option><option value="INTERMEDIATE">INTERMEDIATE</option><option value="ADVANCED">ADVANCED</option><option value="EXPERT">EXPERT</option></select></label><button type="button" class="academy-clear-filter" id="academy-clear-filter">CLEAR FILTERS</button></div><div class="academy-filter-status"><span id="academy-results-count" aria-live="polite">'+courses.length+' TRACKS AVAILABLE</span><span>MIXED TRACK LENGTHS · GRADED ASSESSMENTS · 70% PASS MARK</span></div></section>'+
 academyOverview()+tiers+premiumTier+
 '<section class="section academy-pathways"><div class="eyebrow">ZERO LABS / RECOMMENDED PROGRESSION</div><h2>LEARN IN THE<br>RIGHT SEQUENCE.</h2><div class="academy-pathway-grid"><article><span>01</span><h3>FOUNDATION</h3><p>Cybersecurity Foundations → Linux → Networking.</p></article><article><span>02</span><h3>APPLICATION</h3><p>Web Security → Secure Software Engineering → Mobile Security.</p></article><article><span>03</span><h3>OPERATIONS</h3><p>Forensics → Incident Response → Detection Engineering.</p></article><article><span>04</span><h3>ARCHITECTURE</h3><p>Identity → Cloud → Kubernetes → Zero Trust → AI Security → GRC.</p></article></div></section>'+
 '<div class="notice"><strong>ASSESSMENT STANDARD:</strong> Every track includes a graded assessment with explanations and a 70% pass mark. Foundation and intermediate tracks have five questions; advanced and expert tracks have eight. Results and lesson progress are saved to your member account. Completion is educational progress, not a professional certification or job guarantee.</div>';
}
function initAcademyCatalogue(){
 const search=$('#academy-course-search'),level=$('#academy-level-filter'),clear=$('#academy-clear-filter'),count=$('#academy-results-count');
 if(!search||!level||!count)return;
 const cards=$$('[data-course-card]');
 const tiers=$$('[data-academy-tier]');
 const premiumTier=$('[data-premium-tier]');
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=level.value;
  let visible=0;
  cards.forEach(card=>{
   const matchesText=!query||card.textContent.toLowerCase().includes(query);
   const matchesLevel=selected==='ALL'||card.dataset.courseLevel===selected;
   const show=matchesText&&matchesLevel;
   card.hidden=!show;
   if(show)visible++;
  });
  tiers.forEach(tier=>{tier.hidden=!Array.from(tier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  if(premiumTier)premiumTier.hidden=!Array.from(premiumTier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);
  count.textContent=visible+' OF '+cards.length+' TRACKS SHOWN';
 }
 search.addEventListener('input',filter);
 level.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';level.value='ALL';filter();search.focus();});
 filter();
}
function updateAcademyOverview(){
 const visibleCourses=courses.filter(c=>!c.isPremium||academyUnlockedCourses.includes(c.id));
 const totalLessons=visibleCourses.reduce((sum,c)=>sum+c.lessonCount,0);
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
 const totalNode=$('#academy-overview-total');if(totalNode)totalNode.textContent=String(totalLessons);
 nodes[4].style.width=percent+'%';
 const track=nodes[4].parentElement;
 if(track)track.setAttribute('aria-valuenow',String(percent));
 nodes[5].textContent=completed?'You have completed '+completed+' of '+totalLessons+' lessons across your member learning workspace.':'Sign in to load your saved progress, or start with a foundation track.';
}
function courseAccessGate(){
 return pageHero('THE ACADEMY / MEMBER ACCESS','YOUR LEARNING<br>STARTS HERE.','ZERO LABS Academy lessons, quizzes and learning progress are available to signed-in members. Create an account or sign in to continue.','MEMBER ACCESS REQUIRED<br>EMAIL CONFIRMATION MAY APPLY<br>SECURE ACCOUNT SESSION')+
 '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / ACADEMY ACCESS</div><h2 class="page-title" style="font-size:clamp(34px,4.5vw,54px);margin:12px 0 18px">SIGN IN TO<br>CONTINUE LEARNING.</h2><p class="hero-lead">Your account lets you access course lessons, knowledge checks and your learning workspace.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div><p class="form-note" style="margin-top:20px">Already registered? Sign in with your confirmed email address. Never share your password or verification codes.</p></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>LEARN WITH AN ACCOUNT.</h3><p>Access is checked when this page loads and when your authentication session changes. Sign out to close access.</p><div class="notice">For your protection, use a unique password and keep your email account secured with multi-factor authentication.</div></aside></div></section>';
}
function premiumCoursePage(c,status){
 const pending=status?.status==='pending',rejected=status?.status==='rejected';
 const price='PKR '+Number(c.pricePkr).toLocaleString('en-PK');
 const statusText=pending?'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':rejected?'YOUR PREVIOUS REQUEST WAS NOT APPROVED. REVIEW THE NOTE BELOW OR CONTACT THE TEAM.':'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.';
 const note=rejected&&status?.review_note?'<p class="premium-review-note"><strong>REVIEW NOTE / </strong>'+escapeHTML(status.review_note)+'</p>':'';
 return pageHero('ACADEMY / PREMIUM MASTERCLASS','ADVANCED<br>ACCESS. VERIFIED.','This expert programme includes eight protected lessons, applied briefs and a ten-question graded assessment. Access is checked against your member account on the database.',c.level+' MASTERCLASS<br>'+c.time+' ESTIMATED<br>'+price+' / COURSE FEE')+
 '<section class="section premium-paywall-section"><div class="premium-paywall-card"><div class="eyebrow">ZERO LABS / PREMIUM ENROLMENT</div><div class="premium-paywall-header"><div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p></div><strong>'+price+'</strong></div><div class="premium-feature-grid"><div><b>08</b><span>PROTECTED LESSONS</span></div><div><b>10</b><span>GRADED QUESTIONS</span></div><div><b>70%</b><span>PASS MARK</span></div><div><b>01</b><span>ACCOUNT-BOUND ENROLMENT</span></div></div><div class="premium-access-status" id="academy-premium-status" role="status" aria-live="polite">'+statusText+'</div>'+note+'<div class="hero-ctas"><button type="button" class="button" id="academy-premium-request" '+(pending?'disabled':'')+'>'+(pending?'ENROLMENT REQUEST SENT':'REQUEST PURCHASE DETAILS ↗')+'</button><a class="button-outline" href="mailto:zerolabs.sec@gmail.com?subject='+encodeURIComponent('ZERO LABS Premium Enrolment — '+c.name)+'">CONTACT ENROLMENT TEAM</a></div><p class="premium-payment-disclaimer">This request does not charge you or unlock the course. Payment instructions are arranged separately. Access is enabled only after the founder team verifies payment. Never send card numbers, passwords or verification codes by email.</p></div><p style="margin-top:24px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
}
function initPremiumCoursePurchase(c,status){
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
   if(feedback)feedback.textContent='Request received for '+('PKR '+Number(data.amount_pkr||c.pricePkr).toLocaleString('en-PK'))+'. This is not a payment. Contact zerolabs.sec@gmail.com for payment instructions; access remains locked until payment is verified.';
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
function coursePage(c,lessons,quiz,done,lastAttempt){
 const completed=new Set(done);
 const lessonHTML=lessons.map((t,i)=>{
  const isDone=completed.has(t.lesson_id);
  const paragraphs=Array.isArray(t.content)?t.content.map(x=>{const line=String(x);if(line.startsWith('COMMANDS — ')){const code=line.slice('COMMANDS — '.length);return '<div class="lesson-code-block"><div class="eyebrow">COMMAND REFERENCE / LOCAL LAB ONLY</div><pre><code>'+escapeHTML(code)+'</code></pre></div>';}const cut=line.indexOf(' — ');return cut>0&&cut<60?'<p><strong>'+escapeHTML(line.slice(0,cut))+' — </strong>'+escapeHTML(line.slice(cut+3))+'</p>':'<p>'+escapeHTML(line)+'</p>';}).join(''):'';
  return '<details class="lesson academy-lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+escapeHTML(t.title)+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+paragraphs+'<div class="notice"><strong>PRACTICE / </strong>'+escapeHTML(t.practice)+'</div><div class="lesson-actions"><button type="button" class="button '+(isDone?'button-outline':'')+'" data-lesson="'+escapeHTML(t.lesson_id)+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const total=lessons.length,pct=Math.round(completed.size/total*100);
 const attemptSummary=lastAttempt?('LAST ASSESSMENT / '+lastAttempt.score+'/'+lastAttempt.total_questions+' · '+(lastAttempt.passed?'PASSED':'NOT YET PASSED')):'NO ASSESSMENT ATTEMPT RECORDED YET';
 const quizHTML=quiz.map((q,i)=>'<article class="assessment-question" data-assessment-question="'+escapeHTML(q.question_id)+'"><div class="eyebrow">QUESTION '+String(i+1).padStart(2,'0')+' / '+String(quiz.length).padStart(2,'0')+'</div><h4>'+escapeHTML(q.question)+'</h4><div class="quiz-options">'+q.options.map((o,j)=>'<button type="button" data-question-id="'+escapeHTML(q.question_id)+'" data-quiz-choice="'+j+'" aria-pressed="false">'+String.fromCharCode(65+j)+'. '+escapeHTML(o)+'</button>').join('')+'</div><p class="assessment-explanation" data-explanation-for="'+escapeHTML(q.question_id)+'" hidden></p></article>').join('');
 return pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),c.desc+' Each module includes in-depth technical material, named tools and their purpose, local or read-only command examples, two worked cases and an applied practice brief. Use commands only on systems you own or are explicitly authorized to assess.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+total+' LESSONS · '+quiz.length+' QUESTIONS')+
 '<section class="section"><div class="academy-progress-panel"><div class="eyebrow">YOUR MEMBER LEARNING RECORD</div><div class="academy-progress-heading"><h2>KEEP MOVING<br>FORWARD.</h2><strong id="course-progress-pct">'+pct+'%</strong></div><p id="course-progress-count">'+completed.size+' OF '+total+' LESSONS COMPLETE</p><div class="progress-track academy-progress-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill academy-progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><p class="academy-progress-note" id="course-progress-status" aria-live="polite">Your progress is saved to your signed-in account and follows you across devices.</p></div><div class="notice academy-course-safety"><strong>LAB SAFETY / </strong>Command examples are read-only or limited to localhost, synthetic artifacts and isolated training environments. Public accessibility is not permission. Do not substitute third-party targets or run disruptive actions without written authorization.</div><div class="path-list" style="margin-top:28px">'+lessonHTML+'</div><section class="quiz assessment-panel" data-quiz><div class="assessment-topline"><div><div class="eyebrow">FORMAL KNOWLEDGE ASSESSMENT / TRACK '+c.n+'</div><h3>ASSESS YOUR UNDERSTANDING.</h3></div><span class="assessment-standard">'+quiz.length+' QUESTIONS<br>70% PASS MARK</span></div><p class="assessment-intro">Select one answer for each question. Your submission is graded securely by the Academy database. You will receive a score and a short explanation for every answer.</p><p class="assessment-last" data-last-attempt>'+escapeHTML(attemptSummary)+'</p><div class="assessment-questions">'+quizHTML+'</div><div class="assessment-actions"><span id="assessment-progress" aria-live="polite">0 / '+quiz.length+' ANSWERED</span><button type="button" class="button" id="academy-quiz-submit" disabled>SUBMIT ASSESSMENT ↗</button><button type="button" class="button-outline" id="academy-quiz-retake" hidden>RETAKE ASSESSMENT ↻</button></div><div class="assessment-result" id="assessment-result" role="status" aria-live="polite"></div></section><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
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
  ['Website operation','This is a static GitHub Pages front end connected to Supabase Auth and a PostgreSQL database for member access, private Academy content and member-owned course progress. Contact links open third-party email or WhatsApp services.'],
  ['Local and account data','The personal security self-check and browser utilities run locally. Academy lessons and quizzes are fetched from protected Supabase tables only for authenticated members; course progress is stored against the signed-in member account.'],
  ['Limitations','Educational content and tools are not a formal audit, certification, legal opinion, monitoring service or guarantee of security. Findings and recommendations must be validated for the real environment.']
 ];
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('OUR OPERATING STANDARD','NO SHORTCUTS<br>WITH TRUST.','Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.')+'<div class="grid two">'+items.map((x,i)=>'<article class="card reveal"><span class="tag">POLICY / 0'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div></section><section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few important details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>What happens to my checkup and Academy progress?</summary><p>Your personal security checkup stays in this browser. Academy lesson completion is saved in Supabase under your signed-in account so it can follow you between devices. Authenticated page visits may also be recorded for the member activity console.</p></details><details><summary>Do I need an account for Academy lessons?</summary><p>Yes. You can browse the public course catalogue, but lessons and knowledge checks require a confirmed, signed-in member account. Certificates are not currently offered.</p></details><details><summary>How do I request a security assessment?</summary><p>Contact ZERO LABS with your organization, ownership context and objectives. Work can only proceed after suitability, written authorization and scope are agreed.</p></details></div></section>';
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
function initSecureCourse(lessons,quiz,userId,initialDone){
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
 renderProgress();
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
 academyProgressCache={};academyUnlockedCourses=[];academyIsAdmin=false;
 applyAcademyProgressToCards();
 const [progressResult,entitlementResult,profileResult]=await Promise.all([
  academySupabaseClient.from('academy_progress').select('course_id,completed_lessons').eq('user_id',session.user.id),
  academySupabaseClient.rpc('list_my_academy_entitlements'),
  academySupabaseClient.from('profiles').select('role').eq('id',session.user.id).maybeSingle()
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
 academyIsAdmin=profileResult?.data?.role==='admin';
 academyUnlockedCourses=academyIsAdmin?courses.filter(c=>c.isPremium).map(c=>c.id):(Array.isArray(entitlementResult.data)?entitlementResult.data:[]);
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
 if(main){main.innerHTML=coursePage(course,lessonResult.data,questionResult.data,done,attemptResult.data);initSecureCourse(lessonResult.data,questionResult.data,session.user.id,done);}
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
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.level+' '+course.time]));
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
 const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(finePointer&&!reducedMotion){
  $$('.card').forEach(card=>{
   card.addEventListener('pointermove',event=>{
    const rect=card.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;
    card.style.setProperty('--spot-x',(x*100).toFixed(1)+'%');
    card.style.setProperty('--spot-y',(y*100).toFixed(1)+'%');
    card.style.setProperty('--tilt-x',((x-.5)*.7).toFixed(2)+'deg');
    card.style.setProperty('--tilt-y',((.5-y)*.7).toFixed(2)+'deg');
   },{passive:true});
   card.addEventListener('pointerleave',()=>{
    card.style.setProperty('--spot-x','50%');
    card.style.setProperty('--spot-y','50%');
    card.style.setProperty('--tilt-x','0deg');
    card.style.setProperty('--tilt-y','0deg');
   },{passive:true});
  });
 }
}
shell();initGlobal();initSearch();
if(page==='academy')initAcademyCatalogue();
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
 #zl-admin-purchases{margin-top:24px;padding-top:18px;border-top:1px solid #d5d8d5}
 #zl-admin-purchase-list{display:grid;gap:10px;margin-top:12px}
 .zl-purchase-row{padding:13px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-purchase-row strong{display:block;color:#2348d8}
 .zl-purchase-row input{margin-top:8px}
 .zl-purchase-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
 .zl-purchase-row .zl-reject{background:transparent;color:#a13636;border-color:#c77b7b}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#2348d8}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="zl-auth-brand"><span class="brand-mark" aria-hidden="true">Z</span><div><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><div class="zl-auth-label">MEMBER IDENTITY</div></div></div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><div class="zl-password-field"><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" required placeholder="At least 8 characters"><button type="button" class="secondary" id="zl-auth-toggle-password" aria-label="Show password" aria-pressed="false">SHOW</button></div></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login" aria-pressed="true">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup" aria-pressed="false">CREATE ACCOUNT</button></div><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div id="zl-auth-feedback" data-state="info" role="status" aria-live="polite"></div><div id="zl-admin-area" hidden><div class="eyebrow">FOUNDER CONSOLE / OPERATIONS</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div><div id="zl-admin-purchases"><div class="eyebrow">PREMIUM ACADEMY / ENROLMENT REVIEW</div><h3>PAYMENT VERIFICATION QUEUE</h3><p>Verify payment outside this website before granting access. The approval action records your verified reference and unlocks only that member and course.</p><button type="button" class="secondary" id="zl-refresh-purchases">REFRESH PURCHASE REQUESTS</button><div id="zl-admin-purchase-list"></div></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=(msg,state='info')=>{$id('zl-auth-feedback').textContent=msg;$id('zl-auth-feedback').dataset.state=state;};
 let client=null,mode='login',busy=false,previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;panel.classList.add('open');$id('zl-auth-email').focus();};
 const close=()=>{panel.classList.remove('open');if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();};
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('open'))return;
  if(e.key==='Escape'){close();return;}
  if(e.key==='Tab'){
   const focusables=Array.from(panel.querySelectorAll('button:not([disabled]),input:not([disabled])')).filter(el=>el.offsetParent!==null);
   if(!focusables.length)return;
   const first=focusables[0],last=focusables[focusables.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
 });
 function setMode(next){
  mode=next;
  $id('zl-account-title').textContent=next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-name').required=next==='signup';
  $id('zl-auth-login').setAttribute('aria-pressed',String(next==='login'));
  $id('zl-auth-signup').setAttribute('aria-pressed',String(next==='signup'));
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-password').type='password';
  $id('zl-auth-toggle-password').textContent='SHOW';
  $id('zl-auth-toggle-password').setAttribute('aria-pressed','false');
  $id('zl-auth-toggle-password').setAttribute('aria-label','Show password');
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
 $id('zl-auth-toggle-password').addEventListener('click',()=>{const input=$id('zl-auth-password'),show=input.type==='password';input.type=show?'text':'password';$id('zl-auth-toggle-password').textContent=show?'HIDE':'SHOW';$id('zl-auth-toggle-password').setAttribute('aria-pressed',String(show));$id('zl-auth-toggle-password').setAttribute('aria-label',show?'Hide password':'Show password');});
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
 async function loadAdminPurchases(){
  const list=$id('zl-admin-purchase-list');
  if(!list)return;
  list.innerHTML='<div class="zl-event">Loading premium enrolment requests…</div>';
  const {data:requests,error}=await client.rpc('admin_list_academy_purchase_requests');
  if(error){list.textContent='Could not load purchase requests. Check founder permissions.';return;}
  if(!requests?.length){list.innerHTML='<div class="zl-event">No premium enrolment requests yet.</div>';return;}
  list.innerHTML=requests.map(row=>{
   const date=row.requested_at?new Date(row.requested_at).toLocaleString():'';
   const action=row.status==='pending'?'<label for="zl-ref-'+row.request_id+'">VERIFIED PAYMENT REFERENCE</label><input id="zl-ref-'+row.request_id+'" maxlength="120" autocomplete="off" placeholder="Enter transfer reference after verification"><div class="zl-purchase-actions"><button type="button" data-approve-purchase="'+row.request_id+'">VERIFY & UNLOCK</button><input id="zl-reason-'+row.request_id+'" maxlength="500" placeholder="Rejection reason"><button type="button" class="zl-reject" data-reject-purchase="'+row.request_id+'">REJECT</button></div>':'<div class="form-note">REVIEW / '+escapeHTML(row.status.toUpperCase())+(row.payment_reference?' · REF '+escapeHTML(row.payment_reference):'')+(row.review_note?' · '+escapeHTML(row.review_note):'')+'</div>';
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
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   $id('zl-account-title').textContent=mode==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
   $id('zl-auth-intro').textContent=mode==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
   $id('zl-auth-password').value='';
   academyProgressCache={};
   academyUnlockedCourses=[];
   academyIsAdmin=false;
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }else if(page==='academy'||page==='home'){applyAcademyProgressToCards();}
   return;
  }
  authButton.textContent='ACCOUNT';
  if(page==='course')await loadSecureCourse(session,request);
  else if(page==='academy'||page==='home')await refreshAcademyProgress(session,request);
  if(request!==academyLoadVersion)return;
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  const {data:profile}=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
  if(request!==academyLoadVersion)return;
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   await Promise.all([loadAdminEvents(),loadAdminPurchases()]);
  }else{$id('zl-admin-area').hidden=true;}
  if(!sessionStorage.getItem('zl_page_event_'+location.pathname)){
   sessionStorage.setItem('zl_page_event_'+location.pathname,'1');
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   academySupabaseClient=client;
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
  if(!email||!password){feedback('Enter your email and password.','error');return;}
  if(action==='signup'&&!displayName){feedback('Enter the display name for your member profile.','error');return;}
  if(password.length<8){feedback('Use a password with at least 8 characters.','error');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  $id('zl-auth-submit').textContent=action==='signup'?'CREATING ACCOUNT…':'VERIFYING ACCOUNT…';
  feedback('SECURELY CONNECTING…');
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName}}});
   }else{result=await client.auth.signInWithPassword({email,password});}
   if(result.error)throw result.error;
   if(action==='signup'&&!result.data.session){
    feedback('Account created. Check your inbox for the confirmation email before signing in.','success');
   }else{
    feedback(action==='signup'?'Account created. You are signed in.':'Signed in successfully.','success');
    if(result.data.session){await recordEvent(action==='signup'?'sign_up':'sign_in');await refreshSession(result.data.session);}
   }
  }catch(error){feedback(error.message||'Authentication failed.','error');}
  finally{busy=false;$id('zl-auth-submit').disabled=false;$id('zl-auth-submit').textContent=mode==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';}
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 ['zl-auth-name','zl-auth-email','zl-auth-password'].forEach(id=>$id(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();submitAuth(mode);}}));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  const {error}=await client.auth.signOut();
  if(error){feedback(error.message);return;}
  feedback('You have signed out.');
  await refreshSession(null);
 });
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

})();+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD';
 const statusText=pending?'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':rejected?'YOUR PREVIOUS REQUEST WAS NOT APPROVED. REVIEW THE NOTE BELOW OR CONTACT THE TEAM.':'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.';
 const note=rejected&&status?.review_note?'<p class="premium-review-note"><strong>REVIEW NOTE / </strong>'+escapeHTML(status.review_note)+'</p>':'';
 return pageHero('ACADEMY / PREMIUM MASTERCLASS','ADVANCED<br>ACCESS. VERIFIED.','This expert programme includes eight protected lessons, applied briefs and a ten-question graded assessment. Access is checked against your member account on the database.',c.level+' MASTERCLASS<br>'+c.time+' ESTIMATED<br>'+price+' / COURSE FEE')+
 '<section class="section premium-paywall-section"><div class="premium-paywall-card"><div class="eyebrow">ZERO LABS / PREMIUM ENROLMENT</div><div class="premium-paywall-header"><div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p></div><strong>'+price+'</strong></div><div class="premium-feature-grid"><div><b>08</b><span>PROTECTED LESSONS</span></div><div><b>10</b><span>GRADED QUESTIONS</span></div><div><b>70%</b><span>PASS MARK</span></div><div><b>01</b><span>ACCOUNT-BOUND ENROLMENT</span></div></div><div class="premium-access-status" id="academy-premium-status" role="status" aria-live="polite">'+statusText+'</div>'+note+'<div class="hero-ctas"><button type="button" class="button" id="academy-premium-request" '+(pending?'disabled':'')+'>'+(pending?'ENROLMENT REQUEST SENT':'REQUEST PURCHASE DETAILS ↗')+'</button><a class="button-outline" href="mailto:zerolabs.sec@gmail.com?subject='+encodeURIComponent('ZERO LABS Premium Enrolment — '+c.name)+'">CONTACT ENROLMENT TEAM</a></div><p class="premium-payment-disclaimer">This request does not charge you or unlock the course. Payment instructions are arranged separately. Access is enabled only after the founder team verifies payment. Never send card numbers, passwords or verification codes by email.</p></div><p style="margin-top:24px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
}
function initPremiumCoursePurchase(c,status){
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
   if(feedback)feedback.textContent='Request received for '+('PKR '+Number(data.amount_pkr||c.pricePkr).toLocaleString('en-PK'))+'. This is not a payment. Contact zerolabs.sec@gmail.com for payment instructions; access remains locked until payment is verified.';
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
function coursePage(c,lessons,quiz,done,lastAttempt){
 const completed=new Set(done);
 const lessonHTML=lessons.map((t,i)=>{
  const isDone=completed.has(t.lesson_id);
  const paragraphs=Array.isArray(t.content)?t.content.map(x=>{const line=String(x);if(line.startsWith('COMMANDS — ')){const code=line.slice('COMMANDS — '.length);return '<div class="lesson-code-block"><div class="eyebrow">COMMAND REFERENCE / LOCAL LAB ONLY</div><pre><code>'+escapeHTML(code)+'</code></pre></div>';}const cut=line.indexOf(' — ');return cut>0&&cut<60?'<p><strong>'+escapeHTML(line.slice(0,cut))+' — </strong>'+escapeHTML(line.slice(cut+3))+'</p>':'<p>'+escapeHTML(line)+'</p>';}).join(''):'';
  return '<details class="lesson academy-lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+escapeHTML(t.title)+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+paragraphs+'<div class="notice"><strong>PRACTICE / </strong>'+escapeHTML(t.practice)+'</div><div class="lesson-actions"><button type="button" class="button '+(isDone?'button-outline':'')+'" data-lesson="'+escapeHTML(t.lesson_id)+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const total=lessons.length,pct=Math.round(completed.size/total*100);
 const attemptSummary=lastAttempt?('LAST ASSESSMENT / '+lastAttempt.score+'/'+lastAttempt.total_questions+' · '+(lastAttempt.passed?'PASSED':'NOT YET PASSED')):'NO ASSESSMENT ATTEMPT RECORDED YET';
 const quizHTML=quiz.map((q,i)=>'<article class="assessment-question" data-assessment-question="'+escapeHTML(q.question_id)+'"><div class="eyebrow">QUESTION '+String(i+1).padStart(2,'0')+' / '+String(quiz.length).padStart(2,'0')+'</div><h4>'+escapeHTML(q.question)+'</h4><div class="quiz-options">'+q.options.map((o,j)=>'<button type="button" data-question-id="'+escapeHTML(q.question_id)+'" data-quiz-choice="'+j+'" aria-pressed="false">'+String.fromCharCode(65+j)+'. '+escapeHTML(o)+'</button>').join('')+'</div><p class="assessment-explanation" data-explanation-for="'+escapeHTML(q.question_id)+'" hidden></p></article>').join('');
 return pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),c.desc+' Each module includes in-depth technical material, named tools and their purpose, local or read-only command examples, two worked cases and an applied practice brief. Use commands only on systems you own or are explicitly authorized to assess.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+total+' LESSONS · '+quiz.length+' QUESTIONS')+
 '<section class="section"><div class="academy-progress-panel"><div class="eyebrow">YOUR MEMBER LEARNING RECORD</div><div class="academy-progress-heading"><h2>KEEP MOVING<br>FORWARD.</h2><strong id="course-progress-pct">'+pct+'%</strong></div><p id="course-progress-count">'+completed.size+' OF '+total+' LESSONS COMPLETE</p><div class="progress-track academy-progress-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill academy-progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><p class="academy-progress-note" id="course-progress-status" aria-live="polite">Your progress is saved to your signed-in account and follows you across devices.</p></div><div class="notice academy-course-safety"><strong>LAB SAFETY / </strong>Command examples are read-only or limited to localhost, synthetic artifacts and isolated training environments. Public accessibility is not permission. Do not substitute third-party targets or run disruptive actions without written authorization.</div><div class="path-list" style="margin-top:28px">'+lessonHTML+'</div><section class="quiz assessment-panel" data-quiz><div class="assessment-topline"><div><div class="eyebrow">FORMAL KNOWLEDGE ASSESSMENT / TRACK '+c.n+'</div><h3>ASSESS YOUR UNDERSTANDING.</h3></div><span class="assessment-standard">'+quiz.length+' QUESTIONS<br>70% PASS MARK</span></div><p class="assessment-intro">Select one answer for each question. Your submission is graded securely by the Academy database. You will receive a score and a short explanation for every answer.</p><p class="assessment-last" data-last-attempt>'+escapeHTML(attemptSummary)+'</p><div class="assessment-questions">'+quizHTML+'</div><div class="assessment-actions"><span id="assessment-progress" aria-live="polite">0 / '+quiz.length+' ANSWERED</span><button type="button" class="button" id="academy-quiz-submit" disabled>SUBMIT ASSESSMENT ↗</button><button type="button" class="button-outline" id="academy-quiz-retake" hidden>RETAKE ASSESSMENT ↻</button></div><div class="assessment-result" id="assessment-result" role="status" aria-live="polite"></div></section><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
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
  ['Website operation','This is a static GitHub Pages front end connected to Supabase Auth and a PostgreSQL database for member access, private Academy content and member-owned course progress. Contact links open third-party email or WhatsApp services.'],
  ['Local and account data','The personal security self-check and browser utilities run locally. Academy lessons and quizzes are fetched from protected Supabase tables only for authenticated members; course progress is stored against the signed-in member account.'],
  ['Limitations','Educational content and tools are not a formal audit, certification, legal opinion, monitoring service or guarantee of security. Findings and recommendations must be validated for the real environment.']
 ];
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('OUR OPERATING STANDARD','NO SHORTCUTS<br>WITH TRUST.','Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.')+'<div class="grid two">'+items.map((x,i)=>'<article class="card reveal"><span class="tag">POLICY / 0'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div></section><section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few important details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>What happens to my checkup and Academy progress?</summary><p>Your personal security checkup stays in this browser. Academy lesson completion is saved in Supabase under your signed-in account so it can follow you between devices. Authenticated page visits may also be recorded for the member activity console.</p></details><details><summary>Do I need an account for Academy lessons?</summary><p>Yes. You can browse the public course catalogue, but lessons and knowledge checks require a confirmed, signed-in member account. Certificates are not currently offered.</p></details><details><summary>How do I request a security assessment?</summary><p>Contact ZERO LABS with your organization, ownership context and objectives. Work can only proceed after suitability, written authorization and scope are agreed.</p></details></div></section>';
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
function initSecureCourse(lessons,quiz,userId,initialDone){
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
 renderProgress();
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
 academyProgressCache={};academyUnlockedCourses=[];academyIsAdmin=false;
 applyAcademyProgressToCards();
 const [progressResult,entitlementResult,profileResult]=await Promise.all([
  academySupabaseClient.from('academy_progress').select('course_id,completed_lessons').eq('user_id',session.user.id),
  academySupabaseClient.rpc('list_my_academy_entitlements'),
  academySupabaseClient.from('profiles').select('role').eq('id',session.user.id).maybeSingle()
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
 academyIsAdmin=profileResult?.data?.role==='admin';
 academyUnlockedCourses=academyIsAdmin?courses.filter(c=>c.isPremium).map(c=>c.id):(Array.isArray(entitlementResult.data)?entitlementResult.data:[]);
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
 if(main){main.innerHTML=coursePage(course,lessonResult.data,questionResult.data,done,attemptResult.data);initSecureCourse(lessonResult.data,questionResult.data,session.user.id,done);}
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
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.level+' '+course.time]));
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
 const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(finePointer&&!reducedMotion){
  $$('.card').forEach(card=>{
   card.addEventListener('pointermove',event=>{
    const rect=card.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;
    card.style.setProperty('--spot-x',(x*100).toFixed(1)+'%');
    card.style.setProperty('--spot-y',(y*100).toFixed(1)+'%');
    card.style.setProperty('--tilt-x',((x-.5)*.7).toFixed(2)+'deg');
    card.style.setProperty('--tilt-y',((.5-y)*.7).toFixed(2)+'deg');
   },{passive:true});
   card.addEventListener('pointerleave',()=>{
    card.style.setProperty('--spot-x','50%');
    card.style.setProperty('--spot-y','50%');
    card.style.setProperty('--tilt-x','0deg');
    card.style.setProperty('--tilt-y','0deg');
   },{passive:true});
  });
 }
}
shell();initGlobal();initSearch();
if(page==='academy')initAcademyCatalogue();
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
 #zl-admin-purchases{margin-top:24px;padding-top:18px;border-top:1px solid #d5d8d5}
 #zl-admin-purchase-list{display:grid;gap:10px;margin-top:12px}
 .zl-purchase-row{padding:13px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-purchase-row strong{display:block;color:#2348d8}
 .zl-purchase-row input{margin-top:8px}
 .zl-purchase-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
 .zl-purchase-row .zl-reject{background:transparent;color:#a13636;border-color:#c77b7b}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#2348d8}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="zl-auth-brand"><span class="brand-mark" aria-hidden="true">Z</span><div><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><div class="zl-auth-label">MEMBER IDENTITY</div></div></div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><div class="zl-password-field"><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" required placeholder="At least 8 characters"><button type="button" class="secondary" id="zl-auth-toggle-password" aria-label="Show password" aria-pressed="false">SHOW</button></div></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login" aria-pressed="true">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup" aria-pressed="false">CREATE ACCOUNT</button></div><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div id="zl-auth-feedback" data-state="info" role="status" aria-live="polite"></div><div id="zl-admin-area" hidden><div class="eyebrow">FOUNDER CONSOLE / OPERATIONS</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div><div id="zl-admin-purchases"><div class="eyebrow">PREMIUM ACADEMY / ENROLMENT REVIEW</div><h3>PAYMENT VERIFICATION QUEUE</h3><p>Verify payment outside this website before granting access. The approval action records your verified reference and unlocks only that member and course.</p><button type="button" class="secondary" id="zl-refresh-purchases">REFRESH PURCHASE REQUESTS</button><div id="zl-admin-purchase-list"></div></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=(msg,state='info')=>{$id('zl-auth-feedback').textContent=msg;$id('zl-auth-feedback').dataset.state=state;};
 let client=null,mode='login',busy=false,previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;panel.classList.add('open');$id('zl-auth-email').focus();};
 const close=()=>{panel.classList.remove('open');if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();};
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('open'))return;
  if(e.key==='Escape'){close();return;}
  if(e.key==='Tab'){
   const focusables=Array.from(panel.querySelectorAll('button:not([disabled]),input:not([disabled])')).filter(el=>el.offsetParent!==null);
   if(!focusables.length)return;
   const first=focusables[0],last=focusables[focusables.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
 });
 function setMode(next){
  mode=next;
  $id('zl-account-title').textContent=next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-name').required=next==='signup';
  $id('zl-auth-login').setAttribute('aria-pressed',String(next==='login'));
  $id('zl-auth-signup').setAttribute('aria-pressed',String(next==='signup'));
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-password').type='password';
  $id('zl-auth-toggle-password').textContent='SHOW';
  $id('zl-auth-toggle-password').setAttribute('aria-pressed','false');
  $id('zl-auth-toggle-password').setAttribute('aria-label','Show password');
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
 $id('zl-auth-toggle-password').addEventListener('click',()=>{const input=$id('zl-auth-password'),show=input.type==='password';input.type=show?'text':'password';$id('zl-auth-toggle-password').textContent=show?'HIDE':'SHOW';$id('zl-auth-toggle-password').setAttribute('aria-pressed',String(show));$id('zl-auth-toggle-password').setAttribute('aria-label',show?'Hide password':'Show password');});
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
 async function loadAdminPurchases(){
  const list=$id('zl-admin-purchase-list');
  if(!list)return;
  list.innerHTML='<div class="zl-event">Loading premium enrolment requests…</div>';
  const {data:requests,error}=await client.rpc('admin_list_academy_purchase_requests');
  if(error){list.textContent='Could not load purchase requests. Check founder permissions.';return;}
  if(!requests?.length){list.innerHTML='<div class="zl-event">No premium enrolment requests yet.</div>';return;}
  list.innerHTML=requests.map(row=>{
   const date=row.requested_at?new Date(row.requested_at).toLocaleString():'';
   const action=row.status==='pending'?'<label for="zl-ref-'+row.request_id+'">VERIFIED PAYMENT REFERENCE</label><input id="zl-ref-'+row.request_id+'" maxlength="120" autocomplete="off" placeholder="Enter transfer reference after verification"><div class="zl-purchase-actions"><button type="button" data-approve-purchase="'+row.request_id+'">VERIFY & UNLOCK</button><input id="zl-reason-'+row.request_id+'" maxlength="500" placeholder="Rejection reason"><button type="button" class="zl-reject" data-reject-purchase="'+row.request_id+'">REJECT</button></div>':'<div class="form-note">REVIEW / '+escapeHTML(row.status.toUpperCase())+(row.payment_reference?' · REF '+escapeHTML(row.payment_reference):'')+(row.review_note?' · '+escapeHTML(row.review_note):'')+'</div>';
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
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   $id('zl-account-title').textContent=mode==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
   $id('zl-auth-intro').textContent=mode==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
   $id('zl-auth-password').value='';
   academyProgressCache={};
   academyUnlockedCourses=[];
   academyIsAdmin=false;
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }else if(page==='academy'||page==='home'){applyAcademyProgressToCards();}
   return;
  }
  authButton.textContent='ACCOUNT';
  if(page==='course')await loadSecureCourse(session,request);
  else if(page==='academy'||page==='home')await refreshAcademyProgress(session,request);
  if(request!==academyLoadVersion)return;
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  const {data:profile}=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
  if(request!==academyLoadVersion)return;
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   await Promise.all([loadAdminEvents(),loadAdminPurchases()]);
  }else{$id('zl-admin-area').hidden=true;}
  if(!sessionStorage.getItem('zl_page_event_'+location.pathname)){
   sessionStorage.setItem('zl_page_event_'+location.pathname,'1');
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   academySupabaseClient=client;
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
  if(!email||!password){feedback('Enter your email and password.','error');return;}
  if(action==='signup'&&!displayName){feedback('Enter the display name for your member profile.','error');return;}
  if(password.length<8){feedback('Use a password with at least 8 characters.','error');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  $id('zl-auth-submit').textContent=action==='signup'?'CREATING ACCOUNT…':'VERIFYING ACCOUNT…';
  feedback('SECURELY CONNECTING…');
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName}}});
   }else{result=await client.auth.signInWithPassword({email,password});}
   if(result.error)throw result.error;
   if(action==='signup'&&!result.data.session){
    feedback('Account created. Check your inbox for the confirmation email before signing in.','success');
   }else{
    feedback(action==='signup'?'Account created. You are signed in.':'Signed in successfully.','success');
    if(result.data.session){await recordEvent(action==='signup'?'sign_up':'sign_in');await refreshSession(result.data.session);}
   }
  }catch(error){feedback(error.message||'Authentication failed.','error');}
  finally{busy=false;$id('zl-auth-submit').disabled=false;$id('zl-auth-submit').textContent=mode==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';}
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 ['zl-auth-name','zl-auth-email','zl-auth-password'].forEach(id=>$id(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();submitAuth(mode);}}));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  const {error}=await client.auth.signOut();
  if(error){feedback(error.message);return;}
  feedback('You have signed out.');
  await refreshSession(null);
 });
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

})();+Number(c.priceUsd).toLocaleString('en-US',{maximumFractionDigits:0})+' USD</strong></div><div class="premium-price-row premium-admin-free" data-premium-admin="'+c.id+'" hidden><span>ADMIN ACCESS</span><strong>FREE</strong></div>':'';
 return '<a class="card reveal academy-course-card '+(c.isPremium?'academy-premium-card':'')+'" href="'+c.url+'" data-course-card="'+c.id+'" data-course-level="'+c.level+'" data-premium="'+(c.isPremium?'true':'false')+'"><span class="tag">TRACK '+c.n+' / '+c.level+(c.isPremium?' / PREMIUM':'')+'</span><h3>'+c.name+'</h3><p>'+c.desc+'</p>'+priceHTML+progressHTML+'<span class="more" data-course-cta="'+c.id+'">'+(c.isPremium&&!unlocked?'VIEW MASTERCLASS & ENROL ↗':pct===100?'REVISIT TRACK':'OPEN LEARNING PATH ↗')+'</span></a>';
}
function homePage(){
 const preview=courses.filter(c=>['foundations','container-kubernetes-security','ai-ml-security'].includes(c.id)).map(courseCard).join('');
 return hero('ZERO LABS / INDEPENDENT SECURITY OFFICE','SECURITY<br>WITHOUT THE<br><em>NOISE.</em>','Cybersecurity is more than tools and terminal windows. ZERO LABS makes security easier to understand through practical learning, responsible research and clear defensive thinking.','A focused independent initiative for curious minds, developers and organizations that value clarity over hype.',link('academy.html','EXPLORE THE ACADEMY ↗','button')+link('checkup.html','RUN A SECURITY CHECKUP','button-outline'))+
 '<section class="section">'+sectionHead('01 / THE ZERO APPROACH','LESS NOISE.<br>MORE SIGNAL.','A deliberately focused platform: learn the foundations, practice safely, understand your exposure and make better security decisions.')+'<div class="grid"><a class="card reveal" href="academy.html"><span class="tag">01 / LEARN</span><h3>Build real understanding.</h3><p>One hundred sixteen structured learning paths from foundations to expert practice, with protected lessons and graded knowledge checks.</p><span class="more">EXPLORE ACADEMY ↗</span></a><a class="card reveal" href="labs.html"><span class="tag">02 / PRACTICE</span><h3>Learn by doing — safely.</h3><p>Short browser-based scenarios that teach decision-making without touching real systems.</p><span class="more">ENTER THE LABS ↗</span></a><a class="card reveal" href="checkup.html"><span class="tag">03 / IMPROVE</span><h3>See what to strengthen.</h3><p>A privacy-first personal security checklist. Your selections stay in this browser.</p><span class="more">START YOUR CHECKUP ↗</span></a></div></section>'+
 '<div class="statrow"><div class="stat"><b>ACCOUNT</b><span>ACADEMY PROGRESS / SAVED TO YOUR MEMBER PROFILE</span></div><div class="stat"><b>PRIVATE</b><span>CHECKUP ANSWERS / NOT SENT TO ZERO LABS</span></div><div class="stat"><b>OFFLINE</b><span>CORE PAGES / AVAILABLE AFTER CACHING ON SUPPORTED BROWSERS</span></div></div>'+
 '<section class="section">'+sectionHead('02 / LEARNING SYSTEM','START WITH<br>THE FUNDAMENTALS.','One hundred sixteen learning tracks. Clear topics. Practical exercises. Sign in to access protected lessons, graded assessments and your learning workspace.')+'<div class="grid">'+preview+'</div><p style="margin-top:22px">'+link('academy.html','VIEW ALL ONE HUNDRED SIXTEEN LEARNING TRACKS ↗','button-outline')+'</p></section>'+
 '<section class="section premium-home-section">'+sectionHead('03 / PREMIUM MASTERCLASSES','GO BEYOND THE<br>STANDARD CURRICULUM.','Expert programmes for advanced security engineering, controlled defensive validation, AI product assurance and executive leadership. Members purchase separately; administrator accounts receive complimentary access to every premium masterclass.')+'<div class="grid academy-course-grid">'+courses.filter(c=>c.isPremium).map(courseCard).join('')+'</div><p style="margin-top:22px">'+link('academy.html','EXPLORE ALL PREMIUM MASTERCLASSES ↗','button-outline')+'</p></section>'+
 '<section class="feature-band"><div class="eyebrow">ZERO SIGNAL / PRIVATE BY DESIGN</div><h2>YOUR NEXT STEP<br>SHOULD BE CLEAR.</h2><p>Run the ZERO LABS Security Baseline. Review everyday safeguards, mark what you already have in place and get a simple list of what to improve next. It is a learning checklist, not a certification or a formal security assessment.</p>'+link('checkup.html','START THE 3-MINUTE CHECKUP ↗','button')+'</section>'+
 '<section class="section">'+sectionHead('04 / SERVICES','THOUGHTFUL SECURITY.<br>DEFINED SCOPE.','For organizations and creators seeking practical security guidance. Every engagement starts with ownership, authorization, scope and a clear deliverable.')+'<div class="grid two"><a class="card reveal" href="services.html"><span class="tag">FOR ORGANIZATIONS</span><h3>Review the things that matter.</h3><p>Explore application, network and security-posture review options, subject to written authorization and capability fit.</p><span class="more">VIEW SERVICE APPROACH ↗</span></a><a class="card reveal" href="contact.html"><span class="tag">START A CONVERSATION</span><h3>Bring a clear question.</h3><p>Tell us what you want to learn or protect. We will start with context, boundaries and the right next step.</p><span class="more">CONTACT ZERO LABS ↗</span></a></div></section>'+
 '<div class="notice"><strong>ETHICS IS THE BASELINE.</strong> All security testing must be limited to systems you own or have explicit written permission to assess. ZERO LABS does not provide unauthorized access, covert tracking, subscriber lookups or private-data services.</div>';
}
function academyOverview(){
 const totalLessons=courses.filter(c=>!c.isPremium).reduce((sum,c)=>sum+c.lessonCount,0);
 return '<section class="academy-overview" aria-label="Your Academy progress"><div class="academy-overview-heading"><div><div class="eyebrow">MEMBER WORKSPACE / YOUR LEARNING</div><h2>YOUR PROGRESS.<br>YOUR NEXT MOVE.</h2></div><p id="academy-overview-message" aria-live="polite">Sign in to see your saved learning activity and progress across all tracks.</p></div><div class="academy-overview-metrics"><div><strong id="academy-overview-completed">0</strong><span>LESSONS COMPLETED</span></div><div><strong id="academy-overview-active">0</strong><span>TRACKS IN PROGRESS</span></div><div><strong id="academy-overview-finished">0</strong><span>TRACKS COMPLETED</span></div><div><strong id="academy-overview-total">'+totalLessons+'</strong><span>LESSONS AVAILABLE</span></div></div><div class="academy-overview-track" role="progressbar" aria-label="Overall Academy lesson completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="academy-overview-fill"></span></div><div class="academy-overview-foot"><span>OVERALL LEARNING COMPLETION</span><strong id="academy-overview-percent">0%</strong></div></section>';
}
function academyPage(){
 const levels=['BEGINNER','INTERMEDIATE','ADVANCED','EXPERT'];
 const labels={
  BEGINNER:['01 / BEGINNER / FOUNDATION / 03 TRACKS','BUILD YOUR FIRST SECURITY SKILLS.','Start with core concepts, Linux and networking. Establish a strong base before moving into specialist work.'],
  INTERMEDIATE:['02 / INTERMEDIATE / PRACTICE / 03 TRACKS','TURN KNOWLEDGE INTO METHOD.','Develop practical skills in web defence, investigations and privacy-aware research.'],
  ADVANCED:['03 / ADVANCED / ENGINEERING / 08 TRACKS','DESIGN, BUILD AND RESPOND.','Move into identity, application, mobile, cloud, container, detection and incident-response engineering.'],
  EXPERT:['04 / EXPERT / ARCHITECTURE / 04 STANDARD TRACKS','LEAD SECURITY AT SCALE.','Work through AI security, enterprise architecture, identity strategy and risk governance.']
 };
 const tiers=levels.map(level=>{
  const list=courses.filter(c=>!c.isPremium&&c.level===level);
  const meta=labels[level];
  return '<section class="section academy-tier" data-academy-tier="'+level+'">'+sectionHead(meta[0],meta[1],meta[2])+'<div class="grid academy-course-grid">'+list.map(courseCard).join('')+'</div></section>';
 }).join('');
 const totalLessons=courses.reduce((sum,c)=>sum+c.lessonCount,0);
 const premiumTier='<section class="section academy-premium-tier" data-premium-tier>'+sectionHead('05 / PREMIUM / EXPERT MASTERCLASSES','SPECIALIST KNOWLEDGE.<br>MEMBER-VERIFIED ACCESS.','Ninety-eight expert masterclasses, each with eight in-depth lessons and a ten-question graded assessment. Standard members complete the purchase-verification process; administrator accounts receive free access automatically.')+'<div class="grid academy-course-grid">'+courses.filter(c=>c.isPremium).map(courseCard).join('')+'</div><div class="premium-enrolment-note"><strong>HOW PREMIUM ACCESS WORKS</strong><span>Standard members request enrolment, arrange payment separately and wait for verification. Administrator accounts can open every masterclass at no charge.</span></div></section>';
 return pageHero('THE ACADEMY / MEMBER LEARNING','BUILD YOUR<br>SECURITY THINKING.','A 116-track cybersecurity curriculum, from first principles to advanced engineering and expert architecture. Member accounts unlock protected lessons, graded assessments and cross-device progress.','116 LEARNING TRACKS<br>4 COMPETENCY LEVELS<br>'+totalLessons+' STRUCTURED LESSONS<br>MEMBER ACCESS REQUIRED')+
 '<section class="academy-catalogue-tools"><div class="academy-catalogue-intro"><div><div class="eyebrow">ACADEMY / COURSE FINDER</div><h2>FIND YOUR<br>NEXT DISCIPLINE.</h2></div><p>Search by subject or filter by level. Track structure varies by level: foundation courses include four lessons and five-question assessments; specialist tracks include six lessons and eight-question assessments.</p></div><div class="academy-filter-bar"><label class="academy-search-field"><span>SEARCH THE CATALOGUE</span><input type="search" id="academy-course-search" placeholder="Try identity, mobile, AI, cloud…" autocomplete="off"></label><label class="academy-level-field"><span>COMPETENCY LEVEL</span><select id="academy-level-filter"><option value="ALL">ALL LEVELS</option><option value="BEGINNER">BEGINNER</option><option value="INTERMEDIATE">INTERMEDIATE</option><option value="ADVANCED">ADVANCED</option><option value="EXPERT">EXPERT</option></select></label><button type="button" class="academy-clear-filter" id="academy-clear-filter">CLEAR FILTERS</button></div><div class="academy-filter-status"><span id="academy-results-count" aria-live="polite">'+courses.length+' TRACKS AVAILABLE</span><span>MIXED TRACK LENGTHS · GRADED ASSESSMENTS · 70% PASS MARK</span></div></section>'+
 academyOverview()+tiers+premiumTier+
 '<section class="section academy-pathways"><div class="eyebrow">ZERO LABS / RECOMMENDED PROGRESSION</div><h2>LEARN IN THE<br>RIGHT SEQUENCE.</h2><div class="academy-pathway-grid"><article><span>01</span><h3>FOUNDATION</h3><p>Cybersecurity Foundations → Linux → Networking.</p></article><article><span>02</span><h3>APPLICATION</h3><p>Web Security → Secure Software Engineering → Mobile Security.</p></article><article><span>03</span><h3>OPERATIONS</h3><p>Forensics → Incident Response → Detection Engineering.</p></article><article><span>04</span><h3>ARCHITECTURE</h3><p>Identity → Cloud → Kubernetes → Zero Trust → AI Security → GRC.</p></article></div></section>'+
 '<div class="notice"><strong>ASSESSMENT STANDARD:</strong> Every track includes a graded assessment with explanations and a 70% pass mark. Foundation and intermediate tracks have five questions; advanced and expert tracks have eight. Results and lesson progress are saved to your member account. Completion is educational progress, not a professional certification or job guarantee.</div>';
}
function initAcademyCatalogue(){
 const search=$('#academy-course-search'),level=$('#academy-level-filter'),clear=$('#academy-clear-filter'),count=$('#academy-results-count');
 if(!search||!level||!count)return;
 const cards=$$('[data-course-card]');
 const tiers=$$('[data-academy-tier]');
 const premiumTier=$('[data-premium-tier]');
 function filter(){
  const query=search.value.trim().toLowerCase(),selected=level.value;
  let visible=0;
  cards.forEach(card=>{
   const matchesText=!query||card.textContent.toLowerCase().includes(query);
   const matchesLevel=selected==='ALL'||card.dataset.courseLevel===selected;
   const show=matchesText&&matchesLevel;
   card.hidden=!show;
   if(show)visible++;
  });
  tiers.forEach(tier=>{tier.hidden=!Array.from(tier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);});
  if(premiumTier)premiumTier.hidden=!Array.from(premiumTier.querySelectorAll('[data-course-card]')).some(card=>!card.hidden);
  count.textContent=visible+' OF '+cards.length+' TRACKS SHOWN';
 }
 search.addEventListener('input',filter);
 level.addEventListener('change',filter);
 clear?.addEventListener('click',()=>{search.value='';level.value='ALL';filter();search.focus();});
 filter();
}
function updateAcademyOverview(){
 const visibleCourses=courses.filter(c=>!c.isPremium||academyUnlockedCourses.includes(c.id));
 const totalLessons=visibleCourses.reduce((sum,c)=>sum+c.lessonCount,0);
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
 const totalNode=$('#academy-overview-total');if(totalNode)totalNode.textContent=String(totalLessons);
 nodes[4].style.width=percent+'%';
 const track=nodes[4].parentElement;
 if(track)track.setAttribute('aria-valuenow',String(percent));
 nodes[5].textContent=completed?'You have completed '+completed+' of '+totalLessons+' lessons across your member learning workspace.':'Sign in to load your saved progress, or start with a foundation track.';
}
function courseAccessGate(){
 return pageHero('THE ACADEMY / MEMBER ACCESS','YOUR LEARNING<br>STARTS HERE.','ZERO LABS Academy lessons, quizzes and learning progress are available to signed-in members. Create an account or sign in to continue.','MEMBER ACCESS REQUIRED<br>EMAIL CONFIRMATION MAY APPLY<br>SECURE ACCOUNT SESSION')+
 '<section class="section"><div class="contact-layout academy-member-layout"><div><div class="eyebrow">ZERO LABS / ACADEMY ACCESS</div><h2 class="page-title" style="font-size:clamp(34px,4.5vw,54px);margin:12px 0 18px">SIGN IN TO<br>CONTINUE LEARNING.</h2><p class="hero-lead">Your account lets you access course lessons, knowledge checks and your learning workspace.</p><div class="hero-ctas"><button type="button" class="button" id="zl-course-signin">SIGN IN ↗</button><button type="button" class="button-outline" id="zl-course-signup">CREATE ACCOUNT ↗</button></div><p class="form-note" style="margin-top:20px">Already registered? Sign in with your confirmed email address. Never share your password or verification codes.</p></div><aside class="check-dashboard"><div class="eyebrow">MEMBER GATE / ACTIVE</div><h3>LEARN WITH AN ACCOUNT.</h3><p>Access is checked when this page loads and when your authentication session changes. Sign out to close access.</p><div class="notice">For your protection, use a unique password and keep your email account secured with multi-factor authentication.</div></aside></div></section>';
}
function premiumCoursePage(c,status){
 const pending=status?.status==='pending',rejected=status?.status==='rejected';
 const price='PKR '+Number(c.pricePkr).toLocaleString('en-PK');
 const statusText=pending?'YOUR ENROLMENT REQUEST IS PENDING. ACCESS WILL REMAIN LOCKED UNTIL PAYMENT IS VERIFIED.':rejected?'YOUR PREVIOUS REQUEST WAS NOT APPROVED. REVIEW THE NOTE BELOW OR CONTACT THE TEAM.':'THIS MASTERCLASS IS LOCKED. PURCHASE VERIFICATION IS REQUIRED BEFORE LESSONS OR ASSESSMENTS CAN BE ACCESSED.';
 const note=rejected&&status?.review_note?'<p class="premium-review-note"><strong>REVIEW NOTE / </strong>'+escapeHTML(status.review_note)+'</p>':'';
 return pageHero('ACADEMY / PREMIUM MASTERCLASS','ADVANCED<br>ACCESS. VERIFIED.','This expert programme includes eight protected lessons, applied briefs and a ten-question graded assessment. Access is checked against your member account on the database.',c.level+' MASTERCLASS<br>'+c.time+' ESTIMATED<br>'+price+' / COURSE FEE')+
 '<section class="section premium-paywall-section"><div class="premium-paywall-card"><div class="eyebrow">ZERO LABS / PREMIUM ENROLMENT</div><div class="premium-paywall-header"><div><h2>'+escapeHTML(c.name)+'</h2><p>'+escapeHTML(c.desc)+'</p></div><strong>'+price+'</strong></div><div class="premium-feature-grid"><div><b>08</b><span>PROTECTED LESSONS</span></div><div><b>10</b><span>GRADED QUESTIONS</span></div><div><b>70%</b><span>PASS MARK</span></div><div><b>01</b><span>ACCOUNT-BOUND ENROLMENT</span></div></div><div class="premium-access-status" id="academy-premium-status" role="status" aria-live="polite">'+statusText+'</div>'+note+'<div class="hero-ctas"><button type="button" class="button" id="academy-premium-request" '+(pending?'disabled':'')+'>'+(pending?'ENROLMENT REQUEST SENT':'REQUEST PURCHASE DETAILS ↗')+'</button><a class="button-outline" href="mailto:zerolabs.sec@gmail.com?subject='+encodeURIComponent('ZERO LABS Premium Enrolment — '+c.name)+'">CONTACT ENROLMENT TEAM</a></div><p class="premium-payment-disclaimer">This request does not charge you or unlock the course. Payment instructions are arranged separately. Access is enabled only after the founder team verifies payment. Never send card numbers, passwords or verification codes by email.</p></div><p style="margin-top:24px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
}
function initPremiumCoursePurchase(c,status){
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
   if(feedback)feedback.textContent='Request received for '+('PKR '+Number(data.amount_pkr||c.pricePkr).toLocaleString('en-PK'))+'. This is not a payment. Contact zerolabs.sec@gmail.com for payment instructions; access remains locked until payment is verified.';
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
function coursePage(c,lessons,quiz,done,lastAttempt){
 const completed=new Set(done);
 const lessonHTML=lessons.map((t,i)=>{
  const isDone=completed.has(t.lesson_id);
  const paragraphs=Array.isArray(t.content)?t.content.map(x=>{const line=String(x);if(line.startsWith('COMMANDS — ')){const code=line.slice('COMMANDS — '.length);return '<div class="lesson-code-block"><div class="eyebrow">COMMAND REFERENCE / LOCAL LAB ONLY</div><pre><code>'+escapeHTML(code)+'</code></pre></div>';}const cut=line.indexOf(' — ');return cut>0&&cut<60?'<p><strong>'+escapeHTML(line.slice(0,cut))+' — </strong>'+escapeHTML(line.slice(cut+3))+'</p>':'<p>'+escapeHTML(line)+'</p>';}).join(''):'';
  return '<details class="lesson academy-lesson" '+(i===0?'open':'')+'><summary><div><div class="eyebrow">LESSON '+String(i+1).padStart(2,'0')+' / '+(isDone?'COMPLETED':'IN THIS TRACK')+'</div><h3>'+escapeHTML(t.title)+'</h3></div><span class="pill">'+(isDone?'DONE':'OPEN LESSON')+'</span></summary><div class="lesson-content">'+paragraphs+'<div class="notice"><strong>PRACTICE / </strong>'+escapeHTML(t.practice)+'</div><div class="lesson-actions"><button type="button" class="button '+(isDone?'button-outline':'')+'" data-lesson="'+escapeHTML(t.lesson_id)+'" data-course="'+c.id+'" aria-pressed="'+isDone+'">'+(isDone?'MARK AS NOT DONE':'MARK LESSON COMPLETE')+'</button></div></div></details>';
 }).join('');
 const total=lessons.length,pct=Math.round(completed.size/total*100);
 const attemptSummary=lastAttempt?('LAST ASSESSMENT / '+lastAttempt.score+'/'+lastAttempt.total_questions+' · '+(lastAttempt.passed?'PASSED':'NOT YET PASSED')):'NO ASSESSMENT ATTEMPT RECORDED YET';
 const quizHTML=quiz.map((q,i)=>'<article class="assessment-question" data-assessment-question="'+escapeHTML(q.question_id)+'"><div class="eyebrow">QUESTION '+String(i+1).padStart(2,'0')+' / '+String(quiz.length).padStart(2,'0')+'</div><h4>'+escapeHTML(q.question)+'</h4><div class="quiz-options">'+q.options.map((o,j)=>'<button type="button" data-question-id="'+escapeHTML(q.question_id)+'" data-quiz-choice="'+j+'" aria-pressed="false">'+String.fromCharCode(65+j)+'. '+escapeHTML(o)+'</button>').join('')+'</div><p class="assessment-explanation" data-explanation-for="'+escapeHTML(q.question_id)+'" hidden></p></article>').join('');
 return pageHero('ACADEMY / TRACK '+c.n,c.name.toUpperCase(),c.desc+' Each module includes in-depth technical material, named tools and their purpose, local or read-only command examples, two worked cases and an applied practice brief. Use commands only on systems you own or are explicitly authorized to assess.',c.level+' LEVEL<br>'+c.time+' ESTIMATED<br>'+total+' LESSONS · '+quiz.length+' QUESTIONS')+
 '<section class="section"><div class="academy-progress-panel"><div class="eyebrow">YOUR MEMBER LEARNING RECORD</div><div class="academy-progress-heading"><h2>KEEP MOVING<br>FORWARD.</h2><strong id="course-progress-pct">'+pct+'%</strong></div><p id="course-progress-count">'+completed.size+' OF '+total+' LESSONS COMPLETE</p><div class="progress-track academy-progress-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill academy-progress-fill" id="course-progress-fill" style="width:'+pct+'%"></div></div><p class="academy-progress-note" id="course-progress-status" aria-live="polite">Your progress is saved to your signed-in account and follows you across devices.</p></div><div class="notice academy-course-safety"><strong>LAB SAFETY / </strong>Command examples are read-only or limited to localhost, synthetic artifacts and isolated training environments. Public accessibility is not permission. Do not substitute third-party targets or run disruptive actions without written authorization.</div><div class="path-list" style="margin-top:28px">'+lessonHTML+'</div><section class="quiz assessment-panel" data-quiz><div class="assessment-topline"><div><div class="eyebrow">FORMAL KNOWLEDGE ASSESSMENT / TRACK '+c.n+'</div><h3>ASSESS YOUR UNDERSTANDING.</h3></div><span class="assessment-standard">'+quiz.length+' QUESTIONS<br>70% PASS MARK</span></div><p class="assessment-intro">Select one answer for each question. Your submission is graded securely by the Academy database. You will receive a score and a short explanation for every answer.</p><p class="assessment-last" data-last-attempt>'+escapeHTML(attemptSummary)+'</p><div class="assessment-questions">'+quizHTML+'</div><div class="assessment-actions"><span id="assessment-progress" aria-live="polite">0 / '+quiz.length+' ANSWERED</span><button type="button" class="button" id="academy-quiz-submit" disabled>SUBMIT ASSESSMENT ↗</button><button type="button" class="button-outline" id="academy-quiz-retake" hidden>RETAKE ASSESSMENT ↻</button></div><div class="assessment-result" id="assessment-result" role="status" aria-live="polite"></div></section><p style="margin-top:25px">'+link('academy.html','← BACK TO THE ACADEMY','button-outline')+'</p></section>';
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
  ['Website operation','This is a static GitHub Pages front end connected to Supabase Auth and a PostgreSQL database for member access, private Academy content and member-owned course progress. Contact links open third-party email or WhatsApp services.'],
  ['Local and account data','The personal security self-check and browser utilities run locally. Academy lessons and quizzes are fetched from protected Supabase tables only for authenticated members; course progress is stored against the signed-in member account.'],
  ['Limitations','Educational content and tools are not a formal audit, certification, legal opinion, monitoring service or guarantee of security. Findings and recommendations must be validated for the real environment.']
 ];
 return pageHero('TRUST & TRANSPARENCY / THE ZERO STANDARD','SECURITY STARTS<br>WITH TRUST.','Clear operating boundaries, privacy-aware features and honest capability statements are part of the product — not fine print.','PRIVACY FIRST<br>AUTHORIZED WORK ONLY<br>TRANSPARENT LIMITATIONS')+
 '<section class="section">'+sectionHead('OUR OPERATING STANDARD','NO SHORTCUTS<br>WITH TRUST.','Read how ZERO LABS approaches authorization, user privacy, browser-only features and responsible vulnerability disclosure.')+'<div class="grid two">'+items.map((x,i)=>'<article class="card reveal"><span class="tag">POLICY / 0'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div></section><section class="section">'+sectionHead('QUESTIONS WE GET','STRAIGHT<br>ANSWERS.','A few important details about the current website and what it does not provide.')+'<div class="faq-list"><details><summary>Does ZERO LABS scan websites or networks through this site?</summary><p>No. The website contains educational simulations and local browser utilities only. It does not scan external targets.</p></details><details><summary>What happens to my checkup and Academy progress?</summary><p>Your personal security checkup stays in this browser. Academy lesson completion is saved in Supabase under your signed-in account so it can follow you between devices. Authenticated page visits may also be recorded for the member activity console.</p></details><details><summary>Do I need an account for Academy lessons?</summary><p>Yes. You can browse the public course catalogue, but lessons and knowledge checks require a confirmed, signed-in member account. Certificates are not currently offered.</p></details><details><summary>How do I request a security assessment?</summary><p>Contact ZERO LABS with your organization, ownership context and objectives. Work can only proceed after suitability, written authorization and scope are agreed.</p></details></div></section>';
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
function initSecureCourse(lessons,quiz,userId,initialDone){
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
 renderProgress();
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
 academyProgressCache={};academyUnlockedCourses=[];academyIsAdmin=false;
 applyAcademyProgressToCards();
 const [progressResult,entitlementResult,profileResult]=await Promise.all([
  academySupabaseClient.from('academy_progress').select('course_id,completed_lessons').eq('user_id',session.user.id),
  academySupabaseClient.rpc('list_my_academy_entitlements'),
  academySupabaseClient.from('profiles').select('role').eq('id',session.user.id).maybeSingle()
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
 academyIsAdmin=profileResult?.data?.role==='admin';
 academyUnlockedCourses=academyIsAdmin?courses.filter(c=>c.isPremium).map(c=>c.id):(Array.isArray(entitlementResult.data)?entitlementResult.data:[]);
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
 if(main){main.innerHTML=coursePage(course,lessonResult.data,questionResult.data,done,attemptResult.data);initSecureCourse(lessonResult.data,questionResult.data,session.user.id,done);}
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
  const searchable=allPages.concat(courses.map(course=>[course.name,course.url,course.desc+' '+course.level+' '+course.time]));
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
 const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(finePointer&&!reducedMotion){
  $$('.card').forEach(card=>{
   card.addEventListener('pointermove',event=>{
    const rect=card.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;
    card.style.setProperty('--spot-x',(x*100).toFixed(1)+'%');
    card.style.setProperty('--spot-y',(y*100).toFixed(1)+'%');
    card.style.setProperty('--tilt-x',((x-.5)*.7).toFixed(2)+'deg');
    card.style.setProperty('--tilt-y',((.5-y)*.7).toFixed(2)+'deg');
   },{passive:true});
   card.addEventListener('pointerleave',()=>{
    card.style.setProperty('--spot-x','50%');
    card.style.setProperty('--spot-y','50%');
    card.style.setProperty('--tilt-x','0deg');
    card.style.setProperty('--tilt-y','0deg');
   },{passive:true});
  });
 }
}
shell();initGlobal();initSearch();
if(page==='academy')initAcademyCatalogue();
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
 #zl-admin-purchases{margin-top:24px;padding-top:18px;border-top:1px solid #d5d8d5}
 #zl-admin-purchase-list{display:grid;gap:10px;margin-top:12px}
 .zl-purchase-row{padding:13px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-purchase-row strong{display:block;color:#2348d8}
 .zl-purchase-row input{margin-top:8px}
 .zl-purchase-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
 .zl-purchase-row .zl-reject{background:transparent;color:#a13636;border-color:#c77b7b}
 .zl-event{padding:12px;border:1px solid #d8d9d5;background:#fff;font:11px/1.7 monospace;overflow-wrap:anywhere}
 .zl-event strong{display:block;color:#2348d8}
 @media(max-width:720px){#zl-account-open{font-size:9px;padding:8px}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement('div');
 panel.id='zl-account-panel';
 panel.innerHTML='<section id="zl-account-card" role="dialog" aria-modal="true" aria-labelledby="zl-account-title"><button id="zl-auth-close" type="button" aria-label="Close">CLOSE ×</button><div class="zl-auth-brand"><span class="brand-mark" aria-hidden="true">Z</span><div><div class="eyebrow">ZERO LABS / SECURE ACCESS</div><div class="zl-auth-label">MEMBER IDENTITY</div></div></div><h2 id="zl-account-title">YOUR ACCOUNT.</h2><p id="zl-auth-intro">Create an account to access your member identity. Use an email address you control.</p><div id="zl-auth-fields"><div id="zl-auth-name-wrap"><label for="zl-auth-name">DISPLAY NAME (SIGN UP)</label><input id="zl-auth-name" autocomplete="name" maxlength="80" placeholder="Your display name"></div><label for="zl-auth-email">EMAIL</label><input id="zl-auth-email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><label for="zl-auth-password">PASSWORD</label><div class="zl-password-field"><input id="zl-auth-password" type="password" autocomplete="current-password" minlength="8" required placeholder="At least 8 characters"><button type="button" class="secondary" id="zl-auth-toggle-password" aria-label="Show password" aria-pressed="false">SHOW</button></div></div><div class="zl-auth-tabs" id="zl-auth-tabs"><button type="button" id="zl-auth-login" aria-pressed="true">SIGN IN</button><button type="button" class="secondary" id="zl-auth-signup" aria-pressed="false">CREATE ACCOUNT</button></div><div class="zl-auth-actions" id="zl-auth-submit-wrap"><button type="button" id="zl-auth-submit">SIGN IN SECURELY</button></div><div id="zl-auth-feedback" data-state="info" role="status" aria-live="polite"></div><div id="zl-admin-area" hidden><div class="eyebrow">FOUNDER CONSOLE / OPERATIONS</div><h3>RECENT MEMBER ACTIVITY</h3><p>Shows authenticated account events and page visits recorded by ZERO LABS. It does not track anonymous visitors, keystrokes, or activity outside this website.</p><button type="button" class="secondary" id="zl-refresh-events">REFRESH ACTIVITY</button><div id="zl-admin-events"></div><div id="zl-admin-purchases"><div class="eyebrow">PREMIUM ACADEMY / ENROLMENT REVIEW</div><h3>PAYMENT VERIFICATION QUEUE</h3><p>Verify payment outside this website before granting access. The approval action records your verified reference and unlocks only that member and course.</p><button type="button" class="secondary" id="zl-refresh-purchases">REFRESH PURCHASE REQUESTS</button><div id="zl-admin-purchase-list"></div></div></div><div class="zl-auth-actions" id="zl-signed-in-actions" hidden><button type="button" class="secondary" id="zl-auth-signout">SIGN OUT</button></div></section>';
 document.body.appendChild(panel);
 const $id=id=>document.getElementById(id);
 const feedback=(msg,state='info')=>{$id('zl-auth-feedback').textContent=msg;$id('zl-auth-feedback').dataset.state=state;};
 let client=null,mode='login',busy=false,previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;panel.classList.add('open');$id('zl-auth-email').focus();};
 const close=()=>{panel.classList.remove('open');if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();};
 authButton.addEventListener('click',open);
 $id('zl-auth-close').addEventListener('click',close);
 panel.addEventListener('click',e=>{if(e.target===panel)close();});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('open'))return;
  if(e.key==='Escape'){close();return;}
  if(e.key==='Tab'){
   const focusables=Array.from(panel.querySelectorAll('button:not([disabled]),input:not([disabled])')).filter(el=>el.offsetParent!==null);
   if(!focusables.length)return;
   const first=focusables[0],last=focusables[focusables.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
 });
 function setMode(next){
  mode=next;
  $id('zl-account-title').textContent=next==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
  $id('zl-auth-intro').textContent=next==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
  $id('zl-auth-name-wrap').hidden=next!=='signup';
  $id('zl-auth-name').required=next==='signup';
  $id('zl-auth-login').setAttribute('aria-pressed',String(next==='login'));
  $id('zl-auth-signup').setAttribute('aria-pressed',String(next==='signup'));
  $id('zl-auth-password').autocomplete=next==='login'?'current-password':'new-password';
  $id('zl-auth-password').type='password';
  $id('zl-auth-toggle-password').textContent='SHOW';
  $id('zl-auth-toggle-password').setAttribute('aria-pressed','false');
  $id('zl-auth-toggle-password').setAttribute('aria-label','Show password');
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
 $id('zl-auth-toggle-password').addEventListener('click',()=>{const input=$id('zl-auth-password'),show=input.type==='password';input.type=show?'text':'password';$id('zl-auth-toggle-password').textContent=show?'HIDE':'SHOW';$id('zl-auth-toggle-password').setAttribute('aria-pressed',String(show));$id('zl-auth-toggle-password').setAttribute('aria-label',show?'Hide password':'Show password');});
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
 async function loadAdminPurchases(){
  const list=$id('zl-admin-purchase-list');
  if(!list)return;
  list.innerHTML='<div class="zl-event">Loading premium enrolment requests…</div>';
  const {data:requests,error}=await client.rpc('admin_list_academy_purchase_requests');
  if(error){list.textContent='Could not load purchase requests. Check founder permissions.';return;}
  if(!requests?.length){list.innerHTML='<div class="zl-event">No premium enrolment requests yet.</div>';return;}
  list.innerHTML=requests.map(row=>{
   const date=row.requested_at?new Date(row.requested_at).toLocaleString():'';
   const action=row.status==='pending'?'<label for="zl-ref-'+row.request_id+'">VERIFIED PAYMENT REFERENCE</label><input id="zl-ref-'+row.request_id+'" maxlength="120" autocomplete="off" placeholder="Enter transfer reference after verification"><div class="zl-purchase-actions"><button type="button" data-approve-purchase="'+row.request_id+'">VERIFY & UNLOCK</button><input id="zl-reason-'+row.request_id+'" maxlength="500" placeholder="Rejection reason"><button type="button" class="zl-reject" data-reject-purchase="'+row.request_id+'">REJECT</button></div>':'<div class="form-note">REVIEW / '+escapeHTML(row.status.toUpperCase())+(row.payment_reference?' · REF '+escapeHTML(row.payment_reference):'')+(row.review_note?' · '+escapeHTML(row.review_note):'')+'</div>';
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
   $id('zl-signed-in-actions').hidden=true;
   $id('zl-admin-area').hidden=true;
   $id('zl-auth-name-wrap').hidden=mode!=='signup';
   $id('zl-account-title').textContent=mode==='login'?'YOUR ACCOUNT.':'JOIN ZERO LABS.';
   $id('zl-auth-intro').textContent=mode==='login'?'Sign in with your ZERO LABS member account.':'Create an account with an email address you control. Email confirmation may be required.';
   $id('zl-auth-password').value='';
   academyProgressCache={};
   academyUnlockedCourses=[];
   academyIsAdmin=false;
   if(page==='course'){
    const main=$('#main-content');
    if(main){main.innerHTML=courseAccessGate();bindCourseGate();}
   }else if(page==='academy'||page==='home'){applyAcademyProgressToCards();}
   return;
  }
  authButton.textContent='ACCOUNT';
  if(page==='course')await loadSecureCourse(session,request);
  else if(page==='academy'||page==='home')await refreshAcademyProgress(session,request);
  if(request!==academyLoadVersion)return;
  $id('zl-auth-fields').hidden=true;
  $id('zl-auth-tabs').hidden=true;
  $id('zl-auth-submit-wrap').hidden=true;
  $id('zl-signed-in-actions').hidden=false;
  $id('zl-account-title').textContent='ACCESS ACTIVE.';
  $id('zl-auth-intro').textContent='Signed in as '+session.user.email+'.';
  const {data:profile}=await client.from('profiles').select('display_name,role').eq('id',session.user.id).maybeSingle();
  if(request!==academyLoadVersion)return;
  if(profile?.role==='admin'){
   $id('zl-admin-area').hidden=false;
   await Promise.all([loadAdminEvents(),loadAdminPurchases()]);
  }else{$id('zl-admin-area').hidden=true;}
  if(!sessionStorage.getItem('zl_page_event_'+location.pathname)){
   sessionStorage.setItem('zl_page_event_'+location.pathname,'1');
   await recordEvent('page_view');
  }
 }
 async function start(){
  try{
   const sdk=await zlLoadSupabase();
   client=sdk.createClient(ZL_SUPABASE_URL,ZL_SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   academySupabaseClient=client;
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
  if(!email||!password){feedback('Enter your email and password.','error');return;}
  if(action==='signup'&&!displayName){feedback('Enter the display name for your member profile.','error');return;}
  if(password.length<8){feedback('Use a password with at least 8 characters.','error');return;}
  busy=true;$id('zl-auth-submit').disabled=true;
  $id('zl-auth-submit').textContent=action==='signup'?'CREATING ACCOUNT…':'VERIFYING ACCOUNT…';
  feedback('SECURELY CONNECTING…');
  try{
   let result;
   if(action==='signup'){
    result=await client.auth.signUp({email,password,options:{data:{display_name:displayName}}});
   }else{result=await client.auth.signInWithPassword({email,password});}
   if(result.error)throw result.error;
   if(action==='signup'&&!result.data.session){
    feedback('Account created. Check your inbox for the confirmation email before signing in.','success');
   }else{
    feedback(action==='signup'?'Account created. You are signed in.':'Signed in successfully.','success');
    if(result.data.session){await recordEvent(action==='signup'?'sign_up':'sign_in');await refreshSession(result.data.session);}
   }
  }catch(error){feedback(error.message||'Authentication failed.','error');}
  finally{busy=false;$id('zl-auth-submit').disabled=false;$id('zl-auth-submit').textContent=mode==='login'?'SIGN IN SECURELY':'CREATE ACCOUNT SECURELY';}
 }
 $id('zl-auth-submit').addEventListener('click',()=>submitAuth(mode));
 ['zl-auth-name','zl-auth-email','zl-auth-password'].forEach(id=>$id(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();submitAuth(mode);}}));
 $id('zl-auth-signout').addEventListener('click',async()=>{
  const {error}=await client.auth.signOut();
  if(error){feedback(error.message);return;}
  feedback('You have signed out.');
  await refreshSession(null);
 });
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