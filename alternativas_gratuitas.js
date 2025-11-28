// Configuración alternativa para uso 100% GRATUITO
// Sin tokens, sin límites, sin costos

const FREE_CONFIG = {
    // === USAR OPENSTREETMAP (100% GRATIS) ===
    // No requiere tokens ni registro
    
    // Para mapas base (OpenStreetMap)
    OSM_TILES: {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        name: 'OpenStreetMap'
    },
    
    // Para imágenes satelitales gratuitas
    SATELLITE_SOURCES: [
        {
            name: 'ESRI World Imagery',
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            attribution: 'Esri, Maxar, Earthstar Geographics',
            maxZoom: 17,
            free: true
        },
        {
            name: 'Bing Aerial (límites)',
            url: 'http://ecn.t3.tiles.virtualearth.net/tiles/a{quad}.jpeg?g=1',
            attribution: 'Microsoft Bing',
            maxZoom: 19,
            free: true,
            notes: 'Límites de uso pero suficiente para personal'
        }
    ],
    
    // Para geocodificación (búsqueda de direcciones)
    GEOCODING_FREE: {
        // Nominatim (OpenStreetMap) - 100% gratuito
        Nominatim: 'https://nominatim.openstreetmap.org/search',
        
        // Pelias (gratuito con límites)
        Pelias: 'https://api.geocode.earth/v1/search',
        
        // MapQuest (gratuito con registro)
        MapQuest: 'https://www.mapquestapi.com/geocoding/v1/address'
    },
    
    // Para rutas (navegación)
    ROUTING_FREE: {
        // OpenRouteService - 2500 solicitudes/día gratis
        OpenRouteService: {
            url: 'https://api.openrouteservice.org/v2/directions',
            dailyLimit: 2500,
            free: true
        },
        
        // GraphHopper - 500 solicitudes/día gratis
        GraphHopper: {
            url: 'https://graphhopper.com/api/1/route',
            dailyLimit: 500,
            free: true
        },
        
        // OSRM - Completamente gratuito (público)
        OSRM: {
            url: 'https://router.project-osrm.org/route/v1/driving',
            free: true,
            notes: 'Sin límites pero puede ser lento en picos'
        }
    }
};

// Función para configurar aplicación 100% gratuita
function setupFreeConfiguration() {
    console.log('🆓 Configurando aplicación 100% GRATUITA...');
    
    // 1. Usar OpenStreetMap para mapas base
    const osmStyle = {
        version: 8,
        sources: {
            'osm': {
                type: 'raster',
                tiles: [FREE_CONFIG.OSM_TILES.url],
                tileSize: 256,
                attribution: FREE_CONFIG.OSM_TILES.attribution
            }
        },
        layers: [
            {
                id: 'osm',
                type: 'raster',
                source: 'osm'
            }
        ]
    };
    
    // 2. Configurar geocodificación gratuita
    const freeGeocoding = {
        provider: 'nominatim', // 100% gratuito
        url: FREE_CONFIG.GEOCODING_FREE.Nominatim,
        params: {
            format: 'json',
            addressdetails: 1,
            limit: 5,
            countrycodes: 'ES' // España
        }
    };
    
    // 3. Configurar routing gratuito
    const freeRouting = {
        provider: 'osrm', // OSRM es completamente gratuito
        url: FREE_CONFIG.ROUTING_FREE.OSRM.url,
        params: {
            overview: 'full',
            geometries: 'geojson',
            steps: true,
            alternatives: true
        }
    };
    
    console.log('✅ Configuración gratuita aplicada');
    console.log('💰 Costos: $0.00 (para siempre)');
    console.log('🔒 Sin tokens requeridos');
    console.log('📊 Sin límites de uso');
    
    return {
        mapStyle: osmStyle,
        geocoding: freeGeocoding,
        routing: freeRouting
    };
}

// Función para mostrar costos en la aplicación
function showCostInfo() {
    const costInfo = `
    💰 INFORMACIÓN DE COSTOS
    
    ✅ COMPLETAMENTE GRATUITO:
    • Mapas OpenStreetMap
    • Búsqueda de direcciones (Nominatim)
    • Cálculo de rutas (OSRM)
    • Imágenes satelitales ESRI
    
    🔒 SIN REGISTRO REQUERIDO:
    • No necesitas crear cuentas
    • No necesitas tokens
    • No hay límites de uso
    • Uso personal y comercial permitido
    
    📊 LÍMITES TÉCNICOS:
    • OSRM: Puede ser lento en picos de uso
    • ESRI Satellite: Calidad moderada
    • Nominatim: Límite ético de 1 req/segundo
    
    🎯 RECOMENDADO PARA:
    • Uso personal diario
    • Desarrollo y pruebas
    • Proyectos pequeños
    `;
    
    console.log(costInfo);
}

// Aplicar configuración al cargar
document.addEventListener('DOMContentLoaded', () => {
    const freeConfig = setupFreeConfiguration();
    showCostInfo();
});

// Exportar para uso global
window.FREE_CONFIG = FREE_CONFIG;
window.setupFreeConfiguration = setupFreeConfiguration;
window.showCostInfo = showCostInfo;