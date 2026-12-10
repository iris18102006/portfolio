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
const dl = new THREE.DirectionalLight(0xffffff, 1.1);
dl.position.set(3, 5, 4);
S.add(dl);
const l1 = new THREE.PointLight(0x00c8ff, 3, 25),
  l2 = new THREE.PointLight(0xff1f5a, 3, 25);
S.add(l1, l2);
const ec = [0, 1, 2, 3, 4, 5].map(i => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    g = x.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, '#fff');
  g.addColorStop(.5, i % 2 ? '#9fe9ff' : '#ffd0dc');
  g.addColorStop(1, '#444');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return c
});
const ct = new THREE.CubeTexture(ec);
ct.needsUpdate = true;
ct.encoding = THREE.sRGBEncoding;
S.environment = new THREE.PMREMGenerator(R).fromCubemap(ct).texture;
const grid = new THREE.GridHelper(44, 44, 0xff1f5a, 0x7d8a96);
grid.position.y = -2.7;
grid.material.transparent = true;
grid.material.opacity = .4;
S.add(grid);
const H = new THREE.Group();
S.add(H);
const rm = (r, c) => new THREE.Mesh(new THREE.TorusGeometry(r, .014, 8, 160), new THREE.MeshBasicMaterial({
  color: c
}));
const r1 = rm(2.8, 0x00b8ea),
  r2 = rm(3.3, 0xff1f5a);
r1.rotation.x = 1.2;
r2.rotation.y = 1.2;
H.add(r1, r2);
const N = 1200,
  pa = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  const r = 5 + Math.random() * 10,
    a = Math.random() * 6.28,
    b = Math.acos(2 * Math.random() - 1);
  pa.set([r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b)], i * 3)
}
const pg = new THREE.BufferGeometry();
pg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
const pts = new THREE.Points(pg, new THREE.PointsMaterial({
  color: 0x0b0b10,
  size: .03
}));
S.add(pts);
let helm;
new THREE.GLTFLoader().load('assets/helmet.glb', g => {
  const o = g.scene,
    bx = new THREE.Box3().setFromObject(o),
    z = bx.getSize(new THREE.Vector3());
  o.position.sub(bx.getCenter(new THREE.Vector3()));
  helm = new THREE.Group();
  helm.add(o);
  helm.userData.b = 3.6 / z.y;
  helm.scale.setScalar(.001);
  H.add(helm)
}, undefined, console.error);
function rs() {
  R.setSize(innerWidth, innerHeight, false);
  Cm.aspect = innerWidth / innerHeight;
  Cm.updateProjectionMatrix()
}
rs();
addEventListener('resize', rs);
let p = 0;
addEventListener('scroll', () => {
  p = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
  $('pct').textContent = Math.round(p * 100)
});
let tx = 0,
  ty = 0,
  hv = 0;
const clk = new THREE.Clock();
(function loop() {
  const T = clk.getElapsedTime(),
    W = innerWidth > 800;
  tx += ((mx / innerWidth - .5) - tx) * .05;
  ty += ((my / innerHeight - .5) - ty) * .05;
  kick *= .9;
  H.position.set(W ? 2.9 : 0, W ? 0 : 2.1, 0);
  hv += ((W ? 1 : .72) - hv) * .06;
  r1.rotation.z = T * .4;
  r2.rotation.x = T * .3;
  r1.scale.setScalar(1 + kick);
  r2.scale.setScalar(1 + kick);
  if (helm) {
    helm.scale.setScalar(helm.userData.b * hv * (1 + kick));
    helm.rotation.y = Math.sin(T * .5) * .5 + tx * .9 + p * 6.28;
    helm.rotation.x = ty * .5;
    helm.position.y = Math.sin(T * 1.2) * .08
  }
  l1.position.set(Math.cos(T) * 5, 1, 3);
  l2.position.set(-Math.cos(T) * 5, -1, 3);
  pts.rotation.y = T * .02 + p * 2;
  grid.position.z = (T * .6) % 1;
  Cm.position.z = 9 - p * 1;
  R.render(S, Cm);
  requestAnimationFrame(loop)
})();
