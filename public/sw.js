let CACHE_VERSION= 9;
let CACHE_MANE = 'cache_v'+ CACHE_VERSION;
let CACHE_URLS = [
    '/',
    '/books/',
    '/about/',
    '/products/',
    '/favicon-v2.ico',
    '/favicon.svg',
    '/icon-192-v2.png',
    '/icon-512-v2.png',
    '/books/assassins-apprentice/',
    '/books/the-blade-itself/',
    '/books/the-final-empire/',
    '/books/the-name-of-the-wind/',
    '/books/the-will-of-the-many/',
    ]



console.log('hello,service work')
self.addEventListener('fetch',function(event){
    console.log('request:'+event.request.url)
});
// 打印各个接口的数据
// 安装时候存储静态数据 
function precache(){
    return caches.open(CACHE_MANE)
                 .then(function(cache){
                      return cache.addAll(CACHE_URLS);
                 });
}
//激活时候清除原来的静态数据
function clearcache(){
    return caches.keys().then(keys =>{
           keys.forEach(key=>{
               if(key !==CACHE_MANE){
                caches.delete(key);
               }
           });
    });
}
self.addEventListener('install', (event) => {
    self.skipWaiting();  // ← 加这行，跳过等待不用手动等待
  event.waitUntil(
    precache()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clearcache());
});

// 拦截 fetch 请求，先走缓存，没有就走网络
// self.addEventListener('fetch', (event) => {
//   event.respondWith(
//     caches.match(event.request).then(function(cached) {
//       //console.log('URL:', event.request.url, '缓存命中:', !!cached);
//       return cached || fetch(event.request);
//     })
//   );
// });
//NetworkFirst — 先网络，失败查缓存
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(function() {
      return caches.match(event.request);
    })
  );
});

//  NetworkOnly / CacheOnly
// NetworkOnly：只走网络。适合支付这种绝不能用旧数据的场景。
// CacheOnly：只走缓存。适合离线兜底页。