// Opens data.bin (every page of the viewer, encrypted) with the key of the link, and answers with these pages.
// The key is kept in this browser only. With no key, or a wrong one, the ordinary index.html is shown.
const ROOT = new URL('./', self.location).pathname;
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', css: 'text/css; charset=utf-8', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', ico: 'image/x-icon', woff2: 'font/woff2', mp3: 'audio/mpeg', wasm: 'application/wasm' };
const KEY = 'key:' + ROOT;   // one key for each viewer put on the same site
let files = null;

const db = () => new Promise((res, rej) => { const q = indexedDB.open('design_choices_key', 1); q.onupgradeneeded = () => q.result.createObjectStore('k'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
const store = async (mode, f) => { const d = await db(); return new Promise((res, rej) => { const q = f(d.transaction('k', mode).objectStore('k')); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };

async function open(key) {
  const raw = await (await fetch(ROOT + 'data.bin', { cache: 'no-cache' })).arrayBuffer();
  const bytes = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const k = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt']);
  const zip = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, k, raw.slice(12));
  return JSON.parse(await new Response(new Blob([zip]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}
async function load(again) {
  if (files && !again) return files;
  const key = await store('readonly', s => s.get(KEY));
  if (!key) return null;
  try { files = await open(key); } catch (e) { if (!files) return null; }
  return files;
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => e.waitUntil((async () => {
  try { files = await open(e.data); await store('readwrite', s => s.put(e.data, KEY)); e.ports[0].postMessage(true); }
  catch (x) { e.ports[0].postMessage(false); }
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(ROOT)) return;
  const name = decodeURIComponent(u.pathname.slice(ROOT.length)) || 'index.html';
  if (name === 'sw.js' || name === 'data.bin') return;
  e.respondWith((async () => {
    const all = await load(name === 'index.html');
    if (!all || all[name] === undefined) return fetch(e.request);
    // a file that is not text (a picture) is kept as ['b64', its bytes in base 64]; a file kept under another name as ['=', that name]
    const kept = Array.isArray(all[name]) && all[name][0] === '=' ? all[all[name][1]] : all[name];
    const body = Array.isArray(kept) ? Uint8Array.from(atob(kept[1]), c => c.charCodeAt(0)) : kept;
    return new Response(body, { headers: { 'Content-Type': TYPES[name.split('.').pop()] || 'text/plain', 'Cache-Control': 'no-store' } });
  })());
});
