# ROCANSTUDIO — Página web

Sitio web personal de **ROCANSTUDIO**: escaparate de mis apps creativas y herramientas para artistas y creadores, con sus páginas de detalle y enlaces de descarga.

🌐 En vivo: <https://rocan2007yt.github.io/rocanstudio-landing/>

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Portada: presentación, catálogo de apps, sección «¿Cuál es tu favorita?» y formulario de contacto. |
| `traductor-rust.html` | Traductor Rust: traductor nativo 100 % offline con OCR, atajos globales, historial y temas claro/oscuro. |
| `rustycalculator.html` | RustyCalculator: calculadora gráfica en español (Windows, Linux, macOS y Android) con modo científico, historial y descargas por plataforma. |

## Apps

- **Traductor Rust** — <https://github.com/Rocan2007yt/traductor-rust>
- **RustyCalculator** — <https://github.com/Rocan2007yt/RustyCalculator>

Las descargas de cada app se enlazan desde su página a las releases de su repositorio en GitHub.

## Estructura

```
index.html            Portada y catálogo de apps
traductor-rust.html   Página de Traductor Rust
rustycalculator.html  Página de RustyCalculator
styles.css            Estilos de todo el sitio
script.js             Menú hamburguesa y formularios de la portada
assets/               Iconos de las apps
```

HTML, CSS y JavaScript puros (sin build), con las fuentes Orbitron y Rajdhani desde Google Fonts. Los formularios de la portada son solo de interfaz: no envían datos a ningún servidor.

## Desarrollo y despliegue

Sitio estático: basta abrir `index.html` en el navegador, o servir la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
```

Se publica con **GitHub Pages** desde la raíz de la rama `main`: cada push a `main` reconstruye y despliega el sitio automáticamente.

## Autor

ROCANSTUDIO · [YouTube](https://www.youtube.com/@DJ_Rocan) · [Spotify](https://open.spotify.com/intl-es/artist/4fAxoLCW8jziVqmbhDoHHQ?si=4e20158ea86f4af9) · [Instagram](https://www.instagram.com/hackboy_07/)
