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
let backgroundScrollY = null;
function lockBackgroundScroll(){
 if(backgroundScrollY!==null)return;
 backgroundScrollY=window.scrollY;
 document.body.style.setProperty('--modal-lock-top',-backgroundScrollY+'px');
 document.body.classList.add('modal-scroll-lock');
}
function unlockBackgroundScroll(){
 if(backgroundScrollY===null)return;
 document.body.classList.remove('modal-scroll-lock');
 document.body.style.removeProperty('--modal-lock-top');
 window.scrollTo(0,backgroundScrollY);
 backgroundScrollY=null;
}
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// Fichas de proyectos y actividades entregadas por el equipo.
// Campos: distrito, categoría, nombre, resumen, detalle, fecha, lugar, fotos[], video.
const obras = [
 [0,'Mejoramiento vial','Apoyo para pavimentar la calle principal','Entregamos 25 bolsas de cemento para continuar la pavimentación de la calle principal.','En San Hilario apoyamos la continuación de la pavimentación de la calle principal con la entrega de 25 bolsas de cemento.','07/10/2026','Cantón Salinas del Potrero, comunidad San Hilario',['media/obras/san-hilario-01.jpg'],''],
 [0,'Convivencia comunitaria','Jornada con la comunidad de Presidio Liberado','Escuchamos y priorizamos necesidades, compartimos un almuerzo y disfrutamos de una quiebra de piñatas.','Compartimos con las familias de Presidio Liberado, escuchamos sus necesidades y las priorizamos. También disfrutamos de un almuerzo comunitario y una quiebra de piñatas.','12/11/2026','Cantón La Canoa, comunidad Presidio Liberado',['media/obras/presidio-liberado-01.jpg','media/obras/presidio-liberado-02.jpg'],''],
 [2,'Actividades comunitarias','Celebración del Día del Niño en Galingagua','Celebramos el Día del Niño con piñatas y golosinas.','Las familias de Galingagua compartieron una jornada por el Día del Niño, con quiebra de piñatas y degustación de golosinas.','08/11/2026','Cantón Galingagua',['media/obras/galingagua-01.jpg','media/obras/galingagua-02.jpg','media/obras/galingagua-03.jpg'],''],
 [0,'Actividad navideña','Celebración navideña en Isla de Méndez','Actividad programada para el 26 de diciembre, con piñatas, golosinas y entrega de juguetes.','Para el 26 de diciembre está programada una celebración navideña en Isla de Méndez con quiebra de piñatas, degustación de golosinas y entrega de juguetes.','26/12/2026 · programada','Isla de Méndez',['media/obras/isla-mendez-01.jpg','media/obras/isla-mendez-02.jpg','media/obras/isla-mendez-03.jpg'],''],
 [3,'Consulta comunitaria','Reunión para priorizar necesidades en El Tablón','Nos reunimos con líderes para priorizar necesidades, como la pavimentación de calles y mejoras en la cancha.','En la cancha de El Tablón conversamos con líderes comunitarios sobre las necesidades prioritarias, entre ellas la pavimentación de calles y la construcción de letrinas en la cancha.','24/07/2026','Cancha del cantón El Tablón',['media/obras/tablon-01.jpg','media/obras/tablon-02.jpg'],''],
 [3,'Apoyo comunitario','Apoyo a la comunidad de Taburete Claros','Compartimos ropa femenina, calzado, piñatas, golosinas y juguetes con la comunidad.','Atendimos la invitación de la comunidad Taburete Claros con entrega de ropa femenina y calzado, quiebra de piñatas, golosinas y juguetes.','20/12/2026','Cantón Taburete Claros',['media/obras/taburete-claros-01.jpg','media/obras/taburete-claros-02.jpg','media/obras/taburete-claros-03.jpg'],''],
 [1,'Mejoramiento vial','Inicio de pavimentación de calle principal en El Pibe','Iniciamos la pavimentación con el apoyo de líderes y de la comunidad.','En la colonia El Pibe comenzó la pavimentación de la calle principal, con la colaboración de líderes y lideresas y el apoyo de la comunidad.','11/11/2026','Colonia El Pibe',['media/obras/el-pibe-01.jpg','media/obras/el-pibe-02.jpg','media/obras/el-pibe-03.jpg'],''],
 [1,'Actividad navideña','Celebración navideña en la isla Madresal','Compartimos piñatas, golosinas, juguetes y rifas de regalos.','En la isla Madresal celebramos la Navidad con quiebra de piñatas, degustación de golosinas, entrega de juguetes y rifas de regalos.','17/12/2026','Isla Madresal',['media/obras/madresal-01.jpg','media/obras/madresal-02.jpg','media/obras/madresal-03.jpg'],''],
 [0,'Gestión agrícola','Reunión con agricultores de Mata de Piña','Conversamos sobre las gestiones con el MAG para apoyar a productores con paquetes agrícolas.','Nos reunimos con agricultores de Mata de Piña para compartir información sobre las gestiones con el MAG para la entrega de paquetes agrícolas, orientados a aumentar la producción y apoyar la seguridad alimentaria ante el fenómeno de El Niño.','15/10/2026','Comunidad Mata de Piña, cantón San Marcos Lempa',['media/obras/mata-de-pina-01.jpg','media/obras/mata-de-pina-02.jpg'],''],
 [0,'Actividad navideña','Celebración navideña en La Gaviota','Compartimos una jornada con piñatas, golosinas y entrega de juguetes.','En la comunidad La Gaviota celebramos la Navidad con quiebra de piñatas, degustación de golosinas y entrega de juguetes.','22/12/2026','Comunidad La Gaviota 1',['media/obras/la-gaviota-01.jpg','media/obras/la-gaviota-02.jpg'],'']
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
 const activate=()=>{if(!expanded)expand(true);selectDistrict(zone.dataset.id);};
 zone.onclick=activate;
 zone.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}};
});
districts.forEach((name,i)=>{
 d.add(new Option(name,i));
 const link=document.querySelector('#places [data-district="'+i+'"]');
 link.onclick=()=>{expand(true);selectDistrict(i);};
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
function openDetail([i,cat,title,what,how,date='',place='',photos=[],video='']){
 $('#where').textContent=districts[i];$('#title').textContent=title;
 $('#what').textContent=what;$('#how').textContent=how;
 $('#detailLabel').textContent=completed?'Información del proyecto':'¿Cómo empezar?';
 $('#detailDate').textContent=date;$('#detailPlace').textContent=place;
 $('.detail-meta').hidden=!(date||place);
 const gallery=$('#detailPhotos');gallery.replaceChildren();
 photos.forEach((src,index)=>{
  const open=document.createElement('button');open.type='button';open.className='photo-open';
  open.setAttribute('aria-label','Ampliar foto '+(index+1)+' de '+title);
  const img=document.createElement('img');img.src=src;img.alt='Foto '+(index+1)+' de '+title;img.loading='lazy';
  open.append(img);
  open.onclick=()=>{const viewer=$('#photoViewer');$('#photoViewerImage').src=src;$('#photoViewerImage').alt=img.alt;viewer.showModal();};
  gallery.append(open);
 });
 $('#detailMediaNote').textContent=photos.length&&video?'Fotos y video de esta actividad.':photos.length?'Fotos de esta actividad.':'Material de esta actividad.';
 $('#detailVideo').replaceChildren();
 if(video){const player=document.createElement('video');player.controls=true;player.playsInline=true;player.preload='metadata';player.src=video;player.setAttribute('aria-label','Video de '+title);$('#detailVideo').append(player);}
 $('#detailMediaNote').hidden=!(photos.length||video);
 $('#detailMedia').hidden=!(photos.length||video);
 lockBackgroundScroll();
 modal.showModal();
}
modal.addEventListener('close',unlockBackgroundScroll);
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
  summary.append(el('p','Aún no hay proyectos registrados para '+$('#location').textContent+'.'));
  const show=el('button','Ver ideas para '+$('#location').textContent+' →');
  show.onclick=()=>switchMode(false);summary.append(show);
 }else if(id===''){
  if(!expanded){
   summary.append(el('p','Consulta los proyectos de Jiquilisco, Puerto El Triunfo, San Agustín y San Francisco Javier.'));
   const enter=el('button','Explorar los cuatro distritos →');
   enter.onclick=()=>expand(true);summary.append(enter);
  }else{
   summary.append(el('p','Selecciona un distrito para consultar sus proyectos o explora el listado completo.'));
  }
  const list=el('a','Ver '+rows.length+(completed?' proyectos':' ideas')+' ↓');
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
  const [i,cat,title,what]=row;
  if((c.value && c.value!==cat)||!normalize([districts[i],...row.slice(1)].join(' ')).includes(normalize(q.value.trim())))return;
  const card=document.createElement('button');
  if(completed&&row[7]?.length){const img=document.createElement('img');img.src=row[7][0];img.alt='Foto del proyecto: '+title;img.loading='lazy';card.append(img);}
  card.append(el('small',districts[i]+' · '+cat),el('b',title),el('span',what),el('strong',completed?'Ver proyecto ↗':'Ver idea ↗'));
  card.onclick=()=>openDetail(row);cards.append(card);
 });
 const n=cards.childElementCount;
 $('#count').textContent=n?n+(completed?' proyecto':' idea')+(n===1?'':'s'):'No hay coincidencias. Prueba con otro término o limpia los filtros.';
}
d.onchange=()=>{const id=d.value;if(!expanded)expand(true);selectDistrict(id);};
[c,q].forEach(field=>field.oninput=render);
$('#clear').onclick=()=>selectDistrict('');
expand(false);switchMode(obras.length>0);
