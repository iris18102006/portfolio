const cur = $('cur');
document.addEventListener('mouseover', e => {
  if (e.target.closest('a,button,.card')) {
    cur.classList.add('h');
    blip(1400 + Math.random() * 400, .05, 'square', .025)
  } else cur.classList.remove('h')
});
let kick = 0;
document.addEventListener('click', () => {
  kick = .18;
  blip(200, .3, 'sawtooth', .05, 1800)
});
let mx = 0,
  my = 0;
addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top = my + 'px'
});
setInterval(() => $('clk').textContent = new Date().toLocaleTimeString('en-GB', {
  timeZone: 'Europe/Tirane'
}), 1000);
