let ac, on = false,
  drone;
const snd = $('snd');
function A() {
  if (!ac) ac = new(window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume()
}
function blip(f, d, ty, g, sw) {
  if (!on) return;
  const o = ac.createOscillator(),
    v = ac.createGain();
  o.type = ty;
  o.frequency.setValueAtTime(f, ac.currentTime);
  if (sw) o.frequency.exponentialRampToValueAtTime(sw, ac.currentTime + d);
  v.gain.setValueAtTime(g, ac.currentTime);
  v.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d);
  o.connect(v).connect(ac.destination);
  o.start();
  o.stop(ac.currentTime + d)
}
