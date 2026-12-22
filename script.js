/* ==========================================================================
   Studio Dentistico Dott. Thomas de Nobile
   ========================================================================== */

/* --------------------------------------------------------------------------
   Recensioni Google
   ANTEPRIMA: testi, voto e numero di recensioni sono di esempio.
   Prima della pubblicazione sostituirli con le recensioni reali (o collegare
   un widget come Trustindex / Elfsight) e impostare demo: false.
   -------------------------------------------------------------------------- */
const REVIEWS = {
  demo: true,
  rating: 5.0,
  total: 48,
  // Link alla scheda Google dello studio e alla pagina "scrivi una recensione"
  // (sostituire con https://search.google.com/local/writereview?placeid=<PLACE_ID>).
  url: 'https://www.google.com/maps/search/?api=1&query=Studio+Dentistico+Thomas+de+Nobile+Ortona',
  writeUrl: 'https://www.google.com/maps/search/?api=1&query=Studio+Dentistico+Thomas+de+Nobile+Ortona',
  items: [
    { name: 'Marco R.', date: '2 settimane fa', rating: 5, text: 'Professionalità e gentilezza fin dal primo contatto. Mi hanno spiegato ogni passaggio del trattamento e rispettato tempi e preventivo. Studio modernissimo.' },
    { name: 'Laura F.', date: '1 mese fa', rating: 5, text: 'Ho portato mio figlio per la prima visita: la sala dedicata ai bambini è bellissima e tutto il team è stato dolcissimo con lui. Ora non vede l’ora di tornare!' },
    { name: 'Stefania M.', date: '1 mese fa', rating: 5, text: 'Avevo molta paura del dentista. Qui ho trovato pazienza, ascolto e mani leggere. Finalmente faccio i controlli con serenità.' },
    { name: 'Giovanni P.', date: '2 mesi fa', rating: 5, text: 'Ho fatto un impianto con il Dott. de Nobile. Pianificazione precisa con la TAC in studio, intervento veloce e nessun dolore. Consigliatissimo.' },
    { name: 'Anna C.', date: '3 mesi fa', rating: 5, text: 'Ambiente pulitissimo e tecnologico, personale cordiale e sempre disponibile. L’impronta con lo scanner è stata una piacevole sorpresa: niente pasta!' },
    { name: 'Roberto B.', date: '4 mesi fa', rating: 5, text: 'Prima visita molto accurata: radiografia, foto e un piano di trattamento chiaro con tutte le opzioni. Mi sono sentito seguito, non venduto.' },
  ],
};

(() => {
  'use strict';

  const root = document.documentElement;
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const motion = hasGsap && !reduceMotion && !root.classList.contains('no-motion');
  root.classList.add('motion-ok');
  if (!motion) root.classList.add('no-motion');

  let lenis = null;

  /* ---------------- Anno nel footer ---------------- */
  qsa('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------------- Header & barra azioni ---------------- */
  const header = qs('[data-header]');
  const actionBar = qs('[data-action-bar]');
  let lastY = window.scrollY;

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    if (actionBar) actionBar.classList.toggle('is-visible', y > window.innerHeight * 0.6);
    // Piccoli movimenti (tipici dello scroll col dito) non cambiano lo stato
    const delta = y - lastY;
    if (Math.abs(delta) < 10) return;
    // Su mobile l'header resta sempre visibile; su desktop si nasconde scorrendo verso il basso
    const hide = window.innerWidth > 760 && !header.classList.contains('menu-open') && y > 500 && delta > 0;
    header.classList.toggle('is-hidden', hide);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Menu mobile ---------------- */
  const menuToggle = qs('[data-menu-toggle]');
  const menu = qs('[data-menu]');
  let menuTimer;

  function setMenu(open) {
    clearTimeout(menuTimer);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    header.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      lenis?.stop();
    } else {
      menu.classList.remove('is-open');
      menuTimer = setTimeout(() => (menu.hidden = true), 700);
      lenis?.start();
    }
  }
  menuToggle?.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  qsa('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1180 && header.classList.contains('menu-open')) setMenu(false);
  });

  /* ---------------- Prenotazione ---------------- */
  const booking = qs('[data-booking]');
  if (booking && typeof booking.showModal === 'function') {
    qsa('[data-book]').forEach((btn) =>
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (header.classList.contains('menu-open')) setMenu(false);
        booking.showModal();
        lenis?.stop();
      })
    );
    qs('[data-booking-close]', booking).addEventListener('click', () => booking.close());
    booking.addEventListener('click', (e) => {
      if (e.target === booking) booking.close();
    });
    booking.addEventListener('close', () => lenis?.start());
  }

  /* ---------------- Hotspot foto di gruppo ---------------- */
  const hotspots = qsa('[data-hotspot]');
  hotspots.forEach((h) =>
    h.addEventListener('click', (e) => {
      e.stopPropagation();
      const active = h.classList.contains('is-active');
      hotspots.forEach((o) => o.classList.remove('is-active'));
      if (!active) h.classList.add('is-active');
    })
  );
  document.addEventListener('click', () => hotspots.forEach((o) => o.classList.remove('is-active')));

  /* ---------------- Widget recensioni ---------------- */
  renderReviews();

  function renderReviews() {
    const widget = qs('[data-reviews]');
    const trackWrap = qs('[data-reviews-track]');
    if (!widget || !trackWrap) return;

    const gLogo = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg>`;
    const stars = (n) => `<span class="g-stars" aria-label="${n} stelle su 5">${'★'.repeat(Math.round(n))}</span>`;
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const palette = ['#0f526d', '#5b7f8c', '#7a6a58', '#3f6b5a', '#6d5a7a', '#8a5a4a'];
    const rating = REVIEWS.rating.toFixed(1).replace('.', ',');

    widget.innerHTML = `
      <div class="g-summary">
        ${gLogo}
        <div class="g-label">Recensioni Google<small>Studio Dentistico Dott. Thomas de Nobile</small></div>
        <div class="g-score">
          <strong>${rating}</strong>
          <div>${stars(REVIEWS.rating)}<span class="g-count">Basato su ${REVIEWS.total} recensioni</span></div>
        </div>
      </div>
      <div class="g-actions">
        <a class="btn btn-outline" href="${REVIEWS.url}" target="_blank" rel="noopener">Leggi su Google</a>
        <a class="btn btn-solid" href="${REVIEWS.writeUrl}" target="_blank" rel="noopener">Lascia una recensione</a>
      </div>
      ${REVIEWS.demo ? '<p class="g-demo">Anteprima del widget: recensioni di esempio, da sostituire con quelle reali prima della pubblicazione.</p>' : ''}`;

    const card = (r, i) => `
      <article class="g-card">
        <div class="g-card-head">
          <span class="g-avatar" style="background:${palette[i % palette.length]}">${esc(r.name.charAt(0))}</span>
          <div><div class="g-card-name">${esc(r.name)}</div><div class="g-card-date">${esc(r.date)}</div></div>
          ${gLogo}
        </div>
        ${stars(r.rating)}
        <p>${esc(r.text)}</p>
      </article>`;
    const cards = REVIEWS.items.map(card).join('');
    // Seconda copia per lo scorrimento continuo
    trackWrap.innerHTML = `<div class="g-track">${cards}<div style="display:contents" aria-hidden="true">${cards}</div></div>`;
  }

  /* ---------------- Voce di menu attiva ---------------- */
  const navLinks = qsa('.main-nav a[href^="#"]');
  const tocLinks = qsa('.svc-toc a');
  [...navLinks, ...tocLinks].length && observeSections([...navLinks, ...tocLinks]);

  function observeSections(links) {
    const map = new Map();
    links.forEach((a) => {
      const target = qs(a.getAttribute('href'));
      if (target) map.set(target, a);
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.remove('is-active'));
          map.get(entry.target)?.classList.add('is-active');
        }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    map.forEach((_, section) => io.observe(section));
  }

  if (!motion) return;

  /* ==========================================================================
     Animazioni (GSAP + ScrollTrigger + Lenis)
     ========================================================================== */
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  // Su mobile la barra dell'indirizzo che compare/scompare non deve ricalcolare le animazioni
  ScrollTrigger.config({ ignoreMobileResize: true });

  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Link interni con scorrimento morbido
  qsa('a[href^="#"]:not([data-book])').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id.length > 1 && qs(id);
      if (!target || !lenis) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.4 });
    })
  );

  const isMobile = () => window.innerWidth <= 760;

  /* ---------------- Hero (homepage) ---------------- */
  const hero = qs('[data-hero]');
  const intro = gsap.timeline({ paused: true });

  if (hero) {
    const visual = qs('[data-hero-visual]', hero);
    const img = qs('[data-hero-img]', hero);
    const copy = qs('[data-hero-copy]', hero);
    const logo = qs('[data-hero-logo]', hero);
    const RATIO = 29.9 / 42.2; // proporzioni del simbolo del logo

    // Posizione e misura del "dente" che fa da finestra sulla foto
    const box = () => {
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      let H, L, T;
      if (!isMobile()) {
        H = Math.min(h * 0.68, (w * 0.36) / RATIO);
        L = w * 0.93 - H * RATIO;
        T = (h - H) / 2 + 30;
      } else {
        T = copy.offsetTop + copy.offsetHeight + 28;
        H = Math.max(140, h - T - 28);
        L = (w - H * RATIO) / 2;
      }
      return { w, h, L, T, W: H * RATIO, H };
    };
    // Punto della foto da inquadrare nel simbolo (frazioni di larghezza/altezza, da data-focal)
    const [fx, fy] = (img.dataset.focal || '0.5 0.5').split(' ').map(Number);
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    // Tre forme con gli stessi 5 punti: chiusa (ingresso), simbolo, schermo intero
    const shapes = () => {
      const { w, h, L, T, W, H } = box();
      const b = T + H;
      // Posizione del punto focale con object-fit: cover, e spostamento per centrarlo nel simbolo
      const nw = img.naturalWidth || 3;
      const nh = img.naturalHeight || 2;
      const s = Math.max(w / nw, h / nh);
      const px = (w - nw * s) / 2 + fx * nw * s;
      const py = (h - nh * s) / 2 + fy * nh * s;
      return {
        collapsed: [[L, b], [L + W, b], [L + W, b], [L + W / 2, b], [L, b]],
        start: [[L, T], [L + W, T], [L + W, b], [L + W / 2, T + H / 2], [L, b]],
        end: [[0, 0], [w, 0], [w, h], [w / 2, h], [0, h]],
        L, T, W, H,
        px,
        py,
        // Limitato in modo che la foto copra sempre tutta la forma visibile
        dx: clamp(L + W / 2 - px, L + W - w, L),
        dy: clamp(T + H / 2 - py, b - h, T),
      };
    };
    const lerp = (a, b, t) => a.map(([x, y], i) => [x + (b[i][0] - x) * t, y + (b[i][1] - y) * t]);
    const state = { intro: 0, open: 0, zoom: 1 };
    let cached = shapes();
    const draw = () => {
      const pts = lerp(lerp(cached.collapsed, cached.start, state.intro), cached.end, state.open);
      visual.style.clipPath = `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;
      const k = 1 - state.open;
      img.style.transformOrigin = `${cached.px}px ${cached.py}px`;
      // Il logo resta esattamente sulla forma iniziale del simbolo
      if (logo) Object.assign(logo.style, { left: `${cached.L - 1}px`, top: `${cached.T - 1}px`, width: `${cached.W + 2}px`, height: `${cached.H + 2}px` });
      img.style.transform = `translate(${cached.dx * k}px, ${cached.dy * k}px) scale(${1 + (0.18 + 0.27 * state.zoom) * k})`;
    };
    ScrollTrigger.addEventListener('refreshInit', () => (cached = shapes()));
    ScrollTrigger.addEventListener('refresh', draw);
    if (!img.complete) img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    draw();

    // Scroll: il simbolo si apre fino a riempire lo schermo
    gsap
      .timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: '+=150%', pin: true, scrub: 1 },
      })
      // Prima il logo sfuma nella foto, poi il simbolo si apre
      .to(logo, { opacity: 0, ease: 'none', duration: 0.3 }, 0)
      .fromTo(state, { open: 0 }, { open: 1, ease: 'power2.inOut', duration: 1, onUpdate: draw }, 0.2)
      .to(copy, { y: -140, opacity: 0, ease: 'power1.in', duration: 0.45 }, 0)
      .to('[data-hero-scroll]', { opacity: 0, duration: 0.15 }, 0)
      .to('.hero-visual-shade', { opacity: 1, duration: 0.35 }, 0.75)
      .fromTo('[data-hero-caption]', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35 }, 0.85);

    // Ingresso: il simbolo "sale" dal basso
    intro
      .fromTo(state, { intro: 0 }, { intro: 1, duration: 1.5, ease: 'expo.inOut', onUpdate: draw }, 0)
      .fromTo(state, { zoom: 1 }, { zoom: 0, duration: 2, ease: 'expo.out', onUpdate: draw }, 0.2);
  }

  // Titolo e testi della hero (homepage e pagine servizio)
  intro
    .to('[data-hero-line]', { y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.1 }, hero ? 0.5 : 0)
    .to('[data-hero-in]', { opacity: 1, duration: 1.1, ease: 'power2.out', stagger: 0.08 }, hero ? 0.9 : 0.3);

  /* ---------------- Preloader ---------------- */
  const pre = qs('[data-preloader]');
  let seen = false;
  try {
    seen = sessionStorage.getItem('dn-intro') === '1';
    sessionStorage.setItem('dn-intro', '1');
  } catch (e) { /* storage non disponibile */ }

  if (pre && !seen && !location.hash) {
    lenis?.stop();
    gsap
      .timeline({ onComplete: () => lenis?.start() })
      .fromTo('.pl-a', { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: 'expo.out' })
      .fromTo('.pl-b', { x: 14, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: 'expo.out' }, '<')
      .to('.preloader-name', { opacity: 1, duration: 0.6 }, '-=0.6')
      .to(pre, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '+=0.3')
      .add(() => intro.play(), '-=0.55')
      .set(pre, { display: 'none' });
  } else {
    if (pre) gsap.to(pre, { opacity: 0, duration: 0.4, onComplete: () => (pre.style.display = 'none') });
    intro.play();
  }

  /* ---------------- Manifesto: le parole si accendono ---------------- */
  qsa('[data-words]').forEach((el) => {
    const words = splitWords(el);
    gsap.fromTo(
      words,
      { opacity: 0.16 },
      { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } }
    );
  });

  function splitWords(el) {
    const out = [];
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(' ');
            const span = document.createElement('span');
            span.className = 'w';
            span.textContent = part;
            frag.append(span);
            out.push(span);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(el);
    return out;
  }

  /* ---------------- Comparsa elementi ---------------- */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });

  /* ---------------- Parallasse immagini ---------------- */
  qsa('[data-parallax]').forEach((img) =>
    gsap.fromTo(
      img,
      { yPercent: -13 },
      { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }
    )
  );

  /* ---------------- Servizi: immagine che segue il cursore ---------------- */
  const cursor = qs('[data-services-cursor]');
  const list = qs('[data-services]');
  if (cursor && list && window.matchMedia('(hover: hover) and (min-width: 900px)').matches) {
    const cursorImg = qs('img', cursor);
    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0.6 });
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.6, ease: 'power3' });
    const rTo = gsap.quickTo(cursor, 'rotation', { duration: 0.8, ease: 'power3' });
    let px = 0;

    list.addEventListener('mousemove', (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rTo(gsap.utils.clamp(-8, 8, (e.clientX - px) * 0.4));
      px = e.clientX;
    });
    qsa('a[data-service-img]', list).forEach((a) => {
      a.addEventListener('mouseenter', () => {
        cursorImg.src = a.dataset.serviceImg;
        cursor.classList.add('is-visible');
        gsap.to(cursor, { scale: 1, duration: 0.5, ease: 'expo.out' });
      });
    });
    list.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
      gsap.to(cursor, { scale: 0.6, duration: 0.4 });
    });
  }

  /* ---------------- Prima visita: linea di avanzamento ---------------- */
  const steps = qs('[data-steps]');
  if (steps) {
    gsap.to('[data-steps-progress]', {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: steps, start: 'top 60%', end: 'bottom 60%', scrub: true },
    });
    qsa('[data-step]', steps).forEach((step) =>
      ScrollTrigger.create({
        trigger: step,
        start: 'top 60%',
        onEnter: () => step.classList.add('is-active'),
        onLeaveBack: () => step.classList.remove('is-active'),
      })
    );
  }

  /* ---------------- Team: la foto di gruppo si apre ---------------- */
  const teamPhoto = qs('[data-team-photo]');
  if (teamPhoto) {
    const inner = qs('.team-photo-inner', teamPhoto);
    const reveal = { p: 0 };
    const drawInset = () => {
      const k = 1 - reveal.p;
      const r = (isMobile() ? 0 : 20) + 12 * k;
      inner.style.clipPath = `inset(${12 * k}% ${9 * k}% ${12 * k}% ${9 * k}% round ${r}px)`;
    };
    gsap
      .timeline({
        scrollTrigger: { trigger: teamPhoto, start: 'top 90%', end: 'center 55%', scrub: 1 },
      })
      .fromTo(reveal, { p: 0 }, { p: 1, ease: 'none', onUpdate: drawInset }, 0)
      .fromTo('[data-team-img]', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0);
    drawInset();

    gsap.from('[data-hotspot]', {
      opacity: 0,
      scale: 0.4,
      duration: 0.8,
      ease: 'back.out(2)',
      stagger: 0.1,
      scrollTrigger: { trigger: teamPhoto, start: 'center 60%' },
    });
  }

  /* ---------------- Lo studio: galleria orizzontale (desktop) ---------------- */
  const studio = qs('[data-studio]');
  if (studio) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', () => {
      studio.classList.add('is-pinned');
      const pin = qs('.studio-pin', studio);
      const track = qs('[data-studio-track]', studio);
      const items = qsa('.studio-item', track);
      const counter = qs('[data-studio-current]', studio);
      const last = items[items.length - 1];
      const distance = () =>
        Math.max(0, last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight) - track.clientWidth);

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(items.length, Math.round(self.progress * (items.length - 1)) + 1);
            counter.textContent = String(i).padStart(2, '0');
          },
        },
      });
      return () => studio.classList.remove('is-pinned');
    });
  }

  /* ---------------- Arrivo con #ancora da un'altra pagina ---------------- */
  const hashTarget = location.hash && qs(location.hash);
  if (hashTarget) {
    // Tolto l'#ancora dall'indirizzo, così un ricaricamento riparte dall'alto
    history.replaceState(null, '', location.pathname + location.search);
  }
  window.addEventListener('load', () => {
    // Il salto avviene dopo il ricalcolo di ScrollTrigger, che altrimenti ripristina la posizione precedente
    ScrollTrigger.addEventListener('refresh', function jump() {
      ScrollTrigger.removeEventListener('refresh', jump);
      requestAnimationFrame(() => {
        if (hashTarget && lenis) lenis.scrollTo(hashTarget, { immediate: true, force: true });
        else window.scrollTo(0, 0);
      });
    });
    ScrollTrigger.refresh();
  });
})();
