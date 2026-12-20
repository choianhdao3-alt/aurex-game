// AUREX offline cache (generated at build from src/net/sw.template.js).
// Install caches every game file; fetch serves cache first, so the game runs with no internet.
const VERSION = '73a0551f4132';
const FILES = ["./","./assets/dist-CsqEO6Mh.js","./assets/index-BoFLfh8Q.js","./assets/index-ebAqFfYe.css","./assets/slot-frame-1-CAi3PS-0.png","./favicon.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./models/boss_colossus.gltf.json","./models/hero_character.gltf.json","./models/hero_sword.gltf.json","./models/mob_ape.gltf.json","./models/mob_elite.gltf.json","./models/mob_empress.gltf.json","./models/mob_fox.gltf.json","./models/mob_golem.gltf.json","./models/npc_warlord.gltf.json","./models/rocks.gltf.json","./models/stone_block.gltf.json","./models/thunder_wolf.gltf.json","./presets/cinematic-wide.json","./presets/default.json","./presets/index.json","./presets/reduced-flash.json","./textures/electric_sparks.webp","./textures/glyphs-meteor.png","./textures/glyphs.png","./textures/lightning_bolt.webp","./textures/lightning_burst.webp","./textures/spirit_dragon.webp","./textures/sword_seal.webp","./textures/sword_slash.webp","./ui/boss-frame.png","./ui/cooldown-ring.png","./ui/hp-frame.png","./ui/skill-dragon.png","./ui/skill-edict.png","./ui/skill-heavenly-sword.png","./ui/skill-meteor.png","./ui/skill-thunder.png","./ui/slot-frame-1.png","./ui/slot-frame-2.png","./ui/slot-frame-3.png","./ui/slot-frame-4.png"];
const CACHE = 'aurex-' + VERSION;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // one by one so a single failure doesn't drop the whole cache
    for (const f of FILES) { try { await c.add(new Request(f, { cache: 'reload' })); } catch (err) { /* retried on next visit */ } }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('aurex-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'status') {
    e.waitUntil((async () => {
      const c = await caches.open(CACHE);
      const n = (await c.keys()).length;
      e.source && e.source.postMessage({ aurexOffline: true, cached: n, total: FILES.length, version: VERSION });
    })());
  }
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const url = new URL(req.url);
    // page loads (any ?query) are served from the cached page
    const key = req.mode === 'navigate' ? './' : url.pathname === new URL('./', self.location).pathname ? './' : req;
    const hit = await c.match(key, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(req); } catch (err) { return (await c.match('./')) || Response.error(); }
  })());
});
