// Cache do guia. Mude VERSAO a cada deploy para o app avisar "Nova versão".
const VERSAO = "mmx-v1.0.5";
const ARQS = ["./", "index.html", "data.js", "engine.js", "404.html", "manifest.webmanifest",
  "img/logo.webp", "img/icon-192.png",
  ...["mercenary","crusader","freemage","bladedancer","ranger","druid","defender","scout","runepriest","barbarian","hunter","shaman"].map(c => `img/${c}.webp`)];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQS))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("mmx-") && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("message", e => { if (e.data === "pular") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (e.request.mode === "navigate") { // página: rede primeiro, cache se offline
    e.respondWith(fetch(e.request).catch(() => caches.match("index.html")));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
