'use strict';
const CACHE_NAME = 'zero-labs-shell-v14';
const CORE_ASSETS = [
  './',
  './index.html',
  './academy.html',
  './checkup.html',
  './labs.html',
  './tools.html',
  './research.html',
  './services.html',
  './about.html',
  './trust.html',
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
  './courses.html',
  './offline.html',
  './platform.css',
  './premium.js',
  './favicon.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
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
