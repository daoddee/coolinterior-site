'use strict';
(() => {
  const row = document.getElementById('home-blog-row');
  if (!row) return;
  const section = row.closest('#blog');
  const controls = section.querySelector('.home-blog-buttons');
  const previous = section.querySelector('[data-blog-prev]');
  const next = section.querySelector('[data-blog-next]');
  if (!controls || !previous || !next) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  controls.hidden = false;
  const sync = () => {
    const max = Math.max(0, row.scrollWidth - row.clientWidth);
    previous.disabled = row.scrollLeft <= 2;
    next.disabled = row.scrollLeft >= max - 2;
  };
  const move = direction => {
    const card = row.firstElementChild;
    if (!card) return;
    const distance = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(row).gap) || 0);
    row.scrollBy({left: direction * distance, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  row.addEventListener('keydown', event => {
    if (event.target !== row || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home' || event.key === 'End') row.scrollTo({left: event.key === 'Home' ? 0 : row.scrollWidth, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
    else move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  row.addEventListener('scroll', sync, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(sync).observe(row);
  else window.addEventListener('resize', sync);
  sync();
})();
