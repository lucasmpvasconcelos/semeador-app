/**
 * Semeador — Service Worker
 * Cache-first para assets estáticos, network-first para API Bíblica
 * Versão: 1.0.0
 */

const CACHE_NAME = 'semeador-v1';
const CACHE_STATIC = 'semeador-static-v1';
const CACHE_DYNAMIC = 'semeador-dynamic-v1';

// Assets para pré-cache obrigatório (App Shell)
const STATIC_ASSETS = [
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
];

// Domínios permitidos para cache dinâmico
const CACHEABLE_ORIGINS = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com',
  'https://images.unsplash.com',
  'https://upload.wikimedia.org',
];

// APIs que NUNCA devem ser cacheadas (dados sensíveis/chave API)
const NO_CACHE_ORIGINS = [
  'https://generativelanguage.googleapis.com', // Gemini API — contém API Key na URL
];

/* ============================================================
   INSTALL — Pré-cache do App Shell
============================================================ */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_STATIC)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting()) // Ativa imediatamente sem aguardar aba fechar
  );
});

/* ============================================================
   ACTIVATE — Limpa caches antigos
============================================================ */
self.addEventListener('activate', (event) => {
  const VALID_CACHES = [CACHE_STATIC, CACHE_DYNAMIC];
  event.waitUntil(
    caches.keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => !VALID_CACHES.includes(name))
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim()) // Assume controle de todas as abas imediatamente
  );
});

/* ============================================================
   FETCH — Estratégia de Cache
============================================================ */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignorar: métodos não-GET
  if (request.method !== 'GET') return;

  // Ignorar: extensões do browser (chrome-extension://, etc.)
  if (!['http:', 'https:'].includes(url.protocol)) return;

  // SEGURANÇA: Nunca cachear chamadas à API Gemini (contém API Key na URL)
  if (NO_CACHE_ORIGINS.some((origin) => request.url.startsWith(origin))) {
    // Network Only — sem cache
    event.respondWith(fetch(request));
    return;
  }

  // Estratégia: Cache First para fontes e imagens estáticas
  if (CACHEABLE_ORIGINS.some((origin) => request.url.startsWith(origin))) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Estratégia: Cache First para App Shell (HTML, manifest, ícones)
  if (request.url.includes('/index.html') || request.url.includes('/manifest.json') || request.url.includes('/icons/')) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Estratégia: Network First para API Bíblica (dados dinâmicos)
  if (request.url.includes('bible-api.com')) {
    event.respondWith(networkFirstWithCache(request));
    return;
  }

  // Padrão: Network First com fallback para cache
  event.respondWith(networkFirstWithCache(request));
});

/* ============================================================
   ESTRATÉGIAS DE CACHE
============================================================ */

/** Cache First: serve do cache, só busca na rede se não estiver em cache */
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_DYNAMIC);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    return new Response('Recurso não disponível offline.', {
      status: 503,
      statusText: 'Service Unavailable',
    });
  }
}

/** Network First: tenta rede, cai no cache se offline */
async function networkFirstWithCache(request) {
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_DYNAMIC);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;

    // Fallback final: retorna o index.html (SPA fallback)
    const appShell = await caches.match('./index.html');
    return appShell || new Response('Offline — conteúdo não disponível.', { status: 503 });
  }
}

/* ============================================================
   BACKGROUND SYNC — Resync quando voltar online
============================================================ */
self.addEventListener('sync', (event) => {
  if (event.tag === 'semeador-sync') {
    console.log('[SW] Background sync triggered');
  }
});

/* ============================================================
   PUSH NOTIFICATIONS (futuro)
============================================================ */
self.addEventListener('push', (event) => {
  if (!event.data) return;
  const data = event.data.json();
  self.registration.showNotification(data.title || 'Semeador', {
    body: data.body || 'Nova mensagem do Semeador',
    icon: './icons/icon-192.png',
    badge: './icons/icon-96.png',
    tag: 'semeador-notification',
    vibrate: [200, 100, 200],
    data: { url: data.url || './' },
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data?.url || './')
  );
});
