// Añadir únicamente los perfiles oficiales confirmados (URL HTTPS completa).
// Si no hay enlaces confirmados, el bloque social permanece oculto.
(() => {
 const socials = {
  Facebook: '',
  Instagram: '',
  TikTok: '',
  YouTube: '',
  X: ''
 };
 const icons = {Facebook:'f',Instagram:'◎',TikTok:'♪',YouTube:'▶',X:'𝕏'};
 const container=document.getElementById('socialLinks');
 const section=document.getElementById('footerSocials');
 for(const [name,value] of Object.entries(socials)){
  if(!value)continue;
  let url;
  try {url=new URL(value);if(url.protocol!=='https:')continue;}catch{continue;}
  const a=document.createElement('a');
  a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';
  a.setAttribute('aria-label',name+' (abre en una ventana nueva)');
  const icon=document.createElement('span');icon.className='social-icon';
  icon.setAttribute('aria-hidden','true');icon.textContent=icons[name]||'↗';
  const text=document.createElement('span');text.textContent=name;
  a.append(icon,text);container.append(a);
 }
 section.hidden=container.childElementCount===0;
 document.getElementById('footerYear').textContent=String(new Date().getFullYear());
})();
