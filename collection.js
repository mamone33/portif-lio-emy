const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const main=document.querySelector('main');
const hero=document.querySelector('#hero'),about=document.querySelector('#sobre'),portfolio=document.querySelector('#portfolio'),contact=document.querySelector('#contato');
document.querySelectorAll('.camera-stage,.about-photo,img').forEach(node=>node.remove());
const groups=[...portfolio.querySelectorAll('.cat-header')];
const capture=document.createElement('section'),editing=document.createElement('section'),pricing=document.createElement('section');
capture.id='captacao';editing.id='edicao';pricing.id='valores';
groups.forEach((head,i)=>{const grid=head.nextElementSibling;[capture,editing][i].append(head,grid)});
pricing.innerHTML='<span class="chapter">Investimento</span><h1>Valores</h1><p class="pending-note">Em breve, os detalhes dos serviços e pacotes por aqui.</p>';
const thanks=document.createElement('p');thanks.className='chapter';thanks.textContent='Obrigada por conhecer meu trabalho';contact.prepend(thanks);
portfolio.replaceWith(capture,editing,pricing);
main.querySelector('.stripe')?.remove();document.querySelector('nav').hidden=true;document.querySelector('footer').hidden=true;
const pages=[hero,about,capture,editing,pricing,contact],labels=['Apresentação','Emilly Araújo','Captação','Edição','Valores','Contato'];
const collageSets=[['pin','clip'],['heart-pin','clip'],['phone','pin'],['clip','heart-pin'],['paper','pin'],['phone','heart-pin']];
pages.forEach((page,i)=>{
 const collage=document.createElement('aside');collage.className='page-collage collage-'+i;collage.setAttribute('aria-hidden','true');
 const paper=document.createElement('div');paper.className='collage-note';paper.innerHTML='<span>'+labels[i]+'</span><i>Emilly Araujo</i>';collage.append(paper);
 collageSets[i].forEach((asset,j)=>{const img=document.createElement('img');img.src='assets/collage/'+asset+'.jpeg';img.alt='';img.className='collage-object object-'+j+' asset-'+asset;img.decoding='async';collage.append(img);});page.append(collage);
});
pages.forEach((p,i)=>{p.classList.add('collection-page');p.hidden=true;p.tabIndex=-1;p.setAttribute('aria-label',labels[i]);});main.hidden=true;
const collection=document.createElement('section');collection.className='collection';collection.setAttribute('aria-label','Arquivo de Emilly Araujo');
const rack=document.createElement('div');rack.className='file-rack';
labels.forEach((label,i)=>{const button=document.createElement('button');button.className='file-spine';button.style.setProperty('--i',i);button.type='button';button.setAttribute('aria-label','Abrir '+label);button.setAttribute('aria-expanded','false');button.innerHTML=`<span class="file-photo photo-${i}" aria-hidden="true"></span><span class="file-number">0${i+1}</span><span class="file-title">${label}</span><span class="file-tab">${label}</span>`;button.addEventListener('click',()=>openFile(i));rack.append(button);});
collection.append(rack);main.before(collection);
const back=document.createElement('button');back.className='collection-back';back.type='button';back.innerHTML='<span class="mini-files" aria-hidden="true">▱</span> Voltar ao arquivo';back.hidden=true;main.before(back);
let busy=false,selected=0;
async function openFile(index){if(busy)return;busy=true;const previous=selected;selected=index;const button=rack.children[index];button.setAttribute('aria-expanded','true');button.classList.add('selected');
 if(!reduce.matches && !main.hidden && !pages[previous].hidden){
 const paper=pages[previous];
 await paper.animate([{transform:'none',opacity:1},{transform:previous===0?'translateY(-100px) scale(1.12)':'perspective(1400px) translateX(-4%) rotateY(-5deg)',opacity:0}],{duration:330,easing:'cubic-bezier(.5,0,.8,.4)'}).finished;
 }
 let flying;
 if(!reduce.matches && main.hidden){
 const r=button.getBoundingClientRect();flying=document.createElement('div');flying.className='folder-flight';flying.innerHTML='<span>'+labels[index]+'</span>';const material=getComputedStyle(button);flying.style.background=material.getPropertyValue('--paper');flying.style.color=material.getPropertyValue('--letter');document.body.append(flying);
 const start={left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'12px 28px 24px 4px',transform:'rotateY(0deg)'};
 await flying.animate([start,{...start,top:(r.top-30)+'px',transform:'perspective(1400px) rotateY(-9deg)',offset:.32},{left:'0px',top:'0px',width:innerWidth+'px',height:innerHeight+'px',borderRadius:'0px',transform:'rotateY(0deg)'}],{duration:850,easing:'cubic-bezier(.22,.8,.2,1)',fill:'forwards'}).finished;
 }
 collection.hidden=false;collection.classList.add('is-docked');main.hidden=false;back.hidden=true;for(const [i,b] of [...rack.children].entries()){b.classList.toggle('selected',i===index);b.setAttribute('aria-expanded',String(i===index));}pages.forEach((p,i)=>p.hidden=i!==index);window.scrollTo({top:0,behavior:'instant'});
 if(flying){await flying.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'}).finished;flying.remove();}
 if(!reduce.matches)await pages[index].animate([{opacity:.2,transform:'perspective(1400px) translateY(75px) rotateX(5deg) scale(.96)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'}).finished;
 pages[index].focus({preventScroll:true});busy=false;
}
async function closeFile(){if(busy||main.hidden)return;busy=true;if(!reduce.matches)await pages[selected].animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(60px) scale(.9)'}],{duration:300,easing:'ease-in'}).finished;
 main.hidden=true;back.hidden=true;collection.hidden=false;collection.classList.remove('is-docked');pages.forEach(p=>p.hidden=true);for(const b of rack.children){b.getAnimations().forEach(a=>a.cancel());b.classList.remove('selected');b.setAttribute('aria-expanded','false');}window.scrollTo({top:0,behavior:'instant'});rack.children[selected].focus({preventScroll:true});busy=false;}
back.addEventListener('click',closeFile);addEventListener('keydown',e=>{if(e.key==='Escape')closeFile();});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=a.getAttribute('href');const index=target==='#portfolio'?2:pages.findIndex(p=>'#'+p.id===target);if(index>=0){e.preventDefault();if(!busy){pages.forEach(p=>p.hidden=true);openFile(index);}}}));
let pointerFrame=0;
rack.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType==='touch'||pointerFrame)return;pointerFrame=requestAnimationFrame(()=>{const r=rack.getBoundingClientRect();rack.style.setProperty('--ry',`${((e.clientX-r.left)/r.width-.5)*5}deg`);rack.style.setProperty('--rx',`${((e.clientY-r.top)/r.height-.5)*-3}deg`);pointerFrame=0;});});rack.addEventListener('pointerleave',()=>{rack.style.setProperty('--ry','0deg');rack.style.setProperty('--rx','0deg');});
