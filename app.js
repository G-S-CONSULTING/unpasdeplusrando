'use strict';
// Aucune requête réseau. Les actions de réservation ne quittent pas ce navigateur.
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const icons = {
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  heart: '<path d="M20.5 5.2c-2.2-2.4-6.1-2.2-8.5.7-2.4-2.9-6.3-3.1-8.5-.7-3 3.3-1.6 7.3.8 9.7L12 22l7.7-7.1c2.4-2.4 3.8-6.4.8-9.7Z" transform="translate(0 -1)"/>',
  user: '<circle cx="12" cy="7.5" r="4.3"/><path d="M4.2 21v-1a7.8 6 0 1 1 15.6 0v1"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  left:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
  'arrow-down':'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  'arrow-up-right':'<path d="M5 19 19 5M6 5h13v13"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  filter:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4M16.5 3v4M3 10h18M7.6 14H8m4 0h.4m4 0h.4M7.6 17.5H8m4 0h.4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  route:'<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h9.5a3 3 0 0 1 0 6h-9a3 3 0 0 0 0 6H17"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5.5 0 0 1 14 0v1M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5v1"/>',
  close:'<path d="M6 6l12 12M6 18 18 6"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
};
function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
}
$$('[data-icon]').forEach(el => {el.innerHTML=icon(el.dataset.icon)});
$('#brand-foot').append($('.brand').cloneNode(true));
const storeKey = 'un-pas-de-plus-demo-v1';
const byId = id => sorties.find(item => item.id === id);
let favorites = [], bookings = [], persistent = true;
try {
  const local = JSON.parse(localStorage.getItem(storeKey) || '{}');
  if (Array.isArray(local.favorites)) favorites=sorties.filter(s=>local.favorites.includes(s.id)).map(s=>s.id);
  if (Array.isArray(local.bookings)) bookings=local.bookings.filter(b=>b && byId(b.id) && Number.isInteger(b.count) && b.count>0 && b.count<=byId(b.id).seats);
} catch { persistent=false }
function save(){
  try {localStorage.setItem(storeKey, JSON.stringify({favorites,bookings}));persistent=true}
  catch {persistent=false}
}
const modal=$('#modal'), panel=$('#modal-body');
let toastTimer;
function notify(msg){
  const el=$('#status');
  el.textContent=msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('on'),2300);
}
function pad(n){return String(n).padStart(2,'0')}
function capital(t){return t.charAt(0).toUpperCase()+t.slice(1)}
const dateOf=s=>new Date(s.date+'T12:00:00');
const shortMonths=['Janv.','Févr.','Mars','Avr.','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'];
const longDate=s=>capital(dateOf(s).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}));
const timeOf=s=>s.time?s.time.replace(':',' h '):'Horaire à confirmer';
const simple=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const photo=s=>`assets/images/${s.image}.webp`;
const booked=s=>bookings.find(b=>b.id===s.id);
const seats=s=>s.seats-(booked(s)?.count||0);
const places=n=>`${n} place${n>1?'s':''}`;
const months=[...new Set(sorties.map(s=>s.date.slice(0,7)))];
let currentMonth=months[0], view='grid', showAll=false, slide=0;
function changeSlide(step) {
  const imgs=$$('.slides img');
  slide=(slide+step+imgs.length)%imgs.length;
  imgs.forEach((img,i)=>img.classList.toggle('show',i===slide));
  $('.counter b').textContent=pad(slide+1);
  $('.counter i span').style.width=(slide+1)*100/imgs.length+'%';
}
let startPoint;
$('.hero')?.addEventListener('touchstart', e=>{startPoint=e.touches[0]}, {passive:true});
$('.hero')?.addEventListener('touchend', e=>{
  if(!startPoint) return;
  const dx=e.changedTouches[0].clientX-startPoint.clientX, dy=e.changedTouches[0].clientY-startPoint.clientY;
  if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*1.5) changeSlide(dx<0?1:-1);
  startPoint=null;
},{passive:true});
function toggleMenu(open) {
  $('#nav').classList.toggle('open',open);
  $('.burger').setAttribute('aria-expanded',String(open));
  $('.burger').innerHTML=icon(open?'close':'menu');
}
function likeText(s){return (favorites.includes(s.id)?'Retirer des favoris · ':'Ajouter aux favoris · ')+s.title}
function likeButton(s){
  return `<button class="like" data-act="like" data-id="${s.id}" aria-pressed="${favorites.includes(s.id)}" aria-label="${likeText(s)}">${icon('heart')}</button>`;
}
function syncHearts(){
  const counter=$('#like-count');
  counter.hidden=!favorites.length;counter.textContent=favorites.length;
  $$('.like').forEach(el=>{
    const s=byId(el.dataset.id);
    el.setAttribute('aria-pressed',String(favorites.includes(s.id)));
    el.setAttribute('aria-label',likeText(s));
  });
}
function toggleHeart(s){
  const wasFavorite=favorites.includes(s.id);
  favorites=wasFavorite?favorites.filter(x=>x!==s.id):[...favorites,s.id];
  save();syncHearts();
  if(!modal.open)notify(wasFavorite?'Retirée des favoris':'Rando ajoutée aux favoris');
}
function badge(s){
  let n=['Facile','Modéré','Difficile'].indexOf(s.level);
  return `<span class="level ${simple(s.level)}"><svg viewBox="0 0 18 16" class="icon" aria-hidden="true" style="stroke-width:3"><path d="M3 13v-3"/><path opacity="${n>0?1:.32}" d="M9 13V7"/><path opacity="${n===2?1:.32}" d="M15 13V3"/></svg>${s.level}</span>`;
}
function facts(s,full=false){
  return `<div class="facts"><span>${icon('route')} ${s.km} km</span><span>${icon('clock')} ${s.duration}</span>${full?`<span>${icon('people')} ${places(seats(s))} dispo.</span>`:s.time?`<span>${icon('calendar')} ${timeOf(s)}</span>`:''}</div>`;
}
function card(s){
  return `<article class="card">
   <div class="card-photo">
    <img src="${photo(s)}" alt="${s.alt}">
    ${s.example?'<span class="example">Exemple</span>':''}
    <time class="date-tag" datetime="${s.date}" aria-label="${longDate(s)}"><strong>${pad(dateOf(s).getDate())}</strong><small>${shortMonths[dateOf(s).getMonth()]}</small></time>
   </div>
   <div class="card-copy">
     <div class="meta">${badge(s)} <span>${icon('pin')} ${s.place}</span></div>
     <h3><button data-act="details" data-id="${s.id}" aria-label="Découvrir ${s.title}, ${longDate(s)}">${s.title}</button></h3>
     ${facts(s)}
     <div class="card-bottom"><span class="price">${s.price} € <small>/ pers.</small></span><span class="card-cta">${booked(s)?'Ma réservation':'Découvrir'} ${icon('arrow-up-right')}</span></div>
   </div>${likeButton(s)}</article>`;
}
function filterResults(){
  const q=simple($('#query').value), level=$('#level').value, len=$('#length').value;
  const count=[q,level,len].filter(Boolean).length;
  $('#filter-count').hidden=!count;
  $('#filter-count').textContent=count;
  return sorties.filter(s=>
    (!q||simple(s.title+' '+s.place+' '+s.area).includes(q))
    && (!level||level===s.level)
    && (!len||(len==='long'?s.km>20:len==='short'?s.km<=10:s.km>10&&s.km<=20)));
}
function calendar(list){
  if (!list.some(s=>s.date.startsWith(currentMonth)))currentMonth=list[0].date.slice(0,7);
  const availableMonths=months.filter(month=>list.some(s=>s.date.startsWith(month)));
  const dayOne=new Date(currentMonth+'-01T12:00:00');
  const first=(dayOne.getDay()+6)%7, count=new Date(dayOne.getFullYear(),dayOne.getMonth()+1,0).getDate();
  const events=list.filter(s=>s.date.startsWith(currentMonth));
  const monthLabel=capital(dayOne.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}));
  const pos=availableMonths.indexOf(currentMonth);
  let html=`<div class="month"><div class="month-bar"><button class="round" data-act="month" data-month="${availableMonths[pos-1]||''}" ${pos===0?'disabled':''} aria-label="Mois précédent avec une sortie">${icon('left')}</button>
    <h3>${monthLabel}</h3>
    <button class="round" data-act="month" data-month="${availableMonths[pos+1]||''}" ${pos===availableMonths.length-1?'disabled':''} aria-label="Mois suivant avec une sortie">${icon('right')}</button></div>
    <div class="week-head">${['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(day=>'<span>'+day+'</span>').join('')}</div><div class="days">`;
  for(let i=1-first;i<=Math.ceil((first+count)/7)*7-first;i++){
    const s=events.find(item=>dateOf(item).getDate()===i);
    if(i<1||i>count)html+='<div class="blank"></div>';
    else html+=`<div><span class="${s?'event-num':''}">${i}</span>${s?`<button class="day-event" data-act="details" data-id="${s.id}" aria-label="${s.title}, ${longDate(s)}">${s.title}</button>`:''}</div>`;
  }
  return html+'</div></div><div class="month-list">'+events.map(s=>`<button data-act="details" data-id="${s.id}"><strong>${dateOf(s).getDate()} ${shortMonths[dateOf(s).getMonth()].toLowerCase()}</strong> · ${s.title} ${icon('arrow-up-right')}</button>`).join('')+'</div>';
}
function render(){
  if(!$('#results')){syncHearts(); return}
  const list=filterResults();
  for(const type of ['grid','calendar'])$(`[data-act="${type}"]`).setAttribute('aria-pressed',String(type===view));
  $('#more').innerHTML='';
  if(!list.length)$('#results').innerHTML=`<div class="empty"><h3>Aucune rando pour ces critères</h3><p>Essaie une distance différente ou explore toutes les sorties.</p><button class="pill dark" data-act="reset">Effacer les filtres</button></div>`;
  else if(view==='calendar')$('#results').innerHTML=calendar(list);
  else{
    $('#results').innerHTML='<div class="cards">'+(showAll?list:list.slice(0,3)).map(card).join('')+'</div>';
    if(list.length>3)$('#more').innerHTML=`<button class="pill outline" data-act="more">${showAll?'Voir moins':'Voir toutes les randos'} ${icon(showAll?'up':'arrow-down')}</button>`;
  }
  syncHearts();
}

function openPanel(body){
  toggleMenu(false);
  panel.innerHTML=`<button data-act="close" class="modal-close" aria-label="Fermer">${icon('close')}</button>${body}`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $('.modal-close').focus({preventScroll:true});
}
function sheet(heading,content,label='Un Pas de Plus'){
  openPanel(`<div class="sheet"><p class="eyebrow"><span class="dash"></span>${label}</p><h2 id="modal-title">${heading}</h2>${content}</div>`);
}
function details(s){
  const reg=booked(s);
  openPanel(`<div class="modal-img"><img src="${photo(s)}" alt="${s.alt}">${likeButton(s)}</div>
    <div class="sheet"><div class="meta">${badge(s)} <span>${icon('pin')} ${s.place} · ${s.area}</span></div>
    <h2 id="modal-title">${s.title}</h2>
    <div class="meta">${icon('calendar')} ${longDate(s)} · ${timeOf(s)}</div>
    ${facts(s,true)}
    <p>${s.story}</p>
    <div class="hint"><strong>Avant de partir</strong>${s.tip}</div>
    ${reg?`<h3>${places(reg.count)} dans ton espace</h3>`:''}
    <div class="sheet-bottom">
      <div class="price">${s.price} € <small>par personne</small></div>
      <button class="pill dark" data-act="${reg?'account':'book'}" data-id="${s.id}">${reg?'Ma réservation':'Réserver ma place'} ${icon('right')}</button>
    </div>
    <p class="sim-note">${s.example?'Sortie fictive':'Démo'} · Places indicatives, aucun paiement réel.</p>
    </div>`);
}
function booking(s){
  if(booked(s))return personal();
  openPanel(`<form id="reserve" class="sheet" data-id="${s.id}">
   <button type="button" class="back" data-act="details" data-id="${s.id}">${icon('left')} Retour à la sortie</button>
   <h2 id="modal-title">Réserver ma place</h2>
   <h3>${s.title}</h3>
   <p>${longDate(s)} · ${timeOf(s)}<br>${s.place}, ${s.area}</p>
   <div class="number"><div><strong>Participants</strong><small>${s.price} € par personne</small></div>
    <div class="step"><button type="button" data-act="minus" aria-label="Retirer une place" disabled>−</button><output id="quantity" aria-label="Nombre de places">1</output><button type="button" data-act="plus" aria-label="Ajouter une place" ${seats(s)<2?'disabled':''}>+</button></div></div>
   <label>Prénom pour la simulation<input id="first-name" required autocomplete="off" placeholder="Camille" maxlength="35" pattern=".*\\S.*"></label>
   <div class="hint"><strong>Réservation de démonstration</strong>Utilise un prénom fictif. Seuls la sortie et le nombre de places sont enregistrés sur cet appareil. Aucune somme ne sera débitée.</div>
   <a class="doclink book-terms" href="${document.body.hasAttribute('data-single')?'#cgv':'cgv.html'}" target="_blank" rel="noopener noreferrer">Consulter les CGV Team Élite ${icon('arrow-up-right')}</a>
   <div class="sheet-bottom"><div class="price"><small>Total</small><output id="total">${s.price} €</output></div><button class="pill dark" type="submit">Confirmer la démo ${icon('right')}</button></div>
  </form>`);
}
function quantity(increment){
  const s=byId($('#reserve').dataset.id);
  const number=Math.min(seats(s),Math.max(1,Number($('#quantity').value)+increment));
  $('#quantity').value=number;
  $('#total').value=(number*s.price)+' €';
  $('[data-act="minus"]').disabled=number<=1;
  $('[data-act="plus"]').disabled=number>=seats(s);
}
function confirmBooking(form){
  const s=byId(form.dataset.id);
  if(booked(s))return personal();
  const count=Number($('#quantity').value), name=$('#first-name').value.trim();
  if(!Number.isInteger(count)||count<=0||count>seats(s)||!name)return;
  bookings.push({id:s.id,count});
  save();render();
  sheet('Ta sortie est ajoutée !',`<div class="hint"><strong id="greeting"></strong>${s.title} · ${places(count)}<br>${longDate(s)} · ${timeOf(s)}</div>
    <p>${persistent?'Tu peux retrouver cette simulation dans « Mon espace » sur ce navigateur.':'Le stockage local est désactivé. Cette simulation sera perdue si tu actualises la page.'} Aucun débit ni réservation réelle.</p>
    <button class="pill dark wide" data-act="account">Voir mon espace ${icon('right')}</button>`,'Simulation confirmée');
  $('#greeting').textContent='Merci '+name+' !';
}
function row(s,reg){
  return `<div class="booking-item"><button class="booking-row" data-act="details" data-id="${s.id}"><img src="${photo(s)}" alt=""><span>${s.title}<small>${longDate(s)}<br>${reg?places(reg.count)+' · '+reg.count*s.price+' € (simulation)':s.place+' · '+s.km+' km'}</small></span>${icon('right')}</button>
    <button class="link" data-act="${reg?'cancel':'remove-like'}" data-id="${s.id}">${reg?'Annuler la simulation':'Retirer des favoris'}</button></div>`;
}
function listContent(favs){
  const list=sorties.filter(s=>favs?favorites.includes(s.id):booked(s));
  if(!list.length)return `<div class="empty"><span class="green-circle">${icon(favs?'heart':'calendar')}</span>
    <h3>${favs?'Pas encore de favoris':'Ton agenda est libre'}</h3>
    <p>${favs?'Touche le cœur d’une randonnée pour la retrouver ici.':'Essaie de réserver une sortie. Tes simulations apparaîtront ici.'}</p>
    <button data-act="explore" class="pill dark">Explorer les randos ${icon('right')}</button></div>`;
  return list.map(s=>row(s,favs?null:booked(s))).join('');
}
function personal(){
  sheet('Mon espace',`<p>${persistent?'Tes réservations de démonstration sont conservées sur ce navigateur.':'Les données de démo disparaîtront à la fermeture de cette page.'}</p>
    <h3 class="spaced">Mes réservations (${bookings.length})</h3>${listContent(false)}
    <button class="link spaced" data-act="favorites">${icon('heart')} Voir mes favoris (${favorites.length})</button>
    ${bookings.length||favorites.length?'<details><summary>Mes données locales</summary><button class="link" data-act="ask-clear">Effacer les favoris et les simulations</button></details>':''}`,'Mon carnet de randos');
}
function cancelBooking(s){
  sheet('Annuler cette simulation ?',`<p>${s.title}<br>${longDate(s)} · ${places(booked(s).count)}</p>
    <button class="pill dark wide" data-act="remove" data-id="${s.id}">Confirmer l’annulation</button>
    <button class="link spaced" data-act="account">Garder ma réservation</button>`,'Mon espace');
}
function myFavorites(){sheet('Mes favoris',listContent(true),'Mon carnet de randos')}
function contact(){
  sheet('Écrire à Marion',`<p>Prépare ta question sur une sortie, le matériel ou le niveau. Ce formulaire de démonstration ne transmet aucun message.</p>
  <form id="message"><label>Objet<select id="topic"><option>Question générale</option>${sorties.map(s=>`<option>${s.title}</option>`).join('')}</select></label>
  <label>Ta question<textarea name="question" required maxlength="700" placeholder="Bonjour Marion, …"></textarea></label>
  <button class="pill dark wide">Préparer le message ${icon('right')}</button></form>`,'Contact');
}
function prepareMessage(form){
  const content=$('#topic').value+'\n\n'+form.elements.question.value;
  sheet('Ton message est prêt',`<p>Pour contacter le groupe, tu peux copier ce brouillon dans ta messagerie. Aucun e-mail n’a été envoyé.</p>
  <strong>unpasdeplus.rando@gmail.com</strong>
  <label>Brouillon<textarea readonly id="draft"></textarea></label>
  <button class="pill dark wide" data-act="copy">Copier le message</button>`,'Contact');
  $('#draft').value=content;
}
function info(){
  sheet('Un aperçu du site',`<p>Cette version présente les sorties de l’hiver 2026–2027 en Île-de-France. Les trois premières reprennent le programme public consulté en décembre 2026. Les autres sorties, les places disponibles, les photos d’illustration et certains détails sont des exemples.</p>
  <p>Les photos de Marion, Julia et Nayka viennent de la page À propos du site d’origine. Les autres illustrations ont été générées pour cette maquette. Les favoris et réservations sont des simulations locales. Il n’y a ni paiement ni synchronisation avec le site officiel. Aucun compte n’est créé.</p>
  <p>Le programme et les conditions réelles sont à vérifier auprès de l’organisatrice.</p>
  <button class="pill dark" data-act="account">Gérer mes simulations</button>`,'Démonstration');
}
function reset(){
  $('#filter-panel').reset();showAll=false;currentMonth=months[0];render();
}
function browse(){
  modal.close();
  if(!$('#programme')){ location.href='index.html#programme';return }
  reset();
  if($('#programme').closest('[hidden]'))location.hash='programme';
  else $('#programme').scrollIntoView();
}
document.addEventListener('click',async e=>{
  const btn=e.target.closest('[data-act]');
  const action=btn?.dataset.act;
  if(action!=='menu' && $('#nav').classList.contains('open'))toggleMenu(false);
  if(!action)return;
  const s=byId(btn.dataset.id);
  switch(action){
    case 'print': window.print(); break;
    case 'expand': {
      const articles=$$('.chapter details');
      const open=articles.some(el=>!el.open);
      articles.forEach(el=>{el.open=open});
      updateExpand();
      break;
    }
    case 'menu':toggleMenu(!$('#nav').classList.contains('open'));break;
    case 'prev-slide':changeSlide(-1);break;
    case 'next-slide':changeSlide(1);break;
    case 'filters':{
      const block=$('#filter-panel');
      block.hidden=!block.hidden;
      btn.setAttribute('aria-expanded',String(!block.hidden));
      break;
    }
    case 'reset':reset();break;
    case 'grid':case 'calendar':view=action;render();break;
    case 'month':currentMonth=btn.dataset.month;render();break;
    case 'more':
      showAll=!showAll;render();
      if(!showAll)$('#programme').scrollIntoView();
      else $$('.card')[3]?.querySelector('h3 button').focus({preventScroll:true});
      break;
    case 'favorites':myFavorites();break;
    case 'like':toggleHeart(s);break;
    case 'remove-like':toggleHeart(s);myFavorites();break;
    case 'account':personal();break;
    case 'details':details(s);break;
    case 'book':booking(s);break;
    case 'minus':quantity(-1);break;
    case 'plus':quantity(1);break;
    case 'cancel':cancelBooking(s);break;
    case 'remove':bookings=bookings.filter(b=>b.id!==s.id);save();render();personal();break;
    case 'ask-clear':sheet('Effacer les données locales ?',`<p>Tes favoris et réservations de démonstration seront retirés de ce navigateur.</p><button class="pill dark wide" data-act="clear">Tout effacer</button><button class="link spaced" data-act="account">Annuler</button>`,'Mon espace');break;
    case 'clear':bookings=[];favorites=[];save();render();personal();break;
    case 'explore':browse();break;
    case 'contact':contact();break;
    case 'infos':info();break;
    case 'copy':
      try{await navigator.clipboard.writeText($('#draft').value);btn.textContent='Message copié !'}
      catch{$('#draft').select();btn.textContent='Texte sélectionné · Copier avec ⌘ C ou Ctrl C'}
      break;
    case 'close':modal.close();break;
  }
});
document.addEventListener('submit', e=>{
  e.preventDefault();
  if(e.target.id==='reserve')confirmBooking(e.target);
  if(e.target.id==='message')prepareMessage(e.target);
});
$('#filter-panel')?.addEventListener('input',()=>{showAll=true;render()});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
render();


// Aide à la lecture des conditions et impression des 19 articles.
function updateExpand(){
  const toggle=$('[data-act="expand"]');
  if(toggle)toggle.textContent=$$('.chapter details').every(el=>el.open)?'Tout replier':'Tout déplier';
}
if($('.terms-copy')){
  const articles=$$('.chapter details');
  articles.forEach(el=>el.addEventListener('toggle',updateExpand));
  let original;
  window.addEventListener('beforeprint',()=>{
    if(!$('.terms-copy').closest('[hidden]') && !original){
      original=articles.map(el=>el.open);
      articles.forEach(el=>el.open=true);
    }
  });
  window.addEventListener('afterprint',()=>{
    if(original)articles.forEach((el,k)=>el.open=original[k]);
    original=null;
  });
  const chapters=$$('.chapter');
  const links=$$('.legal-side nav a');
  function markChapter(){
    if($('.terms-copy').closest('[hidden]'))return;
    const current=chapters.filter(c=>c.getBoundingClientRect().top<=135).pop() || chapters[0];
    links.forEach(a=>{
      if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll',markChapter,{passive:true});
  window.addEventListener('resize',markChapter);
  markChapter();
  function openArticle(){
    const anchor=document.getElementById(location.hash.slice(1));
    if(anchor?.matches('.chapter details'))anchor.open=true;
  }
  window.addEventListener('hashchange',openArticle);
  openArticle();
}
// Synchronisation après une navigation ou l’ouverture d’un autre onglet.
function refreshAccount(){
  if(!persistent || modal.open) return;
  try {
    const saved=JSON.parse(localStorage.getItem(storeKey)||'{}');
    favorites=sorties.filter(s=>saved.favorites?.includes(s.id)).map(s=>s.id);
    bookings=Array.isArray(saved.bookings)?saved.bookings.filter(b=>b && byId(b.id) && Number.isInteger(b.count) && b.count>0 && b.count<=byId(b.id).seats):[];
    render();
  } catch { persistent=false }
}
window.addEventListener('pageshow',event=>{if(event.persisted)refreshAccount()});
window.addEventListener('storage',event=>{if(event.key===storeKey)refreshAccount()});
