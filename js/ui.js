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
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    blip(600, .08, 'triangle', .03, 1200)
  }
}), {
  threshold: .15
});
document.querySelectorAll('.rv').forEach((e, i) => {
  if (e.classList.contains('card')) e.style.transitionDelay = (i % 3) * .1 + 's';
  io.observe(e)
});
document.querySelectorAll('.card').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    el.style.transform = `perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`
  });
  el.addEventListener('mouseleave', () => el.style.transform = '')
});
