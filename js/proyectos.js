/* =========================================================
   PROYECTOS
   Para agregar un proyecto nuevo, sumá un objeto a este array:
   la tarjeta se crea sola (ver renderProyectos en main.js).
   ========================================================= */

const proyectos = [
  {
    titulo: 'Sabores del Norte',
    tipo: 'Landing page · Restaurante',
    descripcion: 'Landing para un restaurante de cocina salteña de autor. Tiene hero con parallax, menú filtrable con transiciones Flip, galería con lightbox, carrusel táctil de opiniones y reservas con validación en tiempo real.',
    imagen: 'assets/proyectos/sabores-del-norte.webp',
    alt: 'Captura de la landing Sabores del Norte: hero con un plato gourmet y el título en tipografía serif',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'ScrollTrigger'],
    demo: 'https://leonardoquinterosguanca.github.io/sabores-del-norte/',
    codigo: 'https://github.com/LeonardoQuinterosGuanca/sabores-del-norte',
    color: '#C65D3B',
  },
  {
    titulo: 'Clima NOA',
    tipo: 'Web app · API REST',
    descripcion: 'App del clima para el Noroeste Argentino con datos en tiempo real de Open-Meteo. Incluye autocompletado, geolocalización, gráfico de temperatura en SVG animado y un fondo que cambia según el clima y la hora.',
    imagen: 'assets/proyectos/clima-noa.webp',
    alt: 'Captura de Clima NOA: tarjetas de vidrio con la temperatura de Salta y un gráfico por hora',
    tecnologias: ['JavaScript', 'Fetch API', 'async/await', 'SVG', 'localStorage'],
    demo: 'https://leonardoquinterosguanca.github.io/clima-noa/',
    codigo: 'https://github.com/LeonardoQuinterosGuanca/clima-noa',
    color: '#3B82F6',
  },
  {
    titulo: 'TaskFlow',
    tipo: 'Web app · Productividad',
    descripcion: 'Gestor de tareas inspirado en Linear, con vista lista y tablero Kanban con drag and drop táctil, edición inline, atajos de teclado, confetti al terminar y persistencia en localStorage.',
    imagen: 'assets/proyectos/task-flow.webp',
    alt: 'Captura de TaskFlow en modo oscuro: lista de tareas con prioridades y barra de progreso',
    tecnologias: ['JavaScript', 'Pointer Events', 'Canvas', 'CSS Grid', 'A11y'],
    demo: 'https://leonardoquinterosguanca.github.io/task-flow/',
    codigo: 'https://github.com/LeonardoQuinterosGuanca/task-flow',
    color: '#7C5CFF',
  },
];
