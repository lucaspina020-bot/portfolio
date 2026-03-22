// js/animations.js
document.addEventListener('DOMContentLoaded', () => {

  /* ── Efeito de digitação ── */
  document.querySelectorAll('[data-type]').forEach(el => {
    const phrases = el.dataset.type.split('|');
    const spd = +(el.dataset.typeSpeed || 80), del = +(el.dataset.typeDelete || 45), pause = +(el.dataset.typePause || 1800);
    el.style.cssText += 'border-right:2px solid var(--green);padding-right:2px;animation:blink 1.1s step-end infinite';
    let p = 0, c = 0, deleting = false;
    function tick() {
      const cur = phrases[p];
      if (deleting) { el.textContent = cur.slice(0, --c); if (c === 0) { deleting = false; p = (p + 1) % phrases.length; setTimeout(tick, 350); return; } setTimeout(tick, del); }
      else { el.textContent = cur.slice(0, ++c); if (c === cur.length) { if (phrases.length === 1) return; setTimeout(() => { deleting = true; tick(); }, pause); return; } setTimeout(tick, spd); }
    }
    setTimeout(tick, 500);
  });

  /* ── Parallax suave nas orbs ── */
  const orbs = document.querySelectorAll('.orb');
  if (orbs.length) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      requestAnimationFrame(() => {
        const sy = window.scrollY;
        orbs.forEach((o, i) => { o.style.transform = `translateY(${sy * (i + 1) * 0.07}px)`; });
        ticking = false;
      });
      ticking = true;
    }, { passive: true });
  }
});
