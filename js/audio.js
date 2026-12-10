let ac, on = false,
  drone;
const snd = $('snd');
function A() {
  if (!ac) ac = new(window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume()
}
