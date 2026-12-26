-- ZERO LABS / Premium Academy access controls
-- Adds paid expert tracks with database-enforced course entitlements.
-- Payment is manually verified by a founder administrator. No card data or
-- payment secrets are collected by this site. Course content and answer keys
-- are seeded separately into Supabase and are intentionally not stored here.

begin;

alter table public.academy_courses
  add column if not exists is_premium boolean not null default false,
  add column if not exists price_pkr integer;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname='academy_courses_price_pkr_positive'
      and conrelid='public.academy_courses'::regclass
  ) then
    alter table public.academy_courses
      add constraint academy_courses_price_pkr_positive
      check (price_pkr is null or price_pkr > 0);
  end if;
end;
$$;

insert into public.academy_courses(course_id,title,level,estimated_time,lesson_count,is_premium,price_pkr)
values
 ('adversary-emulation','Adversary Emulation & Purple Team Command','EXPERT','14–16 HOURS',8,true,7500),
 ('cloud-resilience-incident-command','Cloud Resilience & Incident Command','EXPERT','14–16 HOURS',8,true,8500),
 ('secure-ai-product-assurance','Secure AI Product Assurance','EXPERT','16–18 HOURS',8,true,9500),
 ('executive-security-leadership','Executive Security Leadership & Board Strategy','EXPERT','12–14 HOURS',8,true,8500),
 ('web-app-ethical-hacking','Web Application Ethical Hacking & Exploit Validation','EXPERT','18–20 HOURS',8,true,11900),
 ('network-pentest-segmentation','Network Penetration Testing & Segmentation Assurance','EXPERT','18–20 HOURS',8,true,12500),
 ('active-directory-security','Active Directory Security & Enterprise Attack Simulation','EXPERT','20–22 HOURS',8,true,13900),
 ('cloud-pentest-assurance','Cloud Penetration Testing & Configuration Assurance','EXPERT','20–22 HOURS',8,true,13900),
 ('red-team-operations','Red Team Operations & Purple Team Validation','EXPERT','20–22 HOURS',8,true,14500),
 ('wireless-security-assessment','Wireless Security Assessment & Wi-Fi Defense','EXPERT','16–18 HOURS',8,true,10900),
 ('api-security-testing','API Security Testing & Authorization Assurance','EXPERT','18–20 HOURS',8,true,11900),
 ('reverse-engineering-malware-lab','Reverse Engineering & Malware Analysis Lab','EXPERT','20–22 HOURS',8,true,13900),
 ('exploit-research-secure-poc','Exploit Research & Secure Proof-of-Concept Engineering','EXPERT','20–22 HOURS',8,true,14900),
 ('vulnerability-research-disclosure','Advanced Vulnerability Research & Coordinated Disclosure','EXPERT','18–20 HOURS',8,true,15900),
 ('browser-security-engineering','Browser Security Architecture & Client-Side Defense','EXPERT','22–24 HOURS',8,true,14900),
 ('oauth-oidc-security','OAuth 2.1 & OpenID Connect Security Engineering','EXPERT','20–22 HOURS',8,true,14900),
 ('saml-federation-security','SAML Federation & Enterprise SSO Assurance','EXPERT','18–20 HOURS',8,true,14900),
 ('pki-certificate-security','Enterprise PKI & Certificate Infrastructure Engineering','EXPERT','22–24 HOURS',8,true,16900),
 ('cryptographic-key-management','Cryptographic Engineering & Key Management','EXPERT','20–22 HOURS',8,true,17900),
 ('windows-endpoint-defense','Windows Enterprise Endpoint Security & Hardening','EXPERT','18–20 HOURS',8,true,15900),
 ('linux-server-hardening','Linux Server Hardening & Enterprise Defense','EXPERT','22–24 HOURS',8,true,14900),
 ('macos-enterprise-security','macOS Enterprise Security & Fleet Assurance','EXPERT','20–22 HOURS',8,true,15900),
 ('edr-engineering','Endpoint Detection & Response Engineering','EXPERT','18–20 HOURS',8,true,16900),
 ('siem-engineering','SIEM Architecture & Advanced Correlation Engineering','EXPERT','22–24 HOURS',8,true,16900),
 ('soar-security-automation','SOAR Security Automation & Response Orchestration','EXPERT','20–22 HOURS',8,true,16900),
 ('soc-operations-engineering','Elite SOC Operations & Security Program Engineering','EXPERT','18–20 HOURS',8,true,15900),
 ('threat-intelligence-operations','Cyber Threat Intelligence & Strategic Analysis','EXPERT','22–24 HOURS',8,true,15900),
 ('advanced-threat-hunting','Advanced Threat Hunting & Hypothesis-Driven Investigation','EXPERT','20–22 HOURS',8,true,16900),
 ('mitre-attack-detection','MITRE ATT&CK Mapping & Detection Engineering','EXPERT','18–20 HOURS',8,true,15900),
 ('ransomware-resilience','Ransomware Resilience, Recovery & Crisis Leadership','EXPERT','22–24 HOURS',8,true,16900),
 ('email-security-bec-defense','Email Security & Business Email Compromise Defense','EXPERT','20–22 HOURS',8,true,14900),
 ('phishing-resistant-identity','Phishing-Resistant Authentication & Identity Defense','EXPERT','18–20 HOURS',8,true,14900),
 ('insider-risk-analytics','Insider Risk Detection & Privacy-Aware User Analytics','EXPERT','22–24 HOURS',8,true,15900),
 ('database-security-governance','Enterprise Database Security & Data Access Governance','EXPERT','20–22 HOURS',8,true,15900),
 ('postgres-supabase-security','PostgreSQL & Supabase Security Engineering','EXPERT','18–20 HOURS',8,true,15900),
 ('secrets-workload-identity','Secrets Management & Workload Identity Architecture','EXPERT','22–24 HOURS',8,true,16900),
 ('cicd-pipeline-security','CI/CD Pipeline Security & Build Integrity','EXPERT','20–22 HOURS',8,true,15900),
 ('software-supply-chain-assurance','Software Supply Chain, SBOM & Artifact Assurance','EXPERT','18–20 HOURS',8,true,16900),
 ('microservices-service-mesh','Microservices & Service Mesh Security Engineering','EXPERT','22–24 HOURS',8,true,16900),
 ('serverless-security','Serverless & Event-Driven Application Security','EXPERT','20–22 HOURS',8,true,15900),
 ('aws-security-engineering','AWS Security Engineering & Architecture Masterclass','EXPERT','18–20 HOURS',8,true,17900),
 ('azure-security-engineering','Microsoft Azure Security Engineering Masterclass','EXPERT','22–24 HOURS',8,true,17900),
 ('gcp-security-engineering','Google Cloud Security Engineering Masterclass','EXPERT','20–22 HOURS',8,true,17900),
 ('saas-security-posture','SaaS Security Posture & Enterprise Application Governance','EXPERT','18–20 HOURS',8,true,15900),
 ('cloud-forensics-investigation','Cloud Forensics & Incident Investigation','EXPERT','22–24 HOURS',8,true,16900),
 ('cloud-native-runtime-defense','Cloud-Native Runtime Threat Detection & Defense','EXPERT','20–22 HOURS',8,true,16900),
 ('kubernetes-incident-response','Kubernetes Incident Response & Cluster Recovery','EXPERT','18–20 HOURS',8,true,16900),
 ('network-traffic-forensics','Network Traffic Forensics & Protocol Analysis','EXPERT','22–24 HOURS',8,true,15900),
 ('firewall-architecture','Advanced Firewall & Perimeter Security Architecture','EXPERT','20–22 HOURS',8,true,15900),
 ('vpn-remote-access-security','VPN & Enterprise Remote Access Security Assurance','EXPERT','18–20 HOURS',8,true,14900),
 ('dns-security-infrastructure','DNS Security & Critical Infrastructure Defense','EXPERT','22–24 HOURS',8,true,14900),
 ('email-authentication-security','SPF, DKIM & DMARC Enterprise Email Authentication','EXPERT','20–22 HOURS',8,true,14900),
 ('iot-security-assessment','IoT Security Assessment & Device Lifecycle Assurance','EXPERT','18–20 HOURS',8,true,15900),
 ('ics-ot-cybersecurity','Industrial OT & ICS Cybersecurity Assurance','EXPERT','22–24 HOURS',8,true,17900),
 ('embedded-firmware-security','Embedded Firmware Security & Secure Boot Engineering','EXPERT','20–22 HOURS',8,true,17900),
 ('automotive-cybersecurity','Automotive Cybersecurity & Vehicle Systems Assurance','EXPERT','18–20 HOURS',8,true,17900),
 ('5g-telecom-security','5G Telecom Security & Core Network Assurance','EXPERT','22–24 HOURS',8,true,19900),
 ('blockchain-smart-contract','Blockchain Security & Smart Contract Assurance','EXPERT','20–22 HOURS',8,true,19900),
 ('defi-protocol-security','DeFi Protocol Risk & Decentralized Finance Assurance','EXPERT','18–20 HOURS',8,true,19900),
 ('privacy-engineering-governance','Privacy Engineering & Enterprise Data Governance','EXPERT','22–24 HOURS',8,true,15900),
 ('data-loss-prevention','Data Loss Prevention & Sensitive Data Governance','EXPERT','20–22 HOURS',8,true,15900),
 ('digital-identity-fraud-defense','Digital Identity Verification & Fraud Defense','EXPERT','18–20 HOURS',8,true,15900),
 ('payment-security-pci','Payment Systems Security & PCI DSS Assurance','EXPERT','22–24 HOURS',8,true,17900),
 ('threat-modeling-architecture-elite','Advanced Threat Modeling & Security Architecture Masterclass','EXPERT','20–22 HOURS',8,true,15900),
 ('security-testing-fuzzing','Security Testing Automation & Safe Fuzzing Engineering','EXPERT','18–20 HOURS',8,true,16900),
 ('secure-code-review-sast-dast','Secure Code Review, SAST & DAST Engineering','EXPERT','22–24 HOURS',8,true,15900),
 ('browser-extension-wasm','Browser Extension & WebAssembly Security','EXPERT','20–22 HOURS',8,true,15900),
 ('android-security-research','Android Security Research & Platform Hardening','EXPERT','18–20 HOURS',8,true,16900),
 ('ios-app-security','iOS Application Security & Privacy Engineering','EXPERT','22–24 HOURS',8,true,16900),
 ('enterprise-backup-recovery','Enterprise Backup, Disaster Recovery & Cyber Resilience','EXPERT','20–22 HOURS',8,true,15900),
 ('binary-program-security','Binary Program Security & Memory Safety Analysis','EXPERT','22–24 HOURS',8,true,17900),
 ('windows-kernel-security','Windows Internals & Kernel Security Engineering','EXPERT','22–24 HOURS',8,true,18900),
 ('linux-kernel-security','Linux Kernel, Drivers & System Call Security','EXPERT','20–22 HOURS',8,true,17900),
 ('uefi-platform-firmware','UEFI, BIOS & Platform Firmware Assurance','EXPERT','20–22 HOURS',8,true,18900),
 ('hardware-security-side-channel','Hardware Security, Side-Channel & Trusted Execution','EXPERT','22–24 HOURS',8,true,19900),
 ('bluetooth-ble-security','Bluetooth & BLE Security Assessment','EXPERT','18–20 HOURS',8,true,16900),
 ('nfc-rfid-access-security','NFC, RFID & Physical Access Technology Assurance','EXPERT','18–20 HOURS',8,true,16900),
 ('software-defined-radio-security','Software-Defined Radio & RF Security Assessment','EXPERT','20–22 HOURS',8,true,18900),
 ('satellite-space-cybersecurity','Satellite & Space Systems Cybersecurity','EXPERT','22–24 HOURS',8,true,19900),
 ('bgp-rpki-routing-security','BGP, RPKI & Internet Routing Security','EXPERT','20–22 HOURS',8,true,18900),
 ('sdwan-sase-security','SD-WAN, SASE & Secure Edge Architecture','EXPERT','20–22 HOURS',8,true,17900),
 ('hypervisor-virtualization-security','Hypervisor & Virtualization Security Engineering','EXPERT','20–22 HOURS',8,true,18900),
 ('memory-forensics-volatile-analysis','Memory Forensics & Volatile Evidence Analysis','EXPERT','22–24 HOURS',8,true,18900),
 ('windows-dfir-event-forensics','Windows Digital Forensics & Event Reconstruction','EXPERT','20–22 HOURS',8,true,17900),
 ('linux-dfir-artifact-investigation','Linux Digital Forensics & Artifact Investigation','EXPERT','20–22 HOURS',8,true,17900),
 ('graphql-api-security','GraphQL Security & API Query Governance','EXPERT','18–20 HOURS',8,true,16900),
 ('cdn-cache-proxy-security','CDN, Web Cache & Reverse Proxy Security','EXPERT','20–22 HOURS',8,true,17900),
 ('attack-surface-exposure-management','External Attack Surface & Exposure Management','EXPERT','20–22 HOURS',8,true,16900),
 ('vulnerability-management-risk-remediation','Enterprise Vulnerability Management & Risk-Based Remediation','EXPERT','20–22 HOURS',8,true,16900),
 ('bug-bounty-responsible-disclosure','Bug Bounty Operations & Responsible Vulnerability Disclosure','EXPERT','20–22 HOURS',8,true,17900),
 ('detection-as-code-sigma-yara','Detection-as-Code & Sigma/YARA Rule Engineering','EXPERT','20–22 HOURS',8,true,17900),
 ('security-data-science-anomaly-analytics','Security Data Science & Behavioral Analytics','EXPERT','22–24 HOURS',8,true,18900),
 ('quantum-safe-crypto-migration','Quantum-Safe Cryptography Migration & Post-Quantum Readiness','EXPERT','22–24 HOURS',8,true,19900),
 ('ai-agent-security-tool-assurance','AI Agent Security & Tool-Boundary Assurance','EXPERT','22–24 HOURS',8,true,19900),
 ('physical-security-access-control','Physical Security Systems & Access-Control Assurance','EXPERT','18–20 HOURS',8,true,16900),
 ('network-access-control-device-trust','Network Access Control & Device Trust Engineering','EXPERT','18–20 HOURS',8,true,16900),
 ('network-deception-honeypot-operations','Network Deception, Honeypots & Defensive Lure Operations','EXPERT','20–22 HOURS',8,true,17900),
 ('identity-governance-pam-engineering','Identity Governance, Privileged Access & PAM Engineering','EXPERT','22–24 HOURS',8,true,18900),
  ('advanced-python-data-automation','Advanced Python — Data Engineering, Automation and AI Workflows','EXPERT','16–20 HOURS',8,true,17900),
  ('typescript-fullstack-architecture','TypeScript Full-Stack Architecture & Production Web Systems','EXPERT','16–20 HOURS',8,true,18900),
  ('java-enterprise-distributed-systems','Java Enterprise & Distributed Systems Engineering','EXPERT','16–20 HOURS',8,true,18900),
  ('cpp-systems-performance','C++ Systems & Performance Engineering','EXPERT','16–20 HOURS',8,true,19900),
  ('rust-systems-security','Rust Systems Security & Memory-Safe Engineering','EXPERT','16–20 HOURS',8,true,19900),
  ('go-cloud-platform-engineering','Go Cloud-Native Platform Engineering','EXPERT','16–20 HOURS',8,true,18900),
  ('dotnet-cloud-native','Cloud-Native .NET Architecture & Reliability','EXPERT','16–20 HOURS',8,true,18900),
  ('laravel-high-scale-backend','High-Scale PHP & Laravel Backend Engineering','EXPERT','16–20 HOURS',8,true,17900),
  ('mobile-engineering-at-scale','Mobile Product Engineering at Scale','EXPERT','16–20 HOURS',8,true,18900),
  ('database-performance-engineering','Database Performance & Data Engineering','EXPERT','16–20 HOURS',8,true,19900),
  ('growth-marketing-experimentation','Growth Marketing & Conversion Experimentation','EXPERT','16–20 HOURS',8,true,17900),
  ('technical-seo-content-operations','Technical SEO & Content Operations Engineering','EXPERT','16–20 HOURS',8,true,17900),
  ('paid-media-attribution','Paid Media, Campaign Optimization & Attribution','EXPERT','16–20 HOURS',8,true,17900),
  ('freelance-studio-agency-operations','Freelance Studio & Agency Operations Masterclass','EXPERT','16–20 HOURS',8,true,18900),
  ('ada-safety-critical-software','Ada — High-Assurance & Safety-Critical Software','EXPERT','20–24 HOURS',8,true,19900),
  ('ai-agent-workflows-evaluation','AI Agent Workflows — Tool Safety, Orchestration & Evaluation','EXPERT','20–24 HOURS',8,true,19900),
  ('ai-integration-engineering','AI Integration Engineering — Production APIs & Evaluations','EXPERT','20–24 HOURS',8,true,18900),
  ('assembly-systems-programming','Assembly Language — x86-64 & ARM64 Systems Programming','EXPERT','20–24 HOURS',8,true,19900),
  ('cloud-devops-infrastructure-as-code','Cloud DevOps & Infrastructure as Code — Secure Platform Delivery','EXPERT','20–24 HOURS',8,true,19900),
  ('cobol-enterprise-modernization','COBOL — Enterprise Systems & Legacy Modernization','EXPERT','20–24 HOURS',8,true,17900),
  ('elixir-distributed-systems','Elixir & OTP — Fault-Tolerant Distributed Applications','EXPERT','20–24 HOURS',8,true,18900),
  ('erlang-reliable-systems','Erlang/OTP — Reliable Messaging & Concurrent Systems','EXPERT','20–24 HOURS',8,true,18900),
  ('freelance-finance-pricing','Freelance Finance & Pricing — Sustainable Independent Practice','EXPERT','20–24 HOURS',8,true,17900),
  ('haskell-functional-engineering','Haskell — Type-Driven Functional Systems Engineering','EXPERT','20–24 HOURS',8,true,18900),
  ('mojo-ai-performance-engineering','Mojo — High-Performance AI & Systems Programming','EXPERT','20–24 HOURS',8,true,19900),
  ('nix-reproducible-infrastructure','Nix & Reproducible Systems — Declarative Infrastructure','EXPERT','20–24 HOURS',8,true,16900),
  ('ocaml-type-driven-systems','OCaml — Type Systems, Compilers & Verified Data Pipelines','EXPERT','20–24 HOURS',8,true,18900),
  ('solidity-smart-contract-engineering','Solidity — Smart Contract Engineering & Security Assurance','EXPERT','20–24 HOURS',8,true,19900),
  ('zig-systems-programming','Zig — Modern Systems Programming & C Interoperability','EXPERT','20–24 HOURS',8,true,18900)
on conflict(course_id) do update set
 title=excluded.title,level=excluded.level,estimated_time=excluded.estimated_time,
 lesson_count=excluded.lesson_count,is_premium=true,price_pkr=excluded.price_pkr;

create table if not exists app_private.academy_entitlements (
  entitlement_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.academy_courses(course_id) on delete cascade,
  source text not null default 'manual_verified_payment'
    check (source in ('manual_verified_payment','founder_comp','migration')),
  payment_reference text,
  granted_by uuid references auth.users(id) on delete set null,
  granted_at timestamptz not null default now(),
  expires_at timestamptz,
  unique(user_id,course_id),
  check (payment_reference is null or char_length(payment_reference) between 3 and 120)
);

create table if not exists app_private.academy_purchase_requests (
  request_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.academy_courses(course_id) on delete cascade,
  amount_pkr integer not null check (amount_pkr > 0),
  currency text not null default 'PKR' check (currency='PKR'),
  status text not null default 'pending'
    check (status in ('pending','approved','rejected')),
  payment_reference text,
  review_note text,
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  check (payment_reference is null or char_length(payment_reference) between 3 and 120),
  check (review_note is null or char_length(review_note) <= 500)
);

alter table app_private.academy_entitlements enable row level security;
alter table app_private.academy_purchase_requests enable row level security;
revoke all on schema app_private from public, anon;
grant usage on schema app_private to authenticated;
revoke all on table app_private.academy_entitlements from public, anon, authenticated;
revoke all on table app_private.academy_purchase_requests from public, anon, authenticated;

create index if not exists academy_entitlements_user_course_idx
  on app_private.academy_entitlements(user_id,course_id);
create index if not exists academy_entitlements_course_id_idx
  on app_private.academy_entitlements(course_id);
create index if not exists academy_entitlements_granted_by_idx
  on app_private.academy_entitlements(granted_by);
create index if not exists academy_purchase_requests_user_created_idx
  on app_private.academy_purchase_requests(user_id,requested_at desc);
create index if not exists academy_purchase_requests_status_created_idx
  on app_private.academy_purchase_requests(status,requested_at desc);
create index if not exists academy_purchase_requests_course_id_idx
  on app_private.academy_purchase_requests(course_id);
create index if not exists academy_purchase_requests_reviewed_by_idx
  on app_private.academy_purchase_requests(reviewed_by);
create unique index if not exists academy_purchase_requests_one_pending_idx
  on app_private.academy_purchase_requests(user_id,course_id) where status='pending';

create or replace function app_private.has_academy_course_access(p_course_id text)
returns boolean
language plpgsql stable security definer set search_path=''
as $function$
declare
  v_user uuid:=auth.uid();
  v_is_anonymous boolean:=coalesce((auth.jwt()->>'is_anonymous')::boolean,false);
  v_is_premium boolean;
begin
  if v_user is null or v_is_anonymous then return false; end if;
  select c.is_premium into v_is_premium
    from public.academy_courses c where c.course_id=p_course_id;
  if not found then return false; end if;
  if not v_is_premium or app_private.is_admin() then return true; end if;
  return exists (
    select 1 from app_private.academy_entitlements e
     where e.user_id=v_user and e.course_id=p_course_id
       and (e.expires_at is null or e.expires_at>now())
  );
end;
$function$;
revoke all on function app_private.has_academy_course_access(text) from public,anon;
grant execute on function app_private.has_academy_course_access(text) to authenticated;

create or replace function app_private.list_my_academy_entitlements()
returns text[] language sql stable security definer set search_path=''
as $function$
  select coalesce(array_agg(e.course_id order by e.course_id),array[]::text[])
    from app_private.academy_entitlements e
   where e.user_id=(select auth.uid())
     and (e.expires_at is null or e.expires_at>now());
$function$;
revoke all on function app_private.list_my_academy_entitlements() from public,anon;
grant execute on function app_private.list_my_academy_entitlements() to authenticated;

create or replace function app_private.get_my_academy_purchase_status(p_course_id text)
returns jsonb language plpgsql stable security definer set search_path=''
as $function$
declare
  v_user uuid:=auth.uid();
  v_request app_private.academy_purchase_requests%rowtype;
begin
  if v_user is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then
    raise exception 'A signed-in member session is required';
  end if;
  select * into v_request from app_private.academy_purchase_requests r
   where r.user_id=v_user and r.course_id=p_course_id
   order by r.requested_at desc limit 1;
  if not found then return 'null'::jsonb; end if;
  return jsonb_build_object(
    'request_id',v_request.request_id,'status',v_request.status,
    'amount_pkr',v_request.amount_pkr,'currency',v_request.currency,
    'requested_at',v_request.requested_at,'reviewed_at',v_request.reviewed_at,
    'review_note',v_request.review_note
  );
end;
$function$;
revoke all on function app_private.get_my_academy_purchase_status(text) from public,anon;
grant execute on function app_private.get_my_academy_purchase_status(text) to authenticated;

create or replace function app_private.request_academy_purchase(p_course_id text)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare
  v_user uuid:=auth.uid();
  v_course public.academy_courses%rowtype;
  v_request app_private.academy_purchase_requests%rowtype;
begin
  if v_user is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then
    raise exception 'Sign in with a confirmed member account before requesting a premium course';
  end if;
  select * into v_course from public.academy_courses c
   where c.course_id=p_course_id and c.is_premium=true;
  if not found or v_course.price_pkr is null then
    raise exception 'This premium course is not currently available for purchase';
  end if;
  if exists (
    select 1 from app_private.academy_entitlements e
     where e.user_id=v_user and e.course_id=p_course_id
       and (e.expires_at is null or e.expires_at>now())
  ) then
    return jsonb_build_object('status','unlocked','course_id',p_course_id);
  end if;
  insert into app_private.academy_purchase_requests(user_id,course_id,amount_pkr,currency)
  values(v_user,p_course_id,v_course.price_pkr,'PKR')
  on conflict(user_id,course_id) where status='pending' do nothing;
  select * into v_request from app_private.academy_purchase_requests r
   where r.user_id=v_user and r.course_id=p_course_id and r.status='pending'
   order by r.requested_at desc limit 1;
  return jsonb_build_object(
    'request_id',v_request.request_id,'status',v_request.status,
    'amount_pkr',v_request.amount_pkr,'currency',v_request.currency,
    'course_id',p_course_id
  );
end;
$function$;
revoke all on function app_private.request_academy_purchase(text) from public,anon;
grant execute on function app_private.request_academy_purchase(text) to authenticated;

create or replace function app_private.admin_list_academy_purchase_requests()
returns table(
 request_id uuid,user_id uuid,email text,display_name text,course_id text,
 course_title text,amount_pkr integer,currency text,status text,
 payment_reference text,review_note text,requested_at timestamptz,reviewed_at timestamptz
)
language plpgsql stable security definer set search_path=''
as $function$
begin
  if auth.uid() is null or not app_private.is_admin() then
    raise exception 'Founder administrator access is required';
  end if;
  return query
  select r.request_id,r.user_id,u.email::text,p.display_name,r.course_id,c.title,
         r.amount_pkr,r.currency,r.status,r.payment_reference,r.review_note,
         r.requested_at,r.reviewed_at
    from app_private.academy_purchase_requests r
    join auth.users u on u.id=r.user_id
    left join public.profiles p on p.id=r.user_id
    join public.academy_courses c on c.course_id=r.course_id
   order by case r.status when 'pending' then 0 when 'approved' then 1 else 2 end,
            r.requested_at desc
   limit 100;
end;
$function$;
revoke all on function app_private.admin_list_academy_purchase_requests() from public,anon;
grant execute on function app_private.admin_list_academy_purchase_requests() to authenticated;

create or replace function app_private.admin_approve_academy_purchase(
 p_request_id uuid,p_payment_reference text
)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_request app_private.academy_purchase_requests%rowtype;
begin
  if auth.uid() is null or not app_private.is_admin() then
    raise exception 'Founder administrator access is required';
  end if;
  if p_payment_reference is null or char_length(pg_catalog.btrim(p_payment_reference)) not between 3 and 120 then
    raise exception 'Enter a verified payment reference between 3 and 120 characters';
  end if;
  update app_private.academy_purchase_requests r
     set status='approved',payment_reference=pg_catalog.btrim(p_payment_reference),
         reviewed_at=now(),reviewed_by=auth.uid()
   where r.request_id=p_request_id and r.status='pending'
   returning r.* into v_request;
  if not found then raise exception 'This request is no longer pending or does not exist'; end if;
  insert into app_private.academy_entitlements(
    user_id,course_id,source,payment_reference,granted_by
  ) values (
    v_request.user_id,v_request.course_id,'manual_verified_payment',
    pg_catalog.btrim(p_payment_reference),auth.uid()
  )
  on conflict(user_id,course_id) do update set
    source=excluded.source,payment_reference=excluded.payment_reference,
    granted_by=excluded.granted_by,granted_at=now(),expires_at=null;
  return jsonb_build_object(
    'status','approved','request_id',v_request.request_id,
    'user_id',v_request.user_id,'course_id',v_request.course_id
  );
end;
$function$;
revoke all on function app_private.admin_approve_academy_purchase(uuid,text) from public,anon;
grant execute on function app_private.admin_approve_academy_purchase(uuid,text) to authenticated;

create or replace function app_private.admin_reject_academy_purchase(
 p_request_id uuid,p_review_note text
)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_request app_private.academy_purchase_requests%rowtype;
begin
  if auth.uid() is null or not app_private.is_admin() then
    raise exception 'Founder administrator access is required';
  end if;
  if p_review_note is null or char_length(pg_catalog.btrim(p_review_note)) not between 3 and 500 then
    raise exception 'Add a short review note before rejecting this request';
  end if;
  update app_private.academy_purchase_requests r
     set status='rejected',review_note=pg_catalog.btrim(p_review_note),
         reviewed_at=now(),reviewed_by=auth.uid()
   where r.request_id=p_request_id and r.status='pending'
   returning r.* into v_request;
  if not found then raise exception 'This request is no longer pending or does not exist'; end if;
  return jsonb_build_object('status','rejected','request_id',v_request.request_id);
end;
$function$;
revoke all on function app_private.admin_reject_academy_purchase(uuid,text) from public,anon;
grant execute on function app_private.admin_reject_academy_purchase(uuid,text) to authenticated;

create or replace function public.get_academy_course_access(p_course_id text)
returns boolean language sql stable security invoker set search_path=''
as $function$ select app_private.has_academy_course_access(p_course_id); $function$;
create or replace function public.list_my_academy_entitlements()
returns text[] language sql stable security invoker set search_path=''
as $function$ select app_private.list_my_academy_entitlements(); $function$;
create or replace function public.get_my_academy_purchase_status(p_course_id text)
returns jsonb language sql stable security invoker set search_path=''
as $function$ select app_private.get_my_academy_purchase_status(p_course_id); $function$;
create or replace function public.request_academy_purchase(p_course_id text)
returns jsonb language sql security invoker set search_path=''
as $function$ select app_private.request_academy_purchase(p_course_id); $function$;
create or replace function public.admin_list_academy_purchase_requests()
returns table(
 request_id uuid,user_id uuid,email text,display_name text,course_id text,
 course_title text,amount_pkr integer,currency text,status text,
 payment_reference text,review_note text,requested_at timestamptz,reviewed_at timestamptz
)
language sql stable security invoker set search_path=''
as $function$ select * from app_private.admin_list_academy_purchase_requests(); $function$;
create or replace function public.admin_approve_academy_purchase(p_request_id uuid,p_payment_reference text)
returns jsonb language sql security invoker set search_path=''
as $function$ select app_private.admin_approve_academy_purchase(p_request_id,p_payment_reference); $function$;
create or replace function public.admin_reject_academy_purchase(p_request_id uuid,p_review_note text)
returns jsonb language sql security invoker set search_path=''
as $function$ select app_private.admin_reject_academy_purchase(p_request_id,p_review_note); $function$;

revoke all on function public.get_academy_course_access(text) from public,anon;
revoke all on function public.list_my_academy_entitlements() from public,anon;
revoke all on function public.get_my_academy_purchase_status(text) from public,anon;
revoke all on function public.request_academy_purchase(text) from public,anon;
revoke all on function public.admin_list_academy_purchase_requests() from public,anon;
revoke all on function public.admin_approve_academy_purchase(uuid,text) from public,anon;
revoke all on function public.admin_reject_academy_purchase(uuid,text) from public,anon;
grant execute on function public.get_academy_course_access(text) to authenticated;
grant execute on function public.list_my_academy_entitlements() to authenticated;
grant execute on function public.get_my_academy_purchase_status(text) to authenticated;
grant execute on function public.request_academy_purchase(text) to authenticated;
grant execute on function public.admin_list_academy_purchase_requests() to authenticated;
grant execute on function public.admin_approve_academy_purchase(uuid,text) to authenticated;
grant execute on function public.admin_reject_academy_purchase(uuid,text) to authenticated;

drop policy if exists academy_lessons_member_read on public.academy_lessons;
drop policy if exists academy_lessons_course_access on public.academy_lessons;
create policy academy_lessons_course_access on public.academy_lessons
 for select to authenticated using ((select app_private.has_academy_course_access(course_id)));

drop policy if exists academy_quiz_questions_member_read on public.academy_quiz_questions;
drop policy if exists academy_quiz_questions_course_access on public.academy_quiz_questions;
create policy academy_quiz_questions_course_access on public.academy_quiz_questions
 for select to authenticated using ((select app_private.has_academy_course_access(course_id)));

drop policy if exists academy_progress_read_own on public.academy_progress;
create policy academy_progress_read_own on public.academy_progress
 for select to authenticated using (
  (select auth.uid())=user_id and (select app_private.has_academy_course_access(course_id))
);
drop policy if exists academy_progress_insert_own on public.academy_progress;
create policy academy_progress_insert_own on public.academy_progress
 for insert to authenticated with check (
  (select auth.uid())=user_id and (select app_private.has_academy_course_access(course_id))
);
drop policy if exists academy_progress_update_own on public.academy_progress;
create policy academy_progress_update_own on public.academy_progress
 for update to authenticated using (
  (select auth.uid())=user_id and (select app_private.has_academy_course_access(course_id))
) with check (
  (select auth.uid())=user_id and (select app_private.has_academy_course_access(course_id))
);

-- Keep grading server-side and explicitly require course entitlement.
create or replace function app_private.grade_academy_quiz(p_course_id text,p_answers jsonb)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare
  v_user uuid:=auth.uid(); v_total integer; v_valid_answers integer;
  v_score integer:=0; v_choice integer; v_correct integer;
  v_feedback jsonb:='[]'::jsonb; v_question record;
  v_explanation text; v_attempt_id uuid;
begin
  if v_user is null or ((auth.jwt())->>'is_anonymous') is not distinct from 'true' then
    raise exception 'A signed-in member session is required';
  end if;
  if not app_private.has_academy_course_access(p_course_id) then
    raise exception 'Purchase or obtain administrator access to this premium course before submitting its assessment';
  end if;
  if pg_catalog.jsonb_typeof(p_answers) is distinct from 'array' then
    raise exception 'Answers must be a JSON array';
  end if;
  select pg_catalog.count(*) into v_total from public.academy_quiz_questions q where q.course_id=p_course_id;
  if v_total<1 then raise exception 'No assessment is configured for this course'; end if;
  if pg_catalog.jsonb_array_length(p_answers)<>v_total then
    raise exception 'Submit exactly one answer for every assessment question';
  end if;
  select pg_catalog.count(distinct answer.value->>'question_id') into v_valid_answers
    from pg_catalog.jsonb_array_elements(p_answers) answer(value)
    join public.academy_quiz_questions q
      on q.question_id=answer.value->>'question_id' and q.course_id=p_course_id
   where (answer.value->>'choice') ~ '^[0-9]+$';
  if v_valid_answers<>v_total then raise exception 'Answers contain a missing, duplicate or invalid question'; end if;
  for v_question in
    select q.question_id,q.options from public.academy_quiz_questions q
     where q.course_id=p_course_id order by q.question_order
  loop
    select (answer.value->>'choice')::integer into v_choice
      from pg_catalog.jsonb_array_elements(p_answers) answer(value)
     where answer.value->>'question_id'=v_question.question_id;
    if v_choice<0 or v_choice>=pg_catalog.jsonb_array_length(v_question.options) then
      raise exception 'An answer choice is outside the permitted range';
    end if;
    select k.correct_index,k.explanation into v_correct,v_explanation
      from app_private.academy_quiz_keys k where k.question_id=v_question.question_id;
    if not found then raise exception 'Assessment key is incomplete'; end if;
    if v_choice=v_correct then v_score:=v_score+1; end if;
    v_feedback:=v_feedback||pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
      'question_id',v_question.question_id,'correct',(v_choice=v_correct),
      'correct_index',v_correct,'explanation',v_explanation
    ));
  end loop;
  insert into public.academy_quiz_attempts(user_id,course_id,score,total_questions,passed)
  values(v_user,p_course_id,v_score,v_total,(v_score*100>=v_total*70))
  returning attempt_id into v_attempt_id;
  return pg_catalog.jsonb_build_object(
    'attempt_id',v_attempt_id,'score',v_score,'total',v_total,
    'percentage',pg_catalog.round((100.0*v_score/v_total)::numeric,1),
    'passed',(v_score*100>=v_total*70),'pass_mark',70,'feedback',v_feedback
  );
end;
$function$;

create index if not exists academy_quiz_attempts_course_id_idx
 on public.academy_quiz_attempts(course_id);

commit;
