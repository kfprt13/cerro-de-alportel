// Test : ouverture en vraie 3D Google (Photorealistic 3D, Maps JavaScript API « maps3d »).
// Vol réel : aéroport de Faro → route (OSRM / OpenStreetMap) → São Brás → colline de Cerro → photos.
// La clé se met dans site/.env.local :  VITE_GOOGLE_MAPS_KEY=...  (clé limitée aux adresses du site)
const CLE = import.meta.env.VITE_GOOGLE_MAPS_KEY;
const DUREE = 42; // secondes
const $ = (id) => document.getElementById(id);

if (!CLE) {
  document.body.insertAdjacentHTML('beforeend', `<div class="alerte"><div>
    <h2 style="font-family:var(--titre);font-weight:500;font-size:30px;margin-bottom:10px">Clé Google manquante</h2>
    Crée le fichier <code>site/.env.local</code> avec la ligne<br><code>VITE_GOOGLE_MAPS_KEY=ta_clé</code><br>puis relance le serveur.</div></div>`);
  throw new Error('VITE_GOOGLE_MAPS_KEY absente');
}

// chargeur officiel de l'API (version courte du « dynamic library import »)
((g) => { var h, a, k, p = 'The Google Maps JavaScript API', c = 'google', l = 'importLibrary', q = '__ib__', m = document, b = window; b = b[c] || (b[c] = {}); var d = b.maps || (b.maps = {}), r = new Set(), e = new URLSearchParams(), u = () => h || (h = new Promise(async (f, n) => { await (a = m.createElement('script')); e.set('libraries', [...r] + ''); for (k in g) e.set(k.replace(/[A-Z]/g, (t) => '_' + t[0].toLowerCase()), g[k]); e.set('callback', c + '.maps.' + q); a.src = `https://maps.${c}apis.com/maps/api/js?` + e; d[q] = f; a.onerror = () => h = n(Error(p + ' could not load.')); a.nonce = m.querySelector('script[nonce]')?.nonce || ''; m.head.append(a); })); d[l] ? console.warn(p + ' only loads once. Ignoring:', g) : d[l] = (f, ...n) => r.add(f) && u().then(() => d[l](f, ...n)); })({ key: CLE, v: 'beta', language: 'fr', region: 'PT' });

const { Map3DElement, Polyline3DElement, Marker3DElement } = await google.maps.importLibrary('maps3d');
const donnees = await fetch('./intro/route_google.json').then((r) => r.json());

// --- trajet : distances cumulées pour avancer à vitesse régulière
const R = 6371000, rad = Math.PI / 180;
const dist = (a, b) => { const x = (b[1] - a[1]) * rad * Math.cos(((a[0] + b[0]) / 2) * rad), y = (b[0] - a[0]) * rad; return Math.hypot(x, y) * R; };
const T = donnees.trajet;
const cumul = [0];
for (let i = 1; i < T.length; i++) cumul.push(cumul[i - 1] + dist(T[i - 1], T[i]));
const L = cumul[cumul.length - 1];
function pointA(p) {
  const s = Math.min(Math.max(p, 0), 1) * L;
  let i = 1; while (i < cumul.length - 1 && cumul[i] < s) i++;
  const u = (s - cumul[i - 1]) / (cumul[i] - cumul[i - 1] || 1), a = T[i - 1], b = T[i];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
}
function cap(a, b) {
  const y = Math.sin((b[1] - a[1]) * rad) * Math.cos(b[0] * rad);
  const x = Math.cos(a[0] * rad) * Math.sin(b[0] * rad) - Math.sin(a[0] * rad) * Math.cos(b[0] * rad) * Math.cos((b[1] - a[1]) * rad);
  return (Math.atan2(y, x) / rad + 360) % 360;
}
// cap lissé : on regarde loin devant (1,5 km) pour éviter les à-coups des virages
const capA = (p) => cap(pointA(p - 0.02), pointA(p + 0.06));

// --- carte
const carte = new Map3DElement({
  center: { lat: 37.0, lng: -7.96, altitude: 0 }, range: 16000, tilt: 55, heading: 15,
  mode: 'SATELLITE', defaultUIHidden: true,
});
$('carte3d').append(carte);

const route = new Polyline3DElement({
  strokeColor: 'rgba(240, 180, 70, 0.95)', outerColor: 'rgba(255,255,255,0.7)', outerWidth: 0.4,
  strokeWidth: 9, altitudeMode: 'CLAMP_TO_GROUND', drawsOccludedSegments: true,
});
carte.append(route);
for (const [nom, lat, lng] of donnees.reperes) carte.append(new Marker3DElement({ position: { lat, lng }, label: nom }));
const [sLat, sLng, sAlt] = donnees.site;
carte.append(new Marker3DElement({ position: { lat: sLat, lng: sLng, altitude: 40 }, altitudeMode: 'RELATIVE_TO_GROUND', extruded: true, label: 'Cerro de Alportel' }));

// --- chronologie
const lisse = (a, b, t) => { const u = Math.min(Math.max((t - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;
const lerpAngle = (a, b, u) => a + ((((b - a) % 360) + 540) % 360 - 180) * u;
const T_ROUTE = [0.12, 0.70], T_ORBITE = [0.70, 0.86];

function camera(t) {
  const ar = lisse(T_ROUTE[0], T_ROUTE[1], t);
  if (t < T_ROUTE[0]) {               // descente au-dessus de la Ria Formosa vers l'aéroport
    const u = lisse(0, T_ROUTE[0], t), d = pointA(0);
    return { lat: lerp(36.99, d[0], u), lng: lerp(-7.95, d[1], u), alt: lerp(0, d[2], u), range: lerp(16000, 1600, u), tilt: lerp(55, 66, u), heading: lerpAngle(15, capA(0), u), ar };
  }
  if (t < T_ROUTE[1]) {               // on suit la route
    const p = pointA(ar);
    return { lat: p[0], lng: p[1], alt: p[2], range: 1600 - 500 * lisse(0.6, 0.7, t), tilt: 66, heading: capA(ar), ar };
  }
  // arrivée : on se recentre sur le terrain et on tourne autour
  const u = lisse(T_ROUTE[1], T_ROUTE[1] + 0.05, t), f = pointA(1), h0 = capA(1);
  return { lat: lerp(f[0], sLat, u), lng: lerp(f[1], sLng, u), alt: lerp(f[2], sAlt, u), range: lerp(1100, 650, lisse(T_ROUTE[1], T_ORBITE[1], t)), tilt: lerp(66, 62, u), heading: h0 + 70 * lisse(T_ROUTE[1], 1, t), ar: 1 };
}

let texteCourant = '';
function textes(sur, titre) {
  const cle = sur + '|' + titre; if (cle === texteCourant) return; texteCourant = cle;
  $('sur-titre').textContent = sur; $('titre').textContent = titre;
  $('sur-titre').classList.toggle('on', !!sur); $('titre').classList.toggle('on', !!titre);
}

let nTrace = -1;
function dessiner(t) {
  const c = camera(t);
  carte.center = { lat: c.lat, lng: c.lng, altitude: c.alt };
  carte.range = c.range; carte.tilt = c.tilt; carte.heading = c.heading;

  // la route se trace derrière la caméra
  const n = Math.max(2, Math.round(c.ar * (T.length - 1)) + 1);
  if (n !== nTrace) {
    nTrace = n;
    const pts = T.slice(0, n).map(([lat, lng]) => ({ lat, lng }));
    const p = pointA(c.ar); pts.push({ lat: p[0], lng: p[1] });
    route.coordinates = c.ar > 0 ? pts : [];
  }

  $('compteur').hidden = !(t > T_ROUTE[0] - 0.01 && t < T_ORBITE[1]);
  $('minutes').textContent = Math.round(c.ar * 26);

  const p1 = t > 0.86 && t <= 0.93, p2 = t > 0.93;
  $('photo1').classList.toggle('visible', p1 || p2);
  $('photo2').classList.toggle('visible', p2);
  $('mention-ia').classList.toggle('on', p1 || p2);
  if (t < 0.12) textes('Algarve · Portugal', 'Faro');
  else if (t < 0.45) textes('Par la Nationale 2', '');
  else if (t < 0.62) textes('São Brás de Alportel', '');
  else if (t < 0.86) textes('São Brás de Alportel · Algarve', 'Cerro de Alportel');
  else if (t <= 0.93) textes('Quatre villas · piscine privée', '');
  else textes('Cerro de Alportel', 'Quatre villas entre les oliviers');
}

// --- lecture (on attend que les premières tuiles soient chargées avant de partir)
const params = new URLSearchParams(location.search);
let t = params.has('t') ? parseFloat(params.get('t')) : 0;
let lecture = false;
$('lecture').addEventListener('click', () => { if (t >= 1) t = 0; lecture = !lecture; $('lecture').textContent = lecture ? '❚❚' : '▶'; });
$('avance').addEventListener('input', (e) => { t = e.target.value / 1000; lecture = false; $('lecture').textContent = '▶'; dessiner(t); });
carte.addEventListener('gmp-steadychange', function demarrer(e) {
  if (!e.isSteady) return;
  carte.removeEventListener('gmp-steadychange', demarrer);
  if (!params.has('t')) { lecture = true; $('lecture').textContent = '❚❚'; }
});

let avant = performance.now();
function boucle(maintenant) {
  const dt = Math.min((maintenant - avant) / 1000, 0.1); avant = maintenant;
  if (lecture) {
    t = Math.min(t + dt / DUREE, 1);
    if (t >= 1) { lecture = false; $('lecture').textContent = '↺'; }
    $('avance').value = t * 1000;
    dessiner(t);
  }
  requestAnimationFrame(boucle);
}
dessiner(t); $('avance').value = t * 1000;
requestAnimationFrame(boucle);
window.allerA = (x) => { t = x; lecture = false; dessiner(t); };
