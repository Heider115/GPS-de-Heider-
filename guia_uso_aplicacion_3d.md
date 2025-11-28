# GUÍA DE USO - APLICACIÓN 3D CIMENTACIÓN

## **ACCESO Y NAVEGACIÓN**

### **Inicio de la Aplicación**
1. Abra el archivo `index.html` en un navegador web moderno
2. La aplicación cargará automáticamente el modelo 3D
3. Espere a que aparezca "Cargando modelo 3D..." y desaparezca

### **Controles de Navegación 3D**
- **Rotar:** Click izquierdo + arrastrar
- **Zoom:** Rueda del mouse o pinch en móvil
- **Desplazar:** Click derecho + arrastrar o shift + click izquierdo

---

## **PANEL IZQUIERDO - CAPAS Y VISTAS**

### **Control de Capas**
Cada capa tiene un checkbox que permite mostrar/ocultar elementos:

**🔘 Encepado Cilíndrico**
- Muestra/oculta el encepado circular principal
- Incluye armaduras del encepado

**🔘 Encepados Rectangulares**  
- Controla los 3 encepados cuadrados
- Armaduras incluidas

**🔘 Micropilotes**
- Sistema completo de micropilotes (30 unidades total)
- Tubos-camisa y conectores

**🔘 Pilares Metálicos**
- Perfiles HEB 320 y UPN 180
- Estructuras de acero

**🔘 Armaduras**
- Barras de refuerzo de hormigón
- Estribos y zunchos

**🔘 Hormigón Limpieza**
- Capa de 0.10m bajo encepados

### **Vistas Predefinidas**
**◉ Vista Isométrica** (por defecto)
- Perspectiva diagonal completa
- Mejor para comprensión espacial

**○ Vista en Planta**  
- Vista desde arriba (eje Z)
- Ideal para replanteo y medidas

**○ Vista en Alzado**
- Vista frontal (eje X)
- Para análisis de secciones

---

## **PANEL DERECHO - INSPECTOR**

### **Selección de Elementos**
1. **Click en cualquier elemento 3D** para seleccionarlo
2. El panel inspector se abre automáticamente
3. Aparece información técnica completa del elemento

### **Información Mostrada**
- **Tipo:** Categoría del elemento
- **Material:** Especificación del material
- **Dimensiones:** Medidas exactas
- **Especificaciones:** Detalles técnicos
- **Normativa:** Referencias normativas

### **Cerrar Inspector**
- Click en la "×" superior derecha
- O click fuera del panel

---

## **BARRA INFERIOR - HERRAMIENTAS**

### **Controles Disponibles**

**🔄 Rotar Vista**
- Resetea a vista isométrica estándar
- Preserva la navegación manual

**🔍 Zoom**
- Ajusta automáticamente el zoom
- Para vistas generales

**📏 Medir**
- Activa herramienta de medición
- Muestra distancias entre puntos

**⚡ Animación Constructiva**
- Inicia secuencia de construcción
- Muestra proceso por fases

---

## **INTERACCIONES AVANZADAS**

### **Tooltips (Información Rápida)**
- **Pase el cursor** sobre cualquier elemento 3D
- Aparece tooltip con el nombre del elemento
- Útil para identificación rápida

### **Selección Múltiple**
- Mantenga **Ctrl** y click para selecciones múltiples
- Útil para comparar elementos

### **Medición**
1. Active la herramienta "Medir"
2. Click en primer punto
3. Click en segundo punto  
4. Aparece línea de medida con distancia

---

## **VISTAS RECOMENDADAS POR USO**

### **Para Análisis de Cimentación**
1. Vista Isométrica
2. Activar solo "Encepado Cilíndrico"
3. Observar distribución de micropilotes

### **Para Replanteo**
1. Vista en Planta
2. Activar solo "Micropilotes"
3. Verificar separaciones y coordenadas

### **Para Secciones**
1. Vista en Alzado
2. Activar "Encepados Rectangulares" + "Pilares"
3. Analizar conexión pilar-encepado

### **Para Armaduras**
1. Vista Isométrica
2. Activar "Armaduras" + "Encepados"
3. Verificar separación y recubrimiento

---

## **SOLUCIÓN DE PROBLEMAS**

### **Si la aplicación no carga:**
- Verifique que JavaScript esté habilitado
- Use navegador moderno (Chrome, Firefox, Safari, Edge)
- Actualice la página (F5)

### **Si el modelo 3D no se ve:**
- Verifique que WebGL esté disponible
- Actualice drivers de tarjeta gráfica
- Pruebe en navegador diferente

### **Si los controles no responden:**
- Haga click en el área 3D primero
- Verifique que no haya overlays bloqueando
- Recargue la página

### **Para mejor rendimiento:**
- Cierre otras pestañas del navegador
- Use dispositivo con buena tarjeta gráfica
- Active solo las capas necesarias

---

## **DATOS DEL PROYECTO**

**Ubicación:** Calle Jaramagos 23A, Madrid  
**Fecha:** Abril 2025  
**Tipo:** Rehabilitación con micropilotaje  

**Elementos Principales:**
- 1 Encepado Cilíndrico (Ø5.50m)
- 3 Encepados Rectangulares (2.80x2.80m)  
- 30 Micropilotes (Ø88.9x7mm)
- Pilares metálicos varios
- Sistema completo de armaduras

**Normativas:** CTE DB-SE A/C, UNE-EN 14199, UNE-EN 1555-1999

---

**💡 Tip:** Use la aplicación en pantalla completa para mejor experiencia (F11)

**📱 En móvil:** Use gestos táctiles nativos del navegador