# 🔧 Solución de Problemas - GitHub Pages

## Problema Más Común: Service Worker en GitHub Pages

### Solución: Desactivar Service Worker Temporariamente

Si el problema es con el Service Worker, edita tu archivo HTML:

**Busca esta línea (aproximadamente línea 150):**
```html
<!-- Service Worker Registration -->
<script>
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(console.error);
    }
</script>
```

**Cámbiala por:**
```html
<!-- Service Worker Registration -->
<script>
    // Desactivado temporalmente para GitHub Pages
    // if ('serviceWorker' in navigator) {
    //     navigator.serviceWorker.register('sw.js').catch(console.error);
    // }
</script>
```

### URL Correcta para GitHub Pages

**URL correcta:**
```
https://tu-usuario.github.io/navegador-satelital-madrid/navegador_satelital_madrid.html
```

**NO uses:**
- La URL del repositorio
- La URL local
- HTTP (solo HTTPS)

### Activar GitHub Pages Correctamente

1. Ir a **Settings** del repositorio
2. Scroll hasta **Pages** 
3. **Source**: Deploy from a branch
4. **Branch**: main
5. **Folder**: / (root)
6. **Save**

### Problemas Comunes

1. **Pantalla en blanco**: 
   - URL incorrecta
   - Archivo no encontrado
   - JavaScript error

2. **Mapa no carga**:
   - Problemas de CORS
   - APIs bloqueadas

3. **Error de permisos**:
   - HTTPS requerido
   - Geolocation bloqueado

### Verificar Funcionamiento

1. Abre la URL en Chrome
2. Presiona F12 (herramientas de desarrollo)
3. Ve a la pestaña **Console**
4. Busca errores en rojo
5. Comparte esos errores conmigo

### Solución Rápida Sin Service Worker

Si nada funciona, usa esta versión sin Service Worker:

```html
<!-- Quita completamente estas líneas: -->
<script>
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(console.error);
    }
</script>
```

Y la aplicación seguirá funcionando normalmente, solo sin funcionalidad offline.