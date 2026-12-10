const $ = id => document.getElementById(id);
const P = [
  ["01", "Resonant", "Voice AI study assistant for visually impaired students. Team of 5, built together with Aleks. 1st place at Build with AI Tirana 2026.", "Voice AI · LiveKit · Claude", "https://github.com/iris18102006/ResonantAI"],
  ["02", "IrisOS", "My own Debian-based Linux distribution, built with live-build.", "Debian · live-build", "https://github.com/iris18102006/IrisOS"],
  ["03", "ShellQuest", "Learn Linux by solving puzzles in a fake terminal in your browser.", "Browser · Linux", "https://github.com/iris18102006/ShellQuest"],
  ["04", "Hand Particle System", "Real-time particles you control with your hands.", "Python · OpenCV · MediaPipe", "https://github.com/iris18102006/Hand-particle-system"],
  ["05", "Cipher Chat", "End-to-end encrypted web chat that grew into an early-2000s style social app: profiles, feed, friends, groups, files and voice messages.", "E2EE · Web", "https://github.com/iris18102006/cipher-chat"],
  ["06", "PixelWax", "A retro pixel-art vinyl player in your browser. Drop in audio, shelve albums with generated covers, spin them with a working tonearm, EQ and pitch control.", "Vanilla JS · Web Audio", "https://github.com/iris18102006/PixelWax"]
];
$('grid').innerHTML = P.map(p => `<a class="card rv" href="${p[4]}" target="_blank" rel="noopener"><i>[ ${p[0]} ]</i><h3>${p[1]}</h3><p>${p[2]}</p><u>${p[3]} ↗</u></a>`).join('');
const t = ['Systems', 'Hackathons', 'Voice AI', 'Linux', 'Open source'].map(x => x + '<b>//</b>').join('');
$('mq').innerHTML = t + t + t + t;
