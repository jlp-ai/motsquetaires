// Motsquetaires service worker: the whole app (shell, themes, icons, legal pages) is cached on the
// first visit so the game is playable without network afterwards.
// The cache name follows the ?v=... suffix of this file's own URL; app.js registers "sw.js?v=<index.html version>",
// so every release installs a fresh cache and the activate step purges the old ones.
"use strict";

var VERSION = new URL(self.location.href).searchParams.get("v") || "dev";
var PREFIX = "motsquetaires-";
var CACHE = PREFIX + VERSION;
var FALLBACK = "offline.html";
// Files that are not linked from index.html but must be available offline.
var EXTRA = ["./", "index.html", FALLBACK, "privacy.html", "mentions.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "fonts/atkinson-400-latin.woff2", "fonts/atkinson-400-latin-ext.woff2", "fonts/atkinson-700-latin.woff2", "fonts/atkinson-700-latin-ext.woff2",
  "fonts/cormorant-600-latin.woff2", "fonts/cormorant-600-latin-ext.woff2", "fonts/cormorant-700-latin.woff2", "fonts/cormorant-700-latin-ext.woff2"];

// Lists the local files referenced by index.html (scripts, styles, icons), so the precache follows the page.
function localAssets(html) {
  var out = [], re = /(?:src|href)="([^"#]+)"/g, m;
  while ((m = re.exec(html))) {
    if (!/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(m[1])) out.push(m[1]);
  }
  return out;
}

self.addEventListener("install", function (event) {
  event.waitUntil((async function () {
    var cache = await caches.open(CACHE);
    var res = await fetch("index.html", { cache: "reload" });
    var html = await res.clone().text();
    var urls = EXTRA.concat(localAssets(html)).filter(function (u, i, a) { return a.indexOf(u) === i; });
    // A missing optional file must not abort the install: the page itself is mandatory, the rest is best effort.
    await cache.put("index.html", res);
    await Promise.all(urls.map(function (u) {
      if (u === "index.html") return null;
      return fetch(u, { cache: "reload" }).then(function (r) { if (r.ok) return cache.put(u, r); }).catch(function () {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    var names = await caches.keys();
    await Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0 && n !== CACHE; })
      .map(function (n) { return caches.delete(n); }));
    await self.clients.claim();
  })());
});

// Stale-while-revalidate: answer from the cache at once, refresh it in the background.
async function staleWhileRevalidate(request, navigation) {
  var cache = await caches.open(CACHE);
  var cached = await cache.match(request, { ignoreSearch: navigation });
  var refresh = fetch(request).then(function (res) {
    if (res && (res.ok || res.type === "opaque")) cache.put(request, res.clone());
    return res;
  });
  if (cached) { refresh.catch(function () {}); return cached; }
  try { return await refresh; } catch (e) {
    if (navigation) {
      return (await cache.match("index.html")) || (await cache.match(FALLBACK)) || Response.error();
    }
    return Response.error();
  }
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin) return; // the app uses no third-party resource
  if (req.mode === "navigate") {
    // Legal pages and the offline page are their own documents; every other navigation is the app shell.
    var page = url.pathname.replace(/^.*\//, "");
    if (page === "privacy.html" || page === "mentions.html" || page === FALLBACK) {
      event.respondWith(staleWhileRevalidate(req, true));
    } else {
      event.respondWith(staleWhileRevalidate(new Request("index.html"), true).then(function (res) { return res; }));
    }
    return;
  }
  event.respondWith(staleWhileRevalidate(req, false));
});
