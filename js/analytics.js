import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { firebaseConfig, firebaseConfigured } from './firebase-config.js';

if (firebaseConfigured) {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const sessionKey = 'veilborne_analytics_session';
  let sessionId = sessionStorage.getItem(sessionKey);
  if (!sessionId) {
    sessionId = crypto.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem(sessionKey, sessionId);
  }
  const device = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ? 'Móvil' : 'PC';
  const page = location.pathname || '/';
  const send = (type, extra = {}) => addDoc(collection(db, 'analytics_events'), {
    type, page, device, sessionId, createdAt: serverTimestamp(), ...extra
  }).catch(() => {});

  const visitKey = `veilborne_last_visit:${page}`;
  let countVisit = true;
  try {
    const lastVisit = Number(localStorage.getItem(visitKey) || 0);
    countVisit = Date.now() - lastVisit >= 10 * 60 * 1000;
    if (countVisit) localStorage.setItem(visitKey, String(Date.now()));
  } catch {}
  if (countVisit) send('visit');
  document.addEventListener('click', event => {
    const element = event.target.closest('a,button,[role="button"],input,select');
    if (!element || element.closest('#adminDashboard')) return;
    const target = element.id ? `#${element.id}` : element.tagName.toLowerCase();
    let destination = '';
    if (element instanceof HTMLAnchorElement) {
      try { const url = new URL(element.href); destination = url.origin === location.origin ? `${url.pathname}${url.hash}` : url.hostname; } catch {}
    }
    send('click', { target, destination });
  }, { passive: true });

  let mark = Date.now();
  let seconds = 0;
  const flush = () => {
    const now = Date.now();
    if (document.visibilityState === 'visible') seconds += Math.max(0, Math.round((now - mark) / 1000));
    mark = now;
    if (seconds > 0) { send('dwell', { seconds: Math.min(seconds, 120) }); seconds = 0; }
  };
  setInterval(flush, 30000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); else mark = Date.now(); });
  addEventListener('pagehide', flush);
}
