// 3D
const R = new THREE.WebGLRenderer({
  canvas: $('gl'),
  alpha: true,
  antialias: true
});
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.outputEncoding = THREE.sRGBEncoding;
