// Service worker del CE Sineu: permet instal·lar la web com a app i obrir-la sense connexió.
// Pàgina i dades: primer xarxa (sempre els resultats més nous), si no n'hi ha, la còpia guardada.
// Imatges i tipografies: primer la còpia guardada (no canvien).
const VERSIO = "ces-v2";
const BASE = [
  "./", "index.html", "manifest.webmanifest", "img/escut.png",
  "dades/club.js", "dades/plantilles.js", "dades/partits-ffib.js", "dades/detalls-ffib.js",
  "dades/classificacions-ffib.js", "dades/escuts.js",
  "img/app/icona-192-v2.png", "img/app/icona-512-v2.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIO).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSIO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function guarda(req, res) {
  if (res && (res.ok || res.type === "opaque")) {
    const copia = res.clone();
    caches.open(VERSIO).then(c => c.put(req, copia));
  }
  return res;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const propi = url.origin === self.location.origin;
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!propi && !fonts) return;

  const xarxaPrimer = propi && (req.mode === "navigate" || /\/dades\/|\.html$|\/$|manifest/.test(url.pathname));
  if (xarxaPrimer) {
    e.respondWith(
      fetch(req).then(r => guarda(req, r))
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
    );
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(x => guarda(req, x))));
  }
});
