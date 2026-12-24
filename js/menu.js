const menuButton = document.getElementById('menu');
const siteNav = document.getElementById('nav');

if (menuButton && siteNav) {
  const setOpen = open => {
    siteNav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  siteNav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (!siteNav.contains(event.target) && !menuButton.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setOpen(false);
  });
  addEventListener('resize', () => { if (innerWidth > 780) setOpen(false); });
}
