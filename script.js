// =============================================
// GLOBALNEST — script.js
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- NAVBAR SCROLL STATE ----
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });

  // ---- SCROLL REVEAL ----
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings in same parent
          const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 80, 400);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  // ---- WAITLIST FORM ----
  const form = document.getElementById('waitlist-form');
  const success = document.getElementById('waitlist-success');
  const submitLabel = document.getElementById('submit-label');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      submitLabel.textContent = 'Submitting…';
      form.querySelector('button[type="submit"]').disabled = true;

      // Simulate async submit (replace with real endpoint)
      await new Promise(r => setTimeout(r, 1200));

      form.style.display = 'none';
      success.style.display = 'block';
      success.style.animation = 'fadeUp 0.5s ease both';
    });
  }

  // ---- SMOOTH ACTIVE NAV LINKS ----
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.style.color = link.getAttribute('href') === `#${id}`
              ? 'var(--ink)'
              : '';
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => activeObserver.observe(s));

  // ---- MARKET CARD PARALLAX (subtle) ----
  const marketCards = document.querySelectorAll('.market-card');
  marketCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      card.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.3s';
    });
  });

  // ---- HERO COUNTER ANIMATION ----
  const statNums = document.querySelectorAll('.stat-num');
  const parseTarget = (text) => {
    const num = parseFloat(text.replace(/[^0-9.]/g, ''));
    const prefix = text.match(/\$/)?.[0] || '';
    const suffix = text.replace(/[\d.$]/g, '');
    return { num, prefix, suffix };
  };

  const animateCounter = (el) => {
    const { num, prefix, suffix } = parseTarget(el.textContent);
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = num * eased;
      const display = num >= 100
        ? Math.round(current).toLocaleString()
        : current.toFixed(num % 1 !== 0 ? 1 : 0);
      el.textContent = `${prefix}${display}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.8 }
  );

  statNums.forEach(el => statsObserver.observe(el));

});
