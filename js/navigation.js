// js/navigation.js
document.addEventListener('DOMContentLoaded', () => {
  const btn   = document.getElementById('menu-btn');
  const nav   = document.getElementById('nav-mob');
  const close = document.getElementById('nav-mob-close');
  const open = () => { nav?.classList.add('open'); btn?.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const shut = () => { nav?.classList.remove('open'); btn?.classList.remove('open'); document.body.style.overflow = ''; };
  btn?.addEventListener('click', () => nav?.classList.contains('open') ? shut() : open());
  close?.addEventListener('click', shut);
  nav?.querySelectorAll('.nav-link').forEach(a => a.addEventListener('click', shut));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
});
