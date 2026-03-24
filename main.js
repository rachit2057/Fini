/* =====================================================
   MAXIMA — main.js
   Handles: scroll animations, nav state, hamburger,
            progress bar animation, cursor parallax
   ===================================================== */

'use strict';

// ── Nav scroll state ──
const nav = document.getElementById('nav');

const onScroll = () => {
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
};

window.addEventListener('scroll', onScroll, { passive: true });

// ── Mobile hamburger ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger?.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
});

// ── Scroll reveal ──
const revealEls = document.querySelectorAll('.reveal, .reveal-right, .reveal-fade');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// ── Progress bar animation (fires when card is revealed) ──
const progressFill = document.querySelector('.progress-fill');
const recon = document.querySelector('.card-recon');

if (recon && progressFill) {
  const progressObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      setTimeout(() => {
        progressFill.style.width = '33%';
      }, 600);
      progressObs.disconnect();
    }
  }, { threshold: 0.3 });
  progressObs.observe(recon);
  progressFill.style.width = '0%';
}

// ── Subtle parallax on hero cards (mouse move) ──
const hero = document.querySelector('.hero');
const cards = document.querySelectorAll('.ui-card');
const floatLogos = document.querySelectorAll('.int-logo');

hero?.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const dx = (e.clientX - rect.left - cx) / cx;
  const dy = (e.clientY - rect.top - cy) / cy;

  cards.forEach((card, i) => {
    const depth = (i + 1) * 4;
    card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
    const baseRotate = [2, -1, 1.5][i] || 0;
    card.style.transform = `rotate(${baseRotate}deg) translate(${dx * depth}px, ${dy * depth}px)`;
  });

  floatLogos.forEach((logo, i) => {
    const depth = (i % 3 + 1) * 6;
    logo.style.setProperty('--parallax-x', `${dx * depth}px`);
    logo.style.setProperty('--parallax-y', `${dy * depth}px`);
  });
});

hero?.addEventListener('mouseleave', () => {
  cards.forEach((card, i) => {
    const base = [2, -1, 1.5][i] || 0;
    card.style.transform = `rotate(${base}deg)`;
  });
});

// ── Ticker pause on hover ──
const tickerTrack = document.querySelector('.ticker-track');

tickerTrack?.addEventListener('mouseenter', () => {
  tickerTrack.style.animationPlayState = 'paused';
});
tickerTrack?.addEventListener('mouseleave', () => {
  tickerTrack.style.animationPlayState = 'running';
});

// ── Smooth CTA click feedback ──
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    // Ripple effect
    const circle = document.createElement('span');
    const diameter = Math.max(this.clientWidth, this.clientHeight);
    const radius = diameter / 2;

    const rect = this.getBoundingClientRect();
    circle.style.cssText = `
      position: absolute;
      width: ${diameter}px;
      height: ${diameter}px;
      left: ${e.clientX - rect.left - radius}px;
      top: ${e.clientY - rect.top - radius}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.25);
      transform: scale(0);
      animation: ripple 0.5s linear;
      pointer-events: none;
    `;

    const oldRipple = this.querySelector('.ripple-inner');
    oldRipple?.remove();

    circle.classList.add('ripple-inner');
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to { transform: scale(3); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ── Number count-up animation ──
const statNums = document.querySelectorAll('.stat-num');

const countUp = (el, target, suffix) => {
  const isFloat = target % 1 !== 0;
  let current = 0;
  const increment = target / 40;
  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = (isFloat ? current.toFixed(0) : Math.ceil(current)) + suffix;
    if (current >= target) clearInterval(timer);
  }, 30);
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const text = entry.target.textContent;
      const suffix = text.replace(/[\d.]/g, '');
      const num = parseFloat(text);
      if (!isNaN(num)) countUp(entry.target, num, suffix);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => statObserver.observe(el));

// ── Active nav highlight on scroll ──
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));

// ── Init ──
onScroll();
console.log('%cMaxima', 'color:#2323E0;font-size:2rem;font-weight:900;font-family:Syne,sans-serif;');
console.log('%cBuilt with care.', 'color:#6B6B6B;font-size:0.9rem;');
