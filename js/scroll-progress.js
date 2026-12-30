const progressLine = document.getElementById('scrollProgress');
let scheduled = false;

function updateProgress() {
  if (!progressLine || scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressLine.style.transform = `scaleX(${progress})`;
  });
}

addEventListener('scroll', updateProgress, {passive:true});
addEventListener('resize', updateProgress, {passive:true});
addEventListener('load', updateProgress, {once:true});
if ('ResizeObserver' in window) new ResizeObserver(updateProgress).observe(document.body);
updateProgress();
