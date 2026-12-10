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
function startDrone() {
  if (drone) return;
  const m = ac.createGain();
  m.gain.value = 0;
  const f = ac.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 380;
  const l = ac.createOscillator();
  l.frequency.value = .12;
  const lg = ac.createGain();
  lg.gain.value = 160;
  l.connect(lg).connect(f.frequency);
  l.start();
  [55, 55.4, 82.5].forEach(x => {
    const o = ac.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = x;
    o.connect(f);
    o.start()
  });
  f.connect(m).connect(ac.destination);
  drone = m
}
function setSound(v) {
  on = v;
  snd.textContent = 'Sound: ' + (v ? 'on' : 'off');
  if (v) {
    A();
    startDrone();
    drone.gain.linearRampToValueAtTime(.05, ac.currentTime + 1.5)
  } else if (drone) drone.gain.linearRampToValueAtTime(0, ac.currentTime + .4)
}
snd.onclick = () => {
  setSound(!on);
  blip(900, .1, 'square', .04, 300)
};
