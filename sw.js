/* 긴급 정리용 서비스워커 (2026-12-06)
   기존 v2 워커가 사이트 전체 탐색을 가로채는 문제를 제거한다.
   설치 즉시 활성화되고, 캐시 삭제 후 스스로 등록 해제한다. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(c => { try { c.navigate(c.url); } catch (err) {} });
  })());
});
