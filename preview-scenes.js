(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      target.classList.add('preview-arrived');
      observer.unobserve(target);
    });
  }, {threshold:.28});
  document.querySelectorAll('.preview-scene').forEach(scene => observer.observe(scene));
})();
