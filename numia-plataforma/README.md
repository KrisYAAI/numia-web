# NUMIA 2.0 — Plataforma Educativa Interactiva de Matemáticas (1.º a 6.º Semestre)

**NUMIA** es una aplicación web educativa interactiva (SPA / PWA) diseñada para estudiantes de preparatoria (1.º a 6.º semestre, alineada al marco MCCEMS / DGETI), que combina teoría matemática estructurada, ejemplos resueltos paso a paso, un motor de evaluación multi-formato, un Laboratorio Cartesiano 2D en tiempo real y gamificación con la mascota **Zero**.

---

## Objetivo Educativo

Brindar a estudiantes de bachillerato tecnológico una herramienta clara, accesible y sin dependencias de servidor para comprender, visualizar y practicar matemáticas desde lógica y aritmética (1.º semestre) hasta cálculo diferencial e integral (6.º semestre), fomentando el aprendizaje activo mediante retroalimentación inmediata y trazabilidad documental.

---

## Tecnologías Utilizadas

- **HTML5 semántico** (`index.html`)
- **CSS3 + Tailwind CSS local** (`css/styles.css`, `assets/Vendor/tailwindcss.js`) con variables de tema claro/oscuro y soporte para `prefers-reduced-motion`
- **JavaScript ES6+ modular** sin frameworks pesados ni pasos de compilación obligatorios
- **Canvas 2D API** para el simulador vectorial y graficador de funciones (`js/components/lab.js`)
- **Web Audio API** para efectos de sonido 8-bit sintetizados sin archivos externos (`js/services/audio.js`, `js/components/mascot.js`)
- **LocalStorage** para persistencia local del progreso del estudiante (`js/services/storage.js`)
- **PWA (Progressive Web App)** con `manifest.json` y Service Worker (`sw.js`) para uso offline y compatibilidad con GitHub Pages

---

## Características Principales

- **Motor de Evaluación Real (`js/engine/evaluator.js`):** Soporta opción múltiple, respuesta numérica con tolerancia, expresiones algebraicas equivalentes, detección de errores, completar procedimientos paso a paso y relación de conceptos.
- **Laboratorio 2D Interactivo:** Simulación en vivo de vectores `v = (vx, vy)` y suma vectorial `R = v + u`, cálculo de magnitud, ángulo ajustado por cuadrante y explorador de funciones `f(x) = ax² + bx + c` con vértice y discriminante, con soporte táctil y diseño adaptable a móviles.
- **Gamificación Real:** Sistema de XP, niveles, rachas, 8 insignias desbloqueables, cola inteligente de repaso de errores y Modo Desafío con 3 vidas.
- **Mascota Zero:** Acompaña al estudiante con estados animados, mensajes centralizados (`js/config/zero-messages.js`) y adaptación automática en móviles.
- **Transparencia Académica:** Distinción explícita entre reactivos curados/revisados manualmente y ejercicios generados proceduralmente.

---

## Descripción de las Nueve Secciones

1. **Inicio (`welcome`):** Portada principal, métricas reales de contenido curado vs. generadores procedurales, pilares pedagógicos, resumen documental y hoja de ruta (*Próximas versiones de NUMIA*).
2. **Panel (`dashboard`):** Resumen del avance real del estudiante (XP, nivel, precisión histórica, racha, insignias), mapa por semestre y cola de Repaso Inteligente Adaptativo.
3. **Semestres 1–6 (`curriculum` / `lesson`):** Exploración por semestre, unidad y lección (teoría, reglas, ejemplo resuelto paso a paso y práctica interactiva). En 1.º semestre se explica la numeración por unidades (`M1-01 → M1-03 → M1-05`).
4. **Laboratorio 2D (`lab`):** Simulador vectorial y explorador de parábolas/rectas en Canvas 2D con controles deslizantes, casos predeterminados y arrastre táctil/puntero.
5. **Diagnóstico (`diagnostic`):** Evaluación adaptativa de 10 reactivos (70% prerrequisitos + 30% semestre actual). Inicia por defecto en 1.º semestre y permite exportar resultados en formato `.json`.
6. **Desafío (`challenge`):** Modo supervivencia con 3 vidas (`ChallengeHearts`), puntuación en vivo, XP por acierto y pantalla de Game Over.
7. **Glosario (`glossary`):** Buscador dinámico en tiempo real que filtra simultáneamente las tarjetas de fórmulas oficiales y el glosario de términos, además de filtro por materia.
8. **Auditoría (`docs`):** Trazabilidad de fuentes documentales, arquitectura modular, guía técnica y área administrativa para personalización de logotipo.
9. **Perfil (`profile`):** Edición del nombre del estudiante, colección de insignias, historial reciente de respuestas y reinicio de progreso local.

---

## Organización de Archivos

```text
numia-plataforma/
├── index.html                   # Punto de entrada principal y enlaces de iconos/PWA
├── favicon.ico                  # Favicon multi-tamaño oficial de NUMIA
├── manifest.json                # Configuración PWA con iconos relativos
├── sw.js                        # Service Worker para soporte offline
├── README.md                    # Documentación del proyecto
├── assets/
│   ├── icons/                   # Iconos oficiales en 16x16, 32x32, 180x180, 192x192, 512x512
│   ├── mascot/                  # Sprites de Zero (idle, happy, sad, alert, confused, sleep, gameover)
│   ├── Fonts/                   # Tipografía DTM.ttf
│   ├── Vendor/                  # tailwindcss.js local
│   └── numia-logo.svg           # Respaldo SVG del logotipo anterior
├── css/
│   └── styles.css               # Estilos globales, variables de tema, animaciones y media queries
└── js/
    ├── app.js                   # Controlador principal SPA, vistas y eventos
    ├── config/
    │   └── zero-messages.js     # Mensajes centralizados de Zero
    ├── data/
    │   ├── curriculum.js        # Base curricular (1.º, 2.º, 5.º), glosario, formulario e insignias
    │   ├── curatedContent.js    # Banco curado y verificado para 3.º, 4.º y 6.º semestre
    │   └── curriculumAdvanced.js# Generadores procedurales y diagnóstico adaptativo
    ├── components/
    │   ├── lab.js               # Renderizado Canvas 2D (vectores y funciones)
    │   ├── mascot.js            # Lógica de estados, audio y comportamiento móvil de Zero
    │   └── challenge-hearts.js  # Barra de vidas y pantalla de Game Over
    ├── engine/
    │   └── evaluator.js         # Motor de evaluación matemática
    └── services/
        ├── storage.js           # Persistencia en localStorage y cálculo de niveles
        └── audio.js             # Sintetizador Web Audio API
```

---

## Estado de Funcionalidades

| Área | Estado actual | Notas |
| --- | --- | --- |
| 1.º y 2.º Semestre | Completo (Fuente oficial) | 14 temas (1.º) y 34 temas (2.º) integrados con trazabilidad documental. |
| 3.º Semestre (PM III) | Curado + Procedural | 6 progresiones con teoría, ejemplo resuelto y 5 reactivos curados c/u (30 curados) + generador. |
| 4.º Semestre (PM IV) | Curado + Procedural | 7 propósitos con teoría, ejemplos y 3 reactivos curados c/u (21 curados) + generador. |
| 5.º Semestre (TSM II) | Reconstrucción + Manual | 6 módulos DGETI + progresiones documentales con vectores 2D. |
| 6.º Semestre (TSM III) | Curado + Procedural | 7 progresiones de Cálculo Diferencial e Integral con 3 reactivos curados c/u (21 curados). Pendiente de validación contra temario oficial completo. |
| Laboratorio 2D, Diagnóstico, Desafío, Glosario | Activo y verificado | Responsivo desde 360 px hasta escritorio. |

---

## Próximas Versiones de NUMIA

Las siguientes funcionalidades están planificadas para futuras versiones (no disponibles aún):

- Biblioteca de videos educativos por semestre y progresión.
- Sistema de cuentas de usuario con inicio de sesión.
- Sincronización del progreso entre dispositivos en la nube.
- Área para docentes y gestión de grupos.
- Herramientas de seguimiento académico y reportes grupales.
- Nuevos recursos interactivos (simuladores adicionales).

---

## Instrucciones de Uso y Ejecución Local

1. Descarga o clona este repositorio en tu computadora.
2. Puedes abrir `index.html` directamente en un navegador moderno, o ejecutar un servidor local para habilitar también el Service Worker (PWA):
   - **Con VS Code:** Instala la extensión **Live Server**, haz clic derecho en `index.html` y selecciona **Open with Live Server**.
   - **Con Python:**
     ```bash
     cd numia-plataforma
     python3 -m http.server 8080
     ```
     Luego abre `http://localhost:8080` en tu navegador.

---

## Publicación mediante GitHub Pages

1. Sube la carpeta `numia-plataforma` a tu repositorio en GitHub.
2. En el repositorio, entra a **Settings → Pages**.
3. En **Source**, selecciona **Deploy from a branch**, elige tu rama principal (`main` o `master`) y la carpeta correspondiente (`/root` o `/numia-plataforma` según tu estructura).
4. Guarda los cambios; GitHub Pages publicará el sitio con rutas relativas compatibles automáticamente.
