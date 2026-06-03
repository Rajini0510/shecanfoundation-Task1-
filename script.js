/* ============================================
   She Can Foundation — script.js
   ============================================ */

/* ── NAV LOGO LETTER-BY-LETTER ANIMATION ── */
(function () {
  const words = [
    { selector: '.word-she' },
    { selector: '.word-can' },
    { selector: '.word-foundation' },
  ];

  let delay = 0.5;       // start after nav slides in (0.8s)
  const gap  = 0.07;     // seconds between each letter

  words.forEach(({ selector }) => {
    const el = document.querySelector('#navLogo ' + selector);
    if (!el) return;

    const text = el.textContent.trim();  // read existing text from HTML
    el.textContent = '';                 // clear it
    el.classList.add('js-split');        // signal CSS to hide text node

    text.split('').forEach((char) => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = char;
      span.style.animationDelay = delay + 's';
      el.appendChild(span);
      delay += gap;
    });
  });
})();

/* ── SCROLL REVEAL ── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((el) => revealObserver.observe(el));

/* ── SMOOTH ANCHOR SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ── ANIMATED STAT COUNTERS ── */
function animateCount(el) {
  const target = el.textContent;
  const num = parseFloat(target.replace(/[^0-9.]/g, ''));
  const suffix = target.replace(/[0-9.,]/g, '');
  let start = 0;
  const duration = 1600;

  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(eased * num);
    el.textContent = (current >= 1000 ? current.toLocaleString() : current) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target.querySelector('.stat-num'));
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll('.stat').forEach((el) => statObserver.observe(el));
