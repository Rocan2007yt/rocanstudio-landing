# Chart

Stack: HTML/CSS/JS puros, sin build (GitHub Pages)
Platforms: web (móvil y escritorio)
Visits: on

## Top tasks
1. Descubrir y descargar una app (portada → tarjeta → página de detalle → descarga por plataforma)
2. Ver qué hace cada app (páginas de detalle)
3. Contactar con ROCANSTUDIO (portada, sección Contacto — demo etiquetada, sin envío real todavía)

## Users and context
Visita esporádica, primera vez, desde YouTube/GitHub; móvil con una mano o escritorio. Quiere la app en <10 s.

## Brand
- Color: naranja `#ff8f26` muestreado de los logos reales de las apps (Traductor `#FE912F`, RustyCalculator `#FF9C45`); fondo negro glossy `#0a0a0f` de los propios iconos
- Type: Orbitron (titulares y logo), Rajdhani (cuerpo) — identidad del estudio, no plantilla
- Keep: oscuro glossy + naranja con glow + rayo = marca Familia Rusty (logos de ambas apps). El glow vive SOLO en los logos y en el CTA primario; el resto de superficies, sin glow. `font-weight: 900` solo en el wordmark.
- Style: none

## Accepted
- glow-shadow en logos y CTA primario: viene del logo real (rayo con glow), decisión del propietario 2026-12-17
- gradiente/scanlines del hero: eliminados en el tratamiento 2026-12-17 (fondo plano, el logo aporta el carácter)
- Sitio multipágina (2026-12-17, decisión del propietario): Inicio, Mis Apps, Favorita, Sobre Mí y Contacto son páginas individuales; la home es un avance con teasers
- Animaciones coreografiadas solo bajo `prefers-reduced-motion: no-preference`: secuencia de entrada en home con encendido del glow del logo como único momento bold, stagger de tarjetas al cargar, reveal al hacer scroll solo en features de detalle, View Transitions entre páginas si el navegador lo soporta. Sin JS, todo el contenido visible. Nada de parallax ni bucles infinitos.
- Favorita enlaza a los repos de GitHub para dar Star: GitHub no permite auto-star por enlace; el copy lo dice («pulsa Star en el repo»)

## Off limits
- Enlaces y nombres de archivo de las releases de GitHub (traductor-rust-v0.1.0-*.zip): son nombres reales de descarga, no copy
- URL antigua `traductor-rust.html` → renombrada a `rustytranslate.html` por decisión del propietario (RustyTranslate es el nombre en GitHub)
