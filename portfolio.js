(() => {
'use strict';
const themeControl=document.createElement('div');themeControl.className='theme-control';
themeControl.innerHTML='<label for="portfolio-theme">Paleta</label><select id="portfolio-theme"><option value="reference">Original · azul e rosa</option><option value="gold">Dourado · vinho e preto</option></select>';
document.body.append(themeControl);
const themeSelect=themeControl.querySelector('select');
themeSelect.value=document.documentElement.dataset.theme==='gold'?'gold':'reference';
themeSelect.addEventListener('change',()=>{document.documentElement.dataset.theme=themeSelect.value;try{localStorage.setItem('emilly-theme',themeSelect.value)}catch{}});
const main=document.querySelector('main');
const effects=window.portfolioEffects;
const hero=document.querySelector('#hero'),about=document.querySelector('#sobre'),portfolio=document.querySelector('#portfolio'),contact=document.querySelector('#contato');
const capture=document.createElement('section'),editing=document.createElement('section'),pricing=document.createElement('section');
capture.id='captacao';editing.id='edicao';pricing.id='valores';
[...portfolio.querySelectorAll('.cat-header')].forEach((head,i)=>{[capture,editing][i].append(head,head.nextElementSibling)});
portfolio.replaceWith(capture,editing,pricing);
main.querySelector('.stripe')?.remove();
document.querySelectorAll('.camera-stage,.about-photo').forEach(e=>e.remove());
const bio=about.querySelector('div');bio.classList.add('bio-copy');
const portrait=document.createElement('div');portrait.className='portrait-placeholder';portrait.setAttribute('role','img');portrait.setAttribute('aria-label','Espaço reservado para a foto da Emilly');portrait.innerHTML='<span class="portrait-head"></span><span class="portrait-body"></span><small>Foto da Emilly</small>';about.prepend(portrait);
const services=document.createElement('div');services.className='service-pills';services.innerHTML='<span>Captação de vídeos</span><span>Edição de vídeos</span><span>Conteúdo para marcas</span>';bio.querySelector('h2').after(services);
const signature=document.createElement('p');signature.className='bio-signature';signature.textContent='Emilly Araújo';portrait.append(signature);
[capture,editing].forEach((page,i)=>{page.querySelector('.cat-title').innerHTML=i?'Edição':'Captação';page.querySelectorAll('.thumb').forEach((thumb,n)=>{thumb.classList.add('phone-window');const caption=document.createElement('span');caption.className='media-caption';caption.textContent='Prévia do vídeo';thumb.append(caption);});});
pricing.innerHTML='<div class="office-sheet"><div class="office-clip" aria-hidden="true"></div><span class="chapter">Serviços & investimento</span><h1>Vamos dar forma<br>à sua ideia.</h1><div class="office-placeholder" role="img" aria-label="Espaço reservado para imagem de bastidores"><span>Bastidores<br><i>do processo criativo</i></span></div><div class="price-note"><h2>Valores</h2><p>Os serviços e pacotes serão apresentados aqui em breve.</p></div></div>';
contact.querySelector('h2').innerHTML='Vamos criar<br><em>juntos?</em>';
const contactPaper=document.createElement('div');contactPaper.className='contact-paper';contactPaper.setAttribute('aria-hidden','true');contactPaper.innerHTML='<span>Obrigada<br><i>pela visita.</i></span>';contact.prepend(contactPaper);
const pages=[about,capture,editing,pricing];pages.push(contact);
const labels=['Emilly Araújo','Captação','Edição','Valores','Contato'];
const stage=document.createElement('section');stage.className='archive-stage';stage.setAttribute('aria-label','Portfólio de Emilly Araújo');
stage.innerHTML=`<div class="archive-brand"><span>Emilly Araújo</span><span>Audiovisual & criação</span></div><div class="parent-folder"><div class="folder-back" aria-hidden="true"></div><div class="subfolder-rack" aria-label="Subpastas do portfólio"></div><button class="parent-cover" type="button" aria-expanded="false" aria-label="Abrir pasta principal do portfólio"><span class="parent-tab">Arquivo criativo</span><span class="cover-stamp"><small>Captação & edição de vídeo</small><strong>Portfólio</strong><span>Emilly Araújo</span></span><span class="cover-note">Um olhar. Muitas histórias.</span><span class="cover-clip" aria-hidden="true"></span></button></div><p class="archive-hint">Toque na pasta para descobrir o que tem dentro</p>`;
const rack=stage.querySelector('.subfolder-rack'),cover=stage.querySelector('.parent-cover'),folder=stage.querySelector('.parent-folder');
labels.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.className='subfolder';b.style.setProperty('--i',i);b.innerHTML=`<span class="subfolder-tab">${label}</span><span class="subfolder-title">${label}</span><span class="subfolder-index">0${i+1}</span>`;b.setAttribute('aria-label','Abrir subpasta '+label);b.setAttribute('aria-expanded','false');b.addEventListener('click',()=>showPage(i));rack.append(b)});
main.before(stage);
const holder=document.createElement('button');holder.type='button';holder.className='folder-holder';holder.innerHTML='<span>Portfólio</span><small>Emilly Araújo</small>';holder.setAttribute('aria-label','Guardar documento e voltar às subpastas');main.after(holder);
let state='closed',active=0,busy=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
async function animate(el,frames,duration=550){if(reduced.matches||!el.animate)return;try{await el.animate(frames,{duration,easing:'cubic-bezier(.16,1,.3,1)'}).finished}catch{}}
function render(next){state=next;document.body.dataset.archive=next;stage.hidden=next==='detail';main.hidden=next!=='detail';holder.hidden=next!=='detail';cover.setAttribute('aria-expanded',String(next==='open'));cover.setAttribute('aria-label',next==='open'?'Fechar pasta principal':'Abrir pasta principal do portfólio');rack.inert=next!=='open';stage.querySelector('.archive-hint').textContent=next==='closed'?'Toque na pasta para descobrir o que tem dentro':'Escolha uma subpasta · toque na capa para guardar';pages.forEach((p,i)=>p.hidden=next!=='detail'||i!==active);[...rack.children].forEach((b,i)=>b.setAttribute('aria-expanded',String(next==='detail'&&i===active)));effects?.refresh();}
cover.addEventListener('click',()=>{if(busy)return;render(state==='closed'?'open':'closed')});
async function showPage(i){
 if(busy||i<0||i>=pages.length||state==='detail'&&i===active)return;
 busy=true;const previous=active;const fromDetail=state==='detail';
 try{
  const rect=rack.children[i].getBoundingClientRect();
  const swap=()=>{active=i;render('detail');effects?effects.scrollTo(0,true):window.scrollTo(0,0);return pages[i];};
  if(fromDetail&&effects?.turnFolder){await effects.turnFolder(pages[previous],labels[i],swap);}
  else{
   if(!fromDetail)await animate(rack.children[i],[{transform:'translateY(0)'},{transform:'translateY(-80px) rotateY(-7deg)'}],300);
   swap();if(effects)await effects.extract(pages[i],rect);
  }
  pages[i].focus({preventScroll:true});effects?.refresh();
 }finally{busy=false;lastTurn=performance.now();}
}
async function storePage(){if(busy)return;busy=true;try{await animate(pages[active],[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(90px) scale(.85)'}],300);render('open');effects?effects.scrollTo(0,true):window.scrollTo(0,0);rack.children[active].focus({preventScroll:true});}finally{busy=false}}
holder.addEventListener('click',storePage);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(state==='detail')storePage();else if(state==='open'){render('closed');cover.focus();}}});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const index=a.hash==='#portfolio'?1:pages.findIndex(p=>'#'+p.id===a.hash);if(index>=0){e.preventDefault();showPage(index)}}));
let frame=0;
folder.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch'||frame)return;frame=requestAnimationFrame(()=>{const r=folder.getBoundingClientRect();folder.style.setProperty('--tilt-x',`${-(e.clientY-r.top-r.height/2)/r.height*8}deg`);folder.style.setProperty('--tilt-y',`${(e.clientX-r.left-r.width/2)/r.width*10}deg`);frame=0;});});folder.addEventListener('pointerleave',()=>{folder.style.setProperty('--tilt-x','0deg');folder.style.setProperty('--tilt-y','0deg')});
pages.forEach((p,i)=>{p.classList.add('collection-page');p.tabIndex=-1;p.setAttribute('aria-label',labels[i]);});
// Turn only after the current document has been fully read.
let lastTurn=0,wheelIntent=0,lastWheel=0,lastDirection=0,touchStart=null;
function boundary(direction){return direction>0?scrollY+innerHeight>=document.documentElement.scrollHeight-4:scrollY<=4;}
addEventListener('wheel',e=>{
 if(state!=='detail'||e.ctrlKey||e.target.closest('select,input,textarea'))return;
 const direction=Math.sign(e.deltaY);if(!direction||!boundary(direction))return;
 const next=active+direction;if(next<0||next>=pages.length)return;
 e.preventDefault();e.stopImmediatePropagation();
 const now=performance.now();if(busy||now-lastTurn<1000)return;
 if(now-lastWheel>220||direction!==lastDirection)wheelIntent=0;lastWheel=now;lastDirection=direction;wheelIntent+=Math.abs(e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
 if(wheelIntent>100){wheelIntent=0;showPage(next);}
},{passive:false,capture:true});
addEventListener('touchstart',e=>{if(e.touches.length===1)touchStart={y:e.touches[0].clientY,top:scrollY,bottom:scrollY+innerHeight>=document.documentElement.scrollHeight-4};},{passive:true});
addEventListener('touchend',e=>{if(!touchStart||state!=='detail')return;const dy=touchStart.y-e.changedTouches[0].clientY;const direction=Math.sign(dy);if(Math.abs(dy)>70&&(direction>0?touchStart.bottom:touchStart.top<=4)&&performance.now()-lastTurn>800&&!e.target.closest('a,button,select'))showPage(active+direction);touchStart=null;},{passive:true});
addEventListener('keydown',e=>{if(state!=='detail'||e.target.closest('input,textarea,select'))return;const direction=['PageDown','ArrowDown'].includes(e.key)?1:['PageUp','ArrowUp'].includes(e.key)?-1:0;if(direction&&boundary(direction)){e.preventDefault();showPage(active+direction);}});
pages.forEach((p,i)=>{const hint=document.createElement('p');hint.className='folder-scroll-hint';hint.textContent=i<pages.length-1?`Continue rolando para ${labels[i+1]} ↓`:'Fim do arquivo · toque na pasta para voltar';p.append(hint);});
// Individual CSS rotate preserves each object's existing rotation and animation.
document.querySelectorAll('.bio-copy,.portrait-placeholder,.grid,.office-sheet,.contact-inner').forEach(el=>{
 el.classList.add('cursor-depth');
 el.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--axis-x',-y);el.style.setProperty('--axis-y',x);el.style.setProperty('--tilt-angle',`${Math.hypot(x,y)*9}deg`);el.style.setProperty('--light-x',`${(x+.5)*100}%`);});
 el.addEventListener('pointerleave',()=>{el.style.setProperty('--tilt-angle','0deg');el.style.setProperty('--light-x','50%');});
});
hero.remove();document.querySelector('#topnav').hidden=true;document.querySelector('footer').hidden=true;
render('closed');
})();
