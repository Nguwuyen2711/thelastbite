(() => {
  const chapters = {
    'main.html': ['Contents', 'Deal with the Trash _ The Takeaway Journey_files/crossing.webp'],
    '01.html': ['Unfolding the bag', 'Brand Background · Chapter 01_files/packaging.webp'],
    '02.html': ['At the crossing', '02_files/crossing.webp'],
    '03.html': ['Inside the feed', '03_files/dance.jpg', 'cut-feed'],
    '04.html': ['Opening the map', '04_files/uk.jpg', 'cut-map'],
    '05.html': ['Printing the receipt', '05_files/bin.webp'],
    '06.html': ['Your turn to decide', '06_files/campaign-max.webp', 'cut-tear'],
  };
  const marker = '#chapter-transition';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pageName = url => url.pathname.split('/').pop();

  function showPanel(chapter) {
    const [title, image, style] = chapter;
    const panel = document.createElement('div');
    panel.className = 'story-cut photo-cut';
    if (style) panel.classList.add(style);
    panel.setAttribute('aria-hidden', 'true');

    const photo = document.createElement('img');
    photo.alt = '';
    photo.src = image;
    const caption = document.createElement('span');
    caption.textContent = title;
    panel.append(photo, caption);
    document.body.append(panel);
    return panel;
  }

  function slide(panel, from, to, easing) {
    return panel.animate(
      [{ transform: `translateX(${from}%)` }, { transform: `translateX(${to}%)` }],
      { duration: 360, easing, fill: 'both' },
    ).finished;
  }

  const currentPage = new URL(location.href);
  if (currentPage.hash === marker) {
    currentPage.hash = '';
    history.replaceState(history.state, '', currentPage.href);
    if (!reducedMotion.matches && chapters[pageName(currentPage)]) {
      const panel = showPanel(chapters[pageName(currentPage)]);
      slide(panel, 0, 100, 'ease-in').then(() => panel.remove());
    }
  }

  document.querySelectorAll('.signature, .stops a, a.turn, .contents-grid a').forEach(link => {
    link.addEventListener('click', async event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || reducedMotion.matches || !link.matches('[href^="./"]')) return;

      const destination = new URL(link.href);
      const chapter = chapters[pageName(destination)];
      if (!chapter || destination.hash || destination.pathname === currentPage.pathname) return;

      event.preventDefault();
      if (document.querySelector('.story-cut')) return;
      const panel = showPanel(chapter);
      await slide(panel, -100, 0, 'ease-out');
      destination.hash = marker;
      location.assign(destination.href);
    });
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) document.querySelector('.story-cut')?.remove();
  });
})();
