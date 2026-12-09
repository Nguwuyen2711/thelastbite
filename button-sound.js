(() => {
  const clip = new Audio(new URL('paper-bag-click.wav', document.currentScript.src));
  clip.preload = 'auto';
  clip.volume = 0.3;

  document.addEventListener('click', event => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    const button = event.target.closest('button, input[type="button"], input[type="submit"], input[type="reset"], [role="button"], summary');
    if (!button || button.matches('#sound, :disabled, [aria-disabled="true"]')) return;

    clip.currentTime = 0;
    clip.play().catch(() => {});
  }, { capture: true });
})();
