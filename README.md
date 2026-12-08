# 👋 Portfolio · Máximo

Mi portfolio personal como **desarrollador full stack junior**. Acá presento quién soy, mi experiencia, las tecnologías que uso y mis proyectos. Está hecho con **HTML, CSS y JavaScript puro** y usa **GSAP** para las animaciones.

🔗 **Demo:** https://leonardoquinterosguanca.github.io/portfolio/

![Captura del portfolio](screenshot.png)

## ✨ Funcionalidades

- **Loader** breve con mi nombre animado. Aparece solo en la primera visita de la sesión.
- **Hero interactivo**: partículas en `<canvas>` que se conectan entre sí y se alejan del mouse, fondo *gradient mesh* y un efecto **máquina de escribir** con tres frases.
- **Cursor personalizado** que sigue al mouse con suavizado. Solo aparece en escritorio.
- **Navegación de vidrio** fija, con un indicador que se mueve a la sección activa. En celular tiene un menú hamburguesa animado.
- **"Sobre mí"** con el texto que se revela palabra por palabra al hacer scroll, más un *bento grid* con contadores animados.
- **Experiencia**: línea de tiempo con mi trabajo en Dos Nubes Media (frontend con React e integración de APIs).
- **Marquee de tecnologías** infinito, con íconos de Devicon. Se pausa al pasar el mouse.
- **Proyectos**: tarjetas con *tilt* 3D, zoom de la imagen y botones "Ver demo" y "Ver código". Se generan desde `js/proyectos.js`.
- **Contacto**: email que se copia con un clic (muestra un aviso animado), links y formulario con validación conectado a **Formspree**.
- **Ver CV con un clic**: `cv.html` muestra el CV en el navegador, sin descargar nada. Desde ahí se puede imprimir o bajar el PDF.
- **Modo claro/oscuro** con transición suave; recuerda tu elección.
- **SEO y Open Graph**: al compartir el link se ve una tarjeta con imagen.
- **Accesible**: navegación con teclado, textos alternativos, buen contraste y respeto de `prefers-reduced-motion`.

## 🛠️ Tecnologías

- HTML5 semántico, meta tags de SEO, Open Graph y datos estructurados (JSON-LD)
- CSS3: variables (design system), Grid, *glassmorphism*, `clamp()`, animaciones
- JavaScript (ES6+): Canvas 2D, IntersectionObserver, Clipboard API, Fetch API
- [GSAP](https://gsap.com/) + ScrollTrigger para las animaciones de entrada y scroll
- [Devicon](https://devicon.dev/) para los íconos de tecnologías
- [Formspree](https://formspree.io/) para recibir los mensajes del formulario

## ⚙️ Personalización

Todos los datos personales están en **un solo archivo**: `js/config.js`.

| Qué | Dónde | Qué hacer |
|---|---|---|
| LinkedIn | `js/config.js` → `linkedin` | Pegá la URL de tu perfil. Los botones aparecen solos. |
| Formulario | `js/config.js` → `formspreeId` | Creá un form gratis en formspree.io y pegá el ID. Si está vacío, el formulario abre el programa de email. |
| Proyectos | `js/proyectos.js` | Agregá un objeto al array y la tarjeta se crea sola. |
| CV | `cv.html` | Es la única fuente del CV. Después de editarlo, abrilo, tocá **Imprimir** → "Guardar como PDF" y reemplazá `assets/cv-maximo.pdf`. |
| Experiencia | `index.html` → sección `#experiencia` | Copiá un `<li class="job">` completo para sumar otra. |

## 📁 Estructura

```
portfolio/
├── index.html
├── cv.html           → CV para ver en el navegador (y fuente del PDF)
├── css/styles.css
├── js/
│   ├── config.js     → datos personales (email, GitHub, LinkedIn, Formspree)
│   ├── proyectos.js  → lista de proyectos
│   └── main.js       → animaciones, partículas, nav, formulario, tema
└── assets/
    ├── cv-maximo.pdf
    ├── og-image.png  → imagen para compartir en redes
    ├── favicon.svg
    └── proyectos/    → capturas de cada proyecto
```

## 🚀 Cómo correrlo localmente

```bash
git clone https://github.com/LeonardoQuinterosGuanca/portfolio.git
```

Abrí la carpeta en VS Code y usá **Live Server**, o abrí `index.html` directo en el navegador.

## 📂 Mis proyectos

- 🤖 [Atendía](https://atendia-domj.onrender.com/): asistente con IA para negocios con RAG (NestJS, PostgreSQL + pgvector, Redis, Docker y Next.js); widget embebible que responde citando la fuente
- 🩺 [Turnia](https://turnia-8nc9.onrender.com/): turnos médicos full stack (Next.js, TypeScript y PostgreSQL) con recepcionista de IA por voz ([probala](https://turnia-8nc9.onrender.com/voz))
- 🍽️ [Sabores del Norte](https://leonardoquinterosguanca.github.io/sabores-del-norte/): landing para un restaurante
- 🌤️ [Clima NOA](https://leonardoquinterosguanca.github.io/clima-noa/): app del clima con API
- ✅ [TaskFlow](https://leonardoquinterosguanca.github.io/task-flow/): gestor de tareas con Kanban

---

Hecho con ❤️ por **Máximo** · [GitHub](https://github.com/LeonardoQuinterosGuanca)
