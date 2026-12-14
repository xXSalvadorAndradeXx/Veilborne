(() => {
  const {municipalities, projects} = window.SiteData;
  const tabs = document.getElementById('municipality-tabs');
  const grid = document.getElementById('district-buttons');
  let municipality = 'Usulután Oeste';
  let district = municipalities[municipality][0];
  function button(text, selected, action) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = text;
    b.setAttribute('aria-pressed', String(selected)); b.addEventListener('click', action); return b;
  }
  function render() {
    tabs.replaceChildren(...Object.keys(municipalities).map(m => button(m, m === municipality, () => {municipality=m;district=municipalities[m][0];render();tabs.querySelector('[aria-pressed="true"]').focus();})));
    grid.replaceChildren(...municipalities[municipality].map(d=>button(d, d===district, ()=>{district=d;render();grid.querySelector('[aria-pressed="true"]').focus();})));
    document.getElementById('district-title').textContent=district;
    document.getElementById('district-municipality').textContent=municipality;
    const matches=projects.filter(p=>p.district===district);
    document.getElementById('district-count').textContent=matches.length;
    const list=document.getElementById('district-projects');
    if(!matches.length) list.replaceChildren(window.SiteUI.empty('Sin obras documentadas','Todavía no hay registros disponibles en este distrito.'));
    else list.replaceChildren(...matches.map(p=>{const b=button(p.title,false,()=>window.SiteUI.showProject(p));b.className='mini-project';b.removeAttribute('aria-pressed');if(p.image){const img=document.createElement('img');img.src=p.image;img.alt=p.imageAlt||p.title;img.loading='lazy';img.style.cssText='width:100%;height:100px;object-fit:cover;border-radius:8px;display:block;margin-bottom:8px';b.prepend(img);}const info=document.createElement('small');info.style.display='block';info.textContent=[p.date,p.description].filter(Boolean).join(' · ');b.append(info);return b;}));
  }
  window.initTerritory=()=>{document.getElementById('district-link').addEventListener('click',()=>{document.getElementById('search').value='';document.getElementById('category-filter').value='';document.getElementById('district-filter').value=district;window.SiteUI.renderProjects();});render();};
})();
