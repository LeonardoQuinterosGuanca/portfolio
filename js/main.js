/* =========================================================
   PORTFOLIO · JavaScript principal
   Usa PERFIL (config.js) y proyectos (proyectos.js).
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const hasGsap = typeof window.gsap !== 'undefined';
const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* =========================================================
   1. DATOS PERSONALES: los links salen de config.js
   ========================================================= */
function aplicarConfig() {
  $$('[data-link="linkedin"]').forEach((a) => { a.href = PERFIL.linkedin || '#'; });
  // Si todavía no cargaste tu LinkedIn, ocultamos esos botones para no mostrar links rotos
  $$('[data-linkedin]').forEach((el) => { el.hidden = !PERFIL.linkedin; });
  $('.copy-email__text').textContent = PERFIL.email;
  $('.mobile-menu__foot').textContent = PERFIL.email;
  $('#year').textContent = new Date().getFullYear();
}

/* =========================================================
   2. PROYECTOS: tarjetas generadas desde el array
   ========================================================= */
function renderProyectos() {
  $('#projects-list').innerHTML = proyectos.map((p, i) => `
    <article class="project tilt" style="--c:${p.color}" data-reveal>
      <a class="project__media" href="${p.demo}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
        <img src="${p.imagen}" alt="${escapar(p.alt)}" loading="lazy" width="1280" height="800">
      </a>
      <div class="project__body">
        <p class="project__num">${String(i + 1).padStart(2, '0')} <span class="project__type">· ${escapar(p.tipo)}</span></p>
        <h3 class="project__title">${escapar(p.titulo)}</h3>
        <p class="project__desc">${escapar(p.descripcion)}</p>
        <ul class="chips" aria-label="Tecnologías">${p.tecnologias.map((t) => `<li>${escapar(t)}</li>`).join('')}</ul>
        <div class="project__links">
          <a class="btn btn--primary" href="${p.demo}" target="_blank" rel="noopener">Ver demo
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>
            <span class="sr-only">de ${escapar(p.titulo)} (se abre en otra pestaña)</span></a>
          <a class="btn btn--ghost" href="${p.codigo}" target="_blank" rel="noopener">Ver código
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>
            <span class="sr-only">de ${escapar(p.titulo)} en GitHub</span></a>
        </div>
      </div>
    </article>`).join('');
}

/* =========================================================
   3. PANTALLA DE CARGA + ANIMACIÓN DE ENTRADA DEL HERO
   ========================================================= */
function introHero() {
  if (!hasGsap || reduceMotion) { $$('[data-hero]').forEach((el) => (el.style.opacity = 1)); return; }
  // Primero los hacemos visibles: gsap.from() anima DESDE el valor indicado HASTA el valor actual,
  // así que el valor actual tiene que ser el final (opacity 1), no el 0 del CSS.
  gsap.set('[data-hero]', { opacity: 1 });
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.badge', { y: 20, opacity: 0, duration: 1 })
    // Las líneas del título suben desde abajo de su "máscara" (overflow: hidden)
    .from('.hero__line > span', { yPercent: 110, duration: 1.3, stagger: 0.12 }, '-=0.8')
    .from(['.hero__typed', '.hero__lead', '.hero__ctas', '.socials'], { y: 30, opacity: 0, duration: 1, stagger: 0.1, clearProps: 'transform' }, '-=0.9')
    // clearProps: al terminar quita el transform en línea para que los :hover de CSS sigan funcionando
    .from('.nav__inner > *', { y: -20, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform' }, '<');
}

function initLoader() {
  const loader = $('#loader');
  let visto = false;
  try { visto = sessionStorage.getItem('portfolio:loader') === '1'; } catch (e) {}

  // Sin animaciones, sin GSAP o si ya lo viste en esta sesión: salteamos la carga
  if (reduceMotion || !hasGsap || visto) {
    loader.classList.add('is-done');
    introHero();
    return;
  }
  try { sessionStorage.setItem('portfolio:loader', '1'); } catch (e) {}
  document.body.classList.add('is-loading');

  const contador = { valor: 0 };
  const tl = gsap.timeline();
  tl.from('.loader__name span', { yPercent: 120, duration: 0.9, ease: 'expo.out', stagger: 0.06 })
    .to(contador, {
      valor: 100, duration: 1.1, ease: 'power2.inOut',
      onUpdate: () => { $('#loader-count').textContent = Math.round(contador.valor); },
    }, 0)
    .to('.loader__name span', { yPercent: -120, duration: 0.6, ease: 'expo.in', stagger: 0.03 }, '+=0.1')
    .to(loader, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.2')
    .add(() => {
      loader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      introHero();
    }, '-=0.45');
}

/* =========================================================
   4. EFECTO MÁQUINA DE ESCRIBIR
   ========================================================= */
function initTypewriter() {
  const frases = ['Desarrollador Full Stack Junior', 'Creador de experiencias web', 'Trabajo remoto para todo el mundo'];
  const el = $('#typed');
  if (reduceMotion) { el.textContent = frases[0]; return; }

  let frase = 0, letra = 0, borrando = false;
  const escribir = () => {
    const actual = frases[frase];
    letra += borrando ? -1 : 1;
    el.textContent = actual.slice(0, letra);

    let espera = borrando ? 35 : 70 + Math.random() * 60; // tipeo con ritmo "humano"
    if (!borrando && letra === actual.length) { espera = 1800; borrando = true; }   // pausa al terminar la frase
    else if (borrando && letra === 0) { borrando = false; frase = (frase + 1) % frases.length; espera = 400; }
    setTimeout(escribir, espera);
  };
  setTimeout(escribir, 1200);
}

/* =========================================================
   5. PARTÍCULAS EN CANVAS que reaccionan al mouse
   ========================================================= */
function initParticulas() {
  const canvas = $('#particles');
  const ctx = canvas.getContext('2d');
  const mouse = { x: -9999, y: -9999 };
  let particulas = [];
  let ancho, alto, animando = false, rafId;

  const color = () => getComputedStyle(document.documentElement).getPropertyValue('--particle').trim();

  function redimensionar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ancho = canvas.clientWidth;
    alto = canvas.clientHeight;
    canvas.width = ancho * dpr;
    canvas.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Cantidad proporcional al área (menos en celular = mejor rendimiento)
    const cantidad = Math.min(Math.floor((ancho * alto) / 14000), 90);
    particulas = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  }

  function dibujar() {
    const rgb = color();
    ctx.clearRect(0, 0, ancho, alto);
    for (let i = 0; i < particulas.length; i++) {
      const p = particulas[i];
      // El mouse empuja suavemente a las partículas cercanas
      const dxm = p.x - mouse.x, dym = p.y - mouse.y;
      const distMouse = Math.hypot(dxm, dym);
      if (distMouse < 130) {
        const fuerza = (130 - distMouse) / 130;
        p.x += (dxm / distMouse) * fuerza * 2.2;
        p.y += (dym / distMouse) * fuerza * 2.2;
      }
      p.x += p.vx;
      p.y += p.vy;
      // Rebotan en los bordes
      if (p.x < 0 || p.x > ancho) p.vx *= -1;
      if (p.y < 0 || p.y > alto) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, .7)`;
      ctx.fill();

      // Líneas entre partículas cercanas (más transparentes cuanto más lejos)
      for (let j = i + 1; j < particulas.length; j++) {
        const q = particulas[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / 120) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      // Y también hacia el mouse
      if (distMouse < 180) {
        ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - distMouse / 180) * 0.45})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }

  function loop() {
    dibujar();
    rafId = requestAnimationFrame(loop);
  }
  const arrancar = () => { if (!animando && !reduceMotion) { animando = true; loop(); } };
  const parar = () => { animando = false; cancelAnimationFrame(rafId); };

  redimensionar();
  dibujar(); // con movimiento reducido queda un dibujo estático

  // Solo animamos cuando el hero se ve en pantalla (ahorra batería)
  new IntersectionObserver(([e]) => (e.isIntersecting ? arrancar() : parar())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : arrancar()));

  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { redimensionar(); dibujar(); }, 200); });
  const hero = $('.hero');
  hero.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
}

/* =========================================================
   6. CURSOR PERSONALIZADO (solo con mouse)
   ========================================================= */
function initCursor() {
  if (!finePointer || reduceMotion) return;
  document.documentElement.classList.add('has-cursor');
  const cursor = $('.cursor');
  const dot = $('.cursor__dot');
  const ring = $('.cursor__ring');
  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const anillo = { ...pos };

  window.addEventListener('pointermove', (e) => {
    pos.x = e.clientX;
    pos.y = e.clientY;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    cursor.classList.remove('is-hidden');
  });
  // El anillo "persigue" al punto con retraso (interpolación lineal = lerp)
  const seguir = () => {
    anillo.x += (pos.x - anillo.x) * 0.18;
    anillo.y += (pos.y - anillo.y) * 0.18;
    ring.style.transform = `translate(${anillo.x}px, ${anillo.y}px)`;
    requestAnimationFrame(seguir);
  };
  seguir();

  const interactivos = 'a, button, input, textarea, label, .project__media';
  document.addEventListener('pointerover', (e) => cursor.classList.toggle('is-hover', !!e.target.closest(interactivos)));
  document.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  document.addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));
}

/* =========================================================
   7. NAVEGACIÓN: indicador de sección activa, ocultar al bajar, menú móvil
   ========================================================= */
function initNav() {
  const nav = $('#nav');
  const indicador = $('#nav-indicator');
  const links = $$('.nav__links a');
  const burger = $('#burger');
  const menu = $('#mobile-menu');
  let ultimoY = 0;

  // Mueve la "pastilla" debajo del link activo usando transform (translateX + scaleX)
  const moverIndicador = (link) => {
    if (!link) { indicador.style.opacity = 0; return; }
    const caja = link.parentElement.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    indicador.style.opacity = 1;
    indicador.style.transform = `translateX(${r.left - caja.left}px) scaleX(${r.width / 100})`;
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activo = links.find((l) => l.getAttribute('href') === `#${entry.target.id}`);
      links.forEach((l) => {
        l.classList.toggle('is-active', l === activo);
        if (l === activo) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
      moverIndicador(activo);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => observer.observe(s));
  window.addEventListener('resize', () => moverIndicador($('.nav__links a.is-active')));

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('is-hidden', y > ultimoY && y > 400 && !menu.classList.contains('is-open'));
    ultimoY = y;
  }, { passive: true });

  // Menú móvil
  const abrir = (si) => {
    burger.setAttribute('aria-expanded', String(si));
    burger.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
    if (si) menu.hidden = false;
    requestAnimationFrame(() => menu.classList.toggle('is-open', si));
    document.body.style.overflow = si ? 'hidden' : '';
    if (!si) setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 700);
  };
  burger.addEventListener('click', () => abrir(!menu.classList.contains('is-open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => abrir(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { abrir(false); burger.focus(); } });
}

/* =========================================================
   8. ANIMACIONES CON SCROLL
   ========================================================= */
function initScroll() {
  // --- Texto "Sobre mí": dividimos en palabras para iluminarlas una a una ---
  const texto = $('#about-text');
  texto.innerHTML = texto.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');

  const revelables = $$('[data-reveal]');
  if (!hasGsap || reduceMotion) {
    revelables.forEach((el) => (el.style.opacity = 1));
    document.documentElement.classList.add('reduced');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // scrub: true ata la animación a la barra de scroll (avanza y retrocede con ella)
  gsap.to('#about-text .w', {
    opacity: 1, ease: 'none', stagger: 0.05,
    scrollTrigger: { trigger: texto, start: 'top 80%', end: 'bottom 45%', scrub: true },
  });

  // --- Revelado general con IntersectionObserver: fade + slide + blur ---
  const io = new IntersectionObserver((entries) => {
    const visibles = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    if (!visibles.length) return;
    gsap.fromTo(visibles,
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      // clearProps: al terminar borra los estilos en línea, así el tilt de CSS vuelve a funcionar
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out', stagger: 0.1, clearProps: 'transform,filter' });
    visibles.forEach((el) => io.unobserve(el));
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revelables.forEach((el) => io.observe(el));

  // --- El hero se aleja un poco al bajar ---
  gsap.to('.hero__content', {
    yPercent: 18, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}

/* Contadores del bento */
function initContadores() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const fin = Number(el.dataset.count);
    const sufijo = el.dataset.suffix || '';
    io.unobserve(el);
    if (reduceMotion) { el.textContent = fin + sufijo; return; }
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / 1400, 1);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - t, 3))) + sufijo;
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => io.observe(el));
}

/* Marquee: duplicamos el contenido para que el bucle no tenga cortes */
function initMarquee() {
  if (reduceMotion) return;
  ['#marquee', '#marquee-2'].forEach((sel) => {
    const track = $(sel);
    track.innerHTML += track.innerHTML;
  });
}

/* =========================================================
   9. MICROINTERACCIONES: tilt 3D y botones magnéticos
   ========================================================= */
function initMicro() {
  if (!finePointer || reduceMotion) return;
  // Delegación: funciona también para las tarjetas de proyectos creadas por JS
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.tilt');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const max = card.classList.contains('project') ? 4 : 8; // las tarjetas grandes giran menos
    card.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
    card.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
    card.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
  });
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.tilt');
    if (card && !card.contains(e.relatedTarget)) { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); }
  });

  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * 0.3}px`);
      btn.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.4}px`);
    });
    btn.addEventListener('pointerleave', () => { btn.style.setProperty('--mx', '0px'); btn.style.setProperty('--my', '0px'); });
  });
}

/* =========================================================
   10. CONTACTO: copiar email y formulario
   ========================================================= */
let timerToast;
function toast(texto) {
  const el = $('#toast');
  el.textContent = texto;
  el.classList.add('is-visible');
  clearTimeout(timerToast);
  timerToast = setTimeout(() => el.classList.remove('is-visible'), 2400);
}

function initContacto() {
  const btn = $('#copy-email');
  btn.addEventListener('click', async () => {
    try {
      // API moderna del portapapeles (necesita https o localhost)
      await navigator.clipboard.writeText(PERFIL.email);
    } catch (e) {
      // Alternativa para navegadores viejos
      const aux = document.createElement('textarea');
      aux.value = PERFIL.email;
      document.body.appendChild(aux);
      aux.select();
      document.execCommand('copy');
      aux.remove();
    }
    btn.classList.add('is-copied');
    toast('¡Email copiado al portapapeles! ✉️');
    setTimeout(() => btn.classList.remove('is-copied'), 2000);
  });

  const form = $('#contact-form');
  const estado = $('#form-status');
  const enviar = $('button[type="submit"]', form);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Validación simple: marcamos los campos inválidos
    let primero = null;
    $$('input[required], textarea[required]', form).forEach((c) => {
      const ok = c.checkValidity();
      c.closest('.field').classList.toggle('is-invalid', !ok);
      if (!ok && !primero) primero = c;
    });
    if (primero) {
      estado.className = 'form__status error';
      estado.textContent = 'Revisá los campos marcados: todos son obligatorios y el email tiene que ser válido.';
      primero.focus();
      return;
    }

    const datos = new FormData(form);

    // Sin ID de Formspree: abrimos el programa de email con el mensaje ya escrito
    if (!PERFIL.formspreeId) {
      const asunto = encodeURIComponent(`Contacto desde el portfolio · ${datos.get('nombre')}`);
      const cuerpo = encodeURIComponent(`${datos.get('mensaje')}\n\n${datos.get('nombre')} · ${datos.get('email')}`);
      window.location.href = `mailto:${PERFIL.email}?subject=${asunto}&body=${cuerpo}`;
      estado.className = 'form__status';
      estado.textContent = 'Abrimos tu programa de email para que envíes el mensaje.';
      return;
    }

    enviar.classList.add('is-sending');
    enviar.disabled = true;
    try {
      const resp = await fetch(`https://formspree.io/f/${PERFIL.formspreeId}`, {
        method: 'POST',
        body: datos,
        headers: { Accept: 'application/json' },
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      form.reset();
      estado.className = 'form__status ok';
      estado.textContent = '¡Mensaje enviado! Te respondo a la brevedad.';
      toast('¡Gracias por escribirme! 🙌');
    } catch (err) {
      estado.className = 'form__status error';
      estado.textContent = `No se pudo enviar. Escribime directamente a ${PERFIL.email}.`;
    } finally {
      enviar.classList.remove('is-sending');
      enviar.disabled = false;
    }
  });
  form.addEventListener('input', (e) => e.target.closest('.field')?.classList.remove('is-invalid'));
}

/* =========================================================
   11. TEMA Y VOLVER ARRIBA
   ========================================================= */
function initTema() {
  const btn = $('#theme-toggle');
  const root = document.documentElement;
  const label = () => btn.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  label();
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio:tema', root.dataset.theme); } catch (e) {}
    label();
  });
  $('#back-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    $('.nav__logo').focus({ preventScroll: true });
  });
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', () => {
  aplicarConfig();
  renderProyectos();
  initMarquee();
  initTema();
  initNav();
  initTypewriter();
  initParticulas();
  initCursor();
  initScroll();
  initContadores();
  initMicro();
  initContacto();
  initLoader();
});
