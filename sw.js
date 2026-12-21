/* Happy Buddy service worker — offline cache for iPad / PWA */
const CACHE = "happy-buddy-v16";
const CORE = [
  "./",
  "./index.html",
  "./styles.css",
  "./content-4yo.js",
  "./game.js",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/animals/bunny.svg",
  "./assets/animals/cat.svg",
  "./assets/animals/dog.svg",
  "./assets/animals/axolotl.jpg",
  "./assets/animals/axolotl-happy.jpg",
  "./assets/animals/shark.svg",
  "./assets/animals/bear.svg",
  "./assets/animals/pig.svg",
  "./assets/rooms/find-home.svg",
  "./assets/rooms/find-playground.svg",
  "./assets/rooms/find-kitchen.svg",
  "./assets/rooms/find-closet.svg",
  "./assets/rooms/find-street.svg",
  "./assets/rooms/find-picnic.svg",
  "./assets/rooms/find-weather.svg",
  "./assets/rooms/find-classroom.svg",
  "./assets/rooms/find-zoo.svg",
  "./assets/music/01.%20Bgm%2050on.mp3",
  "./assets/music/03.%20Ad%2006%20An%20Inst.mp3",
  "./assets/music/03.%20Bgm%20Block.mp3",
  "./assets/music/07.%20Bg%2004%20Dokin.mp3",
  "./assets/music/65.%20Rh%2004%20Haru.mp3",
  "./assets/music/66.%20Rh%2005%20Musu.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        Promise.all(
          CORE.map((url) =>
            cache.add(url).catch(() => {
              /* Ignore individual missing/optional assets so SW install still succeeds */
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok && url.protocol.startsWith("http")) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      // Prefer network for HTML, JS, and CSS so updates apply immediately; cache-first for media/images
      const isCode =
        req.mode === "navigate" ||
        req.destination === "document" ||
        req.destination === "script" ||
        req.destination === "style" ||
        /\.(html|js|css)$/i.test(url.pathname);
      if (isCode) {
        return network.then((res) => res || cached || (req.mode === "navigate" ? caches.match("./index.html") : undefined));
      }
      return cached || network;
    })
  );
});
