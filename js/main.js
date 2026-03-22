// js/main.js — Inicialização global
document.addEventListener('DOMContentLoaded', () => {

  /* ── Scroll reveal ── */
  const io = new IntersectionObserver(e => {
    e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('visible'); io.unobserve(x.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ── Header scroll ── */
  const hdr = document.getElementById('site-header');
  if (hdr) {
    const fn = () => hdr.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true }); fn();
  }

  /* ── Nav link ativo ── */
  const pg = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[href]').forEach(a => {
    const h = a.getAttribute('href').split('/').pop();
    if (h === pg || (pg === '' && h === 'index.html')) a.classList.add('active');
  });

  /* ── Mouse glow nos project cards ── */
  function bindGlow(c) {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
    c.addEventListener('mouseleave', () => { c.style.setProperty('--mx','50%'); c.style.setProperty('--my','50%'); });
  }
  document.querySelectorAll('.proj-card').forEach(bindGlow);
  window._bindGlow = bindGlow;

  /* ── Modal PDF ── */
  const ov = document.getElementById('pdf-modal');
  if (ov) {
    ov.addEventListener('click', e => { if (e.target === ov) closePDF(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closePDF(); });
  }

  /* ── Transição entre páginas ── */
  const pt = document.getElementById('pt');
  if (pt) {
    pt.classList.add('out');
    setTimeout(() => pt.classList.remove('out'), 10);
    document.querySelectorAll('a[href]').forEach(a => {
      const h = a.getAttribute('href');
      if (!h || h.startsWith('#') || h.startsWith('http') || h.startsWith('mailto') || h.startsWith('tel') || a.target === '_blank' || a.hasAttribute('download')) return;
      a.addEventListener('click', e => { e.preventDefault(); pt.classList.add('in'); setTimeout(() => { window.location.href = h; }, 460); });
    });
  }

  /* ── Contadores animados ── */
  const cio = new IntersectionObserver(e => {
    e.forEach(x => {
      if (!x.isIntersecting) return;
      const el = x.target, target = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '';
      const dur = +(el.dataset.duration || 1200), dec = el.dataset.count.includes('.') ? 1 : 0;
      const start = performance.now();
      const step = now => {
        const t = Math.min((now - start) / dur, 1);
        el.textContent = (target * (1 - Math.pow(1 - t, 3))).toFixed(dec) + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

});

/* ── PDF Modal (global) ── */
function openPDF(file, title) {
  const ov = document.getElementById('pdf-modal'); if (!ov) return;
  document.getElementById('modal-iframe').src = file;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-dl').href = file;
  document.getElementById('modal-dl').download = file;
  ov.classList.add('open'); document.body.style.overflow = 'hidden';
}
function closePDF() {
  const ov = document.getElementById('pdf-modal'); if (!ov) return;
  ov.classList.remove('open'); document.body.style.overflow = '';
  setTimeout(() => { document.getElementById('modal-iframe').src = ''; }, 300);
}
