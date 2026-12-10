const cur = $('cur');
document.addEventListener('mouseover', e => {
  if (e.target.closest('a,button,.card')) {
    cur.classList.add('h');
    blip(1400 + Math.random() * 400, .05, 'square', .025)
  } else cur.classList.remove('h')
});
