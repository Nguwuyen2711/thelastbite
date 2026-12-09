const one = selector => document.querySelector(selector);
const rail = one('.rail');
new ResizeObserver(()=>document.documentElement.style.setProperty('--rail-height',rail.offsetHeight+'px')).observe(rail);
one('#play').onclick=()=>{const player=document.createElement('iframe');player.title='The Walk · McDonald’s Sverige';player.allow='autoplay; fullscreen; encrypted-media';player.allowFullscreen=true;player.src='https://www.youtube-nocookie.com/embed/ug_59Nvd3ug?autoplay=1';one('.screen').append(player);one('#play').hidden=true;one('#play').style.display='none';player.focus()};
document.querySelectorAll('[data-art]').forEach(b=>b.addEventListener('click',()=>one('#art-name').textContent=b.textContent));
const viewer=one('#viewer');one('#zoom').onclick=()=>{viewer.querySelector('img').src=one('#art').src;viewer.querySelector('img').alt=one('#art').alt;viewer.querySelector('p').textContent=one('#art-name').parentNode.textContent;viewer.showModal()};one('#close').onclick=()=>viewer.close();
