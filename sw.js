const CACHE = 'note-v1.3.2';
const FICHIERS = ['./', 'index.html', 'config.js', 'lib/codemirror-2.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(c => c !== CACHE).map(c => caches.delete(c))))
    .then(() => self.clients.claim()));
});

// Réseau d'abord pour l'application (toujours à jour), cache en secours (hors ligne).
// « no-cache » : le navigateur revérifie chaque fichier auprès du serveur (réponse 304 si inchangé)
// au lieu de servir une copie périmée de son propre cache.
// Les notes elles-mêmes (Firebase, autre origine) ne passent pas par ici.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Données (notes, images) et flux en direct : jamais interceptés (un flux relayé ici resterait
  // ouvert après sa fermeture par la page)
  if (/\/(notes|images)\//.test(url.pathname) || e.request.headers.get('accept') === 'text/event-stream') return;
  // Lecture partielle (numéro de version de la page publiée) : directement au serveur
  if (e.request.headers.has('range')) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        if (r.ok) {
          const copie = r.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copie)));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
