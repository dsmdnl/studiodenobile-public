/**
 * Studio De Nobile – Thomas
 * script.js – Navigazione, animazioni scroll, carousel recensioni
 */

'use strict';

/* ─── UTILITÀ ─────────────────────────────────────────────── */

/** Restituisce il valore di un CSS custom property numerica */
function getCSSVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}


/* ─── NAVIGAZIONE: sticky + trasparente su hero ───────────── */
(function initNav() {
  const header   = document.getElementById('nav-header');
  const hamburger = document.getElementById('hamburger');
  const drawer   = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

  if (!header) return;

  /* Scroll: aggiunge classe .scrolled quando non più in cima */
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // stato iniziale

  /* Hamburger toggle */
  function closeDrawer() {
    hamburger.classList.remove('open');
    drawer.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openDrawer() {
    hamburger.classList.add('open');
    drawer.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // blocca scroll body
  }

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.contains('open');
    isOpen ? closeDrawer() : openDrawer();
  });

  /* Chiudi drawer su click link */
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  /* Chiudi drawer con Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* Click fuori dal drawer */
  document.addEventListener('click', e => {
    if (
      drawer.classList.contains('open') &&
      !drawer.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeDrawer();
    }
  });

  /* Active nav link basato sulla sezione visibile */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
})();


/* ─── SCROLL REVEAL ───────────────────────────────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // anima una sola volta
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  elements.forEach((el, index) => {
    // Stagger automatico per elementi fratelli vicini
    const parent = el.parentElement;
    const siblings = parent ? [...parent.querySelectorAll(':scope > .reveal')] : [];
    const siblingIndex = siblings.indexOf(el);
    if (siblingIndex > 0) {
      el.style.transitionDelay = `${siblingIndex * 0.08}s`;
    }
    revealObserver.observe(el);
  });
})();


/* ─── CAROUSEL RECENSIONI ─────────────────────────────────── */
(function initCarousel() {
  const track         = document.getElementById('carousel-track');
  const btnPrev       = document.getElementById('carousel-prev');
  const btnNext       = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');

  if (!track) return;

  const cards = [...track.querySelectorAll('.review-card')];
  if (!cards.length) return;

  let currentIndex  = 0;
  let totalPages    = 1;
  let cardWidth     = 0;   /* larghezza effettiva singola card + gap */
  let autoplayTimer = null;
  const GAP         = 24;  /* px, corrisponde al gap: 1.5rem in CSS */

  /* ── Misura la card DOPO che il layout è pronto ────────── */
  function measure() {
    const rect = cards[0].getBoundingClientRect();
    return rect.width > 0 ? rect.width + GAP : 0;
  }

  /* ── Quante card sono visibili nel contenitore? ─────────── */
  function getVisible() {
    const containerW = track.parentElement.getBoundingClientRect().width;
    if (!cardWidth || !containerW) return 1;
    return Math.max(1, Math.round(containerW / cardWidth));
  }

  /* ── Ricrea i dot al cambio di layout ────────────────────── */
  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
      dot.setAttribute('aria-label', `Recensione ${i + 1}`);
      dot.addEventListener('click', () => { goTo(i); resetAutoplay(); });
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    dotsContainer.querySelectorAll('.carousel-dot').forEach((d, i) =>
      d.classList.toggle('active', i === currentIndex)
    );
  }

  /* ── Sposta il track ─────────────────────────────────────── */
  function goTo(index, animate = true) {
    currentIndex = Math.max(0, Math.min(index, totalPages - 1));
    if (!animate) track.style.transition = 'none';
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    if (!animate) requestAnimationFrame(() => { track.style.transition = ''; });
    updateDots();
    if (btnPrev) btnPrev.disabled = currentIndex === 0;
    if (btnNext) btnNext.disabled = currentIndex >= totalPages - 1;
  }

  /* ── Ricalcola dimensioni (su load e resize) ─────────────── */
  function recalc() {
    const w = measure();
    if (w <= 0) {
      // Layout non ancora pronto: riprova al prossimo frame
      requestAnimationFrame(recalc);
      return;
    }
    cardWidth  = w;
    const vis  = getVisible();
    totalPages = Math.max(1, cards.length - vis + 1);
    if (currentIndex >= totalPages) currentIndex = totalPages - 1;
    buildDots();
    goTo(currentIndex, false);
  }

  /* ── Pulsanti freccia ────────────────────────────────────── */
  if (btnPrev) btnPrev.addEventListener('click', () => { goTo(currentIndex - 1); resetAutoplay(); });
  if (btnNext) btnNext.addEventListener('click', () => { goTo(currentIndex + 1); resetAutoplay(); });

  /* ── Autoplay (avanza di 1, poi torna all'inizio) ────────── */
  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      goTo(currentIndex + 1 >= totalPages ? 0 : currentIndex + 1);
    }, 5500);
  }
  function resetAutoplay() { clearInterval(autoplayTimer); startAutoplay(); }

  /* Pausa su hover/focus */
  const carouselEl = document.getElementById('carousel');
  if (carouselEl) {
    carouselEl.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
    carouselEl.addEventListener('mouseleave', startAutoplay);
    carouselEl.addEventListener('focusin',    () => clearInterval(autoplayTimer));
    carouselEl.addEventListener('focusout',   startAutoplay);
  }

  /* ── Swipe touch ─────────────────────────────────────────── */
  let touchStartX = 0, touchDeltaX = 0, dragging = false;

  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    touchDeltaX = 0;
    dragging    = false;
    clearInterval(autoplayTimer);
  }, { passive: true });

  track.addEventListener('touchmove', e => {
    touchDeltaX = e.touches[0].clientX - touchStartX;
    dragging    = Math.abs(touchDeltaX) > 8;
  }, { passive: true });

  track.addEventListener('touchend', () => {
    if (dragging) {
      if (touchDeltaX < -50) goTo(currentIndex + 1);
      else if (touchDeltaX > 50) goTo(currentIndex - 1);
    }
    resetAutoplay();
  });

  /* ── Frecce da tastiera (solo se il carousel è in viewport) ─ */
  document.addEventListener('keydown', e => {
    if (!carouselEl) return;
    const r = carouselEl.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    if (e.key === 'ArrowLeft')  { goTo(currentIndex - 1); resetAutoplay(); }
    if (e.key === 'ArrowRight') { goTo(currentIndex + 1); resetAutoplay(); }
  });

  /* ── Resize ──────────────────────────────────────────────── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(recalc, 200);
  });

  /* ── Init: aspetta che il layout sia stabile ─────────────── */
  // Usa requestAnimationFrame per assicurare dimensioni corrette
  requestAnimationFrame(() => requestAnimationFrame(recalc));
  startAutoplay();
})();


/* ─── ANNO NEL FOOTER ─────────────────────────────────────── */
(function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ─── SMOOTH SCROLL per link interni ─────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ─── COUNTER ANIMATO ────────────────────────────────────── */
/* Rimosso: le metriche hero sono ora badge qualitativi senza numeri */


/* ─── LIGHTBOX GALLERY ────────────────────────────────────── */
(function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!galleryItems.length) return;

  // Crea overlay lightbox
  const overlay = document.createElement('div');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Visualizzatore immagini');
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: rgba(0,0,0,.92);
    display: flex; align-items: center; justify-content: center;
    padding: 2rem;
    opacity: 0; pointer-events: none;
    transition: opacity 0.3s ease;
    cursor: zoom-out;
  `;

  const img = document.createElement('img');
  img.style.cssText = `
    max-width: 90vw; max-height: 85vh;
    border-radius: 12px;
    object-fit: contain;
    transform: scale(0.96);
    transition: transform 0.3s ease;
    cursor: default;
  `;
  img.addEventListener('click', e => e.stopPropagation());

  const caption = document.createElement('p');
  caption.style.cssText = `
    position: absolute; bottom: 2rem; left: 50%;
    transform: translateX(-50%);
    color: rgba(255,255,255,.75);
    font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase;
    white-space: nowrap;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.setAttribute('aria-label', 'Chiudi');
  closeBtn.innerHTML = '&times;';
  closeBtn.style.cssText = `
    position: absolute; top: 1.5rem; right: 1.5rem;
    width: 44px; height: 44px;
    background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.2);
    color: #fff; font-size: 1.5rem; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: background 0.2s;
  `;
  closeBtn.addEventListener('mouseenter', () => closeBtn.style.background = 'rgba(255,255,255,.25)');
  closeBtn.addEventListener('mouseleave', () => closeBtn.style.background = 'rgba(255,255,255,.12)');

  overlay.appendChild(img);
  overlay.appendChild(caption);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  function openLightbox(src, alt, captionText) {
    img.src = src;
    img.alt = alt;
    caption.textContent = captionText;
    overlay.style.pointerEvents = 'all';
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      img.style.transform = 'scale(1)';
    });
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.style.opacity = '0';
    img.style.transform = 'scale(0.96)';
    setTimeout(() => {
      overlay.style.pointerEvents = 'none';
      img.src = '';
    }, 300);
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', closeLightbox);
  closeBtn.addEventListener('click', e => { e.stopPropagation(); closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.style.pointerEvents === 'all') closeLightbox();
  });

  galleryItems.forEach(item => {
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => {
      const galleryImg = item.querySelector('.gallery-img');
      const galleryCaption = item.querySelector('.gallery-caption');
      if (galleryImg) {
        openLightbox(
          galleryImg.src,
          galleryImg.alt,
          galleryCaption ? galleryCaption.textContent : ''
        );
      }
    });
  });
})();


/* ─── NAVBAR active link style ────────────────────────────── */
(function addNavLinkStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active {
      color: var(--color-primary) !important;
      font-weight: 500;
    }
    .nav-header:not(.scrolled) .nav-link.active {
      color: #fff !important;
      background: rgba(255,255,255,.15);
      border-radius: 6px;
    }
  `;
  document.head.appendChild(style);
})();
