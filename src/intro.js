// Maquette de l'ouverture : carte en relief (axonométrie), trajet aéroport de Faro → Cerro de Alportel.
// Données réelles : relief Copernicus 30 m (sous-échantillonné ~80 m), trajet routier OSRM / OpenStreetMap.
// Unités de la scène : 1 = 1 km. x vers l'est, z vers le sud, origine = le terrain.
import * as THREE from 'three';

const EXAG = 2.5;          // exagération du relief
const DUREE = 34;          // secondes pour tout le film
const BASE_SOCLE = -0.35;  // fond du socle (km)

const STYLES = {
  maquette: { fond: '#efe8dc', bas: '#f1e9d8', mid: '#e4d7be', haut: '#cfbb9a', eau: '#d3dcd8', cote: '#97aaa6', ligne: '#7d6c52', force: 0.5, socle: '#ddd0b8', route: '#c08a3e', amb: 0.6, dif: 0.52 },
  carte:    { fond: '#e8dabd', bas: '#efe0bc', mid: '#dcc394', haut: '#b48f61', eau: '#b8c8b6', cote: '#5d4f3e', ligne: '#6f4f31', force: 0.5, socle: '#c4aa82', route: '#a3352a', amb: 0.7, dif: 0.38 },
  nature:   { fond: '#e3e6e1', bas: '#d2c59c', mid: '#8c9a60', haut: '#56653e', eau: '#7aa3b2', cote: '#efe4c6', ligne: '#3e4a2e', force: 0.0, socle: '#8a7558', route: '#f0b445', amb: 0.52, dif: 0.7 },
};

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

const [carte, brut] = await Promise.all([
  fetch('./intro/carte.json').then((r) => r.json()),
  fetch('./intro/relief.bin').then((r) => r.arrayBuffer()),
]);
const G = carte.grille;
const hauteurs = Float32Array.from(new Uint16Array(brut), (v) => v / 10); // mètres

// --- hauteur réelle (m) en un point (km), interpolation bilinéaire
function hauteurEn(xk, zk) {
  const c = Math.min(Math.max((xk * 1000 - G.x0) / G.pas_x, 0), G.largeur - 1.001);
  const r = Math.min(Math.max((zk * 1000 - G.z0) / G.pas_z, 0), G.hauteur - 1.001);
  const c0 = Math.floor(c), r0 = Math.floor(r), fc = c - c0, fr = r - r0;
  const i = r0 * G.largeur + c0;
  const a = hauteurs[i], b = hauteurs[i + 1], d = hauteurs[i + G.largeur], e = hauteurs[i + G.largeur + 1];
  return (a * (1 - fc) + b * fc) * (1 - fr) + (d * (1 - fc) + e * fc) * fr;
}
const yEn = (xk, zk) => (hauteurEn(xk, zk) / 1000) * EXAG;

// --- scène
const rendu = new THREE.WebGLRenderer({ antialias: true });
rendu.setPixelRatio(Math.min(devicePixelRatio, 2));
$('scene').appendChild(rendu.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(22, 1, 0.05, 600);
const LUMIERE = new THREE.Vector3(-0.55, 0.75, 0.35).normalize(); // soleil du sud-ouest
scene.add(new THREE.AmbientLight(0xffffff, 1.4));
const soleil = new THREE.DirectionalLight(0xffffff, 1.8);
soleil.position.copy(LUMIERE).multiplyScalar(50);
scene.add(soleil);

// --- terrain
const largeurKm = ((G.largeur - 1) * G.pas_x) / 1000, hauteurKm = ((G.hauteur - 1) * G.pas_z) / 1000;
const geo = new THREE.PlaneGeometry(largeurKm, hauteurKm, G.largeur - 1, G.hauteur - 1);
geo.rotateX(-Math.PI / 2);
geo.translate(G.x0 / 1000 + largeurKm / 2, 0, G.z0 / 1000 + hauteurKm / 2);
const pos = geo.attributes.position;
for (let i = 0; i < pos.count; i++) pos.setY(i, (hauteurs[i] / 1000) * EXAG);
geo.setAttribute('hauteur', new THREE.BufferAttribute(hauteurs, 1));
geo.computeVertexNormals();

const uniforms = {
  cBas: { value: new THREE.Color() }, cMid: { value: new THREE.Color() }, cHaut: { value: new THREE.Color() },
  cEau: { value: new THREE.Color() }, cCote: { value: new THREE.Color() }, cLigne: { value: new THREE.Color() },
  force: { value: 0 }, amb: { value: 0.6 }, dif: { value: 0.5 }, L: { value: LUMIERE },
};
const matTerrain = new THREE.ShaderMaterial({
  uniforms,
  vertexShader: /* glsl */ `
    attribute float hauteur;
    varying float vH; varying vec3 vN;
    void main() { vH = hauteur; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform vec3 cBas, cMid, cHaut, cEau, cCote, cLigne, L;
    uniform float force, amb, dif;
    varying float vH; varying vec3 vN;
    float trait(float v, float largeur) { return 1.0 - min(abs(fract(v - 0.5) - 0.5) / max(fwidth(v), 1e-5) / largeur, 1.0); }
    void main() {
      float h = vH;
      vec3 n = normalize(vN);
      vec3 c = mix(cBas, cMid, smoothstep(8.0, 140.0, h));
      c = mix(c, cHaut, smoothstep(140.0, 480.0, h));
      c *= amb + dif * max(dot(n, normalize(L)), 0.0);
      // courbes de niveau : fines tous les 25 m, maîtresses tous les 100 m
      float lignes = max(trait(h / 25.0, 1.0) * 0.5, trait(h / 100.0, 1.4));
      c = mix(c, cLigne, lignes * force * step(3.0, h));
      // eau (mer, lagune de la Ria Formosa) et trait de côte
      c = mix(c, cEau, 1.0 - smoothstep(0.6, 2.0, h));
      c = mix(c, cCote, trait(h / 3.2 + 0.5, 1.2) * (1.0 - step(3.0, h)) * 0.85);
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`,
});
scene.add(new THREE.Mesh(geo, matTerrain));

// --- socle (les tranches de la maquette)
const matSocle = new THREE.MeshLambertMaterial();
function tranche(indices) {
  const p = [], idx = [];
  indices.forEach((i, k) => {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    p.push(x, y, z, x, BASE_SOCLE, z);
    if (k > 0) { const a = (k - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, matSocle);
  m.material.side = THREE.DoubleSide;
  scene.add(m);
}
const W = G.largeur, H = G.hauteur, plage = (n, f) => Array.from({ length: n }, (_, k) => f(k));
tranche(plage(W, (k) => k));                       // nord
tranche(plage(W, (k) => (H - 1) * W + k));         // sud
tranche(plage(H, (k) => k * W));                   // ouest
tranche(plage(H, (k) => k * W + W - 1));           // est

// --- trajet routier
const pts = [];
for (const [x, z] of carte.trajet) {
  const v = new THREE.Vector3(x / 1000, 0, z / 1000);
  if (pts.length && v.distanceTo(pts[pts.length - 1]) < 0.04) continue;
  v.y = yEn(v.x, v.z) + 0.03;
  pts.push(v);
}
const courbe = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
const SEG = 1400, RAD = 8;
const geoRoute = new THREE.TubeGeometry(courbe, SEG, 0.022, RAD, false);
const matRoute = new THREE.MeshBasicMaterial({ transparent: true });
const route = new THREE.Mesh(geoRoute, matRoute);
scene.add(route);
const geoHalo = new THREE.TubeGeometry(courbe, SEG, 0.07, RAD, false);
const matHalo = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.22, depthWrite: false });
const halo = new THREE.Mesh(geoHalo, matHalo);
scene.add(halo);
const tete = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffffff }));
scene.add(tete);
const routeEn = (p) => courbe.getPointAt(Math.min(Math.max(p, 0), 1));

// --- quatre volumes symboliques (repère, pas la géométrie réelle)
const site = new THREE.Vector3(0, yEn(0, 0), 0);
const villas = new THREE.Group();
const matVilla = new THREE.MeshLambertMaterial({ color: 0xffffff });
[[-0.045, -0.012], [-0.012, -0.02], [0.022, 0.01], [0.052, 0.002]].forEach(([dx, dz]) => {
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.026, 0.022), matVilla);
  b.geometry.translate(0, 0.012, 0);
  b.position.set(dx, yEn(dx, dz) - 0.004, dz);
  b.rotation.y = 0.35;
  villas.add(b);
});
scene.add(villas);

// --- étiquettes
const etiquettes = carte.reperes.map((r) => {
  const el = document.createElement('div');
  el.className = `etiquette ${r.type}`;
  el.textContent = r.nom;
  el.style.opacity = 0;
  $('etiquettes').appendChild(el);
  const x = r.pos[0] / 1000, z = r.pos[1] / 1000;
  return { el, type: r.type, p: new THREE.Vector3(x, r.type === 'nature' ? 0.05 : yEn(x, z) + 0.02, z) };
});

// --- styles
function appliquerStyle(nom) {
  const s = STYLES[nom] || STYLES.maquette;
  scene.background = new THREE.Color(s.fond);
  document.body.style.background = s.fond;
  uniforms.cBas.value.set(s.bas); uniforms.cMid.value.set(s.mid); uniforms.cHaut.value.set(s.haut);
  uniforms.cEau.value.set(s.eau); uniforms.cCote.value.set(s.cote); uniforms.cLigne.value.set(s.ligne);
  uniforms.force.value = s.force; uniforms.amb.value = s.amb; uniforms.dif.value = s.dif;
  matSocle.color.set(s.socle);
  matRoute.color.set(s.route); matHalo.color.set(s.route);
  document.querySelectorAll('.styles button').forEach((b) => b.classList.toggle('actif', b.dataset.style === nom));
}

// --- chronologie
const lisse = (a, b, t) => { const u = Math.min(Math.max((t - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;
const AERO = new THREE.Vector3(-4.44, 0, 17.19); AERO.y = yEn(AERO.x, AERO.z);
const DEPART = new THREE.Vector3(-1.5, 0, 12.5);
const T_ROUTE = [0.17, 0.58];

// Plans de caméra : distance (km), azimut (° ; 0 = depuis le sud), élévation (°)
const PLANS = [
  { t: 0.00, d: 62, az: -26, el: 30 },
  { t: 0.13, d: 24, az: -16, el: 38 },
  { t: 0.17, d: 34, az: -14, el: 52 },
  { t: 0.45, d: 32, az: -6, el: 54 },
  { t: 0.58, d: 20, az: 0, el: 46 },
  { t: 0.70, d: 6, az: 18, el: 36 },
  { t: 0.84, d: 2.6, az: 32, el: 32 },
  { t: 1.00, d: 2.4, az: 36, el: 31 },
];
function plan(t) {
  let i = 0;
  while (i < PLANS.length - 2 && t > PLANS[i + 1].t) i++;
  const a = PLANS[i], b = PLANS[i + 1], u = lisse(a.t, b.t, t);
  return { d: lerp(a.d, b.d, u), az: lerp(a.az, b.az, u), el: lerp(a.el, b.el, u) };
}
const avanceRoute = (t) => lisse(T_ROUTE[0], T_ROUTE[1], t);
function cible(t) {
  if (t < 0.13) return DEPART.clone().lerp(AERO, lisse(0, 0.13, t));
  if (t < T_ROUTE[0]) return AERO.clone().lerp(routeEn(0), lisse(0.13, T_ROUTE[0], t));
  if (t <= T_ROUTE[1]) return routeEn(avanceRoute(t)).lerp(routeEn(0.55), 0.55 * lisse(T_ROUTE[0], T_ROUTE[0] + 0.08, t) * (1 - lisse(T_ROUTE[1] - 0.12, T_ROUTE[1], t)));
  return routeEn(1).lerp(site, lisse(T_ROUTE[1], 0.66, t));
}

let texteCourant = '';
function textes(sur, titre) {
  const cle = sur + '|' + titre;
  if (cle === texteCourant) return;
  texteCourant = cle;
  $('sur-titre').textContent = sur; $('titre').textContent = titre;
  $('sur-titre').classList.toggle('on', !!sur); $('titre').classList.toggle('on', !!titre);
}

const v = new THREE.Vector3();
function dessiner(t) {
  // caméra
  const c = cible(t), p = plan(t);
  const az = THREE.MathUtils.degToRad(p.az), el = THREE.MathUtils.degToRad(p.el);
  camera.position.set(c.x + Math.sin(az) * Math.cos(el) * p.d, c.y + Math.sin(el) * p.d, c.z + Math.cos(az) * Math.cos(el) * p.d);
  camera.lookAt(c);

  // route qui se trace
  const ar = avanceRoute(t);
  const n = Math.floor(ar * SEG) * RAD * 6;
  geoRoute.setDrawRange(0, n); geoHalo.setDrawRange(0, n);
  tete.visible = ar > 0 && ar < 1;
  tete.position.copy(routeEn(ar));
  tete.scale.setScalar(Math.max(p.d / 30, 0.15));
  const fondu = 1 - lisse(0.64, 0.74, t); // la route s'efface quand on arrive sur le terrain
  matHalo.opacity = 0.25 * Math.min(p.d / 15, 1) * fondu;
  matRoute.opacity = fondu;
  route.visible = halo.visible = fondu > 0;

  // volumes qui sortent du relief
  const s = Math.max(lisse(0.62, 0.72, t), 0.001);
  villas.children.forEach((b, k) => { b.scale.set(1, Math.max(lisse(0.62 + k * 0.02, 0.7 + k * 0.02, t), 0.001), 1); });
  villas.visible = s > 0.002;

  // compteur
  const compteur = t > T_ROUTE[0] - 0.01 && t < 0.66;
  $('compteur').hidden = !compteur;
  $('minutes').textContent = Math.round(ar * carte.trajet_info.minutes);

  // photos et textes
  const p1 = t > 0.82 && t <= 0.92, p2 = t > 0.92;
  $('photo1').classList.toggle('visible', p1 || p2);
  $('photo2').classList.toggle('visible', p2);
  document.body.classList.toggle('sur-photo', p1 || p2);
  $('mention-ia').classList.toggle('on', p1 || p2);
  if (t < 0.15) textes('Algarve · Portugal', 'Faro');
  else if (t < 0.6) textes('Par la Nationale 2', '');
  else if (t < 0.82) textes('São Brás de Alportel · Algarve', 'Cerro de Alportel');
  else if (t <= 0.92) textes('Quatre villas · piscine privée', '');
  else textes('Cerro de Alportel', 'Quatre villas entre les oliviers');

  // étiquettes
  const l = innerWidth, h = innerHeight;
  camera.updateMatrixWorld();
  for (const e of etiquettes) {
    v.copy(e.p).project(camera);
    const dedans = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
    let visible = dedans && !(p1 || p2);
    if (e.type === 'projet') visible = visible && t > 0.5;
    e.el.style.opacity = visible ? 1 : 0;
    e.el.style.left = `${(v.x * 0.5 + 0.5) * l}px`;
    e.el.style.top = `${(-v.y * 0.5 + 0.5) * h}px`;
  }
  rendu.render(scene, camera);
}

// --- taille de la fenêtre
function redimensionner() {
  rendu.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  // garder la carte cadrée sur téléphone (écran vertical)
  camera.fov = camera.aspect < 1 ? 34 : 22;
  camera.updateProjectionMatrix();
}
addEventListener('resize', () => { redimensionner(); dessiner(t); });

// --- lecture
let t = params.has('t') ? parseFloat(params.get('t')) : 0;
let lecture = !params.has('t');
// image arrêtée (?t=…) : pas de transitions, pour les captures
if (params.has('t')) document.head.insertAdjacentHTML('beforeend', '<style>*{transition:none!important}</style>');
let style = params.get('style') || 'maquette';
appliquerStyle(style);
redimensionner();

$('lecture').addEventListener('click', () => {
  if (t >= 1) t = 0;
  lecture = !lecture;
  $('lecture').textContent = lecture ? '❚❚' : '▶';
});
$('lecture').textContent = lecture ? '❚❚' : '▶';
$('avance').addEventListener('input', (e) => { t = e.target.value / 1000; lecture = false; $('lecture').textContent = '▶'; });
document.querySelectorAll('.styles button').forEach((b) => b.addEventListener('click', () => appliquerStyle(b.dataset.style)));

let avant = performance.now();
function boucle(maintenant) {
  const dt = Math.min((maintenant - avant) / 1000, 0.1);
  avant = maintenant;
  if (lecture) {
    t = Math.min(t + dt / DUREE, 1);
    if (t >= 1) { lecture = false; $('lecture').textContent = '↺'; }
    $('avance').value = t * 1000;
  }
  dessiner(t);
  requestAnimationFrame(boucle);
}
$('avance').value = t * 1000;
requestAnimationFrame(boucle);

// pour les captures : window.allerA(0.4)
window.allerA = (x) => { t = x; lecture = false; dessiner(t); };
