# 🛰️ Navegador Satelital Madrid - 100% GRATUITO

Un navegador GPS personal para Madrid, España que funciona **completamente gratis** sin necesidad de registros, tokens o APIs pagadas.

## ✨ Características Principales

- **🆓 100% Gratuito**: Sin costos, sin límites, sin registros
- **🗺️ Múltiples vistas**: Mapa normal y vista satelital (Esri)
- **🧭 Navegación GPS**: Seguimiento en tiempo real con geolocalización
- **🔊 Guía por voz**: Instrucciones en español usando Web Speech API
- **📱 PWA (Progressive Web App)**: Instalable en móvil y funciona offline
- **🔒 Privacidad total**: No almacena ni envía datos personales
- **⚡ Sin dependencias de pago**: Utiliza OpenStreetMap y APIs gratuitas

## 🚀 Demo en Vivo

**URL del proyecto:** [https://tu-usuario.github.io/navegador-satelital-madrid/](https://tu-usuario.github.io/navegador-satelital-madrid/)

## 📱 Cómo Usar

### Opción 1: Uso Directo (Más Fácil)
1. Abre [navegador_satelital_madrid.html](navegador_satelital_madrid.html) directamente en tu navegador
2. Permite el acceso a tu ubicación cuando el navegador lo solicite
3. ¡Listo para navegar!

### Opción 2: Servidor Local (Recomendado)
```bash
# Clona o descarga los archivos
# Abre una terminal en la carpeta del proyecto
python -m http.server 8000

# Abre en tu navegador
http://localhost:8000/navegador_satelital_madrid.html
```

### Opción 3: En Móvil
1. Sube los archivos a GitHub Pages
2. Abre la URL en tu navegador móvil
3. Añade a pantalla de inicio para usar como app nativa

## 🛠️ Instalación

### Requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (solo para mapas y búsqueda inicial)
- GPS activado en tu dispositivo

### Pasos de Instalación
1. Descarga todos los archivos del proyecto
2. Abre `navegador_satelital_madrid.html` en tu navegador
3. Permite el acceso a ubicación
4. ¡Disfruta de tu navegador personal!

## 📁 Archivos del Proyecto

```
navegador-satelital-madrid/
├── navegador_satelital_madrid.html  # Aplicación principal
├── sw.js                           # Service Worker para funcionalidad offline
├── README.md                       # Este archivo
├── .gitignore                      # Archivos ignorados por Git
└── LICENSE                         # Licencia MIT
```

## 🎯 Funcionalidades

### 🗺️ Visualización
- **Vista Normal**: Mapa detallado de OpenStreetMap
- **Vista Satelital**: Imágenes satelitales de alta resolución de Esri
- **Zoom infinito**: Hasta nivel 19 de zoom
- **Controles intuitivos**: Zoom, centrado y cambio de capa

### 🧭 Navegación
- **Búsqueda inteligente**: Busca cualquier lugar en Madrid
- **Ruteo automático**: Calcula la mejor ruta usando OSRM
- **Navegación paso a paso**: Instrucciones detalladas en cada intersección
- **Seguimiento GPS**: Seguimiento en tiempo real de tu ubicación

### 🔊 Audio
- **Voz en español**: Instrucciones claras y naturales
- **Control de volumen**: Ajuste automático de velocidad de habla
- **Sin dependencias**: Usa las APIs nativas del navegador

### 📱 Características Móviles
- **PWA completa**: Instalable como app nativa
- **Funciona offline**: Los mapas se cachean para uso sin internet
- **Responsive**: Se adapta perfectamente a pantallas móviles
- **Pantalla completa**: Optimizado para navegación en el coche

## 🔧 Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Mapas**: Leaflet.js + OpenStreetMap + Esri Satellite
- **Geolocalización**: Geolocation API nativa
- **Audio**: Web Speech API para síntesis de voz
- **Offline**: Service Workers para cache y funcionalidad offline
- **APIs Gratuitas**: 
  - Nominatim (búsqueda de direcciones)
  - OSRM (cálculo de rutas)
  - OpenStreetMap (datos de mapas)

## 🌟 Ventajas vs Google Maps

| Característica | Google Maps | Nuestro Navegador |
|---|---|---|
| **Costo** | Gratis (con límites) | 100% Gratuito |
| **Privacidad** | Recopila datos | Cero recopilación |
| **Personalización** | Limitada | Completamente personalizable |
| **Offline** | Limitado | Funcionalidad completa |
| **Rutas** | Puede "perderte" | Control total del usuario |
| **API Keys** | Requeridas | Ninguna necesaria |
| **Registro** | Obligatorio | No requerido |

## 🚗 Uso Recomendado

### Para Conducir en Madrid
1. Abre la aplicación en tu móvil
2. Activa el modo pantalla completa
3. Busca tu destino
4. Inicia la navegación
5. Sigue las instrucciones por voz

### Para Uso Offline
1. Abre la aplicación con internet
2. Navega a las áreas que vas a visitar
3. Los mapas se cachean automáticamente
4. Funciona sin internet cuando vuelvas

## 🔒 Privacidad y Seguridad

- **Sin seguimiento**: No recopilamos ningún dato personal
- **Sin cookies**: No utilizamos cookies de seguimiento
- **Datos locales**: Toda la información se almacena localmente
- **HTTPS Ready**: Preparado para despliegue seguro
- **Sin servidores propios**: Utiliza solo APIs públicas gratuitas

## 🐛 Solución de Problemas

### No se detecta mi ubicación
- Verifica que el GPS esté activado
- Asegúrate de permitir el acceso a la ubicación
- Recarga la página y vuelve a intentarlo

### La búsqueda no funciona
- Verifica tu conexión a internet
- Intenta con términos de búsqueda más específicos
- Prueba con direcciones completas de Madrid

### No se escucha la voz
- Verifica que el volumen esté activado
- Comprueba que no esté en modo silencioso
- Algunos navegadores requieren interacción del usuario para audio

### Problemas en móvil
- Asegúrate de estar en Chrome o Safari actualizado
- Añade a pantalla de inicio para mejor experiencia
- Desactiva el ahorro de batería para la ubicación

## 🤝 Contribuciones

Este proyecto es completamente libre y open source. Puedes:
- Fork del proyecto
- Crear issues para reportar bugs
- Enviar pull requests con mejoras
- Compartir con otros usuarios

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Desarrollado por

**MiniMax Agent** - Navegador personal para Madrid, España

## 🔗 Enlaces Útiles

- [OpenStreetMap](https://www.openstreetmap.org/)
- [Leaflet.js](https://leafletjs.com/)
- [Nominatim API](https://nominatim.openstreetmap.org/)
- [OSRM Routing](https://router.project-osrm.org/)
- [Esri World Imagery](https://www.esri.com/)

---

**¿Problemas o sugerencias?** Abre un issue en GitHub y te ayudaremos rápidamente.

**¡Disfruta de tu navegación independiente en Madrid!** 🗺️🚗