const dance = {
  title: 'Dance',
  length: '20 sec',
  caption: 'Här har vi ju en gammal takeaway som blir en maximal deal istället.',
  translation: 'Here’s some old takeaway packaging that turns into a great deal instead.',
  cue: 'Watch the visual gag',
  start: 3
};

const clips = {
  walk: {
    id: 'ug_59Nvd3ug',
    title: 'The Walk',
    length: '45 sec',
    image: './03_files/walk.jpg',
    format: '45-second YouTube film',
    caption: 'Vad är dealen med den här gamla takeawayen? Ja, en McFlurry till exempel.',
    translation: 'What’s the deal with this old takeaway? A McFlurry, for example.',
    views: '1,886,032', likes: '54', citation: '2024c', ending: 37,
    cue: 'Hear the joke',
    start: 0,
    hook: 'A casual question about a McFlurry sets up the deal. Construction noise and a duck mask the rival names. Viewers can supply the missing names themselves; the closing seconds carry the disposal rule.',
    action: 'The caption makes the reward concrete. The ending explains the next step: bin eligible takeaway packaging, including packaging from competitors, and use the app to claim a deal.',
    verdict: 'The reward is named in the opening exchange. Its disposal condition arrives at the end, so an early exit can separate the deal from the action.'
  },
  dance: {
    ...dance,
    id: 'pnfZCzx6BRE',
    image: './03_files/dance.jpg',
    format: '20-second standard YouTube upload',
    views: '362,034', likes: '17', citation: '2024a', ending: 15,
    hook: 'A dancer blocks the logo on an old takeaway carton. The visual interruption suits the playful caption, which presents discarded packaging as an opportunity for a deal.',
    action: 'The visual joke makes the rival packaging recognizable without naming the brand. The closing instruction connects correct disposal with the in-app reward.',
    verdict: 'The visual joke survives muted playback. The closing instruction carries the practical burden of explaining the scan.'
  },
  short: {
    ...dance,
    id: 'D6lXQZh3GcM',
    image: './03_files/dance-short.jpg',
    format: '20-second vertical YouTube Short',
    vertical: true,
    views: '84,913', likes: 'Unverified', citation: '2024b', ending: 15,
    hook: 'The same Dance execution appears in a vertical format for the Shorts feed. McDonald’s reuses the visual gag and the reward-led Swedish description.',
    action: 'The reward and the eligible-packaging instruction stay consistent with the standard upload. The change is distribution and framing: the same short creative also has an entry point in the vertical feed.',
    verdict: 'The vertical cut puts the carton in a phone-sized frame. Comparing its view count with the standard upload would also require comparable distribution.'
  }
};

const get = (id) => document.getElementById(id);
const buttons = [...document.querySelectorAll('[data-clip]')];
const tabs = [...document.querySelectorAll('[data-channel]')];
const poster = get('poster');
const play = get('play');
const film = get('film');
const translation = get('translate');
let active = 'walk';

function formatCaption(english) {
  const clip = clips[active];
  const caption = get('post-caption');
  caption.lang = english ? 'en' : 'sv';
  caption.textContent = english ? clip.translation : clip.caption;
  get('caption-lang').textContent = english ? 'English translation' : 'Swedish';
  translation.textContent = english ? 'Read in Swedish' : 'Read in English';
  translation.setAttribute('aria-pressed', String(english));
}

function chooseClip(key) {
  active = key;
  const clip = clips[key];
  const url = clip.vertical
    ? `https://www.youtube.com/shorts/${clip.id}`
    : `https://www.youtube.com/watch?v=${clip.id}`;
  film.querySelector('iframe')?.remove();
  film.classList.toggle('vertical', Boolean(clip.vertical));
  poster.src = clip.image;
  poster.alt = `Original campaign video thumbnail for ${clip.title}`;
  poster.hidden = false;
  play.hidden = false;
  play.setAttribute('aria-label', `Play ${clip.title} with sound`);
  get('runtime').textContent = clip.length;
  get('clip-title').textContent = clip.title;
  get('phone-format').textContent = clip.vertical ? 'YouTube Shorts' : 'YouTube';
  get('original').href = url;
  const source = get('post-source');
  source.href = url;
  source.textContent = `McDonald’s Sverige (${clip.citation})`;
  get('cue').textContent = clip.cue;
  get('post-title').textContent = clip.vertical ? 'Dance · YouTube Short' : clip.title;
  get('post-format').textContent = clip.format;
  get('post-views').textContent = clip.views;
  get('post-likes').textContent = clip.likes;
  get('compare-short').textContent = key === 'short'
    ? 'Compare with the standard upload'
    : 'See what changed in the Short';
  get('post-hook').textContent = clip.hook;
  get('post-action').textContent = clip.action;
  get('post-verdict').textContent = clip.verdict;
  formatCaption(translation.getAttribute('aria-pressed') === 'true');
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.clip === key));
  }
}

function playClip(start = 0) {
  const clip = clips[active];
  film.querySelector('iframe')?.remove();
  const video = document.createElement('iframe');
  video.title = `McDonald’s Sverige campaign video: ${clip.title}`;
  video.src = `https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1&rel=0&start=${start}`;
  video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  video.allowFullscreen = true;
  poster.hidden = true;
  play.hidden = true;
  film.append(video);
  video.focus({ preventScroll: true });
}

function selectChannel(channel) {
  for (const tab of tabs) {
    const isSelected = tab.dataset.channel === channel;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    get(`${tab.dataset.channel}-panel`).hidden = !isSelected;
  }
  if (channel === 'tiktok') chooseClip(active);
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener('click', () => selectChannel(tab.dataset.channel));
  tab.addEventListener('keydown', (event) => {
    const targets = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectChannel(tabs[target].dataset.channel);
    tabs[target].focus();
  });
}
for (const button of buttons) {
  button.addEventListener('click', () => chooseClip(button.dataset.clip));
}
translation.addEventListener('click', () => formatCaption(translation.getAttribute('aria-pressed') === 'false'));
play.addEventListener('click', () => playClip());
get('cue').addEventListener('click', () => playClip(clips[active].start));
get('end-cue').addEventListener('click', () => {
  playClip(clips[active].ending);
  if (window.matchMedia('(max-width: 720px)').matches) film.scrollIntoView({ block: 'center' });
});
get('compare-short').addEventListener('click', () => {
  chooseClip(active === 'short' ? 'dance' : 'short');
  if (window.matchMedia('(max-width: 720px)').matches) film.scrollIntoView({ block: 'center' });
});
chooseClip('walk');

const imcButtons = [...document.querySelectorAll('[data-imc]')];

function showImcStep(selected) {
  for (const button of imcButtons) {
    const isSelected = button === selected;
    button.setAttribute('aria-pressed', String(isSelected));
    get(button.getAttribute('aria-controls')).hidden = !isSelected;
  }
}

for (const button of imcButtons) {
  button.addEventListener('click', () => showImcStep(button));
}
if (imcButtons.length) showImcStep(imcButtons[0]);

const impactChart = document.querySelector('.scorecard');
if (impactChart && 'IntersectionObserver' in window) {
  impactChart.classList.add('chart-ready');
  const observer = new IntersectionObserver(([entry], currentObserver) => {
    if (!entry.isIntersecting) return;
    impactChart.classList.add('chart-visible');
    currentObserver.disconnect();
  }, { threshold: 0.25 });
  observer.observe(impactChart);
}

for (const link of document.querySelectorAll('[data-audit-channel]')) {
  link.addEventListener('click', () => {
    selectChannel(link.dataset.auditChannel);
    get(`${link.dataset.auditChannel}-tab`).focus({ preventScroll: true });
  });
}
