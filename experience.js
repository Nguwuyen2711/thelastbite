(() => {
  const control = document.querySelector('#sound');
  if (!control) return;
  const base = new URL('.', document.currentScript.src);
  const music = new Audio(new URL('journey-score.mp3', base));
  music.loop = true;
  music.volume = .58;
  const read = key => { try { return sessionStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { sessionStorage.setItem(key, value); } catch {} };
  let enabled = read('journey-audio') === 'on';
  let context;
  const sync = () => {
    control.textContent = enabled ? 'Sound on' : 'Sound off';
    control.setAttribute('aria-pressed', String(enabled));
    control.title = 'Toggle the soundtrack and interaction sounds';
  };
  const play = () => { if (enabled && music.paused) music.play().catch(() => {}); };
  music.addEventListener('loadedmetadata', () => {
    music.currentTime = (Number(read('journey-position')) || 0) % music.duration;
  }, {once: true});
  control.onclick = () => {
    enabled = !enabled;
    write('journey-audio', enabled ? 'on' : 'off');
    sync();
    if (enabled) play(); else music.pause();
  };
  window.addEventListener('pagehide', () => {
    if (music.readyState) write('journey-position', String(music.currentTime));
    music.pause();
  });
  window.addEventListener('pageshow', () => {
    enabled = read('journey-audio') === 'on';
    sync();
    if (enabled) play(); else music.pause();
  });
  function duck() {
    music.volume = [...document.querySelectorAll('video')].some(video => !video.paused && !video.muted) ? .16 : .58;
  }
  ['play', 'pause', 'ended', 'volumechange'].forEach(type => document.addEventListener(type, duck, true));
  function cue(notes) {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) return;
    context ??= new AudioEngine();
    context.resume().catch(() => {});
    const start = context.currentTime;
    notes.forEach((frequency, index) => {
      const tone = context.createOscillator();
      const level = context.createGain();
      const at = start + index * .055;
      tone.type = 'sine';
      tone.frequency.value = frequency;
      level.gain.setValueAtTime(.001, at);
      level.gain.exponentialRampToValueAtTime(.085, at + .018);
      level.gain.exponentialRampToValueAtTime(.001, at + .15);
      tone.connect(level).connect(context.destination);
      tone.start(at);
      tone.stop(at + .16);
    });
  }
  document.addEventListener('click', event => {
    if (!event.isTrusted || !enabled || !(event.target instanceof Element)) return;
    play();
    const target = event.target.closest('button,a,summary,[role="button"]');
    if (!target || target === control || target.matches(':disabled,[aria-disabled="true"]')) return;
    if (target.closest('.contents-grid,.stops') || target.matches('a.turn')) cue([392, 523, 659]);
    else if (target.matches('summary')) cue([523, 392]);
    else if (target.closest('.prototype-actions')) cue([587, 784]);
    else cue([target.matches('a') ? 494 : 659]);
  }, true);
  sync();
  play();
})();
