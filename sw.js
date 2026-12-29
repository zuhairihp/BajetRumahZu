// Simpan rangka aplikasi supaya ia tetap terbuka tanpa internet.
// Data Google Sheets & Drive tidak pernah disimpan di sini.
const CACHE = 'bajet-renovasi-v4';
const FILES = ['./', 'app.css', 'lucide.min.js', 'inter.woff2', 'jakarta.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'rumah.webp', 'rumah3d.html', 'three.min.js', 'cahaya.json'];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(k => k.startsWith('bajet-renovasi-') && k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

// Versi terbaharu dari GitHub dahulu; guna salinan tersimpan jika tiada internet atau lebih 4 saat.
self.addEventListener('fetch', e => {
    const url = new URL(e.request.url);
    if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
    // Paparan 3D ialah halaman berasingan; jangan simpan ia sebagai halaman utama.
    const key = url.pathname.endsWith('/rumah3d.html') ? 'rumah3d.html' : e.request.mode === 'navigate' ? './' : e.request;
    const network = fetch(e.request, { cache: 'no-cache' }).then(async res => {
        if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
        return res;
    });
    e.waitUntil(network.catch(() => {}));
    e.respondWith((async () => {
        const cached = await caches.match(key, { cacheName: CACHE });
        if (!cached) return network;
        const timeout = new Promise(resolve => setTimeout(() => resolve(cached), 4000));
        return Promise.race([network.catch(() => cached), timeout]);
    })());
});
