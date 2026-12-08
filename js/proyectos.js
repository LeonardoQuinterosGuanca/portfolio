/* =========================================================
   PROYECTOS
   Para agregar un proyecto nuevo, sumá un objeto a este array:
   la tarjeta se crea sola (ver renderProyectos en main.js).
   ========================================================= */

const proyectos = [
  {
    titulo: 'Atendía',
    tipo: 'Full stack · IA para negocios (RAG)',
    descripcion: 'Asistente con IA que responde a los clientes de cada negocio solo con su propia información, citando de qué documento salió cada respuesta. Backend en NestJS multi-tenant con JWT y refresh tokens rotativos, RAG con embeddings en PostgreSQL + pgvector, cola de procesamiento con BullMQ y Redis, y respuestas en streaming (SSE). Widget embebible con una línea de código, panel en Next.js con estadísticas, 66 tests, Docker y CI/CD con GitHub Actions.',
    imagen: 'assets/proyectos/atendia.webp',
    alt: 'Captura de Atendía: título "Tu negocio responde solo. Con tu información." y un chat que responde citando un PDF',
    tecnologias: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'pgvector', 'Redis', 'Docker', 'Gemini API'],
    demo: 'https://atendia-domj.onrender.com/',
    codigo: 'https://github.com/LeonardoQuinterosGuanca/atendia',
    color: '#8B5CF6',
  },
  {
    titulo: 'Turnia',
    tipo: 'Full stack · Turnos médicos',
    descripcion: 'Sistema de turnos médicos full stack: reserva en 4 pasos, pago de seña confirmado por webhook firmado (HMAC) e idempotente, panel del consultorio con login OAuth, API REST con Zod y PostgreSQL con índices y migraciones. Incluye Lía, una recepcionista con IA que atiende por voz: entiende el pedido, consulta horarios y reserva el turno usando function calling de Gemini, con voz natural de ElevenLabs.',
    imagen: 'assets/proyectos/turnia.webp',
    alt: 'Captura de Turnia: título "Tu próximo turno, sin llamadas" y tarjetas de turnos confirmados',
    tecnologias: ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Gemini API', 'ElevenLabs', 'Zod', 'Vitest'],
    demo: 'https://turnia-8nc9.onrender.com/',
    codigo: 'https://github.com/LeonardoQuinterosGuanca/turnia',
    color: '#22B8CF',
  },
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
