// Native scrolling and touch scrolling are the primary navigation gestures.
controls.style.display='none';
document.querySelectorAll('.turn-sheet').forEach(e=>e.remove());
const hint=document.createElement('p');hint.className='scroll-guide';hint.textContent='Role para folhear · Esc para fechar';main.prepend(hint);
const dock=document.createElement('div');dock.className='stage-folder';dock.setAttribute('aria-hidden','true');dock.innerHTML='<span class="stage-paper"></span><span class="stage-front">Emilly Araujo</span>';document.body.append(dock);
dock.removeAttribute('aria-hidden');dock.setAttribute('role','button');dock.tabIndex=0;dock.setAttribute('aria-label','Recolher documentos e voltar à pasta');
let returning=false;
function returnToCover(){
 if(returning||main.hidden)return;returning=true;
 const bounds=dock.getBoundingClientRect();
 const flying=dock.cloneNode(true);flying.removeAttribute('role');flying.removeAttribute('tabindex');flying.setAttribute('aria-hidden','true');flying.classList.add('returning-folder');document.body.append(flying);
 flying.style.cssText=`position:fixed;display:block;left:${bounds.left}px;top:${bounds.top}px;right:auto;bottom:auto;width:${bounds.width}px;height:${bounds.height}px;z-index:200;pointer-events:none;`;
 document.body.classList.add('returning-archive');
 const duration=reduced.matches?0:750;
 const width=Math.min(innerWidth*.8,710);const scale=width/bounds.width;
 const animation=flying.animate([{transform:'rotate(-7deg)',opacity:1},{transform:`translate(${innerWidth/2-bounds.left-bounds.width/2}px,${innerHeight/2-bounds.top-bounds.height/2}px) scale(${scale}) rotate(-7deg)`,opacity:1}],{duration,easing:'cubic-bezier(.22,.7,.15,1)',fill:'forwards'});
 animation.finished.then(()=>{controls.querySelector('.close-archive').click();document.body.classList.remove('returning-archive');flying.remove();window.scrollTo({top:0,behavior:'instant'});returning=false;});
}
dock.addEventListener('click',returnToCover);dock.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();returnToCover();}});
const stageObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){dock.classList.remove('extracting');void dock.offsetWidth;dock.classList.add('extracting');}}},{threshold:0.12});
sheets.forEach(s=>stageObserver.observe(s));
function revealArchive(){sheets.forEach(s=>{s.hidden=false;s.classList.add('archive-sheet');});controls.hidden=true;main.tabIndex=-1;main.focus({preventScroll:true});}
new MutationObserver(()=>{if(!main.hidden)revealArchive()}).observe(main,{attributes:true,attributeFilter:['hidden']});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(main.hidden)return;revealArchive();const target=document.getElementById(a.hash.slice(1));target?.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!main.hidden){controls.querySelector('.close-archive').click();window.scrollTo(0,0);}});
document.querySelectorAll('.folder').forEach(f=>{f.querySelector('.grid').hidden=false;f.classList.add('is-open');f.querySelector('.folder-toggle').hidden=true;});
let frame=0,px=.5,py=.5;
function paint(){frame=0;document.body.style.setProperty('--light-x',`${35+px*30}%`);document.body.style.setProperty('--light-y',`${20+py*30}%`);cover.style.setProperty('--rx',`${(py-.5)*-9}deg`);cover.style.setProperty('--ry',`${(px-.5)*12}deg`);
 sheets.forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const progress=Math.max(0,Math.min(1,(r.top-innerHeight*.12)/(innerHeight*.75)));s.style.setProperty('--extract-scale',reduced.matches?'1':String(1-progress*.78));s.style.setProperty('--extract-x',reduced.matches?'0px':`${progress*innerWidth*.27}px`);s.style.setProperty('--extract-angle',reduced.matches?'0deg':`${progress*-14}deg`);s.style.setProperty('--extract-opacity',String(1-progress*.35));});}
function queue(){if(!frame)frame=requestAnimationFrame(paint)}
addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;px=e.clientX/innerWidth;py=e.clientY/innerHeight;queue()},{passive:true});addEventListener('scroll',queue,{passive:true});reduced.addEventListener('change',()=>{px=py=.5;queue()});queue();
