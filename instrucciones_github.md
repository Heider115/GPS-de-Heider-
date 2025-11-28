# 📋 Guía para Subir a GitHub - Navegador Satelital Madrid

Esta guía te ayudará a subir tu navegador a GitHub y activarlo con GitHub Pages para que esté disponible online.

## 🎯 Requisitos Previos

1. **Cuenta de GitHub**: Si no tienes una, créala gratis en [github.com](https://github.com)
2. **Git instalado**: Descarga Git desde [git-scm.com](https://git-scm.com)
3. **Los archivos del navegador**: Ya tienes todos los archivos necesarios

## 📁 Archivos Listos para Subir

Estos son los archivos que tienes listos para tu proyecto GitHub:

```
navegador-satelital-madrid/
├── navegador_satelital_madrid.html  # ✅ Aplicación principal (100% gratuita)
├── sw.js                           # ✅ Service Worker (funcionalidad offline)
├── README.md                       # ✅ Documentación completa
├── .gitignore                      # ✅ Archivos a ignorar
├── LICENSE                         # ✅ Licencia MIT
└── instrucciones_github.md         # ✅ Esta guía
```

## 🚀 Pasos para Subir a GitHub

### Paso 1: Crear Repositorio

1. Ve a [GitHub.com](https://github.com) e inicia sesión
2. Haz clic en el botón verde **"New"** o **"+"** → **"New repository"**
3. Configura tu repositorio:
   - **Repository name**: `navegador-satelital-madrid` (o el nombre que prefieras)
   - **Description**: `🛰️ Navegador GPS personal para Madrid, España - 100% gratuito sin registros`
   - **Public** o **Private**: Elige **Public** para GitHub Pages gratuito
   - ❌ NO marques "Add a README file" (ya tienes uno)
   - ❌ NO marques "Add .gitignore" (ya tienes uno)
   - ❌ NO marques "Choose a license" (ya tienes una)
4. Haz clic en **"Create repository"**

### Paso 2: Subir Archivos (3 métodos)

#### Método A: Con Git (Recomendado)

```bash
# 1. Clona el repositorio vacío
git clone https://github.com/TU-USUARIO/navegador-satelital-madrid.git
cd navegador-satelital-madrid

# 2. Copia todos los archivos del navegador a esta carpeta:
# - navegador_satelital_madrid.html
# - sw.js
# - README.md
# - .gitignore
# - LICENSE

# 3. Agrega todos los archivos
git add .

# 4. Haz el primer commit
git commit -m "🎉 Primera versión del Navegador Satelital Madrid

✨ Características:
- 100% gratuito, sin registros
- Navegación GPS en tiempo real  
- Vista satelital y mapa normal
- Guía por voz en español
- Funcionalidad offline
- Totalmente privado

🛠️ Tecnologías: Leaflet.js, OpenStreetMap, OSRM, Nominatim"

# 5. Sube al repositorio
git push -u origin main
```

#### Método B: Interfaz Web de GitHub

1. En tu repositorio vacío, haz clic en **"uploading an existing file"**
2. Arrastra y suelta todos los archivos del navegador:
   - `navegador_satelital_madrid.html`
   - `sw.js`
   - `README.md`
   - `.gitignore`
   - `LICENSE`
3. En el mensaje de commit escribe: `🎉 Primera versión del Navegador Satelital Madrid`
4. Haz clic en **"Commit changes"**

#### Método C: GitHub Desktop (GUI)

1. Descarga [GitHub Desktop](https://desktop.github.com)
2. Clona tu repositorio
3. Arrastra los archivos a la carpeta del repositorio
4. Commitea y sube los cambios

### Paso 3: Activar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **"Settings"** (en la barra superior del repositorio)
3. Desplázate hasta la sección **"Pages"** (en el menú lateral izquierdo)
4. En **"Source"**, selecciona **"Deploy from a branch"**
5. En **"Branch"**, selecciona **"main"** y **"/ (root)"**
6. Haz clic en **"Save"**
7. ¡Tu sitio estará disponible en 1-2 minutos!

## 🌐 URLs de tu Navegador

Después de activar GitHub Pages, tu navegador estará disponible en:

- **URL principal**: `https://TU-USUARIO.github.io/navegador-satelital-madrid/`
- **URL directa**: `https://TU-USUARIO.github.io/navegador-satelital-madrid/navegador_satelital_madrid.html`

## 📱 Cómo Usar tu Navegador en Móvil

### Opción 1: Enlace Directo
1. Abre `https://TU-USUARIO.github.io/navegador-satelital-madrid/navegador_satelital_madrid.html` en tu móvil
2. Permite el acceso a ubicación
3. ¡Listo para navegar!

### Opción 2: Instalar como App (PWA)
1. Abre la URL en Chrome/Safari
2. Busca el botón **"Añadir a pantalla de inicio"** o **"Instalar app"**
3. Confirma la instalación
4. Ahora tienes el navegador como una app nativa

## 🛠️ Comandos Útiles de Git

```bash
# Ver estado de archivos
git status

# Ver cambios
git diff

# Actualizar desde GitHub
git pull

# Subir cambios
git add .
git commit -m "Descripción de cambios"
git push

# Ver historial
git log --oneline
```

## 🔄 Actualizaciones Futuras

Para actualizar tu navegador:

1. Modifica los archivos localmente
2. Commitea los cambios:
   ```bash
   git add .
   git commit -m "📝 Descripción de la actualización"
   git push
   ```
3. Los cambios se reflejarán automáticamente en tu GitHub Pages

## 🚨 Solución de Problemas

### Error: "Repository not found"
- Verifica que la URL del repositorio sea correcta
- Asegúrate de que el repositorio sea público para GitHub Pages gratuito

### GitHub Pages no aparece
- Espera 1-2 minutos después de activar Pages
- Verifica que el archivo principal esté en la raíz: `navegador_satelital_madrid.html`
- Revisa Settings → Pages para ver el estado

### Error en el navegador
- Verifica que todos los archivos se subieron correctamente
- Asegúrate de que el Service Worker esté presente: `sw.js`

### No funciona en móvil
- Usa HTTPS (GitHub Pages lo proporciona automáticamente)
- Verifica permisos de ubicación en el navegador móvil

## 🎉 ¡Listo!

Tu navegador satelital ya está online y disponible mundialmente. Puedes:

1. **Compartir el enlace** con familiares y amigos
2. **Instalarlo como app** en tu móvil
3. **Usarlo para navegar** por Madrid sin depender de Google Maps
4. **Modificar y mejorar** el código según tus necesidades

## 📞 Soporte

Si tienes problemas:
1. Revisa la sección de solución de problemas
2. Abre un "Issue" en tu repositorio GitHub
3. Consulta la documentación de [GitHub Pages](https://pages.github.com/)

**¡Disfruta de tu navegación independiente en Madrid!** 🗺️🚗🇪🇸

---

**Desarrollado por**: MiniMax Agent  
**Tecnologías**: HTML5, CSS3, JavaScript, Leaflet.js, OpenStreetMap, OSRM, Nominatim  
**Licencia**: MIT - Libre para uso personal y comercial