/* ════════════════════════════════════════════
   REYZS PROFILE — MAIN SCRIPT
   ════════════════════════════════════════════ */

/* ──── BOOT SCREEN ──── */
(function () {
  const loader    = document.getElementById('loader');
  const barFill   = document.getElementById('barFill');
  const barGlow   = document.getElementById('barGlow');
  const barPct    = document.getElementById('barPct');
  const barLabel  = document.getElementById('barLabel');
  const bootStatus= document.getElementById('bootStatus');
  const skipBtn   = document.getElementById('skipBtn');
  const bootCanvas= document.getElementById('bootCanvas');

  // ── background canvas particles for boot ──
  if (bootCanvas) {
    const bCtx = bootCanvas.getContext('2d');
    bootCanvas.width  = window.innerWidth;
    bootCanvas.height = window.innerHeight;

    const bParts = Array.from({ length: 80 }, () => ({
      x: Math.random() * bootCanvas.width,
      y: Math.random() * bootCanvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random() * 0.4 + 0.1,
    }));

    function drawBoot() {
      if (!loader || loader.classList.contains('hide')) return;
      bCtx.clearRect(0, 0, bootCanvas.width, bootCanvas.height);
      for (const p of bParts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > bootCanvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > bootCanvas.height)  p.vy *= -1;
        bCtx.beginPath();
        bCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        bCtx.fillStyle = `rgba(255,255,255,${p.a})`;
        bCtx.shadowBlur = 6;
        bCtx.shadowColor = 'rgba(255,255,255,0.6)';
        bCtx.fill();
      }

      // draw connecting lines between close particles
      bCtx.shadowBlur = 0;
      for (let i = 0; i < bParts.length; i++) {
        for (let j = i + 1; j < bParts.length; j++) {
          const dx = bParts[i].x - bParts[j].x;
          const dy = bParts[i].y - bParts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            bCtx.beginPath();
            bCtx.moveTo(bParts[i].x, bParts[i].y);
            bCtx.lineTo(bParts[j].x, bParts[j].y);
            bCtx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - dist / 90)})`;
            bCtx.lineWidth = 0.5;
            bCtx.stroke();
          }
        }
      }
      requestAnimationFrame(drawBoot);
    }
    drawBoot();
  }

  // ── terminal typewriter ──
  const lines = [
    { id: 'tl1txt', text: 'Initializing secure boot sequence...' },
    { id: 'tl2txt', text: 'Loading identity modules — REYZS.PROFILE' },
    { id: 'tl3txt', text: 'Verifying runtime integrity [OK]' },
    { id: 'tl4txt', text: 'Establishing encrypted channel...' },
    { id: 'tl5txt', text: 'Interface ready. Deploying...' },
  ];

  const labels = [
    'INITIALIZING',
    'LOADING MODULES',
    'VERIFYING',
    'CONNECTING',
    'DEPLOYING',
    'SYSTEM READY',
  ];

  let lineIndex  = 0;
  let charIndex  = 0;
  let pct        = 0;
  let done       = false;
  let lineTimer  = null;
  let barTimer   = null;

  function typeNextChar() {
    if (done) return;
    if (lineIndex >= lines.length) return;

    const { id, text } = lines[lineIndex];
    const el = document.getElementById(id);
    const row = el ? el.closest('.lct-line') : null;

    if (el && row) {
      if (charIndex === 0) {
        row.classList.add('visible');
        // remove cursor from previous line
        if (lineIndex > 0) {
          const prev = document.querySelectorAll('.lct-cur.active');
          prev.forEach(c => c.classList.remove('active'));
        }
        // add cursor to this line
        const cur = row.querySelector('.lct-cur');
        if (cur) cur.classList.add('active');
      }
      el.textContent = text.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex < text.length) {
        const delay = 28 + Math.random() * 24;
        lineTimer = setTimeout(typeNextChar, delay);
      } else {
        charIndex = 0;
        lineIndex++;
        lineTimer = setTimeout(typeNextChar, 420);
      }
    }
  }

  function advanceBar() {
    if (done) return;
    const step = Math.random() * 6 + 2;
    pct = Math.min(100, pct + step);

    if (barFill) barFill.style.width = pct + '%';
    if (barGlow) barGlow.style.left  = pct + '%';
    if (barPct)  barPct.textContent  = Math.floor(pct) + '%';

    const li = Math.min(Math.floor(pct / 20), labels.length - 1);
    if (barLabel) barLabel.textContent = labels[li];

    if (pct >= 100) {
      clearInterval(barTimer);
      setTimeout(finishBoot, 300);
    }
  }

  function finishBoot() {
    if (done) return;
    done = true;
    clearTimeout(lineTimer);
    clearInterval(barTimer);
    if (barFill) barFill.style.width = '100%';
    if (barGlow) barGlow.style.left  = '100%';
    if (barPct)  barPct.textContent  = '100%';
    if (bootStatus) bootStatus.textContent = '● BOOT COMPLETE — WELCOME';

    setTimeout(() => {
      if (loader) loader.classList.add('hide');
    }, 280);
  }

  // start
  setTimeout(typeNextChar, 200);
  barTimer = setInterval(advanceBar, 130);
  setTimeout(finishBoot, 6500);

  if (skipBtn) {
    skipBtn.addEventListener('click', finishBoot);
  }
})();

/* ──── BG CANVAS — PARTICLE NETWORK ──── */
(function () {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COUNT = 55;
  const parts = [];

  function makePart() {
    return {
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r:  Math.random() * 1.8 + 0.5,
      a:  Math.random() * 0.35 + 0.08,
    };
  }

  for (let i = 0; i < COUNT; i++) parts.push(makePart());

  const mouse = { x: -999, y: -999 };
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const theme = document.documentElement.getAttribute('data-theme');
    const baseRgb = theme === 'light' ? '30,30,30' : '255,255,255';

    for (const p of parts) {
      // repel from mouse
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const f = (100 - dist) / 100 * 0.6;
        p.vx += (dx / dist) * f;
        p.vy += (dy / dist) * f;
      }

      // dampen
      p.vx *= 0.99;
      p.vy *= 0.99;

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height)  p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseRgb},${p.a})`;
      ctx.shadowBlur  = 8;
      ctx.shadowColor = `rgba(${baseRgb},0.5)`;
      ctx.fill();
    }

    // lines
    ctx.shadowBlur = 0;
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const dx   = parts[i].x - parts[j].x;
        const dy   = parts[i].y - parts[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(parts[i].x, parts[i].y);
          ctx.lineTo(parts[j].x, parts[j].y);
          ctx.strokeStyle = `rgba(${baseRgb},${0.05 * (1 - dist / 110)})`;
          ctx.lineWidth   = 0.6;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ──── THEME TOGGLE ──── */
(function () {
  const btn   = document.getElementById('themeToggle');
  const label = document.getElementById('themeLabel');
  const root  = document.documentElement;
  const themes = [
    { key: null,    label: '◐ DARK' },
    { key: 'light', label: '◑ LIGHT' },
  ];
  let ti = 0;

  if (btn) {
    btn.addEventListener('click', () => {
      ti = (ti + 1) % themes.length;
      const t = themes[ti];
      if (t.key) root.setAttribute('data-theme', t.key);
      else root.removeAttribute('data-theme');
      if (label) label.textContent = t.label;
    });
  }
})();

/* ──── SMOOTH SCROLL (data-scroll) ──── */
(function () {
  document.querySelectorAll('[data-scroll]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const id      = el.getAttribute('data-scroll');
      const target  = document.getElementById(id);
      if (!target) return;
      const rect     = target.getBoundingClientRect();
      const scrollTo = rect.top + window.scrollY - window.innerHeight / 2 + rect.height / 2;
      window.scrollTo({ top: scrollTo, behavior: 'smooth' });
    });
  });
})();

/* ──── REVEAL ON SCROLL ──── */
(function () {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
})();

/* ──── QRIS MODAL ──── */
(function () {
  const img   = document.getElementById('qrisImage');
  const modal = document.getElementById('qrisModal');
  const close = document.getElementById('closeModal');
  const back  = modal ? modal.querySelector('.modal-backdrop') : null;

  function openModal()  { if (modal) { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); } }
  function closeModal() { if (modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); } }

  if (img) img.addEventListener('click', openModal);
  if (close) close.addEventListener('click', closeModal);
  if (back)  back.addEventListener('click', closeModal);
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();

/* ──── QRIS DOWNLOAD ──── */
(function () {
  const btn = document.getElementById('downloadQris');
  const img = document.getElementById('qrisImage');
  if (!btn || !img) return;

  btn.addEventListener('click', async () => {
    try {
      const res  = await fetch(img.src);
      const blob = await res.blob();
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href = url; a.download = 'qris-reyzs.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      alert('Gagal download gambar. Coba klik kanan > Save Image.');
    }
  });
})();

/* ──── TOPBAR active link highlight on scroll ──── */
(function () {
  const sections = ['information', 'access', 'pricing', 'donation'];
  const links    = document.querySelectorAll('.tb-link');

  function getActive() {
    let active = null;
    for (const id of sections) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.6) active = id;
    }
    return active;
  }

  window.addEventListener('scroll', () => {
    const id = getActive();
    links.forEach(l => {
      const target = l.getAttribute('data-scroll') || l.getAttribute('href')?.replace('#','');
      l.style.color = (target === id) ? 'var(--text)' : '';
    });
  }, { passive: true });
})();

/* ──── SEND PROOF MODAL ──── */
(function () {
  const openBtn   = document.getElementById('sendProofBtn');
  const modal     = document.getElementById('proofModal');
  const closeBtn  = document.getElementById('closeProofModal');
  const backdrop  = document.getElementById('proofBackdrop');

  function openModal()  { if (modal) { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); } }
  function closeModal() { if (modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); } }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();

/* ──── PRICE CARD RIPPLE ──── */
(function () {
  document.querySelectorAll('.price-card').forEach(card => {
    card.addEventListener('click', function (e) {
      // if click is on the button inside, let it pass — but still ripple
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('pc-ripple');
      ripple.style.width  = ripple.style.height = Math.max(rect.width, rect.height) * 0.6 + 'px';
      ripple.style.left   = (x - parseFloat(ripple.style.width) / 2) + 'px';
      ripple.style.top    = (y - parseFloat(ripple.style.height) / 2) + 'px';
      card.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
})();

/* ──── INFO CARD + LINK ITEM RIPPLE ──── */
(function () {
  document.querySelectorAll('.info-card, .link-item, .proof-option').forEach(el => {
    el.addEventListener('mouseenter', function () {
      this.style.setProperty('--hx', '');
    });
  });
})();

/* ──── MOBILE MENU TOGGLE ──── */
(function() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('tbNav');
  
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      nav.classList.toggle('open');
    });
    
    // Close menu when clicking a link
    nav.querySelectorAll('.tb-link').forEach(link => {
      link.addEventListener('click', function() {
        nav.classList.remove('open');
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menuBtn) {
        nav.classList.remove('open');
      }
    });
  }
})();

/* ──── FIX HERO GLITCH ON MOBILE ──── */
(function() {
  // Disable heavy glitch animations on mobile for performance
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (isMobile) {
    // Reduce animation intensity
    const glitchElements = document.querySelectorAll('.hn-glitch-a, .hn-glitch-b, .hn-glitch-c, .hero-name::before, .hero-name::after');
    const style = document.createElement('style');
    style.textContent = `
      .hn-glitch-a, .hn-glitch-b, .hn-glitch-c {
        animation-duration: 8s !important;
        opacity: 0.3 !important;
      }
      .hero-name::before, .hero-name::after {
        animation-duration: 8s !important;
      }
      .bg-canvas {
        opacity: 0.3 !important;
      }
    `;
    document.head.appendChild(style);
  }
})();

/* ──── TOUCH FRIENDLY RIPPLE ──── */
(function() {
  // Make price cards touch responsive
  const cards = document.querySelectorAll('.price-card, .info-card, .link-item');
  cards.forEach(card => {
    card.addEventListener('touchstart', function(e) {
      // Visual feedback for touch
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
})();

/* ──── FIX QRIS IMAGE LOADING ON MOBILE ──── */
(function() {
  const qrisImg = document.getElementById('qrisImage');
  if (qrisImg) {
    qrisImg.addEventListener('error', function() {
      console.log('QRIS image load failed, using fallback');
    });
  }
})();
/* ──── EWALLET COPY NUMBER ──── */
(function () {
  document.querySelectorAll('.ew-copy').forEach(btn => {
    btn.addEventListener('click', function () {
      const num = this.getAttribute('data-copy');
      if (!num) return;
      navigator.clipboard.writeText(num).then(() => {
        const span = this.querySelector('span');
        const orig = span ? span.textContent : 'COPY';
        this.classList.add('copied');
        if (span) span.textContent = 'COPIED!';
        setTimeout(() => {
          this.classList.remove('copied');
          if (span) span.textContent = orig;
        }, 1800);
      }).catch(() => {
        alert('Nomor: ' + num);
      });
    });
  });
})();
