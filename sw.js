/* Cyrubix service worker: the app opens with no internet, and updates itself when online. */
const V="cyrubix-v230",SHELL=["./","index.html","config.js","manifest.webmanifest","favicon.ico","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="cyrubix-fonts").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(/\.mp4$/.test(u.pathname)||r.headers.has("range"))return;
 /* fonts: keep a copy so they work offline */
 if(u.host==="fonts.googleapis.com"||u.host==="fonts.gstatic.com"){e.respondWith(caches.open("cyrubix-fonts").then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok||n.type==="opaque")c.put(r,n.clone());return n}))));return}
 if(u.origin!==location.origin)return; /* Google sign-in, Drive and WCA always go to the network */
 if(/\/test\//.test(u.pathname))return; /* the test page is never saved, so it can never replace the real app */
 /* the page: newest from the network, the saved copy when offline */
 if(r.mode==="navigate"&&!/(\/|index\.html)$/.test(u.pathname))return; /* other pages (stream window, privacy) are never saved as the app */
 if(r.mode==="navigate"){e.respondWith(fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put("index.html",c));return n}).catch(()=>caches.match("index.html").then(m=>m||caches.match("./"))));return}
 /* everything else: saved copy at once, refreshed in the background */
 e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>{const f=fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n}).catch(()=>m);return m||f})))});
