(()=>{
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];let ac;
 const read=k=>{try{return sessionStorage.getItem(k)}catch{return null}},write=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
 const film=q('#opening-film'),toggle=q('#film-toggle');
 if(film){const sync=()=>toggle.textContent=film.paused?'Play opening film':'Pause opening film';film.addEventListener('play',sync);film.addEventListener('pause',sync);toggle.onclick=()=>film.paused?film.play().catch(sync):film.pause();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)film.play().catch(sync);}
 function group(arr,action){arr.forEach((b,i)=>b.onclick=()=>{arr.forEach(o=>o.setAttribute('aria-pressed',o===b));action(b,i)})}
 group(all('[data-choice="wrapper"]'),(b,i)=>{write('bag-wrapper',i?'left':'binned');q('#wrapper-photo').src=i?'./05_files/street.webp':'./05_files/bin.webp';q('#wrapper-photo').alt=i?'Takeaway packaging left on a bench':'Takeaway cup held over a bin';q('#wrapper-result').textContent=i?'The wrapper stays in shared space. Would an immediate reward make the detour worth taking?':'Your wrapper enters waste collection. If you were already heading there, what did the reward change?';});
 group(all('[data-choice="segment"]'),(b,i)=>{q('#segment-result').textContent=i?'The routine binner already intends to carry the wrapper. The offer adds a reason to scan it.':'The inconsistent binner weighs the detour against the next errand. A visible bin and a usable offer could tip that choice.';});
 const artworkDirectory = new URL('.', document.currentScript.src);
 group(all('[data-art]'), b => {
  const artwork = q('#art');
  artwork.src = new URL('campaign-' + b.dataset.art + '.webp', artworkDirectory);
  artwork.alt = 'Original campaign creative outside ' + b.textContent;
 });
 group(all('[data-info]'),b=>q('.person output').textContent=b.dataset.info);q('[data-info]')?.click();
 if(q('#memory'))q('#memory').textContent=read('bag-wrapper')==='left'?'You left the wrapper in the opening scene. What would make the walk worthwhile?':read('bag-wrapper')==='binned'?'You chose the bin at the start. Would the deal change disposal, or just give you a reason to scan?':'Think back to the wrapper after lunch. Would the reward change where it ends up?';
 group(all('[data-final]'),(b,i)=>q('#closing-answer').textContent=i?'A reward can register a claim even when disposal stays the same.':'A changed decision is where litter prevention becomes plausible. Street-level evidence would test whether it happened.');
})();
document.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>document.querySelectorAll('[data-info]')[+b.dataset.pin]?.click());
const mapNotes=['At the restaurant · Sorting stations give customers a place to separate packaging.','At the restaurant · Reusable dine-in cups change the packaging customers use on site.','At a return point · Returning eligible containers recovers a deposit paid earlier.','At a street bin · Verified disposal unlocks a new deal, even for eligible rival packaging.'];
document.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-map]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelector('.map-read output').textContent=mapNotes[+b.dataset.map]});
document.querySelector('[data-map]')?.click();
