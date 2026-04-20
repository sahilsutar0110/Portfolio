/* ═══════════════════════════════════════════════════════════════
   CHESS PORTFOLIO — SCRIPT.JS
   Sahil Sutar | Data Analyst
═══════════════════════════════════════════════════════════════ */
'use strict';

// ── DOM READY ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initChessBoard();
  initMiniBoard();
  initNavbar();
  initCursorGlow();
  initScrollReveal();
  initCounterAnimations();
  initSkillBars();
  initTypewriter();
  initFooterBoard();
  initFloatingPieceParallax();
});

/* ══════════════════════════════════════════════════════════════
   1. HERO CHESS BOARD BACKGROUND
══════════════════════════════════════════════════════════════ */
function initChessBoard() {
  const board = document.getElementById('chess-board-bg');
  if (!board) return;

  const squares = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = document.createElement('div');
      sq.className = 'sq ' + ((r + c) % 2 === 0 ? 'dark' : 'light');
      board.appendChild(sq);
      squares.push(sq);
    }
  }

  // Randomly light up squares to simulate chess moves
  function lightRandom() {
    const prev = document.querySelectorAll('.sq.lit');
    prev.forEach(s => s.classList.remove('lit'));

    const count = Math.floor(Math.random() * 4) + 1;
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * squares.length);
      squares[idx].classList.add('lit');
    }
  }

  setInterval(lightRandom, 1800);
}

/* ══════════════════════════════════════════════════════════════
   2. ABOUT MINI CHESS BOARD
══════════════════════════════════════════════════════════════ */
function initMiniBoard() {
  const grid = document.getElementById('mini-board');
  if (!grid) return;

  const squares = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const sq = document.createElement('div');
      sq.className = 'board-sq ' + ((r + c) % 2 === 0 ? 'd' : 'l');
      grid.appendChild(sq);
      squares.push(sq);
    }
  }

  function animateBoard() {
    squares.forEach(s => s.classList.remove('g'));
    const count = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * squares.length);
      squares[idx].classList.add('g');
    }
  }

  setInterval(animateBoard, 1400);
}

/* ══════════════════════════════════════════════════════════════
   3. NAVBAR — SCROLL + HAMBURGER + PROGRESS
══════════════════════════════════════════════════════════════ */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const hamburger= document.getElementById('nav-hamburger');
  const navLinks = document.getElementById('nav-links');
  const progress = document.getElementById('nav-progress');
  const links    = document.querySelectorAll('.nav-link');

  // Scroll state
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    navbar.classList.toggle('scrolled', scrolled > 40);

    // Progress bar
    const docH  = document.documentElement.scrollHeight - window.innerHeight;
    const pct   = docH > 0 ? (scrolled / docH) * 100 : 0;
    progress.style.width = pct + '%';

    // Active link highlight
    const sections = ['hero','about','skills','projects','education','certifications','contact'];
    let current = 'hero';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) {
        current = id;
      }
    });
    links.forEach(link => {
      const href = link.getAttribute('href')?.replace('#','');
      link.style.color = href === current ? 'var(--gold)' : '';
    });
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close on link click
    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }
}

/* ══════════════════════════════════════════════════════════════
   4. CURSOR GLOW
══════════════════════════════════════════════════════════════ */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx, cy = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  function animate() {
    cx += (mx - cx) * 0.08;
    cy += (my - cy) * 0.08;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(animate);
  }
  animate();
}

/* ══════════════════════════════════════════════════════════════
   5. SCROLL REVEAL
══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling reveals
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════════════════════
   6. COUNTER ANIMATIONS
══════════════════════════════════════════════════════════════ */
function initCounterAnimations() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const isDecimal= el.dataset.decimal === 'true';
  const duration = 1800;
  const start    = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress= Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased   = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(target * eased);

    if (isDecimal) {
      // target=73 → display 7.3
      el.textContent = (current / 10).toFixed(1);
    } else {
      el.textContent = current;
    }

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* ══════════════════════════════════════════════════════════════
   7. SKILL BAR ANIMATIONS
══════════════════════════════════════════════════════════════ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.dataset.width;
        // Small delay for stagger feel
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

/* ══════════════════════════════════════════════════════════════
   8. TYPEWRITER EFFECT
══════════════════════════════════════════════════════════════ */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'Every dataset tells a story — I find the winning move.',
    'Transforming raw data into strategic insights.',
    'Like a grandmaster, I see patterns others miss.',
    'Data Analyst. Storyteller. Problem Solver.',
    'Checkmate™ — Where Analysis Meets Strategy.',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let isDeleting = false;
  let pauseTimer = null;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (!isDeleting) {
      // Typing
      el.textContent = currentPhrase.slice(0, charIdx + 1);
      charIdx++;

      if (charIdx === currentPhrase.length) {
        // Pause at full phrase
        pauseTimer = setTimeout(() => {
          isDeleting = true;
          requestAnimationFrame(loop);
        }, 2800);
        return;
      }
    } else {
      // Deleting
      el.textContent = currentPhrase.slice(0, charIdx - 1);
      charIdx--;

      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx  = (phraseIdx + 1) % phrases.length;
      }
    }
  }

  function loop() {
    type();
    const speed = isDeleting ? 38 : 62;
    setTimeout(() => requestAnimationFrame(loop), speed);
  }

  // Start after a short delay
  setTimeout(() => requestAnimationFrame(loop), 1800);
}

/* ══════════════════════════════════════════════════════════════
   9. FOOTER CHESS BOARD
══════════════════════════════════════════════════════════════ */
function initFooterBoard() {
  const row = document.getElementById('footer-board-row');
  if (!row) return;

  for (let i = 0; i < 40; i++) {
    const sq = document.createElement('div');
    sq.className = 'footer-sq';
    row.appendChild(sq);
  }
}

/* ══════════════════════════════════════════════════════════════
   10. FLOATING PIECE PARALLAX
══════════════════════════════════════════════════════════════ */
function initFloatingPieceParallax() {
  const pieces = document.querySelectorAll('.fp');
  if (!pieces.length) return;

  window.addEventListener('mousemove', e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    pieces.forEach((piece, i) => {
      const depth = (i % 3 + 1) * 6;
      const tx = dx * depth;
      const ty = dy * depth;
      piece.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  }, { passive: true });
}

/* ══════════════════════════════════════════════════════════════
   11. PROJECT CARD 3D TILT
══════════════════════════════════════════════════════════════ */
document.querySelectorAll('.project-card, .cert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    const tiltX  = dy * -6;
    const tiltY  = dx *  6;

    card.style.transform = `translateY(-8px) perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    card.style.transition = 'transform 0.1s';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.35s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* ══════════════════════════════════════════════════════════════
   12. CONTACT FORM HANDLER
══════════════════════════════════════════════════════════════ */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn     = document.getElementById('form-submit-btn');
  const success = document.getElementById('form-success');
  const form    = document.getElementById('contact-form');

  // Simulate sending
  btn.innerHTML = '<span>Sending...</span><span class="btn-piece">♟</span>';
  btn.disabled  = true;

  setTimeout(() => {
    form.reset();
    btn.innerHTML = '<span>Send Message</span><span class="btn-piece">♟</span>';
    btn.disabled  = false;
    success.style.display = 'block';
    setTimeout(() => { success.style.display = 'none'; }, 4000);
  }, 1400);
}

/* ══════════════════════════════════════════════════════════════
   13. SCROLL HINT HIDE ON SCROLL
══════════════════════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const hint = document.getElementById('scroll-hint');
  if (hint) {
    hint.style.opacity = window.scrollY > 80 ? '0' : '';
    hint.style.pointerEvents = window.scrollY > 80 ? 'none' : '';
  }
}, { passive: true });

/* ══════════════════════════════════════════════════════════════
   14. SMOOTH ANCHOR SCROLL WITH OFFSET
══════════════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72; // navbar height
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ══════════════════════════════════════════════════════════════
   15. CHESS PIECE TRAIL ON CLICK
══════════════════════════════════════════════════════════════ */
const PIECES = ['♔', '♕', '♖', '♗', '♘', '♙', '♚', '♛'];
document.addEventListener('click', e => {
  const piece = document.createElement('span');
  piece.textContent = PIECES[Math.floor(Math.random() * PIECES.length)];
  piece.style.cssText = `
    position: fixed;
    left: ${e.clientX}px;
    top:  ${e.clientY}px;
    font-size: ${Math.random() * 1.2 + 1}rem;
    color: var(--gold);
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%, -50%);
    animation: pieceFly 0.9s ease forwards;
    filter: drop-shadow(0 0 8px rgba(212,168,67,0.8));
  `;
  document.body.appendChild(piece);
  setTimeout(() => piece.remove(), 900);
});

// Inject the pieceFly keyframe dynamically
const style = document.createElement('style');
style.textContent = `
@keyframes pieceFly {
  0%   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  100% { opacity: 0; transform: translate(-50%, calc(-50% - 70px)) scale(0.4); }
}
`;
document.head.appendChild(style);

/* ══════════════════════════════════════════════════════════════
   16. CHESS BOARD COLOR ANIMATION ON SECTION ENTER
══════════════════════════════════════════════════════════════ */
function initSectionChessAnimation(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add a brief glow effect to the section
        section.style.transition = 'background 0.6s ease';
      }
    });
  }, { threshold: 0.2 });

  observer.observe(section);
}

['about','skills','projects','certifications','contact'].forEach(id => {
  initSectionChessAnimation(id);
});

/* ══════════════════════════════════════════════════════════════
   17. LIGHT / DARK THEME TOGGLE
══════════════════════════════════════════════════════════════ */
function initThemeToggle() {
  const btn  = document.getElementById('theme-toggle');
  const html = document.documentElement;

  // Restore saved preference
  const saved = localStorage.getItem('chess-portfolio-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  if (!btn) return;

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';

    // Animate transition with a brief flash
    html.style.transition = 'background 0.4s ease, color 0.4s ease';
    html.setAttribute('data-theme', next);
    localStorage.setItem('chess-portfolio-theme', next);

    // Brief button press animation
    btn.style.transform = 'scale(0.90)';
    setTimeout(() => { btn.style.transform = ''; }, 200);
  });
}
