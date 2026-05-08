import { initI18n } from './i18n.js';
import { initWhatsApp } from './whatsapp.js';

function initHeader() {
  const header = document.getElementById('nl-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initBurger() {
  const burger = document.getElementById('nl-burger');
  const mobile = document.getElementById('nl-mobile');
  if (!burger || !mobile) return;

  const backdrop = document.getElementById('nl-nav-backdrop');

  const setOpen = (open) => {
    mobile.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobile.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('nl-menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (backdrop) {
      backdrop.classList.toggle('is-visible', open);
      backdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    }
  };

  burger.addEventListener('click', () => {
    setOpen(!mobile.classList.contains('is-open'));
  });

  backdrop?.addEventListener('click', () => setOpen(false));

  mobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobile.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = String(new Date().getFullYear());
}

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initHeader();
  initBurger();
  initSmoothScroll();
  initYear();
  initWhatsApp();
});
