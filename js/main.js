/* ═══════════════════════════════════════════════════════════════
   ELFARGOS COLLECTION — main.js
   Scroll effects · Card animations · Filter · Nav · Interactions
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── NAVBAR SCROLL EFFECT ─────────────────────────────────── */
  const header = document.querySelector('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run on load
  }

  /* ── MOBILE NAV TOGGLE ────────────────────────────────────── */
  const navToggle = document.querySelector('.nav-toggle');
  const navUl     = document.querySelector('nav ul');

  if (navToggle && navUl) {
    navToggle.addEventListener('click', () => {
      const open = navUl.classList.toggle('open');
      document.body.style.overflow = open ? 'hidden' : '';

      const spans = navToggle.querySelectorAll('span');
      if (open) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    // Close nav when a link is tapped
    navUl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navUl.classList.remove('open');
        document.body.style.overflow = '';
        navToggle.querySelectorAll('span').forEach(s => {
          s.style.transform = ''; s.style.opacity = '';
        });
      });
    });
  }

  /* ── CARD SCROLL-IN ANIMATION (IntersectionObserver) ─────── */
  const observeCards = () => {
    const cards = document.querySelectorAll('.product-card');
    if (!cards.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    cards.forEach(c => io.observe(c));
  };

  /* ── STORE FILTER ─────────────────────────────────────────── */
  const initFilter = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards      = document.querySelectorAll('.product-grid .product-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        cards.forEach((card, i) => {
          const category = (card.querySelector('.category')?.textContent || '').toLowerCase();
          const show = filter === 'all' || category.includes(filter);

          if (show) {
            card.style.display = '';
            // Re-trigger animation with stagger
            card.classList.remove('visible');
            setTimeout(() => card.classList.add('visible'), i * 50);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  };

  /* ── ADD TO CART FEEDBACK ─────────────────────────────────── */
  const initCartButtons = () => {
    document.querySelectorAll('.card-info button').forEach(btn => {
      btn.addEventListener('click', function () {
        const original = this.textContent;
        this.textContent = '✓ Added';
        this.style.background    = '#166534';
        this.style.borderColor   = '#166534';
        this.style.color         = '#fff';
        this.style.boxShadow     = '0 4px 20px rgba(22, 101, 52, 0.4)';

        setTimeout(() => {
          this.textContent      = original;
          this.style.background = '';
          this.style.borderColor= '';
          this.style.color      = '';
          this.style.boxShadow  = '';
        }, 1600);
      });
    });
  };

  /* ── CONTACT FORM ─────────────────────────────────────────── */
  const initForm = () => {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const btn = form.querySelector('.form-submit');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const name  = form.querySelector('#name')?.value.trim();
      const email = form.querySelector('#email')?.value.trim();
      const msg   = form.querySelector('#message')?.value.trim();

      if (!name || !email || !msg) {
        // Shake fields with missing values
        [{ id: 'name', val: name }, { id: 'email', val: email }, { id: 'message', val: msg }]
          .forEach(({ id, val }) => {
            if (!val) {
              const el = form.querySelector(`#${id}`);
              if (el) {
                el.style.borderColor = 'var(--crimson-bright)';
                el.style.boxShadow   = '0 0 0 3px rgba(200,16,46,0.25)';
                el.animate([
                  { transform: 'translateX(0)' },
                  { transform: 'translateX(-6px)' },
                  { transform: 'translateX(6px)' },
                  { transform: 'translateX(-4px)' },
                  { transform: 'translateX(0)' }
                ], { duration: 350, easing: 'ease-out' });
                setTimeout(() => { el.style.borderColor = ''; el.style.boxShadow = ''; }, 2000);
              }
            }
          });
        return;
      }

      btn.textContent = 'Sending…';
      btn.disabled    = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        btn.textContent   = '✓ Message Sent';
        btn.style.opacity = '1';
        btn.style.background    = '#166534';
        btn.style.boxShadow     = '0 4px 24px rgba(22,101,52,0.4)';
        form.querySelectorAll('input, select, textarea').forEach(el => el.value = '');

        setTimeout(() => {
          btn.textContent      = 'Send Message';
          btn.disabled         = false;
          btn.style.background = '';
          btn.style.boxShadow  = '';
        }, 3000);
      }, 1200);
    });
  };

  /* ── SMOOTH PARALLAX ON HERO ─────────────────────────────── */
  const initParallax = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        hero.style.transform = `translateY(${y * 0.25}px)`;
        hero.style.opacity   = `${1 - y / (window.innerHeight * 0.8)}`;
      }
    }, { passive: true });
  };

  /* ── COLLECTION ITEMS — REVEAL ───────────────────────────── */
  const initCollectionReveal = () => {
    const items = document.querySelectorAll('.collection-item');
    if (!items.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '0';
          entry.target.style.transform = 'translateY(20px)';
          entry.target.style.transition= `opacity 0.5s ease ${i * 60}ms, transform 0.5s ease ${i * 60}ms`;

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              entry.target.style.opacity   = '1';
              entry.target.style.transform = 'translateY(0)';
            });
          });

          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    items.forEach(item => io.observe(item));
  };

  /* ── CURSOR GLOW TRAIL (subtle) ──────────────────────────── */
  const initCursorGlow = () => {
    if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch

    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 320px;
      height: 320px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(200,16,46,0.06) 0%, transparent 65%);
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%,-50%);
      transition: left 0.12s ease, top 0.12s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    }, { passive: true });
  };

  /* ── INIT ALL ─────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    observeCards();
    initFilter();
    initCartButtons();
    initForm();
    initParallax();
    initCollectionReveal();
    initCursorGlow();

    // Inject hamburger toggle into existing nav if not present
    const nav = document.querySelector('nav');
    if (nav && !document.querySelector('.nav-toggle')) {
      const toggle = document.createElement('button');
      toggle.className = 'nav-toggle';
      toggle.setAttribute('aria-label', 'Menu');
      toggle.innerHTML = '<span></span><span></span><span></span>';
      nav.insertBefore(toggle, nav.querySelector('.nav-actions') || null);

      // Rebind after injection
      toggle.addEventListener('click', () => {
        const ul   = nav.querySelector('ul');
        const open = ul.classList.toggle('open');
        document.body.style.overflow = open ? 'hidden' : '';

        const spans = toggle.querySelectorAll('span');
        if (open) {
          spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
          spans[1].style.opacity   = '0';
          spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
          spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
      });
    }
  });
})();