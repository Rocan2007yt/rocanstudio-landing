# ROCANSTUDIO — Página web

Sitio web personal de **ROCANSTUDIO**: escaparate de mis apps creativas y herramientas para artistas y creadores, con sus páginas de detalle y enlaces de descarga.

🌐 En vivo: <https://rocan2007yt.github.io/rocanstudio-landing/>

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Inicio: hero con logos animados, avance de apps, teaser de Favorita, Sobre Mí y Contacto. |
| `apps.html` | Catálogo completo: RustyTranslate y RustyCalculator con descripción, versión/plataformas, enlaces a detalle y a GitHub. |
| `favorite.html` | Dos tarjetas grandes: cada una abre el repo en GitHub (para dar Star) y enlace a detalle/descarga. |
| `about.html` | Sobre ROCANSTUDIO: texto corto + CTAs a Mis Apps y Contacto. |
| `contact.html` | Formulario demo etiquetado + canales directos (YouTube, Spotify, Instagram). |
| `rustytranslate.html` | Detalle de RustyTranslate: features, versión, descargas por plataforma. |
| `rustycalculator.html` | Detalle de RustyCalculator: features, versión, descargas por plataforma. |

## Apps

- **RustyTranslate** — <https://github.com/Rocan2007yt/traductor-rust>
- **RustyCalculator** — <https://github.com/Rocan2007yt/RustyCalculator>

Las descargas de cada app se enlazan desde su página a las releases de su repositorio en GitHub.

## Estructura

```
index.html            Inicio (hero + avances)
apps.html             Catálogo completo
favorite.html         Elige tu favorita (enlace a GitHub para Star)
about.html            Sobre Mí
contact.html          Contacto (demo) + canales
rustytranslate.html   Detalle de RustyTranslate
rustycalculator.html  Detalle de RustyCalculator
styles.css            Estilos de todo el sitio (animaciones incluidas)
script.js             Menú hamburguesa, formulario demo, scroll reveal
assets/               Iconos de las apps (512/256 px + srcset)
```

HTML, CSS y JavaScript puros (sin build), con las fuentes Orbitron y Rajdhani desde Google Fonts.
El formulario de contacto es una demo etiquetada: no envía datos a ningún servidor.
Animaciones coreografiadas: secuencia de entrada en home (encendido del glow naranja = rayo de marca), stagger de tarjetas al cargar, reveal al hacer scroll en features, View Transitions entre páginas donde el navegador lo soporte. `prefers-reduced-motion` respeta al usuario.

## Desarrollo y despliegue

Sitio estático: basta abrir `index.html` en el navegador, o servir la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
```

Se publica con **GitHub Pages** desde la raíz de la rama `main`: cada push a `main` reconstruye y despliega el sitio automáticamente.

## Autor

ROCANSTUDIO · [YouTube](https://www.youtube.com/@DJ_Rocan) · [Spotify](https://open.spotify.com/intl-es/artist/4fAxoLCW8jziVqmbhDoHHQ?si=4e20158ea86f4af9) · [Instagram](https://www.instagram.com/hackboy_07/)
