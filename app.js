// Madrid Satellite Navigator - JavaScript Implementation
class MadridSatelliteNavigator {
    constructor() {
        this.map = null;
        this.userLocation = null;
        this.destination = null;
        this.currentRoute = null;
        this.voiceEnabled = true;
        this.currentInstruction = 0;
        this.routeInstructions = [];
        this.isNavigating = false;
        this.watchId = null;
        this.mapStyle = 'satellite-v9';
        
        // Madrid center coordinates
        this.madridCenter = [-3.7038, 40.4168];
        
        this.init();
    }

    init() {
        // Initialize map with satellite imagery
        this.initMap();
        this.setupEventListeners();
        this.getUserLocation();
    }

    initMap() {
        // Mapbox access token (free tier - you can use your own or demo token)
        mapboxgl.accessToken = 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M29iazA2Z2gycXA4N2pmbDZmangifQ.rgFIGN2lJ8N8R6dF9hXWiw'; // Demo token
        
        this.map = new mapboxgl.Map({
            container: 'map',
            style: `mapbox://styles/mapbox/${this.mapStyle}`,
            center: this.madridCenter,
            zoom: 12,
            pitch: 0,
            bearing: 0
        });

        // Add navigation controls
        this.map.addControl(new mapboxgl.NavigationControl(), 'bottom-right');
        
        // Add geolocate control
        const geolocate = new mapboxgl.GeolocateControl({
            positionOptions: {
                enableHighAccuracy: true
            },
            trackUserLocation: true,
            showUserHeading: true
        });
        
        this.map.addControl(geolocate, 'bottom-right');

        // Map events
        this.map.on('load', () => {
            console.log('🗺️ Mapa satelital cargado correctamente');
            this.addRouteSource();
        });

        this.map.on('click', (e) => {
            if (!this.isNavigating) {
                this.setDestination(e.lngLat);
            }
        });
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', this.handleSearch.bind(this));
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchLocation();
            }
        });

        // Route buttons
        document.getElementById('startRouteBtn').addEventListener('click', () => {
            if (this.destination) {
                this.showRouteOptions();
            } else {
                this.showError('Selecciona un destino en el mapa o busca una dirección');
            }
        });

        document.getElementById('confirmRouteBtn').addEventListener('click', () => {
            this.confirmRoute();
        });

        document.getElementById('endRouteBtn').addEventListener('click', () => {
            this.endNavigation();
        });

        // FAB buttons
        document.getElementById('recenterBtn').addEventListener('click', () => {
            this.recenterMap();
        });

        document.getElementById('layersBtn').addEventListener('click', () => {
            this.toggleMapLayer();
        });

        document.getElementById('voiceBtn').addEventListener('click', () => {
            this.toggleVoice();
        });

        // Modal controls
        document.getElementById('closeModal').addEventListener('click', () => {
            this.hideRouteOptions();
        });

        // Route options selection
        document.querySelectorAll('.route-option').forEach(option => {
            option.addEventListener('click', (e) => {
                document.querySelectorAll('.route-option').forEach(opt => opt.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
            });
        });

        // Voice toggle
        document.getElementById('voiceToggle').addEventListener('change', (e) => {
            this.voiceEnabled = e.target.checked;
        });

        // Close modal when clicking outside
        document.getElementById('routeModal').addEventListener('click', (e) => {
            if (e.target.id === 'routeModal') {
                this.hideRouteOptions();
            }
        });
    }

    async getUserLocation() {
        if (!navigator.geolocation) {
            this.showError('Geolocalización no soportada en este navegador');
            return;
        }

        this.showLoading(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.userLocation = {
                    lng: position.coords.longitude,
                    lat: position.coords.latitude
                };
                
                this.showUserLocation();
                this.showLoading(false);
                this.showSuccess('📍 Ubicación obtenida correctamente');
            },
            (error) => {
                console.error('Error obteniendo ubicación:', error);
                this.showError('No se pudo obtener tu ubicación. Asegúrate de permitir el acceso.');
                this.showLoading(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000
            }
        );
    }

    showUserLocation() {
        if (!this.userLocation) return;

        // Add GPS locator element
        const gpsLocator = document.getElementById('gpsLocator');
        const mapContainer = document.getElementById('map');
        const mapRect = mapContainer.getBoundingClientRect();
        
        const project = this.map.project([this.userLocation.lng, this.userLocation.lat]);
        gpsLocator.style.left = `${mapRect.left + project.x - 24}px`;
        gpsLocator.style.top = `${mapRect.top + project.y - 24}px`;
        gpsLocator.style.display = 'block';

        // Update position when map moves
        this.map.on('move', () => {
            const project = this.map.project([this.userLocation.lng, this.userLocation.lat]);
            gpsLocator.style.left = `${mapRect.left + project.x - 24}px`;
            gpsLocator.style.top = `${mapRect.top + project.y - 24}px`;
        });

        // Center map on user location
        this.map.flyTo({
            center: [this.userLocation.lng, this.userLocation.lat],
            zoom: 14,
            duration: 2000
        });
    }

    setDestination(lngLat) {
        this.destination = lngLat;
        
        // Add destination marker
        new mapboxgl.Marker({ color: '#FF4444' })
            .setLngLat([lngLat.lng, lngLat.lat])
            .addTo(this.map);

        // Update search input with coordinates
        const searchInput = document.getElementById('searchInput');
        searchInput.value = `${lngLat.lat.toFixed(6)}, ${lngLat.lng.toFixed(6)}`;
        
        this.showSuccess('🎯 Destino seleccionado');
        
        // If we have user location, calculate route
        if (this.userLocation) {
            this.calculateRoute();
        }
    }

    async calculateRoute() {
        if (!this.userLocation || !this.destination) {
            this.showError('Necesitas seleccionar origen y destino');
            return;
        }

        this.showLoading(true);

        try {
            // Use OpenRouteService for routing (free alternative to Google)
            const response = await fetch(`https://api.openrouteservice.org/v2/directions/driving-car?api_key=5b3ce359785f0000000000000000000000000000000000000000&start=${this.userLocation.lng},${this.userLocation.lat}&end=${this.destination.lng},${this.destination.lat}&geometry_format=geojson`);
            
            if (!response.ok) {
                throw new Error('Error en el servicio de rutas');
            }

            const data = await response.json();
            
            if (data.features && data.features.length > 0) {
                this.currentRoute = data.features[0];
                this.displayRoute();
                this.extractRouteInstructions();
                this.showSuccess('🛣️ Ruta calculada correctamente');
            } else {
                throw new Error('No se pudo calcular la ruta');
            }
        } catch (error) {
            console.error('Error calculating route:', error);
            this.showError('Error calculando la ruta. Intenta nuevamente.');
        } finally {
            this.showLoading(false);
        }
    }

    displayRoute() {
        if (!this.currentRoute) return;

        // Update route source
        if (this.map.getSource('route')) {
            this.map.getSource('route').setData(this.currentRoute);
        }

        // Fit map to route
        const bbox = this.getRouteBbox(this.currentRoute.geometry.coordinates);
        this.map.fitBounds(bbox, { padding: 50 });
    }

    extractRouteInstructions() {
        // For demo purposes, create sample instructions
        // In a real implementation, this would come from the routing API
        this.routeInstructions = [
            { text: 'Dirígete hacia el norte', street: 'Calle de Alcalá', distance: '200m', icon: 'north' },
            { text: 'Gira a la derecha', street: 'Calle del Prado', distance: '150m', icon: 'right' },
            { text: 'Continúa recto', street: 'Paseo del Prado', distance: '500m', icon: 'straight' },
            { text: 'Gira a la izquierda', street: 'Calle de Felipe II', distance: '300m', icon: 'left' },
            { text: 'Tu destino está a la derecha', street: 'Calle de Serrano', distance: '50m', icon: 'destination' }
        ];
        
        this.currentInstruction = 0;
    }

    showRouteOptions() {
        const modal = document.getElementById('routeModal');
        modal.style.display = 'block';
    }

    hideRouteOptions() {
        const modal = document.getElementById('routeModal');
        modal.style.display = 'none';
    }

    confirmRoute() {
        this.hideRouteOptions();
        this.startNavigation();
    }

    startNavigation() {
        this.isNavigating = true;
        this.showNavigationUI();
        
        // Start tracking user position
        this.startLocationTracking();
        
        // Show first instruction
        this.showCurrentInstruction();
        
        this.showSuccess('🧭 Navegación iniciada');
    }

    showNavigationUI() {
        document.getElementById('searchPanel').style.display = 'none';
        document.getElementById('navInstructions').style.display = 'block';
        document.getElementById('etaBar').style.display = 'block';
    }

    hideNavigationUI() {
        document.getElementById('searchPanel').style.display = 'block';
        document.getElementById('navInstructions').style.display = 'none';
        document.getElementById('etaBar').style.display = 'none';
    }

    startLocationTracking() {
        if (this.watchId !== null) {
            navigator.geolocation.clearWatch(this.watchId);
        }

        this.watchId = navigator.geolocation.watchPosition(
            (position) => {
                this.updateUserPosition(position);
                this.checkRouteProgress();
            },
            (error) => {
                console.error('Error tracking position:', error);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 1000
            }
        );
    }

    updateUserPosition(position) {
        this.userLocation = {
            lng: position.coords.longitude,
            lat: position.coords.latitude
        };
        
        this.showUserLocation();
        
        // Update map center to follow user
        this.map.setCenter([this.userLocation.lng, this.userLocation.lat]);
    }

    checkRouteProgress() {
        if (!this.isNavigating || this.routeInstructions.length === 0) return;

        // Simple proximity check for demo
        // In a real implementation, this would use more sophisticated logic
        const instruction = this.routeInstructions[this.currentInstruction];
        
        if (instruction && instruction.distance === '50m') {
            this.completeNavigation();
        }
    }

    showCurrentInstruction() {
        if (this.routeInstructions.length === 0) return;

        const instruction = this.routeInstructions[this.currentInstruction];
        
        // Update UI
        document.getElementById('instructionText').textContent = instruction.text;
        document.getElementById('streetName').textContent = `en ${instruction.street}`;
        
        // Speak instruction if voice is enabled
        if (this.voiceEnabled && 'speechSynthesis' in window) {
            this.speakInstruction(instruction.text);
        }
        
        // Update ETA (simplified calculation)
        this.updateETA();
    }

    speakInstruction(text) {
        // Cancel any ongoing speech
        speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        speechSynthesis.speak(utterance);
    }

    updateETA() {
        // Simplified ETA calculation
        const remainingInstructions = this.routeInstructions.length - this.currentInstruction;
        const estimatedMinutes = remainingInstructions * 3; // 3 minutes per instruction on average
        
        document.getElementById('etaTime').textContent = `${estimatedMinutes} min`;
        document.getElementById('etaRemaining').textContent = `${Math.max(estimatedMinutes - 5, 0)} min`;
        
        // Calculate total distance (simplified)
        const totalDistance = this.routeInstructions
            .slice(this.currentInstruction)
            .reduce((sum, inst) => {
                const dist = parseInt(inst.distance);
                return sum + (isNaN(dist) ? 100 : dist);
            }, 0);
        
        document.getElementById('etaDistance').textContent = `${(totalDistance / 1000).toFixed(1)} km`;
    }

    completeNavigation() {
        this.showSuccess('🎉 ¡Has llegado a tu destino!');
        
        if (this.voiceEnabled) {
            this.speakInstruction('Has llegado a tu destino');
        }
        
        setTimeout(() => {
            this.endNavigation();
        }, 3000);
    }

    endNavigation() {
        this.isNavigating = false;
        
        // Stop location tracking
        if (this.watchId !== null) {
            navigator.geolocation.clearWatch(this.watchId);
            this.watchId = null;
        }
        
        this.hideNavigationUI();
        this.showSuccess('✅ Navegación finalizada');
    }

    recenterMap() {
        if (this.userLocation) {
            this.map.flyTo({
                center: [this.userLocation.lng, this.userLocation.lat],
                zoom: 14,
                duration: 1000
            });
        }
    }

    toggleMapLayer() {
        // Cycle through different map styles
        const styles = [
            'satellite-v9',
            'streets-v12',
            'outdoors-v12',
            'light-v11',
            'dark-v11'
        ];
        
        const currentIndex = styles.indexOf(this.mapStyle);
        const nextIndex = (currentIndex + 1) % styles.length;
        this.mapStyle = styles[nextIndex];
        
        this.map.setStyle(`mapbox://styles/mapbox/${this.mapStyle}`);
        
        // Wait for style to load before re-adding sources
        this.map.once('styledata', () => {
            this.addRouteSource();
        });
        
        this.showSuccess(`🗺️ Mapa cambiado a ${this.mapStyle}`);
    }

    toggleVoice() {
        this.voiceEnabled = !this.voiceEnabled;
        
        const voiceBtn = document.getElementById('voiceBtn');
        if (this.voiceEnabled) {
            voiceBtn.innerHTML = '<i class="ri-volume-2-line"></i>';
            this.showSuccess('🔊 Voz activada');
        } else {
            voiceBtn.innerHTML = '<i class="ri-volume-x-line"></i>';
            this.showSuccess('🔇 Voz desactivada');
        }
    }

    async handleSearch(e) {
        const query = e.target.value;
        
        if (query.length < 3) return;
        
        try {
            // Use Nominatim (OpenStreetMap) for geocoding
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', Madrid, España')}&limit=5`);
            const results = await response.json();
            
            this.displaySearchResults(results);
        } catch (error) {
            console.error('Search error:', error);
        }
    }

    displaySearchResults(results) {
        // Clear previous results
        const existingResults = document.querySelectorAll('.search-result');
        existingResults.forEach(result => result.remove());
        
        // Add new results
        results.forEach((result, index) => {
            const resultDiv = document.createElement('div');
            resultDiv.className = 'search-result';
            resultDiv.style.cssText = `
                position: absolute;
                top: 60px;
                left: 20px;
                right: 20px;
                background: var(--bg-surface-2);
                border: 1px solid var(--border-subtle);
                border-radius: 12px;
                padding: 16px;
                cursor: pointer;
                z-index: 999;
                max-width: 400px;
            `;
            
            resultDiv.innerHTML = `
                <div style="font-weight: 600; margin-bottom: 4px;">${result.display_name.split(',')[0]}</div>
                <div style="font-size: 14px; color: var(--text-secondary);">${result.display_name}</div>
            `;
            
            resultDiv.addEventListener('click', () => {
                this.setDestination({
                    lng: parseFloat(result.lon),
                    lat: parseFloat(result.lat)
                });
                resultDiv.remove();
            });
            
            document.body.appendChild(resultDiv);
        });
    }

    searchLocation() {
        const query = document.getElementById('searchInput').value;
        if (query && this.destination) {
            this.calculateRoute();
        }
    }

    addRouteSource() {
        if (this.map.getSource('route')) {
            this.map.removeLayer('route');
            this.map.removeSource('route');
        }
        
        if (this.currentRoute) {
            this.map.addSource('route', {
                type: 'geojson',
                data: this.currentRoute
            });
            
            this.map.addLayer({
                id: 'route',
                type: 'line',
                source: 'route',
                layout: {
                    'line-join': 'round',
                    'line-cap': 'round'
                },
                paint: {
                    'line-color': '#0091FF',
                    'line-width': 4,
                    'line-opacity': 0.8
                }
            });
        }
    }

    getRouteBbox(coords) {
        let minLng = coords[0][0];
        let maxLng = coords[0][0];
        let minLat = coords[0][1];
        let maxLat = coords[0][1];
        
        coords.forEach(coord => {
            minLng = Math.min(minLng, coord[0]);
            maxLng = Math.max(maxLng, coord[0]);
            minLat = Math.min(minLat, coord[1]);
            maxLat = Math.max(maxLat, coord[1]);
        });
        
        return [[minLng, minLat], [maxLng, maxLat]];
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        loading.style.display = show ? 'block' : 'none';
    }

    showError(message) {
        this.showNotification(message, 'error');
    }

    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.error-message, .success-message');
        existingNotifications.forEach(notification => notification.remove());
        
        const notification = document.createElement('div');
        notification.className = type === 'error' ? 'error-message' : 'success-message';
        notification.textContent = message;
        
        // Style notification
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1003;
            max-width: 400px;
            text-align: center;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(-50%) translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.navigator = new MadridSatelliteNavigator();
});

// Service Worker for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}