// Moteur de la visite 3D (chargé seulement au clic sur « Lancer la visite »)
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const OEIL = 1.6            // hauteur des yeux (m)
const VITESSE = 1.6         // marche (m/s)
const RAYON = 0.3           // distance mini aux murs (m)
const tactile = matchMedia('(pointer: coarse)').matches


export async function demarrer(cadre, points, demo) {
  cadre.innerHTML = `
    <canvas></canvas>
    <div class="visite-chargement">Chargement de la villa… <span>0 %</span></div>
    <div class="visite-barre">
      <div class="visite-modes">
        <button data-mode="points" class="actif">Pièce par pièce</button>
        <button data-mode="libre">Balade libre</button>
      </div>
      <div class="visite-pieces"></div>
      <button class="visite-plein" aria-label="Plein écran">⤢</button>
    </div>
    <div class="visite-aide" hidden></div>
    <div class="joystick" hidden><span></span></div>`
  const canvas = cadre.querySelector('canvas')
  const chargement = cadre.querySelector('.visite-chargement')

  // Rendu
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !tactile, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, tactile ? 1.5 : 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = !tactile

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#cfe0ea')
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.add(new THREE.HemisphereLight('#fff6e8', '#8a7a62', 0.9))
  const soleil = new THREE.DirectionalLight('#ffe2b8', 2.2)   // fin d'après-midi, depuis l'ouest
  soleil.position.set(-30, 18, 10)
  soleil.castShadow = !tactile
  soleil.shadow.mapSize.set(2048, 2048)
  Object.assign(soleil.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 })
  scene.add(soleil)

  const camera = new THREE.PerspectiveCamera(tactile ? 70 : 62, 1, 0.05, 3000)
  camera.rotation.order = 'YXZ'

  // Modèle
  let modele
  if (demo && !(await existe('modele/villa_D.glb'))) {
    modele = maisonDemo()
  } else {
    const loader = new GLTFLoader()
    const draco = new DRACOLoader(); draco.setDecoderPath('draco/')
    loader.setDRACOLoader(draco); loader.setMeshoptDecoder(MeshoptDecoder)
    const fichier = tactile && (await existe('modele/villa_D_leger.glb')) ? 'modele/villa_D_leger.glb' : 'modele/villa_D.glb'
    const gltf = await loader.loadAsync(fichier, e => {
      if (e.total) chargement.querySelector('span').textContent = Math.round(100 * e.loaded / e.total) + ' %'
    })
    modele = gltf.scene
  }
  modele.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = !tactile } })
  scene.add(modele)
  chargement.remove()

  const sols = [], obstacles = []
  modele.traverse(o => { if (o.isMesh) (/^SOL/i.test(o.name) || /^SOL/i.test(o.parent?.name || '') ? sols : obstacles).push(o) })

  // Regard (lacet / tangage)
  let lacet = 0, tangage = 0
  function regarderVers(p, cible) {
    const d = new THREE.Vector3().subVectors(cible, p)
    lacet = Math.atan2(-d.x, -d.z)
    tangage = Math.atan2(d.y, Math.hypot(d.x, d.z))
  }

  // Pièces
  const listePieces = cadre.querySelector('.visite-pieces')
  let anim = null
  points.forEach((p, i) => {
    const b = document.createElement('button')
    b.textContent = p.nom
    b.addEventListener('click', () => allerA(i))
    listePieces.appendChild(b)
  })
  function allerA(i) {
    const p = points[i]
    const dep = camera.position.clone(), arr = new THREE.Vector3(...p.position)
    const l0 = lacet, t0 = tangage
    regarderVers(arr, new THREE.Vector3(...p.regard))
    let l1 = lacet; const t1 = tangage
    while (l1 - l0 > Math.PI) l1 -= 2 * Math.PI
    while (l1 - l0 < -Math.PI) l1 += 2 * Math.PI
    lacet = l0; tangage = t0
    anim = { dep, arr, l0, l1, t0, t1, t: 0, duree: dep.distanceTo(arr) > 0.01 ? 1.4 : 0 }
    listePieces.querySelectorAll('button').forEach((b, j) => b.classList.toggle('actif', j === i))
  }
  const p0 = points[0]
  camera.position.set(...p0.position)
  regarderVers(camera.position, new THREE.Vector3(...p0.regard))
  listePieces.firstChild?.classList.add('actif')

  // Glisser pour regarder
  let glisse = null
  canvas.addEventListener('pointerdown', e => { glisse = { x: e.clientX, y: e.clientY, id: e.pointerId }; canvas.setPointerCapture(e.pointerId) })
  canvas.addEventListener('pointermove', e => {
    if (!glisse || e.pointerId !== glisse.id) return
    const k = (tactile ? 0.005 : 0.004)
    lacet += (e.clientX - glisse.x) * k
    tangage = THREE.MathUtils.clamp(tangage + (e.clientY - glisse.y) * k, -1.2, 1.2)
    glisse.x = e.clientX; glisse.y = e.clientY; anim = null
  })
  const fin = () => { glisse = null }
  canvas.addEventListener('pointerup', fin); canvas.addEventListener('pointercancel', fin)

  // Balade libre : clavier (ZQSD / WASD / flèches) ou joystick tactile
  let mode = 'points'
  const touches = new Set()
  const aide = cadre.querySelector('.visite-aide')
  const joy = cadre.querySelector('.joystick')
  const bouton = joy.querySelector('span')
  let joyVec = { x: 0, y: 0 }
  addEventListener('keydown', e => {
    if (mode !== 'libre' || !visible || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return
    touches.add(e.code)
    if (e.code.startsWith('Arrow')) e.preventDefault()   // les flèches font marcher, pas défiler la page
  })
  addEventListener('keyup', e => touches.delete(e.code))
  joy.addEventListener('pointerdown', e => { joy.setPointerCapture(e.pointerId); bougeJoy(e) })
  joy.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') bougeJoy(e) })
  const lacheJoy = () => { joyVec = { x: 0, y: 0 }; bouton.style.transform = '' }
  joy.addEventListener('pointerup', lacheJoy); joy.addEventListener('pointercancel', lacheJoy)
  function bougeJoy(e) {
    const r = joy.getBoundingClientRect(), R = r.width / 2
    let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R
    const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n }
    joyVec = { x, y }; bouton.style.transform = `translate(${x * R * 0.6}px, ${y * R * 0.6}px)`
  }

  cadre.querySelectorAll('.visite-modes button').forEach(b => b.addEventListener('click', () => {
    mode = b.dataset.mode
    cadre.querySelectorAll('.visite-modes button').forEach(x => x.classList.toggle('actif', x === b))
    listePieces.hidden = mode !== 'points'
    joy.hidden = !(mode === 'libre' && tactile)
    aide.hidden = mode !== 'libre'
    aide.textContent = tactile ? 'Joystick pour avancer, glissez pour regarder.' : 'Z Q S D ou flèches pour marcher, glissez pour regarder.'
    if (mode === 'libre') { anim = null; canvas.focus?.() }
  }))

  // Plein écran
  cadre.querySelector('.visite-plein').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else (cadre.requestFullscreen || cadre.webkitRequestFullscreen)?.call(cadre)
  })

  // Marche avec collisions simples
  const ray = new THREE.Raycaster()
  const bas = new THREE.Vector3(0, -1, 0)
  function hauteurSol(p) {
    if (!sols.length) return null
    ray.set(new THREE.Vector3(p.x, p.y + 0.5, p.z), bas); ray.far = 4
    const h = ray.intersectObjects(sols, false)[0]
    return h ? h.point.y : null
  }
  function deplacer(dt) {
    let av = 0, lat = 0
    if (touches.has('KeyW') || touches.has('KeyZ') || touches.has('ArrowUp')) av += 1
    if (touches.has('KeyS') || touches.has('ArrowDown')) av -= 1
    if (touches.has('KeyA') || touches.has('KeyQ') || touches.has('ArrowLeft')) lat -= 1
    if (touches.has('KeyD') || touches.has('ArrowRight')) lat += 1
    av -= joyVec.y; lat += joyVec.x
    if (!av && !lat) return
    const dir = new THREE.Vector3(-Math.sin(lacet) * av + Math.cos(lacet) * lat, 0, -Math.cos(lacet) * av - Math.sin(lacet) * lat)
    const pas = Math.min(dir.length(), 1) * VITESSE * dt
    dir.normalize()
    ray.set(new THREE.Vector3(camera.position.x, camera.position.y - 0.6, camera.position.z), dir); ray.far = pas + RAYON
    if (ray.intersectObjects(obstacles, false).length) return
    const suiv = camera.position.clone().addScaledVector(dir, pas)
    const sol = hauteurSol(new THREE.Vector3(suiv.x, camera.position.y - OEIL, suiv.z))
    if (sols.length && sol === null) return            // pas de sol : on ne sort pas des zones de marche
    if (sol !== null) suiv.y = sol + OEIL
    camera.position.copy(suiv)
  }

  // Boucle
  function taille() {
    const w = cadre.clientWidth, h = cadre.clientHeight
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix()
  }
  new ResizeObserver(taille).observe(cadre); taille()
  const horloge = new THREE.Clock()
  let visible = true
  new IntersectionObserver(([e]) => { visible = e.isIntersecting }).observe(cadre)
  renderer.setAnimationLoop(() => {
    const dt = Math.min(horloge.getDelta(), 0.05)
    if (!visible) return
    if (anim) {
      anim.t = anim.duree ? Math.min(1, anim.t + dt / anim.duree) : 1
      const k = anim.t < 0.5 ? 2 * anim.t * anim.t : 1 - (-2 * anim.t + 2) ** 2 / 2
      camera.position.lerpVectors(anim.dep, anim.arr, k)
      lacet = anim.l0 + (anim.l1 - anim.l0) * k
      tangage = anim.t0 + (anim.t1 - anim.t0) * k
      if (anim.t >= 1) anim = null
    } else if (mode === 'libre') deplacer(dt)
    camera.rotation.set(tangage, lacet, 0)
    renderer.render(scene, camera)
  })
}

async function existe(url) {
  // le serveur de dev renvoie la page HTML pour un fichier absent : on vérifie aussi le type
  try { const r = await fetch(url, { method: 'HEAD' }); return r.ok && !(r.headers.get('content-type') || '').includes('text/html') } catch { return false }
}

function maisonDemo() {
  const g = new THREE.Group()
  const mur = new THREE.MeshStandardMaterial({ color: '#f1ece3', roughness: 0.9 })
  const bois = new THREE.MeshStandardMaterial({ color: '#b48a5e', roughness: 0.7 })
  const verre = new THREE.MeshStandardMaterial({ color: '#9fb8c4', transparent: true, opacity: 0.25, roughness: 0.05 })
  const herbe = new THREE.MeshStandardMaterial({ color: '#7d8f55', roughness: 1 })
  const ajoute = (geo, mat, x, y, z, nom = '') => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.name = nom; g.add(m); return m }
  ajoute(new THREE.BoxGeometry(14, 0.1, 9), bois, 0, -0.05, 0, 'SOL_interieur')
  ajoute(new THREE.BoxGeometry(14, 0.1, 5), bois, 0, -0.05, 7, 'SOL_terrasse')
  ajoute(new THREE.BoxGeometry(60, 0.1, 60), herbe, 0, -0.2, 0)
  ajoute(new THREE.BoxGeometry(14, 3, 0.2), mur, 0, 1.5, -4.5)
  ajoute(new THREE.BoxGeometry(0.2, 3, 9), mur, -7, 1.5, 0)
  ajoute(new THREE.BoxGeometry(0.2, 3, 9), mur, 7, 1.5, 0)
  ajoute(new THREE.BoxGeometry(14.4, 0.3, 9.4), mur, 0, 3.15, 0)
  ajoute(new THREE.BoxGeometry(14, 3, 0.05), verre, 0, 1.5, 4.5)
  ajoute(new THREE.BoxGeometry(3, 0.9, 1), bois, 4, 0.45, -1)
  ajoute(new THREE.BoxGeometry(3, 0.4, 1), mur, -3, 0.2, -2)
  return g
}
