const districts = ['Jiquilisco','Puerto El Triunfo','San Agustín','San Francisco Javier'];
// Ideas ilustrativas. Validar con el equipo antes de anunciar compromisos.
const ideas = [
 [0,'Movilidad','Caminos antes del invierno','Reparar los tramos de caminos vecinales que se vuelven difíciles de transitar con la lluvia.','Recorrer las rutas con vecinos y transportistas, marcar dónde se acumula agua y calcular el costo de mejorar el drenaje.'],
 [1,'Economía local','Mercado junto al puerto','Crear un espacio de fin de semana para vender pescado, comida preparada y artesanías.','Reunir a comerciantes y pescadores para elegir el lugar y revisar el acceso a agua, hielo y puntos de recolección de residuos.'],
 [2,'Educación','Tardes de estudio','Abrir una sala comunitaria después de clases para leer, hacer tareas y consultar material escolar.','Consultar horarios con las familias y hacer un inventario de libros, mesas y equipos disponibles.'],
 [3,'Espacios públicos','Canchas con luz','Ampliar el horario de uso de las canchas comunitarias con iluminación de bajo consumo.','Revisar las instalaciones eléctricas y acordar con los vecinos los horarios de juego y descanso.'],
 [0,'Economía local','Del huerto a la mesa','Organizar jornadas de venta directa entre productores locales y familias.','Identificar los cultivos de temporada y acordar con los productores fechas, espacios y transporte.'],
 [1,'Espacios públicos','Orillas limpias','Instalar puntos de recolección de residuos y organizar jornadas de limpieza cerca de los embarcaderos.','Localizar con los usuarios del muelle dónde se acumula más basura y coordinar una ruta de recolección.'],
 [2,'Movilidad','Paradas bajo techo','Colocar pequeñas cubiertas y bancas en paradas de transporte expuestas al sol y la lluvia.','Contar pasajeros en horas de mayor movimiento y revisar el espacio para que las aceras sigan siendo accesibles.'],
 [3,'Educación','Primeros pasos digitales','Ofrecer talleres gratuitos para aprender a usar el correo, preparar un currículo y realizar trámites en línea.','Identificar una sede con conexión a internet y consultar qué trámites necesitan practicar los participantes.']
];
const $ = s => document.querySelector(s);
const d = $('#district'), c = $('#category'), q = $('#search'), modal = $('dialog');
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// Registro de actividades: distrito, categoría, título, descripción, fuente y medios opcionales.
const baseMadreSal = 'public/images/obras/isla-madre-sal/';
const obras = [
 [1, 'Desarrollo comunitario', 'Jornada comunitaria en Isla Madre Sal',
  'Convivencia con los habitantes de Isla Madre Sal, con entrega de sorbetes y juguetes, rifas y piñatas.',
  'Actividad documentada mediante las fotografías y el video proporcionados. Fecha de realización no indicada.',
  {
   location: 'Isla Madre Sal, Bahía de Jiquilisco · Puerto El Triunfo · Usulután Oeste',
   cover: 1,
   photos: [
    {src: baseMadreSal + '01-convivencia.webp', alt: 'Participantes durante la convivencia comunitaria.'},
    {src: baseMadreSal + '02-mural-manglares.webp', alt: 'Mural comunitario con un mensaje de protección de los manglares.'},
    {src: baseMadreSal + '03-mural-isla.webp', alt: 'Mural que identifica a Isla Madre Sal.'},
    {src: baseMadreSal + '04-jornada.webp', alt: 'Habitantes reunidos durante la jornada comunitaria.'},
    {src: baseMadreSal + '05-entrega.jpeg', alt: 'Entrega de artículos durante la actividad.'}
   ],
   video: {src: 'public/videos/isla-madre-sal.mp4', duration: '1:18'}
  }
 ]
];
const zones = [...document.querySelectorAll('#map [data-id]')];
let expanded=false, completed=true;
function reset(){c.value=q.value='';}
function expand(open){
 expanded=open;
 $('#districts').hidden=!open;
 $('#municipality').setAttribute('aria-expanded',open);
 $('#municipality span').textContent=open?'−':'＋';
 $('#map').classList.toggle('expanded',open);
 $('#hint').textContent=open?'Elige un distrito en el mapa o en la lista.':'Toca el municipio para ver sus cuatro distritos.';
 zones.forEach(zone=>zone.setAttribute('tabindex',open?'0':'-1'));
 selectDistrict('');
}
function selectDistrict(id){
 d.value=String(id);reset();render();
}
$('#municipality').onclick=()=>expand(!expanded);
zones.forEach(zone=>{
 const activate=()=>expanded?selectDistrict(zone.dataset.id):expand(true);
 zone.onclick=activate;
 zone.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}};
});
districts.forEach((name,i)=>{
 d.add(new Option(name,i));
 const link=document.createElement('a');
 link.href='#ideas';link.textContent=name+' ↗';
 link.onclick=()=>{expand(true);selectDistrict(i);};
 $('#places').append(link);
 const button=document.createElement('button');
 button.textContent=name;button.onclick=()=>selectDistrict(i);
 $('#districts').append(button);
});
function switchMode(done){
 completed=done;reset();
 c.replaceChildren(new Option('Todas las categorías',''));
 new Set((done?obras:ideas).map(row=>row[1])).forEach(name=>c.add(new Option(name,name)));
 render();
}
$('#done').onclick=()=>switchMode(true);
$('#planned').onclick=()=>switchMode(false);
function el(tag,value){
 const node=document.createElement(tag);node.textContent=value;return node;
}
let activePhoto = 0;
let activeMedia = null;
function selectMedia(kind){
 if(!activeMedia)return;
 const photos=kind==='photos';
 $('#showPhotos').setAttribute('aria-pressed',photos);
 $('#showVideo').setAttribute('aria-pressed',!photos);
 $('#galleryPanel').hidden=!photos;
 $('#videoPanel').hidden=photos;
 if(photos)$('#projectVideo').pause();
}
$('#showPhotos').onclick=()=>selectMedia('photos');
$('#showVideo').onclick=()=>selectMedia('video');
function showPhoto(index) {
 if(!activeMedia?.photos.length)return;
 const photos=activeMedia.photos;
 activePhoto=(index+photos.length)%photos.length;
 const photo=photos[activePhoto];
 const img=$('#projectPhoto');
 img.src=photo.src;img.alt=photo.alt;
 $('#photoCaption').textContent=photo.alt;
 $('#photoCounter').textContent=(activePhoto+1)+' / '+photos.length;
 [...$('#photoThumbs').children].forEach((thumb,i)=>thumb.setAttribute('aria-pressed',i===activePhoto));
}
function closeMedia(){
 const video=$('#projectVideo');
 video.pause();
 video.removeAttribute('src');
 video.load();
 $('#photoThumbs').replaceChildren();
 $('#projectPhoto').removeAttribute('src');
 activeMedia=null;
}
function openDetail([i,cat,title,what,how,media]){
 $('#where').textContent=districts[i]+' · '+cat;
 $('#title').textContent=title;
 $('#what').textContent=what;$('#how').textContent=how;
 $('#detailLabel').textContent=completed?'Registro de la actividad':'¿Cómo empezar?';
 $('#projectLocation').hidden=!media?.location;
 $('#projectLocation').textContent=media?.location||'';
 $('#projectEvidence').hidden=!media;
 modal.classList.toggle('with-media',!!media);
 if(media){
  activeMedia=media;
  const thumbs=$('#photoThumbs');
  thumbs.replaceChildren();
  media.photos.forEach((photo,index)=>{
   const button=document.createElement('button');
   button.type='button';button.className='photo-thumb';
   button.setAttribute('aria-label','Ver foto '+(index+1)+': '+photo.alt);
   const image=document.createElement('img');
   image.src=photo.src;image.alt='';image.loading='lazy';
   button.append(image);button.onclick=()=>showPhoto(index);thumbs.append(button);
  });
  showPhoto(media.cover??0);
  $('#projectVideo').src=media.video.src;
  $('#videoDuration').textContent=media.video.duration;
  $('#photoTabCount').textContent=String(media.photos.length);
  $('#videoTabDuration').textContent=media.video.duration;
  selectMedia('photos');
 }
 modal.showModal();
 modal.scrollTop=0;
}
$('#photoPrev').onclick=()=>showPhoto(activePhoto-1);
$('#photoNext').onclick=()=>showPhoto(activePhoto+1);
modal.addEventListener('keydown',e=>{
 if(!activeMedia||$('#galleryPanel').hidden||!e.target.closest('#galleryPanel'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();showPhoto(activePhoto+(e.key==='ArrowLeft'?-1:1));
 }
});
// Permitir avanzar fotos deslizando sobre la imagen sin impedir el desplazamiento vertical.
let touchStart=null;
const photoStage=$('.photo-stage');
photoStage.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='touch'||e.target.closest('button'))return;
 touchStart={x:e.clientX,y:e.clientY,id:e.pointerId};
});
photoStage.addEventListener('pointerup',e=>{
 if(!touchStart||e.pointerId!==touchStart.id)return;
 const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;
 touchStart=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)showPhoto(activePhoto+(dx<0?1:-1));
});
photoStage.addEventListener('pointercancel',()=>{touchStart=null;});
modal.addEventListener('close',closeMedia);
modal.addEventListener('click',e=>{
 if(e.target===modal){
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
 }
});
function render(){
 const id=d.value;
 const matches=([i])=>id===''||Number(id)===i;
 const rows=(completed?obras:ideas).filter(matches);
 $('#location').textContent=districts[id]||'Usulután Oeste';
 zones.forEach(zone=>zone.setAttribute('aria-pressed',zone.dataset.id===id));
 [...$('#districts').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i)===id));
 $('#done').setAttribute('aria-pressed',completed);
 $('#planned').setAttribute('aria-pressed',!completed);
 const summary=$('#summary');
 summary.replaceChildren();
 if(!rows.length){
  summary.append(el('p',(completed?'Aún no hay actividades realizadas registradas para ':'Aún no hay ideas registradas para ')+$('#location').textContent+'.'));
  const show=el('button',(completed?'Ver ideas':'Ver actividades realizadas')+' de '+$('#location').textContent+' →');
  show.onclick=()=>switchMode(!completed);summary.append(show);
 }else if(id===''){
  if(!expanded){
   summary.append(el('p','Consulta los proyectos de Jiquilisco, Puerto El Triunfo, San Agustín y San Francisco Javier.'));
   const enter=el('button','Explorar los cuatro distritos →');
   enter.onclick=()=>expand(true);summary.append(enter);
  }else{
   summary.append(el('p','Selecciona un distrito para consultar sus proyectos o explora el listado completo.'));
  }
  const list=el('a','Ver '+rows.length+(completed?(rows.length===1?' actividad':' actividades'):(rows.length===1?' idea':' ideas'))+' ↓');
  list.href='#list';summary.append(list);
 }else{
  rows.forEach(row=>{
   const item=el('button',row[2]+' ↗');item.onclick=()=>openDetail(row);summary.append(item);
  });
 }
 if(id!==''){
  const all=el('button','← Ver todo el municipio');
  all.onclick=()=>selectDistrict('');summary.append(all);
 }
 $('#list').hidden=!rows.length;
 const cards=$('#cards');cards.replaceChildren();
 rows.forEach(row=>{
  const [i,cat,title,what,how,media]=row;
  const searchable=[districts[i],cat,title,what,how,media?.location||''].join(' ');
  if((c.value && c.value!==cat)||!normalize(searchable).includes(normalize(q.value.trim())))return;
  const card=document.createElement('button');
  card.type='button';card.className='project-card';
  const body=document.createElement('div');body.className='project-card-body';
  if(media){
   card.classList.add('project-card--media');
   const cover=document.createElement('div');cover.className='project-card-cover';
   const photo=media.photos[media.cover??0];
   const image=document.createElement('img');image.src=photo.src;image.alt='';image.loading='lazy';
   cover.append(image);card.append(cover);
  }
  body.append(el('small',districts[i]+' · '+cat),el('b',title),el('span',what));
  if(media){
   const meta=el('small',media.photos.length+' fotografías · 1 video');meta.className='project-media-count';
   body.append(meta);
  }
  body.append(el('strong',completed?'Ver actividad ↗':'Ver idea ↗'));card.append(body);
  card.onclick=()=>openDetail(row);cards.append(card);
 });
 const n=cards.childElementCount;
 $('#count').textContent=n?n+(completed?(n===1?' actividad realizada':' actividades realizadas'):(n===1?' idea':' ideas')):'No hay coincidencias. Prueba con otro término o limpia los filtros.';
}
d.onchange=()=>{const id=d.value;if(!expanded)expand(true);selectDistrict(id);};
[c,q].forEach(field=>field.oninput=render);
$('#clear').onclick=()=>selectDistrict('');
expand(false);switchMode(obras.length>0);
function toggle(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);});

// Los enlaces del pie abren el distrito correspondiente en el explorador.
document.querySelectorAll('[data-footer-district]').forEach(link=>{
 link.addEventListener('click',()=>{
  expand(true);
  selectDistrict(link.dataset.footerDistrict);
 });
});
