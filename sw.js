// Service Worker for Madrid Satellite Navigator - FREE VERSION
// Provides offline functionality and caching using OpenStreetMap

const CACHE_NAME = 'madrid-navigator-free-v1.0.0';
const urlsToCache = [
    '/',
    '/navegador_satelital_madrid.html',
    'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
    'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
    'https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('🚀 Service Worker: Cache opened');
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', (event) => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    // Allow OpenStreetMap APIs for search and routing
    const allowedExternalUrls = [
        'nominatim.openstreetmap.org',
        'router.project-osrm.org',
        'server.arcgisonline.com'
    ];

    const isAllowedExternal = allowedExternalUrls.some(url => 
        event.request.url.includes(url)
    );

    // Skip cross-origin requests (except our allowed ones)
    if (!event.request.url.startsWith(self.location.origin) && !isAllowedExternal) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Return cached version or fetch from network
                if (response) {
                    console.log('Service Worker: Serving from cache', event.request.url);
                    return response;
                }
                
                return fetch(event.request)
                    .then((response) => {
                        // Don't cache non-successful responses
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // Clone the response
                        const responseToCache = response.clone();
                        
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    })
                    .catch((error) => {
                        console.log('Service Worker: Fetch failed', event.request.url, error);
                        
                        // Return offline page for navigation requests
                        if (event.request.destination === 'document') {
                            return caches.match('/navegador_satelital_madrid.html');
                        }
                        
                        // Return offline response for API requests
                        if (event.request.url.includes('nominatim.openstreetmap.org')) {
                            return new Response(JSON.stringify({error: 'Offline - search unavailable'}), {
                                headers: {'Content-Type': 'application/json'}
                            });
                        }
                        
                        if (event.request.url.includes('router.project-osrm.org')) {
                            return new Response(JSON.stringify({error: 'Offline - routing unavailable'}), {
                                headers: {'Content-Type': 'application/json'}
                            });
                        }
                    });
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('🗑️ Service Worker: Deleting old cache', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Background sync for location updates when offline
self.addEventListener('sync', (event) => {
    if (event.tag === 'location-sync') {
        event.waitUntil(syncLocationData());
    }
});

async function syncLocationData() {
    try {
        // This would sync location data when connection is restored
        console.log('🔄 Service Worker: Syncing location data...');
        
        // Get stored location data from IndexedDB
        const locations = await getStoredLocations();
        
        if (locations.length > 0) {
            // Process stored locations
            console.log('📍 Service Worker: Processing stored locations', locations);
        }
    } catch (error) {
        console.error('Service Worker: Sync failed', error);
    }
}

// Helper function to get stored locations (would need IndexedDB implementation)
async function getStoredLocations() {
    // This is a placeholder - would need proper IndexedDB implementation
    return [];
}

// Push notifications for route updates
self.addEventListener('push', (event) => {
    const options = {
        body: event.data ? event.data.text() : 'Actualización de navegación',
        icon: '/icon-192.png',
        badge: '/badge-72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: '1'
        },
        actions: [
            {
                action: 'explore',
                title: 'Ver ruta',
                icon: '/icon-explore.png'
            },
            {
                action: 'close',
                title: 'Cerrar',
                icon: '/icon-close.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Navegador Satelital Madrid', options)
    );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    
    if (event.action === 'explore') {
        // Open the app
        event.waitUntil(
            clients.openWindow('/navegador_satelital_madrid.html')
        );
    } else if (event.action === 'close') {
        // Just close the notification
        event.notification.close();
    } else {
        // Default action - open the app
        event.waitUntil(
            clients.openWindow('/navegador_satelital_madrid.html')
        );
    }
});

// Periodic background sync for location updates
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'location-background-sync') {
        event.waitUntil(doBackgroundLocationSync());
    }
});

async function doBackgroundLocationSync() {
    try {
        // Update location data in background
        console.log('🛰️ Service Worker: Background location sync');
        
        // This would update cached map tiles or location data
        const cache = await caches.open(CACHE_NAME);
        
        // Refresh map tiles for Madrid area
        const madridTiles = [
            'https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/12/2048/1536',
            'https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/12/2049/1536',
            'https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/12/2048/1537',
            'https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/12/2049/1537'
        ];
        
        // Update cache with fresh tiles
        for (const tileUrl of madridTiles) {
            try {
                const response = await fetch(tileUrl);
                if (response.ok) {
                    await cache.put(tileUrl, response);
                }
            } catch (error) {
                console.log('Service Worker: Failed to update tile', tileUrl);
            }
        }
        
    } catch (error) {
        console.error('Service Worker: Background sync failed', error);
    }
}

// Handle messages from the main app
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
    
    if (event.data && event.data.type === 'STORE_LOCATION') {
        // Store location data for offline use
        storeLocationData(event.data.location);
    }
});

async function storeLocationData(location) {
    // Store location data in IndexedDB for offline access
    try {
        console.log('💾 Service Worker: Storing location data', location);
        // Implementation would go here
    } catch (error) {
        console.error('Service Worker: Failed to store location', error);
    }
}