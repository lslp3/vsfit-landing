/* =========================================================
   VSFIT Personal — interações (JavaScript vanilla, sem dependências)
   - Injeta todos os links clicáveis a partir de CONFIG
   - Revela elementos com IntersectionObserver + stagger
   - Scroll suave para âncoras internas
   - Animação de altura nos <details> do FAQ
   ========================================================= */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Links via CONFIG (data-link) ---------- */
  function applyConfigLinks() {
    const links = document.querySelectorAll('[data-link]');

    links.forEach(function (el) {
      const key = el.getAttribute('data-link');
      const value = typeof CONFIG !== 'undefined' ? CONFIG[key] : undefined;

      if (!value) {
        console.warn('[VSFIT] Link não configurado: ' + key);
        return;
      }

      if (key === 'email' && value.indexOf('@') !== -1 && value.indexOf(':') === -1) {
        el.setAttribute('href', 'mailto:' + value);
      } else {
        el.setAttribute('href', value);
      }

      // Placeholders não devem navegar para uma URL inválida.
      if (typeof value === 'string' && value.indexOf('COLE_AQUI') !== -1) {
        el.setAttribute('href', '#comece');
        el.setAttribute('aria-disabled', 'true');
        el.title = 'Configure a URL real em config.js';
      }

      // Abrir links externos em nova aba com segurança.
      if (/^https?:\/\//i.test(el.getAttribute('href') || '')) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  /* ---------- 2. Revelação com stagger ---------- */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    // Aplica atraso progressivo dentro de cada grupo.
    document.querySelectorAll('.reveal-group').forEach(function (group) {
      group.querySelectorAll('.reveal').forEach(function (el, index) {
        el.style.setProperty('--reveal-delay', Math.min(index * 80, 400) + 'ms');
      });
    });

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 3. Scroll suave para âncoras ---------- */
  function initSmoothScroll() {
    if (prefersReducedMotion) return;

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        const headerOffset = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
          10
        ) || 0;

        const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ---------- 4. FAQ: transição de altura ---------- */
  function initFaq() {
    document.querySelectorAll('.faq details').forEach(function (details) {
      const answer = details.querySelector('.faq-answer');
      if (!answer) return;

      // Define a altura real quando o painel abre.
      function setHeight() {
        answer.style.maxHeight = details.open ? answer.scrollHeight + 'px' : '0px';
      }

      setHeight();

      details.addEventListener('toggle', setHeight);
      window.addEventListener('resize', function () {
        if (details.open) answer.style.maxHeight = answer.scrollHeight + 'px';
      });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    applyConfigLinks();
    initReveal();
    initSmoothScroll();
    initFaq();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
