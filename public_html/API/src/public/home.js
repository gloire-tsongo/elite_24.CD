function updateTitleMarquees() {
  document.querySelectorAll('.mock-title-track').forEach(track => {
    track.style.removeProperty('--title-item-width');
    const title = track.firstElementChild;
    const distance = Math.max(title.getBoundingClientRect().width, track.parentElement.clientWidth);
    track.style.setProperty('--title-item-width', `${distance}px`);
    track.style.setProperty('--title-offset', `-${distance}px`);
    track.style.setProperty('--title-duration', `${Math.max(28, distance / 18)}s`);
  });
}

function updateFlashTickerSpeed() {
  const ticker = document.querySelector('.mock-ticker');
  const group = ticker && ticker.querySelector('.mock-ticker-group');
  if (!ticker || !group) return;

  const duration = Math.max(18, group.scrollWidth / 70);
  ticker.style.setProperty('--ticker-duration', `${duration}s`);
}

updateTitleMarquees();
updateFlashTickerSpeed();
window.addEventListener('resize', updateTitleMarquees);
window.addEventListener('resize', updateFlashTickerSpeed);
if ('ResizeObserver' in window) {
  const titleMarqueeObserver = new ResizeObserver(updateTitleMarquees);
  document.querySelectorAll('.mock-title-track').forEach(track => titleMarqueeObserver.observe(track.parentElement));
}
if (document.fonts) document.fonts.ready.then(() => {
  updateTitleMarquees();
  updateFlashTickerSpeed();
});
