// Avancement en 3D sur la vraie volumétrie du bâtiment des villas C et D
// (modèle construit d'après les plans de licence Arkkia : villa D complète, villa C en volume simplifié).
// Le bâtiment se construit au défilement : étapes 1 à 4 en béton brut (fait), 5 = nous sommes ici,
// 6 à 9 = ce qu'il reste à faire, qui apparaît avec ses vraies matières et un contour pointillé terre.
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { t } from './i18n.js'

// étape de chaque élément du modèle, d'après son nom
function etapeDe(nom) {
  if (/^D_dalle_P-1/.test(nom)) return 2
  if (/^(D_murs|C_volume|D_poteau)/.test(nom)) return 3
  if (/^(D_dalle|C_dalle|D_acrotere|C_acrotere|D_varanda_dalle|C_varanda|D_auvent$|D_auvent_joue|D_escalier|D_varanda_bandeau)/.test(nom)) return 4
  if (/^(D_menuiseries|D_vitrages|C_vitrages|D_porte_garage|D_toit|C_toit|D_auvent_galets)/.test(nom)) return 6
  if (/^(D_lames|D_travertin|D_gris_hall|D_garde_corps|C_garde_corps|SOL_P|SOL_varanda)/.test(nom)) return 8
  if (/^(D_piscine|D_terrasse|C_terrasse|D_barbecue|D_jardiniere|D_muret|SOL_)/.test(nom)) return 9
  return 9
}
// le gros œuvre (murs, dalles) prend ses enduits à l'étape 7
const GROS_OEUVRE = /^(D_murs|C_volume|D_poteau|D_dalle|C_dalle|D_acrotere|C_acrotere|D_varanda|C_varanda|D_auvent$|D_auvent_joue|D_escalier)/

export async function initAvancement3D(cadre, liste, legende) {
  const rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2))
  rendu.shadowMap.enabled = true
  rendu.shadowMap.type = THREE.PCFSoftShadowMap
  rendu.outputColorSpace = THREE.SRGBColorSpace
  rendu.toneMapping = THREE.ACESFilmicToneMapping
  cadre.appendChild(rendu.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 2000)
  scene.add(new THREE.HemisphereLight(0xfff6e8, 0xb9ae98, 1.6))
  const soleil = new THREE.DirectionalLight(0xfff1dc, 2.4)
  soleil.castShadow = true
  soleil.shadow.mapSize.set(2048, 2048)
  soleil.shadow.bias = -0.0005
  scene.add(soleil, soleil.target)

  const loader = new GLTFLoader()
  const draco = new DRACOLoader(); draco.setDecoderPath('draco/')
  loader.setDRACOLoader(draco); loader.setMeshoptDecoder(MeshoptDecoder)
  const gltf = await loader.loadAsync('modele/batiment_CD.glb')
  const modele = gltf.scene
  scene.add(modele)

  const beton = new THREE.MeshStandardMaterial({ color: 0xc4bfb6, roughness: 0.95 })
  const blocs = new THREE.MeshStandardMaterial({ color: 0xd9d3c6, roughness: 1 })
  const trait = new THREE.LineDashedMaterial({ color: 0xa5674a, dashSize: 0.5, gapSize: 0.35, transparent: true, opacity: 0.9 })

  const elements = []
  modele.traverse((o) => {
    if (!o.isMesh) return
    // un objet à plusieurs matériaux est éclaté en sous-maillages : le nom utile est alors celui du parent
    const nom = /^(D_|C_|SOL_)/.test(o.name) ? o.name : (o.parent?.name ?? o.name)
    const n = etapeDe(nom)
    const vrai = o.material
    const brut = /murs|volume/.test(nom) ? blocs : beton
    const e = { o, n, vrai, brut, gros: GROS_OEUVRE.test(nom), mat: null, cible: 0, val: 0, y0: o.position.y }
    o.castShadow = o.receiveShadow = true
    // les éléments à faire reçoivent un contour en pointillés
    if (n >= 6 && !o.name.startsWith('SOL_P')) {
      const l = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 35), trait.clone())
      l.computeLineDistances(); o.add(l); e.ligne = l
    }
    elements.push(e)
  })

  // la villa C n'a qu'un volume dans le modèle : on lui ajoute sa dalle de rez (étape 2),
  // de la même emprise que son volume du niveau -1 (prisme aplati à 0,4 m sous le volume)
  const volC = modele.getObjectByName('C_volume_P-1')
  const mC = volC && (volC.isMesh ? volC : volC.getObjectByProperty('isMesh', true))
  if (mC) {
    const g = mC.geometry.clone(); g.computeBoundingBox()
    const { min, max } = g.boundingBox, h = max.y - min.y || 1, pos = g.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setY(i, min.y - 0.4 + (pos.getY(i) - min.y) / h * 0.45)
    pos.needsUpdate = true; g.computeVertexNormals()
    const dalle = new THREE.Mesh(g, beton)
    dalle.name = 'C_dalle_P-1'
    dalle.position.copy(mC.position); dalle.quaternion.copy(mC.quaternion); dalle.scale.copy(mC.scale)
    dalle.castShadow = dalle.receiveShadow = true
    mC.parent.add(dalle)
    elements.push({ o: dalle, n: 2, vrai: beton, brut: beton, gros: true, mat: null, cible: 0, val: 0, y0: dalle.position.y })
  }

  // cadrage sur le bâtiment
  const boite = new THREE.Box3().setFromObject(modele)
  const centre = boite.getCenter(new THREE.Vector3()), taille = boite.getSize(new THREE.Vector3())
  const R = Math.max(taille.x, taille.z)
  const rayon = boite.getBoundingSphere(new THREE.Sphere()).radius

  // étape 1 : la plateforme de terre taillée dans la pente
  const sol = new THREE.Mesh(new THREE.CylinderGeometry(rayon * 0.74, rayon * 0.78, 1.2, 64), new THREE.MeshStandardMaterial({ color: 0xd8ccb4, roughness: 1 }))
  sol.position.set(centre.x, boite.min.y - 0.6, centre.z)
  sol.receiveShadow = true
  scene.add(sol)
  elements.push({ o: sol, n: 1, vrai: sol.material, brut: sol.material, cible: 0, val: 0, y0: sol.position.y })

  soleil.position.set(centre.x - R, centre.y + R * 1.4, centre.z + R * 0.6)
  soleil.target.position.copy(centre)
  const cs = soleil.shadow.camera; cs.left = cs.bottom = -R; cs.right = cs.top = R; cs.far = R * 5; cs.updateProjectionMatrix()

  const controles = new OrbitControls(camera, rendu.domElement)
  controles.target.copy(centre)
  controles.enableZoom = false; controles.enablePan = false
  controles.enableDamping = true
  controles.minPolarAngle = 0.5; controles.maxPolarAngle = 1.3
  controles.autoRotate = true; controles.autoRotateSpeed = 0.35
  camera.position.copy(centre).add(new THREE.Vector3(-0.9, 0.75, 1).normalize().multiplyScalar(R * 1.55))
  controles.update()
  rendu.domElement.addEventListener('pointerdown', () => { controles.autoRotate = false })

  // matériaux : chaque élément a sa copie, pour le fondu
  function matiere(e, etape) {
    const m = e.n <= 4 ? (etape >= 7 && e.gros ? e.vrai : e.brut) : e.vrai
    if (e.mat?.userData.source !== m) { e.mat = m.clone(); e.mat.userData.source = m; e.mat.transparent = true; e.o.material = e.mat }
  }

  let etape = 0
  function regler(n) {
    if (n === etape) return
    etape = n
    for (const e of elements) { e.cible = e.n <= n ? 1 : 0; matiere(e, n) }
    items.forEach((li) => li.classList.toggle('active', +li.dataset.etape === n))
    majLegende()
  }
  function majLegende() {
    const n = etape
    const titre = items.find((x) => +x.dataset.etape === n)?.querySelector('h3').textContent ?? ''
    legende.innerHTML = n === 5 ? `<span class="pastille ici">${t('av.aujourdhui', 'Aujourd’hui')}</span> ${t('leg.ici', 'Le gros œuvre est achevé')}`
      : n > 5 ? `<span class="pastille a-faire">${t('av.afaire', 'À faire')}</span> ${titre}` : `<span class="pastille">${t('av.fait', 'Fait')}</span> ${titre}`
  }
  for (const e of elements) matiere(e, 0)

  // l'étape active est la dernière dont le haut a passé le milieu de l'écran
  const items = [...liste.querySelectorAll('li')]
  const vus = new Set()
  const obs = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? vus.add(+e.target.dataset.etape) : vus.delete(+e.target.dataset.etape)
    if (vus.size) regler(Math.max(...vus))
  }, { rootMargin: '0px 0px -50% 0px' })
  items.forEach((li) => obs.observe(li))
  regler(1)

  function taille_() {
    const w = cadre.clientWidth, h = cadre.clientHeight
    if (!w || !h) return
    rendu.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix()
    // recul pour que tout le bâtiment tienne dans le cadre, quelle que soit sa forme
    const vfov = camera.fov * Math.PI / 180, hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect)
    const d = rayon / Math.sin(Math.min(vfov, hfov) / 2) * 0.74
    camera.position.sub(controles.target).setLength(d).add(controles.target)
  }
  new ResizeObserver(taille_).observe(cadre)

  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches
  let avant = performance.now()
  function boucle(t) {
    const dt = Math.min((t - avant) / 1000, 0.1); avant = t
    for (const e of elements) {
      e.val += (e.cible - e.val) * (reduit ? 1 : Math.min(dt * 4, 1))
      const v = e.val
      e.o.visible = v > 0.01
      if (e.mat) { const src = e.mat.userData.source; e.mat.opacity = v * (src.transparent ? src.opacity : 1); e.mat.transparent = src.transparent || v < 0.98; e.mat.depthWrite = !e.mat.transparent || !src.transparent && v > 0.95 }
      e.o.position.y = e.y0 + (1 - v) * 3
      if (e.ligne) e.ligne.material.opacity = v * 0.9
    }
    controles.update()
    rendu.render(scene, camera)
    requestAnimationFrame(boucle)
  }
  requestAnimationFrame(boucle)
  window.__avancement = { regler }
  return { majLegende }
}
