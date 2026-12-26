/* Sustituye al de la app: quita la copia guardada y se da de baja, para que siempre se vea el aviso */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('mi-panel-')===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.registration.unregister()}))});
