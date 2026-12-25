'use strict';
const VERSION='1.5.0';
const PREFIX='diamond-days-pwa:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const FILES=["./", "./index.html", "./assets.js", "./studio.js", "./boot.js", "./pwa.js", "./manifest.webmanifest", "./diagnostics.html", "./diagnostics.js", "./offline-files.json", "./artwork/cover.jpg", "./artwork/page-01.jpg", "./artwork/page-02.jpg", "./artwork/page-03.jpg", "./artwork/page-04.jpg", "./artwork/page-05.jpg", "./artwork/page-06.jpg", "./artwork/page-07.jpg", "./artwork/page-08.jpg", "./artwork/page-09.jpg", "./artwork/page-10.jpg", "./artwork/page-11.jpg", "./artwork/page-12.jpg", "./artwork/page-13.jpg", "./artwork/page-14.jpg", "./artwork/page-15.jpg", "./artwork/page-16.jpg", "./artwork/page-17.jpg", "./artwork/page-18.jpg", "./artwork/page-19.jpg", "./artwork/page-20.jpg", "./artwork/thumb-01.jpg", "./artwork/thumb-02.jpg", "./artwork/thumb-03.jpg", "./artwork/thumb-04.jpg", "./artwork/thumb-05.jpg", "./artwork/thumb-06.jpg", "./artwork/thumb-07.jpg", "./artwork/thumb-08.jpg", "./artwork/thumb-09.jpg", "./artwork/thumb-10.jpg", "./artwork/thumb-11.jpg", "./artwork/thumb-12.jpg", "./artwork/thumb-13.jpg", "./artwork/thumb-14.jpg", "./artwork/thumb-15.jpg", "./artwork/thumb-16.jpg", "./artwork/thumb-17.jpg", "./artwork/thumb-18.jpg", "./artwork/thumb-19.jpg", "./artwork/thumb-20.jpg", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png"];
const URLS=FILES.map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(URLS.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key)}await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 const key=url.origin+url.pathname;
 if(req.mode==='navigate'){
  if(!URLS.includes(key))return;
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(key)||await fetch(req)})());return
 }
 if(URLS.includes(key))event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(key);if(hit)return hit;const r=await fetch(req);if(r.ok)await cache.put(key,r.clone());return r})())
});
