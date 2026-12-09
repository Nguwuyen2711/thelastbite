const dimensions=[
 ['Behavior','Uses the bin on the usual route. The decision changes when disposal requires a crossing.',38,73],
 ['Mindset','The next errand already has their attention. Carrying the wrapper becomes another decision.',89,14],
 ['Motivation','A reward matters when it is something they expect to use.',89,40],
 ['Barrier','Before crossing, they may still be unsure whether their wrapper qualifies.',57,59],
 ['Opportunity','Show eligible packaging and where to find the bin while the customer can still change direction.',89,72]
];
const pins=document.querySelector('#pins'),menu=document.querySelector('#dimensions'),output=document.querySelector('#insight');
function selectDimension(index){
 document.querySelectorAll('[data-dimension]').forEach(button=>button.setAttribute('aria-pressed',Number(button.dataset.dimension)===index));
 output.textContent=dimensions[index][1];
}
dimensions.forEach(([label,copy,x,y],index)=>{
 for(const host of [pins,menu]){
  const button=document.createElement('button');button.dataset.dimension=index;
  button.textContent=host===pins?index+1:label;button.setAttribute('aria-label',label);
  button.setAttribute('aria-controls','insight');button.onclick=()=>selectDimension(index);
  if(host===pins){button.style.left=x+'%';button.style.top=y+'%'}host.append(button);
 }
 const item=document.createElement('li');item.textContent=label+' · '+copy;document.querySelector('#all-insights').append(item);
});
selectDimension(0);
const dialog=document.querySelector('#map-dialog');document.querySelector('#enlarge').onclick=event=>{event.preventDefault();dialog.showModal()};document.querySelector('#close-map').onclick=()=>dialog.close();
new ResizeObserver(entries=>document.documentElement.style.setProperty('--rail-h',entries[0].target.offsetHeight+'px')).observe(document.querySelector('.rail'));
const brands=[...document.querySelectorAll('.brand-dot')];
brands.forEach(b=>b.onclick=()=>{brands.forEach(el=>el.setAttribute('aria-pressed',el===b));document.querySelector('#brand-read').textContent=b.getAttribute('aria-label')+' · '+b.dataset.note});brands[1].click();
document.querySelector('#next-pin').onclick=()=>{const active=menu.querySelector('[aria-pressed=true]');selectDimension((Number(active.dataset.dimension)+1)%dimensions.length)};

document.querySelector('#campaign-shift').onclick=()=>{
 brands.forEach(b=>b.setAttribute('aria-pressed','false'));
 document.querySelector('#brand-read').textContent='Take Away Your Take Away asked customers to bin their packaging. Deal with the Trash adds an app deal for verified disposal, including eligible rivals’ wrappers. The location stays the same; what the customer receives changes.';
};
