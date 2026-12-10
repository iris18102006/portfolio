const bn = $('bn'),
  L = ['mounting /dev/iris', 'loading 3d core', 'calibrating audio', 'link established'];
let c = 0;
const iv = setInterval(() => {
  c = Math.min(100, c + Math.ceil(Math.random() * 9));
  bn.textContent = String(c).padStart(3, '0');
  $('bl').textContent = '> ' + L[Math.min(3, c / 26 | 0)];
  if (c >= 100) {
    clearInterval(iv);
    $('go').style.display = $('mute').style.display = 'inline-block'
  }
}, 50);
$('go').onclick = () => {
  A();
  setSound(true);
  blip(100, .8, 'sawtooth', .08, 2400);
  $('boot').classList.add('off')
};
$('mute').onclick = () => $('boot').classList.add('off');
