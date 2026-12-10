// 3D
const R = new THREE.WebGLRenderer({
  canvas: $('gl'),
  alpha: true,
  antialias: true
});
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.outputEncoding = THREE.sRGBEncoding;
const S = new THREE.Scene(),
  Cm = new THREE.PerspectiveCamera(45, 1, .1, 100);
Cm.position.set(0, .4, 9);
S.add(new THREE.AmbientLight(0xffffff, .6));
