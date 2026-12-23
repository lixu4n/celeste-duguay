(() => {
const skillMaps=[...document.querySelectorAll('.skillMap')];
const skillLines=skillMaps.map(map=>Array.from(map.querySelectorAll('line'),line=>({
 line, x:+line.getAttribute('x1'), y:+line.getAttribute('y1'),
 endX:+line.getAttribute('x2'),endY:+line.getAttribute('y2')
})));
let drawing;
function connectStars(index){
 cancelAnimationFrame(drawing);
 const lines=skillLines[index];
 const start=performance.now();
 function frame(now){
  const elapsed=matchMedia('(prefers-reduced-motion: reduce)').matches?Infinity:now-start;
  lines.forEach(({line,x,y,endX,endY},i)=>{
   const t=Math.min(1,Math.max(0,elapsed/200-i));
   line.setAttribute('x2',x+(endX-x)*t);
   line.setAttribute('y2',y+(endY-y)*t);
  });
  if(elapsed<lines.length*200)drawing=requestAnimationFrame(frame);
 }
 frame(start);
}
const skillView=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){
  skillView.disconnect();
  connectStars(skillMaps[0].hidden?1:0);
 }
},{threshold:.15});
skillView.observe(skillMaps[0]);
function switchSkills(){
 const i=skillMaps[0].hidden?0:1;
 skillMaps.forEach((map,j)=>map.hidden=i!==j);
 skillView.disconnect();connectStars(i);
 document.querySelector('#skills .skyNav strong').textContent=skillMaps[i].getAttribute('aria-label');
 document.querySelector('#skills .skyNav+small').textContent=i?'Orion':'Pegasus';
}
document.querySelectorAll('#skills .skyNav button').forEach(btn=>btn.onclick=switchSkills);
const surface=document.documentElement;
const paletteButtons=[...document.querySelectorAll('.palettes button')];
const stars=[
 ['Cassiopeia',[[44,76],[100,154],[157,85],[222,136],[277,49]],'01234'],
 ['Cygnus',[[71,42],[138,91],[181,129],[216,157],[251,187],[68,165],[212,31]],'01234 516'],
 ['Orion',[[114,48],[164,27],[211,63],[177,114],[158,119],[139,124],[102,183],[195,196]],'0123450 5673'],
 ['Lyra',[[93,36],[147,74],[109,103],[159,188],[200,157]],'0120 2341'],
 ['Pegasus',[[86,117],[150,46],[231,102],[171,176],[57,76],[39,39],[250,159],[282,166]],'01230 045 267'],
 ['Scorpius',[[271,45],[246,69],[220,89],[203,125],[184,169],[140,185],[89,174],[63,146],[81,122],[113,127]],'0123456789'],
 ['Céleste',[[186,86],[229,46],[206,23],[150,36],[91,90],[73,151],[104,184],[172,177],[244,126]],'']
];

const chart=document.querySelector('.chart');
const dust=Array.from({length:74},(_,i)=>'<circle cx="'+(10+((i*137.53)%300))+'" cy="'+(9+(i*i*13.17)%200)+'" r="'+(.4+i%4*.2)+'" opacity="'+(.13+i%5*.08)+'"/>').join('');
const field='<svg xmlns="http://www.w3.org/2000/svg" width="440" height="320" viewBox="0 0 320 220" preserveAspectRatio="none" fill="#fffaf1">'+dust+'</svg>';
surface.style.setProperty('--stardust','url("data:image/svg+xml,'+encodeURIComponent(field)+'")');
const skyNotes={
 Cassiopeia:'Five bright stars trace a wide W in the northern sky.',
 Cygnus:'A swan spreads its wings across the Milky Way.',
 Orion:'Three stars in a row mark the hunter’s belt.',
 Lyra:'Vega shines at the tip of a celestial lyre.',
 Pegasus:'Four stars form the Great Square of the winged horse.',
 'Céleste':'A constellation of her own, drawn between curiosity and creation.',
 Scorpius:'A curl of stars traces the scorpion’s tail.'
};
const tagStars=[
 [[0,-1],[1,1],[4,-1]],
 [[0,-1],[5,1],[6,-1]],
 [[1,-1],[6,1],[7,-1]],
 [[0,-1],[3,1],[4,-1]],
 [[0,1],[1,-1],[7,1]],
 [[8,-1],[5,1],[0,-1]],
 [[2,-1],[6,1],[8,1]]
];
function drawSky(index){
 const [label,points,paths]=stars[index], button=paletteButtons[index];
 document.querySelectorAll('.starLinks > *').forEach((tag,i)=>{
   const [star,side]=tagStars[index][i];
   const [x,y]=points[star];
   tag.style.setProperty('--x',(x+20)/360*100+'%');
   tag.style.setProperty('--y','calc('+((y+32)/284*100)+'% + '+(side*32)+'px)');
   tag.classList.toggle('below',side>0);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
     tag.animate([{opacity:0},{opacity:1}],{duration:360,delay:100+i*90,fill:'backwards'});
 });
 document.querySelector('#starName').textContent=label;
 document.querySelector('#skyNote').textContent=skyNotes[label];
 const lines=index===6?'<path class="trace" pathLength="1" d="M186 86 Q219 76 229 46 Q233 23 206 23 Q178 22 150 36 Q111 55 91 90 Q69 126 73 151 Q77 179 104 184 Q135 190 172 177 Q211 161 244 126" fill="none" stroke="#fffaf5" stroke-width="1.6"/>':paths.split(' ').map(seq=>'<polyline class="trace" pathLength="1" points="'+[...seq].map(i=>points[i].join(',')).join(' ')+'" fill="none" stroke="#fff8e6" stroke-opacity=".65" stroke-width="1"/>').join('');
 const lights=points.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="18" fill="url(#bloom)"/><circle r="2.5"/>'+(i%2===0?'<path d="M0 -11 Q1 -1 8 0 Q1 1 0 11 Q-1 1 -8 0 Q-1 -1 0 -11"/>':'')+'</g>').join('');
 chart.innerHTML='<defs><radialGradient id="bloom"><stop stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><g fill="#fffaf1">'+dust+lines+lights+'</g>';
}
paletteButtons.forEach((b,i)=>b.setAttribute('aria-label',stars[i][0]+' · '+b.title));
document.querySelectorAll('.sky .skyNav button').forEach((b,i)=>b.onclick=()=>{
 const current=paletteButtons.findIndex(el=>el.title===surface.dataset.palette);
 paletteButtons[(current+(i?1:-1)+paletteButtons.length)%paletteButtons.length].click();
});
function choosePalette(name){
 if(!paletteButtons.some(b=>b.title===name))name='Opal';
 surface.dataset.palette=name;
 paletteButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.title===name)));
 document.querySelector('#secret').setAttribute('aria-pressed',String(name==='Blush'));

 const selected=paletteButtons.find(b=>b.title===name);
 if(!selected.querySelector('.ring'))selected.insertAdjacentHTML('beforeend','<svg class="ring" aria-hidden="true" width="42" height="42" viewBox="0 0 42 42"><circle cx="21" cy="21" r="18.75" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100"/></svg>');
 const ring=selected.querySelector('.ring circle');
 ring.getAnimations().forEach(animation=>animation.cancel());
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   ring.animate([{strokeDashoffset:'100',opacity:0},{strokeDashoffset:'99',opacity:1,offset:.04},{strokeDashoffset:'0',opacity:1}],{duration:650,easing:'ease-in-out'});
 drawSky(paletteButtons.findIndex(b=>b.title===name));
}
let initialPalette=surface.dataset.palette;
try{initialPalette=initialPalette||localStorage.getItem('celestePalette')}catch{}
choosePalette(location.hash==='#celeste'?'Blush':initialPalette);
document.querySelector('#secret').onclick=()=>{
 choosePalette('Blush');
 try{localStorage.setItem('celestePalette','Blush')}catch{}
 if(matchMedia('(max-width:800px)').matches)document.querySelector('.sky').scrollIntoView({block:'center'});
};
window.addEventListener('hashchange',()=>{if(location.hash==='#celeste')document.querySelector('#secret').click()});
paletteButtons.forEach(b=>b.onclick=()=>{
 choosePalette(b.title);
 try{localStorage.setItem('celestePalette',b.title)}catch{}
});


if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
let observer=new IntersectionObserver(entries=>entries.forEach(e=>{
if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'none'}],{duration:700,easing:'ease-out'});observer.unobserve(e.target)}
}),{rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('article').forEach(el=>observer.observe(el))
const bubbles=new IntersectionObserver(entries=>{
 entries.filter(entry=>entry.isIntersecting).forEach(({target},i)=>{
  bubbles.unobserve(target);
  target.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'translateY(0)'}],
    {duration:680,delay:i*100,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
 });
},{rootMargin:'0px 0px -3% 0px'});
document.querySelectorAll('#projects .project').forEach(el=>bubbles.observe(el));
}
})();
