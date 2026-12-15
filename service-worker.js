'use strict';
const CACHE_NAME = 'zero-labs-shell-v63';
const CORE_ASSETS = [
  './',
  './index.html',
  './learning-platform.js',
  './platform.css',
  './academy.html',
  './learn.html',
  './paths.html',
  './projects.html',
  './resources.html',
  './pricing.html',
  './career-center.html',
  './certifications.html',
  './studio.html',
  './challenges.html',
  './reference.html',
  './course-react-ui-engineering.html',
  './course-data-visualization-storytelling.html',
  './course-data-engineering-pipelines.html',
  './course-math-statistics-for-computing.html',
  './course-software-testing-qa-automation.html',
  './course-algorithms-interview-foundations.html',
  './course-node-backend-api-engineering.html',
  './course-developer-tooling-open-source.html',
  './course-it-operations-troubleshooting.html',
  './course-creative-coding-game-design.html',
  './security.html',
  './checkup.html',
  './labs.html',
  './tools.html',
  './research.html',
  './research-note-001.html',
  './research-note-002.html',
  './research-note-003.html',
  './research-note-004.html',
  './research-note-005.html',
  './services.html',
  './about.html',
  './trust.html',
  './certificate.html',
  './contact.html',
  './course-foundations.html',
  './course-linux.html',
  './course-networking.html',
  './course-web.html',
  './course-forensics.html',
  './course-osint.html',
  './course-appsec-engineering.html',
  './course-cloud-security.html',
  './course-incident-response.html',
  './course-detection-engineering.html',
  './course-zero-trust.html',
  './course-security-architecture.html',
  './course-identity-engineering.html',
  './course-mobile-application-security.html',
  './course-container-kubernetes-security.html',
  './course-malware-analysis-defensive.html',
  './course-ai-ml-security.html',
  './course-grc-risk-compliance.html',
  './course-adversary-emulation.html',
  './course-cloud-resilience-incident-command.html',
  './course-secure-ai-product-assurance.html',
  './course-executive-security-leadership.html',
  './course-web-app-ethical-hacking.html',
  './course-network-pentest-segmentation.html',
  './course-active-directory-security.html',
  './course-cloud-pentest-assurance.html',
  './course-red-team-operations.html',
  './course-wireless-security-assessment.html',
  './course-api-security-testing.html',
  './course-reverse-engineering-malware-lab.html',
  './course-exploit-research-secure-poc.html',
  './course-vulnerability-research-disclosure.html',
  './course-browser-security-engineering.html',
  './course-oauth-oidc-security.html',
  './course-saml-federation-security.html',
  './course-pki-certificate-security.html',
  './course-cryptographic-key-management.html',
  './course-windows-endpoint-defense.html',
  './course-linux-server-hardening.html',
  './course-macos-enterprise-security.html',
  './course-edr-engineering.html',
  './course-siem-engineering.html',
  './course-soar-security-automation.html',
  './course-soc-operations-engineering.html',
  './course-threat-intelligence-operations.html',
  './course-advanced-threat-hunting.html',
  './course-mitre-attack-detection.html',
  './course-ransomware-resilience.html',
  './course-email-security-bec-defense.html',
  './course-phishing-resistant-identity.html',
  './course-insider-risk-analytics.html',
  './course-database-security-governance.html',
  './course-postgres-supabase-security.html',
  './course-secrets-workload-identity.html',
  './course-cicd-pipeline-security.html',
  './course-software-supply-chain-assurance.html',
  './course-microservices-service-mesh.html',
  './course-serverless-security.html',
  './course-aws-security-engineering.html',
  './course-azure-security-engineering.html',
  './course-gcp-security-engineering.html',
  './course-saas-security-posture.html',
  './course-cloud-forensics-investigation.html',
  './course-cloud-native-runtime-defense.html',
  './course-kubernetes-incident-response.html',
  './course-network-traffic-forensics.html',
  './course-firewall-architecture.html',
  './course-vpn-remote-access-security.html',
  './course-dns-security-infrastructure.html',
  './course-email-authentication-security.html',
  './course-iot-security-assessment.html',
  './course-ics-ot-cybersecurity.html',
  './course-embedded-firmware-security.html',
  './course-automotive-cybersecurity.html',
  './course-5g-telecom-security.html',
  './course-blockchain-smart-contract.html',
  './course-defi-protocol-security.html',
  './course-privacy-engineering-governance.html',
  './course-data-loss-prevention.html',
  './course-digital-identity-fraud-defense.html',
  './course-payment-security-pci.html',
  './course-threat-modeling-architecture-elite.html',
  './course-security-testing-fuzzing.html',
  './course-secure-code-review-sast-dast.html',
  './course-browser-extension-wasm.html',
  './course-android-security-research.html',
  './course-ios-app-security.html',
  './course-enterprise-backup-recovery.html',
  './course-binary-program-security.html',
  './course-windows-kernel-security.html',
  './course-linux-kernel-security.html',
  './course-uefi-platform-firmware.html',
  './course-hardware-security-side-channel.html',
  './course-bluetooth-ble-security.html',
  './course-nfc-rfid-access-security.html',
  './course-software-defined-radio-security.html',
  './course-satellite-space-cybersecurity.html',
  './course-bgp-rpki-routing-security.html',
  './course-sdwan-sase-security.html',
  './course-hypervisor-virtualization-security.html',
  './course-memory-forensics-volatile-analysis.html',
  './course-windows-dfir-event-forensics.html',
  './course-linux-dfir-artifact-investigation.html',
  './course-graphql-api-security.html',
  './course-cdn-cache-proxy-security.html',
  './course-attack-surface-exposure-management.html',
  './course-vulnerability-management-risk-remediation.html',
  './course-bug-bounty-responsible-disclosure.html',
  './course-detection-as-code-sigma-yara.html',
  './course-security-data-science-anomaly-analytics.html',
  './course-quantum-safe-crypto-migration.html',
  './course-ai-agent-security-tool-assurance.html',
  './course-physical-security-access-control.html',
  './course-network-access-control-device-trust.html',
  './course-network-deception-honeypot-operations.html',
  './course-identity-governance-pam-engineering.html',
  './course-html-css-frontend.html',
  './course-python-programming.html',
  './course-javascript-typescript.html',
  './course-java-programming.html',
  './course-c-cpp-programming.html',
  './course-csharp-dotnet.html',
  './course-go-programming.html',
  './course-rust-programming.html',
  './course-php-laravel.html',
  './course-ruby-rails.html',
  './course-swift-ios.html',
  './course-kotlin-android.html',
  './course-dart-flutter.html',
  './course-sql-database.html',
  './course-r-data-analysis.html',
  './course-bash-powershell.html',
  './course-lua-game-scripting.html',
  './course-matlab-scientific-computing.html',
  './course-perl-automation.html',
  './course-scala-functional-systems.html',
  './course-digital-marketing-foundations.html',
  './course-seo-content-strategy.html',
  './course-social-media-community-growth.html',
  './course-freelancing-client-delivery.html',
  './course-ui-ux-product-design.html',
  './course-video-editing-content-production.html',
  './course-advanced-python-data-automation.html',
  './course-typescript-fullstack-architecture.html',
  './course-java-enterprise-distributed-systems.html',
  './course-cpp-systems-performance.html',
  './course-rust-systems-security.html',
  './course-go-cloud-platform-engineering.html',
  './course-dotnet-cloud-native.html',
  './course-laravel-high-scale-backend.html',
  './course-mobile-engineering-at-scale.html',
  './course-database-performance-engineering.html',
  './course-growth-marketing-experimentation.html',
  './course-technical-seo-content-operations.html',
  './course-paid-media-attribution.html',
  './course-freelance-studio-agency-operations.html',
  './course-ada-safety-critical-software.html',
  './course-ai-agent-workflows-evaluation.html',
  './course-ai-integration-engineering.html',
  './course-assembly-systems-programming.html',
  './course-business-communication-remote-work.html',
  './course-clojure-functional-data.html',
  './course-cloud-devops-infrastructure-as-code.html',
  './course-cobol-enterprise-modernization.html',
  './course-content-strategy-copywriting.html',
  './course-crm-sales-automation.html',
  './course-data-analytics-business-intelligence.html',
  './course-delphi-rad-programming.html',
  './course-ecommerce-store-operations.html',
  './course-elixir-distributed-systems.html',
  './course-elm-functional-frontend.html',
  './course-erlang-reliable-systems.html',
  './course-fortran-hpc.html',
  './course-freelance-finance-pricing.html',
  './course-fsharp-dotnet-functional.html',
  './course-gdscript-game-development.html',
  './course-gleam-functional-services.html',
  './course-graphic-design-brand-systems.html',
  './course-groovy-jvm-development.html',
  './course-haskell-functional-engineering.html',
  './course-julia-scientific-computing.html',
  './course-lisp-programming.html',
  './course-micropython-embedded.html',
  './course-mojo-ai-performance-engineering.html',
  './course-nix-reproducible-infrastructure.html',
  './course-objective-c-legacy-ios.html',
  './course-ocaml-type-driven-systems.html',
  './course-odin-systems-language.html',
  './course-project-management-delivery.html',
  './course-prolog-logic-programming.html',
  './course-solidity-smart-contract-engineering.html',
  './course-technical-writing-documentation.html',
  './course-vba-office-automation.html',
  './course-visual-basic-dotnet.html',
  './course-zig-systems-programming.html',
  './courses.html',
  './offline.html',
  './platform.css?v=53',
  './learning-platform.js?v=2',
  './learning-platform.js?v=3',',
  './premium.js',
  './favicon.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        await cache.addAll(CORE_ASSETS);
        /* Force-refresh the shared stylesheet so every route receives the current design. */
        const styleUrl = new URL('./platform.css?v=53', self.registration.scope);
        const styleResponse = await fetch(new Request(styleUrl, { cache: 'reload' }));
        if (!styleResponse.ok) throw new Error('Could not refresh the shared site stylesheet.');
        await cache.put(styleUrl.toString(), styleResponse);
        /* Refresh the shared application bundle so language support reaches every route. */
        const scriptUrl = new URL('./premium.js', self.registration.scope);
        const scriptResponse = await fetch(new Request(scriptUrl, { cache: 'reload' }));
        if (!scriptResponse.ok) throw new Error('Could not refresh the shared application script.');
        await cache.put(scriptUrl.toString(), scriptResponse);
        const learningUrl = new URL('./learning-platform.js?v=3', self.registration.scope);
        const learningResponse = await fetch(new Request(learningUrl, { cache: 'reload' }));
        if (!learningResponse.ok) throw new Error('Could not refresh the learning-platform module.');
        await cache.put(learningUrl.toString(), learningResponse);
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('zero-labs-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const scopePath = new URL('./', self.registration.scope).pathname;
  if (url.origin !== self.location.origin || !url.pathname.startsWith(scopePath)) return;

  /* Normalize every page's legacy stylesheet URL to the current shared stylesheet. */
  if (url.pathname.endsWith('/platform.css')) {
    const canonicalStyleUrl = new URL('./platform.css?v=53', self.registration.scope);
    event.respondWith(
      fetch(new Request(canonicalStyleUrl, { cache: 'reload' }))
        .then(async response => {
          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(canonicalStyleUrl.toString(), response.clone());
          }
          return response;
        })
        .catch(async () => {
          return (await caches.match(canonicalStyleUrl.toString())) ||
            (await caches.match(request));
        })
    );
    return;
  }

  if (request.mode === 'navigate') {
    const network = fetch(request).then(async response => {
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    });
    event.waitUntil(network.then(() => undefined).catch(() => undefined));
    event.respondWith(
      network.catch(async () => {
        return (await caches.match(request)) ||
          (await caches.match(new URL('offline.html', self.registration.scope).toString()));
      })
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then(async response => {
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      })
      .catch(async () => {
        return await caches.match(request);
      })
  );
});
