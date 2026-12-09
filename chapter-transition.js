(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const route = /\/(?:0[1-6]\.html|main(?:\.html)?|references\.html)?$/;
  const token = 'last-bite-door';
  let overlay;
  function veil() {
    const panel = document.createElement('div');
    panel.className = 'cinematic-veil';
    panel.setAttribute('aria-hidden', 'true');
    document.body.append(panel);
    return panel;
  }
  let entering = false;
  try {
    entering = sessionStorage.getItem(token) === location.pathname;
    sessionStorage.removeItem(token);
  } catch {}
  if (entering && !motion.matches) {
    overlay = veil();
    overlay.classList.add('arriving');
    const entryPanel = overlay;
    setTimeout(() => {
      entryPanel.remove();
      if (overlay === entryPanel) overlay = null;
    }, 510);
  }
  document.addEventListener('click', event => {
    if (motion.matches || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !route.test(url.pathname)) return;
    if (overlay) return;
    try { sessionStorage.setItem(token, url.pathname); } catch { return; }
    event.preventDefault();
    overlay = veil();
    overlay.classList.add('departing');
    setTimeout(() => location.assign(url.href), 380);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && overlay) {
      overlay.remove();
      overlay = null;
    }
  });
})();
