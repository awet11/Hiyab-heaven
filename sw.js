self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.url.endsWith('icon-192.png') || e.request.url.endsWith('icon-512.png')) {
    const size = e.request.url.endsWith('512.png') ? 512 : 192;
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1e40af';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${size * 0.45}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⇄', size / 2, size / 2);
    e.respondWith(canvas.convertToBlob({ type: 'image/png' }).then(blob => new Response(blob, { headers: { 'Content-Type': 'image/png' } })));
    return;
  }
  e.respondWith(fetch(e.request));
});
