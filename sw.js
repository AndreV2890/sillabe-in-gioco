---
layout: null
---
'use strict';

const releaseVersion = '{{ site.time | date: "%Y.%m.%d.%H%M%S" }}';

const cachePrefix = 'sillabe-in-gioco-shell-';
const cacheName = cachePrefix + releaseVersion;
const scopedUrl = path => new URL(path, self.registration.scope);
const home = scopedUrl('./');
const entry = scopedUrl('index.html');
const resources = [
  'index.html', 'style.css', 'game.js', 'offline.js', 'site.webmanifest', 'release.json',
  'handwriting.js', 'handwriting-model.json',
  'sillabe-audio.json', 'sillabe-audio.mp3',
  'apple-touch-icon.png', 'icon-32.png', 'icon-192.png', 'icon-512.png', 'icon-maskable.png',
  ...Array.from({ length: 11 }, (_, i) => 'parole-' + (i + 1) + '.webp')
];
const urls = new Set(resources.map(path => scopedUrl(path).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // Fetch everything before activating, so a failed update leaves the last game usable.
    const entries = await Promise.all(resources.map(async path => {
      const url = scopedUrl(path);
      const download = new URL(url);
      download.searchParams.set('release', String(releaseVersion));
      const response = await fetch(download.href, { cache: 'reload' });
      if (!response.ok) throw new Error('Risorsa offline non disponibile: ' + path);
      if (path === 'release.json' && (await response.clone().json()).version !== releaseVersion) {
        throw new Error('La versione pubblicata non è ancora completa.');
      }
      return [url.href, response];
    }));
    await Promise.all(entries.map(([url, response]) => cache.put(url, response)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    for (const key of await caches.keys()) {
      if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key);
    }
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  if (event.request.mode === 'navigate' && (url.href === home.href || url.href === entry.href)) {
    url.href = entry.href;
  }
  if (!urls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(url.href) ?? fetch(event.request);
  })());
});
