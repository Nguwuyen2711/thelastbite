(() => {
  const nav = document.querySelector('.receipt-nav');
  const sections = [...nav.querySelectorAll('a:not(.receipt-nav-title)')].map(link => ({
    link,
    target: document.getElementById(link.hash.slice(1)),
  })).filter(({ target }) => target);

  function highlightSection() {
    const navThreshold = nav.getBoundingClientRect().bottom + 64;
    const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const scroller = document.scrollingElement;
    const atBottom = scroller.scrollTop > 0 &&
      scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
    const current = atBottom ? sections.at(-1) : sections.findLast(({ target }) => {
      const scrollMargin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const threshold = Math.max(navThreshold, scrollPadding + scrollMargin + 1);
      return target.getBoundingClientRect().top <= threshold;
    }) ?? sections[0];

    for (const section of sections) {
      if (section === current) section.link.setAttribute('aria-current', 'location');
      else section.link.removeAttribute('aria-current');
    }
  }

  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
  window.addEventListener('pageshow', highlightSection);
  highlightSection();
})();
