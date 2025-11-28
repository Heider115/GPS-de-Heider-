// Configuración para el Navegador Satelital Madrid
// Modifica estos valores según tus necesidades

const APP_CONFIG = {
    // === API KEYS ===
    // Obtén tu token gratuito en: https://www.mapbox.com/
    // Límite gratuito: 750,000 tiles/mes, 100,000 direcciones/mes
    MAPBOX_TOKEN: 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M29iazA2Z2gycXA4N2pmbDZmangifQ.rgFIGN2lJ8N8R6dF9hXWiw',
    
    // OpenRouteService para routing alternativo (gratuito)
    // Obtén tu clave en: https://openrouteservice.org/
    OPENROUTE_KEY: '5b3ce359785f0000000000000000000000000000000000000000',
    
    // === CONFIGURACIÓN DE MAPA ===
    MAP_CENTER: {
        lng: -3.7038,  // Madrid longitude
        lat: 40.4168   // Madrid latitude
    },
    DEFAULT_ZOOM: 12,
    USER_ZOOM: 14,
    
    // Estilos de mapa disponibles
    MAP_STYLES: [
        { id: 'satellite-v9', name: 'Satélite', icon: '🛰️' },
        { id: 'streets-v12', name: 'Calles', icon: '🗺️' },
        { id: 'outdoors-v12', name: 'Exterior', icon: '🏔️' },
        { id: 'light-v11', name: 'Claro', icon: '☀️' },
        { id: 'dark-v11', name: 'Oscuro', icon: '🌙' }
    ],
    
    // === CONFIGURACIÓN DE NAVEGACIÓN ===
    GPS_ACCURACY: 10,  // metros
    UPDATE_INTERVAL: 1000,  // ms
    PROXIMITY_THRESHOLD: 50,  // metros para completar instrucción
    
    // Opciones de ruta
    ROUTE_TYPES: {
        fastest: { name: 'Ruta Más Rápida', icon: '⚡', color: '#0091FF' },
        shortest: { name: 'Ruta Más Corta', icon: '📏', color: '#28A745' },
        eco: { name: 'Ruta Eco', icon: '🌱', color: '#FFC107' }
    },
    
    // === CONFIGURACIÓN DE VOZ ===
    VOICE: {
        enabled: true,
        language: 'es-ES',
        rate: 0.9,    // 0.1 - 10
        pitch: 1,     // 0 - 2
        volume: 1     // 0 - 1
    },
    
    // === CONFIGURACIÓN DE UI ===
    UI: {
        theme: 'dark',  // 'dark' | 'light'
        animations: true,
        glassmorphism: true,
        showGPSPulse: true,
        autoCenter: true
    },
    
    // === CONFIGURACIÓN DE CACHÉ ===
    CACHE: {
        enabled: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,  // 7 días en ms
        maxSize: 50 * 1024 * 1024,  // 50MB
        tileCacheSize: 1000  // número de tiles a cachear
    },
    
    // === CONFIGURACIÓN OFFLINE ===
    OFFLINE: {
        enabled: true,
        preloadMadrid: true,
        maxOfflineTiles: 500,
        updateInterval: 24 * 60 * 60 * 1000  // 24 horas
    },
    
    // === CONFIGURACIÓN DE BÚSQUEDA ===
    SEARCH: {
        provider: 'nominatim',  // 'nominatim' | 'mapbox'
        language: 'es',
        country: 'ES',
        limit: 5,
        timeout: 5000  // ms
    },
    
    // === CONFIGURACIÓN DE MADRID ESPECÍFICA ===
    MADRID: {
        center: {
            lng: -3.7038,
            lat: 40.4168
        },
        bounds: {
            north: 40.6,
            south: 40.2,
            east: -3.4,
            west: -3.9
        },
        // Puntos de interés importantes en Madrid
        pois: [
            { name: 'Puerta del Sol', coords: [-3.7038, 40.4168] },
            { name: 'Plaza Mayor', coords: [-3.7074, 40.4154] },
            { name: 'Museo del Prado', coords: [-3.6923, 40.4138] },
            { name: 'Retiro', coords: [-3.6846, 40.4153] },
            { name: 'Atocha', coords: [-3.6885, 40.4069] },
            { name: 'Chamartín', coords: [-3.6878, 40.4925] },
            { name: 'Aeropuerto T4', coords: [-3.5679, 40.4982] },
            { name: 'Aeropuerto T1-T2-T3', coords: [-3.5661, 40.4724] }
        ],
        
        // Zonas de tráfico restringido
        restrictedZones: [
            {
                name: 'Madrid Central',
                polygon: [
                    [-3.7100, 40.4200],
                    [-3.6950, 40.4200],
                    [-3.6950, 40.4100],
                    [-3.7100, 40.4100]
                ]
            }
        ]
    },
    
    // === CONFIGURACIÓN DE DESARROLLO ===
    DEBUG: {
        enabled: false,  // Cambia a true para activar logs detallados
        showRouteBounds: false,
        showUserAccuracy: false,
        logAPIcalls: false
    },
    
    // === ESTADÍSTICAS Y ANALYTICS (OPCIONAL) ===
    ANALYTICS: {
        enabled: false,  // Activar para收集使用统计
        trackRoutes: false,
        trackSearches: false,
        trackErrors: true
    }
};

// === CONFIGURACIONES AVANZADAS ===

// Configuración de colores del tema
const THEME_COLORS = {
    dark: {
        primary: '#0091FF',
        primaryHover: '#69B9FF',
        background: '#000000',
        surface: 'rgba(17, 17, 17, 0.75)',
        surfaceHover: 'rgba(28, 28, 28, 0.75)',
        textPrimary: '#F5F5F5',
        textSecondary: '#A3A3A3',
        border: '#333333',
        success: '#28A745',
        warning: '#FFC107',
        error: '#DC3545'
    },
    light: {
        primary: '#0066CC',
        primaryHover: '#3385D6',
        background: '#FFFFFF',
        surface: 'rgba(255, 255, 255, 0.9)',
        surfaceHover: 'rgba(248, 248, 248, 0.9)',
        textPrimary: '#1a1a1a',
        textSecondary: '#666666',
        border: '#E0E0E0',
        success: '#28A745',
        warning: '#FFC107',
        error: '#DC3545'
    }
};

// Configuración de fuentes
const FONTS = {
    primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', Consolas, monospace"
};

// Configuración de animaciones
const ANIMATIONS = {
    duration: {
        fast: 200,
        normal: 300,
        slow: 500
    },
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    gpsPulseDuration: 2000
};

// === FUNCIONES DE CONFIGURACIÓN ===

// Aplicar configuración de tema
function applyTheme(theme = 'dark') {
    const colors = THEME_COLORS[theme];
    const root = document.documentElement;
    
    // Aplicar variables CSS
    Object.keys(colors).forEach(key => {
        root.style.setProperty(`--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`, colors[key]);
    });
    
    // Guardar preferencia
    localStorage.setItem('madrid-navigator-theme', theme);
}

// Cargar preferencia de tema guardada
function loadThemePreference() {
    const saved = localStorage.getItem('madrid-navigator-theme');
    if (saved && THEME_COLORS[saved]) {
        applyTheme(saved);
    } else {
        applyTheme('dark'); // Tema por defecto
    }
}

// Función para actualizar configuración en tiempo real
function updateConfig(path, value) {
    const keys = path.split('.');
    let current = APP_CONFIG;
    
    for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = value;
    
    // Guardar en localStorage
    localStorage.setItem('madrid-navigator-config', JSON.stringify(APP_CONFIG));
    
    // Aplicar cambios
    if (path.startsWith('UI.theme')) {
        applyTheme(value);
    }
    
    console.log('✅ Configuración actualizada:', path, value);
}

// Función para cargar configuración guardada
function loadSavedConfig() {
    const saved = localStorage.getItem('madrid-navigator-config');
    if (saved) {
        try {
            const config = JSON.parse(saved);
            Object.assign(APP_CONFIG, config);
            console.log('📁 Configuración cargada desde localStorage');
        } catch (error) {
            console.error('❌ Error cargando configuración:', error);
        }
    }
}

// Función para exportar configuración
function exportConfig() {
    const config = JSON.stringify(APP_CONFIG, null, 2);
    const blob = new Blob([config], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'madrid-navigator-config.json';
    a.click();
    
    URL.revokeObjectURL(url);
    console.log('📤 Configuración exportada');
}

// Función para importar configuración
function importConfig(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const config = JSON.parse(e.target.result);
            Object.assign(APP_CONFIG, config);
            updateConfig('DEBUG.enabled', config.DEBUG?.enabled || false);
            console.log('📥 Configuración importada');
        } catch (error) {
            console.error('❌ Error importando configuración:', error);
            alert('Error: Formato de configuración inválido');
        }
    };
    reader.readAsText(file);
}

// === INICIALIZACIÓN ===

// Aplicar configuración al cargar
document.addEventListener('DOMContentLoaded', () => {
    loadSavedConfig();
    loadThemePreference();
    
    if (APP_CONFIG.DEBUG.enabled) {
        console.log('🔧 Configuración cargada:', APP_CONFIG);
    }
});

// === EXPORTAR PARA USO GLOBAL ===
window.APP_CONFIG = APP_CONFIG;
window.updateConfig = updateConfig;
window.exportConfig = exportConfig;
window.importConfig = importConfig;
window.applyTheme = applyTheme;
window.loadThemePreference = loadThemePreference;