import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, collection, query, where, orderBy, Timestamp, onSnapshot } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { firebaseConfig, firebaseConfigured, adminEmail } from '../js/firebase-config.js';

const $ = selector => document.querySelector(selector);
const setup = $('#setupNotice'), login = $('#loginPanel'), dashboard = $('#dashboard');
const pageSize = 10;
let currentPage = 1, visibleEvents = [];
$('#dayFilter').value = dateInputValue(new Date());
$('#dayFilter').max = dateInputValue(new Date());
if (!firebaseConfigured) {
  $('#connection').textContent = 'Falta configurar'; setup.hidden = false;
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  let stopEvents = null, authorized = false;

  function watchSelectedDay() {
    if (!authorized) return;
    if (stopEvents) stopEvents();
    currentPage = 1;
    const [year, month, day] = $('#dayFilter').value.split('-').map(Number);
    const start = new Date(year, month - 1, day);
    const end = new Date(year, month - 1, day + 1);
    $('#selectedDay').textContent = start.toLocaleDateString([], {weekday:'long',year:'numeric',month:'long',day:'numeric'});
    $('#updated').textContent = 'Cargando registros…';
    $('#readError').hidden = true;
    const eventsQuery = query(collection(db, 'analytics_events'),
      where('createdAt', '>=', Timestamp.fromDate(start)),
      where('createdAt', '<', Timestamp.fromDate(end)),
      orderBy('createdAt', 'desc'));
    stopEvents = onSnapshot(eventsQuery, snapshot => {
      const rows = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      render(rows);
      $('#updated').textContent = `Actualizado ${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'})}`;
    }, error => {
      const code = error.code || 'unknown';
      $('#connection').textContent = `Error: ${code}`;
      $('#readError').hidden = false;
      $('#readError').textContent = code === 'permission-denied'
        ? 'Firestore denegó la lectura. Confirma que publicaste las reglas de la guía y que el correo administrador coincide exactamente con adminEmail y con el correo escrito en la regla.'
        : `Firebase no pudo leer analytics_events (${code}). Revisa la conexión y la configuración de Firestore.`;
    });
  }

  $('#dayFilter').addEventListener('change', watchSelectedDay);
  $('#previousDay').onclick = () => shiftSelectedDay(-1);
  $('#nextDay').onclick = () => shiftSelectedDay(1);

  $('#loginForm').addEventListener('submit', async event => {
    event.preventDefault(); $('#loginError').textContent = '';
    try { await signInWithEmailAndPassword(auth, $('#email').value.trim(), $('#password').value); }
    catch { $('#loginError').textContent = 'No se pudo iniciar sesión. Revisa el correo, la contraseña y la configuración de Firebase.'; }
  });
  $('#logout').onclick = () => signOut(auth);

  onAuthStateChanged(auth, user => {
    if (stopEvents) { stopEvents(); stopEvents = null; }
    if (!user) {
      authorized = false;
      dashboard.hidden = true; login.hidden = false; $('#connection').textContent = 'Sin iniciar sesión'; return;
    }
    if (user.email?.toLowerCase() !== adminEmail.toLowerCase()) {
      signOut(auth); $('#loginError').textContent = 'Este correo no tiene acceso al panel.'; return;
    }
    login.hidden = true; dashboard.hidden = false; $('#connection').textContent = 'Conectado'; $('#userEmail').textContent = user.email;
    authorized = true;
    watchSelectedDay();
  });
}

function render(events) {
  visibleEvents = events;
  const visits = events.filter(item => item.type === 'visit');
  const clicks = events.filter(item => item.type === 'click');
  const dwell = events.filter(item => item.type === 'dwell');
  const sessionSeconds = new Map();
  dwell.forEach(item => sessionSeconds.set(item.sessionId, (sessionSeconds.get(item.sessionId) || 0) + Number(item.seconds || 0)));
  const seconds = [...sessionSeconds.values()];
  const average = seconds.length ? Math.round(seconds.reduce((sum, n) => sum + n, 0) / seconds.length) : 0;
  $('#visits').textContent = visits.length;
  $('#clicks').textContent = clicks.length;
  $('#average').textContent = formatDuration(average);
  const selectedDate = $('#dayFilter').value;
  $('#active').textContent = selectedDate === dateInputValue(new Date())
    ? new Set(visits.filter(item => item.createdAt.toDate().getTime() > Date.now() - 300000).map(item => item.sessionId)).size
    : 0;
  const mobile = visits.filter(item => item.device === 'Móvil').length;
  $('#devices').textContent = `${mobile} móvil · ${visits.length - mobile} PC`;
  const pages = Math.max(1, Math.ceil(events.length / pageSize));
  currentPage = Math.min(currentPage, pages);
  const body = $('#eventRows'); body.replaceChildren();
  events.slice((currentPage - 1) * pageSize, currentPage * pageSize).forEach(item => {
    const time = item.createdAt?.toDate?.(); if (!time) return;
    const row = document.createElement('tr');
    const values = [time.toLocaleString([], {dateStyle:'short',timeStyle:'medium'}), label(item), item.type === 'click' ? `${item.target || 'Elemento'}${item.destination ? ` → ${item.destination}` : ''}` : item.page || '/', item.device || '—', item.type === 'dwell' ? formatDuration(item.seconds || 0) : '—'];
    values.forEach((value, index) => { const cell = document.createElement('td'); cell.textContent = value; if (index === 1) { const badge = document.createElement('span'); badge.className = 'pill'; badge.textContent = value; cell.replaceChildren(badge); } row.append(cell); });
    body.append(row);
  });
  $('#empty').hidden = events.length > 0;
  $('#pagination').hidden = events.length === 0;
  $('#pageLabel').textContent = `Página ${currentPage} de ${pages}`;
  $('#previousPage').disabled = currentPage <= 1;
  $('#nextPage').disabled = currentPage >= pages;
}
$('#previousPage').onclick = () => { if (currentPage > 1) { currentPage--; render(visibleEvents); } };
$('#nextPage').onclick = () => { if (currentPage < Math.ceil(visibleEvents.length / pageSize)) { currentPage++; render(visibleEvents); } };
function dateInputValue(date) { return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0,10); }
function shiftSelectedDay(amount) {
  const [year, month, day] = $('#dayFilter').value.split('-').map(Number);
  const selected = new Date(year, month - 1, day + amount);
  const today = dateInputValue(new Date());
  const value = dateInputValue(selected);
  $('#dayFilter').value = value > today ? today : value;
  $('#dayFilter').dispatchEvent(new Event('change'));
}
function label(item) { return item.type === 'visit' ? 'Visita' : item.type === 'click' ? 'Clic' : item.type === 'dwell' ? 'Tiempo' : item.type; }
function formatDuration(value) { const seconds = Math.max(0, Math.round(Number(value) || 0)); return seconds < 60 ? `${seconds} s` : `${Math.floor(seconds / 60)} min ${seconds % 60} s`; }
