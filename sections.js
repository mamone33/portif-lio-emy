// Six sequential sections; the presentation is the primary landing page.
document.querySelectorAll('.page-collage').forEach(e=>e.remove());
hero.innerHTML=`<div class="presentation-meta"><span>Emilly Araújo</span><span>Audiovisual</span></div><div class="presentation-folder"><span class="folder-label">Arquivo criativo</span><div class="presentation-sheet"><small>Captação & edição de vídeo</small><h1>Portfólio</h1><p>Emilly Araújo</p></div><span class="folder-inscription">Histórias que ganham vida.</span><span class="metal-clip" aria-hidden="true"></span></div>`;
const bio=about.querySelector('div');bio.classList.add('bio-copy');
const portrait=document.createElement('div');portrait.className='portrait-placeholder';portrait.setAttribute('role','img');portrait.setAttribute('aria-label','Espaço reservado para a foto da Emilly');portrait.innerHTML='<span class="portrait-head"></span><span class="portrait-body"></span><small>Foto da Emilly</small>';about.prepend(portrait);
const services=document.createElement('div');services.className='service-pills';services.innerHTML='<span>Captação de vídeos</span><span>Edição de vídeos</span><span>Conteúdo para marcas</span>';bio.querySelector('h2').after(services);
[capture,editing].forEach((page,i)=>{page.querySelector('.cat-title').innerHTML=i?'Edição':'Captação';page.querySelectorAll('.thumb').forEach((thumb,n)=>{thumb.classList.add('phone-window');const caption=document.createElement('span');caption.className='media-caption';caption.textContent='Prévia do vídeo';thumb.append(caption);});});
pricing.innerHTML='<div class="office-sheet"><div class="office-clip" aria-hidden="true"></div><span class="chapter">Serviços & investimento</span><h1>Vamos dar forma<br>à sua ideia.</h1><div class="office-placeholder" role="img" aria-label="Espaço reservado para imagem de bastidores"><span>Bastidores<br><i>do processo criativo</i></span></div><div class="price-note"><h2>Valores</h2><p>Os serviços e pacotes serão apresentados aqui em breve.</p></div></div>';
contact.querySelector('h2').innerHTML='Vamos criar<br><em>juntos?</em>';
const contactPaper=document.createElement('div');contactPaper.className='contact-paper';contactPaper.setAttribute('aria-hidden','true');contactPaper.innerHTML='<span>Obrigada<br><i>pela visita.</i></span>';contact.prepend(contactPaper);
// The organizer itself is the navigation. Its miniatures remain within reach.
collection.hidden=false;main.hidden=true;pages.forEach(p=>p.hidden=true);back.hidden=true;
const hint=document.createElement('p');hint.className='organizer-hint';hint.textContent='Escolha uma pasta para explorar';collection.append(hint);
for(const [i,folder] of [...rack.children].entries()){
 folder.addEventListener('click',e=>{if(!main.hidden&&selected===i){e.stopImmediatePropagation();closeFile();}},true);
}
let touchStart;
main.addEventListener('touchstart',e=>{touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
main.addEventListener('touchend',e=>{if(!touchStart)return;const dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>90&&Math.abs(dx)>Math.abs(dy)*2)openFile(Math.max(0,Math.min(5,selected+(dx<0?1:-1))));},{passive:true});
addEventListener('keydown',e=>{if(main.hidden||e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();openFile(Math.max(0,Math.min(5,selected+(e.key==='ArrowRight'?1:-1))));}});
