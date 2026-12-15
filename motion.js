const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const main=document.querySelector('main');
const cover=document.createElement('section');cover.className='archive-entry';
cover.innerHTML=`<div class="desk-note">Um arquivo de histórias.<br>Feito para ser aberto.</div><button class="archive-cover" aria-expanded="false" aria-controls="archive-content"><span class="archive-tab">Emilly Araujo / Portfólio</span><span class="paper-edge"></span><span class="cover-face"><span class="cover-stamp">Filmmaker & editora de vídeo</span><span class="cover-title">Histórias<br>em <i>movimento.</i></span><span class="cover-label">O arquivo criativo de<br><strong>Emilly Araujo</strong></span><span class="cover-star">✳</span><span class="cover-action">Abrir meu portfólio ↗</span></span></button><p class="desk-caption">Captação · Edição · Narrativas</p>`;
main.before(cover);main.id='archive-content';main.hidden=true;
document.querySelector('nav').hidden=true;document.querySelector('footer').hidden=true;
const sheets=[...main.querySelectorAll(':scope > section')];
const stripe=main.querySelector('.stripe');if(stripe)stripe.hidden=true;
const controls=document.createElement('div');controls.className='archive-controls';controls.hidden=true;
const names=['Apresentação','Sobre a Emy','Projetos','Vamos criar'];
controls.innerHTML='<button type="button" class="close-archive">← Fechar arquivo</button><div class="sheet-tabs">'+sheets.map((s,i)=>`<button type="button" data-sheet="${i}">${names[i]||s.id}</button>`).join('')+'</div><span class="sheet-counter"></span>';
main.before(controls);let active=0;
function showSheet(index){active=Math.max(0,Math.min(sheets.length-1,index));sheets.forEach((s,i)=>{s.hidden=i!==active;s.classList.add('archive-sheet');});controls.querySelectorAll('[data-sheet]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));controls.querySelector('.sheet-counter').textContent=`${active+1} / ${sheets.length}`;window.scrollTo({top:0,behavior:'instant'});}
controls.querySelectorAll('[data-sheet]').forEach(b=>b.addEventListener('click',()=>showSheet(Number(b.dataset.sheet))));
const openButton=cover.querySelector('button');let opening=false;
openButton.addEventListener('click',()=>{if(opening)return;opening=true;openButton.setAttribute('aria-expanded','true');cover.classList.add('opening');setTimeout(()=>{cover.hidden=true;main.hidden=false;controls.hidden=false;document.body.classList.add('archive-open');showSheet(0);controls.querySelector('[data-sheet]').focus();opening=false;},reduced.matches?0:850);});
controls.querySelector('.close-archive').addEventListener('click',()=>{main.hidden=true;controls.hidden=true;cover.hidden=false;cover.classList.remove('opening');document.body.classList.remove('archive-open');openButton.setAttribute('aria-expanded','false');openButton.focus();});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const index=sheets.findIndex(s=>'#'+s.id===a.getAttribute('href'));if(index>=0&&!main.hidden){e.preventDefault();showSheet(index);}}));
sheets.forEach((sheet,i)=>{const next=document.createElement('button');next.className='turn-sheet';next.textContent=i<sheets.length-1?'Próxima folha →':'Voltar à apresentação ↗';next.addEventListener('click',()=>showSheet((i+1)%sheets.length));sheet.append(next);});
cover.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=cover.getBoundingClientRect();cover.style.setProperty('--tilt',`${(e.clientX/r.width-.5)*5}deg`)});
cover.addEventListener('pointerleave',()=>cover.style.setProperty('--tilt','0deg'));
document.querySelectorAll('.cat-header').forEach((header,index)=>{
 const grid=header.nextElementSibling;
 if(!grid?.classList.contains('grid'))return;
 const title=header.querySelector('.cat-title').cloneNode(true);
 title.querySelector('.badge')?.remove();
 const name=title.textContent.replace(/\s+/g,' ').trim();
 const folder=document.createElement('div');folder.className='folder';
 const button=document.createElement('button');button.className='folder-toggle';button.type='button';
 const label=document.createElement('strong');label.textContent=name;
 const hint=document.createElement('span');hint.textContent='Abrir pasta ↗';button.append(label,hint);
 grid.id=`folder-projects-${index}`;button.setAttribute('aria-controls',grid.id);button.setAttribute('aria-expanded','false');grid.hidden=true;
 header.after(folder);folder.append(button,grid);
 button.addEventListener('click',()=>{
  const open=button.getAttribute('aria-expanded')!=='true';
  button.setAttribute('aria-expanded',String(open));grid.hidden=!open;folder.classList.toggle('is-open',open);hint.textContent=open?'Fechar pasta −':'Abrir pasta ↗';
 });
});
const layers=[...document.querySelectorAll('.camera-stage,.about-photo')];
const nav=document.querySelector('nav');let scheduled=false;
function update(){scheduled=false;nav?.classList.toggle('scrolled',scrollY>30);
 for(const layer of layers){const rect=layer.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)continue;const offset=reduced.matches?0:Math.max(-28,Math.min(28,(innerHeight/2-rect.top-rect.height/2)*.06));layer.style.setProperty('--parallax',`${offset}px`);}
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);update();
