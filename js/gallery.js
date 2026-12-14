window.initGallery=()=>{
  const grid=document.getElementById('gallery-grid');
  const items=[...window.SiteData.gallery,...window.SiteData.projects.filter(p=>p.image).map(p=>({image:p.image,caption:p.title,alt:p.imageAlt,source:p.source}))];
  if(!items.length){grid.replaceChildren(window.SiteUI.empty('Archivo fotográfico pendiente','Las fotografías se incorporarán cuando se disponga de material real.'));return;}
  grid.replaceChildren(...items.map(item=>{
    const button=document.createElement('button');button.type='button';button.className='gallery-item';
    const image=document.createElement('img');image.src=item.image;image.alt=item.alt||item.caption||'Fotografía documentada';image.loading='lazy';
    const caption=document.createElement('span');caption.textContent=item.caption||'Fotografía';button.append(image,caption);
    button.addEventListener('click',()=>{const img=image.cloneNode();img.loading='eager';const p=document.createElement('p');p.textContent=item.caption||'';window.SiteUI.openDetail('Archivo fotográfico',[img,p,window.SiteUI.sourceNode(item.source)]);});return button;
  }));
};
